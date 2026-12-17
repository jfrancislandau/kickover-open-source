# Where uBlock Origin comes from

`ublock-origin-1.77.4.xpi` is uBlock Origin 1.77.4 for Firefox, as the uBlock Origin project publishes it: the file
`uBlock0_1.77.4.firefox.signed.xpi` of its GitHub release, signed by Mozilla (the signature is in its
`META-INF/`). Kickover uses it unchanged as the starting point; `tv/changes.diff` shows what Kickover's build changes.

- SHA-256: `5ffd52b863d5a02a639423e90252f7a7f8866c5599e360970f4d1f69dfc4b74a` (the same digest GitHub lists for that release file)
- Release: https://github.com/gorhill/uBlock/releases/tag/1.77.4
- uBlock Origin's source code, at that release: https://github.com/gorhill/uBlock/tree/1.77.4
- Its filter lists' source: https://github.com/uBlockOrigin/uAssets
- Author: Raymond Hill and contributors. License: GNU GPL version 3 or later (`LICENSE.txt`).

The release's `.wasm` files come with their `.wat` sources next to them.
