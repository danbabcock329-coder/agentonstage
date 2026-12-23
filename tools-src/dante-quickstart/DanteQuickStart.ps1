#Requires -Version 5.1
<#
.SYNOPSIS
  AgentOnStage Dante QuickStart - Windows preflight for Dante Controller.

.DESCRIPTION
  Independent utility by AgentOnStage; not affiliated with or endorsed by Audinate.
  Checks Tailscale /32 VPN adapters, the Dante Ethernet NIC, Bonjour firewall
  profiles, and Audinate discovery services. Optional config.json can apply a
  static IP and launch Dante Controller.

.PARAMETER CheckOnly
  Report findings and make no changes. Does not elevate or launch Dante Controller.

.PARAMETER Reset
  Put the Dante Ethernet adapter back on DHCP. Elevates only if needed.
#>
[CmdletBinding()]
param(
    [switch]$CheckOnly,
    [switch]$Reset
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$script:Results = New-Object System.Collections.Generic.List[object]
$script:SelfPath = $PSCommandPath
if (-not $script:SelfPath) { $script:SelfPath = $MyInvocation.MyCommand.Path }

function Add-Result {
    param(
        [ValidateSet('PASS', 'WARN', 'FAIL')][string]$Level,
        [string]$Check,
        [string]$Detail
    )
    $script:Results.Add([pscustomobject]@{ Level = $Level; Check = $Check; Detail = $Detail }) | Out-Null
    $color = switch ($Level) {
        'PASS' { 'Green' }
        'WARN' { 'Yellow' }
        default { 'Red' }
    }
    Write-Host ('[{0}] {1}: {2}' -f $Level, $Check, $Detail) -ForegroundColor $color
}

function Test-IsAdmin {
    $id = [Security.Principal.WindowsIdentity]::GetCurrent()
    $principal = New-Object Security.Principal.WindowsPrincipal($id)
    return $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
}

function Get-ScriptDirectory {
    if ($script:SelfPath) { return Split-Path -Parent $script:SelfPath }
    return (Get-Location).ProviderPath
}

function Request-Elevation {
    param([string[]]$Reasons)
    $self = $script:SelfPath
    if (-not $self) {
        Add-Result FAIL 'Elevation' 'Run DanteQuickStart.bat or the saved .ps1 file so Windows can request Administrator rights.'
        return $false
    }
    $argList = @(
        '-NoProfile',
        '-ExecutionPolicy', 'Bypass',
        '-File', ('"{0}"' -f $self)
    )
    if ($CheckOnly) { $argList += '-CheckOnly' }
    if ($Reset) { $argList += '-Reset' }
    Write-Host ''
    Write-Host ('Administrator rights are needed to: {0}' -f ($Reasons -join '; ')) -ForegroundColor Yellow
    Write-Host 'Windows will show one UAC prompt.' -ForegroundColor Yellow
    try {
        $proc = Start-Process -FilePath "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe" -ArgumentList $argList -Verb RunAs -Wait -PassThru -ErrorAction Stop
        exit $proc.ExitCode
    } catch {
        Add-Result FAIL 'Elevation' 'The UAC prompt was cancelled or blocked. No Administrator changes were made.'
        return $false
    }
}

function ConvertTo-ConfigBool {
    param($Value, [bool]$Default)
    if ($null -eq $Value) { return $Default }
    if ($Value -is [bool]) { return $Value }
    $text = ([string]$Value).Trim().ToLowerInvariant()
    if ($text -in @('true', '1', 'yes')) { return $true }
    if ($text -in @('false', '0', 'no')) { return $false }
    return $Default
}

function New-DefaultConfig {
    param([string]$Path, [bool]$Present)
    return [ordered]@{
        Present               = $Present
        Path                  = $Path
        AdapterName           = ''
        Mode                  = 'check'
        StaticIp              = ''
        PrefixLength          = 24
        DisconnectTailscale   = $false
        LaunchDanteController = $true
    }
}

function Read-QuickStartConfig {
    param([string]$Directory)
    $path = Join-Path $Directory 'config.json'
    $defaults = New-DefaultConfig -Path $path -Present $false
    if (-not (Test-Path -LiteralPath $path)) {
        Add-Result PASS 'Config' 'No config.json found. Running in auto-detect / check mode.'
        return [pscustomobject]$defaults
    }
    try {
        $raw = [System.IO.File]::ReadAllText($path)
        $obj = $raw | ConvertFrom-Json
    } catch {
        Add-Result FAIL 'Config' ("config.json could not be read: {0}" -f $_.Exception.Message)
        return [pscustomobject]$defaults
    }
    $cfg = New-DefaultConfig -Path $path -Present $true
    if ($obj.PSObject.Properties['adapterName'] -and $obj.adapterName) { $cfg.AdapterName = [string]$obj.adapterName }
    if ($obj.PSObject.Properties['mode'] -and $obj.mode) { $cfg.Mode = ([string]$obj.mode).Trim().ToLowerInvariant() }
    if ($obj.PSObject.Properties['staticIp'] -and $obj.staticIp) { $cfg.StaticIp = [string]$obj.staticIp }
    if ($obj.PSObject.Properties['prefixLength'] -and $null -ne $obj.prefixLength) { $cfg.PrefixLength = [int]$obj.prefixLength }
    if ($obj.PSObject.Properties['disconnectTailscale']) { $cfg.DisconnectTailscale = ConvertTo-ConfigBool $obj.disconnectTailscale $false }
    if ($obj.PSObject.Properties['launchDanteController']) { $cfg.LaunchDanteController = ConvertTo-ConfigBool $obj.launchDanteController $true }

    if ($cfg.Mode -notin @('static', 'dhcp', 'check')) {
        Add-Result FAIL 'Config' ("mode must be static, dhcp, or check. Found '{0}'." -f $cfg.Mode)
        $cfg.Mode = 'check'
    }
    if ($cfg.Mode -eq 'static') {
        $parsed = $null
        if (-not [System.Net.IPAddress]::TryParse($cfg.StaticIp, [ref]$parsed) -or $parsed.AddressFamily -ne 'InterNetwork') {
            Add-Result FAIL 'Config' 'mode is static, but staticIp is missing or not a valid IPv4 address.'
            $cfg.Mode = 'check'
        } elseif ($cfg.PrefixLength -lt 1 -or $cfg.PrefixLength -gt 30) {
            Add-Result FAIL 'Config' 'prefixLength must be between 1 and 30 for a Dante LAN address.'
            $cfg.Mode = 'check'
        } else {
            Add-Result PASS 'Config' ("Loaded {0} (adapter '{1}', static {2}/{3})." -f $path, $cfg.AdapterName, $cfg.StaticIp, $cfg.PrefixLength)
        }
    } else {
        Add-Result PASS 'Config' ("Loaded {0} (mode {1})." -f $path, $cfg.Mode)
    }
    return [pscustomobject]$cfg
}

function Get-IPv4OnAdapter {
    param([int]$IfIndex)
    @(Get-NetIPAddress -InterfaceIndex $IfIndex -AddressFamily IPv4 -ErrorAction SilentlyContinue |
        Where-Object { $_.IPAddress -and $_.IPAddress -ne '127.0.0.1' })
}

function Test-IsIgnoredAdapter {
    param($Adapter)
    $text = '{0} {1}' -f $Adapter.Name, $Adapter.InterfaceDescription
    return [bool]($text -match 'Wi-?Fi|Wireless|WLAN|Bluetooth|Tailscale|VPN|Hyper-V|vEthernet|Loopback|WAN Miniport|VirtualBox|VMware|Pseudo|Teredo|isatap|6to4')
}

function Find-DanteAdapter {
    param($Config)
    if ($Config.AdapterName) {
        $named = Get-NetAdapter -Name $Config.AdapterName -ErrorAction SilentlyContinue
        if (-not $named) {
            Add-Result FAIL 'Dante adapter' ("No adapter named '{0}'. Check adapterName in config.json against Network Connections." -f $Config.AdapterName)
            return $null
        }
        Add-Result PASS 'Dante adapter' ("Using adapter '{0}' from config.json." -f $named.Name)
        return $named
    }
    $candidates = @(Get-NetAdapter -ErrorAction SilentlyContinue | Where-Object {
            $_.Status -ne 'Disabled' -and -not (Test-IsIgnoredAdapter $_)
        })
    $up = @($candidates | Where-Object { $_.Status -eq 'Up' })
    if ($up.Count -eq 1) {
        Add-Result PASS 'Dante adapter' ("Auto-detected '{0}'." -f $up[0].Name)
        return $up[0]
    }
    $ethernet = @($up | Where-Object { $_.Name -eq 'Ethernet' })
    if ($ethernet.Count -eq 1) {
        Add-Result PASS 'Dante adapter' "Auto-detected adapter named 'Ethernet'."
        return $ethernet[0]
    }
    if ($up.Count -gt 1) {
        Add-Result WARN 'Dante adapter' ("Several wired adapters are up: {0}. Set adapterName in config.json." -f (($up | ForEach-Object { $_.Name }) -join ', '))
        return $up[0]
    }
    if ($candidates.Count -eq 1) {
        Add-Result WARN 'Dante adapter' ("Found '{0}', but the link is not up." -f $candidates[0].Name)
        return $candidates[0]
    }
    Add-Result FAIL 'Dante adapter' 'Could not find a wired Ethernet adapter. Plug in the Dante cable or set adapterName in config.json.'
    return $null
}

function Get-Slash32Adapters {
    param([int]$DanteIfIndex)
    $found = @()
    $adapters = @(Get-NetAdapter -ErrorAction SilentlyContinue | Where-Object { $_.Status -ne 'Disabled' })
    foreach ($adapter in $adapters) {
        if ($DanteIfIndex -and $adapter.ifIndex -eq $DanteIfIndex) { continue }
        $addrs = Get-IPv4OnAdapter -IfIndex $adapter.ifIndex
        foreach ($addr in $addrs) {
            if ([int]$addr.PrefixLength -eq 32) {
                $found += [pscustomobject]@{
                    Name        = $adapter.Name
                    Description = $adapter.InterfaceDescription
                    IPAddress   = $addr.IPAddress
                    IfIndex     = $adapter.ifIndex
                }
            }
        }
    }
    return $found
}

function Test-TailscalePresent {
    $cmd = Get-Command tailscale -ErrorAction SilentlyContinue
    $adapter = @(Get-NetAdapter -ErrorAction SilentlyContinue | Where-Object {
            $_.InterfaceDescription -match 'Tailscale' -or $_.Name -match 'Tailscale'
        })
    return [pscustomobject]@{
        Command = [bool]$cmd
        Adapter = $adapter.Count -gt 0
        Up      = @($adapter | Where-Object { $_.Status -eq 'Up' }).Count -gt 0
    }
}

function Invoke-TailscaleCheck {
    param($Config, [int]$DanteIfIndex)
    $tailscale = Test-TailscalePresent
    $slash32 = @(Get-Slash32Adapters -DanteIfIndex $DanteIfIndex)
    $tailscaleSlash32 = @($slash32 | Where-Object { $_.Description -match 'Tailscale' -or $_.Name -match 'Tailscale' })
    $otherSlash32 = @($slash32 | Where-Object { $_.Description -notmatch 'Tailscale' -and $_.Name -notmatch 'Tailscale' })

    if ($tailscale.Up -or $tailscaleSlash32.Count -gt 0) {
        $shouldDisconnect = $Config.DisconnectTailscale -and -not $CheckOnly -and -not $Reset
        if ($shouldDisconnect) {
            if (-not $tailscale.Command) {
                Add-Result WARN 'Tailscale' 'Tailscale looks connected, but the tailscale command was not found. Disconnect it from the Tailscale app, then re-run.'
            } else {
                try {
                    & tailscale down 2>&1 | Out-Null
                    Start-Sleep -Seconds 2
                    $after = Test-TailscalePresent
                    $still = @(Get-Slash32Adapters -DanteIfIndex $DanteIfIndex | Where-Object { $_.Description -match 'Tailscale' -or $_.Name -match 'Tailscale' })
                    if (-not $after.Up -and $still.Count -eq 0) {
                        Add-Result PASS 'Tailscale' 'Disconnected Tailscale (tailscale down) so its /32 address cannot trip Dante Controller.'
                    } else {
                        Add-Result WARN 'Tailscale' 'tailscale down ran, but a Tailscale /32 address is still present. Disconnect Tailscale from the app and re-run.'
                    }
                } catch {
                    Add-Result WARN 'Tailscale' ("Could not run tailscale down: {0}" -f $_.Exception.Message)
                }
            }
        } else {
            Add-Result WARN 'Tailscale' 'Tailscale is connected with a /32 tunnel address. That can trigger Dante Controller "Invalid Address Configuration". Disconnect Tailscale, or set disconnectTailscale to true in config.json.'
        }
    } elseif ($tailscale.Command -or $tailscale.Adapter) {
        Add-Result PASS 'Tailscale' 'Tailscale is installed and not presenting a /32 tunnel address.'
    } else {
        Add-Result PASS 'Tailscale' 'Tailscale is not connected.'
    }

    if ($otherSlash32.Count -gt 0) {
        $list = ($otherSlash32 | ForEach-Object { '{0} ({1})' -f $_.Name, $_.IPAddress }) -join ', '
        Add-Result WARN 'VPN /32' ("A non-Dante adapter has a 255.255.255.255 (/32) address: {0}. Dante Controller may report that a local non Dante interface has an IP address in the same subnet as a Dante interface. Disconnect that VPN while you work on Dante." -f $list)
    } else {
        Add-Result PASS 'VPN /32' 'No other /32 VPN tunnel adapters were found.'
    }
}

function Test-AdapterLinkAndIps {
    param($Adapter)
    if (-not $Adapter) { return }
    $fresh = Get-NetAdapter -Name $Adapter.Name -ErrorAction SilentlyContinue
    if (-not $fresh) {
        Add-Result FAIL 'Link' ("Adapter '{0}' disappeared." -f $Adapter.Name)
        return
    }
    if ($fresh.Status -eq 'Up') {
        Add-Result PASS 'Link' ("'{0}' is link-up." -f $fresh.Name)
    } else {
        Add-Result FAIL 'Link' ("'{0}' is {1}. Plug the Dante cable into this port and the Dante switch." -f $fresh.Name, $fresh.Status)
    }
    $addrs = @(Get-IPv4OnAdapter -IfIndex $fresh.ifIndex)
    if ($addrs.Count -eq 0) {
        Add-Result FAIL 'IPv4' ("'{0}' has no IPv4 address." -f $fresh.Name)
    } elseif ($addrs.Count -eq 1) {
        Add-Result PASS 'IPv4' ("'{0}' has one IPv4 address: {1}/{2}." -f $fresh.Name, $addrs[0].IPAddress, $addrs[0].PrefixLength)
    } else {
        $list = ($addrs | ForEach-Object { '{0}/{1}' -f $_.IPAddress, $_.PrefixLength }) -join ', '
        Add-Result FAIL 'IPv4' ("'{0}' has more than one IPv4 address ({1}). Dante needs a single clean address on this NIC." -f $fresh.Name, $list)
    }
}

function Test-StaticMatches {
    param($Adapter, $Config)
    $addrs = @(Get-IPv4OnAdapter -IfIndex $Adapter.ifIndex)
    if ($addrs.Count -ne 1) { return $false }
    return ($addrs[0].IPAddress -eq $Config.StaticIp -and [int]$addrs[0].PrefixLength -eq [int]$Config.PrefixLength)
}

function Set-AdapterStatic {
    param($Adapter, $Config)
    $ifIndex = $Adapter.ifIndex
    Set-NetIPInterface -InterfaceIndex $ifIndex -AddressFamily IPv4 -Dhcp Disabled -ErrorAction Stop
    $existing = @(Get-IPv4OnAdapter -IfIndex $ifIndex)
    foreach ($addr in $existing) {
        Remove-NetIPAddress -InterfaceIndex $ifIndex -IPAddress $addr.IPAddress -Confirm:$false -ErrorAction SilentlyContinue
    }
    Get-NetRoute -InterfaceIndex $ifIndex -AddressFamily IPv4 -ErrorAction SilentlyContinue |
        Where-Object { $_.DestinationPrefix -eq '0.0.0.0/0' } |
        Remove-NetRoute -Confirm:$false -ErrorAction SilentlyContinue
    New-NetIPAddress -InterfaceIndex $ifIndex -IPAddress $Config.StaticIp -PrefixLength $Config.PrefixLength -ErrorAction Stop | Out-Null
}

function Set-AdapterDhcp {
    param($Adapter)
    $ifIndex = $Adapter.ifIndex
    $existing = @(Get-IPv4OnAdapter -IfIndex $ifIndex)
    foreach ($addr in $existing) {
        if ($addr.PrefixOrigin -ne 'Dhcp') {
            Remove-NetIPAddress -InterfaceIndex $ifIndex -IPAddress $addr.IPAddress -Confirm:$false -ErrorAction SilentlyContinue
        }
    }
    Set-NetIPInterface -InterfaceIndex $ifIndex -AddressFamily IPv4 -Dhcp Enabled -ErrorAction Stop
    try { ipconfig /renew "$($Adapter.Name)" | Out-Null } catch { }
}

function Invoke-AddressPlan {
    param($Adapter, $Config)
    if (-not $Adapter) { return }
    if ($Reset) {
        if ($CheckOnly) {
            Add-Result WARN 'Reset' ("CheckOnly: would put '{0}' back on DHCP." -f $Adapter.Name)
            return
        }
        try {
            Set-AdapterDhcp -Adapter $Adapter
            Start-Sleep -Seconds 2
            Add-Result PASS 'Reset' ("'{0}' was set back to DHCP." -f $Adapter.Name)
        } catch {
            Add-Result FAIL 'Reset' ("Could not set '{0}' to DHCP: {1}" -f $Adapter.Name, $_.Exception.Message)
        }
        return
    }
    if ($Config.Mode -eq 'static') {
        if (Test-StaticMatches -Adapter $Adapter -Config $Config) {
            Add-Result PASS 'Static IP' ("'{0}' already has {1}/{2}." -f $Adapter.Name, $Config.StaticIp, $Config.PrefixLength)
            return
        }
        if ($CheckOnly) {
            Add-Result WARN 'Static IP' ("'{0}' is not {1}/{2}. Re-run without -CheckOnly to apply it." -f $Adapter.Name, $Config.StaticIp, $Config.PrefixLength)
            return
        }
        try {
            Set-AdapterStatic -Adapter $Adapter -Config $Config
            Start-Sleep -Seconds 1
            if (Test-StaticMatches -Adapter $Adapter -Config $Config) {
                Add-Result PASS 'Static IP' ("Applied {0}/{1} on '{2}'." -f $Config.StaticIp, $Config.PrefixLength, $Adapter.Name)
            } else {
                Add-Result FAIL 'Static IP' ("Tried to apply {0}/{1} on '{2}', but the adapter did not keep a single matching address." -f $Config.StaticIp, $Config.PrefixLength, $Adapter.Name)
            }
        } catch {
            Add-Result FAIL 'Static IP' ("Could not apply {0}/{1}: {2}" -f $Config.StaticIp, $Config.PrefixLength, $_.Exception.Message)
        }
        return
    }
    if ($Config.Mode -eq 'dhcp' -and -not $CheckOnly) {
        try {
            Set-AdapterDhcp -Adapter $Adapter
            Add-Result PASS 'DHCP' ("'{0}' is set to DHCP." -f $Adapter.Name)
        } catch {
            Add-Result FAIL 'DHCP' ("Could not set DHCP on '{0}': {1}" -f $Adapter.Name, $_.Exception.Message)
        }
    }
}

function Get-BonjourFirewallRules {
    @(Get-NetFirewallRule -ErrorAction SilentlyContinue | Where-Object {
            $_.DisplayName -match 'Bonjour' -or
            $_.DisplayGroup -match 'Bonjour' -or
            ($_.DisplayName -match 'mDNS' -and $_.DisplayName -match 'Bonjour')
        })
}

function Test-ProfileIsAny {
    param($Rule)
    $profile = [string]$Rule.Profile
    if ($profile -eq 'Any') { return $true }
    return ($profile -match 'Domain' -and $profile -match 'Private' -and $profile -match 'Public')
}

function Invoke-BonjourFirewallCheck {
    $rules = @(Get-BonjourFirewallRules)
    if ($rules.Count -eq 0) {
        Add-Result WARN 'Bonjour firewall' 'No Bonjour Service firewall rules were found. If discovery fails on a Public Ethernet profile, allow Bonjour / mDNS on all profiles.'
        return
    }
    $blocked = @($rules | Where-Object { $_.Enabled.ToString() -eq 'True' -and $_.Action.ToString() -eq 'Allow' -and -not (Test-ProfileIsAny $_) })
    $disabled = @($rules | Where-Object { $_.Enabled.ToString() -ne 'True' })
    if ($blocked.Count -eq 0 -and $disabled.Count -eq 0) {
        Add-Result PASS 'Bonjour firewall' ("{0} Bonjour rule(s) allow the Any profile." -f $rules.Count)
        return
    }
    if ($CheckOnly -or $Reset) {
        if ($blocked.Count -gt 0) {
            Add-Result WARN 'Bonjour firewall' ("{0} Bonjour allow rule(s) do not include the Public / Any profile. Public-profile Ethernet can then block mDNS discovery." -f $blocked.Count)
        }
        if ($disabled.Count -gt 0) {
            Add-Result WARN 'Bonjour firewall' ("{0} Bonjour firewall rule(s) are disabled." -f $disabled.Count)
        }
        return
    }
    try {
        foreach ($rule in $blocked) {
            Set-NetFirewallRule -Name $rule.Name -Profile Any -ErrorAction Stop
        }
        foreach ($rule in $disabled) {
            Enable-NetFirewallRule -Name $rule.Name -ErrorAction Stop
            Set-NetFirewallRule -Name $rule.Name -Profile Any -ErrorAction SilentlyContinue
        }
        Add-Result PASS 'Bonjour firewall' 'Bonjour Service firewall rules now allow the Any profile.'
    } catch {
        Add-Result FAIL 'Bonjour firewall' ("Could not update Bonjour firewall rules: {0}" -f $_.Exception.Message)
    }
}

function Get-ServiceSafe {
    param([string]$Name)
    return Get-Service -Name $Name -ErrorAction SilentlyContinue
}

function Invoke-ServiceCheck {
    $wanted = @(
        @{ Name = 'Bonjour Service'; Required = $false },
        @{ Name = 'DanteDiscovery'; Required = $true },
        @{ Name = 'conmon'; Required = $true },
        @{ Name = 'dvs.manager'; Required = $false }
    )
    foreach ($item in $wanted) {
        $svc = Get-ServiceSafe -Name $item.Name
        if (-not $svc) {
            if ($item.Required) {
                Add-Result FAIL 'Service' ("{0} is not installed. Install Dante Controller, then re-run." -f $item.Name)
            } else {
                Add-Result WARN 'Service' ("{0} is not installed. Skip this if you do not use that component." -f $item.Name)
            }
            continue
        }
        if ($svc.Status -eq 'Running') {
            Add-Result PASS 'Service' ("{0} is running." -f $item.Name)
            continue
        }
        if ($CheckOnly -or $Reset) {
            $level = if ($item.Required) { 'FAIL' } else { 'WARN' }
            Add-Result $level 'Service' ("{0} is {1}." -f $item.Name, $svc.Status)
            continue
        }
        try {
            Start-Service -Name $item.Name -ErrorAction Stop
            $svc.Refresh()
            if ($svc.Status -eq 'Running') {
                Add-Result PASS 'Service' ("Started {0}." -f $item.Name)
            } else {
                Add-Result FAIL 'Service' ("Tried to start {0}, but it is {1}." -f $item.Name, $svc.Status)
            }
        } catch {
            Add-Result FAIL 'Service' ("Could not start {0}: {1}" -f $item.Name, $_.Exception.Message)
        }
    }
}

function Find-DanteControllerPath {
    $paths = @(
        (Join-Path ${env:ProgramFiles} 'Audinate\Dante Controller\DanteController.exe'),
        (Join-Path ${env:ProgramFiles(x86)} 'Audinate\Dante Controller\DanteController.exe')
    )
    foreach ($path in $paths) {
        if ($path -and (Test-Path -LiteralPath $path)) { return $path }
    }
    return $null
}

function Invoke-LaunchController {
    param($Config)
    if ($CheckOnly -or $Reset) {
        Add-Result PASS 'Dante Controller' 'Launch skipped in this mode.'
        return
    }
    if (-not $Config.LaunchDanteController) {
        Add-Result PASS 'Dante Controller' 'launchDanteController is false, so Controller was not started.'
        return
    }
    $running = @(Get-Process -Name 'DanteController' -ErrorAction SilentlyContinue)
    if ($running.Count -gt 0) {
        Add-Result PASS 'Dante Controller' 'Dante Controller is already running.'
        return
    }
    $exe = Find-DanteControllerPath
    if (-not $exe) {
        Add-Result WARN 'Dante Controller' 'Dante Controller was not found in Program Files. Install it, then start it yourself.'
        return
    }
    try {
        Start-Process -FilePath $exe | Out-Null
        Add-Result PASS 'Dante Controller' 'Launched Dante Controller.'
    } catch {
        Add-Result FAIL 'Dante Controller' ("Could not launch Dante Controller: {0}" -f $_.Exception.Message)
    }
}

function Test-NeedsAdmin {
    param($Adapter, $Config)
    if ($CheckOnly) { return @() }
    $reasons = @()
    if ($Reset -and $Adapter) { $reasons += 'set the Dante adapter back to DHCP' }
    if (-not $Reset -and $Adapter -and $Config.Mode -eq 'static' -and -not (Test-StaticMatches -Adapter $Adapter -Config $Config)) {
        $reasons += 'apply the static Dante IP'
    }
    if (-not $Reset -and $Adapter -and $Config.Mode -eq 'dhcp') {
        $reasons += 'set the Dante adapter to DHCP'
    }
    if (-not $Reset) {
        $rules = @(Get-BonjourFirewallRules)
        $blocked = @($rules | Where-Object { $_.Enabled.ToString() -eq 'True' -and $_.Action.ToString() -eq 'Allow' -and -not (Test-ProfileIsAny $_) })
        $disabled = @($rules | Where-Object { $_.Enabled.ToString() -ne 'True' })
        if ($blocked.Count -gt 0 -or $disabled.Count -gt 0) { $reasons += 'update Bonjour firewall rules' }
        foreach ($name in @('Bonjour Service', 'DanteDiscovery', 'conmon', 'dvs.manager')) {
            $svc = Get-ServiceSafe -Name $name
            if ($svc -and $svc.Status -ne 'Running') { $reasons += ("start {0}" -f $name); break }
        }
    }
    return $reasons
}

function Show-Summary {
    $pass = @($script:Results | Where-Object { $_.Level -eq 'PASS' }).Count
    $warn = @($script:Results | Where-Object { $_.Level -eq 'WARN' }).Count
    $fail = @($script:Results | Where-Object { $_.Level -eq 'FAIL' }).Count
    Write-Host ''
    Write-Host '========== Dante QuickStart summary ==========' -ForegroundColor Cyan
    Write-Host ('PASS {0}   WARN {1}   FAIL {2}' -f $pass, $warn, $fail)
    if ($fail -gt 0) {
        Write-Host 'Fix the FAIL items, then run DanteQuickStart.bat again.' -ForegroundColor Red
        return 1
    }
    if ($warn -gt 0) {
        Write-Host 'Ready with warnings. Read the WARN lines before the show.' -ForegroundColor Yellow
        return 0
    }
    Write-Host 'All checks passed.' -ForegroundColor Green
    return 0
}

# --- main ---
Write-Host 'AgentOnStage Dante QuickStart' -ForegroundColor Cyan
Write-Host 'Independent utility by AgentOnStage; not affiliated with or endorsed by Audinate.'
Write-Host ''

$code = 1
try {
    $scriptDir = Get-ScriptDirectory
    $config = Read-QuickStartConfig -Directory $scriptDir
    $adapter = Find-DanteAdapter -Config $config
    $danteIndex = 0
    if ($adapter) { $danteIndex = [int]$adapter.ifIndex }

    $adminReasons = @(Test-NeedsAdmin -Adapter $adapter -Config $config)
    if ($adminReasons.Count -gt 0 -and -not (Test-IsAdmin)) {
        $elevated = Request-Elevation -Reasons $adminReasons
        if (-not $elevated) {
            Add-Result WARN 'Elevation' 'Continuing in check mode because Administrator rights were not granted.'
            $CheckOnly = $true
        }
    }

    Invoke-TailscaleCheck -Config $config -DanteIfIndex $danteIndex
    if ($adapter) {
        Invoke-AddressPlan -Adapter $adapter -Config $config
        $adapter = Get-NetAdapter -Name $adapter.Name -ErrorAction SilentlyContinue
    }
    Test-AdapterLinkAndIps -Adapter $adapter
    Invoke-BonjourFirewallCheck
    Invoke-ServiceCheck
    Invoke-LaunchController -Config $config
    $code = Show-Summary
} catch {
    Add-Result FAIL 'Runtime' $_.Exception.Message
    $code = Show-Summary
}

Write-Host ''
Write-Host 'Press Enter to close.'
try { [void][System.Console]::ReadLine() } catch { }
exit $code
