# Positive planar matching signatures do not characterize no-self circular B5

## 1. Statement and exact scope

The six-old circular graph H with U={1,3,5} independent, V={0,2,4} a clique, and every U–V edge demanded, is not realizable as an ordinary exact B5 physical signed-comparison network. Nevertheless there is an actual plane undirected matching network F with positive unit edge weights, a distinguished perfect matching on its hidden vertices, and those six old vertices on the disk boundary, such that simultaneously:

* its entire boundary matching signature support is the greatest graph-theoretic family M(H)={even S : H[S] has an ordinary perfect matching}, exactly 26 of all 32 even subsets, including the empty set;
* every non-diagonal old literal reach is precisely H, in both complementary orientations; no forbidden distinct-old reach is introduced;
* it has self-conflicts, hence is NOT a valid B5 witness;
* its normalized ordinary matching signature is a Pfaffian spinor with strictly positive coordinates for all M(H) and zero elsewhere, and induces a single numerically compatible totally nonnegative Grassmannian chart on every independent cut of H.

In particular no necessary condition on signatures proved to hold for **every positive plane ordinary matching graph** can, by itself, exclude this H through lack of such a signature with support M(H). This applies to arbitrary-degree ordinary matching-signature identities/positivity, not only a finite number of low-degree tests. It does not claim that all possible properties of the numeric signature that are specific to the smaller no-self subclass are powerless. H is of course recoverable from the pair support. The distinction is between an unrestricted planar matching graph and the required no-self planar signed network, not between algebraic analysis and geometry in general.

The prior all-denominator two-state counterexample is the same H: all rational fractional two-state noncrossing exchanges and all ordinary matching cube exchanges already held. This new result separates even a common actual, positive ordinary matching-signature representation from genuine B5, not merely independent positive representations for each pair of states or independent cut.

## 2. Why ordinary B5 is impossible

The old boundary order is 0,1,2,3,4,5. Use the earlier proved alternating-independent-bank theorem (the arbitrary-order complete bipartite run theorem, as strengthened to require only the upstream side independent). For the alternating full 3×3 U×V bank, a true no-self witness forces a single productive physical SCC mate-orbit with one literal SCC state accessible from all U sources and reaching all V sinks. Take a connected physical union of U-to-factor prefixes and an internal connected tree of the factor. No productive V-to-V path can meet this union: at a shared paid pair, if its direction uses the same state as the prefix, the starting V can reach the factor and then its own old-negative sink; if opposite, reverse-complement that V-to-V path and the other V self follows. Meetings inside the SCC have the same argument by state reachability. A comparison edge shared before a vertex also shares a paid endpoint, since no old-old wire or old transit is allowed. On the other hand the three U labels separate the three V labels into distinct boundary gaps. For any two V labels, two U labels separate them in the cyclic order, so their physical V-to-V connecting path must meet the connected U-prefix union by Jordan separation. This contradiction applies to arbitrary paid budget and arbitrary physical layout. It is not a result merely about the chosen straight chord construction.

## 3. Actual ordinary positive graph

Take the following 12 demanded strands, indexed in order starting at zero:
  01,02,03,04,05,12,14,23,24,25,34,45.
Six alternating crossing pairs (indexed in the next order) are
  (1,6),(2,6),(2,8),(2,9),(3,9),(6,9).
Their order along each strand directed from its lesser endpoint to greater is
  [],[0],[1,3,2],[4],[],[],[0,1,5],[],[2],[3,5,4],[],[].
The crossing signs are first chosen as (0,1,0,0,0,1), where 0 means the two reference traversals select the same literal sheet and 1 means opposite sheets. The supplied actual rotation certifies this crossing order (no metric stretchability assumption is needed). One actual paid pair at every crossing and an independent relay pair on each of six uncrossed demand strands produces 12 hidden matching pairs and 30 comparison wires.

For full reproducibility the native source explicitly constructs actual comparison connections and actual pole rotations. Equivalently the first graph is frozen directly in native-summary.json as comparisonRecords and rotation. Each comparison [a,s,b,t] connects the selected literal pole of each endpoint; old endpoints have their single physical terminal position. For every hidden vertex pair p^0,p^1 the edge between these two poles is the distinguished matching. The artificial boundary ring is only used to check actual plane embedding; those ring edges are NEVER comparisons or matching edges. Each actual vertex rotation is reciprocal, the 108 oriented darts yield 20 faces, connected embedding has Euler characteristic 2, and the designated 12-dart boundary ring is a face. Therefore this is a sphere embedding with that face as exterior, hence a disk embedding with the six required old terminals in given order. It has no old-old comparison.

Independent literal BFS (a comparison u–v gives arcs u→bar v and v→bar u; old negative sinks have no outgoing arcs) learns exactly the 24 demanded ordered distinct-old pairs. It also learns precisely self at 0 and 4. Explicit short self paths, using hidden pairs numbered from 6, are
  o0 → h6:0 → h7:1 → z0,
  o4 → h10:1 → h11:0 → z4.
The existence of either suffices to violate B5. Neither is interpreted as an ordinary boundary perfect matching on one old vertex, because that vertex is only present once.

## 4. Exact ordinary matching signature of this same physical graph

Give every physical comparison edge and every distinguished matching edge weight 1. Let Z(S) be the number of perfect matchings of the graph induced by all 24 hidden poles plus exactly the boundary terminals labelled by S. This is the ordinary boundary inclusion signature; matching on hidden vertices alone exists (the distinguished matching).

An exact integer recurrence computes it without any use of literal BFS:
  F(empty)=1;
  F(T)=sum_{v in T adjacent to u} F(T minus {u,v})
for any fixed u in nonempty T (choose minimum available degree for speed). Distinct old negative formal names and the artificial ring do not enter this count. The graph has only 30 actual counted vertices. The native record contains every comparison, actual matched pair, rotation, all 32 counts, and 530 distinct recurrence states for this first graph. The result in mask order (bit i for old i) is:
  mask:count
  0:2, 3:3, 5:3, 6:5, 9:1, 10:0, 12:5, 15:10,
  17:5, 18:1, 20:4, 23:17, 24:3, 27:4, 29:15, 30:10,
  33:5, 34:0, 36:1, 39:14, 40:0, 43:0, 45:12, 46:0,
  48:3, 51:7, 53:12, 54:7, 57:9, 58:0, 60:9, 63:42.
Odd cardinality signatures are zero by parity. The six zero even masks are 10,34,40,43,46,58; precisely those even sets with more U than V labels. For this complete split H, the condition |S∩U|≤|S∩V| characterizes PM existence on even S: match each U to a distinct V, and pair the remaining (even number of) V in the clique. Therefore ordinary signature support is exactly M(H).

There is also a useful structural explanation for why positive ordinary matching support can fail to expose self. The symmetric difference between a hidden-only perfect matching M0 and an actual PM on hidden+S consists of alternating cycles and simple disjoint alternating paths with endpoints in S. Each endpoint pair is a distinct-old literal reach. Thus if the offdiagonal literal support of a graph is H, every ordinary PM boundary subset is in M(H), even if H has impossible self behavior. The ordinary pair of perfect matchings cannot use one old vertex twice; it does not certify absence of the closed alternating old-to-self walk. The displayed table verifies the converse saturation for this particular graph.

In fact all eight choices with free bits at crossing indices 0,2,4 and fixed bits 1,0,1 at indices 1,3,5 produce true positive ordinary matching graphs with the same full support and offdiagonal H. Each has at least two self-conflicting V labels. Eight actual rotations and exact ordinary signatures are independently replayed, with 864 darts and 4,325 integer matching recursion states in total. This is extra confirmation, not needed for the main existential conclusion.

## 5. A single exact Pfaffian-compatible independent-cut atlas

Write g(S)=Z(S)/Z(empty), and let Y be the skew matrix with Y_ab=g({a,b}) for a<b and the negative transpose below diagonal. Direct exact replay verifies all 31 nonempty even principal identities Pf Y[S]=g(S); equivalently use the integer upper entries Z({a,b}) and check Pf of the principal submatrix equals Z(S) Z(empty)^(|S|/2−1). Thus this is a single actual positive signature, not merely an independently fitted matrix. It also exemplifies ordinary planar matchgate Pfaffian identities (standard; see Cai–Gorenstein, Matchgates Revisited, Theory of Computing 10 (2014), https://theoryofcomputing.org/articles/v010a007/). No claim that signed/complex-weight general inverse matchgate constructions are nonnegative is needed; we explicitly construct the all-positive graph.

For any old independent set A, sorted in boundary order, build an |A|×6 matrix X_A whose columns in A form the identity basis. For b not in A let its row a entry be
  (-1)^(# of A strictly between a and b in the chosen linear cut) * y_ab,
where y_ab=Y_min(a,b),max(a,b) is the nonnegative symmetric magnitude. For any equally sized old set J, with R=A minus J and T=J minus A, one has the general exact termwise identity
  det X_A[:,J] = Pf Y[R union T].
Indeed the Pf expansion pairs each member of R to a distinct member of T because all R–R entries vanish (|R|=|T|); no T–T pairing can occur. Compare the determinant term for this same bijection f:R→T, with unchanged A∩J columns fixed. The sign contribution involving a fixed unchanged row c and a moving row a is an inversion precisely if c lies strictly between a and f(a); this contribution cancels the corresponding column sign factor. For two moving rows a<a', writing b=f(a), b'=f(a'), their residual sign parity is
 [b>b'] xor [a' between a,b] xor [a between a',b'].
Since a<a', the last indicator is [b'<a], so the first and last sum to [b' between a,b]. This is exactly the parity that the two matching chords alternate. Thus term signs equal those of the Pf expansion, proving the identity including zeros. The statement is independent of the given six-label example.

Consequently all maximal minors of all the charts X_A are nonnegative for this same Y. The positive supports are exactly the ordinary independent-cut matching bases A△S; explicitly A⊆U gives a uniform rank-|A| matroid on A∪V with the other U labels loops, A a singleton in V gives the full rank-one uniform matroid, and A empty gives the rank-zero chart. There are 11 independent sets including empty, 102 total maximal minors, 81 positive and 21 zero, checked using the scaling Z(empty) in basis columns and integer Z({a,b}) entries in the other columns. For rank r≥1 each scaled determinant equals Z(S)Z(empty)^(r−1). All eight physical graphs pass. This demonstrates that even **numeric simultaneous** independent-cut positivity, rather than only the existence of unrelated positroid charts, can coexist with true geometric infeasibility.

For a simpler separate explicit spinor, set y_ab=2 for adjacent circular U–V pairs, =1 for all other H edges (including diametric U–V and V–V), =0 within U. Its 26 positive even principal Pf values are as follows: the 12 pair coordinates have values 1 or 2, the 12 positive 4-set coordinates have values 3 or 6, the full six-Pf is 27 and the empty Pf is 1. The six absent masks are again precisely 10,34,40,43,46,58. This auxiliary integer matrix is not asserted to be the same physical graph's normalized response. Both examples have the exact cut identity just proved.

## 6. Weighted two-color overlay positivity and exact checks

The positive physical graph automatically satisfies any ordinary matching-signature identity/inequality valid for all positive planar matching graphs. In particular it satisfies the following joint weighted two-color noncrossing condition, which is stronger than individually testing two-state support exchange. This is the path-overlay mechanism underlying planar double-dimer / Temperley–Lieb Pfaffinant positivity; compare Lam–Pylyavskyy, Temperley-Lieb pfaffinants and Schur Q-positivity conjectures, https://arxiv.org/abs/math/0612842 (2008). Here we state the specific signed endpoint-parity cone and its elementary direct proof rather than claim priority for the general overlay principle.

Fix disjoint old subsets C,D with |D| even. For all subsets A⊆D of parity |C|, form the products
  Z(C∪A) Z(C∪(D minus A)).
They admit a simultaneous nonnegative sum over noncrossing perfect pairings π of D with one parity bit on each paired endpoint relation, denoting whether its two endpoints have same or opposite color. Namely each column (π,bits) is the 0-1 vector of all A whose endpoint assignments meet the bits. There exist common nonnegative coefficients for these columns, independent of A. To prove it, superpose two ordinary matchings for the two factors of the product. The resulting uncolored multiset has degree 2 at hidden vertices and all vertices in C, degree 1 at vertices in D, degree 0 at the unused old vertices. Its components are even alternating cycles (doubled edges included) and mutually disjoint simple paths connecting D in a noncrossing pairing. Components touching a common old vertex in degree 2 remain disjoint from the other components, so Jordan noncrossing still holds. Each path length determines whether its endpoint colors must agree (odd length) or differ (even length). Whenever A satisfies these bits, the path has a unique alternating coloring with those endpoint colors, and the cycles have a number of valid alternating colorings independent of A (doubled identical edges contribute their actual count without a spurious factor). All such colorings have the same product of weights. Group uncolored multisets by their pairing and bits to obtain the coefficients. This is valid for any nonnegative plane matching graph.

The native replay additionally verifies the resulting cone directly by exact rational elimination for every one of the 301 disjoint (C,D) profiles with nonempty even D on six labels, using one representative of A/complement. The finite rows number 496; 90 profiles have all-zero products. Across them there are 500 candidate columns (Catalan noncrossing pairings with parity bits), of which 290 avoid every zero row. For a nonnegative linear solution it suffices to enumerate linearly independent active column sets: if positive coefficients linearly dependent, vary in a dependence until a coefficient vanishes, iterating. Solve each basis by exact rational row reduction and nonnegative coefficient check, then independently substitute. All 301 profiles pass for each of the eight actual signatures and also the separate simpler integer spinor. D empty profiles are trivial nonnegative squares. All found positive coefficients are integers for these unnormalized integer signatures. For the whole D=all6,C=empty profile the only five permitted nonzero columns have same-color endpoints on each of the five noncrossing pairings
  01|23|45; 01|25|34; 03|12|45; 05|12|34; 05|14|23.
The common coefficients for the first actual graph are 23,4,7,38,12, giving the full 16 complement-pair product table (including Z(empty)Z(all)=84). For the simple integer spinor they are 9,3,3,9,3. Thus even this complete weighted second-degree cone does not separate the impossible no-self H from positive ordinary matching signatures; in fact the first graph certifies every such ordinary-network necessary condition at any degree, by actual realization.

## 7. The precise frontier

This is a definitive model separation, not a proof or refutation of the distinct earlier conjecture about nonnegative Pfaffians of the **actual no-self signed Schur-resolvent**. The ordinary positive matching partition function and the literal-walk Schur response need not coincide. It is also not an assertion that a new no-self-sensitive polynomial invariant cannot exist. A successful inverse-geometric criterion must use data or inequalities that are genuinely special to the no-self subclass, such as the fractional singleton boundary behavior, actual physical literal response, or simultaneous fractional-state compatibility stronger than two-state data. The ordinary spinor/Pfaffinant positivity of positive plane matching graphs cannot substitute for this additional information.

Ordinary B5 only; no B2/NP/Q2/Q7 work. All proof and replay files frozen for independent root publication.
