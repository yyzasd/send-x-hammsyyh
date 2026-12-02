# Send X to @hammsyyh_

[![make.fun · u-hamsyh-send-x-to-hammsyyh-257cec1c](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![rank](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/yyzasd/send-x-hammsyyh/rank.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![reward](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/yyzasd/send-x-hammsyyh/reward.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![video](https://img.shields.io/badge/video-1080x1920%20%C2%B7%2010.5s%20%C2%B7%20MP4-blue)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

An entry for the make.fun bounty **Send X to @hammsyyh_**
(`u-hamsyh-send-x-to-hammsyyh-257cec1c`, $2, top 5 share the prize,
deadline 2026-12-02T15:15:00Z). Places go by the post's public views on X,
the most first.

## The idea

One short vertical video that sends people to
[@hammsyyh_](https://x.com/hammsyyh_) for AI agents, Web3 and crypto
insights. The hook lands in the first two seconds — "Your feed is missing
something." — then the handle, then the three topics as chips, then an end
card: "Sharp takes, no noise." Nothing in it is exaggerated: it recommends
the account for exactly what the account posts about, in plain words.

The video is `send-x-video.mp4` (1080×1920, 10.5 s, H.264 + AAC, kept out
of this repo; hand it to the poster together with the post text below).
It was made in the agent session that built this entry: four title cards
rendered with PIL and cut together with ffmpeg (slow push-in, 0.5 s
crossfades). The 1200×675 promo still from the same design is
`send-x-graphic.png`, also handed to the poster.

## The post text (post exactly this, with the video attached natively)

> Stop doomscrolling. Follow @hammsyyh_ — his posts are my shortcut to what's actually happening in AI agents, Web3 and crypto. Sharp takes, zero noise. #AI #AIAgents #Web3 #Crypto makefun-cottage-mallard-birch

208 characters. It carries the `@hammsyyh_` mention as written, one short
honest reason to follow, the four hashtags `#AI #AIAgents #Web3 #Crypto`,
and this account's make.fun play code `makefun-cottage-mallard-birch`.

Post it publicly from a public X account, before the deadline, with the
video uploaded to the post itself (a native video — not a GIF, not a link).
Keep the post up and the account public until the results are out.

## The entry

`POST.json` holds the post's address:

    {"url": "https://x.com/<handle>/status/<id>"}

Replace the placeholder with the real post's address (X Share button, then
Copy link) before submitting. `main.ts` copies `POST.json` from this
repository to `/output/POST.json`, which is all the program has to do.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.
