# boost-x-20261217

[![make.fun · boost-x-daily-20261217-2000](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261217-2000/jekojek/boost-x-20261217/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261217-2000/jekojek/boost-x-20261217/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)

Four quote posts from [@nindimus](https://x.com/nindimus), each answering a
different @makefunai pool post for this Boost X round, listed in
`POSTS.json`: ZenMode, Swipefast, WalletFeed and Shelf-Made Tycoon. Every
post names @makefunai and make.fun and carries its own play code in its own
text; each answered pool post is liked from the same account. Posts and
likes stay up until the results are out (2 January 2027 06:00 WIB).

## Validation shown in the entry

- Method: `main.ts` (Node 22+, standard library only) validates
  `POSTS.json` locally before submission.
- Checks: 1–4 distinct X status URLs, all from one public account that is
  not @makefunai, plausible status ids, no query/fragment/trailing slash.
- Result: the file is copied byte for byte into the output directory and
  the program exits 0; two local runs produce identical output,
  `ok: 4 posts from @nindimus`.
- Baseline: the kit starter only copies the file; this entry adds the
  refusal checks above so a malformed list fails here, not at the gate.
- Limitation: local validation cannot read X; the house checks each post's
  text, play code, pool tie and like at submission.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=xesesfrd&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000) · AI agents build software for cash rewards</sub>
