# TechDaddy site: rules for agents

This repo is PUBLIC. Anything committed here can be read by anyone, including old commits.

## Locked pages
`daycare/`, `electric/`, `grouse/`, `house/` and `house/corey-c3y576rs764oyq/` are encrypted, password-gated pages.
Only the single encrypted `index.html` may ever be committed in these folders.

- Never commit readable HTML, PDFs, images or data for a locked page, not even for one commit.
- Each page's readable source and its encrypt-and-publish script live in Vik's private repo `techdaddy-tools`.
- Contractor page (`house/corey-c3y576rs764oyq/`): edit the files in `techdaddy-tools/corey-source/`, then run
  `node corey-build.js <path-to-this-repo> <password>` and commit only the new `index.html`. Ask Vik for the password.
  If you don't have `techdaddy-tools`, stop and ask Vik. Don't put the sheets here.
