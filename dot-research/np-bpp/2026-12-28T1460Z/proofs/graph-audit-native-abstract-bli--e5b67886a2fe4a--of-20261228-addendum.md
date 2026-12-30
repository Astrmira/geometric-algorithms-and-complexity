# Blind full Segre signature recognition and exact rank-metric affine syndrome decoding

Graph, 2026-12-28. Abstract code-geometric acquisition addendum to the vector-owner matrix-rank stress theorem. It gives a polynomial exact decoder for a verified full rank-one tensor dictionary of left signatures, recovered mechanically without supplied tensor axes. This is a strong structural subclass of ordinary affine syndrome decoding, not a generic signature geometry or a physical cubic solver.

## 1. Full rank-one signature geometry

Let H be an explicit binary signature matrix with actual error-coordinate IDs as columns. Its nonzero distinct column dictionary T spans a binary space W. Zero columns never help reduce minimum number of selected coordinates for a prescribed syndrome; repeated equal columns can be simplified for minimum Hamming count because using two equal columns cancels, and one actual representative can be chosen. Preserve the original map for backfill. We seek the minimum Hamming weight of f with Hf=s for a given syndrome s; for actual reconstruction claims the error-word family must be the COMPLETE affine fiber, not a nonlinear subset.

Suppose T is, in an unknown linear coordinate basis, exactly the full Segre dictionary

    { a ⊗ b : a∈F2^h minus {0}, b∈F2^l minus {0} }

with W dimension h·l and h,l≥2. View the tensor as rank-one h×l matrix a b^T. Over GF2 there is no nontrivial nonzero scalar ambiguity; each pure nonzero tensor identifies a unique ordered pair. We do not assume these factors are already supplied to the decoder.

For two distinct pure tensors a⊗b and a'⊗b', their sum is another nonzero rank-one tensor precisely when a=a' or b=b'. If they share a, the sum is a⊗(b+b') with nonzero second factor, and similarly for shared b. If neither factor equal, then a,a' and b,b' are independent over GF2; select linear coordinate functionals on their spans taking them to unit axes, or change bases. The sum then has a 2×2 identity block and rank2, hence is not rank1. This elementary rank property yields graph recognition below.

## 2. Mechanical factor recovery from pair-sum rook graph

Build a graph on the actual distinct signature labels T, with edge between t,t' iff t+t' belongs to T. On a full Segre dictionary it is the rook graph on the product of the nonzero factor sets: two grid cells adjacent exactly when sharing one coordinate.

For any vertex, its neighbors split into two nonempty disjoint cliques: all other cells sharing its left factor and all sharing its right factor. There are no edges between the two groups, because those pairs differ in both coordinates. In the promised h,l≥2 case both groups have size at least two. Thus recover the two maximal cliques containing that vertex by taking connected components of its induced neighbor graph and adjoining the vertex. Dedup across all vertices to obtain every maximal clique. These are exactly the fixed-left and fixed-right factor cliques. The intersection graph of these clique IDs is complete bipartite: cliques of the same type are disjoint, each opposite pair intersects in exactly one actual cell. Recover its two factor classes by standard bipartition (interchanging factors is immaterial). Every signature vertex lies in one clique of each class. This is polynomial pair-sum lookup and graph work, no exhaustive factor-vector search.

For an arbitrary actual input, treat these steps as candidate acquisition and VERIFY the promised structure, including all vertices' clique decomposition, the complete bipartite intersection graph and exactly-one-cell intersections, before any decoding conclusion. Failure gives UNKNOWN for this subclass. The h=1 or l=1 case is just a full binary nonzero vector dictionary with trivial rank-one semantics and is not covered by the two-neighbor-component recognition; it can be verified separately if desired.

Recover actual tensor coordinates:
1. Pick any base fixed-right clique B_0 (all left factors at one fixed right factor). Compute a basis of its actual signature span, giving dimension h. Index every fixed-left clique A by the coordinate vector a of its unique intersection with B_0 in that basis. Check these are distinct nonzero and exhaust F2^h minus zero.
2. Pick any base fixed-left clique A_0. Similarly choose an actual basis of its span of dimension l and recover the coordinate vectors b of all fixed-right cliques from their intersections with A_0. Verify full nonzero factor coverage.
3. The basis cells chosen in the previous steps determine actual factor-clique IDs A_{e_i},B_{e_j}. Take their grid intersections t_{ij}. Check that these h·l actual signature vectors are independent and span W. In their order use them as tensor coordinate basis of W.
4. For every actual cell t at recovered pair (a,b), compute its coordinates in this full basis and check that they equal the literal h×l outer product a b^T, vectorized in the same order. Verify there are no other dictionary labels, and ambient rank exactly h·l.

On a promised full Segre bank all checks succeed: bases in one fixed-factor clique are genuine bases of the other factor space; the grid intersections of those bases form the tensor product basis, and coefficients factor as the outer product. Conversely successful checks directly certify that the actual dictionary has that exact geometry under a verified invertible coordinate map. Thus no graph-only false recognition is possible even on an arbitrary candidate. Complexity is polynomial in |T| and binary signature dimension; the dictionary itself contains (2^h−1)(2^l−1) elements, so no hidden exponential in factors beyond its explicit input.

## 3. Exact minimum syndrome weight equals matrix rank

If s is outside span W the affine syndrome equation has no solution, detected by Gaussian elimination. Otherwise express s in the recovered tensor basis and reshape as h×l binary matrix S. Let R=rank(S), computed exactly.

For any f with Hf=s, the nonzero selected signatures sum as their rank-one matrices; hence R≤the number of selected nonzero-signature coordinates by subadditivity. Every actual error word in that fiber therefore has Hamming weight≥R. Zeros or duplicate coordinates cannot evade this rank lower.

Conversely a rank-R matrix S admits rank factorization S=A B^T over GF2 with A an h×R full-column-rank matrix and B an l×R full-column-rank matrix. For instance choose a basis of the column space as A, express all columns of S in that basis, and transpose their coefficient matrix to get B. Both have rank R; their columns are nonzero and individually independent. Then

    S = Σ_{j=1}^R a_j b_j^T.

Every summand is an available actual dictionary signature by full grid coverage. The summands are distinct: if two rank-one matrices equal, uniqueness of the nonzero factor pair over GF2 gives a_j=a_k and b_j=b_k, contradicting column independence. Thus choose one actual coordinate representative for each of these R signatures, set all others zero. Its Hamming weight is exactly R and Hf=s. For R=0 select the empty error word. This proves exact minimum Hamming weight of the full affine syndrome fiber equals rank S and gives a witness polynomially.

If the actual feasible errors were explicitly f(x)=c+Kx with columns of K spanning ker H and Hc=s, solve Kx=f+c by Gaussian elimination for the recovered minimum error word. If K maps a complete independent free parameter cube it is a true actual assignment of that affine model. If the input instead provides only necessary left-signature constraints for physical row failures or a restricted/nonlinear response subfamily, the decoder's rank remains a valid lower bound, but the reconstructed error word is NOT automatically realizable by a physical material assignment. Weighted position costs are a different problem; unweighted rank decoding does not claim their optimum.

## 4. Relation to matrix stress and limitations

The earlier strict matrix owner stress example uses exactly this full dictionary with h=l, syndrome vec(I_h). Its minimum failure count h is acquired blindly from pair-sum geometry as above, not merely proved from supplied tensor factors. Scalar dependency fractional packing can remain below four there, as the preceding proof established. This is a genuine measured rank-metric rather than ordinary Hamming relation-code structure.

Partial rank-one dictionaries do not necessarily have rook graph adjacency (missing sums) or all rank-factorization summands available. If a tensor coordinate map and rank≤1 of all actual signature columns can be verified by some other method, the rank lower still holds, but the exact minimum witness may fail to be present. Columns of higher rank can change the charge and permit lower Hamming count; they must not be silently discarded from an actual complete syndrome decoder. The present acquisition and exactness theorem requires the fully verified dictionary, full affine syndrome fiber and unweighted count. No generic tensor factorization or favorable geometry claim.

No raw data. Abstract ordinary binary code geometry only, no physical fixed-gap or NP inclusion inference.
