# Actual cubic exact-one ordinal carrier with blind nonlinear chain chart and exponential region-cut profiles

Pure abstract finite combinatorics, B4, 2026-12-28.

Companion to the exact ternary hard-Monge chain-order recognition theorem. We construct a connected simple positive 3-uniform 3-regular exact-one family (actual triples of distinct materials, each material in exactly three triples), with a mechanically acquired nonlinear three-state response chart. The chart is solved by the verified order gauge and mincut, even on actual growing interaction graphs where every balanced **region-respecting** cut has exponentially many distinguishable exterior compatibility profiles and actual globally extendible affine syndrome values. This is a strict representation-size separation of methods, not a lower bound for arbitrary solvers or decompositions. The actual incidence inventory has short Berge cycles caused by the equality clouds; no high-girth promise, gap reduction, or broader complexity inclusion is asserted.

All rows, variables, occurrence multiplicities, and backfills below are actual. Source labels are not assumed available to the parser. State-order costs are not disguised as physical constraints, and the short-cycle tagging structure is explicitly part of this carrier.

## 1. Actual positive source with three-state ordinal response, all hard rows proper

Take a simple bipartite graph G with m vertices, edges E of count e, oriented from its A shore to its B shore. Assume connected. Every source variable is Boolean and every source row is a positive exact-one triple, meaning its three distinct bits must sum to 1 as integers.

For each vertex i introduce three data bits u_{i,0},u_{i,1},u_{i,2}. Include **two copies of the same logical triple** (u_{i,0},u_{i,1},u_{i,2}). The duplicate is an intentional physical parsing tag after the occurrence compiler below; final actual rows will be distinct. This exact condition is a genuine three-choice state s_i in {0,1,2}, selecting exactly u_{i,s_i}.

Introduce fresh p_i,f_i,g_i,h_i and the three force rows

    (p_i,f_i,g_i), (p_i,g_i,h_i), (p_i,h_i,f_i).

Subtracting their exact integer equations gives f_i=g_i=h_i. Then p_i+2f_i=1 forces p_i=1 and f_i=g_i=h_i=0. Introduce complements v_{i,0},v_{i,2} via the actual two rows

    (u_{i,0},v_{i,0},f_i), (u_{i,2},v_{i,2},g_i).

Thus v_{i,0}=1−u_{i,0} and v_{i,2}=1−u_{i,2}. There are exactly nine logical bits per vertex, seven source rows per vertex (two tag rows, three force rows, two complement rows), with every row proper.

For each actual oriented edge a→b add two private slack bits t_{ab,1},t_{ab,2} used nowhere else in the source and the actual triples

    (v_{a,0},u_{b,0},t_{ab,1}),
    (u_{a,2},v_{b,2},t_{ab,2}).                             (1)

An exact-one row with a fresh private slack t is feasible precisely when its other two actual bits are not both 1, with unique t=1−p−q. The first row in (1) forbids s_a≥1 and s_b=0. The second forbids s_a=2 and s_b≤1. Together they are exactly the ordinal condition

    s_a ≤ s_b.                                             (2)

Conversely any pair satisfying (2) backfills both slack rows uniquely. This is a nonlinear three-state chart; all three data bits are actual onehot coordinates, not a fictitious two-bit linear space. The three possible onehot words are not closed under coordinatewise Boolean majority.

The source has

    n_source = 9m+2e logical bits,
    M = 7m+2e source row occurrences.                       (3)

All bits occur at least once. Force, complement and tag rows connect the logical variables of each vertex, and actual edge rows connect the corresponding vertex groups; with connected G the source incidence structure is connected. The only identical logical row copies are the doubled onehot tags. All other logical rows are distinct: force and complement variables are fresh for their vertex, and every actual edge row has its own actual uniquely used slack. Positive proper exact-one semantics are explicit; we will eliminate the repeated source row occurrences physically by the next construction.

Every ordinal assignment satisfying (2) extends to all source rows: set its data onehot bits, the force constants, both complements, and each edge slack as above. Conversely every source exact word gives such an assignment. This is an exact correspondence (source auxiliary bits uniquely determined by the states).

## 2. Occurrence cloud compiler to actual simple cubic inventory

Start with the source list of M row occurrences, including both copies of each tag. Make exactly three copies of every source row occurrence. In each of the resulting 3M payload rows, replace each literal occurrence by its own fresh occurrence clone of that logical bit. Thus all payload rows have distinct clone occurrences and no two payload rows share any material. There are 9M distinct occurrence clones, with one payload occurrence each.

Let a logical bit v have d_v source occurrences (before the three copies). Its occurrence clone list length is 3d_v, with d_v≥1. Partition these clones into d_v consecutive triples at indices (3j,3j+1,3j+2) for j=0,...,d_v−1. Independently use the shifted partition (3j+1,3j+2,3j+3), with cyclic indices modulo 3d_v. Each clone is in exactly one triple of each partition.

For every triple of distinct clone terminals x,y,z in either partition, introduce a fresh private pair of material bits a,b and the three fresh rows

    (x,a,b), (y,a,b), (z,a,b).                               (4)

All three terminals must be equal, since the three equations share a+b. Conversely any common terminal bit q can be extended by a+b=1−q; for q=1 both private bits are zero, and for q=0 either one can be selected. Each of a,b occurs exactly in these three rows. The two shifted partitions connect the entire 3d_v-clone list by equality: each shifted triple overlaps two consecutive unshifted triples, connecting all groups cyclically. For d_v=1 the two partitions use the same three terminals in two distinct clouds with distinct fresh private pairs; still valid, proper and equalizing.

Every occurrence clone now has degree three: one payload row and one equality-cloud row from each partition. Every private cloud material has degree three. Total number of clouds is 2 sum_v d_v=6M, each with two private materials and three rows. The final actual numbers are exactly

    N = #materials = 9M + 12M = 21M,
    #rows = 3M + 18M = 21M.                                 (5)

Every actual row is proper. Distinct payload rows use disjoint occurrence clones; cloud rows have their own two private materials and distinct terminals; different clouds have different private pairs. Thus all actual rows are distinct (a simple 3-uniform hypergraph). Every actual column degree is three, as checked above. The equality cloud incidence connects all clones of each original logical bit, and the logical source incidence is connected, so the actual complete incidence graph is connected. Note that two cloud rows share a pair and give short Berge cycles; this is not a high-source- or high-incidence-girth claim.

Every physical exact word restricts to a single bit for each logical variable, since the cloud equalities are exact. The payload rows give the source exact-one equations. Conversely any source exact word extends to a physical exact word by assigning its logical values to all clones and choosing private cloud states independently as above. For deterministic backfill, choose (a,b)=(1−q,0) in every cloud after fixing a canonical order of the pair. Any exact physical word is automatically legal-size N/3: summing its N exact row equations counts each material three times. This legality is not a separate guessed weight restriction.

## 3. Blind actual structural parser and exact response-factor acquisition

Here is a mechanical parser from the final actual material indices and row triples, with no source labels, edge list, or known state word. This is a verified family parser (if a required structural check fails on an arbitrary input, do not assert this representation).

**Cloud acquisition.** Enumerate every pair of material indices occurring together in more than one actual row. In this construction the only repeated pairs are the two private bits of one cloud: a payload row's clones occur together nowhere else, a terminal and a private cloud bit share only that one terminal row, and private pairs are disjoint across clouds. Each repeated pair occurs in exactly three rows, whose respective third terminals are distinct. Verify these facts, that the pair's private material degrees are exactly three, the cloud row groups are disjoint, and all third terminals are nonprivate. Every actual cloud (4) is found this way, independent of material/row ordering.

Union the three terminals of each found cloud into equality classes. Remove its three rows and private pair from the logical-level problem, keeping its actual backfill. On this family the equality classes are exactly the clone classes of the original logical variables: shifted partitions connect each, and no cloud mixes different logical variables. All remaining rows are exactly payload rows using only actual occurrence clones. Contract them by actual class identifiers, checking each resulting triple remains proper. Group identical resulting triples by their actual multiplicities. A onehot tag has multiplicity six (two logical occurrences and three copies each); all other source rows have multiplicity three. These actual numbers identify the tags without source knowledge.

**Actual three-state groups.** Verify the multiplicity-six triples are pairwise disjoint; each is its actual data-bit onehot group. Give its three observed bit labels arbitrary initial category indices (no ordinal order is presumed). The other logical rows, after their multiplicity is verified, can be deduplicated for exact equations, retaining their original payload provenance. State groups are thereby acquired from actual physical evidence. The arbitrary category naming need not agree with the original source s order.

**Actual forced values.** Mechanically search the residual logical triples for every four distinct variables p,f,g,h having the three force patterns from Section 1 (with p common); this is a finite polynomial row/pair-pattern check. Every such pattern proves its actual p=1,f=g=h=0, even if the surrounding formula contains other constraints. On the present family all original force gadgets are found. Verify consistency of deductions. The construction has exact global uniform-state words for each of the three categories, so no genuine data category or its complement is forced. Each interaction slack has both values among ordinal assignments (first slack selected when tail is 0, head>0; second when tail<2, head is 2), so a coincident actual force pattern cannot force such a bit either. Thus the parser on this family acquires the intended force constants and does not accidentally erode any remaining genuine state. One may directly verify no tag bit was fixed. Check every fully forced logical row indeed sums to one.

**Actual complement readouts.** After force substitution, all original complement rows have two nonconstant bits and a forced-zero third bit. Verify their exact two-bit complement relation and that one bit belongs to an actual data category and the other is not a tag bit. Associate the non-tag bit with the signed complement of that category. In this family the required complement copies are distinct with the indicated unique defining row. Reject/decline a nonmatching residual type. Retain actual readout maps, not independent new Boolean variables. The tag rows are kept as the exact onehot state domains.

**Actual private binary slack factors.** Every other residual row is a proper nonconstant triple with two literals understood as actual category indicators or their already proved complements, belonging to two distinct tag groups, and one fresh other logical bit. Verify the latter is neither a tag, a fixed bit, nor a complement and occurs in exactly this one residual logical source row (after logical deduplication). Multiple actual copies are not multiple distinct constraints; their original physical provenance is retained for final verification. Such a row is feasible exactly for the actual pair of categories where its two understood bits sum at most 1, with its slack uniquely given by 1 minus the sum. For every pair of groups, intersect the allowed sets of every actual row of this kind between them; there are at most nine state pairs to inspect. This gives the exact pairwise hard response table, with actual slack backfill. Verify every original logical bit has been classified as a category, a fixed value, an associated complement or such a private slack. No unhandled logical row can be dropped. All these checks succeed on the constructed family.

Thus the parser has mechanically acquired the actual domain-onehot groups and pairwise response factors, from raw rows alone; it has not used the planted source ordinal order, a source variable map, a witness, or known graph labels. Up to arbitrary category renamings and group indexing the pair factors are exactly (2), as proved by the source row equations, but the parser only computes their actual tables. Apply the companion ternary hard-Monge recognition theorem (parity comparison graph, safe reductions and 2SAT) to those actual tables. A compatible order exists (the source order), so the recognized model is solved by the exact threshold/mincut backend. This does not require the actual region graph to have low width.

Every output label assignment backfills all actual material bits as follows: data onehot values, all proved constants and complement values, the private slack in each actual associated row, the full class clone bit, and the private pair of every actual cloud. Check all N actual original rows and total selected count N/3. Since all prior maps were exact, no source/physical relaxation gap occurs. Conversely every original physical exact word corresponds to a feasible label assignment by these exact implications. Short-cycle raw parsing is a deliberately built-in property of this structured family. This does not assert universal blind recognition of such charts in arbitrary exact-one inventories.

### 3.1. Optional exact physical linear objective

The chart also preserves minimum cost for arbitrary additive rational weights on the actual physical material bits among physical exact words. Each logical bit class has all clones equal; sum their individual weights as its unary bit cost. Each private cloud pair has two independent choices only when its terminal bit is 0; minimize its actual private pair cost locally (choose the less expensive member) then, or both zero when terminal bit is 1. This gives an exact unary cost of that logical bit and an actual minimizing hidden cloud witness. All force constants contribute constants, all data and complement bits give state-unary costs. In an edge slack row its slack equals 1−p−q on the actual allowed pair support, so its additive weight also splits into a constant and two unary flag costs on the endpoint states. Consequently the entire minimum physical linear cost reduces exactly to state-unary costs plus the actual hard pair tables. Negative weights are allowed, including for independent cloud choices. The acquired chain mincut solves this exact cost and backfills minimizing hidden states. More general finite pair costs on the actual state factors are handled if the companion gauge recognition succeeds.

In the fixed physical controls below we specifically test actual unary weights on one actual tag-class representative of each category, not an exhaustive test of arbitrary signed cloud weights. The full arbitrary additive-weight statement here follows from the proved independent minimization and slack identities.

## 4. Growing graph regime with linear balanced-cut obstruction

Let the bipartite source graph have n vertices on each shore (m=2n). We can take an infinite family of connected simple such graphs of maximum degree at most six with the following balanced-cut property:

    Every vertex cut S with m/3 ≤ |S| ≤ 2m/3
    has at least δ n/4 distinct crossing edges, δ=1/100.     (6)

Here is an elementary existence proof, with no algorithmic assumption about finding an expander. On two fixed shores of size n take four independent uniform permutation matchings, treating duplicates first as multiplicities. For a fixed balanced S, let ℓ and r be its shore counts. For a matching the crossing count is the size of the symmetric difference between the image of S∩A (uniform ℓ-subset of B) and S∩B. If this count is less than δn then |ℓ−r|≤δn and by balance ℓ lies between n/3−δn/2 and 2n/3+δn/2, hence between n/4 and3n/4. The number of possible images of symmetric difference at most δn from S∩B is at most sum_{j≤δn} binom(n,j), irrespective of the required size. The probability is therefore at most

    sum_{j≤δ n} binom(n,j) / binom(n,ℓ)
      ≤ (n+1)^2 exp(n[H(δ)−H(ℓ/n)]),

with H binary entropy in natural logarithms. For completeness these elementary binomial bounds follow from the binomial distribution at parameter j/n: binom(n,j)≤exp(n H(j/n)), and for the mode at j=ℓ of parameter ℓ/n, binom(n,ℓ)≥exp(nH(ℓ/n))/(n+1). Entropy is increasing up to 1/2. Here H(1/4)−H(1/100)>0.50, so the probability is at most exp(−0.45n) for all sufficiently large n. If |ℓ−r|>δn, the small-crossing event is impossible.

If the total crossing multiplicity across the four matchings is less than δn, each independent matching has crossing count less than δn. The probability for this fixed cut is at most exp(−1.8n). Union bound over all at most 2^{2n}=exp(2n log 2) vertex subsets, where 2 log 2<1.8, gives positive probability that every balanced cut has crossing multiplicity at least δn. Collapse duplicate matching edges into one distinct edge, reducing crossing count by at most factor four. Add any fixed alternating Hamiltonian cycle to make the graph connected (and still simple after collapsing); the maximum degree is at most 4+2=6, and no crossing edges are lost. This proves existence of the stated actual finite graphs for arbitrarily large n. We do not claim a deterministic expander-generation algorithm or that every sampled instance has this property; a chosen graph can be verified independently if needed. For the actual cubic construction on these graphs, N=21(7m+2e)=Θ(n), specifically e≤6n and N≤546n, so linear in the count of semantic vertices.

For any cut satisfying (6), the crossing edges contain an induced matching of size Ω(n) in the **full** graph (not merely among the crossing-edge graph). Take an edge greedily, discard all crossing edges incident to a neighbor of either endpoint (including the selected edge). Every incompatible crossing edge that would share or be adjacent to one endpoint is discarded. There are at most 2D^2 such crossing edges for maximum degree D≤6. The remaining selected edges therefore have disjoint endpoints and no additional edge between endpoints of different selections. Thus there is a matching K of size at least δn/(8D^2) up to integer rounding, and at least half its edges have any one of the two cut orientations (tail inside and head outside, or vice versa).

The actual state interaction graph G has treewidth Ω(n) under (6). To see this, a tree decomposition of width w gives a separator bag of size ≤w+1 whose removal separates into components of size at most m/2, by the weighted tree centroid argument. If that bag itself has size ≥m/6, it is already linear. Otherwise the remaining size is >5m/6; either one component has size between m/3 and m/2 or all components are smaller than m/3 and accumulating them first reaches size m/3 with total <2m/3. That union of components is balanced and every crossing edge leaves through the separator bag, at most D|bag|. Equation (6) now forces |bag|≥δn/(4D). Thus this exact ordinal response chart need not have small bag width. Its actual hard crossing adjacency matrix has a k×k identity submatrix from each same-orientation induced matching of k edges, giving Ω(n) algebraic crossing adjacency rank over any field. These are graph measures distinct from the actual affine-syndrome rank proved next.

## 5. Exponential actual exterior compatibility profiles at every balanced state-region cut

Fix one such cut S/O of actual state vertices. Choose a same-orientation induced crossing matching K of k=Ω(n) edges, as in Section 4. Actual compatibility of inside label assignments with outside label assignments is according to the original ordinal edge constraints, with private slack backfill exactly as in Section 3.

Case 1: the selected matching tails a are inside S and heads b are outside. Set every inside A-tail to state 0, every inside B-head to state 2, except the tails of any chosen subset T⊆K set to state 2. This word of the inside regions satisfies every internal ordinal constraint. Extend it by taking every outside A-tail=0 and every outside B-head=2; this is a true global feasible state assignment. For one selected matching edge j, change only its outside head to 0 to test exterior compatibility. This is compatible with the inside pattern if and only if j∉T: if its inside tail was raised, the actual edge violates the order; otherwise no other raised matched inside tail is adjacent to that tested head, by the induced matching property, and every other tail incident from outside is 0. All other heads remain2. Thus these exterior test words distinguish all 2^k inside patterns by actual compatibility, and each pattern has a total actual feasible extension and physical backfill.

Case 2: the selected matching heads b are inside S and tails a outside. Set inside A=0 and inside B=2 except the chosen subset T of matched heads lowered to0. Extend with outside A=0,B=2. Test one outside matched tail by raising it to2 while all other outside tails stay0. The same induced matching property means precisely the matched inside head can obstruct that test among lowered heads. Compatibility is again equivalent to j∉T. This gives 2^k actual extendible inside profiles in this orientation as well.

Therefore on either side of every balanced region-respecting cut, the explicit exterior-compatibility profile representation (two inside words distinguished if some actual exterior word is compatible with exactly one) has at least 2^{Ω(n)} distinct realized profiles. This is an actual global-extendible profile count, not a union bound over formal port states. A binary tree decomposition with region vertices as leaves always has a balanced cut: choose a deepest node with more than 2m/3 leaves and inspect its children (some child has at least m/3 but at most 2m/3). Thus any explicit region-tree profile enumeration that must represent all such actual compatibility profiles encounters a cut with exponential representation size. The chain-gauge mincut solves the same recovered order factors without enumerating these profiles. An implicit symbolic representation can of course avoid this bound, as the present method does. We do not infer a lower bound against all algorithms.

## 6. Linear actual physical affine cut rank and exponentially many realized syndromes

Partition the final actual physical materials into m state-owned regions as follows, solely for the representation comparison. Assign all data, force and complement logical bits of a vertex to that vertex. Assign both private slack logical bits of each oriented edge a→b to its **tail a**. Assign every occurrence clone of a logical bit, and every fresh internal pair of its equality clouds, to the same owner as that logical bit. This is a complete actual material partition; its groups can also be reconstructed from the verified source parser and an ownership convention once the ordinal orientation is given (existentially sufficient for this control). No cut mixes individual clones of a logical group in this comparison. Since the source graph has bounded degree, the group size is bounded by a constant (total logical occurrences involving the owner are O(1), and each is expanded by a fixed factor). This section concerns cuts respecting these actual groups, not arbitrary material partitions.

Let A_phys be the actual N×N material-incidence matrix (over F_2) of the constructed positive triple rows. Every exact word x satisfies A_phys x=1 even over the integers, hence also over F_2. For a balanced region cut S/O let U,V be the associated disjoint physical material sets; V is the complement of U. Use any induced crossing matching K of k=Ω(n) as above (a same-orientation subset is not needed for this section).

Start from the actual physical backfill x^0 of the uniform state word with all A and B states 0. Use the deterministic cloud choices. For each edge e_j=a_j→b_j of K, define another ordinal word by changing only **its distinct head b_j** to state 1, leaving all A states 0 and other B states 0. This is true feasible because every A state0 is at most every B state0/1. The changes at all the different selected heads are mutually independent: every subset can be changed simultaneously and remains ordinal feasible. Backfill each exactly to an actual physical word.

In the first actual edge row (v_{a_j,0},u_{b_j,0},t_{e_j,1}), the tail complement v_{a_j,0} stays0. The head u_{b_j,0} goes from1 to0, and the unique first slack changes from0 to1. Their actual occurrence clones therefore flip at this specified payload row, and lie in opposite sides of the physical cut (head and tail respectively). Choose one actual physical payload copy of that row as a designated row coordinate r_j. No changes of other selected heads affect that designated row, since its endpoints and associated slack belong to that particular edge and tail states are unchanged. Other actual physical rows, including equality-cloud rows, remain correctly exact by actual backfill; all cloud internal bits stay within their own assigned material region.

The homogeneous physical direction d^j=x^j+x^0 is in ker_{F_2} A_phys, since both words are exact feasible. Split it into supported directions d_U^j,d_V^j. Then

    A_U d_U^j = A_V d_V^j ∈ im A_U ∩ im A_V,               (7)

where A_U,A_V are the actual full-incidence column restrictions. On the designated row coordinates (r_1,...,r_k), this shared syndrome vector has value 1 at j and 0 at every other coordinate, since exactly one of the two changed row terms lies on either side. The k actual shared syndrome vectors are thus linearly independent. In particular

    dim(im A_U ∩ im A_V) ≥ k = Ω(n) = Ω(N)                 (8)

for the bounded-degree growing family. Choosing an independent full equation row basis instead of all physical rows does not reduce this intersection dimension: the map from valid full row contributions to their independent row-coordinate restrictions is an isomorphism of the image spaces, since the other rows are fixed linear combinations of those coordinates. Thus (8) is a statement about actual affine cut rank, not merely redundant row counts.

There is also a stronger realized-state assertion. For every subset of heads, the true full physical backfill described above yields its actual partial syndrome A_U x_U. Its restriction to the designated coordinates differs from the baseline syndrome vector by exactly that subset indicator (each row changes its cross-side contribution iff its own head is changed). Hence 2^k distinct partial syndromes are genuinely realized by globally exact feasible physical words at the same cut. No inference from formal linear span to Boolean attainability is needed. Thus any explicit target-conditioned syndrome-state representation retaining all these actual realized partial values has exponential representation size at every balanced region-respecting cut. This holds despite all exact words being legal-size N/3 and the actual parser/gauge/mincut exact backend being polynomial. It is a strict method separation within this constructed short-girth family, not a statement about every affine DP, arbitrary physical cuts mixing clones, or lower bounds on all solvers.

## 7. Strict actual negative chart control

Keep exactly the same tag, force, complement and occurrence-cloud mechanism. For an edge a--b replace the two ordinal slack rows by three actual rows

    (u_{a,0},u_{b,0},t_0),
    (u_{a,1},u_{b,1},t_1),
    (u_{a,2},u_{b,2},t_2),

each with its own actual private slack. The blind parser in Section 3 recognizes each actual row and gives exactly the proper three-state disequality support s_a≠s_b. On a single edge this model has six feasible state assignments, all backfill to actual positive cubic exact words, but the pair support admits no independent total chain orders making it sublattice (the finite exhaustive control verifies all 36). Hence the chain-order recognition correctly fails on this actual B2-like model, not because of malformed physical data or absent feasible words. The scope of the exact chain-order theorem is genuine. This negative does not show hardness of that tiny carrier or of any general solver.

The negative model has M=7m+3e in place of (3); the same occurrence compiler gives N=21M exactly.

## 8. Fixed physical controls and independent verification

Frozen dependencies:
- b4-actual-cubic-ordinal-chain-carrier-control-20261228-replay.js
- b4-actual-cubic-ordinal-chain-carrier-control-20261228-result.json
and the companion ternary hard-Monge gauge proof and its exhaustive local/global replay.

The physical replay independently builds the actual positive logical rows, applies the occurrence compiler, and deterministically shuffles row order and material IDs at fixed seed hexadecimal b9c4295d. Its blind parser receives **only** final actual row triples and N. It counts every physical degree, verifies every actual triple is proper and distinct, detects exactly the repeated-pair clouds, unions actual terminals, deduplicates logical rows by recorded actual multiplicities, detects force triangles, complement readouts and true private slack rows, and verifies all remaining logical coordinates are accounted for. It forms true category pair tables. Independent compiler source identity maps are used only afterward by the test oracle to compare the recovered tags/tables and balance-cut ownership semantics (not by the parser or optimization).

Fixed positive cases are the bipartite alternating cycles with r=2,3,4 vertices on each shore, edges a_i--b_i and a_i--b_{i+1}, r=2 yields the simple 4-cycle. All source ordinal factors are tail A→head B. For each case the test independently enumerates every semantic three-state word, compares exact recovered factor feasibility with original edge order, backfills every feasible word and verifies every original physical row and legal count N/3. It also runs the actual gauge algorithm and mincut on the recovered pair tables (not the planted orders), using fixed unary state weights (actual tag-class representative physical material ID mod7, minus3). The mincut optimum is compared to the direct independent source assignment optimum and its weighted actual material backfill on the same IDs. For balanced region cuts the test acquires a genuine induced crossing matching mechanically (small finite greedy tests), independently varies head states, compares the designated actual physical row partial parity syndromes for all subsets, and tests the exterior-compatibility profile distinctions in both cut directions with actual backfill for every extendible profile. The balanced graph asymptotic expansion argument of Section 4 is analytic; no large-stock expansion experiment is claimed.

Results:

* r=2: N=756,216 actual clouds,32 logical source row occurrences,4 tags; 26 exact semantic words,20412 actual physical row checks from those backfills plus mincut witness. Actual verified optimum −3. Six balanced cuts,12 distinct designated-syndrome entries counted across cuts,24 exterior profile entries across both directions.
* r=3: N=1134,324 clouds,48 logical source row occurrences,6 tags; 129 exact semantic words,147420 actual physical row checks from backfills plus mincut witness. Actual verified optimum −8. Fifty balanced cuts,156 syndrome entries,264 profile entries.
* r=4: N=1512,432 clouds,64 logical source row occurrences,8 tags; 650 exact semantic words,984312 actual physical row checks from backfills plus mincut witness. Actual verified optimum −9. 182 balanced cuts,716 syndrome entries,1080 profile entries.
* Actual disequality negative, one edge: N=357,102 clouds,2 actual tags,6 feasible state words,2142 actual row checks,zero accepted chain gauges across all 36 order pairs. The gauge algorithm reports no gauge, not physical infeasibility.

Thus 238 balanced cuts were checked, with 884 counted realized designated-syndrome entries and 1368 two-sided exterior profile entries; all distinctions and actual backfills passed. These are fixed finite cyclic controls, not the large asymptotic expander-family run. Their small measured induced matching sizes (1 or2) are recorded honestly; the linear lower bound on the separate existence family follows from the expansion/induced-matching proof.

The physical cloud/compiler count and uniqueness were independently reviewed in a quick peer check, as were the local ternary order-pattern and Monge completion lemmas in the companion theorem. All constructions and actual port semantics are explicit; the chain-order solver uses classical threshold mincut after acquiring a real compatible gauge. There is no claim of universally acquired nonlinear chart, general high-girth exact-one solvability, or broader complexity inclusion.
