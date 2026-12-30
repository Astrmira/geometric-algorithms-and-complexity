# Mechanical acquisition of a low actual provider-curvature order: weighted comparison parity relaxation and no-loss adjacent rounding for three offers

2026-12-27. Continuation of the actual overlapping forest mixed-extrema, comparison-parity exact order recognition and soft SFM majorizer. The preceding exact parity equations may fail. This note gives a globally optimized relaxed orientation budget, a particularly simple conversion to three-label total orders with NO increase in the adjacent budget needed by the real energy majorizer, and an optional full-all-comparison rounding bound. Thus a low curvature order need not be guessed in advance. No universal low budget, fixed-gap source solver, or NP inclusion. Abstract signed parity/Edge Bipartization primitives are classical.

## 1. Actual extremal interaction budget

Use the actual provider energy H(s) on the full product of offered labels (at most three per real row), as in the prior two notes. Its exact minimum is the shortened formula OPT, and every decoded regional minimizer has physical original false-row count at most H(s). With all original offers this is the true original optimum. Suppose the full collection of actual global mixed difference extrema has been acquired (e.g. four-scenario DP on affected unions of at most two real forest regions with measured overlap exponent). For comparison i=(a,b) at one row, j=(c,d) at a DISTINCT row, fix arbitrary reference directed comparisons. The actual context mixed difference is Δ_ij(w), with exact extrema L_ij,U_ij. Define

    c_ij(+) = max(0,U_ij),
    c_ij(−) = max(0,−L_ij).

For a choice η_i∈{−1,+1} of orientation of every unordered label comparison (positive = from its first reference label to its second), the nonnegative all-comparison curvature relaxation is

    R(η)= sum over unordered row pairs and their unordered comparison pairs i,j
                 c_ij(η_i η_j).

Reversing a reference corresponds to reversing its η; the objective remains unchanged. Every term uses the actual GLOBAL extrema, including any real cancellation across shared regions. For unit source costs every provider switch changes the selected-provider cost of any fixed true word by at most one, hence also changes H by at most one. Thus |Δ|≤2 and c_ij(±)∈{0,1,2}. No assumption of fixed sign or all-zero interaction.

If orientations form real total orders, let A(order) be the analogous sum over only their ADJACENT increasing comparison steps. It is exactly the total nonnegative coefficient budget of the soft majorizer from the preceding note. We seek small A(order), not small arbitrary perceived graph frustration.

For every total order with at most three labels per row,

    A(order) ≤ R(order) ≤ 4 A(order).

The first holds because adjacent comparisons are a subset. For the second, any true increasing comparison that spans two adjacent steps decomposes its mixed difference with another comparison by ordinary telescoping. With both comparisons spanning ranges, at the SAME other context the full rectangle difference is the sum of its adjacent-rectangle differences on that subgrid. Consequently its max positive part is at most the sum of the corresponding adjacent max positive parts. Summing over all increasing comparison pairs, each adjacent step in a domain of size at most three lies in at most two comparisons (for three labels, its own and the first-to-last comparison). Therefore an adjacent rectangle is counted at most 2·2=4 times. This uses actual supremum subadditivity, not equality of optimizing contexts.

## 2. Weighted signed parity relaxation and exact bounded-disagreement acquisition

Drop the transitivity requirement on every row's comparison orientations and minimize R(η) over independent binary signs. For each pair term let a=c_ij(+), b=c_ij(−), base=min(a,b), weight d=|a−b|. The base is unavoidable. If d>0 impose its preferred comparison-sign product (positive if a<b, negative if b<a), paying d if that equality or disequality fails. If d=0 there is no condition. Accordingly

    R(η)= B_0 + weighted signed parity disagreement(η),
    B_0 = sum min(c_ij(+),c_ij(−)).

This is an EXACT algebraic representation, not merely a lower bound for a fixed orientation assignment. Its minimum R_* is a relaxation of the all-comparison budget over true total orders.

There are off-the-shelf ways to acquire a low disagreement assignment; here is a precise exact bounded-budget one on the measured unit-cost graph. In the unit source setting each positive d is one or two. For every preferred equality η_i=η_j replace its edge by d internally disjoint length-two paths between original comparison vertices i,j, with new private internal vertices. For every preferred disequality replace by d internally disjoint length-three paths. These lengths ensure ordinary graph bipartite color parity equals the preferred endpoint relation; they avoid parallel edges even for d=2. All paths are internally disjoint even across distinct constraints. If an assignment violates a preferred constraint, delete one edge per path for that constraint; the remaining paths can always be two-colored with the assigned endpoint colors independently, and each fully retained path imposes exactly its agreed endpoint relation. If a deletion set makes this transformed graph bipartite, restrict a two-coloring to the original comparison vertices; a violated preferred constraint must have at least one deletion on each of its d paths, so weighted disagreement is at most the number of deleted edges. Thus the minimum ordinary Edge Bipartization number equals the exact minimum weighted disagreement, integer for integer d. Endpoints with no constraints are arbitrary.

Apply the classical parameterized Edge Bipartization algorithm, e.g. M. Pilipczuk, M. Pilipczuk and M. Wrochna, "Edge Bipartization faster than 2^k", primary https://arxiv.org/abs/1507.02168 and IPEC 2016 primary https://drops.dagstuhl.de/storage/00lipics/lipics-vol063-ipec2016/LIPIcs.IPEC.2016.26/LIPIcs.IPEC.2016.26.pdf , which gives O(1.977^k nm) time for at most k deletions. A found deletion set/two-coloring can be verified directly; standard constructive extraction from a decision oracle also uses polynomially many calls (test deleting each edge with the residual budget, and check bipartiteness). Enumerate k up to a supplied cap or find the minimum k_* by monotone binary search and extract the sign assignment. With overlap b in the extrema and disagreement cap k, total overhead 3^b 2^{O(k)} poly(actual input). In particular b,k=O(log^2 N) gives quasipolynomial time. There is no assumption k is generally that small. If no within cap, it is a statement about this parity relaxation/curvature budget only. The base B_0 can also be large; a small optimizing k is not itself a small total curvature.

Optional elementary mathematical approximation: for the preferred parity edges of total weight W, take unit vectors v_i and let r=sum d_ij(1−τ_ij v_i·v_j)/2, where τ is the preferred sign product. Random Gaussian hyperplane signs have disagreement probability θ_ij/π where θ_ij is the angle between v_i and τ_ij v_j. By concavity sin(θ/2)≥θ/π on [0,π], this is at most sqrt((1−τ v_i·v_j)/2). Weighted Cauchy-Schwarz gives expected weighted disagreement ≤sqrt(Wr). Thus some hyperplane orientation has R≤B_0+sqrt(Wr), and random samples verified by their exact integer frustration give a measured orientation bound (Markov gives probability ≥1/2 of cost at most 2sqrt(Wr), if the displayed expectation is positive). One may obtain v by the usual PSD matrix relaxation (unit diagonal, minimization of the displayed linear objective), with sufficient approximation margin when implementing real sampling, or use any supplied vector solution. No MinUncut approximation theorem or universal small r is assumed here. The exact Edge Bipartization route needs no approximate SDP or real arithmetic.

## 3. Three-label transitivity repair with NO adjacent budget loss

A choice of signs η orients a tournament on each actual row's offered labels; with one or two labels it already is a total order. With three labels it is either transitive or a directed triangle. For a directed triangle, reverse ANY one of its edges: if triangle is a→b→c→a, reversing c→a gives total order a<b<c, and reversing either other edge gives its analogous cyclic permutation. Crucial fact: the ONE reversed comparison is the NONADJACENT comparison between the resulting order's first and last label. The two adjacent comparisons keep exactly their original relaxed directions.

Perform this local conversion independently on every cyclic three-label row. In every resulting row's true order, each ADJACENT comparison has its direction unchanged from the original relaxed orientation assignment. Therefore every adjacent rectangle term of the resulting actual A(order) is a term with exactly the same signs and same real extrema in R(η). They form a subset of its nonnegative terms. Thus

    A(converted order) ≤ R(η)

deterministically, for ANY edge chosen at each cyclic row. There is no rounding loss factor for the adjacent curvature budget actually used by the soft SFM majorizer. In particular if η minimizes the relaxed R, and A_best is the optimum adjacent curvature budget over all true per-row orders,

    A(converted order) ≤ R_* ≤ 4 A_best.

The last inequality follows from Section 1 by taking the true A_best order as an allowed relaxed assignment. Any available approximate or certified relaxed sign assignment gives its own directly checked bound A≤R. The exact actual adjacent budget after conversion is computed with the original extrema.

This simple no-loss property relies on at most three offers per row (a genuine OR3 source). It does not claim the same for high-arity arbitrary domains, nor that the converted order's NONadjacent comparisons preserve relaxed signs.

## 4. Stronger optional all-comparison rounding bound

Although not needed by the soft majorizer, one can also bound the full all-comparison energy of the new order, using exact same-context identities. For a cyclic row choose cyclic reference comparisons e=(a,b),(b,c),(c,a); their orientation signs coincide, either all + or all −. Hold a single comparison f of a distinct row fixed. Let x_e be the curvature cost c_ef under the present signs and x'_e cost after reversing e's sign. Because

    Δ_ab,f(w)+Δ_bc,f(w)+Δ_ca,f(w)=0

in every SAME other actual context w, and the orientations in the cyclic references had a common sign, it follows pointwise that the sign-reversed value for e is the sum of the two other currently signed values. Taking the nonnegative maxima yields

    x'_e ≤ sum_{j≠e} x_j.

This proof uses the entire set of attainable contexts; it does not assume one context simultaneously attains different maxima. Summing over the three comparisons gives sum x'_e≤2 sum x_e.

If we select uniformly a single edge of this cyclic row to reverse, its expected all-comparison budget against f is at most

    (2/3) sum_e x_e + (1/3) sum_e x'_e ≤ (4/3) sum_e x_e.

Summing over comparisons of another fixed row gives the same factor for the pair of rows. If both rows cyclic, after independent uniform single-edge repairs, the conditional argument twice gives at most (4/3)^2=16/9 times their original pair budget. In fact directly considering an individual comparison pair, its orientation product changes iff exactly one row selects that edge, which has probability 4/9; it stays unchanged with probability 5/9. The sum of opposite product costs over the 3×3 table is at most twice the old total by applying the preceding inequality along each column. Thus the sharper direct two-row factor is 5/9+8/9=13/9 (the sequential 16/9 bound also holds). For no cyclic endpoints factor is 1, for one 4/3. Across all pairs of rows, independent repairs therefore give expected all-comparison budget at most 13/9 of original R(η). These random choices can be made deterministic by conditional expectation: each term depends only on two local edge-flip indices (0 if no cycle, otherwise one of three), and its conditional expectation is explicitly computed by at most nine sign-cost evaluations. Choose a minimum conditional expectation at each cyclic row. The final orientations are genuine total orders. No max-over-context approximation beyond the acquired exact extrema is needed.

All such choices already satisfy the stronger A≤R deterministically, which is the main near/budget result. The additional all-comparison bound can be useful if a later step cares about nonadjacent comparisons too.

## 5. Actual near/progress backend and scope

Given the converted actual row orders, use the prior nonnegative soft mixed-curvature correction. For every adjacent rectangle with coefficient c>0 add c·y_i(1−y_j) or c·(1−y_i)y_j for its two actual threshold bits. All such terms are nonnegative and have mixed difference −c exactly on their designated cross-coordinate adjacent rectangle. The total correction C(s) is bounded by A(order). Choose each direction to vanish at an actual compatible incumbent selection if available (both equal bits permit either, opposite bits permit exactly the orientation that is zero). The resulting H+C is chain-submodular, minimized by exact value-oracle SFM using the verified Boolean closure extension. The actual decoded word satisfies

    B_new ≤ H(s_*)+C(s_*) ≤ H(s_*)+A(order) ≤ H(s_*)+R(η)

for every actual comparator in the retained offer bank. With all original offers, true YES has comparator H=0; thus small acquired R gives actual near. With conditioned/shortened offers, compare only the true shortened optimum or a verified compatible target. Even when R is not small, the more precise crossing C(s_*) may be smaller, and a compatible incumbent anchor guarantees nonincrease of true actual objective by the prior theorem. No fixed target hidden in the construction.

A measured limitation on using the coarse TOTAL budget: in the full-offer proper balanced exact-five singleton chart, every row's middle literal has an opposite-sign occurrence in another row. The preceding overlap-aware obstruction proof gives a positive actual mixed difference between one increasing adjacent step of that row and a comparison of the other row, in one realizable context. If that other comparison is nonadjacent, its same-context mixed difference telescopes over its adjacent steps, so at least one adjacent rectangle has positive value. Hence every actual external row has some positive coefficient c≥1 attached to one of its adjacent rectangles. Each coefficient involves two rows, and can witness this claim for at most those two. Therefore A(order)≥ceil(m/2) for EVERY order in that raw singleton balanced chart (irrespective of girth). Since any relaxed orientation converts with A≤R, also every relaxed R≥ceil(m/2). Similarly in the preceding small high-SOURCE-girth forest full-offer obstruction, every external row has an active middle, giving A≥ceil(m_ext/2). The internal factor forest count has at most n/2 internal rows (three incidences per row, acyclicity), so m_ext=m−internal ≥7n/6 in balanced exact5 (m=5n/3). This only excludes generic tiny TOTAL curvature for those charts. It is NOT a lower bound on the actual comparator's directed crossing correction C(s_*), on exact optimum, or on any other solver/chart.

The useful new mechanical statement is: if a low total adjacent curvature order exists, relaxed signed parity optimization and simple three-label order conversion find one within factor 4 of its budget (under exact parity optimization), with no extra transitivity cost on the adjacent terms. Measured low disagreement, low b, and small B_0 are sufficient for an acquired gap-near certificate, not universal consequences of high source girth. All original decoded rows are checked. No NP inclusion follows.
