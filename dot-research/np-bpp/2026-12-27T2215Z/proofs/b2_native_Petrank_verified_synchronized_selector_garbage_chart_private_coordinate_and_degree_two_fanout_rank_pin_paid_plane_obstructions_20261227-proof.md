# Verified Petrank synchronized selector/garbage chart: private-coordinate and degree-two fanout rank-pin obstructions

This is a method-specific boundary for the actual verified synchronized Petrank semantic chart used in the reduction image, not an NP solver lower bound or a generic statement about raw unsynchronized lifts. Graph and C3 independently confirmed the actual source row planes used below, with positive physical owner multiplicity. The direct source chart after actual zero/alias guards fixed is the one in b2_native_Petrank_recovered_source_integer_affine_selector_garbage_quadratic_exact_MaxSAT_projection_TU_joint_bank_forest_signed_pairs_affine_frame_boundary_20261227-proof.md and accompanying source/image reconstruction proofs. Any raw lift with extra fiber modes needs a separately verified map to this chart; do not silently identify their whole tangent spaces.

## 1. Actual independent coordinates and planes

Let a proper degree-d source 3CNF have n occurring truth variables x_v and m clauses r. On the verified synchronized selector/garbage binary odd chart, independent homogeneous normal coordinates are x_v and two private selector coordinates s_{r1},s_{r2} per clause, with s_{r3}=s_{r1}+s_{r2} (affine one-hot selector relation may carry constant1 separately). The used garbage material for actual occurrence i in clause r has normal g_{ri}=x_{v(ri)}+s_{ri}. Literal signs affect only actual affine offsets. The original actual selector clause row has rank-two normal plane
P_r=span(s_{r1},s_{r2}),
and each actual used row has rank-two normal plane
U_{ri}=span(x_{v(ri)},s_{ri}).
These planes are all physically present, with genuine row owner multiplicities, and distinct across every occurrence and clause bank: selector support uniquely identifies clause/index, truth coordinate occurs in U not P. In the verified reduced synchronized chart with other guard/filler free modes eliminated, the remaining equality/split/zero rows have rank≤1; if further rank-two modes survive in a broader chart, lower bounds below still apply to specified present planes provided independent-coordinate structure remains, and upper bound requires that exact row-type description.

For an arbitrary normal-pin subspace H of rank k, choose k of these independent actual coordinates such that restriction map H→GF2^k is injective (pivot columns of a basis matrix). Let t truth coordinates and q selector coordinates among the pivots, k=t+q. If H contains a nonzero vector supported on a set of actual coordinates S, then S must contain a pivot. If no pivot in S, H is disjoint from span S, so quotient modulo H is injective there. This is elementary Gaussian pivot restriction, not an assumption that H is coordinate-generated.

## 2. Simultaneous coordinate/private-diagonal parameter requires linear rank

For each clause r, P_r has no private diagonal: each of its three nonzero lines s_ri lies also in distinct U_ri. The four plane obstruction spans only the three actual truth coordinates of that clause and its two private selector coordinates (proper clause). If no pivot in these five actual coordinates, quotient modulo H injective on its whole span. All four planes remain distinct and their three shared lines survive, hence obstruction persists. Thus any pin H making EVERY plane have an eligible private diagonal or simultaneous coordinate basis must hit at least one pivot among these actual coordinates for each clause. Truth coordinate pivot belongs to at most d actual clauses, selector pivot to just one. Consequently
m≤d t+q≤d k.
So k≥m/d, in balanced or arbitrary proper exact5 source m=5n/3 gives k≥n/3. This applies even if chart exact targets abundant, and even for arbitrary noncoordinate H, not merely observed-normal pins. No assertion that many pins guarantee arbitrary instance exact solution.

If structural paid removal of entire distinct original/current plane owner groups allowed, a clause with no pivot in its five coordinates remains a private obstruction unless at least one of its four plane groups is fully removed. Clause-specific plane groups are distinct across clauses. Thus ≥m−d k distinct original plane group's physical costs must be dropped, counted on actual original owners. If each such group has verified minimum actual physical mass L_min, paid mass≥L_min(m−dk)_+. No unverified multiplicity substituted from raw lift role labels. This lower is on structural omission counts, not actual defect of returned word; omitted rows may happen to be true.

## 3. Degree-two fanout pin parameter exactly n on exact5 semantic chart

This strengthens to a different and larger obstruction for C4's degree-two weighted matching rank backdoor on the same actual semantic representation. For each truth variable v, each of its d_v actual occurrences supplies distinct U_ri with shared x_v. Suppose x_v not among t truth pivots. Mark an occurrence (r,i) if selector normal s_ri has at least one of its actual independent selector-coordinate coefficients at a pivot. If v has at least three UNMARKED occurrences whose used planes are all retained, consider their span
S_v=span(x_v,s_{r1,i1},s_{r2,i2},s_{r3,i3}).
Every vector in this span has zero pivot coordinates: x_v unpivoted and the three selector normals unmarked. Hence H∩S_v={0}. These are distinct clauses (proper source), distinct independent selector supports, so the three U projections remain rank2 distinct and share the nonzero projected x_v. Actual fanout≥3. Contradiction to degree-two condition. Thus every unpivoted truth variable requires at least d_v−2 marked or paid occurrences (if negative use0). Each selector coordinate s_{r1} or s_{r2} pivot marks at most two actual occurrence selector normals in its clause (its own and s_{r3}); if both pivot, at most3, still ≤2 per pivot. Summing over unpivoted truth variables,
Σ_{v unpivoted}(d_v−2)_+ ≤ 2q+b_occ,
where b_occ counts fully removed distinct actual used plane groups U_ri, one per occurrence. Omitting selector plane P_r does not remove its U_ri from fanout of x_v.

For genuine exact5 (d_v=5), unpaid b_occ=0:
3(n−t)≤2q
⇒ k=t+q≥t+(3/2)(n−t)≥n.
More generally if every occurring root d_v≥4, 2(n−t)≤2q implies k≥n. Upper bound for the exact verified synchronized chart whose other actual rows rank≤1: fix all n independent truth directions x_v. Every U used plane collapses to its selector line; clause selector planes P_r become pairwise disjoint private 2D blocks (no inter-clause relations). Each surviving rank2 line fanout1. Other rows rank≤1 cannot increase rank2-plane fanout under quotient. Thus minimum fanout-backdoor pin rank exactly n for this chart (degree≥4). Affine pin signs independent of structural geometry; this result says nothing about solving original source without that particular structural reduction.

Paid form exact5:
b_occ≥3(n−t)−2q=3n−3t−2q≥3n−3k.
Thus small-rank pin plus paid nonlinear degree-two matching on this chart must omit linearly many actual occurrence plane groups. Their weights are actual physical owner counts; if verified min group multiplicity L_min, paid mass≥L_min·(3n−3k)_+. No source target/known word used. These are real plane groups, not raw vertex IDs supplied to a blind algorithm.

## 4. Scope and relevance

Private-diagonal relation-complete/extra-syndrome FPT and C4 actual fanout matching FPT are genuine conditional structural algorithms. This note rules out acquiring their full structural parameters with sublinear pin rank on this natural verified hard-image semantic chart of exact5, unless using a different representation/nonlinear projection or other actual decomposition. It is NOT a complexity-theoretic lower bound for arbitrary solvers, not a claim a small defect word cannot be obtained, not an ETH claim. Physical raw lifts may have other charts or extra modes, and approximate words may sit outside this exact semantic chart. The actual source challenge remains. No new stock run or retune.