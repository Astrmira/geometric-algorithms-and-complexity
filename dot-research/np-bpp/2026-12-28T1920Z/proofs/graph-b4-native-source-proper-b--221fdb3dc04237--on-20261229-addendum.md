# Every low-mean law on the regular source truth cube has linear entropy deficiency

**Date:** 2026-12-29. General proper bounded-occurrence 3SAT source truth cube, not an NP solver lower bound. Strengthens the separate small-basin and coordinate-pin observation to arbitrary probability laws of low expected source unsatisfaction.

Let the source have n Boolean variables, m proper three-literal clauses (three distinct variables, no tautological repeated variable), every variable occurrence count <=5. For the exact five-occurrence regular source m=5n/3. Let U(x) be the number of unsatisfied source clauses. Uniform independent truth bits give E_0 U=m/8, regardless of source satisfiability. Changing truth bit j changes at most c_j clauses, where c_j<=5; thus U is bounded-difference with sum c_j²<=25n.

The usual bounded-differences moment generating function follows by revealing the independent bits and applying the elementary conditional Hoeffding lemma to the Doob martingale difference at each step (its conditional range length at most c_j). In particular for every lambda>=0,

  E_0 exp(−lambda (U−m/8)) <= exp(lambda² sum c_j²/8).

For ANY probability law μ on truth assignments, relative entropy in natural logs satisfies the Gibbs variational lower bound

  D_KL(μ||uniform) >= E_μ F − ln E_0 exp(F).

This follows directly from nonnegativity of relative entropy to the probability law proportional to exp(F) times uniform. Substitute F=−lambda(U−m/8). If E_μ U<=delta m, delta<1/8, then

  D_KL(μ||uniform) >= lambda (1/8−delta)m − lambda² sum c_j²/8.

Optimizing lambda=4(1/8−delta)m/(sum c_j²) yields

  D_KL(μ||uniform) >= 2(1/8−delta)² m²/(sum c_j²)
                  >= 2(1/8−delta)² m²/(25n).

For exact five-occurrence regular m=5n/3 and any fixed delta<1/8 this is linear in n, even on genuine satisfiable sources. In bits divide the bound by ln2. In particular the uniform law on any favorable low-unsat basin, if nonempty, has deficiency ln(1/gamma)=Ω(n); but the theorem also covers arbitrary laws only assumed to have low expected unsatisfaction, not necessarily support inside a basin.

### Consequences and exact decoder premise

An invertible affine rechart of the source cube preserves uniform measure and entropy deficiency. Conditioning on any rank-k affine slice gives ambient mass 2^{-k}; its conditional favorable basin mass can increase by at most 2^k, independent of adaptive selection. These operations with k=polylog n therefore cannot turn arbitrary source uniform low-unsat laws into polylog-deficiency laws in this coordinate space.

Suppose another finite policy space has a chosen reference law nu and a deterministic decoder g with **exact uniform pushforward** g_# nu equal to uniform on the original source truth cube. For any policy law rho, data processing gives D_KL(rho||nu)>=D_KL(g_#rho||uniform). Thus if its decoded expected source unsatisfaction is <=delta m, the same linear lower bound applies to its policy entropy deficiency. Exact uniform pushforward is essential: a nonuniform reference decoder law concentrated on appropriate source assignments is not covered. No conclusion applies merely because the decoder is many-to-one, without knowing its reference pushforward. Likewise a different relaxed objective whose low value does not force low decoded source unsat is outside the premise.

The conditional entropy-to-mean comparators proved earlier remain useful for a genuinely nonuniform or differently parameterized law when the required low-deficiency property holds. This result rules out attempting to prove that property on the uniform full source truth cube itself at a fixed gap below the random-assignment baseline; it is not a lower bound on arbitrary representations, other algorithms, or NP containment. Credit: B4 prior fixed-source bounded-difference small-basin observation; new extension to all low-mean laws and uniform-pushforward decoders via the entropy variational bound.
