# Clipped traces and an improved two-sided clearance bound

Let open balls in ℝ³ have radii in an interval [r₀,r₀+B]⊂[1,2].
Assume center diameter ≤A, point diameter ≤D, 0<A,D≤1, 0≤B≤A
and physical clearance ≥η at **every** ball-point pair,
0<η≤1/64. In the primal problem select original points hitting
heavy balls; in the dual select input balls covering heavy points.
Heavy means incidence to ≥N/R of the N selectable labels, R≥2.

    H=1+AD/η,   J=1+(AD)²/η,   W=1+BD²/η,
    V=max{√J,W},      T=√(H V).

**Theorem.** In **both directions** the minimum number selected satisfies

    τ ≤ C min{H, R log(2R), R log(2+V), R log(2+T/R)}.                (1)

In particular for equal radii, √H J^(1/4)=O(R) suffices for linear cost,
in place of √H J^(1/2)=O(R). For H≍R^a, J≍R^b and W≍R^c with fixed
exponents, the worst cost is Θ(min{H,R}) whenever

    a + max{b/2,c} ≤ 2.

Take D=1, A=R^(−1/5), η=R^(−7/5), B=R^(−4/5), for example.
Then (a,b,c)=(1.2,1,0.6): (1) is linear whereas the previous
geometric mean still allows logarithmic overhead. Taking η=R^(−3/2)
and B=R^(−4/5) gives (1.3,1.1,0.7), also linear at equality.

**Dual consequence.** For unrestricted choice of radii in the interval
the worst dual cost is exactly

    Θ(min{H, R log(2R), R log(2+W), R log(2+√(HW)/R)})                 (2)

whenever W≳√J, extending the W≳J regime of
[common shrinkage](common-shrink.md). If √H J^(1/4)=O(R), then
for **all** W and at most k distinct radii (including k=∞) we have
(2) with the additional term kR in the minimum. Indeed when W<√J
under this extra condition the singleton lower suffices. Otherwise
apply (1), and for finite k also sum (1) for the single-radius groups,
dividing the threshold equally among groups. The concavity argument in
[moving lifts](moving-lifts.md) uses √H J^(1/4) here. The matching
tiled lower of [dual span §§3–4](dual-span.md) uses H,W,k,R only,
as checked in [common shrinkage §4](common-shrink.md). This does not
assert that lower for every prescribed discrete palette. The matching
superlinear equal-radius lower and the short-coordinate primal
question remain open.

## 1. Why clip **after** accounting for depth?

Use the constant patch reductions of
[primal triangles §1](primal-triangles.md) and
[common shrinkage §1](common-shrink.md). Divide the absolute threshold
over label patches and unite choices over patch pairs. Within one pair,
write points as (v,h) and centers as (w,z), with ‖v‖≤εD, ‖w‖≤εA,
vertical differences z−h>1/2 and ε sufficiently small. With
S(x)=√(1−‖x‖²), membership has the form

    h + r S((w−v)/r) − z > 0

with absolute gap ≥η. Discard trivial tests as in the cited reductions.
We can assume AD≥η by the H bound. Of (1) only the last term needs
proof, since J+W≤2V² and the other bounds are known.

On n labels in the patch work with traces I in a size band
t≤|I|<2t. Write q=n/t, and set

    L = min{1, max{1/√V, √H/q}},      K = L√V ≥ 1.

Here 1≤V≤H. We aim for O(q log(2+T/q)) selections.
If L=1 the known logarithmic bound in J+W suffices
(use its absolute threshold version on this patch, or the patch proof
of the bound). Indeed V=1 or √H≥q. In what follows L<1, so

    √H/L ≤ q,       K=max{1,T/q}.                                     (3)

In either direction we clip each **concentrated** trace to one local
bin, obtaining a subset C_I⊂I with |C_I|≥c t for an absolute c>0.
Concentration and the bin will be specified below. The property we
will need on **every** restriction to m labels is the following:
for fixed s, count distinct nonempty restricted C_I for which the
**original I also has restricted size ≤s**. We claim the count is

    O_s((1+K)^C (m+√H/L)).                                             (4)

Counting all shallow clipped traces instead would lose the control
on competitors outside the bin.

Here is why (4) suffices. Take a maximal symmetric-difference packing of
the C_I at spacing c t/2 and keep the I witnessing its members. These
clipped sets have bounded VC dimension d: besides a 4D halfspace test
on lifted labels they impose just four scalar linear inequalities on
a fixed-dimensional label map (specified below). The intersection
has polynomial shatter function by multiplying the individual bounds.
Apply the unit-distance sampling argument of
[paired projections §1](paired-projections.md) to the **clipped** packing.
With u=⌈16dn/(ct)⌉≤n and a uniform sample of u−1 labels, the expected
number of distinct restrictions is ≥3/4 of the packing size. But use
Markov's inequality on each **full witness**: its expected restricted
size is ≤32d/c. For s≥128d/c discard at most a quarter of the packing
in expectation for excessive full depth. The surviving distinct
restrictions, apart from one empty set, are counted by (4). If u>n,
use all labels since then 2t≤32d/c. Thus the packing has size
O(q(1+K)^C) by (3). Draw O(q log(2+K)) labels and repair failures
inside the packing members as in the cited argument: each assigned
clipped trace meets its anchor in ≥ct/2 of the original labels, at
least a c/4 fraction of that anchor. Binomial tails and the constant
relative-threshold VC sampling bound make the expected total repair
O(q) for a sufficiently large sampling constant. This gives the
desired cost.

## 2. Two reusable estimates

**Wins.** The proof of [common shrinkage §§1–3](common-shrink.md)
bounds the number of incidences (label, square containing a win)
on m labels by O(m+√H/L), for **any** grid side L≥1/√H in normalized
horizontal query coordinates. Indeed the comparison, common squared
shrinkage and cut counts there are unchanged: the only scale requirement
in the repeated-label packing is that L√H be bounded below. The proof
works on any sufficiently small fixed patch, with a win meaning score
advantage ≥η over every other retained label. For dual selection the
query coordinate is v/D and the scores are r_i S((w_i−v)/r_i)−z_i.

For primal selection we use the same estimate at **one fixed radius**
r₀, interchanging A,D. Scores of the labels (v_i,h_i) as functions
of w' are h_i+r₀ S((w'−v_i)/r₀), so in the win proof use artificial
vertical centers 1−h_i (a common shift does not matter), horizontal
centers v_i and queries w'/A. At any primal query and any of its hits i
put

    λ=r₀/r,       w'_i = λw+(1−λ)v_i.

As in [primal segments §2](primal-segments.md), the score advantage
of i over each miss survives at w'_i and radius r₀: add the cap
vectors of lengths r₀ and r−r₀, with equality for i. Also
‖w'_i‖≤2εA because 1−λ≤B≤A.

In particular, in either direction, count incidences (i,Q) on a
restriction of m labels where i occurs in a full trace of restricted
size ≤s and Q is the L-square of the indicated query (in the primal,
the pulled query **at i**). Keeping labels independently with probability
1/2 turns each such incidence into a win with probability ≥2^(−s):
keep i and delete the other restricted hits of one full witness.
Consequently the same incidence bound holds with a constant depending
on s.

**Two-sided affine approximation.** Put u=v−v₀,
ξ=(w−v₀)/r, p=−∇S(ξ). With ξ recovered smoothly from p write

    F(u,p,r)=r[S(ξ−u/r)−S(ξ)].

At any fixed reference p_*,r_* let C(u),V₁(u) be the value and p
derivative of F there. Uniformly on our small patches,

    |F−C(u)−V₁(u)·(p−p_*)| ≤ C₁ ‖u‖² (‖p−p_*‖²+|r−r_*|).             (5)

Indeed F=p·u+O(‖u‖²) with the same remainder order through two p,r
derivatives. Apply Taylor in p at r_* and the mean value theorem in r.
Once (5) is ≤η/4, all decisions survive as tests of the form

    h+C(u)+V₁(u)·(p−p_*)+r S(ξ)−z > 0.

With (v₀,p_*,r_*) fixed these are halfspace tests in **three**
coordinates on either side, using (V₁(u),h+C(u)) or (p−p_*,r S(ξ)−z).
The number of nonempty traces of bounded size s on m' labels is then
O_s(m') by [paired projections §1](paired-projections.md).

## 3. Selecting points

Call a trace concentrated if some disk of radius DL contains ≥t/16
horizontal hits. Use a grid of side DL on v; one of the O(1) squares
meeting that disk contains ≥c t hits. Clip to that square P. These
are the four linear constraints in §1. For the other traces
[primal triangles §§2–5](primal-triangles.md) already give total
cost O(√H/L)=O(q): use δ=L there. The scale proof starts with
M₀<t/16, requires L≥1/√(J+W) and sums a geometric series with
prefactor √H/L. It does not use the clustered-trace estimate of
its §1.

For each P choose a common original coordinate v₀ there. Group the
clipped traces also by an L-square Q containing

    w'₀/A = (λw+(1−λ)v₀)/A = (v₀+r₀ξ)/A.

For fixed P,Q the p's have diameter O(AL). For each such group use
O((1+K)^C) subgroups: subdivide p at side c₁ AL/K² and the radius
interval into ⌈K²/c₁⌉ equal pieces (one suffices for B=0), for a
sufficiently small absolute c₁. Use one p_*,r_* from each subgroup.
Since ‖u‖≤√2 DL, (5) divided by η is at most

    C₂(c₁² J L⁴/K⁴ + c₁ W L²/K²) ≤ C₂(c₁²+c₁).

Here J≤V² and W≤V. This proves the needed affine reduction.

On a restriction to m labels, charge only labels participating in
the counted clipped traces, **within each P,Q group**. In each
subgroup the halfspace count on these labels is linear in their
number. This is valid since clipping to P is common to the group
and the participating labels contain every restricted clipped hit.
For every charged i, P is uniquely determined. Its own pulled
coordinate w'_i/A is within O(L) of w'₀/A, so each actual incidence
in §2 accounts for only O(1) possible Q. Hence summing the participating
label counts over P,Q costs O_s(m+√H/L). This proves (4).

## 4. Selecting balls

Grid the query coordinates v/D at side L. For a query write
ξ_i(v)=(w_i−v)/r_i. Call a trace concentrated if some disk of
radius AL in these ξ_i(v) contains ≥t/16 hits. For the query square
Q take a fixed horizontal query representative v₀. The centered
coordinates

    b_i(v)=ξ_i(v)+v/r₀

move by O(AL) from v to v₀ since the reciprocal radius variation
is ≤B≤A and ‖v−v₀‖≤√2 DL. Thus one grid square P of side AL
in ξ_i(v₀) contains ≥c t hits. Clip to that P. For each fixed Q
these bins partition the labels; the four inequalities are linear
in (w_i/r_i,1/r_i) even as Q varies.

Within P,Q subdivide **queries only** at side c₁ DL/K² in v,
giving O((1+K)^C) subgroups. Choose a new fixed reference v₁ in
each subgroup. Then the ξ_i(v₁) for labels in P still have diameter
O(AL) by the same centered-coordinate estimate, so their p's do too.
Use (5) with origin v₁ instead of v₀, r_*=r₀ and a common p_* from
the group. Its error divided by η is

    ≤ C₃ c₁² (J L⁴+W L²)/K⁴ ≤ 2 C₃ c₁².

The halfspace counting argument of §3 now applies. Each participating
label and Q give an actual incidence of §2, and P is unique for
that pair. This proves (4).

For the remaining, dispersed traces, take a maximal family with
pairwise intersections ≤b=⌊t/64⌋. If t<128 one can simply take all
n labels at cost O(q), so assume t≥128. Use the dual scores of §2
as functions of x=v/D, subtract the common r₀ S(−Dx/r₀) and divide
by η. The first and second derivatives on the patch are O(H) by
smoothness, as ‖w_i‖+|r_i−r₀|=O(A). At the query of a family member,
give its top b hits mass 1/(2b) each, and complete to mass one by
using any other b of its hits with the same weights, allowing mixtures
of such completions. Every resulting average beats every average of
a different member by ≥1 at its own query. Indeed the common hits
receive at most half the rival mass and their contribution above
threshold is paid by the saturated top b, while at least half the
rival mass is on misses.

Two completions give gradients separated by Ω(HL). Otherwise the
b-th smallest and b-th largest derivatives among the optional hits
are within c₂ HL in each coordinate, for small c₂: compare the
two extremal b-subsets in each direction. Trimming at most 4b hits
then leaves ≥t−5b hits of gradient diameter O(c₂ HL). But gradient
differences are −D/η times differences of ∇S(ξ_i(v)), whose inverse
is 1-Lipschitz. Thus these hits lie in an AL-disk in ξ, contrary to
dispersion. This uses AD≥η.

Add a common C H‖x‖² so the averages G are convex. Their marks
√H x+∇G(x)/√H lie in a disk of radius O(√H). Opposite unit gaps and
convexity separate marks of different members by ≥2. Each member
gives a segment of length Ω(√H L) by interpolation of the completions.
Packing bounds the family size by O(√H/L). A constant-size local
VC net per anchor covers all assigned traces, by maximality and
b≥t/128. This handles the dispersed case.

Finally sum the band costs with q halving from O(R) and take the
bounded patch unions. This proves (1).

## Checks

Run `python3 -B clipped_wins.py | diff -u CLIPPED-WINS-CHECK.txt -`.
The finite controls check the two-sided approximation, including
changes of radius and of the query origin, pulling, and the difference
between full and clipped depth. They do not verify the asymptotic
packing or net arguments.
