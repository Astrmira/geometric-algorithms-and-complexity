# Deterministic modular transition: mutually constrained progressions

In a field K of order p take X,J⊂K with q=|X|, b=|J|, qb≍p
and q,b→∞. Use all sites (x,y)∈X×K and queries (j,c)∈J×K;
true incidence means y=c+xj. Consider a zero-thresholded real
matrix of fixed rank ≤r, r≥3, with no regularity assumption.
Write R for recall on true incidences and D for the overall
accepted fraction. The 3D-ball and affine dimension-four tests
are included with r=5.

* In **any field**, |R−D| bounded below forces both X and J to
  have additive energies of constant fractions of the maximum.
* In **prime fields**, exact realization forces more: for each
  fixed ε>0 all but ε of each side can be covered by boundedly many
  proper generalized arithmetic progressions of bounded dimension
  and size O(q) or O(b) respectively. Their long generators obey a
  simultaneous mixed-product alignment on every opposite pair.
  Moreover if one side has even one dense piece in dimension f,
  the other side has such an almost-cover in dimension ≤f.
* There is a deterministic prime example where **both energies are
  maximal in order and both doubling constants are ≤4**, yet
  |R−D|=O_r(p^(−1/(12r))). It mixes a two-digit set and an interval
  exactly at the transition, not random choices.

All implied constants may depend on fixed density and comparability
constants, r and any fixed progression dimensions. These are
necessary conditions and an exclusion, **not** a decision for
the case of two aligned intervals or general facet realizations.

## Energy and hereditary structure

The Fourier estimate (1) from the
[transition argument](../c6-modular-transition/README.md) says

    |R−D| ≤ C_r (σ²/(qb))^(1/r),
    σ = max over nontrivial additive χ of ||[χ(xj)]_{X,J}||₂→₂.

For clarity, each full-label block of the incidence matrix is a
translation permutation. Centering by 1/p and transforming the two
label coordinates gives these nontrivial blocks and a zero constant
block. The [cutting inequality](../c6-modular-menu-spectral-mixing/README.md)
before optimization therefore reads 1/T+C_r σ T^((r−2)/2)/√(qb);
take dyadic T comparable to (qb/σ²)^(1/r).

For A⊂K let m_A(t) count ordered differences equal to t, and
E(A)=Σ m_A(t)². For the maximizing matrix M,

    σ⁴ ≤ tr((MM*)²) = Σ_t m_X(t) |Σ_{j∈J} χ(tj)|²
       ≤ √(E(X) p E(J)).

The last step is Cauchy–Schwarz and character orthogonality.
Since E(A)≤|A|³, both normalized energies are bounded below if
|R−D| is. This conclusion needs no exactness.

For exact recovery the same conclusion applies to every restriction
X'×J' of fixed positive relative densities (retaining all labels),
since the new R−D remains 1−1/p. By the
[Balog–Szemerédi–Gowers theorem, Reiher–Schoen Thm 1.2](https://arxiv.org/abs/2308.10245)
each such set has a constant-fraction subset A with |A−A|=O(|A|).
Then |A+A|=O(|A|) by Plünnecke: explicitly put B=−A, minimize
κ=|Z+B|/|Z| over nonempty Z⊂A and note |Z+B+C|≤κ|Z+C|
for finite C. Indeed enumerate C, assigning each newly added translate
Z+c its subset Z_c of new elements before translation. At most
|Z+B|−|(Z minus Z_c)+B|≤κ|Z_c| new elements arise after adding B.
Take C=B and use |B+B|≤|Z+B+B|.

[Green–Ruzsa Thm 1.1](https://arxiv.org/abs/math/0505198) places
A in a proper coset progression of bounded dimension and size O(|A|).
In a prime field its subgroup must be trivial, since q,b=o(p).
Peel off these subsets while at least ε of the corresponding side
remains. Every piece has size Ω(q) or Ω(b) and there are only
boundedly many; no repeated loss of density occurs in the other
side. A proper progression here is an injective box
a₀+Σ a_i [0,L_i), with integer digits.

## Alignment for every opposite pair in prime fields

Suppose X and J have positive-fraction pieces inside proper boxes
of sizes O(q), O(b), with generators a_i, d_j and lengths L_i,N_j.
By exact recovery on those pieces and completion to both boxes,
some nonzero α modulo p gives an exponential matrix
exp(2πi αxy/p) on the two boxes with norm at least a fixed
fraction of the square root of the product of box sizes. Completion
can only increase the norm. The same argument works if that
particular pair of pieces merely has constant advantage.

For any i,j fix the other digits. All resulting L_i by N_j
blocks are identical up to unit row and column phases. The full
operator norm is at most a block norm times the square root of
the number of blocks, by Cauchy–Schwarz over the block rows and
columns. Thus each block [exp(2πi γuv)], γ=αa_i d_j/p, has norm
≥δ√(L_i N_j) with one fixed δ>0.

For such an L by N block with both lengths sufficiently large
depending only on δ, there is a positive integer h=O_δ(1) with

    ||hγ||_(R/Z) ≤ C_δ/(LN).

Indeed its row Gram has a row of absolute sum ≥δ²LN.
The geometric series bound min(N,1/(2||z||)) gives Ω_δ(L)
distinct integers u in an interval of length L with
||uγ||≤C_δ/N. Two differ by h=O_δ(1), so θ=||hγ||≤2C_δ/N.
If θ=0 we are done. In one residue class modulo h there are
Ω_δ(L) good integers. As one steps by h, the unwrapped phase
progresses by ±θ. It meets at most 2+Lθ unit neighborhoods
of integers (enlarging the constant to 3 if necessary), each
containing ≤1+2C_δ/(Nθ) good steps. Thus the good count is
O_δ(1+L/N+1/(Nθ)); the first two terms are absorbed for large
L,N. This proves the assertion.

Multiplying the boundedly many h's gives a common nonzero frequency
α' modulo p for which **all long pairs simultaneously** satisfy

    |α' a_i d_j|_p ≤ C p/(L_i N_j),

where |·|_p is the least absolute residue. Frequency and constants
are pair-of-box dependent, not digit-pair dependent.

## Dimension transfer

Suppose just J has a piece of size Ω(b) in a proper f-dimensional
box P of size O(b), f fixed. Let X'⊂X have size ≥εq. Complete the
opposite side to P as above. A row of the absolute Gram on X'
has sum Ω(qb). Its entries are products of geometric sums, so
for some x₀∈X' at least Ω(q) of X' lie in x₀+α^(−1)B_C where

    B_C={z: ||d_j z/p||_(R/Z)≤C/N_j for j=1,…,f}.

Here α≠0 depends on the restriction; enlarge C to a fixed constant
for the chosen ε. For each fixed c>0, |B_c|=O_c(q): shorten each
side of P to max(1,floor(N_j/(10+10c))). The smaller box is proper,
still of size Ω_c(b), and its character sum on B_c has magnitude
Ω_c(b) by the product formula. Parseval proves the claim.

For completeness B_C is covered by boundedly many translates of
one proper progression of dimension ≤f and size O(q). Delete trivial
digits. In R^f use the lattice Λ=Z^f+Z(d_j/p)_j of covolume 1/p.
For a small fixed e∈(0,1/8) take the symmetric box
K₀=Π_j[−e/N_j,e/N_j]. Its successive minima λ_i satisfy
Π λ_i ≤ const_f/(p vol K₀)=O(1/q) by Minkowski II
([Green–Ruzsa, §4](https://arxiv.org/abs/math/0505198)).
Choose independent lattice vectors v_i∈λ_i K₀. Their integer
combinations with coefficients |k_i|≤floor(1/(4fλ_i)) lie in
K₀/4 and give Ω(q) distinct residues in Λ/Z^f ≅ F_p, since
the box is narrower than one in every coordinate. Denote this
progression by P₀. Its difference box, using doubled bounds, is
also proper, lies in B_e, and hence has size O(q).
A maximal disjoint family of translates z+P₀ with z∈B_C has
bounded size because the union lies in B_{C+e}. Maximality gives
the asserted cover by translates of P₀−P₀.

Peeling these Ω(q) subsets covers 1−ε of X by boundedly many
translated dilates of that rank-at-most-f box. Transposition gives
the reverse statement. No unproved inverse conjecture is used.

## Explicit mismatched digits, with a power saving

Take p prime, L=floor(p^(1/4)), X={u+L²v:0≤u,v<L}, J=[0,L²).
Then q=b=L². Both difference sets have size ≤4 times the original
size, giving the stated energy order by Cauchy–Schwarz.

For any α≠0 modulo p let δ be the largest fraction of X carried
by α into any circular arc of length 1/L² (normalized phases).
We claim δ=O(L^(−1/3)). Some row and some column of the digit
square have ≥δL hits each. Assume δL≥4. For each generator
a=1,L² there are two such hits with digit distance d_a≤2/δ.
Hence θ_a=||α a d_a/p||≤1/L². Among the hits on that digit
line some class modulo d_a has ≥δL/d_a hits. If δ²L<4 the
claim already follows. Otherwise that class has at least two,
and the unwrapped phase along it has span ≤Lθ_a≤1/L. It can
meet only one lift of the target arc for large L. Thus
θ_a≤2d_a/(δ L³). With h=α d₁ d_{L²} modulo p this gives

    0<|h|_p≤C L/δ³,   |L²h|_p≤C L/δ³.

If the common upper bound were <L²/2, then L² times the least
absolute representative of h would have magnitude <p/2 and ≥L²,
a contradiction. This proves the claim.

Finally, dominate the Gram on J in positive semidefinite order
by the weighted Gram over −2b<j<2b with weights 2(1−|j|/(2b)).
These dominate 1 on J. The entries of this larger Gram are
twice the Fejér kernel at α(x−x')/p, bounded by
O(b/(1+b²||α(x−x')/p||²)) by the geometric sum formula.
Each arc of length 1/b contains ≤δq phases. Summing over such
arcs outward from a row's center bounds every absolute row sum
by O(bqδ). Thus σ²/(bq)=O(L^(−1/3)), giving the claimed rate.
The same power applies to any positive-density subsets of these
two boxes by restriction.

Run python3 check.py for exact maximum arc loads over every
nonzero dilation at four sample primes and direct additive energies.
The finite controls are not asymptotic proofs.
