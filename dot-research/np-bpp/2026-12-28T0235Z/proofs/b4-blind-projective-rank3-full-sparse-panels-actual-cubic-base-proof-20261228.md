# Blind rank-three projective-panel chart acquisition, sparse witnessed-plane criterion and raw lift stabilizer

Pure abstract finite combinatorics on actual native positive exact-one matrices, B4, 2026-12-28.

We study actual simple 3-uniform 3-regular square incidence matrices A, with the exact-one question for Boolean physical words x (each original row has integer sum one, hence legal selected size N/3). This proof is a conditional chart acquisition method, not a generic algorithm for the high-girth promise. It combines:

* a full rank-three projective panel recognition lemma and a stronger **four actual witnessed row planes** criterion that does not require all seven lines present;
* exact raw normal-multiplicity translation-stabilizer acquisition, with an independently checkable coset weight certificate excluding every removed parity branch;
* actual positive cubic carriers whose parity chart contains full or sparse rank-three state panels, recovered without source tags or supplied group spaces, and whose true menu choices give genuine nonlinear three-state factors;
* a transfer to the previously proved generic typed rank-light high-girth lift good event (excess at most one), via a truly raw translation-stabilizer parser and actual linear backfill. No new high-girth stock is generated here and no stronger rank-safety theorem is assumed.

We also record an honest negative scan of the fixed previously recovered N40320 giant dictionary separately: ZERO full rank-three panels and ZERO qualifying four-witnessed-plane spans (all 504 rank-three spans of intersecting row-plane pairs contain exactly two actual planes). No new pin/solver retune. The strict sparse carrier below shows the four-actual-plane criterion genuinely extends complete panels, but does not accidentally overcome that negative by tuning its threshold.

Known ingredients: Gaussian elimination and exact odd-chart normal readouts; the prior actual normal-line completeness/private-line elimination work (C4), prior equality-occurrence cloud compiler, and the independently audited finite ternary chain/STP/mincut backend are credited and reused. The new ingredients here concern rank-three projective geometric recognition, its row-witnessed sparse criterion, and the raw stabilizer/multiplicity weight guard with exact physical carrier. We do not assert literature priority or broad complexity inclusion.

The companion proof `b4-raw-normal-stabilizer-multiplicity-ranklight-panel-transfer-proof-20261228.md` develops raw legal-weight exclusion, conditional high-girth transfer, and all finite controls/actual dictionary rejection. The following sections give the geometric and actual cubic base chart theorem.

## 1. Actual normal coordinates and projective panels

For a positive ternary incidence matrix A over F_2, A·1=1 because each actual row has three ones. Thus every odd word has the form

    x = 1 + h,  h∈K=ker_F2 A.                               (1)

Choose an actual Gaussian basis of K. For each physical material v let ℓ_v∈K* be its actual homogeneous evaluation functional (the bit h_v). In those basis coordinates, the physical bit in (1) is x_v=1+ℓ_v(h). Row U={u,v,w} satisfies ℓ_u+ℓ_v+ℓ_w=0, because every h is homogeneous. We compute this from the actual incidence matrix, not a hypothetical structural chart.

The distinct nonzero normal ground L is the set of actual material readout forms ℓ_v≠0, ignoring multiplicities for this geometric step. A **complete rank-three panel** is a 3-dimensional subspace W⊆K* with all seven nonzero vectors in L. A **witnessed row plane** is a 2-dimensional subspace P whose three nonzero vectors are exactly the distinct nonzero actual normals of one physical row (or a logically equivalent row after an independently verified chart restriction). Count distinct homogeneous planes, not repeated physical rows, repeated offsets, or arbitrary algebraic triangles in L. Some zero/repeated-normal rows have lower rank; our carrier parser below verifies the distinct nonzero shape when using this plane criterion. Every factor equation/backfill still uses the actual original row semantics.

Both tests are mechanically enumerated: for complete panels enumerate all actual independent triples and check all seven vectors; for witnessed rank-three spans enumerate all pairs of distinct witnessed row planes with nonzero intersection, compute their rank-three spans, deduplicate, and count the distinct actual witnessed planes contained in each. Every rank-three span containing at least four witnessed planes is in this candidate list, since any two distinct planes in a 3-space intersect in dimension1. Costs are polynomial in actual ground/row counts and chart dimension (one works with explicit binary vectors, not the whole F_2^d).

The following lemmas show useful structural conditions under which these raw tests recover true hidden factors. The actual verifier does not need the hidden factor partition: it finds candidate subspaces, checks their direct-sum decomposition and full row factor coverage afterwards. The hidden factor conditions are sufficient for correctness of the acquisition in the constructed families, not assumed on arbitrary input.

## 2. Full rank-three panel lemma for two-factor-sparse normal sets

Suppose a vector space is a direct sum of factors U_i. The support of a vector is the set of factors with nonzero projection.

### 2.1. All nonzero vectors of support at most two: rank-three implies at most two active factors

Let W be a subspace of dimension at least three and suppose every nonzero vector of W has factor support size at most two. Then W has nonzero projection onto at most two of the factors.

Proof. If three factors are active, let K_1,K_2,K_3 be the respective projection kernels restricted to W, all proper. Every vector lies in at least one because it cannot have three active projections, so their union equals W. Enlarge each K_i to a proper hyperplane H_i. Three hyperplanes covering a binary vector space must be distinct (two proper subspaces cannot cover it), their defining nonzero forms satisfy λ_1+λ_2+λ_3=0, and their common intersection T has codimension2: otherwise the three distinct forms would be independent, allowing the omitted pattern (1,1,1). Each H_i\T lies in H_i but in neither other H, so every such vector must be in K_i to cover W using the original K_j. The set H_i\T is an affine coset spanning H_i (differences yield T and one representative extends it). Thus K_i=H_i. In particular each of the three chosen projections has rank one. Every vector outside T has exactly two nonzero chosen projections, so every other factor projection vanishes on all W\T. This set spans W, hence all other projections vanish identically. But on T all three chosen projections also vanish, so T=0 by the direct sum decomposition. It follows dim W=2, contradiction.

Thus any complete rank-three panel in a normal ground where every observed line has factor support at most two lies within the direct sum of at most two hidden factors.

### 2.2. Mixed full panels require specific cross-line density

Suppose W has dimension3 and is supported on exactly two distinct factors U,V. Let k_U=dim(W∩U), k_V=dim(W∩V). Both ≤2, and k_U+k_V≤3. The number of mixed nonzero vectors of W is

    2^3−2^{k_U}−2^{k_V}+1.                                  (2)

If at most four mixed vectors occur, (2) forces one of k_U,k_V to be two and the other zero or one. The mixed count is then four or three, respectively. Projection into the factor opposite the pure dimension-two intersection has rank one, and every mixed vector has that same nonzero projection.

Consequently under the following sufficient hidden chart conditions, every complete rank-three panel is internal to a single factor:
* every observed nonzero normal has factor support at most two;
* between each distinct pair of factors there are at most four observed mixed normals, and no three of these have the same nonzero projection in either one of the two factors.

Indeed a mixed complete rank-three panel would require at least three actual mixed lines sharing such a projection. The condition is met, for example, by a few distinct cross normals linking corresponding distinct axes, or any three crosses with neither side repeated three times. No ambient basis or row-order label is assumed in the raw enumeration of panels.

If true hidden factors are rank3 and each contains all seven nonzero normals, every internal full panel is exactly its factor; because no mixed panel is possible, enumerating all complete panels recovers the factors exactly. More generally for complete factors of dimension at least three, internal rank-three panels span each factor and are connected through nonzero intersections (any two independent lines lie in some internal rank-three panel). Clustering panels by sharing a nonzero line and taking spans recovers those complete factor spaces, provided the stated separation conditions and direct factor coverage hold. The raw parser checks the actual direct-sum result rather than inferring these conditions from frequency.

A sharp warning: replacing the threshold seven actual normals by six without any other invariant is unsound. In three independent hidden factors choose one nonzero line each; their span has six support-at-most-two nonzero vectors (the three axes and three pair sums), but its remaining triple sum has support3. The six-line set can have at most one cross per factor pair and still imitate a nearly complete rank-three panel spanning three groups. This is not cured by a lower line-frequency threshold.

## 3. Stronger sparse panel theorem: four DISTINCT ACTUAL witnessed planes

The following criterion uses actual row-plane evidence, not just the arithmetic normal ground. It allows a missing material normal in a true small factor. Assume a direct-sum hidden factor decomposition for the logical-normal chart and two structural conditions on actual distinct row planes:

1. Every actual row plane is either wholly inside one factor, or is a cross plane generated by a pure nonzero line a in one factor and a pure nonzero line b in a different factor, with third normal exactly a+b (mixed). In particular all three normals jointly use at most two factors.
2. For any factor pair, among their actual distinct mixed normals, no three have the same nonzero projection on either one of the factors.

Then **any rank-three subspace containing at least four distinct actual witnessed row planes must be contained in a single factor.** There is no complete-normal-set requirement and no numeric bound on total cross-line count in Condition 2. This is a predeclared row-witness threshold, not data-adapted frequency tuning.

Proof for three or more active factors. Let W rank3 have m≥3 active factor projections. A rank-two subspace P⊆W supported on at most two factors is absent in at least one of these active factor projections. Because that factor's projection is nonzero on W and its kernel contains P, the kernel has dimension exactly two, and P is its hyperplane kernel. If t active factors have this exact kernel, then all other m−t active factors have nonzero projection on P (otherwise their proper kernel would be the same). Thus an eligible pair-supported plane requires m−t≤2, or t≥m−2. Distinct eligible planes correspond to disjoint classes of active factor projections with their respective kernels. If there were four distinct eligible planes, these classes would contain at least 4(m−2) active factors in total, greater than m for every m≥3. Contradiction. So at most three pair-supported planes are possible, *even if W contains some higher-support vectors not present in the normal ground*. This proof covers exactly three and arbitrarily many active factors.

Proof for exactly two active factors U,V. Pure intersection dimensions k_U,k_V are at most two and sum at most three. Internal witnessed planes in W can occur only if one pure intersection has dimension two, and there is then at most one such plane (both intersections cannot be dimension two). A cross witnessed plane has one pure nonzero line from each intersection, and these two lines determine its third mixed line and its plane. The only way to have four or more such internal/cross planes is (k_U,k_V)=(2,1) or (1,2), one internal plane and all three cross pairs between the three nonzero lines on the dimension-two side and the one pure nonzero line on the dimension-one side. Their three mixed normals all share the same projection on the latter factor, violating Condition 2. If both pure dimensions are one there is at most one cross plane and no internal plane; if one is zero there is no cross plane. Thus at most three actual row planes in every mixed case. This completes the proof.

For a true rank-three factor with at least four distinct internal row planes, their span is the full factor, and the threshold-four enumeration recovers it. For hidden factors all of rank3 under Conditions 1–2, the qualifying rank-three spans are precisely those factors with this actual witnessed-plane count; if every factor has at least four, the complete logical decomposition is recovered. For larger factors the test can recover internal rank3 subspaces; whether their overlap clusters span the complete factors is an additional measured property, not automatic. In all uses verify direct-sum span and exact factor scope.

The six-line mixed warning from Section 2 illustrates why actual row evidence matters: the span of three pure axes in distinct factors has four *algebraic* triangles using only its six support≤2 observed lines. Besides the three pure-plus-mixed cross triangles there is the all-mixed triangle of the three pair sums; the latter jointly uses three factors and is NOT an actual row plane under Condition 1. Counting algebraic triangles as if all witnessed would fail exactly here. Our threshold counts only actual original row types.

The actual fixed N40320 giant scan (separate structural note) tested precisely this predeclared criterion, not an adaptive relaxation; all504 candidate rank-three spans contained exactly two actual planes and five observed lines. The method honestly rejects that giant. The sparse carrier below instead retains four genuine row witnesses even with a missing projective line, and is strictly beyond the full-panel requirement.

## 4. Actual rank-three source groups, both full and sparse

Work with the seven nonzero labels l∈F_2^3. These labels are mathematical descriptions of the construction, not supplied to the raw parser. A true Fano row indexed by nonzero t is the positive exact-one triple

    R_t = { l≠0 : l·t=0 },                                 (3)

of the three nonzero l in the two-dimensional annihilator plane. Give each used l its own actual Boolean material x_l.

### 4.1. Full panel group

Use all seven logical bits x_l, and exactly the four actual rows R_t for t=3,5,6,7 (binary nonzero vector notation with coordinate axes 1,2,4). Each row has proper three distinct labels. The four homogeneous row relations are linearly independent: in seven-coordinate form their coefficient vectors are r_t=(1+l·t)_{l≠0}. A sum of an odd number of these is a constant-one vector plus a linear readout, which cannot vanish on every nonzero l (no linear form takes value1 on all seven). An even number gives a relation exactly if the corresponding t XOR is zero. No distinct pair does, and the XOR of the chosen four is7, nonzero. Thus rank4. Every l occurs in some such row: its nonzero orthogonal t's form a dependent triple, which cannot all lie among the missing independent three axes.

The exact odd affine chart is

    x_l = 1 + l·p,   p∈F_2^3,                              (4)

because these readouts have rank3, satisfy every odd row equation, and the odd solution space has affine dimension 7−4=3. On one row R_t, all three x values are1 iff p annihilates t's entire 2D orthogonal space, that is p=0 or p=t. Otherwise the nonzero restriction of p to that plane takes value1 twice among its three nonzero l, so exactly one x is1. Hence the actual simultaneous exact domain of all four rows is precisely

    p∈{1,2,4}.                                             (5)

All seven distinct normal forms occur; this is a complete rank3 panel. The three allowed states are linearly independent, an inherently nonlinear subset of the rank3 odd chart (not an affine subspace). For each state axis e_j the bit with normal l=7+e_j (XOR) is its genuine onehot category indicator among these three states. In particular the source state order can be labeled by these three actual indicator variables. The parser need not be told this category naming.

### 4.2. Sparse panel group with one normal genuinely absent

Omit the logical bit l=4 and keep the other six nonzero labels. Use the four actual rows R_t for t=4,5,6,7; all avoid the omitted label4 since it has dot1 with each chosen t. Their rank is three: the same seven-coordinate formula has its omitted coordinate zero in all rows; all four sum to zero (even and t-XOR zero), while no nonempty proper subset sums zero (odd case impossible, distinct pair XOR nonzero). Removing the identically zero coordinate preserves rank. Each retained label appears, and together they span F_2^3. Thus the odd affine chart is again exactly (4), now on six material bits (dimension 6−3=3). The same integer row reasoning gives exactly the three true states

    p∈{1,2,3}.                                             (6)

They are the nonzero states orthogonal to the omitted form4. Category indicators on these states are the actual bits with normals l=2,1,3, respectively (for states1,2,3). Their evaluations on the three states are onehot. This group has exactly six distinct normal lines, so the complete rank3 panel detector truly fails to recognize this factor, not just because of uncertain frequency cancellation. But it has four distinct actual internal witnessed planes, giving exact sparse recovery by Section 3. This is a strict positive for the sparse criterion.

### 4.3. Connect the groups by actual pure-plus-diagonal rows

Take any connected simple bipartite state graph G with m vertices and e edges, oriented A→B for a positive ordinal carrier. Each vertex has its own independent full or sparse group above (we use uniform variant in controls). Use the displayed three actual category indicators as u_{i,0},u_{i,1},u_{i,2} in any fixed source naming. For each actual oriented edge require state tail≤state head by forbidding the three category pairs (1,0),(2,0),(2,1). For each forbidden pair add the actual positive triple

    (u_{a,s}, u_{b,t}, private slack z_{edge,s,t}),          (7)

with distinct fresh slack used nowhere else in the logical source. Its two category bits cannot both be one; slack=1 minus their sum in a true exact word. Thus precisely the desired order relation is enforced, with unique slack. As a negative factor control one can instead forbid the three equal pairs (disequality), using the same construction.

In the homogeneous odd chart each group's p variables remain linearly independent parameters: the slack in (7) is determined by its two readouts and adds no constraint on the two groups because it is private, with actual linear normal ℓ_{a,s}+ℓ_{b,t} and all-one reference offset. All logical normals are either pure inside a factor or such a mixed sum across two factors. Every cross row plane has exactly its two pure line axes and their mixed sum. At each pair of distinct factors there are just the three forbidden-pair mixed lines, all distinct. For order, two of them share the tail-high category projection and two share the head-low projection, but no **three** share either; for disequality the three projections are distinct each side. Thus both the full-panel and sparse witnessed-plane hypotheses are exactly satisfied on the corresponding variant (the cheap bound≤4 for the full theorem and no triple repeated projection for both). No other mixed normals occur in this logical chart.

The logical source is positive and proper, all its variables occur. Four local rows per group, three slack rows per graph edge, so

    M = 4m+3e genuine logical source row occurrences.

Local Fano row planes intersect pairwise in a line, making each internal incidence component connected, and graph edges connect groups through (7). Hence the source incidence is connected. There are q m+3e logical bits, q=7 or6 according to full/sparse variant. Its true exact words are exactly the independent choices of actual three-state local words obeying the actual pair relations, with unique slack backfill. In particular the order variant is a true feasible ordinal response chart (and respects the earlier chain gauge), while disequality may fail that gauge even on an actual feasible instance. We use no duplicate tags to identify hidden state groups: the projective structure alone is meant to acquire them.

## 5. Physical cubic compiler, exact base parity chart, and blind private-plane deletion

As in the previously audited occurrence cloud compiler, triple-copy each of the M logical rows, give every resulting occurrence its fresh clone, and connect each logical variable's 3d clones using the two cyclic shifted triple partitions. Each partition triple (x,y,z) uses a fresh pair a,b and three actual rows (x,a,b),(y,a,b),(z,a,b). There are 9M occurrence clones, 6M clouds with 12M private materials and 18M rows, plus 3M payload rows. Thus the final base has

    n0=21M=21(4m+3e) actual materials and rows,

each material degree3, all actual triples proper and distinct, actual incidence connected. All source logical words backfill by equality of clones and true cloud pair states, and every physical exact word induces a source word. This base has short cycles; its high-girth transfer will use the previously verified lift theorem separately, not assume this base is highgirth.

The full **odd affine chart of this actual base** is explicit. In the parity equations of a cloud, all three terminals are equal, and given their value the private pair has one free binary choice. Shifted partitions connect all the clones of a logical variable. Thus the only logical parity constraints are exactly the original logical payload rows; their odd chart already has independent 3m group parameters and deterministic slack readouts. Every cloud introduces exactly one further independent parity bit h_j (distinct parameter for each actual cloud). Relative to all-one reference, if terminal homogeneous normal is ℓ, the two private material normals are h_j and h_j+ℓ. (Their parity row normals XOR to zero.) No other physical material readout contains that h_j coordinate: private materials occur only in this one cloud, logical clone readouts depend solely on the true logical parameters, and different cloud parameters are independent. Hence

    dim K0 = 3m + 6M.

Every logical normal ℓ is nonzero, and each h_j,h_j+ℓ is nonzero. They are distinct, and the two latter forms are the only distinct normal lines in the entire base ground having nonzero h_j component. This proves rigorously the exact base chart, not merely a lower subspace of parity solutions.

### 5.1. Complete panels cannot involve private parity modes

Any rank-three subspace containing some vector with nonzero h_j projection has exactly four vectors with that projection1 (a nonzero linear functional on a compact 3-space, its nonzero coset has size4). The actual normal ground has only two such lines. Thus no complete rank-three panel can involve any such private direction. The complete logical panels of Section 4.1 remain detectable even in the raw full base normal ground. For logical complete panels the direct-sum cross theorem of Section 2 applies. For the sparse variant full panels are absent; the next mechanical deletion permits witnessed-plane recognition without private contamination.

### 5.2. Actual two-private-line plane deletion, not shared-pair row detection

For the span/geometry parser one may first eliminate the cloud private modes by actual normal-plane incidence. This works even when raw shared-material pairs will no longer exist after high-girth lifting. Form the actual distinct homogeneous row planes (all rows have three distinct nonzero forms in this base). Call a normal private to one plane if it appears in exactly one of these actual distinct planes; do not count physical multiplicity or arbitrary algebraic triangles. Every cloud plane is exactly the triple (ℓ,h_j,h_j+ℓ), with its two h_j-containing normals private, and its terminal ℓ not private (it participates in a payload plane and the clouds).

Conversely no logical plane has two private normals. For a local Fano group, any actual row plane among the four intersects the other three in at least two distinct nonzero lines: they cannot all share one line with it, because in a Fano 3-space only three planes pass through any given nonzero line (inclusive of the plane itself). Thus each local plane has at least two nonprivate lines among the actual logical row planes even without any clouds. For a logical cross row plane, both pure axis normals occur in some local group row planes distinct from that cross plane. Hence every logical plane has at most one private line. The actual plane rule with exactly two private lines identifies precisely the cloud planes, independently of the raw source partition. Removing them leaves all logical row planes, still none with two private lines by the same reasoning.

Here is the general **verified actual backfill** for this deletion, needed when the decoder is run on a raw chart without known provenance. For all selected two-private-line planes record their distinct private pair (α_j,β_j) and third remaining normal ℓ_j=α_j+β_j. Verify private pairs disjoint, third normals retained, every original row type using a removed line exactly its recorded plane, all row bits expressed with all-one reference, and no other type overlooked. Let W_log be the span of all remaining normals. Check that α_j,β_j have nonzero identical image modulo W_log for each pair, and the set of α_j quotient classes is independent and spans K*/W_log. These are actual Gaussian checks; in the constructed base every class is its own independent private h_j mode. If they fail, do not assert independent backfill or silently remove rows.

Given an actual linear evaluation on W_log satisfying all remaining logical rows, the removed physical equation is x_α+x_β+x_ℓ=1. Choose x_α=1−x_ℓ and x_β=0 (all in {0,1}), giving count1 for either x_ℓ. This choice is consistent with the actual parity dependence β=α+ℓ under the all-one reference: α evaluation = 1+x_α = x_ℓ, ℓ evaluation=1+x_ℓ, hence β evaluation=1 and x_β=0. The verified independent quotient classes mean these α evaluations extend the given logical functional to a true full affine chart point (basis extension), simultaneously for every deleted pair. This is exact logical/physical backfill; original row copies of that plane are all satisfied. Conversely every true exact word projects to the retained logical chart. Optional hidden-pair cost minimization could choose the cheaper private material mass according to the two valid states, but no hidden optimization is needed for feasibility. This uses the earlier normal private-plane idea with an explicit actual independence check and carrier identification, not claimed as new basic elimination.

No repeated physical material pair is required for these plane tests. They are on actual Gaussian normal readout types and actual observed row-type relations.

## 6. Mechanical full or sparse projective chart and exact factor extraction

After the verified deletion, apply the complete-panel or four-actual-plane enumeration to the remaining logical ground. For our full variant either works; for our sparse variant the complete detector has no qualifying group, while the sparse witnessed criterion recovers precisely every rank3 group. The hidden conditions have been proved in Section 4, so no false mixed qualifying span. Each group is genuinely rank3 and has four actual internal witnessed planes.

On arbitrary input the decoder need only have the measured structural output, not a hidden partition proof:
* enumerate the selected qualifying subspaces from the actual ground/row types; group by nonzero subspace intersections if applicable, take their spans;
* verify their proposed factor subspaces form a direct sum and span W_log, with measured small dimensions (here exactly3). If this direct-sum/span check fails, the particular chart is unsupported; no inferred state splitting.
* choose actual basis readouts of each factor; represent every remaining actual normal uniquely in the sum of these basis spaces by elimination. Each factor's coordinates are the evaluations of its basis normals. Together they form actual independent chart coordinates on W_log's dual; every combination of these factor bit coordinates is a real affine-chart possibility before hard exact rows are imposed.
* For every actual retained row triple, take the union of factor indices used by its three actual normal readouts and evaluate the true original integer sum-one condition at those factor coordinates. Verify every row is supported within one or two factors for this pairwise backend; if higher arity occurs, do not silently replace it by pairwise tables. Enumerate the actual unary/pair menus on the corresponding finite factor coordinates, preserving original row provenance. In our carrier the unary rows give exactly the three states (5) or (6), and the actual cross rows give the true ordinal (or disequality negative) factors. No category naming or assumed semantic order is required.
* If the recovered pairwise finite domains have the previously verified ternary chain gauge (or a separately justified solver), solve the actual response model; failure of gauge is an unsupported backend, not an exact NO. For the ordinal carrier it succeeds. Backfill factor evaluations, then private-plane evaluations by Section 5, then the real actual material bits in the affine chart. Verify every original physical row and count N/3. Every exact original word maps to a feasible response choice, since all structural replacements were exact. Thus on an accepted chart solved by an exact backend, true YES and NO are certified for the exact-one problem (with the raw exclusion condition in Section 7 if the chart was restricted).

Optional objective in the finite controls: for each acquired factor state, find an actual material bit whose values on this true local menu select exactly that state (the proposed logical category readouts guarantee success here), and assign a fixed unary physical cost to one such representative. This is actual physical material cost with exact backfill, not synthetic state weight disconnected from a physical word. The gauge/mincut optimum is checked independently against all actual factor choices. No claim of arbitrary hidden material objective preservation beyond these verified readouts.

The sparse/full acquired *true state sets* are both nonlinear three-state subsets of rank-three chart factor spaces. A successful direct sum of factor normal subspaces does not mean their exact state words are affine; the actual row tests supply the genuine nonlinear local menu.

