# Sharp half-contact dimension bound for real conformal pair tangency

## Theorem (proved)
Let Y^k be a connected embedded real-analytic submanifold of the standard real Lorentz projective null quadric Q^d, with codimension c=d−k. Let A_p denote its homogeneous cone tangent at p. Suppose A_p+A_q is proper for every p,q (as follows from positive area-AC macroscopic exact ordinary-ball pair density on a nondegenerate analytic support).

At product-area-almost-every pair of distinct p,q, every nonzero homogeneous covector annihilating both A_p and A_q has a tangent contact locus on Y which locally at q contains a real-analytic embedded submanifold of dimension at least
  k−c+1 = 2k−d+1.
Here tangent contact locus means the set of x∈Y where the covector annihilates A_x, including zero value. The same statement holds at p after swapping the endpoints. When the lower bound is negative it is vacuous.

Consequently, if on any positive product-area subset of pairs there exists such a covector whose local zero/contact locus on the full analytic Y at either endpoint has dimension at most k/2, then necessarily
  k≤2(c−1)=2(d−1)/3.
This applies equally if the covectors are genuine common globally supporting ordinary spheres of positive leading coefficient, generalized supporting planes, or limits of finite exact ordinary-ball pair witnesses with this contact-size condition. It is essential that the contact locus is measured locally in the full analytic support, not just its discrete sampled labels or an arbitrary compact probability-support subset.

The condition addresses the actual counterexample mechanism to the earlier unqualified claim: products give large-dimensional contact fibers. A merely positive ordinary leading coefficient or uniform radius bound is not sufficient (see the published T14480 packet).

## Proof
Fix p. Apply a Möbius transformation sending p to infinity, with its cone tangent A_p spanned by e_last and the k Euclidean tangent direction coordinates T at infinity. Quotient by A_p. The quotient coordinates of every other finite point of this transformed Y are (w0,w_N) where N is the c-dimensional Euclidean orthogonal normal complement of T. In the affine chart w0=1 this is the ordinary analytic normal projection π_p:Y\{p}→R^c. As proved explicitly in the published T14470 packet, the derivative rank of π_p is everywhere at most c−1, because the quotient image of A_q has rank exactly 1+rank(dπ_p).

For each fixed p, away from an area-null set of q the map π_p has locally constant rank. Indeed on each connected component of Y\{p}, an analytic map attains a maximal rank r, and all its lower-rank points lie in proper analytic minor-zero sets of area measure zero. The rank statement can be made invariant using wedge derivatives or analytic coordinate charts; analytic continuation prevents a nonempty open patch of lower rank in the same component. The finitely or countably many chart null sets remain null. The exceptional pair event is product-area null by Fubini (locally in p use analytic Möbius charts and tangent-normal frames, and the maximum rank is measurable as a supremum over countably many dense q in each component). Equivalently for the positive-measure consequence it is enough to fix one p with positive conditional q-measure and discard its area-null critical set. For k≥2 puncturing a connected manifold leaves it connected; for k=1 each interval component obeys the same local maximal-rank argument.

Take such a regular q≠p. The analytic constant rank theorem gives a local fiber of π_p through q of dimension k−r≥k−c+1. Let f be ANY nonzero homogeneous covector annihilating A_p and A_q. Because it annihilates A_p, in the finite inverted chart it has the form
   f=α+ℓ·π_p
for a real affine functional of only the c projected coordinates. It vanishes at q, so it vanishes on that entire local fiber. In addition, because f annihilates A_q, ℓ annihilates the local projected image tangent at π_p(q). At every point q' of that local fiber, the derivative image of π_p equals the tangent to the same constant-rank local image submanifold at the same point π_p(q). Thus f annihilates A_q' as well. The entire local analytic fiber is in the tangent contact locus of every such covector. This proves the local dimension bound, independent of how f was chosen.

If a contact locus at a generic endpoint has dimension at most k/2, it necessarily satisfies k−c+1≤k/2. Rearranging gives the claimed sharp half-contact dimension bound. Because the exceptional pairs have product-area measure zero, existence on a positive product-measure set suffices. At equality the relevant projection rank must be exactly c−1 and that local contact locus has a component of dimension exactly k/2.

The numerical estimate is attained by the four compact rank-one projective planes: their exact common tangency loci are projective lines of intrinsic dimension a=k/2, realized in the physical charts as round a-spheres or affine a-planes by the independently proved four-division-algebra real sphere theorem. This theorem makes no claim that these are the only equality cases without further algebraic hypotheses.