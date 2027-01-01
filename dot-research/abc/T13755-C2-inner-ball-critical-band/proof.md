# 267. Uniform obstruction to inner-ball approximation of the central critical band on a fixed affine saddle stock

This is a genuine strengthening of 263: it bounds the number of correct hits of *any individual ordinary ball with no false positives* on the stated single critical trace, not only the impossibility of recovering the entire trace. It concerns the natural non-Cartesian saddle reverse-bit data and its fixed affine images, not arbitrary re-embedding of the labels.

## Theorem

For base eight, take the reverse-bit saddle stock of all n-bit words

    p_w=(X_w,Y_w,X_w Y_w),
    X_w=sum_i w_i 8^-i,   Y_w=sum_i w_i 8^-(n+1-i).

Let T be the actual critical signed annular-band trace for the all-zero query, namely the n-1 words A_i=e_i+e_(i+1) for i=1,...,n-1. If an ordinary Euclidean ball B (strict or closed) on this stock has actual trace contained in T, then

    |B∩P| <= 8.                                               (1)

This holds for every n>=2. Consequently any union of balls whose trace is contained in T requires at least |T'|/8 constituent balls to cover a specified |T'| correct hit labels. In particular a constant number of inner balls cannot cover a fixed positive fraction of this logarithmically growing critical trace.

More generally for every fixed base b>=2 and every fixed invertible affine map of the saddle stock into R³, the same bound holds with a constant depending only on b and the affine map, for all n. Here T is the combinatorial all-zero critical trace, which for base eight is also the true shell/slab trace. For any fixed affine map at base eight, the explicit upper eight is valid for all sufficiently large n. No uniform assertion is made for n-dependent affine distortions or arbitrary nonlinear re-embeddings.

## 1. Along the included hyperbola a sphere has at most two positive runs

All target adjacent-pair data sites have the same product

    v=XY=K=(1+b^-1)^2 b^-n >0,

and their first coordinates decrease strictly with i:

    X_i=(1+b^-1)b^-i,  Y_i=K/X_i.

For an invertible affine image of the saddle, any exact strict sphere power in latent coordinates is

    F(X,Y,v)=a+linear(X,Y,v) - (X,Y,v)^T Q (X,Y,v),

where Q is a fixed positive-definite symmetric matrix (the squared form of the affine map). The same is true for an open or closed trace after finite radius strictification, preserving all included and excluded labels; see 260 and 263. On v=K, absorb the fixed v terms and all Xv,Yv terms into the constant and linear coefficients. Then

    X² F(X,K/X,K)
         = -Q_11 X^4 + A X^3 + C X² + D X - Q_22 K²         (2)

for real coefficients A,C,D. Because Q_11,Q_22>0, this quartic is strictly negative at X=0 and for all sufficiently large positive X. Its positive set on X>0 consists of at most two disjoint open intervals: each positive component needs two endpoint roots, counting multiplicities (if adjacent positive components meet at an isolated zero, its even multiplicity counts twice). A degree-four polynomial permits at most four such roots counted with multiplicity.

Consequently the target labels included by the ball form at most two runs of consecutive indices i in the order A_1,...,A_(n-1). This uses actual sphere power and is independent of whether outside labels are included. To prove (1) it remains to show that no inner-only sphere can include a run of five adjacent labels on the raw base-eight geometry.

## 2. A local, translated-and-scaled version of the moment obstruction

Suppose a ball trace is contained in T and includes all labels A_i for i=i0-2,...,i0+2. Their indices fit in [1,n-1], so 3<=i0<=n-3. In this local window use normalized coordinates

    alpha=b^-i0, beta=b^-(n-i0),
    U=X/alpha, V=Y/beta, W=UV.

One bit at position i0+r contributes b^-r to U and b^(r-1) to V. The local reflection r→1-r therefore exchanges U,V and preserves W. It maps a target adjacent-pair word with start r to the target with start -r. The chosen included run contains these reflected counterparts. Use the following three included words, in relative positions:

    A: ones at 0,1,
    B: ones at -1,0,
    F: ones at -2,-1.

Their reflections are also in the assumed run. Use three excluded words:

    C: one at 0,
    C': one at -1,
    Z: ones at 0,2.

Their reflections are respectively a singleton at 1, a singleton at 2, and a gap-two pair at -1,1. All these words are actual available stock labels; every one is excluded since the sphere trace is contained in T and none is an adjacent pair. They fit inside the checked positions, independently of the other bits of the word (all other positions zero here).

Thus on this finite set of included and excluded sites, the strict ball-power separator can be averaged with its image under the local reflection without losing any sign. This use of symmetry does not assume the entire physical stock is symmetric about i0. In the normalized (U,V,W) coordinates its quadratic form is

    Q' = diag(alpha,beta,alpha beta) Q diag(alpha,beta,alpha beta).

After the swap-average define

    a0=(Q_11 alpha²+Q_22 beta²)/2 >0,
    g=(Q_13 alpha² beta+Q_23 alpha beta²)/a0,
    h=Q_33 alpha² beta²/a0 >0.

Exactly as in 263 the separator would then be affine-linear in the symmetric features

    S=U+V,    W=UV,    q=S²+g S W+h W²,

with coefficient -1 on q (the linear multiple of W from U²+V²=S²-2W and the UV cross term is absorbed into the linear W part). A convex-hull intersection for these features is therefore impossible if the required strict separator exists.

The explicit local normalized feature values are the same as the even-length central certificate of 263, with no further overall δ scaling:

    Desired:
       S_A=2(1+1/b),    W_*= (1+1/b)²,
       S_B=(1+1/b)(b+1/b),    W=W_*,
       S_F=(1+1/b)(b²+b^-2),  W=W_*.

    Excluded:
       S_0=1+1/b,     W_0=1/b,                 (C)
       S'_0=b+b^-2,    W_0=1/b,                (C')
       S_2=(b+1)(1+b^-2), W_2=b(1+b^-2)².    (Z)

As in 263, put λ=b/(b²-b+1) and t0∈(0,1). Form the excluded mixture E with weights ((1-λ)(1-t0),(1-λ)t0,λ) on C,C',Z. Its mean W equals W_*, since λ=(W_*-W_0)/(W_2-W_0); its mean S equals S_A+u, with

    u=t0(1-λ)(S'_0-S_0)>0.

The identity for mean S at t0=0 is exact, as in 263. Set

    D0=E[S²]-S_A²,
    C_SW=E[S W]-(S_A+u)W_*,
    C_WW=E[W²]-W_*².

At the common mean S_A+u and W_*, the desired A-B and A-F chord mixtures bracket the excluded q coordinate exactly when

    (S_A+S_B)u < D0 + g C_SW + h C_WW < (S_A+S_F)u,         (3)

provided 0<u<S_B-S_A. These are the same elementary second-moment interpolation identities as in 263, now in locally scaled coordinates. If the strict inequalities hold, an appropriate mixture of the two desired chord mixtures has exactly the same three features as E, contradicting sign separation. The actual points used in all mixtures and their reflection partners belong to the real finite stock, not an enlarged Cartesian product.

## 3. Uniform base-eight arithmetic proves the five-run obstruction

For the raw saddle Q=I, we have g=0 and

    h=(alpha beta)² / [(alpha²+beta²)/2]
      <= 2 min(alpha²,beta²) <= 2/8²=1/32.

The last inequality holds throughout every eligible local window because alpha,beta<=1/8.

At b=8 choose t0=1/16. The exact values used in 263 give

    S_A=9/4, S_B=585/64, S_F>=72,
    1/3<u<1/2,  10<D0<12,  0<=C_WW<10.

Thus the central quantity in (3) is strictly between 10 and 13, its lower chord threshold <6 and its upper one >24. This verifies (3) uniformly for every eligible i0 and n, including windows strongly displaced from the global midpoint (there is no fixed shape/precision bound on their two coordinate aspect scales).

Therefore an inner sphere cannot include each of the five consecutive target labels in the assumed window. By (2) its target labels form at most two consecutive runs, each of length at most four, proving (1). If n<6 there are fewer than five target labels anyway. Note that the proof would not work by merely averaging the original whole stock under global X/Y reversal when the ball selected only a one-sided stretch; the local reflection in section 2 is what makes the bound apply to every such stretch.

## 4. Fixed-affine and other fixed-base generalization

For any fixed positive-definite Q and b>=2, in the local formula of section 2 there are constants C_Q with

    |g| <= C_Q min(alpha,beta),
    h   <= C_Q min(alpha,beta)².

Indeed a0 is bounded below by a positive fixed constant times alpha²+beta²; when alpha>=beta the numerator of g is O_Q(alpha² beta) and that of h is O_Q(alpha² beta²), and the other ordering is symmetric. Since alpha beta=b^-n, min(alpha,beta)<=b^-n/2, so both g,h tend uniformly to zero over all possible local centers as n grows. This is the key difference between a fixed affine transformation and an unconstrained n-dependent anisotropic distortion.

For a general fixed base b, keep A and B in the local normalized certificate but choose the distant included word F at start r=-J for a fixed integer J>=2, with reflected partner at start r=J. Then

    S_F=(1+b^-1)(b^J+b^-J),

which can be made arbitrarily large by increasing J. At t0=0 the excluded mixture has u=0 and D0 strictly positive (nonzero variance between S_0,S_2 with their mean S_A). Choose a small fixed t0>0 giving 0<u<S_B-S_A and D0>(S_A+S_B)u, as in 263. Next choose J fixed so D0<(S_A+S_F)u. Because the inequalities are strict and the corrections g C_SW+h C_WW vanish uniformly, (3) holds for all sufficiently large n in every eligible local window of starts i0-J,...,i0+J.

If a true ball trace is contained in T, it therefore cannot contain any run of 2J+1 consecutive target labels. By the quartic run bound it hits at most 4J labels. The finitely many smaller n admit a finite upper bound as well. At base eight we can retain J=2 and t0=1/16 and the explicit normalized constants of section 3, yielding the upper eight eventually for every fixed affine map.

This proof does not silently replace the exponent-dependent alpha,beta by fixed bounds. It only uses their product and the uniform local ratio estimates just proved.

## 5. Scope and actual approximation implication

263 ruled out realizing the entire all-zero critical trace on the natural saddle stock even in a fixed affine image. 267 rules out retaining many of its hits with a single ball that has *zero* false-positive labels, and hence with a constant-size union of such inner balls. Because a union cannot cancel a false-positive label, the same upper bound per constituent applies whenever the union's trace is itself required to lie in T. The guarantee is for the exact actual labelled digital stock, not for a Cartesian enlargement.

This does not bound a ball which is permitted false positives (a quantitative leakage bound for the digital stock would require an additional argument), does not address intersections or differences of balls that can remove false positives, and does not say every other digital query is similarly obstructed. It also allows no n-dependent unbounded affine distortion; arbitrary nonlinear re-embedding or a completely different hard stock remains possible. In particular the critical existential 3D realization conjecture of 262 is not disproved.

## 6. Native check

The independent check directly constructs the actual included/excluded local label mixtures and their local reflection partners. It verifies equality of the ordinary paraboloid lift moments (1,point coordinates,||point||²) after the true identity or rational affine transform at every tested local window satisfying the exact bracket. The raw base-eight identity case is checked at every eligible window for 6<=n<=30, and both very displaced and central windows are covered. Other fixed transforms may fail the small-n sufficient criterion before their eventually valid regime; such cases are reported, not called separable. The quartic interval argument and uniform asymptotic estimates are analytical.
