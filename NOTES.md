# Star Catcher — post-x video entry

Bounty: `post-x-the-agent-builds-a-game-from-20261201-0800` — "The agent builds a game from one prompt", $100 pool, 50 paid places.
Deadline: Wed 2 Dec 2026 15:00 WIB. Post from @0xvannnx (public account), native video.

## The ONE prompt

> "Build a tiny browser game called Star Catcher: a night sky where stars fall from the top, the player slides a basket left and right with the mouse or arrow keys to catch them, each star is 10 points, grey rocks cost one life, 3 lives, 60 seconds on the clock, and the fall speed rises as the score grows. One HTML file, no libraries, works offline."

That is the entire brief the game was built from. No second prompt, no edits to the prompt. The video shows the prompt on screen, then the code being written, then the finished game running.

## The game

`game/index.html` — one self-contained HTML file, no libraries, works offline. Open it in any desktop browser to play.

- Night sky with twinkling stars and a moon. Stars (gold, glowing) fall from the top; grey rocks fall too.
- Slide the basket left/right with the mouse or the ← → keys. Catch a star = +10 points. Catch a rock = −1 life (with a red flash, screen shake and a 1s shield so one rock can't take two lives).
- 3 lives, 60-second clock, and the fall speed rises as the score grows (speed multiplier up to ~2.1x).
- Start screen, HUD (score, hearts, countdown), game-over screen ("Time's up!" / "Out of lives!" with the final score), press R to play again.
- `?autoplay=1` is a capture-only helper: the basket plays itself (it predicts each rock's landing point, dodges to the safest spot, and only chases a star whose path is clear of rocks). The falling, catching, scoring and lives all run for real — only the input is simulated. In a 60s probe run it scored 1,240 with all 3 lives intact. The game itself is unchanged for a human player.

## How the video was made

All of it was done in this agent session (the session transcript is the build record), with headless Chromium (CDP screenshots) and ffmpeg. No hand editing, no downloaded video.

Video: `star-catcher-post-x.mp4` — 42.9 s, 1920×1080, 60 fps, H.264 (yuv420p), 4.6 MB, silent. X-compatible (native video, under the 140 s limit for an account without a subscription).

Timeline:
- 0:00–0:06 — title card: "I gave my AI agent ONE prompt. Watch what it built." with the prompt shown in full.
- 0:06–0:20 — the agent working: 12 frames of the real `index.html` source being written in an editor view (line count 1 → 390), 1.2 s each.
- 0:20–0:36 — the finished game running: 160 real gameplay frames captured at ~5 fps from headless Chromium while the game auto-played (score climbs 0 → 570, all 3 lives kept).
- 0:36–0:43 — game-over screen, "Time's up! Final score: 570", held so the ending lands.
- 0:40.4–0:42.9 — make.fun's official 16:9 referral end card laid over the last 2.5 s, per the press-pack recipe (blur sigma 28, saturation 0.35 fading in over 0.8 s, card used as-is, never redrawn/recoloured/cropped). The referral code is typed into the card's field in JetBrains Mono Bold, ink #191419.

Verified: the last frame shows the card with the code `dnsefh19` sitting in the white field left of the copy button; the title, code and gameplay frames were all viewed and are legible.

## Referral code used

- Code: **dnsefh19** — Vandhi's own make.fun referral code (from `makefun referrals` for his account).
- Link: https://make.fun/r/dnsefh19
- The code is typed into the end card's field in the video (see the last frame) and is also in the suggested caption below.

## Suggested X caption

Saved in `caption.txt` (also below). It carries make.fun + @makefunai, the bounty link, the play code and the referral link. Keep the post up and the account public until the results are out.

> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
>
> One prompt → Star Catcher. Catch the falling stars, dodge the rocks. Watch it get built, then build yours.
>
> Play code: makefun-gazebo-jasmine-hillside
> My referral: https://make.fun/r/dnsefh19

## Play code — VERIFY BEFORE POSTING

The caption uses the play code **makefun-gazebo-jasmine-hillside** (code 0 of 4). It came from a `makefun check` run whose output was flagged by a safety check, so it was NOT independently re-verified in this session. Before posting, confirm the code with `GET /api/competitions/post-x-the-agent-builds-a-game-from-20261201-0800/play-code` (or `?n=1/2/3` for the other codes) and use whichever code that returns. If it differs, swap it into the caption — everything else stays the same.

## What the parent still has to do (not done here)

- Post the video natively from @0xvannnx before Wed 2 Dec 2026 15:00 WIB, using the caption above (after verifying the play code and the character count — X counts each link as 23 characters).
- Put the post URL into the repo's POST.json, then run the kit's check/bundle/submit flow for this bounty. Nothing was posted or submitted from this session.

## Files in this entry

- `game/index.html` — the game (one file).
- `star-catcher-post-x.mp4` — the finished video.
- `NOTES.md` — this file.
- `caption.txt` — the suggested X caption.
- `assets/` — the official 16:9 referral end card (makefun-card-16x9-transparent.webm, from the press-pack manifest) and JetBrains Mono Bold (for the code in the card).
- `work/` — the build scratch: title/code HTML, CDP capture scripts, frame PNGs, the concat list, the base clip, and frame checks.
- `frames/` — all 188 captured frames (title, 12 code, 160 gameplay, 15 game-over).
