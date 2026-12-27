# AniManxwa server address

`api.js` is the single source of truth for the API URL. Change the
`window.ANIMANXWA_API` value there when moving the API to another host.

The site, reader, app, and bot load this central file. Browser clients check it
every 10 minutes and reload with the new URL when it changes; the bot refreshes
its cached URL every 10 minutes.

`server.zerion.uz` displays the current API URL as plain text.
