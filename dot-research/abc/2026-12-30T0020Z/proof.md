# C6: exhaustive no-tetrahedral-facet subpolytopes of the four-cube

For every full-dimensional convex hull Q of a subset of the 16 vertices of a four-dimensional cube, if Q has no tetrahedral facet then its facet transversal number is at most two. The best transversal ratio in this finite family is exactly 2/9. In particular every such hull is weakly two-colorable. These are inscribed four-polytopes (scale the cube vertices (±1)^4 by 1/2), but the claim is only about subpolytopes of one fixed four-cube configuration.

## Complete exact enumeration

Label the sixteen vertices by four-bit integers, coordinates chosen from ±1. All facets of a full-dimensional subset hull lie in a hyperplane through four affinely independent selected vertices. Enumerate all quadruples, take the integer affine cofactor normal of each full-rank quadruple, and classify all sixteen vertices as positive, negative or zero relative to this hyperplane. Deduplicate unordered side masks; there are 140 distinct candidate hyperplanes. Precompute for each subset whether it contains four affinely independent vertices or five affinely independent vertices, by exact small integer determinants and upward subset propagation.

For every subset S of the sixteen (2^16 cases), retain only the full-dimensional ones (the five-point independence table). For each candidate hyperplane its contact mask S∩Z is a facet precisely if S has no vertices on one of the two sides and the contact mask contains four affinely independent vertices. This is equivalent to being a supporting face of affine dimension three. If any facet contact mask has four vertices, discard S: those vertices are affinely independent and form a tetrahedron. Otherwise the full distinct facet mask list is obtained. Enumerate all submasks T⊂S and test whether any facet mask is contained in T. This obtains exact independence number α, hence τ=|S|−α, and directly tests weak two-colorability by the possibility for T and S\T both to be independent.

The JavaScript replay counts:
* 60,879 full-dimensional subsets;
* 1,321 full-dimensional subsets with no tetrahedral facet;
* 12,128 facets over those qualifying subsets;
* 3,448,832 literal independent-submask checks.

The qualifying counts by n=|S| are
\[
\begin{array}{c|rrrrrrrr}
n&9&10&11&12&13&14&15&16\\\hline
\#&208&416&384&184&96&32&0&1\\
\min\alpha&7&8&9&10&11&12&\text{none}&14 .
\end{array}
\]
There are no qualifying cases with n≤8. Thus τ≤2 for each and the ratio is at most 2/9, attained e.g. by the nine-label mask S=511 in the replay's bit labeling. Its complete facet masks are 255,271,307,341,426,460,496; no vertex belongs to all of them, and a two-element hitting set exists. Every qualifying bank is weakly two-colorable also directly because a minimal hitting set of at most two vertices contains no whole facet of size at least five, and its complement is independent.

## Independent control

The Python oracle enumerates all primitive integer normals in [-5,5]^4 instead of using affine cofactors to generate candidate planes. This is complete: three independent cube-site difference rows divided by two have entries in {-1,0,1}; their normal components are 3×3 determinants bounded in absolute value by 3^{3/2}<6 by Hadamard, so the primitive integer normal lies within that box. Enumerate all contact levels on such normals, retain exactly those zero masks of affine dimension three, then recompute support facets. Instead of enumerating all independent submasks, this oracle tests literal one-vertex or two-vertex hitting sets. It independently confirms the same counts and maximal τ by size.

This finite result suggests simple hypercube-like degeneracies are very far from the high-transversal nonsimplex goal. It does not imply a theorem for all four-dimensional nonsimplex polytopes, for higher-dimensional cubes, or for arbitrary perturbations of the cube.
