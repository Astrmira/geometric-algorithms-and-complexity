# Only one localized factor suffices: sharp subgroup codimension Young law

## Theorem

Let G be a fixed compact Lie group with a compatible bi-invariant metric, H a fixed closed subgroup, k=dim G−dim H, and T_e(H) the shrinking metric tubes. Fix 1<p,q,r<∞ with 1/p+1/q=1+1/r, and let Y be the one-dimensional real sharp Young constant. Then

    lim_(e→0) sup {||f*g||_r/(||f||_p||g||_q):
                     supp f⊂T_e(H), g arbitrary nonzero} = Y^k.

There is **no support or concentration condition on g**. The same assertion holds if only g is localized, or in the trilinear formulation if only the dual factor W is localized (with exponents permuted). The localized input may instead lie in an arbitrary double-translated subgroup tube aHb. The bound is uniform in a,b, input profiles and their oscillations. If only 1−o(1) of the localized input's p-power mass lies in the tube, truncation preserves the same limiting upper. The sharp lower uses the known compatible two-input tube Gaussian constructions.

This significantly weakens the preceding uniform two-compatible-tube hypothesis, reducing the global localization challenge to a single factor. It does not infer tubular concentration from arbitrary small Haar support.

## 1. Quotient partitions whose boundary errors are uniformly averaged

Use the preceding uniform two-input tube result nonabelian_uniform_tube_forward_young_final/proof.md: write C_δ for its sharp operator bound on radius-δ compatible H and H b tubes; C_δ→Y^k.

Consider the compact homogeneous metric quotient X=H\G (left cosets) with quotient metric

    d_X(Hg,Hg') = inf_(h∈H) d_G(hg,g').

Right multiplication by any G element acts by isometries, transitively, since d_G is bi-invariant. Probability Haar pushes to the normalized invariant quotient measure μ_X. If x∈T_e(H), for every y∈G we have

    d_X(Hxy,Hy) ≤ inf_(h∈H) d_G(h^(-1)xy,y) ≤ e.

This is a deterministic statement even for irregular profiles.

Fix any δ>0 small. Choose a finite δ/4-net of X and around its centers choose radii in (δ/4,δ/3) whose distance level sets have zero μ_X measure. This is possible because for each center only countably many radii can have positive-measure levels. The resulting open balls cover X. Form the finite measurable partition by first ball membership, dropping empty pieces. Each cell is contained in its own ball of radius δ/3 and hence has diameter≤2δ/3. For e>0 call the union of the annuli

    Bad_e = ⋃_l {q: |d_X(q,c_l)−r_l|≤e}.

By continuity from above and the zero-measure chosen levels, μ_X(Bad_e)→0 for fixed δ as e→0. If q∉Bad_e and d_X(q,q')≤e then q and q' have identical membership in every defining ball, by Lipschitzness of distance; they belong to the same partition cell. No assertion about a geodesic crossing a boundary is necessary.

Randomly right-translate the entire partition by a Haar-uniform A∈G. For every fixed q, qA^(-1) has the invariant quotient probability distribution, so the probability that q lies in the translated Bad_e is exactly μ_X(Bad_e), **independent of q**. Thus for any fixed y and xy with x∈T_e(H),

    Pr[Hy and Hxy belong to the same translated cell] ≥ 1−μ_X(Bad_e).

This uniformity is important: arbitrary input profiles may concentrate entirely near the unshifted partition boundary. The randomization is an averaging proof, not a stochastic assumption on f,g or the test function.

## 2. Apply two-tube control inside each quotient cell and sum without loss

Consider nonnegative f,g,W with supp f⊂T_e(H), W∈L^s, s=r', 1/p+1/q+1/s=2. Let I=∫ f(x)g(y)W(xy)dxdy. For any fixed translated partition of X, restrict g and W to preimages of its cells, g_i=g·1_(Hy∈cell i), W_i=W·1_(Hz∈cell i). These are disjoint partitions of each function. For each cell choose a representative of its containing ball center H b_i; then g_i is supported in T_(δ/3)(H b_i) by the definition of quotient distance (infimum attained because H compact). If e<δ, f and g_i satisfy the compatible two-tube hypothesis at radius δ. Consequently

    ∫ f(x)g_i(y)W_i(xy) dxdy
      ≤ C_δ ||f||_p||g_i||_q||W_i||_s.

No restriction on W_i's support is needed in that norm bound. Sum over i. Since 1/q+1/s=2−1/p>1, s<q': by discrete ordinary Hölder and the monotone embedding ell^s⊂ell^(q'),

    Σ_i ||g_i||_q||W_i||_s
      ≤ (Σ_i||g_i||_q^q)^(1/q)(Σ_i||W_i||_s^s)^(1/s)
      = ||g||_q||W||_s.

The left hand side summed trilinear integral is exactly I with indicator that Hy and Hxy belong to the same translated cell. Average over Haar A. Tonelli and the uniform pair inclusion lower bound from §1 give

    (1−μ_X(Bad_e)) I
           ≤ C_δ ||f||_p||g||_q||W||_s.

All terms are nonnegative and finite by ordinary global Young. For fixed δ, send e→0 and then send δ→0. This proves the required uniform upper. Duality for r>1 converts the trilinear statement into the convolution norm bound. Sharpness follows by restricting both inputs to original shrinking compatible H tubes, a permitted subclass; their radial Gaussian normal sharpness is the attributed fixed-profile contraction mechanism.

## 3. Symmetries, double cosets and approximate support

For supp f⊂T_e(aH b), write f(x)=F(a^(-1)x b^(-1)), with F supported in T_e(H). In the ordered convolution the changes x=a t b, y=b^(-1)z transform other input by translation and product by left translation a. All Haar norms are unchanged, so the same constant holds uniformly in a,b. The trilinear form satisfies the additional exact symmetries

    T(f,g,W)=T(tilde g,tilde f,tilde W)=T(W,tilde g,f),

where tilde f(x)=f(x^(-1)), by inversion or replacing variables z=xy,y as appropriate. Haar is inversion invariant. The reciprocal exponent sum and Euclidean trilinear factor B_p B_q B_s are symmetric, so the theorem applies if only the second or only the third factor is supported in a shrinking subgroup coset tube. Inversion takes aHb to b^(-1)H a^(-1), preserving the class.

If 1−o(1) of ||f||_p^p lies in the tube, write f=f_0+f_1 with inner supported part and ||f_1||_p=o(||f||_p). Ordinary forward Young with constant one and the triangle inequality show that the full convolution norm differs from the inner norm by at most o(||f||_p||g||_q). Thus the same limiting bound holds.

## 4. One-input entropy and reverse bounds are immediate

Recall the finite-exponent entropy/Hölder interpolation in nonabelian_uniform_tube_entropy_and_reverse_lower_final/proof.md. Its only use of support conditions is to invoke the positive forward trilinear bound for the first two raised-power inputs. The one-sided theorem above supplies this bound when only one of those inputs is supported in a shrinking H tube, at each fixed interior exponent. The entropy proof and the reverse bound therefore both go through verbatim with the other input arbitrary. Namely:

- For any independent probability f,g of finite entropy, one supported in shrinking H-tube, k>0,

      liminf exp(2h(f*g)/k) /
            [exp(2h(f)/k)+exp(2h(g)/k)] ≥ 1.

  It is not necessary to assume the other entropy tends to −∞; if the input entropy difference diverges the ordinary entropy monotonicity already gives the desired ratio. Any violating subsequence has bounded entropy difference, and the original fixed-exponent-then-endpoint argument applies unchanged.
- For reverse 0<p,q,r<1, put a=1/p−1, b=1/q−1, c=a+b, λ=a/c. If either f or g is supported in its H tube, with the other integrable and of the indicated finite quasi-norm, the same lower bound exp[(kc/2)H_binary(λ)] holds for the normalized convolution ratio. Only the side treated by the positive forward bound must have tube support; the Hölder-positive transformation preserves that support. This is nonsharp as before.

These one-input entropy/reverse conclusions extend to approximate support. For reverse, 1−o(1) of the corresponding p- or q-escort mass in the tube suffices by truncation and monotonicity. For entropy, if mass A_j→1 of f lies in the tube, split into inner/outer normalized probability pieces f_0,f_1. For each fixed λ and γ the inner pair f_0*g obeys the one-input fixed-exponent entropy lower, while the other pair obeys ordinary entropy monotonicity. Concavity under the two-piece output mixture and exact input mixture formula give

    h(f*g) ≥ λ h(f)+(1−λ)h(g) − λ H_binary(A_j)
                   + A_j [−log C_e(α,β,γ)/γ],

with α,β as in the entropy proof and C_e the new one-sided constant. The binary entropy penalty tends to zero even when omitted input entropy diverges. The two-stage limit in e then γ, followed by the same bounded-gap argument, proves the full EPI. If the other side is localized, the symmetric exponent weighting gives its analogous binary penalty.

## Scope

The new ingredient is a random quotient partition with uniformly small cut-boundary probability, followed by lossless discrete summation. It permits arbitrary unlocalized other inputs and dual tests. It does not require H normal, a quotient group structure, output tube separation, any lower entropy bound, or any fixed normal profile. The global unknown-subgroup singular concentration problem and the exact higher-codimension reverse constant are still open.
