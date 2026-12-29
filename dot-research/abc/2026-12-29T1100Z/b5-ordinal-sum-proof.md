# Ordinal-sum decomposition for B5 pure poset clique capacity

## Result

Consider the actual free-placement planar polar network with no old-to-old wires and a hidden sign bank containing both extreme assignments after normalized coordinate flips. Let its comparison poset admit a nonempty ordinal-sum decomposition P=P1⊕...⊕Pk: every coordinate in Pi is required to be at most every coordinate in Pj for i<j. Equivalence classes, if any, stay inside a single block. Let ti count actual paid pairs in block i.

For each block i, let C(Pi) denote the supremum of old-clique sizes over actual physical planar realizations whose hidden implication relation is exactly the restricted block relation, with ti paid pairs and no direct old-old wires. Then

    n <= sum_i C(Pi).

In particular the previously proved 2t bound for Cartesian products of independent threshold chains extends to **all ordinal sums of such products**. The original physical plane embedding may use arbitrary cross-block wires and old contacts, and the proof does not contract or split any hidden poles.

## Proof

Represent hidden sign assignments as zero/one isotone maps, including equality relations. For each i define a fiber Wi by setting all coordinates in blocks earlier than i to zero, all those in blocks later than i to one, and permitting any valid isotone assignment inside Pi.

Every Wi is a subset of the original sign bank W because every cross-block comparison is then tautological: its earlier bit is at most its later bit. Also W=union Wi. Indeed if any block has both a zero and a one, then all earlier blocks are identically zero (because their bits are bounded above by its zero) and all later blocks are identically one (because their bits are bounded below by its one). This puts the assignment in the fiber of that block. Otherwise each nonempty block is constant; the sequence of constants is nondecreasing, so any adjacent block at the zero/one transition, or the first/last block for the all-one/all-zero assignment, gives a valid fiber.

Write Sj for the nonempty positive trace of old terminal j, i.e. the feasible hidden assignments that satisfy all its old-pole contact requirements. A clique gives pairwise disjoint traces. For each i retain precisely those old terminals j for which Sj intersects Wi. Delete all hidden pairs outside Pi and every incident wire; delete all other old terminals and their incident contacts. Keep the original plane embedding of the remaining graph.

The comparison bank of the retained graph on block Pi is exactly its restricted poset bank. The nontrivial direction is that a comparison reachability relation within Pi is not lost by deleting the other blocks. Any path of monotone implications between coordinates in the same block stays in it: a cross-block move increases its block index, and no later move can decrease it because the original ordinal-sum sign bank permits assignments with the earlier bit zero and the later bit one. Thus the restriction of the original implication relation is obtained from the retained internal wires. Equivalence classes also cannot go across blocks, since the fibers separate every pair of ordered blocks.

Each retained old terminal remains feasible, since it intersects Wi. Its contacts on deleted blocks agree with the fixed signs there; omitting them restricts nothing. Its new trace therefore corresponds exactly to Sj intersect Wi, via the bijection between Wi and the internal feasible block bank. These traces are nonempty and pairwise disjoint. The geometric reduction's exact signed-reach/positive-trace incompatibility theorem therefore gives a true old clique in the retained physical planar network, of size n_i <= C(Pi). Every original old trace intersects at least one Wi because the fibers cover W, hence n <= sum_i n_i <= sum_i C(Pi).

For Pi a Cartesian product of independent monotone chains, the proved maximum bound is C(Pi)<=2ti (also valid for singletons). Summing gives n<=2 sum_i ti=2t.

**Scope.** This is an upper-bound closure property, not a claim that optimal block embeddings can always be combined. It establishes the 2t upper bound for arbitrary ordinal sums of threshold-chain products, not every series-parallel poset (product operations on more elaborate blocks remain unresolved) and not the general signed comparison bank.

## Control

The companion JavaScript enumerates all ordered compositions of t<=6, all distinct labeled partial orders on each block of size<=4, and checks exact fiber coverage, restriction via cover edges, projected trace identity, and pairwise-disjoint projection for every feasible positive-contact pattern on each enumerated combined order. No numerical geometry predicate is involved; deletion of a plane graph is automatically planar.
