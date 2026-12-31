# Irreducible same-sign demands: full area-AC attainment of every individual conic pressure optimum

## Main results

Let g be ANY one group of genuine conic atoms of the exact C² positively curved oval palette problem, grouped by its common projective pencil center, including opposite-product-sign hyperbolas. Its independent true weak-pressure constraints on the full compact joint shape graph X are

    eta>=0,  ∫ psi d eta >= ∫ P_(g,s)(psi) ds
        for every continuous psi>=0 on X,

and their optimal mass is C_g=∫P_(g,s)(1)ds. We now prove that this minimum is ATTAINED by an eta absolutely continuous with respect to physical two-dimensional shape area, concentrated on regular SPD matrices, for **EVERY** individual group. This strengthens the preceding independent-group attainment theorem, which handled full AC for one preferred sign and only SPD for mixed signs. The new proof also gives a shorter one-sign argument.

The reduction is to the minimal elements of a natural same-sign two-coordinate dominance partial order on true marked local requests: a request whose scalar interval contains a more restrictive same-sign request needs no separate coverage. Under the actual homogeneous marked Poisson local process, the expected normalized number of dominance-minimal requests of length greater than L is O(1/L), uniformly in block size and conditional intensity. At a count-optimal cover, assign only those irreducible requests; every hit must have at least one assigned irreducible. Randomize its shape over the middle half of the intersection of its assigned mark's true allowable shape intervals. The rate of very narrow intersections tends to zero uniformly in block length, by the long irreducible tail and a two-Palm intensity estimate for pairs of short opposite-sign origins with almost equal thresholds. This yields uniformly controlled area-AC weak limits with exact minimum count.

Additional universal stochastic result, useful independently: at fixed homogeneous conditional sign intensity w>0 and inward threshold CDF H, the number of irreducible contained sign requests per scalar length converges in probability and L¹ to

    D(w,H) = 4·15^(-1/5) Gamma(4/5) w^(1/5)
                         E[ H(T)^(-4/5) ],                 (1)

where T has that conditional threshold law. The factor E[...] lies in [1,5] and is exactly 5 whenever the threshold distribution is atomless (exactly 1 for a constant threshold). This is a precise record-demand intensity law, not the group cover optimum formula. The actual correlated finite-stock long-window transfer of this irreducible count is NOT asserted; the local homogeneous process is exactly the one entering the physical coefficient.

All AC attainment results here are INDIVIDUAL group results. For the global multi-group shared coefficient L, the established theorem still says that the AC regular-SPD **infimum** equals L, not that a full AC optimizer exists. One cannot infer a globally optimal shared bank by imposing individually count-optimal group measures, without another theorem.

## 1. True weak intervals and a natural dominance order

For each fixed finite macro index s, the exact weak-compatible subset of the group's normalized physical shape fiber for a distinct generic origin mark is a closed interval from its preferred endpoint, by the earlier true full-Gamma contact theorem. In a one-preferred-sign group parameterize the physical affine segment by u∈[0,1], with 0 the preferred rank-one endpoint. Every mark has allowable [0,T], where T>0 almost surely. For an opposite-sign common-asymptote hyperbola group fix plus preferred endpoint 0 and minus preferred endpoint 1, with respective actual allowable intervals

    plus: [0,A],
    minus: [B,1].

For each sign use inward threshold T=A for plus and T=1-B for minus, in both cases T>0 almost surely. The physical u coordinate is continuous along the normalized fiber, and its map from s,u is smooth on its SPD interior except any own round endpoint (excluded by inner u). Every interior shape has an eligible graph lift; other groups' round exceptions are isolated shape matrices and will carry zero area in the final measure. All compatibility statements here use the actual DOUBLE-CONTACT polynomial nonnegative on the ENTIRE fixed physical Gamma. Conditional origins are from the full intensity lambda_(g,s); the diagonal equal-endpoint origins have zero intensity.

At s the local homogeneous marked Poisson interval process of that group has intensity (4/3) ell³ dv d ell times lambda_s(dm), on real open scalar intervals (v,v+ell), with length ell>0. Its restrictions to a preferred sign are ordinary independent Poisson thinnings with intensity parameter w_sigma(s) (total conditional origin mass of that sign), bounded uniformly over compact macro s hull. Marks conditional on scalar interval coordinates are IID from their conditional origin law; the induced inward threshold CDF H_s,sigma is measurable by true weak membership tests and the conditional measurable origin kernel. It has T>0 a.s. No atomlessness needed for the one-sign record intensity argument; opposite signs later use the separately proved actual finite threshold AC law.

At fixed s and B take only the finite contained records wholly in [0,B]. In the SAME sign define J to dominate I if

    scalar interval J is contained in scalar interval I,
    inward threshold T_J <= T_I,

with the records distinct and at least one strict inequality. In the continuous scalar Poisson process all endpoints of distinct intervals are almost surely different, so containment of distinct intervals always has strictly smaller length, making this a strict partial order (even equality of thresholds causes no cycle). This "dominates" means any weak decorated hit actually serving J also serves I: its scalar position is inside J⊂I and its shape is within the more restrictive allowable fiber interval toward the SAME preferred endpoint.

Call I irreducible if it has no distinct same-sign dominator in the record. In a finite record, starting at any request and descending by smaller containing-demand relation with stricter threshold, one reaches an irreducible in finitely many steps, of the same sign. By transitivity any hit serving that irreducible serves the original request. Thus serving ALL irreducibles of all signs is NECESSARY AND SUFFICIENT for covering the entire original record. In particular their exact minimum count equals that of the true full group weak decorated record. This holds with any actual shape compatibility signs; it does NOT require that shapes of different signs are interchangeable, or that the group unweighted optimum is ordinary unmarked.

Irreducibility for a contained request I within [0,B] is the same as irreducibility relative to the whole homogeneous process on the full line, if desired: any potential dominator is wholly contained in I and hence [0,B]. Its same sign lower/equal-threshold property depends only on such contained requests. We will exploit this for both Palm calculations and block boundary control.

## 2. Exact Mecke intensity and uniform long-irreducible tail

Fix one sign at macro s, with total w=w_sigma(s)>0 and threshold CDF H. If w=0 there are no sign requests; all counts/terms are set zero. Insert one specified request I=(v,v+ell) of length ell wholly in [0,B], with inward threshold T, into the OTHER homogeneous marked Poisson process (Mecke identity). The potential dominating records consist of same-sign intervals wholly inside I whose threshold <=T. Their intensity is EXACTLY

    (w ell^5 /15) H(T),

because on a segment of size ell the unmarked interval intensity integral is (4/3) w ∫_0^ell length³(ell-length) d length = w ell^5/15, and threshold marks independent with CDF H. Equality of scalar intervals with the inserted one has zero probability. Other records of the opposite sign never dominate it in this order. Therefore its conditional irreducibility probability is

    exp( - (w ell^5/15) H(T) ).                            (2)

This calculation conditions on the inserted scalar data and origin threshold, uses the actual same-sign *other* Poisson thinning, and concerns no selected cover/hit locations. It remains correct with threshold atoms and at the block boundary because the entire inserted interval, hence all potential dominating subintervals, already lies inside the B-block.

For T drawn from its threshold law, let Z=H(T). Quantile coupling gives Z stochastically dominates a uniform random variable W on [0,1] (draw T as generalized inverse H^(-1)(W), then H(T)>=W). In particular Z>0 a.s. For x>0,

    E exp(-x Z) <= ∫_0^1 exp(-x z) dz
                 =(1-exp(-x))/x <= min(1,1/x).             (3)

Mecke integration over start v ∈[0,B-ell], length ell and the independent inserted threshold gives

    (1/B) E # { irreducible sign requests of length>L in the B-block }
      = (4/3) w ∫_(ell>L)^B (1-ell/B) ell³
                      E exp[-(w ell^5/15) Z] d ell
      <= 20 ∫_L^infinity ell^(-2) d ell = 20/L.             (4)

For B<=L the term is zero. We used (3) in its 1/x form; thus (4) is UNIFORM in B, w>0, and in the threshold law, including thresholds arbitrarily near zero. The corresponding sign count without a length cutoff is at most C w^(1/5) per unit block length by integrating min(1,15/(w ell^5)) over ell³ (or by the exact formula below). These estimates are in terms of the actual local block length B, with no missing factor at block edges. For finitely many signs and the compact scalar hull, summing and integrating ds gives normalized expected number of long irreducible requests <=40|J|/L (or 20|J|/L for one sign), before taking any B limit. This is the main control of potentially infinitely constraining long intervals.

## 3. Exact homogeneous irreducible-demand intensity and law of large numbers

This section is independent of the AC shape construction. From (2) the total sign-irreducible mean per B-block length is

    (4/3) w ∫_0^B (1-ell/B) ell³
                     E exp[-(w ell^5/15) Z] d ell.

By the integrable bound min(w ell³, 15 ell^-2), dominated convergence as B increases gives the limit over ell∈(0,infinity). By nonnegativity Tonelli may exchange the expected positive integral with T. For a fixed Z>0 let a=(w/15)Z. Then

    ∫_0^infinity ell³ e^(-a ell^5) d ell
         = (1/5) a^(-4/5) Gamma(4/5),

substitute r=a ell^5. Multiplying by (4/3)w yields exactly (1). Since 0<Z<=1 almost surely and Z stochastically dominates a uniform variable, its negative fractional moment is in [1, ∫_0^1 z^-4/5 dz]=[1,5]. It is 5 if H is atomless (then H(T) has the uniform law, by the usual CDF transform even for CDF flat regions), and it is 1 when T is constant, H(T)=1. This derivation makes no density assumption on H. For genuine finite hyperbola and parabola thresholds the conditional AC law already proved makes H atomless; ellipse atoms whose whole angular fiber is weak have an atom at maximal threshold, and mixtures may have atoms. We therefore keep the general E[H(T)^(-4/5)] formula rather than assuming the value 5 unconditionally.

We prove convergence in probability and L¹ of the normalized irreducible count, not only its first moment. Extend the homogeneous Poisson process to real start coordinates on the whole line with marks and positive lengths; although record counts of unbounded lengths in a bounded start window can be infinite, the irreducibility of a given bounded-length interval uses only the finite set of smaller contained intervals. The pressure process on [0,B] is its contained subrecord. For fixed L, consider irreducible sign intervals of length <=L and start in a unit slab [j,j+1). Whether each such interval is irreducible is a measurable function only of the finite sign Poisson record with starts in [j,j+1+L] and lengths <=L, because every possible dominator is wholly contained in that interval. The slab count is bounded by the total sign intervals of that start slab and lengths<=L, a Poisson random variable with finite second moment depending only on fixed L,w. Therefore slab counts associated to starts with separation >L+1 are independent (their defining start windows disjoint up to null boundaries), and all second moments uniformly bounded. In the sum over complete slabs within [0,B] the total variance is O_L,w(B): only O_L(B) pairs of slabs can be dependent. Normalize by B to obtain variance tending to zero.

Counting only those bounded-length intervals ALSO wholly inside [0,B] removes at most the total sign record of length<=L starting in the last L units (plus unit partial slab remainders), whose expected count and second moment are bounded at fixed L independently of B. This is because irreducibility of such an interval is unaffected by records outside the B-block; only its own containment matters. Thus the normalized length<=L irreducible count converges in L² to its stationary first-moment rate, which is the integral above truncated at L. Adding the longer irreducibles changes the normalized expected count by <=20/L uniformly in B by (4). Let L->infinity after B->infinity, using triangle inequality in L¹ and the matching tail bound on the limiting integral, to get L¹ and probability convergence to (1). For a group with two signs their irreducibility orders do not mix; the count is the sum, so the same holds with summed sign densities. This is a homogeneous local Poisson theorem, not a claim of independent actual finite-stock intervals or a tail law for their long windows.

## 4. At a count optimum assign only irreducibles and eliminate artificially narrow shape intervals

At fixed s,B choose a genuine measurable count-optimal weak decorated cover of the entire finite marked local record. This exists by the earlier compact finite partition and shape-action lemma. Keep its hit positions at this stage. Identify all irreducibles in the same-sign order; this is a measurable finite test of scalar containment and threshold monotonicity. Assign each irreducible to exactly one of its ACTUALLY serving hits (both strict position inside its interval and weak shape compatibility), e.g. first among an ordered actual cover list satisfying these conditions. By §1 these assigned irreducibles are enough to certify every original record. EVERY selected hit must now have at least one assigned irreducible: if there were an unused hit, removing it would leave a still-valid hit for every irreducible, hence by the finite dominance chains every original request, contradicting the count minimum. In particular this new assignment produces a partition into nonempty irreducible sets; we need no unmarked-only or mark-independent hit selection.

For each hit j let its common allowed shape interval for these assigned irreducibles be [L_j,U_j] in the global physical u∈[0,1] coordinate of this group's fiber. In a one-sign group L_j=0 and U_j equals the minimum T among its assigned irreducibles. In an opposite-sign group,

    L_j = max( assigned minus lower thresholds B ; 0 if none ),
    U_j = min( assigned plus upper thresholds A ; 1 if none ).

They satisfy L_j<=U_j by the original shape's validity. In fact L_j<U_j almost surely. For a single assigned sign this follows from all inward thresholds T>0. With both signs, equality would mean equality A=B of two distinct opposite-sign marks in this finite record. At the fixed s, their thresholds are independent under the marked Poisson law; they may be adaptively assigned but the whole finite record almost surely has no such equality. Indeed common-asymptote hyperbola marks have finite true thresholds strictly away from the wrong endpoint for distinct origins, and their physical fiber thresholds are AC by the previous threshold theorem (including non-uniform near-coalescence, by countably many separated scopes). This applies separately to each sign and finitely many atoms, so the opposite-sign conditional threshold laws have no atoms in their possible overlap; integrating product law gives equality probability zero, and the finite record's union bound proves the assertion. If one sign has zero intensity at that macro, there is no such two-sign case. Exceptional/coalescent conditional-null support origins are absent a.s. Thus every assigned-hit width W_j=U_j-L_j is positive.

Replace that hit's shape by an independent draw uniformly in the MIDDLE HALF of its assigned interval,

    u_j in (L_j+W_j/4, U_j-W_j/4).

The coordinate lies strictly inside (0,1), and still weak-serves (indeed avoids binding for) each of its assigned irreducibles. All original requests remain covered by their same-sign dominance chains, regardless of any other original assignments not retained. No scalar location or extra hit is used; this is exactly the original count minimizer in the genuine weak decorated problem. Unlike moving arbitrary original bindings, we need not preserve every original nonirreducible use: dominance guarantees another serving hit exists through its assigned minimal record. This is the mechanism that prevents long intervals from forcing an artificially tiny shape interval on most hits.

We now prove the essential uniform estimate on the rate of small widths W_j, BEFORE the randomization. It is not enough that every finite width is positive: without a uniform tail the weak limit might still concentrate on singular shape matrices.

## 5. Uniform narrow-width rate: long irreducibles, short threshold, and two-Palm tie controls

Fix a length cutoff L>0 and width threshold eps>0. Split selected hits of width W_j<eps into these categories:

(a) Hits assigned ANY irreducible of length >L. Their number is <= the number of long irreducible requests, because each request assigned exactly once and one can choose a distinct such witness for each hit. The normalized integrated rate is <=40 |J|/L from (4), with at most two signs. This bound is uniform B and no assumption of independent selected hits is made.

For every other narrow hit all its assigned irreducibles have length <=L. Separate:

(b) All assigned marks have a single preferred sign. Its width is the minimum inward threshold T among them (if minus the shape interval is [Bmax,1] and width 1-Bmax). Therefore W_j<eps implies at least one assigned SHORT sign request of threshold <eps. Counting all original short requests with this low threshold (irreducibility not needed for the upper), the number of such narrow hits is no greater than that request count, by distinct assignments. At fixed s its normalized expected value is bounded by

    sum_sigma (w_sigma(s) L^4/3) Pr_sigma(T<eps),

since intensity integrates over v length<=B and ell³ for ell<=L. At every macro with positive sign intensity T>0 a.s., so this tends to zero as eps->0, dominated over s by bounded total intensity times fixed L^4. A zero sign intensity contributes zero.

(c) The hit has both plus and minus assigned short irreducibles (possible only for opposite-sign common-asymptote group). Its extrema U_j and L_j are realized by one assigned plus A request and one assigned minus B request respectively. Both scalar intervals contain the SAME hit position, so they intersect. Their thresholds satisfy 0<=A-B=W_j<eps. Every such hit witnesses a DISTINCT pair of opposite-sign short intervals because the irreducible assignments form a partition (the same record cannot witness a second hit). Thus number of these narrow hits is bounded by the total count of opposite-sign ordered pairs of ORIGINAL short intervals that intersect and have |A-B|<eps. We bound these with the TWO-POINT Palm/factorial moment of the marked homogeneous Poisson record at fixed macro s. It integrates over two distinct inserted requests, one in each independent sign thinning, with respective independent conditional mark threshold laws of A and B. No independence of the selected hit locations or assignments is presumed or needed. The first interval's start ranges over at most B units, and because the lengths are at most L the second start must lie within [-L,+L] of the first (more precisely between first start minus its own length and first start plus the first length). Each length integral ∫_0^L ell³ d ell=L⁴/4; the product intensity constant is (4/3)². Consequently the normalized expected pair count is at most

    C L^9 w_+(s) w_-(s) Pr_{independent conditional A,B}(|A-B|<eps),

uniform B. By the actual threshold AC law at this SAME fixed macro s, as discussed in §4, Pr(A=B)=0 wherever both sign intensities positive. Thus this tends to zero as eps decreases. Bounded sign intensities and the finite macro hull give dominated convergence of the s-integral at fixed L. If either sign intensity is zero the pair count is identically zero. We did not assume any uniform smoothness or density of thresholds as s approaches support extremes; conditional non-atomicity and dominated bound suffice.

Combining (a)-(c), for every fixed length cutoff L the limsup as eps->0 of the normalized integrated expected rate of hits with width <eps, UNIFORMLY OVER ALL B>=1, is at most 40 |J|/L. Let L->infinity. Therefore

    Delta(eps) := sup_(B>=1) (1/B)∫ E #{j : W_j<eps} ds
               -> 0     as eps->0.                        (5)

This proof uses same-sign minimal dominance to discard arbitrarily long requests from the tight width accounting without deleting them from actual coverage; every such request is still covered by an irreducible certificate. The finite long tail and two-conditional-mark Palm estimate control the original adaptively assigned extrema by objective configuration counts, not by assuming independent chosen witnesses.

## 6. Full area-AC weak limit of exact group optima (including opposite signs)

Let eta_B be the expected shape counting measure of the count-preserving randomized policy in §4, divided by B and integrated ds on the macro hull. All resulting shapes have u∈(0,1), hence SPD away from the group's own singular endpoint (the ellipse round center is an endpoint at u=1, parabola degenerate opposite rank-one similarly). They are actual weak-compatible shape choices on the true graph (and strong for properly interior thresholds at generic distinct contacts). The shape-position randomization can be made measurable: irreducibility/assignments use finite threshold and endpoint comparisons, extrema finite measurable, and conditional u uniform in the positive-width interval. For any potentially singular other-group lift at an intermediate shape take a measurable eligible graph section; the eventual area control makes its limiting measure zero anyway.

For any fixed eps>0, separate hits with width W_j>=eps. Given the full original record, chosen cover and irreducible assignments, each such hit's uniform middle-half shape coordinate has density at most 2/eps on u, supported in [eps/4,1-eps/4]. Its expected normalized total count per macro s is bounded above by the original group count pressure density:

    (1/B) E M_B(s) <= P_(g,s)(1)
                       <= c_* sum_sigma w_sigma(s)^(1/5)
                       <= C w(s)^(1/5).

The first inequality is superadditivity of local block optimum, and the next uses independent preferred sign hits, irrespective of opposite-sign competition. The bound is uniformly finite on the compact scalar hull. Hence the normalized expected measure of good-width coordinates in (s,u) is dominated by a bounded two-dimensional Lebesgue density C'/eps, uniformly B. The complementary tiny-width hit measure has mass at most Delta(eps) by (5).

The physical map Q(s,u) on compact s hull and u∈[eps/4,1-eps/4] is smooth in local scalar charts and of rank two. Its u derivative is nonzero tangent to the normalized straight scalar fiber, and the exact own index satisfies I_g(Q(s,u))=s, with nonzero scalar differential and derivative one in the s variable. Throughout this compact inner segment all matrices are SPD and nonexceptional for the own index; for ellipse avoid u=1 round endpoint, for parabola avoid degenerate endpoint, and hyperbola two rank-one endpoints avoided. Global s circular lifts are covered by finitely many local charts; finite real macro hulls are compact (bounded calibrated atom parameters). Thus smooth change of variables with a finite compact chart cover gives uniform physical area upper bound C_eps dQ for the expected good-width hit measure. Other-group round centers are only finitely many physical points, not singularities of this group's physical shape map; they do not affect its chart Jacobian argument.

Extract a weak subsequential limit eta on compact X (total normalized count masses bounded). Physical projections converge weakly on compact trace-one PSD disk. For any continuous physical test 0<=f<=1,

    ∫ f(Q) d eta_B <= C_eps ∫ f(Q) dQ + Delta(eps).

Pass to the weak limit. Any physical area-null Borel set can be inner-approximated in the limit measure by compact subsets, each has open neighborhoods of arbitrarily small physical area; choose continuous f equal one there and supported in those neighborhoods. The bound implies the limit null-set mass <=Delta(eps). Let eps->0 by (5). Thus the physical projection of eta is genuinely area-ABsolutely continuous. In particular it has zero mass on the rank-one PSD boundary and the finite exceptional matrices A; eta is concentrated on regular SPD with unique joint graph lift. This supplies the exact AC conclusion for every independent group, even opposite signs, not merely endpoint-band regularity.

Finally the randomized policy counts are the EXACT original group minimum count for each finite block, as shown in §4. Its mass ∫ E H_(g,s,B)(1)/B ds therefore tends to C_g by the earlier pressure limit (uniform finite-cut bound suffices). For every continuous nonnegative shape weight psi the expected cost of this valid policy dominates the corresponding optimal weighted local B-block cost. Passing the measure convergence and the weighted pressure limit gives

    ∫ psi d eta >= ∫ P_(g,s)(psi) ds

for ALL original group tests. Hence eta is an individually OPTIMAL feasible supply of mass C_g and is area-AC on regular SPD, proving the theorem.

This argument does NOT assert that any global sharing-optimal measure can be reconstructed from individually count-optimal policies. The multi-group shared coefficient may require greater local count in one group to exploit other groups' shapes; the global theorem still has only the AC approximation/infimum property. In particular the exact independent C_g attainment cannot simply be converted into exact global L attainment.

## Dependencies and novelty

- c4_weak_strict_contact_local_pressure_final and c4_contact_threshold_absolute_continuity_final: genuine weak fiber intervals with strictly positive inward thresholds for distinct contacts, finite opposite-sign physical thresholds AC;
- c4_continuous_weak_pressure_lower_final and c4_open_compatibility_sharing_dichotomy_final: compact shape graph, local full marked homogeneous Poisson pressure, finite group optimum mass and weak limit argument;
- c4_independent_group_spd_ac_attainment_final: previous narrower independent regular/AC results (the present proof strengthens them and avoids heavy threshold endpoint redesign);
- exact full local true retained marked Poisson intensity from the conic guard and joint limit packets.

The new independent stochastic record law (1) follows solely from same-sign inclusion/threshold domination and exact homogeneous marked interval intensity. The new full-AC attainment uses irreducibles to control long-demand shape width and a short opposite-pair two-Palm bound, then middle-half shape randomization on actual count-minimum weak covers. These two ideas generalize to any pair of threshold-oriented sign classes on a one-dimensional shape segment satisfying positive inward thresholds and noncoincident opposite conditional distributions; here all premises were proved for the actual conic physical geometry.

## Native control

Standard-library Fraction checker on 420 randomized exact true colored interval banks (one sign and mixed signs), 4,793 concrete finite dominance chains, 1,616 pruned requests and independent exhaustive finite-incidence optimum comparisons before/after pruning (4,803 memoized exact cover states). All 3,177 irreducibles assigned to actual serving hits with no unused count-optimal hit; middle-half shape replacement preserves all 4,793 original requests. 3,780 deterministic narrow-width accounting inequalities (including 3,152 actual short opposition pair witnesses), and 4,560 exact rational CDF/PIT domination comparisons with atomic threshold laws. Replay python check.py -> MATCH 420 4793 1616 420 4803 3177 4793 3780 3152 4560. These controls verify exact dominance/assignment/count and narrow-width bookkeeping; the one/two-Palm intensity, Gamma integral, LLN and uniform AC limit are analytical above.
