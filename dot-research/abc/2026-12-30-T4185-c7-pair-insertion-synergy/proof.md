# Exact two-label insertion synergy explains forced cooperative bursts

Let W be an order-three Davenport–Schinzel word, and write
d_x for the length loss on deleting label x and compressing
equal neighbors. For distinct x,y, let d_{xy} be the analogous
joint deletion loss. Define the synergy

```
s(x,y)=d_x+d_y−d_{xy}.
```

**Theorem.** Consider the maximal consecutive subwords B of W
using only the two labels x,y. They alternate and have length
at most four. Let e(B)=1 if the immediate old labels on both
sides of B exist and are equal, and zero otherwise. Then

```
s(x,y)=Σ_{B: |B|≥2} (|B|−2−e(B)).
```

In particular s(x,y)≤2. There is at most one block of length
three or four. Positive synergy requires one such block.
If s=2, that block has length four, its exterior labels are
different or one is absent, and no two-letter block has
equal exterior labels. If s=1, the unique long block is either
a length-three block with different/absent exteriors or a
length-four block (with the appropriate other terms).

## Proof

Deleting x alone loses precisely its occurrences plus the number
of occurrences of x immediately flanked by equal labels. The
analogous rule holds for y. Deleting both loses the sum of
their occurrences plus one neighboring merge for each maximal
x/y block with equal outside neighbors. There is no missing
contribution from successive merges: in the remaining sequence
compression removes exactly one extra occurrence per adjacent
equal pair of the uncompressed remaining sequence. Each such
pair corresponds to exactly one deleted block.

For an x/y block of length one, the extra single-deletion
flank and the extra joint-deletion merge agree and cancel.
For a block of length k≥2, each of its k−2 interior occurrences
is flanked by the opposite deleted label, and neither endpoint
is flanked by equal labels (one side is the other deleted
label and the other is outside or absent). Hence its sum
of single-deletion extra losses is k−2, while its joint
extra loss is e(B). This proves the exact formula.

Because W is DS3, its x/y projection has at most four
alternating runs. Each x/y block is alternating; two separate
blocks of length at least three would contribute at least
3+3−1=5 projected runs even allowing their exterior projections
to merge, impossible. A single long block contributes at most
two; all shorter terms are nonpositive. The remaining
classifications follow from the explicit expression.

## Consequence for cooperative gain

Fix a parent W on an old alphabet, and suppose no insertion
of a single new label into W can gain more than g_0 letters.
Let V be a two-new-label descendant in which deleting both
new labels and compressing recovers W (up to canonicalization),
with joint gain g.

Deleting either new label from V gives a valid one-new-label
descendant of W, since deleting labels and then compressing
commutes with further deletion and compression. Its length is
at most |W|+g_0, so each new single deletion loss in V is
at least g−g_0. Therefore

```
g−2g_0 ≤ d_x+d_y−g = s(x,y) ≤2,
g ≤ 2g_0+2.
```

If g>2g_0, a consecutive three- or four-run burst of the two
new labels is unavoidable. At maximum cooperative advantage
g=2g_0+2, both single losses equal g_0+2 and the burst is
a four-run block with distinct/absent outside neighbors.
This is a general exact combinatorial constraint; it does
not assert that such a maximum is always attainable.

## Actual 27→29 controlled family

The previously proved unique 27/139 abstract extremizer
has maximum one-label insertion gain five, because λ₃(28)=144
and gain-five descendants exist. The explicit 142 29/150
descendants of the known two-step insertion family thus have
g=11=2g_0+1, and our theorem forces one long burst of the
two added labels in each.

The attached independent direct-word replay finds, in every
one of these 142 words, exactly one pair of labels whose
joint deletion gives the 27/139 parent. It checks the stronger
finite property:

* synergy exactly one, individual deletion losses both six;
* unique long new-label block has length four;
* the two exterior old labels are equal;
* there are no negative two-letter equal-exterior contributions.

Thus the two new labels have a genuine consecutive four-run
ABAB burst inserted inside one old run in every one of
these particular descendants. The theorem explains why such
a burst is a natural construction target. The equal-exterior
and length-four refinements are verified properties of this
family, not claimed for every arbitrary parent.

This is the geometric motivation for the simultaneous two-contact
construction of the real 29-cubic 150-word and for the universal
differential contact-splitting theorem. It is not a proof of
cubic feasibility of all 142 abstract words.

## Independent exhaustive small control

The checker directly enumerates all canonical DS3 words over
up to five labels of length at most twelve. It compares
actual deletion lengths and the block formula on 12,401
nonempty words and 121,684 pair deletions. The synergy histogram is

```
−2: 214; −1: 10346; 0: 89801; 1: 18467; 2: 2856.
```

All equalities and sharp-case structural checks pass. The
142 actual 29/150 words and their common 27/139 parent are
also replayed with one unique deletion pair each and all
stronger properties exact. Run

```sh
node check.js "$(cat data.json)"
```

The result identifies a general cooperative combinatorial
constraint and a genuine finite pattern, not a classification
of all extremal words at larger n.
