# Odd-dimensional osculating cones classify local anchored ball-net phases

## Main theorem and scope

Let d=2m−1≥3. Let γ(t) be a C^(d+1) physical curve in R^d near t=0 with Taylor expansion at r₀=γ(0):
p(t)=γ(t)−r₀=Σ_{j=1}^{d+1} v_j t^j+o(t^(d+1)),
where v₁,...,v_d are independent. Write h(t)=||p(t)||², with Taylor coefficients h_j; h₁=0,h₂=||v₁||²>0. Let b_top solve b_top·v_j=h_j (j=1,...,d), and assume a_top=h_(d+1)−b_top·v_(d+1)≠0. Fix a finite collection of distinct anchors, with displacement vectors w_a=a−r₀≠0.

For ℓ=1,...,m define the closed, homogeneous osculating cone
 C_ℓ = { (ρ,b) : ρ≥0;
                  b·v_j=ρ h_j  for j=1,...,2ℓ−1;
                  ρ h_(2ℓ)−b·v_(2ℓ)≥0;
                  ρ||w_a||²−b·w_a≥0 for every anchor a }.
Call ℓ STRICT if C_ℓ contains a point with ρ>0, leading inequality >0, and every anchor inequality >0.

Two implications hold without genericity of anchors:
 (i) If ℓ is STRICT, on one sufficiently short fixed arc every union of at most ℓ consecutive runs of arbitrarily many sampled curve labels is an actual ordinary ball trace with NO anchor.
 (ii) If C_ℓ={0}, on one sufficiently short fixed arc no anchor-free ordinary ball trace can have ℓ or more interior runs (runs not touching either first or last sampled label).

Let ℓ_L=max STRICT and ℓ_U=max {ℓ:C_ℓ≠{0}}. Both are defined since 1 is STRICT. On a sufficiently short fixed arc, for any s sampled curve labels and 1≤k≤s,
 T_(ℓ_L)(s,k) ≤ τ_k(full anchored stock) ≤ T_(ℓ_U)(s,k)+M+2,
where M is anchor count, τ is ordinary-ball strong net number, and T_ℓ is the exact ℓ-run strong net number.

For a generic anchor condition (precise linear independence below), every C_ℓ either is {0} or is STRICT, so ℓ_L=ℓ_U=ℓ*. In that case
 T_(ℓ*)(s,k) ≤ τ_k ≤ T_(ℓ*)(s,k)+M+2,
and for fixed geometry and 1≪k≪s,
 τ_k/(s/k) → ℓ*.
Thus local anchored curve ball-net complexity has an integer phase, determined by ordinary Euclidean osculating-sphere cone conditions. All integers 1,...,m are realized by fixing the SAME d-dimensional moment curve and changing only finitely many real anchors (explicit rational generic constructions below). This generalizes the previous three-dimensional 2:1 osculating-sphere shielding theorem. It is not a theorem about arbitrary stocks or immersed surfaces, nor fixed radii, nor free H(16,3).

## 1. Actual ball residuals and strict sufficiency

A ball centered at r₀+c with squared radius R² has residual
 F(t)=||p(t)−c||²−R²=h(t)−b·p(t)−λ,
where b=2c, λ=R²−||c||². Inside iff F<0; anchor residual is ||w_a||²−b·w_a−λ. Conversely any affine residual of this form with a negative sample is a true ball (R²=||b||²/4+λ>0).

Suppose STRICT ℓ. Divide by its positive ρ to get b_* satisfying b_*·v_j=h_j for j<2ℓ, positive leading coefficient A=h_(2ℓ)−b_*·v_(2ℓ)>0, and strictly positive anchor powers.

For any 2ℓ increasing distinct cuts in a sufficiently short arc, seek an interpolating ball residual F vanishing at them, with b close to b_* and λ close to0. Restrict b−b_* to span(v₁,...,v_(2ℓ−1)) (dimension 2ℓ−1), and let λ be extra variable. The 2ℓ interpolation equations, converted by Newton row operations into divided differences of orders 0,...,2ℓ−1, have coefficient matrix tending uniformly as all cuts→0 to a nonsingular matrix: constant row handles λ; remaining rows are the Gram matrix of v₁,...,v_(2ℓ−1), which is invertible by jet independence. Right-hand side for the correction tends to0 by b_*'s jet equalities. Hence the solution exists uniquely in this chosen affine subspace and b→b_*, λ→0 uniformly for arbitrary distinct cuts near0, even with tiny relative separation. All anchor residuals stay strictly positive. If a realized trace is nonempty, its squared radius is strictly positive by the residual inequality. An empty trace is always realizable by a small far ball.

For t different from cuts, the order-2ℓ divided difference of F on these cuts plus t equals F(t)/∏(t−cut_i), since F vanishes at all cuts. For C^(2ℓ) data this divided difference converges uniformly to the Taylor coefficient A>0 as the whole arc shrinks and b,λ approach their limits. Thus sign F(t)=sign ∏(t−cut_i). Bracket each desired run by two cuts in gaps; for fewer than ℓ runs add sufficiently many distinct cut pairs before the first sampled point. Runs touching first or last label use cuts just outside that finite sequence but within a larger fixed interpolation arc (take sampled interval strictly shorter). Nonzero gaps exist even for arbitrarily close finite samples. The sphere gives exactly those runs, strictly, and no anchor, proving (i).

Note the construction for ℓ=1 as well: choose ρ=1,b=0 to see STRICT because h₁=0,h₂>0 and all anchors w_a≠0. The interpolation near b_*=0 may have radius approaching0, but every nonempty trace still has positive squared radius; no abstract infeasible negative squared radius is used.

## 2. Necessity with all projective weak directions retained

Suppose, contrary to (ii), there are arbitrarily short arcs carrying finite curve stocks and ordinary balls avoiding all anchors with at least ℓ interior runs. Choose ℓ consecutive such runs and transitions enclosing them. Strictify the finite trace without changing any labels (for open balls decrease positive radius slightly, for closed balls increase slightly; radius-zero singleton handled by tiny positive radius). Then continuity of F gives 2ℓ distinct roots between successive sampled labels of opposite sign, and an outside sample before the first root. All nodes/roots→0 as the arc lengths shrink.

Normalize the residual coefficients (1,b,λ) by their Euclidean norm, allowing a positive common scale: write F_n=ρ_n h−b_n·p−λ_n with ρ_n>0 and ||(ρ_n,b_n,λ_n)||=1. The signs are unchanged. Pass to a convergent subsequence with limit (ρ,b,λ), where ρ≥0 and norm1. In particular ρ=0 (unbounded original ball-center/offset) is explicitly permitted, not discarded.

Divided differences of F_n on successive subsets of its 2ℓ roots are zero. Their orders 0,...,2ℓ−1 converge to the corresponding Taylor coefficients of F=ρh−b·p−λ, uniformly by C^(2ℓ) smoothness and bounded coefficient convergence. Therefore λ=0 and b·v_j=ρh_j for all j<2ℓ. The order-2ℓ divided difference on all roots plus the chosen outside sample is strictly positive: residual there is positive, denominator ∏(t−root_i)>0 because 2ℓ factors and t before all roots. Its limit is thus ρ h_(2ℓ)−b·v_(2ℓ)≥0. Each anchor residual is positive for every normalized actual ball; hence its limit is ρ||w_a||²−b·w_a≥0. The limiting vector (ρ,b) belongs to C_ℓ and is nonzero because λ=0 and normalized full vector has norm1. Contradiction if C_ℓ={0}. This proves the uniform absence statement, not merely a statement for each prechosen finite stock.

The divider fact used twice here is standard: for a C^q function on a shrinking interval, any order-q divided difference on distinct nodes lies between minimum and maximum of f^(q)/q! on the interval (or follows by the positive integral form), and hence tends uniformly to the corresponding Taylor coefficient. Coefficient-space compactness ensures this remains true for the sequence of normalized residual combinations.

## 3. Generic normal cone dichotomy (including rho=0)

For each ℓ eliminate jet equalities. Pick any b₀ satisfying first 2ℓ−1 with ρ=1; let L be orthogonal complement to v₁,...,v_(2ℓ−1), dim L=d−2ℓ+1. Write b=ρ b₀+u, u∈L. Cone variables (ρ,u) have dimension D=d−2ℓ+2. The defining weak inequalities are rows:
 (1,0) (rho);
 (h_(2ℓ)−b₀·v_(2ℓ), −proj_L v_(2ℓ)) (lead);
 (||w_a||²−b₀·w_a, −proj_L w_a) (each anchor).
The generic condition is that every set of at most D of these rows is linearly independent, for each ℓ. The top level D=1 simply requires all scalar rows nonzero. The lead and rho rows are independent for D>1 since v_(2ℓ) is not spanned by previous jets. At top a_top≠0 ensures its nonzero row. For fixed curve the anchor normal map spans the entire D-dimensional row space: if a linear functional (c,z), z∈L, annihilates it for all w∈R^d, then c||w||²−c b₀·w−z·w≡0, forcing c=z=0. Thus for any subset of at most D rows, with fixed independent rho/lead rows if included, a successive choice of anchors can make them independent. Each relevant rank failure is a proper algebraic set in anchor coordinates. Finitely many such conditions across levels imply open dense generic anchors (rational choices dense as well).

Under this condition, assume C_ℓ nonzero but not STRICT. Then no x=(ρ,u) has every row strictly positive. By Gordan's strict homogeneous linear alternative, there is a nonzero nonnegative dependence of rows. Every subset of ≤D is independent, so its support has at least D+1 rows and spans the entire space. For any x∈C_ℓ, all row dot products ≥0; their positively weighted sum=0 forces every support row dot product=0, hence x=0. Contradiction. So every nontrivial cone has a fully strict point, in particular with rho>0. This deals with possible feasible projective directions of rho=0: they either belong to a cone which also has a true positive-rho strict point, or in the nongeneric boundary cases one must keep the two-index bound rather than claim exact phase.

Cone nesting is immediate: C_(ℓ+1)⊆C_ℓ since the next jet equalities include the previous lead equality. Strictness also descends: starting with strict level ℓ+1, perturb b slightly in the orthogonal complement of first 2ℓ−1 jets so that b·v_(2ℓ) decreases, making previous lead strictly positive, while all strictly positive anchor powers persist. Thus the maximal nontrivial/strict level definitions are natural. No claim that weak-only nongeneric directions automatically yield realizable traces.

## 4. From interior-run cones to strong nets

The pure curve original and lifted determinant signs are uniform on a short arc by the same Newton Vandermonde factorization: sign original det_(d+1)=σ=sign det(v₁,...,v_d); sign lift det_(d+2)=σ sign(a_top). The homogeneous physical affine circuit on d+2=2m+1 increasing sampled nodes has alternating cofactor signs σ(+,−,+,...,+). Summing its coefficients times any ball residual gives the lifted determinant. If a_top>0, a trace with m+1 runs yields alternating residual signs (−,+,−,...,−), contradicting sign of the sum; if a_top<0, apply this to outside labels. Hence a ball avoiding first and last curve labels cannot have more than m interior runs in either orientation. (For negative orientation no more than m−1, which also follows from C_m={0} because b=ρ b_top and top lead negative unless ρ=0.)

Pick a short common arc satisfying the strict construction for ℓ_L and absence for ℓ_U+1 if ℓ_U<m. All M anchors, first/last curve labels, and an optimal ℓ_U-run curve net form a full-stock net: any missed ball avoids anchors/endpoints and therefore has only interior runs, at most ℓ_U by the cone absence (or pure curve bound when ℓ_U=m). Its size cannot be ≥k if it misses the curve net. Lower by (i): every ℓ_L-run range is realized with no anchor, so any full-stock net must hit that whole family on the curve.

For b selected labels, gap counts balanced, sum of largest j=min(ℓ,b+1) gaps is minimized by sizes q=floor((s−b)/(b+1)), r₂=(s−b) mod(b+1). Thus exact
 T_ℓ(s,k)=min{b : j q+min(j,r₂)<k}.
Indeed any missed ℓ-run range meets at most ℓ gaps and taking largest whole gaps attains the worst. The balancing argument follows by repeatedly moving one item from maximum to minimum gap whenever sizes differ by more than one. For fixed ℓ and 1≪k≪s, T_ℓ~ℓs/k by averaging the ℓ largest gaps for a lower bound and choosing all gaps ≤floor((k−1)/ℓ) for upper. With fixed M, +M+2 is negligible. For any k between 1 and s, the finite inequalities still hold; no asymptotic assertion for fixed small k or k~s beyond them.

## 5. Every integer phase physically realized on the same moment curve

Fix γ(t)=(t,t²,...,t^d), so v_j=e_j for j≤d, v_(d+1)=0, h_j=1 for even j≤2d and 0 for odd j. Thus top coefficient is +1. Fix target r between1 and m.

If r=m, no anchors needed; b_top gives strict top lead. Otherwise choose a=1/2 and δ₀=1/4, with δ₀²<a−a². If r<m−1 use for each j=2r+2,...,d the two anchors
 w_(j,+/−)=a e_(2r) ± δ₀ e_j.
If r=m−1 use the single anchor w=a e_(2r).

At level r choose ρ=1, b_j=h_j for j≤2r−1 and all later b_j=0. Lead coefficient =1>0 and all anchor powers =a²+δ₀² (or a²) >0, so STRICT. At level r+1 the jet equalities impose b_(2r)=ρ, and all free axes are j≥2r+2. Each pair of anchor inequalities sums to 2ρ(a²+δ₀²−a)≥0, forcing ρ=0. Then constrained b coordinates all vanish and opposite free-axis inequalities force b_j=0 for every remaining j. Thus C_(r+1)={0}. In single-anchor case r=m−1 the lone inequality ρ(a²−a)≥0 gives same conclusion (no remaining free axes). These are actual finite Euclidean anchors; not abstract LP rows invented independently of geometry.

The strict existence and zero-cone property are open under sufficiently small anchor perturbations: former by strict margins, latter by compactness of unit residual vectors and continuous constraint rows (any contrary nonzero feasibility after a sequence of tiny perturbations gives normalized nonzero solution of original zero cone). Hence perturb to rational anchors in the open dense generic row condition without altering r. This realizes every integer phase on the SAME moment curve with ≤4(m−r−1) anchors (one when r=m−1). Full general theorem does not require original/lift GP involving anchors, but actual finite controls below also have it.

## 6. Independent exact physical controls

verify.py generates for each d=3,5,7,9 and every r=1,...,m one explicit rational anchor stock, slightly perturbing the indicated anchor coordinates by deterministic rational increments of denominator 10^6. It records all rational anchor and curve coordinates, and verifies:
 - strict level r witness and every anchor/lead margin exactly;
 - level r+1 exact positive dependence certificate including rho row. For free axes, solve rational weights of plus anchors to cancel the free-axis normal sum against unit weights of minus anchors; all weights positive, first-coordinate weighted sum negative; add positive rho-row coefficient to get zero. Plus free-axis coordinates are independent, so support spans full variable space. For single anchor analogous scalar certificate. This directly proves C_(r+1)={0} on these rational perturbed anchors, not numeric LP status;
 - full generic row independence condition at EVERY level ℓ via exact rational determinants;
 - original and lifted GP of all actual finite stock points via integer Bareiss signs;
 - independent complete anchor-free ordinary-ball trace masks using the arrangement of d+1 boundary hyperplanes. At any strict feasible cell closure a vertex exists (normals span), exactly d+1 independent boundary equations by GP; all choices of curve boundary labels as inside/outside with anchors outside are locally possible. Residual of a nonboundary label is lift determinant divided by original determinant with append-row sign. Thus enumerate all physical ordinary traces avoiding anchors without using cone theory or abstract order-type assumptions. Every ≤r-run mask appears. Every anchor-free mask avoiding both endpoint labels has ≤r runs. In r<m examples there is an explicit excluded (r+1)-interior-run alternating mask among s=2r+3 actual curve labels. When r=m the entire anchor-free range family matches pure moment-curve m-run family.

All 14 cases are real finite rational stocks, and no degenerate limiting duplicates counted. Convenience sample parameters t_i=i/[100000(s+1)] are exact controls; proof's possibly shorter fixed arc is established separately. The ray/cut proof is independent of these finite verifications. The raw outputs provide exact rational anchors, signed positive weights and margins, actual coordinates, all anchor-free traces, and all determinant/cell counts.

Run python3 verify.py > replay.json; compare the JSON list to the concatenation in order of expected-d3.json, expected-d5.json, expected-d7.json, then expected-d9-r1.json through expected-d9-r5.json (each file contains a list). No external packages. Scope remains local ordered curves and finite anchors; nongeneric weak-only cones can require deeper higher-order analysis and are not classified by the strict/zero dichotomy.
