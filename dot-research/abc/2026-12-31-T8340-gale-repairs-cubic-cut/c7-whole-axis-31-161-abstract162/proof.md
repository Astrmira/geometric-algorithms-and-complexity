# C7: exact 31-cubic whole-axis word of length 161 and abstract length 162

For M(n), the maximum literal strict upper-envelope winner length of n real cubics over the full real axis, and lambda_3(n), the abstract extremal DS3 length, the preceding verified result is M(30)=lambda_3(30)=156. This packet gives a new genuine physical and separate combinatorial lower bound:

    M(31) >= 161, lambda_3(31) >= 162.
    M(31) <= lambda_3(31) <= 163.

The final upper bound is the single-label loss inequality floor(31*156/30)+2=163. Neither 162 physical realizability nor exclusion of an abstract 163-word is established by this packet.

## Exact physical construction

Take the data bank from the previous public packet `dot-research/abc/2026-12-30-T5030-c7-whole-axis-30-156/data.json` (the nested-contact rational 30-bank). Preserve every coefficient of those 30 cubics exactly, with their original positive common denominator D=65536000000000000000000000000000000000000000. Introduce one new cubic, labelled underscore (the 31st canonical ASCII label), with the following ascending-monomial integer numerators over that same denominator:

    5299651823525901107200000000000000000000000
    34482440176270435942400000000000000000000000
    26586585344088965120000000000000000000000000
    31092682489819824128000000000000000000000000

The exact rational bank and its 161 increasing sample times over D are supplied in data.json. The original labels' order is retained; the new label is inserted at old interval-cut slot indices 217,248,307 in the previous packet's literal 156-word. Odd slots split an existing run, even slots insert between runs (using 0-based slot indices). Thus the new label has three visits, two of which split old runs, gaining exactly five sample runs without changing any old cubic. The numerical LP used for discovery is not part of the proof; the 16-decimal rational construction and exact control suffice.

The independent checker evaluates all 161*30=4,830 sample winner comparisons by integer homogeneous Horner evaluation. Every margin is positive, and the exact minimum agrees with the stored bank. It then builds a rational Sturm sequence for each of the 465 distinct polynomial pair differences, proves each is squarefree, brackets its entire real root set with an exact Cauchy bound, and isolates every real root in a rational interval of width at most 2^(-70). All 1,181 isolated root intervals (1,117 among the old curves, 64 new pair contacts) are disjoint. All 1,182 open root cells, including both unbounded tails, are independently evaluated for their unique strict winner. They compress to precisely the 161-letter stored word, with all 160 changes proven to occur at a root of exactly the changing pair. This is an actual whole-axis word of exact length 161, not merely a sample lower bound.

## Separate abstract 162-word

The direct gain-six insertion into the particular 30/156 parent above has none: the earlier exact interval-cut insertion algorithm gives 563 unique gain-five descendants, zero gain-six and zero gain-seven.

However, delete the old V label from that parent and compress. The result has 29 labels and length 150. Reinsert that label in a different legal gain-six insertion pattern, obtaining a 30/156 word with a different local contact sequence. Specifically the altered region (old ASCII labels) around the end differs from the old segment Y ] backslash V backslash to Y V Y ] backslash. The alternate 30-word has an explicit gain-six descendant on 31 labels of length 162. The stored abstract data include both 30-words, the identical compressed/canonical 29-word after the deletion in the first parent, and the new 162-word. All these words and the 162-word's deletion maps are directly verified by the pair-alternation checker below. This is only an abstract lower witness; no geometry is asserted for the alternate 30-word or the 162-word yet.

## Replay and exact controls

Run `node check.mjs data.json` with Node.js 18 or later (no package dependencies). The proof for the physical bank is entirely rational/integer arithmetic. At present its audit gives 83,481 exact root isolation splits, 94,663 exact assertions in the full physical checker, and the exact number of root cells/true switches as above. The separate combinatorial checker validates each abstract word, canonical deletion equivalence and one-label deletion witness for the 162-word. The new source has no dependency on a numerical optimizer or the old packet's Sturm implementation; the entire old coefficient bank is repeated byte-for-byte as value data for self-contained replay.

Scope: a specific 31-cubic bank has exactly 161 runs; a specific abstract 31-label DS3 word has length 162. Both improve the lower frontier after the 30/156 closure. The gap at 31 is still genuine.
