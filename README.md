# Sunday 29 November 2026 in one image

[![make.fun bounty](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/cryptoresetlife/sunday-29-november-2026/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/cryptoresetlife/sunday-29-november-2026/reward.svg)](https://make.fun/bounty/news-image-20261129)

An entry for the make.fun bounty [Sum up 29 November's world news in one image](https://make.fun/bounty/news-image-20261129).

![entry](entry.png)

## How it is made

- `src/day.mjs` lists the day's stories (each dated 29 November 2026) and their small drawings.
- `src/layout.mjs` lays them out as one HTML front page; `src/worldmap.mjs` adds a dot map of where they happened.
- `src/make.mjs` renders the page in headless Chrome at 1024×1024; `src/indexed.mjs` repacks it as a 256-colour PNG.
- `main.ts` copies the finished `entry.png` to `/output` (no network, identical bytes every run).

```
node src/make.mjs                                   # rebuild entry.png
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts # what the grader runs
```

MIT licensed.
