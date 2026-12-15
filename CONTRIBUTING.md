# Contributing to hgh

How changes land in this repository. The project, the team and the workflow stages are in
[README.md](README.md); this file does not repeat them.

## Branches and commit messages

- Work on a branch and open a pull request for code and tooling changes; do not push them
  straight to `main`. Branch names are `<type>/<description>`, for example `chore/port-block` or
  `docs/contributing-close-out`.
- Commit subject: a short imperative sentence, prefixed with the area when there is one, for
  example `Configurator: show full source image in the preview` or
  `sg-wasm: refresh built pkg/ and pkg-node/ bindings (merge_cells API)`. Avoid one-word
  subjects.
- Write prose (docs, commit messages, comments) in UK English.

## Working on the site

- The website is static, under `website/`. Preview it with
  `python -m http.server 21100 --directory website` (the `hgh-website` entry in
  `.claude/launch.json`). Local dev servers use this repository's port block, 21100-21119.
- When `sg-wasm/` changes, rebuild and commit its `pkg/` and `pkg-node/` bindings in the same
  change, so the site and the code agree.
- Grasshopper files (`gh/`) are binary: say in the commit what changed in them.

## Things never to commit

Secrets, tokens, the `.wrangler/` cache, Office lock files (`~$*.docx`) and temporary output.

## Closing a session

Before you end a session that changed this repository, whether you are a person or an agent:

1. List every rule, decision or convention the owner gave during the session that is not yet
   written down in this file or in the README. Examples: naming, paths, release steps, tools to
   avoid.
2. Write each one down in the same change, or open an issue if it needs discussion. A rule that
   exists only in the chat is lost at the next context limit.
3. If work is left half done, put a short dated hand-over note in the pull request description:
   what landed, what ran and what did not, what is still open, and ONE next action.
4. In your final report, say which rules you recorded and where, and which you did not.
