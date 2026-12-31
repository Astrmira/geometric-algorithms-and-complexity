# Stable exact axis-ellipse lifts have a unique normalized transverse profile, a sharp first-order shape interval, and an actual sphere radius law

This strengthens 141 within its exact, locally metric-stable class. It proves a common projective normalization for that class, with explicit condition scale, and a quantitative leading physical sphere radius law. It does not assert comparable control for arbitrary metric-unstable finite lifts or approximate trace correspondence.

## 1. Setup and results

Retain 141's hypotheses: connected open U, locally dense finite stocks with exact traces of all genuine compactly contained axis ellipses represented by actual 3D balls, local uniform convergence to a globally injective locally bi-Lipschitz X. For this packet fix any closed source disk K strictly inside U and choose rigid physical coordinates in the single limiting plane, as obtained in 141. For the statements about all actual labels on K (not only selected generic labels), we will explicitly address the genericity issue in §2.

Use scaled parameter coordinates \(u=(u_1,u_2)=(\sqrt\lambda x,\sqrt\mu y)\), so by 141 the planar chart is \(Y=\mathcal M(u)\). Fix one homogeneous Lorentz matrix A for this similarity or inversion-similarity, writing
\[
           V(w)=(1,w_1,w_2,|w|^2),\qquad
           L=V(Y)= A V(u)/d(u),\quad
           d(u)=(A V(u))_0>0,
\]
with A preserving the symmetric quadratic \(Q_4(w)=w_0w_3-w_1^2-w_2^2\). This positive denominator normalization exists for the global formula: for a similarity of scale k>0 take constant d=1/k; for inversion about pole p followed by similarity of scale k, take d=|u-p|²/k. Orthogonal reflections and translations preserve the form and do not change this positivity. All these coordinate functions are bounded and d bounded positively away from zero on the fixed compact K.

Let \(S(u)=u_1^2-u_2^2\), \(g=S(u)/d(u)\). Choose four fixed independent L-row references in int K. Let f be the unique real linear functional of L interpolating g at these four points, and
\[
                C=\max_{p\in K}|g(p)-f(L(p))|>0,\qquad
                H(p)=(g(p)-f(L(p)))/C.                            \tag{1}
\]
Strict positivity follows because the five functions (L,g) are invertibly linearly transformed from \(\phi=(1,x,y,x^2,y^2)/d\), so span five on every nonempty open source patch.

On the actual sites \(X_n=(Y_n,z_n)\) put \(L_n=(1,Y_n,|X_n|^2)\). Using actual labels approaching the four reference points, let \(\ell_n\) interpolate z_n linearly on L_n there, \(t_n=\max_{P_n\cap K}|z_n-\ell_n L_n|>0\) and \(h_n=(z_n-\ell_n L_n)/t_n\) as in 141. Then:

(i) The normalized height functions satisfy \(\inf_{s\in\{-1,1\}}\sup_{p\in P_n\cap K}|s h_n(p)-H(p)|\to0\). Choose signs s_n by matching H at any one fixed source test point where H≠0, with actual labels approaching it. The signed full sequence \(h_n^*=s_n h_n\) converges uniformly on actual labels to H. A common invertible homogeneous normalization of the actual lifted values \((1,X_n,|X_n|^2)\) then dehomogenizes uniformly to φ on K. Its condition number is \(\Theta(1/t_n)\) in the fixed homogeneous Euclidean coordinates.

(ii) The signed curvature parameter
\[
                             \kappa_n=\ell_{n,3}/(s_n t_n)         \tag{2}
\]
is bounded, where index 3 is the coefficient of \(|X_n|^2\) in the four-coordinate L_n. For any subsequential limit κ, the physical first-order normal shape after subtracting the fitted affine height part and dividing by signed t_n is
\[
 \sup_{P_n\cap K}\left|
 \frac{z_n-\sum_{j=0}^2\ell_{n,j}L_{n,j}}{s_nt_n}
                          -\big(\kappa |Y|^2+H\big)\right|\to0 .   \tag{3}
\]
In the similarity case its exact admissible interval is
\[
                             |f_3-C\kappa|\le d .                  \tag{4}
\]
Equivalently, after the known axis scaling and removing an affine height part, the two coefficients of the scaled u-axis quadratic height have opposite weak signs; the leading normal shape is saddle or parabolic rather than positive/negative definite.

In the inversion case write p for the pole in the u-plane, \(\zeta=d(u)/|u-p|^2=1/k>0\), and \(D\) for the image of int K under axis scaling. Let
\[
 \rho=(f_3-C\kappa)/\zeta-S(p),\qquad
 \delta_1=\operatorname{dist}(p_1,\operatorname{proj}_1D),\quad
 \delta_2=\operatorname{dist}(p_2,\operatorname{proj}_2D).
\]
Then the exact admissible interval using all ellipses compactly in int K is
\[
                               -2\delta_1^2\le\rho\le2\delta_2^2 . \tag{5}
\]
Every endpoint/interior value of (4) or (5) is realizable by actual stable finite lifts on the corresponding local domain D (with K's closure inside the region on which the specified planar formula is finite). The inversion sufficiency below allows all traces compactly in D; if the original task requires all ellipses throughout a larger U, additional constraints from ellipses outside this local domain may apply. We do not assert independent achievable profiles at every disk of one global lift.

(iii) The actual radius law is as follows. On any fixed compact family of genuine ellipses contained in int K, choose a continuous positive normalization of their actual parameter powers in scaled u-coordinates
\[
         q(u)=a_1u_1^2+a_2u_2^2+D_1u_1+D_2u_2+F,\quad a_i>0,\quad
         b=(a_1-a_2)/2,\quad
         c_q=(F,D_1,D_2,(a_1+a_2)/2).
\]
Set \(v_q=(c_q A^{-1}+b f,\ bC)\), a five-coordinate row in (L,H), and
\[
                          a_q(\kappa)=v_{q,3}-\kappa v_{q,4}>0 .   \tag{6}
\]
Along any subsequence with κ_n→κ, **every** actual witness ball for each such ellipse, even parameters chosen depending on n, satisfies uniformly
\[
                        t_n r_{n,q}\ \longrightarrow\
                              \frac{|b|C}{2a_q(\kappa)}.           \tag{7}
\]
Thus every genuinely anisotropic ellipse in these scaled coordinates has true radius of exact order \(1/t_n\), with explicit constant; for isotropic q the scaled radius tends to zero, without a further assertion about boundedness or slower divergence. The formula is invariant under positive scaling of q.

## 2. Removing genericity for the normalized profiles of all labels

Proof 141 may thin the original stocks to generic substocks. For (i)–(iii) we want the normal scale t_n measured on the actual entire disk stock, so a thinning that discarded the maximum residual would not suffice. The following strengthened thinning is useful.

For each n large, first fit the four reference quantities on selected label representatives approaching the four distinct fixed reference points (L_n independent). There are four such actual labels; to ensure source genericity among them it is enough to choose the original reference points, already L-independent, also to have independent B source rows (or all their φ-rows independent). This can be achieved by arbitrarily slight perturbation within open independent L neighborhoods: the polynomial det B is not identically zero on any open product. Fix such generic reference positions in this packet. Since they are four, there is no five-row test yet. Choose actual references near them, with all their lower-rank feature subsets independent. Pick an actual maximizer of \(|z_n-\ell_n L_n|\) on the entire disk stock.

It is not necessarily possible to include that actual maximizer and these four references in a generic five-label substock without changing references: they could all lie on a fitted ellipse exactly. Instead we use a finite **local orientation completion at every actual p,q** in the compactness proof of 141, without requiring the full disk stock generic. Fix actual distinct p,q and the three role anchor neighborhoods for the two fitted nearby ellipses in 141 §3. We may choose the anchors among actual labels to ensure every mixed quad through p has no fifth boundary label **within the finite substock comprised only of p,q and the six (or a finite path of) anchor labels**. Exact trace correspondence restricts to this substock. To construct such anchor choices uniformly when p,q vary or approach each other, it suffices to ensure the finitely many source determinants for the quads with fifth q/p/anchor labels are nonzero, except where a role did not change and the extra label is not distinct. The sign-bracketing q powers are already strictly opposite for the two endpoint quads when q−p lies in the chosen cone. To propagate orientation factors one can use **only the shared five-label union at each single-role swap**: restrict to these five labels and (separately) q if needed. Each quad has strict off-boundary source sign at the added label if the shared five-row determinant is nonzero. Choose the moving role endpoint label outside the fitted ellipse through the old quad. For a fixed p and three old actual role labels, the candidate ellipse boundary is a degree-two curve, not an open set; local density supplies choices in any fixed nearby open role neighborhood. However a uniformly moving fitted ellipse could pass through all actual labels of a small neighborhood at finite n. This is excluded by choosing several fixed target test points in that neighborhood with mutually independent φ-evaluations: a nonzero axis power cannot vanish on all five, and actual representatives preserve the five-row independence uniformly for large n. Thus at each finite role swap one can choose a new actual representative within the allowed role neighborhood, avoiding the finitely many already-required fitted ellipse boundary equations. For avoiding several such curves simultaneously, use a finite sufficiently rich calibration in that neighborhood (e.g. many disjoint groups of five with no five dependent); each nonzero curve contains at most four of these calibration labels. A number >4 times the number of forbidden curves suffices.

For clarity a simpler direct implementation is to use completely separate anchor role neighborhoods for E⁺ and E⁻ and move one role at a time, selecting new representatives from each neighborhood avoiding the one current fitted ellipse. All mixed-role quads stay admissible and B/L determinant signs stable by the fixed neighborhood margin of 141. At the very first quad the three old anchors can be arbitrary representatives of their neighborhoods with B,L independent. The two endpoint quads then give opposite q signs by the robust directional gradients. For each swap, apply 137 to the **five-label stock** that consists of the old quad plus new chosen role label. Because the new label lies strictly off the old ellipse, the five φ rows are independent, and every quadruple of this swap stock that is a current or next fitted ellipse has the strict off-boundary fifth label needed to propagate e. For the endpoint relation involving q, apply 137 separately on each endpoint quad plus q (strict q signs make those five φ rows independent). The sphere determinant ratios and e factors are features of those actual labels alone and remain consistent across these restrictions. There is no need for the same sphere to be a witness on all original labels, only for the exact restricted ellipse family to reconstruct its unique four-point sphere.

This proves 141's directed interpolation inequality (4) and its uniform constants **for every actual p,q∈P_n∩K**, because the anchor choices may now depend on p,q,n but all lie in the same fixed small neighborhoods, all proper determinant magnitudes are uniformly bounded away from zero for B/L, and all h_n values are bounded by defining t_n on the entire stock. The max scale t_n is positive: one can choose four actual roles and one off-boundary actual fifth as in the original proof, restrict to those five labels, obtain rank five, and conclude against t_n=0. The compactness and maximum-retention proof of 141 now works on all actual labels on K.

For 141 §5's rank-restoration argument connecting two distant aspect quads along finitely many mixed-role blocks, the same idea selects each next role label off the ellipse through the current actual quad, using a fixed five-label calibration within the target role neighborhood. The endpoint labels can be chosen to converge to the specified real endpoint positions: choose fixed neighborhoods as small as desired and then a slowly shrinking sequence of radii while retaining the finite calibration availability by local density. All original limiting nonzero determinant signs are robust under this shrinking choice. Interpolator e factors propagate on each five-label swap restriction. To compare endpoint residuals at some actual p approaching a fixed exterior point, restrict to that endpoint quad plus the actual p; its strict off-boundary sign suffices. Thus the full-rank restoration proof also applies without requiring global genericity.

We may therefore use all actual labels on K for the normalized profiles, with exactly the same compactness, full rank, and projective conclusions of 141. This restricted-stock argument only exploits **exact full trace preservation**; it does not justify arbitrary approximate error conclusions. If one prefers to avoid this refinement, (i)–(iii) already follow below on a generic locally dense substock with t_n measured there; the refinement is what yields the stated all-original-label scale.

## 3. Uniqueness of every normalized-height limit

By the proof of 141 (as refined above), the h_n are bounded, asymptotically equicontinuous, and every subsequence has a further subsequence converging uniformly on actual labels on K to a continuous h. Its absolute sup is exactly one, it vanishes at the four fixed independent reference rows, and (L,h) spans five on every nonempty open subpatch. The weak dual proof also gives local \(G'=(L,h)\sim M\phi\) with invertible M at every point of int K.

At any such neighborhood the rank-four Lorentz pullback in 141 yields local positive coefficients λ',μ' of its source pencil. Their ratio is forced by the actual planar metric chart Y (ratio of its two orthogonal source derivative column norms squared), hence λ'/μ'=λ/μ. Scale M by the appropriate positive scalar so its quadratic pullback has exactly the common fixed λ,μ. Use the canonical coordinate change \(C_0\phi=(V(u),S(u))\) with \(S=u_1^2-u_2^2\). This is an invertible homogeneous matrix whose Q₀ pullback is the prescribed positive pencil. As in 141, \(M C_0^{-1}\) is a Q₀-isometry preserving the radical; its first four rows are \((A',0)\) for a four-coordinate Lorentz isometry A', and its last row is \((b',c')\), \(c'\ne0\).

The local A' gives the same projective planar coordinates as the fixed global A on the open neighborhood, so \(A^{-1} A'\) fixes every ray V(u) there. It must be a scalar. Indeed select four independent V(u) there, possible by independent coordinate polynomials; the map has those four rays as eigenvectors, then choose a fifth V(u) with all four coordinates nonzero in that basis (each forbidden coordinate zero set is a proper polynomial zero set on that open source patch). Fixing this fifth ray forces all four eigenvalues equal. Since A and A' are isometries of the same nonsingular form, the scalar is ±1. Rescale the representative local M by -1 if needed, giving A'=A without changing its Q₀ pullback or projective correspondence.

The first homogeneous coordinate of Mφ is then exactly d(u)>0, and the first homogeneous coordinate of G' equals one. Thus the local formula is not just projective:
\[
               h=\frac{b'\cdot V(u)+c'S(u)}{d(u)}
                    =f'\cdot L+c'g                              \tag{8}
\]
for some constant functional f'=b'A^{-1}. On any overlapping local neighborhoods (L,g) span five on every open set, so these coefficients must agree. By connectedness of the disk interior, (8) holds with one fixed f',c' over int K and, by continuity, all K. Four independent reference zeros imply \(f'=-c'f\), with f from (1). The sup-one condition then yields \(|c'|C=1\). Hence every normalized-height subsequential limit equals H or -H exactly.

This implies the full-sequence infimum convergence in (i) by sequential compactness: otherwise some subsequence stays a fixed positive distance from both, yet has a further uniform limit equal to one. Choosing any test point with |H|>0 and its nearby actual representative, select s_n by the matching sign; for all sufficiently large n the sign is well-defined and forces the signed sequence to converge uniformly to H. This does not assert the raw h_n signs stabilize.

## 4. Uniform homogeneous normalization and its condition scale

Define \(G_n=(1,Y_{n,1},Y_{n,2},z_n,|X_n|^2)\) and let T_n be the actual invertible homogeneous coordinate map from G_n to \(G_n^*=(L_n,h_n^*)\): permute the last two coordinates, then subtract \(\ell_n L_n\) from the final coordinate and multiply it by \(s_n/t_n\). Its inverse recovers \(z_n=\ell_n L_n+s_n t_n h_n^*\). Because \(\ell_n\to0\) and t_n→0, the operator norm of T_n is at least 1/t_n and at most a fixed multiple thereof; its inverse has uniformly bounded norm and norm at least one since the first four coordinates retain the corresponding identity/permutation rows. Hence \(\operatorname{cond}(T_n)=\Theta(1/t_n)\).

By (1), (L,H) is exactly \(M_0\phi/d\) for one fixed invertible matrix \(M_0\) (first apply C₀, then A on V(u), then form the signed residual with coefficient 1/C). Thus uniform local feature convergence gives
\[
              M_0^{-1}T_n G_n(p)\ \longrightarrow\ \phi(p)/d(u)
\]
uniformly on P_n∩K. The zeroth coordinate is eventually bounded positively away from zero on K, since d is continuous positive bounded. Dehomogenization by this coordinate therefore converges uniformly to φ. Multiplication by the fixed M₀ inverse changes the condition number only by fixed multiplicative factors; the common normalization has condition number \(\Theta(1/t_n)\). This is a projective metric-limit result, stronger than the six-anchor orientation chambers of 138, but not a claim about arbitrary metric-unstable finite stocks.

## 5. Unique transformed dual limits and the signed curvature bound

For any genuine ellipse compactly in int K the normalized scaled parameter power q is written in §1 as \(q=c_q V(u)+bS\). Dividing by positive d, its exact representation in the limiting (L,H) features is
\[
                 \frac{q}{d}=(c_q A^{-1}+b f)L+b C H=v_q(L,H).
\]
The actual boundary features have rank four in this limit: \(\phi\) on any genuine axis ellipse spans four (the independent trigonometric coordinate argument), and the projective change M₀/d preserves row-span dimension. Thus \(v_q\ne0\) is the unique weak separating functional direction, and its orientation sign is fixed by the strict interior/exterior q signs and positivity of d.

Let any actual witness ball have normalized actual power
\[
       F_n(Z)=|Z|^2+d_{n,1}Z_1+d_{n,2}Z_2+d_{n,3}Z_3+e_n .
\]
The coordinate indices j of d_{n,j} are physical axes, not those of L. Rewriting exactly in \(G_n^*=(L_n,h_n^*)\) gives the coefficient vector
\[
        w_n=\big((e_n,d_{n,1},d_{n,2},1)+d_{n,3}\ell_n,\quad
                                  d_{n,3}s_nt_n\big).
\]
In particular the actual sphere's fixed positive leading coefficient gives the exact identity
\[
                           w_{n,3}-\kappa_n w_{n,4}=1 .            \tag{9}
\]
Normalize w_n to Euclidean norm one by **positive** scaling. Any subsequential coefficient limit is nonzero, has weak correct signs on all points inside the ellipse or exterior to its closure, and vanishes on its boundary, by density and the uniform \(G_n^*\) convergence. It is therefore precisely \(v_q/\|v_q\|\), not its negative, by the unique rank-four boundary kernel and the actual signs on both nonempty open sides. It follows that this normalized direction converges for every chosen sequence of actual witnesses. The same argument applies uniformly on a compact ellipse parameter family: a contrary sequence of parameters has a convergent subsequence to a genuine compactly contained ellipse, and inside/exterior points of the limiting ellipse eventually have strict same membership in the moving ellipses. Thus the unique oriented limits persist. There is no assumption of a uniform finite sign margin.

If \(\kappa_n\) were unbounded positively along a subsequence, choose a fixed sufficiently small genuine ellipse in int K with a₁>a₂, so \(v_{q,4}=bC>0\). Dividing (9) by \(\|w_n\|>0\), its left side would eventually be negative (the normalized fourth-index coordinate is bounded positively below, and the third-index coordinate bounded), contrary to its right side \(1/\|w_n\|>0\). For unbounded negative \(\kappa_n\) choose a₁<a₂. Hence κ_n is bounded. For a subsequential limit κ, taking the limit in this normalized positive identity gives for every fixed q
\[
                     v_{q,3}-\kappa v_{q,4}\ge0.                 \tag{10}
\]
This step does not yet give strict positivity; the exact admissible interval provides it. Equation (3) follows directly from \(z_n=\ell_n L_n+s_nt_n h_n^*\), after subtracting j=0,1,2 and dividing, with uniform \(|X_n|^2\to |Y|^2\).

## 6. Exact shape interval, including strict physical positivity at endpoints

In the similarity case with constant positive d=1/k, \(A^{-1}e_3=d e_3\), where e₃ is the homogeneous last coordinate basis of V. Thus
\[
             a_q(\kappa)=d(a_1+a_2)/2
                                +(a_1-a_2)(f_3-C\kappa)/2 .
\]
Any prescribed two positive squared coefficients a₁,a₂ can occur in a genuine ellipse compactly contained in int K by choosing its center there and sufficiently small positive radius level. Condition (10) for all such coefficient ratios is therefore exactly (4). Under (4) the two coefficients multiplying a₁,a₂ in the displayed expression are nonnegative and have positive sum d, so \(a_q(\kappa)>0\) for every actual a₁,a₂>0, even at endpoint equality. In scaled source coordinates the shape \(\kappa|Y|^2+H\), modulo an affine function of Y, equals
\[
          \frac{1}{C}\left(\frac{S}{d}
                           +(C\kappa-f_3)|Y|^2\right)
\]
modulo affine terms; because Y=kRu+b and \(|Y|^2=k^2|u|^2\) up to affine terms, this is proportional to \(S+\tau|u|^2\), \(\tau=(C\kappa-f_3)/d\). Its two coefficients \(1+\tau,\tau-1\) have opposite weak signs when \(|\tau|\le1\).

In the inversion case \(A^{-1}e_3=\zeta V(p)\), \(\zeta=1/k>0\). For instance factor A into a translation to the pole, the homogeneous inversion swapping zeroth and last V coordinates, scale k with Lorentz normalization, an orthogonal planar map and an output translation; apply its inverse to e₃ (output translations fix e₃) to obtain exactly ζV(p). Thus
\[
           a_q(\kappa)=\zeta\big(q(p)+b\rho\big),\qquad
           \rho=(f_3-C\kappa)/\zeta-S(p).
\]
The pole p is outside the scaled parameter domain, so every genuine ellipse compactly in D has \(q(p)>0\). For b>0, the condition is \(\rho\ge-\inf q(p)/b\); for b<0, it is \(\rho\le\inf q(p)/|b|\), and for b=0 it is automatic. We show
\[
     \inf_{\substack{q\ \text{compact ellipse in }D\\b>0}}
               q(p)/b=2\delta_1^2,\qquad
     \inf_{\substack{q\ \text{compact ellipse in }D\\b<0}}
               q(p)/|b|=2\delta_2^2.                              \tag{11}
\]
For the first, if \(\delta_1=0\) the lower bound is positivity. If \(\delta_1>0\), write \(q=a_1(u_1-h_1)^2+a_2(u_2-h_2)^2-r_0^2\), semiaxes \(A_i=r_0/\sqrt{a_i}>0\). The horizontal projection \([h_1-A_1,h_1+A_1]\) of the compact ellipse lies in the open projection of D. Thus \(|p_1-h_1|-A_1>\delta_1\) (the compact projected set has positive distance from the complement of the bounded open interval \(\operatorname{proj}_1D\)). Consequently
\[
 q(p)\ge a_1\big((p_1-h_1)^2-A_1^2\big)>a_1\delta_1^2
\]
because the product of \(|p_1-h_1|-A_1\) and \(|p_1-h_1|+A_1\) is strictly greater than δ₁². Since \(b=(a_1-a_2)/2<a_1/2\), the ratio exceeds \(2\delta_1^2\). To approach the infimum, choose any center h∈D and tiny ellipses with a₁=1, a₂=ε>0, r₀²=ε². Their semiaxes ε and sqrtε tend to zero, so they remain compact inside D for small ε. Then \(q(p)/b\to2|p_1-h_1|^2\). Vary h within D approaching its nearest allowable first coordinate to p₁ and take the infimum. This proves the first equality and strict inequality for every genuine finite ellipse (if δ₁=0, strictness follows from q(p)>0). The second follows interchanging coordinates and using a₂=1,a₁→0 with tiny ellipses. This derivation does not require p or either coordinate to lie in D. It establishes exactly (5). Strictness in (11), together with q(p)>0 at b=0, implies \(a_q(\kappa)>0\) for every such genuine ellipse, including interval endpoints. On a compact genuine ellipse parameter family the positive continuous function \(a_q(\kappa)\) is then bounded positively away from zero.

## 7. Actual normalized coefficient and radius asymptotics

Along a subsequence \(\kappa_n\to\kappa\), the normalized transformed direction convergence of §5 and exact identity (9) now give
\[
                     w_n\longrightarrow v_q/a_q(\kappa)
\]
uniformly for q on compact local ellipse parameter families and every actual witness choice. Indeed the normalized left side in (9) converges to \(a_q(\kappa)/\|v_q\|>0\), so its reciprocal forces \(\|w_n\|\to\|v_q\|/a_q(\kappa)\); on compact families the limiting positive denominator is uniform. Extracting actual physical coefficients,
\[
        d_{n,3}s_n t_n=(w_n)_4\ \longrightarrow\
                           bC/a_q(\kappa).
\]
The other two linear coefficients and the constant of F_n are the respective first four transformed entries minus \(d_{n,3}\ell_{n,j}\); multiplying by t_n sends them to zero because the transformed entries remain bounded, \(t_n|d_{n,3}|\) stays bounded, and \(\ell_n\to0\). The actual squared sphere radius is
\(\frac14(d_{n,1}^2+d_{n,2}^2+d_{n,3}^2)-e_n>0\).
Multiplying by \(t_n^2\) therefore gives the limit \(b^2 C^2/(4 a_q(\kappa)^2)\), uniformly on the compact families just described. Taking nonnegative square roots proves (7), including b=0. No rates are inferred for the base convergence t_n itself.

## 8. All locally admissible first-order parameters have actual geometric realizations

Restrict the allowed compact ellipses to the local source domain D, with its closure separated from any inversion pole. The construction also works on the closed calibration disk of labels if these lie in the closure; the allowed ellipse representatives have compact closure inside D. Reference points lie in its interior and dense finite stocks there approach all disk points, so the limiting maxima in (1) remain valid.

In the similarity case choose any \(\tau\in[-1,1]\) and take true thin lifts
\[
               Z_t(u)=(u_1,u_2,t H_0(u)),\qquad
               H_0=S(u)+\tau |u|^2
                             =(1+\tau)u_1^2+(\tau-1)u_2^2 .
\]
Every source ellipse power with a₁,a₂>0 decomposes as
\[
 q=a|u|^2+bH_0+D_1u_1+D_2u_2+F,\quad
 b=(a_1-a_2)/2,\quad
 a=(a_1+a_2)/2-b\tau>0
\]
even for endpoint τ. Define its true raw sphere power in physical Z by \(a|Z|^2+D_1 Z_1+D_2Z_2+(b/t)Z_3+F\). It evaluates on the lift as \(q+a t^2 H_0^2\). Choose one strict representative ellipse per finite trace as in 141, and t small enough to keep their finite strict membership and actual positive radii (the power remains strictly negative at the lifted center of each source ellipse for sufficiently small t). Divide by a>0 to obtain normalized actual balls. Apply the desired 3D similarity (scale k, planar rotation/reflection and translation) giving the specified limiting Y. Actual z/t tends uniformly on the disk to \(H_0/d\); \(L_n\to L\). The fitted \(\ell_n/t\) therefore converges to the linear interpolation of \(g+\tau |u|^2/d\) on L at the references. Since \(|u|^2/d=e_3^T A^{-1}L\), this latter term is exactly linear in L with fourth-index coefficient d, so the interpolation coefficient limit is \(f_3+\tau d\) there. The residual sup scale \(t_n/t\to C\), by uniform convergence on the actual dense disk stock, and normalized height tends to H. Hence \(s_n=+1\) eventually and \(\kappa=(f_3+\tau d)/C\), attaining precisely (4).

In the inversion case choose any ρ in (5), set \(H_0=S+s_0\) with \(s_0=-\rho-S(p)\), so \(H_0(p)=-\rho\). Use actual thin lifts \(Z_t=(u-p,tH_0(u))\) in 3D before inversion. For \(q=c_qV+bS\), the positive radial coefficient \(a=(a_1+a_2)/2\) and normal linear coefficient b/t, together with the appropriate ordinary translated planar linear and constant terms, give the true raw sphere power
\[
       P_t(W)=a|W|^2+\big(2ap+(D_1,D_2)\big)\cdot W_{xy}
                  +(b/t)W_3+q(p)-b H_0(p).
\]
Substituting \(W=(u-p,tH_0(u))\) gives exactly \(q(u)+a t^2H_0(u)^2\). Here the constant follows by expanding \(a|u|^2+D\cdot u+F\) about p and subtracting \(b s_0\); equivalently \(q(p)-b H_0(p)=a|p|^2+D\cdot p+F-b s_0\). For sufficiently small t the balls are genuine and every strict finite representative trace is preserved, as above. Their power at the true 3D inversion origin is \(q(p)+b\rho>0\) by (11), including endpoint ρ. Thus each actual ball strictly excludes the inversion origin, and ordinary 3D inversion maps it to an actual ball with the same membership. Apply the desired 3D similarity after inversion. On the fixed disk away from the pole, actual normal z/t tends uniformly to \(H_0/d=g+s_0/d\). The identity \(1/d=e_0^T A^{-1}L\) shows the second term is exactly L-linear, with fourth-index coefficient \(\zeta s_0\). As before \(t_n/t\to C\), signed normalized height tends to H with positive sign, and \(\kappa=(f_3+\zeta s_0)/C\). This gives exactly the prescribed \(\rho=(f_3-C\kappa)/\zeta-S(p)\). This is an actual ball construction for every local parameter endpoint, not merely a formal limiting power.

## 9. Scope and exact control

The common normalization proves the dense-projective conjectural mechanism of 137 **in the stable exact locally bi-Lipschitz class**. The scale t_n is endogenous and can tend to zero arbitrarily quickly; neither the theorem nor the constructions bound precision in the general worst finite stock problem. The physical radius law is about actual witness balls, not a symbolic coefficient enlargement, and distinguishes anisotropy in the classified scaled source coordinates rather than raw Euclidean aspect in arbitrary parameters.

The native controls check rational similarity and inversion cases, including both sharp shape interval endpoints and strict actual witness origin tests; they evaluate real finite physical sphere powers and realized normal profile scales, transformed positive leading coefficient identity, and radius-squared predictions under explicit small thin-lift scales. The replay uses a fixed finite calibration stock (its exact finite residual sup in place of the continuum supremum C), checks the physical power before and after ordinary inversion with strict source memberships, and bounds the four exact observed errors divided by the input thin-lift t²: finite scale, κ, normalized profile, scaled squared radius. These are finite-bank diagnostics, not a claimed uniform quantitative rate in the theorem. They provide independent algebraic/physical examples, not a computational substitute for the compactness and universal proofs.