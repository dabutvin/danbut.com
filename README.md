# danbut.com

Continuously deploying to http://danbut.com from the master branch

## Local Development

### Prerequisites

- Node.js

### Setup

```bash
npm install
```

### Running Locally

Generate the site and start the dev server with hot reload:

```bash
npm run gen
npm run serve
```

This will open the site in your browser and automatically reload when you make changes to files in `src/`.

## Notes

- I believe that good things come from solving your own problems and even better things come from solving them for everyone.

## /psp: PSP Classifieds beta signup

[danbut.com/psp](https://danbut.com/psp/) is a small standalone microsite for the [PSP Classifieds](https://github.com/dabutvin/psp) iPhone app, where people leave an email to get a TestFlight invite. Its pages live in `src/psp/` with their own layout (`src/psp/layout.jst`) and styles (`src/css/psp.less`), so they don't pick up the main site's header and nav. Each page names its `<title>` in a leading `<!-- title: ... -->` comment.

The signup form is a [Netlify Form](https://docs.netlify.com/manage/forms/setup/) named `psp-beta`, so there's no backend. Netlify needs two things switched on once, in the Netlify UI for this site:

1. **Forms → Enable form detection**, then redeploy so Netlify finds the form in the built HTML.
2. **Site configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → Email notification**, for the `psp-beta` form, to get an email for each signup.

Submissions also show up under **Forms → psp-beta**. To let someone in, add their email to the external TestFlight group: see "TestFlight testers" in the psp repo's `PSPClassifieds/README.md`.
