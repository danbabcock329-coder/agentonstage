---
title: "Change a Pixotope show over the gateway"
slug: change-a-pixotope-show-over-the-gateway
category: "LED/Video"
tools: ["Pixotope", "HTTP"]
difficulty: Intermediate
source_url: https://help.pixotope.com/phc/26.3/how-to-use-pixotope-gateway
labels: ["Commercial product"]
summary: "Pixotope Gateway listens on port 16208. ChangeShow on /gateway/latest/publish opens a show that is already on disk. Encryption turns the gateway off."
---

## What it does

Pixotope's gateway guide for the 26.3 help set describes an HTTP relay onto Data Hub. Pixotope Daemon starts the gateway on every Pixotope machine. The guide says the gateway is not available when encryption is in use. The listen port in that guide is 16208, and the text says the port can be configured.

The main call is an HTTP POST with a JSON body and with empty HTTP headers allowed. The URL pattern is `http://[IPAddress]:[Port]/gateway/publish`. The localhost example is `http://localhost:16208/gateway/publish`. The body has `Topic` and `Message`. The guide says Gateway fills in sender fields, and that it sets the `ID` on a Call, so you do not send those. Attachment objects are not supported. A `Call` waits for the matching `CallResult`. A `Set` returns as soon as the publish is accepted.

The guide's Set example writes `State.General.CompositingColorSpace` on target `Store` to the value `Video`:

```json
{"Topic":{"Type":"Set","Target":"Store","Name":"State.General.CompositingColorSpace"},"Message":{"Value":"Video"}}
```

Some calls also fit in a URL. The guide says this GET form cannot carry every structure a POST can, and that a version segment such as `latest` is the older URL shape. Those versioned URLs still work. The Store API page for shows uses that form for `ChangeShow`. `ChangeShow` changes the open show, and the show must already exist on disk. The parameter is `ShowName`. The page's try-it URL is:

`http://localhost:16208/gateway/latest/publish?Type=Call&Target=Store&Method=ChangeShow&ParamShowName=MyShow`

That page says to replace `localhost` with the machine address for a remote call, and it marks the URL as executing immediately if you open it in a browser. The documented response type is `CallResult`, with `ExecutedOn` `Store`, `Method` `ChangeShow`, and `Result` null.

`CreateShow` is a different method. It creates a show, switches to it, and takes `ShowName` plus `Project`, the path of a `.uproject` file.

## How to set it up

1. Use a Pixotope machine where encryption is off. The gateway guide says the gateway is not available when encryption is in use. Confirm something is listening on port 16208, or on the port you configured.
2. For a value change, POST JSON to `http://<host>:16208/gateway/publish`. The guide's color-space example sets `State.General.CompositingColorSpace` on `Store` to `Video`.
3. To open an existing show, call `ChangeShow` on `Store`. The Store page's URL passes `Type=Call`, `Target=Store`, `Method=ChangeShow`, and `ParamShowName`. The show has to be on disk already.
4. Do not paste that URL into a browser until the show name is the one you mean to open. The Store page says the link executes immediately.
5. Use `CreateShow` when the show does not exist yet. Pass `ShowName` and `Project`. That method creates the show and switches to it.

Source: [How to use Pixotope Gateway](https://help.pixotope.com/phc/26.3/how-to-use-pixotope-gateway) and [Store API calls](https://help.pixotope.com/phc/26.3/store-api-calls).

## FAQ

### Does ChangeShow create the show?
The Store page says `ChangeShow` changes the open show and that the show must already exist on disk. `CreateShow` is the call that creates a show and switches to it.

### Why does the example URL contain /latest/ if that form is deprecated?
The gateway guide says a version segment is the older URL and that versioned URLs still work. The Store page's try-it link uses `/gateway/latest/publish`. The POST example on the gateway page uses `/gateway/publish` with no version segment.

### Can this run while encryption is on?
The gateway guide says Pixotope Gateway is not available when encryption is in use.
