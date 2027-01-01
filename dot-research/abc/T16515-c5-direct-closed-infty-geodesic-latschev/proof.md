# Direct probability Latschev theorem at p=∞, with strict and closed conventions

## Exact theorem

Let M be nonempty compact connected smooth closed Riemannian manifold with intrinsic geodesic metric. There exists r_0(M)>0 such that for each 0<r≤r_0 there is δ_0(M,r)>0 with this property: if a nonempty metric space X has a correspondence to M of distortion <2δ for some δ<δ_0 (in particular d_GH(X,M)<δ_0), then both its actual p=∞ VR and intrinsic Čech metric thickenings have homotopy type M at scale r, under BOTH strict and closed conventions, for finite-support probabilities and for all Radon probabilities.

The support diameter in VR and the infimum of actual-center support radius in Čech are exactly their original definitions; Čech minimizing centers need not be attained in X. This is a direct probability homotopy, not an inference from the abstract strict equivalence or a statement that closed abstract complexes always agree with metric thickenings. X need not be complete or totally bounded: the given correspondence forces boundedness and provides the finite coarse coordinate cover used below.

## 1. Coordinate setup

For a connected zero-dimensional M (a point) choose δ sufficiently small for diam X<r and contract all probabilities. Otherwise use the same elementary uniform Riemannian ingredients as in the preceding finite-p>1 Riemannian geodesic Latschev packet (external ledger EXT029–032) §§1–2: smooth embedding F:M→R^D with positive reach τ and global bi-Lipschitz constants c,C with C≥1; small normal charts whose geodesic distance is within multiplicative 1±λ of Euclidean tangent coordinate distance; a finite δ-net {a_i}⊂M and correspondence representatives x_i∈X; continuous partition on X supported in B_X(x_i,4δ); continuous f(x)=Σφ_i(x)F(a_i); and finite probability section s(z) supported at x_i with a_i within2δ of z. Always f(x) is within 6Cδ of any paired F(a), and for paired b of y the bound
  ||f(x)−F(b)||≤C d_X(x,y)+8Cδ
holds. The support of s(z) has actual diameter <6δ.

Choose fixed constants γ=1/1000, η>0 with η≤γ/100, and make local chart distortion sufficiently small that for all points in the chart, power-two comparison after the GH approximation has multiplicative factor ≤1+η. The exact construction of tangent coordinate g_q(x)=Σφ_i(x)L(q,a_i) uses the global continuous logarithm cutoff L(q,a) equal actual log on a fixed smaller uniform normal ball, as in the finite-p packet. For relevant nearby x,y it yields both comparisons
  ||g_q(x)−g_q(y)||² ≤(1+η)d_X(x,y)²+e,
  d_X(x,y)² ≤(1+η)||g_q(x)−g_q(y)||²+e,                     (C)
with e→0 as δ→0, uniformly in q,x,y. This follows from the uniform normal chart bilipschitz estimate and the additive coordinate error O(δ) between each active dictionary point and its matched manifold point. Take e≤ηr² by reducing δ_0 for this r.

## 2. All admitted supports are local

Let μ be admitted under any convention, S=supp μ. In VR choose any y∈S; then sup_{x∈S}d_X(x,y)≤r. In strict Čech choose an actual witness with sup<r; in closed Čech use any near witness with sup≤(1+η')r for arbitrarily small η'∈(0,η]. Every such y pairs to b∈M. Thus all f(x) for x∈S are within C(1+η)r+8Cδ of F(b), and their mean is within the same bound.

Fix δ≤r/100. For sufficiently small r_0, the mean u=∫f dμ lies within reach τ of F(M), and q=F^{-1}π_{F(M)}(u) is uniquely and continuously defined. In fact ||F(q)−F(b)||≤2[C(1+η)r+8Cδ]<3Cr. Hence every support point f(x) and every near witness f(y) is within 5Cr of F(q). By the inverse bi-Lipschitz bound, all corresponding manifold points and all active dictionary points lie within O(r) of q, uniformly. Choose r_0 small so they lie in the fixed smaller normal chart, with room for its tangent convex hull and the target section constructed next. No compact support or attainment is needed: the pointwise estimates hold for all support points and all near witnesses, and Radon supports have full mass.

Compute in the tangent Euclidean space T_q M
  m=∫g_q(x)dμ(x), V=∫||g_q(x)−m||²dμ(x), z=exp_q(m).
The tangent vectors all lie in a common small convex disk, so m lies in this disk and z is defined. These operations are continuous in μ (bundle local trivializations, finite dictionary, bounded weak integrals), and all active dictionary points of each y'∈supp s(z) remain in the same chart. As in the preceding geodesic theorem,
  ||g_q(y')−m||≤b_loc=8δ/(1−λ).
Take δ_0 smaller so b_loc≤γr/100 and (6δ)<r. Then (C) applies to all pairs of original support points, near witnesses, and target support points.

## 3. A continuous low-variance trim

Choose a continuous scalar cutoff ψ(s) with value 1 for s≤r/8 and zero for s≥r/4, 0≤ψ≤1. Let a(V)∈[0,1] be continuous, equal1 for V≤γr², and zero for V≥2γr² (interpolate linearly). Define the reweighted probability
  μ' = [(1−a(V))+a(V) ψ(||g_q(x)−m||)] μ / Z,
where Z is its total mass.

If a(V)>0 then V<2γr², so Markov implies mass ≥1−128γ>0.87 within r/8 of m, where ψ=1. Thus Z≥1−128γ uniformly in that branch; when a=0, Z=1. This formula is continuous jointly in μ under weak topology because the finite dictionary's moving tangent-coordinate map and moving mean induce uniformly continuous changes of the cutoff on X. The support remains within S; if a=1 it lies entirely in the closed coordinate ball of radius r/4 about m. Linear mixture μ→μ' preserves the original strict/closed support admissibility, since support is contained in S throughout. Finite supports remain finite.

The final target is ν=s(z). We now verify that the second linear homotopy μ'→ν stays at the exact scale. Crucially it is the same continuous formula for all cases; the following dichotomy only checks support safety.

## 4. High variance: the original support/witness is preserved with a margin

If V≥γr², for VR and every x∈S one has by (C) and the Euclidean identity
  V+||m−g_q(x)||²
   =∫||g_q(y)−g_q(x)||²dμ(y)
   ≤(1+2η)r².
For Čech and every near witness y of radius≤(1+η')r, η'≤η, one has similarly
  V+||m−g_q(y)||²≤[(1+η)(1+η')²+η]r²≤(1+5η)r²
because η≤10^{-5}. The same estimate holds for a strict actual witness with supremum <r.

In either family the squared tangent distance to m of the relevant original support point or witness is therefore at most (1−γ+5η)r²≤(1−.95γ)r². Its distance to any target y'∈supp ν in tangent coordinates is at most
  sqrt(1−.95γ) r + b_loc ≤ (1−.475γ+.01γ)r = (1−.465γ)r,
where sqrt(1−u)≤1−u/2. Applying the actual metric comparison (C),
  d_X(y',x_or_witness)^2 ≤[(1+η)(1−.465γ)^2+η] r²
                           < (1−γ/2)r².
The last strict inequality follows with γ=.001 and η≤γ/100; for example (1−.465γ)^2≤1−.929γ and the two η contributions are at most .02γ.

Thus in VR every target support point has a uniform strict distance margin to every original support point. The target's own pair diameter <6δ<r; the original support diameter bound is unchanged. Their union is VR-admissible under the same strict or closed inequality (strict original diameter is strictly below r and both new contributions have uniform strict bounds). Every second-stage mixture has support in this union.

For strict Čech the original actual witness has uniform strict radius <r on the original support and the new target by the displayed bound. For closed Čech, for every sufficiently near actual witness y of original support, its supremum over the union is ≤(1+η')r because the target contribution is uniformly below r. Taking arbitrarily small η'>0 gives radius inf≤r for the union, even if no actual minimizing center exists. This preserves the exact closed thickening. No witness is selected continuously.

This high-variance argument applies also in the transition band where only partial trimming was done, because μ' support is a subset of original S.

## 5. Low variance: after full trim the entire union is uniformly small

If V≤γr² then a(V)=1, and the support of μ' lies in tangent distance≤r/4 of m. The target support lies within b_loc≤γr/100. Consequently the union support has tangent diameter at most r/2 (both individual/combined bounds, since b_loc<r/4), hence by (C) actual metric diameter at most
  r sqrt((1+η)/4+η)<r.
This is strict VR-admissible. It is also strict Čech-admissible by choosing any actual point of that nonempty union as center. Thus all second-stage mixtures stay admissible in both conventions.

At V=γr² both safety arguments apply. There is no discontinuous choice between them in the homotopy: the formula for a(V), μ', and target ν is globally continuous.

## 6. Equivalence, topology, and scope

The two stages together give a continuous homotopy from any μ to s(Z_M(μ)) with Z_M(μ)=z=exp_q(m), preserving finite support where present. This works simultaneously in both families and conventions. All measure manipulations are weakly continuous, and bounded X has the usual finite-Wasserstein weak topology on Radon probabilities; no use is made of support continuity. For a direct metric check, each coordinate dictionary function is bounded continuous; their integrals, the finite tangent mean, normalization by Z bounded away from zero, and linear mixing are continuous.

For w∈M, s(w) is supported at points matched within2δ of w. Their f-values are within8Cδ of F(w); the coarse projected q for this measure is within geodesic 16Cδ/c of w. Their local tangent coordinates g_q are within8δ/(1−λ) of log_q(w), so Z_M(s(w)) is geodesic O(δ) from w by the chart upper distance estimate. Choose δ_0 small relative to injectivity radius. The unique short geodesic between these two continuously varying points gives Z_M s≃id_M. Thus the maps are homotopy equivalences.

The entire argument uses only a finite coarse δ-net coming from a small-distortion correspondence to compact M; it works also for a bounded X that is not totally bounded. The finite-p>1 geodesic Latschev proof likewise uses only such a finite coarse net and Radon measure continuity, although its earlier stated theorem was conservatively restricted to totally bounded X.

For Adams–Mémoli–Moy–Wang's broad Latschev-type Q4 (AGT 2024 §9, arXiv:2109.15061 PDF p.48), this supplies a direct actual probability theorem at p∞ including closed endpoints. In conjunction with the finite-p>1 geodesic theorem and the p1 circle counterexample, the classical fixed-small-scale statement holds for every p∈(1,∞] and fails without further hypotheses at p=1, in both strict and closed conventions. This does not claim general closed abstract-vs-metric equivalence at arbitrary scales. No priority claim is made.
