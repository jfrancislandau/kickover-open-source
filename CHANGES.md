# Changes

What Kickover changed in uBlock Origin and in the filter lists it ships, newest first. Each entry gives the date of
the change in Kickover's build. "Beam" is Kickover's working name.

## 2026-12-16

- Kickover's settings for uBlock Origin (`tv/kickover/admin.json`, revision 8) are the store edition's own: the same
  filter lists, and no filters of Kickover's own yet.
- A dated note of the changes, `CHANGED-FOR-KICKOVER.txt`, is added to the extension's top folder, and the changed
  scripts (`js/start.js`, `js/vapi-background.js`) get a first line pointing to it. Comments in the changed code name
  Kickover.

## 2026-12-14

- The store edition leaves Peter Lowe's ad server list (`plowe-0`) out: it is taken out of `admin.json`'s filter
  lists, and its copy in the release (`assets/thirdparties/pgl.yoyo.org/`) is removed. The phone's filter files no
  longer include it either.

## 2026-12-13

- uBlock Origin is built into the app from its signed release (`upstream/`), with Kickover's settings
  (`tv/kickover/admin.json`) read by `tv/kickover/adminStorage.js` in place of uBlock Origin's `vAPI.adminStorage`.
- On its first start, pages wait for the filter lists (`js/start.js`).
- The extension's version gets `admin.json`'s `beamRevision` as a fourth number.
- uBlock Origin lets held requests go after 60 seconds (`vAPI.Net.suspend` in `js/vapi-background.js`).
- The phone app's filter files are compiled from the lists in uBlock Origin's release, Kickover's own filters and
  HaGeZi's Pop-Up Ads list (`build.gradle`, task `phoneFiltersStore`).
