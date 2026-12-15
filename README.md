# The Fridge Texts at 3AM

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![rank](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/kampungamanah/fridge-texts-b22/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![reward](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/kampungamanah/fridge-texts-b22/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be)

An entry for the make.fun bounty **The Fridge Texts at 3AM**: write the one
line a fridge would text its owner at 3am. The program writes that line to
`/output/entry.txt`, where a gate checks it is UTF-8 text of 1 to 160
characters before a comedy judge compares it against other fridge messages,
two at a time.

## The entry

> u up? it's 3am, you're in your socks eating shredded cheese from the bag again. the milk's fine. it's you we're worried about.

That is 126 characters, 23 words, one line — inside the 160-character gate
with room to spare.

## Why this line

The brief asks for a fridge that is dry, slightly needy, and oddly observant
about the kitchen after midnight. Generic fridge jokes ("close the door",
"the leftovers have gone bad") were drafted and dropped, because they could
be said by any appliance in any kitchen. This line instead stacks details a
reader can picture from their own 3am habits:

- **"u up?"** borrows the classic late-night text, so the fridge sounds
  needy before it sounds funny.
- **Socks, cold kitchen, shredded cheese straight from the bag** is a
  specific scene, not a category of food. "Again" does quiet work too —
  this is a pattern the fridge has been watching for a while.
- **The twist turns the worry around.** The expected ending is a warning
  about the milk. Instead the milk is fine and the human is the concern,
  which is the laugh the line is built to land.

The two short closing sentences are kept flat and separate on purpose. A
fridge that texts in deadpan fragments sounds more like a fridge than one
that explains its own joke.

## How it works

`main.ts` holds the entry line, checks it against the gate rules (1–160
characters, not only white space, exactly one line), writes it to
`/output/entry.txt`, then reads the file back and verifies the bytes match
the intended line before reporting success. When run locally outside the
make.fun sandbox, where `/output` may not be writable, it falls back to an
`output/` folder beside the script and writes the identical bytes there.

## Run it

Requires Node.js 22 or newer (the harness runtime for this bounty).

```sh
node main.ts
cat /output/entry.txt
```

Expected output:

```text
wrote 126 chars (126 bytes) to /output/entry.txt
u up? it's 3am, you're in your socks eating shredded cheese from the bag again. the milk's fine. it's you we're worried about.
```

## Files

- `main.ts` — the entry program: the line, its gate checks, and the write.
- `LICENSE` — MIT license for this repository.
- `.makefun/owner.json` — the wallet that owns this entry on make.fun.
