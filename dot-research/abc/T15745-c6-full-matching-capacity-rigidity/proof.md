# Full-dimensional matching-arm capacity and rigidity: k! in every even dimension

## The theorem (closing the prior conjecture)

For every integer k≥1, let M be a distinct family of perfect matchings on a ground set of 2k coordinates. Suppose there are 2k total orders of the arms indexed by M with the local inverse-predecessor condition: for any two distinct arms i,j and any matched pair {a,b} of arm i, i precedes j in coordinate order a exactly when j precedes i in coordinate order b. Then
 |M| ≤ k!,
and equality holds if and only if, up to relabeling, M consists of **all perfect matchings between the two parts of one k+k coordinate bipartition**.

More strongly, the union graph H of all matching edges has maximum degree at most k, even without extremality. The proof is purely analytic/combinatorial and dimension-independent. By the prior proved permutation-equivalence theorem, this is exactly the sharp capacity and equality characterization of the real convex 2k-dimensional simplex-arm selected facet geometry: T a strict simplex facet with 2k core labels, a disjoint outside two-label atom per distinct prescribed matching, and all (T minus one matched pair) union that atom actual strict facets. The lower bound has explicit rational coordinates from the earlier construction. The claim concerns distinct matching types (one can repeat a type without this capacity restriction), and true convex realizability in this model, not general inscribed or Delaunay equivalence in higher dimensions.

This packet closes the formerly conjectural k! law for all k, not merely the computational k≤5 cases. The preceding k=2,3 proofs and the genuine d=6 nonbipartite example remain valid and now sit within a more general principle.

## 2. The extreme-pair comparison lemma: every coordinate has at most k distinct partners

For any pair of distinct arms i,j, define its coordinate comparison sign at each of the 2k total orders according to whether i precedes j or follows j. For every matched pair of arm i, the two signs for this ordered comparison are opposite by hypothesis. The k pairs of M_i partition all coordinates. Thus for every pair of arms exactly k coordinate comparisons have one sign and exactly k have the reverse sign. This balance needs no other assumptions.

Fix any coordinate a. Let b_1,...,b_t be all distinct coordinates that occur as a partner of a in at least one matching of M, with b_l≠a. For each b_l choose an arm i_l whose matching contains the pair {a,b_l}. These t arms are necessarily distinct, since a perfect matching has exactly one partner for a. If t≤1 the claim is trivial. Otherwise reorder the chosen arms and their corresponding partners so that
 i_1 <_a i_2 <_a ... <_a i_t,
in the coordinate-a total order.

Compare the extreme arms i_1 and i_t in any coordinate b_l. When 1<l<t, the chosen arm i_l lies strictly between the extreme arms in coordinate a. Its matched edge {a,b_l} reverses both of its comparisons with i_1 and i_t in coordinate b_l. Consequently coordinate b_l has i_t < i_l < i_1, in particular i_t precedes i_1. For l=1 or l=t the comparison directly reverses because the extreme arm's own matching contains that pair. Thus **every one of the t different partner coordinates reverses the order of the same two extreme arms** relative to coordinate a.

The balance observation says there are exactly k coordinates reversing this pair relative to a, so t≤k. Since a was arbitrary, the graph H of all matching edges has Δ(H)≤k. This single extreme-pair argument supplies the global upper mechanism; no classification or enumeration of all matching triples is needed.

## 3. Exact capacity by induction

The k=1 case has only one matching. Assume the bound for k−1. Fix any coordinate a and partition the family according to its partner b in each arm. There are at most k such partner groups by Section 2.

In a group with common edge {a,b}, delete these two coordinates. All the resulting matchings on the remaining 2k−2 coordinates are still distinct, and the remaining coordinate orders restricted to just these arms still satisfy the local inverse-predecessor condition on their remaining matched pairs. Indeed each required comparison is one of the original ones on retained coordinates. By induction the group contains at most (k−1)! distinct matching types. Summing at most k groups gives |M|≤k(k−1)!=k!.

For the lower bound, fix any division of the 2k coordinates into two k-element parts A and B, and take all k! perfect matchings crossing this division. Choose a single arbitrary arm order on every coordinate in A and its reverse on every coordinate in B. Every matched pair then reverses all arm comparisons by construction. The rational convex realization from the permutation-equivalence theorem supplies an actual geometric lower bound, not merely a matching satisfiability bound.

## 4. Full equality rigidity by induction

We prove in the equality case that H=K_(k,k), so the family is exactly its full crossing matching family. Again k=1 is trivial. Suppose |M|=k! for k≥2 and use the equality statement in dimension 2(k−1). For each coordinate a all inequalities in the induction bound must be equalities: it has exactly k distinct partners, and every partner group contains exactly (k−1)! matching types. Consequently H is k-regular on 2k vertices, and every edge {a,b} belongs to exactly (k−1)! arms.

Fix any edge ab of H. Deleting a,b from the arms containing ab yields an extremal compatible family on 2k−2 coordinates. By induction that family is the full crossing family of some bipartition with k−1 vertices per side. Its union graph is K_(k−1,k−1), and is a subgraph of H−{a,b}. On the other hand H has k² edges, and removing the two adjacent degree-k vertices removes exactly 2k−1 edges. Hence H−{a,b} has exactly (k−1)² edges. It must therefore be **exactly** that complete balanced bipartite graph, since the contained complete graph already has this many edges. The argument applies to every edge of H.

We next show H has no triangle. If it did, the number of edges incident with at least one of its three vertices would be exactly 3k−3 (the degree sum counts the three internal edges twice). Thus H would have k²−3k+3 edges with both endpoints outside that triangle, a positive number for every integer k≥2. If there were not enough remaining vertices even to contain such an edge (as for k=2), the count itself is a contradiction. Otherwise choose an outside edge uv; H−{u,v} retains the original triangle and so is not bipartite, in contradiction to the preceding conclusion for every edge. Thus H is triangle-free.

Finally choose any edge ab. In the known bipartition of H−{a,b}=K_(k−1,k−1), every remaining vertex has degree k−1 there and total degree k, so each is adjacent to exactly one of a and b. Vertex a has k−1 such neighbors, and cannot have one neighbor in each side of the remaining complete bipartite graph because that would give a triangle. Hence a is adjacent to all of exactly one side and b to all of the other. Together with ab, this makes H exactly a K_(k,k) on all 2k coordinates. The family consists only of its perfect matchings, and since it already contains k! distinct ones it is the whole crossing family. This proves the global equality classification.

## 5. Proof controls and distinction from stronger false statements

The analytic proof above removes the need for any finite numerical or SAT search. The included deterministic checker constructs the extremal crossing families for k=1,...,6 (up to 720 matchings in twelve coordinates), verifies every matching's inverse-order comparisons exactly, and verifies the union graph regularity, per-edge (k−1)! group sizes, and their exact residual complete bipartite coverage. It also independently checks the extreme-pair partner reversal argument over all coordinates of the genuine non-common-bipartition three-arm six-coordinate example from the earlier packet.

It is important that the rigidity conclusion concerns maximal **cardinality**. The earlier explicit compatible three-matchings family in six coordinates has a nonbipartite union graph, and is a real convex realization, so it would be false to assert that every compatible family lies inside a single crossing bipartition regardless of size. The new general degree bound k holds nevertheless, and the equality proof forces complete bipartite structure only at the sharp maximum.

The original C6 polynomial suppression of independence in arbitrary four-polytopes is not solved by this theorem. This is a distinct broad exact local facet-extension law around a true simplex, arising from the actual geometric height-normalization / permutation reduction. Its complete global formula and extremal rigidity are now independent of dimension, including all k≥5 cases that were previously only conjectural.
