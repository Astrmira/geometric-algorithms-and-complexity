# Threshold-stabilized outlier guards and minimum observed crossing count: global port-scale semantic recovery without discarding whole regions

NAV, 2026-12-28. Stronger final step for the preceding actual raw two-sphere cleanup. That theorem recovered row colors/semantic types at port scale outside a small fraction of whole primitive outliers; their massive guard interiors could still create O(kL) spurious crossing labels. Here use a common threshold in (.5,.51) on the SAME actual two-sphere label frequencies. Reflecting guard contraction makes even an OUTLIER primitive almost CONSTANT under one thresholded canonical label (which may be the wrong true region label, or UNKNOWN); all trusted/meaningful guaranteed labels remain correct for EVERY threshold in this interval. Enumerate the finitely many actual threshold configurations and choose the one minimizing observed #crossing material predictions. Uniform actual true-positive lower bound then implies a small GLOBAL false-positive count, without knowing which primitives are outliers or their labels. Consequently the subsequent raw boundary-reaching path classifier has globally arbitrarily small fixed PORT-SCALE error, no outlier interior exclusion needed. Still approximate actual type recovery, not exact parser or mode-component solve. Only actual clause-region-like gluings with every true shared port-material touching >=2 primitive regions, as previously scoped. No new raw run.

Mother: B2-native-actual-highgirth-raw-two-sphere-nonbacktracking-reflecting-guard-halfloop-spectral-contraction-port-scale-edit-aware-boundary-semantic-type-acquisition-proof-NAV-C7-20261228.md (25,017B). Import exact guard nonbacktracking recurrence and uniform spectral contraction eta_T→0, actual raw/reflecting coupling, true non-guard anchor spheres, spectral initial error and previous outlier count, all with actual physical types. This addendum changes ONLY raw label rounding and error analysis, not any construction or graph repair.

## 1. Threshold rounding and uniform correct-label margins

Recall k primitives, L, fixed J, raw full 3regular highgirth incidence, actual initial spectral labels ell(v), proof alignment and |E_0|<=K_0 kL uniformly J. Each vertex v has actual two-sphere label distribution p_v: average of empirical label frequencies on full incidence spheres at radii T,T-1 (T fixed large); weights1/2 each. All frequencies rational from actual balls. Our new rounding rule for any threshold tau∈(1/2,51/100): output the unique label ell with p_v(ell)>tau if one exists (at most one by sum1), otherwise a SPECIAL COMMON UNKNOWN LABEL ⊥. Treat ⊥ as a legitimate identical color when comparing row labels for the eventual shared-boundary test; it is not a new region semantic variable. This is deterministic given tau.

Previous correct-majority guarantees have uniform margin above 51/100, not just above1/2:
- For every trusted guard vertex whose reflecting error<=1/8 and at most one ext pad within guard radius T, actual raw wrong-label mass <=1/8+1/3=11/24, hence correct frequency >=13/24>51/100.
- For true non-guard meaningful vertices all listed anchors good, each actual sphere has correct fraction at least 25/48 minus the threshold corruption fraction. For the shorter sphere t=T-1, at most7·2^(T-1)/1024 corrupt vertices and total3·2^(T-2), so correct fraction >=25/48−14/3072>0.516>51/100. Longer sphere no weaker. Good external pad root has correct guard fraction >=2/3−small. Thus their average likewise strictly above51/100.
These are the exact margins from previous physical anchor counts and guard coupling. Therefore ALL the previous bounds on wrong labels of trusted primitive rows/private vertices hold UNIFORMLY for every tau in the threshold interval, not just the old majority rule. Denote B_tr the actual proof upper on wrong trusted interior vertices from earlier (5):

    B_tr <=94[C_close+2048 K_0 kL/2^T]
               +256 eta_T² K_0 kL +3·2^T C_close,

where C_close <=(c'_T/J+o(1))kL. This is a common upper bound uniform in tau. Trusted primitive definition as before uses initial guard-label error fraction <=1/16. Their correct reference labels are distinct actual aligned spectral labels. Outlier count U and guard volume obey

    U <=16 K_0 k/(105+135J),
    sum_outlier |guard vertices| <=16 |E_0| <=16 K_0 kL.        (1)

The second inequality is important: while outliers' total guard volume need not be small relative port scale, it is bounded by the INITIAL absolute spectral error times fixed factor. Both are proof-only categories of primitives, not given to algorithm.

## 2. Reflecting full-label distribution contraction on outliers

Fix one actual OUTLIER primitive i. Its guard-only graph W_i has (105+135J)L vertices. It need not have any dominant correct initial label; use the full empirical distribution pi_i of original spectral labels ell among its guard vertices (all labels in a finite set; include unmatched IDs). For each label c define its actual initial indicator vector f_c on guard. Orthogonal decomposition into mean plus mean-zero and previous reflecting B_T contraction give

    sum_c ||B_T f_c - pi_i(c) 1||_2²
      <= eta_T² sum_c ||f_c-pi_i(c)1||²
       = eta_T² |W_i| [1 - sum_c pi_i(c)^2]
      <= eta_T² |W_i|.                                        (2)

This uses all labels without multiplying by number of clusters. In guard reflecting model B_T is row stochastic nonnegative, so at each v its row-label frequency vector p_v^{ref}=(B_T f_c(v))_c is a genuine probability vector.

For any guard vertex whose guard-only distance from EVERY external pad is >T, an actual raw nonbacktracking walk of length T or T−1 cannot exit guard or meet a reflecting half-loop. Therefore its actual raw two-sphere frequency p_v is EXACTLY p_v^{ref}, not just a coupling approximation. (True raw girth makes NB endpoint distribution uniform on each distance sphere.) Call such guard vertices deep. Vertices within guard distance T of some external pad, in the entire outlier primitive, number <=45L·b_T (b_T=1+3(2^T-1)) by actual maxdegree guard balls and 45L external pads. We will simply pay all such near guard rows; since number of outlier primitives small, this is port-scale after J choice.

For proof, choose tau uniformly from open interval (1/2,51/100), length1/100. Define a proof-only CONSTANT label for all guard vertices of this primitive

    lambda_i(tau) = unique c with pi_i(c)>tau, if any; else ⊥.

Not required to be its true aligned label, may coincide with another primitive or UNKNOWN. For a deep vertex v, its threshold label differs from lambda_i only if some c crosses the threshold between p_v(c) and pi_i(c): one >tau, other <=tau. A probability vector has at most one coordinate >1/2, so at most TWO labels can possibly cross a threshold in the open interval (one with p_v>1/2, one with pi_i>1/2). Therefore with uniform tau the disagreement probability is bounded by

    100 sum_{these <=2 labels}|p_v(c)-pi_i(c)|
       <= 200 ||p_v-pi_i||_2.

Even if RHS>1 it is a valid upper bound; ties at finite threshold endpoints irrelevant to continuous expectation. This estimate does NOT sum over all k labels, crucial for constant port-scale bound. By Cauchy and (2),

    E_tau[#deep guard vertices of i with threshold label !=lambda_i]
        <= 200 sum_{v deep} ||p_v-pi_i||_2
        <= 200 eta_T |W_i|.

Same globally chosen scalar tau for ALL outlier primitives; independence across vertices/regions not needed for linear expectation. Sum using (1):

    E_tau[total unstable deep outlier guard vertices]
          <=200 eta_T sum_outlier |W_i|
          <=3200 eta_T K_0 kL.                                (3)

This is the new mechanism: even if an outlier's initial labels globally WRONG, most deep guard vertices receive a common possibly-wrong constant label after appropriate threshold, since entire label frequency vectors become close to their internal average. A plain argmax may be unstable when two labels have near tie; threshold above one half deliberately allows a common UNKNOWN label and removes that obstruction. No assumption of a dominant label on outliers.

There exists a SINGLE tau in interval giving actual unstable deep guard count <= (3) (if all values greater than their mean bound would contradict expectation). All probabilities refer only to this proof choice; algorithm below will be deterministic and need not observe which tau stabilizes hidden outliers.

For this tau, regard ALL rows within an outlier primitive as compared to its one constant label lambda_i. Every deep guard row except unstable ones matches it; conservatively pay all near guard vertices as above. Every non-guard row in outlier (51L actual equality +source rows) also conservatively pay (no need hidden type classification there). Thus total actual ROW vertices inside outliers whose updated label differs from their primitive's one constant reference is at most

    B_out <= 3200 eta_T K_0 kL + (45 b_T+51)L U.                 (4)

For trusted primitive reference constant is its own true aligned label; wrong trusted rows <=B_tr. Neither U membership nor lambda_i given to algorithm.

## 3. Deterministic threshold selection by minimum observed crossing prediction count

Restrict to earlier clause-region-like gluing where EVERY true global shared material has incidences in at least TWO distinct primitive regions (e.g. actual base proper cubic source). Same-mode labels entirely within one primitive must be excluded from this statement; otherwise cross detection wouldn't equal original shared port role. Let S_* be the TRUE actual shared material set (unknown to algorithm). Each other private material has its three actual row occurrences all in its own primitive. For any tau, form actual predicted crossing/shared material set

    S_pred(tau) = {physical material with its three incident row labels
                   (rounded at tau) NOT all equal}.

All labels including UNKNOWN counted simply by equality; no use of hidden primitive identities or hidden table. This predicate depends only on the given raw rows and raw sphere rounded labels.

Uniform lower on true shared detections for ALL tau: let S_U be true shared labels touching any outlier primitive, |S_U|<=dU with d=9L ports per primitive. Let trusted-row error bound B_tr from §1 hold for every tau. Any true shared material not in S_U and not touching any wrong trusted row has all its actual owner rows labeled by their own true aligned trusted primitive IDs, with at least two distinct such primitives. Distinct aligned labels, so detected. The number of true shared labels touching a wrong trusted row <=3 B_tr (each actual row contains at most3 materials; actually only one shared, conservative). Therefore for EVERY tau

    FN(tau)=|S_* \ S_pred(tau)| <= M_miss := d U+3 B_tr.         (5)

This is independent of how outlier labels fluctuate, and holds for all threshold choices, not just the proof-good threshold.

For the existential good tau in §2, false positives are bounded even inside outliers: each private label has all three actual incident rows in its own primitive. If all three labels equal that primitive's chosen constant reference, it cannot be predicted shared, even if the constant is ⊥ or identical to some different primitive's reference. Hence every false-positive private label is incident to at least one ROW whose label differs from its own primitive's constant reference. Each such row can pay at most3 actual material false positives. Thus the good tau has

    FP(good) <=3(B_tr+B_out).                                   (6)

Note we do not need to recover the correct identity of an outlier's spectral block; constancy inside it suffices to prevent false-cut labels. This is why large raw guard mass of few outliers no longer ruins absolute boundary error.

Algorithm can now select threshold without knowing true partition, S_*, U or any reference. Actual label frequency distributions p_v rational and finite. For each vertex its threshold output can change only when tau crosses the unique maximal probability >1/2 (then switches from that label to UNKNOWN); at most n_raw breakpoints. Enumerate all distinct intervals and breakpoint/end threshold configurations within [.5,.51] using actual rational midpoints and strict > rule (continuous witness tau lives off a measure-zero finite set, but including breakpoints harmless). For each compute S_pred, choose tau_* minimizing observed cardinality |S_pred(tau)|, deterministic ties. Polynomial enumeration; no hidden error measure or ground truth needed.

Since some actual threshold configuration realizes good comparison, at chosen tau_*

    |S_pred(tau_*)|<=|S_pred(good)| <= |S_*|+FP(good).

And by uniform true-positive lower from (5), |S_pred(tau_*)∩S_*|>=|S_*|-M_miss. Hence

    FP(tau_*)<=FP(good)+M_miss,
    |S_pred(tau_*) △ S_*| <= FP(good)+2 M_miss
                         <=3(B_tr+B_out)+2(dU+3B_tr).           (7)

This is deterministic acquisition with an existential comparator (the good tau proof), not a randomized selection whose quality must be known externally. Even if chosen threshold does not itself stabilize outlier labels as much as the good one, minimizing total predicted crossing count plus uniform true-positive guarantee yields the exact same small false-positive/error bound. No need identify outliers or their dominant labels. Counting actual material IDs, not a cut-edge proxy or per-row multiple charge.

All terms arbitrarily small relative kL: choose T first large so anchor 2^-T and eta_T (both eta_T and eta_T²) terms as small as required; then choose J large so close-pad fraction times 2^T, and U/k~O(1/J) terms multiplied by b_T and d/L=9, also as small as required. Constants K_0,a independent J, key. On earlier simultaneous good highgirth event with aggregate close-pad count, for any fixed eta>0 this yields

    |S_pred(tau_*) △ S_*| <= (eta+o(1)) kL

by proper fixed choices T,J. This is TOTAL true shared-material detection error over full raw graph at port scale, including spurious predictions in massive guard outliers. It is stronger than merely true-positive rate or approximate clustering fraction; the algorithm does not use true shared count. No assumption on false output labels inside outliers beyond reflecting frequency concentration.

## 4. Global actual boundary mark/semantic classification, no outlier exclusion

Now use predicted shared set S_pred(tau_*), with total actual material symmetric difference E_s bounded in (7). Mark predicted boundary rows by whether adjacent to ANY predicted shared material. Truth: every true primitive boundary row contains exactly one true shared label, other rows none. Any row whose mark differs must touch at least one material in the shared-set symmetric difference, and each material has three actual row incidences. Therefore total actual wrong boundary marks <=3 E_s in the ENTIRE raw graph, with no outlier exclusion. Remove predicted shared material vertices and their incident edges, retaining all rows.

Let F be union of actual shared-set symmetric difference (material vertices) and actual wrong boundary mark row vertices, |F|<=4 E_s. For any vertex outside full-raw radius-(K+1) neighborhoods of F (fixed K=10), its nonbacktracking radius-K exploration in predicted port-deleted graph with predicted boundary marks matches exactly the corresponding TRUE intrinsic primitive graph (delete true shared labels, mark true boundary equality rows). A path disagreement requires encountering a wrongly kept/deleted material or wrong row mark, hence a seed in bounded distance. This argument now holds in ALL primitive interiors, including outliers, because false marks/material removals globally controlled; no relying on their labels being correct. The proof-only set F not supplied. Actual affected vertices <=4 b_(K+1) E_s.

Use same actual K=10 path classifier as previous theorem:
  - predicted boundary rows non-guard;
  - otherwise a vertex predicted non-guard iff at least TWO distinct first-edge paths reach a predicted boundary row within length<=K. Nonbacktracking paths, stop at first mark, predicted shared vertices absent.
In TRUE intrinsic graph every non-guard X/Y/source/internal equality vertex has those actual two non-guard branch paths to boundary, length<=9, as explicitly enumerated previously; boundary row directly marked. A true guard vertex with at most one external pad in its guard radius-K ball cannot have two such paths: every path to boundary first exits guard through an external pad, unique possible pad and unique path because full actual girth>2K+1; if start that ext pad sole exit branch; no pad none. Multiple-pad ambiguous guard vertices globally <=b_K C_close. Hence actual guard/nonguard flag errors over ENTIRE raw family at most

    E_flag <=4 b_(K+1) E_s + b_K C_close

(conservatively include wrongly removed vertices in seed neighborhood). No untrusted-region error multiplier by reservoir size. Previous degree-pattern local type recovery now valid globally outside bounded error neighborhoods:
- true row boundary mark; other non-guard row one guard material neighbor +two non-guard => internal equality, three non-guard => source.
- nonguard private material one source+two internal rows => X; three internal => core Y; two internal+one boundary => subdivision Y.
- guard material one equality row (internal or boundary) +two guard rows => external pad; all3 guard rows => unresolved internal pad/owner pooled; no false assertion to distinguish those.
Mark inconsistent signatures unknown. Wrong/unknown true recoverable subtypes can occur only within radius≤2 of preceding flag/mark/shared-type errors, actual maxdegree3 constant factor. Thus across ALL primitive interiors their actual error count O(E_s+C_close), arbitrarily small prescribed fixed fraction of kL by T then J, even though original raw spectral partition had only O(kL) fixed huge absolute error and outlier local colors may remain wrong. This is GLOBAL SEMANTIC TYPE recovery at port scale, not exact recovery. It classifies shared/private boundary roles and local guard/non-guard row/variable subtypes, **not** the actual primitive membership of all vertices or the grouping into three true mode clouds. Thresholded outlier labels may deliberately duplicate other regions or UNKNOWN; they are useful only to suppress spurious boundary marks. Correct true primitive labels still guaranteed on trusted+meaningful set as earlier, with outlier caveat.

## 5. Scope and remaining obstacle

Raw algorithm: deterministic spectral greedy-ball labels; actual two-sphere frequencies; enumerate threshold configurations, choose minimizing number of crossing-material predictions; mark boundary rows/remove predicted shared; bounded first-edge nonbacktracking path classifier; local typed degree signatures. No hidden primitive assignment, guard labels, outlier IDs, true shared count, mode bits or table supplied. Good-event distributional theorem uses the actual primitive construction, girth, uniform guard expansion and sparse ext pad proximity, known numeric scale parameters from spectral stage. No generic assertion arbitrary raw inputs possess these properties.

The new guarantee is TOTAL small actual shared-label symmetric difference and semantic type error relative kL, not just small percentage raw vertices or true-positive port detection. However grouping recovered X/Y internal equality rows into the correct THREE mode clouds per primitive/final source fibers remains unresolved under false/missing edges. Also internal guard-pad vs owner still unresolved. Pure naive connected components may join large true modes with few false edges; need actual robust mode grouping next. No exact raw parser or general solver/NP inclusion. No raw computation.
