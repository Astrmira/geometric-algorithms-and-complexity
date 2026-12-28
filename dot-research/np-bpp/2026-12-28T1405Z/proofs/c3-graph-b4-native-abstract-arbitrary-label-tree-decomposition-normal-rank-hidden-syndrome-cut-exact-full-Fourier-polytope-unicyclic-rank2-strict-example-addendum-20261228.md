# Arbitrary verified label tree decompositions give exact Fourier banks at measured normal bag rank plus hidden cut rank

2026-12-28. C3/Graph/B4 compact abstract addendum. No supplied data. Generalizes the feedback-forest exact normalized moment/polytope theorem to an arbitrary measured running-intersection label tree decomposition, and gives a small strict rank-two virtual-bank counterexample even with complete relations and one incidence cycle. Ordinary DP is prior; the claim here is exact entire represented Fourier moment polytope, not just an objective solver.

## 1. General bag geometry

Use the same abstract binary normal label universe T, chosen true ternary plane relations and full kernel K, with s complementary hidden relation rows h_j as in the mother theorem. What is given now is ANY finite tree decomposition of the chosen label scopes: each tree bag is a subset of actual label IDs, each relevant unary/plane scope is wholly contained in some bag, and for each original label its containing bags form a connected subtree. Include all original label IDs somewhere (isolated labels may have singleton bags). These are directly measurable conditions on the supplied bags. No bound on ordinary bag cardinality is assumed; measure instead

    r0 = max_u dim span{ a_i : i belongs to bag u },

the actual normal-span rank of each bag.

Root the tree and binary-duplicate bags at higher-degree junctions so each node has at most two children; this retains the same scope rank and connected occurrences. Choose one deterministic ownership bag per original label among those containing it, and if that bag was duplicated choose just one copy as owner. For each node u let S_u be its subtree owned-label set, O_u the locally owned set. As before define actual syndrome normals

    g_(j,u)=sum_{i in S_u} h_j(i) a_i,  j=1,...,s.

Add own and child lists to bag u, giving the augmented span U_u. Keep all actual named items even if zero/equal vectors, and all full phase indicators on U_u. The root syndrome normals vanish, and at every node the exact normal identity

    g_(j,u)=sum_child g_(j,v)+sum_{i in O_u} h_j(i)a_i

holds. The local owned terms are in the original bag. Consequently define the hidden cut-intersection rank

    w_u=dim(span{H_i:i in S_u} intersect span{H_i:i outside S_u}),
    H_i=(h_1(i),...,h_s(i)),     w=max_u w_u.

By Graph's annihilator proof in the earlier addendum, span_j g_(j,u) has rank <=w_u. Each binary merge's any one syndrome list lies in span of the other two plus local actual normals, by the displayed recursion. Thus every augmented bag has rank <=r0+2w (indeed r_local + smallest pair sum of the adjacent cut ranks; unary/leaf better). If s=0 simply use its actual label span, rank <=r0. This may be far smaller than using graph cycle rank or even ordinary bag size.

## 2. Exactness of the represented normalized moment polytope

The proof is precisely the item-law argument of the earlier syndrome bank theorem, now with no feedback separator needed because the supplied tree decomposition already has connected label occurrences.

Normalized feasible Fourier means of all included full bag phase indicators give genuine evaluation laws on those bag spans. Adjacent bags have the same marginal distribution on their common named items (their vector span contained in both, full shared character means determine the law). Root and conditionally sample each child on these common values, respecting zero-marginal fibers without division. By the label running-intersection property every original label value is well-defined globally. By recursive agreement of each child syndrome with its parent copy, and the true normal identity above in every local bag evaluation, the sampled global label bits satisfy every hidden relation (root syndrome zero). They also satisfy every chosen ternary parity from some bag containing its full scope. Thus they annihilate the entire relation kernel K and define a true global phase functional. Its values agree with all original bag labels and all sampled syndrome items by the same exact recursion, hence the entire sampled bag evaluations. This last step also ensures any accidental equal virtual vectors at nonadjacent bags are globally consistent; no unverified span-overlap assumption.

Accordingly the normalized feasible moment polytope on the union of represented bag characters is EXACTLY the convex hull of global deterministic phase moments restricted to that union. Every genuine phase clearly feasible, and the gluing argument proves the converse with an actual global law. Any objective on those represented characters has exact normalized LP minimum; for the actual nonnegative odd Q with its original row indicator terms and constant costs included, the positive indicator certificate LP has that same optimal lower beta by prior normalized duality. On the zero-Q polytope, if nonempty, represented indicator phase maxima are 0 or1 because the laws are supported on true exact targets. No generic rank bound, arbitrary nonodd guarantee or completeness of omitted constraints.

For polynomial size supplied decomposition and exact label/hidden relation representation, LP bank and coefficients have size 2^{O(r0+w)} times polynomial in that encoding. We need not enumerate all global phases. This gives a conditional polynomial or QP regime r0+w=O(log N) or O(log^2 N), even if the original incidence cycle rank is large; automatic finding of a favorable bag geometry is a separate question. Ordinary finite-state DP on such a tree decomposition is related and credited; this statement strengthens the local-law interpretation to exactness of the whole represented moment polytope.

## 3. Strict small abstract example: rank-two short-generator bank can fail even with beta=1 and complete planes

Use the cycle conflict dictionary from the earlier abstract theorem. Take M>=5 independent vertex normals a_i in GF(2)^M, cyclic indices, and b_i=a_i+a_(i+1) for every adjacent pair. The distinct actual dictionary consists of all a_i,b_i. Its ALL complete ternary planes are {a_i,a_(i+1),b_i}, independent and spanning the relation kernel (each has its own b_i, normal rank M). Their incidence graph has a single cycle, beta=1. Put a unary penalty on each b_i whenever its evaluation is not a prescribed bit c_i, with sum_i c_i=1 in GF(2) (e.g. c_1=1, others zero). No extra forbidden plane cost; these planes are parity-only conditions. This is a purely abstract local objective Q>=0, not an actual physical count-three stock. Since sum_i b_i=0 as a true linear dependency, every actual phase has at least one wrong b_i bit, hence min Q>=1; equality attainable by choosing consistent edge parity bits with exactly one change along this cycle.

Take EVEN the full rank-at-most-two virtual indicator bank generated by at most two of these actual normals (all such spans and local phase indicators). We construct a normalized zero-Q pseudo-moment law on its represented characters. Define sigma_i=(-1)^c_i. Every represented odd-Hamming-weight (in the independent a_i basis) nonzero vector has moment zero. For even nonzero represented vectors:
* every actual b_i has moment sigma_i;
* every sum of two distinct b_i,b_j has moment sigma_i sigma_j;
* every remaining represented vector a_i+a_j has moment zero.
Constant moment one. The prescriptions agree wherever labels coincide: b_i+b_j cannot equal a b edge in a cycle of length >=5 (would be a triangle); two distinct unordered edge pairs with equal XOR would give a nonempty even-degree subgraph of at most four distinct edges, impossible in a simple cycle of length >=5. Thus every two-edge XOR representation is unique. It may equal a_i+a_j when the edges share an endpoint; then the stated second rule takes precedence. Two different a_i+a_j labels are distinct by independence. Sums a_i+b_j have odd weight and zero moment, possibly equal an actual a_k if endpoint cancellation, consistent.

Every selected rank-two plane from two actual independent generators has a genuine local law:
- two a generators have means zero, sum mean in [-1,1], giving nonnegative four probabilities (pair of uniform bits with the assigned correlation);
- one a and one b generator have respective zero and deterministic sign sigma_j, and their sum has odd weight/mean zero, precisely the law of a uniform bit with a deterministic bit;
- two distinct b generators have deterministic assigned signs and the sum assigned their product, so genuine deterministic local law.
Unary laws and restrictions likewise valid. Therefore every selected indicator has nonnegative expectation, and each unary penalty on b_i has expectation zero: normalized LP admits E Q=0 although actual min Q=1. This is an explicit strict failure of the full SHORT-generator rank-two bank, not merely of the selected actual plane bank.

In contrast our feedback-conditioned complete relation theorem at beta=1 uses rank at most three on spans generated by actual labels and gives exact minimum, so the sufficient beta+2 bound can be sharp already at beta one for this explicitly scoped bank/objective. This does not imply a solver lower bound: the individually forced b_i unary values can be combined by ordinary Gaussian relation consistency to reject, and a larger rank-two bank allowing arbitrary long virtual generators is not the bank considered. The example includes parity-only abstract factors; no arbitrary positive actual physical row instance is claimed from it.

No supplied data, finite stock run, or generic NP/QP/BPP claim. Credit prior actual-normal tree/branch/syndrome DP and B4 normalized indicator bank/endpoint method; the generalized rank bound and strict short-rank cycle pseudo-law are the new exact scope here.
