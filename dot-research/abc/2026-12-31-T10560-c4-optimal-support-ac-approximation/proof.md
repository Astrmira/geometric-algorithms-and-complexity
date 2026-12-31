# Optimal support rigidity and absolutely continuous approximation in the original continuous physical pressure LP

## Results

For a fixed finite grouped conic atom collection on a C² strictly positively curved oval, use the exact full physical pressure LP (compact joint graph X, optimum L, true weighted weak local pressure inequalities). Let R be its REGULAR physical shape part: normalized closed PSD matrices for which all group scalar indices extend as finite smooth submersions (exclude the finite set A of round ellipse centers, degenerate parabola rank-one centers, and hyperbola ratio-singular rank-one matrices). The graph lift x is unique over R. Let tilde_U_g be the relatively open regular PSD compatibility region (positive conditional origin intensity of geometrically strict distinct marks), including its possible rank-one points, from the sharing theorem, and put U=union_g tilde_U_g. Its SPD part is the union of the open regions U_g from the exact sharing dichotomy.

We prove:

1. **Unused-mass rigidity for EVERY feasible measure.** Let Z be the part of the regular graph with physical matrix in R\U; let A_nonround denote all nonround exceptional physical matrices in A, allowing all joint graph lifts over them. For any globally feasible finite measure nu,

       L <= nu(X) - nu(Z) - nu({x : Q(x) in A_nonround}).   (1)

   Thus every optimum has zero mass on either of these sets. This is stronger than a closure-of-U support claim: among regular matrices the optimal measure is CONCENTRATED on the relatively open union U (it may still have boundary points of U in its topological support). It handles arbitrary singular ambient supply, real rank-one boundaries and graph singular lifts. For the one-group LP the same statement holds with U=tilde_U_g and optimum C_g. Together with the count-optimal AC-positive construction of the hyperedge theorem, this identifies precisely the accessible regular SPD region of individually optimal supply, up to zero-area sets.

2. **Exact removal of isolated graph singular mass.** Every feasible nu can be replaced by a globally feasible measure with no mass over ANY matrix in A and no increase of total mass: nonround exceptional mass is unused and can be removed, and each round ellipse group's own graph-lift mass can be relocated into nearby regular SPD along the SAME angular index, preserving all other groups' usable supply. In particular an optimum with no exceptional matrix mass exists, although a general optimum may deliberately use singular rank-one boundary mass.

3. **Absolutely continuous regular-SPD approximation.** The infimum of the ORIGINAL continuous weighted weak-pressure LP is unchanged if its admissible measures are required to be absolutely continuous with respect to physical two-dimensional shape area and concentrated on regular SPD matrices. In symbols, for every e>0 there exists such a feasible measure nu_e with

       nu_e(X) <= L + e.                                   (2)

   We do NOT assert that an absolutely continuous optimum is attained, that its support can lie in one fixed compact subset of SPD bounded away from degeneracies, or that a smooth density majorant is available for arbitrary original origin density. The approximants are bona fide feasible for all original continuous shape-weight inequalities, not only the finite-color surrogate or approximate marginal constraints.

The new ingredients are a direct finite-block support removal using true weak costs, and converting the full physical upper's robust finite-cell approximation back into ORIGINAL pressure capacity via exact scalar conditional decoration. Dyadically separated tiny-origin shells supply the omitted near-coalescent marks with summably small absolutely continuous physical mass.

## 1. All isolated singular lifts can be removed exactly

Recall the full physical upper theorem: for ANY feasible nu, any group and fixed integer B, the compact expected finite-block weak covering-policy sets and cone separation argument produce a genuine randomized policy with normalized integrated expected shape measure eta_(g,B)<=nu on the entire compact joint graph. This holds using the full origin law (no restriction is needed for that abstract finite-block lemma). Every hit is assigned at least one interval; its group coordinate equals the macro s, so (s_g)#eta_(g,B) is AC with respect to ds. The count is bounded by the finite contained interval count.

At a physical exceptional matrix Q0, any group whose scalar index is regular and finite there has a FIXED scalar s regardless of all other graph lifts; thus its eta_(g,B) cannot use any mass over Q0, by the just-mentioned AC scalar marginal. A group with its own infinite hyperbola index cannot use it in a finite macro state. A group at its own degenerate parabola rank-one center cannot use it weakly: the actual inward vertical ray at an accumulation contact exits Gamma at a point violating the limiting polynomial x²-y (the earlier true outsider proof). Thus no group uses any nonround exceptional matrix. This includes Q0 singular for several such groups, since each is either unusable by that own-group argument or regular-fixed-index. Remove all nu mass there.

A round SPD matrix Q0 belongs as a round exception to exactly one possible ellipse group g, since equal ellipse round centers are exactly common pencil centers and these groups are already merged. Other groups always regular there with fixed indices; they use zero over that matrix. For any mark that its own g weakly serves at the round lift with macro s, the actual canonical circle equation is nonnegative on entire Gamma. Replace Q0 by

    Q_eps(s)=(1-eps)Q0 + eps R_g(s),

where R_g(s) is its preferred rank-one endpoint of the same angular-index ray and eps>0 is fixed sufficiently small to make this SPD branch avoid all exceptional matrices (finitely many distinct round SPD centers and rank-one exceptions). The corresponding fixed pair double-contact polynomial is the same linear combination of the two true weak polynomials, with the preferred chord square geometrically strict at distinct generic contacts. Thus this moves that own-group weak hit to a genuine strong shape, at EXACTLY the same s. At coalescent mark origins there is no positive conditional intensity, so no issue arises in the policies. Move every round-lift mass of nu by this same measurable graph map (dependence on the round g coordinate only) and all used hits of every local policy accordingly; other groups had no used hits there. Domination is preserved because the same positive measure map is applied to the supply and all policies. Do this for all distinct round matrices, picking their images in disjoint exceptional-free neighborhoods.

Denote the resulting common measure nu^reg. It has no mass over A and total mass equal to original nu minus nonround exceptional mass. The same manipulation preserves genuine weak feasibility of every finite-B group policy at its exact macro s, and that policy's expected shape measure remains dominated by nu^reg. Hence for every g and continuous psi>=0,

    ∫ psi d nu^reg
        >= (1/B)∫ E H_(g,s,B)(psi) ds for every integer B.

Send B->infinity to obtain ALL original pressure inequalities. Thus nu^reg is itself globally feasible exactly, not only approximately or in one group's scalar marginals. If nu was optimal, any removed nonround mass must have been zero and the moved measure remains optimal. This proves Result 2. The argument works with a single-group LP likewise.

## 2. Regular mass outside the relatively open accessibility union is unavailable

Fix arbitrary feasible nu. Remove/map its isolated exceptional mass as in §1, retaining total mass reduced by its nonround exceptions, and such that every original regular mass is LEFT at the exact physical matrix (the transformation only affected exceptional lifts). We do not assume the resulting supply is separated from A by a positive distance.

Fix B large but finite. Use full-origin dominated local weak policies as in §1, now for the common feasible nu^reg. Because this measure has zero mass at A, truncate a sufficiently small neighborhood of A as in the full physical upper theorem §2. In the local policies discard any hit inside that neighborhood and all its assigned interval demands. At fixed B the normalized expected number of lost demands is arbitrarily small first by a fixed count truncation N0 and then the small removed supply mass: it is at most N0 times the removed-hit measure mass plus the normalized expected N 1_(N>N0), as previously proved. The remaining shared measure mu is compactly supported in a regular part of the closed PSD shape disk and original kept policies obey domination by mu.

Apply the binding-only exact-index flow of the full upper theorem §3 to each group on this compact regular region. This step also works for the FULL local origin law, even though the earlier upper proof chose separated rectangular marks first. Here we need no uniform robustness cutoff or finite cells: the finite local Poisson record has distinct generic contact endpoints almost surely; the true finite threshold law is AC over all such origins by the proved countable union of separated compact origin scopes. At each interior weak-binding hit a common strong direction exists almost surely (opposite threshold equality has probability zero, as previously proved). The normalized expected binding-used measure is AC in the physical plane after integrating ds, by that theorem, even without a uniform density bound. Hence shifting only this AC portion by a common small exact-index smooth flow tends to it in total variation; all geometric-strict and regular rank-one weak-used chord-square hits are left at their original matrices. Discard any shifted weak-binding hit whose shifted shape fails strong compatibility or leaves regular SPD, and its assigned demands. For any fixed finite action, all its finitely many distinct-origin bindings eventually succeed in the chosen directions, so normalized expected lost-demand count is arbitrarily small by dominated bound N. Thus precisely as in the earlier upper proof we obtain per-group kept measures theta_g with

    (theta_g - mu)^+(R) arbitrarily small,

and all their used shapes regular and geometrically strict for the assigned distinct marks at exact s. This use of the full origin law is legitimate because the only need here is pointwise strong compatibility and L¹ movement; the separation cutoff in the finite physical upper was for subsequent uniform geometry/cell meshes, not for absolute continuity itself.

Every kept hit has at least one assigned origin mark in the support of its full conditional measure lambda_(g,s): this support event holds for the original finite Poisson record even when assignments are adaptive. Geometric strictness is relatively open in the matched origin graph at that hit. Therefore its regular physical Q belongs to tilde_U_g, by positive intensity of a mark neighborhood at its own index. It follows theta_g is concentrated on U. Restrict the common mu to U, obtaining mu_U. Positive excess bound (theta_g-mu_U)^+ remains unchanged (discarded supply was outside theta_g's concentration set), and the total mass of mu_U is at most

    original nu(X) - original nonround exceptional mass - original nu(Z).

Indeed original regular points outside U were never moved by §1 into U (they were untouched; if later truncated they are of course removed); only previously exceptional round mass may relocate. Thus restricting to U deletes at least all the original mass on Z from the usable total. Policy binding movements did not move the common supply mu, only individual binding-used measures with the small excess comparison.

For each group restore all discarded assigned interval demands separately in its variable state macro s by the universal weak rank-one endpoint of its sign, at any open hit position inside the corresponding interval. This restores a valid full weak B-block cover, adding a measure r_g of normalized integrated mass arbitrarily small by the explicit demand-loss estimates. Denote d_g=(theta_g-mu_U)^+ as a measure on the joint graph using the unique regular lifts for these compared physical matrices; the excess mass is arbitrarily small as above.

At the local cuts used to upper-bound the homogeneous pressure, use one universal weak endpoint shape lift per preferred sign of group g at scalar s. Its normalized expected cut measure is

    kappa_g = (1/B) ∫ sum_sigma delta_(x_R(g,s,sigma)) ds,

with total mass at most 2|J_g|/B. The sections are the measurable rank-one lifts from the lower theorem. By concatenating these B-block restored covers and cut hits at fixed s, the group weighted pressure for ANY psi>=0 is bounded above by the psi cost of its full restored expected shape measure plus this cut measure, after integration. Thus

    nu_B = mu_U + sum_g (d_g + r_g + kappa_g)

is a globally feasible measure for the ORIGINAL continuous LP: it dominates each group's theta_g+r_g+kappa_g, and every continuous nonnegative weight inequality follows. It has total mass at most original nu minus its Z and nonround exceptional masses, plus an arbitrarily small error at fixed B and the summed O(1/B) cut mass. Let first the truncation and binding-flow losses/excess errors tend to zero at this B, then B->infinity. Taking L<=nu_B(X) proves (1). No scalar-only discarded-measure inference or physical all-pair convergence is needed for this support rigidity; it follows directly from true weak pressure and restored finite-block policies.

## 3. Prepare a robust finite-label approximation for separated origin marks

We now prove the AC approximation (2). Start with any feasible nu, for instance an optimum, and a desired positive mass tolerance. Use the full physical upper theorem's §§1–6 construction for a finite rectangular-origin family separated from coalescence by delta>0, keeping all origin pairs of parameter separation at least 2delta, and every retained rectangle closure separated by at least delta. Conic charts are compact, use cyclic parameter separation for ellipse and split wrap rectangles. Subprobability f_i remains the true atom density. We later pay for all unretained marks, which have separation at most O(delta), by a separate summable shell supply. For each fixed finite group the origin density boundedness makes that shell cost uniformly small as delta decreases; see §6.

At fixed delta choose an integer B large so the universal-sign cut overhead 2 sum_g |J_g|/B is small. Then carry out the exact finite-block domination, isolated singular transformation, small exceptional-neighborhood truncation, binding-only flow and strictness robustness cutoff of the full upper proof, paying for every discarded assigned demand by one fallback hit. Choose all errors arbitrarily small at THIS fixed B by its finite local count bounds. This gives finitely many labeled convex full-dimensional cells Omega_c in the regular closed PSD disk, with scalar maps extending as smooth submersions on neighborhoods, and sufficiently fine symmetric rectangular origin mark boxes assigned finite allowed color sets. Their rule is TRUE all-curve matched geometric strictness for EVERY shape in a label cell and EVERY matched mark in that box. Thus its universal validity holds pointwise, not only for an averaged intensity. The fallback cells near the preferred sign branches are regular SPD, available for their corresponding sign at a macro s, and allow ALL of the retained sign's marked boxes. Circles have proper local real map lifts on each sufficiently small cell.

Let nu_c be the restricted shared measure partitioned into ordinary shape cells by one deterministic rule (original or shifted policy shapes use the same rule); assign zero supply to extra fallback-only labels. The total mass is <= original nu(X), though the nu_c may still have arbitrary singular or rank-one mass. For each group g and color c put rho_(g,c) equal to the AC density of its s_g pushforward of nu_c. The restored complete restricted B-block weak policy, viewed in these finite colors, has expected normalized scalar color counts y_(g,c)(s). These are measurable nonnegative densities, because every hit is at the given macro s. The fixed fallback cut rate for this group is

    b_(g,c)(s) = (1/B) sum_sigma 1_(c=c_g(s,sigma))

with at most two selected labels at each s. All y and b positive mass is supported in the respective actual scalar image of Omega_c. The full physical upper proved the crucial comparison

    sum_c ∫ (y_(g,c) - rho_(g,c))_+ ds <= small e,
    sum_c ∫ b_(g,c) ds <= 2 |J_g|/B.                         (3)

These are count measures of actual local weak covering policies plus universal cuts, not merely inequalities for scalar subset densities. Importantly, despite the use of finite colors, the retained original mark identities are still available in these policy laws and every assigned color is allowed for its actual marks. All lost restricted demands have been SERVED individually in the fallback colors, not silently removed. We need not apply any stochastic finite-cell integral matching theorem for the present AC approximation: instead we will turn these local color policies back into original continuous shape-pressure inequalities by using actual conditional shape measure in their allowed cells.

## 4. Smooth the ordinary supply, and realize every missing AC scalar count by an SPD area-density correction

Apply the earlier nonlinear scalar AC-deficit regularization lemma c4_stochastic_nonlinear_submersion_transport_final on EACH compact convex full-dimensional Omega_c to its measure nu_c. Each label has all finitely many smooth scalar maps noncritical in a neighborhood, including their real lifts for circular coordinates. The lemma supplies smooth nonnegative densities p_c compactly supported in the interior of Omega_c, of exactly the same mass as nu_c, whose scalar pushforwards have AC densities rho^sm_(g,c) obeying simultaneously

    sum_(g,c) ∫ (rho_(g,c)-rho^sm_(g,c))_+ ds <= small e'.

The lemma includes arbitrary original singular measures, including mass on the physical PSD boundary. Its inward contraction and smoothing is within the convex cell; every interior of such a full-dimensional PSD cell consists of SPD matrices, and every cell avoids A. Local real circular lifts push back to the circle without increasing the AC deficits. Zero original fallback supply smooths to zero. All these new ordinary measures are area-AC and concentrated on regular SPD.

For each g,c define the missing nonnegative scalar density

    d_(g,c)(s) = (y_(g,c)(s)+b_(g,c)(s)-rho^sm_(g,c)(s))_+.

By (3) and the smoothing deficit estimate,

    sum_(g,c) ∫ d_(g,c) ds
          <= G e + sum_g 2|J_g|/B + e'.                    (4)

It is supported on the scalar projection of Omega_c, because y+b is. We need a REAL correction measure on that cell with this own-group projected density AND absolutely continuous physical area measure, not a potentially singular point section as in the earlier upper proof.

For a compact full-dimensional convex cell K inside closed PSD, any relevant scalar map I is smooth and noncritical in a neighborhood, and its local real projection image is a compact interval (or proper arc with local real lift). The image of int K is EXACTLY the interior of that interval: int K is connected, the submersion is open there by local coordinates, and its image has closure I(K) since int K is dense in K and I continuous. A nonempty open connected real set with this compact interval closure must be its entire open interior. Thus for Lebesgue-a.e. s in the image there is a NONEMPTY INTERIOR fiber within int K. All corrections are AC scalar densities, so the finite image endpoints can be ignored.

To lift any integrable nonnegative d(s) supported there into a physical area-AC measure, at each interior shape point take local smooth scalar/transverse coordinates (I,b) by the submersion inverse-function theorem. In coordinate image choose a small open product rectangle J×V with compact closure in that chart's int K image, whose inverse is smooth with nonzero Jacobian. The open scalar intervals J from such charts cover the projection interior. Choose a countable subcover (open subset of the line is second countable). For each s choose the first J containing it; these measurable scalar cells partition the interior. In that chart distribute d(s)ds along an independent uniform probability density in a fixed closed nondegenerate subinterval of V. On each chosen product set this has an integrable two-dimensional density in the coordinates (s,b), and its inverse diffeomorphic pushforward has an area density on int K. The countable sum is finite, area-AC by positivity, of total mass ∫d(s)ds, with exact scalar pushforward d(s)ds. This provides the desired correction Delta_(g,c) without selecting a single shape on each fiber. It works also on a proper circular arc through its local lift, and labels' maps have the needed smoothness on the entire cell.

Add these correction measures to the p_c ordinary supply:

    tilde_nu_c = p_c dQ + sum_g Delta_(g,c).

They are finite area-AC measures concentrated on regular SPD in their labeled cells. By construction each group g's own colored scalar marginal has AC density rho'_(g,c) at least y_(g,c)+b_(g,c) a.e.; all other-group correction projections are positive. (Since any group index is a submersion on the cell, pushforward of an area-AC measure is indeed AC by countable local coordinate charts; even if other-group additions had a singular component, positivity alone would suffice.) Their total mass <= original nu(X)+the right side of (4).

## 5. Recover EVERY original restricted continuous shape-price inequality

We emphasize why the preceding scalar color supply is actually feasible for the ORIGINAL continuous weak pressure of the retained separated mark subset, not just the finite-color surrogate. For each g,c disintegrate the actual area-AC cell supply tilde_nu_c along its group scalar submersion:

    tilde_nu_c = ∫ rho'_(g,c)(s) pi_(g,c;s) ds,

where pi_(g,c;s) is a measurable conditional shape probability supported within the actual cell at EXACT index s for almost every scalar of positive density, and concentrated on SPD. Such a disintegration is ordinary Borel disintegration, or constructed explicitly in a countable partition of the above submersion charts by normalizing their transverse area densities and mixing their contributions at s. Every shape in the cell with that exact index is weak-compatible with every assigned matched mark of every allowed origin box (indeed geometrically strict by the label rule). This universal assertion over the closed cell was proved in the full physical upper, not merely for its old hit shapes. Actual new shapes from pi are thereby valid for those same mark assignments.

At fixed macro s take the restored B-block local policy from §3. For EVERY one of its hits of label c, keep its scalar position and assigned origin marks but replace its shape by a sample from pi_(g,c;s). The new shape serves ALL its assigned marks by the universal label rule, and count and hit positions are unchanged. The replacement is meaningful wherever y_c>0 by rho'>=y+b. Any remaining state exceptions occur at a scalar null set (or probability-zero count on it), immaterial to the pressure integral. Its expected normalized shape measure at each s,c equals y_(g,c)(s) pi_(g,c;s). When using universal fallback label c_g(s,sigma) for each cut, also choose a shape from that same conditional law at s. Its cell is allowed for ALL selected retained marks of that sign, so it is a valid crossing hit. Their normalized expected corresponding cut shape measure is b_(g,c)(s) pi_(g,c;s). Together their integrated over-s cell measure is

    ∫ (y_(g,c)(s)+b_(g,c)(s)) pi_(g,c;s) ds
          <= tilde_nu_c

by the pointwise density inequality. Concatenating local B-block covers and up to two sign fallback hits per cut bounds the homogeneous pressure, exactly as the full physical upper §6 but now using these actual continuous shape decorations. For ANY global continuous nonnegative psi on X, integrate its cost over actual graph lifts (all new Q regular SPD) in the preceding expected measures. The true weak pressure of the restricted origin marks is therefore bounded by its psi integral against tilde_nu=sum_c tilde_nu_c. This holds SIMULTANEOUSLY for all psi, since the replacement policy and disintegration did not depend on psi and the comparison is a full shape-measure inequality. Thus tilde_nu is a genuine feasible measure for every group's ORIGINAL restricted-origin continuous pressure LP, not an approximate or finite-colored-only capacity supply. The true local compatibility and temporal overlapping constraints were preserved in the policy itself.

## 6. Absolutely continuous fallback supply for every omitted near-coalescent shell

We chose a finite separated rectangular family retaining all origin pairs at canonical parameter separation >=2delta; the omitted origins therefore have separation <=2delta (or a fixed constant multiple due mesh choice; absorb the constant). The diagonal itself has zero conditional origin intensity at every macro s, because a continuous one-dimensional parameter on each sum fiber has at most finitely many equal-point choices. Partition all other OMITTED origins of each atom into dyadic shells of separations

    2^(-j-1) (2delta) < separation <= 2^(-j)(2delta),
    j=0,1,2,...

with the ordinary or cyclic parameter metric. It is immaterial that these shell mark sets are not rectangles: the local full-origin homogeneous Poisson process and its weak pressure are already defined, and restricting to measurable origin subsets gives exact marked thinnings. For each group g, each preferred sign sigma therein and each shell j, let w_(g,sigma,j)(s) be its conditional origin mass. The integral over s is bounded by C_g delta 2^-j: Fubini in the transformation q=s-p (on line or circle) identifies it with the integrals of f_i(p)^3 f_i(q)^3 over the omitted pair-parameter region of that shell, and this is at most a bounded product density times O(delta 2^-j) area because the second parameter is within that distance of the first in a bounded one-dimensional hull. Sum over the fixed finite atom bank. Thus

    ∫ w_(g,sigma,j)(s) ds <= C delta 2^-j,
    ∫ w_(g,sigma,j)(s)^(1/5) ds
                    <= |J_g|^(4/5) (C delta 2^-j)^(1/5),               (6)

by Hölder (the scalar hull J_g is the fixed finite compact sum hull or circle). All constants depend only on the fixed finite collection and law.

For any one such separated shell of a single preferred sign there is a uniform regular SPD shape interval near the preferred rank-one branch at each s, weak-compatible with ALL its conditional marks. Indeed the shell origin closure has positive separation and lies in a compact contact hull. The uniform preferred-neighborhood theorem from the full upper's fallback construction says the true double-contact chord square is geometrically strict uniformly in the sense of a sufficiently small inward shape perturbation along the same index. Choose a fixed small interior subinterval of this inward shape parameter for the entire compact scalar hull, staying strictly inside SPD and near enough to its rank-one branch to avoid all the finitely many round SPD exceptions; other exceptional matrices are rank-one. Along that same sign fiber all shapes in the chosen subinterval are weak (in fact strict) for every shell mark of their index. Uniformity here is at FIXED shell j, not common across near-coalescence j; we allow the inward parameter width to shrink arbitrarily fast with j.

A family of conditional shape probabilities pi_(g,sigma,j;s) supported on that small interior fiber subinterval can be chosen measurably, and integrating any AC scalar density against it produces an AC physical area measure. For concreteness use the smooth exact-index shape parameterization Q(s,t) along its inward line segment, with t uniform in the chosen compact interior subinterval. At all such regular points the scalar derivative is a submersion and t derivative a nonzero tangent to the fiber; hence this two-variable map has rank two and is a local diffeomorphism, with inverse (s,within-fiber coordinate). On finitely or countably many ordinary macro charts (use cyclic lifts for circle) its pushforward of ds times a transverse interval density is area-AC. The constant density in t is a probability for each s. Neither a uniform Jacobian in j nor smooth conditioning of the origin law is needed.

Define the shell's shape supply

    nu_(g,sigma,j) =
        ∫ c_* w_(g,sigma,j)(s)^(1/5) pi_(g,sigma,j;s) ds,

with the ordinary unmarked renewal constant c_* previously proved. It is area-AC and concentrated in regular SPD. For any continuous nonnegative psi this measure dominates the shell's true weak weighted local pressure inequality for its group: at fixed s take the count-optimal unmarked scalar interval cover of just this sign shell, decorate every hit by an independent conditional shape from pi_s (valid for ALL the shell marks), and take its expected psi-cost. Its count pressure is exactly c_* w^(1/5), so after taking the block limit and integrating s the weak marked pressure is at most ∫psi dnu_shell. Thus this is an independently feasible ORIGINAL pressure supply for that shell, not an unverified scalar-density substitute.

Its mass is bounded by c_*|J_g|^(4/5)(C delta 2^-j)^(1/5) by (6). The shell measures summed over j and the finitely many groups/signs have total mass O(delta^(1/5)), since the geometric series with ratio 2^(-1/5) converges. Their countable sum nu_omit is still finite, positive, area-AC and concentrated in regular SPD. We can make its total mass arbitrarily small by choosing delta small FIRST, independent of the subsequent B or robust mesh choices.

Finally for each group the local weak weighted pressure of the full origin configuration is no greater than the sum of that of the retained subset and all its omitted shell/sign classes. To check the countable partition rigorously, at fixed B and s split its finite Poisson record into these demand subsets and cover each independently. Only finitely many nonempty subsets occur almost surely, and summing nonnegative expectations gives A_B,full(psi)/B <= sum of corresponding finite-block costs/B. By integer superadditivity each such finite-block normalized cost is no greater than its own pressure. Thus the full pressure is bounded by the sum of those pressures in the B limit (no unjustified exchange of infinite limsups). Integration in s is justified by nonnegativity and the above finite total shell supply mass. This proves the original full continuous inequalities for the positive measure

    nu_e = tilde_nu + nu_omit.

Its total mass <= original nu(X)+ small errors from (4)+O(delta^(1/5)). Choose delta small first, then B large, then all fixed-B shape robustness/smoothing/deficit errors sufficiently small. Taking nu an optimum proves (2). Each part of nu_e is area-AC and concentrated on regular SPD; all represent unique regular graph lifts. Because shell widths may tend to zero at near-coalescence and correction chart supports may approach cell boundaries, no compact support bounded away from ALL SPD singularities or smooth density claim is made.

## Dependencies and scope

- c4_continuous_weak_pressure_lower_final: dominated local weak objectives, pressure cut error and compact continuous LP;
- c4_full_physical_weak_pressure_transport_final: compact finite-block cone separation, exceptional-lift removal and exact-index AC binding movement, true robust shape-cell/fallback construction and count deficit estimates;
- c4_open_compatibility_sharing_dichotomy_final: relatively open tilde_U_g and conditional support criterion;
- c4_stochastic_nonlinear_submersion_transport_final: labelwise inward scalar AC-deficit preservation;
- c4_contact_threshold_absolute_continuity_final and c4_weak_strict_contact_local_pressure_final: true local binding AC even over countably separated origin families, and uniform preferred-neighborhood physical geometry;
- exact unmarked renewal coefficient and full origin Poisson intensity from the already proved conic renewal packets.

This is a structural theorem of the ORIGINAL continuous physical LP and complements its no-gap dual and complete overlap dichotomy. It does not assume an AC optimizer exists, does not assert a simple numerical coefficient, and does not replace genuine marked pressure by separate marked subset densities.

## Exact native control

Standard-library Fraction checker verifies regular-outside removal preserves positive excess when kept measure is accessible (320 cases); common multi-group exact scalar deficit correction and reuse of final conditional group-fiber decoration (7,732 group/color/scalar correction checks, 11,643 shape-domination checks, 2,391 independent exact nonnegative weight inequalities); and 500 exact Hölder / geometric shell summability checks (perfect-fifth-power masses and rational geometric roots). Replay python check.py -> MATCH 320 2391 11643 7732 500. This tests the finite measure and density-deficit bookkeeping; the AC submersion disintegration, singular-lift elimination and original continuous LP inequalities are proved analytically above.
