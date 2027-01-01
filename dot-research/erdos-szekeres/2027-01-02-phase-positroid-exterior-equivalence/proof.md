# Phase-majority virtual codes are exact positive-Grassmannian supports

**Status: theorem and algebraic equivalence**, not a proof of the general phase Hall conjecture. This records a bridge from actual planar copoint angular phases to partition matroids, totally nonnegative Grassmannian cells (positroids), and generic linear independence in a graded exterior space.

## 1. Fixed degree is a cyclic partition positroid

Let H be h linearly ordered labels, with its cyclic order understood, partitioned into nonempty cyclic contiguous phase intervals G_1,...,G_g. In the geometric application these are the angular loss-run classes of a root x in the actual hull. Fix an odd degree s=2r+1≥3, r≥1. The candidate bases are
  B_s={S⊂H : |S|=s, |S∩G_j|≤r for all j}.
If s exceeds h or Σ_j min(r,|G_j|)<s, B_s is empty; no rank-s cell is asserted in that case. Otherwise these are exactly the bases of the rank-s truncation of the partition matroid with capacities r on each group. The independent-set augmentation axiom is immediate: if I,J respect every group capacity and |I|<|J|≤s, some group has fewer I elements than J elements, so one J element from it can be added to I. The rank-s bases are precisely B_s.

We now construct an explicit real s×h full-row-rank matrix with all ordered maximal minors nonnegative, and **strictly positive minors exactly B_s**. Thus the underlying matroid is a positroid, by the defining support characterization of the totally nonnegative Grassmannian. This is stronger than an arbitrary ordinary matroid representation.

Cut the cyclic order at a phase boundary so that each G_j is a consecutive block. Give group j r ordered distinct real parameters t_(j,1)<...<t_(j,r), with all parameters of an earlier group smaller than those of every later group. For example t_(j,i)=(j−1)r+i. Let V be the s×gr moment-curve matrix whose columns are (1,t,t²,...,t^(s−1))^T in this order. Every maximal s-minor of V (whenever gr≥s) is strictly positive, by the ordinary Vandermonde determinant identity.

For a group of k=|G_j| columns choose an r×k strictly totally positive coefficient matrix C_j. One elementary exact rational choice is the Cauchy matrix
  (C_j)_(i,l)=1/(i+l+1), 1≤i≤r, 1≤l≤k.
Every ordered square minor is positive: the Cauchy determinant for increasing row parameters a_u=i_u and column parameters b_v=l_v+1 is
  [Π_(u<v)(a_v−a_u) Π_(u<v)(b_v−b_u)] / Π_(u,v)(a_u+b_v)>0.
This formula follows by multiplying by the common denominator and factoring the alternating polynomials in the a and b variables, with the remaining constant fixed by the one-dimensional case (or by successive row elimination). Positive scaling of each column clears all denominators without changing any signs. Put C=diag(C_1,...,C_g) as a rectangular gr×h block-diagonal matrix. Set M=VC.

For a chosen s-subset S of columns, Cauchy–Binet expands
  det(M_S)=Σ_(T⊂[gr], |T|=s) det(V_T) det(C_(T,S)).
The second determinant vanishes unless the selected rows and columns have equal counts in every group, since C is block-diagonal. If their counts agree, the rows and columns occur in the same group order, so the determinant is the product of the selected Cauchy minors, all strictly positive (empty blocks contribute 1). There is no sign cancellation. If some group has more than r selected columns, no such T exists, hence det(M_S)=0. If each group has at most r selected columns, choose that many rows in each group: at least one strictly positive term exists, and all other terms are zero or positive. Hence det(M_S)>0.

Return the matrix columns to the original linear order of H by cyclic rotation. For any ordered s-subset of columns, this changes its within-subset order by a cyclic rotation moving k elements past s−k elements, sign (-1)^[k(s−k)]. Since s is odd, k(s−k) is even, so every maximal minor's sign is unchanged. In particular the all-positive-on-bases property is well-defined on the original cyclic hull order, even if a phase interval crosses its linear-order seam. If B_s is nonempty, the matrix has full row rank s and represents a point of the totally nonnegative Grassmannian Gr(s,h). If B_s is empty, all maximal minors are zero and the construction is not claimed to be a rank-s point.

The individual grade cap s≤m_x is simply the decision which such fixed-degree supports may be used; it does not affect the above matrix proof. There is no assertion that supports for varying s combine as bases of a single ordinary matroid.

## 2. Exact equivalence between matching and selectable independent colored wedge vectors

For each actual planar root x, let B_(x,s) be its nonempty permitted-code family at odd degree s≤m_x (s≥3 for inner roots). For a hull root h_i use the degree-one singleton basis {i}. Let W=⊕_(odd s≤h) Λ^s(R^h), with its basis e_S indexed by all odd subsets S of the hull. Its total dimension is 2^(h−1).

At each root x and eligible s, the above positive matrix gives a nonzero decomposable Plücker vector w_(x,s)∈Λ^s with exactly B_(x,s) as its coordinate support. Multiplying matrix column i by a positive λ_i preserves every zero minor and every positive sign; on wedge coordinates it multiplies e_S coefficient by Π_(i∈S) λ_i. Thus the entire positive diagonal orbit stays in the same positroid cell.

The phase Hall matching exists if and only if one can choose at each root an eligible odd degree and a real decomposable vector from its corresponding cell (using just this positive diagonal orbit already suffices) so that the chosen vectors are linearly independent in W.

The reverse direction is immediate by support: if selected columns are independent, some square determinant of their coordinate matrix is nonzero, and a nonzero permutation term chooses distinct allowed coordinate labels, giving a Hall matching. This uses no assertion that Plücker coordinates are independent variables.

For the forward direction, fix a Hall matching S_x. Choose grade |S_x|. Starting from any strictly positive-on-bases representation in this grade, scale each column whose label is outside S_x by ε and each column inside S_x by 1. For ε>0 the vector has exactly the same support and lies in the same positive cell. The coefficient of e_(S_x) stays strictly positive; every other basis of the same size contains at least one outside element and its coefficient tends to zero as ε→0. Thus after arbitrary nonzero normalization the selected vector tends to e_(S_x). These limits are distinct basis vectors, hence independent; independence is an open condition, so all sufficiently small positive ε give independent actual cell vectors. This argument preserves all Plücker relations throughout and handles different grades by the orthogonal direct sum W.

One can also sum at each root one nonzero positive vector from *every* eligible degree, rather than select a grade. Treat its positive column scalings as independent variables per root (the same hull-column scalar may be used across its degrees). Every odd code S then has one nonzero coefficient polynomial of the form c_(x,S)Π_(i∈S) λ_(x,i). Different determinant permutations assign different subsets to at least one root's independent variables, hence different monomials; the coefficient from a matching is nonzero and cannot cancel. For an arbitrary subfamily, applying the same argument to its matched minor shows generic joint rank is exactly the maximum bipartite matching size. This is a statement about positive diagonal orbits and a symbolic determinant, not independent arbitrary Plücker entries.

Thus the open geometry Hall question has an exact reformulation as existence of independent Plücker vectors from a family of root-specific cyclic partition positroid supports. It may admit new arguments through the geometry of actual angular phases and positive Grassmannian cells. **The representation itself does not bound the maximum matching from below** without an additional geometric theorem; positivity alone does not solve inter-root Hall conflicts. The generic diagonal variables here are free per root, not claimed to arise from a single canonical global coordinate chart.

## 3. Independent finite controls

Run `node check.js`. The checker constructs integer-column-scaled Cauchy blocks and Vandermonde columns for all cyclic interval partitions of hull sizes h=3..10 into at least three classes, every eligible odd degree (including deliberately empty levels), and evaluates all maximal minors by exact fraction-free integer elimination. It checks the prescribed support and sign of every minor, including phase blocks crossing the original linear seam.

Separately it constructs actual planar GP stocks, verifies K=h, enumerates their maximal copoints and cyclic phase partitions, obtains all their exact permitted-code minors, computes a maximum bipartite matching, and chooses deterministic positive integer diagonal scalings for each root. Exact modular elimination of the resulting multi-degree wedge coordinates (prime 1,000,003) verifies rank equals matching size for the finite controls. A nonzero modular minor certifies a nonzero integer minor; rank cannot exceed support matching. These finite results supplement the general algebraic proof and do not settle the full geometric conjecture.

