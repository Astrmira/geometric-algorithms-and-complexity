# Dimension lower bounds for symmetric projective polarity signs

This is a separate consequence of the earlier fixed-K cloned-projective-polarity construction and angular-margin upper bound. It answers a dimensional representability question for a specified inventory, not the global dimensional LP gap.

**Theorem.** For fixed s≥3 and growing odd primes q, any shared-site Euclidean realization of either the projective base polarity inventory (self cover, off-diagonal perpendicular pairs miss) or its full cloned K=s inventory needs ambient dimension at least (1−o(1)) q^((s−2)/2). This holds even for unequal site radii and without a positive threshold-margin requirement. The earlier equal-radius construction has dimension O_s(q^(s−2) log q); the exponents do not match.

If the normalized angular margin γ is (1−o(1))/(4 q^((s−2)/2)), the dimension is necessarily ω(q^((s−2)/2)). More quantitatively, if it lies within O_s(q^(-(s−2))) of the exact upper bound U from the earlier spectral argument, the dimension is Ω_s(q^(s−2)). This last result concerns near-maximum-margin realizations, not arbitrary compressed sign realizations.

## 1. Reduction to one normalized vector per base point

Take the unmodified base labels, or clone 0 for each absolute base and the unique nonabsolute label for the full clone stock. No clone matching edge lies in this subinventory. Its off-diagonal missed pairs are exactly the projective polarity relation P_ij=1. Thus we consider v site vectors.

If physical radii differ, normalize u_i to unit direction w_i. Strict progress from i to j is ||u_j−u_i||<||u_j||. For a mutually covering pair this requires cosθ>max(r_i/r_j,r_j/r_i)/2≥1/2. For a mutually missing pair it requires cosθ≤min(r_i/r_j,r_j/r_i)/2≤1/2. Hence the normalized angular sign is as prescribed, allowing boundary equality on the miss side. The normalization may identify directions of a covering pair; this does not affect the rank argument.

Let G=(w_i·w_j) be PSD with diagonal 1 and rank≤d, and B=G−J/2. Then tr B=v/2 and rank B≤d+1. Write L=q^((s−2)/2), δ=r/v and H=P−δJ as before. Let a=tr P (absolute point count), M=vr−a, C=v(v−1)−M, and S=M(1−δ)+Cδ. All these counts are over ordered off-diagonal pairs.

## 2. Rank bound from a weighted absolute sum

Let

    E = sum over covering pairs δ B_ij
        + sum over missing pairs (1−δ)|B_ij|
      = (a−r)/2 − <H,G> ≥0.

Put Q=I−J/v. As H=QHQ and H≥−LQ, the spectral pairing satisfies <H,G>≥−L tr(QG). If the angular margin is at least γ≥0, the sum of G entries is at least v+C(1/2+γ)−M. Thus

    E ≤ E0 − L Cγ/v,
    E0 = (a−r)/2 + L[(v−1)/2+3M/(2v)].

In particular with γ=0, E≤E0=(1/2+o(1))vL. For covering pairs 0≤B_ij≤1/2 and for missing pairs 0≤|B_ij|≤3/2. Therefore

    ||B||_F² ≤ v/4 + c0 E0,
    c0=max{1/(2δ),3/[2(1−δ)]}.

Along the growing-q sequence δ→0, c0=1/(2δ). Since vδ=r∼L² and E0∼vL/2, this gives ||B||_F²≤(1/4+o(1)) v²/L. For any real symmetric matrix, Cauchy–Schwarz on its nonzero eigenvalues yields rank B≥(tr B)²/||B||_F², regardless of indefinite signs. Hence d+1≥rank B≥(1−o(1))L. This is a lower bound on dimension for the full exact incidence in any radii, not just for the specific rational Gram realization.

## 3. Stronger rank control for a prescribed angular margin

Assume γ≥0 and each off-diagonal absolute B entry is ≥γ. The weighted excess

    X = E−γS

is nonnegative and bounded by E0−(S+LC/v)γ. Set U=E0/(S+LC/v), exactly the earlier angular-margin upper bound. When x∈[γ,b], the elementary inequality x²≤γ²+(b+γ)(x−γ) follows by (x−γ)(x−b)≤0. Apply with b=1/2 for covers and 3/2 for misses. We obtain

    ||B||_F² ≤ v/4 + v(v−1)γ²
         + cγ (S+LC/v)(U−γ),
    cγ=max{(1/2+γ)/δ,(3/2+γ)/(1−δ)}.

Together with d+1≥(v/2)²/||B||_F² this is an explicit finite margin-dependent dimension bound. Since γ≤U=O(1/L), cγ=O(q), S+LC/v=Θ(vL²), and v/L²∼q, the following asymptotic consequences are direct.

- If γ/U→1 then U−γ=o(1/L); the Frobenius upper bound is o(v²/L) (the v²/L² term is smaller), so d/L→∞.
- If U−γ=O(1/L²), the excess term is O(vq)=O(v²/L²). Thus d=Ω(L²).
- If U−γ=O(1/(qL)+1/L²), the excess term is O(vL+vq), so d=Ω(min(L²,qL)). In particular this is Ω(q^(s−2)) for s=3 or s=4. The base positive-definite Gram margin 1/(4 ceil L+4) has this proximity to U, since v=qr+1, r=L²(1+O(1/q)), a=O(r), and direct substitution in U gives U=(1+O(1/q+1/L))/(4L). Thus any realization matching at least that margin must satisfy this dimensional lower bound. The full clone margin lower bound only reaches half of the leading upper constant so far, so this near-optimum implication is conditional there.

No contradiction with the earlier Gaussian reduction: that proof preserves strict signs but does not assert a margin within additive O(1/L²) of the optimal one.

## 4. Exact arithmetic controls

The companion BigInt rational replay evaluates the full finite lower formula for all 18 previously audited generic and plane-specific projective banks, with L conservatively replaced by ceil L in the spectral pairing (which is valid directly). It evaluates three inputs γ=0, the improved full clone Gram margin 1/(8 ceil L+8), and the stronger base Gram margin 1/(4 ceil L+4), verifying nonnegative excess bounds and exact rational Frobenius/rank values. For example the s=4, q=11 bank (v=1464, full N=1608) gives finite integer dimension lower bounds 9 without a margin, 14 at the clone Gram margin, and 33 at the base Gram margin. These are conservative rank lower bounds, not computed minimal dimension. The general rank and asymptotic proofs are independent of the finite numeric controls.