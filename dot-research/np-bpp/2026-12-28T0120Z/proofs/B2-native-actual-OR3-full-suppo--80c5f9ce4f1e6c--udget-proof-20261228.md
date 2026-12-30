# Uniform direct-joint validity under full-support perturbations and a quantitative near-tight resource budget
## Exact assumptions

This is a separate stronger addendum after the verified tight resource-frame result and the exact residual-block PSD strengthening. It uses:

- B2-native-actual-OR3-parity-pseudomoment-growing-joint-rank-Gaussian-projected-new-group-residual-charge-quadratic-touched-forest-budget-sqrtlog-barrier-addendum-20261228.md.
- B2-native-actual-OR3-parity-pseudomoment-tight-joint-SPD-block-full-short-span-local-parity-forest-integer-hull-dual-GF2-code-rank-preservation-index-bound-proof-20261228.md.
- B2-native-actual-OR3-parity-pseudomoment-local-full-support-perturbation-PSD-tight-resource-frame-joint-minimizer-hull-adaptive-integer-chart-invariance-sqrtlog-proof-20261228.md.
- B2-native-actual-OR3-local-full-support-perturbation-exact-orthogonal-residual-block-PSD-no-small-mixing-required-all-rank-local-moment-compatibility-addendum-20261228.md.

Use exactly the actual OR3 selector/private-device/pair-cloud independent integer chart L_*, including its repeated true raw lift where applicable. A source row has its own private selector pair; actual gate readouts depend on at most one source clause, a single root or device phase, or a constant. Source incidence girth is 2g. For each S of actual source rows with |S|+2<g, use the preceding globally consistent true-pair degree-two moment functional E_S with symmetric full-support law ν on S and parity-even μ^0 outside S. The exact residual-basis covariance is SPD by the previous addendum, and E_S F=0 for the true physical coordinate integer energy F.

We first show that every rank-t direct joint nonnegative quadratic is valid under ANY of these full-support perturbations as long as |S|+96t²<g. We then bound the number of all relevant actual primitive support groups of a fully short-span block, including root/device phases that have no clause scope. This supplies an explicit local atom probability and a quantitative implication for an exact near-tight resource identity. No generic bound on block coefficient granularity, frame weights, or gap closeness is claimed. The conclusion is a method boundary, not a solver or hardness claim.

## 1. Direct joint nonnegative quadratics under an arbitrary small S perturbation

Consider any actual affine integer block profile on L_* of measured true lattice rank r≤t, normalized by a basis of its actual affine integer image to coordinates in Z^r. As before, no saturation of a nonprimitive physical profile is performed. Every integer dual readout in this normalized lattice pulls back to an affine integer form on the full independent parameter lattice (hence has integral coefficients there). Its centered variance under E_S defines a positive-definite metric on the normalized dual lattice Z^r, since E_S covariance on the independent parameters is SPD. Its real profile affine rank equals its true lattice rank.

Run exactly the preceding Gaussian short projected dual span procedure. From the current rational real span H of chosen independent integer dual forms, project the actual dual lattice orthogonally onto its metric complement. The projected lattice is discrete and has full complement dimension, since H is spanned by integral vectors and H∩Z^r is primitive. While complement dimension s>0 has a nonzero projected lattice vector of metric norm <2√s, choose an integral actual lift and augment H. Denote the squared projected norms δ_j²<4s_j. There are at most r steps, and

    Σ_j δ_j² < 2r(r+1) ≤ 4t².

As in the original proof, no bound on the original lift's full metric length is assumed: the projection subtracts a possibly arbitrary real linear combination of previously selected forms.

Start by marking all source rows of S as already touched. Track the actual private split coefficients of the chosen forms and their gate scopes, and track their explicit selector-pair coefficients. For each step:

- Every newly active split coefficient is a nonzero INTEGER coefficient on a private split readout y_p, unchanged in the orthogonal residual ε_p direction after subtracting earlier forms (all their coefficients there were zero). Each such direction contributes at least 1/24 to the projected squared norm, by exact split residual orthogonality; this remains true even if its gate lies in S.
- Every newly touched source clause that is not a split gate of any currently or previously chosen active split is outside S, and has a nonzero INTEGER selector-pair coefficient. The earlier forms and their split gates did not touch that clause. Subtracting their real combination does not alter its selector residual coefficient. Its original residual covariance pair remains exactly unchanged and orthogonal to every other group under E_S; an integer nonzero pair has variance ≥1/18.
- Every newly touched gate clause is charged to one distinct newly active split, since any previously active split already marked its gate, and each gate uses at most one clause.

Thus, writing ΔP_j for the newly active split count and ΔT_ng,j for the newly touched non-gate clause count outside S,

    δ_j² ≥ ΔP_j/24 + ΔT_ng,j/18,
    |T_new| ≤ Σ_j (ΔP_j+ΔT_ng,j) ≤24Σ_j δ_j² <48r(r+1) ≤96t².

These are projections in the actual covariance metric: the altered S-block may have any internal correlations, but the charged residual groups are unchanged orthogonal directions. All other metric contributions are nonnegative. The union S∪T_new contains the selector scopes and all gate scopes of the chosen integral forms; include any explicit pure roots/device phases as needed, without adding source rows.

If |S|+96t²<g, that union is an actual incidence forest. A primitive integer basis of H∩Z^r is obtained by real linear combinations of the chosen forms within H, so adds no new scopes and its actual first and quadratic moments agree with those of the true S-perturbed forest law on the union (pair-consistency lemma). It is not necessary for the primitive-basis coefficients to be integer relative to the initially chosen sublattice; integrality follows from their membership in the actual normalized integer dual lattice. Extend the primitive basis unimodularly to the full dual, with profile coordinates (v,w) where v is short span and w the complement.

The previous Gaussian proof now applies literally with this new covariance: in the stopped complement, the projected dual of the conditional covariance (Schur complement) has shortest length ≥2√s. The shifted lattice Gaussian/Poisson moment bound gives an actual integer residual profile within expected PSD quadratic cost ≤κ times the actual trace resource, κ<1/5, for every real shift. Complete the square for any nonnegative joint quadratic f on the entire true normalized integer image. If its leading form is SPD, the proper-complement case has

    E_S f ≥ (1−κ) tr(Q_ww C_cond) >0,

where Q_ww is its positive definite residual leading block and C_cond is the positive-definite covariance Schur complement. To recall why: for each actual integer short profile v, nonnegativity for all integer w and the shifted Gaussian upper-cost construction imply the reduced completed-square part f_red(v)≥−κ tr(Q_ww C_cond). The short profile has a genuine local integer law with precisely the required first/quadratic moments. Evaluating f_red under that law gives the same bound. The pseudo residual square contributes at least tr(Q_ww C_cond) by covariance completion (any mismatch of affine conditional centers adds nonnegative terms). If complement dimension is zero, the whole normalized profile's moments are given by the true local integer law and E_S f≥0 directly. Rank zero is constant. Rational PSD leading forms reduce to their exact primitive null quotient as before; alternatively the earlier ε positive-definite limit gives direct nonnegativity when only that is needed. No arbitrary irrational degeneracy claim.

Therefore ALL nonnegative joint quadratics of measured actual rank≤t satisfy E_S f≥0, with no assumption that they individually were tight under E_0. This is stronger than the previous resource argument, which relied on tightness first to localize every block. The strict proper-span trace lower is also retained at the original S=empty moment for later measured certificates.

## 2. Bound all actual support coordinates of a fully short-span block

For an individual selected block under the ORIGINAL S=empty covariance, run the same short-span process. We refine the above support count to include pure root and independent private phase coordinates. This section concerns a chosen block for which the stopped short span has full rank (or an explicitly verified equivalent full local support); no such fact is assumed for all frames.

Use the unique independent parameter expansion of every selected actual integer affine readout. Track the cumulative sets:

- P, active private split coordinates (nonzero coefficient on y_p).
- T, touched source clauses (any nonzero explicit selector pair, or any active split gate depending on that clause).
- V, actual source roots and independent private device phases that either appear explicitly with nonzero coefficient, belong to the root star of some touched clause, or occur as a one-root/one-device gate of an active split. Constants add no root/device.

These sets are defined cumulatively while forms are selected. At a step, a new clause is either a new gate clause or a newly touched non-gate clause counted above. The first type is charged to a distinct new split as before. A newly added member of V is either in the root star of a new clause (≤3 new root labels per such clause), comes from a standalone one-root/one-device gate of a new split (≤one label per such split), or is explicitly new and outside ALL touched clause stars and standalone gate scopes, including new scopes at this step. Call the latter count ΔV_free,j.

For such a new free root/device coordinate, after replacing y by ε+ (1−gate)/2 and h by its baseline regression plus residual, the coefficient on the centered root/device direction is exactly the original nonzero integer coefficient. This is because it belongs to none of those clause/gate scopes. Earlier forms also had zero coefficient on that residual root/device direction: any earlier direct appearance, selector dependence or gate dependence would already have put it in V. Therefore real projection subtraction leaves this nonzero integer coefficient unchanged. The original root/device variance is 1/4, independently orthogonal to all charged selector and split residual groups. In the original S=empty covariance,

    δ_j² ≥ ΔP_j/24 + ΔT_ng,j/18 + ΔV_free,j/4.

The new three group types are disjoint, so the contributions add exactly as lower bounds. This explicitly accounts for possible coefficient cancellations through selector regressions and gate conditional means: only roots outside all such scopes are charged directly; all other roots are covered by the already charged clause/gate scopes.

Let P_num=|P|, T_ng=Σ ΔT_ng,j, V_free=Σ ΔV_free,j. By summing,

    B := P_num + T_ng + V_free ≤24Σδ_j² <48r(r+1) ≤96t².
    |T| ≤ T_ng + P_num,
    |V| ≤3|T| + P_num + V_free.

A root/device initially charged as free might later belong to a newly touched clause or gate; the bound only overcounts it, which is safe. A chosen primitive dual basis for the full span is a real linear combination of the selected original forms, and hence cannot require extra q coefficients or scopes outside P,T,V. The entire normalized block profile depends only on these actual coordinates, with all involved selector pairs of T and the gates of P included. It is a true integer affine image of the local parameter lattice.

## 3. Uniform genuine probability of each full local Boolean word

Take S=T for this selected fully short-span block. Since |T|≤96t², the altered law on its local forest uses ν on every involved actual source row. Include all actual source root/device labels V (isolated ones as needed), all its actual two-coordinate selectors on T, and active private pairs P. Every actual satisfying local Boolean selector+split word has positive probability. We bound the probability of specifying its entire local parameter word.

There are at most |V| independent fair initial root/device bits (one initial root for each nonempty forest component, all isolated roots and all independent device phases; counting every root in V overestimates the number needed). Each row conditional on its parent root has true pattern probability at least 2·min ν=1/6 for every allowed particular pattern, regardless of the actual sign; choosing its specified true selector costs at most another factor 1/3. Each free pair choice, when needed, costs at most a factor 1/2; if forced, the probability is one. Thus the probability of ANY local full-menu parameter word is at least

    p_* = 2^{−|V|−P_num} 18^{−|T|}.

Using log₂18<5 and the support bound,

    |V| + P_num + 5|T|
      ≤ 8|T| + 2P_num + V_free
      ≤ 10 B
      ≤ 960t².

Consequently every such local word, and hence any realized projected block-profile point by choosing one preimage word, has probability at least 2^{−960t²}. This does NOT assert any such probability for global Boolean satisfying assignments (none may exist). It applies to the exact local forest parameter law with a specified set of actual support groups. On the growing girth family at t²=O(log N) it is an inverse-polynomial-in-N local bound with a large absolute exponent, not a practical numerical improvement or a generic mass theorem.

## 4. A quantitative consequence for verified near-tight full resource frames

Let an actual verified full resource identity on the current chart (or on restriction to L_*) be

    F(x) − b = R(x) + Σ_j λ_j f_j(p_j(x)),      λ_j>0,

with the same premises as the verified tight result: R nonnegative quadratic on the real affine chart, all f_j rational nonnegative quadratics on their true actual normalized integer profile images, rank≤t, exact affine coefficient/constant/resource identities. For target safety the identity and nonnegativity assumptions must also hold on the ambient current chart containing actual targets, not merely its L_* restriction. Rational null directions are handled by verified exact integer quotient as before. Assume g>192t²+2.

For every local S with |S|≤96t², Section 1 makes ALL block expectations E_S f_j≥0, whether or not they are individually tight under the baseline moment. Since E_S F=0 and E_S R≥0, the total available slack is nonnegative and satisfies

    β := −b ≥0,
    λ_j E_S f_j ≤ β     for every j and every such S.

For a chosen block j with full short span under the original moment, use S=T from Sections 2–3. It is evaluated by a true full-support local integer forest law. In its true normalized integer image Z^{r_j} (affine offset absorbed in the rational polynomial coefficients), take a positive integer common denominator D_j of ALL coefficients of f_j, so D_j f_j(z) is an integer for every integer z. This is mechanical exact rational denominator arithmetic, not a claim that D_j or λ_j has a universally favorable magnitude. Any strictly positive local score then satisfies f_j(z)≥1/D_j. If at least one full local-menu profile point has f_j>0, its actual probability lower bound yields

    β ≥ λ_j E_T f_j ≥ (λ_j/D_j)·2^{−960t²}.      (★)

Hence if the verified near-tight budget β is strictly LESS than this threshold, every full local-menu profile point has f_j=0. The affine integer hull of the block zero-profile set contains the whole true profile image of L_*, by the full forest integer menu argument. This is exact integer-lattice persistence for this block, despite the identity not necessarily being exactly tight. It is not a conclusion from a generic near-tight threshold independent of λ_j and D_j.

Furthermore, under the same budget condition an actual global exact Boolean target in the ambient current chart necessarily has f_j=0: at F=0, all other summands nonnegative and R≥0 imply λ_j f_j≤β<λ_j/D_j; rational granularity on its applicable true normalized integer profile excludes a positive value. If restricting to L_* has changed the normalized image, use a common denominator valid on the FULL ambient normalized profile, or verify the same lower positive-value granularity there separately. The bound (★) may use the smaller restricted denominator, but target safety additionally requires β below the ambient granularity. Thus, when both verified inequalities hold, imposing this block's exact minimizer hull is target-safe AND preserves L_*. The minimum is genuinely attained at zero on the selected local integer profile law. Without the ambient condition no target-safe inference is claimed.

If the original short span of a block is proper, the old Gaussian proof (and Section 1 at S=empty) yields the separate MEASURED lower budget contribution

    β ≥ λ_j (1−κ) tr(Q_ww C_cond) >0

in its SPD normalized case. Thus sufficiently small budget compared to that actual quantity rules out such a proper complementary stop. There is no universal positive lower on this trace times λ_j; explicit metric, scaling and rank all matter. Taken together, the proper-complement trace gap and the local atom gap (★) are exact measured constraints on near-tight resource acquisition, not a universal threshold over all potential certificates.

For a fully tight frame β=0, all positive-weight blocks must have full short span by the prior strict proper-stop theorem, and (★) recovers the complete integer-hull invariant. The previous exact full-frame theorem already establishes that statement without the quantitative support bound. The strengthened direct perturbation validity, exact residual PSD, and atom bound now explain what is possible for individual sufficiently near-tight blocks. Nothing implies a generic feasible low-rank frame, arbitrary approximate-optimum persistence, or an efficient global solver from exponentially many local modes. No new raw stock was tested. Independent review is requested for these new quantitative steps.
