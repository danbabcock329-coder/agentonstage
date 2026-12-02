---
title: "Select a Datapath Fx4 input over REST"
slug: select-a-datapath-fx4-input-over-rest
category: "LED/Video"
tools: ["Datapath Fx4", "HTTP"]
difficulty: Intermediate
source_url: https://datapathsoftware.com/supportdownloads/windows/datapathfx4-sdk/FX4%20REST%20API.html
labels: ["Commercial product"]
summary: "The Fx4 REST page takes JSON GET and POST. POST /PreferredInput.cgx sets Input. Success is Success true, and HTTP status stays 200 on an error."
---

## What it does

Datapath's Fx4 REST page says the unit is configured with HTTP GET and POST, and that no Datapath library is required. GET replies and POST bodies are JSON. The page does not name a TCP port. Paths are rooted on the unit, such as `GET /SerialNumber.cgx`.

A successful POST body is `{"Success":true}`. An error body looks like `{"Success":false,"ErrorMessage":"Invalid input","ErrorCode":-9}`. The page says the HTTP status is 200 either way, so the client has to read `Success`. Error code −9 is the example it gives for a GET that needs an input number and did not get a legal one.

`GET /PreferredInput.cgx` returns an `Input` number. The example body is `{"Input":0}`. `POST /PreferredInput.cgx` with `{"Input":0}` selects that input as the preferred source. If that input has no signal, the page says the unit falls back in the order 2, then 0, then 1. A JSON `null` means no preferred input. `GET /ActiveInput.cgx` is the input actually in use, and `null` means none of the inputs have a signal.

`POST /OutputImageSource.cgx` sets one output's image source. The body is `Output` and `Source`. The page says `Source` must be `InputCapture`, `Colourbars`, `Greyscale`, `MovingColourbars`, `MovingGreyscale`, or `FlatColour`. The example sets output 0 to `InputCapture`.

If a password is set, every POST needs a `Password` member that matches it. A mismatch returns `ERR_INVALID_PASSWORD`. `POST /SaveSettings.cgx` writes the settings to flash so they survive a reboot. The page warns not to call it often: the Fx4 supports a minimum of 10,000 writes and typically 100,000.

## How to set it up

1. Send `GET /SerialNumber.cgx` and confirm a JSON body with `SerialNumber`. The REST page does not print a port number. Use the HTTP service the unit is already answering on.
2. Read `GET /PreferredInput.cgx` and `GET /ActiveInput.cgx` before you change anything. `ActiveInput` is the input with signal. A preferred input with no signal falls back in the order 2, 0, 1.
3. Prefer an input with `POST /PreferredInput.cgx` and a JSON body `{"Input":0}`. Read the response body. `Success` true is the success the page prints. HTTP 200 is also what an error returns.
4. Put an output on the captured input with `POST /OutputImageSource.cgx` and `{"Output":0,"Source":"InputCapture"}`. The other legal `Source` strings are the test patterns named on that section.
5. If the unit has a password, add `Password` to every POST. Call `POST /SaveSettings.cgx` only when you need the change after a reboot. The page says the flash has a limited write life.

Source: [Fx4 REST API](https://datapathsoftware.com/supportdownloads/windows/datapathfx4-sdk/FX4%20REST%20API.html).

## FAQ

### Does HTTP 200 mean the set worked?
No. The page says the status is 200 for an error and for a success. Read `Success` in the JSON. The invalid-input example is `Success` false, `ErrorCode` −9, and `ErrorMessage` `Invalid input`.

### What does a null input mean?
On preferred input, the page says `null` means no preferred input. On active input, `null` means none of the inputs have a signal.

### Where is the port number?
The REST page does not name one. It documents the paths, the JSON, and the rule that POST errors still come back as HTTP 200.
