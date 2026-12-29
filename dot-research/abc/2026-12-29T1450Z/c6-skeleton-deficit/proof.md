# C6: exact skeleton-deficit identity for non-simplex four-polytopes

This is a complementary global incidence identity to v5, 13-defect.tex. It controls density of the 1-skeleton rather than just the sum of facet sizes, and applies to arbitrary convex four-polytopes, inscribed or not. It does not establish a high-transversal construction without simplex facets.

## Statement

Let Q be a four-dimensional convex polytope with n vertices, e edges, and N0 unordered vertex pairs that share no facet. For each facet F (a convex three-polytope) let k_F be its vertex count and h_F its number of two-dimensional faces. For every ridge G of Q let s_G be its number of vertices. For any integer K≥4 such that every facet has k_F≥K, the following identity holds:
\[
 n(n-1)+(K-4)n-(K-2)e
 =
 2N_0+\frac12\sum_F(k_F-K)(h_F-2)
 +\frac12\sum_{F}\sum_{G\subset F}(k_F-s_G)(s_G-3).
\]
The inner sum is over the two-dimensional faces of F, hence each ridge of Q is considered in its two incident facets. All terms on the right are nonnegative. Consequently
\[
 e\le \frac{n(n-1)+(K-4)n}{K-2}.
\]
In particular for no simplex facets (K=5), e≤n²/3 and asymptotically at most 2/3 of all vertex pairs are edges. More generally fixed minimum facet size K bounds the asymptotic skeleton density by 2/(K-2).

Equality holds if and only if all facets have exactly K vertices, every ridge is triangular, and every pair of vertices shares some facet (not necessarily an edge). Then the number of facets must be n(n−3)/((K−2)(K−3)); for K=5 this is n(n−3)/6, and n is divisible by three. These are necessary conditions for extremality, not a claim that such polytopes exist at any n.

Near equality is also quantitative: if the left side is at most D, then N0≤D/2, the sum of weighted size excesses ∑(k_F−K)(h_F−2)≤2D, and the total weighted nontriangular-ridge defect is at most 2D.

## Proof

Write M=binom(n,2)−e for the number of nonedges of Q. For a facet F write e_F for its number of edges, I_F for its nonedge pairs on no proper face of F, and B_F for its nonedge pairs sharing a proper face of F. The latter pairs are precisely diagonals of two-faces, with no duplication: a nonedge pair sharing two proper two-faces would lie in their intersection, which has dimension≤1 and therefore be an edge. Hence
\[
 B_F=\sum_{G\subset F}s_G(s_G-3)/2,\quad
 I_F+B_F=\binom{k_F}2-e_F.
\]
A nonedge of Q lies in zero, one, or two facets: its minimal containing face has dimension at least two, and a two-face belongs to exactly two facets. If it lies in one facet it is an interior nonedge I_F; if it lies in two it is a polygon diagonal counted twice in B_F (the facets' common ridge). Thus for \(\Delta_F=I_F+B_F/2\) we have the exact budget
\[
 M=N_0+\sum_F\Delta_F.
\]

For one facet, abbreviate k,h,e_F. Euler and face-edge incidences give e_F=k+h−2 and
\[
 r=\sum_{G\subset F}(s_G-3)=2e_F-3h=3k-6-e_F=2k-6-(h-2).
\]
Its total nonedge count is (k−3)(k−4)/2+r. Subtract half its polygon diagonal count:
\[
\begin{aligned}
\Delta_F
 &= (k-3)(k-4)/2+r-\tfrac14\sum_{G\subset F}s_G(s_G-3)\\
 &= \tfrac14(k-4)(h-2)+\tfrac14\sum_{G\subset F}(k-s_G)(s_G-3).
\end{aligned}
\]
All terms in the final defect sum are nonnegative, since 3≤s_G≤k−1 for a proper face of a three-polytope. By four-dimensional Euler, each ridge being in exactly two facets gives
\[
 e-n=\tfrac12\sum_F(h_F-2).
\]
Summing the local identity, split k−4=(K−4)+(k−K), substitute M=binom(n,2)−e, and multiply by 2. This gives the stated identity.

For equality, each summand must vanish. Every h_F−2>0, so all k_F=K. Every k_F−s_G>0, so each s_G=3. N0=0 is precisely the cofacial-pair condition. Conversely these three conditions clearly suffice. With all triangular ridges h_F=2K−4, the Euler relation gives e−n=(K−3)f_3; substituting equality yields the number of facets. The K=5 congruence follows from e=n²/3 being an integer.

## Exact control

The accompanying replay independently enumerates boundary facets using exact integer affine determinants, computes all proper-face closures by literal intersections of facet vertex sets, and checks global edge, ridge, twofold-incidence, nonedge, and local diagonal-deficit counts. It includes simplicial controls as well as multiple all-nonsimplex families: a tesseract, the 24-cell, products of polygons, and prisms over octahedra. The checker tests the equality for every admissible K on each bank. No claim that the displayed coefficient is attained asymptotically is made.
