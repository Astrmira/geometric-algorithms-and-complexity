# Exact global singular reverse Young for two central inputs via invariant wrapping

## Theorem

Let G be any fixed compact connected Lie group with simple Lie algebra, dimension d and finite center Z. For any fixed interior 0<p,q,r<1 with 1/p+1/q=1+1/r, let Y=B_p B_q/B_r be the sharp one-dimensional Euclidean reverse Young constant (>1). Let f_j,g_j be nonzero nonnegative integrable, **both conjugation invariant**, with their finite indicated quasi-norms. If

    min{ ||f_j||_p/||f_j||_1, ||g_j||_q/||g_j||_1 } → 0,

then

    liminf ||f_j*g_j||_r/(||f_j||_p||g_j||_q) ≥ Y^d.

This is sharp by radial Gaussian profiles near identity. Thus the formerly nonsharp full-d reverse constant becomes exact in the two-central symmetry class; together with central_simple_singular_young_entropy_final it gives the exact forward, reverse and Shannon singular laws there. In particular for probability central f_j and original palette exponent P>1, TV(f_j,1)→1 (or the more general effective L1 ratio of f_j^P tending to infinity) gives

    liminf ∫(f_j^P*f_j^P)^(1/(2P−1)) ≥ G_P^d,

with G_P=2^[(P−1)/(2P−1)] sqrt(2P−1)/P^[P/(2P−1)], the exact sharp concentration constant from the earlier circle functional. Indeed TV→1 forces the L^P norm→∞ by Hölder on almost full mass sets of vanishing Haar measure. The one-central/other arbitrary reverse case remains nonsharp.

The proof also establishes independently sharp forward **and reverse** shrinking-center-tube constants on arbitrary compact connected G with finite center when both profiles are invariant. No fixed normal profile or regularity is needed.

## 1. The exact invariant wrapping theorem

Use the classical Dooley–Wildberger result, *Harmonic Analysis and the Global Exponential Map for Compact Lie Groups*, Funct. Anal. Appl. 27 (1993), 21–27, DOI:10.1007/BF01768664, Theorem 2. Their map for compact connected G sends an invariant compactly supported distribution M on the Lie algebra g to a central distribution Φ(M) on G by

    ⟨Φ(M),φ⟩ = ⟨M, j(X) φ(exp X)⟩,

where j is the analytic square root of the exponential Jacobian normalized to j(0)=1, real and positive near zero. For two Ad_G-invariant compactly supported distributions,

    Φ(M *_g N) = Φ(M) *_G Φ(N).

This is the exact algebra homomorphism, not a small-scale approximation. See A.H. Dooley's own survey *Orbital convolutions, wrapping maps and e-functions*, equation (1.2), https://maths.anu.edu.au/files/CMAproc39-dooley.pdf, and D. Maher, arXiv:1005.4746, Theorem 2 and its Fourier/Kirillov proof, https://arxiv.org/pdf/1005.4746. It applies to all compact connected Lie groups. We use only compactly supported invariant L1 densities as distributions. In particular a function merely radial along an unrelated subspace, or a noncentral arbitrary profile, is not automatically within this theorem.

## 2. Uniform exact center-chart transfer for irregular central profiles

Choose invariant inner product and Lebesgue on g. In a small exponential chart at identity write normalized Haar G as

    dµ_G(exp X)=c j(X)^2 dX,

where c>0 is the fixed Haar volume normalization. Let ε small enough that the radius-2ε chart is injective and j>0 there. Given a central integrable density f supported in the radius-ε identity ball, define a compactly supported invariant Lie algebra density

    F(X)=c j(X) f(exp X)

on the ε ball, zero elsewhere. Change of variables in the just-stated wrapping formula gives Φ(F)=f dµ_G. The construction preserves nonnegativity and no smoothness is needed. If g is a second such input and D its lifted density, their ordinary Euclidean convolution is compactly supported in radius 2ε; consequently its wrap at Y in the injective chart has density

    (f*g)(exp Y) = (F*D)(Y)/(c j(Y)).

There are no other branches because F*D has support inside the injective chart; the group product support also lies in the radius-2ε ball by bi-invariance. This is an exact a.e. identity for these integrable functions, from the distribution theorem. The same computation gives, for each fixed v>0,

    ||f||_v^v = c^(1−v) ∫ F(X)^v j(X)^(2−v) dX.

Uniform j(X)→1 on shrinking radius-2ε balls therefore implies

    ||f||_v = [1+o(1)] c^(1/v−1)||F||_v,

with multiplicative constants independent of the magnitudes, shape and oscillations of F. Likewise for D and the convolution with any fixed positive exponent. The Haar factor c cancels in the normalized Young ratio because 1/p+1/q=1+1/r. This establishes the exact Euclidean forward/reverse limiting bound for two central inputs supported near identity, directly from sharp real Young in full dimension d. It requires no nonlinear reverse BL theorem.

If instead f,g are supported in radius-ε tubes around the finite center Z, choose ε below one quarter the minimum separation of its distinct elements and sufficiently small for the above charts. Split f into pairwise disjoint center balls and translate each by z^(-1), likewise g. Because z is central and each ball is invariant under conjugation, every component remains central. For each z∈Z lift the translated component to F_z as above; D_z similarly. For output label w, the exact wrapping theorem and centrality of translates give a lifted output

    U_w(Y)=Σ_(z z'=w) (F_z*D_(z'))(Y),

inside the radius-2ε ball at w. The charts are disjoint, so this is exactly the convolution on the counting-measure finite group Z times the Euclidean additive group g, followed by dividing by c j(Y) in each chart. The same uniform norm comparison applies to the sum of powers over all components without any center multiplicity error.

For forward exponents, Euclidean Young and Minkowski give the bound on each output slice ||U_w||_r ≤Y^d Σ_(zz'=w)||F_z||_p||D_(z')||_q. For reverse exponents the quasi-norm reverse Minkowski inequality for positive functions reverses this displayed inequality (with the sharp reverse Euclidean factor). Apply ordinary forward or reverse Young on finite Z with counting Haar, constant one, to the sequences of the two slice norms. For clarity, reverse Young constant one follows from ordinary Hölder and ordinary forward Young via the positive power interpolation of nonabelian_uniform_tube_entropy_and_reverse_lower_final/proof.md with forward constant C=1; this argument is unchanged on a finite counting measure space because exponents sum to the correct values. The negative test duality is equally valid there. Thus the global product-space ratios have the sharp forward/reverse Euclidean factor Y^d. The uniform j-weight multiplicative comparison now gives that same factor asymptotically on G's finite-center tubes. Gaussian radial functions at identity are central and approximate equality; only one center component is needed for sharpness.

## 3. Global exact reverse law in the two-central simple-group class

Normalize ||f_j||_p=||g_j||_q=1. On subsequences of diverging output the claimed lower is automatic. Consider any subsequence of bounded normalized reverse output. By central_simple_singular_young_entropy_final/proof.md §6, with f_j conjugation-invariant and at least one of the effective reverse ratios singular, the p-power mass of f_j outside every fixed center neighborhood tends to zero. Because g_j is also central, apply the same theorem interchanging roles and exponents (ordered convolution of central functions commutes; in fact its proof also transfers by inversions). It follows that the q-power mass of g_j likewise concentrates near center. Diagonalize to get common radii ε_j→0 for which the omitted p- and q-power masses both tend to zero.

Truncate each probability escort accordingly, obtaining actual central densities f_j^0,g_j^0 supported in the shrinking finite-center tubes, whose original quasi-norms tend to one. The exact invariant wrapping comparison of §2 and reverse Young on Z×R^d give

    ||f_j*g_j||_r ≥ ||f_j^0*g_j^0||_r
                 ≥ (Y^d−o(1))||f_j^0||_p||g_j^0||_q
                 = Y^d−o(1).

The first inequality is simply positivity and monotonicity of the positive quasi-norm. Since this holds on every bounded-output subsequence, it proves the claimed global liminf. Sharpness follows from the local central gaussian examples, whose effective L1 ratios are singular by direct scaling. The argument does not use the nonsharp entropy interpolation bound as if it were the sharp reverse constant; it uses only that theorem's independently proved center localization structural result and then the exact invariant wrapping homomorphism.

## 4. Palette specialization, scope and attribution

For P>1 put p=q=1/P, r=1/(2P−1), f_test=g_test=f_original^P, where the central f_original is a probability law in L^P. Its tested p quasi-norm is one. The L1 ratio condition is ∫ f_original^P→∞, as follows in particular from TV→1 (take the set {f>1}; its Haar measure→0 and its mass→1, then use Hölder). Raising the exact reverse norm threshold to power r gives Y^(dr)=G_P^d, as claimed. Actual sharpness follows from a compactly supported radial Gaussian family to which the one-dimensional Euclidean reverse equality applies in each normal coordinate.

The imported convolution homomorphism is classical, not claimed novel. The new global sharp law is its combination with the earlier all-profile center localization in the reverse regime, and the finite-center multi-component weighted-chart transfer. It resolves this two-central simple-group symmetry class; the one-central/other arbitrary reverse constant and nonsymmetric global minimum-subgroup-codimension principle remain open.
