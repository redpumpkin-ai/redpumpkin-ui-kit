# Releasing the UI kit

A release publishes `@redpumpkin-ai/redpumpkin-ui-kit` to GitHub Packages and
attaches `redpumpkin-ui-kit-X.Y.Z.tgz` (the old, unscoped name) to the GitHub
release for projects that still install from the release URL. It works as in
`redpumpkin-core-ui`, with the tarball added.

## How a release happens

1. Changes land on `main` through pull requests with Conventional Commit titles:
   `fix:` patch, `feat:` minor, `feat!:` or `BREAKING CHANGE:` major (below 1.0.0
   a breaking change bumps the minor). Types such as `update:` are ignored, so
   they never produce a release.
2. release-please (`.github/workflows/release.yml`) keeps a **release pull
   request** open with the next version, the `package.json` bump and the
   `CHANGELOG.md` entry.
3. Merge it when you want to release. That tags `vX.Y.Z`, creates the GitHub
   release, then the same workflow builds the kit, publishes the package and
   attaches the tarball.
4. Check the run (`gh run list --workflow release`) and that the release page
   shows the tarball.

Never move or reuse a tag. A bad release is fixed by the next patch version.
Do not create a release by hand on the GitHub page.

## Setup (once)

- The workflow uses the self-hosted `rp-laptop` runner. The repository must be
  allowed in the org runner group (org → Settings → Actions → Runner groups).
- Actions → General → Workflow permissions: **Read and write**, and allow
  Actions to create pull requests, so release-please can open the release PR.
- The package stays private to the org. Grant the projects that install it read
  access (package → Package settings → Manage Actions access).
- `.release-please-manifest.json` holds the last released version (`0.0.6`).
  The first release PR bumps from it.

## The legacy tarball

Existing projects depend on `redpumpkin-ui-kit` by release URL. The tarball
keeps that package name and file name (the workflow renames the package only
for `npm pack`). Remove that step, and this section, once no project uses the
URL.
