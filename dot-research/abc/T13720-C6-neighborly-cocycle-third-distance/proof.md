# C6 — exact third chirotope-distance layer in every even dimension, with a genuine geometric rank-two exception

## 1. The theorem: ambient parity code versus actual geometry

Let d=2m≥2 and N≥d+3. Put ell=N-d-1≥2. A vertex of the geometric comparison space is a labeled actual general-position neighborly convex d-polytope on N points, represented by its affine chirotope modulo the two overall orientation signs. Its distance to another is the projective Hamming distance, the smaller of the two possible sign-difference counts over all (d+1)-subsets.

The first two positive distances are ell+1 and 2ell, as proved in the preceding packets. The exact THIRD distinct positive distance in the ambient binary parity cocycle code is

| ell | third code distance |
| --- | --- |
| 2 | 5 |
| 3 | 8 |
| 4 | 9 |
| ≥5 | 2ell+2 |

In the actual real neighborly geometry ALL these third distances are attained, except when ell=2 and N≥7. In that case distance 5 is impossible in actual geometry and the actual third distance is 6. Thus already the third layer separates the ambient linear code from its realizable geometric subset, despite sharp equality at the first two layers.

In addition, the third code layer has the following support structure:
* ell=4: exactly a balanced 3:3 cut in K6 on an (ell+2)-label subset, represented by complements of its pairs in that subset.
* ell=5: either an XOR of two minimum supports with no common ell-face, or the analogous 3:4 cut in K7.
* ell≥6: exactly XORs of two minimum supports whose ell-faces are disjoint, equivalently two primal d-facet-sized stars whose centers intersect in at most d-2 labels. This is a statement about the parity code; it does not assert that arbitrary actual third-distance endpoints have a real minimum-distance intermediate.

## 2. Exact third layer of the code

The even neighborly parity constraints say that every (d+2)-set contains an even number of changed (d+1)-bases. Complement every changed basis in the N-label set. The resulting ell-uniform family S has even degree at every (ell-1)-subset, i.e. a binary simplicial cycle. The prior sharp first/second-weight results are that its smallest nonzero weight is ell+1 (boundary of the ell-simplex with ell+1 vertices), next is 2ell (XOR of two such boundaries sharing an ell-face); there are no nonzero weights in between. These statements also apply to a lower-dimensional cycle on an arbitrary finite ground set whenever the relevant nonzero weights exist.

For ell=2, S is an even graph, whose first three weights are 3,4,5, attained by cycles. For ell=3, count the incidence with pairs: 3|S| is even, hence |S| is even. The first two weights are 4,6 and 8 is attained as the XOR of two tetrahedron boundaries with no common triangular face. For ell=4 the first two are 5,8 and the following construction gives 9.

On a ground set T of ell+2 labels, ell-faces are complements of pairs. For every (ell-1)-subset the cycle rule says that the corresponding complement triple spans an even number of selected pairs. A graph with even edge count on every triangle is precisely a cut: choose a reference vertex r, let b_i indicate edge ri, set b_r=0; the triangle rule forces edge ij iff b_i XOR b_j. Conversely every cut satisfies the rule. Its possible weight is a(ell+2-a), for cut-part size a. In particular ell=4, a=3 gives 9; ell=5,a=3 gives 12.

For ell≥5, prove there is NO weight strictly between 2ell and 2ell+2, namely no 2ell+1. Suppose |S|>2ell. For each support vertex v (a label appearing in at least one face), its link S_v consists of (ell-1)-subsets obtained by deleting v from faces containing it. Every such nonempty link is a binary (ell-1)-uniform cycle, because its parity test on an (ell-2)-set is exactly the original parity test with v added.

If some link has minimum weight ell, it is the boundary on an ell-element label set L. Toggle the simplex boundary B on {v} union L from S. All ell faces of B containing v already lie in S. The remaining face L may or may not lie there. The resulting nonzero cycle S' has weight |S|-(ell+1) if L was present, or |S|-(ell-1) if L was absent. (It is nonzero because |S|>2ell.) In the first case |S'|≥ell+1 implies |S|≥2ell+2. In the second case |S'|>ell+1, so its weight is at least the second 2ell, whence |S|≥3ell-1≥2ell+4.

If no link is minimum, every link weighs at least 2ell-2. There are at least ell+2 support vertices (with only ell+1 or fewer a nonzero cycle can only be a single minimum boundary). Counting vertex-incidence gives

    ell |S| ≥ t(2ell−2) ≥ (ell+2)(2ell−2)
    |S| ≥ 2ell+2−4/ell > 2ell+1.

This proves the exclusion. The XOR of two minimum boundaries with no common ell-face weighs 2ell+2; choose their (ell+1)-element vertex sets sharing ell-1 vertices, using only ell+3 labels. Such a ground set is available since N≥ell+3.

For completeness, classify the stated equality cases. In ell=4, if |S|=9 and some link is minimum, toggling its boundary leaves weight 4 or 6, both impossible by the first two weights 5,8. Without a minimum link the incidence estimate forces t≤6, and t≥6. The cut representation on six labels forces a=3. For ell≥5 and |S|=2ell+2, the minimum-link case requires L present and |S'|=ell+1; the removed boundary and S' have disjoint ell-faces. The alternative L absent would give |S'|=ell+3 strictly between ell+1 and 2ell, impossible for ell≥5. With no minimum link, t≥ell+3 is impossible: (ell+3)(2ell-2)/ell = 2ell+4-6/ell > 2ell+2. Thus t=ell+2. The cut sizes on that support have first weights ell+1,2ell, then 3(ell-1) (when a=3 is possible), increasing with a up to half. For ell=5 the 3:4 cut gives 12. For ell≥6 the third cut weight is already strictly greater than 2ell+2. This proves the equality statements.

The code is invariant under overall sign reversal (the all-one vector is a codeword because d+2 is even). Each listed third weight is at most half the word length binom(N,ell); this follows already from its minimum binom(ell+3,3), with equality only for ell=2,N=5 among these third layers. Consequently the same third weights apply in the projective code. Excluding actual weight 5 below concerns either aligned representative, not an arbitrary orientation convention.

## 3. Actual rank-two exception and exact sharpness

For ell=2, N=d+3 is odd. When N=5, d=2, take a convex integer polygon P_i=(i,i²), labels 0..4 in cyclic order. The relabeling Q_i=P_{p(i)} with p=(0,2,4,1,3) reverses precisely five sorted triple signs, hence realizes projective distance 5, tied under the two orientation choices.

Now N≥7. If an actual pair differed in five signs after alignment, its Gale rank-two difference graph would be an even graph with exactly five edges, necessarily a five-cycle C5 on five vertices. This leaves an untouched label r. Align both actual rank-two Gale chirotopes globally (complementary-minor identity). For each i≠r, the pair sign det(g_r,g_i) agrees with the other stock. In each stock apply the SAME individual sign factors to the vectors i≠r so that all these pair signs relative to r become positive. These sign factors preserve whether each pair differs across the stocks. The reoriented non-r vectors lie in the open half-plane to the left of g_r; their pair signs are exactly the comparisons of their distinct angular positions in a total order on that open semicircle. The same holds in the other stock's own half-plane. The difference graph on labels other than r is therefore an inversion graph of two total orders.

An inversion graph admits a transitive orientation, directing a reversed pair from earlier to later in the first order: if two directed edges i→j→k occur, the order in the second list is k<j<i, so i→k is also a directed edge. A triangle-free graph with a transitive orientation has no directed path of length two, hence each nonisolated vertex is a source or sink and the graph is bipartite. C5 is triangle-free but not bipartite. Contradiction. This proves the REAL impossibility of distance 5, although the ambient code has it.

For sharp 6, take n=N odd, rank-two real vectors g_i=(-1)^i(1,i), i=0,...,n-1. They have perfect balance: for each i, in the sum of signs of det(g_i,g_j) over j≠i, alternating signs before and after i cancel. Reverse the order of the first triple of consecutive projective directions 0,1,2 and the next triple 3,4,5 by relabeling their physical positions. This preserves the alternating sequence of signs, so the second Gale stock also has perfect balance. Exactly the three pairs within each reversed triple change, for total 6; no comparisons between distinct blocks change. The remaining n−6 labels are nonempty since n≥7. The two stocks each have a strictly positive zero-sum relation: weight every even index by (n-1)/2 and every odd index by (n+1)/2. The two sign groups have equal total weight and equal mean index (n−1)/2; the reversal preserves each parity group, so the same weights work in both stocks.

After weighting the Gale vectors to have sum zero, take any affine-kernel realization with the all-ones row as in the first-distance proof. Actual general position follows from uniformity, actual neighborliness from perfect balance. The actual primal difference count is exactly 6 by complementary minors. It is at most half of binom(N,2) for N≥7. Combined with the exclusions, this establishes the true third geometric distance.

## 4. Repeatable common-anchor lift preserving ANY finite difference support

We recall and slightly generalize the simultaneous double lexicographic Gale extension from the earlier sharp layers. Suppose two actual neighborly even-dimensional stocks have aligned uniform balanced rank-ell Gale chirotopes differing on a set D of old ell-bases. If there exists an old label a outside ALL bases in D (equivalently a lies in every changed primal complementary basis), choose the same ordered rank-ell Gale basis I=(a,a_2,...,a_ell) and signs in both stocks. Apply two lex extensions p=[a^epsilon_1,...,a_ell^epsilon_ell] and q=[p^-,a^-,...,a_(ell-1)^-]. Padrol, "Many neighborly polytopes and oriented matroids", arXiv:1202.2810, Theorem 4.2, proves that the double extension preserves perfect balance and uniformity.

Every newly introduced p determinant has equal sign in both stocks: if its old (ell-1)-set contains a, all its potentially nonzero signed old-basis terms contain a; otherwise the first term uses a and is nonzero by GP and equal in the two stocks. Every q determinant has equal sign by the identical argument with p as the first label, since all p-bases agree. Thus old D is preserved exactly, no new difference, and the common anchor a remains outside all changed Gale bases.

Realize lex extensions by sufficient finite positive integer power combinations. The weights of a previously strictly positive Gale dependence can be augmented by the explicit positive relation q+M_q^(ell-1)p+sum_(i=1)^(ell-1) M_q^(ell-1-i) g_(a_i)=0. After positive rescaling to sum zero, the affine kernel produces actual GP neighborly real coordinates in dimension d+2. Iteration increases N and d by two while keeping ell and the original sign count fixed. All this is exact; integer-power selection in the checker verifies every first-nonzero lex sign.

This argument works with arbitrary original D satisfying the common-anchor condition, not only a single star or a pair of incident stars.

## 5. Actual attainment for ell=3,4,5

For ell=3,d=2 and for any ell≥6,d=2, two disjoint adjacent polygon-label swaps 0↔1 and 2↔3 flip exactly the disjoint union of their two primal stars: a triple cannot contain all four labels. This gives 2ell+2.

For ell=4 or ell=5, start in dimension two with N=ell+3 convex integer polygon labels and move label 0 past three consecutive labels by relabeling p=(3,0,1,2,4,...,N-1). A sorted triple changes sign exactly when it contains 0 and EXACTLY ONE of labels 1,2,3. Indeed the only pair-order inversions are these three pairs with 0; triple parity counts how many of them occur. The count is 3(N-4)=3(ell-1), namely 9 or 12. Every changed primal triple contains label 0, so the common-anchor Gale lift from Section 4 attains this same distance in EVERY higher even dimension with the same ell.

For ell=3,d≥4, use the following fixed actual rational seed, fully listed in seeds.json. It uses Firsching's rational inscribed four-polytope record id 0 at N8, and a relabeling p=(0,2,1,4,5,6,7,3) (all indices zero-based). All 56 homogeneous determinants are nonzero and actual supporting facets verify complete edge skeleton. With the opposite global orientation alignment of the relabeling, precisely the following eight 5-bases change:
    
    34567, 01267, 23457, 13457, 03457, 01257, 01247, 01237.

Here digit strings list the labels. All contain 7. Thus the actual exact distance 8 at ell=3,d=4 has a common anchor 7, and the same Gale lift yields every higher even dimension at ell=3. No completeness theorem about the N8 corpus is needed for this seed: each displayed rational coordinate and its sign is directly checkable.

## 6. Actual attainment for ell≥6, all higher even dimensions

The crucial extra step is fixed-dimension sewing with a common outside universal edge; it avoids the fact that two disjoint polygon stars have no shared anchor for a Gale lift.

Start with the three actual 9-point GP neighborly 4-polytopes P0,P1,P2 in seeds.json. Their positive homogeneous coordinates are given explicitly: P0 uses rational sphere record id 1 of the same Firsching corpus at N9; P1 is record id 0 relabeled by permutation p; P2 is record id 1 relabeled by q composed with p. The file records those exact permutations. The standalone checker verifies all GP determinants, all supporting facets, and neighborliness. The chirotope of P0 and P1 differs precisely at the star of L1={0,1,6,7}; that of P1 and P2 precisely at the star of L2={1,3,5,7}. Therefore P0 and P2 differ at the disjoint union of these stars (a basis cannot contain both L1,L2, whose union has six labels). Crucially they share the common universal edge e={4,8}, disjoint from BOTH L1 and L2. Edge universality in dimension four means its 2D contraction has all other labels as vertices of a convex polygon; equivalently each triangle e union {i} is a face in the original polytope. The checker verifies all these triangles by actual supporting tetrahedron incidence in every stock. The seed has a common facet {4,6,7,8} containing e.

We use Shemer's classical sewing theorem as stated and expressed lexicographically in Padrol arXiv:1202.2810, Definition 3.2 and Theorem 3.8. In a neighborly four-polytope, take a universal edge e={a,b}, a containing tetrahedral facet F=e union {c,d}, and any label h outside F. These form a universal flag (a facet has the empty remaining contraction). The lex extension

    p=[a^+, b^+, c^-, d^-, h^+]

is actual neighborly, with all old vertices plus p, and {a,p},{b,p} are universal edges. It is realized by a sufficiently large positive integer power combination of the signed actual affine homogeneous rows; the positive leading a coefficient ensures a positive first affine coordinate, so it can be normalized in the same affine chart. General position follows from the nonzero first available lex determinant.

Here is the exact simultaneous sign-locality lemma. Consider two actual aligned rank-five chirotopes differing only at the star of a fixed four-label L. Let the first two labels a,b of the common lex extension be outside L. For any old 4-set K, its new determinant with p has the sign of its first nonzero signed term given by the first extension label outside K. If K=L, every such old determinant completes L, so its sign reverses. If K≠L, a potentially different old determinant on K plus one label exists only when K includes exactly three members of L and one outside label (two or fewer members cannot complete L). Such a K cannot include both a,b. The first available one of a,b is outside L, so it does NOT complete L and its term is identical in the two stocks. In every other K case all available terms agree. Thus the new differences are exactly the old star extended by the one new basis L union {p}; no other signs change. The argument concerns lex signs after a common orientation alignment, which may be applied separately to each pair and persists under the common lex operation.

For our three stocks, take the first two extension labels to be the shared outside universal edge a,b. For any facet containing edge e, ALL its supporting basis signs are unchanged between adjacent stocks: any 5-basis containing e has at most three members of either L1 or L2, since e is disjoint from them. Thus the entire common edge-star face incidence is identical (in particular any one containing tetrahedron is a common universal flag). Choose such an F and the same h in all three stocks. The simultaneous sign-locality lemma preserves both individual star differences with centers L1,L2 unchanged. Shemer's theorem creates a new common universal edge {a,p}, still disjoint from both centers. All induction hypotheses hold. Arbitrarily many iterations are possible, giving real GP neighborly 4-polytopes with every prescribed N≥9 and both disjoint-support star differences. Their endpoint difference has precisely 2(N−4)=2ell+2 signs.

For the desired ell≥6, sew until N=ell+5 (≥11). The endpoint primal changed bases all contain label 1, since 1 is in L1∩L2. Apply the common-anchor simultaneous Gale double lex lift of Section 4 repeatedly with anchor 1. It gives actual real GP neighborly stocks with the same exact distance 2ell+2 in all even dimensions d≥4. This completes sharpness in every parameter regime, using both kinds of classical sewing with new exact sign-locality invariants. Later sewn stocks need not be inscribed.

## 7. Provenance, exact controls, and scope

The two small explicit rational seeds are positive homogeneous rows [denominator,numerator1,...,numerator4] from Moritz Firsching's public data repository https://github.com/mo271/polytope-data, data page https://firsching.ch/polys/inscribe/ and arXiv:1508.02531. Original source files respectively inscribe/neighborly/neighborly8_4inscribed.txt (Git blob c070b77d60422feb085008756c1a780e945932f9) and inscribe/neighborly/neighborly9_4inscribed.txt (Git blob be0a680cb1535d534515dcaeb10564420fff2075). Upstream license Apache 2.0 accompanies this packet; explicit coordinate records are adapted only by homogeneous denominator clearing and label permutations, listed in seeds.json. The actual existence proof uses neither statistical inference nor a claim that these are the only types.

Run node check.js seeds.json. It exactly verifies the seed sphere equations, all relevant original affine determinants and physical supporting facets, both small-star seed supports, common universal edges, the pentagon orientation tie and three rank-two exceptional cases at N7,9,11, three direct double-swap polygons, then performs the real integer sewing/lifting constructions at multiple ell and d. The controls include 15 physical pair entries besides the pentagon and the three rank-two examples, three four-dimensional sewing steps through N12, exact Gale balance 7,796 tests, lex determinant trials 23,580, reconstructed physical basis determinant checks 10,138, cocycle parity checks 7,796, and fixed-vertex reconstruction identities 54,976. Each sign-difference support is exactly checked, not only a net count. Larger actual integer coordinates reach 313 digits, and all computations use BigInt, not floating point.

This packet settles the third-distance layer for every actual GP neighborly even-dimensional polytope parameter N≥d+3; it does not claim a complete distance spectrum, or every third layer pair has a real intermediate, or general all-N star graph connectivity. In particular the rank-two exception is a real geometric obstruction, demonstrating why parity constraints alone cannot fully characterize realizability. It does not settle the original unrestricted C6 facet-independence problem.
