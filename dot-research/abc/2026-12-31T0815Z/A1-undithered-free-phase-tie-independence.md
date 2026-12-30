# A1: optimizing free deterministic grid phase removes anomalous exact-center ties to second order

## 1. Statement

The earlier physical-query quantization phase law showed that a deterministic feature with anomalous tie labels may have order-σ risk spikes at rational phases where a comparison hyperplane contains exact rounded-query grid centers. Such spikes are real (including a literal greedy navigation path). But they do not change the leading optimized risk when the grid phase is freely chosen: in fact their effect on the phase infimum is O(σ²) at finite small σ, uniformly in grid orientation.

Let a finite fixed affine comparison arrangement in R^d induce open chambers and relatively open faces, with deterministic feature F constant on each such cell, including all tie faces. The query X has a positive-definite Gaussian density f. Let `F_ord` be an ordinary completion of its chamber labels: on every codimension-one face, retain the given feature if it equals an adjacent chamber label (the common label if both chambers agree); if anomalous, replace it by either adjacent chamber label. At codimension two and higher the completion can use arbitrary labels. This completion is an auxiliary feature map, not a claim that changing tie choices of the actual navigation algorithm realizes it.

For square/cubic grid orientation R, spacing σ, and freely chosen phase τ∈T^d, let L_F(σ,R,τ)=Pr[F(X) ≠ F(Q_{σ,R,τ}(X))], and similarly L_ord. There are constants C,σ₀ depending only on the fixed arrangement and Gaussian, not on τ,R, such that for 0<σ<σ₀,

 | inf_τ L_F(σ,R,τ) − inf_τ L_ord(σ,R,τ) | ≤ C σ².              (1)

The same estimate holds after further taking infimum over orientations. Phase infimum is the correct notion, since anomalous ties can cause phase discontinuities and a minimum need not be attained. Equation (1) is not a statement that risks at a common prescribed phase differ by O(σ²); they may differ by Θ(σ), as in §5.

Consequently the preceding general planar finite drifting-frame optimization theorem, previously stated only for ordinary ties, extends with the same leading bounds to *arbitrary deterministic tie features*: replace each rational/irrational active facet term by its ordinary continuous phase law with activity determined solely by the two open-side labels. In dimension one and higher dimensions, equation (1) itself also applies to the analogous physical-query quantizer.

## 2. Common estimates for exceptional cells

Merge coincident hyperplanes and omit nonexistent faces. Work in physical coordinates with cell cubes of side σ, center c_k=R σ(k−τ), k∈Z^d. Boundaries of the cells and arrangement have true-query measure zero. The cubes have diameter √d σ; uniformity over orientation follows from this and the fixed physical arrangement.

A cube meeting two distinct comparison hyperplanes lies in O(σ) tubes around both. For small enough σ no two distinct parallel planes can occur in the same cube. For any two nonparallel planes their two normal linear forms have a bounded joint Gaussian density (positive definite covariance, independent normals), so the mass of the simultaneous tubes is O(σ²), with a constant depending only on those fixed planes and f. There are only finitely many pairs. Thus the total Gaussian mass of cubes meeting at least two planes is O(σ²), uniformly over all choices of grid frame and phase. For any positive Gaussian envelope exp(−c||x||²) the same statement holds. In dimension one the exceptional set is empty for sufficiently small σ.

Similarly the union of cubes whose centers lie on any comparison hyperplane is contained in a finite union of O(σ) one-plane tubes, hence has Gaussian envelope integral O(σ). On any two points within one cube, the Gaussian density difference is bounded by σ times a uniform Gaussian-polynomial gradient envelope; since the f gradient decays Gaussianly, one can take a constant multiple of exp(−c||x||²) as a slightly wider envelope, uniformly over all reference points in that cube and 0<σ<σ₀.

## 3. Lower bound comparing true and ordinary loss

If a cell center is in an open chamber, the labels F and F_ord agree there. The same holds for true queries except a null hyperplane union. Therefore cell losses coincide.

For a cube meeting just one plane and with center on that plane, the two open half-cubes belong to the two adjacent chambers of the relatively open face containing its center. If the center tie label was already ordinary we retained it. If anomalous, it disagrees with the common adjacent label (inactive face) or with both distinct adjacent labels (active face). Replacing it by an adjacent label cannot increase mismatch anywhere away from the true-query tie plane. Hence on these cubes true loss is at least ordinary loss. Cells meeting at least two planes account for at most the exceptional O(σ²) mass just proved. It follows for every fixed phase, uniformly in orientation, that
 L_F(σ,R,τ) ≥ L_ord(σ,R,τ) − C σ².
Taking infimum over phase gives one side of (1). No new assertion is needed about tie labels on higher-codimension faces.

## 4. Upper bound by generic phase perturbation without a leading cost

Fix σ,R, and any phase τ; no optimal phase is assumed to exist. Lift τ to R^d. Choose a direction u so that the resulting physical shift direction Ru is not perpendicular to any of the finitely many comparison normals. Such directions are dense. Along the phase path τ+δu every center c_k(δ) moves affinely in δ. For each fixed k and comparison plane the equation of exact membership is then a nonconstant affine equation in δ, having at most one solution. Hence only countably many δ are forbidden by exact center ties. Choose positive δ_j→0 avoiding all of them. At the perturbed phases F and F_ord agree at *every* quantizer center, and their true-query labels agree almost surely, so their losses are identical.

For a fixed query x off the original grid cell boundaries, its cell index k is unchanged for sufficiently small δ_j. The chamber of the shifted center eventually stabilizes: every comparison sign has a stable one-sided limit as δ→0+, including those originally zero since the direction was generic. Therefore the feature label after quantization also stabilizes. By bounded/dominated convergence the perturbed true loss tends to a limit obtained by evaluating these one-sided chamber labels of the original centers on their original cubes.

Compare this limiting loss to L_ord(σ,R,τ). For centers off the comparison planes the labels and cell losses match. Cubes meeting at least two planes again have total mass O(σ²). For a cube meeting just one comparison plane through its center, the limiting label is one of the two adjacent chamber labels. If it is the same as the ordinary completion (or open labels coincide), there is no difference; otherwise the two possible mismatch masses are the masses of the opposite half-cubes. Reflection about the center c, x↦2c−x, maps one half-cube onto the other. The absolute difference between these masses is at most
 ∫_{one half} |f(x)−f(2c−x)| dx
 ≤ C σ ∫_{cube} exp(−c' ||x||²) dx
by the uniform gradient envelope and |x−(2c−x)|≤√d σ.

The union of these single-plane tied-center cubes has envelope mass O(σ) by the one-tube bound in §2. Summing their differences therefore costs at most O(σ²), independently of which adjacent labels were chosen for different faces along the same plane. This latter point matters: a *single* shift direction may not agree with every ordinary tie decision globally, but changing to the opposite half still costs only second order.

It follows that
 inf_{τ'} L_F(σ,R,τ') ≤ lim_j L_F(σ,R,τ+δ_j u)
                     ≤ L_ord(σ,R,τ)+C σ².
Take the infimum over the original phase τ. Together with §3 this proves (1). Taking infima over R preserves the same uniform error. This avoids any assumption of finite-σ continuity of ordinary quantization loss at tied centers.

For the normalized global physical loss K_σ=(inf_{R,τ} L_F)/σ, the difference from its ordinary completion is O(σ)→0, hence all liminf/limsup finite-frame approximation bounds from A1-undithered-general-drift-finite-reduction.md apply unchanged. Anomalous tie spikes can thus be ignored specifically for *free phase optimum*, but cannot be ignored for fixed phase evaluation, adversarial phase, constrained discrete phase, or other objectives in which tie-avoiding perturbations are unavailable.

## 5. Literal greedy active-facet anomaly

Use the prior five-site strict-navigation graph: s=(0,3), a=(−1,1), b=(1,1), c=(−1/2,0), d=(1/2,0). The last four form a clique; s adjacent to a,b only. Choose a before b and d before c in tied improving decisions. All twenty ordered database rows are strictly served. Consider the **entire path** from s, not the prior binary tie-only event. On the box x∈[−1/2,1/2], y∈[−3/2,1/2], exact distance inequalities give three path labels:

 x<0 : (s,a,c),
 x>0 : (s,b,d),
 x=0 : (s,a,d).

Indeed a/b improve on s throughout this box; their mutual ordering is given by sign x, and c/d are strictly nearer than the selected a/b (their distance difference with the selected site is ≤−1/4). The nearer of c,d also follows sign x. At x=0 they tie and d is chosen. The clique ensures the chosen c/d is terminal. Thus this is an authentic **active** tie anomaly, with exact tie label distinct from both adjacent open path labels. The ordinary completion may give x=0 the left path or the right path.

At phase with an exact x=0 center column and spacing σ, its cells lying safely in this box produce twice the leading open-half mismatch of either ordinary choice, hence a genuine order-σ spike. Under free phase, the x=0 comparison can be exactly cell-boundary-aligned, removing this local contribution. The comparison of the two ordinary tie choices differs only by the opposite Gaussian half masses, O(σ²) summed over the column, in accordance with (1).

Independent compact-density exact control: integrate over box [−1/4,1/4]×[−1,0] with the positive affine density 3+x+y (unnormalized). For σ=1/N, N≥4, all quantized centers involved lie within the path box. At τ_x=0 the true path mismatch is exactly (5/2)σ, ordinary left choice (5/4)σ+σ²/8, ordinary right choice (5/4)σ−σ²/8. Their difference is σ²/4; choosing τ_x=1/2 gives zero. A small negative phase gives genuine tie-free rounded centers for the active line and converges to the right-choice mismatch.

## 6. Independent crossing-axis control and replay

In a second physical feature arrangement, the four open quadrant labels are all distinct with a fifth anomalous label on either axis. Set ordinary completion on x=0 to its positive-x side for y>0 and negative side for y<0, and on y=0 to its positive-y side for x<0 and negative side for x>0. No single generic perturbation direction can simultaneously realize those opposite choices on both halves of even one axis. Nevertheless the exact one-sided perturbation losses differ from the chosen ordinary completion by only second order; the origin square accounts for any codimension-two disagreement. Verify independently on [-1,1]² with density 3+x+y, rational spacings 1/N and all four direction quadrants.

The standalone replay checks 20 ordered navigation rows, 3,321 exact greedy path queries in the enlarged box, and 148,416 actual rational grid-cell integrations split into 151,998 exact subcells across the five literal spacing banks and five crossing-axis banks. It verifies the formulas in §5, true tie loss exceeds ordinary at tied phase, zero boundary-aligned loss on the literal box, actual nearby negative-phase loss, and all four incompatible-direction limits within 10σ² of ordinary on the crossing-axis box. These are compact-density arithmetic controls, not a numerical Gaussian asymptotic proof. The uniform Gaussian error bounds in §§2–4 are analytic and apply in every fixed dimension.

Related predecessor notes: A1-undithered-grid-phase-law.md, A1-undithered-near-rational-rotation-crossover.md, and A1-undithered-general-drift-finite-reduction.md. Files A1-undithered-free-phase-tie-independence-replay.js and -data.json.
