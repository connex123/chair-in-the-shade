# A chair in the shade

`main.ts` writes one short, deterministic thank-you text (no network) to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (default `/output`), via temp file, fsync and rename.

Run: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

`entry.txt` is a copy of the output. License: MIT.
