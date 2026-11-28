# Sum up 27 November's world news in one image

[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/qyhchy999-jpg/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/qyhchy999-jpg/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

A newspaper front page summing up the world news of Friday 27 November 2026 in one image: a drone strike in Kuwait kills two Italian technicians as Iran is blamed and denies it, a Thanksgiving storm lashes the US East Coast, Trump invites Putin to the G20 in Miami, the EU summit ends with no deal on the budget or the €45bn Ukraine loan, and the Congo Ebola toll passes 12,000 — plus allies rejecting the US tariff plan, De Cos picked to lead the ECB, and Britain calling up 100,000 veterans. Every story was reported on 27 November 2026.

## Entry

`main.ts` (Node 22, standard library only) copies `entry.png` to `/output/entry.png`. The image was drawn in this session with a PIL script from the day's reporting and is baked into the repository, so the program runs with no network and writes identical bytes on every run.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
