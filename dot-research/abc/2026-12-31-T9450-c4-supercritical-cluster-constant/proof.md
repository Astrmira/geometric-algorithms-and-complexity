# Exact supercritical circular palette constant: a saturated Voronoi cluster process

## Theorem

Let T=R/Z. Let f be a probability density continuous off a finite nonempty set S⊂T. Fix γ∈(1/3,1). On each one-sided neighborhood of a point in S suppose either

    f(x_j ± t) ~ c_j t^(−γ), c_j>0,

or f(x_j ± t)=o(t^(−γ)), as t↓0. Index the first, dominant branches by j=1,...,J, with J≥1; a point can have two such branches. Thus bounded sides or weaker power singularities are allowed in the second group. There are no other singularities. For n iid physical circular points, let E_n be the strict free SPD pair palette and ν_n its maximum disjoint-window packing. Put

    α=(1+3γ)/(1+2γ),
    F(s)=Σ_j c_j^(1/γ) f(s−x_j)^3.

There exists a universal 0<J_γ<∞ with

    E E_n / n^α → J_γ ∫_T F(s)^[γ/(1+2γ)] ds,
    E_n/n^α → the same constant in probability,
    E[(E_n/n^α)^q] → that constant to power q for every fixed real q>0.

The same holds for ν_n. For one dominant branch this simplifies to

    J_γ c^(1/(1+2γ)) ∫_T f(s)^[3γ/(1+2γ)] ds.

The universal constant is specified here by a stationary, locally finite *cluster* repertoire on the line, not by an assumed independent interval process. It has the following exact definition and quantitative finite-length bracket.

Take a Poisson environment on u>0, a,b>0 with intensity 4 du da db. Independently for each environment atom (u,a,b) take a homogeneous line Poisson process of intensity λ=u^(−γ) and its ordinary open Voronoi intervals V_p around its real points p. Emit all intervals

    V_p + (−a,b)

from this atom. Let j_L(γ) be the expected maximum disjoint packing of all emitted intervals wholly contained in [0,L]. Then

    j_L(γ)/L ≤ J_γ ≤ [j_L(γ)+1]/L        for every L>0.

Finite environment and spatial truncations converge with explicit expectation estimates in §1; the bracket gives a controlled calculation of J_γ in principle, although no closed elementary renewal formula is asserted.

The universal constants themselves have a sharp critical crossover:

    J_γ ~ c_* [2/(3γ−1)]^[1/(2+1/γ)] as γ↓1/3,
    c_*=[15^(1/5)Γ(6/5)]^(−1).

Moreover J_γ extends continuously to γ=1 as a finite strictly positive number, defined by the same packing model at γ=1 (only the mathematical cluster model; a probability density x^(−1) is not allowed in the main theorem). These features distinguish the upper-power regime's physical saturated clusters from the unsaturated simple Poisson law at and below criticality.

No unrestricted noncircular model, arbitrary singular measure, or exact closed form of J_γ away from the endpoints is claimed.

## 1. The universal cluster model and its packing rate

For the stated marked Poisson environment and independent line Poisson processes, the family is countably enumerable by finite parameter boxes, so all components can be generated independently in the ordinary product construction. For any bounded start-length rectangle [0,L]×[0,B], only a,b≤B can contribute. For a line Poisson component of intensity λ, a contributing site's two true half-gaps must both be ≤B and its coordinate is in [0,L+2B]. The expected count is at most C_(L,B) min(λ,λ³): the trivial selected-site mean is O(λ), and one-point Mecke with two required neighboring points in disjoint sides gives O(λ³). Thus, integrating u,

    E[total local emitted count] ≤ C_(L,B) ∫_0^∞ min(u^(−γ),u^(−3γ))du < ∞

precisely for 1/3<γ<1. The process is locally finite in the start-length plane almost surely. The same argument bounds mean omitted local count from u<ε and u>R by

    C_(L,B,γ) [ε^(1−γ)+R^(1−3γ)],   0<ε<1<R.

For fixed L, only marks a+b≤L and near points and their required neighbors in a bounded coordinate interval O(L) matter to the contained-arc packing. On ε≤u≤R there are finitely many environment atoms almost surely, and their relevant line point counts are finite Poisson counts with bounded mean. Truncating this finite Poisson environment and the local Poisson point counts has arbitrarily small expectation error by their explicit Poisson tails. Conditional on these counts, the finite-dimensional position/mark integrals can be evaluated by arbitrarily fine deterministic integration: bounded densities and the finitely many endpoint-order equality hyperplanes (for the local Voronoi configurations) give almost-everywhere continuity of the finite packing function. This, together with the above u-tail and the bracket below, is a controlled approximation prescription for computable γ; it is not an empirical simulation assumption.

Translation of every attached near Poisson process leaves the joint law unchanged conditional on the environment, so the interval family is stationary in line coordinate. For adjacent blocks [0,L], [L,L+T], combine contained-interval packings to get a lower bound; an optimal full-block packing uses at most one more interval crossing their common boundary, since open disjoint arcs cannot share that interior point. Thus

    j_(L+T) ≥ j_L+j_T,     j_(L+T) ≤ j_L+j_T+1.

Partition a growing block into fixed-length L blocks and a remainder of length≤L. Stationarity makes every expected full-block optimum j_L; remainder expectation ≤j_L by inclusion of intervals. Hence liminf of j_T/T as T→∞ is ≥j_L/L and limsup ≤(j_L+1)/L for every L. They are finite by taking L=1, and the difference is at most 1/L for arbitrary L, proving existence of J_γ and the displayed bracket. Positivity follows from j_1>0: with positive probability an environment atom has u∈[1,2] and a,b∈(0,1/8), and its near component has three points in (1/3,2/3). The middle point between the three has actual neighbors in that interval (possibly closer ones), so some emitted arc lies wholly in [0,1]. This gives positive expected packing.

If the environment intensity is instead 4F du da db for F≥0, call its expected full-block packing j_L(γ,F). F=0 gives zero. For F>0 scale line and mark coordinates by r=F^[1/(2+1/γ)] and transform u'=r^(1/γ)u. The new near line rate is u^(−γ)/r=(u')^(−γ); the environment coefficient becomes F r^(−2−1/γ)=1. Thus j_L(γ,F)=j_(rL)(γ,1), and its packing rate is exactly

    J_γ F^[γ/(1+2γ)].

Continuity of j_L in F≥0 follows by first restricting u to [ε,R], where the environment atom number is finite Poisson with mean proportional to F and fixed conditional marks; the above mean omitted count bound, multiplied by F, gives uniform approximation on bounded F intervals. Conditional count moments give expectation continuity of the truncated finite model. Also monotone superposition gives j_L(γ,F)≤j_L(γ,F_max) for F bounded by F_max. These facts will permit the global spatial integral.

## 2. Physical scaling and the dominant far-site Poisson process

Poissonize circular stock at intensity n f(x)dx. Write

    h=n^(−α), M=1/h=n^α, z=(nh)^(1/γ)=n^(−1/(1+2γ)).

Then h≪z≪1, nh→0, and

    n³h² z=1,    n h z^(−γ)=1,    (z/h)(nh)^3=1.

The exact physical circular interval representation is unchanged: the nonadjacent pair {x,y} has open arc V_x+V_y mod1 with anchor x+y. If its endpoints' actual left/right half-gaps divided by h are (a,b),(c,d), then its start is x+y−h(a+c) and its scaled length a+b+c+d. Adjacent pairs are free; ν≤E≤ν+1 and inclusion monotonicity hold. Fix bounded start-length rectangle [0,L]×[0,B].

Take a compact K⊂T\(S+S) of allowed angular base starts s_0. Choose small fixed near radius η around S, much smaller than the distance of K from S+S, and such that distinct near neighborhoods disjoint. For each dominant branch j, one-sided band ε≤t/z≤R with fixed 0<ε<1<R corresponds to potential far sites y in the opposite band about s_0−x_j:

    y=s_0−(x_j ± z u) mod1,   u∈[ε,R].

This is the far site's unshifted center coordinate; a possible near partner will then be within O(h) of x_* = s_0−y. Distinct such far bands for different branches are macro-separated or, for two sides of one point, separated by at least 2ε z≫h. All bands lie at fixed positive distance from S uniformly over s_0∈K.

A far site is eligible if both its true scaled half-gaps (a,b) are in [0,B]². The one-point Mecke and first-gap formula with far positional coordinate u gives marked intensity integral

    4 n³h² z f(y) f(y−2ha) f(y+2hb)
      exp(−n∫_(y−2ha)^(y+2hb) f(v)dv) du da db.

By n³h²z=1, nh→0, and continuity away S, this tends uniformly on the bounded parameter box, as s_0(n)→s_*∈K, to

    4 f(s_*−x_j)^3 du da db.

The far-site marked process converges to the Poisson process with this intensity; we justify actual selected-site overlaps instead of assuming it. For each fixed factorial order r, take r distinct selected far sites with marked test rectangles. Make a graph connecting selected sites at circular distance≤4Bh, and group its connected components. Separated singleton components have disjoint gap-neighbor neighborhoods and the preceding Mecke densities factor. Temporarily ignoring separation in their domain introduces only O(h/z) positional fraction by bounded location densities on [ε,R] intervals (uniform absolute bound after the normalization), so the matching part tends to the product of the limiting integrals. If a component has k≥2 selected sites, all lie in a block of length O_r(Bh). Its extreme left and right selected sites require distinct exterior actual neighbors within 2Bh of those extremes, neither any of the other selected sites in the component nor a selected site outside it. Conditional on selected sites in all components, the requisite neighbor neighborhoods from different components are disjoint (each selected gap neighborhood has radius 2Bh and different components separated by >4Bh); within a component the two exterior intervals are disjoint. Their probability is O((nh)^2) since all far densities are bounded. The selected positional volume for the component is at most C z h^(k−1): choose first site in its band of length O(z), all others within O_r(h). Including selected intensities n^k, the component contribution is

    O(n^k z h^(k−1) (nh)^2)=O((nh)^(k−1)).

Singleton components give O(1) by the same estimate. Thus any component with k≥2 vanishes, and all mixed factorial moments for disjoint test rectangles converge to the Poisson ones. Ordinary Poisson factorial-moment determination, with higher moments giving UI of lower moments, yields joint count and local marked process convergence, as in the uniform-circle theorem. There are finitely many component patterns for each r. Wrap is handled by local lifts; different branch bands have no connecting components for sufficiently large n. The far processes on distinct bands (including their O(h) neighbor enlargements) are independent by Poisson disjointness; equivalently the combined factorial argument gives independent limits.

We can delete every eligible far site at circular distance ≤C_0 h from another eligible far site (C_0 depending on L,B). The expected number removed is O(nh): each such selected pair needs two exterior actual neighbors in its joined O(h) block, and selected positional volume O(z h), giving O(n² z h (nh)^2)=O(nh), using n³h²z=1. The bound holds for any fixed C_0. Thus this removal leaves the marked Poisson limit unchanged; the first and second moments of the retained count are bounded by those of the original far-site count just proved. It ensures the near partner neighborhoods used next are disjoint.

## 3. Conditional attachment of independent near local geometries

For each retained far site y in branch j, with parameter (u,a,b), set x_*=s_0−y, so its angular distance to x_j on the correct side is z u. A near coordinate p in the local lift x=x_*+hp corresponds to the exact pair start p−a−c and width a+b+c+d. Thus its emitted physical interval, in scaled local coordinates centered at s_0, is V_p+(−a,b), using the actual near scaled Voronoi interval. For a contribution to the fixed rectangle it is enough to know the near stock in a deterministic O_(L,B)(h) neighborhood around x_*: every contributing p lies in [0,L+2B], and both true nearest neighbors must be within 2B in scaled units. Missing one of these neighbors within the prescribed block prevents any qualifying interval. We can use scaled domain [−2B,L+4B] with harmless slight enlargement.

Condition on all far-region Poisson stock used for the eligibility marks and the deletion. The attached near neighborhoods are disjoint from that region (target s_0 away S+S), and from one another because retained y are >C_0 h apart and x_*=s_0−y is an isometry. Their remaining Poisson stocks are therefore conditionally independent, with intensity n h f(x_*+h p) in coordinate p. On the compact u∈[ε,R], for all p in the fixed scaled block, the branch asymptotic gives

    n h f(x_*+hp) → c_j u^(−γ)

uniformly, since h/z→0 and n h z^(−γ)=1. The conditional restriction converges in total variation to the homogeneous line Poisson restriction of this rate, via Poisson superposition coupling and the integrated intensity difference. No small-gap or independence approximation within the near component is made: its full local Voronoi geometry is retained.

The conditional emission law depends continuously on (u,a,b) in the bounded parameter box in the limiting model. To check this for rectangular count tests, couple line Poisson restrictions as rates vary continuously; at fixed rate, perturb marks a,b. Finite actual point positions have continuous joint density; no emitted window endpoint or length equals a prescribed rectangular boundary almost surely, since these coordinates are nonconstant affine functions of nearby continuous site positions (far mark constants fixed). Thus the emission counts are locally unchanged under sufficiently small mark perturbations almost surely. The same endpoint-order argument applies to bounded continuous tests on the finite marked point process. Combining conditional independence, uniform total-variation intensity convergence, this continuity and the convergence of the far process in §2 proves convergence of the truncated local family to the independent attached cluster process from those compact u-bands. For example take the conditional product of the bounded continuous individual Laplace functionals and average over the convergent finite far marked configuration; the uniform error is bounded by the number of retained far sites times the vanishing total-variation error, whose expectation tends to zero.

The near-far windows are genuine nonadjacent requests because the endpoints are at fixed positive separation and both have actual neighboring witnesses on both sides within O(h). The removed close far sites could have yielded additional intervals, but each's possible near block has bounded expected number of points for fixed ε,R; conditioned on removed far information, the mean lost interval count is O(1) per removed site, hence o(1) in total by §2. The retained local total count has bounded second moment: conditional on its far configuration it is dominated by the sum of the independent near block Poisson counts of uniformly bounded means, so its conditional second moment is ≤C [#far+(#far)^2]. These moments are bounded by §2.

## 4. Control of all omitted physical windows and convergence on full u∈(0,∞)

Uniformly over s_0∈K, any pair arc in the local rectangle with an endpoint within η of S has the other endpoint at fixed positive distance from S, and the other endpoint lies within an O(h) neighborhood of s_0 minus the near endpoint (because the start offset is O(h)). Condition now on all near region d(x,S)<2η; near eligibility is determined internally. For an eligible near site with marks≤B, the conditional expected number of eligible far partners is at most C(nh)^3: a far selected site in length O(h), its intensity n f bounded by O(n), and two further side-neighbor events each have probability O(nh), with disjoint local intervals. This bound is uniform and needs no independence between different near sites.

All branch densities obey f≤C t^(−γ) near S. The expected count of *all* sites on t≤ε z is at most C n(ε z)^(1−γ)=C (z/h) ε^(1−γ). For t≥R z up to η, local density is bounded by C t^(−γ) in both h-neighborhood sides, since z≫h. True near eligibility has one-point Mecke expectation bounded by C n³h²∫_(Rz)^η t^(−3γ)dt≤C n³h² (R z)^(1−3γ)=C(z/h)R^(1−3γ), using the scaling identities. On a branch with f=o(t^(−γ)), the expected total sites in ε z≤t≤R z is o(n z^(1−γ))=o(z/h), uniform for fixed ε,R, by the relative upper o(1) on the shrinking band. Thus multiplying these bounds by the far conditional mean C(nh)^3 and using (z/h)(nh)^3=1 yields

    E[discarded local near-far arc count]
      ≤ C [ε^(1−γ)+R^(1−3γ)] + o(1).

Here membership of near omitted bands can be checked from the near region. The precise truncated retained process from §3 used far-band rather than near-band membership. If an actual near partner has t/z in [ε,R] but its far site's u lies just outside, or vice versa, their difference in parameter is O(h/z) because a local arc has anchor shift O(h). The small boundary strips at ε,R have expected near eligible count O_{ε,R}(z/h · h/z)=O_{ε,R}(1) by either all-site mass bound or local triple bound; multiplied by (nh)^3 this is o(1). In fact for the upper omitted estimate one may count all sites with t≤2ε z or t≥Rz/2 for large n, absorbing a fixed factor. Either form gives the stated limiting control. Similarly the fixed near region outside all asymptotic branch neighborhoods is bounded and its near-count contribution O(n³h²) is negligible after far multiplication.

Pairs with both endpoints outside the near radius η are uniformly bounded-density. For separated sites farther than 4Bh, two-point Mecke and actual four exterior-neighbor witnesses give O(n² h (nh)^4)=O(n^6h^5)=o(1) expected local count, since α>6/5. For close sites, two exterior distinct witnesses suffice for the upper bound; the positional sum and difference constraints each have width O(h), giving joint positional volume O(h²) by the degree-two torus map (x,y)↦(x−y,x+y). Hence their expected count is O(n² h²(nh)^2)=O((nh)^4)=o(1). All these estimates are uniform on K.

Take n→∞ with ε,R fixed, then ε↓0 and R↑∞. The limiting cluster model's omitted local mean count obeys the same tail bound of §1, since for λ=c_j u^(−γ) the site count is O(min(λ,λ³)) and each branch has finite coefficient 4 f(s_*−x_j)^3. Therefore the full local point process converges and the expected optimal contained-arc packing converges: truncated retained processes have bounded count second moments and limiting almost sure endpoint-order continuity; both physical and limiting omitted tails change packing by at most their arc count. For endpoint-order continuity in the limit with multiple local components, within one component adjacent Voronoi boundaries agree but expansion by a+b>0 makes the adjacent emitted arcs strictly overlap; different nonadjacent emitted start/end equality would be a nontrivial affine equality of continuous near PPP positions and independent environment mark constants, hence probability zero. Distinct components are independent conditional on means and marks; their endpoints and fixed block-boundary equalities have continuous distributions, so no a.s. ambiguity. The count is finite on the fixed rectangle.

The full limiting environment from dominant branch j has intensity 4 f(s_*−x_j)^3 du da db and near rate c_j u^(−γ). Substitute u'=u/c_j^(1/γ) to normalize its near rate to (u')^(−γ); the transformed environment coefficient is multiplied by c_j^(1/γ). Independent superposition of the branch environments then gives precisely the universal model of §1 with coefficient F(s_*)=Σ_j c_j^(1/γ) f(s_*−x_j)^3. We have thus proved for every fixed L:

    E Z_(n,L)(s_0) → j_L(γ,F(s_0))

uniformly over K, where Z is actual contained-arc packing in the block of angular length Lh. Uniformity follows by the preceding estimates for every convergent sequence s_0(n) in K and continuity of F and j_L there. This conclusion is not a simple Poisson interval limit: a single far eligible site emits the whole local near Voronoi family, which can contain many overlapping and disjoint intervals, with correlations retained.

## 5. Vanishing leading packing contribution near S+S

We prove that expected disjoint packing with anchor in T_δ, the union of radius Cδ neighborhoods of the finite S+S, is o(M) in the iterated limit n→∞ then δ→0. This excludes possible leading mass at degenerate sum targets where the local proof did not apply.

For dyadic scale H, any disjoint arcs of width in [H,2H) with anchors in T_δ number at most C(δ/H+1) by the length of its O(H) enlargement. All pair endpoints then have true neighbors at distance≤4H. Since any circular interval of length H has f-mass O(H^(1−γ)), the expected quadratic stock envelope on the event of a gap≤n^(−D) is bounded by C(n⁴+n³+n²)n^(−D(1−γ)) via Mecke, as in the critical theorem. Choose fixed D>6/(1−γ). This tends to zero, and on its complement only O(log n) dyadic scales H≥n^(-D)/2 are needed. Thus we may use the same finite fine-scale shell summation as the earlier upper-power exact-order theorem, strengthened to a small-target tail. We give the details so no hidden stationarity or uniformity near singularities is assumed.

Classify angular H-cells by shell z_s≈2^(-i) about the nearest point of S, z_s≥H, with the innermost shell including a bounded number of cells per singular point. Let B_(z_s) count cells containing a point whose true two adjacent gaps are ≤4H. Every such cell has a local enlarged O(H) block of at least three points. Its Poisson mean is ≤C n H z_s^(−γ), using f≤C d(x,S)^(−γ) near S and the elementary integral bound at z_s≈H. The enlarged-block event has probability≤C min(1,(nH z_s^(−γ))³). There are O(z_s/H) cells per shell, and enlarged blocks can be split into a bounded number of colors of disjoint blocks. Consequently with

    b(z_s)=(z_s/H) min(1,(nH z_s^(−γ))³),

the independent-Bernoulli moments and Minkowski give ||B_(z_s)||_2≤C(1+b(z_s)).

If both endpoints of a packed arc are within ε_0 of S, its largest cell shell obeys z_s≤Cε_0 for all fine H<h and sufficiently large n. Its anchor is within O(z_s) of S+S, and one pair of endpoint H-cells produces only O(1) anchor cells. Because every assigned-width arc has length≥H and contains its anchor, at most O(1) disjoint such arcs can have anchors in any single H-cell. Thus the disjoint count at largest shell z_s is at most

    C min(z_s/H, B_(z_s) Σ_(w≤z_s) B_w).

For coarse H≥h all near-near arcs have anchors within 2ε_0 of S+S, giving total dyadic disjoint count O(ε_0 M+log n).

For fine H<h put z_H=(nH)^(1/γ). If z_H<H, then all b(z_s)≤C, since γ>1/3 and the largest unsaturated innermost value is n³ H^(3−3γ)≤1. The total expected shell sum in this range is O((log n)^3). If z_H≥H, its maximal shell weight b_max=z_H/H≤n, and

    b(z_s)=z_s/H for z_s≤z_H,
    b(z_s)=n³ H² z_s^(1−3γ) for z_s≥z_H.

Their sum is O_γ(b_max) by geometric decay on either side. Cauchy–Schwarz of the above shell product gives a main bound C b(z_s)b_max and mixed/additive terms at most C n(1+log n). Summed over all truncated scale-shell indices the latter are o(M). Saturated shells z_s≤z_H sum by support to O(z_H/H)≤O(n) per scale, also o(M) total. For remaining shells use

    b(z_s)b_max = n^(3+1/γ) H^(1+1/γ) z_s^(−(3γ−1)).

Since α(2+1/γ)=3+1/γ, at H=h,z_s=1 this is M. Write H≈h 2^(−k), z_s≈2^(−i). The normalized fine-scale near-near bound is at most the tail over i≥I(ε_0)→∞ of the double series

    Σ_(k≥0,i≥0) min(2^(k−i), 2^(−(1+1/γ)k+(3γ−1)i)).

This series is absolutely convergent: for each k the terms increase geometrically to the meeting index i_*=((2+1/γ)/(3γ))k and decrease geometrically thereafter, for total O_γ(2^(k−i_*)). The coefficient i_*/k>1 since 1+2γ−3γ²=(1−γ)(1+3γ)>0. Bounded integer-rounding or scale-convention offsets do not affect convergence. The omitted tail therefore tends to zero with ε_0. Including coarse widths gives a normalized limsup ω(ε_0)→0 for **all** packed arcs whose both endpoints are near S.

It remains to count target-anchored arcs with one endpoint y at distance≥ε_0 from S. Coarse H≥h contribute O(δ M+log n) by support. At fine H<h we need a bound on the expected number of genuine H-eligible sites, not just occupied cells. It is

    μ_H≤C n z_H^(1−γ) = C n^(1/γ) H^(1/γ−1).

Proof: if z_H≥H count all sites at distance≤C z_H by the density integral, and use the genuine two-neighbor Mecke estimate C n³H²∫_(C z_H)^1 t^(−3γ)dt≤C n³H² z_H^(1−3γ)=C n z_H^(1−γ) outside that region. Finite branches do not change constants. If z_H<H then the innermost O(H) blocks have mean O(λ_H), λ_H=n H^(1−γ)≤1. Their true eligible-site count is bounded by N_block 1{N_block≥3}, giving expectation O(λ_H³). The region at distance≥C H also has Mecke bound O(n³H² H^(1−3γ))=O(λ_H³). Since 3>1/γ and λ_H≤1, λ_H³≤λ_H^(1/γ)=n z_H^(1−γ). This proves the site bound in all fine widths, including very sparse scales. A bounded-density outer portion is included in the displayed integral comparison.

For a pair with one such macro endpoint y and separation >8H, two-point Mecke factors the disjoint eligibility neighborhoods. For any fixed x, y must lie in T_δ−x, of length O(δ); its selected intensity times two witness probabilities is bounded by C_(ε_0) n³H² uniformly since H≪ε_0. Integration over arbitrary x of its selected intensity times eligibility probability is precisely μ_H. Therefore expected number of these target pairs ≤C_(ε_0) δ n³H² μ_H. For selected endpoints at distance≤8H both are macro-away from S, and two exterior distinct neighbor witnesses are necessary; the expected count, even without target restriction, is O_(ε_0)(n⁴ H³). Sum fine scales: n³H² μ_H≤C n^(3+1/γ) H^(1+1/γ)=C M(H/h)^(1+1/γ), and n⁴ h³=o(M) since nh→0. Thus their normalized expected packing has limsup O_(ε_0)(δ). All comparisons concern actual disjoint stock arcs, not independent window estimates.

Combining near-near and one-macro cases gives limsup_n of target-anchored optimum expectation divided by M at most ω(ε_0)+C_(ε_0)δ. First let δ→0, then ε_0→0. This completes the vanishing singular-target control.

## 6. From local rate to exact full mean and all moment limits

For fixed L partition the scaled circle of length M into full blocks of length L and a remainder. The union of contained-arc packings gives a global disjoint packing. Conversely any optimum loses at most the number of cuts arcs not contained in one block, since each such disjoint arc has some cut in its interior. Choose good blocks with base at distance≥δ from S+S. Uniform local convergence on this compact and Riemann sums show their normalized expected packing sum tends to

    (1/L) ∫_{d(s,S+S)≥δ} j_L(γ,F(s)) ds.

Bad contained-block packings form a disjoint union with all anchors within 2δ of S+S, giving normalized expected upper error tending to zero as δ→0 by §5. The possible remainder away S+S has uniformly bounded expected contained count/packing from local estimates; otherwise include it in the tail. Therefore the normalized global Poisson mean liminf is at least this integral, and limsup at most the integral plus 1/L and a term tending to zero with δ, for each fixed L.

On the compact d≥δ take L→∞ using the scaling rate in §1, with domination by j_L(γ,F_max)/L, uniformly bounded for L≥1 by the block bracket and stationarity. Then let δ→0. The integral of F^[γ/(1+2γ)] is finite, since its power is ≤C Σ_j f(s−x_j)^[3γ/(1+2γ)], with 3γ/(1+2γ)<1; it is positive because a dominant branch exists and f has positive integral. This gives the claimed exact mean constant for Poissonized stock; E differs from ν by ≤1.

Couple Poisson counts of means (1±a)n for fixed 0<a<1 to fixed iid n through a common iid sequence. Inclusion monotonicity and the deterministic quadratic stock envelope make the Poisson tail errors exponentially negligible. The normalizations differ by (1±a)^α; sending a↓0 proves the fixed-n mean. The distribution-free physical self-bounding theorem Var(ν_n)≤18n Eν_n and fixed moment comparison E[E_n^p]≍(E E_n)^p imply relative concentration because n^α≫n, and uniform integrability for every normalized q-th power using a fixed p>q. These yield all probability and moment statements.

## 7. Exact intensity diagnostic and critical limit of the universal constants

Although the standard cluster interval process is not simple Poisson, its first intensity measure can be computed explicitly. Let p=3−1/γ∈(0,2). For a line Poisson component of rate λ=u^(−γ), the actual site density with its left/right half-gaps c,d is 4 λ³ exp[−2λ(c+d)] dx dc dd. Multiply the far environment 4 du da db. For the actual emitted interval start s=x−a−c the change dx=ds preserves length measure. By Tonelli, integrating u gives

    ∫_0^∞ u^(−3γ) exp(−2(c+d)u^(−γ)) du
      = Γ(p) / [γ (2(c+d))^p].

Integrate over r=c+d and the far total a+b=ℓ−r. The two mark-pair sum densities are r and ℓ−r. Thus the exact first moment intensity of emitted intervals of length ℓ is

    Λ_1(ds,dℓ) = K_γ' ℓ^(1/γ) ds dℓ,
    K_γ' = 16 Γ(p) / [γ 2^p (2−p)(3−p)].

Indeed ∫_0^ℓ r^(1−p)(ℓ−r)dr=ℓ^(3−p)/[(2−p)(3−p)], and 3−p=1/γ. This also gives an explicit contained-arc count mean K_γ' L^(2+1/γ)/[(1+1/γ)(2+1/γ)]. This diagnostic alone is **not** the packing rate because emitted intervals share component geometry.

Now let γ↓1/3, and set θ_γ=(3γ−1)/2 and r_γ=θ_γ^[−1/(2+1/γ)]. Scaling the standard model's line and marks by r_γ and u by r_γ^(1/γ) gives the same near λ(u)=u^(−γ) and environment rate 4θ_γ du da db. Its packing rate per scaled unit length is J_γ/r_γ. By the exact first intensity just computed, θ_γ K_γ'→4/3 using θ_γ=γ p/2 and p Γ(p)→1. The length power tends to 3; on each fixed bounded length rectangle this intensity converges in L¹ to (4/3)ℓ³ ds dℓ. We show the actual rescaled interval process becomes the simple Poisson limit, not just its mean.

For the bounded rectangle, environment components with u≤1 have total expected local count ≤C θ_γ∫_0^1 u^(−γ)du=o(1) uniformly near γ=1/3. In the rest u≥1, each attached near process rate λ≤1. If it emits at least two distinct eligible near intervals in the rectangle, both selected sites lie in a fixed bounded coordinate interval with their necessary neighbor witnesses, requiring at least four distinct actual points there by the extreme-neighbor argument. Dominate its second factorial moment by E[N² 1{N≥4}]=O(λ⁴), uniformly for λ≤1 and fixed rectangle. Integrating λ⁴ over u≥1 gives 1/(4γ−1), bounded near 1/3; the environment coefficient is θ_γ, so the total expected within-component multi-emission second factorial count tends to zero.

For finitely many disjoint rectangle tests, the marked Poisson environment generating functional is

    exp(4θ_γ ∫ [E Π_r v_r^(W_r)−1] du da db),   v_r∈[0,1],

where (W_r) are counts from one attached component, and only marks a,b≤B contribute. This formula holds by finite u restrictions followed by limit, since absolute integrand is bounded by the integrable mean local count. Expand the integrand into Σ_r(v_r−1) E W_r plus error O(E[W(W−1)]). For u≥1 the error integral tends to zero by the estimate just proved; the u≤1 contribution is negligible even in first mean. Therefore the PGFs converge to those of independent Poisson counts with the limiting intensity (4/3)ℓ³ ds dℓ. The retained local second moments are bounded: Poisson environment factorial expansion gives total within-component second factorial contribution plus squared aggregate mean; both bounded. The omitted u≤1 first mean tends to zero. Consequently the actual rescaled local contained-packing expectation tends to the uniform Poisson interval model's j_L for every fixed L, by endpoint-order continuity and uniform integrability exactly as in §4.

Finally the same 1/L packing-rate bracket applies to every rescaled stationary model, so take γ↓1/3 at fixed L, then L→∞, using the uniform renewal constant c_* for intensity (4/3)ℓ³. This proves J_γ/r_γ→c_* and the asserted exact crossover.

## 8. Continuity of J_γ up to γ=1

Define the same cluster model at γ=1 with environment unchanged. Its first local arc count moment may be infinite, so it would be wrong to apply the preceding local-count integrability assumption there. But almost sure local finiteness still holds: for u≤1 and bounded marks only finitely many environment atoms occur, each has finite λ (u>0); for u≥1 the integrated mean local count is finite by u^(−3). More importantly, for local **packing**, the mean contribution of all omitted components u<ε is bounded uniformly for every γ≤1 by

    4∫_0^ε du ∫_0^L ℓ (L/ℓ) dℓ = 4 ε L².

Here ℓ=a+b>0 is the far width; each interval in that component has length at least ℓ, hence any contained disjoint packing using only it has size at most L/ℓ, and if ℓ>L none occurs. The number of components is Poisson with marked density 4 du ℓ dℓ. A global optimum's intervals from removed components form disjoint subsets for each, so the sum of these upper bounds controls the change in optimum. For u>R the previous mean local count tail is uniform for γ in any [γ_0,1] with γ_0>1/3, bounded by C_L R^(1−3γ_0). Thus compact u-restriction approximates j_L(γ) uniformly on that parameter interval, including γ=1, by finite expected error. Restricted line rates u^(−γ) depend continuously on γ and are uniformly bounded on ε≤u≤R. Conditional finite Poisson restrictions converge in total variation, with uniform count moments on this compact; the expected packing is continuous. It follows that j_L(γ) is continuous on [γ_0,1]. The 1/L bracket from §1 holds also at γ=1 since we just proved finite expected block packing and stationarity; positivity argument unchanged. Consequently J_γ is the uniform limit as L→∞ of j_L(γ)/L on every [γ_0,1], so is continuous there and finite strictly positive at γ=1. This concerns the limiting cluster model only, not a density proportional to x^(−1).

## Dependencies and scope

- c4_palette_circle_rotation_final/proof.md: exact physical circular Voronoi-sum pair windows and cover-packing difference.
- c4_circle_power_singularity_phase_final/proof.md: previous power-order theorem and shell technique; the present result identifies an exact leading constant and cluster limit, not a new exponent claim.
- c4_uniform_circle_renewal_constant_final/proof.md: standard uniform local Poisson interval packing rate c_* used at the critical crossover.
- c4_circle_critical_multisingularity_constant_final/proof.md: critical unsaturated band and physical singular-target-tail mechanism; the saturated cluster law above is different.
- c4_circle_distribution_free_self_bounding_final/proof.md: fixed-stock variance and all-moment comparisons.

The new ingredients are the rare far-site process with independent *entire* saturated near Voronoi environments, its exact universal stationary packing-scale definition, physical sum-target tail bound, and the analytic critical crossover and γ→1 finite extension. No numerical value or elementary closed formula for J_γ at an interior γ is claimed.
