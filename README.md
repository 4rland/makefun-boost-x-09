# boost-x-09 · boost make.fun's newest posts

[![make.fun · boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/4rland/makefun-boost-x-09/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/4rland/makefun-boost-x-09/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

Entry for make.fun's [boost-x-daily-20261209-2000](https://make.fun/bounty/boost-x-daily-20261209-2000): two posts on X, each a direct reply to a different new post of @makefunai, from one public account.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win.

## The entry

The entry is the X posts named in `POSTS.json`, not this program. Each post replies directly to a distinct post in the pool (make.fun's own posts on X at or above the floor post), carries `make.fun` or `@makefunai` and one of the account's play codes in its own words, and the account liked each make.fun post it answered.

Score: 2 points per repost, 2 per quote, 1 per like on the posts, summed at the deadline; the top 50 places share $100.

## Files

- `POSTS.json` — the list of the entrant's post addresses, `{"posts": [...]}`.
- `main.ts` — Node 22, standard library only. It reads `POSTS.json`, checks the list shape, and writes the same bytes to `/output/POSTS.json`. Deterministic: two runs produce an identical file.

## Run

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte-for-byte this directory's `POSTS.json`, and the command exits 0.