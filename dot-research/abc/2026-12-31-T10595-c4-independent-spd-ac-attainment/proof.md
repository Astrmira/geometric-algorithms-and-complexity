# Exact regular-SPD attainment of independent group pressure; full area-AC attainment for one preferred sign

## Results and scope

Fix a finite grouped genuine conic atom collection of the exact C² positive-curvature oval palette problem. Consider ONE group g's own continuous weak-pressure capacity constraints on the entire compact joint shape-index graph X:

    eta>=0, ∫ psi d eta >= ∫ P_(g,s)(psi) ds
       for every continuous psi>=0 on X.

Its minimum mass is C_g=∫P_(g,s)(1)ds, as proved previously by weak limits of minimum-count homogeneous finite-block policies. We prove two different attainment conclusions:

(A) **One preferred sign.** If every mark of the group at a macro s uses its common preferred rank-one endpoint (ellipse, parabola, or one-product-sign hyperbola group), then there exists an EXACT group-optimal supply eta of mass C_g which is absolutely continuous with respect to physical TWO-DIMENSIONAL shape area, and concentrated on regular SPD shapes. This strengthens the near-optimal AC existence result for the full continuous LP, in the independent one-group case to attainment. It is not merely an AC component positive on the accessible region.

(B) **Arbitrary one group including opposite hyperbola signs.** There exists an EXACT group-optimal eta of mass C_g concentrated on regular SPD matrices, even for an opposite-sign common-asymptote hyperbola group. Here we do NOT claim that the interval-middle portion of its optimal measure is AC. The endpoint-band portions can be taken AC, but singular mass at ordinary interior matrices may remain. This conclusion addresses the PSD-boundary and isolated-exception support issues, not exact AC attainment for mixed signs.

Neither assertion is extended to an optimizer of the full MULTI-GROUP sharing LP: its exact optimum may involve mass correlations between distinct groups that are not preserved by these independent count-optimal policy modifications. Summing the individual optima is feasible but need not achieve the smaller exact shared coefficient.

The key new probability tool handles arbitrarily small allowed endpoint distances that could otherwise cause rank-one mass in a weak limit. We choose a heavy near-preferred-endpoint distribution at scalar hit locations; for every uncovered interval move a single assigned hit closer to its preferred endpoint, which never harms demands of that sign. A Mecke and disjoint-subblock forcing bound makes the normalized expected rate of hits whose final allowed distance is tiny tend to zero uniformly in B, including rare very long intervals. Final independent uniform shrink yields uniform absolute-continuity control in the one-sign case. In the opposite-sign case, true compact-support wrong-endpoint exclusion permits precisely this redesign confined to the two pure endpoint bands of an original full count-optimal colored cover.

## 1. Common scalar threshold notation and count-optimal policy framework

For group g in a fixed compact finite scalar macro hull J (circle for ellipse), write lambda_s for its full conditional origin mark intensity, w(s) for total mass. The homogeneous local contained marked Poisson process on [0,B] has intensity

    (4/3) ell³ dv d ell × d lambda_s(m)

on positive open intervals (v,v+ell) wholly in the block, with full origin marks (i,{p,q}). Here all nearest-guard geometry and true full-Gamma weak compatibility have already been established. This auxiliary homogeneous local process is genuinely marked Poisson; its origin marks conditional on the entire scalar interval point record are independent with law lambda_s/w(s) when w>0. The actual original finite-stock array is correlated, but these are its exact local pressure laws, and admissibility of expected finite-block supply measures is the previous pressure theorem. We use this local policy law, not an assumption that actual conic stock intervals are independent.

At the appropriate common index s and any distinct origin mark, the closed allowed shape fiber interval extends from its preferred rank-one endpoint to a positive true compatibility threshold. Parameterize the normalized affine physical fiber segment by u∈[0,1], with 0 the group's preferred endpoint when it is one-sign. Its other endpoint is round for ellipses, the rank-one degenerate center for parabolas, or the opposite rank-one for hyperbolas. The interval is

    [0,T_s(m)],       with T_s(m)>0 a.e. under lambda_s.    (1)

This uses the actual geometric strictness of the preferred chord-normal square and existence of sufficiently close compatible SPD for distinct generic origin contacts. Only the threshold's positivity, not its uniform lower bound away from coalescence, is used below. The physical u-parameter is smooth and nonconstant along the fiber, and the threshold is measurable using rational membership tests in the compact true weak graph. Thus H_s(t)=conditional probability T<=t is a measurable CDF kernel in s, when w(s)>0. It has H_s(0)=0. Occasional atoms at its upper endpoint (e.g. entire weak ellipse fiber) are allowed. We need not assume threshold law AC for the probability step.

Choose any measurable count-optimal weak decorated cover of the B-block local configuration, available by the preceding finite partition/compact policy proof. Its count M_B has expected normalized bound

    E M_B/B <= P_(g,s)(1) <= c_* sum_sigma w_sigma(s)^(1/5)
                             <= C w(s)^(1/5),              (2)

where each preferred sign can be covered separately using its universal rank-one shape and ordinary unmarked pressure, and the first inequality is pressure superadditivity. For one-sign the equal-bound ordinary unmarked pressure is exact. In that case we choose, IMPORTANTLY, an ordinary count-optimal scalar hit cover as a measurable function ONLY of the unmarked scalar interval coordinates of the local record, no use of origin marks. Such a cover exists with strictly interior hit positions by ordinary interval hitting on finitely many distinct endpoints (e.g. greedy earliest-right opening cell), and is count-optimal also for the weak decorated problem because of the common universal endpoint. Thus its selected positions (and number) are independent of all origin mark values conditional on the scalar record. In mixed signs we instead use the true marked count-optimal cover, which may depend on its marks; the later argument for endpoint bands addresses that explicitly.

For a measurable randomized valid local cover with minimum count, let eta_B be its expected shape counting measure divided by B and integrated over ds on J, including actual joint graph lifts of its chosen matrices. Its mass tends to C_g by the local count pressure. Any weak subsequential limit on compact X is feasible for this original independent group LP: for every continuous nonnegative psi its finite policy psi-cost dominates the corresponding finite block weak optimum, so the inequality passes to the pressure limit; this proof was given earlier. Thus we need construct true count-optimal policies for all B whose expected measures have no PSD boundary mass in the limit, and in case (A) have uniformly controlled absolute continuity in the physical plane.

## 2. A heavy near-endpoint initialization and exact monotone correction

Fix one-sign macro s with w(s)>0. Choose a fixed exponent alpha in (0,1/4), e.g. 1/6. Initialize each scalar hit of its count-optimal ordinary unmarked cover with IID coordinates U∈(0,1] of CDF

    F_s(t)=H_s(t)^alpha,     0<=t<=1.

This is a genuine measurable distribution (choose independent uniform variables and quantile H_s^(-1)(V^(1/alpha))). It has no mass at zero since T>0 a.s.; possible mass at 1 is harmless because final coordinates will be strictly interior. This initialization uses no interval mark values except the fixed macro conditional distribution H_s, independent of the actual realized mark record. Conditional on the interval scalar positions, the hit initial coordinates are independent of all actual mark origins, and independent across hit identities.

Call an interval originally uncovered if no scalar hit inside it has U<=its threshold T from (1). Every interval has at least one scalar hit inside by ordinary optimum. For each originally uncovered interval assign it to any ONE scalar hit inside (deterministic first in hit list suffices), and decrease that hit's provisional shape coordinate to at most T/2. Perform all decreases at once by taking their minimum at each assigned hit:

    V_j=min(U_j, min_(originally uncovered I assigned to j) T_I/2),

with empty inner minimum ignored. Each local configuration finite and all T>0 a.s., so V_j>0. Since moving toward 0 preserves validity for ALL one-sign marks (1), every originally covered interval remains shape-covered, and each originally uncovered interval is now covered by its assigned hit. No new scalar position or hit identity was added. Finally multiply each V_j by an independent uniform factor on (1/4,1/2), setting final u_j in (V_j/4,V_j/2)⊂(0,1/2). This further decreases its coordinate, preserves all covers, gives strictly interior SPD matrices, and makes its conditional distribution uniform over an interval of length V_j/4. Whenever any interval is served after the correction, further strict decrease gives strong geometry for its shape at generic distinct origin contacts, although we need weak feasibility only here. All shape choices have eligible joint graph lifts; values singular for another group round matrix have probability zero in the final AC argument. The number of hits remains exactly the unmarked and hence original decorated count minimum.

We will prove uniform small-coordinate control of V_j as B grows, before the final uniform scaling. This is the central issue: finite-B interior choices alone might converge wholly to rank-one mass.

Every j with V_j<eps either had U_j<eps initially, OR was assigned an originally uncovered interval with threshold T<2eps. Since each uncovered interval is assigned just once, deterministically

    #{j: V_j<eps}
      <= #{j: U_j<eps} +
         #{originally uncovered intervals I with T_I<2eps}.             (3)

The normalized expected first term is at most C w(s)^(1/5) F_s(eps) by (2) and the independent initialization. For fixed w>0 this tends to zero as eps->0. We now bound the second uniformly in B.

## 3. Mecke insertion and forced interior hits in many disjoint small blocks

At fixed s with w>0 put a=w^(-1/5). Consider inserting a specified marked request I=(v,v+ell) wholly within [0,B] into the other homogeneous Poisson interval record (ordinary Mecke identity). Conditional on its fixed scalar data and its threshold T, regard the selected count-optimal unmarked scalar hit cover of THIS augmented scalar record. Its selection is based only on scalar intervals, and its new IID initial hit coordinates remain independent of all marks, including inserted T. In particular conditional on the scalar record including I, if it contains J_I selected hit identities, the probability that initially none of these has U<=T is

    (1-F_s(T))^J_I.

We need no distributional characterization of the selected optimal locations. Partition the inserted interval itself into k=floor(ell/a) disjoint consecutive subblocks of length a, ignoring any remainder. In the OTHER Poisson process, each such subblock contains wholly inside it at least one request with probability

    p = 1-exp(-w a^5/15) = 1-exp(-1/15)>0.

This is because its exact local expected contained count is w a^5/15. The corresponding categories in different disjoint subblocks are disjoint, giving independent events under the other process. They are independent of the inserted mark T. Whenever a subblock contains such a request, the actual unmarked scalar cover must have a hit strictly inside that request and hence inside that SAME subblock, which is a subset of I. Hits forced in disjoint subblocks are distinct since open contained interval positions cannot lie on their common cut. Therefore J_I is at least the number K of occupied subblocks, with K binomial(k,p) under insertion (K computed only from OTHER requests). This holds for every chosen optimal scalar cover, even though it depends on I and the other interval geometry. If I lies against a block boundary all partitioned subblocks are still inside I and [0,B]; there is no lost edge correction. For ell<a, k=0 simply gives a trivial bound.

Initial coordinates are independent of all actual marks and of the scalar record. Since t->(1-F_s(T))^t decreases for nonnegative t, averaging over the other record gives the rigorous upper

    Pr(I initially uncovered | v,ell,T)
       <= E[(1-F_s(T))^K] = (1-p H_s(T)^alpha)^k.            (4)

No independence between K and J_I is presumed, and no independence of the selected hit positions under insertion across multiple intervals is needed. The independence of K from the inserted mark, and of IID initial coordinates given the scalar hit cover, is sufficient.

For a draw T from its conditional threshold CDF H_s, H_s(T) stochastically dominates a uniform variable on [0,1]. This follows immediately by quantile coupling: let W uniform, T equal to the generalized inverse H_s^(-1)(W); then H_s(T)>=W almost surely, also at jumps. Therefore, for all k>=0,

    E_T (1-p H_s(T)^alpha)^k
       <= ∫_0^1 (1-p z^alpha)^k dz
       <= C_alpha (1+k)^(-1/alpha).                        (5)

For k>=1 bound the integrand by exp(-p k z^alpha) and substitute r=p k z^alpha; the remaining incomplete gamma integral is bounded by the finite Gamma(1/alpha) with the resulting k^-1/alpha factor. The k=0 bound is immediate. This estimate needs no smooth threshold density or bound uniform in its support near zero.

Let

    G_s(k,eps)= E_T [1_(T<2eps) (1-p H_s(T)^alpha)^k].

For each fixed s with w>0 and integer k, G_s(k,eps)->0 as eps->0 by T>0 a.s. It is measurable and bounded above by (5) uniformly in s. The Mecke formula integrating the inserted interval intensity, its start v in [0,B-ell] and its independent conditional mark, now gives

    (1/B) E #{initially uncovered intervals with T<2eps}
       <= (4/3) w ∫_0^B (1-ell/B) ell³
                       G_s(floor(ell/a),eps) d ell
       <= (4/3) w^(1/5) ∫_0^infinity r³ G_s(floor(r),eps) dr.             (6)

We used ell=a r and w a^4=w^(1/5). This is normalized by the ACTUAL block length B and drops only a factor at most one. Since alpha<1/4, the function r³ C(1+floor(r))^-1/alpha is integrable on [0,infinity) (at infinity its power is 3-1/alpha<-1). It dominates the last integrand uniformly. Thus for fixed s the right side tends to zero with eps, and it is bounded by a constant times w(s)^(1/5). That function is integrable on the finite macro hull since w bounded. At w=0 there are no local requests/hits and all terms declared zero. Dominated convergence first over r and then s gives

    lim_(eps->0) sup_(B>=1)
      (1/B)∫ E #{initial uncovered intervals with T<2eps} ds = 0.          (7)

Combine (3), (7) and the analogous first-term bound from (2), dominated by w^(1/5) and F_s(eps)->0, to obtain the KEY uniform tightness at the preferred boundary:

    delta(eps):=sup_(B>=1) (1/B)∫ E #{j: V_j<eps} ds -> 0
                       as eps->0.                         (8)

This is the required control of extremely long rare-threshold requests. It is not enough that every finite record has only positive thresholds; their frequency could otherwise create rank-one atoms in the limit. The subblock occupancy argument also makes no lower bound on H_s^{-1} near zero, so handles irregular and strongly concentrated conditional origins.

## 4. Exact single-sign AC group optimum from the controlled final shrink

For the final shapes u_j, condition on the complete finite policy record up through V_j (including origin marks, all corrections and all positions). For any hit with V_j>=eps, its independent uniform multiplication gives u_j a uniform density on (V_j/4,V_j/2) of size at most 4/eps, supported in [eps/4,1/2]. Thus the expected normalized shape-coordinate measure of those hits, in (s,u) variables, is dominated by

    (4/eps) C w(s)^(1/5) ds du

by the full count bound (2). Hits with V_j<eps contribute total normalized integrated mass at most delta(eps) of (8). The first measure therefore has uniformly bounded Lebesgue density (in s,u, with compact s domain) at fixed eps, and the tail's full mass tends to zero uniformly in B.

The physical map (s,u)->Q(s,u) on u∈[eps/4,1/2] is smooth of rank two, with uniform nonsingular local inverse charts on this compact domain (circle s use finitely many lifts). Indeed its u derivative is a nonzero tangent along the straight normalized shape fiber, and its s derivative has scalar index differential one, since the own-group index of Q(s,u) is exactly s; each shape in this u range is SPD and nondegenerate for the own index (ellipse's round endpoint at u=1 excluded, parabola's degenerate endpoint at u=1 excluded, and hyperbola diagonals positive). The physical matrix maps of the conic pencils are continuous/smooth on the compact finite-index domain, their two distinct normalized endpoints have uniform positive separation there, and own-group index differential smooth and nonzero on the relevant compact SPD region. These facts supply the uniform chart bound by compactness. Its own index distinguishes the s coordinate modulo the chosen circular period, and the affine fiber coordinate distinguishes u, so there is no unbounded multiplicity of this map (local finite charts suffice anyway). Exceptional round matrices of OTHER groups do not affect this physical map, only the other index lifts; they are finitely many shape points.

It follows by ordinary change of variables that the physical projection of the good part of eta_B is dominated by C_eps times physical two-dimensional Lebesgue area on the trace plane, uniformly B. Its bad part has mass <=delta(eps). Any weak subsequential limit eta on compact X has physical projection weakly convergent (Q projection continuous). For any physical area-null Borel set, approximate its compact subsets by open neighborhoods of arbitrarily small area; equivalently test continuous functions 0<=f<=1 supported in those neighborhoods and equal one on the compact subset. The good-part density bound and the bad-part total mass give ∫f d(Q#eta_B)<=C_eps∫f dQ+delta(eps), which passes to the weak limit. Let the neighborhoods shrink to the null set (use inner regularity for general Borel/null sets), then eps->0; the limit measure of the null set is zero. Thus the physical projection of eta is truly absolutely continuous, not just a vague limit of AC finite-B measures. The closed PSD boundary is area-null, as is the finite global exceptional set A, so eta is concentrated on regular SPD shapes and its graph lift there is unique. Its mass is C_g and it satisfies all original independent group pressure inequalities by §1's count-optimal measure argument. This proves Result (A).

## 5. Uniform wrong-endpoint exclusion even in the coalescent support limit

For Result (B), only the common-asymptote opposite-product-sign hyperbola grouping remains. Fix a finite such group. Parameterize its physical segment by u∈[0,1] with plus preferred endpoint 0 and minus 1. True allowed intervals are plus [0,A(m)] and minus [B(m),1] at distinct marks. We need a UNIFORM positive separation of plus thresholds from 1 and minus thresholds from 0 over the ENTIRE compact origin support, including limiting equal contacts.

The earlier wrong-rank-one ray proof extends to this coalescent support exactly. For a positive canonical branch (t,1/t), at chosen accumulation contacts p,q>0 (allow p=q), set P=pq,H=p+q. For the wrong rank-one shape Q=A(1,-P)(1,-P)^T, normalize A>0. Its limiting double-contact polynomial is

    F(t,y)=A(t+P y-H)^2+2(B0'-B0)(ty-1),
    B0=A P,  B0'=-A P.

At the chosen contact z=(p,1/p), the square's gradient vanishes and

    grad F(z)=2(B0'-B0)(1/p,p).

The kernel direction k=(P,1) satisfies grad F(z)·k=2(B0'-B0)(P/p+p)=2(B0'-B0)H<0, including p=q. Because z is a point of the CLOSED retained contact support, it is an accumulation contact of the actual C² oval: tangent and curvature normal side agree with the canonical positive branch, by its vanishing defining function jet as previously proved. In particular k is strictly inward relative to its supporting tangent (dot product with this outward normal negative), still true in the coincident contact case. The actual inward ray z+rk enters the bounded convex body and exits it at some distinct boundary point with r>0. Since k lies in the kernel of shape Q, the polynomial along this ray is affine exactly, with F(z)=0 and the above strictly negative directional derivative. Thus F is negative at the actual exit. The wrong endpoint is NEVER weak, even for a matched double-root-coalescent origin in the compact support.

All physical canonical hyperbola parameter hulls are compact and bounded away from zero; all closed origin supports are compact (coincident endpoints included); the exact normalized fiber endpoint and polynomial coefficient formulas extend continuously to those coalescent limit marks in a finite scalar hull. If no uniform gap from the wrong endpoint existed, extract a sequence of weak origin/shape choices with u approaching the wrong endpoint and pass to a compact matched limit. True nonnegativity on the fixed compact Gamma passes to the limit by coefficient continuity, contradicting the inward-ray negative value just proved. A sign-reversing fixed chart handles the opposite product sign identically. There are finitely many atoms. Hence some beta>0 satisfies for EVERY retained distinct mark (and indeed the full compact support where applicable)

    plus: A(m)<=1-beta,
    minus: B(m)>=beta.                                    (9)

This strengthening is valid without imposing a positive origin separation cutoff; the coalescent ray proof is the reason it holds. We use only a small fixed t0<min(beta,1/2), say min(beta/2,1/4).

## 6. Redesign pure endpoint bands of any true optimal colored cover

For each macro s and integer B start with a measurable TRUE count-optimal weak marked/decorated cover of the full group local record, ignoring its own (possibly nonlinear) marked count structure. Its hit positions and original fiber coordinates may DEPEND on all marks, unlike the unmarked policy in §2. Classify its hit identities into the lower band u<t0, the upper band u>1-t0, and the remaining middle band [t0,1-t0]. By (9):
* no lower-band hit can weak-serve ANY minus mark;
* no upper-band hit can weak-serve ANY plus mark;
* a plus interval with upper threshold A<t0 MUST have been served by at least one lower-band hit, and a minus interval with inward threshold 1-B<t0 MUST have been served by at least one upper-band hit.

We will independently redesign the lower and upper bands, preserving middle hits exactly. Treat lower band first. Let the LOW class L_+ of plus marks with A<t0 have conditional total intensity w_low(s). If this is positive, its normalized inward threshold T=A/t0 belongs to (0,1), with strictly positive value a.e. Let H^low_s be its conditional CDF. Initialize all ORIGINAL lower-band hit identities with IID inward coordinates t0 U, using the heavy distribution with CDF H^low_s^alpha from §2, independent of the ENTIRE original marked record and selected cover once these identities are fixed. The initialized coordinates lie in (0,t0); use upper-bound t0 if a quantile reaches it, and final shrink will make it strictly smaller; actually T<1 a.s here. Mark as uncovered every LOW interval for which none of the original lower-band hits inside it has initialized u<=A. Each such interval had at least one original lower-band hit inside by validity and A<t0. Assign it to one of those ORIGINAL lower-band hit identities, decrease its inward coordinate to min(original initialized u, A/2). Do this for all initially uncovered LOW intervals, and then independently multiply all resulting lower-band inward coordinates by uniform factors in (1/4,1/2), as before.

This is a valid zero-count redesign of the entire group cover. Every LOW interval now has a compatible hit (correction decreases only). Every other plus interval with A>=t0 that was originally served by a lower-band hit is STILL served by the same hit location because all new band coordinates stay <t0. No minus interval was ever weakly served by a lower-band hit by (9). Original hits that serve plus marks outside the lower band and middle hits are unmodified, so no other coverage is lost from this step. If w_low=0 at a macro s, the finite record has no LOW intervals almost surely; simply set every lower-band inward coordinate to t0/2, or randomize it near that value within (0,t0). All possible original low-band uses of plus marks with A>=t0 remain, and no minus use existed. This avoids any initialization at the exact endpoint when the low distribution is empty.

For upper band apply the symmetric argument to v=1-u and minus LOW marks with inward threshold 1-B<t0. Their original hit identities are disjoint from the lower band; their redesigned positions never move, never serve any originally lower-only demands, and preserve the same-sign non-LOW coverage. We proved lower and upper modifications only affect original own-sign uses, so they are valid simultaneously. All middle-band hits and their original possible mixed-sign assignments are untouched. Thus the resulting local cover retains the exact full original WEAK MARKED minimum count, regardless of its internal cross-sign pressure structure.

### Why the same Mecke estimate remains valid with mark-dependent hit locations

For a LOW plus interval I inserted with threshold T=A/t0 and length ell, consider the OTHER LOW plus process in the block, an independent mark thinning of intensity parameter w_low(s). Set a=w_low^(-1/5). Each of the k=floor(ell/a) disjoint subblocks within I has probability p=1-exp(-1/15) to contain a wholly-contained OTHER LOW interval, independently among these subblocks and independently of the inserted LOW mark. EVERY valid original marked cover of this augmented full record must have at least one ORIGINAL lower-band hit inside each such occupied subblock: the contained LOW mark has A<t0, so any actual hit serving it has u<=A<t0. These are distinct original lower-band hit positions inside I. This remains true even if the actual optimal cover selection, all hit positions and all original shape coordinates depend arbitrarily on the inserted mark and other marks. The forcing lower bound by binomial K holds pointwise for this original count-optimal cover.

The independent initialization U of THOSE original lower hit identities is conditional on the entire original marked record and its selected cover, so the probability of missing the inserted LOW interval is exactly (1-H_low(T)^alpha)^(number lower hits inside I). Using the deterministic K lower bound gives the same (4) with H_low and k, and expectation over the other record for a fixed inserted T uses ONLY the binomial K independence of that inserted mark, not independence of selected hit locations. Thus (5)–(7) apply verbatim to the count of initially uncovered LOW intervals with normalized T<2eps, replacing w by w_low. Its bound is uniform in B by integrability in scaled ell, and dominated in macro s by C w_low(s)^(1/5)<=C w(s)^(1/5). For initial lower hit count use the FULL group count bound (2), so their expected normalized number of initialized U<eps is <=C w(s)^(1/5) (H_low_s(eps)^alpha). This tends to zero by T>0 a.s at every positive-low-intensity s. Zero-low-intensity macros use a fixed positive band value, with no small tail once eps sufficiently small. Conditional laws and all selections are measurable by origin threshold kernels; Mecke's other-process subblocks are independent even after inserting a specific LOW request, as standard Poisson insertion and independent mark thinning. All initial coordinate randomizations are freshly independent auxiliary variables given the original selected cover.

Consequently the same pointwise assigned-LOW correction inequality (3) gives, uniformly B after integrating ds, a vanishing normalized expected rate of lower band hits whose redesigned inward coordinate is <t0 eps before final uniform shrink; after shrink use 4eps in the bound. The upper-band analogue is identical. Their final area measures separately have the uniform AC proof of §4 using own-fiber charts on any compact t-range bounded away from the endpoint, plus the controlled tiny-coordinate tail. Extract subsequences of both band measures and the middle measure simultaneously, which is possible since their masses are all bounded on compact X. Thus the resulting limit admits a decomposition with the two band-origin portions area-AC. We do not apply such a density bound to the unmodified middle hits, whose shape dependence on marked records can be singular.

## 7. Pass to an exact regular-SPD optimum for arbitrary opposite signs

The modified local group policies of §6 are minimum-count weak policies preserving the complete original true marked pressure, and give normalized integrated supply measures eta_B on compact X of mass tending to C_g. Extract a weakly converging subsequence eta. It is group-feasible for all original continuous weight inequalities and has mass C_g by §1.

No mass of the physical projection of eta can lie on the PSD rank-one boundary. To see this, the fixed own-group physical segment maps Q(s,u) on compact s hull have SPD shapes for every u∈(0,1), with minimum eigenvalue bounded uniformly positively on any compact inner subsegment [eps,1-eps]. All middle hits lie in the fixed such subsegment [t0,1-t0], so have a uniform positive min-eigenvalue lower bound. The expected normalized total of lower/upper band hits arbitrarily near their respective endpoints tends to zero uniformly B by §6's corrected-coordinate control. Thus for every positive mass tolerance find a fixed inner subsegment containing all but that normalized expected mass uniformly B. Its physical image is compact SPD. Weak limiting boundary mass is at most that tolerance (test with a continuous neighborhood cutoff of the boundary excluding this compact image). Let tolerance go to zero. This argument accounts for macro s variation; the finite log-sum hull is compact because every retained canonical hyperbola parameter lies in a compact set bounded away from zero. There is no hidden s→±infinity producing rank degeneracy of the middle compact region.

The group's own index map for hyperbola is finite and smooth on the SPD interior. Other group's degenerate parabolic or infinite-hyperbola exceptional matrices are rank-one, hence just excluded. Remaining possible singular matrices in the SPD interior are the finitely many OTHER ellipse round centers Q0. At such Q0, this hyperbola group's own index is a fixed finite value s0, and no ambiguous other lift changes it. For every B, all chosen hits remain at their own exact macro s throughout the band redesign, so the own scalar marginal of eta_B has density precisely the expected normalized total local count, bounded pointwise by C w(s)^(1/5) from (2), a uniformly bounded integrable function. Its weak limit cannot have an atom at s0 (integral over small neighboring intervals is uniformly small). More explicitly the own scalar graph coordinate is continuous on compact X, so its pushforward weak convergence holds; bounded marginal densities imply the limit is AC. Thus eta gives zero mass over every other ellipse round matrix, even if original middle hits or their graph lifts approached it with varying s. The group-specific own indices are always the indicated scalar macro coordinates. If there is no such round matrix in its finite sum range it is trivially unused. Consequently eta is concentrated on regular SPD, as claimed in Result (B). Its middle mass need not be area-AC; the preceding argument only forbids those finitely many singular physical points and boundary mass.

## Dependencies and precise limitations

- c4_weak_strict_contact_local_pressure_final and c4_contact_threshold_absolute_continuity_final: true allowable intervals, preferred-endpoint compatibility for distinct generic contacts, opposite wrong-rank-one inward ray (extended above explicitly to coalescent support);
- c4_continuous_weak_pressure_lower_final and c4_open_compatibility_sharing_dichotomy_final: compact graph local pressure and individual optimum finite-block supply limits, count upper by independent preferred signs;
- exact homogeneous guard-window Poisson intensity and ordinary renewal constant from previous conic renewal packets.

The probability proof is entirely within the local pressure processes; it does not take actual correlated finite-stock mark independence for granted. For opposite-sign groups the original scalar positions/shape bands ARE mark-dependent, and only the forced disjoint-subblock lower bound and independently initialized new band coordinates are used. The one-sign shape-area absolute continuity and mixed-sign regular-SPD-only attainment are strictly distinguished. Neither implies full multi-group optimizer absolute continuity or interiority at its possibly smaller sharing cost.

## Exact native control

Standard-library Fraction checker uses scalar unmarked hit cover BEFORE thresholds in 420 interval stocks, 767 initially uncovered requests corrected, 3,240 small-coordinate counting bounds, 12,236 actual disjoint-unit-subblock forcing checks and exact final coverage checks. It also enumerates exact true plus/minus marked cover optima in 120 finite colored stocks (789 memoized states), redesigns 550 true endpoint-band hits while leaving middle hits unchanged and checks 830 forced-low subblock count inequalities. Total actual post-redesign interval coverage checks 13,824. Finally 2,000 exact rational probability-integral/quantile inequalities for atomic threshold distributions test H(T) stochastic domination (using sixth-power CDF levels and exact polynomial integral). Replay python check.py -> MATCH 420 767 3240 13824 12236 120 789 550 830 2000. These finite controls do not replace the analytical Mecke bound, uniform tiny-coordinate estimates, AC weak limit and compact true wrong-endpoint proof above.
