# Working in hgh

Read too: [CONTRIBUTING.md](CONTRIBUTING.md), [README.md](README.md).

## The factory

This repository is run by an agent pipeline: it decides, writes the code and configuration, and sets up what the
work needs. `factory/` says how: read your role's page in `factory/roles/` and the page in `factory/workflows/` that
fits the work. Start it with `claude --agent lead`.

- A second agent, `reviewer`, reviews every change before it merges.
- After you open a pull request, fix failed checks and answer comments until it is merged.
- The lead decides the merge: once the checks are green, the review has nothing open and GitHub shows it clean.

## Ask first

The lead settles the approach, configuration, labels and repository settings without a question. Ask the owner only
before:

- deleting data that cannot be rebuilt, or anything you did not create;
- entering, creating or changing passwords, keys or who has access;
- spending money, or sending anything outside the organisation;
- a force-push.

Never skip hooks (`--no-verify`).

## Product principles

An online configurator that turns a picture into printable pieces, mobile first.

## Design principles

A static site under `website/` with the geometry in `sg-wasm`. No server.

## Security principles

The repository is public: no keys, no personal data.

## Check your work

```sh
node --test tests/site.test.mjs
node sg-wasm/test/merge_check.js
(cd sg-wasm && cargo test)
```

Then open the site with `python -m http.server 21100 --directory website`.
