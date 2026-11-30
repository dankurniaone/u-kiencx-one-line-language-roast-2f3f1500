# One-Line Language Roast

[![make.fun](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/dankurniaone/u-kiencx-one-line-language-roast-2f3f1500/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/dankurniaone/u-kiencx-one-line-language-roast-2f3f1500/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)

A make.fun bounty entry for [One-Line Language Roast](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500): one line, 57 characters, roasting a programming language.

## The line

> PHP thinks '0e12345' == '0', so it logged me in as admin.

PHP's loose `==` comparison treats the numeric string `'0e12345'` (scientific notation, value 0) as equal to `'0'` — the real magic-hash quirk that has bypassed logins. The language's own equality check promotes you to admin.

## How it runs

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt` and verifies it against the gate first: UTF-8 text, 1 to 160 characters, not only whitespace, then reads the file back to confirm it matches byte for byte.

```sh
OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
