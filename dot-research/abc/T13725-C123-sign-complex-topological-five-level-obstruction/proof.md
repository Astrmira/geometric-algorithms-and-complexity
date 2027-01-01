# 266. Nonlocal topological sign-rank certificates for the digital bands; five-term arithmetic progressions suffice for the all-level obstruction

This packet applies a new topological sign-rank method to the concrete reverse-bit signed bands. The all-level obstruction now starts at word length six and propagates along five-term level progressions, improving the length-nine six-label/projective certificate of 260 and its robustness extension 261. A second certificate gives a finite critical sign-rank lower at word length five, beyond any projectively shattered five labels on that particular substock. No critical rank-six certificate is asserted. Both examples have small exact mod-2 cycles, verified directly; the proof does not rely on heuristic topology or nonlinear optimization.

The conceptual tool is the sign-complex framework of Florian Frick, Kaave Hosseini and Aliaksei Vasileuski, A Z2–Topological Framework for Sign-rank Lower Bounds, arXiv:2604.01510 (2026), primary text https://arxiv.org/abs/2604.01510 . We spell out the needed map and cocycle computations below; the novelty here is the concrete digital incidence certificates and their level-progression consequences, not the general topological framework.

## 1. Sign complex and direct parity test

For a strict sign matrix A on m labelled columns, write row signs as subsets of the column labels. Construct a simplicial complex K on signed vertices {0+,0-,..., (m-1)+,(m-1)-}. For every row R include the simplex consisting of its signed entries (positive vertex on R and negative vertex off R) and its antipodal copy; include all their faces. The involution interchanging signs is free, and no face contains both copies of one label.

In the quotient K/(±), a simplex is uniquely encoded by a pair (L,p) of binary bitmasks on the m labels: L is its label subset and p⊂L is its positive-bit mask, considered modulo complement within L. Use the canonical representative in which the lowest set bit of L is absent from p. Such a quotient may have multiple simplices on the same underlying label set, but it is an ordered delta-complex with vertex ordering by increasing label index; all face maps preserve the order. A simplex is present exactly if some row, or its complement, induces that sign pattern on L.

For a quotient simplex (L,p), its facet omitting label i is (L',p') with L'=L without i and p' the canonical normalization of p∩L' (if its lowest bit is one, complement all bits in L'). All ensuing chains and cochains are over F2, so boundaries are just parity sums of these facets.

The double cover K→K/(±) has first Stiefel–Whitney class w. Choose the positive lift of every quotient vertex. On an edge with labels i,j and signs encoded by p, lifting the edge from the chosen positive copy of i arrives at the positive copy of j if their relative signs agree, and at the negative copy otherwise. Hence w is represented by the F2 1-cocycle which is 1 exactly when the two bits are different. Its coboundary is zero on every triangle because the three relative bit differences sum to zero. This is the usual cocycle representative for the characteristic class of the two-sheeted cover. The ordered Alexander–Whitney cup formula gives, on an ordered k-simplex, the value of w^k as the product of the k adjacent edge values. In bit terms,

    w^k(L,p)=1 iff the sign bits strictly alternate along
                   the increasing label list of L.            (1)

The value is independent of complementing all the bits. Thus to certify w^k≠0 it suffices to give k-simplices whose F2 sum has boundary zero and on which the count satisfying (1) is odd. Both conditions can be verified with exact bit operations. This is what our certificates do; they do not require trusting a computation of an entire cohomology ring.

For completeness, if A has a strict real sign-rank-r representation by column vectors v_i∈R^r and row normals u_j, there is a continuous antipodal map K→S^(r-1). On a simplex with signed vertices ε_i i, send a convex combination to the normalized vector sum_i t_i ε_i v_i. The vector never vanishes because the entire simplex is contained in a row facet or its antipode, and the corresponding u_j or -u_j has strictly positive scalar product with every ε_i v_i in that simplex. The formula agrees on faces and is antipodal. It descends to the quotient and pulls the canonical antipodal double cover of RP^(r-1) back to the signed double cover of K. Thus its characteristic class is the pullback of the generator of H^1(RP^(r-1);F2). The r-th and higher powers of that generator vanish by the standard real-projective-space cohomology ring F2[t]/(t^r). In consequence

    w^k≠0 implies signrank(A)>=k+1.                           (2)

This is a lower bound for arbitrary homogeneous strict sign factorizations, with no affine-chart, convex-position, precision or common-quadric assumption. In particular ordinary R³ balls have rank at most five after the usual paraboloid lift, so a w^5 certificate excludes their exact traces. The argument is the topological framework cited above, specialized to our finite certificate.

## 2. A nine-label length-six all-level obstruction, with no local projective shattering of six

Take these 6-bit words in the stated order (integer binary encoding):

    S6 = (4,43,50,0,59,61,60,15,31).

Restrict the signed reverse-bit digital family B_6 of 259 to these nine labels, across all level sums 2,...,6. In particular query words are finite binary prefixes or full words as in 260, and membership requires exact first-mismatch sum and equal mismatched bits. The following list of 100 quotient 5-simplices encodes an F2 5-cycle. Each pair is (L,p) as in section 1 and uses decimal bitmasks on the nine label positions, not the integer word values.

    (63,0) (63,26) (63,62) (63,2) (63,36) (63,60) (95,64) (95,30) (95,66) (95,28) (159,26) (159,134) (159,24) (159,132) (287,262) (287,24) (111,64) (111,46) (111,66) (111,44) (175,8) (175,10) (175,166) (175,164) (303,8) (303,294) (119,64) (119,54) (119,66) (119,52) (183,18) (183,16) (183,164) (183,166) (311,16) (311,294) (187,128) (187,144) (187,18) (187,32) (187,168) (187,130) (187,16) (187,56) (187,154) (187,40) (187,146) (187,42) (187,58) (187,170) (219,18) (219,16) (219,202) (219,200) (347,18) (347,16) (347,322) (347,24) (347,320) (347,330) (347,328) (347,26) (411,256) (411,264) (411,144) (411,146) (411,266) (411,154) (235,34) (235,32) (235,202) (235,200) (363,34) (363,40) (363,32) (363,322) (363,330) (363,320) (363,328) (363,42) (427,256) (427,264) (427,136) (427,266) (427,168) (427,258) (427,160) (427,162) (427,290) (427,170) (243,50) (243,192) (243,48) (243,194) (435,144) (435,290) (317,292) (317,24) (441,288) (441,152)

Every listed L has exactly six bits and its p is a canonical supported mask. The independent native check enumerates all base queries and verifies that each listed pair is a face: some actual signed-band row or its complement induces that pattern. It then toggles all canonical boundary facets and verifies that their parity set is empty. Finally it computes the alternating-bit predicate (1) on the selected faces and verifies an odd total. Thus this is an explicit 5-cycle paired nontrivially with w^5. By (2) the restricted sign matrix has sign rank at least six.

The native control also verifies that **no six-label subset of these nine labels has all 32 pattern/complement classes**. Therefore the six-point projective-shattering argument of 260 does not prove this particular restriction impossible. The new topological certificate is genuinely nonlocal, arising from how many different partial sign patterns glue together rather than any one projectively shattered six-set. A fortiori the full B_6 table cannot be realized by strict homogeneous rank-five signs, so no actual ordinary R³ balls on a six-bit word stock can realize its whole multi-level incidence. For exact open or closed ball traces we strictify radii on the finite stock, as in 260. Common leading-zero padding propagates this certificate to the final five levels of every n>=6.

The ordinary VC dimension of this restricted nine-label table is only three (native checks all four-label subsets; some three-label subset is fully shattered). Thus even VC three does not prevent the geometric rank-six obstruction. This fact is about the selected restriction, not the complete B_6 family, which has VC four by 259.

## 3. A critical-level topological lower at length five

For a second, distinct application restrict the *critical-only* family K_5 (L=5) to six binary words

    S5 = (12,29,4,27,8,25).

The following 28 canonical quotient 4-simplices form a cycle:

    (31,0) (31,2) (31,30) (31,12) (31,28) (31,6) (31,24) (31,18) (47,32) (47,8) (47,14) (47,38) (55,0) (55,2) (55,54) (55,52) (55,36) (55,6) (55,48) (55,18) (59,32) (59,8) (59,26) (59,50) (61,12) (61,36) (61,48) (61,24)

They each contain five labels. Exactly as above every face is supported by an actual critical-query row or its complement, the F2 boundary cancels, and the alternating-bit count (1) is odd for k=4. Thus w^4 is nonzero and sign rank is at least five. The native check confirms that no five-label subset of these particular six labels has all 16 projective classes, so this again is a nonlocal topological certificate.

There is also a simple independent projective-shatter witness at the same depth, on the different five labels (3,6,12,24,27). All 16 classes occur using critical L=5 queries. In mask-class order 0..15, their (x,y,actual mask) triples are

    (0,16,0), (0,8,1), (2,4,2), (0,4,3),
    (4,2,4), (14,28,5), (2,2,6), (0,2,7),
    (8,0,8), (26,26,9), (28,14,10), (14,24,20),
    (4,0,12), (24,14,18), (2,0,14), (0,0,15).

All words in this small table have full length five. By the same projective linear-dependence argument as in 260 this independent table requires rank at least five. Common leading-zero padding preserves criticality and propagates either witness to all n>=5. Thus the asymptotic lower in 262 can be replaced by the finite statement signrank(K_n)>=5 for every n>=5. The topological cycle is included not because the simple lower was unavailable, but because it demonstrates a reusable nonlocal obstruction on another restriction where the local witness fails.

We make no claim of w^5 nonzero for the critical-only family, no claim that its sign rank equals five, and no negative solution of the critical R³ ball conjecture. Some computational samples of larger critical restrictions gave vanishing w^5, which is not a general theorem and is not a rank upper bound. This packet does not publish a negative search as evidence of realizability.

## 4. Propagation along five-level arithmetic progressions

We now strengthen the sparse-palette result from 260. Suppose an n-bit reverse-bit architecture contains levels

    ell, ell+d, ell+2d, ell+3d, ell+4d

with ell>=2,d>=1 and

    n >= ell-2 + 12d.                                         (3)

Then no assignment of all n-bit labels to real 3D sites can exactly represent all prescribed queries at these five levels.

Indeed write P=ell-2=p+q with p,q>=0. Repeat every bit of each base six-bit word d times, denoting this D_d(w). Choose any prefix context alpha of length p, suffix beta of length q, and filler gamma of length n-P-12d. For each of the nine base labels of section 2 use the actual n-bit word

    alpha · D_d(w) · gamma · D_d(w) · beta.

For each base query (x,y,L) with 2<=L<=6, choose the new left query starting alpha·D_d(x), the new right-reading query starting rev(beta)·D_d(y), and arbitrary completions. Put new level

    L'=P+d(L-2)+2=ell+d(L-2).

If original mismatch indices i,j exist, the new ones are exactly p+d(i-1)+1 and q+d(j-1)+1, and the two mismatch bits are identical to the original ones. Their sum equals L' iff i+j=L. If either old mismatch did not exist, a new one on that side occurs no earlier than after its full 6d-bit repeated code and the context (=p+6d+1 on the left or q+6d+1 on the right), or is still absent. With the other mismatch at least q+1 or p+1, the sum would be at least P+6d+2 > P+4d+2, the maximum target level. Thus such labels remain outside. This proves exact propagation for every base sign, including the missing-mismatch cases, without imposing conditions on the arbitrary filler or completions.

For each of the 100 selected cycle faces, choose one actual base row whose projective restriction supports it; there are at most 100 rows in this chosen witness bank (repetitions may be counted). Those rows after propagation still support precisely the certified cycle in the sign complex restricted to the nine new labels. If the corresponding true 3D ball traces existed, their parabolic lifts would give sign rank<=5, contrary to the certificate. This proves the five-level obstruction.

Leading zeros alone already propagate the base certificate from n=6 to the final five levels of every larger n; the double-code construction in (3) is to place it in arbitrary interior arithmetic progressions.

Let A_n be the set of levels for which one physical assignment of all n-bit labels represents the complete signed-band query table. Fix B and discard the last at most 12B levels, then split the remainder into full blocks of length B and one short remainder. An arithmetic progression of length five in a full retained block has step d<=B and ell<=n-12B, hence satisfies (3) and is impossible in A_n. Thus

    |A_n| <= (n/B) r_5(B)+O(B),

where r_5(B) is the maximum size of a five-progression-free integer subset of an interval of length B. Szemerédi's theorem (primary citation in 260) implies r_5(B)/B→0. Let n→∞ and then B→∞, establishing |A_n|=o(n) with a smaller forbidden progression than in 260. In particular the all-level exact table fails for every n>=6 and a fixed number of full-level stock assignments cannot cover any Theta(n) palette (section 260's whole-level scope applies here too).

## 5. Deletion and partial-query improvements

For fixed ell,d,p,q satisfying (3), vary the contexts and fillers. The construction in section 4 gives

    2^(n-12d)

pairwise disjoint nine-label copies of the topological witness: all context and filler fields occupy disjoint fixed substrings of the word, and the base code labels are distinct. If D labels are deleted, every intact nine-label copy still certifies rank at least six as long as its witness rows are represented exactly. Thus exact representation of the five complete levels requires deletion of at least 2^(n-12d) labels. For a fixed B, step d<=B, so deleting fewer than 2^(-12B)N labels (N=2^n) cannot remove the progression obstruction in a retained block. The same r_5(B) bound gives vanishing level density after o(N) deletions.

The query-density and mean-error extension follows by the exact argument of 261 with the new parameter values. For clarity define b_L as the fraction of labelled query prefixes (among all 4^L) not exactly realizable by an ordinary ball on the surviving fixed physical stock. Let E_L be the mean optimal symmetric-difference count among those labelled queries. These are not fractions of distinct trace subsets.

Choose alpha,beta uniformly; for each of at most 100 witness rows choose independent arbitrary completion bits uniformly up to the target prefix length. The distribution at level L' is uniform on a subcube having at most 12d fixed bits: the prefix includes the random alpha and rev(beta) and at most the fixed 6d repeated-code bits on each side. If a target prefix truncates a code, the full query can still be completed through the prescribed code; level traces only use the prefix. Therefore each row's query distribution has density at least 2^-12d in the full labelled query grid. Every context having an intact filler witness has at least one failed row among these queries, for all completions, because all the certificate faces otherwise survive. With g=n-P-12d, there are 2^P contexts and 2^g fillers each; their intact proportion is at least (1-D/2^(n-12d))_+ in the same counting sense as 261. Union bound and the subcube density give

    max_progression b_L >= 2^-12d/100 · (1-D/2^(n-12d))_+.

For optimal symmetric errors, each intact nine-label copy incurs at least one wrong incidence across the <=100 witness rows. They are disjoint, so averaging gives
2^(12d) sum_rows E_(L') >= (2^g-D/2^P)_+.
Since every L'>=P+2, the sum is at most 100·2^(n-P-2) times the maximum normalized error, yielding

    max_progression [E_L / 2^(n-L)]
        >= 2^-24d/25 · (1-D/2^(n-12d))_+.

This again is an error lower on the scale of one mismatch layer, not a constant fraction of the full heavy-range size. With a fixed positive-density palette, the fixed-block argument yields a progression with d bounded in terms of that density, so after o(N) deletions neither almost-all exact queries nor normalized mean error tending to zero can hold at all those levels. The same cautions as 261 apply: one fixed physical assignment handles the rows of each witness, and the theorem does not decide splitting individual queries among several stocks. It is solely about preserving this digital signed-band architecture, not about arbitrary free C1/C2/C3 geometric extremals.

## 6. Native certificate replay

The native script directly checks bit mismatch tables, membership of every listed simplex in the actual restricted quotient sign complex, canonical facet cancellation over F2, and the odd alternating count. It independently exhausts the relevant local projective patterns and ordinary VC-four checks. It also finds one supporting base query per selected face and propagates the cycle along padding and arithmetic progressions, checking all signs exactly. The original Gaussian-elimination search is not needed for validation: the provided explicit face lists are the proof certificates. The topological lower follows from section 1 and the standard real-projective-space cohomology ring, not from numerically estimating a Betti number.
