# GUARDIAN — Public Wiki

This repository is the public dissemination site for GUARDIAN: a project
by Naeural SRL (Ratio1) delivering a reusable toolkit and benchmark for
resource-aware operational AI on commodity edge and low-end VPS
infrastructure. It is a [Docusaurus](https://docusaurus.io/) v3 site
(wiki + news blog), deployed on the Ratio1 network.

Everything in this repository is public once pushed.

## Publication boundaries

- `src/components/FundingStatus.tsx` holds the canonical project-status
  wording (support through the ELIAS 2nd FSTP Open Call, the call ranking
  and the project period). The landing page, the Evaluation Result page and
  the July news post render the funding status component. When it changes,
  check the other pages that mention a funding fact or a project date.
- Use the standard funding acknowledgement from
  `src/components/FundingAcknowledgement.tsx`. The August and November news
  posts also carry the acknowledgement inline. The site footer carries both
  prescribed statements. The funding paragraph reproduces the text given in
  article 6.1 with the project name filled in. The website disclaimer expresses the article’s separate
  requirement on authors’ views and liability. Grant agreement No. 101120237 belongs to ELIAS, the parent
  Horizon Europe project; always attribute it to ELIAS.
- Describe the ELIAS method that GUARDIAN reuses and the handover that
  GUARDIAN plans. Name MONSSON and Hyperfy in their proposed pilot roles.
  Publish statements about a partner's systems or agreement only when that
  partner has confirmed them in writing.
- For funding and contract details, use only the prescribed funding
  acknowledgement and the project period, 1 July to 31 December 2026.
- Partner logos, quotes, interface captures, client imagery and operational
  data need explicit approval for each use.
- Do not publish names, photos or quotes of individuals without their
  written approval.
- The site footer shows, on every page, the European Union emblem with the
  statement "Funded by the European Union" and the ELIAS project logo, side
  by side, followed by the funding statement, as article 6.1 of the funding
  agreement asks. Use the official emblem file
  (`static/img/eu-emblem-funded-by-the-eu.png`, the version for dark
  backgrounds) and the official logo file (`static/img/elias-logo.svg`)
  unmodified, in proportion and without links, with clear space between
  them and the emblem at least as high as the logo. The logo has dark
  colors, so it sits on a small white panel. Do not combine either mark with
  other marks or text, use no other logo to highlight EU support, and show
  the emblem at least as prominently as any other logo displayed with it.
  Keep the statement wording unchanged.
  When the node's environment gives a valid node id, the
  footer also shows a text line with that id below the licence line, never
  next to the emblem (see `DEPLOY.md`). The node's id is published on purpose.
  No other detail of the node is published: not its address, not its
  resources, not the tunnel's settings.
- Do not add any other third-party logo or mark without explicit approval
  for that use.
- State what GUARDIAN did and when. For each next step, name who plans to
  take it. Identify targets, assumptions, estimates and provisional
  interpretations. Keep each proposal requirement and its date. Use a dash
  when there is no recorded next step.
- Describe test conditions, how to read a result and safeguards for people
  and data where relevant. Keep assessments of unfinished work in project
  correspondence. Check public wording before building, committing or
  publishing it.
- Keep figures and findings from the deliverable reports off the website.
  Describe the resource-measurement method and identify estimates as
  estimates. State environmental aspects as resource indicators, and tie
  any carbon figure to a defensible emissions method. GUARDIAN's readiness
  baseline is TRL 4 and its target is TRL 5.
- Publish only synthetic, anonymized or aggregated data, or derived data
  approved for public release. Link or embed only artifacts approved for
  public release.
- Keep use cases advisory-only: no live asset control, automated enforcement,
  live dispatch or biometric identification.

## Local development

Node.js 22 is expected (see `.nvmrc`; `engines.node` in `package.json`
allows `>=22 <25`). Install every package, the development packages
included, with `npm ci --include=dev`. The project's `.npmrc` leaves them out
of a plain `npm install`, which is what the job on the node runs.

```bash
npm ci --include=dev
npm run dev          # development server with live reload (localhost:3000)
npm run build:site   # the real build: writes build/ with its stamp and manifest
npm run build        # only checks that the committed build/ is whole
npm start            # production server for build/ on 0.0.0.0:3000
npm run typecheck
npm test
npm run verify:docker  # every check below, on the commit, in a clean container
```

`npm start` and `npm run serve` are the same command: the production server
used on the live site, with its security headers, caching rules and automatic
restart. Set `PORT` to use a different port.

## Changing content: the built site is committed

The site is built ahead of time, and the result, the folder `build/`, is
committed to this repository. The node that runs the site installs only the
server's own package and does not build anything, which lets it start in
seconds. To change anything that appears on the site (pages, news posts,
components, styles, static files, configuration, package versions):

1. edit the sources and commit them;
2. run `npm run clear` and then `npm run build:site` (after
   `npm ci --include=dev`);
3. commit the updated `build/` with the sources, in the same pull request.

`npm run clear` removes Docusaurus's working folder. Docusaurus can write one
internal setting in a different order when it reuses that folder, which
changes the names of a few generated files without changing the site; a build
made after `npm run clear` is identical to one made from a fresh clone.
`npm run build` only checks the committed build; it does not rebuild the site.
The files in `build/` are generated: never edit them by hand.

`npm run build:site` also writes two files into `build/`:
`source-stamp.txt`, a checksum of the sources as committed, and
`build-manifest.txt`, which lists every built file with its size and SHA-256.
The node uses only the manifest, to check that `build/` is whole.
The stamp and a full rebuild are checked in CI. Before a push, run
`bash scripts/verify-in-docker.sh` (also `npm run verify:docker`) on a host
with Docker and no npm. It checks out the exact commit inside a clean
container and runs `npm run verify` there: type check, tests, a rebuild from
the committed sources that must reproduce the committed `build/` exactly, the
stamp and the manifest, and the node's own commands (`npm install`,
`npm run build`, `npm start`) in a clean clone with the smoke checks of CI.

The deployment job automatically picks up pushes to `main`. Run `bash scripts/verify-in-docker.sh` and fix
what it reports before pushing, and use a pull request, so that CI has run
before the change is merged.

## Branch model

- `main` is the working branch **and** the deployed branch. The Ratio1
  Deeploy Worker App Runner job tracks `main`, so every push to `main` is
  published, usually within a few minutes.
- Make changes on a separate branch and open a pull request against `main`;
  the CI workflow checks and tests every pull request, including that
  a rebuild from its sources reproduces the committed `build/`. Merge only reviewed changes.
- To undo a published change, revert the commit on `main` (see `DEPLOY.md`).

See `DEPLOY.md` for the deployment, server and monitoring details.
