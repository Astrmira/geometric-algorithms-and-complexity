# C1/C2: A second sharp metric budget, lower grid entropy dimension, for analytic separated physical balls

This is a companion to packet 80's non-atomic zero-lower-local-dimension mass budget. Neither budget dominates the other: we exhibit measures for which either is strictly stronger. The result holds on the actual regular analytic separated-ball charts of 79 (e.g. analytic generalized cylinders and surfaces of revolution), not arbitrary 3D supports. The conditional equivalence in 81 remains the obstruction to a naive free-space metric theorem.

## 1. Statement

On one compact two-coordinate parameter chart carrying ordinary 3D ball traces by the fixed analytic separated comparison family of 79, let μ be any Borel probability (atomic or singular allowed). Partition the parameter plane into half-open δ×δ square cells, and define grid information entropy and lower entropy dimension by

    E_μ(δ) = Σ_Q μ(Q) ln(1/μ(Q)),
    d_E^- = liminf_{δ↓0} E_μ(δ)/ln(1/δ).

The limsup is the upper entropy dimension. Empty cells contribute zero. Compactness gives at most O(δ^-2) occupied cells and 0≤d_E^-≤2. On a regular compact embedded chart the dimensions also have the usual bi-Lipschitz invariance: corresponding comparable-scale grid cells meet only a bounded number of cells of the other partition, so conditional entropy bounds change E by O(1). We use the explicit parameter grid in the proof.

Let Δ=1−d_E^-/2. Then both leading coefficients satisfy

    h(μ) ≤ Δ,        h_iid(μ,ω) ≤ Δ almost surely.       (1)

This exact coefficient upper inherits the existing sharp finite ordinary-ball bound of main 09-switch.tex on the residual class, and uses analytic one-coordinate spread sparsity from 79. The argument works at every iid ratio, including R tending to infinity arbitrarily slowly relative to N; an O(R loglog N) estimate alone would not prove (1).

For every p∈[0,1] there exists a fixed probability on the same ordinary circular cylinder chart with upper and lower entropy dimensions both 2(1−p), and h=h_iid=p. Thus (1) is sharp at every possible entropy deficit. Together with 80 the two legitimate leading budgets are min(p_0,Δ); no equivalence of local lower dimension and entropy dimension is assumed.

## 2. Entropy sees the true simultaneous marginal crowding cover

Fix a,b>0, and at inverse scale R put δ=exp(−R^a), θ_R=R^{−b} (one may multiply by a harmless fixed positive constant). Define Bad_R as the set of parameter points whose **both** marginal radius-δ intervals have mass>θ_R. The greedy disjoint-marginal-interval argument of 80 covers this actual set by at most θ_R^{-2} boxes of side 4δ. Each such box intersects at most a fixed number (say 36) of the δ-grid cells. Let U be their union of grid cells. Then U has at most K=C θ_R^{-2} cells and its μ-mass γ≥β:=μ(Bad_R). The full compact grid has at most M=C' δ^{-2} cells. Overlap of the original boxes is harmless since we take the union of cells only.

For a distribution of mass γ on at most K cells and remaining mass 1−γ on at most M cells, Jensen's inequality (or entropy chain rule and the maximum entropy of a uniform finite law) gives

    E_μ(δ) ≤ h_2(γ)+γ ln K+(1−γ) ln M
           ≤ ln2+β ln K+(1−β)ln M.              (2)

The latter holds for large R with K≤M; increasing K,M to their upper-count bounds cannot invalidate it. It uses γ≥β, ln K≤ln M and h_2≤ln2, including zero-mass endpoints by continuity. Since ln K=O_b(ln R) and ln M=2R^a+O(1),

    β ≤ 1− E_μ(exp(−R^a))/(2R^a) + o(1).        (3)

The error tends to zero for fixed a,b and chart, **uniformly over all real R sufficiently large**. Thus limsup_{R→∞} μ(Bad_R)≤Δ by the lower entropy dimension definition. This is why (1) uses the *lower* entropy dimension, not upper dimension or a finite single-scale estimate: the mass-hard ratios may lie on an arbitrarily sparse subsequence of scale transitions.

## 3. Measure net: sharp residual coefficient rather than an arbitrary VC constant

Fix η∈(0,1/4), ξ∈(0,η/4), a>0, b>10. At a large R take n=ceil(A R^4) iid actual chart labels, split into x-good class (marginal δ mass≤θ_R), y-good not x-good but y mass≤θ_R, and residual Bad_R. As in 79, chance that any two labels within either good class have assigned coordinate separation≤δ is at most 2n² θ_R=o(1). Also uniform true-ball empirical frequency error≤ξ/R holds with probability tending to one by fixed VC, and the empirical Bad_R fraction is ≤μ(Bad_R)+1/R with probability tending to one (one deterministic measurable set at this R). Choose an actual sample with all properties. Its good class spreads satisfy H=O(1+R^a).

Every actual μ-ball of mass≥1/R now contains ≥(1−ξ)n/R original sample labels. Give the bad class absolute threshold ceil((1−η)n/R). If the ball qualifies, its net hits it. Otherwise its good count is > (η−ξ)n/R, some good class meeting ceil((η−ξ)n/(2R)). The two good nets cost by 79's finite one-axis bound

    O(R[1+a ln R]/(η−ξ)).

For the bad class use the *sharp* universal finite actual-ball bound F(1/L)=(1+o(1))L ln L from main 09-switch, effective inverse fraction L=n_bad/ceil((1−η)n/R)≤[μ(Bad_R)+o(1)]R/(1−η). Empty or too-small classes are ignored. To interpret the asymptotic uniformly with variable L, split L below any fixed large cutoff (bounded cost), and L above it (uniform 1+o_cutoff factor), then send the cutoff to infinity. Also ln L≤ln R+O_η(1). Thus the union of the actual sample-label nets has leading size at most

    limsup H(μ,R)/(R ln R) ≤ Δ/(1−η)+ C a/(η−ξ).

It hits every μ-heavy actual ball, selecting original support points. Send a↓0 then η↓0 with ξ<η/4. This proves the measure half of (1).

## 4. Iid all-prefix bound at fast ratios

Fix a,η,ξ above, b large e.g.80, and ratio split γ_0=1/10. At every original prefix N and integer threshold with R=N/k≥N^{γ_0}, define δ_R,θ_R,Bad_R deterministically from this fixed law. For the corresponding sample good-class assignments probability of any near pair in the assigned axis is at most 2N² R^{-b}; union over ≤N thresholds at that N gives O(N^{3−γ_0 b}), summable over N. For all those deterministic Bad_R sets, Hoeffding plus union bound shows their empirical proportions differ from their true masses by at most N^{-1/4} eventually almost surely (failure at most 2N exp(−2sqrt N)). Thus eventually simultaneously for every such threshold the two good classes have H=O(1+R^a) and remaining bad fraction ≤μ(Bad_R)+o(1). No independence between the classes/thresholds is required.

For a true k-heavy range use bad threshold ceil((1−η)k); unless attained, good count >η k and one good class reaches ceil(η k/2). This handles small k. The same sharp-tail and good-spread estimate as Section 3, with (3) uniform at all large real R, gives fast-ratio normalized upper Δ/(1−η)+C a/η in the limit of the ratio cutoff. The actual stock remains the given iid prefix with repetitions counted as labels; a good spacing event also excludes duplicate assigned coordinates. The bad class can have repetitions. The sharp finite bound extends to labeled stock multiplicities by arbitrarily tiny distinct perturbations that preserve every required finite chosen trace, after strictifying exterior boundary equalities by radius shrink; project the selected labels back. All true heavy traces have one chosen strict witness, so this upper transfer is valid.

## 5. Iid sharp bound at arbitrarily slowly growing ratios

For R<N^{γ_0}, use a geometric sequence q=2(1+ξ)^ℓ, ℓ=0,1,…, so for R≥2 there is q with R≤q≤(1+ξ)R. For each q prepare the first m(q)=ceil(A_ξ q^4) observations of the same infinite iid sequence. On that block use δ_q=exp(−q^a), θ_q=q^{-b'} with b'>10, and Bad_q. Three events hold for all sufficiently large q almost surely:

* every assigned good-coordinate pair has separation>δ_q (failure O(q^{8−b'}), summable over geometric q);
* block empirical true-ball frequencies differ from μ by at most ξ/q (VC approximation failure exponentially small in q²);
* empirical Bad_q fraction is at most μ(Bad_q)+ξ/q (Hoeffding, summable).

No dependence assumptions between these first-prefix blocks enter Borel–Cantelli. There can be finitely many exceptional small q per sequence; the eventual ratio cutoff in h_iid excludes them. If desired a usable small-q net follows from repeated independent fixed-size blocks with positive success probability, but is unnecessary for the leading coefficient.

Each good block thus has a net for all μ-ranges of mass≥(1−ξ)/q: their block count ≥(1−2ξ)m(q)/q; set bad threshold ceil((1−η)m(q)/q) and good threshold ceil((η−2ξ)m(q)/(2q)). As in Section 3 the net's normalized size per q ln q is bounded in the limit by Δ/(1−η)+C a/(η−2ξ). It consists of actual labels of that same first block.

At any sufficiently long original prefix N and R<N^{1/10}, every actual k-heavy ball has μ-mass≥(1−ξ)/R by almost-sure uniform true-ball absolute empirical error O(sqrt(ln N/N))=o(1/R) in this regime. Hence it has μ-mass≥(1−ξ)/q for chosen q. Also m(q)≤N eventually uniformly, since q^4≤(1+ξ)^4 N^{4/10}. Thus that block net is a subset of original P_N and hits all its heavy balls. Its normalized size relative to R ln R is at most the block coefficient times q ln q/(R ln R)≤1+ξ+o(1) for unbounded R. This avoids a dyadic factor two or an arbitrary VC-constant loss in the slow regime.

Combining fast and slow regimes yields almost surely

    h_iid(μ) ≤ max{ Δ/(1−η)+Ca/η,
                         (1+ξ)[Δ/(1−η)+Ca/(η−2ξ)] }.

Take a→0 followed by η,ξ→0 with ξ<η/4, along countably many fixed choices preserving the probability-one event. The finite exceptional q disappear as ratio cutoff tends to infinity. This proves iid (1) without restricting how slowly R grows.

## 6. Sharpness: enforce zero upper entropy dimension in the actual hard law

Use the same finite ellipse tables and true rational circular-cylinder hierarchy of 78. At generation j there are P_{j−1} parent representatives and chosen hard branching m_j is already known, hence P_j=P_{j−1}m_j is known before selecting local scales. Choose a uniform number D_j>0 with D_j≤min(D_{j−1}/2,P_j^{−j},2^{-j}). In addition to all conditions in the original construction, require that the entire union of descendant child rectangles of **each** depth-(j−1) parent is contained in an actual parameter-coordinate cluster of diameter ≤D_j around that parent representative. Enforce it by choosing every local horizontal scale λ small enough that all its finitely many transformed horizontal child coordinates lie in the parent's D_j/10 vicinity, then the independent vertical H even smaller, followed by shrinking closed child rectangles. The exact normalized true power formula is unchanged (H arbitrary after λ); all strict historical signs, vertical isolation and flat graph estimates from 78 remain valid. Every future descendant lies in its inherited box and so in that same cluster.

D_j bounds the whole sibling-subtree cluster of every parent at this generation, not merely one child cell diameter. For any real δ with D_j≤δ<D_{j−1}, cover the entire eventual support by the P_{j−1} same-parent clusters of generation j, each actual diameter≤D_j≤δ. Each occupies only O(1) parameter δ-grid cells even across cell boundaries. Hence

    E_μh(δ) ≤ ln(C P_{j−1}),
    ln(1/δ) ≥ ln(1/D_{j−1}) ≥ (j−1) ln P_{j−1}.

The ratio tends to zero uniformly on all these consecutive intervals, not just branching scales. As D_j↓0 this proves upper entropy dimension zero (hence lower also zero) for the modified hard law. The original mass sequence, actual strong hitting lower, Hausdorff dimension zero, flat smooth curve, and h=h_iid=1 are unchanged by the stricter local scale choices. No future branching is required before placing the current generation beyond knowing its own finite m_j.

Mix with weight p this modified hard μ_h with the separated uniform area law μ_a of 80 (same circular cylinder, distinct vertical window) of weight 1−p. At sufficiently small δ the two supports occupy disjoint δ-grid cells because of their fixed vertical gap, so the grid entropy has the exact mixture identity

    E_μp(δ)=h_2(p)+p E_μh(δ)+(1−p) E_μa(δ).

The uniform positive-area density on the compact regular chart gives E_μa(δ)=2 ln(1/δ)+O(1), from the cell-count upper and uniform O(δ²) cell-mass bound. Both upper and lower entropy dimensions are thus 2(1−p). The same exact actual vertical isolation and actual iid Chernoff arguments of 80 give h=h_iid=p. This proves sharpness at every p, including endpoints.

## 7. The two budgets really are incomparable

For a uniform law on a line segment in the plane, the law is non-atomic of lower local dimension one almost everywhere and entropy dimension one. Thus p_0=0, Δ=1/2: the dimension-mass budget is the stronger one.

Conversely there is an explicit non-atomic planar law with p_0=1 and full upper and lower entropy dimension two, hence Δ=0. Use binary coordinate-pair digits, four possible equiprobable symbols whenever a digit is free. At stage j≥1 always take s_j=ceil(log_4(j+1)) fresh free digits (independent uniform symbols). Let E_j be the event these are all zero, probability p_j=4^{-s_j}, between constants times 1/(j+1). The events are independent because trigger digits are always fresh and free regardless of previous outcomes. Let n_j be total digit depth just after this trigger. Predetermine a following block of length L_j≥j n_j. If E_j occurred, force its L_j subsequent symbols to zero; otherwise choose its L_j symbols independently uniformly free. Then proceed to the next trigger stage. All lengths are deterministic, only digit laws depend on triggers.

At the end m_j=n_j+L_j of a triggered freeze, its entire prefix cylinder mass equals that of its n_j prefix, hence at least 4^{-n_j}: every past free digit multiplies mass by 1/4 and forced digits do not decrease it. A true planar ball of radius 2sqrt2·2^{-m_j} about its point contains that prefix grid cell. Since Σ_j p_j=∞ and triggers are independent, almost every path has infinitely many such freezes. Along these balls the logarithmic local mass ratio is at most 2 n_j/m_j+o(1)→0. Hence lower local dimension zero almost everywhere. The law is non-atomic because infinitely many fresh free trigger digits remain, and probability of a coordinate having an eventually constant tail (dyadic ambiguity) is zero. Thus p_0=1.

For entropy, each trigger digit contributes exactly ln4 conditional entropy. At any of stage j's L_j subsequent digits, E_j is already determined by prior digits; conditional entropy is zero when E_j occurred and ln4 otherwise. Expected conditional entropy is (1−p_j)ln4. By the chain rule the total expected entropy loss up to any depth m, divided by m ln4, is bounded by the weighted average of p_j from those blocks. Since p_j→0, any fixed initial portion is negligible and this weighted average tends to zero along all depths. The dyadic grid entropy is the prefix Shannon entropy (the ambiguity null set causes no distortion), thus divided by m ln2 it tends to two. At arbitrary scales between consecutive dyadic grids each cell meets O(1) cells in the other grid, so conditional entropy gives O(1) difference. Both entropy dimensions are two. This explicit independent law separates zero lower local dimension from full metric information dimension: entropy budget gives zero while local-dimension mass budget alone permits one. The actual plane already has linear disk nets, so this is not an additional hardness claim.

Consequently the two bounds are complementary, not a hidden restatement. Extending either exact coefficient budget to arbitrary R³ fixed laws remains speculative and would require new input beyond separated comparison; 81 shows why a uniform positive-thickness theorem in that setting connects directly to free C2.

## Independent finite information-law control

check.js independently enumerates paired binary digit states through three small trigger/freeze stages. It counts actual distinct dyadic grid cells, checks exact rational prefix masses, independently sums free-digit Shannon entropy in units ln 4 over all cells and compares to the expected conditional-stage entropy recurrence, and verifies triggered prefix mass preservation. These finite controls do not substitute for the infinite Borel–Cantelli, entropy or sharp physical-law arguments. Exact replay: {"assertions":200303,"levels":9,"statesChecked":197781,"triggerStages":3,"triggerStarts":2451,"triggerFrozenParents":2451,"frozenCylinderMassChecks":2501,"exactEntropyRecurrences":9,"terminalStates":146461}.
