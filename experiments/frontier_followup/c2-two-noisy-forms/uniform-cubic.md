# An alternative proof of the cubic threshold via normalized tubes

The pointwise threshold below was **already proved** in
[uniform-three](uniform-three.md); in particular the idea of paying
for varying osculating flats rather than a single curve comes from
that note. Here we give a direct bridge from the separate
[double-quartic reduction](cubic-reduction.md) to the same threshold,
without using the five-element sum-table classification. The
bounded change of rows will simplify control of the physical
normal. For the stronger *mean* and singular-value conclusions see
[cubic-moments](cubic-moments.md).

Use the [two-equation model](README.md): N labelled sites on S³,
strict affine signs with linear norm ≤1 and absolute score ≥γ on every
site, 0<γ≤1. For R≥2 let τ be the least number of original labels
meeting every trace of size ≥N/R. Let F,G be orthonormal in the fixed
Euclidean norm on quadratic restrictions to S³, **allowed to vary**
with the sites or with γ.

**Theorem.** For any fixed K₀,

    max_i max(|F(x_i)|,|G(x_i)|) ≤ K₀ γ³   ⇒   τ ≤ C(K₀) min(N,R).

Consequently the worst-case guarantee O(R) under an arbitrary
nonnegative residual budget b(γ), uniformly over the pair and the
margin, holds **if and only if** b(γ)=O(γ³) near zero. Necessity is
the [fixed rotating example, §§2–3](guarded-scroll.md): it gives an
unbounded inverse-Ackermann loss when the ratio is unbounded near
zero, even for bounded balls. A fixed invertible renormalization
of its equations only changes a constant. Sufficiency for margins
bounded below also follows from a fixed mesh. No assumption on
coordinate precision is made. This is a restricted-data theorem,
not an improvement of the [unrestricted order](https://arxiv.org/abs/2612.15139v2)
or a solution of logarithmic-bit C2.

The [uniform power-four proof](uniform-four.md) needed absolute
O(γ) displacement to finitely many curves or flats. Its
[cubic reduction](cubic-reduction.md) left two double-quartic
possibilities. We do **not** exclude those models or prove the same
absolute-displacement assertion. Instead, in a suitably scaled
frame with shortest scale l, an O(γ/l) tube about a curve suffices.
At long scales this can be much thicker than γ in original space.
The extra thickness is paid for using a separate flat in each of
possibly many bins. Each test is undecided in only boundedly many
bins; hence there is no factor for the number of bins. Both double
contacts then fit, without a classification of their quadrics.

## 1. A tube lemma over the reals

Write X=(1,x). The following parameters have fixed bounds B (which
may be enlarged to any positive integer). All semialgebraic data
have format ≤B, e.g. a bounded number and degree of polynomials in
quantifier-free graph descriptions. Arbitrary real coefficients
are allowed.

* Let W be an invertible 5-by-5 row change preserving the first
  coordinate, with ‖W‖, ‖W⁻¹‖≤B. Write z=WX.
* On a positive open interval I let s_j(t)=b_j t^{a_j}, 0≤j≤4,
  with b_j>0, rational a_j of numerator and denominator bounded in
  absolute value by B, and s₀=1. Fix an index m≠0 such that
  l(t)=s_m(t)=min_j s_j(t) throughout. Require l(t)≥D_B γ for a
  sufficiently large fixed integer D_B chosen below.
* Let f=(1,f₁,…,f₄) be semialgebraic and C⁴ on I. The matrix

      J(t)_{kj}=t^k f_j^(k)(t)/s_j(t),     0≤k,j≤4

  and its inverse have norm ≤B; so does the inverse of the
  submatrix on rows 0,…,3 and columns other than m.
* A site belongs to the tube if for **some** t∈I,

      |z_j−f_j(t)| ≤ B ε(t) s_j(t)    for all j,     ε(t)=γ/l(t).   (1)

**Lemma.** On any finite set of n labels in this tube, all the
margin tests admit a strong net of size O_B(n/k₀) at any absolute
threshold k₀>0. Take nothing if k₀>n. This also holds in any slab
of width Bγ about a 3-flat, or for labels within distance Bγ of
a bounded-format one-parameter semialgebraic curve.

Recall the slab payment from [the fixed-pair proof, §1](fixed-power-three.md).
Project to the flat, group the projection errors in units of γ
into boundedly many cells of diameter <1/2, and add back a cell
representative, common to a group. The strict signs on that group
are preserved since the spatial norm of each test is ≤1. Use
[linear strong nets for 3D halfspaces](https://arxiv.org/abs/1410.3154)
on the translated flat with the absolute threshold divided by the
number of groups. Duplicated labels are allowed by a small generic
perturbation after choosing one strict witness per trace. Use all
labels for a threshold below one and take nothing on groups smaller
than their threshold. The curve case uses the same translations
and strides in parameter order, since on any fixed-format curve
each sign has a bounded number of runs by quantifier elimination.

For the tube, assign one parameter to each label, with arbitrary
tie order. For a fixed test write its score as c·z and put

    H(t)=c·f(t),        D(t)=Σ_j |c_j| s_j(t)>0.

Outside the uncertain set

    |H(t)| ≤ B ε(t) D(t),                                           (2)

the sign agrees with H. All such certain positive or negative sets
have O_B(1) intervals and points. The inverse bound on J, applied
to (c_j s_j), gives some 0≤k≤4 with

    |t^k H^(k)(t)| ≥ c_B D(t),                                      (3)

where c_B>0 depends only on B. On (2) this must be possible with
k≥1 by choosing D_B>B/c_B. Intersect (2) separately with (3)
for k=1,…,4. The result is still O_B(1) intervals and points, since
derivatives of these fixed-format functions are first-order
definable by the limit rule, with fixed format after elimination.
This count is **global**, not one count per scale.

For each dyadic strip [u,2u), u=2^i, meeting I, take any t_* in
its intersection with I and put ε_*=ε(t_*). Partition the strip
into bins of length u ε_*^(1/4), truncating the last bin. Only
occupied bins need be used. In the strip, all s_j are comparable
to their values at t_* with constants depending only on B, and
so are D and ε. Any interval above satisfying (2),(3) for a fixed
k≥1 has intersection with this strip of length

    ≤ C_B u ε_*^(1/k) ≤ C_B u ε_*^(1/4).                             (4)

Indeed |H| is at most C_B ε_* D(t_*) there, and |H^(k)| at least
c'_B D(t_*)/u^k. Apply the k-th finite difference with k+1 equally
spaced nodes inside this intersection and the mean value theorem;
use a supremum for open ends. Choose D_B large enough that the last
bound in (4) is <u/2. Thus no such interval contains a whole strip
and it meets at most two consecutive strips. By (4) it hits only
O_B(1) bins. Singletons cost one bin. Each test therefore has only
**O_B(1) bins** meeting its uncertain set.

Every occupied bin lies in one O_B(γ) slab. Choose a label parameter
v there and constants d_j with d_m=1, |d_j|≤C_B, annihilating the
first four rows of J(v); use the specified 4-by-4 inverse. Set

    a_j^* = d_j l(v)/s_j(v),        A(t)=Σ_j a_j^* f_j(t).

The coefficients are bounded and a_m^*=1. The derivatives of A
through order three vanish at v. The fourth derivative is at most
C_B l(v)/u⁴ in magnitude in this bin on I, by the entries of J
and comparability. Taylor's theorem gives |A(t)|≤C_B l(v) ε_*
=O_B(γ). By (1) the same bound holds for |a^*·z|. The spatial part
of a^* W has norm bounded below: the spatial block of W is invertible
with bounded inverse and m≠0. This proves the slab assertion.

Finally, in the list sorted by t, every trace is covered by a bounded
number of consecutive runs **contained in the trace** and its own
intersections with a bounded number of bins. Take J₀=O_B(1) bounding
the total number of pieces. Choose labels at stride max(1,⌈k₀/J₀⌉)
in that list (multiples of the stride), and in each occupied bin
use the slab construction at absolute threshold k₀/J₀. Each heavy
trace has a piece of size at least k₀/J₀. Summing costs over bins
uses Σ n_bin=n, with no additive charge on small bins. This proves
the lemma.

## 2. Allow the new class in the uncovered-point argument

We use the notation and intermediate lemmas of
[uniform-four §§1–4](uniform-four.md) and the conditioning bound
[(8) in cubic-reduction](cubic-reduction.md). Here are the changes
to the argument, including how the curves for §1 are obtained.
Use the union of the old payment classes and the tubes of §1.
It suffices to cover the whole residual set by boundedly many
members with bounded parameters. Assign each label to one member
and use the lemma with absolute threshold N/(R times the number
of members).

This cover assertion at each fixed bound is first-order: exhaust
all integer B up to the bound, allowing any finite list of the
specified bounded formats and the corresponding fixed D_B. Matrix
norms, derivatives and being a graph have ordered-field formulas.
In particular **the dyadic bins are not part of the predicate**.
They are used only in the real net proof. If the assertion fails
for all bounds, the two compactness arguments of uniform-four §1
give a real closed Hahn field K with real residue field, and an
extension E with a residual site X avoiding every such K-defined
member. For the field inputs see also [Hahn embedding, Fact 5.4](https://arxiv.org/abs/2008.01770)
and [maximal completeness and separated bases](https://arxiv.org/abs/1702.06504).
Write bars for standard parts; O(1) means bounded by a standard
integer, o(1) infinitesimal, and ≫ an infinite ratio.

As in uniform-four §2, use the separated coordinates z=WX over K,
with W and its inverse bounded and w first. The five valuations of
z_j are distinct modulo vK. Choose k of the |z_j| as the scale tuple
d by a rational basis modulo vK. Write

    s_j=b_j d^{a_j},    b_j>0 in K,    a_j in ℚ^k,    v(s_j)=v(z_j),
    s₀=1,     M=W⁻¹ diag(s_j),    Y=M⁻¹X,    l=1/‖M⁻¹‖.

The exponents are distinct, all Y_j are units, and l is comparable
to min s_j, which is ≫γ because K-slabs are forbidden. Every
noninitial z_j is infinitesimal: it is bounded but its valuation
is not in vK. The shortest scale is unique and is noninitial.
Here l denotes the singular value, not the exactly equal minimum
used as the function l(t) in §1.

Work over K'=K(d)^rc. Replacing d by cd for a positive real tuple
c induces an ordered K-automorphism of K' preserving standard parts,
by the distinct valuations of the monomials. The normalized site
with X kept fixed now reduces to (Ȳ_j c^(−a_j))_j. Consequently
normalized equations over K' that remain infinitesimal at the
site under every such replacement reduce to equations on the
nondegenerate monomial orbit closure Z of dimension k.

## 3. The weaker distance required at double contact

We show that k=1 and, after replacing d by T=cd for a positive
real c, the normalized coordinates satisfy

    ‖Y_T−Y'‖ = o(γ/l_T),      Y' over K(T)^rc,      Y'₀=1.           (5)

Here subscripts mean transported frames, with Y_T=M_T⁻¹X. We
recall the estimates explicitly because a crude σ bound alone
would not suffice at this power.

Take the orthonormal basis q of the normalized span of L,F,G,
L=|x|²−w², with q₀=(L∘M)/r, r=‖L∘M‖. Then q(Y)=O(γ³/l²)
and likewise with the transported scales. Its reduced quadrics are
independent and contain Z. Use the contact count of uniform-four §3:

* If no surface in their common zero set contains Z, then k=1.
  Its degree is at least four. The transverse length of the three
  quadrics at a general point of Z is ≤2 by Bézout (total degree
  at most eight).
* Otherwise a surface containing Z has degree three and the quadrics
  are its determinantal generators. With σ the larger of the last
  two singular values of the multiplication map from triples of
  linear forms to cubics, uniform-four §4 and cubic-reduction (8) give

      σ ≥ c' l²/r,       ‖q_i∘M⁻¹‖ ≤ C √σ/(l² √r).

  Thus with e=γ³√σ/(l²√r) we have q(Y)=O(e); the extra unit cubic
  h from the near-syzygy has residual O(e/σ), where

      e/σ = γ³/(l²√(rσ)) = O((γ/l)³) = o(1).                        (6)

  This holds also after transport. Its reduction therefore vanishes
  on Z but not on the surface, giving k=1. The cubic section has
  degree nine, hence multiplicity ≤2 at a general point of Z.
  The surface is smooth there by the ruling description in
  uniform-four §4.

In **both cases**, choose c>0 real giving a general point of Z.
We need only the fixed-coordinate cut of uniform-four §5: for
the index i with d=|z_i| we have (Y_T)_i=±1/c exactly, and this
coordinate is nonstationary on the orbit. Thus this affine cut
in w=1 is transverse to Z. In the surface case it cuts the smooth
surface transversely as well and gives a smooth curve transverse
to Z there. No moving ruling cut or original-coordinate speed
estimate is needed.

In the three remaining coordinates solve two actual quadrics
using an invertible reduced Jacobian minor as in uniform-four §6.
Without a surface the minor exists because transverse length ≤2;
with a surface the reduced generators cut out the smooth surface.
The last reduced restriction (third quadric or h, respectively)
has order one or two, by transverse intersection at the general
point. The implicit chart and one-variable minimizer rule there
give a point Y' over the coefficient subfield at normalized distance

    O(√(γ³/l_T²))   or   O(√(e_T/σ_T)),

respectively. In the second case the first move costs O(e_T) and
does not increase the cubic residual beyond O(e_T/σ_T). The two
bounds divided by γ/l_T are O(√γ) and O(√(γ/l_T)) by (6), both
infinitesimal. This proves (5).

## 4. Turning a single approximation into a K-defined tube

This last step matters: neither the scale T nor the center M_T Y'
is in general defined over K. Using a separate K'-tube at that
scale would not contradict the choice of X.

Since T has valuation independent over vK, it is transcendental
over K. Choose K-semialgebraic functions g_j(t) with g_j(T)=Y'_j,
using ordered roots of polynomials over K(t); take g₀=1. Put

    s_j(t)=b_j t^{a_j},        f_j(t)=s_j(t)g_j(t).

All g_j(T) are units by (5). Each function is C⁴ on an open interval
over K around T containing **all** positive real multiples of T.
Indeed its finitely many semialgebraic break points lie in K,
and no positive K-element is comparable to T. The same observation
applies to monotonicity intervals of its derivatives. Every positive
real multiple uT has the same ordered-field type over K as T; by
standard-part preservation,

    st(f_j(uT)/s_j(T)) = u^{a_j} st(g_j(T)).

For clarity the corresponding derivative assertion is

    st(T^k f_j^(k)(T)/s_j(T)) = (a_j)_k st(g_j(T)),       0≤k≤4,     (7)

where (a)_k is the falling factorial. For k≥1 take equally spaced
nodes with real step h in the u coordinate, all from 1 to 1+kh,
and separately from 1−kh to 1, with 0<h<1/(2k). The two k-th
differences of f_j(uT)/s_j(T) divided by h^k bound its k-th
derivative at 1 between them: apply the finite-difference mean
value theorem and monotonicity of the k-th derivative. This is an
ordered-field assertion for these semialgebraic functions, by
transfer. The bounds are finite; take standard parts first, then
let real h tend to zero. This proves (7) without differentiating
an asymptotic equivalence.

The reduced J(T) is now a falling-factorial Vandermonde matrix
times a nonsingular diagonal. It is invertible, as is the minor on
rows 0,…,3 deleting **any** column. Choose a standard B large
enough for all the formats, exponents, W, matrix bounds and inverses
with slack. At T, l(T)=min_j s_j(T)≫γ, so the requirement involving
D_B also holds strictly. All §1 conditions on the frame and functions
therefore hold on some positive open interval I over K containing
T: take an interval component of the corresponding strict
semialgebraic conditions. The endpoints need only coefficient
slots, regardless of how the interval was selected. Finally (5)
is exactly (1) at t=T with room to spare, because W X=diag(s_j(T))Y_T
and l(T) is comparable to l_T. This K-defined tube contains X,
the desired contradiction.

The proof is non-effective and does not establish absolute O(γ)
curve approximation at power three. By the [usual outlier split](README.md)
the second-smallest normalized singular value condition
s₁₃=O(γ³/√ln R) suffices for a linear net. This preliminary
condition is sharpened to O(γ³) in [cubic-moments](cubic-moments.md).

Run `python3 -B uniform_cubic.py | diff -u UNIFORM-CUBIC-CHECK.txt -`
for finite exact regressions of the tube mechanism and scale
exponents. They are not a formal verification of this proof.
