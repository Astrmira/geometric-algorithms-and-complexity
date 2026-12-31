# Conjecture: Lie-subgroup Gaussian concentration principle beyond Abelian harmonic geometry

**Unproved global conjecture.** The separate package nonabelian_gaussian_tube_upper_and_obstructions_final proves its upper construction and several genuine exclusions of natural rival mechanisms. It does not prove the unrestricted lower or the classification below.

Let G be a fixed nontrivial compact connected Lie group of positive dimension d, with probability Haar measure. Convolution is ordered:

    (u*v)(s)=∫_G u(x)v(x^(-1)s)dμ(x).

For p>1 define the probability-density functional

    r=1/(2p−1),
    C_(G,p)(f)=∫_G (f^p*f^p)^r,
    G_p=2^[(p−1)/(2p−1)] sqrt(2p−1) / p^[p/(2p−1)].

Let

    k(G)=min_{H<G closed proper subgroup} [d−dim H] ∈{1,...,d}.

The minimization includes disconnected and finite closed subgroups; because G is connected, a proper subgroup has positive codimension. This is the smallest number of real transverse directions to a proper subgroup. It agrees with codimension-one character kernels in the presence of circle quotients, but is >1 for compact connected semisimple groups without such a quotient.

## N1. Sharp noncommutative concentration threshold

For every fixed p>1 and compact connected Lie group G,

    inf_{f_j probabilities in L^p(G), TV(f_j,1)→1}
           liminf_j C_(G,p)(f_j) = G_p^[k(G)].

The upper bound is proved by the Gaussian normal tube around a subgroup of minimum codimension (see dependency). The conjectural content is the matching lower for **arbitrary** concentrating density sequences, including supports with no regular submanifold description, varying scales, nonlinear mixtures, or noncommutative approximate subgroup structure. In the compact connected Abelian case this reduces to the proved G_p threshold, but there is no direct circle rearrangement theorem permitting us to infer the non-Abelian version.

This proposes a common geometric source for two seemingly different quantities: minimal product-set expansion at small Haar measure (the codimension predicts the doubling scale 2^k) and the Gaussian reverse-convolution concentration cost (predicted G_p^k). It would characterize how group multiplication constrains the lowest surviving transverse dimension in a completely concentrated functional limit.

## N2. Strong inverse form: all limiting optimizers recover a compatible subgroup and Gaussian normals

Fix a bi-invariant Riemannian metric on G. For a closed subgroup H, write h for its Lie algebra and m=h^⊥. The normal tubular representation of a **left** coset aH is x=a h_0 exp(Z), with h_0∈H and sufficiently small Z∈m. The Haar Jacobian is a smooth positive function J_H(Z) independent of h_0. A compatible coset means a∈N_G(H), so aH=Ha and (aH)(aH)=a²H is a coset. This compatibility is not cosmetic: the functional is an ordered self-convolution and arbitrary left/right translations need not preserve it.

Conjecture: if probability densities f_j satisfy TV(f_j,1)→1 and C_(G,p)(f_j)→G_p^[k(G)], then there exist closed proper subgroups H_j of dimension d−k(G), compatible coset representatives a_j∈N_G(H_j), and positive-definite centered normal Gaussian covariance forms Σ_j on m_j=h_j^⊥, invariant under Ad_h for every h∈H_j and Ad_(a_j), with the following property. Let R_j be a positive normal tubular injectivity radius for H_j, and require

    sqrt(λ_max(Σ_j))→0,
    sqrt(λ_max(Σ_j))/R_j→0.

Sample h_0 from normalized Haar on H_j and Z from the centered normal Gaussian with covariance Σ_j, truncated to |Z|≤R_j/2 and renormalized. Push this product probability through x=a_j h_0 exp(Z). Equivalently its Haar density in the tube is the truncated normal Gaussian density divided by J_Hj(Z). Call it T_j. The conjecture is

    || f_j − T_j ||_L¹(G) →0.

The covariance may be anisotropic with unbounded eigenvalue ratios in the invariant normal subspaces; no fixed rate or orientation is imposed. Allow H_j to have arbitrarily many finite components, allowing periodic or finite-quotient effects. If exact Ad-invariance of the covariance is a level too strong because one can approach a normalizing representative or equivariant covariance only asymptotically in its own shrinking scales, a counterexample would refute this **strong** version without necessarily refuting N1 or a weaker approximate-invariance classification. That possibility is deliberately not excluded by definition.

Unlike the circle rigidity theorem, neither full classification of near-maximum small-set energy nor an available rearrangement into effective dimension k has been assumed. A proof would have to discover the normal subgroup chart and concentration dimension from functional near equality itself, not put them into the hypothesis.

## 3. What is already proved, and dangerous tests that remain

The dependency proves:
- The exact normal tube limit for arbitrary fixed continuous compact profile g(h,z), not only profile constant along H; its minimum is ≥G_p^k by reverse integral Minkowski, sharp Euclidean reverse Young, and the unit compact-group convolution lower. Hence nonuniform subgroup density or anisotropic normal-profile variation in this fixed tube model cannot improve the conjectural scalar upper.
- For fixed left cosets a_iH_i, if h_1 and Ad_(a_2)h_2 are unequal, their cross convolution cost diverges at least as ε^[−(p−1)r(dim h_1+dim h_2−2 dim intersection)] for fixed smooth profiles at common width ε. In particular arbitrary non-normalizing cosets of connected subgroup H are not alternate extremizers: their product spreads in extra transverse directions. This explains the normalizer requirement in the inverse statement.
- For compatible fixed finite arrays of left cosets in N_G(H)/H, common normal profile gives exact limiting product of the Euclidean factor and an ordered discrete additive-product factor. The latter is ≥1 with equality precisely uniform weights on a normalizing finite subgroup coset of the quotient (whose preimage is a finite extension of H). Even differing fixed normal/along-subgroup profiles preserve this lower bound. Finite-center/coset-component effects therefore fit the conjecture and do not produce a smaller constant within that model.

Still-dangerous candidates: highly anisotropic scales with some normal directions not vanishing, changing nested subgroups whose transverse directions interchange across scales, noncommutative approximate subgroups with no stable tubular chart, increasingly complicated almost-homomorphic thin surfaces, positive-mass patterns involving different width scales (not the proved equal-width mixture), and irregular concentration near nonlinear sets with product behavior that could mimic a lower codimension. These are genuine potential failures because the proven normal-tube formula cannot be applied without regular localization hypotheses. The scalar conjecture should be tested independently against them.

A proof of N1 or a counterexample would give a new bridge between compact group geometry, multiplicative growth, and entropy-type reverse convolution; N2 would additionally classify the only geometry of sharp concentrating profiles. The statement is not proposed on the basis of available proof routes, but because both its numerical dimension principle and its rigid geometric prediction are strong, falsifiable, and would have broad consequences. No claim about a physical noncircular ellipse-covering problem is attached to it.
