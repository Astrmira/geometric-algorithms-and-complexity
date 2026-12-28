# Exact root metric acquisition by anchor sum/difference dictionary, with full verification

Companion to actual rational integral root-metric/ADE solver. New deterministic candidate acquisition even when norm-square linear equations underdetermined and no supplied metric. Complete only for actual reflection-closed signed dictionary, or other independently verified anchor condition. Fixed existing N84 real chart replay recovers E8 candidate from raw rows without source labels despite incomplete dictionary. No new stock or tuning.

## 1. Anchor inference and exact verification

Given actual full real normal matrix N (rank d) from exact actual rational Gaussian, nonzero normals (zero means exact NO as before), form signed dictionary U={±n_i} of exact rational vectors using equality/hash, retaining actual material IDs in original matrix. Choose ANY actual independent anchor normal columns B=(u_1,...,u_d), e.g. deterministic earliest physical IDs Gaussian. Construct candidate anchor Gram H with H_ii=2. For distinct anchors u,v, test exact membership u+v∈U, u−v∈U.
- If sum present, any unit metric MUST have inner(u,v)=−1 since ||u+v||²=2 and both ||u||²=||v||²=2.
- If difference present, any unit metric MUST have +1.
- If both present, no common unit metric (contradictory values); reject this candidate, no exact Boolean NO inference.
- If neither present, choose DEFAULT0. This last choice is not asserted forced on incomplete dictionaries.
Anchors independent, so no equal/opposite pair; if extending candidate to general labels equal/opposite would give ±2. Build symmetric integer H accordingly. Verify SPD exactly; if not, this candidate fails. Set rational P=B^{-T}H B^{-1} and check ALL actual material normals have norm²2 and ALL pairwise actual inner products integers. This full verification essential; even successful anchor SPD alone insufficient. If passes, previous ADE exact solver applies safely. Otherwise UNKNOWN for this metric acquisition, no claim no other metric exists. Actual raw row sums zero already known from chart; can check A(N^T P N)=0 explicitly, passes by algebra.

Polynomial dictionary lookups and exact linear algebra. Can try measured candidate anchor bases independently, but no universal success or search bound asserted beyond a chosen basis. Unlike unique norm-square solve, underdetermined metric may still produce valid integer candidate. Unlike guessing graph representation, direct actual rational relation tests and full metric verification.

## 2. Completeness on reflection-closed signed dictionaries

If U itself is reflection-closed under some valid integral unit metric, then for any distinct independent anchors their inner integer lies in {-1,0,1} by Cauchy-Schwarz/equal lengths. If +1, reflection s_v(u)=u−v belongs U; if −1, s_v(u)=u+v belongs U. If0, either sum/diff has norm²4, cannot belong U. Thus membership tests exactly determine all anchor pairings under that metric, including default0. In this special case ANY independent actual anchor basis recovers exact valid metric and algorithm succeeds. One need not know closure in advance for soundness (full verification), this is only sufficient completeness scope. Incomplete U can still yield correct candidate if chosen anchors have every required nonorthogonal sum/diff reflection root present, even when other pairs of dictionary roots' reflection partners absent. Whole signed dictionary closure not needed for this sufficient anchor condition. No generic argument that arbitrary real chart has such anchor basis.

Do NOT naively round all absent dictionary pair relations to orthogonality as final Gram on incomplete dictionary; direct anchor-only recovery plus full verification allows additional actual pairings inferred from linear relations among all labels.

## 3. Fixed existing N84 actual-row-only replay

Parent approved fixed replay of already frozen native E8 pair patch stock, no new inventory/tuning. Scripts graph_E8_native_patch_anchor_metric_fixed_20261228.py (1,429B) and result (384B). Read only existing actual row lists, construct true rational nullspace G of A (not supplied source normals), exact rank d=8. Greedy earliest actual material independent columns I=[0,2,14,26,38,50,62,74]. Signed dictionary membership inference above on these anchors yields integer Gram
  diag2,
  −1 on tree edges (0,1),(0,2),(2,3),(0,4),(4,5),(5,6),(6,7),
  zero others.
This is E8 Cartan tree arms1,2,4, SPD det1 exact. Recovered rational P verifies EVERY one of 84 actual material normals norm2 and every pair integer; actual A Gram zero verified. Thus on this fixed raw base order metric acquired mechanically from actual rows and dictionary WITHOUT supplied root basis/metric and despite underdetermined norm-square equations, enabling prior full ADE solver. Actual source hidden labels not used; earlier parent independently checked original N84 full real rank and explicit W28/D0. No claim arbitrary relabeling's greedy anchors must work (candidate verifier safe on any ordering).

Strict diagnostic of incomplete dictionary: computing same default0 signed sum/diff test for EVERY physical pair rather than on chosen anchors differs from recovered true Gram in 1024 entries (count physical duplicate label positions, exact). Thus reflection closure assumption genuinely fails globally, but chosen anchors suffice. This is why anchor interpolation beats naive full dictionary inference on this control. No new chart/stock tuning.

No generic root metric existence/search or arbitrary NP inclusion; only verified acceptance and stated sufficient complete/sparse anchor regimes.
