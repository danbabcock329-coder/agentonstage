---
title: "Drive an Unreal level over Remote Control"
slug: drive-an-unreal-level-over-remote-control
category: "LED/Video"
tools: ["Unreal Engine", "HTTP"]
difficulty: Intermediate
source_url: https://dev.epicgames.com/documentation/en-us/unreal-engine/remote-control-quick-start-for-unreal-engine
labels: ["Experimental"]
summary: "Unreal's Remote Control API listens on HTTP port 30010 after WebControl.StartServer. PUT /remote/object/property reads a property. Epic marks the API Beta."
---

## What it does

Epic's Remote Control quick start, written for Unreal Engine 5.9, shows a web client reading and changing a level while the editor is open. The page marks the feature Beta. The HTTP server listens on port 30010. If that port is taken, Project Settings, Web Remote Control, is where the Remote Control HTTP Server Port is changed. The server does not run until you start it. In the Output Log command line, `WebControl.StartServer` starts it, `WebControl.StopServer` stops it, and `WebControl.EnableServerOnStartup` starts it whenever the project opens in the editor, in Play In Editor, or in `-game`.

The quick start's first call is a PUT, not a GET, to `http://localhost:30010/remote/object/property`. The body names an `objectPath`, `access` set to `READ_ACCESS`, and a `propertyName`. The worked property is `RelativeRotation` on the template map's directional light. The response body is a `RelativeRotation` object with `Pitch`, `Yaw`, and `Roll`. The same page says that property is `BlueprintReadOnly`, so a change goes through `PUT /remote/object/call` with `functionName` `SetRelativeRotation` and a `parameters` object. `generateTransaction` true records the call so it can be undone.

The preset reference is a narrower surface. `GET http://localhost:30010/remote/preset/MyPreset` returns the exposed properties and functions. A missing preset returns JSON with `errorMessage` and the text `Preset insert_preset_name could not be found.` A property read is `GET /remote/preset/MyPreset/property/` plus the display name. The page's read example uses `Directional Light Rotation`. The PUT example on that same page uses the path `Directional Rotation Light`. Those two strings are not the same. Use the display name the GET returned.

The server binds to `127.0.0.1` by default, so only the machine running Unreal can connect. The quick start says to set `DefaultBindAddress` under `[HTTPServer.Listeners]` in `DefaultEngine.ini` when another machine on the LAN should connect, and it prints `0.0.0.0`. The same page says not to open that port to the public internet.

## How to set it up

1. In the editor, enable the Remote Control API plugin. The quick start places it in the Messaging category, and it warns that the plugin is Beta. Restart the editor when it asks.
2. Open the Output Log and run `WebControl.StartServer`. The quick start says the server then listens on port 30010.
3. PUT `http://localhost:30010/remote/object/property` with `access` `READ_ACCESS` and the `objectPath` and `propertyName` you want. The quick start's example property is `RelativeRotation`.
4. Change a callable function with PUT `http://localhost:30010/remote/object/call`. The example function is `SetRelativeRotation` with `NewRotation` pitch, yaw, and roll, and `generateTransaction` true.
5. For a preset, GET `/remote/presets`, then GET `/remote/preset/` plus the preset name. Read a property with the display name from that payload. The PUT example path on the preset page does not match the GET example's display name.

Source: [Remote Control quick start](https://dev.epicgames.com/documentation/en-us/unreal-engine/remote-control-quick-start-for-unreal-engine), the [HTTP reference](https://dev.epicgames.com/documentation/en-us/unreal-engine/remote-control-api-http-reference-for-unreal-engine), and the [preset HTTP reference](https://dev.epicgames.com/documentation/en-us/unreal-engine/remote-control-preset-api-http-reference-for-unreal-engine).

## FAQ

### Is the read a GET?
The quick start sends the property read as PUT to `/remote/object/property` with `access` set to `READ_ACCESS`. Preset routes are different: listing presets and reading one exposed property are GET.

### Who can connect on a fresh project?
The quick start says the bind address is `127.0.0.1`, so only that computer. `DefaultBindAddress=0.0.0.0` under `[HTTPServer.Listeners]` is the change it prints for other machines. It also says not to expose the port on the open internet.

### Why would SetRelativeRotation be required for a rotation?
The quick start says `RelativeRotation` on that light component is `BlueprintReadOnly`, so the write is a call to `SetRelativeRotation` on `/remote/object/call` rather than a direct property write.
