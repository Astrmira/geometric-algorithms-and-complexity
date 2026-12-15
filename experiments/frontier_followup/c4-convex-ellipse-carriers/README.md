# Unrestricted ellipse nets on convex boundaries and the quasianalytic threshold

Two questions in [C4](../../../notes/132_research_frontiers.md#c4) are
easy to conflate: how much aspect ratio freedom costs on a given support,
and what regularity rules out nonlinear nets. Here the **point side** of
the incidence table is restricted. The full plane is still available for
the ellipse centers. All ellipses in this note are axis-parallel. For
R ≥ 2 put a(R) = 1 + α(R), with the inverse Ackermann convention of
[Note 38jv](../../../notes/38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md).

* **Primal:** given n points select points meeting every ellipse containing
  at least n/R of them.
* **Dual:** given n ellipses select ellipses covering every point of
  depth at least n/R **on the allowed support**. Equivalently one may
  give the finite list of allowed points in advance. In fact for any
  infinite support one representative per realized membership pattern
  suffices, chosen before selecting ellipses.

**Theorem A.** On arbitrary convex boundaries the worst optimal sizes are

    primal  Θ(R a(R)),               dual  Θ(R ln(2+α(R))).

The upper constants are absolute: **no aspect ratio bound**, smoothness,
separation, coordinate precision or common interior point is assumed.
The point set may include points in the interiors of flat edges. In
particular the same conclusion holds for samples in convex position.
These are worst cases over supports, not a lower bound for every boundary.
Upper bounds allow mixed open/closed ellipses, lower bounds use strict
comparisons and strictly heavy ranges. Both lower bounds hold already in
every positive-width fixed aspect interval.

**Theorem B.** For a log-convex Denjoy–Carleman weight sequence M, in
the derivative convention below, the following are equivalent:

1. Σ M_{j−1}/M_j diverges.
2. Every compact parametrized arc in this class admits linear primal
   nets for all ellipses, with the constant allowed to depend on the arc.
3. The corresponding statement for dual nets is true.

This equivalence holds separately in the Roumieu and Beurling conventions.
The convergent-series direction has a **matched pair of fixed arcs**:

* both analytic off one endpoint, both strictly curved decreasing concave
  graphs, with identical jets of all orders at that endpoint;
* both strictly exterior to the same reference circle except at that
  endpoint; each meets **every individual nonzero algebraic plane curve
  in finitely many points**;
* one has at most five intersections with each ellipse, and linear nets;
  on the other, every positive-length initial subarc attains both
  orders of Theorem A, even with ellipses arbitrarily close to the
  circle and with aspect ratios approaching 1 from either prescribed side.

The arcs can be chosen simultaneously in both conventions. In particular
one pair suffices for **every** Gevrey order σ>1 at once: use, for example,
M_j/M_{j−1}=j(1+ln j)². The converse for a single given smooth arc is
not asserted. Identical infinite-contact data and even pointwise finite
intersection counts do not decide which arc is hard. Samples may be
reselected at each R, not as in the simultaneous-sample problem C1.

## 1. A four-point comparison in place of an aspect decomposition

Consider a convex or concave chain in increasing x order, with y monotone.
Collinear quadruples cannot alternate exclusive membership of two convex
sets. More generally if any three of four consecutive-in-the-subsequence
points are collinear, a point between the other two of its triple belongs
to their segment. To avoid any ambiguity about nonconsecutive triples,
on a convex or concave graph collinearity across intermediate vertices
forces the intervening graph itself to be linear. Thus three collinear
points among four would include a consecutive collinear triple. This
already precludes an exclusive ABAB.

Write ellipse tests, after multiplication by a positive scalar, as

    F_E(x,y) = x² + q_E y² + linear(x,y) + constant < 0,
    q_E = (horizontal semiaxis / vertical semiaxis)².

For finite tables a tiny common scaling of both semiaxes **of each
ellipse separately** makes all memberships strict without changing q_E.
Use an outward adjustment for a closed ellipse and an inward one for an
open ellipse. Four points 1<2<3<4 in an exclusive ABAB have crossing
chords e=13 and f=24. This is the situation of
[Note 38n, §2](../../../notes/38n_two_endpoint_delaunay_edges.md),
but no Delaunay edge or absence of additional points is required.

Let z be the intersection. If z=(1−t)p_i+t p_j on a chord g=ij,
write X_g=t(1−t)(x_j−x_i)²>0 and s_g=(y_j−y_i)/(x_j−x_i).
Interpolating F_E on g gives exactly

    (1−t)F_E(p_i)+t F_E(p_j) = F_E(z)+X_g(1+q_E s_g²).

Consequently ABAB forces

    C(q_A)<1<C(q_B),       C(q)=X_e(1+q s_e²)/(X_f(1+q s_f²)).

The two chord slopes are ordered because secants on a convex graph
increase with either endpoint (decrease for concave graphs). Their
sign is fixed by y monotonicity. Hence the sign of s_e²−s_f², when
nonzero, is the same for all such quadruples. It cannot vanish for
an alternating quadruple by the displayed inequalities. So every ABAB
forces **the same strict order on q_A and q_B**. An ABABA would force
opposite orders on its first and last four points. This proves:

> On a monotone convex or concave chain, no two ellipse traces have
> five alternating exclusive members, independently of aspect ratios.

A finite set on a convex boundary can be partitioned into a bounded
number of such chains and straight pieces. For a nondegenerate convex
hull take its upper and lower graphs, splitting each at a maximum or
minimum respectively, and set aside any vertical sides; endpoints
may be assigned to either incident piece. All sampled points lie on
the hull boundary by support lines. For a segment just use its line
order. On straight pieces traces are intervals. The partition is fixed
before any ellipse subfamily or multiplicities are chosen. Neither
monotonicity by itself nor the unsplit cyclic hull order has the above
forbidden pattern; see the negative controls.

## 2. From the order to both nets

**Primal.** On one chain, take the distinct nonempty heavy traces.
The VC dimension is bounded by the affine lift (x,y,x²,y²).
Apply [Note 38jr, §5, Theorem 2](../../../notes/38jr_marked_alternations_and_one_sided_repairs.md)
with a **single group**, the entire chain as its ordered set Y and all
J_i=Y. This verifies its marking assumption on every required copy layer:
each copy of a site is consecutive, so new alternating exclusive
subsequences cannot arise, B_i=C_i and |B_i|≥k. Its union-cost inequality
has D₀=1, D₁=0. Thus the integral hitting cost is O(τ* a(τ*)), with
τ* the original fractional optimum. Giving each point weight R/n
on a chain of n points yields τ*≤R. Take the union of these nets on the
bounded number of nonempty chains, each at relative threshold 1/R:
some chain contains at least that fraction whenever the whole sample does.
This argument also works with positive input weights.

**Dual.** On one chain, for any list of m ellipse labels (including
repetitions), the number of distinct depth-at-most-K patterns is
O_K(m a(m)) for m≥1. To see it, fix a depth 1≤j≤K, choose one point
per distinct pattern of this depth and sort the points. Between every
adjacent pair of these patterns, each side has a private label. Retain
each ellipse label independently with probability 1/2. With probability
at least 2^(−2K) the two designated private labels survive and every
other label in the union of this pair is removed. These positions
then give a change of name in the list of singleton patterns, ignoring
all nonsingleton positions. Each successful adjacency contributes a
distinct change. The compressed singleton word contains no ABABA by
§1, hence has length O(m a(m)) by the order-three Davenport–Schinzel
bound ([Nivasch](https://arxiv.org/abs/0807.0484)). Take expectations,
sum the fixed depths and add the empty pattern. A bounded number of
chains preserves the estimate.

This is exactly the hereditary shallow-trace input of
[Note 130, §§3.1–3.2](../../../notes/130_uniform_dual_ellipse_aspect_bound.md)
with the aspect-dependent factor replaced by one. Its bounded VC
hypothesis holds since a point tests a homogeneous halfspace on the five
conic coefficients, after strictification on the finite representatives.
For clarity: at depth [k,2k) a maximal family of patterns with pair
intersections below k/4 has O((n/k) a(n/k)) members. Indeed sample
s=ceil(8(v+1)n/k) labels with replacement for VC bound v. On merging
equal projections, weight each vertex by multiplicity and each Hamming-
distance-one edge by the smaller endpoint weight. Total edge weight
is at most v times the family size p, by integrating the usual VC unit
distance graph bound over multiplicity levels. In a class of b patterns
agreeing on the first s−1 draws, the expected smaller side after one
more draw is at least (b−1)k/(2n): count separated pairs and divide
by b, using symmetric differences of size ≥k. Exchangeability implies
that the expected number of distinct projections is at least 3p/4.
By the first moment, fewer than p/4 patterns in expectation project to
more than 100(v+1) hits. The shallow estimate above gives the claim.

A pattern assigned to a packing representative meets at least 1/8
of that representative. One round of O(n/k) independent uniform
labels has probability ≥1/2 to hit all such neighbors of any **fixed**
representative, by obtaining enough draws in it and using the
constant-threshold VC net bound there. After O(ln(2+α(n/k))) independent
rounds the expected number of unrepaired representatives is O(n/k);
each can be repaired with a constant number of original labels.
Sum over k starting at ceil(n/R) and doubling up to n. All arguments
are on actual patterns, not on the full plane outside the allowed
support.

**Lower inputs.** [Note 38jy](../../../notes/38jy_local_ellipses_and_exposed_convex_data.md)
gives the primal order on strictly exposed points. For the dual order
use the full finite cubic table and selected columns of
[Note 38jo, §§2–3](../../../notes/38jo_transposed_tables_and_sharp_dual_nets.md)
and apply the same local embedding **before** restricting rows or
columns. All witnessing points are exposed, and distinct input
ellipses can be kept distinct (also by tiny perturbation after strict
finite tests). This proves Theorem A. Section 5 below strengthens both
to the same fixed carrier.

In particular, every **fixed compact C² arc with nowhere zero curvature**
has these unrestricted upper bounds with arc-dependent constants. Local
pieces are convex/concave graphs after possibly swapping the axes.
A finite subcover and partition suffice. This does not impose any
uniform bound on the number of such pieces across different arcs.

## 3. Quasianalyticity: the linear side

M₀=1, μ_j=M_j/M_{j−1} are nondecreasing with μ₁≥1 and μ_j→∞.
The convention is |f^(j)|≤C h^j M_j on compact subsets of an open
parameter interval containing the arc, for some h>0 (Roumieu), or
for every h>0 with C depending on h (Beurling). There is **no**
additional factorial. Log convexity gives M_i M_{j−i}≤M_j and hence
product closure by the Leibniz rule in either convention.

For Σ 1/μ_j=∞ use the Denjoy–Carleman theorem
([Rainer, survey, Theorem 3.6](https://www.mat.univie.ac.at/~armin/publ/survey-UET.pdf#page=13)).
Every combination of 1,x,y,x²,y² on a connected parameter interval
is either identically zero or nowhere flat. This implies a uniform
finite zero bound D for nonidentically-zero combinations: quotient out
the kernel by selecting a complementary coefficient space, normalize
to its unit sphere, and cover the sphere times the compact interval by
finitely many product neighborhoods, in each of which one fixed-order
derivative is nonzero. Sum these orders, using Rolle's theorem on
each interval. This is the compactness argument of
[Note 38ka](../../../notes/38ka_analytic_arcs_and_infinite_order_contact.md).
No curvature or injectivity is needed here.

After restricting to finite tables and strictifying, each nonempty
column thus consists of at most D+1 index intervals on the ordered
parameters (pick one preimage per point). For the primal problem select
every ceil(n/(R(D+1)))th point. For the dual, split each column into
its interval pieces; a point's depth is unchanged and the total number
of pieces is at most n(D+1). Sweep the leftmost uncovered heavy
position, taking the interval through it extending farthest right and
charging all intervals through it. None is chargeable again. Project
each chosen interval back to its original ellipse. Both costs are
≤(D+1)R. The same two arguments will apply to the easy arc in §6.

## 4. A flat analytic-off-zero amplitude at every nonquasianalytic weight

Now Σ 1/μ_j<∞. By [Rainer, Remark 3.8](https://www.mat.univie.ac.at/~armin/publ/survey-UET.pdf#page=14)
choose a nonquasianalytic weight N with (N_j/M_j)^(1/j)→0.
Write ν_j=N_j/N_{j−1}. A Roumieu bound for N implies a Beurling
bound for M. Also ν_j/j→∞ by summability of 1/ν_j and monotonicity
(use the block from ceil(j/2) to j), so analytic functions belong to
the Roumieu class of N. No moderate growth or derivation stability is
required.

Let S be a sum of independent exponential waiting times of rates ν_j;
it is finite almost surely by summability of the means. Put

    H(t)=Pr[S≤t],                G(t)=∫₀ᵗ H(u) du .

Both vanish for t≤0. Every t>0 gives H(t)>0: the tail after sufficiently
many terms is <t/2 with positive probability by Markov, and independently
the finite head can be <t/2. The following properties will be useful.

* **Derivatives.** H is smooth, flat at 0 and ‖H^(j)‖∞≤2^j N_j.
  The rate-ν density g_ν has distributional derivative ν(δ₀−g_ν).
  In the convolution for H differentiate the first j densities once
  each, retaining the continuous tail distribution function (there
  is at least one more exponential). This gives continuous derivatives
  with the asserted bounds, including j=0. Thus G is also in the
  Roumieu class of N locally.
* **Analytic on (0,∞).** The transform of S is
  P(z)=∏_j(1+z/ν_j)^(-1), holomorphic off the negative real poles by
  local uniform convergence. P(iu) decays faster than every inverse
  power by retaining any finite head. Fourier inversion gives the
  density as the integral of exp(tz)P(z) up the imaginary axis divided
  by 2πi. Move the two half-lines to z=−|u|+iu. To justify the move,
  for |u|=U>0, −U≤x≤0,

      |P(x+iu)|≤|P(iu)| exp(|x| b(U)),
      b(U)=Σ_j min(1/U,2/ν_j) → 0.

  Indeed |ν_j+x+iu|≥U and ≥ν_j/2 (split at ν_j=2U);
  integrate the log modulus derivative of each factor and use dominated
  convergence. Horizontal closing integrals vanish for real t>0 since
  eventually b(U)<t/2; the wedges contain no poles. On the tilted rays
  the integral converges locally uniformly for complex t with
  Re t > |Im t|. Thus the density is analytic on the positive axis,
  as are its two primitives H,G.
* **Positive finite jets on the right.** For each fixed j≥0, G^(j)>0
  on some (0,δ_j). For j=0,1 this is immediate. For j≥2 let k=j−2
  and take the density of the first k+2 exponentials. Near zero on
  the right its leading Taylor term is
  (∏_{i≤k+2}ν_i)t^(k+1)/(k+1)!, by integrating their analytic densities
  on the scaled simplex. Extended by zero to the left it is C^k and its
  kth derivative is positive just to the right of zero. Convolve with
  the remaining positive probability law, which has mass on every
  (0,t), to obtain the claim. Only finitely many j will be used at once.

Take 0<t<1/2 and define the strictly positive oscillating perturbation

    F(t) = G(t) sin²((ln t)²) + G(t/4)²,          F(t)=0 for t≤0.

The second term prevents **all** additional contacts with the reference
circle. To check regularity write b(t)=sin²((ln t)²). On |z−t|≤t/8
the principal log has |arg z|≤1/7 and |ln|z||≤|ln t|+1. Thus
|b(z)|≤exp(4(|ln t|+1)/7)≤C/t and Cauchy's inequality gives
|b^(i)(t)|≤C i! 8^i t^(−i−1). By flatness and Taylor's formula

    |G^(j−i)(t)| ≤ t^(i+1) 2^j N_j / (i+1)!       (0≤i≤j).

Leibniz gives |(Gb)^(j)|≤C 18^j N_j. Using one further Taylor order
for each fixed j shows the derivatives tend to zero at zero. The zero
extension is therefore smooth and flat, and the other term is covered
by product closure. Both G and F are analytic for t>0 and belong to the
Beurling class of M across zero.

## 5. One universal carrier, without a list of planted tables

Use the rational circle coordinates of Note 38jy,

    X(s)=(1+2s−s²)/(1+s²),       Y(s)=(1−2s−s²)/(1+s²).

The hard graph is γ_F(s)=(X(s),Y(s)+F(s)) on a small fixed [0,s₀].
The easy one γ_G replaces F with G. At zero both derivatives are
(2,−2) and both second derivatives (−4,−4). By continuity take s₀
so both graphs are decreasing, strictly concave, strictly curved and
in the positive quadrant. They lie strictly outside x²+y²=2 for s>0.
Their entire endpoint jets are those of the same reference circle.

**Universality.** Fix a finite cubic incidence table y_i<c_j(x_i),
where c_j has degree at most three. As in
[Note 38jy, §2](../../../notes/38jy_local_ellipses_and_exposed_convex_data.md)
strictify by raising the ordinates slightly, then perturb the abscissae
and apply an affine change to place them at distinct x_i in (1,2).
Add the same cubic Lx³+B to all c_j and all ordinates at their own x_i.
Choose L so that every leading coefficient has a desired **strict**
sign, then B so all ordinates are positive. All comparisons persist.

Choose small disjoint closed intervals I_i⊂(1,2) around the x_i where
these comparisons with the now fixed y_i remain strict. Write a column
as c(x)=Σ_{h=0}³ c_h x^h. For t,r>0 use the conic

    T(z,w)=z²+w²−2−2r H_t(z,w)<0,
    H_t=t³c₀+t²c₁(z−w)/4+tc₂(2−z−w)/4+c₃(z−w−z²+1)/8.

As recorded in Note 38jy, at (X(tx),Y(tx)+rt³y), T/(2rt³) is

    Y(tx)y + rt³ y²/2 − c₀ − (c₁x+c₂x²)/(1+t²x²)
       − c₃x³/(1+t²x²)² − ry(−t²c₁/4−tc₂/4−c₃/8).

It converges uniformly on the finite collection of intervals to y−c(x)
as (t,r)→(0,0). The test is an actual ellipse near the reference circle:
the coefficients of z²,w² are 1+rc₃/4 and 1, respectively. Its horizontal
to vertical ratio (1+rc₃/4)^(-1/2) approaches 1 from the chosen side;
the origin stays strictly inside. Thus all required comparisons hold for
all sufficiently small t,r and all choices x∈I_i.

Use **one** r=G(t)²/t³ for the whole table. This tends to zero by
flatness. On t I_i the phase (ln s)² spans a length tending to infinity:
for endpoints a<b of I_i the length is
ln(b/a)(−2 ln t−ln(ab)). Thus each interval contains points at which
the sine square is zero and one. At the former,

    F(s)=G(s/4)² ≤ G(t/2)² ≤ G(t)²/4,

by convexity, G(0)=0 and 1<x<2; at the latter F(s)≥G(t).
When choosing B above take all y_i≥1. For small t, G(t)² y_i lies
strictly between those bounds. By continuity each row can choose
s_i∈t I_i with **exactly** F(s_i)=rt³ y_i. Now the finite table is
realized on γ_F, arbitrarily near the endpoint. This step needs no
lower bound on how slowly G varies inside one oscillation.

Apply this to the primal and dual tables of §2 to obtain both lower
bounds. Diagonal scaling moves the critical ratio 1 to any prescribed
positive ratio. Even if the allowed open interval has that ratio as
a missing endpoint, the one-sided construction works.

**Individual algebraic intersections.** For either arc write a nonzero
polynomial as Q=(x²+y²−2)^k Q₀ with Q₀ not divisible by the circle.
Its restriction Q₀(X(s),Y(s)) is nonzero as a rational function:
a polynomial vanishing on the rationally parametrized circle is
divisible by the circle equation (divide in y and use both signs of y).
It has finite vanishing order at zero. Flat perturbation leaves that
leading term unchanged. Since the circle factor is positive for s>0,
Q has no zeros on a sufficiently short punctured initial interval.
Analyticity elsewhere and extension past s₀ then give only finitely
many intersections in total. In particular only the reference ellipse
has infinite contact, and only at zero. By the compactness argument of
§3 applied to normalized conic coefficients, ratios separated from 1
have a uniform intersection bound even if they tend to zero or infinity:
any flat limit must be a multiple of the reference circle, which has
two equal nonzero quadratic coefficients. Thus on the hard arc every
fixed positive-width aspect interval has the sharp nonlinear orders if
its closure contains 1 and has linear upper bounds otherwise.

## 6. Same full jet, linear behavior

Write w=Y+G and restrict the following basis of the span of
1,X,w,X²,w² to γ_G:

    1, X−w, 2−X−w, X−w−X²+1, D=X²+w²−2.

The first four have leading terms 1,4s,4s²,8s³, so all their initial
Wronskians are nonzero at zero. For 0≤j<4, by §4 and flatness,
0<G^(j)(s)≤s G^(j+1)(s) for sufficiently small positive s
(use positivity through order five). Therefore for D=2YG+G²,

    D^(j)=o(G^(4))  (j<4),          D^(4)=(2+o(1)) G^(4).

Expanding the fifth Wronskian along the last column shows it too is
nonzero on a sufficiently short (0,s₀]. Shrink s₀ for both curves.
A list with all initial Wronskians nonvanishing has at most length
minus one distinct zeros in any nonzero linear combination. Indeed
divide by the first function f₁ and differentiate; the shortened list
(f_j/f₁)' for j≥2 still has nonzero initial Wronskians, since the one
of size k is the old one of size k+1 divided by f₁^(k+1). Apply Rolle
and induction, handling a multiple of f₁ separately. Thus every ellipse
boundary meets γ_G at most four times off zero and at most five times
including zero. Section 3 gives linear nets in both directions.
This completes Theorem B.

## Provenance and checks

The new steps are the monotone-chain use of the crossing comparison,
the resulting unrestricted convex-boundary bounds in both orientations,
and the matched analytic-off-zero construction. The estimates invoke
the branch's existing 38jr/38jy/38jo/130 arguments as stated above.
The Denjoy–Carleman criterion and existence of a smaller weight are
external results, not new here. The earlier
[ball/ellipse preprint](https://arxiv.org/abs/2612.15139) is not the
source of these claims. No publication-priority, external-review or
formal-verification claim is made.

Run `python3 -B check.py | diff -u CHECK.txt -` with assertions enabled.
The finite controls check exact chord orientations, forbidden alternations,
duality counts and signed cubic-chart perturbations. They do not
numerically approximate the flat function or replace the analytic proof.
