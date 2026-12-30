# Pair owner-reward beyond four-point equality: anchor subdominant tree, exact error certificates and weighted recourse

2026-12-28. Addendum to previous actual missing-threat blocker matroid and exact tropical/phylogenetic pair reward backend. Even if pair overlaps fail tropical four-point ties, construct a maximum pointwise subdominant anchored tree pseudometric via max-min Gromov similarity closure. Optimize its exact concave laminar tree objective over actual blocker matroid bases. Result is a certified physical upper candidate with explicit additive loss gap relative to optimum CAPPED objective; use actual matroid contractions for stronger error bound, try all actual anchor IDs once and combine valid lower/upper intervals. Measured error not generically small. Same prior N198/M330 physical carrier, only zero weight on one designated pair row (no source replacement/new raw stock): nonlaminar reward path genuinely fails tropical, five anchor tree rewards2,2,4,4,4; best yields weighted cap/physical optimum0 while unweighted physical defect1 (NOT SAT). Exact finite arithmetic replay. No claim global complexity or generic useful bound.

Credit: prior C3 actual blocker circuit matroid + pair-weight tree cut objective + one chosen-cell ordinary MI; classical single linkage / ultrametric bottleneck closure, tree path metrics. New anchor constrained pointwise optimal subdominance, actual cap reward error and blocker contraction certificate. 

## 1. Scope and constant-complement metric

Fix actual independent owner choices, incumbent, selected actual seed labels X, reference-derived capped upper H>=actual weighted defect D, H(M0)=D(M0). Prior exact reduction H*=min_chart H=K−max_basis R, blocker missing-flag matroid M mechanically verified, rank r, ground F size q. Pair-only rewards (all positive supports size1/2), actual nonnegative rational singleton a_i and pair c_ij sums. For any actual basis T of r flag IDs,
    R(T)=sum_{i in T} beta_i − C binom(r,2) + sum_{unordered {i,j}⊆T} d_ij,
    beta_i=a_i+sum_{j≠i} c_ij, C>=max(1,2 max c_ij), d_ii=0, d_ij=C−c_ij distinct.
This is exact pair OR identity, proven prior. d metric (distinct d between C/2,C; triangle). No four-point condition assumed. Degenerate q<=1, r<=1 or q−r<=1 direct polynomial enumeration, but following works whenever q>=2. All actual input weights rational, no external hidden values.

## 2. Canonical best anchored subdominant tree

Take any actual flag o as anchor (including loop if present, allowed metric point, not necessarily selectable). Define heights h_i=d(o,i); h_o=0. For i,j define Gromov similarities
    g_ij=(h_i+h_j−d_ij)/2.
Metric triangle gives g_ij>=0 and |h_i−h_j|<=d_ij ⇒ g_ij<=min(h_i,h_j). g_ii=h_i, g_oi=0. 

For DISTINCT i,j let gbar_ij=max over paths i→j of minimum g_ab across path edges (complete actual flag graph). Simple paths suffice since removing repeated subwalk cannot reduce bottleneck; direct edge gives gbar>=g. Define diagonal gbar_ii=h_i. Max-min closure computable by Floyd-Warshall-style update gbar_ij=max(gbar_ij,min(gbar_ik,gbar_kj)) across all k (dynamic max bottleneck), O(q³), rational min/max no bit blowup. For each path, first and last edges bound bottleneck<=min(h_i,h_j), so same bound after max. Concatenate optimal paths i→k→j, remove loops if needed, gives
    gbar_ij >= min(gbar_ik,gbar_kj).
Cases repeated i,j,k also hold via height bound. Anchor similarities stay zero (any path first/last anchor edge0).

Thus gbar exact ultrametric SIMILARITY (not distance); hierarchy realization:
 For levels t>=0 among distinct positive gbar/g values, equivalence of i,j with gbar_ij>=t on those labels height h_i>=t. Transitivity from inequality, nested components as threshold changes. Equivalently take components of graph edges g>=t (same declared relation by bottleneck connectivity). Root depth0; merge clusters at their maximum shared threshold, all merge depths nondecreasing along root→leaf. Add labeled leaf i at exact depth h_i (>=any ancestor joining threshold), zero-length edge allowed for label at merge. Anchor label root or zero-length leaf. Singleton height may differ, so this is generally additive tree metric, not ultrametric distance with equal root heights. O(q) branching nodes after compress unary duplicates, levels can be found by sorting exact weights. All lengths differences of nonnegative ordered rational depths. LCA depth of i,j exactly gbar_ij by threshold equivalence. Define realized possibly zero-distance pseudometric
    d^o_ij=h_i+h_j−2 gbar_ij.
Nonnegative, d^o_ii=0, exact d^o_oi=h_i, and d^o_ij<=d_ij because gbar>=g. Distinct flags remain distinct labels even if zero distance. Verify all pair actual identities. This is target-free tree acquisition for ANY d metric (no maximum unknown). 

Strong pointwise optimality under anchored assumptions: For any symmetric similarity s>=g obeying s_ij>=min(s_ik,s_kj), iterating along any path gives s_ij>=minimum g along that path; thus s>=gbar. For any other nonnegative tree metric/pseudometric D' on same labels with D'<=d pairwise and D'(o,i)=h_i all i, root its tree at actual anchor. Its LCA similarities s_ij=(h_i+h_j−D'_ij)/2 satisfy tree nested-path inequality and s>=g. Therefore D'_ij<=d^o_ij pointwise. So d^o is LARGEST pointwise subdominant tree with exact anchor distances, not merely heuristic nearest metric; no claim largest unanchored or all metrics. If d additive tree, exact original qualifies, hence d^o=d for every anchor (consistency with previous theorem).

## 3. Exact safe objective and computable approximation interval

For each anchor define tree reward on actual r-bases:
    R_o(T)=sum_{i∈T} beta_i−C binom(r,2)+sum_{unordered i,j⊆T} d^o_ij.
Using actual tree edge descendant side flag sets, sum distances decomposes into sum_e ell_e k_e(r−k_e), previous concave laminar count objective. Ell_e>=0 incl zero, exact weighted tree reward OPT v_o=max_basis R_o via polynomial chosen-cell LP, rank separation, integer lower/upper laminar base cell and ordinary matroid intersection. R_o need not nonnegative or monotone on all subsets due fixed-r constant; only basis objective matters. No extending non-monotone tree reward from independent sets; original R monotone justified restricting true max to bases, THEN solve tree surrogate on same basis domain. 

Let delta^o_ij=d_ij−d^o_ij>=0 (diagonal0).
    R(T)−R_o(T)=sum_{unordered i,j⊆T} delta^o_ij.
Exact pointwise nonnegative loss, not expected or average. Since v_o<=max R, cap optimum H*<=K−v_o. Any tree-optimal actual basis T_o has R(T_o)>=v_o, backfill owner choices avoiding all selected missing flags; actual missing reward may include additional flags (cannot exceed true max) and actual H(M_T)<=K−R(T_o)<=K−v_o. Actual weighted D <= H, strict H decrease from true-ref equality implies strict actual gain. Return best verified actual or old reference, never require new candidate if worse.

Any U_o>=max_basis sum delta gives
    v_o <= max_basis R <= v_o+U_o,
    K−v_o−U_o <= H* <= K−v_o.
Proof for each basis R<=R_o+U, maximize. LOWER bound is on CAPPED upper-optimal H only, NOT original physical D optimum, which may be lower. A measured width U is conditional additive quality.

Several polynomial U_o:
(i) binom(r,2)*max_{i<j}delta_ij, or sum largest binom(r,2) entries over distinct actual unordered pairs (no repeated pair).
(ii) Stronger actual blocker-aware certificate. For every nonloop i (rank{i}=1), compute
    b_i = max_{basis U of contraction M/i} sum_{j∈U} delta_ij,
by greedy weighted matroid independent base algorithm on actual rank oracle. M/i rank r−1 with independence U iff U∪{i} independent in M; no hidden representation. Hence b_i=max_{B basis containing i} sum_{j∈B\{i}} delta_ij. Actual loops never selected; set b_i=0 or discard. For any basis T,
    sum_{unordered i,j⊆T}delta_ij
      = (1/2) sum_{i∈T} sum_{j∈T\{i}}delta_ij
      <=(1/2)sum_{i∈T} b_i
      <=(1/2) max_{B basis M}sum_{i∈B} b_i.
Compute latter greedy once. Rational half allowed, can floor if all weights integral and requested integer bound on distortion? Delta rational may not integral, so use exact rational (no floor claim except original H integer lower rounding valid separately). Take minimum of this and (i). Valid independent of same basis attaining all b_i; enough upper. Complexity O(q) extra matroid greedy calls per anchor. Could be much tighter than top pair sum if errors involve incompatible flags. Not guaranteed small; example all errors on loops ignored exactly.

Try all q anchors (or fixed predeclared subset) polynomial, all actual flag IDs, exact no target labels. For each calculate v_o,U_o and actual basis/backfill D/H; combined valid cap interval
    max_{o tried}(K−v_o−U_o) <= H* <= min_{o tried}(K−v_o),
with optional lower max0 because H>=0, upper further min of exactly reevaluated actual H for each chart and original ref. Then best actual D among backfilled charts/reference is a legal source candidate with same fixed context. Choosing anchor by max v_o minimizes certified conservative upper; choosing by best measured U minimizes worst gap guarantee; choosing by actual H/D after all computations also valid and may improve. No statistical multiple-testing issue (deterministic). Bound guarantee for anchor-specific candidate additive U_o wrt H*, not raw source optimum. If lower==upper, exact H optimum certified even if four-point fails; if nonzero optimum no NO. Can also stop when true D=0 physical by direct verification all weights positive; zero-weight defect only weighted certificate.

## 4. Fixed measured weighted control on same actual N198/M330 source

No new source generation or tuning; use exact previous tropical actual carrier with three bad seeds A_i=(a_i,p_i,q_i), copies p_i→v_i, pair rows (¬v_i,¬v_j,u_ij), critical rows (¬a_i,r_i,s_i) i1,2, balanced padding (full previous note). Prior all eight actual chart words/2640 row checks stored. Modify weight ONLY of pair row (v1,v2) from1 to0, other physical row weights1. This is an explicit weighted objective, raw source unchanged, no claim zero cost means SAT. Measured chart defect H=D_weighted on this bank still exactly
    x_A1,a1+x_A2,a2 + x_A1,p1*x_A3,p3 + x_A2,p2*x_A3,p3.
Full truth differs from weighted only if omitted zero weight row false. Missing flag matroid unchanged, ground in order E1,E2,E3,F1,F2, rank3, parallel pair circuits {E1,F1},{E2,F2}, E3 coloop. Reward supports nonlaminar path {E1,E3},{E2,E3}, and singleton F1,F2; K=4. Actual four flag bases (bitmask little-endian) 7,14,21,28 rewards 2,3,3,4. Tropical fails: fix S=one cost flag, quartet three threats + other cost. Pair overlap sums two entries1, one0 (unique minimum). d=C−c with C=2 and only c13=c23=1. Thus d not additive four-point. 

Exact max-min all five anchor calculations (finite 4 bases each checked):
 anchor E1: v_o=2, contraction-aware U_o=2, actual max distortion2; R_o on bases [2,2,2,2].
 anchor E2 same.
 anchor E3: v_o=4, U_o=1, actual max distortion1; R_o [1,3,3,4].
 anchor F1 same as E3.
 anchor F2 same as E3.
Check exact pointwise R=R_o+sum delta on ALL20 anchor/base pairs. For E1/E2, lost distances only pairs E3-F1 and E3-F2, each1. For E3/F1/F2 lost pair only E1-E2,1. Contraction certificate calculated from all true four bases here independently equals max distortion in every anchor. Companion replay JSON actual matrices, pair rewards and losses. 

Best anchor E3/F1/F2 v=4 exactly total possible reward K, gives H*=0 (combine nonnegative H lower0). Corresponding basis mask28={E3,F1,F2}, backfill p1,p2,a3, actual closure {p1,p2,v1,v2,a3}. Prior all-row truth verified physical unweighted D1, sole false row (¬v1,¬v2,u12) now zero weight; weighted D=0. Reference weighted D2. Strict weighted actual improvement, exact cap optimum, NOT unweighted SAT certificate. No new raw run, no stock selection; fixed row weight change analytic and anchor scan exhaustive all actual flags as theorem. Here approximation anchor metric not exact even best, yet weighted optimum exact through rank objective and total weight, no general such outcome. 

## 5. Scope

This approximation is for pair-only reward after actual missing-threat matroid recognition under independent physical owner choices and fixed context. No general non-matroid backend, no arbitrary cap3 physical optimizer, no generic small d-distortion or useful outcome. d^o pointwise largest only among subdominant tree pseudometrics preserving that SAME exact anchor distances. Exact weighted backfill, zero-weight clauses distinguish weighted near from SAT. Bounds on opt CAPPED objective H, not full source optimum or source NO. No NP⊆BPTIME(n^{O(log n)}) / NP⊆BPP proof.
