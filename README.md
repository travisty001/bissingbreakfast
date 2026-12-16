# BissingHouse · Breakfast ordering

[Heritage guest menu, historical sources, testing and hosting release](HERITAGE.md)

[Guest menu](https://bhbreakfastmenu.web.app/) · [Systems dashboard repository](https://github.com/travisty001/bissing-systems-dashboard)

The guest menu collects breakfast selections and serving times. The kitchen dashboard organizes incoming orders. The React interface lives in `src/`. Firebase configuration lives in `firebase.json` and backend functions live in `functions/`.

## Local development

Run `npm ci` and `npm run dev` from the repository root. Run `npm run build` to build the interface. Review Firebase configuration before testing orders because connected services can send real alerts.

## Operations

- [Menu hours and overrides](MENU_OVERRIDE.md)
- [Notification migration](ALERT_CHANNEL_MIGRATION.md)
- [Room backgrounds](ROOM_BACKGROUNDS.md)

Use `main` as the baseline. Keep credentials and guest records out of commits. Check hosting and backend changes separately before deployment.
