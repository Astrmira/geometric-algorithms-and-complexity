# Exact finite exclusion of the single all-C octagon in an eight-pair K18

## Result

In the normalized actual arbitrary-signed plane B5 network with t=8 and 18 old sites, suppose m=8 and Q has just one long face, an all-C octagon (the fifth necessary face-count profile from the earlier face-count analysis). This profile is impossible.

The finite certificate extends b5-t8-lowmatching-sieve by retaining the physical role of every matching and S side, every pure-C quadrangle's paired old corners, and the remaining octagon's boundary walk. The final independent search excludes **all 130 initial m=8 support banks**, with 0 survivors and 0 inconclusive. It examines 101,293 partial internal-mate search nodes, 3,974 complete pairings and 17,826 signed clause nodes. It does not assert completeness for any other face-count profile.

Combining this with the previous m=9 all-C-hexagon exclusion, m=10 exact support-bank certificate and no-two-hexagons theorem, the remaining general signed K18 can only have m=8 with precisely one all-C hexagon, in one of the two face-count profiles:

* quadrangles: five pure-C, fourteen one-S/one-M/two-C; long faces: one pentagon with (O=1,M=1,S=2), one pentagon with (O=2,M=1,S=0), one all-C hexagon;
* quadrangles: five pure-C, fifteen one-S/one-M/two-C; long faces: one length-six face with (O=2,M=1,S=1), one all-C hexagon.

We prove neither remaining profile impossible here.

## 1. The exact geometric degrees and face incidences of this profile

The general n<=2t+3X/2 and exact Euler n=3t−4−D−X−b force D=b=0,X=2. Thus Q is connected, all ten unsuppressed old vertices have degree three, there are no added bridges, and total long-face excess is four. For the single all-C octagon and m=t=8, the face count is F=22. Let a,b_1,c_0 count pure-C quadrangles, one-S/one-M quadrangles (type one), and two-S/two-M quadrangles. There are 21 quadrangles. Each of the 16 S darts and 16 M darts occurs on a quadrangle, so

    a+b_1+c_0=21,  b_1+2c_0=16,  2a<=10.

Substitution gives a=5+c_0, whence a=5,c_0=0,b_1=16. Therefore every M and S dart belongs to a type-one quadrangle. The ten old pure-C corners saturate the capacity of at most one per degree-three old. Every unsuppressed old occurs in exactly one pure-C quadrangle, so these five quadrangles pair the ten remaining distinct old sites.

A degree-three old cannot occur twice on the all-C octagon boundary. In a simple triangle-free face walk using only C darts, an immediate reversal would require the turning vertex to have degree one, impossible at a surviving old of degree three or a hidden pole with both its distinct matching edge and its C edge. If an old occurs twice, the octagon splits into two nonbacktracking closed subwalks each of length at least four, hence both length four and genuine simple cycles. At the repeated old vertex the two cycles require four distinct incident edges, for otherwise some edge is shared by the two directed boundary subwalks and occurs with both darts on this same face. An edge with both darts on one face of a connected plane graph is a bridge and cannot be on either simple cycle. This contradicts the old's degree three. Thus each old has exactly one pure-C corner and either two further type-one corners or one type-one and one octagon corner. There is no high old with zero type-one corners. There are exactly four octagon corners of old vertices (each at a distinct old), and sixteen type-one old corners distributed among the ten olds.

We allow the all-C octagon boundary to repeat a hidden pole in the subsequent necessary test. Suppressing the four old corners of this facial walk produces a connected closed four-edge walk on actual hidden poles; in the corresponding multigraph every vertex has even degree. This even-degree and connectedness control is necessary whether or not the original boundary was simple.

## 2. The contracted M+S graph and all possible side assignments

Consider the physical graph of only matching and suppressed-old edges, with all 16 actual poles (no remaining old contacts). Contract each matching edge, obtaining a multigraph Gamma with eight vertices (paid pairs) and eight edges (S old words). An S edge cannot be a loop, since opposite required poles of one pair are infeasible.

Each side of an S edge in the drawing is in a type-one quadrangle. Its one matching side is incident to exactly one endpoint of this S edge. Assign one unit of that S side to the corresponding contracted M pair. Each S edge supplies two such units, and every M pair receives two (one for each of its own face sides). In any connected component of Gamma the unit contributions are internal. Therefore every component has equal edge and vertex counts. Each connected component is unicyclic, including the two-edge parallel cycle case. No isolated paid pair is allowed. In particular every actual paid pair has at least one S-used pole, so the generator need only consider arrangements with no wholly unrepresented pair (free=0).

On a tree edge of such a component, the subtree of k vertices on the side away from the unique cycle has k−1 internal edges. Its demand of 2k units exceeds the internal supply 2(k−1) by two. Thus both units of this tree S edge must be assigned to the child M pair. At the actual child S endpoint, both S darts' sectors use that same matching edge alongside it, so its rotation contains exactly the S dart and M dart, with no room for any other dart. In particular its actual S degree is one; the program safely tests just this degree-one condition. This determines all unit assignments on tree edges.

The residual cycle demand is two units per cycle pair, since every tree edge's units go to its child pair. Along the cycle, let the share of an edge assigned to its forward endpoint be 0,1,2. The demand at each vertex requires those shares to agree around the cycle. Thus exactly three possibilities per component suffice: all cycle edges have one assigned unit at each endpoint (balanced), or the whole cycle is oriented one of two directions with both units of every edge going to its head. In either oriented case every head actual S endpoint must have S degree one by the same physical rotation condition. The replay enumerates all such assignments independently over components and discards only those failing these necessary conditions.

For an S edge joining physical poles p,q, a unit assigned to q means that its type-one face has the two-edge S--M side p--q--bar(q). Its unique old corner must have contacts p and bar(q) (negative). The q unit produces exactly this ordered-or-unordered pair of required actual poles; a p unit similarly produces q and bar(p). Hence each valid unit assignment gives exactly sixteen distinct *corner occurrences*, each with a two-literal requirement. If the same literal pair occurs twice, the two face corners still must occur at distinct old vertices: a degree-three old has a single rotation corner between any given pair of its three distinct contact darts. The program retains occurrence indices, not just distinct requirements.

## 3. Exact necessary support and sign-bank search inherited from the lowmatching certificate

We use the explicit component graph generator, forbidden support bundles, short-distance and square-side matching-pair exclusions, F no-K4 and conditioning-balance tests, and exact pairwise word-disjointness clause branches of b5-t8-lowmatching-sieve. They apply to every normalized signed K18. The only change at the initial bank level is m=8 rather than 8,9,10. This generates 331 connected subcubic support types and 130 complete m=8 support banks. No m=8 bank is removed by the coarse initial packing bound.

At a complete internal pairing, the replay inserts a virtual actual opposite pole for each S-used singleton whose mate is outside S. The requirement of Section 2 is that all eight paid coordinates are occupied; hence there are exactly 16 actual poles, all represented in these eight-coordinate assignments. The sign bank candidate W is the current relaxed set of at most 256 full sign patterns, and R is its ambient complement of the original S word traces. Every actual feasible full bank is a subset of some branch W of the existing exact pairwise-disjointness clauses. For the ten remaining old vertices, actual witnesses must belong to W intersect R and be distinct. All additional tests below are necessary on a superset W for some actual branch; they never claim a relaxed witness establishes physical feasibility.

At every active clause node we additionally require that at least one of the possible sixteen-corner banks from Section 2 passes three necessary controls:

1. Every individual required pair has a nonempty residual candidate trace in W intersect R.
2. Repeated corner occurrences of an identical pair have at least their multiplicity of residual witnesses, as distinct high old sites realize them.
3. To realize sixteen corners on ten olds, six pairs of corner occurrences must be realized together by a single old vertex and four separately. Two occurrences can belong to the same degree-three old only if their pairs of required actual poles together contain exactly three distinct actual poles (they are two different corners sharing one contact), and at least one residual assignment satisfies their union. Make the compatibility graph of the sixteen indexed occurrences with exactly these permitted pairs; its maximum matching must have size at least six. The replay obtains that number by an exact subset recursion choosing the first remaining occurrence and leaving it unmatched or pairing it to any permitted present occurrence. This is only an upper relaxation, not a claim that those matches can all be realized simultaneously.

These controls retain 32 support types in the intermediate relaxed sieve (not needed for the final certificate, but useful diagnostic evidence).

## 4. Complete pure-C partner-block search at each signed-clause leaf

At every completed S-word disjointness clause branch W, the final replay examines the full family of admissible high-old triples consistent with each candidate sixteen-corner occurrence bank from Section 2. Every degree-three old contacts exactly three distinct actual physical poles on distinct pairs. Enumerate all triples of the 16 actual poles, excluding opposite matched poles; retain any with a nonempty residual witness mask B in R intersect W. Each triple has exactly three unordered pairs of its contact poles. Choose one to be its pure-C corner. For the other two, assign either one or two indexed type-one occurrences with that pair of required poles. If just one is assigned, the unused third angle is recorded as an octagon contact pair. All possible choices are enumerated; if neither pair matches a type-one occurrence then that option is impossible by Section 1. No triple is pigeonholed to one arbitrary choice.

Group options by their chosen pure-C pair. For each such pair, form every unordered pair of options having distinct triples and disjoint occurrence assignments. These are candidate pure-C partner blocks. In the real Q they share the two boundary hidden poles of their quadrangle. The two other (third) requirements must be incompatible in the actual sign bank: if those two were compatible, every pair among the union of required signs would be compatible (they share the first two, each individual word is feasible), hence the entire two-word union would be jointly feasible by the exact implication/majority closure. That would intersect their traces, contradiction. Accordingly each block imposes the binary prohibition forbidding simultaneous negative requirements of those two third poles. On the candidate superset W, apply that prohibition as a BigInt mask. If this destroys an S trace, leaves fewer than ten residual assignments, or prevents either block triple from having a private witness relative to its partner, that block cannot occur.

A necessary completed selection comprises five pure-C blocks, ten distinct triples, and all sixteen indexed type-one occurrences covered exactly once. Each selected triple uses exactly one chosen pure-C corner and one or two assigned type-one corners, so the four unassigned corners of the ten triples must be exactly the octagon old-corner sequence. We test the necessary closed connected walk condition of Section 1 on its four contact pairs.

For selected words, a private witness means a residual candidate sign pattern satisfying its triple and none of the other selected triples. The true bank, in any feasible network, supplies such a witness for each actual old word because their entire traces are pairwise disjoint; it also satisfies all selected partner third-sign prohibitions and all earlier selected S-word prohibitions. At any partial block selection, require every selected word to retain a nonempty private witness under the current candidate W restricted by the selected partner prohibitions. This cannot reject an actual physical solution: its original witnesses remain inside the candidate superset. Each private witness, if it exists, is automatically distinct from the private witness of every other selected word. We also reapply each S trace nonemptiness, the ten-residual-witness cardinality, and the no-F-K4 / sign-balance necessary conditions to the restricted candidate bank. They are monotone rejection tests for any subset containing the actual bank.

The exact recursive search chooses an uncovered corner occurrence with the fewest candidate blocks that cover it and do not conflict with already used occurrences, triples, or the four-octagon-corner budget. It branches on each such block, updating the selected triples, occurrence mask, selected octagon pairs, and restricted W. If the remaining number of occurrences cannot be covered by the remaining blocks (two through four occurrences per block), or the remaining blocks cannot supply the four total octagon corners, that branch rejects. The search stops only when a completed set of five blocks covers everything and four octagon pairs form a connected even-degree multigraph, or all branches reject. A physical feasible realization would yield a valid completed block selection at each step and could not be eliminated by these restrictions. We do not impose an unsigned embedding as if it were sufficient; the tested conditions are merely necessary for the actual graph.

The finite branch limit is explicitly handled: if the block recursion exceeds one million nodes for an option, set the shared limited flag and mark that outer support bank inconclusive rather than excluded. Likewise the inherited pair and clause limits are explicit. For the reported complete run all limits remained nonbinding; zero inconclusive results. The replay's final assertions require both zero inconclusive and zero surviving banks.

## 5. Replay

Run the companion standalone JavaScript directly under Node. It generates all support components, banks, mate placements, signed assignment clause branches, and all necessary corner/partner block selections from scratch. It uses exact small integer masks and BigInt full-state masks, no external solver, no floating-point predicates except ordinary integer-count divisions or timings, and no external data files. The output is

    connected support types 331
    initial support banks 130, all m=8
    coarse excluded 0, remaining 130
    final survived 0, excluded 130, inconclusive 0
    partial mate nodes 101293
    complete mate leaves 3974
    signed clause nodes 17826

The independent V8 run used exactly the same script body and yielded these counts. The companion source additionally explicitly asserts no surviving support bank (which the reported run already verified). Its exclusions concern only the single all-C octagon face-count profile proved to entail Sections 1–2. It is not a new general sign-bank algorithm or a physical realization characterization. The two one-all-C-hexagon m=8 profiles remain open.
