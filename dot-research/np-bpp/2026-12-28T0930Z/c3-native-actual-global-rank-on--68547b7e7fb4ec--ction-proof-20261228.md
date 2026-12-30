# Global rank≤1 derivative-direct-sum bank acquisition for actual native odd rows, with commuting AFFINE retractions

2026-12-28, C3. Stronger than previous measured-direction derivative packing and nonlinear switch theorem. Exploit actual native triangle parity: derivative of an original count-three indicator is always ZERO or the actual selected-bit readout of the unchanged material in the row. For rank-one derivative direction this identifies a single measured guard function. The set of ALL directions with derivatives in its line is an exact linear subspace, despite the quadratic target. From basis vectors and pairwise sums of each such subspace obtain a polynomial finite candidate list attaining the GLOBAL maximum independent, derivative-direct-sum bank of rank≤1 directions (no supplied direction list or sparsity assumption). Exact ordinary linear matroid intersection. Moreover on this native row system every such bank admits commuting AFFINE (not nonlinear degree-growing) retractions preserving target EXISTENCE. No general quantitative lower on bank size (honest obstruction follows separately), no generic solver or NP inclusion, no new raw. Credit C3/NAV actual odd-chart row identities and C3 derivative/affine retraction proofs, standard linear matroid intersection (Jack Edmonds 1979 DOI 10.1016/S0167-5060(08)70817-3; András Frank weighted 1981 DOI 10.1016/0196-6774(81)90032-8). This specializes target equations to original actual native rows; not claim for arbitrary high-rank quadratic logical forms.

## 1. Actual odd-chart derivative equals the unchanged material bit

Use any verified actual affine subchart of native positive proper square cubic odd words, independent phase x∈GF2^d. Each actual selected material bit readout a(x) is affine GF2, homogeneous normal t_a (zero allowed) plus known constant a0. All actual original row parities odd: for row with distinct actual material IDs a,b,c,

       a(x)+b(x)+c(x)=1     over GF2,
       q_r(x)=a(x)b(x).

On an odd row actual Boolean q_r=1 iff all three selected (count3), else exactly one selected. Thus simultaneous q_r=0 of EVERY original physical row exactly true exact target (legal weight follows cubic incidence). Let Q be GF2 coefficient span of these ORIGINAL row quadratic polynomials, basis obtained from actual rows. No assumption all valid identities in Q; original suffices to characterize exact targets. Additional actual hard affine pins integrated in chart; arbitrary extra derived quadratic identities are not asserted to satisfy the special row-derivative property. If use prior target-preserving chart restrictions, all results preserve existence within resulting chart, not necessarily every original target.

For any phase translation v∈GF2^d let δ_a=t_a(v), similarly δ_b,δ_c, then δ_c=δ_a+δ_b. Direct squarefree GF2 finite difference:

       D_v q_r = q_r(x+v)+q_r(x)
               = δ_a b(x) + δ_b a(x) + δ_a δ_b.                (1)

Thus possibilities table (actual affine functions, including signs/constants):

       (δ_a,δ_b)=00 : 0,
                  10 : b,
                  01 : a,
                  11 : a+b+1 = c.

Exactly if a row changes any bits, changes two and derivative is the actual selected-bit function of its single unchanged material. That function can even be identically zero/one or aliased to another actual readout in a restricted chart. Do NOT assume nonzero derivative for every changed row: unchanged material could be fixed zero. On a true exact target, if this unchanged material selected1, the two changed material readouts must both zero. In every case D_v q invariant along v (true finite difference).

Let D_v:Q→P_1 derivative map, rank includes affine constants. If rank one, its image is a binary line spanned by unique nonzero affine polynomial g; some original row derivative nonzero, hence g is one of DISTINCT NONZERO ACTUAL AFFINE MATERIAL READOUTS (not just homogeneous normals; include constant1 if present). Rank-zero directions allowed (all row derivatives identically zero). For actual row with homogeneous normals t_a,t_b independent, three nonzero patterns in (1) give three distinct NONCONSTANT affine functions a,b,c. If t_a,t_b dependent, attainable δ-pairs as v varies form a linear subspace of GF2² of dimension≤1 (at most two patterns, including 00). These two facts handle zero normals and all affine alias cases.

## 2. Exact linear subspace of directions for any measured rank-one guard

For each distinct nonzero observed affine material readout g (≤N, actual coefficients including offsets), define

       W_g = {v : D_v q_r ∈ {0,g} for EVERY original row r}.

Also define W_0={v : every D_v q_r=0}. Both are LINEAR subspaces in primal phase direction space, and mechanically computed by exact homogeneous linear constraints:
- If row normals rank2, its nonzero table guards a,b,c distinct and nonzero. For fixed nonzero g, allowed δ-pairs either {00} alone or {00,δ*} where δ* unique pattern whose table equals g. Both linear subspaces; require (t_a(v),t_b(v)) in indicated subspace. For W0 only00.
- If row normals rank≤1, first restrict to actual attainable δ-pair image (size≤2), then keep those whose table values allowed ({0,g} or only0 for W0). Allowed subset always contains00 and hence linear subspace of that size≤2 domain; enforce by homogeneous linear equations in v. This includes rows with identical normals, offsets different, fixed bits, and possible nonzero change derivative zero.
Intersect across actual rows by Gaussian. No enumeration of all primal directions. Every genuine rank1 direction belongs to exactly its guard subspace W_g (g nonzero line unique over GF2); rank0 in W_0 and all W_g. Conversely every v∈W_g has derivative rank≤1.

For fixed g≠0, derivative dual amplitude map

       A_g: W_g -> Q*,    D_v f = A_g(v)(f) g   for all f∈Q

is LINEAR in v on W_g. On each original row, permitted nonzero δ pattern (if any) lies in a line, and derivative amplitude is zero on δ=00, one iff the allowed pattern yields g; if allowed nonzero pattern yields derivative0 then amplitude identically zero. Therefore amplitude on v in W_g linear. Compute for basis of Q chosen among original row polynomials; extends linearly to all Q by derivative linearity in f. No fake quotient equality or use of quadratic dependence on v outside W_g (outside may indeed yield rank2 derivatives). Recover A_g matrix on an actual basis of W_g by table evaluation.

A rank1 direction v has nonzero A_g(v)∈Q*, whose line is exactly dual derivative image U_v=im D_v^*. It encodes actual derivative coefficients across the whole original polynomial equation span (basis invariant). For rank0 U_v=0. 

## 3. Polynomial candidate list is COMPLETE for GLOBAL optimum rank≤1 bank

A feasible bank consists of independent nonzero primal directions v_i and their dual derivative subspaces U_(v_i) mutually direct (combined derivative map rank sum), each individual rank≤1. Thus every rank1 derivative line representative A_g(v) must be independent in Q* as a collection, ignoring rank0 directions. Prior derivative-direct-sum theorem shows feasible bank yields existence-preserving commuting switches; below show stronger AFFINE maps for native rank1.

We want exact MAXIMUM possible bank size among ALL nonzero v of rank≤1, not just a supplied/sparse candidate list (such full list may exponential).

Construct finite list C:
1. Include all basis vectors of actual W_0 (rank0).
2. For EACH actual guard g and an arbitrary Gaussian basis e_1,...,e_m of W_g, include every basis vector and all pairwise sums e_i+e_j, i<j.
3. Dedup actual primal vector equality, omit zero, compute true derivative rank/representative on Q. By construction always rank≤1; any rank1 belongs unique guard, rank0 fine even if found under many g.

List size O(N d²), polynomial. Need not include higher sums. Proof polynomial list attains GLOBAL optimum:

Take any feasible bank of arbitrary directions (possibly not in C). Replace items one at a time, preserving total size and feasibility; previously replaced items frozen for this argument. Remove one rank1 item v with guard g. Let P span all other primal directions, U span all other nonzero derivative representatives in Q*. Old feasibility says v∉P and A_g(v)∉U. Since v∈W_g, in its chosen basis some e_i∉P and some e_j with A_g(e_j)∉U. If a basis element satisfies both, use it. Otherwise choose such e_i,e_j; then necessarily A_g(e_i)∈U and e_j∈P. Consequently

       e_i+e_j ∉ P,    A_g(e_i+e_j)=A_g(e_i)+A_g(e_j) ∉ U.

This sum included in C and remains genuine rank1 (derivative representative nonzero). Replace v by it or chosen basis vector. Bank primal independence and derivative independence both preserved; new item not duplicate any remaining (outside P). For removed rank0 item v∈W0, choose W0 basis element outside P (exists), no derivative restriction, retain rank0. Process each originally arbitrary item until every direction in list. Thus any feasible bank of whole cube has equally sized feasible bank in C; converse trivial. This proves exact optimum cardinality, not arbitrary weighted optimum over omitted directions if weights arbitrary direction-dependent; weighted optimum over explicit C still standard.

On finite C, first linear matroid columns = actual primal directions v. Second linear matroid columns = actual unique nonzero derivative representatives in Q* for rank1 candidates; each rank0 candidate gets distinct auxiliary unit vector in separate independent coordinates, free relative to all other (zero derivative subspaces contribute no real restriction). Thus common independent set iff true feasible rank≤1 bank. Use standard deterministic exact linear matroid intersection on these two measured matrices (Gaussian independence/circuit, standard Edmonds/Frank references above). It returns maximum size, globally among ALL possible rank≤1 directions by replacement proof. Polynomial in actual raw chart dimension, row count and candidate list, no hidden direction enumeration. Any weight selection on explicit C remains exact for that list; no claim arbitrary weights preserved by replacement. This is global maximum DERIVATIVE-DIRECT-SUM rank≤1 bank, not maximum among arbitrary nonlinear/affine safe retractions, not generic rank guarantee.

## 4. Stronger native result: every such feasible bank has commuting AFFINE switches

Take ANY feasible rank≤1 bank v_1,...,v_h from global algorithm or otherwise. Prior derivative-direct-sum theorem implies for every f∈Q and i≠j

       D_(v_j) D_(v_i) f=0.                                    (2)

For clarity: combined map f↦(D_i f)_i onto direct product of image lines/zero by rank-add of dual spaces. Choose for each nonzero line a true preimage f_i∈Q with private derivative D_i f_i=g_i and D_j f_i=0 for all j≠i. Then each g_i invariant along all other v_j by commute of finite differences, D_j g_i=D_jD_i f_i=D_iD_j f_i=0. Every D_i f equals 0 or g_i, proving (2). For rank0 all derivatives zero already. No hidden assumption of row-disjoint support. We now exploit NATIVE row semantics to produce degree-one, not generic degree-three guard switch.

Group rank1 bank directions by their exact affine guard function g (including constant1). Define actual material ID set T_g as union of the two CHANGED material endpoints in every actual original row r for every bank direction v_i in this guard group where D_i q_r=g≠0. This definition uses actual row derivative table and actual bit-change evaluations. For any true exact target with g(x)=1, every actual material selected readout a(x) in T_g equals0: its corresponding row has unchanged selected bit equal g=1, exact row count1 implies other two changed endpoints unselected. Hence every GF2 linear combination of their ACTUAL AFFINE selected-bit readouts also zero there (no arbitrary added constant).

### Cross-guard orthogonality of these actual readouts

Take an actual row witnessing one changed endpoint in T_g by v_i guard g. Its unchanged third material h has actual selected readout g. For any other direction v_j, (2) means D_j g=0, so h unchanged by v_j. Row parity even for direction changes then forces v_j to change either BOTH of same two endpoints or neither. If both, D_j q_r equals g (nonzero), so v_j must be rank1 with SAME guard g. Therefore EVERY readout normal from T_g annihilates all rank0 bank directions and all directions in other guard groups. This includes constant g=1 (derivative invariance automatic, unchanged third material fixed, same conclusion).

### Full separation inside a guard group

The normals of actual selected readouts in T_g separate the span of bank directions with guard g. Suppose nonzero w=Σ_(i in group) α_i v_i annihilates them all. W_g is linear, and amplitude map A_g linear on it. The bank's actual derivative representatives A_g(v_i) independent across rank1 items, hence A_g(w)≠0. Thus some actual original row derivative D_w q_r=g. For that row, some chosen direction v_i in this group had D_i q_r=g (sum amplitude1). By table (1), for fixed nonzero g the permissible nonzero δ pattern yielding g is UNIQUE among attainable δ-pairs: if homogeneous rank2, distinct table guards; if rank≤1, at most one attainable nonzero pattern. Hence w changes exactly same pair on that row as such v_i. Both actual endpoint IDs belong T_g and have readout normal evaluating1 on w, contradiction. Therefore evaluation on T_g injective on this group span (rank group size). 

So by exact Gaussian, for each rank1 bank direction v_i of group g, choose an ACTUAL GF2 linear combination t_i(x) of affine selected readouts from T_g with homogeneous evaluations

       D_(v_j) t_i = δ_ij       for ALL bank directions j.

Indeed full rank in own group and vanishing on others ((affine constants disappear in derivative)); solve dual coordinate row span. Do not add arbitrary constant after combination, since every actual chosen readout zero on targets when g=1 and this property needed. t_i affine function (possibly nonzero offset due actual readout signs), vanishes on every target with g=1.

Now R_i(x)=x+v_i t_i(x). On true target:
- if g=1, t_i=0 ⇒ fixed;
- if g=0, ALL original q derivatives D_i q either0 or g vanish, so translating by v_i preserves every row exact; either switch choice safe.

For each rank0 direction choose any affine-linear dual t_i with D_(v_j)t_i=δ_ij (existence by independent entire primal bank); all actual q derivatives zero, so translation always preserves exact target. Thus for every bank item, R_i affine idempotent, maps true targets to true targets, all switches have exact cross derivatives δ. The maps commute, joint image t_i=0 for all i is a true affine hyperplane intersection of codimension h with actual complementary chart, and preserves target EXISTENCE by repeated safe mapping. Actual original physical bits remain affine in remaining independent variables. This is stronger than prior general nonlinear switch bank explicitly avoiding degree growth in this rank≤1 native case. Does NOT claim individual Q polynomial-space invariance necessary; proof uses actual target semantics and direct derivative facts. Additional correct necessary equations may be recomputed on new chart; all original true target rows retained. It may map a true exact target to a different one, not safe as all-target necessary affine pin.

Notice this does not contradict prior abstract nondegenerate single quadratic rank1-retraction impossibility: there Q has high polar-rank logical equation not an actual native original row product with the table (1). Here all original hard target equations have native odd-row semantics, essential for affine selected-zero guards and dual synthesis. 

## 5. Algorithmic scope and iteration

Mechanically compute at any actual affine native odd chart:
- full original row polynomial span Q and actual selected affine material normals/offsets;
- exact all-guard subspaces W_g/W0, basis/pair candidate list;
- globally maximum independent rank≤1 derivative-direct-sum bank by ordinary matroid intersection;
- actual changed-pair sets T_g, affine dual switches via Gaussian, simultaneous image restriction (existence-preserving).
Work polynomial in original input/chart size. If bank h>0, reduce actual affine dimension h (without branching), recompute. At most d strict stages. Chart may reach exact known target via verification or dimension threshold; otherwise if max bank empty no guarantee other methods succeed. Generic small residual chart not asserted. Prior private-only cloud retractions are a special case, now global rank≤1 direction choices need no hidden sparse-support basis or supplied candidate list. Exact-repeat high-girth charts are still actual affine odd readouts with table (1), so general algorithm applies; sufficient favorable dimension on given family requires separate analysis.

This is worthwhile new global exact direction-bank acquisition and affine safe compression. Does NOT prove any universal positive lower on bank dimension in native B2; even growing high-dimensional exact YES may have none (next obstruction, if verified). No target oracle, no arbitrary near optimum retention, no generic complexity-class inclusion, no raw run.
