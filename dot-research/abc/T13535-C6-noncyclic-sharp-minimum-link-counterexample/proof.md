# C6 — sharp minimum-link count N does NOT characterize cyclic neighborly polytopes

There is an actual GP neighborly 4-polytope with N=8 vertices and exactly eight minimum-link edges, attaining the newly proved universal count lower bound, but not combinatorially cyclic. In particular a natural equality-rigidity conjecture “s(P)=N iff P is cyclic” is false already at the first possible noncyclic vertex size.

Here are exact integer affine coordinates, zero-based labels:

8 32 -36 731711232
4552 27312 -29588 -9545798912
1138 13656 -13087 183573056
2276 0 0 0
0 2276 0 0
0 0 2276 0
0 0 0 2276
0 0 0 0

The standalone exact checker reconstructs these from a rank-three real Gale-sewing sequence of two lexicographic pairs. It independently checks all exact lex determinant signs, positive Gale row normalization with sum zero, and affine kernel coordinates. Then it enumerates actual 5-site affine GP determinants and 4-vertex strict supporting facets of the real P, checking all 28 original edges exist. The full actual supporting tetrahedral catalog is in control.json.

There are exactly twenty original tetra facets. The actual facet-degree histogram over all 28 edges is

  degree 3: 8, degree 4: 10, degree 5: 4, degree 6: 6.

By contrast actual cyclic C(4,8), independently enumerated in the checker from integer moment-curve vertices, has edge facet-degree histogram

  degree 3: 8, degree 4: 12, degree 5: 0, degree 6: 8.

Because the degree histogram is a face-lattice invariant these two actual polytopes cannot be combinatorially equivalent. The first has eight degree-three edges, exactly the minimum simplicial link count in d=4. Its minimum-link graph consists of the actual edges

  {27,07,36,16,25,15,34,04}

which form one 8-cycle, whereas the cyclic stock's degree-three edges form the two disjoint alternating 4-cycles. (Thus even the number of connected components of the minimum-link graph separates these two equality cases.)

Construction provenance: the real Gale double extension is the classical Padrol Gale-sewing method, A. Padrol, "Many neighborly polytopes and oriented matroids," Discrete & Computational Geometry (2013), DOI 10.1007/s00454-013-9544-7, Theorem 4.2, https://arxiv.org/abs/1202.2810 . Starting from e1,e2,e3,-(e1+e2+e3), use the listed exact signed sequences in control.json and integer powers of positive M to realize the same lex sign extension, q=[p^-,a1^-,a2^-] following each p. The normalization coefficients arise by adding the positive dependency of the extension pair to the previous strictly positive relation. This construction motivation is not needed for the geometric negative conclusion: all facets and distinctions are directly exact determinant checks on the displayed real coordinates.

This counterexample is distinct from the previous inscribed N=8 bank of s=9 that has no capped fractional 2-factor. Here N=8 is attained and a 2-factor exists, as required in dimension four by the earlier min-degree law plus equality. The structural equality rigidity, not the universal sharp inequality, fails. No inscribability is asserted for the present integer bank.

