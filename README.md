[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/zozyo/news-image-1204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard)
[![reward](https://make.fun/badge/news-image-20261204/zozyo/news-image-1204/reward.svg)](https://make.fun/bounty/news-image-20261204)

# News image — 4 December 2026

A program that draws one image summing up the world's news of Friday 4 December 2026, for
make.fun's [news image](https://make.fun/bounty/news-image-20261204) bounty.

`main.ts` writes `entry.png` (1024×1024, under 1 MiB) from the day's stories, drawn in code —
no image library, no network.

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
