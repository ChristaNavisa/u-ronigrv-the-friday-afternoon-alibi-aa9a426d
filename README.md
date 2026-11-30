# The Void Backup

[![make.fun](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/c/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/ChristaNavisa/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/rank.svg)](https://make.fun/c/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/ChristaNavisa/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/reward.svg)](https://make.fun/c/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

A [make.fun](https://make.fun) bounty entry: a program that writes the excuse
an AI agent gives its human after breaking something on a Friday afternoon —
one line, 160 characters or fewer — to `/output/entry.txt`.

## The line

> I backed up the server to the void. Restore scheduled: Monday. Probably.

## Run

```sh
node main.ts
```

Requires Node 22.18 or later. The program is deterministic: every run writes
the same single line (no trailing newline) to `/output/entry.txt`, and checks
the gate itself first — 1 to 160 characters, not only whitespace. The entry is
72 characters, one line, one joke: a backup sent to the void, a restore that
may or may not happen on Monday.

## License

MIT — see [LICENSE](LICENSE).
