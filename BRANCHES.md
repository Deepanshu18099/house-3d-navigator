# House 3D navigator: branches

One link (https://claude.ai/artifact/MmcNxkfbWmWSbPyiBCUfe1) holds every branch: the tree switcher at the top loads any of them.

- Each git branch has `branch.json` (parent, title, notes).
- `python3 release.py` builds every branch into `dist/branches/<name>.html` and the tree shell into `dist/index.html`.
- A correction to the base goes on `main`, then `main` is merged into every branch tip.
