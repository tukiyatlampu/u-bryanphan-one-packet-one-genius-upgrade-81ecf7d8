# Test results

Real local run, Node v24.22.1, 2026-12-08 (Asia/Jakarta).

## Command

```sh
MAKEFUN_OUTPUT_DIR=/tmp/noodle-outdir node main.ts
```

## Output (exit code 0)

```text
Bloom the seasoning packet in 1 tbsp shimmering oil off the heat for 10 seconds, then toss the drained noodles through it—glossy, slick, perfumed, tasting cooked, not boiled.
```

## Checks

- `cmp /tmp/noodle-outdir/entry.txt entry.txt` — IDENTICAL (harness output file matches the committed `entry.txt` byte for byte).
- `cmp` of captured stdout against `entry.txt` — IDENTICAL.
- Sentence length: 174 characters, 176 UTF-8 bytes (the em dash is 3 bytes), within the 180-character limit.
- Exactly one sentence: one full stop, one line, trailing newline.
- `main.ts` self-validates before printing: it throws if the sentence exceeds 180 characters or is not exactly one sentence ending in a full stop (both guards were exercised during drafting, when longer variants were rejected with exit code 1).
- `.makefun/owner.json` is 58 bytes: `{"wallet": "G9dDsodYieJBpsE5wBZS2drwBBRrRCF6ait6z7fhdod"}` plus trailing newline.

## Judge pass (gpt-6.1-sol, Mode MAX, via SolAPI helper)

- Pass 1: six candidate techniques scored harshly (77–88/100); spice-blooming won at 88/100, revised by the judge to 91/100 with off-heat heat control to avoid scorching the packet's garlic and sugar. That heat-control fix was adopted.
- Pass 2: the near-final wording scored 85/100; the judge flagged "crackling" and "toasted" as sensory promises the method does not reliably deliver. The shipped ending ("glossy, slick, perfumed, tasting cooked, not boiled") applies that critique; it was not re-scored, so no higher score is claimed.
