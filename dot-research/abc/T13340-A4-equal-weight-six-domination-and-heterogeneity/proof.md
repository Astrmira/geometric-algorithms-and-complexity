# The free-reprojection pair-depth matrix principle does hold for six equal-weight sites

This is an exhaustive finite theorem with a complete small exact enumeration, distinct from the false weighted statement. Given any six equal positive weights and any lifted point stock in R³, there exists an all-lower-visible stock with the same labels and weights, with arbitrary new projected positions/heights, whose every downward pair depth is no greater than the old one. Together with the elementary n≤5 theorem it covers n≤6 for equal weights. Arbitrarily small weight heterogeneity already breaks n=6 (separate explicit six-site weighted counterexample).

## 1. Reduction to general position and a finite sign problem

Select one strict attaining cap witness for each of the 15 old pairs (finite traces). Small perturbation preserves these caps and can remove all projected collinear triples and lifted coplanar quadruples. It suffices to dominate the perturbed stock.

Represent the six lifts by the homogeneous columns a_i=(x_i,y_i,z_i,1), append a seventh column a_6=(0,0,1,0). The resulting 4×7 matrix has every four distinct columns independent: nonzero minors with the sentinel are exactly projected oriented area determinants and those without it are lifted volume determinants. Its rank-three complementary row-space (kernel) representation has seven columns b_i with every triple independent. By complementary minors, up to common sign,

    χ_4(I)=sign(I,J) χ_3(J),   J=complement I

for ordered quadruple I and sorted complementary triple J, where sign(I,J) is permutation parity and χ_3 is the determinant sign of the b-columns.

All rank-three sign patterns can be covered exactly by elementary normalization. Choose a pivot a, a second column b, and sign-reorient the others so χ(a,b,j)>0. In the two-dimensional quotient by b_a, these directions are in the same open semicircle; angularly sort to obtain normalized χ(0,i,j)=+ for 1≤i<j≤6. Thus 20 triple signs on labels 1..6 remain unspecified.

Every such realizable sign vector satisfies the 105 necessary three-term Grassmann–Plücker tests, for each a and each ordered b<c<d<e distinct from a:
    {χ(a,b,c)χ(a,d,e), −χ(a,b,d)χ(a,c,e), χ(a,b,e)χ(a,c,d)}
must contain both signs. This follows from the rank-two determinant identity in the quotient by b_a.

The verifier exhausts 2^20 sign strings. Exactly 908 survive. Enumerate reorientation/label orbits of these normalized strings by choosing any pivot a, anchor b, signs s_a,s_b; for all other j put s_j=s_a s_b χ(a,b,j), sort the remaining labels by their reoriented pivot determinants, and re-encode. This covers all normalized representations of a given reorientation/label orbit (the normalization of every such representation uniquely fixes the remaining signs and order). The 908 accepted strings fall into 11 disjoint orbits, with representatives

    0,1,3,19,23,31,1055,1087,1151,3088,3120,

and respective sizes 12,84,168,84,84,84,56,56,168,84,28.

There is no need to assume that the sign tests suffice abstractly: the verifier checks a literal integer vector configuration for each of the 11 representatives. These use b_0=(0,0,1), b_i=(1,t_i,z_i), with the following arrays t,z:

    0: t=0,3,8,13,42,56; z=-45,-11,24,44,46,3
    1: t=0,8,27,45,49,65; z=-4,3,20,33,31,22
    3: t=0,30,57,74,104,112; z=-28,-14,30,44,6,-37
    19: t=0,30,34,39,63,75; z=-21,4,16,30,-3,-28
    23: t=0,23,39,58,70,88; z=32,19,38,43,39,-43
    31: t=0,23,32,54,81,86; z=27,-6,30,43,26,-32
    1055: t=0,12,19,21,48,75; z=-40,-49,2,44,28,-50
    1087: t=0,26,37,38,61,81; z=-13,-42,9,34,48,24
    1151: t=0,24,54,62,84,107; z=33,-34,5,43,37,17
    3088: t=0,14,28,50,61,80; z=-50,-28,-17,26,15,-24
    3120: t=0,12,40,41,58,88; z=-17,-3,-4,28,46,-45

They have exactly the required normalized determinant signs. Thus every candidate in the enumeration is realizable and every arbitrary actual generic stock is included.

## 2. Complete downward trace extraction from the primal signs

For each representative derive the primal alternating signs χ_4 by the complementary-minor formula above. For any triple zero-set Z, there is a nonzero primal row functional zero exactly on those three columns, whose remaining signs are χ_4(Z,j) (and the opposite functional gives the opposite signs). Independently assigning either sign to each zero by small perturbation realizes all 8 strict topes adjacent to this ray. This enumerates every strict tope: its cone closure is a full-dimensional pointed polyhedral cone in rank four (column span gives no lineality), hence has a ray where three independent inequalities are equalities. Genericity gives exactly three.

Mark each of the seven elements in turn as infinity a. Within row functionals zero on this sentinel, the other six strict signs are the feasible affine charts. They can be enumerated by the same ray argument restricted to the three-dimensional subspace of functionals zero on sentinel: every nonempty strict-sign chamber in this subspace is pointed and has an extremal ray where two other columns are zero. Thus take the triple-zero cocircuits containing a and independently complete their other two zeros. There are 32 chart orientations. For each, reorient the six original columns so the chart functional is strictly positive on all six. Reorient the infinity column by either sign.

All these objects really have physical affine stock representations: choose a rational basis for the complementary row-space of the displayed integer Gale matrix, implement the column signs, and choose a rational row functional realizing the strict feasible chart. Rescale the six columns by its positive values. Choose two coordinate functionals annihilating the infinity column and a third one positive on it, together with the chart row, as a basis of row functionals. Then the six columns have affine form (x,y,z,1) and the infinity column is a positive multiple of (0,0,1,0). This is rational realizability, not abstract data alone.

A strict downward cap is now exactly a strict primal tope negative on the marked infinity element; its positive ordinary elements are precisely its finite trace. In every generic six-stock trace bank there are 42 distinct masks. We enumerate every reorientation and every possible infinity marker. The 4928 raw banks reduce to 2432 fixed-label distinct banks, then 1221 classes modulo the six-label permutations, including 174 all-visible classes (every singleton admitted), and 1047 hidden classes.

## 3. Pair-depth comparison certificate

For every class compute its unweighted pair-depth vector of 15 integers by minimizing cardinality over the trace masks containing each pair. Enumerate every relabeling of every all-visible class, giving 15957 distinct all-visible pair-depth vectors (permutation of labels, not arbitrary sorting of depth values).

For each of the 1047 hidden classes the deterministic comparator finds one of these all-visible vectors coordinatewise no larger. The replay reports 297449 candidate-vector comparisons under the documented order. This is a complete finite certificate, since the preceding linear determinant enumeration covers every true generic stock and every chosen all-visible representative is physically realizable. The degenerate original stock case follows by the perturbation at the start.

This does not prove general unweighted domination at n≥7, any weighted matrix theorem, or a global A4 max-depth equality in the limit.