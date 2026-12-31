# C1: The same fixed smooth-curve law has maximal limsup, linear liminf, and full [0,1] coefficient spectrum

This supplements the singular maximal hard law of packet 78 and the entropy-sharp version of 82, and does not silently convert a sparse-scale theorem to all thresholds. In fact the *same* law can be constructed so sparse hard scales are necessarily followed by explicit linear-cost scales. The mechanism is actual general-position sphere-boundary compactness and tiny connected support cells, not an abstract missing-threshold argument.

## Statement

There exists one compact non-atomic law μ on the same type of embedded C∞ flat-height curve in the ordinary unit circular cylinder as in 78, with Hausdorff dimension and upper grid entropy dimension zero, identical horizontal-circle jets of all orders on the support, whose strong-net size satisfies

    limsup_{R→∞} H(μ,R)/(R ln R)=1,
    liminf_{R→∞} H(μ,R)/(R ln R)=0.

More precisely at an unbounded sequence R'_j it has an actual-support net of size at most 5R'_j (up to rounding). Along mass scales R→∞ the accumulation set of its normalized sizes is precisely the entire interval [0,1].

Almost surely on one iid sequence of actual labels, the all-prefix coefficient h_iid is 1 but there is a sequence of actual prefix/threshold pairs with N/k→∞ and τ_k≤(6+o(1))N/k. Even on a single sequence of selected prefix lengths N_j, varying k between its hard and linear thresholds realizes every accumulation coefficient in [0,1]. This illustrates a genuine multiscale oscillation, not a mixture of different laws. It does not assert all possible intermediate scale rates or close free all-threshold C1/C3.

## 1. Preserve true finite hard traces while making generation representatives generic

Use the entire nested rational cylindrical construction of 78, including 82's optional uniform tiny sibling-cluster bound for upper entropy dimension zero. At each finite stage the intended new witness balls and mapped child representatives already have all required strict signs (the exact normalized rational cylinder power formula and true vertical parent isolation from 78). The child angular/height windows and the flat sibling-span bound can all be satisfied with strict margins by shrinking scales and choosing provisional boxes strictly smaller than required. Hence each new representative has a nonempty open parameter neighborhood in the *actual unit circular cylinder* where every already selected and current finite witness keeps its signs, every point stays in its parent, and the finite distinct angular and height coordinate constraints can be maintained.

Choose final rational child representatives sequentially inside these sufficiently small neighborhoods in general position, keeping all those strict conditions. A finite cylinder chart is not locally contained in any plane or sphere: a plane's equation on E(t),v either has nonzero coefficient of v and determines at most one v for each t, or cuts the circular arc in at most two angular positions; a sphere has a quadratic v-power and determines at most two v for each fixed t. Likewise any line meets no open chart piece. Therefore excluding finitely many real lines, planes and spheres leaves a dense open choice in each neighborhood (rational stereographic circle coordinates and heights are dense there).

Inductively also avoid all lines through two earlier representatives, all planes determined by three earlier reps, and all spheres through four earlier reps (unique whenever noncoplanar). This yields no three collinear, no four coplanar, no five cospherical in that finite generation. General position is required at each generation's full current representative stock, not at the final infinite support, and need not mix arbitrary different levels. Tiny perturbations preserve all 78 hard tests, private vertical intervals, ancestry, and 82's cluster diameter bounds. A finite child's x/y pair continues to inherit its assigned local ellipse label regardless of its slight physical perturbation; exact strict signs, not equality to the prior coordinate formula, are what are preserved. Future boxes are shrunk around these final representatives. The already chosen physical witness balls need not be perturbed. Thus all prior conclusions remain valid on the final entire support.

## 2. Uniform normalized actual boundary compactness

For any finite current representative stock p_1,…,p_M with that GP, consider normalized actual sphere/plane powers

    F_{a,b,c}(x)=a|x|²−2b·x+c,
    a≥0, a²+|b|²=1, c∈R.                         (1)

Every actual open/closed finite-radius sphere boundary has a power of this form with a>0, and affine planes (a=0) are included as parameter limits. For each distinct five-element subset T of the current representatives,

    inf_{(1)} max_{p∈T}|F_{a,b,c}(p)| > 0.         (2)

If the infimum were zero, take a sequence with all five powers tending to zero. Since the five points are bounded and a,b are normalized, c is bounded by the power at any one fixed p. Pass to a convergent subsequence; the limit still has a²+|b|²=1. If a>0, vanishing at five distinct points forces a genuine common sphere (its squared radius must be positive as there are distinct zeros), contradicting no-five-cospherical. If a=0 the limit has |b|=1 and gives a genuine common plane containing five points, contradicting no-four-coplanar. Thus (2) holds including all very-large-radius/plane limiting directions. The finite minimum of (2) over five-subsets is a positive uniform margin ε_M. When M<5 the desired at-most-four conclusion is trivial and no such margin is needed.

Across the fixed compact physical cylinder chart, every normalized power has the same finite Lipschitz bound in x, since its derivative is 2a x−2b, independent of c. At this generation shrink **every** new child closed parameter rectangle further so its actual cylinder image contains its representative and all points in it satisfy

    |F(x)−F(p_i)| < ε_M/2                       (3)

for every normalized power (1), uniformly. This is possible by the Lipschitz bound; it preserves the finitely many old strict signs and all geometric/entropy/Whitney-flat construction constraints. These are actual continuous cylinder-image rectangles, hence connected (not merely sets of representative labels). Their future descendants remain inside them. If an actual finite ball boundary intersected five different such rectangles, its normalized power would vanish at a point in each; by (3) the five representative values would all have magnitude <ε_M/2, contrary to (2).

Consequently every ordinary actual ball has boundary meeting at most four depth-j closed child cylinder boxes at this generation. On any of the other boxes its real continuous power is nonzero everywhere, so connectedness makes it strictly constant in sign: the whole box is strictly inside the true ball or the whole box is strictly outside. This is a uniform statement over all ball centers/radii at that finite generation, no restriction to the selected hard witness family. It also works with arbitrary closed ball boundary convention. It is not a union-of-disjoint-attached-spheres approximation.

## 3. Exact linear scales of the fixed support law

Perform the above GP/shrinking step at every generation along the fixed-law construction. Let P_j be the number of depth-j address components, each of exact probability mass 1/P_j; each contains at least one actual final support point by compactness/infinite address continuation. By Section 2 any true ball can obtain partial traces from at most four such boxes (some of those may also be wholly inside or outside, but counting them as partial only enlarges the bound).

Choose **one actual final support point** from each of the P_j boxes. If a true ball of μ-mass ≥5/P_j were not hit by these representatives, it could not contain any full box (the actual selected point there would lie inside). Every positive-mass part would then come only from the at most four partially cut boxes; total mass ≤4/P_j<5/P_j, contradiction. Thus

    H(μ,R'_j) ≤ P_j=5R'_j,       R'_j=P_j/5.     (4)

This is an actual-support net, not the original finite-stage representatives which need not survive as limit points. Take j with P_j≥5; R'_j→∞.

On the same law, generation j's hard scale from 78 is R_j=P_{j−1}L_j, where m_j=P_j/P_{j−1} finite ellipse labels are placed per parent. As chosen there, the actual hard support-net requirement is ≥(1−ε_j)R_j ln L_j, with ln L_j/ln R_j→1. Also m_j≥(1−ε_j)L_j ln L_j since a finite stock must be at least its net size. Thus

    R'_j/R_j = m_j/(5 L_j) → ∞.                 (5)

So the hard and linear scales occur in that chronological ratio order in the *same generation*. The universal existing sharp finite 3D-ball profile and its measure transfer from 78 give upper leading coefficient≤1, while the hard scales give limsup 1 and (4) gives liminf 0. No inference of uniform all-scale hardness is possible from these nested sparse table constructions.

## 4. Every intermediate coefficient occurs in this same fixed probability

The support-net minimum H(μ,R) is nondecreasing as a function of R≥1 since the hitting requirement increases when the mass threshold falls. It is finite and integer valued, however it need not be continuous. Its normalized f(R)=H(μ,R)/(R ln R), for R>1, has no downward jumps: at a point the numerator's left/right limits are ordered, while the positive denominator is continuous.

For any target t∈(0,1), for all sufficiently large j on [R_j,R'_j] we have f(R_j)>t and f(R'_j)<t. Set u to the infimum of the points of this interval where f≤t. It is strictly above R_j, since H is nondecreasing and the denominator continuous. From below u, all values are >t and the left-limit is ≥t; by upper ordering of the numerator f(u)≥t. A sequence of points from the ≤t set tending to u from above (or u itself if present) gives f(u)≤t using the same nondecreasing numerator and continuous denominator. Hence f(u)=t. If one wishes to avoid endpoint conventions, arbitrarily approaching t would suffice for the accumulation result. The ratios u≥R_j→∞ give accumulation t. The endpoints are realized by the hard and linear subsequences; nonnegativity and the universal finite upper exclude any outside [0,1]. Thus the entire coefficient interval occurs as accumulation values for this **one law**, not merely as different mixture weights of 80/82.

## 5. Iid on the same actual label sample, including every intermediate coefficient

For any fixed depth j, its P_j disjoint actual address cells all have probability 1/P_j. SLLN implies each is eventually nonempty and its count lies between (1−η)N/P_j and (1+η)N/P_j for any fixed η>0. In particular choose η<1/4. At threshold k'_j(N)=ceil(6N/P_j)≤N for large j, any actual ball of at least k'_j labels must wholly contain one depth-j box: if it wholly contained none, at most four partial cells would contribute, and their combined sampled count ≤4(1+η)N/P_j≤5N/P_j<ceil(6N/P_j). Select one **actual sample label** in each box (not the finite-stage center). It hits all such heavy traces and has size ≤P_j. The conclusion holds for every sufficiently long N at that fixed j, simultaneously for those actual ranges. The inverse ratio N/k'_j(N) approaches P_j/6 as N→∞.

For a precise same-prefix oscillation, choose deterministic N_j increasing so fast that by a binomial Chernoff union bound all actual depth-j label counts are simultaneously within relative η_j→0 of N_j/P_j with failure probability≤2^{−j}, and additionally N_j/P_j→∞ (e.g. choose N_j≥P_j² and enlarge for the Chernoff event and rounding). On the probability-one eventual event use at this **same** prefix the hard threshold k^h_j=floor((1−η_j)N_j/R_j) and the linear threshold k^l_j=ceil(6N_j/P_j). The hard count preservation and original-slot projection of 78 give τ_{k^h_j}≥(1−o(1))R_j lnR_j with N_j/k^h_j=(1+o(1))R_j. The linear representative net above gives τ_{k^l_j}≤P_j and N_j/k^l_j=(1+o(1))P_j/6. In particular normalized sizes tend to one and zero respectively (universal sharp finite upper for the former), and k^h_j>k^l_j→∞ eventually by (5).

For fixed N_j, as k decreases from k^h_j to k^l_j, the finite minimum τ_k(P_{N_j}) is nondecreasing. Its normalized denominator (N_j/k) ln(2+N_j/k) increases between adjacent k by at most a factor 1+O(1/k), uniformly in these thresholds. This follows from the ratio k/(k−1) and the elementary logarithm ratio bound for the second factor. Hence a single downward crossing of any t∈(0,1) can miss t by at most O(1/k^l_j), since the numerator cannot decrease. The values at both ends flank every fixed t for all large j. Choosing a downward-crossing integer k_j between them (depending on the observed sample if desired) therefore yields normalized size tending exactly to t; all such ratios tend to infinity as they are ≥ the hard inverse ratio. No probabilistic union over targets t is needed: the same probability-one count event yields the crossing property deterministically for every t. The endpoints and universal upper give the full [0,1] accumulation interval also in this same chosen-prefix sequence. In particular the all-prefix iid leading limsup is maximal but it coexists with infinitely many explicit linear ratio scales.

## Scope

This additional GP tightening is compatible with the C∞ flat curve, zero Hausdorff/upper entropy dimensions, and the maximal measure + iid limsup already proved for the fixed law. It shows why the finite-query local hard tables, even when reused in every branch of a single probability, do not settle uniform all-mass-scale fixed-law hardness. It is neither a general theorem that every fixed hard law has linear liminf, nor a proof of impossibility for the original all-scale C1/C3. A law that is uniformly full-log at every large inverse ratio would need to defeat this explicit sparse-hierarchy gap mechanism, e.g. by genuine nonlocal cross-scale traces or a radically different organization.

## Independent real normalized-boundary control

check.js sequentially chooses ten distinct rational actual cylinder points, verifies all real 4-point plane determinants and all 5-point lifted sphere determinants, obtains an explicit conservative rational normalized margin from the minimum nonzero determinant and inverse cofactor bounds, and evaluates every true circumsphere of four points, every true plane of three points, and independent ordinary balls. It computes normalized possible-cut counts and true noncut corner signs on tiny real cylinder parameter boxes, plus the five-possible-cell implies one full-hit certificate. The compactness argument proves the uniform boundary property for all queries; the finite control is independently replayable physics, not a finite substitute for that theorem. Exact replay: {"assertions":3354,"gpPoints":10,"planeDeterminants":210,"sphereDeterminants":252,"trueCircumsphereTests":210,"truePlaneTests":120,"otherBalls":80,"possibleCutChecks":4100,"maxPossibleCuts":4,"actualCornerSignChecks":1844,"strictFullHitControls":307}.
