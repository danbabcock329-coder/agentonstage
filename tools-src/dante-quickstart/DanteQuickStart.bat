@echo off
rem AgentOnStage Dante QuickStart launcher
rem Double-click this file. Extra flags are passed through, for example:
rem   DanteQuickStart.bat -CheckOnly
rem   DanteQuickStart.bat -Reset
setlocal EnableExtensions
cd /d "%~dp0"
set "PS=%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe"
if not exist "%PS%" set "PS=powershell.exe"
if not exist "%~dp0DanteQuickStart.ps1" (
  echo ERROR: DanteQuickStart.ps1 was not found next to this launcher.
  echo Keep DanteQuickStart.bat and DanteQuickStart.ps1 in the same folder.
  pause
  exit /b 1
)
"%PS%" -NoProfile -ExecutionPolicy Bypass -File "%~dp0DanteQuickStart.ps1" %*
exit /b %ERRORLEVEL%
