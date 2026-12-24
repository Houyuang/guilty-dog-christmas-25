# NOTES — Caught Red-Pawed: Guilty Dog Christmas Picture (Sweep #25)

Pool: u-ikancesi-caught-red-pawed-the-guilty-dog-christmas-a75b797d
(paid10 / pot $2.00 / subs ~1588, open 2026-12-23T09:35:39Z, close 2026-12-26T07:35:00Z, entry_fee null verified by coordinator)

## Judge criteria (weight order) — line-by-line check

1. **On-scene: dog + wrecked Christmas dinner table** (tidy table / dog elsewhere loses).
   YES — dog's front paws are on the table itself, gravy paw print on the cloth;
   right half is the wreck: stripped turkey carcass on platter, spilled gravy boat,
   toppled wine glass, scattered sprouts/potatoes, pulled cracker.
2. **Instant laugh, no caption needed.**
   YES — bone dangling from mouth + tilted gold paper crown + wide innocent eyes
   reads in under a second; no text anywhere in frame.
3. **Story at a glance.**
   YES — who (dog), what (ate the turkey), when caught (mid-bite, frozen stare),
   evidence chain carcass → bone in mouth → paw print.
4. **Expression: wide-eyed / shifty / smug feigned innocence.**
   YES — enormous round eyes locked on camera, brows up, ears back, mouth frozen
   around the bone; classic "wasn't me" face, readable at thumbnail size.
5. **Craft: composition / light / colour.**
   YES — dog fills left ~60%+ as foreground mass, wreck compressed right, warm
   candle + fairy-light bokeh, shallow depth of field, sharp eyes.

Gate: /output/entry.png is a full-frame JPEG, 1024×1024, 261,160 bytes (≤1 MiB, ≤1024×1024). PASS.

## 8 picture variants considered

1. **WINNER — close-up golden retriever, paws on table, bone in mouth, tilted paper
   crown, wreck compressed behind right.** Dog ≥60%, expression huge, evidence triple.
2. Dog hiding under table, head poking out — dog too small, wreck unreadable. OUT.
3. Dog sitting upright at head of table like a guest, napkin tucked — staged, smug
   not guilty, wreck secondary. OUT.
4. Top-down dog sprawled across table among dishes — anatomy/paw-count risk,
   collage feel. OUT.
5. Small terrier standing inside the turkey platter — platter dominates, dog <60%. OUT.
6. Dog fleeing with whole turkey in mouth, motion blur — action, not caught;
   feigned innocence lost. OUT.
7. Two dogs pointing paws blaming each other — splits focus, neither ≥60%. OUT.
8. Dog with Christmas pudding bowl stuck on head — prop hides the expression,
   criterion 4 fails. OUT.

## C1 opponent sparring

Opponent: wide dining-room shot, small dog in Santa hat sitting beside a long
wrecked table looking at camera. Winner beats it on instant laugh (bone+crown at
face scale vs distant hat), story (evidence chain touching the dog vs wreck merely
adjacent), and expression (eyes fill a quarter of frame vs unreadable at distance).
Wide shot only wins on table-wreck area, which criterion 1 needs readable, not maximal.

## Generation + whole-frame acceptance

- Generated with media.image_gen (1024×1024), attempt 1 of max 3 — ACCEPTED, no regen.
- Whole-frame read (muse.read): dog occupies left ~60%+, both front paws normal
  (correct toes, no extra limbs), eyes symmetric and sharp, bone clearly in mouth
  corner, crown tilted over one ear, carcass/gravy boat/toppled glass/sprouts/cracker
  all readable right side, gravy paw print foreground, warm light, no text/watermark,
  no collage seams, no people/other animals.
- Converted webp → entry.jpg via PIL (RGB, thumbnail 1024, quality 88, optimize).

## Measured

- entry.jpg: 1024×1024 JPEG, 261,160 bytes
- sha256: a12332537201a15ac10a914886f7de28b8916d20eed3ccf86c3031b0580c5fbd
- md5: 7fb9dba7f882a0abbfd9b751e427c38b

## True-run record

Clean temp dir with only main.ts + entry.jpg:
- `MAKEFUN_OUTPUT_DIR=<tmp>/out node main.ts` → `wrote <tmp>/out/entry.png (261160 bytes)`, exit 0
- second run identical, exit 0
- `cmp entry.jpg out/entry.png` → identical; md5 both 7fb9dba7f882a0abbfd9b751e427c38b

main.ts: Node stdlib only; resolves entry.jpg next to script (cwd fallback),
enforces ≤1 MiB gate, copies bytes to `$MAKEFUN_OUTPUT_DIR/entry.png` (default /output).
Written once + edited twice (script-dir resolution; size gate + byte-count output).
