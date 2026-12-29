# An exact radius-three complete chirotope-Hamming barrier at the current 13-hole physical H(16,3) stock

**Result.** For the literal 16-point integer stock S in seed.json, there are 209 strict exact-three Euclidean ball traces and precisely 13 safe five-subsets (listed below). For every other 16-point affine-and-spherical general-position physical stock with the same labels, whose 17-row lifted chirotope differs from the seed in at most THREE unordered 5-bases, the number of safe five-subsets is at least 13. The radius counts both affine and in-sphere signs, includes arbitrary joint movement of all point coordinates, and does not assume adjacency paths, radial motion, a fixed pivot or a fixed coordinate chart. It does not exclude a better stock at distance four or more, nor does it solve unrestricted H(16,3).

The computation deliberately relaxes actual geometric realizability to three-term Grassmann–Plücker consistency of uniform sign tables. Every real GP stock satisfies this necessary condition; no abstract sign table is called a genuine geometric stock. The proof is finite and independently reproducible from exact BigInt physical seed coordinates.

## Contact reconstruction and lift

Use 16 fixed original labels 0..15; append an auxiliary north label 16. The homogeneous row for p_i∈R³ is V_i=(1,p_{ix},p_{iy},p_{iz},||p_i||²), and V_16=(0,0,0,0,1). A sorted four-label affine sign A_F is sign(det((1,p)_F)); sorted five-label finite sign Q_K is sign(det(V_K)). These are exactly the 6188 signs of the rank-five chirotope on 17 labels: 4368 finite K and 1820 F+{16}. In particular the latter determinant is A_F, with no extra parity.

For each four-set F and y∉F, the inside membership at the sphere through F is determined by sign(A_F Q_{F∪y}·(-1)^{#{f∈F:f>y}})<0. Call the set of such y the inside list I_F. Enumerate every exact-three mask I_F∪J for J⊂F, |I_F|+|J|=3. This gives exactly the strict ball triple table. To justify completeness: express ball membership using affine score ||p||²−2c·p−b; any nonempty strict trace corresponds to a nonempty open chamber in the four real parameters (c,b). Its closed polyhedron has no lineality because the affine normals (2p,1) span R⁴, so the chamber closure has a vertex. In affine-and-spherical general position exactly four independent boundary contacts define the vertex; all other points have strict signs. Conversely independent normal rows of the four contacts allow any prescribed sign choices on them by small parameter perturbation preserving all the strict noncontact signs. Any nonempty strict sign selection automatically has positive squared radius r²=||c||²+b, since some included point satisfies r²>||p−c||². Thus the enumeration is physically complete.

The exact seed determinant formulas use difference rows relative to the first row. For sphere contacts the fourth difference coordinate can be ||p_i−p_0||² instead of ||p_i||²−||p_0||², by subtracting twice p_0 dotted with the first three difference columns, without changing determinant. All seed signs are nonzero integer determinants. The seed's 13 safe five-sets are:

  0 5 9 10 12
  0 5 10 11 12
  0 8 9 12 15
  0 8 11 12 15
  1 3 4 9 15
  2 3 4 9 13
  2 4 6 7 13
  2 4 6 9 13
  2 4 6 13 14
  2 6 7 13 14
  5 6 10 11 13
  6 10 11 13 14
  8 9 13 14 15

If a final table improves the count, at least one old safe five-set must lose safety. This implies that at least one of the 93 DISTINCT triples contained in the listed 13 five-sets becomes a true trace. We call this a useful new triple. Therefore we need enumerate only sign tables that gain such a triple.

## Necessary sign changes for a useful triple

Fix a target useful triple T and a proposed four-contact F. The required outside list is exactly I_F'=T\F. Of the 12 outside signs, let W be labels at which seed I_F and T\F differ. If the affine sign A_F is unchanged, the finite basis signs Q_{F∪y} for y∈W are exactly the ones that must flip; the other such Q signs must not change. If A_F flips, every contact-side sign reverses apart from additional Q sign flips. Thus required basis flips are A_F and Q_{F∪y} for y∉W among the 12 outside labels. In either case the four-contact F and these 13 bits exactly determine the requested I_F'. Every real final stock gaining T has a four-contact witness and therefore at least one such specified required set R contained in its full Hamming flip set. Record all candidates with |R|≤3. There are 43,524 candidates with multiplicity over F,T,affine choice: 2,463 requiring one flip, 13,221 requiring two, 27,840 requiring three. No zero-flip target is possible.

## Necessary GP constraints

For every increasing three-set S and distinct four labels a<b<c<d outside S, the three signed products of rank-five minors

  χ(Sab)χ(Scd), −χ(Sac)χ(Sbd), χ(Sad)χ(Sbc)

must contain both signs (+ and −). This follows from the three-term Grassmann–Plücker identity on actual rank-five determinants. Using sorted basis signs contributes a common product of the row permutation signs, because each of the four outer labels passes the common three-set once in each of the products; this common factor has no effect on containing both signs. The 680,680 distinct constraints are indexed by S and the four outside labels. Each uses six 5-bases, no repeats. Every basis occurs in precisely 660 relations: choose its three-set (10 choices) and two outside labels from the 12 outside the basis (66 choices). The exact seed passes every relation.

The following repair argument uses only necessity of these relations and therefore cannot accidentally remove an actual stock.

### Algorithm 1: fixed-witness repair by branch and disjoint packing

For each prescribed T,F above, fix all 13 bits associated with F to their prescribed final values. Initialize a partial flip set by the required flips R; keep every other bit at its seed value for now. Maintain the set of currently invalid GP relations. On changing one basis sign, only its 660 associated relations can change status; the input seed has none invalid.

If there is an invalid relation, any final sign vector extending the current selected flip set, preserving the fixed bits and satisfying GP must additionally flip at least one of its six variables that has not yet been selected or fixed. If no such available variable exists, reject. Branch over the available variables in one invalid relation. Do NOT turn off a selected flip on a branch: each final sign set has a fixed support, and at every step of the branch extending a putative solution at least one of its remaining flips lies in the violated relation.

For pruning, find greedily any collection of invalid relations whose available-variable sets are pairwise disjoint. Each requires a distinct additional flip; if their count exceeds the remaining budget, no completion in radius 3 exists. This packing need not be maximum; any found disjoint collection is a valid lower bound.

If no relation is invalid, record the current valid support. No useful target has a valid singleton support (also directly checked by the program). Hence a valid leaf reached with radius-three budget has support size at least two, with at most one unused flip. If one remains, enumerate ALL additional legal single flips not already selected. It is safe to drop the witness's fixed-zero condition at this extension step, since it only adds candidates, never excludes actual helpful final tables. The legal single flips can be determined exactly without testing them separately: in a valid GP relation the minority one of the three products has exactly two factors; flipping either alone makes all three products agree. So mark both basis factors of each minority product as forbidden, and allow every basis absent from this union. Check actual resulting trace count by reconstructing the table from the final signs.

The recorded result is 93 targets, 43,524 exact candidate contacts, 43,788 repair-search branches, 15,734 disjoint-packing prunes, 27,904 budget prunes, 14 different terminal-before-expansion GP-valid useful support sets, and 977 distinct final GP-compatible sign tables. These terminal supports (not necessarily inclusion-minimal) comprise six size-two and eight size-three supports; the counts need not be interpreted as numbers of real adjacent sign cells. No final table has fewer than 13 safe five-sets. This program additionally tests physical seed contact table by exact determinants.

### Algorithm 2: independent final-set relaxation and direct violated-relation intersection

This version deliberately drops the fixed-zero restrictions and deduplicates only required support sets R (not T,F). The resulting search may include final tables with no useful new triple, but still includes every physically possible improvement. For each unique R of size≤3, form the sign vector by flipping its elements, and independently recompute all relations incident to R from the literal seed signs. Untouched relations remain true. For any invalid relation all eventual extending solutions must toggle another basis of that relation. With two remaining flips, branch on the six basis variables of a single invalid relation excluding selected ones. With one remaining, it must belong to the intersection of the basis sets of EVERY invalid relation, excluding selected ones. With no remaining flips reject unless there are no invalid relations. On a valid partial support record the complete sign table; if one extra bit remains, test all legal singleton extensions by the exact minority-product rule. Again no required singleton is valid.

Deduplicating both required supports and visited partial supports across every witness gives 32,565 distinct required support sets (1,467 single, 10,015 double, 21,083 triple). It examines 39,031 partial supports and 61,131,000 literal relation sign tests. There are 5,557 different GP-valid final tables in this relaxed enumeration, of which 977 actually gain an old-hole triple. The full useful list agrees exactly (same set of support indices, same triple count and safe-five count for every row) with Algorithm 1, not merely in its minimum. Neither the relaxed 5,557 nor the useful 977 contains an improvement.

The useful table histogram, keyed by number of safe five-subsets, is:

 13:135; 14:139; 15:281; 16:160; 17:36; 18:24; 19:16; 20:140;
 21:10; 22:12; 23:11; 24:5; 25:4; 26:1; 27:2; 29:1.

These are abstract sign tables satisfying a necessary realizability condition, not claimed true point stocks. The proof covers any possible genuine final stock in the stated radius, independently of which sequence of intervening signs or degenerate crossings occurred, since its final sign vector is included in the complete repair logic. A final table gaining none of the old-hole triples cannot remove an old safe five-set, regardless of any other trace changes. Thus the complete radius-three barrier follows.

## Practical replay

Run node fixed-replay.js seed.json and node direct-replay.js seed.json, each returns a JSON result object with all respective candidate tables. Basis IDs 0..4367 are increasing lexicographic 5-subsets of 0..15, IDs 4368..6187 are lexicographic 4-subsets plus north label 16. Exact coordinates are serialized as decimal strings. Results summaries and the fully matching useful records are saved separately. Both scripts evaluate BigInt seed determinants; no floating geometric decision is used in the theorem. The contact table for abstract rows is just the same necessary reconstruction any physical realization must obey; no converse realization is asserted.

Preliminary gradient targeting of individual sphere events and numerical orders did not improve the seed; this numerical discovery is not needed by the proof. Unconstrained flipping an arbitrary sign can produce dramatic fake gains (e.g. one sign would appear to reduce 13 holes to 3), but it violates GP, making that candidate impossible. The result calls for genuinely multi-event search or more global geometric change rather than assuming useful individual determinant sign flips are attainable.
