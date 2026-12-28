# Arbitrary integer homogeneous shift: pair quotient, triple split forest, compact integer layer construction

2026-12-28. Proof-only. Extends earlier exact two-layer parity DSU to arbitrary integer magnitudes on a measured actual forest quotient. Output is a compact bank of genuine uniform integer homogeneous directions, with exact multiplicities reconstructing the supplied integer direction. Polynomial even for binary-encoded large magnitude; no generic forest or favorable shift claim.

## 1. Exact row signatures and pair contractions

Let A be actual proper positive cubic incidence matrix and q a verified integer homogeneous vector Aq=0. If q=0 an empty decomposition suffices. Otherwise put L=max_j |q_j|>0 (the number of potential unit layers, not the real normal lattice). We seek q as sum of L sign-compatible uniform kernel words y^(h)∈{0,±1}^N, meaning each material's nonzero layer entries have exactly sign(q_j), with total number |q_j|. Zero q coordinates are zero in all layers. No cancellation allowed.

Every actual row has zero, two or three nonzero supported materials:
- zero support: nothing;
- two support: opposite signs and equal positive magnitude;
- three support: one material sign opposite to the other two; call it parent of this local split, with positive magnitude c=a+b where a,b are the other two magnitudes. This naming is by signed q, independent of global graph orientation.

For every supported material j its layer membership is a subset of [1,L] of size |q_j|. A two-support row requires exactly equal layer membership at both materials, so contract all such pair relations by DSU into actual equality classes. Every member of a class has the same magnitude (sign may differ, independently fixed by q). Three-support rows become local disjoint-union identities:
 S_parent = S_child1 ⊔ S_child2.
If a parent identifies with a child, magnitudes already contradict positive a,b; if the two children identify, their layer sets equal and would have to be disjoint despite positive size, so there is no such decomposition. These are exact decomposition obstructions only. Otherwise every split factor has three distinct actual class IDs. Retain its original physical row identity; repeated factors are not silently treated as new independent rows.

Assume the actual bipartite incidence graph of distinct supported classes and these split factors is a forest, checked by ordinary cycle test including all actual factor occurrences (isolated classes allowed). This is a measured sufficient condition. It is not a generic property of cubic inventories or their kernels.

## 2. True local multiset counts and exact integer tree gluing

Represent a single layer by class membership bits parent,child1,child2. For a split of magnitudes c=a+b the only legal patterns are
 (0,0,0) multiplicity L−c,
 (1,1,0) multiplicity a,
 (1,0,1) multiplicity b.
All are nonnegative integers, sum L, with each variable's selected count equal to its prescribed magnitude. There is no approximation or LP integrality assumption.

Root each quotient forest component at a class variable. Assign that root membership1 to exactly its prescribed number of layers. Traverse factor nodes from their unique parent class. Other two incident classes are new, because incidence is a tree. The known parent may be any of the three logical roles listed above. Partition the set of L layer IDs by that known bit. The sum of prescribed pattern multiplicities in each group exactly equals its known group size, since both are the already matched class marginal. Within each group assign all the patterns of that known bit in their precise integer multiplicities to its layer IDs, then assign the new child class bits from these patterns. This is always possible, including singleton/zero-count groups. Continue through all factors. At a class with several descendant factors, choices coexist because there are no additional shared class nodes across its descendant branches. Across distinct forest components choose any memberships on the same L layer IDs: no cross constraints. This yields actual layer sets satisfying every equality class size and every split identity, so every layer is a true uniform homogeneous kernel word and their sum is q.

## 3. Compact deterministic construction without expanding L

Represent the L layer IDs by an ordered partition into contiguous integer intervals, initially one interval of length L. All already assigned class bits are constant on each current interval. To assign a root, take any fixed ordered scan, allocating its required number of 1-bits, splitting at most one interval. To process a split, scan current intervals separately by the known parent's bit. In either group assign the finite list of patterns in fixed order and prescribed integer counts, splitting a current interval only at a pattern allocation boundary. Previously assigned class bits are copied unchanged to both pieces; no prior constraint is disturbed. Across both groups at most two new splits per factor suffice: there are at most three positive-count patterns in total, and each group with positive size uses at most its number of patterns minus one splits at allocation boundaries. Group intervals need not be consecutive globally; their separate ordered scans count lengths exactly, requiring no permutation expansion.

Thus there are at most 1+#components+2#split factors final nonempty blocks. Every block has a positive integer multiplicity (its length) and one complete class-bit pattern. Backfill each actual material as zero or sign(q_j) according to its class bit; zero original q coordinates remain zero. Each backfilled y is explicitly a genuine uniform homogeneous kernel word (verify A y=0), and the weighted sum of these polynomially many y with their block lengths exactly equals q at every actual physical material. Some blocks can carry the zero layer; keep or remove that zero word as desired. All arithmetic on block lengths uses O(log L) bit integers and polynomially many actual class/factor operations. Output size polynomial in physical input length, even if L itself is exponential in bit complexity. No explicit L-fold enumeration.

For every original q_i≠0, some positive-multiplicity block selects i, yielding a true uniform homogeneous direction with entry ±1 at that material, suitable to feed the earlier verified Lyapunov candidate bank after sign normalization. In particular if the full integer coordinate gcd is 2, such a decomposition cannot exist for a q with nonzero i; the measured forest hypothesis could not pass (or earlier repeated-child obstruction occurs). This is consistent with integer arithmetic, not a claim every q is decomposable.

For arbitrary extra homogeneous restrictions, the layers must be independently checked against them; the forest proof guarantees the ORIGINAL actual physical A equations only. The earlier actual highgirth support Moore bound applies to every nonzero uniform layer, irrespective of compact multiplicities. No guarantee of a small support, favorable metric margin, or general exact solver. Cyclic actual quotient may or may not admit such a decomposition; no conclusion from forest-test failure. The user’s general NP inclusions remain open.
