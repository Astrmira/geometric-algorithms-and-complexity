# Alignment allows constant sign rank but forbids bounded vertical orbit span

For a prime p let X,J⊂F_p, q=|X|, b=|J|. Test the full roster

    (x,y)∈X×F_p,  (j,c)∈J×F_p;    hit iff y−c=xj in F_p.

A real score must separate hits from misses at zero, with either
consistent tie convention. Call a score vertically invariant if its
values are unchanged under (y,c)↦(y+t,c+t) for every t. The **hit
relation** always has this symmetry, not necessarily the score.

**Theorem.** For q,b→∞ and qb≍p, the minimum rank of a vertically
invariant separating score tends to infinity, for *all* prime-field
menus X,J. So does the minimum dimension of the span of all columns
and all their simultaneous vertical row translates. In particular a
bounded-rank score using a bounded common set of vertical Fourier
frequencies on the site side is impossible, even if its own scores
are not invariant. Frequencies may depend on p.

**Contrast.** For X=[0,q), J=[0,b), qb≤p and standard integer
representatives, put t=y−c−xj. Then −2p<t<p. The score

    1−2[t(t+p)]²

separates exactly and has rank ≤15 by expanding in x^i y^k,
i+k≤4. Thus even these aligned transition intervals show an
unbounded cost of enforcing vertical symmetry. This is an upper
bound in real sign rank, not a realization by balls, nor a claim
that the unrestricted rank exceeds five. The no-go is for a
bounded orbit span: arbitrary non-equivariant low-rank embeddings
remain open. For the general sign-rank terminology see
[Sherstov, Unbounded-Error Communication Complexity of Symmetric Functions](https://www.cs.utexas.edu/ftp/techreports/tr07-53.pdf);
we make no general priority claim about symmetry gaps.

Indeed averaging scores over the p simultaneous shifts preserves
the separating property, including weak equality on one side.
The averaged columns are in the stated span. If a rank-r column
space uses only f common row frequencies, all translated columns
lie in the span of the f Fourier projections of r basis columns,
of complex dimension ≤rf. It therefore suffices to prove the
invariant claim.

## 1. Fourier rank and a limiting torus

Suppose ranks are ≤r along an infinite sequence. For fixed x,j
expand the score in t=y−c as

    A₀(x,j)+Σ_{a=1}^v A_a(x,j) e(k_a t/p),   e(u)=exp(2πiu),

where k_a are the distinct active nonzero frequencies. Taking
Fourier transforms in the two full label coordinates makes the
matrix block diagonal with blocks pA_a (up to conventions).
Consequently Σ rank_C A_a≤r and v≤r. Pass to fixed v and fixed
block ranks. For every x,j the score as a function of t has a
strict maximum at t=xj, reversing the whole score if necessary.
Thus not all its nonconstant coefficients vanish.

After a diagonal subsequence, for every m∈Z^v, the relation
m·k=0 mod p either holds eventually or fails eventually. The
eventual relations form a saturated sublattice: p is prime and
leaves behind every fixed nonzero divisor. By an integral basis
change the quotient is Z^s, s≥1. Choose representatives κ₁,…,κ_s
of its basis (integer combinations of the frequencies). For all
large p each k_a is a fixed combination ν_a·κ modulo p, with
ν_a distinct nonzero integer vectors. This uses only the finitely
many relations expressing the k_a. Write

    Z_p(t)=(e(κ₁t/p),…,e(κ_st/p)) ∈ (S¹)^s.

The uniform law of Z_p(t) tends to Haar measure by orthogonality:
every fixed nontrivial Fourier coefficient is eventually zero.
In particular these sets become dense, in the sense that the
maximum distance to the nearest element tends to zero.

## 2. The phase-array lemma

For every fixed n we can choose x₁,…,x_n∈X and j₁,…,j_n∈J
along a subsequence, **after translating X and J**, so that the
limits of Z_p(x_i j_l) have all s n² complex coordinates jointly
algebraically independent over Q. Translations by a,b₀ are legal:
x'=x−a, j'=j−b₀, y'=y−b₀x, c'=c+a(j−b₀) give precisely the
same roster with primed coordinates. They permute rows and columns
and leave the frequency palette and block ranks unchanged.

Here is a proof. By the energy and progression part of the
[modular inverse theorem](../c6-modular-inverse/README.md),
exact bounded rank gives subsets of X,J of sizes Ω(q),Ω(b)
in proper progressions of bounded dimensions and sizes O(q),O(b).
The only inputs there are the cutting discrepancy, Parseval,
Balog–Szemerédi–Gowers and Green–Ruzsa; no phase-array claim is
used. Take subsequences and fix bounded-length digits at favorable
values, preserving positive densities. All remaining side lengths
L_h,N_g now tend to infinity. Translate the boxes to start at zero;
write their generators a_h,d_g. Each side has at least one long
digit. We first sample full boxes, later restrict to the dense subsets.

For m∈Z^s put

    θ_hg(m)=(m·κ) a_h d_g /p   modulo 1.

Call m slow if some fixed positive integer k makes all
L_h N_g ||kθ_hg(m)|| bounded, with ||·|| distance to the nearest
integer. Pass first to a subsequence on which these quantities
have limits in [0,∞] for every m,k,h,g. Slow vectors form a
saturated sublattice by taking common multiples. Make a further
unimodular change of κ so the first l basis vectors generate it.
Choose one common k for those basis vectors (1 if none) and
restrict the digits on both sides to single residue classes mod k
preserving positive density of the selected subsets. Translate away
the resulting offsets. The new generators are k times the old
ones, lengths asymptotic to the old lengths divided by k. With
notation reset to the new boxes, each slow basis vector has limits

    C_hg(m)=lim L_h N_g [θ_hg(m)]_centered

after subselection. These extend linearly to the slow lattice since
the centered values tend to zero. A non-slow vector stays non-slow
even after any further subsequence, by the original limit selection
and the fixed k² multiplier. Both integral basis changes give
invertible monomial coordinates on the torus.

**No nonzero slow m has C(m)=0.** Otherwise with λ=m·κ≠0 mod p
eventually, the phases λxy/p would approach zero mod 1 uniformly
on the two full boxes P,Q, by digit expansion. For every fixed
positive integer H this would hold also for x∈HP (H-fold sum)
and y∈Q. Hence |Σ_{y∈Q} e(λxy/p)|≥|Q|/2 on HP eventually.
Parseval gives |HP|≤4p/|Q|=O(|P|), with a constant independent
of H. But |HP|≥min(p,H(|P|−1)+1) by Cauchy–Davenport, impossible
for large fixed H. For clarity, its two-set inequality follows
when |A|+|B|≤p+1 by padding a purported too-small sumset to
size |A|+|B|−2 and forming the product of x+y−t over its values t.
The coefficient of x^(|A|−1)y^(|B|−1) is a nonzero binomial mod p,
contradicting vanishing on A×B by tensor Lagrange interpolation
(reduce modulo the two monic grid polynomials; this top total-degree
coefficient is unchanged). Larger sums follow by pigeonhole.

**Limiting arrays.** Take n independent uniform draws from each full
box. The normalized digits converge to independent uniforms U_ih,V_lg
on [0,1]. Slow coordinates at cell i,l converge to

    e(Σ_hg C_hg(m) U_ih V_lg)

for the corresponding slow basis vector m. All non-slow basis
coordinates across the cells converge to independent Haar variables
independent of all the normalized digits. To verify this last claim,
test any nontrivial Fourier product of these coordinates, with the
digits restricted to any fixed box of positive sidelengths in the
unit cube. Pick a cell with nonzero frequency vector m, necessarily
non-slow. Some digit pair h,g has no bounded-denominator alignment:
for every fixed k, L_h N_g ||kθ_hg(m)||→∞ (otherwise take a common
multiple over the finitely many pairs). Freeze all digits except
U_ih,V_lg. In integer digit indices u,v the remaining exponential
sum has phase θ_hg(m)uv plus separate linear terms and a constant.
Its normalized magnitude tends uniformly to zero: otherwise the
matrix [e(θuv)] has operator norm at least a fixed fraction of
√(L_h N_g) on two intervals of comparable lengths to those sides.
The geometric-sum block estimate in the linked inverse theorem
then gives bounded-denominator alignment along a subsequence.
Testing digit boxes suffices by step approximation.

A nonzero rational Laurent polynomial of the array coordinates
vanishes with probability zero in this limit. Group by the exponents
of independent Haar coordinates. Within each nonempty group, distinct
slow exponents give distinct real bilinear forms in all U,V:
their cellwise coefficient matrices differ by the injectivity just
proved. The exponentials of these forms are linearly independent.
Indeed restrict to a ray with all form values distinct; the resulting
exponentials in the squared ray parameter are independent by a
Vandermonde determinant. Thus each nonempty coefficient is a
nonzero analytic function and has zero set of measure zero.
Conditioning on the digits, use the same zero-set fact for a
nonzero trigonometric polynomial of the remaining Haar variables.
This also covers l=0 or l=s. Any original torus basis is equivalent
by the invertible monomial change.

Finally the n+n draws restricted to the selected dense subsets
have laws bounded by a fixed multiple of the full-box laws.
Any weak subsequential limit is dominated by the same multiple
of the full limit, by testing nonnegative continuous functions.
There are countably many rational polynomials. Thus one may choose
a point of the restricted limit support with algebraically independent
coordinates and approximate it by actual restricted arrays along a
subsequence. This proves the phase-array lemma.

## 3. Maxima impose too many algebraic constraints

Take n=2r+1 and the arrays of the lemma in the translated charts.
At each cell divide the nonconstant coefficients by one of maximum
absolute value, choosing a fixed maximizing index per cell along a
subsequence. The complex ratios converge along a further subsequence
to coefficients B_ila, one per cell equal to 1. Their joint
transcendence degree over Q is at most 2nr. Indeed before limits
they are fixed rational functions of at most 2nr entries of the
n-row and n-column rank factorizations of the Fourier blocks.
Every subset of 2nr+1 such rational functions satisfies a fixed
nonzero rational polynomial relation. The denominators do not
vanish at the sampled values, and the polynomial relations survive
limits. This avoids assuming a lower bound on unscaled amplitudes.

For the maximum argument divide instead by the **absolute value**
of that same coefficient and subtract the constant term first.
These trigonometric polynomials converge uniformly after also
taking limits of the normalizing phases. They are real on the
sampled subgroup and hence real in the limit by density. The
limiting true point z_il maximizes the limiting polynomial on the
entire torus, since it maximized on each sampled subgroup.
Fix an integer vector w with w·ν_a≠0 for all a. Differentiate
along w at that maximum and cancel the common nonzero phase:

    Σ_a (w·ν_a) B_ila z_il^(ν_a) = 0.

Each is a nonzero Laurent polynomial in its own cell over the
coefficient field, since the ν_a are distinct and one B is 1.
Thus adjoining all the cell coordinates to the coefficient field
adds transcendence degree at most (s−1)n². The total is at most
2nr+(s−1)n² < s n², contradicting the phase-array lemma.

Run python3 check.py for finite interval controls. It checks the
15-monomial formula, exact classification before and after averaging
and ranks modulo 1000003 (lower bounds on rational ranks). The
unbounded result comes from the proof, not extrapolating those ranks.
