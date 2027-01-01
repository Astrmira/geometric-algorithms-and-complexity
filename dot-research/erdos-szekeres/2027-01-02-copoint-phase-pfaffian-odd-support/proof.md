# Unified odd-degree Pfaffian support from phase partitions

**Status: exact combinatorial and exterior-algebra theorem.** This is a new all-grade support representation of the actual virtual phase-majority code family. It does not prove Hall or independence across different geometric roots. It complements the separate fixed-grade positroid representation.

## 1. A rainbow triple and cross-phase perfect matching characterize every odd code

Let H be h cyclic hull labels of an inner root, partitioned into its nonempty angular phase groups G_1,...,G_g, g≥3. The following statement in fact holds for any finite partition into at least three groups, without cyclic geometry.

Fix an odd set S⊂H of size 2r+1, r≥1. Then
  |S∩G_j|≤r for every j
if and only if S can be partitioned into one rainbow triple (one label from each of three distinct groups) and r−1 unordered pairs joining distinct groups.

Necessity follows directly: each rainbow triple contributes at most one from a given group, and each cross-group pair contributes at most one, giving at most r.

For sufficiency, if r=1 the condition says exactly that the triple is rainbow. If r≥2, since |S|=2r+1 and each group has at most r, S meets at least three groups and at most two groups have exactly r labels. Choose a rainbow triple containing one from every saturated group, filling the remaining places from distinct other occupied groups. This is possible because there are at least three occupied groups. After removing the triple the total size is 2(r−1), and no group contains more than r−1 remaining labels. The complete multipartite graph on this remaining set, with original group membership as its vertex parts, has a perfect matching. For completeness this follows by induction on q=r−1: whenever total size is 2q and each group has size at most q, pair one vertex from each of two largest nonempty groups. Every group originally of size q is one of these two (there can be at most two), so after the removal no group exceeds q−1; iterate. The base empty set is immediate. The resulting pairs together with the rainbow triple prove the equivalence. All steps are constructive.

## 2. Exact all-grade exterior support over arbitrary fields

Use the exterior algebra of the h coordinate basis vectors e_i, i∈H. Introduce algebraically independent variables a_T for every rainbow 3-subset T and b_{ij} for every pair i<j of labels from distinct groups. Put
  θ=Σ_(T rainbow) a_T e_T,
  ω=Σ_(i<j, groups distinct) b_{ij} e_i∧e_j.
For each r≥1 let ω^[r−1] denote the divided Pfaffian exterior power, defined coordinatewise by the signed perfect-matching expansion: the coefficient of an even subset A of size 2r−2 is the Pfaffian of the skew-symmetric submatrix with entries b_ij for cross-phase pairs, zero for within-group pairs. For char≠2 the usual signs are as in skew matrices; for char 2 one uses the same matching polynomial with signs interpreted in the field. This definition avoids dividing by a factorial that might vanish in the field; over characteristic zero it equals ω^(r−1)/(r−1)!.

The coefficient of e_S in
  θ∧ω^[r−1]
is the sum over every decomposition of S into a rainbow triple T and r−1 cross-phase pairs of the distinct monomial
  (±1) a_T Π_(pairs ij) b_ij .
Different decompositions have different triple variables or different unordered edge sets, hence distinct monomials. None can cancel identically, over any coefficient field (in char 2 each coefficient sign becomes +1 but remains nonzero). Thus the coefficient is nonzero as a polynomial **exactly** when such a decomposition exists; by §1 this is precisely the phase-majority condition. This proves an exact generic support representation, with the same degree-three seed and degree-two form used simultaneously in every odd grade.

For an actual root x with copoint count m_x, take the direct sum of these coordinate vectors over r≥1 with 2r+1≤m_x. Its coordinate support is exactly its permitted virtual odd codes. Hull roots separately use their degree-one singleton. A finite specialization with exactly this support also exists in characteristic zero: give all different a/b variables values 2^(2^j), one different j per variable. Every monomial in a coefficient uses each variable at most once, so the exponents of 2 are distinct by binary uniqueness. The largest term in absolute value exceeds the sum of all smaller distinct powers, hence gives a nonzero integer at precisely the allowed coordinates. It need not make every coordinate positive; that was the distinct fixed-grade positroid construction.

This all-grade exterior formulation exposes a possible new connection to symplectic/fermionic primitive decomposition: high odd grades are rainbow-triple seeds with additional matched cross-phase pairs. It does **not** give a shared skew form across different roots or prove that their wedge vectors are independent. The algebraically independent variables here are only a support certificate; global Hall remains a separate geometric question.

## 3. Exact maximum nonempty grade

Let L=max_j |G_j| denote the largest phase group size. For any r≥1, the required odd level s=2r+1 is nonempty exactly when
  s≤h and r+1≤h−L.
Necessity is immediate: at most r selected vertices may come from the largest group, so at least r+1 must be outside it.

To prove sufficiency, it is enough to show Σ_j min(r,|G_j|)≥2r+1. If every group has size ≤r, the sum is h≥s. If there is exactly one larger group, the sum is r+(h−L)≥2r+1. If at least two groups have size ≥r, those two supply r each and a third nonempty group supplies at least one. These cases cover all possibilities and guarantee one can choose s distinct labels while respecting capacities. Consequently the largest actual permitted odd degree of an inner geometric root is precisely
  s_eff(x) = min( m_x, largest odd integer ≤h, 2(h−L_x)−1 ).
All quantities are odd; since g≥3, h−L_x≥2 and the formula gives at least 3. All smaller odd levels down to 3 are nonempty. In the classical XES block with phase sizes (a,1,b), this cap becomes min(m_x,2 min(a,b)+1), explaining the exact block size restriction of the canonical code construction.

If the full h=K phase Hall conjecture were true, it would therefore imply a stronger refined cumulative bound on effective grades:
  number of roots with effective grade ≤t (counting hull singletons as grade 1)
  ≤ Σ_(odd j≤min(t,K)) binom(K,j).
This is a necessary consequence of the conjecture, not a newly proved global count. The effective-grade formula itself is proved and can be used to design stricter falsification experiments.

## 4. Exact controls
Run `node check.js`. The checker enumerates every cyclic interval partition of h=3..10 into at least three classes, plus seeded arbitrary noncyclic partitions through h=14. For every even subset it computes the number of cross-group perfect matchings by an exact lowest-bit partner recursion and verifies the multipartite capacity test. For every odd subset it enumerates all rainbow triples and sums perfect-matching counts, verifying equivalence to the majority condition and the actual largest available odd grade. For the smallest cases it explicitly constructs all distinct triple-plus-edge monomials and checks uniqueness, independent of signs. This is finite supplementary verification, not the proof. See control.json.

