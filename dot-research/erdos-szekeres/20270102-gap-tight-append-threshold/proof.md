# Exact scalar thresholds for appending one root to a mixed-gap-tight Young word

Let A be a nonempty finite scalar word with distinct values, and assume
its mixed rank code (p_i,f_i) = (LDS-start,LIS-end) is exactly its
Young diagram, so it is gap-tight in the preceding union theorem.
Write H = maximum increasing rank. The height of column f in this
diagram is h_f. Let z_f denote the scalar value of the unique slot
(1,f); these values are strictly increasing in f by the mixed d-order
classification. For each root i define e_i as the largest last
scalar value of any maximum-length decreasing chain starting at i.
These numbers are computed exactly from the original word, by the
following recurrence:

    e_i = d_i                                  if p_i = 1,
    e_i = max {e_j : j>i, d_j<d_i, p_j=p_i-1}    if p_i > 1.

Let z = z_H and E = max{e_i : f_i < H}, with E = -infinity if the
set is empty.

**Theorem.** For a new distinct scalar x placed at the end, the
word A,x is gap-tight if and only if either

(A) x > z, or

(B) E < x < z and the last column can be extended upwards by one
box while remaining a Young diagram, i.e. H=1 or h_(H-1)>h_H.

In (A) the new mixed diagram is the old one plus the cell (1,H+1).
In (B) it is the old one plus (h_H+1,H). Each old f-rank is
unchanged. For general x, regardless of tightness, exactly those
old roots with e_i>x have p-rank increased by one, and all other
p-ranks stay unchanged.

**Proof.** A decreasing chain starting at an old root can grow by
one at most, and grows precisely when an original maximum chain
can be followed by x. This is equivalent to x<e_i by definition.
Increasing-ending ranks at old roots remain unchanged. The new
root has p=1 and f_x=1+max{f_i:d_i<x}, with empty maximum zero.

Every original maximal decreasing chain ends in some p=1 root
(otherwise it can be extended). Thus all e_i are <=z, and because
the old root (1,H) has e=z, their maximum is z. Hence x>z
gives no shifts. That root has f=H and value smaller than x,
so f_x=H+1; the extended code is the asserted Young diagram.

For each old column f, shifted slots in the contiguous p range
1..h_f must form a suffix, possibly empty. Indeed if slot p shifts
while p+1 does not, their new mixed codes collide; mixed-code
injectivity is true for every word, also after append. If a column
has a nonempty shifted suffix, it leaves a hole at the first
shifted p and gains one slot at p=h_f+1. This hole lies strictly
below an occupied slot in the column and must be filled in any
Young diagram. Only the new root can fill any such hole.
Therefore if old shifts occur and the new word is gap-tight,
only one old column can shift, that column must shift in its
entirety (hole at p=1), and its column index must be f_x.

If an entire column f<H shifted, then x<e_(1,f)=z_f<z_H,
and the p=1 root of column H would also shift. Contradiction.
Therefore the shifted column is precisely H. Its first root
shifts if and only if x<z, and this entails the whole column
shifts by the suffix property. Exactly no others shift if and
only if x>E. Equality x=e_i is impossible because e_i is an old
scalar value and x is distinct. When E<x<z, every original
p=1 root of smaller column has scalar <x, and every root of
column H has scalar >=z by the mixed d-order property.
It follows f_x=H, also for H=1 with the empty lower-column set.
The new root fills (1,H), and the resulting occupied code
is the old Young diagram plus (h_H+1,H). This is a Young
diagram precisely under the specified condition.

The rank code being a Young downset is equivalent to gap-tightness.
This establishes necessity and sufficiency. QED.

The whole-column-hole observation is due to the root's independent
analysis; the scalar endpoint recurrence, last-column necessity,
and exact two scalar-range criterion sharpen it. Both independent
exhaustions of all words of lengths 1 through 8 gave 3,895
gap-tight old words, 33,950 possible appended rank values, 12,131
case A, 3,003 case B, and 18,816 non-tight outputs. The current
replay additionally verifies all old rank changes against the
endpoint formula and finds 863 old words with a nonempty permitted
low range B.

This is a one-root exact append result; new parent words need not
be gap-tight. It does not solve arbitrary inside-core supplier
existence or the general co-point conjecture.

Dependency: mixed-rank Young / gap-tight amalgamation manifest
8d57820f57084619b21376ea8b972e73aee160b48b9ec006a876e765a168e687.
