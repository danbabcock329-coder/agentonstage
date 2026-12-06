---
title: "Take a Viz Flowics overlay in over HTTP"
slug: take-a-viz-flowics-overlay-in-over-http
category: "LED/Video"
tools: ["Viz Flowics", "HTTP"]
difficulty: Intermediate
labels: ["Commercial product"]
source_url: https://support.flowics.com/en/articles/15393535-quick-start-guide-for-developers
summary: "Viz Flowics takes an overlay on air with PATCH and state in. The graphics token is in the URL. Wait 200 to 300 ms after a text update before the take."
---

## What it does

Viz Flowics' developer quick start says a published Graphics Package is controlled with the Graphics Token in the URL. There is no extra auth header. The token is generated in the Remote Control interface: Workspace Settings, API Token, Generate Token. The package has to be published first, and the overlay you will drive needs a Control API ID.

List overlays with `GET https://api.flowics.com/graphics/{graphicsToken}/control/overlays`. The quick start says the array includes `id` and `integrationId`. Take one on air with `PATCH` to that same URL. The body is a JSON array. The quick start's example is one object, `id` set to the overlay id and `state` set to `in`. `state` `out` takes that overlay off air.

Text is the same PATCH. Add `controls`, and under the element's Control API ID set `value` to the string. The quick start's example value is `John Smith`. The Control API ID is assigned in the Graphics Editor inspector, after Show on Remote Control is enabled, and the package has to be published again before that id answers.

The quick start's timing note is the one that matters on a live lower third: update the text, wait 200 to 300 ms, then send `state` `in`. It says sending both at once can flash the old copy. A 404 means the token is wrong or the package is gone. A 200 that changes nothing means the overlay is not active or the package was not published after the last edit. [Show H2R Graphics over its HTTP API](/use-cases/show-h2r-graphics-over-its-http-api) is a local rundown on port 4001. Flowics is this hosted PATCH.

## How to set it up

1. Publish the Graphics Package. In Remote Control, open Workspace Settings and generate an API token. The quick start says that token is the credential, and it lives in the path.
2. `GET /graphics/{graphicsToken}/control/overlays` and copy the `id` of the overlay you mean to take. The quick start says that array includes `id` and `integrationId`, and that those are the values later calls use.
3. On a rehearsal output, `PATCH` the overlays URL with `[{"id":"YOUR_OVERLAY_ID","state":"in"}]`, then the same call with `state` `out`. The quick start prints that array as the request body.
4. To change a name, assign a Control API ID on that text element, enable Show on Remote Control, and republish. PATCH `controls` with that id, wait 200 to 300 ms, then PATCH `state` `in`.
5. Keep the token out of logs and shared button labels. It is the credential, and it sits in the path. The quick start says a 404 means the token is invalid or the package was deleted. Check it in Workspace Settings.

Source: [Viz Flowics quick start for developers](https://support.flowics.com/en/articles/15393535-quick-start-guide-for-developers).

## FAQ

### Which HTTP method takes an overlay in?
PATCH, to `https://api.flowics.com/graphics/{graphicsToken}/control/overlays`. The body is an array. `state` `in` takes it on. `state` `out` takes it off.

### Why did the old name appear for a frame?
The quick start says an update and a take sent together can race. It tells you to PATCH the new `controls` value, wait 200 to 300 ms, then PATCH `state` `in`.

### Why did a 200 change nothing on air?
The error table says the overlay is not active, or the package was not published after the last edit. Publish again and recheck `GET` on `/control/overlays`.
