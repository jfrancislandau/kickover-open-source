# Kickover: open-source parts

Kickover is an app for Android TV and Android phones by Francis Automations LLC: you send a web video from your phone, and the TV
plays it, with the page's ads blocked. The app itself is not open source. This repository holds the open-source parts
it ships and their source code, as their licenses ask. Its address: https://github.com/jfrancislandau/kickover-open-source


- **`tv/ublock/`**: uBlock Origin 1.77.4 exactly as it ships inside Kickover's TV app, changed for Kickover.
  uBlock Origin is by Raymond Hill and contributors, under the GNU General Public License version 3 or later
  (`LICENSE.txt`). The uBlock Origin project does not make or endorse Kickover.
- **`upstream/`**: the uBlock Origin release Kickover starts from, unchanged, and where its source code lives
  (`upstream/SOURCE.md`).
- **`tv/kickover/`**: Kickover's settings for uBlock Origin (`admin.json`: which filter lists), the settings reader
  that replaces uBlock Origin's (`adminStorage.js`), and the dated note of the changes that ships inside the
  extension (`CHANGED-FOR-KICKOVER.txt`).
- **`phone/filters/`**: the two filter files inside Kickover's phone app, made from the filter lists in uBlock
  Origin's release, Kickover's own filters (`phone/kickover/filters.txt`) and HaGeZi's Pop-Up Ads list
  (`phone/lists/`). They are changed copies of lists under the GNU GPL version 3, so they are under it too.
- **`build.gradle`**: the build steps that make `tv/ublock/` and `phone/filters/` from the files above, copied word
  for word from Kickover's build.
- **`tv/changes.diff`**: every change from the upstream release to `tv/ublock/`, as a diff.
- **`CHANGES.md`**: what Kickover changed and when.
- **`geckoview/SOURCE.md`**: where the source code of Kickover's browser engine (Mozilla GeckoView, unchanged) is.
- **`notices/`**: the open-source notices both apps show, with every license.

This version matches Kickover's store build 63ab2797 of 2026-12-17. Each Kickover release that changes any of these
parts gets a tag here.

## Rebuild it

With JDK 17 and Gradle 9 (tested with Gradle 9.9.4):

    gradle ublockStore phoneFiltersStore

`build/tv/ublock/` then matches `tv/ublock/`, and `build/phone/filters/` matches `phone/filters/`, byte for byte.
`SHA256SUMS` lists every file here.

## What Kickover changed in uBlock Origin

1. Android's GeckoView has no managed storage, so uBlock Origin's reader of admin settings (`vAPI.adminStorage` in
   `js/vapi-background.js`) is replaced by one that reads `beam/admin.json` from inside the extension
   (`tv/kickover/adminStorage.js`). "Beam" is Kickover's working name.
2. When uBlock Origin holds network requests while it loads its filter lists, it lets them go after 60 seconds, so a
   load that dies can't leave every page hanging (`vAPI.Net.suspend` in `js/vapi-background.js`).
3. On its very first start, pages wait for the filter lists as on every later start (`js/start.js`).
4. The extension's version gets a fourth number, `beamRevision` from `admin.json`, so the browser reloads it when the
   settings change. uBlock Origin still sees its own version.
5. Peter Lowe's ad server list is left out: it is taken out of the settings, and its copy in the release is removed.
6. A dated note of these changes is added to the extension (`CHANGED-FOR-KICKOVER.txt`), with a line pointing to it at
   the top of each changed script. Comments in the changed code say "Kickover".

## Licenses

- uBlock Origin, its filter lists and everything built from them here: GNU GPL version 3 or later (`LICENSE.txt`).
  The libraries, fonts and lists inside uBlock Origin keep their own licenses; see `notices/`.
- EasyList and EasyPrivacy are offered under GPL-3.0 or CC BY-SA 3.0; Kickover uses them under GPL-3.0. Credit:
  The EasyList authors (https://easylist.to/).
- Kickover's files here (`tv/kickover/`, `phone/kickover/`, `build.gradle`): GNU GPL version 3 or later.

Questions: francisautomations@gmail.com
