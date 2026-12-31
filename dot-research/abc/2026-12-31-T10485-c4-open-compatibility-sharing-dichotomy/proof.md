# Exact additivity versus strict shape sharing for conic pressure coefficients

## Main results

Fix one C² strictly positively curved oval Gamma with arclength-comparable iid law, and one finite collection of genuine positive-mass conic atoms, grouped by their common projective pencil centers as in the exact full physical palette theorem. Let X be the compact joint shape-index graph and L its full continuous weak-pressure transport coefficient. For each group g define its independent pressure coefficient

    C_g = ∫ P_(g,s)(1) ds.

Thus L<=sum_g C_g (proved below as part of the separate supply argument), but these coefficients can share physical shape mass and L may be strictly smaller.

For a regular physical SPD matrix Q (all group indices defined and finite, all ellipse round centers omitted), let

    U_g = { Q : lambda_(g,I_g(Q)) {
            distinct origin marks m=(i,{p,q}) for which
            F_i(Q;p,q) is GEOMETRICALLY STRICT on Gamma
          } > 0 }.

Here lambda is the *full* conditional origin mark intensity measure of the local true guarded-window Poisson law, and geometric strictness means nonnegative double-contact selector with strictly positive value everywhere on the actual Gamma except its two selected contacts and positive actual arclength second derivative at both. Index match I_g(Q)=p+q is implicit in the conditional mark law. This is an open physical region, not just a feasible-shape subset for a selected deterministic pair.

1. **Necessary overlap for any nonadditivity, including opposite-sign hyperbola groups.** If L<sum_g C_g, then there are distinct groups j,g with U_j ∩ U_g nonempty. Equivalently, if the open physical compatibility regions U_g are pairwise disjoint, then the exact coefficient is additive. Singular joint graph lifts and mass on the rank-one boundary cannot hide additional sharing when these regular open regions are disjoint.
2. **Sufficient overlap for a pair of one-preferred-sign groups.** Suppose two distinct groups g,j each have one universal preferred rank-one weak shape per macro index, serving ALL their marks at that index. This includes every homothetic ellipse group, every parallel-axis parabola group, and every hyperbola common-asymptote group with only one product sign. If U_g ∩ U_j is nonempty, then

       L < sum_i C_i.                                      (1)

   Other groups need not be one-sign. The proof constructs a strictly positive common shape-area submeasure of two separately count-OPTIMAL group supply measures. It does not simply add a few extra flexible hits to an optimal group bank and assume that savings exceed their cost.

Consequently, when every group is one-preferred-sign, the exact dichotomy is

    L = sum_g C_g     iff     all pairwise U_g intersections are empty,
    L < sum_g C_g      iff     at least one such intersection is nonempty.  (2)

In that case each C_g=c_*∫w_g(s)^(1/5) ds by the unmarked renewal law, with w_g the full conditional origin intensity mass. This is a geometric compatibility criterion for strict sharing in the leading physical palette coefficient. It is not a formula for the size of the sharing saving and does not classify sufficiency of overlaps between two opposite-sign groups.

## 1. Open compatible shape regions, including regular PSD boundary

Temporarily allow the closed trace-one PSD disk D, omitting the finite global exceptional physical matrix set A of the full upper theorem (ellipse round centers; degenerate parabola rank-one centers; hyperbola ratio-infinite rank-one endpoints). On this regular closed region all group indices extend continuously and smoothly to local neighborhoods in the trace plane, the exact joint graph lift is unique, and true geometric strictness is relatively open on the matched shape/origin graph at distinct contacts by the full physical upper theorem §4. Define tilde_U_g by the same positive conditional intensity criterion as U_g, now in regular D. Then U_g is its SPD part.

We show tilde_U_g is relatively open. Let Q0 be a matrix with positive conditional measure of geometrically strict distinct origins at s0=I_g(Q0). There exists such a strict mark m0 in the support of the conditional finite measure lambda_(g,s0), since a finite measure gives full mass to its support. The mark has distinct contacts, hence a compactly separated neighborhood in its atom's origin hull. The strict graph relation is relatively open at (Q0,m0). Choose an open neighborhood of Q0 and one small symmetric rectangular origin neighborhood D_(m0) of m0 (using fixed circle lifts if necessary), its compact separated closure inside the robust strict graph neighborhood in the following sense: EVERY exactly matched shape/origin point in the product is geometrically strict. The origin rectangle has positive conditional intensity at s0 by support, and can be refined with compact closure, still containing some open mark neighborhood. The exact intensity thereof is the bounded-density origin convolution

    w_D(s)=∫ f_i(p)^3 f_i(s-p)^3 1_D(p,s-p) dp.

This is continuous in s, by the known finite rectangular-origin convolution law (finite union of product cells if unordered). It is strictly positive in a neighborhood of s0. Therefore for all sufficiently near regular PSD Q the scalar index I_g(Q) is in this neighborhood and its compatible strict mark measure includes D at its own conditional index with positive intensity. Thus Q belongs to tilde_U_g. This also proves the useful stronger local statement: any Q0 in tilde_U_g admits a fixed symmetric separated origin rectangle neighborhood D and fixed positive lower bound on its intensity near Q0's scalar index, with all associated EXACT matched points uniformly in a strict product neighborhood of Q0. No density of true conic arcs or analyticity is presumed.

If tilde_U_g and tilde_U_j meet at a regular rank-one boundary point, their relative open intersection in D contains nearby regular SPD matrices, since the SPD disk is dense in D and A is finite, separated from the chosen point. Therefore disjointness of U_g,U_j in regular SPD is equivalent to disjointness of tilde_U_g,tilde_U_j in the entire regular closed PSD region. We will exploit this to account for potentially singular rank-one supply.

## 2. Independently optimal group supply measures really exist

For each group individually and integer microblock B, choose a measurable minimum-COUNT weak decorated cover of the homogeneous local Poisson configuration on [0,B] at each macro s. It exists by the compact finite partition choices and measurable finite-block policy construction in the full upper theorem. Its hit count is at most the contained interval count. Write eta_(g,B) for its expected shape counting measure divided by B and integrated against ds on the scalar hull J_g. Every hit includes its true full joint graph lift x in compact X.

The mass is ∫ E H_(g,s,B)(1)/B ds, which tends to C_g by the prior pressure convergence and uniform cut error. For every continuous nonnegative psi, pointwise its psi-cost is at least the corresponding weak decorated optimal psi-cost at those same intervals. Hence

    ∫ psi d eta_(g,B) >= (1/B)∫ E H_(g,s,B)(psi) ds.

By bounded masses on compact X choose any subsequential weak limit eta_g as B->infinity. It has mass exactly C_g, and for any continuous psi the above inequality and pressure limit give ∫psi d eta_g>=∫P_(g,s)(psi) ds. This conclusion holds for ALL such psi, since weak convergence tests all continuous functions and each pressure limit holds. Thus eta_g is a group-feasible measure of exactly its least possible mass (the unit weight constraint forces at least C_g). Summing these group measures gives a feasible global supply nu, because each group's own constraints are nonnegative, so L<=sum C_g. This proof does not require a stationary infinite physical shape policy or a dual optimizer.

For a one-preferred-sign group the local count optimum is exactly the ordinary unmarked interval optimum: any scalar hit can be decorated with that group's universal preferred rank-one shape lift at s and hence be compatible with all local marks, with no added points. Conversely a weak decorated hit has an ordinary scalar position, so cannot improve the ordinary minimum. The exact unmarked renewal pressure gives C_g=c_*∫w_g(s)^(1/5) ds. A fixed measurable lift of the preferred rank-one shape for each s suffices; the lower theorem proved such selections even at exceptional other-group matrix lifts.

## 3. If regular open regions are disjoint, sharing is impossible even for singular supplies

Take ANY globally feasible finite measure nu on X, and fix a finite integer B. Restrict each group's local origin process to a compactly separated family of symmetric rectangular cells avoiding coalescence. We may make such a family arbitrarily exhaustive of all distinct origins by successively refining parameter-grid rectangles and retaining those a positive distance from the diagonal. At a fixed macro s every conditional mark has distinct endpoints almost surely, so the restricted local processes can be coupled as increasing subsets of the full local record whose finite contained-window count is eventually complete as separation is relaxed. For now keep the family and B fixed.

Apply §§1–4 of the already proved full physical upper theorem, with all groups simultaneously, to obtain their dominated finite-block weak policies, move the unused exceptional mass where appropriate, discard neighborhoods with explicit small LOST-ASSIGNED-DEMAND control, shift only absolutely continuous interior binding-used mass along its exact scalar index, and discard any failing shifted or weak-to-strong robustness hits. We recall the precise outcomes required here; all refer to these local homogeneous records:

* one common remaining global measure nu_0, now in regular physical PSD coordinates, with total mass <= original nu(X);
* for every g an expected kept shape measure eta'_g (integrated ds and normalized by B), each kept hit geometrically strict for all of its remaining assigned distinct origin marks, with exact scalar index equal to its state macro s;
* (eta'_g-nu_0)^+(D) arbitrarily small, and the normalized expected number of every removed hit's assigned interval demands arbitrarily small, simultaneously for finitely many groups.

These outcomes do not rely on nu being AC. At a singular physical matrix regular groups have fixed scalar index, so their locally integrated shape policy cannot use mass there; own parabolic/infinite-hyperbola indices cannot use it weakly, and own round ellipse used mass is moved to strict along its exact index while preserving common domination. At other rank-one boundary points every weak-used shape is already a strict chord square. Only true interior bindings have to move, with their AC threshold submeasure giving total variation continuity; the singular strong mass is left fixed. The removal estimates multiply discarded hit mass by a fixed large local count cutoff and bound its tail, at fixed B. These were fully proved, not inferred from support geometry alone.

Every kept hit belongs almost surely to tilde_U_g. Indeed it has at least one assigned interval mark m; each mark in the finite local Poisson record at macro s is drawn from the restricted conditional measure, a submeasure of the full lambda_(g,s), so almost surely belongs to the support of the full conditional measure. This remains true for all adaptively assigned marks because the original finite record has no exceptional support-outside marks. Its kept shape has exact index s and is geometrically strict for this mark. Relative openness of geometric strictness in the matched graph, now holding Q fixed at s, gives a whole mark-origin neighborhood of geometric strictness, of positive conditional intensity by the support property. Thus Q satisfies the tilde_U_g definition. This avoids the invalid inference that adaptively chosen shapes are independent of the marks.

Every original nonempty weak hit in the chosen dominated policy contributes at least one assigned interval demand; a discarded hit removes at least one such demand. Therefore the total kept hit count after the above discards is at least the count of the original policy minus its lost-assigned-demand count. Since the original policy's count is at least the restricted weak optimum count, for any small e>0 the policies can achieve

    eta'_g(D) >= (1/B)∫ E H^restricted_(g,s,B)(1) ds - e,
    (eta'_g-nu_0)^+(D) <= e.

If the U_g regions are pairwise disjoint, the tilde_U_g are also pairwise disjoint by §1. They contain the respective eta'_g supports up to zero measure (the measures may have other points in their topological supports, irrelevant). Thus

    nu(X) >= nu_0(D)
          >= sum_g nu_0(tilde_U_g)
          >= sum_g [eta'_g(D)-e]
          >= sum_g (1/B)∫ E H^restricted_(g,s,B)(1) ds - 2 G e.

For this fixed B and separated family let e->0. Then enlarge the separated rectangular family to exhaust almost all distinct origins. For every fixed macro s the full local configuration has finitely many intervals, all marked with noncoalescent endpoints almost surely; the increasing restricted set eventually contains them all. Its optimum count converges to the full count and is dominated by the full contained interval count, with bounded integrated expectation at fixed B. Dominated convergence gives the full A_B(1) integral. Send B->infinity to get nu(X)>=sum_g C_g. Since nu was arbitrary feasible and §2 gives the opposite inequality for L, additivity is exact. This proves Result 1 including all groups with opposite-sign constraints; it is not a statement restricted to AC optimizers or disjoint scalar index ranges.

## 4. A robust private-hit motif in the local unmarked interval optimum

Suppose group g has the single universal preferred weak endpoint. Fix macro index s with total origin intensity w(s)>0 and a designated origin mark subset D whose conditional intensity w_D(s)>0. The subset may be a robust separated rectangle from §1. We construct a finite homogeneous local Poisson motif which yields a flexible hit in ANY count-optimal unmarked cover, without increasing that count.

On a scalar segment of length five, set three open subintervals

    J_- = (0,1),     J_0 = (2,3),     J_+ = (4,5).

Use the actual homogeneous local marked process intensity (4/3) ell³ dv d ell times its mark measure. Let T be the request category of intervals wholly contained in J_0 whose mark belongs to designated D. Let H be ALL marked intervals (of any mark) which meet J_0 and do NOT contain the entire open J_- and do NOT contain the entire open J_+. Containment here refers to the real scalar intervals, regardless of mark. Then T is a subset of H. Every H interval lies entirely in [0,5]: if it starts at or before 0 and meets J_0 then it contains J_-; if it ends at or after 5 and meets J_0 then it contains J_+. Thus H has finite intensity <=5^5 w(s)/15. The two guard categories G_- and G_+ are all marked intervals wholly contained in J_- or J_+ respectively; these are disjoint from H and each other. Define the motif event:

    exactly one request in T;
    zero requests in H\T;
    at least one request in each of G_-, G_+.

These four categories are disjoint measurable finite-intensity subsets of the Poisson point configuration. Endpoint equalities are irrelevant to the conclusions and have probability zero. Its probability is

    p(s)= [w_D(s)/15] exp(-Lambda_H(s))
                   (1-exp(-w(s)/15))²,                    (3)

since a unit block's interval intensity is w/15, intensity T=w_D/15, and exact-one T with zero H\T gives Lambda_T exp(-Lambda_H). In particular p(s)>0, and if w_D(s) is bounded below by a fixed positive number and w(s) bounded above, p(s) is bounded below uniformly by a positive constant. This event uses only finitely intense intervals contained in the segment itself, not an impossible ban on infinitely many arbitrarily long requests crossing a point.

Consider any larger block containing this segment and any count-optimal ordinary interval hit configuration for its contained requests. By the motif event it has a hit in the unique central target request contained in J_0, and has hits in some guard request in each of J_-,J_+, necessarily distinct positions. Decorate all hits initially with the universal preferred weak shape at macro s. Choose ONE of the hits within the target request, retaining its position, and replace its shape by ANY weak-compatible shape for that target mark at index s. This does not lose coverage of any request. If another request contains this altered hit, it meets J_0 and is not the target. Since there is no other H request, it must contain the entire J_- or J_+, hence it contains the unaltered corresponding guard hit, which has universal compatible shape. All other requests are unaffected. In particular the replacement can be made even if the previously optimal ordinary cover assigned numerous other marks to that central hit, without adding any new hit. Selecting one hit inside the target is a measurable operation, e.g. leftmost among a measurable ordinary optimum with each hit represented by an elementary endpoint-cell interior position; the ordinary optimum itself has the finite feasible partition/hit representation from the previous local proof.

Place disjoint length-five segments in any larger B-block, leaving a remainder. Perform this operation in any subset of their successful motif events. The modified central hits are distinct by disjoint central intervals, and any guard hit used in the above protection remains unmodified because all central intervals are disjoint from all guard intervals of all the segments. Thus the argument applies simultaneously even to a long request containing several modified hits: if any such use threatened its old coverage, its corresponding protected guard position still serves it. Every modified hit keeps the original globally count-optimal scalar cover count. Events in disjoint segments are independent in this homogeneous Poisson process, but even independence is unnecessary for the EXPECTED number of opportunities: it is floor(B/5) p(s).

This is an exact local flexible-hit construction; it is not a heuristic that a randomly chosen greedy slot has only one assigned demand. It protects against all crossing long intervals as well.

## 5. Convert an open shape overlap into common submeasure of two independent OPTIMAL supplies

Let g,j have the one-preferred-sign property and let Q0 belong to U_g ∩ U_j. By §1 choose, for each group separately, a fixed symmetric compactly separated origin rectangle D_k and positive conditional intensity bound w_(k,D_k)(s)>=c_k>0 in a neighborhood of s_k0=I_k(Q0), such that all correctly matched origin marks in D_k are geometrically strict for every sufficiently near regular SPD Q. Shrink to one common small open physical neighborhood V of Q0, with its closure compact in regular SPD, lying in BOTH of the respective product-compatibility shape neighborhoods and scalar preimages of those positive intensity neighborhoods. This exists because index maps continuous, and we have finitely many conditions. Thus for each Q in V and k in {g,j}, every origin mark in D_k with its exact sum I_k(Q) is true weak (indeed strong) for Q.

Choose a fixed smooth nonnegative physical shape-area probability density compactly supported in a small ball within V, and denote its measure by m. Its joint graph lift is unique and regular. For each k in {g,j}, the scalar pushforward (I_k)#m= rho_k(s) ds has bounded continuous nonnegative density with compact support in the corresponding positive-intensity neighborhood. To see this explicitly, take the ball small enough that (I_k,b_k) is a smooth one-to-one local coordinate chart for each of the two maps with b_k some transverse coordinate, which is possible by submersion and the inverse-function theorem; they need not be the same chart. In these coordinates m has a bounded compactly supported smooth density times the continuous Jacobian. Integrating in b_k gives rho_k; dividing by rho_k(s)>0 gives a measurable conditional probability measure m_(k,s) supported on the exact s-fiber within V, and zero-density s may receive an arbitrary unused conditional. Circular coordinates have fixed local lifts on these small charts. This is an explicit scalar disintegration, not a requirement that the two groups' scalar coordinates jointly have independent densities.

For each k in {g,j} use the private-hit motif of §4 at each fixed s in the support of rho_k, with designated D_k. By (3), its probability p_k(s) is bounded below by a fixed p0_k>0 there, since w_D>=c_k and total w bounded above. For B>=10, floor(B/5)/B>=1/10. Choose a fixed common alpha>0 sufficiently small that for both k,

    alpha sup_s rho_k(s) <= p0_k/10.

For each successful motif in the count-optimal ordinary B-block cover, independently of the rest after observing the configuration, choose to modify its one central hit with probability

    q_(k,B)(s) = alpha rho_k(s) / [(floor(B/5)/B) p_k(s)]

on the rho-positive region (zero elsewhere). It lies in [0,1] by the choice of alpha, and is measurable since the intensity profiles and p(s) are measurable. For a chosen modified hit sample its shape from the conditional m_(k,s), independently of the original marks and other choices. This shape belongs to V in the exact s-fiber and is weak-compatible with every possible central target D_k mark by the robust rectangle choice. All other shapes stay universal preferred. By §4 this is a true weak decorated cover with EXACTLY the minimum possible count for that group, for every realized local configuration and auxiliary outcome.

Its expected normalized number of specially modified hits at macro s is exactly alpha rho_k(s), from the motif expected count and choice probability, with their shape conditional measure exactly m_(k,s). Integrating ds, the resulting expected normalized global shape measure eta_(k,B) contains the SAME FIXED common positive submeasure alpha m for each k:

    eta_(k,B) >= alpha m.                                  (4)

All shape measures are taken on compact X via the proper joint graph lift. They have total mass exactly the independent unweighted finite-block optimum integral, since no modified hit increases the count. By the weak-limit argument of §2, any convergent subsequence as B->infinity gives group-feasible eta_k with mass C_k and still eta_k>=alpha m, because positivity of the difference is weakly closed. Thus both separately OPTIMAL group measures share an actual fixed positive shape-area submeasure. No limiting approximation error to the count pressure jeopardizes this saving.

For every other group choose its independently optimal supply eta_i from §2, without assuming any one-sign property. Now define the global positive measure

    nu = sum_i eta_i - alpha m.

Because each of eta_g and eta_j dominates alpha m, the resulting measure is nonnegative AND dominates each individual eta_i: if i=g, the remaining j term still dominates the subtracted measure, and analogously for i=j; if i is any other, at least one of g,j remains in the sum. Hence it is feasible for ALL group pressure inequalities simultaneously. Its total mass is

    sum_i C_i - alpha m(X) = sum_i C_i - alpha,

strictly smaller than the separate sum. This proves (1), and together with §3 proves the exact dichotomy (2). No quantitative rate in the conditional occurrence law is needed except the explicit positive intensity and local openness.

The strict saving lower can be extremely small (alpha depends on robust shape neighborhood area density, conditional mark intensities and the finite Poisson motif probability). It is nevertheless a positive leading constant, not a finite-n few-hit saving. Additional overlap involving groups whose marks favor both opposite hyperbola endpoints might also suffice, but the universal-guard protection in §4 would need a genuinely different colored argument there. We do not assert (2) for those general overlap cases.

## Dependencies and scope

- c4_full_physical_weak_pressure_transport_final: exact finite coefficient, singular-lift removal, AC binding shifts, relative geometric strictness, actual all-pair interpretation;
- c4_continuous_weak_pressure_lower_final: local true full-origin marked Poisson pressure, compact joint graph, measurable lifts, weighted finite-block limits;
- c4_contact_threshold_absolute_continuity_final and c4_weak_strict_contact_local_pressure_final: quantitative threshold AC, geometric strictness on true fibers;
- c4_line_conic_renewal_single_atom_constant_final and its predecessors: ordinary unmarked pressure rate c_* and exact true retained guard interval law.

The new structures are a necessary geometric-open overlap condition even for singular global supply and opposite-sign groups, and an exact count-preserving private-hit motif that gives positive common capacity for two one-preferred-sign groups. These are deductions from the full coefficient theorem, not a replacement by an abstract subset-pressure LP.

## Native control

Standard-library exact Fraction interval control: 1,035 open-interval category membership checks incl. boundary equalities (61 actual H cases); 500 full arbitrary finite interval stocks with guaranteed motifs, independent exact unmarked greedy versus disjoint packing optimum comparison, 1,218 simultaneous private-hit replacements and 23,839 all-request actual color coverage checks (including long intervals crossing several motifs); 1,000 exact normalization arithmetic controls for choosing motif probabilities to achieve a common submeasure. Replay python check.py -> MATCH 61 1035 500 500 1218 23839 1000. The continuous pressure capacity and physical overlap proofs are analytical above, not inferred from the finite controls.
