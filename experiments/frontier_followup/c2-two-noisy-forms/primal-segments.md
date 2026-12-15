# Selecting points: packing a segment of weighted cap gradients

This note concerns **selecting original points**, not the ball
selection in [common shrinkage](common-shrink.md). Let N labelled
points in three dimensions have diameter ≤D. The open query balls
have center diameter ≤A, radii in an interval of length B≤A in [1,2],
and physical clearance ≥η at every point. Assume 0<A,D≤1,
0<η≤1/64, R≥2. Write τ for the minimum number of labels hitting
every trace of size ≥N/R. Use

    H=1+AD/η,  J=1+(AD)²/η,  W=1+BD²/η,  U=J+W,  E=√(HU).

**Theorem.** For every fixed integer L≥1,

    τ ≤ C_L R log(2 + √H (√U + √W U^(1/(2L)))/R).                    (1)

The bound for L=1 is O(R log(2+√(HWU)/R)). More generally:

* For any fixed δ>0, when W=O(U^(1−δ)), we get
  O_δ(R log(2+E/R)). In this range E=O(R) implies worst cost
  Θ(min{H,R}), by the linear and singleton bounds of
  [radius window](radius-window.md). Bounded W recovers the
  [equal-radius estimate](equal-tangent.md).
* For unrestricted W, if E=O(R^(1−δ)) for fixed 0<δ<1, the
  worst cost is again Θ(min{H,R}). Indeed U≤√2 E, so L≥1/δ
  makes the logarithm bounded in (1).

For example D=1, A=R^(−2/5), η=R^(−8/5), B=R^(−1)
give H≍R^1.2, J≍R^0.8, W≍R^0.6. The first consequence applies
with L=4 and E≍R. The cost is Θ(R) even though the radius window
has polynomially many resolution cells. As a W-dominant example,
D=1, A=R^(−0.9), η=R^(−2.2), B=R^(−1.6) give H≍R^1.3, J≍R^0.4,
W≍R^0.6 and E≍R^0.95: L=6 suffices for Θ(R).

The constant in (1) depends on L. When W≳J, the transition
E≍R is not settled by this argument. We do not prove a matching
superlinear lower bound or settle logarithmic-bit realizability.
The independent upper bounds in [radius window](radius-window.md)
still apply.

## 1. A cap chart and the small clusters

Keep one witness per trace. Partition points and centers into a
constant number of patches of diameters ≤εD and ≤εA respectively,
with a sufficiently small absolute ε (say 1/512). Divide the
absolute threshold over point patches, take unions over all pairs,
and handle trivial all-hit or no-hit tests separately. Translate
one point to zero and rotate a nontrivial center to the positive
vertical axis. Write points as (v_i,h_i), centers as (w,z), and
let r∈[r₀,r₀+B] be the radius. Thus ‖v_i‖≤εD, ‖w‖≤εA, z>1/2.
With S_r(v)=√(r²−‖v‖²), the scores

    h_i+S_r(w−v_i)

beat z by ≥η on hits and fall below by ≥η on misses. Only the
two horizontal coordinates of a label affect score derivatives.

Work in one patch pair on n labels at integer threshold t≥1.
Take t to be the ceiling of the divided threshold. Set

    ρ_j = U^(−j/(2L)),        j=0,…,L.

For a trace I let M_j(I) be the maximum number of its horizontal
coordinates in any disk of radius Dρ_j. We may hit all traces with
M_L(I)≥t/2 for cost O(n/t). To see this, use a horizontal grid
of side cDρ_L. Such a disk meets O_c(1) squares, so in at least
one square the trace has ≥c't hits. Within each square choose
one original horizontal coordinate v₀ there and set u=v_i−v₀ and

    ξ=(w−v₀)/r,    ξ_*=(−v₀)/r₀.

The distance ‖ξ−ξ_*‖ is O(A), since B≤A. Write S=S_1 and
F(u,ξ,r)=r[S(ξ−u/r)−S(ξ)]. Its first term in u is
−∇S(ξ)·u. Use slope p=−∇S(ξ), with smooth inverse
ξ=p/√(1+‖p‖²), and set p_*=−∇S(ξ_*). In these coordinates

    F=p·u+O(‖u‖²)

with the same remainder order through two p,r derivatives on
the small patch. Write C(u),V(u) for the value and p derivative
of F at (p_*,r₀). Since ‖p−p_*‖=O(A), Taylor in p and the mean
value theorem in r give

    F(u,ξ,r)=C(u)+V(u)·(p−p_*)+O((A²+B)‖u‖²).

The error is ≤η/4
for sufficiently small c because D²(A²+B)≤η U. Thus all traces
on this square are halfspace tests on (V(u),h_i+C(u)). Use
[linear 3D halfspace nets](https://arxiv.org/abs/1410.3154)
with absolute threshold c't and sum over disjoint squares.

## 2. Localizing a sparse-intersection family

Assume t≥64L (otherwise take all n labels), and put b=⌊t/(32L)⌋.
Consider any family of remaining heavy traces with pairwise
intersections ≤b. For each I, M_0≥t and M_L<t/2, so choose j with

    M_j−M_(j+1) ≥ t/(2L) ≥16b.

Fix j, abbreviate ρ=ρ_j and σ=ρ_(j+1). Choose M_j hits in the
witnessing disk, called the core. Use grid squares of side εDρ
and assign by a **core label**: use its grid square and take v₀
from that square among the original horizontal coordinates.
The entire core is within 3Dρ of v₀.
For each such square also grid

    ξ=(w−v₀)/r

with side ε Aρ. We claim there are O(ρ^(−2)) occupied **joint**
cells of this label and direction grid, not O(ρ^(−4)).

For any hit i of a trace, put λ=r₀/r and w'=λw+(1−λ)v_i.
The hit's score advantage over every miss a survives at radius r₀:

    S_r(w−v_a) ≥ S_(r₀)(w'−v_a) + (1−λ) S_r(w−v_i).

Indeed the two cap vectors on the right have norms r₀ and
r−r₀, and their horizontal sum is w−v_a. Equality holds for
a=i. This argument uses only horizontal coordinates.

For two traces I,J choose a core label i of I outside J and
a core label k of J outside I; the core sizes exceed b. Apply
the pull to those labels, obtaining w'_I,w'_J. Adding the two
opposite score inequalities yields

    (w'_I−w'_J)ᵀ M (v_i−v_k) ≥ 4η,

where M averages −∇²S_(r₀) over the parallelogram between the
two arguments in each variable. Since ‖w'‖≤2εA and ‖v‖≤εD,
we have ‖r₀M−Id‖≤1/4. Consequently the distance between the
two marks w'/A+v/D controls both the individual normalized
distances, by expanding the square.

For the joint cell replace v by v₀ and w' by v₀+r₀ ξ₀, where
ξ₀ is a representative of the direction cell. Each normalized
change is O(ρ): for the second use
w'=v₀+r₀ ξ+(1−λ)(v_i−v₀) and 1−λ≤B≤A. Hence two cells whose
representative marks lie in one ρ-square have v₀'s within O(Dρ)
and representative pulled coordinates within O(Aρ). There are
O(1) choices of the first grid cell, and then O(1) choices of
the second. All marks are bounded, proving the joint cell count.

## 3. A segment of admissible averages in one joint cell

Restrict labels to the common patch ‖v_i−v₀‖≤3Dρ. For each
trace of this joint cell retain its full intersection with this
patch, which contains its core. At a trace's own query freeze the
highest b scores in this restricted trace as mandatory. Give each
weight 1/(2b). Place the other half of the mass on optional
**hits**, with the same per-label cap, excluding the mandatory b.

Against the weights of any other trace in the cell, each such
choice has advantage ≥η at its own query. Indeed the other
weights put total mass ≤1/2 on this trace, as the intersection
has ≤b labels. The best contribution of that mass can be paid
from the saturated highest b, by matching in decreasing score
order. Everything else replaces misses by hits, of mass at
least 1/2. This step avoids assuming that different hits have
comparable depths.

Write ξ=ξ₀+Aρ x, r=r₀+B y, and consider normalized scores

    g_i(x,y) = [h_i + r (S(ξ−(v_i−v₀)/r)−S(ξ))]/η.

On the joint cell (and y∈[0,1]) first and second x derivatives
are O(Hρ²), and first y derivatives and all second derivatives
involving y are O(Wρ²). For x use the first-order vanishing at
v_i=v₀, gaining Dρ, and the chain factor Aρ. For y use the
fact that the linear term in v_i−v₀ is independent of r, gaining
D²ρ² as well as the factor B. The same estimates apply when B=0.

Moreover, at a fixed query,

    ‖∇_x g_i−∇_x g_k‖ ≥ (Aρ/η) ‖v_i−v_k‖,

by −∇²S≥Id. We may assume AD/η≥1, otherwise the H bound
suffices. Among the core after removing the mandatory labels,
there are two sets of b labels with mean x gradients differing
by ≥c Hρσ in some coordinate. Otherwise, in both gradient
coordinates the b-th smallest and b-th largest differ by less
than c Hρσ (compare the bottom and top b means). Trimming the
extreme b on each side of both coordinates leaves ≥M_j−5b
labels of horizontal diameter ≤Dσ, for small c. This contradicts
M_(j+1)≤M_j−16b.

Use each such set for the optional half, and interpolate all
the weights continuously between those choices.

## 4. Counting segments

Use arguments

    Y=(√H ρ x,  √(1+Wρ²) y).

The normalized Hessians are bounded since W≤H. Add the same
large constant times ‖Y‖² to every score to make it convex.
For a weighted average G at its query take the mark Y+∇G(Y).
Marks occupy a box with sides O(√H ρ), O(√H ρ), O(√(1+Wρ²)).
Here √H ρ≳1 as U≤2H. For distinct traces the opposite advantages
of §3 and the supporting inequalities imply that the inner product
of the gradient difference and argument difference is ≥2.
Thus marks of different traces are at distance ≥2. Within each
trace the interpolation supplies a straight segment of marks
of length ≥c√H σ. Packing separated points along each segment,
and then packing their union, bounds the count per cell by

    O(Hρ² (1+√W ρ)/(√H σ)).

Multiply by O(ρ^(−2)) joint cells from §2. Across j=0,…,L−1
we have 1/σ≤√U and ρ/σ=U^(1/(2L)). Hence every such
sparse-intersection family has size at most

    C L √H (√U + √W U^(1/(2L))).                                    (2)

For each dyadic size band [a,2a) starting at t, use a in place
of t and take a maximal such family. Every remaining trace in
the band meets an anchor in ≥⌊a/(32L)⌋ hits. A constant-size
(depending on L) local VC net in that anchor suffices for its
assigned traces. With X denoting the bound (2), draw

    C_L (n/a) log(2+Xa/n)

uniform labels. The probability that the draws inside a fixed
anchor fail to give a local 1/(128L)-net is O_L((2+Xa/n)^−2)
by the binomial tail and the fixed-threshold VC bound. Repair
failures with those local nets. The expected repair cost is
O_L(n/a). Summing over a doubling gives (1), including the
constant number of original patches: within one point patch
of size n use n/t for its relative parameter, and use concavity
of q log(2+X/q) or simply monotonicity and n/t=O(R).

## Reproduction

Run `python3 -B primal_segments.py | diff -u PRIMAL-SEGMENTS-CHECK.txt -`.
The script checks support saturation against adversarial depths,
the need to pull toward a hit rather than keeping the center fixed,
and the exponents above. These are finite rational checks only.
