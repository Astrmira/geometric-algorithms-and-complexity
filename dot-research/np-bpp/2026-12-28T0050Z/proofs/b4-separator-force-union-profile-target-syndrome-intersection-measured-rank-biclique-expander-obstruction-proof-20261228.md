# Exact separator force profiles and target-conditioned syndrome intersections: measured rank/biclique bounds and strict representation controls

Independent abstract combinatorics. We study simultaneous GF2 parity feasibility on a supplied binary vertex decomposition of an actual implication poset, and the resulting conditional exact 2CNF fiber acquisition. The structural parameters are distinct exterior-neighborhood union profiles and the intersection dimension of label spans across each cut, not the total equation rank. We also give exact hereditary bounds via cut rank or verified biclique covers, a prime-poset family with large global syndrome rank but constant measured interface, and an exponential actual-profile obstruction for every binary decomposition of certain bounded-degree height-two posets. None is a general solver lower bound or a claim that a favorable decomposition always exists.

Credit and scope of novelty: Graph's earlier hybrid binary/GF2 boundary antichain/syndrome and representative-gluing DP has essentially the same underlying mixed-state principle. C7's poset threshold/cut-syndrome work is also adjacent, using actual prefix cross inequalities. C4's normal-space separator work carries actual intersection functionals. The contributions here are the explicit exterior force-union profile equivalence for actual poset comparabilities, quantitative row-union/rank/biclique bounds (and precise per-query hereditary scope), the exact target-conditioned child-filter proof, and the strict measured path/cut/profile controls. We do not claim the general mixed separator DP idea as new.

## 1. Actual input and binary vertex decomposition

Let P=(V,≤) be the verified implication poset of a hard 2CNF chart after any needed actual forced-bit/signed-alias substitution and hard-domain gauge. The actual hard words are ALL upsets U⊂V: if u∈U and u<v then v∈U. We use the full transitive ORDER, not merely Hasse edges. Every element v has an actual parity label a_v∈GF2^r from the simultaneous affine equation system (after shifting constants and row reduction). The desired syndrome is a fixed vector

    b∈GF2^r,   σ(U)= XOR_{v∈U} a_v.

The goal is exact feasibility and actual witness at σ(U)=b, distinct from whether the resulting fiber is hard 2CNF. There is no bound on the total equation rank r.

We are given a binary vertex decomposition tree with exactly one leaf per actual vertex. Each internal node represents A⊂V, partitioned into its two child sets A_1,A_2; the root is V. Let B=V\A at any node. No comparability separator or favorable rank width is assumed merely from the existence of this tree. The actual width parameters below are checked/measured on the supplied tree. Any hard coordinate pins will be handled by exact induced-subposet restriction, not by silently modifying its comparabilities.

For U_A⊂A, local hard feasibility means U_A is an upset of the induced poset P[A]. All local assignment words used by the DP are actual subsets of A; they are not fractional exterior summaries.

## 2. Exact exterior force-union equivalence

For a local upset U_A, define two subsets of its actual outside vertices B:

    R_A^+(U_A) = {v∈B : there exists u∈U_A with u<v},
    R_A^−(U_A) = {v∈B : there exists u∈A\U_A with v<u}.

The first is the union of exterior successor neighborhoods of selected local vertices: outside 1's required by local 1's. The second is the union of exterior predecessor neighborhoods of UNselected local vertices: outside 0's required by local 0's. The ordered pair is its profile Π_A(U_A). Profile sets may overlap (then no outside word can meet both requirements); one may leave these states and let compatibility reject them later. We do not silently discard local states in the exact invariant.

For ANY outside subset U_B⊂B, regardless of its own internal feasibility, the cross-order conditions between A and B are satisfied exactly when

    R_A^+ ⊂ U_B,    R_A^− ∩ U_B = ∅.

Indeed an order violation across the cut is either a selected u in A with an unselected outside successor, or a selected outside predecessor of an unselected u in A; these are precisely the two violations of the displayed conditions.

Thus equality of exterior profiles of two A words implies their cross compatibility against every possible outside assignment is IDENTICAL. We need the following important representative consequence at a join. Suppose U_1,U'_1 on A_1 have equal profiles relative to V\A_1, and similarly U_2,U'_2 on A_2. Cross compatibility of U_1 with U_2 is the same as that of U'_1 with U_2, by the first profile equivalence (restrict required vertices to sibling A_2; vertices outside the parent are not tested yet). Then cross compatibility of U'_1 with U_2 is the same as that of U'_1 with U'_2, by the second equivalence viewed from A_2. This proves that cross feasibility of the two child classes can be tested using ANY one stored actual representative from each class. It is not necessary or generally correct to infer compatibility by merely intersecting two unions of requirements on different sides without a representative or an equivalence proof.

If the cross conditions between the children hold and both are local upsets, their union is an actual local upset on the parent A. Its exterior profile is exactly

    R_A^±(U_1∪U_2)
      = (R_{A_1}^±(U_1) ∪ R_{A_2}^±(U_2)) ∩ B.

This follows directly from the union definition and removal of the sibling coordinates. Thus the parent signature does not depend on which compatible representatives in the child classes were used. Store their actual word union or equivalent backfill provenance.

## 3. Target-conditioned label span intersection and exact DP

For each cut A,B, let L_A and L_B be the GF2 spans of labels on the respective actual vertex sets. Write L_V=L_A+L_B. An upset of syndrome b can exist only if b∈L_V; otherwise reject immediately. Define

    K_A = L_A ∩ (b + L_B).

Any actual local A word participating in a target-b global word has local syndrome z∈K_A. If nonempty, K_A is an affine translate of L_A∩L_B and hence has exactly 2^{λ_A} vectors, where

    λ_A = dim(L_A∩L_B)
        = rank L_A + rank L_B − rank L_V.

All spans, affine consistency/membership and dimensions are computed by exact GF2 Gaussian elimination on the actual labels. The relevant retained syndrome domain at a node is thus not all 2^r values; only its true possible contraction intersection with the complement. The total r may be linear while every λ_A is small.

At every node retain one actual local upset representative for each attained state

    (Π_A(U_A), z=σ(U_A))  with z∈K_A.

If K_A empty there are no states. At a leaf try the two Boolean choices, forming their actual profiles/syndromes and retain those satisfying K_A. At an internal node combine each pair of child states: test the actual representatives for all cross comparabilities (equivalently the two force conditions restricted to the sibling). If compatible, compute union word, syndrome z=z_1+z_2, and parent exterior profile by Section 2. Retain it if z∈K_A, deduplicating by exact state key and keeping one actual witness.

The DP is EXACT, with the following invariant: a state is present iff some actual local upset on A has that profile and that local syndrome IN K_A. Soundness follows from genuine child backfills, exact cross checks, profile combination and syndrome addition. For completeness, take any local parent upset with syndrome z∈K_A and split it into its two induced local upsets. The key child filter is automatic. Since z=z_1+z_2 and b+z∈L_B,

    b+z_1 = (b+z)+z_2 ∈ L_B+L_{A_2} = L_{V\A_1},

and analogously for child2. Each z_i∈L_{A_i}, so both satisfy their respective K_{A_i}. Hence the child's exact state exists by induction. Replacing its actual split assignment by the stored same-profile/same-syndrome representative preserves cross feasibility by Section 2, preserves parent exterior profile and parent syndrome, so the desired parent state is retained. This proves that filtering target-incompatible syndrome spans at intermediate cuts cannot delete a necessary parent witness. It is valid even for local parent words that might not extend globally for other reasons.

At the root B=∅, K_V={b} if b∈L_V, and exterior profiles are empty. Its state existence is exactly target syndrome feasibility; the stored representative or recursive provenance is one actual full upset of syndrome b. Recompute all actual constraints and syndrome to verify the output. If a measured cap is imposed and exceeded, that is UNKNOWN rather than infeasible.

## 4. Quantitative bounds on the actual force-profile lists

For a cut A,B let M_A^+ be the binary matrix with one row per a∈A and columns B, entry1 iff a<b. Let M_A^− similarly record b<a. Define u(M) to be the number of distinct unions of supports of arbitrary subsets of its rows (including empty union). Then

    #possible exact profiles Π_A ≤ u(M_A^+) · u(M_A^−).

The two signs need not range independently, and local feasibility/target conditions may reduce the count; this is a rigorous upper bound. These are the ordinary Boolean-neighborhood-union quantities (Boolean-width style), measured on the ACTUAL directed cross-comparability matrices. They can themselves be computed output-sensitively by iterating rows one at a time, retaining all prior unions and their unions with the new row, and deduplicating bitsets. A predeclared cap on these all-row-union counts can be tested; if exceeded, the algorithm need not complete that measurement or the larger DP. No optimal representation search is assumed.

Three useful explicit bounds:

**Boundary vertices.** If at most p vertices of A have any exterior comparison, their selected/unselected states determine both exterior profiles, so at most 2^p profiles. Similarly a verified small literal incidence boundary in the clause variant below gives this kind of bound.

**Linear rank.** For either binary matrix M of rank k over GF2 (or even rational rank), every support union of a row subset is determined by a basis of at most k selected rows. At each coordinate, if all its basis entries vanish then every row in their span vanishes there; and the basis rows are themselves selected. Thus the union support is EXACTLY the union of basis supports, regardless of sign cancellations in linear combinations. Also there are at most 2^k DISTINCT binary rows: take k column positions inducing an injective projection of the row space (equivalent to k independent coordinate functionals); distinct rows differ on their projected binary k-tuple. Consequently

    u(M) ≤ sum_{j=0}^k binom(2^k,j) ≤ 2^{O(k²+k)}.

For k=0 the unique union is empty (interpret the inequality appropriately). Therefore if the actual two cross ranks are k_+,k_−, the profile bound is 2^{O(k_+²+k_−²+k_++k_-)}. We do not identify Boolean rank with real or GF2 rank; this is an upper bound via spanning coordinates, not a claimed equality.

**Verified biclique covers.** If the actual cross-1 edge relation of M is the union of q supplied bicliques (each used rectangle entirely in its true 1 entries, and every 1 covered), a row's neighbors are exactly the union of right sides of bicliques containing that row. Any selected row subset activates some subset of these q right sides. Thus u(M)≤2^q. For q_+,q_− verified covers of the actual two directed cross matrices, profile count≤2^{q_++q_-}. No optimal biclique-cover search is asserted; validity and size of a given cover are mechanically checked against actual comparisons.

Let Q be an upper bound on u(M_A^+)u(M_A^−) (or any certified exact profile bound) on all nodes of the given tree, and λ=max λ_A. Then each retained state list has size at most

    Q · 2^λ.

The DP enumerates at most the product of two such lists per join, with polynomial-time exact bitset, GF2, and representative operations, so total time

    poly(input size,r) · (Q·2^λ)^2,

and polynomial-factor storage times Q·2^λ. In particular the explicit respective sufficient upper bounds are 2^{O(p+λ)}, 2^{O(k_+²+k_−²+k_++k_-+λ)}, or 2^{O(q_++q_-+λ)} times polynomial, using maxima/sums over cuts as appropriate. If a direct cap on actual observed state lists is used instead of Q, check it at every node and stop with UNKNOWN upon excess. Preceding child caps bound the cost of detecting the first exceeded join. No method is assumed to find an optimal favorable vertex decomposition on arbitrary inputs.

## 5. Hereditary coordinate pins, actual fiber recognition, and a clause variant

For ordinary coordinate pins on an upset poset, let I be the actual required upward closure of all true pins, and O the required downward closure of all false pins. If I∩O≠∅ the pin query is infeasible. Otherwise the remaining R=V\(I∪O) is an induced poset and every permitted word is exactly I plus an upset on R (proved earlier, directly by order closure). Shift the target to b+σ(I). Delete the fixed leaves from the vertex decomposition and collapse empty/unary nodes. Every surviving cut consists of A'=A∩R and B'=B∩R from an original node cut (with any redundant collapsed copies harmless).

All explicit sufficient width parameters inherit:

* exterior matrices are row/column submatrices of the original actual M^±, hence their linear ranks do not increase;
* verified biclique covers restrict to valid bicliques (drop empty ones), with no increase in number;
* separate ALL-row-union counts u(M^±) do not increase under deleting rows/columns: each new union is the restriction of some original union;
* actual boundary incidence cannot increase;
* L_{A'}⊂L_A and L_{B'}⊂L_B, hence dim(L_{A'}∩L_{B'})≤λ_A.

The shifted target changes which affine K sets are empty but not their dimension bound. This is a genuine uniform inherited guarantee whenever using these certified bounds. IMPORTANT: the number of jointly observed feasible profiles or target-filtered states in one original run is not by itself claimed monotone under deletion; forced bits could mask distinctions and local feasible sets change. If relying only on observed joint/profile cap, remeasure on each actual pin query. The separate all-row-union/rank/biclique and label intersection bounds avoid that issue.

By the established multi-equation fiber recognition theorem, use this exact joint parity feasibility oracle under O(n²) unary/pair assumptions to acquire all actual menus of F={x hard-feasible: parity system target b}. Build their actual hard2CNF hull H (F⊂H⊂original hard domain), then use actual forced/signed-alias quotient of H and the full GF2 affine hull theorem to test whether every parity equation is constant at its desired value on H. If yes, H=F is exact hard 2CNF; if no, a single-row opposite-parity witness in H proves nonbijunctivity. This is separate from F feasibility. The hereditary width bounds above give the same conditional complexity for all menu queries. Any required UNKNOWN query prevents an exact full acquisition. A recognized fiber can use the previous gauge/mincut criterion when applicable, not guaranteed for arbitrary objectives.

**Abstract hard 2CNF literal-profile variant.** The same representative interface principle extends from posets to a supplied explicit hard2CNF formula (no need for a poset gauge). At a cut A,B, for every crossing clause, if its A literal is false in the local assignment, require its B literal to be true. Store their union as outside literal requirements (equivalently required 1-set and required 0-set as above). Two A assignments with the same union are compatible with exactly the same B words. Store only local assignments satisfying all original unary/internal clauses. The representative-substitution proof, parent exterior union, syndrome target filter, root feasibility and recognition apply verbatim. Use a binary literal-requirement matrix with one row per A-variable-and-local-value (or separate required1/0 matrices) and columns for exterior literals; the same rank/biclique union bounds apply. Ordinary pins simplify clauses: fixed satisfied clauses disappear, fixed false literals leave unary constraints; no new cross binary clauses are needed. Keeping remaining raw variables (without any new alias contraction that changes the decomposition) inherits the matrix submatrix and label span bounds. This is a conditional measured cut-width solver for explicit abstract 2CNF+parity, not a generic rank-FPT theorem. It illustrates the prior mixed binary/linear boundary idea and does not claim a new general 2CNF optimization core.

## 6. Strict large-global-rank positive control beyond module trees

For m≥1 use the height-two alternating path poset on n=2m actual elements indexed 0,...,2m−1: each even index is a lower vertex and is below its adjacent odd neighbors (edges only at distance1); odd vertices are upper. The comparability graph is exactly a path (no transitive directed path of length≥2). As proved in the previous modular/near-SP note, for n≥4 this poset is prime of modular arity n and its minimum SP deletion count is floor(n/4).

Assign the two elements of each adjacent pair (2i,2i+1) the SAME independent label e_i∈GF2^m. Thus global label rank is m, which can be arbitrarily large. Use the following actual vertex decomposition: group the adjacent pairs as little two-leaf subtrees, then recursively split the ordered list of pairs into contiguous blocks (balanced split). Every node is a contiguous interval of the path. Consequently there are at most two actual crossing path edges, so at most two inside vertices with an exterior comparison, and the profile count≤4. A node consisting of whole pairs has disjoint inside/outside label coordinate spans and λ_A=0. A leaf within a pair has that one pair label shared across the cut, λ_A=1. These are all node types of the chosen decomposition. Hence λ≤1, joint state bound≤8, independent of global rank.

Every target syndrome is feasible here (select all lower bits 0, choose upper bit of pair i according to target coordinate i), but many other actual local choices exist. The concrete DP obtains a genuine witness and target-conditioned interface even though the poset is prime and near-SP deletion large. This all-target feasibility is not a claim about arbitrary labels on a path; it is the stated fixed illustrative label construction. It also makes exact fiber menu acquisition feasible with constant structural interface bound inherited under coordinate pins.

A fixed m=128 control (n=256, rank128) used the target with bit i=1 iff i mod3=1 (zero-based). The actual paired-tree solver measured λ_max=1, at most4 states and4 distinct profiles at any node, 1,041 total stored states, and verified the full returned upset and syndrome. Small m=1,...,6 exhaustive all target syndromes were compared against direct actual upset enumeration, with all comparisons passing. These are exact structured controls rather than an appeal to generic low rank/typical decompositions.

## 7. Strict representation obstructions

### 7.1. Label intersection can be large on a supplied cut

Take an antichain of 2r elements (no cross hard requirements), with inside A containing one copy of each independent label e_i and outside B containing its second copy. Choose this as a child cut of a supplied decomposition and target b=0. Every profile is empty, but L_A=L_B=GF2^r, so λ_A=r. Every local syndrome in K_A is actually attained and globally extendible by the matching outside label choices. Any explicit state-list representation retaining those separate syndrome values therefore has 2^r states at this cut. A different decomposition grouping equal-label pairs avoids this obstruction, and the problem is trivial by Gaussian elimination; this is specifically a supplied-cut representation limit, not an all-decomposition or algorithm lower bound. The fixed r=8 control measured one profile and 256 states as expected.

### 7.2. Exponentially many actual force profiles across a balanced cut in EVERY binary decomposition of some bounded-degree height-two posets

We first establish existence of a simple bipartite bounded-degree support family with uniform expansion at balanced cuts, via an elementary probabilistic proof.

Take two sides L,R each of size n, and d=30 independent uniformly random perfect matchings between them, allowing multiplicities temporarily. Set δ=1/1000, total N=2n. A balanced cut A,B has N/3≤|A|≤2N/3. Write ℓ=|A∩L|, r'=|A∩R|. For one matching let X count its crossing edges. Then X=(ℓ+r')−2Y, where Y counts matching edges inside A. In particular X≥|ℓ−r'|.

If X≤δn is possible, |ℓ−r'|≤δn and ℓ+r' lies in [2n/3,4n/3]. Consequently EACH of ℓ,r' is between n/3−δn/2 and 2n/3+δn/2, hence between n/4 and 3n/4. If this size condition fails the low-crossing event is impossible. Let q=floor(δn). Low crossing implies at most q of the ℓ left-side vertices in A are matched outside A∩R. Thus some subset of ℓ−q of them all match into A∩R. For any fixed such subset, sampling distinct uniform matching partners gives probability at most (r'/n)^(ℓ−q) (each successive eligible proportion weakly decreases; if too many requested, probability zero). Union bound over its possible omitted q positions gives

    Pr[X≤δn] ≤ binom(ℓ,q) (3/4)^(ℓ−q).

For q=0 use binom=1. Otherwise binom(ℓ,q)≤(en/q)^q≤exp(nδ ln(e/δ)), since x ln(en/x) is increasing over x≤n. Also ℓ−q≥(1/4−δ)n. With δ=.001, δ ln(e/δ)<.008, and (1/4−δ)ln(4/3)>.249·.28=.06972. Thus in all cases

    Pr[X≤δn] ≤ exp(−.06 n).

For a fixed cut, if TOTAL crossing multiplicity over the d matchings is ≤δn, every matching has X≤δn. Independence gives probability ≤exp(−.06dn)=exp(−1.8n). Union bound over at most 2^(2n) cuts (not even restricting to balanced) is less than1, since 2 ln2<1.4. Therefore there EXISTS a choice of these matchings such that every balanced cut has total crossing multiplicity >δn. Collapse parallel edges to a simple bipartite graph. Each distinct edge had multiplicity at most d, so every balanced cut still has >δn/d = (δ/(2d))N DISTINCT crossing edges. The simple graph has maximum degree≤d. This proves the required uniform balanced-cut expansion family; no external construction assumption. We use only its existence, not an explicit sampled graph as a proof.

Make this bipartite graph the actual comparability graph of a height-two poset, all left vertices lower and all right upper, with an edge exactly when the lower is below the upper. There are no longer chains to add transitive edges.

Every binary decomposition of the N vertices has some node cut A,B with N/3≤|A|≤2N/3: descend from the root into a child larger than2N/3 while one exists. At the last larger node its two children are at most2N/3, and the larger of them exceeds N/3; use that child. Thus this cut has Ω(N) crossing comparabilities. At least half are oriented A-lower to B-upper or B-lower to A-upper. Focus the larger of these two directed bipartite crossing graphs, of max degree≤d.

It contains an induced matching of size Ω(N/d²) within that crossing graph. Greedily select an edge (u,v), discard all edges incident to any vertex of N(u) or N(v) in the crossing graph, and repeat. This removes at most2d² edges per selected edge, and no future chosen endpoints can be adjacent to either endpoint of a previous edge (by the discarded neighbor incident edges). Thus the selected matching is induced and the count follows.

If the matching is from lower A to upper B, for every subset of its inside lower endpoints choose exactly that subset selected among all A-lower vertices, and choose ALL A-upper vertices selected. This is an actual local upset on A. Its exterior required-positive set R^+ distinguishes each chosen subset: restricted to the matched B-upper endpoints, induced matching guarantees exactly the corresponding chosen partners appear. No other selected A-lower vertices add cross neighbors. If the matching is from lower B to upper A, choose ALL A-lower vertices unselected, choose any desired subset of its inside upper endpoints UNselected, and the remaining A-upper vertices selected. Again this is a true local upset. Its exterior required-negative set R^−, restricted to matched B-lower endpoints, records exactly that unselected subset. Other unselected A-upper vertices are absent. Both constructions give 2^(Ω(N)) DISTINCT genuine exterior profiles on that cut. In fact these words are extendible globally by setting all outside lower vertices 0 and all outside upper vertices 1; there is no artifact from counting infeasible partial upsets.

Set every parity label to zero and target b=0. Then λ=0 at every cut and all these local profiles survive the target filter. Consequently an explicit exact DP storing the exterior force-profile states has exponentially many distinct attainable profiles at some node of EVERY binary vertex decomposition of this poset family. This is a strict representation-size obstruction for these profiles, even with trivial syndrome dimensions, not a claim about the computational complexity of their parity feasibility (which is trivial here) or about all possible compressed algorithms. Conversely the prime path in Section 6 has tiny profiles despite poor modular/SP parameters. No generic favorable decomposition claim is made.

## 8. Fixed exact finite controls

Predeclared replay with actual finite assignments and no tuning. Standard mixed-state DP core credit to Graph as above; the following controls test the exterior-signature/target-span implementation and strict measured examples.

* All 242 labeled posets n≤4, all GF2² per-element label choices, all four target syndromes: 229,328 direct upset feasibility comparisons. A fixed contiguous balanced binary tree was used; all returned representatives verified against actual comparabilities and syndrome. There were 194,834 feasible actual representative checks. At joins both directions of the cross-profile test were evaluated independently on representatives; no disagreements.
* Ordinary coordinate pins: n≤3 all these posets/labels and all pin patterns of at most two coordinates, n4 one fixed deterministic label scheme [1,1,2,2] across all posets/all such pins. For feasible hard pins compare induced-decomposition DP and shifted target to direct filtered upsets. 110,588 target checks, zero mismatches; label-cut intersection inheritance checked against original decomposition maxima.
* General explicit hard-2CNF clause profile variant: all 183 nonempty exact unary/pair-hull domains n≤3, all GF2² labels and four targets; acquire actual missing unary/pair clauses and form literal requirement matrices. 43,248 direct target comparisons and 26,157 actual feasible representative backfills, zero mismatches and no forward/reverse representative compatibility disagreements.
* Paired-label alternating paths m=1,...,6, all 2^m targets, direct actual upset enumeration. All feasible, all exact witnesses checked, global ranks m, measured λ_max=1; max state count 2 for m≤5 and3 for m=6. Fixed m=128 control n256, global rank128, λ_max=1, max4 distinct states/profiles, total1,041 stored states, returned actual target verified. Bad supplied antichain cut r=8 has λ=8, one profile, maximum256 states, as analytically predicted.

All discrepancies: zero. This is finite verification of the DP/control implementations, not evidence claiming all posets have small profiles.

Frozen replay/result:
`b4-separator-force-profile-target-syndrome-control-20261228-replay.js`
`b4-separator-force-profile-target-syndrome-control-20261228-result.json`

## 9. Scope

The mixed separator-state idea is credited to earlier hybrid binary/GF2 boundary work. The new concrete quantitative structure is measured actual directed union profiles, their exact rank/biclique and hereditary per-query upper bounds, with target-conditioned label intersection, and explicit positive/negative representation families. A caller must supply/verify a suitable decomposition or measure an actual cap; no generic ability to find small width is claimed. The bounded-degree family proves an explicit profile-list lower bound, NOT a lower bound for computing its optimum or parity feasibility by other means. This theorem concerns actual abstract poset/2CNF hard words and their parity fibers, not arbitrary optimization objectives without an additional correct backend. Exact fiber recognition and objective optimization remain separate; no general NP or rank-FPT inclusion is asserted.
