# Date URL for Wiki.js 3.x

Date URL shows a date picker and a button. The button opens the URL in the same
tab. It replaces each `{date}` with the selected date in `YYYY-MM-DD` format.

## Build and install

This project only builds a `.wkblock` file. Use Node.js 24 or later and npm.
From this directory, run:

```sh
npm ci --include=dev
npm run build
```

Upload `dist/block-date-url.wkblock` under **Administration → Content Blocks →
Install Block**. The build bundles Lit into the file. The wiki does not need npm
or a copy of this project.

## Use the block

In the block picker, choose **Date URL**. Set **URL Template** and **Button
Title**, or add this to a Markdown page:

```markdown
::block-date-url{urlTemplate="/reports/{date}" buttonTitle="Open report"} ::
```

Use a relative URL or an absolute HTTP or HTTPS URL. If you omit `buttonTitle`,
the button says **Open**.

Run `npm test` to build the package and check its format. To release a new
version of the block, update the version in `package.json` and
`package-lock.json` with `npm version`, then build the package again.

The block and its helpers come from Wiki.js 3.x. See [LICENSE](LICENSE).
