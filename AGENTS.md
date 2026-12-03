# Date URL block

- This repository exists only to build an uploadable Wiki.js 3.x `.wkblock`.
  Keep the npm project private. Do not add a standalone app or an npm library.
- Build without a Wiki.js checkout. Keep Lit and the build tools in
  `devDependencies`. Bundle Lit into the `.wkblock` because Wiki.js does not
  install npm dependencies from a block package.
- Keep the block key `date-url` and the tag `<block-date-url>`. The block shows
  a date picker and a button. The block replaces each `{date}` in `urlTemplate`
  with the selected date in `YYYY-MM-DD` format. `buttonTitle` sets the button
  text. The button opens the resulting URL in the same tab.
- Keep the build and upload steps in `README.md`. Run `npm ci --include=dev` and
  `npm run build` to produce `dist/block-date-url.wkblock`. Run `npm test` to
  check the package format.
- Keep fixes within the `.wkblock` when possible. Do not assume the user can
  change the Wiki.js frontend. If Wiki.js never imports the block module, say
  so: the package cannot make its own code run.
