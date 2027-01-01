# The Euclidean half of Vassiliev's 1998 conjecture follows for arbitrary continuous strict embeddings

Primary: V. A. Vassiliev, On r-Neighbourly Submanifolds in R^N, Topological Methods in Nonlinear Analysis 11 (1998), pp. 273–281, https://www.tmna.ncu.pl/static/files/v11n2-06.pdf, author's arXiv version https://arxiv.org/pdf/1407.7240 (2014). Printed p274 / article PDF p2 / arXiv p2, lines 40–66, defines the two conjectural extensions of Theorems 1 and 2. The author's δ(M,r) is the least dimension admitting a strict r-neighborly smooth embedding; Δ requires further stability of the property under nearby C² embeddings. Strict contact means supporting hyperplane touches exactly the selected r points in the entire embedded manifold, not merely chosen generic finite stocks.

For k a power of 2 and r≥1, Theorem 1 establishes the stable lower bound (equivalently, since dimension is integer)
   Δ(R^k,r) ≥ (k+1)r+(k−1)(r−α₂(r)).
Its following conjecture asks that Δ can be replaced by δ in both Theorem 1 and the distinct RP^k Theorem 2. Theorem 1's extension is precisely the bound
   δ(R^k,r) ≥ (k+1)r+(k−1)(r−α₂(r)).
The recent strict-neighborly configuration-characteristic proof [full-proof.md](full-proof.md) (SHA 2bf5834a04df0f8d49f3271ebf7967b6b27896b22ad3a07f8e2cf09e5afa53eb) proves for all r≥2 and all k≥1 the stronger-regularity-free inequality
   P ≥ r(k+1)+b(k)(r−α₂(r))
where b(k)=2^{ceil(log₂(k+1))}−k−1. At k=2^a, b(k)=k−1 exactly. For r=1, strict exposure of each point puts any compact local parameter ball into the convex body boundary; elementary dimension gives P≥k+1, also obtained as the r=1 case of the preceding full general-neighborly theorem. Thus the Euclidean Theorem 1 conjectural extension holds with **no smoothness or stability assumption at all**, for all its parameter values.

Proof dependency is completely independent of the RP^k argument of Vassiliev. The weighted unordered configuration manifold has dimension m=r(k+1)−1, embeds continuously/injectively into a punctured convex body boundary by strict contact; on its tangent sphere the symmetric finite displacement difference gives odd map to S^{P−2}. Projective bundle cup-power obstruction forces P≥m+i+1 for each nonzero dual Stiefel–Whitney class in degree i of its tangent bundle. Its stable tangent bundle is (k+1) copies of the usual permutation bundle, minus one trivial line. BLZ, On Highly Regular Embeddings, Trans. AMS 368 (2016), DOI 10.1090/TRAN/6559, arXiv:1305.7483 Theorem 3.7, proves the nonvanishing in degree b(k)(r−α₂(r)); the previous packet contains the complete derivation and independent pair-subgroup subproof.

This provides a candidate proof of the **first half** of the explicit 1998 two-part conjecture. It does not prove the separate RP^k extension in Theorem 2, settle the exact strict minimum dimension, or assert literature priority/peer review. Related later highly regular embedding results were checked, but this is not exhaustive novelty research. Any remaining RP analysis is in separate notes.

The distinction from Leroux–Rademacher Conjecture 4.5 is material: that concerns dense generic finite-stock neighborliness (a weaker premise) and the exact smaller value 2r+k−1; the Vassiliev statement concerns strictly supporting all r-tuples on the entire manifold. Our all-C⁰ solution of that different generally-neighborly conjecture is in T14565.
