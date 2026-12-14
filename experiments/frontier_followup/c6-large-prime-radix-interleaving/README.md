# Planar fibers: forced interleaving at every large-prime radix

Use the integer menu y=c+jx mod p on x=0,…,q−1, j=0,…,b−1,
c∈Z/p and an exact halfspace embedding in affine dimension four.
As in [the planar order test](../c6-planar-fiber-order-obstruction/README.md)
call a fiber planar if all p sites are coplanar; its induced polygon
order is arbitrary. Take

    2≤d≤min(q,b,√p/2),   ℓ any prime dividing d,
    m=d/ℓ,             Δ=m.

For each planar x and residue y mod d, read just the two classes
y and y+Δ modulo d in that polygon order, taking site labels as
ordinary integers in [0,p). Let h(x,y) be the number of circular
runs of the first color after deleting all other colors. Then
on **every** block B of d consecutive columns,

    (1/d²) Σ_{x∈B planar, y mod d} 1/h(x,y) ≤ C ℓ^(−1/5).

In fact one can replace d by ℓ in the block length and d² by ℓd
in the averaging denominator. Even separating siblings by
o(ℓ^(1/5)) runs on a positive fraction of (x,y) fails. In
particular any nested mixed-radix order in which these classes
individually form circular intervals fails on a positive fraction
of columns if d has a growing prime factor. No ordering of child
nodes or symmetry of scores is assumed. This does **not** exclude
binary digit reversal, arbitrary planar permutations, or nonplanar
fibers.

## Proof: isolate one radix digit before applying cuttings

Partition B into blocks of length ℓ, writing x=x₀+u with
0≤u<ℓ. Fix a digit a∈[0,m), set y=a+mv for 0≤v<ℓ and
use a query subpanel indexed by 0≤j,c<ℓ with a common translation
t∈[0,d) integral:

    slope = m j,      intercept = a+m c + td − m j x₀ mod p.

The actual input label at x is a+m(c+ju)+td in [0,p), since
p≥4d². Its residue mod d is y exactly when v=c+ju mod ℓ.
The sibling y+Δ occurs for v=c+ju−1 mod ℓ. Thus for every t,
on the same slope and shift menu these are two ordinary prime-field
panels A,A' with rows (u,v), columns (j,c), shifted by one unit.

In each planar row take a circular arc containing the largest run
by query mass of the first color, missing the sibling entirely.
Here each query occurrence receives equal weight over all j,c,t;
there are ℓd first-color occurrences per row. The arc therefore
gets at least ℓd/h(x,y) of them. Use the [polar arc
classifier](../c6-planar-fiber-order-obstruction/README.md#1-circular-cuts-become-linear-tests-on-the-same-query-vectors)
with errors on at most two input labels. A particular input label
occurs at most ℓ times in the panel, since for fixed j the
digits (c,t) are unique. Give nonplanar rows the identically zero
prediction (a zero functional, positive interpreted strictly).
For each t this is a prediction S_t by thresholding a matrix of
rank at most five. Therefore

    (1/d) Σ_t ⟨A−A',S_t⟩/ℓ³
       ≥ (1/ℓ²) Σ_{u planar,v} 1/h(x₀+u,a+mv) − 2/d.

Apply [the modular mixing inequality](../c6-modular-menu-spectral-mixing/README.md)
to the nonnegative incidence matrices A and A' **separately**:
each centered pairing divided by ℓ³ is O(ℓ^(−1/5)), uniformly
in t. Their density terms cancel. Average over a to finish.

## Why the same proof does not give a binary-radix estimate

For d=2^k the full d×d parameter panel and shift d/2 give
a signed difference E with operator norm 2√d. Indeed Fourier
transforming the second coordinate of both sides kills even
frequencies and leaves twice an unnormalized Fourier matrix
at each odd one. But each individual centered incidence matrix
has norm at least d/√2 by the frequency d/2. This is not just a
loose bound: the parity test y=c+ju mod 2 has constant rank
(at most four after thresholding, by grouping row types), recall
one and density one half. Sparse signed discrepancy cannot be
inferred by sandwiching the signed pairing between upper and
lower bracket pairings: those pointwise inequalities need
nonnegative weights. The prime-radix subpanel avoids that step.

Run python3 check.py for exact counting and contrast checks.
