# C6 — even neighborly chirotopes form a binary simplex-cocycle code; exact minimum real-polytopal distance

## 1. Main statement

Fix even dimension d=2m≥2, N≥d+3, and a fixed ordered label set [N]. For any actual GP m-neighborly convex d-polytope, write chi(K)∈{±1} for the sign of the homogeneous affine determinant on every sorted (d+1)-set K (the full chirotope). It is understood up to a global sign. Define binary coordinate x(K)=0 for chi(K)=+1, and x(K)=1 for chi(K)=-1. Then x lies in the linear binary cocycle code

  C_{N,d}={x: sum_{K⊂U, |K|=d+1} x(K)=0 mod 2 for every (d+2)-set U}.

This code has length binom(N,d+1), dimension binom(N-1,d), and minimum nonzero Hamming weight N-d. Its minimum-weight words are EXACTLY the stars of a fixed d-label set L, i.e. the support {L union {w}: w∉L}.

Among actual labeled GP even-neighborly polytopal oriented matroids, the minimum projective Hamming distance (minimum after allowing a simultaneous global sign on either chirotope) between distinct chirotope classes is EXACTLY

  N-d.

The lower bound is code-theoretic. Equality in the real geometric subclass forces the changed basis labels to be exactly the star of a SINGLE COMMON FACET L of the two original polytopes. The sharpness is geometric for every even d and N in the stated range and is established below using Padrol's classical real double Gale extension. No nonrealizable matroid is required. This distinguishes the even-neighborly class from a generic oriented matroid, whose ordinary mutation can flip a single basis sign. In particular a generic single-sign change between different real even-neighborly chirotopes is impossible.

A further exact reconstruction law holds for every fixed label v:

  chi(K) = product_{i∈K} chi((K minus {i}) union {v}),  v∉K.

All signs in this formula refer to SORTED label sets. Thus precise oriented determinant data on bases containing one label v determine the whole even-neighborly chirotope. Geometrically a fixed labeled vertex figure's complete oriented matroid (the contraction at v, appropriately translated to sorted signs) determines the original chirotope uniquely up to overall orientation. This does NOT claim the combinatorial face lattice of that vertex figure alone suffices. It is also a parity erasure law: at most N-d-1 unspecified sign coordinates cannot hide two distinct compatible neighborly chirotopes with all other signs fixed. This is an exact information-theoretic code statement, not a claimed efficient algorithm for realization or error correction.

## 2. Why the actual chirotope is a cocycle

Let U={u_0<...<u_(d+1)} contain d+2 labels. Its unique affine Radon dependence has coefficients whose signs, up to global reversal, are (-1)^j chi(U minus u_j). By actual m-neighborliness, both sign parts contain at least m+1 elements (a face of size≤m cannot have intersecting convex hull with disjoint labels); hence both contain exactly m+1. Consequently the product of the coefficient signs is (-1)^(m+1). The product of the alternating cofactor signs (-1)^j over j=0,...,d+1 is

  (-1)^((d+1)(d+2)/2)=(-1)^((2m+1)(m+1))=(-1)^(m+1).

Canceling gives product of all chi(U minus u_j)=+1. This is exactly the displayed binary parity constraint. Global reversal is harmless because d+2 is even.

For fixed v, the parity equation on K union {v} determines x(K) as the XOR of all d+1 coordinates x((K minus i) union {v}). Conversely one can freely prescribe the binom(N-1,d) coordinates on sets containing v in the ambient CODE (not necessarily in the geometric subclass), and define those not containing v by this formula. All parity constraints containing v then hold automatically. If U does not contain v, substituting the formulas into its parity constraint produces each coordinate on v union W, W⊂U of size d, exactly twice (the two choices of the omitted member of U\W), so it cancels. This proves the exact code dimension. In multiplicative notation the same formula is the asserted reconstruction law.

Contraction at an extreme vertex can be realized by a projective vertex figure: project along its affine homogeneous ray and normalize the other rays in a positive chart. The orientations of all its ordered d-subsets are the original homogeneous determinants with the v column added in a fixed position, up to a common nonzero orientation factor and known label-order signs; thus the complete oriented contraction provides exactly the data used by this formula. The classical rigidity of even neighborly oriented matroids from their FULL boundary complex is due to Shemer/Sturmfels; the present parity formulation is about complete oriented contraction data and should not be confused with combinatorial rigidity.

## 3. Exact minimum distance of the linear code and equality geometry

Let x≠0 be a cocycle, and choose one supported (d+1)-set K. For each outside label w, the parity equation on K union {w} requires at least one other support element inside that (d+2)-set, necessarily K minus some label plus w. These contributions for distinct w are distinct. Thus weight(x)≥1+(N-d-1)=N-d.

Suppose equality. For each w outside K exactly one additional support element K minus a_w plus w is present, and there are no other supported coordinates. For two distinct outside labels w,z, consider the parity equation on (K minus a_w) union {w,z}. It contains the supported K minus a_w plus w. No other support coordinate can lie in this set except possibly K minus a_z plus z, and that one lies in it iff a_w=a_z. Thus all a_w are the same a, and the support is exactly the star of L=K minus a. Conversely each such star satisfies all parity constraints (a (d+2)-set containing L contains exactly two star members, otherwise zero), and has weight N-d. This proves the sharp ambient-code distance and classification.

For two distinct real neighborly chirotope classes, their binary difference is a nonzero cocycle for either choice of global sign alignment. Thus their projective distance is at least N-d. At equality orient them so their actual difference is this minimum star L. Fix distinct labels w,z outside L. The Radon dependency on L union {w,z} has exactly two coordinates whose signs are reversed between the two chirotopes: the coefficient at w and at z (each corresponds to the complementary basis containing L). Both old and new Radon vectors are balanced m+1:m+1, so these two old coefficient signs must be opposite, and also the new ones are opposite.

In the OLD real point stock, let h be a nonzero affine functional vanishing on aff(L), a true (d-1)-plane by GP. Apply h to the Radon dependence: only the two coefficients at w,z contribute, with opposite nonzero signs. Hence h(p_w) and h(p_z) have the same strict sign. Since this holds for every pair of outside labels, all are strictly on the same side of aff(L); L is an actual simplex supporting facet. Exactly the same argument applies to the second point stock, with its own affine support plane. Thus equality forces a common facet in both actual hulls, not just an arbitrary d-subset.

Also, deleting any one label of L makes the two chirotopes identical on all remaining bases, because every changed basis required ALL labels of L. In this sense a nearest-pair variation is localized to a complete facet star, rather than a single affine determinant; the whole even-neighborly class requires coordinated simultaneous sign changes.

## 4. Exact sharp real examples in all dimensions by Gale sewing

Let ell=N-d-1≥2. Start with an actual convex polygon on ell+3 vertices, labeled in its cyclic order, for example integer points (i,i²), i=0,...,ell+2. Take a second stock obtained by interchanging two adjacent labels 0,1, while leaving all geometric points unchanged. For sorted triples the orientation signs differ EXACTLY when the triple contains both labels: if it contains at most one, its relative cyclic/sorted positions to every other member are unchanged. Thus in dimension two the difference support is the star of L_0={0,1}. Set U to the complementary ell+1 labels.

Take real Gale transforms of these two polygons in rank ell. By the standard complementary-minor dual chirotope identity, after a common orientation alignment their determinant signs differ EXACTLY on the ell-subsets wholly contained in U; all other rank-ell basis signs are the same. This identity can also be seen directly from the complementary maximal minors of the original affine-coordinate matrix and its kernel basis. Both Gale stocks are uniform balanced configurations.

We use the classical DOUBLE LEXICOGRAPHIC EXTENSION theorem of Arnau Padrol, "Many neighborly polytopes and oriented matroids," Discrete & Computational Geometry (2013), DOI 10.1007/s00454-013-9544-7, Theorem 4.2, https://arxiv.org/abs/1202.2810 . A rank-ell uniform balanced oriented matroid G remains rank-ell uniform balanced after adding a lexicographic extension p=[a_1^(epsilon_1),...,a_ell^(epsilon_ell)] on an ordered basis a_i, followed by q=[p^-,a_1^-,...,a_(ell-1)^-]. These are realizable when G is: in real coordinates a lex extension is a sufficiently small positive power combination of the successive signed vectors, so every determinant sign with the new row is exactly the sign of the first nonzero signed term.

Crucially, perform the SAME choice of a_i and epsilons in BOTH current Gale stocks, with a_1 chosen OUTSIDE the fixed set U (there are always such labels), and the remaining a_i any distinct old labels. For each (ell-1)-subset F of current labels, the sign of the new determinant using p is the first nonzero epsilon_i times the old determinant on F append a_i. If F⊂U, then a_1 outside U implies this very FIRST determinant is nonzero and has the SAME sign in the two stocks. If F contains any outside-U label, every possible nonzero determinant already contains an outside-U label, and all such old signs coincide by induction (ordering is handled by the same permutation parity in both stocks). Thus ALL newly introduced p determinants coincide. For the q extension the first label p is itself outside U; repeat the identical argument, including F containing p. All new q determinant signs coincide too, and the old signs never change. The difference support remains EXACTLY all ell-subsets of the original fixed U. This is an exact lex sign argument, not a generic numerical perturbation approximation.

Repeat m-1 such pairs. Rank remains ell, the label count becomes ell+3+2(m-1)=ell+2m+1=N, and the dual affine dimension is 2m=d. Both final balanced real uniform Gale stocks give actual GP neighborly even-dimensional polytopes. The real realization can be seen directly: start from original Gale rows summing to zero. Realize the two extensions using integer positive powers M_p,M_q by

  p=sum_{i=1}^ell epsilon_i M_p^(ell-i) g_{a_i},
  q= -M_q^(ell-1) p - sum_{i=1}^{ell-1} M_q^(ell-1-i) g_{a_i}.

After each pair, if old row weights form a strictly positive relation summing to zero, adding the displayed relation involving p,q and a_i gives another strict positive relation on ALL current labels. Thus positively rescale the rows by these weights to make their sum zero; this does not alter determinant signs. The orthogonal complement of their rank-ell column space has dimension d+1 and contains the all-ones vector. Choose that as affine row and any completing d independent rows to get actual real affine vertex coordinates. Gale uniformity gives original affine GP by complementary minors; perfect Gale balance yields actual m-neighborliness by the standard neighborly/balanced duality, or directly because every actual Radon circuit has the perfectly balanced cocircuit signs. Strictly positive support of all low-cardinality subsets follows by the same separation criterion; each original singleton is an extreme vertex. Hence the outcome is an actual full-dimensional convex neighborly polytope.

In the final dual chirotopes the changed ell-subsets of U correspond exactly to all primal (d+1)-bases containing L=[N]\U, of size d. There are ell+1=N-d changed signs, and no other changes. By Section 3, this realizes the sharp minimum distance between distinct labeled real chirotope classes. In particular L is a common actual facet as verified geometrically above. For the projective ± convention, the complementary distance is total bases minus (N-d), and cannot be smaller by the already proved universal lower bound (one can also compare explicitly). This completes sharpness for every d even and N≥d+3. The construction is not asserted to be inscribed.

## 5. Actual exact determinant replay

check.js independently reconstructs 14 pairs of real GP neighborly polytopes from ell=2,3,4,5 and even d up to 8, starting with the two adjacent-swap integer polygons. It aligns their actual Gale determinant signs, chooses explicit integer lex power combinations (doubling the powers only until every relevant determinant sign equals its first nonzero prescribed signed term), and verifies the exact fixed-U sign difference at each stage. Every actual Gale cocircuit is checked for perfect balance. It computes positive weights as in the analytic proof and a direct integer basis of the affine kernel with all-ones row, then enumerates all physical original supporting facets and verifies the actual complete m-skeleton. No abstract sign-only model is substituted for real geometry.

All 14 physical pairs attain exact Hamming distance ell+1=N-d; the changed primal basis set is exactly the claimed star of a true common supporting facet in each pair. The controls additionally check every (d+2)-set parity equation and the full reconstruction formula for EVERY fixed label and EVERY basis not containing it. 2,072 exact balance checks, 3,091 lex determinant trials, 2,052 dual sign comparisons, 4,104 physical basis determinant checks, 2,052 complete physical-pair sign comparisons, 2,072 parity checks and 15,712 one-vertex reconstruction identities. All integer-cofactor and actual-facet tests pass. The biggest control d=8,N=13 has 715 actual basis signs per stock and achieves distance 5. The sharp theorem is independent of these bounded controls.

The mathematical scope is pure real combinatorial geometry and exact oriented-matroid sign coding. It does not assert unrestricted C6 facet independence, computational realization algorithms, or neighborliness-preserving paths via individual one-sign mutations.

