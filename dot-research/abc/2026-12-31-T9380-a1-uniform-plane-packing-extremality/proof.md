# Uniform planar packing extremality for external λ-sink ANN graphs

## Result and relation to historical conjectures
Let λ>1, δ=1−λ⁻², and α_λ=acos((1+λ⁻¹)/2). For an arbitrary finite set of distinct planar sites, fix one source s. Translate s to 0 and invert the other sites: w_i=p_i/||p_i||². A neighbor subset S is admissible if every query q for which the source is farther than λ times a nearest site has an outgoing neighbor strictly closer to q. Let D₂(λ) be the supremum over all finite planar stocks and sources of the minimum admissible neighbor count. The empty stock has count zero. Then
$
\operatorname{Pack}_{S^1}(\alpha_λ)\le D_2(λ)\le 2\pi\sqrt{2/\delta}+O(\delta^{-1/6}),\qquad \lambda\downarrow1.
$
Here Pack is the largest circle subset with pairwise angular distance strictly greater than α; it equals ceil(2π/α)−1. Consequently D₂(λ)/Pack(α_λ)→1. The upper bound is uniform in the number of sites, all coordinates, all degeneracies, and all radial scales. This resolves the revised packing conjecture P in dimension two. Higher-dimensional P remains open. The previously refuted uniform covering-number conjecture S stays false. No claim about HNSW construction or wall-clock performance follows directly.

## Exact bad-ray criterion
The bad queries for target p_i are the open Apollonius disk
$
B_i=\{q:\|q\|>\lambda\|q-p_i\|\},
$
and the source is a local sink for selected inverted neighbors W_S precisely on the closed polyhedron C_S={q:2q·w≤1 for all w∈W_S}. A strict witness of failure is B_i∩C_S nonempty. For any unit direction u, write c=u·w/||w||. The ray has a nonempty open bad interval iff c>√δ. In that case half the reciprocal of its entrance radius is
$
g_w(u)=\tfrac12(u\cdot w+\sqrt{(u\cdot w)^2-\delta\|w\|^2}).
$
Indeed solve δ||q||²−2q·p+||p||²<0 and rationalize the lower positive root. All bad points on this ray are excluded from C_S iff max_{v∈W_S}u·v≥g_w(u). At equality the radial entrance is not in the open bad disk. When c≤√δ there is no condition (including tangent equality). The function is positively homogeneous in w. Also g_w(u)≤u·w. In particular any site on a radial segment from 0 to a boundary point w* of K=conv({0}∪W) is covered whenever w* is covered. Our proof may consider all radial boundary points, a stronger demand than the finite original sites.

## Greedy convex chain
If dim K≤1, select the farthest nonzero point in each occupied ray (≤2). Otherwise take the true extreme vertices of K. If 0 is interior, choose an arbitrary nonzero vertex and unfold cyclically, repeating it at the end. If 0 is a vertex, use the counterclockwise chain from its next nonzero vertex to its preceding nonzero vertex (both endpoints selected). If 0 is in the relative interior of a hull edge, discard that through-origin edge and traverse the remaining nonzero chain between its endpoints. Every target on a ray of a discarded origin edge can be covered by the relevant selected endpoint; zero is not a target. The nonzero chain has nondecreasing unwrapped radial angles, with total variation at most 2π; each oriented edge has nonnegative cross product of endpoint radial vectors. The successive outward edge normals also have nondecreasing unwrapped angles and total turning at most 2π.

Starting at a chosen vertex L, advance the other endpoint j along the chain while {L,j} covers every bad-ray condition of original points whose radial projection lies on that subarc. One can instead demand all radial boundary points (the bound is unchanged). An adjacent pair is always safe because every point on the intervening edge is its convex combination and g≤projection (inward radial points have smaller g). At the first failed pair {L,R'}, commit its immediate predecessor R and restart at R. The process need not assume monotonicity of safety after first failure. At the end commit the final endpoint. Selected chords cover their whole respective subarcs, hence their union covers all targets. For each failure interval [L,R'] let A be its radial angle span and T the outward normal span from its first edge to its last edge. The intervals overlap by at most one hull edge (between R and R'), so each elementary radial edge-angle is charged at most twice, while the normal span contains exactly the turns at internal vertices (the restart vertex R is not internal next time). Thus
$
\sum A\le4\pi,\qquad \sum T\le2\pi .
$
The number of selected distinct neighbors is at most number of failures plus two (one starting and one final endpoint).

## Key local estimate including arbitrary grazing
Fix 0<ε<π/2. Consider a failure interval with A,T≤ε. An actual failure yields unit u and nonzero target w such that max(u·L,u·R')<g_w(u). Project w radially to boundary point p on the interval, so g_p(u)≥g_w(u) and max endpoint projections is strictly less than u·p. The direction u lies in the closed normal interval from first edge normal u_L to last edge normal u_R: along the oriented chain there is an edge with positive u-projection before p and one with negative u-projection after p, since u·p exceeds both endpoints. On each oriented edge with normal angle n, the sign is sin(θ−n), θ=angle(u). Because the entire normal span is <π, positive then negative implies θ modulo 2π lies between the corresponding normals. This also handles p inside a nonsupport-maximal edge or at a vertex with ties.

Let b=angle(u)−angle(p) chosen in (−π/2,π/2), c=cos b>√δ, s=sin b, and
$
a_l=\angle p-\angle L,\quad a_r=\angle R'-\angle p,\quad
t_l=\angle u-\angle u_L,\quad t_r=\angle u_R-\angle u .
$
All four are nonnegative in the unwrapped intervals, with a_l+a_r=A, t_l+t_r=T. Define ρ=(1+√(1−δ/c²))/2 and K₀=1−ρ; thus g_p=ρ u·p and K₀(1−K₀)c²=δ/4.
For the left endpoint, set P=u·p>0, Q=u_L·L≥0 (because 0 lies in K), X=u·L<ρP, Y=u_L·p≤Q (support). We claim XY≤ρPQ. If X≥0 this follows from Y≤Q and Q≥0. If X<0, cos(b+a_l)<0; since b∈(−π/2,π/2), a_l<π/2, this requires b>0, and then cos(b−t_l)>0 for t_l<π/2, hence Y>0. Thus XY<0≤ρPQ. The exact determinant identity yields
$
\sin a_l\sin t_l=\frac{PQ-XY}{\|p\|\|L\|}\ge K₀c\cos(b+a_l-t_l).
$
The right endpoint analog by reflection gives sin a_r sin t_r≥K₀ c cos(b−a_r+t_r), with the same sign argument (b<0 if its X<0). Support value zero causes no issue; non-strict inequalities suffice.

Write x_l=tan a_l,y_l=tan t_l,x_r=tan a_r,y_r=tan t_r. All cosines of a/t positive. Set
$
F=1-K₀c^2>0,\qquad G=K₀cs/F,\qquad H=K₀c^2/F .
$
Expand cos(b+a_l−t_l), divide cos a_l cos t_l, and rearrange:
$
F x_l y_l+K₀cs(x_l-y_l)\ge K₀c^2,
\quad (x_l-G)(y_l+G)\ge H-G^2=\frac{\delta}{4F^2}.
$
Similarly (x_r+G)(y_r−G)≥δ/(4F²). These are exact trig identities, not local approximations. Every shifted factor is strictly positive: if G≥0 then y_l+G and x_r+G are nonnegative and positive products force all four positive; if G≤0 use the other two factors first. Cauchy (or (a+b)(c+d)≥(√ac+√bd)² for nonnegative factors) now cancels the shifts:
$
(x_l+x_r)(y_l+y_r)\ge\delta/F^2\ge\delta .
$
Uniformly for x∈[0,ε], tan x≤(tanε/ε)x. Therefore
$
A T\ge\delta(\varepsilon/\tan\varepsilon)^2.
$
Notably c can be arbitrarily close to √δ, and β may approach ±π/2. The shifted-factor cancellation removes the grazing singularity without discarding those directions.

## Sum and sharp lower
The failure intervals with A>ε or T>ε number at most 6π/ε. For the remaining m intervals, √(AT)≥√δ ε/tanε, while by Cauchy and the two separate budget sums,
$
m\sqrt\delta\,\varepsilon/\tan\varepsilon
\le\sum\sqrt{A T}\le\sqrt{(4\pi)(2\pi)}=2\pi\sqrt2.
$
Thus for every ε∈(0,π/2),
$
D_2(λ)\le 2+(\tan\varepsilon/\varepsilon)2\pi\sqrt{2/\delta}+6\pi/\varepsilon .
$
Take ε=δ^(1/6), valid as δ→0, tan ε/ε=1+O(ε²). Both additive errors O(δ^−1/6). 
For the lower choose any strict angular packing of N=ceil(2π/α_λ)−1 unit vectors (equally spaced works). At direction u=w_i, g_i=(1+λ⁻¹)/2=cos α_λ, while every other vector has strictly smaller projection. Thus each neighbor is individually mandatory in the true Euclidean instance (inversion leaves unit vectors unchanged). As α_λ=√(δ/2)(1+O(δ)), N=2π√(2/δ)+O(1), proving asymptotic equality.

## Scope
Only dimension two is closed. The ordered convex-chain proof uses radial and normal circle orders and their charging structure; it does not extend automatically to higher-dimensional spherical packing. It proves the optimal leading constant for the worst local degree, and a constructive greedy polygon rule using exact finite target-pair tests (not claiming a more efficient index-build time). It does not settle exact finite λ values. Degeneracies at the bad-ray tangency and hull origin are treated above. The proof is independent of the fixed smooth-K Riemannian asymptotic; no exchange of shape/scale limits is used.

## Independent exact replay
The accompanying standalone verify.mjs builds the true convex hull by rational orientation tests, explicitly distinguishes origin-interior, origin-vertex, origin-edge and collinear cases, and checks the greedy finite-stock rule with exact rational open-disk / closed-polyhedron projection candidates. It independently validates every final selected set against every original target using its full polyhedron, not only the greedy pair certificates. It records actual target ray projections and radial/normal charges. For small-angle failure arcs (both spans <π/2), the tangent formulas use rational cross/dot products, comparing the exact rational tan-sum product against δ without floating trigonometric tolerances.
78 physical rational stocks, including 39 origin-interior, 19 origin-vertex, 10 origin-edge, 10 collinear. 3,462 greedy pair/target queries, 403 failure arcs (24 triggered by nonextreme targets), 403 outward radial projections, 322 exact small-angle product checks, 1,232 final all-stock verification queries, radial charge max 2 and turn charge max 1. Eight deliberately designed near-grazing real spikes use w=(1,m), λ=1+1/(2m²+2), endpoint x-coordinates 49/100, and exact query q=(1,0). These approach tangent c²/δ down to approximately 1.000000715 at m=1024; all pass exact rational tests. 7,631 assertions. Numeric ratio is for descriptive output only; geometric tests are exact. The proof, not these finite controls, establishes the uniform theorem.
