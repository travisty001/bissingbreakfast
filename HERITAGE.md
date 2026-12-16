# Breakfast at Bissing House

The guest menu uses the existing Firebase Hosting site, Cloud Run API, kitchen dashboard and notification flow. This branch changes the client only. No schema migration, secrets or new kitchen items are required.

## Review before release

- Use Node 22.12+ and `npm ci`, then `npm run dev -- --host 127.0.0.1`. With no Vite environment overrides, the development banner indicates simulated service hours and order responses. Use fictional notes. This mode does not persist test orders.
- The root and invalid or conflicting links prompt a QR rescan. No guest room selector is available. Use `/?room=Bissing`, `/?room=Basgall` or `/?room=TeaRose`. Path links such as `/TeaRose` also work. The URL identifies a suite, so anyone with another valid link can open it. This does not authenticate occupancy. Kitchen routes remain `/admin` and `/kitchen`.
- The production build **uses the real API**. Never manually submit test orders from `npm run preview`. The browser tests intercept network traffic before navigation.
- Run `npm run build`, `npm run lint` and `(cd functions && npm ci --ignore-scripts && node --test *.test.js)`. The Functions tests mock external systems. Ignoring scripts here is for isolated testing only.
- Serve the build on loopback with `npm run preview -- --host 127.0.0.1 --port 5177 --strictPort`. In another shell run the following with Playwright installed separately and Chromium available.

```sh
test_dir=$(mktemp -d)
npm install --prefix "$test_dir" playwright
export NODE_PATH="$test_dir/node_modules"
export CHROMIUM_PATH=/usr/bin/chromium
node tests/ordering-browser.cjs
node tests/victorian-interactions.cjs
```

After release approval, verify the selected Firebase project is `bhbreakfastmenu` and build from the reviewed commit with a clean production environment. Release **hosting only** with `firebase deploy --only hosting --project bhbreakfastmenu`. Check the root, room QR links and kitchen dashboard without submitting a live order. Firebase Hosting release history provides rollback to the prior version. No deployment is part of branch review.

## Welcome guide

Open `/guide/` for stay details, the story collection and a walk downtown, independent of breakfast service hours. The guest menu links to the guide, keeping any in-progress plate in memory for the same visit. A reload clears unsent selections. Only a guide opened with a single valid suite identifier links back to that suite’s menu. The standalone guide asks guests to use their room QR. There is no suite chooser. Contact, parking, Wi-Fi and arrival information come from the [inn FAQ](https://bissinghouse.com/).

## Guest experience

The kitchen receives the existing main, sides, drinks and special-request strings. The Carpenter’s Plate, Basgall Stack and Tea Rose Crêpes are modern suggestions assembled from existing options. The names do not claim a historical recipe. Guests can change all selections before review. Copying guest one skips notes. Only a room and service-date specific order identifier is saved by this interface, and saved orders reopen on the same browser. The service accepts one active request per suite and date. Continental is a single room request. Ordering follows Hays time and the existing override.

The confirmation forecast uses the [National Weather Service grid](https://api.weather.gov/points/38.873,-99.329) for Hays. Forecast failure leaves the receipt intact. The previous client-side WeatherAPI credential is absent from this guest interface. It remains in Git history and should be retired by its owner after checking other integrations.

## Historical notes and artwork

- [History of Our Home](https://bissinghouse.com/the-bissing-house) identifies the 1909 builder, Basgall tenure and furnishings, Tea Rose Inn and The Inn at 117. [The inn](https://bissinghouse.com/) describes its porch, downtown setting and breakfast.
- [Justus Bissing, Jr. Historic District, National Register nomination](https://npgallery.nps.gov/NRHP/GetAsset/NRHP/03001495_text#page=10), section 8, records clock lore, the dulcette and the electric light plant. The nomination describes a separate 1920 residence. The menu makes no National Register claim for the inn and no claim about the location of a surviving clock.
- [Alex E. Bissing in A Standard History of Kansas and Kansans](https://usgenwebsites.org/KSGenWeb/archives/1919ks/b/bissinae.html), 1919, p. 2213, covers Catherine, the brothers, retail and civic life. Accounts differ on migration year, so none is assigned.
- The cover uses the supplied framed photograph (4267.jpg). CSS rotates, crops and adjusts the displayed print. The JPEG is unmodified and the date is unknown. The china and food illustrations are new AI-generated artwork. Suite thumbnails come from the existing room photos. Local EB Garamond and DM Sans fonts are distributed with their OFL notices in `public/heritage`.


## Basgall edition

The twelve additional stories cover Hays history. These records do not establish which individuals lived at 117 West 13th.

- [Joseph B. Basgall, 1919](https://usgenwebsites.org/KSGenWeb/archives/1919ks/b/basgaljb.html) describes the family, store, and civic work.
- [The H.C.C. Journal, September 1926](https://core-docs.s3.amazonaws.com/documents/asset/uploaded_file/1767664/The_H.C.C._Journal_-_September_20__1926.pdf#page=4) carries the grocer’s three-line advertisement.
- [The Marian, October 1949](https://core-docs.s3.amazonaws.com/documents/asset/uploaded_file/1767918/The_Marian_-_October_1949.pdf#page=3) gives the delivery slogan and phone number.
