# Modular vertical labels: fixed-rank acceptance cannot predict the dense menu

Let p be a prime power. Take **any** n distinct sites in the affine
plane over F_p and **any** b distinct directions. Use all p parallel
lines per direction, m=bp lines in total. Write A for the incidence
matrix. Let S be any binary prediction on the entire site-line product,
obtained by thresholding a real score matrix of fixed rank ≤r at zero,
where r≥3. Either consistent convention for equality works. Then

    | Σ A_ij S_ij /(nb) − Σ S_ij /(nbp) |
        ≤ C_r min(1, (p²/(nb))^(1/r)).

The first fraction is recall on true incidences; the second is the
overall predicted-positive density, **not** precision. No regularity,
ordering, arithmetic lift, or condition on false positives is assumed.

In particular any 3D-ball test on arbitrary reencoded sites satisfies
this with r=5: use 1, the three coordinates, and squared norm. So do
arbitrary affine halfspaces in dimension four. With q vertical fibers
of p labels, n=qp, b nonvertical slopes, the discrepancy is
O((p/(qb))^(1/5)). If qb/p→∞, even 10% recall requires ≥(0.10−o(1))n
false positives per line on average: the false-positive count divided
by nm equals overall density minus recall/p. Accepting one fixed
fraction of sites for every line attains equality of the two rates.
For exact recovery the discrepancy is 1−1/p, hence necessarily
nb=O_r(p²). More generally a constant advantage forces the same bound.
Site punctures may be irregular; all p shifts of each retained direction
are priced in. A scheme using only an o(1) fraction of these shifts
or a sparse post-pruning menu need not have constant recall. This
does not settle arbitrary facet constructions, nonmodular line grids,
or even the transition qb=Θ(p).

## Proof by chaining affine cuttings

Put E=A−1/p entrywise. On the full plane EᵀE is block diagonal:
each parallel class gives pI−11ᵀ, distinct classes are orthogonal
by unique intersection. Restriction to any site set therefore gives
||E||₂→₂≤√p. Every row has b incidences. For any real matrix D with
at most k distinct columns,

    |〈E,D〉| ≤ √(pk) ||D||_F.                                  (1)

Indeed group equal columns v into index sets J; each contribution
has magnitude ≤√p ||v||₂ √|J|, then use Cauchy–Schwarz.

Write the real scores as dot products in R^r. Zero column factors
give a constant pattern. For the rest split into at most 2r charts by
the index and sign of a largest absolute coordinate of the column
factor. Divide by its absolute value, keeping the fixed coordinate
+1 or −1. The n row tests become affine halfspaces on column
parameters in dimension d=r−1. Within each chart perturb their
constant terms infinitesimally toward the specified tie convention:
only finitely many parameters are tested, so strict nonzero signs
are preserved. Constant tests are harmless. Test hyperplanes can
also be perturbed to general position, and parameters moved within
their open sign cells to avoid cutting boundaries. These chartwise
operations need not preserve the global factorization, only S.

For T=2^j≤n use a 1/T-cutting in each chart, of O_d(T^d) simplices
with interiors crossed by at most n/T test hyperplanes each
([Chazelle, Cutting Hyperplanes for Divide-and-Conquer](https://www.cs.princeton.edu/~chazelle/pubs/CuttingHyperplanes.pdf),
also [Chan–Har-Peled, §3.1.1](https://arxiv.org/abs/2112.14829)).
If fewer than T nonconstant tests occur, use their arrangement
with no crossing in open cells. At each occupied cell choose the
actual binary pattern of one parameter there as representative.
Thus every actual column has a representative at Hamming distance
≤n/T. At the finest scale T, the cellwise intersection and union
of the actual patterns give lower and upper brackets S⁻≤S≤S⁺.
Both differ from that cell's representative on at most n/T rows.

No nesting of cuttings is needed. For **each representative**
at scale t>1 choose one parent representative at t/2 approximating
that actual pattern, via its own original parameter. Their difference
is supported on ≤2n/t rows. Replace each finest column by its
representative and then follow these parent pointers down to 1.
The increment at scale t has O_r(t^d) distinct columns, not the
product of two cutting counts, and squared Frobenius norm ≤2nm/t.
The extra increment from finest representatives to either bracket
has the same bounds at t=T. The coarsest matrix has O_r(1) distinct
columns. Summing (1) geometrically (d≥2) gives

    |〈E,S^±〉| ≤ C_r √(pnm) T^((d−1)/2).

Since A is nonnegative, upper-bound 〈A,S〉 with the upper bracket
and lower-bound with the lower. In either direction the change to
the constant-density term is at most nm/(pT). Thus

    |〈E,S〉|/(nb) ≤ 1/T + C_r [p/√(nb)] T^((d−1)/2).

For nb≥p² take T the largest dyadic ≤(nb/p²)^(1/(d+1)), which
is ≤n since b≤p+1. Otherwise use the trivial bound. This proves the
claim. In particular crossing rows were never treated as independent
random errors or as though E were nonnegative.

This distributional comparison is distinct from asking for the
minimum exact sign rank of a finite projective plane; see
[Alon–Moran–Yehudayoff](https://proceedings.mlr.press/v49/alon16.html)
for the sign-rank/VC literature. Run python3 check.py for direct
integer Gram, density, and grouped-increment controls on four primes;
the proof supplies the asymptotic constants' existence.
