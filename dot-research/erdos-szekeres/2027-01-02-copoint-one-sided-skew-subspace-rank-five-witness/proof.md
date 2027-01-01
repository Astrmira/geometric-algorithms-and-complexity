# One-sided skew subspace representation: explicit rank-five geometric witness beyond the bidirectional minrank obstruction

**Status:** An exact positive instance of the weak directed/skew exterior-power mechanism, not a universal construction. The same six-root true tropical graph was already proved to have ordinary two-direction fitting minrank at least six over every field. The one-direction rank parameter below is exactly five over the rationals. Thus the former minrank obstruction does not rule out all skew-subspace/exterior approaches.

## 1. One-sided setup and exterior-power theorem

Use a genuine inflated three-role graph H: each root has three pairwise adjacent copies, and between two distinct roots its nonadjacent cross-copies lie in the union of one row and one column, dictated by the two opposite directed maximum-coordinate classes. Such graph is an actual triangular-hull three-copoint geometry by the exponential-barycentric bridge.

Choose any total order of the roots. A one-sided fitting matrix M over a field has a nonsingular diagonal 3×3 block at each root (we will actually make it diagonal with nonzero diagonal entries), and for each later root y and earlier root x, M_{(y,r),(x,s)}=0 for every adjacent pair of the corresponding roles. The block in the reverse direction is unrestricted. Since the allowed entries of each lower off-diagonal block are contained in one row and one column, its determinant is zero. Therefore the submatrix of the third compound indexed by the root triples in the prescribed order is upper triangular with nonzero diagonal, of rank N_inner. If M has rank d, its third compound has rank binom(d,3); this follows directly from the rank factorization and exterior-power identity. Hence
    N_inner≤binom(d,3).
No conditions on the reverse blocks are needed. A maximum clique of size g also supplies a nonsingular triangular submatrix of size g when its vertices are ordered by root order and same-root entries are diagonal nonzero, so this one-sided rank convention still has lower bound g for such a diagonal-block witness.

Equivalently let M=R C be a rank-d factorization and let U_x⊂F^d be the span of the three column vectors at root x. The three row functionals at x are independent on U_x by its invertible block; put V_x equal to their common kernel. Then dim U_x=3, dim V_x=d−3, U_x∩V_x={0}. For every earlier x and later y, the block singularity implies U_x∩V_y≠{0}. This is the skew subspace configuration whose exterior-power proof is the triangular argument just given (a version of the classical Bollobás–Lovász/Frankl set-pair mechanism). It is materially weaker than requiring all cross-role adjacency zeros in both directions. The previous all-field linear gap in two-sided graph minrank does not automatically transfer.

## 2. A local-coloring sufficient criterion and explicit polynomial rows

Suppose the role graph has some proper coloring γ by a finite palette (which need not have only d colors), and some root order, such that for every role vertex v its set S_v of colors of adjacent vertices in *earlier* roots together with colors of the two other roles at its own root has size at most d−1.

Choose distinct scalar palette values t_c in a field of sufficient size. For each role vertex v use the polynomial
    p_v(t)=∏_(c∈S_v)(t−t_c).
The degree is at most d−1, and p_v(t_(γ(v)))≠0 by properness of the coloring. Set M_{v,w}=p_v(t_(γ(w))). These evaluations enforce all one-sided zeros and both off-diagonal zeros at a common root. Since all row polynomials lie in the d-dimensional polynomial space of degree≤d−1, the matrix factors through that space and has rank at most d. Over the rationals one may simply use the integer palette values 0,1,..., even when the proper coloring uses more than d colors. There is no denominator issue; diagonal entries need not be one.

Thus an ordered-local-coloring construction, not ordinary clique-tight coloring, suffices for the desired weak rank bound. The number of earlier conflicting colors rather than the total palette size matters.

## 3. Concrete six-root positive witness

Use exactly the previous true six-root bank in normalized integer tropical coordinates:
    (0,0,0), (10,5,0), (12,10,0),
    (13,9,0), (30,60,0), (60,30,0).
Its inflated clique number is g=5; the exact table and all-field two-sided minrank≥6 were independently established in the preceding packets. Roles are indexed by 3x+r, with roots and roles zero-based.

Use the following root order:
    2, 3, 4, 1, 5, 0.
Assign the three colors at each root respectively:
    root 0: 0,4,2
    root 1: 5,1,2
    root 2: 0,1,2
    root 3: 0,1,3
    root 4: 4,1,0
    root 5: 5,0,2.
This uses six colors, not five. It is an exact proper coloring of the graph. The resulting earlier forbidden-color-set sizes, in role-index order 0,...,17, are
    3,4,4, 4,2,4, 2,2,2, 3,2,3, 4,4,2, 4,4,3.
Thus all row polynomials have degree at most four. The displayed order, colors, and integer palette t_c=c specify the entire 18×18 integer evaluation matrix explicitly, without any numerical solving or root finding. The accompanying control.json additionally lists every degree set and every matrix entry. The checker verifies every required zero, proper-color restriction, and diagonal nonzero.

In prescribed root order the exact third-compound principal root-triple block is
    [-4,  -12,   24,  -24,   -60,    32]
    [ 0,   72, -288,    0,   720,  -288]
    [ 0,    0, -576, 1440,     0,     0]
    [ 0,    0,    0, 2880,  7200,     0]
    [ 0,    0,    0,    0,-21600,  4320]
    [ 0,    0,    0,    0,     0,  2304].
Every entry is computed by exact determinant arithmetic, and all six diagonal entries are nonzero. There is also a five-clique [1,2,3,6,7] with a corresponding triangular ordered submatrix determinant 34560, so the evaluation matrix has rank exactly five, matching the upper polynomial-degree bound. It is not an ordinary two-sided fitting matrix: for instance the adjacent reverse-direction pair (row4,column1) has value −2, and the full list of such nonzero reverse entries is intentionally not constrained.

The corresponding subspace witness is equally explicit. The column at integer color c is (1,c,c²,c³,c⁴)ᵀ∈Q^5, and the row is the coefficient vector of the displayed polynomial. At each root its three distinct colors give three independent Vandermonde columns; the three polynomials give an invertible diagonal pairing on their own triple. Thus U_x of dimension3 is disjoint from V_x of dimension2, and every earlier U_x intersects later V_y nontrivially by the verified determinant table. This gives a real, rational skew-subspace realization in dimension five for a graph where every bidirectional fitting representation needs at least six. The distinction is not merely conjectural.

## 4. Ordering matters; current constructive scope

The witness arose from a finite exact ordered-local-coloring search for the six-root bank. If the roots are put in any of the six natural coordinate orders (increasing or decreasing one of a,b,c), a complete local-color search at d=5 fails. A search over arbitrary root permutations, in deterministic lex order, finds the displayed successful order at the 304th order. The local coloring search assigns root roles one at a time, enforces properness against previously colored adjacent vertices and distinctness within each triple, and checks all three earlier-neighbor-color-set size conditions when the triple is finished. Fresh colors can always be renamed according to their first occurrence, so only one new color option at a step is necessary for completeness of an ordered search. This finite search supports a genuine ordering dependence of this sufficient construction, not a universal necessary condition for all low one-sided ranks. The primary proof and checker above depend only on the displayed successful witness, so no exhaustive search assumption is needed for their conclusion. The optional search-check.js replays the six ordered failures and the lex-order positive search without a cutoff on these completed instances; the primary integer matrix and determinant check is check.js.

General two-sided minrank counterexamples do not invalidate this mechanism, as the explicit witness demonstrates. Conversely a single successful small stock does not prove that ordered-local colorings with d=g always exist, nor that some more general one-sided fitting matrix of rank g always exists. The unresolved global ES occupancy must not be described as closed. The natural question is now the existence of a geometry-derived order and rank mechanism for this weaker triangular determinant condition, or a true growing obstruction to it.
