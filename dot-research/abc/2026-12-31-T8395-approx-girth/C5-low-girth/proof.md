# Low-degree girth theorem for a hypothetical physical H(16,3) counterexample

**Analytic theorem.** The true generalized convex norm-lift edge graph induced on all vertices of degree ≤7 has girth at least 5 (or is acyclic). This excludes every occurrence of an induced four-cycle, not just the five- or six-low-degree branches. It does not establish the existence of such a counterexample or close free H(16,3).

Use the preceding established physical GP/prime reduction, min true degree ≥5, no generalized safe five, tight-edge degree-sum ≥14, common nonneighbors ≤5, plus the low graph triangle-free and distinct link-equator properties (see alexander-small-cuts-low-degree and seven-low-degree-excluded). All these are necessary conditions on a hypothetical actual ordinary-ball counterexample, not assumptions on arbitrary graphs.

## 1. New elementary counting proof

Suppose distinct low vertices a,b,c,d form a four-cycle. Since every edge has degree-sum ≥14, they all have true degree exactly seven. Triangles in the low graph are impossible, so there are no chords ac or bd. The 12 remaining labels are called outsiders for this four-set only; they are NOT assumed high-degree. Each of the four vertices has exactly five outside neighbors. Each cycle edge has exactly three common true neighbors, all outside these four; its actual edge link is the three-vertex triangular cycle. The sum of the four row sizes is therefore 20, while the sum of the four adjacent-row intersections is 12.

Classify each outsider by the subset of {a,b,c,d} it neighbors: empty, singleton, adjacent pair, diagonal pair, triple, or all four. Let the counts be n0,n1,n2a,n2d,n3,n4. Counting row incidences minus adjacent-row-intersection incidences yields
  n1+n2a+2 n2d+n3 = 20−12 = 8.
Indeed a singleton contributes 1−0, an adjacent pair 2−1, a diagonal pair 2−0, a triple path 3−2, and an all-four signature 4−4. Since n0+n1+n2a+n2d+n3+n4=12, rearranging gives
  n0 = 4+n2d−n4.

There cannot be ≥3 outsiders adjacent to all four. If there were, each cycle edge's three common neighbors would be precisely the same three outside labels. In the 7-vertex triangulated 2-sphere link of a, its two low neighbors b,d are distinct degree-three vertices and would have exactly the same three neighbors. Their two triangular-star disks glue to a closed triangular bipyramid (simplicial 2-sphere) on only five of the seven link vertices, impossible by connectedness of the facet dual graph. Thus n4≤2 and hence n0≥2.

Choose two of these outsiders p,q, each anticomplete to the entire four-cycle (the edge pq itself may or may not exist). For each three-element subset X of {a,b,c,d}, the five-set X∪{p,q} has every mixed triple disconnected in the true graph: with one outsider and two low labels the outsider is isolated; with two outsiders and one low label the low vertex is isolated. Therefore the no-generalized-safe-five hypothesis forces X itself to be an exact generalized triple cap, for all four possible X. In particular the missing true pair ac is repaired by both b and d, meaning ac+b and ac+d are exact generalized caps. All repair middles of any missing pair form a true-edge clique, by the earlier exact repair-core theorem. But bd is a missing diagonal. Contradiction.

Thus a hypothetical physical H16 low-degree graph contains neither triangle nor C4. Note the proof does not assume there are exactly four, five, or six low labels. Nor does it rely on the newly proved six-low elimination.

## 2. Broader induced cycle/run-count identity, and a scoped structural corollary

For any induced low cycle C_k of k≥4 labels, each has true degree seven and exactly five neighbors outside the cycle. Each cycle edge again has exactly three common outside neighbors. For an outside label x let S_x be its neighbor subset on the cycle. For nonempty proper S_x, let c_x be the number of connected runs of S_x in the induced cycle; |S_x|−e(C_k[S_x])=c_x. Empty and full signatures give zero. Hence sum of c_x over all proper nonempty signatures is 2k. Put D=Σ(c_x−1) over those signatures, f=#full signatures, z=#empty. The 16−k outsider count gives
  z = 16−3k+D−f.
As before f≤2 by distinct tight-link equators at any cycle vertex. Moreover z≤1 in any no-safe-five stock: for k=4 the above repair contradiction applies if z≥2, while for k≥5 choose a disconnected low triple from the cycle (three vertices with at most one induced edge) and add two completely anticomplete outsiders. All ten triples of the resulting five-set are disconnected and therefore noncaps. In particular for C5, z=1+D−f and 0≤z≤1 imply D≤f≤2, and D≥f−1: the total number of disconnected-signature extra runs is at most two. This is a necessary signature structure, not a C5 exclusion.

For any induced subgraph F on k nonisolated low vertices with e(F) edges (all their true degrees exactly7), the same incidence subtraction gives sum over the 16−k outsiders of [|S_x|−e(F[S_x])] = 7k−5e(F), because each low edge has exactly three common neighbors, all outside F by triangle-freeness. This is an exact combinatorial Euler-characteristic balance, and on a forest the summand equals the number of induced connected components of S_x. If F also includes isolated low vertices of actual degree 5 or 6, replace 7k by the sum of their actual degrees. Do not extrapolate these identities to arbitrary high-degree graphs.

## 3. Independent finite controls predating the analytic proof

A separate exact enumeration fixing a four-cycle on labels 0,1,2,3, with no degree assumption on the remaining 12, enumerated every outside-neighbor row of size 5 modulo the full column signature permutation invariant. It found 2 final masks after known cap-clique overlap and duplicate tight-link tests. Both had ≥2 outsiders with empty signatures as the analytic proof predicts. Rows: [39296,34688,58880,63488] and [53568,50560,58880,63488] in global labels. Both direct geometric propagation cases failed on the first pass: the five-set rule forces ac+b, ac+d true caps, then the repair clique condition gives the forbidden diagonal bd. The exact high-mask enumeration raw bytes 382 SHA-256 8a85f4ab22fbe5dea6e2d9e1a0ce686afa89c90448683a5a5eca3a7936d60700; two-case proof replay summary bytes 488 SHA f07d705b04bfd20c83bf8503f2facb5699806b02836106a8fdd8a58e245889dd. These finite controls are optional checks; the main theorem is the analytic counting proof above and needs no enumeration.

In the earlier exact five-low inventory, the low graph classes containing a C4 (C4 with isolated fifth vertex, C4 with attached leaf, K2,3) can now be rejected directly and completely; the remaining low-forest and C5 cases are NOT thereby closed.
