# A distance-weighted triangle closes the linear endpoint for selecting points

Use [primal segments](primal-segments.md): N labelled points of diameter
≤D in three dimensions, open balls with center diameter ≤A and radii
in [r₀,r₀+B]⊂[1,2], 0≤B≤A, 0<A,D≤1. Every point's distance from every
sphere is ≥η, 0<η≤1/64. Select original points hitting each trace of
size ≥N/R, R≥2. Write

    H=1+AD/η,   J=1+(AD)²/η,   W=1+BD²/η,   U=J+W,   E=√(HU).

**Theorem.** The minimum number selected satisfies

    τ ≤ C min{H, R log(2R), R log(2+U), R log(2+E/R)}.                (1)

In particular the worst cost at E=O(R) is Θ(min{H,R}), with no
assumption on W/J. This now gives the same four upper bounds as
[common shrinkage](common-shrink.md) in the dual direction, even
when W dominates J. For instance D=1, A=R^(−9/10), η=R^(−22/10),
B=R^(−15/10) give H≍R^1.3, J≍R^0.4, W≍R^0.7, E≍R, hence Θ(R).
Changing B to R^(−15/10) (log R)² gives an O(R log log R) upper.
No matching superlinear lower at prescribed clearance, log-bit full
lower or necessity of E=O(R) is asserted.

The first three bounds and singleton lower are from
[radius window](radius-window.md). In the new last bound, a segment of
weighted derivatives is not enough at all scales. We need a triangle.
The third hit can be arbitrarily far compared to the pair giving the
segment. Giving that hit mass proportional to inverse squared distance
preserves a constant transverse displacement, without losing control
of the second derivatives. Shared very deep hits require a separate
saturation rule with the **same label-dependent caps** for competing
traces.

## 1. One patch and one size band

Retain a witness for every distinct heavy trace. Partition the points
and centers separately into constantly many patches of diameters
≤εD and ≤εA, with ε a sufficiently small absolute constant. Divide
the threshold over point patches and take unions over patch pairs.
Skip empty traces and pay at most one label for all-hit traces.
For a nontrivial pair translate a point to zero and rotate one relevant
center onto the positive vertical axis. As in [primal segments §1](primal-segments.md),
write points (v_i,h_i), centers (w,z), with ‖v_i‖≤εD, ‖w‖≤εA and
z>1/2. The scores

    h_i + r S((w−v_i)/r),      S(x)=√(1−‖x‖²)

beat z by ≥η on hits and fall short by ≥η on misses. We may assume
AD/η≥1 by the H bound. All derivatives below are on a fixed small
neighborhood of zero for the argument of S.

Work on n labels in a band of local traces of sizes [t,2t), t≥1 an
integer. Put q=n/t≥1 and

    δ = min{1, max{1/√U, √H/q}}.

We show the band costs O(q log(2+E/q)). First cover all traces with
≥t/16 hits in some disk of radius Dδ in the **horizontal** coordinates.
Grid those coordinates at side Dδ. One of O(1) squares touching such
a disk has at least c t hits. Summing disjoint square costs, this part
takes

    O(q log(2+Uδ²)) = O(q log(2+E/q)),                                (2)

since Uδ²≤max{1,(E/q)²}.

Here are details since h_i need not be localized with v_i. In one
square, fix an original v₀ there, u=v_i−v₀, ξ=(w−v₀)/r and ξ_* = −v₀/r₀.
Use p=−∇S(ξ) with smooth inverse and p_* at ξ_*. Then ‖p−p_*‖=O(A)
as B≤A. After subtracting a common term, the cap contribution is

    F(u,ξ,r) = r[S(ξ−u/r)−S(ξ)] = p·u + O(‖u‖²).

At (p_*,r₀) write C(u),V(u) for its value and p derivative. In
F=C(u)+V(u)·(p−p_*)+e(u) we have

    ‖∂_u e‖ ≤ C₁ (A²+B)Dδ.

Indeed the p-linear term is independent of r, and the u derivative of
the remainder after that term is O(‖u‖) through two p,r derivatives.
Apply Taylor in p at r₀, then the mean value theorem in r. Also
∂_u V=Id+O(‖u‖), so V is bi-Lipschitz on this small patch.
Split the square into O((2+Uδ²)²) boxes of side at most
c' Dδ/(2+Uδ²). On **each pair** interpolate e affinely in V between
two representatives, choosing minimum slope (constant for one box).
The slope is O((A²+B)Dδ) and comparing each point with its own
representative gives error ≤η/4, for c' small. All traces on those
two boxes are thus 3D halfspace traces on (V,h_i+C). On any m-label
restriction the graph joining pairs in traces of size ≤s has
O_s(m(2+Uδ²)²) edges, by summing the linear 3D bound over box pairs.
The original traces are 4D halfspace traces after lifting by squared
norm. [Paired projections §1](paired-projections.md) now gives (2)
at absolute threshold c t. If δ=1 this finishes the band.

## 2. Scale choice and joint cells

For each remaining trace I write M_j for its largest hit count in a
disk of radius D 2^j δ. Since M_0<t/16 choose the **first** j≥1 with

    M_j−M_(j−1) ≥ a,       a=t/(16j²).

It exists by the first scale ρ=2^j δ≥1, since Σ j^(−2)<2. The
preceding increments give M_(j−1)<t/4. Thus ρ<2. Fix this j and
let d=Dρ. Call the M_j hits in one witnessing disk the core.
Every disk of radius d/2 misses ≥a core hits; any two such disks
miss ≥t/2 hits of I.

For a sufficiently small absolute κ>0 put b=κa, not necessarily
integral. Take a maximal family among these traces with pairwise
intersections of size ≤b. We will bound its size by

    O(√H/ρ).                                                         (3)

For each member assign its joint cell as in [primal segments §2](primal-segments.md).
Use a core hit's square of side εd on v, fix a common original v₀ in
that square, then grid ξ=(w−v₀)/r at side εAρ. The core lies within
3d of v₀. There are O(ρ^(−2)) occupied joint cells.

To recall the count, for two different family members choose in
each a core hit missing from the other (M_j≥a>b). Pull each to
radius r₀ by replacing w by w'=λw+(1−λ)v at its chosen hit v,
λ=r₀/r. That hit's score advantage over a miss does not decrease,
by adding cap vectors of lengths r₀ and r−r₀ and using the triangle
inequality. The opposite advantages sum to

    (w'₁−w'₂)ᵀ M (v₁−v₂) ≥ 4η,      ‖r₀M−Id‖≤1/4,

where M is the averaged negative Hessian of r₀ S(·/r₀) over the
mixed difference. Thus the distance of the marks w'/A+v/D controls
both normalized distances. Replacing v by v₀ and w' by v₀+r₀ ξ₀
for the direction cell center ξ₀ changes each normalized coordinate
by O(ρ), since 1−λ≤B≤A. If two representative marks are in a common
ρ-square, this argument with their chosen hits bounds the separation
of the v₀'s by O(d) and of the representative pulled coordinates
by O(Aρ). Only O(1) original v-squares are possible, then O(1)
direction squares per v-square. Representative marks are bounded.
This proves the count even though the chosen hits can depend on
the pair being compared.

## 3. Caps for all labels, not just the core

In one joint cell let u_i=v_i−v₀, s_i=‖u_i‖/d and

    α_i = 1/(1+s_i²),         c_i = α_i/(8b).

These are common to the cell. Keep **all** n labels. For each trace
use probability weights μ supported on its hits, μ_i≤c_i. At its
own query let l_i denote the original score minus z, in units of η.
Saturate μ_i=c_i on the ⌊b⌋ hits with largest c_i l_i, breaking
ties arbitrarily. Their total mass is ≤1/8. Write m₀≥7/8 for the
remaining mass. When b<1 nothing is mandatory.

For any feasible completion and any weights of another member of
the cell the first average beats the second by at least one unit
at its own query. Indeed the rival has ≤⌊b⌋ common hits and their
contribution is at most the saturated contribution by choice of
the **products** c_i l_i. Its remaining mass ≥7/8 is on misses.
The completing mass m₀ is on hits. The difference is ≥7/4.
Ranking by l_i alone would not justify this when caps vary.

Use local variables ξ=ξ₀+Aρ x, r=r₀+B y, with x in its fixed
square and 0≤y≤1. Subtract the common threshold and shift as needed
(the weights always sum to one). Use scores

    g_i(x,y) = (h_i + F(u_i,ξ,r))/η.

For the averages we construct we will have Σ μ_i(1+s_i²)=O(1).
Then on the entire parameter cell the first and second x derivatives
are O(Hρ²), while first y and all second derivatives involving y
are O(Wρ²). Indeed F and its first two ξ derivatives vanish at
u=0; ∂_u F at zero is independent of r, so derivatives involving
r vanish to second order in u. Use Σ μ_i‖u_i‖=O(d) and
Σ μ_i‖u_i‖²=O(d²), with chain factors Aρ and B.

## 4. A uniform triangle even with a remote third point

At a fixed query put p_i=∇S(ξ−u_i/r), p₀=∇S(ξ) (the sign here is
opposite the slope convention in §1). Define

    P_i = r(p_i−p₀)/d,     L_i = [S(ξ−u_i/r)−S(ξ)+p_i·u_i/r]/d²,
    T_i = (P_i,L_i).

Then ∂_ξ F=d P_i, ∂_r F=d² L_i. The map u_i/d ↦ P_i is uniformly
bi-Lipschitz since −∇²S is uniformly positive definite and bounded.
Also L_i is a uniformly strongly convex function of P_i:

    L_i = [√(1+‖p_i‖²)+ξ·p_i−S(ξ)]/d²,     p_i=p₀+(d/r)P_i.

Its value and gradient at P=0 vanish. Its Hessian is that of
√(1+‖p‖²) at p_i divided by r², uniformly bounded above and below
on the relevant convex hull. In particular ‖P_i‖≍s_i and L_i≍s_i².

Whenever i,k are core labels and l any label, their three horizontal
coordinates pairwise separated by ≥d/4, we have

    ‖P_k−P_i‖ ≥ c,
    ‖(T_k−T_i) × [α_l(T_l−T_i)]‖ ≥ c.                               (4)

For s_l→∞ the second vector in brackets has horizontal norm o(1)
and last component bounded below, whereas the first vector is
bounded and has horizontal norm bounded below. For bounded s_l
all vectors are bounded and α_l is bounded below. If the cross
product could tend to zero, take a convergent subsequence of
the three vectors T. The three distinct projected P's would
then be collinear with one strictly between the others. Uniform
strong convexity forbids collinearity of their lifts: evaluate
at the same convex combination of the two outer P's, using a
uniform gradient bound on this bounded region to pass to the limit.
This proves (4).

Here is how to keep (4) for admissible averages. Exclude mandatory
hits. Choose two disjoint groups I₁,I₂ of ≥c₂ a core labels each,
each of arbitrarily small fixed diameter in u/d, separated from
one another by ≥1/4 in that coordinate. Indeed choose a populated
small box, then discard a disk of radius d/2 about one of its hits
and choose a second populated small box; each step has ≥a−b
candidates in a bounded region. Outside the two d/2 disks centered
on representatives there are ≥t/2−b nonmandatory hits. They are
separated by ≥d/4 from both groups. Among them choose a group I₃
of ≥c₃ a labels in a small fixed box of the **bounded** coordinates

    (α_l T_l, α_l).

The constants c₂,c₃ are absolute once the box sizes are fixed;
take κ sufficiently small afterwards. Write T̄₁,T̄₂ for group means,
and bars over α and αT for means on I₃. Three options for the
normalized completion (mass one before multiplication by m₀) have
mean vectors

    T̄₁,       T̄₂,       (1−ᾱ)T̄₁ + overline(αT).                     (5)

Use uniform weights on I₁ or I₂; for the third option put
α_l/|I₃| on l∈I₃ and the balance uniformly on I₁. On the core
α_i≥1/10. Hence all three options respect the caps when κ is small
enough. The weighted second moment bound in §3 holds: the core
costs O(1), each mandatory hit costs 1/(8b) and the I₃ contribution
costs at most one. The same holds for mixtures. Since the vectors
in (4) depend continuously on the bounded T_i,T_k,α_l T_l,α_l,
small boxes preserve the lower bounds, up to a factor two, for
the differences of (5). Here T on the core is uniformly Lipschitz
in u/d. Adding the same mandatory contribution and multiplying
the optional part by m₀ only changes these bounds by constants.

## 5. Packing and summing

Take X=√H ρ, Z=√(1+Wρ²) and Y=(X x,Z y). We have X≳1 since
ρ≥1/√U and U≤2H, and Z=O(X). The averages have bounded Hessian
in Y by §3. Add the same large constant times ‖Y‖² to every
average, giving convex functions G. Use marks Y+∇G(Y) at their
own queries. These lie in a box of sides O(X),O(X),O(Z). For any
marks of two distinct traces, convexity and the opposite advantages
in §3 imply

    (∇G(Y)−∇G'(Y'))·(Y−Y') ≥ 2.

Thus different traces' marks are separated by ≥2. In using convexity,
keep each chosen weight vector fixed over the parameter cell.

For one trace the differences of marks are the differences of
averaged T vectors scaled on the two horizontal axes by
Aρ d/(ηX)≍X and on the last by B d²/(ηZ). If Wρ²≥8, the latter
is comparable to Z since ρ<2. The entire triangle from (5) then
has area Ω(X Z) by (4) (the two smallest scaling factors have
product Ω(X Z)). For Wρ²<8 use only the first edge, of length
Ω(X)=Ω(X Z), even if B=0. A maximal 2-separated subset on the
triangle or edge has size Ω(X Z) by covering with radius-two
disks or intervals. Packing in the common box allows O(X² Z)
points, hence O(X) traces per joint cell. Multiplying by
O(ρ^(−2)) proves (3).

Every trace at this j meets an anchor of the maximal family in
>b hits, or is itself an anchor. Since each anchor has size <2t,
a local VC net of relative threshold b/(2t) in it covers all
assigned traces for cost O(j² log(2j)) per anchor. This works
also for b<1. Consequently all nonclustered traces of the band
cost at most

    C (√H/δ) Σ_(j≥1) 2^(−j) j² log(2j) = O(q),

using δ<1. Together with (2) this proves the band estimate.
Double t from the rounded local threshold and sum; the relative
q's halve each time, so the sum is O(R log(2+E/R)), using
n/t=O(R) at the first band and the bounded patch count.
This finishes (1).

## Checks

Run `python3 -B primal_triangles.py | diff -u PRIMAL-TRIANGLES-CHECK.txt -`.
These are finite rational controls for weighted saturation, the cap
gradient lift, remote and collinear hits, and the scale budget, not
a formal verification of the asymptotic proof.
