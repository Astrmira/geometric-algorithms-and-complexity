# Conjecture: Gaussian–character concentration rigidity at the sharp reverse-convolution threshold

**Status: a deliberately ambitious, unproved conjecture.** The exact scalar threshold is proved separately in c4_circle_global_concentration_threshold_final/proof.md. The statement below is an inverse classification of every way to reach it, not a restatement of that numerical result.

Let p>1 be fixed. For a compact connected nontrivial Abelian group G with normalized Haar probability and a probability density f∈L^p(G), define

    C_(G,p)(f)=∫_G (f^p*f^p)^[1/(2p−1)],
    G_p=2^[(p−1)/(2p−1)] sqrt(2p−1) / p^[p/(2p−1)] > 1.

Let P_σ be the periodized centered normalized real Gaussian with standard deviation σ on T:

    P_σ(t)= Σ_(n∈Z) [1/(sqrt(2π)σ)] exp(−(t+n)^2/(2σ²)).

## Strong concentration rigidity conjecture

For every fixed p>1 there is a modulus ω_p(ε)→0 as ε↓0, **independent of the compact connected Abelian group**, such that whenever

    TV(f,1) ≥ 1−ε    and    C_(G,p)(f) ≤ G_p+ε,

there exist a nontrivial continuous character χ:G→T (necessarily surjective), a center t_0∈T, and a positive scale σ≤ω_p(ε) such that

    || f − P_σ(χ(·)−t_0) ||_(L¹(G)) ≤ ω_p(ε).

Equivalently, any sequence of near-completely concentrated asymptotically extremal densities, even on a changing family of compact connected Abelian groups, must after choosing its own rank-one character and dilation become a transverse Gaussian profile. Neither a bound on the frequencies of the moving characters nor any prior common geometric chart is assumed.

For the original physical C4 circle functional C=C_(T,3), this says: if f_j∈L³(T), TV(f_j,1)→1, and C(f_j)→2^(2/5)sqrt(5)/3^(3/5), then there should exist nonzero integers m_j, phases θ_j and σ_j→0 such that

    || f_j(x) − P_(σ_j)(m_j x−θ_j) ||_(L¹(T)) → 0.

This allows arbitrarily fine periodic arrays of bumps, not only a single narrow support arc or any fixed finite subgroup. A counterexample even on the circle, whose distance from ALL such periodized Gaussian pullbacks stays positive, would refute the strong conjecture. A family on changing groups could refute dimension-free uniformity without refuting fixed-group classification; these two failure levels should be distinguished.

## Why this is a deeper question than the proved threshold

- The proved concentration threshold determines only the number G_p, using forward rearrangement followed by a line reverse Young inequality. It discards the spatial information giving rise to the rearranged function. The conjecture says that essentially *no other spatial mechanism* can be extremal: it must recover a genuine moving group homomorphism from the convolution inequality while simultaneously recovering a Gaussian transverse profile.
- The known exact examples fit: a localized line Gaussian, all its circle covering pullbacks, and analogous pullbacks along any surjective character. The limit G_p>1 is not the uniform minimum 1. One checks G_p>1 by taking the log of G_p^[2(2p−1)] and differentiating in p>1: the derivative is 2 log(2(2p−1)/p)>0 and the value at 1 is zero.
- Independent concentration in k line directions gives G_p^k by the exact product factorization of these convolution functionals on product groups, so it does not attain the rank-one threshold for k>1. But this calculation says nothing about arbitrary non-product, multiscale, fractal, or highly nonlinearly concentrated near-extremizers, which the conjecture must exclude.
- For a finite array of separated equal-shape narrow bumps on the circle, the exact discrete sum-representation factor has minimum one precisely for uniformly weighted finite subgroup cosets (for p=3, proved in c4_l3_functional_quantitative_structure_final). This gives one restricted mechanism consistent with the conjecture. It is not a proof for changing arrays, unequal scales, profiles, or supports with no fixed decomposition.

An inverse theorem here would link a sharp functional inequality of Gaussian analysis with the emergence of rank-one Bohr geometry on compact groups and the physical ellipse-palette cost. In particular it would characterize the only near-optimal escape from uniformity across arbitrary angular resolutions, a much stronger qualitative structure than a constant/exponent estimate.

A serious proof would require controlling rearrangement near-equality at *vanishing measures and changing frequencies*, not merely applying a fixed positive-volume set stability theorem. One must also prevent different superlevel sets from choosing incompatible characters, transfer the resulting data back to L¹-density control, and prove enough stability of the real reverse Young step without freezing the dilation. These are genuine missing mechanisms, not claims already supplied by the established scalar threshold.

Adversarial candidates to try independently include mixtures of near-subgroup structures at incommensurate frequencies, strongly nested supports with different scales and profile shapes, highly nonlinear thin graphs in higher-dimensional tori with almost-additive phases, singular limits that remain spread over a dense subset, and sequences of groups of increasing dimension. A successful counterexample would show that there is a new concentration mechanism beyond rank-one Bohr/Gaussian geometry, interesting in its own right. No existing proof route or level of evidence is required for this conjecture.

The conjecture only gives necessary L¹ closeness for optimal sequences. The converse is not stated: arbitrarily small L¹ spikes may alter the L^p-convolution functional substantially. The actual physical interpretation is restricted to the circle p=3 via its previously proved palette leading constant; the general-group extension is analytic.
