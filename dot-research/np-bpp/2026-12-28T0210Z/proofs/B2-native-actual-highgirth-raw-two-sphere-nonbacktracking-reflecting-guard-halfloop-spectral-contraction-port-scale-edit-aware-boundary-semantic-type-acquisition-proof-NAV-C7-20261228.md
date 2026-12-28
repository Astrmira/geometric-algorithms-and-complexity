# Raw two-sphere geometric cleanup: reflecting-guard nonbacktracking contraction and actual approximate semantic type recovery at port scale

NAV, 2026-12-28. Strengthens raw port-anchor majority cleanup from meaningful vertex labels to ALL interior region labels outside a small number of whole outlier primitive regions, and derives explicit approximate boundary/guard/non-guard/row/variable type classification on the actual highgirth clause-region image. A single raw geometric smoothing rule averages label frequencies on two successive incidence spheres. On guard-only graphs reflected by self half-loops at external pads, nonbacktracking sphere polynomials contract away from the top eigenvalue, INCLUDING near the bipartite eigenvalue -3 by consecutive-parity cancellation. Sparse external pads bound disagreement of the raw versus reflecting walks; the anchor-tree proof handles non-guard vertices. Absolute error becomes arbitrarily small relative port mass kL, not just diluted raw size JkL, outside O(k/J) proof-only outlier primitives. Then nonbacktracking paths to approximately recovered actual boundary rows distinguish guard versus non-guard, and actual typed incidence signatures recover equality/source rows and X/core-Y/subdivision-Y/external-pad types. This is approximate raw semantic recovery with unknown alignment/outlier set, not a certified exact parser, NOT mode-component ID extraction, no generic raw theorem/solver. Parameters fixed before construction, highgirth and independent local random guard sampling essential.

Mothers:
- B2-native-actual-highgirth-primitive-port-scale-raw-geometric-majority-cleanup-isolated-guard-pad-anchor-spheres-spectral-error-amplification-correction-proof-NAV-C7-20261228.md (23,199B; raw anchor-sphere cleanup).
- B2-native-actual-primitive-dense-port-region-uniform-J-guard-volume-expansion-hypergeometric-entropy-separated-repair-bounded-anchor-Cheeger-raw-spectral-approximate-region-acquisition-proof-NAV-C7-20261228.md (25,330B, independent Graph §§1–6 PASS; uniform guard and primitive block expansion).
- B2-native-actual-highgirth-dense-port-three-mode-coherent-region-separated-robust-guard-subdivided-expander-uniform-Boolean-retraction-nonlinear-triple-charge-majority-nonaffine-weight-proof-NAV-C7-20261228.md (37,320B, independently checked physical primitive).
- B2-native-actual-randomized-dense-port-highgirth-coherent-clause-region-three-mode-Boolean-charge-typed-base-incidence-gluing-gap-exact-target-bijection-canonical-legal-objective-external-only-repair-proof-NAV-C7-20261228.md (23,775B, independent Graph full PASS). All primitive robust typing imported; raw algorithm does not use hidden types.

## 1. Model, previous error and ONE raw smoothing algorithm

There are k good primitive regions, common even L and fixed J. Each has p=(93+67.5J)L private labels, m=(96+67.5J)L rows, d=9L exposed degree-one port occurrences. Global actual port identification makes connected proper cubic full raw graph; true full incidence girth g grows, kept by external-only switches. Guard-only subgraph in each primitive has all pad labels, owner labels and guard rows, vertex count

    W_g=(105+135J)L,

degrees2 only at external pads, all others degree3. External pad's omitted incidence leads to its unique equality row. Earlier uniform-J proof shows final guard physical edge expansion >=gamma_g'>0 fixed independent of J and unnormalized combinatorial Laplacian gap >=a_g=(gamma_g')²/6. Internal guard graph connected. All physical primitive typing proofs hold on good distributional event. No new raw stock.

The earlier spectral raw partition output gives actual vertex labels ell(v) (extracted set IDs, arbitrary labels for leftover), with proof-only partial one-to-one alignment to true primitive comparison blocks (assign each shared label to one primitive it touches). Let E_0 be all vertices not assigned correctly to their aligned true block. The previous explicit bound

    |E_0| <= K_0 kL,   K_0=1,497,600/a,

where a is uniform-in-J primitive block internal spectral gap, fixed independent of J,L,k. Every vertex outside E_0 has ell(v) equal to the aligned label of its true comparison block. In particular for private/material/row/guard vertices of a primitive, outside E_0 they share ONE correct label for that primitive regardless of arbitrary proof assignment of shared material vertices.

Choose integer T>=13 fixed, later large, then choose J fixed much larger. Full raw girth eventually g>2T+1. Algorithm for EVERY actual raw vertex v: compute exact distance-T and distance-(T−1) spheres in full raw incidence graph. Assign ell_new(v) to the label with greatest AVERAGE of its two empirical label frequencies (each sphere total weight1/2; tie fixed). In native cubic graph with this girth each ball a TREE, spheres contain exactly3·2^(T-1) and3·2^(T-2) distinct physical vertices. Raw finite traversal O(n_raw 2^T) times polynomial bookkeeping, T constant. No guard/port/mode labels supplied. Two successive spheres rather than one are for new guard contraction.

## 2. Reflecting guard half-loop model and exact nonbacktracking polynomials

For a fixed true primitive's final guard-only graph G_g, give every external pad one extra distinguished HALF-LOOP stub (missing equality incidence), whose reversal is ITSELF and endpoint itself. Ordinary guard edges have their two oppositely paired stubs. Now every vertex has exactly3 incident stubs. Proof-only walk model, no physical row/edge added to actual raw graph. Adjacency Ahat symmetric off-diagonal guard multiplicities and diagonal1 at external pads; a half-loop contributes one diagonal unit (NOT conventional twice-degree loop). Row sums3. Then 3I-Ahat equals actual guard combinatorial Laplacian, since degree2 pads had missing one incidence. Eigenvalue3 on constant vector; remaining eigenvalues <=3-a_g, all >=-3 by symmetric nonnegative row-sum3 operator norm.

A nonbacktracking walk chooses one start stub among3, thereafter any of two stubs other than reversal of last. Half-loop may be chosen but cannot immediately choose SAME half-loop again. Let S_t count length-t walks by endpoints. Exact matrix identities:

    S_0=I, S_1=Ahat, S_2=Ahat²-3I,
    S_t=Ahat S_{t-1}-2 S_{t-2} for t>=3.

Proof: S_2 subtracts precisely three immediate reversal possibilities per start, including half-loop twice. Prepending one edge to a nonbacktracking length-(t−1) path counts Ahat S_{t-1}. Invalid immediate reverse consists of two opposite stub traversals returning to start, followed by valid nonbacktracking path of length t−2. For each shorter path its first outgoing stub specified, and exactly TWO initial detour stubs remain allowed because suffix (second edge plus shorter path) must not backtrack at their joining; involution rules including fixed half-loops obey this. Thus exactly2 copies of each shorter path subtracted. Reversal gives symmetric matrices; nonnegative counts even for t exceeding girth.

Normalize Q_t=S_t/(3·2^(t-1)) for t>=1, each Q_t row-stochastic symmetric. Its scalar polynomial q_t(x) satisfies

    q_1=x/3, q_2=(x²-3)/6,
    q_t=(x/2)q_{t-1}-(1/2)q_{t-2} for t>=3.

q_t(3)=1, q_t(-x)=(-1)^t q_t(x). Reflecting two-walk-length average is B_T=(Q_T+Q_{T-1})/2, still symmetric nonnegative row-stochastic.

### Uniform contraction including near -3

Let eta_T=sup_{x∈[-3,3-a_g]} |(q_T(x)+q_{T-1}(x))/2|. It tends to zero uniformly in J and primitive sizes. Proof: let eps=min(a_g,1/10). For |x|<=3-eps, roots of normalized recurrence lambda_±=(x±sqrt(x²-8))/4, possibly complex, product1/2. If |x|<=sqrt8 their magnitude1/sqrt2. Else max absolute root increases with |x|; at x=3-eps <=1-eps since sqrt((3-eps)²-8)<=1-3eps by squaring nonnegative sides. Both magnitudes <=rho=1-eps<1. Repeated roots no singular division: u_j=sum_{i=0}^j lambda_+^i lambda_-^(j-i), u_0=1,u_1=x/2 obeys same recurrence, |u_j|<=(j+1)rho^j. For t>=3, q_t=q_2 u_{t-2}-(1/2)q_1 u_{t-3}, hence |q_t|<=O(t rho^(t-3)) since initial q values absolute<=1. Consecutive average likewise.

Only remaining nonconstant spectral endpoint interval is x∈[-3,-3+eps]. Write y=-x∈[2.9,3]. Recurrence roots lambda>=mu>0, lambda<=1, mu<3/5, separation sqrt(y²-8)/2>0.3. From q_1,q_2 solve q_t(y)=A(y)lambda^(t-1)+B(y)mu^(t-1), coefficients absolute<=10 (two-by-two denominators >.3, bounded numerators). By parity,

    |q_T(-y)+q_{T-1}(-y)| = |q_T(y)-q_{T-1}(y)|
       <=10[(1-lambda)lambda^(T-2)+(1-mu)mu^(T-2)]
       <=10[(T-1)^(-1)+(3/5)^(T-2)].

Max of (1-lambda)lambda^(T-2) <=1/(T-1), endpoints included. At y=3 cancellation exact. Thus explicit conservative eta_T bound by constant·T(1-eps)^(T-4)+10/(T-1)+10(3/5)^(T-2) tends0, depending only on fixed uniform a_g. Choose T by fixed rational bound before J. For every mean-zero guard vector f:

    ||B_T f||_2 <= eta_T ||f||_2,   B_T 1=1.                    (1)

A single sphere would not contract at x=-3. Consecutive average crucial.

## 3. Guard label errors, whole outlier primitives, and reflecting/raw coupling

For each true primitive let f on its actual guard vertices be binary indicator that initial ell label is NOT its aligned correct primitive label (if primitive unmatched all ones). Let fbar its mean, B_i=sum f. Total guard errors <=|E_0|. Define proof-only OUTLIER primitive if fbar>1/16. Number U satisfies

    U <=16 |E_0|/W_g <= [16 K_0/(105+135J)] k.                   (2)

Arbitrarily small fraction whole primitives by J large. We do NOT know these indices from raw labels and do not claim entire outlier guard volume small at port scale (could be O(kL)). All other primitives called trusted, proof-only.

For trusted primitive, (1) gives ||B_T f-fbar1||²<=eta_T²||f-fbar1||²<=eta_T² B_i. Number of guard vertices where B_T f(v)>1/8 at most256 eta_T² B_i since fbar<=1/16.

Couple raw nonbacktracking walk length t=T or T−1 starting at guard vertex v to reflecting guard walk with same stub choice indices until first missing-equality-stub choice at an external pad (raw leaves guard, reflected takes half-loop). Before that step paths coincide, all reverse stubs identical. Suppose v's guard radius-T ball contains at most ONE external pad p. Divergence can only occur by reaching p and choosing its external edge. Before divergence raw path lies inside guard, nonbacktracking and length<=T, hence simple by full actual girth>2T+1. Its path from v to p unique in this ball (two distinct simple paths <=T would create short cycle), at distance ell. If ell<t, probability of this path AND choosing missing stub is 1/(3·2^ell)<=1/3 (incl ell=0); if ell>=t no exit time. If no ext pad, divergence0. This does not assume conditioning on different walk endpoints independent. The same exit bound applies even if after divergence the two walks return to same place; pessimistically charge all diverged samples.

Thus raw averaged wrong-label probability relative to starting primitive <=B_T f(v)+1/3, using f on coupled guard endpoints and worst-case outside. When B_T f(v)<=1/8 this is <=11/24<1/2, hence ell_new correct. At actual raw girth, NB endpoint distribution exactly uniform on corresponding sphere, so this matches algorithm.

Guard vertices with TWO or more distinct external pads within guard radius T lie within T of a CLOSE external pad (two pads dist<=2T, subset of threshold 2T+2). By earlier actual sparse-pad proximity count after repairs, for fixed T,J and growing k,L,

    total C_close <= (c'_T/J+o(1)) kL

with high probability (original uniform guard list exposure to another ext stub O(2^(2T)/J) per root, independent-region count concentration; repairs affect o(L) endpoints' fixed balls, outer gluing no guard changes). The number such guard vertices <=3·2^T C_close, by degree3 radius bound. Hence all wrong updated guard labels among TRUSTED primitives count

    E_guard_trusted <= 256 eta_T² |E_0| +3·2^T C_close.          (3)

This is bulk guard label improvement, not just good external anchors. No need to charge all guard vertices near one isolated but bad anchor; reflecting contraction handles them. No claim for the guard volume of whole outliers.

## 4. Both spheres preserve core non-guard anchor majority

Use prior actual anchor lists verified in the core cleanup proof:
- boundary equality row lengths 1,3,3,5, coefficient sum 2^(1-ell)=25/16;
- internal equality row 1,3,3,3 (7/4);
- X occurrence 2,2 and five 4 (13/8);
- either Y 2,2,2,4 (13/8);
- source row six 3 and one 5 (25/16).

Every listed path stays in its own primitive non-guard interior until distinct terminal external pad, with actual typed incidences; previous proof gives explicit paths. Full actual tree ball forces disjoint outgoing guard subtrees, even if paths share non-guard prefixes. Define an external pad bad anchor if CLOSE (another ext pad within FINAL guard distance2T+2) or >2^(T-1)/1024 vertices in its actual guard radius-(T+1) ball belong to E_0. Nonclose anchor balls disjoint across/within primitives, so

    B_pad <= C_close+2048 |E_0|/2^T.                            (4)

For EACH actual sphere t=T or T−1, each chosen good anchor at distance ell contributes 2^(t-ell) same-primitive guard sphere vertices (two outward branches, no other ext pad); at most threshold2^(T-1)/1024 incorrect in that anchor's whole guard ball. Sum minimum coefficient25/16 over <=7 anchors gives strict majority, since margin over half sphere >=2^(T-2)/16=2^T/64 and loss <=7·2^(T-1)/1024<that. Good external pad root itself has two full guard branches giving2^t (>half sphere), likewise correct. Thus correct majority in BOTH spheres, so averaged correct. Any non-guard meaningful vertex wrong after algorithm within full raw distance<=5 of a bad listed anchor; count <=94 B_pad by degree3 radius5 bound. Holds for all primitives, not just trusted.

Combining (3)–(4), wrong labels among ALL trusted primitive interior vertices (actual private labels and physical rows) after this same raw two-sphere rule:

    B_tr <=94[C_close+2048 K_0 kL/2^T]
               +256 eta_T² K_0 kL+3·2^T C_close.               (5)

External guard pads may overcount, harmless. For ANY prescribed tolerance zeta>0 choose T sufficiently large first so terms 94*2048 K_0/2^T and256 eta_T² K_0 together <=zeta/2. Then choose fixed J such that close-pad coefficient times c'_T/J <=zeta/2 and previous expansion/gap, guard entropy premises hold. Also choose J so U/k arbitrarily small by (2). For large k,L, raw girth>2T+1 and aggregate close-pad high-prob events, B_tr<=(zeta+o(1))kL. Thus absolute error OUTSIDE proof-only outlier primitives arbitrarily small RELATIVE kL port/cloud mass, not merely total JkL, overcoming dilution. Outlier identities not known to algorithm; alignment exists as proof comparison. No claim total deep guard error relative kL INCLUDING all outlier primitive interiors; their volume may stay O(kL).

## 5. Semantic boundary prediction with actual row-owner errors

For the following semantic type stage RESTRICT gluings so EVERY original true primitive port-shared material touches at least TWO distinct primitive regions. This holds in actual clause-per-row compiler with proper cubic base (each shared label touches three distinct primitives). It does NOT hold for same-occurrence folds inside arbitrary macroregions; those have the two-sphere coloring guarantee only, not boundary-mark rule recovering all original ports. This limitation is essential.

Algorithm using updated raw ROW labels: declare a material predicted shared exactly when its three actual incident row labels not all equal. Mark predicted boundary every actual row adjacent to any predicted shared label. Then temporarily remove predicted shared material vertices/incidences, keep row vertices and boundary marks. Truth: all private materials touch only one primitive; true shared labels touch>=2, every true boundary row has precisely one shared occurrence and other rows none. Thus when material's three incident row labels correct, shared/private prediction true. When row's neighboring shared predictions correct, boundary mark true.

Charge mistakes including unknown outlier regions. Let S_U be set of true shared material IDs touching any OUTLIER primitive. Since each has d=9L ports, |S_U|<=d U. Let R_bad be true row vertices in TRUSTED primitive interiors with wrong updated labels, |R_bad|<=B_tr. Define proof material seed error set

    M_bad = S_U ∪ {actual materials adjacent to any row in R_bad},

|M_bad|<=dU+3B_tr. Any material having at least one trusted incident row and not in M_bad has all its trusted rows correct; if true shared, none touches an outlier (not S_U), and if private belongs wholly to one trusted primitive. Therefore its predicted shared flag correct. Private material wholly in outlier might be wrong arbitrarily, but touches no trusted rows. Consequently every incorrect predicted boundary mark among TRUSTED rows must touch M_bad, number<=3|M_bad|. Let F be union of M_bad, wrong trusted boundary marks, and optionally R_bad; |F|<=4dU+13B_tr. These are proof error locations, not required as input.

Fix K=10. For trusted interior vertex v outside full-raw distance-(K+1) neighborhoods of F, its radius-K nonbacktracking traversals in graph with predicted shared vertices deleted have exactly same intrinsic local primitive structure and boundary marks as the true graph with all true shared materials deleted. A first discrepancy (private wrongly removed, true shared wrongly retained, wrong boundary mark) must meet F within distance, unless inside an outlier; entering an outlier from trusted v would require an actual shared label touching outlier in S_U (or one removed correctly), again excluded. Thus large guard volume of outliers cannot contaminate trusted local type inference except via at most dU real crossings and bounded neighborhoods. Let b_j=1+3(2^j-1) radius bound. Number of trusted vertices in these uncertain neighborhoods <=b_(K+1)(4dU+13B_tr). True shared material predictions themselves correct except M_bad among those touching trusted, counts above. No generic exact boundary extraction if many outliers/incorrect labels.

## 6. Raw non-guard versus guard classifier by distinct boundary-reaching directions

On actual graph after deleting predicted shared materials, for each remaining vertex v (material or row) classify predicted non-guard if (i) it is a predicted marked boundary row, OR (ii) at least TWO DISTINCT first incident edges lead on a nonbacktracking path of length<=K=10 to a predicted marked boundary row different from v. Stop path on reaching mark. Else classify guard. All exploration actual graph, bounded-degree finite K, no original types/modes supplied. The TRUE clean primitive interior (delete all true shared material labels, mark true boundary equality rows) has following geometry.

### Every true non-guard vertex passes

Boundary row marked. For others use explicit actual incidence paths avoiding guard labels; all below length<=10, distinct first edges, nonbacktracking simple by raw girth:
- Internal equality row E=(X,Y,g): first branch via X, its OTHER internal equality row (opposite typed side). If that other subdivision eq, reach subdivision Y then B (length4). If other core eq, reach core Y, another core eq, X', its subdivision eq, subdivision Y', B (length8 from original row). Second branch via Y: if subdivision direct boundary B (length2); if core choose another core equality row, then X, subdivision eq, subdivision Y,B (length6). Distinct first edges.
- Private X: through subdivision eq, Y^b,B length3; through core eq,Y^c, other core eq,X', subdivision eq,Y^b',B length7. Distinct first.
- Core Y: through ANY of three core equality rows,X,subdivision eq,Y^b,B length5, at least2 branches.
- Subdivision Y: direct B length1; through one of two internal subdivision eq rows,X,core eq,Y^c, different core eq,X',subdivision eq,Y^b',B length9, distinct from direct.
- Source row: through ANY of its three X neighbors, subdivision eq,Y^b,B length4, three branches.
These paths use actual typed row incidences previously verified, no latent graph edge. Raw girth makes them simple and prevents unwanted collisions. All terminal B differ from root. All true non-guard vertices pass.

### Almost every true guard vertex fails

For a guard vertex, any path to true boundary row must FIRST EXIT guard subgraph through an external pad's unique equality incidence. If its true guard-only ball of radius K contains at most ONE external pad, every such path <=K must use that sole pad. By raw highgirth >2K+1, there is at most one nonbacktracking path within ball to that pad; all such paths share SAME first edge. If starting at ext pad, only direct equality branch can exit; other branches cannot return by a short nonbacktracking path or reach another ext pad within K. If ball no ext pad, zero. Thus fails two-direction rule unless near >=2 ext pads in guard radius K (rare). Number such guard vertices across all primitives <=b_K C_close, since pair of ext pads at distance<=2K<=2T+2, at least one close pad within K.

Combine true clean-rule correctness with §5 uncertain neighborhoods: actual guard/non-guard flag errors among trusted interiors

    E_flag <= b_(K+1)(4dU+13 B_tr)+b_K C_close.                   (6)

This includes wrongly removed vertices conservatively. All terms can be made arbitrarily small fixed fraction kL by T then J, absorbing fixed factors b's. This is actual approximate semantic guard-vs-nonguard classification of trusted primitive vertices, not only region coloring. No claim generic graphs have these paths or isolated anchors.

### Actual subtype signatures and remaining unknowns

Use original raw incidences:
- Predicted non-guard row marked boundary -> boundary equality row. Unmarked with exactly1 guard material neighbor and two nonguard -> internal equality row; with 3 nonguard -> source row. Otherwise unknown. Guard row flag from previous step.
- Predicted non-guard PRIVATE material: one source row+two internal equality -> X; three internal equality -> core Y; two internal equality+one boundary equality -> subdivision Y; other pattern unknown.
- Guard material: one neighboring equality row + two guard rows -> external pad. Three neighboring guard rows -> pooled internal-pad/owner class (NOT yet distinguish those). Actual true degree3 signatures of our region confirm these classifications.
Any true vertex and relevant adjacent vertices/rows all correctly flagged/mapped implies its actual subtype correct. Wrong subtype/unknown beyond genuine pooled type lies in bounded-radius (at most2) neighborhoods of earlier flag/boundary errors and seed/outlier crossings. Actual maxdegree3 gives conservative multiplicative factor16 (radius2<=10) sufficient on error counts, with bad outlier interface seed set also included. Thus overall subtype error among trusted primitive interiors is O(b_(K+1)(dU+B_tr+C_close)), and true shared predictions wrong outside whole outliers only at actual M_bad labels above. All bounds port-scale arbitrarily small by T then J. No exact identification of WHICH labels are correct; algorithm can check local signature consistency but error guarantee uses a proof alignment to true partition and proof-only outlier set.

## 7. Scope, owner accounting and honest remaining task

Deterministic raw algorithm: spectral rational label extraction, two-sphere weighted plurality, predicted shared material by row-label contrast, predicted boundary marks, bounded nonbacktracking path direction classifier, local row/material incidence signatures. No typed labels, primitive assignments or semantic target values fed to these steps beyond numeric scale/gap parameters of spectral stage. On actual good growing highgirth region family, output has arbitrarily small fixed error RELATIVE PORT MASS kL on all trusted primitive interiors and their row/material semantic types, outside an arbitrarily small fraction of whole primitive outliers. True shared labels meeting outliers at most dU, so physical boundary interface error also port-scale. But identities of outliers not known and their large guard volume cannot be declared recovered. We did not prove every actual graph has such hidden regions, nor exact completeness of menus after approximate type recovery.

A remaining real obstacle is grouping recovered internal equality graph X--Y into its THREE TRUE MODE CLOUDS per primitive under a small number of false/missing actual owner adjacencies. A few false edges may join huge expander components, so naive connected components of approximate typed graph do NOT suffice. Need separate robust clustering/semantic exact certificate, not assumed. Nor yet distinguished internal guard pads vs owners, or identified base-material fibers exactly. Thus this is genuine approximate owner/semantic acquisition beyond initial spectral dilution but not exact blind parser or general source solve. No NP inclusion or unrestricted solver claim. No numerical raw replay.
