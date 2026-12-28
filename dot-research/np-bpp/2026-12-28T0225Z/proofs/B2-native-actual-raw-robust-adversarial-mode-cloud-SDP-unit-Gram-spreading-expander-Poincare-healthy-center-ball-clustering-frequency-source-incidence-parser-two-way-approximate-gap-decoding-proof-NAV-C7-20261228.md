# Raw approximate source chart: robust expander mode-cloud clustering under vertex/edge edits by SDP, then actual frequency parser and two-way gap transfer

NAV, 2026-12-28. This develops the missing mode grouping after the actual port-scale raw semantic type acquisition. First prove a general deterministic polynomial robust clustering theorem for hidden disjoint equal-size expanders with adversarial vertex/edge insertion/deletion: unit Gram SDP with nonnegative inner products and row-sum spreading, Poincare on the ideal graph despite edits, healthy center separation, and explicit ball extraction. Then apply to the ACTUAL three-mode primitive cloud graph: each true cloud has precisely 23L vertices, fixed spectral gap, and approximate semantic typing yields only O(error) adversarial graph edits. Count REAL physical source rows and real shared-label boundary-neighbor mode triples; true source row triples repeat6L and true variable occurrence triples repeat3L. Threshold, remove conflicts, and reconstruct a proper degree<=3 approximate abstract source exact-one CSP with both directions of assignment comparison, up to arbitrarily small fixed error fraction in number of source rows. Thus a genuinely raw approximate nonlinear SOURCE CHART extraction on the previously constructed highgirth clause-region image, preserving source gap with no source labels, no known target, no supplied region or mode partition. It is NOT an exact source parser, NOT a source SAT decision algorithm, NOT a physical word backfill from arbitrary recovered assignment (guard owner identification still separate), and NOT a generic B2 solver/NP inclusion.

Mothers: B2-native-actual-highgirth-dense-port-three-mode-coherent-region-separated-robust-guard-subdivided-expander-uniform-Boolean-retraction-nonlinear-triple-charge-majority-nonaffine-weight-proof-NAV-C7-20261228.md; the actual full clause-region external-gluing proof B2-native-actual-randomized-dense-port-highgirth-coherent-clause-region-three-mode-Boolean-charge-typed-base-incidence-gluing-gap-exact-target-bijection-canonical-legal-objective-external-only-repair-proof-NAV-C7-20261228.md; the raw spectral, two-sphere semantic and threshold global cleanup B2-native-actual-raw-two-sphere-threshold-stable-outlier-guard-label-rounding-minimum-observed-crossing-count-global-port-scale-boundary-semantic-recovery-without-outlier-exclusion-addendum-NAV-C7-20261228.md. The preceding cleanup gives actual shared/boundary/guard/non-guard/source/internal-eq/X/core-Y/subdivision-Y semantic type predictions with total arbitrary small fixed port-scale error, not necessarily exact. This theorem explicitly tolerates their false/missing edges rather than taking connected components naively. No new raw run.

## 1. General hidden equal-size expander edit model

Let an ideal hidden graph G_0 on vertex set U be the disjoint union of t actual connected components C_i, all of size M>=2, each with unnormalized combinatorial Laplacian gap at least a>0 (mean-zero Poincare constant). Actual observed graph G on vertex set W is given; it can omit ideal labels, add extraneous labels and add/remove arbitrary edges. Graphs compared on union of vertex IDs. Edges as actual unordered endpoint pairs, count multiplicity if present; observed/ideal simple in our application. Define total graph edit

    q = |W triangle U| + |E(G) triangle E(G_0)|.

M and valid lower gap a supplied numeric parameters; t, U, ideal component identities NOT supplied. No promise that observed induced components expand or are connected. The ideal graph is only comparison structure, not accessible to algorithm. This model explicitly permits a SINGLE false edge joining two true large expanders, or missing vertices splitting components (where naive connected components fails).

We give a deterministic polynomial algorithm on G and M returning disjoint groups of its actual vertices, with a partial one-to-one alignment to true C_i correctly classifying all but O((q+1)/a) vertices of U∪W and leaving at most O((q+1)/(a M)) ideal groups entirely unmatched, constants universal when a<=constant. More precisely explicit counts below. This is an approximate alignment theorem under hidden expander edit premise, not exact recovery or general recognition of the premise. The +1 comes from fixed additive SDP tolerance, avoidable with smaller tolerance.

## 2. Polynomial rational Gram SDP: exact feasible near optimum

Use observed vertices W, w=|W|. If W empty return empty groups; guarantee then follows by q>=|U| (no ideal vertex observed). Otherwise solve the following semidefinite program with symmetric real Gram variable G=(G_uv)_{u,v∈W}:

    minimize Phi(G)=sum_{uv∈E(G_obs)} (1-G_uv),
    G PSD,  G_vv=1,  G_uv>=0 for all u,v,
    sum_{u∈W} G_vu <= M for every v.                            (1)

Here G_obs denotes given graph (avoid overloading Gram). Distances d_uv=1-G_uv in [0,1] by PSD, unit diagonal and nonnegative entries. Equivalently choose real unit vectors z_v with G_uv=<z_u,z_v>, objective half squared distances across observed edges, and row spreading upper M. No dimension bound or integrality of Gram requested.

**Exact feasible comparison even with extras/missing vertices.** In proof assign all observed true vertices of an ideal C_i the same unit basis vector, distinct orthogonal vectors for distinct C_i, and EACH extra observed vertex v∈W\U its own separate orthogonal singleton vector. (No vector needed yet for missing true labels.) Then Gram entries0/1, row sum exactly number of observed vertices from that ideal component <=M, or1 for extras. Hence feasible. Every observed edge that is also ideal costs0; others cost at most1. Consequently Opt<=q_plus := |E_obs\E_0|. Missing vertices never obstruct witness feasibility, extras not all grouped into a dangerous huge trash class; each assigned a distinct singleton.

**Polynomial rational solution with exact feasibility and additive <=1 optimality.** We need not presume arbitrary SDP exact optimizer computable. Feasible set compact (each entry in [-1,1]), nonempty, and has an explicit inverse-polynomial relative interior point in affine diagonal-one space for M>=2:

    G_int=(1-alpha) I + alpha J_all,    alpha=1/(4w).

Diagonal1, all offdiagonal alpha>0, minimum eigen>=1-alpha>=3/4, row sums1+(w-1)alpha<5/4<M. For w=1 the SDP trivial; otherwise w>=2. In Frobenius ball of radius r_0=alpha/4 around G_int within symmetric diagonal-one space, entries stay positive off diagonal, eigenvalue min stays >1/2, row sums change by at most sqrt(w)r_0<1/4; all constraints hold. Thus inverse-poly inner and outer radius bounds with explicit rational data. Objective coefficients integral and Phi between 0 and m_obs=#observed edges on feasible set.

Use standard rational ellipsoid weak optimization with exact feasibility separation. To make needed bit/accuracy premise explicit: at any rational symmetric proposed matrix check linear inequalities and obtain rational PSD separation if indefinite (symmetric rational elimination/Schur complement produces a negative quadratic direction v, giving valid linear separator <vv^T,G>=v^T G v>=0; a zero diagonal with nonzero offdiagonal likewise yields a rational negative test by a two-coordinate direction). Rational elimination has polynomial bit complexity in matrix input sizes. Outer radius O(w). If objective threshold theta>=Opt+1/4, mix an actual optimum with G_int by rational weight t_0=1/(8(m_obs+1)), raising objective at most1/8. The mixed point has relative affine ball radius t_0 r_0 contained in feasible set by convexity (nearby perturbation scaled back into G_int ball); restricting radius additionally <=1/(8(m_obs+1)) keeps objective increase from perturbation <=1/8 since |Phi perturbation|<=m_obs||perturbation||_F. Hence feasible intersection at such threshold contains an inverse-polynomial-radius relative affine ball. Exact rational separation ellipsoid can find a feasible point or report no such inner ball in polynomial time with these radius parameters, all coefficients and separating arithmetic polynomial bit. One concrete weak-optimization implementation: scan objective thresholds 0,1/4,1/2,...,m_obs+1 (polynomial number), use this feasibility procedure; first returned rational feasible point has objective <=Opt+1 (the first threshold >=Opt+1/4 guarantees a ball and hence success, ceiling step <=1/4). Earlier thin feasible sets need not succeed, irrelevant. This is ordinary polynomial approximate SDP with explicit Slater/interior bound; we assert no exact algebraic optimum algorithm. Denote returned exactly feasible rational matrix G^ with Phi<=q_plus+1.

Algorithm uses exact squared vector distances from G^, namely ||z_u-z_v||²=2-2G^_uv; no need compute irrational Gram factor. Proof may choose any real unit Gram realization.

## 3. Poincare on IDEAL graph after arbitrary adversarial edits

For proof extend the observed Gram vectors to each missing true vertex in U\W by a fresh unit vector orthogonal to all observed vectors and other missing vectors. All pairwise inner products nonnegative, all unit. No spreading constraints required on these proof-only missing coordinates; (1) applied only to observed nodes. For ideal edges also ordinary half-distance <=1. Thus total ideal within-component energy is

    sum_{uv∈E_0} (1-<z_u,z_v>)
       <= Phi(G^) + q_minus
       <= q_plus+q_minus+1 <= q+1,                              (2)

where q_minus=|E_0\E_obs| includes incident edges of missing vertices. On every common edge cost the same as observed. Extra observed edges harmless to upper bound.

For each true C_i set its mean vector mu_i=(sum_{v∈C_i} z_v)/M (including missing proof vectors). By actual ideal-component Poincare applied coordinatewise,

    sum_{v∈C_i} ||z_v-mu_i||²
         <= (1/a) sum_{uv internal E_0} ||z_u-z_v||².

Sum using (2), yielding total IDEAL within-region variance over all true vertices <=2(q+1)/a. This is robust to arbitrary edits; we never assume observed graph retains expansion or use its possibly many localized low eigenvectors.

Choose r=1/20. Call a true vertex good if OBSERVED and ||z_v-mu_i||<=r. Missing true vertices never good. Number B_true of nongood true vertices satisfies

    B_true <= |U\W|+ 2(q+1)/(a r²)
            <= (1+800/a)(q+1).                                 (3)

Call a true ideal component healthy if it has at least 9M/10 such good OBSERVED vertices. Every unhealthy component contains more than M/10 nongood true, so total volume of unhealthy true components <=10 B_true. From now on mark good only those previously good observed points belonging to HEALTHY components; treat all other observed vertices (including extra singleton and unhealthy) as bad. Let B be their count. Conservatively

    B <= q+11 B_true.                                          (4)

The proof-only labels healthy/good are not given to algorithm.

### Distinct healthy centers separated by spreading

Suppose two distinct healthy components C_i,C_j had ||mu_i-mu_j||<=1/2. Pick any observed good v in C_i. Each observed good w in either C_i or C_j has ||z_v-z_w||<=2r+1/2=3/5, whence unit Gram G^_vw>=1-(3/5)^2/2=41/50. There are >=(9/5)M distinct such observed vertices. Since ALL other observed Gram entries nonnegative, its row sum >=(9/5)M*(41/50)>M, contradicting exact constraint (1). Thus healthy ideal centers separated >1/2. Good within same center mutually distance<=2r=1/10; good of different healthy centers distance>1/2−2r=2/5. This is why a row-sum metric SDP plus ideal expander variance repairs arbitrary sparse edge edits without multiplying by component size (ordinary raw spectral projector perturbation would not give this bound).

## 4. Deterministic greedy clusters and exact alignment error

Use observed Gram distances. While some remaining vertex has >=ceil(M/2) remaining vertices within radius2r (squared radius rational), select such a vertex deterministically, remove/store all remaining within radius4r. Stop when no dense small ball, leave remainder unassigned. All actual output sets disjoint, polynomial arithmetic; no supplied component count or labels. Match proof-wise:

A round with at least one good point in its small ball is a GOOD round, center within3r of that one true healthy center. Expanded4r ball contains ALL remaining good points of that healthy component, and NO good of any other healthy component, since distinct healthy centers >1/2=10r and center-to-own <=3r, other point-to-other <=r, distance >6r. Thus match injectively to this healthy component; it cannot reappear in later good round. Every other round FALSE consumes >=M/2 distinct bad vertices in small ball, so number F_false<=2B/M. Expanded ball of ANY center meets good points of at most ONE healthy component (otherwise each center within5r, two centers <=10r=1/2, contradictory strict separation). Therefore total good points stolen by false extractions at most F_false M. A healthy component untouched by any false and never matched has all >=9M/10 good points still remaining at termination, impossible because any such good point has radius2r ball covering them. So #unmatched healthy components <=F_false, total volume <=F_false M.

Define proof alignment error set E_mode in U∪W containing all vertices not in correctly matched extracted set for their own true ideal component, including every missing true vertex, all vertices of unmatched true components, all extras and every misassigned/omitted vertex under alignment. We can upper-bound by marking all nongood true B_true, entire unhealthy volume<=10B_true, extras<=q, all good healthy vertices stolen by false rounds or lying in unmatched healthy modes <=2 F_false M<=4B. Thus

    |E_mode| <=11 B_true+q+4B <= C_m(a)(q+1),                  (6)

for explicit fixed C_m from (3)-(4). Every unrepresented ideal component has all its M true vertices in E_mode, so count <=|E_mode|/M. Every observed extra/unmatched output vertex belongs to E_mode; all observed vertices outside error are true correctly assigned to their unique matched group. Algorithm does not know alignment or error set. Note much stronger than ordinary connected components after sparse fake links. No generic existence of hidden expanders, no exact graph editing claimed. SDP requires M known; actual mode M is directly determined by known construction scale L below.

## 5. Actual true primitive mode components and observed graph edit count

Use actual good highgirth clause-region compiler (one primitive per actual connected cubic base row, every shared global label touches three distinct primitive regions). Let k be #base materials/rows, common L, J as prior. Raw N=k m rows/materials. Semantic cleanup theorem yields deterministic predicted type labels from actual raw graph, with total subtype/shared/row-mark error count u<=eta kL for arbitrarily small prescribed fixed eta>0 on good event (after threshold global correction); count unknowns on recoverable types as errors, pooled true internal guard pad/owner distinguished from eligible non-guard types sufficient. This theorem uses that global typed error bound, NOT an exact primitive partition. It need not know which region any mode type belongs to.

True mode-component graph G_0 retains EXACTLY the actual X labels, core/subdivision Y labels, and internal equality row vertices, with those rows' actual incidences to X/Y. Exclude guard pad incidences, source rows, boundary equality rows, and ALL actual shared materials/other vertices. By actual primitive construction and same-type repairs, one mode of one primitive has 5L Y labels (2L core,3L subdivision), 6L X occurrence labels, 12L internal equality rows, total

    M = 23L

actual vertices. Its graph is the 4-subdivision of the final (3,2) core-subdivision contracted cloud G_sub' proved expander gamma_1 in previous local mother: each contracted edge is actual path Y-core--row--X--row--Y-subdivision of four incidence edges. Thus G_0 full graph is DISJOINT UNION of exactly 3k true mode components of equal size M. No use of type guesses in this definition (proof comparison only).

Each mode component has constant edge expansion and unnormalized gap a_m. Elementary subdivision transfer: for any shore S in one mode's full internal graph, let T be included original Y vertices. Its actual cut size c>= contracted cut size |delta(T)| because each crossing contracted edge path contributes at least one actual cut edge and these paths edge-disjoint. Included intermediate vertices (3 per contract edge) either lie on a path incident to T (at most3 paths per Y vertex, <=9|T| intermediates), or on path with both Y endpoints excluded (if any intermediate included, at least2 cut edges and at most3 intermediates). So |S|<=10|T|+(3/2)c, similarly complement. Hence edge expansion >= gamma_m=(10/gamma_1+3/2)^(-1), uniform in L,J. Cheeger argument already proved in primitive spectral mother yields a_m=gamma_m²/6 for maxdegree3 unnormalized Laplacian. Connectedness obvious from full final cloud expansion. This verifies ideal mode graph assumption, not observed graph expansion.

Observed candidate graph G_obs obtained MECHANICALLY:
- W=raw vertices predicted to be X, core Y, subdivision Y or internal equality row by updated semantic classifier.
- Include each actual incidence edge whose endpoints are predicted internal-equality row and predicted X/Y material. No inferred/artificial graph edge or source-star addition.

If both endpoints of an actual edge correctly typed, it belongs to observed graph iff it is an ideal mode internal-equality edge. Every missing/extra vertex in W vs U is a semantic type error; every changed edge relative ideal has at least one incorrectly typed endpoint. Therefore

    q = |W triangle U| + |E_obs triangle E_0| <= u+3u =4u.     (7)

This counts actual incidence edge edits with owner degree<=3. Crucially even one false internal row may introduce a link between two true modes; we do NOT take connected components of observed graph. Run robust SDP clustering §§1–4 with M=23L. Output actual cluster IDs for extracted sets, unassigned otherwise. There is proof alignment to true modes except error

    e:=|E_mode| <= C_m(a_m)(4u+1).

Every true mode unrepresented entirely counted (at most e/M such modes). All true correctly assigned observed vertices carry output cluster ID corresponding to their distinct true mode. Algorithm does not know which cluster corresponds to which primitive/mode. This recovers approximate semantic MODE groups from raw graph even when sparse misclassified rows join components, without relying on prior region assignments. It does not yet recover exact base variables/rows; frequency parser below uses actual repetition.

## 6. Actual frequency parser for base row triples and base variable occurrence triples

The original unknown base consists of proper cubic k rows/materials. In the true physical compiler, true mode groups are in bijection with actual BASE INCIDENCES: a distinct mode for each of three row positions. Thus each true mode belongs to exactly one base row and exactly one base material. Different true base rows' triples of modes are disjoint; different base variables' triples of modes also disjoint. A base variable's three incidence modes are in distinct primitive regions because base variable appears three times in distinct proper rows. Source signal repetition:
- each primitive has exactly6L actual private source rows, each incident to one X of each of its THREE modes;
- each base variable has exactly s=3L actual global shared labels, each incident to three actual boundary equality rows, one in each of its THREE variable-incidence modes; the true subdivision Y neighbor of every such row lies in its mode graph.

These counts remain exact after all repaired typed internal/external assignments. Raw frequency algorithm uses only actual predicted row/material types, assigned output mode cluster IDs and actual original incidence lists.

### 6a. Source row votes

For EVERY actual raw row predicted SOURCE by semantic classifier, if all its three actual neighboring material labels are predicted X and have assigned mode cluster IDs, and these IDs are three DISTINCT clusters, record one vote for the unordered triple of those IDs. Otherwise no vote. No count per synthetic template or guessed variable. Each actual source-row vertex at most one vote.

Proof ideal row triple collection R*: for every actual primitive whose all three true modes have matched output clusters, take their triple of matched IDs. This collection distinct and mode-disjoint. Each such true triple has 6L ideal physical votes (one per source row). If a true physical source row and its three neighbors typed correctly, and each of its actual X neighbors lies outside E_mode, its vote is the correct matched triple (then all its modes matched). A missing/incorrect vote from a true row must thus have a semantic error on row/incident material OR some X neighbor in E_mode. A spurious vote from a non-source row also requires its semantic type wrong. Degree3 bounds number of affected actual rows by a crude

    B_R = 3(u+e)

(total count of actual raw row IDs with such possible error, overestimating if same vertex counts overlap). Every ideal missing vote for R* and every spurious vote not of its correct R* occurrence can be charged to at most one affected row. True rows of unmatched primitive whose mode triple absent in R* cannot vote correctly into an R* triple without an E_mode neighbor, already counted. Thus total missing votes <=B_R, total spurious votes <=B_R. This remains true even if a wrong row vote accidentally equals another true triple; treat it spurious for upper counting, helps threshold not hurts.

Accept candidate triple if frequency>=3L. At most B_R/(3L) R* true triples lost at threshold (each missing >=3L ideal votes). At most B_R/(3L) spurious distinct triples outside R* pass (each consumes>=3L spurious votes). Remove ALL candidate row triples that touch a mode ID occurring in at least two DISTINCT candidate row triples. Since true R* triples mode-disjoint, any removed true candidate must intersect some spurious candidate; one spurious triple touches at most3 true row triples. Hence additional true-row loss<=3 B_R/(3L). Surviving candidate ROW triples are pairwise disjoint in actual output mode IDs. Let F_R bound their spurious count, <=B_R/(3L). Count true primitive rows with any unmatched modes at most #unmatched modes<=e/M. Thus before subsequent repeated-variable cleanup, missing true base rows <=e/M+4 B_R/(3L). These counts are existence/alignment comparisons, not algorithm assuming it knows which triples true.

### 6b. Variable occurrence votes

For EVERY actual physical material predicted SHARED, inspect all three actual incident rows. Require each predicted boundary equality row; among its other two physical materials require a unique predicted subdivision Y neighbor assigned output mode cluster. If all three exist and their three mode IDs distinct, record one vote for their unordered triple. Else no vote. Each actual physical material produces at most one vote. Base proper connected cubic ensures true shared variable incidences' mode IDs distinct.

Ideal variable triple collection V*: each true base variable whose all three incidence modes matched gives their triple of output mode IDs, with exactly s=3L ideal votes (actual shared copies). V* triples distinct and disjoint. Correct typed true shared label and all its boundary row/material neighbors, with actual Y neighbors outside E_mode, yields correct vote. A truly spurious/incorrect/missing vote requires a semantic error or mode assignment error within actual graph distance<=2 of that material (itself, neighbor boundary rows, or their material neighbors). A spurious vote from non-shared predicted shared likewise error at center. Each erroneous vertex has at most 1+3+6=10 material/row vertices in radius2, so number of affected physical material votes <=

    B_V =10(u+e).

Every missing ideal V* vote and spurious vote bounded by this count, with one per actual material. Unmatched-mode true variable groups if they erroneously vote are also counted by erroneous Y mode. Count candidate variable triples at threshold s/2 (integer for even L). At most2B_V/s true lost and2B_V/s false pass. Remove ALL variable candidates touching a mode ID shared by >=2 distinct candidate variable triples, as before true groups disjoint so each false candidate can invalidate at most3 true candidate groups. Surviving VARIABLE triples pairwise mode-disjoint. Their spurious count F_V<=2B_V/s. At most e/M true variables involve unmatched mode (each mode is one variable occurrence). Thus missing true variable groups bounded by

    M_V <= e/M + 8 B_V/s.                                     (8)

Neither parser knows original variable names, incidence mapping or hidden mode alignment. Actual repetition thresholds known via scale L; all votes calculated from actual recovered type labels and actual original row/material incidence lists, not guessed adjacency.

## 7. Recovered proper bounded-degree source formula and two-way assignment reconciliation

From disjoint candidate row and variable triples produce actual recovered finite positive exactly-one CSP as follows:
- Each surviving VARIABLE triple gets one new abstract recovered variable label; its (three) mode-cluster IDs map to this label. For any output mode ID used in a surviving ROW triple but in no variable triple, assign a fresh separate variable.
- Each surviving ROW triple becomes a positive exactly-one row on its three mapped variable labels. If variable labels repeat within it, remove this row (or report as error; we remove to keep proper).
- Empty/unreferenced variable groups can be retained as labels for the reconciliation proof even if isolated (harmless to satisfiability). Candidate rows disjoint mode IDs, each mapped variable group uses at most3 modes, fresh singles1, hence each recovered variable incident to at most3 actual recovered rows. After repeated-label deletion recovered rows proper. Duplicate triples of abstract variables might remain (different actual row IDs, allowed in this approximate source formula); if desired keep them as separate counted constraints since no physical row multiplicity inference. Formula need not square, regular or connected; this is an approximate source chart, not a new full physical inventory.

If a TRUE surviving row triple is removed for repeated mapped variable, then at least one of its modes was assigned to a SPURIOUS variable triple: genuine true variable groups map different source variables of this proper original row to distinct recovered labels, and fresh singles cannot merge modes. Each spurious variable triple has three mode IDs, each appears in at most1 surviving candidate row triple, so at most3F_V true rows removed by this extra step. Thus total missing true base rows after all deletion

    M_R <= e/M +4 B_R/(3L)+3 F_V,

total spurious recovered rows <=F_R<=B_R/(3L). Surviving correct variable groups are one-to-one with their true variable IDs in the alignment, not necessarily known to algorithm. A true source row is GOOD-SOURCE if its true row triple is recovered in the final list and all its three true variables have their TRUE variable triples recovered (not false merged group or fresh singleton). Every original variable incident to precisely3 original rows, so number of non-GOOD-SOURCE rows

    B_* <= M_R + 3 M_V = O((u+e)/L).                            (9)

Here and below integer floor/ceil bounds handled since actual counts; using real upper bound valid. Each good source row in exact alignment corresponds to a distinct actual recovered row on the three corresponding correct variable groups with their three original positive literals; their evaluated row counts agree for matching variable assignments. This is the only rows/variables we require to coordinate; approximate groups outside may be arbitrary.

**Forward assignment comparison (true to recovered).** For ANY binary true base assignment b, set every recovered variable of a surviving true variable group to b's corresponding bit (can exist proof-wise even if algorithm doesn't know alignment). Assign all other recovered variables arbitrary values. Then every GOOD-SOURCE row evaluates exactly as original. Among remaining recovered rows, those corresponding to some nongood true row number <=B_*, plus at most F_R spurious rows. Thus

    Q_recovered <= Q_base(b) + B_* + F_R.

This is an existence comparison of source optima, not an algorithm to compute this mapping without the hidden alignment. It implies near-YES preserved (if true base exact, recovered has at most B_*+F_R failed rows, not necessarily exact).

**Reverse assignment comparison (recovered to true).** For ANY binary assignment of actual recovered variables, assign each true variable with surviving correct group its corresponding recovered bit. All missing true variables may be assigned arbitrarily. Then every GOOD-SOURCE true row evaluates exactly as its recovered counterpart. Remaining true rows at most B_* may fail; spurious recovered row failures never increase this upper bound. Consequently

    Q_base <= Q_recovered + B_*.

Thus the optimum count-one failures obeys BOTH

    Opt_base - B_* <= Opt_recovered <= Opt_base+B_*+F_R.         (10)

In particular false merges of true variable occurrences cannot hide a large NO gap: only rows incident to missing/incorrect true groups charged (at most3 per), and arbitrary reconciliation handles all others. Spurious recovered rows cannot create a large YES failure gap because only few added. No assumption arbitrary false candidate triples consistent with source; deletion + exact error bounds is why reconciliation valid. We are not returning a target assignment or claiming the recovered formulas identical.

## 8. Actual blind approximate source extraction, gap implication and scope

The raw pipeline now consists solely of:
1. earlier rational low-Laplacian spectral partition and raw two-sphere threshold/min predicted-cross geometric cleanup (actual raw graph, numeric construction scale);
2. deterministic predicted semantic type signatures, actual observed mode graph, exact feasible approximate SDP (1), actual Gram distance greedy clustering;
3. actual row-source and material-boundary votes, fixed actual repetition thresholds, conflict removal and recovered proper source CSP construction. All polynomial in raw N for fixed construction constants. No hidden primitive partition, actual row/variable source labels, semantic phase bits, known target or source solution supplied. Numeric L,k,J may be known reduction scale; if using the fixed construction L=2 ceil(k^A/2) (or divisible4 variant) and known J,A, N=k m(L) strictly increasing in integer k, so can infer candidate k,L by monotone search, reporting UNKNOWN if no match. This does not magically recognize membership of arbitrary raw graphs in family; guarantees conditional on actual constructed good event.

For any prescribed small port-scale type error eta>0, the preceding raw threshold theorem gives high-prob u<=eta kL on this family by choosing fixed T,J sufficiently strong. Uniform mode ideal gap a_m independent L,J (core/subdivided expansion), so by (6)-(7), e<=C_m(a_m)(4eta kL+1). Hence (8)-(9) and frequency bounds yield

    B_*+F_R <= C_src · eta k + O(1/L),

with fixed C_src independent of L,k,J (can take conservative product of explicit constants, M=23L,s=3L). Therefore for any fixed base all-word NO gap beta>0 choose eta small enough that final error<=beta k/4 for large k. On a genuine base YES, recovered formula has Opt<=beta k/4. On a genuine base fixedgap NO, recovered Opt>=3beta k/4. This is an actual RAW approximate source-chart extraction with preserved gap on the constructed nonlinear highgirth clause-region reduction image, despite having no original semantic labels or target assignment. It is significantly stronger than mere approximate vertex/type partition and does not multiply errors by reservoir volume J. The recovered formula size O(k), degree<=3, may include isolated labels and not cubic/connected. Its near-YES vs far-NO property is all-word count-one, not exact YES or native legal parity. If prior base promise given only fixed legal parity gap eps k, convert to all-word source Q gap first: any source word of weight W>k/3 can trim ell=W-floor(k/3) with 3ell<=2Q+2 from 3W-k=q2+2q3-q0<=2Q, so some legal word has parity D<=Q+3ell<=3Q+2. Thus legal NO implies all-word Q>=(eps k-2)/3>=eps k/6 for large k; use beta=eps/6. No legality premise needed on recovered source.

However exact solving or approximating this SOURCE CSP remains the original hard global coordination problem. We have NOT shown an algorithm for near-YES vs fixedgap NO on arbitrary recovered degree<=3 formulas, or any universal SAT/QP/BPP inclusion. The extraction proof is a two-way OPT comparison, not an explicit original-label assignment recovery algorithm (alignment unknown), and does NOT automatically convert a recovered source assignment to a true raw physical word without actual guard-pad/owner semantic backfill. Internal guard owners vs internal pads are still not fully inferred in raw typing. Keeping these distinctions is essential: approximate blind SOURCE CHART is new and useful, but not universal B2 solver or a raw exact solution certificate. No raw stock run, no numerical validation claim. All current scope is the specifically constructed highgirth nonlinear primitive clause-region family; arithmetic macroregion fold gluings need separate boundary/type generalization when some shared labels stay internal to one primitive.
