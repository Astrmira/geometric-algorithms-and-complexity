# Simultaneous quantitative hyperedge sharing and full regular accessibility of individually optimal supplies

## Results

Use the established exact full physical conic-pressure coefficient L for a finite grouped conic atom collection, independent group coefficients C_g=∫P_(g,s)(1)ds, and open regular SPD strong-compatibility regions U_g. The complete shielded-private-hit theorem proves strict sharing iff at least one pair of regions overlaps, including arbitrary opposite-sign groups.

We strengthen its sufficient side:

1. For ANY finite family E of nonempty subsets S of the groups with common intersection ∩_(g∈S) U_g nonempty, there are positive physical shape-area measures sigma_S, each concentrated on a compact regular ball in its common intersection, and independently COUNT-OPTIMAL group supply measures eta_g (mass exactly C_g), such that simultaneously

       eta_g >= sum_(S∈E:g∈S) sigma_S.                       (1)

   Hence the same global feasible supply can realize all these multiway sharing savings at once:

       L <= sum_g C_g - sum_(S∈E)(|S|-1) sigma_S(X).        (2)

   In particular every overlap hyperedge of size >=2 contributes a strictly positive count-neutral saving if included in the finite family. The result does not claim these small supplied masses attain the global saving, or that all optimal global supply can be reduced to independently optimal groups.

   One explicit positive choice is, on a sufficiently small compact physical ball K_S in the common intersection,

       d sigma_S(Q) = eps_S 1_(K_S)(Q)
                          product_(g∈S) p_(g,S)(I_g(Q)) dQ,             (3)

   where p_(g,S)(s)>0 is the actual shielded motif probability for an associated robust target-origin rectangle of group g, and eps_S is given by the scalar submersion-chart bound and the number of incident hyperedges below. This construction works if these probabilities are merely measurable, can be arbitrarily small near macro transitions, and have no uniform positive lower bound on the ball.
2. For any one group g there exists an individually COUNT-OPTIMAL pressure supply measure eta_g whose two-dimensional AC component has density strictly positive at Lebesgue-almost every point of its entire open regular SPD region U_g. If U_g is empty the positivity assertion is vacuous. This is an existence statement among optimal supplies; it neither claims every optimum has such a component nor requires the whole measure to be AC.

These are exact shape-intensity statements at the leading coefficient scale, and give more information about the accessible geometric sharing patterns than merely knowing whether the separate sum can be beaten.

## 1. A shared area density with a pointwise projected motif rate bound

Fix a finite hyperedge S with nonempty intersection of all its U_g regions. Choose Q0 therein. For each g∈S, the open compatibility region proof gives a symmetric separated target-origin rectangle D_(g,S) with positive conditional intensity on a scalar neighborhood of I_g(Q0) and a shape neighborhood on which every matched origin in it is geometrically strict on actual Gamma. Intersect these finitely many neighborhoods and take a compact ball K_S of positive two-dimensional area inside regular SPD. It may be made small enough that each map I_g, g∈S, admits a smooth one-to-one local coordinate chart (s,b_g) on an open neighborhood of the entire ball, with bounded Jacobian for the inverse and bounded chart-image coordinates. All target rectangles remain robustly weak-compatible with every exactly matched Q in this ball, and their conditional origin intensities remain positive at its scalar images. This construction works for every finite S, with no assumption that their index maps jointly have full rank.

For group g at macro s near I_g(K_S), apply the complete shielded/private-hit theorem with target D_(g,S). Its radius-25 motif has strictly positive measurable probability p_(g,S)(s)≤1. The compatible/universal or incompatible/shielded choice may depend measurably on s. On any successful such segment of a larger B-block, one actual serving target hit can be replaced by any weak-compatible shape for that target mark, preserving the FULL local count optimum, and four auxiliary guard shapes may be modified in the incompatible case. Its shields are unmodified; all its zones are internal to that segment. This remains valid simultaneously for disjoint segments even if their designated target rectangles are different, because each operation uses only its own protection zones, and every previously covered long interval is protected by the corresponding universal guard or unchanged shield.

Define sigma_S by (3), with any fixed sufficiently small eps_S>0 to be specified. The density is nonnegative bounded measurable and supported in K_S; at every Q there all finitely many probabilities are positive, so its integral over this positive-area ball is strictly positive. The measure has exact unique joint graph lift (all shapes regular SPD).

For g∈S use its local scalar chart to compute

    (I_g)# sigma_S = rho_(g,S)(s) ds.

In the (s,b_g) coordinates the Jacobian factor is uniformly bounded, and the transverse coordinate ranges over a fixed bounded interval. Since each factor p is at most one, the density in these chart coordinates is bounded by a fixed constant times eps_S p_(g,S)(s), uniformly in b_g. Thus for Lebesgue a.e. s,

    rho_(g,S)(s) <= M_(g,S) eps_S p_(g,S)(s),               (4)

where M_(g,S)<infinity is the product of the inverse-Jacobian bound and an interval-length bound for the transverse coordinate. In particular the scalar marginal is AC and bounded, without any continuity of the p functions. Its fiber disintegration sigma_(g,S;s) into probabilities when rho>0 is explicitly the normalized chart density in b_g. It lies at exact index s, inside the common ball, and its ds-integrated measure with weight rho is sigma_S. We only choose it at positive density; arbitrary zero-density values are immaterial. This bound directly avoids selecting a joint uniform-probability sublevel set: the desired physical density already decreases wherever any group has rare motif opportunities.

## 2. Simultaneous supply embedding into a single group optimum

Let E be the chosen finite hyperedge family and d_g its number of members containing g. If d_g=0 no motif modifications required; take any optimal group measure as in the earlier theorem. For every S in E choose eps_S small enough that for EACH g∈S,

    M_(g,S) eps_S <= 1/(50 d_g).                            (5)

These are finitely many positive finite bounds, so every eps_S may be strictly positive. Work in one group's homogeneous local B-block with B>=100 d_g (and g having d_g>0). Arrange floor(B/25) disjoint length-25 segments; assign their TYPE cyclically among all incident S∈E with g∈S. For each fixed incident type S its deterministic number n_(g,S)(B) of segments satisfies

    n_(g,S)(B)/B >= 1/(50 d_g).

Indeed it is at least floor(floor(B/25)/d_g)>= B/(25 d_g)-1/d_g-1, which is >=B/(50 d_g) at the stipulated B. For a type-S segment ask for its own target D_(g,S) and corresponding compatible/shielded motif. At fixed macro s its success probability is p_(g,S)(s). Other mark classes of the shielded motif or a common universal shape can be chosen using the same measurable group-s rules as before; they do not rely on the target rectangle identity, and in any case the zones of all distinct segment types are disjoint.

Starting with an arbitrary measurable TRUE count-optimal weak decorated cover of the ENTIRE B-block, perform for each successful type-S segment the target modification with independent conditional probability

    q_(g,S,B)(s) = rho_(g,S)(s) /
                   [(n_(g,S)(B)/B) p_(g,S)(s)],

on its positive-density macro region, and zero elsewhere. By (4)-(5) q lies in [0,1] a.e. If chosen, sample the replacement shape from sigma_(g,S;s), which is allowed for every possible designated target origin in D_(g,S) at that s. The shielded motif guarantees all original requests remain served at exactly the same number of hits. In compatible case redecorate all original hits by that macro's common universal weak shape once, then change the selected central hits of all types; its universal guard argument protects all changes. In incompatible case each individual modification uses its own four guarded and eight unmodified shield zones, disjoint across segments. In both cases differing target types introduce no new interaction: all protected shields/guards remain as prescribed, and every formerly covered long request protected in one chosen segment remains covered even if it intersects other such segments. No additional hit is used.

By linearity of expectation the normalized number of type-S specially replaced central hits at fixed s is exactly rho_(g,S)(s). Their shape conditional is sigma_(g,S;s), so their integrated expected normalized common shape measure is exactly sigma_S. Distinct segments modify distinct hit identities. Thus the full expected normalized shape measure eta_(g,B) of this one complete count-optimal group policy satisfies

    eta_(g,B) >= sum_(S∋g) sigma_S.

Its mass is the ordinary count minimum of the true WEAK MARKED group block, integrated and normalized, tending to C_g (not an unmarked rate if opposite-sign competition exists). For every continuous nonnegative shape weight, this policy cost is at least the corresponding block weighted weak optimum. Compactness of X and weak convergence of a subsequence as B->infinity therefore yield an individually pressure-feasible eta_g of mass C_g, as in the earlier group-optimal supply proof. Positivity of the difference above is weakly closed, so (1) survives exactly with the same fixed positive sigma_S for all incident types. The group policies may be obtained independently for each group, since their shared submeasure choices have already been fixed simultaneously.

Define

    nu = sum_g eta_g - sum_(S∈E)(|S|-1) sigma_S.

This is a positive measure dominating every eta_g and therefore feasible for ALL original group pressure inequalities. To verify explicitly, fix i and subtract eta_i:

    nu-eta_i
      = sum_(g≠i) (eta_g - sum_(S∋g) sigma_S)
                              + sum_(S:i NOTIN S) sigma_S.

Indeed an incident S containing i appears |S|-1 times in the first sum's subtractions and none in the second; a nonincident S appears |S| times in the first and once positively in the second, giving the prescribed |S|-1 reduction. Every term is positive by (1). This proves (2). Singleton hyperedges have no saving in (2) but are allowed and useful below. Intersecting K_S and even identical physical support regions of different sigma_S create no double-counting issue: the separate group policy's domination is of their FULL SUM, with disjoint motif segment allocations paying it.

## 3. An optimal group measure with AC density positive throughout its regular accessible region

For any Q in U_g, choose a small closed ball K around Q whose interior contains Q and which meets all the hypotheses of the above construction with singleton S={g}: a robust separated target rectangle, positive conditional intensity, bounded local submersion chart. Then there is a group COUNT-OPTIMAL supply eta_(g,K) dominating

    sigma_K(Q') = eps_K 1_K(Q') p_(g,K)(I_g(Q')) dQ',

whose bounded density is positive at almost every point of K (indeed at every point where the measurable probabilities chosen as above are evaluated). This follows directly from §§1–2 single-incidence case and the true count optimum, without needing another group.

The open set U_g in the finite-dimensional shape plane is second countable. Take a countable family of such balls with interiors covering U_g (Lindelöf applied to all these interior neighborhoods). If the family is empty choose any optimum and stop. For every chosen ball take the individually optimal eta_(g,K_l) as above, and form a convex combination with strictly positive weights summing to one (e.g. dyadic weights for infinitely many, or any positive normalized finite weights). These finite nonnegative measures all have identical mass C_g. Their convex combination eta_g remains group-feasible for every continuous-weight pressure inequality by linearity/positivity of integration, and has mass exactly C_g. Its AC part dominates each positive multiple of sigma_(K_l), and therefore its density is positive a.e. throughout the countable union of these ball interiors, which covers U_g. No continuity of that density or assertion about its behavior outside U_g is necessary. The conclusion concerns regular physical SPD coordinates, whose joint graph lift is unique. It allows additional singular optimal mass and does not assert that arbitrary all-group optimizers can be assembled only from such individual measures.

## Dependency and scope

This is a corollary of the full shielded-private-hit theorem c4_full_sharing_dichotomy_shielded_private_hits_final and preceding exact independent-group optimal supply argument in c4_open_compatibility_sharing_dichotomy_final. It uses only their finite Poisson marked count-preserving operations, and ordinary local submersion coordinate change and weak compactness. The quantitative density bound depends on the fixed finite collection, selected overlap balls, target intensities and measurable motif probabilities; no uniform quantitative lower bound over all possible ovals is asserted.

## Exact native control

Standard-library Fraction checker on 180 arbitrary finite hyperedge banks, 667 positive shared measures over shape coordinate grids, 11,019 scalar projected density/selection normalization checks, 1,371 incident segment-allocation bounds, 21,424 exact common-domination and measure bookkeeping inequalities, and 180 total saving identities. Replay python check.py -> MATCH 180 667 11019 1371 21424 180. It tests exact simultaneous mass accounting and scalar allocation bounds; the continuous shape density, stochastic motif and weak limit arguments are analytical above.
