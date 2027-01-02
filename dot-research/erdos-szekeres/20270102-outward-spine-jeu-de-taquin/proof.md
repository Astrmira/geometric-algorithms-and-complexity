# Outward jeu de taquin of ancestor bands in a common-body reverse-F spine

Unit real reverse-F0 tree scope. Use the earlier true interval-profile
virtual sequence, external ancestor extension, and outside-child
dilation lemmas, and the prior RSK Young-shape containment. This packet
gives a boundary-color theorem conditional on one feasible virtual
core; it does NOT assert general reverse-tree mandatory growth.

## 1. Boundary band size, exact elementary inequality

Let D be any finite Young downset of positive integer cells. Write
r_y for row y's length, c_z for column z's height. For nonnegative
integers W,H put B_{W,H}(D) equal to cells (y,z) satisfying

    c_z-y+1 <= W and r_y-z+1 <= H.

The two left sides are distances to the outer boundary within the
column and row respectively, including the given cell.
B_{W,H} is an upset relative to D: both remaining distances weakly
decrease when either coordinate grows while staying inside D.

We claim
    |B_{W,H}(D)| >= |D ∩ ([W]×[H])|.                         (1)

Define E_H={(y,z):(y,z+H)∈D} and E_W={(y,z):(y+W,z)∈D}.
Their sizes are respectively the numbers of D cells beyond column H
and beyond row W, by translation. Their intersection contains the
translation of D cells beyond BOTH row W and column H, since
(y+W,z+H) in D implies both (y,z+H) and (y+W,z) in D. Inclusion-
exclusion and B=D minus (E_W union E_H) give (1), including empty
or zero-bound cases.

Let Q be an ancestor F-chain in its F-increasing word order
(bottom to top), with distinct scalar d values, whose pair body
lies in D. For i=1,...,|Q| let Q_i be the length-i top ancestor
suffix, and W_i,H_i its decreasing/increasing heights.
The RSK shape of Q_i of i boxes lies in its pair body and hence
D∩([W_i]×[H_i]). By (1) |B_{W_i,H_i}|>=i; these bands are nested
as i increases. From the topmost ancestor downward, greedily
select a maximal still unselected cell of the current band.
Because the band is an upset, a maximal remaining cell in the
band is a maximal corner of the remaining D. This gives distinct
ancestor colors whose first i top colors are in B_{W_i,H_i}.
This combinatorial argument by itself does not ensure that the
colors can be omitted by the core stock.

## 2. Outward transport of a skew recording tableau

**Theorem.** Let P be a word of distinct scalars and Q a word of
distinct additional scalars. Write μ=λ(P), L=λ(PQ). Given any
finite Young diagram D containing L, retain just the recording
tableau labels corresponding to the appended word Q, forming a
standard skew tableau S on L/μ. Then S can be transported by
reverse jeu de taquin into a standard skew tableau S' on D/μ',
where μ' contains μ and has |D|-|Q| cells, with:
- every label moves weakly toward increasing row/column coordinates,
  hence no original core cell in μ becomes occupied;
- every length-i largest-label suffix of S' is an upset of D, and
  its maximum row length is at most LIS(Q_i), maximum column
  length at most LDS(Q_i), Q_i the last i entries of Q;
- in particular each such suffix lies in B_{W_i,H_i}(D).

Proof. Initially the recording tableau of PQ equals the insertion
tableau of its inverse permutation after standardization (classical
RSK inverse symmetry). By Knuth's theorem the bottom-to-top
left-to-right row-reading word of this full tableau is
Knuth-equivalent to that inverse word. Restricting a Knuth
equivalence to a value interval preserves it: in a relation
xzy↔zxy or yxz↔yzx with x<y<z, one cannot keep x,z
but omit y. Thus the row word of the skew largest-i suffix
is Knuth-equivalent to the inverse word restricted to those
position labels. Its standardization is the inverse permutation
of Q_i, hence has RSK shape λ(Q_i) (inversion preserves the
increasing/decreasing union invariants by transposition and
Greene). This establishes the original suffix row-word shapes.

Add the boxes of D minus L one at a time in an outer-corner order.
At each new outer box b, put a hole there and perform ordinary
reverse jeu de taquin on the colored skew tableau: choose the
larger of the available left and upper entries and move it into
the hole, iterating the hole inward until neither exists.
If neither initially exists, no labels move. The ending hole
is then an addable box of the current inner diagram; both its
left/upper predecessors that exist lie in that inner diagram.
Add the ending hole to the inner diagram. The transported
tableau is standard on the new outer-minus-inner skew diagram;
its inner diagram is larger by one box, hence still contains μ.

By Schützenberger's theorem, reverse jeu de taquin preserves
Knuth equivalence of the skew row words (classical rectification
is invariant under these slides). This holds also on EVERY
largest-label suffix: running the reverse slide on that suffix
chooses the same larger neighbor whenever it is in the suffix;
if the chosen larger neighbor is below the suffix threshold,
both neighbors are below it (or absent) and the restricted
slide stops. Subsequent lower-label moves cannot change the
already moved suffix labels. Hence the suffix transformation
is itself a reverse jeu de taquin slide, possibly trivial.
Its row-word shape remains λ(Q_i). The entries in each row
give an increasing subsequence of that row word, and entries
in each column, read bottom to top, give a decreasing
subsequence. Consequently each row has at most H_i cells
and each column at most W_i cells.

The largest i labels of a standard skew tableau on D/μ'
are an upset within D. Every cell in this suffix has all
cells further right in its own row and further down in its
column also in the suffix. The just-proved row/column bounds
therefore give its two boundary distances at most H_i,W_i.
Each individual sliding move transfers a label weakly
right/down. All conclusions follow. QED.

## 3. Real geometry: no-join coloring of an equal-body spine

Consider a real reverse-F tree with an immediate-child spine,
from a core subtree Y up to the top root T through common
dominating ancestor roots Q. Suppose every spine subtree has
the same true pair body D as Y. All off-spine child subtrees
are assumed colorable under their own actual restricted lists.
Suppose the core Y has an interval-profile dominated virtual
sequence P of actual roots and some legal coloring whose used
colors are contained in its Young diagram λ(P). No assumption
of tightness, or any RSK supplier for the off-spine children,
is made.

**Theorem.** The full T tree is colorable. In fact keep the core
coloring and choose each ancestor's color by the outward
recording tableau of Section 2; this can be combined with
arbitrary legal colorings of the off-spine subtrees.

Proof. Every ancestor x_i's d lies strictly inside the whole
core Y d range. Indeed if outside, for a maximal true D cell
of Y the ordinary outside-parent width/height shift would
enlarge D(Y+x_i)⊆D(T), contrary to equality. Since the score
coordinates are distinct, inside is strict. At any off-spine
branch Z, its entire d range is separated from that of the
child containing Y, hence lies wholly below or above Y and
all relevant common ancestors (the ancestor attachment root
and every higher spine ancestor). The same ancestor suffix
of Q is F-dominating every Z root.

Append Q in its actual F-increasing order to the virtual P:
the earlier one-parent interval extension holds successively.
The resulting virtual permutation PQ uses actual roots in T;
it is interval-profile dominated and hence λ(PQ)⊆D by the RSK
pair containment. Apply Section 2 to transport just the Q
recording labels into a skew tableau with outer D and untouched
inner μ'⊇λ(P). Color each ancestor by its corresponding
transported box. They are distinct and all outside λ(P),
so there is no conflict with the core coloring. Each ancestor's
local list contains D (indeed equals it by the hypothesis).

Let Z attach to a spine ancestor whose top ancestor suffix is
Q_i. If Z is below Y, all of Q_i is above Z in d. For any true
pair cell v=(w,h) of Z, keep its real decreasing chain at its
witness cut, and extend its increasing chain (in Z) by a
longest increasing chain in Q_i. Every root of Q_i
F-dominates Z; across the separated values the chain is
legitimate. Thus v+(0,H_i) belongs to the actual D of T.
Likewise if Z is above Y, its real decreasing chain can be
extended by a longest decreasing chain in Q_i, giving
v+(W_i,0) in D.

Every color of the relevant ancestor suffix is in B_{W_i,H_i}
by Section 2. For lower Z, v in D_Z would have row-boundary
distance at least H_i+1, contradicting band membership;
for upper Z its column-boundary distance would be at least
W_i+1. Thus NONE of these ancestor colors lies in the lists
of any Z node. The off-spine subtrees were independently
colorable and are pairwise F-incomparable and F-incomparable
with the core. Their only possible new conflicts were these
spine ancestors, which have just been excluded. Combine their
colorings without further changes. QED.

This theorem removes arbitrary side-supplier shape merging
from equal-body-spine coloring when there is one feasible
virtual core. It does not imply that the resulting T used
colors lie in λ of a T virtual sequence. In particular for
a mandatory-full T, the off-spine subtrees might be essential
for covering the unused part of its body; a full virtual
growth certificate has not yet been obtained from this
coloring alone.

## 4. Why a free-gap counting shortcut would be false

It is not true that the length of an equal-body spine in a
mandatory-full actual tree is bounded by the number of pair
cells outside the union of all its off-spine child bodies.
A real ten-root example (ancestry by F as usual) has coordinates
(0,0,0), (6,9,-15), (10,31,-41), (13,10,-23), (19,35,-54),
(49,6,-55), (51,39,-90), (56,48,-104), (63,46,-109), (64,-40,-24)
and zero-based parent indices
[9,5,3,5,5,9,9,8,9,-1]. A two-node equal-body spine (begin at
root, choose its unique same-body child, include the deepest
same-body node, then stop when its children have smaller bodies)
has common diagram 2×2; the union of the off-spine and bottom
spine child bodies is the three-cell L. The former has length 2
and the latter leaves only one free cell. An exact prior
exploratory enumeration verified root mandatory-full; this
example only negates the proposed counting shortcut, not
the outward band theorem or actual coloring. The proof in
Sections 1–3 does not depend on this exploratory record.

## Attribution and dependencies

Classical Schützenberger rectification / Knuth equivalence under
jeu de taquin: Skew RSK dynamics: Greene invariants, affine crystals
and applications to q-Whittaker polynomials, Forum of Mathematics Pi
(2023), Appendix A, Theorem A.2 (attributed to Schützenberger and
Sagan, Theorem 3.7.8).
https://www.cambridge.org/core/journals/forum-of-mathematics-pi/article/skew-rsk-dynamics-greene-invariants-affine-crystals-and-applications-to-qwhittaker-polynomials/40AA4466D994D85B2BF1F6549E633F52

Classical RSK inversion symmetry and Greene/Knuth tools as specified
in prior RSK budget packet SHA256 manifest
fddb42e94e86446739418a10e3c61f27f916382a2b0fb26658f0f04325f2e909.
The reverse-tree real ancestor interval and dilation lemmas:
183f0701b54142af15523fb36691ba348db57c2eb065e8a922ca9f9ae74637d6.
The new outer-corner exchange and zero-growth reduction:
a75c0fe8686ae4d66267dc5bafd733386dc5d81d85d14c075f181ff8b9fee2e1.

The new statements are boundary size and preservation of all
ancestor suffix capacities while outward sliding, and their
physical branch-coloring application. No classical tableau identity
is claimed new.