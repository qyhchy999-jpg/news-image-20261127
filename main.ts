// news-image-20261127 entry (Node 22, standard library only).
// The front page is entry.png beside this file: a newspaper front page
// summing up Friday 27 November 2026, drawn in this session from that
// day's reporting — the Kuwait drone strike, the Thanksgiving storm,
// Trump and Putin, the EU budget deadlock, and the Congo Ebola toll,
// plus an ALSO strip. The program copies it to /output/entry.png, so
// both runs write the same bytes: the image is baked into the repo and
// the program needs no network. Deterministic by construction: one fixed
// file in, the same file out, on every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(out, 'entry.png'));
