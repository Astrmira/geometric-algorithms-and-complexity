# C7 near-linear number of linear singleton requests on fixed skew lines, including nonuniform small-bit sites

There are three fixed pairwise skew lines L_A,L_B,L_C in R³, with line directions spanning R³. Each group has q distinct sites on its own line. All sites lie in fixed bounded parameter intervals on the three lines. A linear triple family means that each requested triple has exactly one site per group, and no pair of physical labels occurs in two different requests. Every requested triple is the strict trace of some genuine ball on these 3q sites (different balls allowed). All constants below can depend on the fixed lines and fixed bounded intervals, but not on q, the nonuniform site positions inside the intervals, or the witnesses.

Use signed arclength line coordinates t_{g,1}<...<t_{g,q}. For q≥3 define the interior nearest-interval lengths

\[
 h_{g,i}=(t_{g,i+1}-t_{g,i-1})/2, \qquad 2\le i\le q-1,\qquad
 \rho=\min_{g,i} h_{g,i}>0.
\]

**Theorem.** Every such family has at most

\[
 O\!\left(q\,[1+\log\log(2+\rho^{-1})]\right)
\]

requests. If the interior mesh lengths are quasi-uniform across all groups (ratio of largest to smallest bounded by a fixed constant), the upper is O(q). The O(q) order in this latter result is sharp for genuine rational Euclidean ball traces on three fixed pairwise skew orthogonal-direction lines. In particular if the minimum spacing is q^{-O(1)}, the first upper is O(q log log(2+q)), and is o(q²). The constants are not uniform over varying line configurations, in particular lines approaching intersection or dependent directions. No general bound for unrestricted free data is claimed.

The result is distinct from the q=7 finite arbitrary-line upper 46 and the all-size concurrent-line upper 4q-5. It gives an asymptotic obstruction on coarse or fine meshes even when the lines have no common point, and it works for arbitrary linear families, not only cyclic ones.

## 1. Genuine ball traces force near-common tangency

Strict signs may be assumed. At most 6q requests use one of the six endpoint labels because any fixed label can occur with at most q labels of another group. Discard these for the bound. For interior label i on group g, let

\[
 I_{g,i}=((t_{g,i-1}+t_{g,i})/2,(t_{g,i}+t_{g,i+1})/2).
\]

These are disjoint ordered open intervals of length h_{g,i}. If ball center is z, its orthogonal foot on L_g has coordinate μ_g(z). To include exactly site i in that group requires strict nearest-site uniqueness; hence μ_g(z)∈I_{g,i}. The three direction vectors are independent, so the affine map z↦(μ_A(z),μ_B(z),μ_C(z)) is invertible. The interior witnesses' center set thus lies inside a fixed compact box in those projection coordinates, equivalently some fixed compact K in physical space.

Let D_g(z)=dist(z,L_g)^2. For an actual ball of squared radius R including exactly the group-g interior label i, the interval where this ball meets L_g is centered at μ_g(z) with halfwidth sqrt(R-D_g(z)). It contains t_{g,i} strictly, and excludes the two neighboring line sites strictly. Thus its two endpoints lie between the adjacent left and right sites, and the interval length is strictly less than t_{g,i+1}-t_{g,i-1}=2h_{g,i}. In particular

\[
 0<R-D_g(z)<h_{g,i}^2.
\]

Put h=max of the three selected nearest-interval lengths. For F(z)=(D_B(z)-D_A(z),D_C(z)-D_A(z)), this gives ||F(z)||∞≤h². The points with F=0 are centers equidistant from all three lines, and the actual witness centers approach this locus quadratically in the largest local interval length.

## 2. The common-distance locus is automatically smooth for skew lines

Let p_g(z) be the orthogonal foot of z on L_g. The gradient of D_g equals 2(z-p_g(z)), as follows by direct differentiation of the squared norm after orthogonal projection. Thus the two gradient rows of F are 2(p_A-p_B) and 2(p_A-p_C). At F=0 the three feet are distinct because pairwise skew lines are disjoint, and all three lie at the same distance from z. Three distinct points on a sphere of positive radius cannot be collinear. Consequently the two gradient rows are linearly independent. This proves rank two at every exact common-distance center, with no separate genericity hypothesis.

On a fixed compact region enlarged slightly beyond K, the zero locus is a smooth real curve wherever it is present. The following local-to-compact fact gives a uniform distance estimate for *actual real* common-distance centers, not complex roots: near any p with F(p)=0, choose a linear coordinate M with (F,M) derivative invertible. The inverse function theorem gives a local inverse on an open box in (F,M) coordinates. Shrink to a smaller product box with compact closure in the inverse chart and bounded derivative; replacing F by zero with M unchanged moves the physical center by at most a constant times ||F||. A finite cover of the compact zero locus near K by such smaller neighborhoods gives a uniform constant. If some witnesses with ||F|| tending to zero were not in the union of these neighborhoods, compactness of K would give a convergent subsequence with F=0 outside their open cover, impossible. Therefore for all z∈K with ||F(z)|| sufficiently small, there exists an actual real center p on the zero curve, inside the finite union of local charts, at distance O(||F(z)||). If the compact zero locus is empty, small residuals are impossible by compactness and the subsequent small-mesh argument is vacuous.

It follows that every trace with sufficiently small h has a nearby real p with |μ_g(p)-μ_g(z)|=O(h²) simultaneously for all three fixed line projections.

## 3. No projection-axis tangency, including all exact degenerate common-distance centers

We need an additional fact beyond mere smoothness. Fix a coordinate choice A, regard the other two groups as B,C. Since all three directions are independent, solve the unique equation c-b=λu_A for finite anchors b∈L_B,c∈L_C and scalar λ. Pairwise skew B,C implies λ≠0. For any physical center p their feet differ by

\[
 p_C(p)-p_B(p)=\lambda u_A +\beta u_C-\gamma u_B
\]

for real offsets β,γ. Let w be any nonzero direction with u_B·w=u_C·w=0. Then u_A·w≠0 by independence. Along w the derivative of D_B-D_C equals 2(p_C-p_B)·w=2λu_A·w≠0, independent of p. Therefore a tangent vector to the common-distance curve cannot have both μ_B and μ_C derivatives zero. In other words, for each choice of A, at least one other projection coordinate B is a valid local parameter of the curve at every p. This argument excludes even an isolated tangent parallel to an A-only projection axis, and does not need a generic chart assumption.

For each A, take a finite cover of the compact zero curve near the witness region by sufficiently small inverse-function neighborhoods as in Section 2, now choosing one such B coordinate as the third component M. On each chart, μ_A restricted to the zero curve is a Lipschitz function f of μ_B over a compact interval, because the inverse chart is C¹ with bounded derivative. Each chart can be extended slightly and its zero-curve graph parametrized on a closed interval containing the M-values of the smaller witness box. Extend f to all real arguments by holding it constant beyond the closed domain endpoints; this preserves its Lipschitz bound. We use only finitely many charts with constants depending on the fixed lines and compact region. Thus every sufficiently small-h trace, with A chosen as a group of maximum nearest-interval length, has an assigned chart and a distinct group B such that

\[
 |\mu_A(z)-f(\mu_B(z))|\le K_0 h^2.
\]

Here the nearby p is obtained with μ_B unchanged by that same inverse-function chart; equivalently the bound also follows from the preceding O(h²) proximity and Lipschitz estimate. The constant K_0 is fixed over all finite choices. This carefully treats the chart where μ_A might have zero derivative; f need only be Lipschitz, not monotone.

## 4. Disjoint intervals with a quadratic approach tolerance

Fix an A/chart/B choice and a B label j of length b=h_{B,j}. Its allowed projection μ_B(z) lies in I_{B,j}. Hence every A label i in a trace assigned here satisfies

\[
 h_{A,i}\ge b,\qquad
 \operatorname{dist}(I_{A,i},J_j)\le K_0 h_{A,i}^2,
 \qquad J_j=f(\overline{I_{B,j}}),
\]

where J_j is an interval of length at most Lb for the chart's Lipschitz constant L. The length comparison is precisely the choice of A as largest mesh length. By linearity of the family, each such A label can pair with this B label at most once, regardless of the third label.

The following elementary interval bound is uniform. Take pairwise disjoint open intervals I with lengths a∈[b,h_0], with distance to a fixed interval J of length ≤Lb at most K_0 a². Replace K_0 by max(1,K_0), and fix h_0<1/(2K_0). At most floor(L)+2 of the intervals intersect J, because those wholly inside J are disjoint with lengths≥b and only two can cross its endpoints (touching intervals are harmlessly counted on either side). For intervals on the right of J, sort by increasing left endpoint x_k and let a_k be their lengths. For k≥2,

\[
 a_{k-1}\le x_k-\sup J\le K_0a_k^2.
\]

Thus K_0a_{k-1}≤(K_0a_k)^2. Since all K_0a≤1/2 and a≥ρ, iterating the negative logarithms shows there can be at most 1+log_2(log(1/(K_0ρ))/log 2) such intervals, with the trivial empty/small-log convention. The same holds on the left. This yields O(1+log log(2+ρ^{-1})) for each B label and fixed chart. Notice that no approximate equal spacing is used.

If the mesh ratio is bounded, then all a are between b and K_1 b. Every interval in question lies within a distance O(b²)+O(b) of J, because a≤K_1 b; disjoint intervals of lengths at least b in a region of length O(b) give a constant count. Thus the per-B-label count is O(1).

Now choose h_0 additionally small enough for the uniform chart reduction. Every group has at most O(1/h_0) labels with h≥h_0 since the interior nearest intervals are disjoint and confined to a bounded total parameter interval. Each such label belongs to at most q requests, so the large-h traces cost O(q). For the remaining traces, sum the preceding bound over q B labels and the constant number of A/chart/B choices; add the endpoint O(q) cost. This proves both upper bounds. For inverse-polynomial ρ, log log(2+ρ^{-1})=O(log log(2+q)).

## 5. Sharp linear order for quasi-uniform sites; exact controls

Use the three fixed pairwise skew lines with perpendicular directions

\[
 L_A=\{(x,0,0)\},\quad L_B=\{(0,y,1)\},\quad L_C=\{(1,1,z)\}.
\]

For any distinct increasing rational 0<t_i<1 place group sites

\[
 A_i=(t_i,0,0),\quad B_i=(0,1-t_i,1),\quad C_i=(1,1,t_i).
\]

At the ball center z_i=(t_i,1-t_i,t_i), all three designated sites are the orthogonal feet, with common squared distance d_i=t_i²+(1-t_i)². Every other group site j differs in the corresponding line coordinate by ±(t_i-t_j); its squared distance is exactly d_i+(t_i-t_j)². Let g be the least positive separation among the chosen t_i. The ball of squared radius d_i+g²/4 selects exactly (A_i,B_i,C_i), strictly. The q diagonal triples are linear, and for the cyclic roster at odd q they satisfy the cyclic midpoint equation. Taking t_i=i/(q+1) gives a quasi-uniform actual rational example with O(log q)-bit coordinates and witnesses. This proves sharp Θ(q) order in the quasi-uniform regime.

The exact replay also demonstrates that the interval counting method's double-log factor cannot simply be replaced by a constant for arbitrarily nonuniform lengths. For m intervals choose h_m=1/4 and recursively h_{k-1}=h_k²/4. Concatenate the intervals consecutively to the right of J=[-h_1,0], beginning at 0. Their distances to J are sums of prior lengths, bounded by 2h_{k-1}≤h_k²/2. Thus all m are admissible, h_min=h_1 is double-exponentially small in m, and m=Θ(log log(1/h_min)). This is a one-dimensional count control only, NOT a physical superlinear roster lower.

Replay-analytic.py checks actual squared distances and all strict signs using exact Fraction arithmetic for multiple mesh banks, and the disjoint interval/tolerance inequalities for the double-exponential examples. No numerical fit, grid approximation, transversality tolerance, or finite replay is used in the analytic upper proof.

## Limitations

The key fixed-geometry constants depend on the projection map's invertibility, skew offsets, and bounded ranges. Near-dependent directions or nearly intersecting lines with q-dependent geometry may make them diverge. Arbitrary precision can make the double-log bound as large as q² or worse (then use the trivial q² cap). The theorem does not show an O(q) bound for arbitrary arbitrary-precision spacings or any universal bound for unrestricted free sites, and the packing control is not a lower bound on the geometric roster.
