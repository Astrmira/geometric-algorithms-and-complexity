# Exact abstract DS3 extremum at 29 labels: 150

**Theorem.** The order-three Davenport–Schinzel maximum satisfies

```
λ₃(29)=150.
```

This is an abstract word result. It gives the cubic envelope upper
M(29)≤150, but does not by itself establish a real cubic 150-word.

## 1. Lower certificate

The complete list of 142 distinct canonical 150-letter, 29-label
words in the supplied particular two-step insertion family is
stored in `words150.json`. Start from the proven unique 27/139
abstract extremizer, insert one new label at all valid gain-five
slots (462 distinct 28/144 outputs), then all gain-six insertions
from those parents, obtaining 284 raw outputs and 142 distinct
canonical words. All 142 final words have been checked directly
against the original pair projection rule: 57,652 pair checks
(142 times binomial(29,2)=406), adjacent labels distinct, and
all 29 canonical labels present. Thus one such word alone suffices
for λ₃(29)≥150; no completeness of this lower construction is
needed. The enclosed generator uses the exact interval-cut insertion
code already proved in the preceding n=28 parent classification.
It also confirms that the particular known geometric 28/144 parent
has no gain-six insertion, but has 523 distinct gain-five descendants.
It does not exclude additional 29/150 abstract words outside
this insertion family.

## 2. Reduce the upper to one length and one quota regime

The preceding complete 17→28 classification proves λ₃(28)=144.
For a word of length L on n labels define d_x to be the loss on
deleting x and then compressing equal neighboring letters.

As proved there, d_x equals the number m_x of occurrences plus the
number of x occurrences flanked immediately by equal labels.
Only the first and last occurrences of x can be so flanked, because
an interior occurrence would create x y x y x; the two global
endpoint occurrences cannot be flanked. Hence

```
Σ d_x ≤ L+2n−2.
```

Every deletion leaves a DS3 word on n−1 labels. Therefore

```
λ₃(n) ≤ floor(n λ₃(n−1)/(n−1)) + 2.
```

At n=29 this gives upper 151. A hypothetical 151-word has
d_x≥151−144=7 for every label, so the following exhaustive
minimum-loss-seven search covers every remaining possibility.

If e_x counts how many of the two global endpoints carry x, then

```
m_x ≥ 5+e_x,
m_x = 5+e_x+a_x,   a_x≥0,
Σ a_x = 151−5·29−2 = 4.
```

Of the 2−e_x eligible first/last occurrences, at most a_x may
fail to be flanked. For a_x=0 require both nonglobal endpoint
flanks; for a_x=1 permit a waiver of either the first or last
flank; for a_x≥2 permit waiving both. These are exactly the mask
choices in the search (a true word is covered even when allowing
a waiver that turns out not to be needed).

## 3. Exhaustive delayed-quota search

The method is the same delayed-quota search previously independently
verified for n=25,26,27,28, here run at the new parameters n=29,
base 5, excess 4. The attached C++ source translates that integer
recursion directly. The following are all of its pruning premises.

Canonicalize by first appearance. Introduce each new label in order
when it first appears, assigning its nonnegative surplus a_x
from the still unallocated excess and choosing a waiver mask.
Initially assign regular quota 5+[x is the first label]+a_x.
The global final label is not guessed in advance. On consuming
the last regular occurrence of some label, a separate branch
may reserve one additional occurrence for that label at the
global final position. At most one label is reserved. This is
complete: for the actual final label reserve its extra endpoint
occurrence when the regular quota is consumed, at its actual
penultimate occurrence. The regular quota is positive, including
when the first and final label coincide. The code checks that a
reserved endpoint is consumed only at the final position and
that the final position consumes the reserved occurrence.

When an introduced label has remaining quota, call it active.
The actual final label is active on its true path until its
last occurrence, because the extra occurrence is reserved when its
regular quota would expire. Before reservation, its tracked future
quota is one less than its actual future count; this only weakens
the future-bound prune below, and consumed counts remain exact.

A repeated label x must have its most recent occurrence strictly
later than that of every smaller active rank y: otherwise the
existing first and last ordering gives y x y, and repeating x
would give y x y x with another y still required later, violating
DS3. Thus the scan in increasing canonical rank with a running
maximum recent position tests a necessary condition. Immediate
repetitions are prohibited. Whenever a nonwaived first or actual
last occurrence must be flanked, force the next label to equal
the previous, and ensure that previous label still has quota.
The special reserve branch does not require a last-occurrence
flank at the regular-quota end, since the occurrence is not the
actual last one. All these are necessary conditions; accepting
an extra invalid word would only weaken an upper certificate.

At any cut between prefix and suffix, let A be the currently
active labels and let a=|A|. Every active label appears on both
sides on a genuine target branch. Restrict either side to A and
compress equal neighboring labels. Its projection has order-two
DS property: four alternating runs x y x y in the suffix give
y x y x y using a prior y in the prefix; four such runs in the
prefix give x y x y x using a later x in the suffix.
A standard elementary DS2 bound is 2a−1 (one can prove by
induction using a first occurrence and the disjoint alphabets
between its subsequent occurrences).

For the suffix, after removing unused labels, each merge of
equal active neighbors spans a nonempty removed-label gap.
Choose a removed label in each such gap. No removed label can
serve two different merge gaps: take the active label x of the
later gap; it has a prefix occurrence before the earlier gap,
so the earlier removed occurrence followed by the later x y x
would yield x y x y x. Thus at most n−used such merges occur.
For the prefix the analogous argument uses a suffix occurrence
of the earlier gap's active label x, so at most used−a merges
occur. Hence on any genuine branch

```
future active occurrences ≤ 2a−1 + n−used,
past active occurrences   ≤ 2a−1 + used−a.
```

The code uses the tracked sums of remaining and consumed active
quotas, respectively; the tracked future is no greater than the
actual future. If a=0 there is no such bound to test.

All other tests are bookkeeping: enough unused labels remain to
allocate excess; the last fresh label consumes the remaining
excess; every accepted length-L path uses all labels, assigns all
excess and consumes its designated final endpoint. The optional
joint-deletion guard is present in the translated source for
earlier tests, but **disabled here**: minJoint=12 does not exceed
2(base+2)−2=12. The present proof does not use any two-label
joint-loss inequality.

Thus the recursion visits every possible 151-word with all
deletion losses at least seven, possibly multiple times due to
waiver choices, and potentially some illegal extra words. Its
zero completed paths rule out every genuine target.

## 4. Native full execution and controls

Two sequential exact runs exited successfully:

```
n=28 L=145 visits=484420095 deepest=78 solutions=0
n=29 L=151 visits=4456660680 deepest=137 solutions=0
```

The first precisely matches the older separately implemented
Node.js replay in `dot-research/abc/2026-12-29T1825Z/replay-nearmax.js`,
including the full visited-prefix count and maximum depth. The new
4,456,660,680-visit result uses 64-bit counters; the search states,
labels and quotas are bounded small signed integers. It is not
a sampled search, timeout result, or branch count truncated to
32 bits. The recursion has no cap or early stop. Since the new
target's every genuine word is covered and no path reaches L,
λ₃(29)≤150, proving the theorem with the lower certificate.

Run the exact native replay:

```sh
g++ -O3 -std=c++20 -pipe quota.cpp -o quota
./quota 28 5 3 12
./quota 29 5 4 12
node check-words.js "$(cat words150.json)"
g++ -O3 -std=c++20 -pthread -pipe descendants.cpp -o descendants
./descendants > descendants.txt
```

The first and second parameters of quota are label count and
base quota; the third is surplus and the fourth the optional
guard threshold. The 29-label recurrence took several minutes
in the reference native environment; the control visit count
and the final result are deterministic. No floating-point value
enters either proof. The descendant program prints its paired
parent/output inventory, with potentially nondeterministic order,
but all stated cardinalities and explicit words are exact.

No claim of a physical 29-cubic 150-word or a formula for general
n is made in this abstract packet.
