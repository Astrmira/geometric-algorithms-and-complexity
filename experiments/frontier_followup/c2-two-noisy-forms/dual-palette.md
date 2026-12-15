# Strong nets selecting balls: arbitrary radius palettes and small mean budgets

Let N labelled open balls in ℝ³ have center diameter ≤A, and
allow query points of diameter ≤D, where 0<A,D≤1. Radii belong to
a prescribed nonempty S⊂[1,2]. Assume physical clearance
|‖x−c‖−r|≥η on **every** query-ball pair, 0<η≤1/64. For R≥2 let
τ be the minimum number of **input balls** covering every query
contained in at least N/R balls. Define, exactly as for
[selecting points](arbitrary-radii.md),

    P=DA,   h=η/D²,   K=max size of an h-separated subset of S of diameter ≤A.

The scale h uses the **query** diameter squared, not the diameter
of the selectable labels. At fixed budgets,

    c (1+min{R,P/η}) ≤ sup τ
       ≤ C min{1+P/η, R log(2R), K R log(2+P²/η)}.                 (1)

Consequently for arbitrary budgets A,D,S varying with η, taking
the supremum also over η at each R gives the following exact orders.
Use the first applicable line; all conditions are at zero.

| condition | worst τ |
|---|---|
| P=O(η) | Θ(1) |
| P²=O(η) and K=O(1) | Θ(R) |
| otherwise | Θ(R log R) |

This matches the primal classification but **not** its quantitative
upper bound. The factor K outside the logarithm is needed in some
regimes: [dual-short-grid](dual-short-grid.md) gives Θ(R log R)
with K=Θ(log R), P²=η and O(log R)-bit coordinates and radii.
In contrast the primal upper at the same budgets is O(R log log R).
Sections 1 and 3 below also give sharp sublinear powers for center
moments, including arbitrary palettes.

## 1. Two reductions on the selectable side

Keep one query per distinct trace. Discard empty ball labels
(containing no queries), without lowering the absolute threshold.
Assign every remaining label to a maximal one under inclusion of
its query trace, using one representative per maximal trace.
Work with the resulting copies, retaining their original counts.
A net on the copies gives a net on the original labels by choosing
the **maximal representatives**: every original heavy query is
still heavy. The remaining radii have span ≤A since otherwise
geometric containment would contradict incomparability. This
reduction applies also within any group at an absolute threshold.

For n original labels at absolute threshold t≤n put r'=n/t,
H=1+DA/η. We claim a cost

    O(min{H, r' log(2+H/r')}).                                      (2)

Partition centers and queries into a bounded number of pieces of
diameter ≤1/16. Divide t equally between center pieces and take
unions over pairs. On a pair, skip labels missing all queries
there; if one contains all, choose it. Otherwise translate one
query to zero and rotate one remaining center onto the positive
last axis. Write queries as (v,l) and centers (w,z). Then
‖v‖≤D, ‖w‖≤A, both ≤1/16, and z>1/2 by nontriviality. With
S_r(v)=√(r²−‖v‖²), fix any remaining radius r₀. A hit means

    f_c(v)=S_r(w−v)−z−S_{r₀}(v) > −l−S_{r₀}(v),

with absolute gap ≥η by vertical motion to equality. Because
|r−r₀|≤A and ‖w‖≤A, the first and second v derivatives of f_c
are O(A) by bounded mixed derivatives. Thus f_c(Dy)/(AD) has
bounded first and second derivatives for ‖y‖≤min{1,1/(16D)}.
The free constants in the functions need not be bounded.

Now apply [unit-moments §1](unit-moments.md) to these heights:
for k the rounded-up piece threshold take the maximum of the
means over k-subsets, adding a common fixed multiple of ‖y‖²
to convexify. The two-dimensional marks y+gradient give O(H)
candidate subsets, some one of which has at least 3k/4 hits at
each heavy query. Indeed marks at distance ≤√(η/(AD)) lose at
most η/2 in unscaled top-k mean, while each outside replacement
loses ≥2η. Sampling and local repair there give (2): the traces
have bounded VC dimension since the score on a label is affine
in (c,‖c‖²−r²). This argument does not pull each center toward
a different hit, which would not preserve top-k means.

For the K bound, assign radii to at most K groups of distance
≤h from their respective representatives. Within each group
[the interpolation of radius-window §1](radius-window.md)
uses O((2+P²/η)²) query boxes in each chart. On one such box
the approximated test has the form

    U(v,l)+b_c·B(v)>a_c,

with unchanged signs. Thus on the labels (b_c,a_c) we have
ordinary 3D halfspaces. For a fixed group, any restriction to
m labels has O_L((2+P²/η)² m) shallow pair edges at fixed depth
L, by summing the 3D bound over **query boxes** (each can use
its own coordinates). The true labels lift to 4D as above.
[Paired-projections §1](paired-projections.md) therefore gives
O((n_g/t_g) log(2+P²/η)) in a group of n_g copies at threshold
t_g. Divide the absolute threshold equally over groups and the
boundedly many center pieces and sum; skipped groups cost zero.
This proves the last term of (1). Ordinary VC theory gives the
other remaining upper.

## 2. Prescribing the radii of the blocks, not the cells

For one radius r₀∈S the packing of
[diameter-product §2](diameter-product.md), exchanging centers
and sites and using r₀−η instead of 1−η, proves the lower in
(1). Use tangent spacing 2√(r₀η A/D). If P²/η is unbounded,
exchange the two sides of the fixed-radius construction in §3
of that note, using budgets A/r₀,D/r₀ and clearance η/r₀ then
dilating back. This gives the full logarithmic order.

Suppose instead K is unbounded. Simply transposing the incidence
table of [arbitrary-radii](arbitrary-radii.md) would give the
wrong selection problem. We realize the same dyadic **rows as
balls** and cells as points. Fix d≥1, T=8^d and n=2^d. It suffices
to have K≥2^(256T). Use the bisection of that note §1, now taking
every sixth step from 64T through 150T and keeping **decreasing**
offsets. There are more than n on one side of the pivot r₀ even
after this thinning. For e∈{1,−1} we get

    r_w=r₀−e u_w ∈ S,      u_w≥32u_(w+1),        0≤w<n−1,
    m=u₀≤2^(−64T) A,       u_(n−1)≥2^(100T) h.

For row I×J write X,Y₀ as in
[Cao–Xiao–Zhao v2 (12)](https://arxiv.org/html/2612.15139v2#S3),
w=min J. For cell (s,t) put a=A_s, B=B_t from (7). The paper's
Lemmas 3.1–3.2 give

    0<X,a<2,   1≤B≤2^(3T),     2^(−8T)≤Y₀≤B_w,
    hit             ⇒ |a−X|≤Y₀/(2B),
    miss and t≥w    ⇒ |a−X|≥2Y₀/B.

Set C=4·2^(16T). Use row and cell parameters

    W=C Y₀²≥4,    λ=u_w/[r₀(W+e)],   q=Wλ,     κ=−e,
    V=1/(C B²),   G=u_t V/12,        U=κ a²−V.

Then λ=e u_w/r₀+κ q and u_w/3≤q≤4u_w/3. Our desired score is

    F=λ(a−X)² + G − q V.

For t<w, G≥2qV, giving an early miss. For t≥w we have G≤qV/4,
and qV=λ(Y₀/B)². Thus hits have F≤−qV/2, while other misses
have F≥3qV. In all cases |F|≥2^(−24T)u_w.

Set σ=2^(−32T)D. Take cell and ball coordinates

    x=(σa, σ² U, Z),     Z=√(r₀²−σ²a²−σ⁴U²+σ²G),
    c=(σλX,−q/2,z),      z=r₀−√(r_w²−σ²λ²X²−q²/4+σ²λX²).

The ball radius is exactly r_w. Expanding gives

    (‖x−c‖²−r_w²)/σ² =
      G−2λXa+qU+λX² + [2z/(r₀+Z)] (a²+σ²U²−G).

Here |U|≤5, G≤m, λ≤u_w. Rationalization as in
[arbitrary-radii §3](arbitrary-radii.md) gives |Z−r₀|≤6σ²,
|z−e u_w|≤10u_w(σ²+m), |z|≤2u_w. Replacing the last term by
(e u_w/r₀)a² costs at most 512u_w(σ²+m)<2^(−24T−1)u_w and
leaves exactly F. In particular the leading G was kept exactly:
G/u_w can be arbitrarily large. The points and centers lie within
4σ of (0,0,r₀) and 4m of zero respectively; all balls contain
zero strictly. Dividing by the sum of distance and radius (≤6)
gives clearance ≥2^(−100T)D²u_(n−1)≥η. Each block has its own
trace on the cells, ensuring distinct labels. Choosing the depth
as in [dual-short-grid](dual-short-grid.md) proves the lower for
unbounded K. This argument makes no short-bit claim for S.

## 3. Replace center diameter by a q-moment

Let q>0 be fixed. Now centers may be unbounded and only satisfy

    inf_y (Σ_i ‖c_i−y‖^q/N)^(1/q) ≤ b,     0<b≤1.

Retain query diameter D≤1. Put B=D/η and
H_*=[R(B b)^q]^(1/(1+q)). For **every** S,

    c_q(1+min{R,B,H_*}) ≤ sup τ ≤ C_q(1+min{B,H_*}).               (3)

To see this, first discard labels that can never hit, keeping the
absolute threshold. Reachable centers have diameter ≤5. Thus (2)
on any group within distance a of a reference point uses
H=O(1+B min{a,1}), by a bounded split for larger a. Apply (2)
once to all reachable labels to get O(1+B). Also split about
a minimizing y at a_*=(R b^q/B)^(1/(1+q)), so B a_*=H_*.
Pay the inner group at half threshold. Outer shells
(2^(j−1)a_*,2^j a_*], j≥1, have fractional mass at most
(b/a_*)^q 2^(−q(j−1)). Give them shares of the remaining
threshold proportional to 2^(−q(j−1)/2). Their relative parameters
are O_q(H_* 2^(−q(j−1)/2)) and H=O(1+2^j H_*). The second part
of (2), increasing in the relative parameter, sums to O_q(1+H_*)
as in [unit-moments §2](unit-moments.md). Each group's dominance
reduction is **after** the split.

For the converse choose a=min{1,a_*}, and use the singleton
packing of §2 with center budget a/16 and query budget D/16,
at any fixed r₀∈S. The case Ba below a sufficiently large absolute
constant needs only one ball. Otherwise the patch supplies Ω(Ba)
isolated centers. Translate the reference pole center to zero
and orient its paired query along a unit vector e. Every query x
has ‖x‖≥r₀−η by the patch distance identity against the pole
and x·e≥1/2 by query diameter. Thus the additional ball centered
at −ae/2 misses all these queries with clearance η since
‖x+ae/2‖²≥(r₀−η)²+a/2 and a≥Ba·η. Keep ⌊c min{R,Ba}⌋ isolated
labels and pad to ⌊R⌋ with copies of this missed ball. Measured
from the padding center, the q-th moment is ≤2c Ba·a^q/R≤b^q
for c small. Each isolated label is mandatory. This proves (3).

In particular if D=η^s, b=η^p, s≥0,p>0 and s+p≥1, the worst
order over η is Θ(1) for s≥1, otherwise

    Θ(R^((1−s)/(1−s+pq))).

Split (3) at η=R^(−1/(1−s+pq)) and use the lower there.
For p+s<1 and q>1 the pointwise classification above (use A=b)
continues to hold. The only new upper to check is linear when
(Db)²=O(η), K=O(1). On shells of radius 2^j b the local packing
in (1) grows at most O(2^j K) by subdivision of the radius span;
the logarithm grows at most O(1+j). Use threshold shares
proportional to 2^(−j(q−1)/2); the resulting cost series is
O_q(R Σ_j (1+j)2^(−j(q−1)/2)). Pointwise lower examples satisfy
the moment budget. We do not infer this last linear guarantee
for 0<q≤1.

Run `python3 -B dual_palette.py | diff -u DUAL-PALETTE-CHECK.txt -`.
The small instances check exact signs in both orientations and
the finite one-radius-per-level construction, not the asymptotic
net bounds.
