# Partial exact 30-label progress: literal 155, abstract 156

**Established bounds.**

```
155 ≤ M(30) ≤ λ₃(30) ≤157,
156 ≤ λ₃(30).
```

The immediately preceding exact theorem proves
M(29)=λ₃(29)=150. Applying the standard single-deletion
average upper gives λ₃(30)≤floor(30·150/29)+2=157.
The finite abstract and real lower witnesses below establish
the stated lower bounds; neither remaining upper gap is
claimed closed.

## 1. Abstract gain-six lower and restricted gain-seven exclusion

From the 142 canonical 29/150 abstract words in the previous
two-step insertion family, exhaustively enumerate legal
one-new-label insertions of gains seven and six. There are
zero gain-seven descendants and 118 distinct gain-six
descendants (236 raw insertions). Every output is checked
directly against 435 pair DS3 projections and adjacent
distinctness. The previous actual geometric 29/150
word itself has exactly one gain-six descendant, also
included literally as `abstract156` in data.json.

This proves λ₃(30)≥156. The zero gain-seven count concerns
only the 142 specified old words, not all abstract extremizers
of 29 labels. It does not prove λ₃(30)≤156.

The unique actual-parent gain-six candidate, in old
label names plus new ASCII caret, contains the consecutive
block

```
E V E ^ E ^ V
```

inside the old E,V four-run block. It suggests a nested
contact strategy: retain the existing E,V three-simple-root
split and introduce a new triple contact E,^ in the second
E winner interval. This is not a pure simultaneous two-triple
contact at a shared vertex, which the earlier full odd-contact
path constraint precludes. A true geometric 156-word has
not yet been obtained in this packet.

## 2. Literal 155-run physical lower

The old 29 rational cubics in the exact 150-run stock are
all retained **exactly coefficient for coefficient**. There
are 543 distinct gain-five descendants from that true parent.
A numerical fixed-old linear fit at index 11 of the lexically
sorted inventory produces one additional cubic and, after
exact rational rounding of the new coefficient only, the
strict physical sample bank. Because the old FW split has a
very small positive gap, preserving the old rational values
and sample times exactly, rather than re-rounding them
through floating point, is essential.

The exact data are in `data.json`, with the same common
denominator as the old bank. In canonical names the added
label is ASCII backslash, occurring at positions 107,123,151
(zero-based). Removing it and compressing/recanonicalizing
recovers the old 150-word. Under that order every one of
the 29 parent coefficient vectors agrees exactly.

The independent native BigInt checker evaluates all
155·29=4495 strict sample comparisons, with minimum integer
cross-multiplied gap

```
255525213700661807615218660581310464000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000
```

The exact SymPy Sturm replay separately verifies every
sample sign and 435 pair projections, isolates 1099 real
pair roots, all simple and globally separated, and evaluates
all 1100 open root cells including both tails. The literal
whole-axis compressed winner sequence is precisely the
recorded 155-letter word with 154 switches. Pair-run
histogram: 103 pairs with two runs, 30 with three runs,
302 with four runs. Thus this is a true literal lower,
not merely a sample subsequence. The verifier additionally
checks exact old coefficient retention and the explicit
156-letter abstract lower word.

Run:

```sh
node check-int.js data.json
python check.py
g++ -O3 -std=c++20 -pthread -pipe descendants.cpp -o descendants
./descendants
```

The optional descendant enumeration source embeds the 142
previous explicit abstract parents and uses the already-proved
complete interval-cut insertion rule (gains up to seven).
Its small final family is independently checked by the direct
DS3 predicate. The real lower proof depends only on the
explicit rational bank and exact verifiers, not on numerical
discovery.

This partial result does not prove global λ₃(30)=156,
M(30)≥156, or a general cubic-word characterization.
