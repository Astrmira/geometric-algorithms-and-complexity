# Independent audit of a potential issue in Vassiliev Proposition 3

This note identifies a specific apparent calculation defect in the published RP^k proof route, **not a counterexample to the RP^k dimension conjecture or its conclusion**.

Primary author version https://arxiv.org/pdf/1407.7240, §4.3, arXiv pp6–7, lines 310–381 (published pp279–280). The proposed compact cycle L(k,r) is the manifold of unordered r mutually orthogonal lines lying in a fixed R^k⊂R^{k+1}; its ordered r!-cover is Λ(k,r). Theorem 2 and the conjecture ask for lower bound P≥r(k+1)+D with D=rk−r(r+1)/2. As written, some dimension/class degrees in §4.3 are instead kr−binom(r,2), which exceeds the dimension of the stated flag manifold by r. Even replacing them by the correct flag dimension does not fix the specific dual-class calculation.

Let η over L(k,r) be the rank-r vector bundle whose fiber is the orthogonal sum of the selected lines. It is the pullback, by the span map L(k,r)→Gr_r(R^k), of the Grassmannian's tautological bundle; this is true with all permutation and line-sign monodromy included. Let ξ be the rank-r permutation bundle of these lines. The tangent of the unordered configuration space B(RP^k,r) is the sum, under permutation, of their tangent spaces Hom(l_i,l_i^⊥⊂R^{k+1}). Adding ξ adds exactly each Hom(l_i,l_i) self-map line, with trivial action on each such line but permutation of labels. Consequently restricted to L(k,r),
   TB(RP^k,r) ⊕ ξ ≅ ⊕_i Hom(l_i,R^{k+1}) ≅ (k+1)η,
where Euclidean inner products identify each dual line with the line itself. The reduced permutation bundle ψ̃ satisfies ψ̃⊕R≅ξ. Therefore the total dual Stiefel–Whitney class of the weighted tangent-like bundle in Proposition 3 is
   bar w(TB(RP^k,r)⊕ψ̃) = w(η)^{−(k+1)}
and is pulled back from Gr_r(R^k). The latter has dimension r(k−r). For r≥2, r(k−r)<D, since D−r(k−r)=r(r−1)/2>0. Hence its degree-D dual class vanishes on L(k,r), as does the even higher degree printed in Proposition 3. This applies to its ordered cover too and does not depend on parity of k.

Explicit smallest example: k=r=2, the ordered orthogonal two-line flag in R² is RP¹. Both tautological lines have the same w₁=x; their sum is the trivial R² bundle, so the weighted tangent class is 1, with no nonzero degree-one inverse class. The stated desired degree is D=1. This is not the original dimension-bound counterexample: indeed the Euclidean-neighborly bound already proves it in this parameter case. It only refutes the claimed nonvanishing on that particular cycle.

Another visible point: the iterated projective-bundle fibration of Λ(k,r) gives the additive cohomology ranks of RP^{k−1}×…×RP^{k−r}, but collapse of its multiplicative spectral sequence does not generally imply the ring isomorphism asserted in Proposition 3(1). For example the projective bundle relations include terms pulled back from the earlier line choices.

The Euclidean Theorem 1 conjecture proof above does not use Proposition 3. A successful proof of the RP^k extension requires a different configuration-cycle or another lower-bound mechanism. The 2014 author arXiv version still has the same §4.3 definitions/calculation; no corrected version was identified by our focused searches.
