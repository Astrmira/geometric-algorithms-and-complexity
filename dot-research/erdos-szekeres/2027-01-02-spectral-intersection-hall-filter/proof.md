# Crossing phase gates give alphabet-independent arbitrary-relation filters and a global Hall tensor

**Status: theorem-level deductions** from the supplied OpenAI tensor spectral prices and convex-hull copying lemma, applied to actual singleton three-phase gate geometry, with an exact global output tensor and a sufficient price comparison. This does not prove the general geometric Hall conjecture, because the new sufficient price inequality has not been shown for every actual stock.

Primary results taken as given: OpenAI *Euclidean geometry in the asymptotic spectrum of tensors* (Nov. 24, 2026), Theorem "Euclidean prices", https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/build/intro.tex ; OpenAI *An exponential bound for sunflowers* (same edition), Lemma "Copying inside a convex hull" in https://github.com/openai/math/blob/main/preprints/An-exponential-bound-for-sunflowers-November-24-2026/build/plane.tex . All coefficient-field conditions of that given copying lemma are retained (work over its algebraically closed field, in the characteristic allowed by the lemma). The following are applications, not re-audits of those premises.

For a fixed finite Euclidean site set S of positive width, let W(A) be unnormalized Gaussian mean width, w(A)=W(A)/W(S), and φ be the corresponding spectral point. Use h(T)=log₂φ(T), H(T)=W(S)h(T). A shared-label diagonal on A with N values has h=w(A)log₂N. Spectral evaluations are monotone under local restrictions, multiplicative on tensor products, additive (φ, not h) on local direct sums, and compatible with adding scalar sites. Multiple registers at one site are grouped into its local space.

## 1. Arbitrary two-label predicates at intersecting convex hulls

Let A,B be two sets of source sites, with one label i∈I coherently shared at all sites of A, another label j∈J shared at all sites of B, both as basis controls (the indicated promise holds). Suppose conv(A)∩conv(B)≠∅. For any prescribed Boolean relation R⊂I×J, there is an exact controlled restriction filter, preserving both original control registers, with a fixed input resource and fixed **nonzero** return offset Q such that on the promise its output is
  1_R(i,j) Q.
The net unnormalized spectral price is at most
  (W(A)+W(B)) log₂3,
independent of both alphabet sizes and the chosen relation.

If A and B share an actual site, both controls are already readable there (as separate local registers) and the predicate can be evaluated locally at zero resource cost. Otherwise fix a point q∈conv(A)∩conv(B). If it is not a source site, add q to the finite placement. If q already supports other registers, use independent local factors at q. If q belongs to one source group, that group's control need not be copied. Adding q does not enlarge the outer convex hull, so W(S) is unchanged if q was not already included; spectral compatibility also allows the addition.

Apply the given convex-hull copying lemma separately to A→{q} and B→{q}, with respective label alphabets I,J. With independent input resources, each returns its fixed nonzero offset Q_A or Q_B plus a temporary copy e_i or e_j at q, keeping the original controls. Their total net normalized price is at most [w(A)+w(B)] log₂3. At q apply the fixed linear functional on the two copied factors
  e_i⊗e_j ↦ 1_R(i,j).
It acts identically on all other registers, including both fixed offsets if they have local factors at q. This consumes the temporary copies, emits no branch index or data-dependent return, and leaves Q=Q_A⊗Q_B on a passing pair, zero on a failing pair. All operations retain the original controls. This proves the price bound and exact scope. The promise is about coherent basis controls; one may run the gate term by term on their superposition by retaining the controls.

This is stronger than the O(log bit-length) strict-order filter for positive-width-overlap groups: geometric intersection gives constant net cost for **arbitrary** relations, not merely equality or order. Positive-width overlap alone does not imply geometric intersection. No assertion of constant-cost unrelated singleton communication is made.

## 2. Application to actual singleton phase gates and their collisions

Assume an actual planar GP stock with full hull H of size h=K. Each considered inner root x has a singleton three-phase partition determined by p_x∈H and opposite hull edge e_x=(a_x,b_x). In the proved local geometric argument, x lies strictly inside triangle(p_x,a_x,b_x). The ray p_x→x therefore meets the relative interior of e_x at some t_x beyond x, with x strictly inside segment L_x=[p_x,t_x]. Use its two endpoints as the source set P_x={p_x,t_x}. This is a legitimate collection of Euclidean sites; t_x is generally an auxiliary site, and all lie in the original hull.

Let B_x be its nonempty family of permitted virtual odd codes, including its actual m_x grade cap (or any chosen nonempty subfamily). If B_x and B_y intersect, choose a common code S. In the established gate-overlap theorem, either p_x=p_y, in which case P_x,P_y share a hull endpoint, or their distinct p's lie on opposite selected-gap median chords, so their boundary endpoints are cyclically interleaved. Using the actual t_x and t_y in the open gate edges, instead of edge midpoints, leaves the endpoint-interleaving property intact. Hence L_x,L_y have a proper interior crossing whenever p_x≠p_y and both accept some code. If two groups use one gate edge but distinct anchors, their code families cannot intersect, so no boundary-order ambiguity arises.

Thus every potential code collision has a geometric checking site: either a common source endpoint or an interior crossing. By §1 it admits the exact constant-cost inequality predicate on the two code labels. Pairs with disjoint B_x,B_y never collide and need no test. This is a direct use of the actual phase-gate geometry, not generic testing of an arbitrary bipartite relation.

## 3. Full collision-filter tensor (explicit output and cost)

Let the considered roots be x=1,...,M; let S_0 be the finite placement consisting of all source endpoints and all needed testing intersection sites (and any other chosen actual sites). All auxiliaries are inside conv H; we may include H itself so W(S_0)=W(H)>0. At each endpoint of P_x put its own separate code-control factor even when another root uses that same site. Start with the tensor
  D = ⊗_x Δ_(P_x)(B_x),
where Δ_(P_x)(B_x) has its label named by the actual finite code S∈B_x. Its terms choose independently one permitted code at every root. The input unnormalized price is Σ_x W(P_x) log₂ |B_x|.

Let G be the conflict graph with edge xy iff B_x∩B_y≠∅. Apply the given constant-cost inequality gate of §1 at each edge whose source endpoints are disjoint, and apply a purely local inequality filter at a shared source endpoint otherwise. Use independent resources for every gate and retain the original code controls throughout. Each test returns a prescribed nonzero offset on a passing pair, zero on a failing pair. Since all gates can act controlled by the same original registers, no selected code is changed, and every input term survives precisely if all selected codes are distinct. On passing tuples the combined return is the fixed product Q of every return offset. The output tensor is exactly
  D_inj ⊗ Q,
where D_inj is the sum of the distinct-code assignments, with coefficient one on every surviving basis term. In particular D_inj is nonzero iff there is a Hall matching for the chosen roots. The total extra unnormalized price is at most
  C = log₂3 Σ_(xy∈E(G), P_x∩P_y=∅) [W(P_x)+W(P_y)].
Thus
  H(D_inj) ≤ Σ_x W(P_x) log₂|B_x| + C
whenever D_inj≠0 (for zero tensor the inequality is vacuous). This cost is independent of the code alphabet and of the identities of the subsets. The crude worst gate-cost is O(M² max_x W(P_x)); it is not the desired K−1 bit budget. For arbitrary many roots per gate this full filter may involve quadratically many tests. In particular monotonicity alone does not ensure D_inj is nonzero.

## 4. Exact partition-lattice expansion, and a price criterion for nonzero output

We can evaluate another concrete global tensor expression without implementing each pairwise filter. Let Π_M denote all set partitions of the root labels, ordered by refinement, and μ(0̂,π) their Möbius function from the singleton partition (integer coefficients, interpreted in the coefficient field).

For a block B of a partition, define A_B=∪_(x∈B) P_x, n_B=|∩_(x∈B)B_x|. The tensor D_π is the sum of all D basis assignments in which selections are equal within each block, with independent choices between blocks (different blocks may coincide). It is a product over partition blocks of shared-label diagonals on A_B with their labels in ∩B_x. When multiple original root registers have the same site and block, the local map e_s↦e_s^{⊗ copies} identifies this representation with the original control-slot format; it has a local left inverse on the used basis. Thus it is mutually restrictable with the product of those simple placed diagonals, and for nonzero D_π
  φ(D_π)=Π_(B∈π) n_B^{w(A_B)}.
If any n_B=0, D_π is zero. The all-singleton term is D itself.

The exact identity
  D_inj = Σ_(π∈Π_M) μ(0̂,π) D_π
is coefficientwise Möbius inversion: a fixed assignment has equality partition τ, and occurs in D_π iff π≤τ. Its signed coefficient is Σ_(π≤τ) μ(0̂,π), which is 1 iff τ is the singleton partition and 0 otherwise. This works over any field (integer identity); zero scalar coefficients in positive characteristic may simply eliminate summands.

If no full matching exists, D_inj=0 and D is the negative sum of the non-singleton partition terms. A sum of tensors is a local restriction of their direct sum, by mapping every block to its common slots and scaling a designated site by its coefficient. Nonzero scalar multiplication does not change the spectral value. Hence a necessary condition for a Hall deficit is the exact inequality
  Π_x |B_x|^{w(P_x)}
  ≤ Σ_(π≠0̂, μ(0̂,π)≠0 in field, all n_B>0) Π_(B∈π) n_B^{w(A_B)}.
In particular strict reverse inequality implies a genuine matching. Keeping all non-singleton partitions with n_B>0, whether or not their coefficient vanishes in the field, gives a weaker sufficient criterion.

This is a genuine spectral-price inequality involving actual Euclidean geometry and code intersections. For singleton gate families the previous rank/median formulas compute all pair intersection sizes exactly; higher intersections have corresponding simultaneous median constraints. It is not established that the inequality is reversed for every actual h=K stock, and this entire construction may be redundant with Hall in easy regimes.

## 5. Width discounts in shared-code collision blocks

Every pair of actual gate segments associated to a nonempty common code intersects, as proved above. In particular any nontrivial block B with n_B>0 consists of pairwise intersecting segments. For intersecting compact convex sets P,Q, their projected intervals overlap in every direction. The mean width of their union's convex hull is the mean length of that combined interval. Therefore
  W(P)+W(Q)−W(P∪Q)
is the normalized mean length of the overlapping projected interval. This is nonnegative. For a proper segment crossing it is strictly positive: every direction not perpendicular to either branch has nontrivial overlap around their common interior crossing. For segments sharing a hull vertex, both rays are inside that hull vertex's open angle of width less than π, so there is a nonempty open set of projection directions in which both rays point positively and their projected intervals overlap in positive length. Thus the discount is strictly positive for each potential collision pair. The same statement holds for coincident source segments, with discount equal to their length (though distinct actual GP roots in the same fan do not give coincident rays).

Put g_xy=w(P_x)+w(P_y)−w(P_x∪P_y)>0 for conflict edges, and c₀=min g_xy if G has any edge. For a nonzero common-code block B, order its roots arbitrarily. On adding each new segment, its projection interval overlaps the interval of every earlier segment (because each pair intersects), so it overlaps the projected interval of their union by at least the overlap with any one earlier segment. Taking mean widths inductively,
  Σ_(x∈B) w(P_x) − w(A_B) ≥ (|B|−1)c₀.
Let L=min_x |B_x|. Since n_B≤|B_x| for all x∈B, the partition term price ratio relative to D satisfies
  Π_(B∈π) n_B^{w(A_B)} / Π_x |B_x|^{w(P_x)}
  ≤ L^{-c₀(M−|π|)}.
Indeed for each block use n_B≤min_x |B_x| and the width discount; if n_B=0 the term is zero. More explicitly choose L_B=min |B_x| over the block, and bound numerator by L_B^{w(A_B)} and denominator below by L_B^{Σw(P_x)}, giving the displayed inequality because L_B≥L.

For any nonzero partition term, every block is a clique of G. A partition with k=M−|π| merges can be represented by choosing a spanning tree inside each block, yielding a forest of k conflict edges; its components recover the partition. Thus the number of such partitions at level k is at most binom(|E(G)|,k). The total of all non-singleton normalized ratios is at most
  (1+L^{-c₀})^{|E(G)|}−1.
Consequently
  (1+L^{-c₀})^{|E(G)|}<2
is one simple fully explicit sufficient condition for Hall matching; if G has no edges, the matching is trivial. This crude criterion is often weaker than ordinary Hall or degree-greedy tests. Its point is to exhibit a rigorous price discount mechanism; we do not claim it yields the sharp ES base 2 or improves all existing combinatorial matching bounds.

The useful open direction is now clear: actual geometry would need to imply a much stronger comparison among the collision-block price terms, or yield a different low-cost filter whose nonzero shared-label diagonal is guaranteed by the absence of a convex K+1 subset. Neither has been proved. In particular a working global distinctness gate is not itself a proof that its output tensor is nonzero.
