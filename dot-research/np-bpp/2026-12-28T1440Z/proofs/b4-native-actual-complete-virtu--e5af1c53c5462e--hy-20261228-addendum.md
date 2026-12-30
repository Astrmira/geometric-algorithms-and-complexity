# Complete low-rank virtual pin acquisition to an exact triangle forest

Status: deterministic conditional QP acquisition, not supplied favorable pin subspace. This is distinct from C7 rank≤2 connected-component contraction and C4 near-coordinate plane-dictionary search: target here may retain arbitrarily large connected 2-tree/series-ear components, solvable by exact responses. No generic small pin-rank theorem. Strict analytic shared affine-coset carrier yields exact pin-rank hierarchy and uniqueness; fixed small abstract controls only, no new raw/rechart. Parent approved.

Prerequisites established in preceding actual rank296 triangle-forest proof: a simple nonzero GF2 normal dictionary is native ear-generated iff its COMPLETE actual triangle incidence graph is forest and its triangle relation span equals full relation space. Then exact full weighted partition/min/count and target backfill via tree parity response; rank2 indicator LP exact on that chart. Here acquire ANY rank≤k virtual pin subspace to that criterion mechanically, rather than assume one. Credit earlier productive collision pinning and structural ear/normal dictionary tools; this exact short-sum rank-deficiency branching is separate.

## 1. Verified target structural property

Take complete homogeneous actual normal dictionary T⊂V=span T (nonzero distinct labels after actual offset multiplicity aggregation). Rank r. Full relation space R(T)=ker(column matrix), dimension n−r, n=|T|. Compute all complete actual triangle circuits {a,b,c}, distinct nonzero a+b+c=0, by pair-sum lookup. Let R3(T) their binary span, and I(T) bipartite incidence graph with one node each actual label and each complete actual triangle, edges to its three labels. Property P(T):

    I(T) is forest AND dim R3(T)=n−r.                       (1)

Exactly mechanical polynomial check, no graph embedding assumption. If holds, root each factor-tree at any label. Since complete relation code, all homogeneous phase words precisely assignments satisfying tree parity. Exact weighted unary objective/partition/count by child parity responses, reconstruct phase; every original odd physical row remains verified after pinned chart. Rank2 local indicators suffice as proved previously.

For arbitrary virtual pin subspace W⊆V (not necessarily spanned by actual material labels), quotient by W and take simplified nonzero dictionary

    T/W={ t+W : t∈T, t+W≠0 } (distinct types).

All affine pin profiles separate branches; each projects to the SAME homogeneous dictionary with possibly differing offsets/unary weights. Exact actual weights aggregate zeros and aliases per branch, not dropped. We seek some W of rank≤k with P(T/W). Structural search independent of target values, weight choices and pin phases. If none, only method obstruction at this budget, not actual target NO.

## 2. Two exact comparator branching lemmas

At current quotient T' spanning V', suppose a further comparator subspace U⊆V' has rank≤remaining budget and P(T'/U). If P(T') not already true, there is a nonzero actual short-sum direction w∈U obtainable from one of following branches.

**A. Current complete triangle incidence graph has a cycle.** Find any actual simple graph cycle, collect S⊆T' containing ALL three labels of every factor triangle on that cycle, including third labels not themselves on the variable sequence of cycle. If U contains neither a label of S nor xor of two distinct labels of S, projection modulo U preserves all S as distinct nonzero types. In particular every actual triangle factor along cycle remains a complete triangle (xor relation unchanged, still distinct nonzero), and all those factor triples remain distinct. The cycle's variable nodes and factor nodes all survive injectively with their incidences. Collisions with labels/triangles outside S cannot delete these distinct projected nodes/triples; new triangles only add. Thus same incidence cycle persists in I(T'/U), contrary forest property. Therefore some nonzero member of

    {a : a∈S} ∪ {a+b:a,b∈S, a≠b}                             (2)

lies in U. This covers arbitrary virtual U even if no coordinate pin, and no need enumerate entire span S (could have huge rank on long cycle). Number polynomial O(|S|²).

**B. Current graph forest but triangle span incomplete.** Assume R3 rank s<n−r. If a nonzero U avoids EVERY nonzero sum of at most three distinct current labels, then quotient kills no label (single avoidance), aliases no distinct pair (pair avoidance), and creates no new complete triangle: any projected distinct nonzero triple with xor0 came from three original distinct labels whose sum∈U, and because no nonzero triple-sum in U, original sum0. Conversely every old triangle persists. Thus n and exact triangle relation dictionary unchanged as labelled combinatorics; dim R3 stays s. But span rank drops to r−dim U (full original span quotiented), so full relation dimension grows to n−r+dim U, still >s. No complete relation property possible. Hence any comparator reaching (1) in this case contains a nonzero direction in

    {all nonzero sums of 1,2,3 distinct labels of T'}.         (3)

Number O(n³). This explicitly handles comparators that introduce new triangle relations WITHOUT any label collision; cannot branch only pair differences in incomplete rank case. If U=0 and current incomplete it is not a comparator; no issue.

These are direct finite linear-algebra necessities, not inferred from graph/treewidth heuristic. Current cyclic case uses no assumption triangle span complete; incomplete case uses actual s rank.

## 3. Complete algorithm and complexity

Recursively check P(T'). If true return current accumulated pin space. If no budget left return FAILURE for this structural task. Else choose branch bank (2) from actual detected cycle, or (3) if acyclic incomplete. For each distinct nonzero w in bank, quotient T' by span w, simplify labels, recurse with remaining rank minus1. Store actual representative/lift of w in original V (via Gaussian quotient complement), so accumulated original pin rank increments exactly1. Quotient can create new triangles/cycles; recompute complete relation and incidence check at every node, do not assume monotonicity. Exact memoization of identical projected dictionary/budget optional (for structural success, not weighted branch objective).

Completeness by induction on remaining rank: if comparator U of rank≤budget exists and current P false, lemma A or B gives at least one considered nonzero w∈U. After taking it, image U/span w has rank one less and final quotient dictionary equals T'/U (removing zero/duplicate types at intermediate step does not change subsequent nonzero distinct images). Thus comparator persists in at least one child. Induction reaches exact check success. Conversely every accepted accumulated W has rank≤k and literal P quotient verified. If all branches fail, no such rank≤k arbitrary virtual pin space exists (not a target exact infeasibility certificate).

Branching at most O(n³), depth k, each step polynomial pair-sum/triangle-rank/Gaussian work on polynomial-size dictionary and encoded vectors. Structural acquisition time n^{O(k)} poly(input), no hidden comparator enumeration over 2^rank V. On success enumerate all 2^{dim W} actual affine pin profiles, choose complement reference by Gaussian solving, aggregate physical weights by projected normal/offset, exact triangle-forest min/partition/count. Since structural property homogeneous, every profile uses same valid parity forest. Recover actual winning phase and check original physical rows/weight. Hence if actual verified odd chart has such W with k=O(log N), deterministic N^{O(log N)} exact target/min solver (also full spectrum polynomial interpolation with exact local factors if desired). This now MECHANICALLY ACQUIRES the small rank premise, rather than require W supplied. No claim every native high-girth chart has that premise. k constant gives polynomial. Even giant connected ear components allowed; unlike component rank≤2. No generic NP inclusion.

The successful W may be noncoordinate virtual short-sum combinations; branches encode only structural direction rank. No target-safe phase preference assumed, explicitly enumerate ALL restrictions. Structural failure may be reported as UNKNOWN for target even if exact no-small-W proved. This is narrower than generic series-parallel matroid with virtual anchor expansions: target here literal complete ACTUAL triangle incidence forest and completeness.

## 4. Exact shared affine-coset hierarchy, including optimal subspaces

Use preceding strict positive actual shared carrier (root-approved proof already frozen): shared W0=span e_1,...,e_k, private independent h_i,p_i, i=1,...,m, complete normal supports S_i=p_i+D_i with D_i=W0+span h_i, all 2^{k+1} affine points actual. Anchors e_j,h_i also actual. Logical ternary defining rows, exact YES, 21-times proper connected compiler and verified exact GF2 repeat lift scope known. Parent theorem k≥2,m≥6, here lower need m≥k (can choose m growing). No new raw.

Recall ANY regularizing quotient pin W must dim(W∩D_i)≥k−1 because image affine cube dimension≥3 gives Fano restriction or after contract one affine point Fano minor. Thus min regularizing rank k−1, attained by pin k−1 shared e directions leaving a shared control z, each block becomes K4 edge bank with common edge z and private h_i,p_i labels, whole planar K4 book. The stronger optimal-subspace statement: if rank W=k−1 regularizes, dim(W∩D_i)≥k−1 implies W⊂D_i for EVERY i, hence W⊂intersection_i D_i=W0 (m≥2). Thus optimal regularizing subspaces EXACTLY hyperplanes of W0. Any hyperplane leaves one projected nonzero shared control direction z (some actual e_j survives, others alias/zero), same graphic K4 book. Applies arbitrary virtual W even mixing physical private-cloud coordinates, because dimension necessity forces it into high W0.

For native complete triangle forest, min pin rank is EXACTLY k when m≥k. Suppose rank W<k. Then for every i dim image D_i≥(k+1)−(k−1)=2. Some block has image p_i outside image D_i: if p_i∈D_i+W for many blocks, choose w_i=p_i+d_i∈W each; these are independent across those blocks because unique independent p_i coordinates absent all D_j, so number absorbed ≤rank W<m. Choose unabsorbed block. Projected actual anchor set e_j,h_i spans image D_i of dimension≥2, so choose two independent projected actual labels a,b in it. Projected affine cube contains all four distinct nonzero labels

    p, p+a, p+b, p+a+b,    p outside span(a,b),

in addition to distinct nonzero anchors a,b. Among these six actual labels the following four complete triangles all genuinely present:

    {a,p,p+a}, {a,p+b,p+a+b},
    {b,p,p+b}, {b,p+a,p+a+b}.

They give incidence cycle, e.g. factor1–p–factor3–(p+b)–factor2–a–factor1 (distinct factor/variable nodes). Thus P quotient fails irrespective of other labels/relations. No need invoke graphic K4 minor or treewidth criterion. Pin W0 rank k yields each support two classes p_i,p_i+h_i plus h_i, independent triangle component per i, complete relation forest verified. Therefore min native forest pin rank k, strictly greater than regularity k−1. Also singleton-collapse prescribed support rank k+m as earlier; separate method thresholds.

Even UNIQUE optimal ear pin if m≥k+2. Suppose rank W=k and P quotient. At most k private p_i blocks absorbed as above; at least two unabsorbed i,j. For each unabsorbed block, image D_i must have dim≤1, else same cycle; hence dim(W∩D_i)≥k, implying W⊂D_i. Similarly W⊂D_j; thus W⊂D_i∩D_j=W0 and rank equality gives W=W0. So sole optimal rank-k ear pin subspace is W0 (under m≥k+2). This matches earlier blind heavy pair-difference overlap recovery on the family. Analytic uniqueness does not assume hidden graph, actual pin label directions, or target phase. Finite control m=k=2 below also happens unique, but not inferred universally for m=k.

These lower bounds transfer to full actual 21-times physical normal chart and verified rank-repeat lift: high actual labels form restriction containing same affine cubes/anchors, any arbitrary virtual W (even with private directions) of given rank has the same dimension/independent-p argument. Conversely after shared pins, each high surviving type has graph K4-book (regularity) or independent triangle-ear (forest) structure; physical clone aliases merge homogeneous forms, each private pair with nonzero high normal gives fresh independent direction+mate and actual triangle ear, high pinned zero gives identical private mate forms (one free singleton), no coupling; all add only native ears/coloops after simplification. Thus P after W0 and regularity after shared hyperplane hold for full simplified physical dictionary. All target coverage via all pin profiles. Exact rank-repeat lifts repeat aliases, no new span. No fresh raw/gap evidence.

## 5. Fixed abstract exhaustive controls

No saved raw/derived additional stock. Fixed compact synthetic dictionaries, no tuning:
* Four-cycle circuit T={1,2,4,7} in GF2^3 (rank3, n4). No triangles, relation rank1 deficiency1, acyclic incomplete. Any of all seven rank1 subspaces gives P quotient (some kill label and create triangle, others merge into independent types). Minimum1, acquisition branch correct.
* K4 graphic normal bank T={1,2,3,4,5,6} rank3,n6. All four complete triangles, relation rank3 complete but incidence cyclic. Any rank1 subspace yields P, minimum1. Cycle witness captures six labels and seven candidate short directions.
* Shared affine coset k2,m2, rank6,n20, all24 actual complete triangles with relation rank14. (Only abstract normal dictionary control, previous logical carrier construction applies; m≥6 was blind-overlap bound, not needed here.) Cyclic. Independently exhaustively enumerate every rank1 subspace of GF2^6 (63), NONE P; all distinct rank2 subspaces (651), EXACTLY ONE P, shared W0 span{1,2}. The branch search independently at budget1 fails after four distinct memo states, budget2 succeeds after three states choosing directions1 and2. Thus exact structural acquisition not relying on supplied W. Also all rank0 tests negative.

Replay includes independent full small-space enumeration and recursive comparator branch algorithm; cycle witness reconstructed from first detected union-find cycle plus actual factor labels, deficiency check uses exact rank, quotient pin rank decrements checked. All complete tests as above. Larger analytic k,m lower/uniqueness proof covers all arbitrary W without exhaustive tuning. No raw generation.

The remaining general bottleneck is proving sufficiently small such structural pin rank on arbitrary native instances, or another universal solver. This is exact conditional acquisition and strict method hierarchy only; NP⊆BPP / NP⊆BPTIME(n^{O(log n)}) remain unproved.
