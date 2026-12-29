# Adaptive scale-free second difference for an arbitrary triple collision

This removes the prescribed first/second Newton convergence assumptions for one three-anchor collision. The key is to normalize the **actual affine interpolation residual** of the third physical anchor by a scale combining its perpendicular chord deviation and the curvature contribution from the furthest chord. The limit is automatically either an independent first derivative or a finite second jet of the types already treated. The remaining geometric exclusion is an actual triangle-plane alignment with one of six circles of the five-center shape.

## 1. Uniform class

Use the genuine seven-equation weighted actual quadratic-evaluation reconstruction for \(S^3\), \(h=\sqrt\gamma\), true original residual \(O(e_i h^3)\), seven actual anchors, and bounded first mean \(e_i\ge1\). For each bank assume an affine reference three-plane \(n\cdot x=c\) with genuine sphere radius \(\rho=\sqrt{1-c^2}\ge\rho_0>0\), and all actual anchor heights \(z=n\cdot x-c\) of order \(O(h)\).

There are five representative projected unit directions \(p_0,p_1,p_2,p_3,p_4\) in the aligned orthogonal direction frame, uniformly separated by \(d_0>0\), with every four-center homogeneous affine determinant at least \(v_0>0\) in absolute value. Two additional actual anchors' projected directions approach \(p_0\), so there is one triple cluster and four other center anchors. We treat arbitrary physical spacing ratios within the triple. Precisely, it suffices that the projected distances of both additional directions from the \(p_0\) representative tend to zero along the considered sequence, with five-center margins fixed. Their relative projected approach directions may coalesce or move. Assume the three physical anchors of the triple are distinct (as they must be if all seven are an actual independent evaluation basis).

For each bank form the actual two-dimensional direction subspace \(U\subset\mathbb R^4\) of the affine plane of the three distinct physical sphere anchors in the triple. Three distinct sphere points are noncollinear. Regard each reference circle-plane direction
\[
                  V_{jl}=\operatorname{span}(p_j-p_0,p_l-p_0)
                           \subset n^\perp,\quad 1\le j<l\le4
\]
as a real two-dimensional subspace in the original physical coordinates. Assume a fixed positive angle-separation margin, expressed for definiteness as
\[
             \|\Pi_U-\Pi_{V_{jl}}\|_{\mathrm F}\ge a_0>0
                                           \quad (1\le j<l\le4).
                                                               \tag{1}
\]
The directions used here are the actual bank's five representative **radial projected** directions, not future limiting positions. Only the six circle-plane directions through the cluster center and a choice of two other centers are excluded from being close to this true physical triangle plane.

**Theorem.** Under these conditions there is a uniform \(O(R)\) strong net for all original affine queries separated at margin \(\gamma\) along any such collapsing-bank sequence, with constants depending on the stated five-center, angle, radius, height and moment margins but not on either of the two intratriple spacing scales or numerical precision. In particular no lower bound on the ratio between the two smallest physical distances of the triple, or assumption of finite conventional Newton divided differences, is required.

The theorem does not handle a pure angular osculating triangle plane simultaneously approaching one of the six circle planes in (1), or a further collapse of the five representative center shape.

## 2. Exact physical affine interpolation residual and its adaptive normalization

Write the triple's three original physical sphere anchors as \(a_0,a_1,a_2\), choosing \(a_0,a_1\) to be a pair with the largest Euclidean distance \(\delta=\|a_1-a_0\|>0\); the third may have arbitrarily small distance to either endpoint. This relabeling does not change the limiting representative center \(p_0\). Put
\[
              d=a_1-a_0,\qquad a_2-a_0=\lambda d+w,\qquad
              w\perp d .
\]
Since each endpoint's distance to \(a_2\) is at most \(\delta\), and the three distinct sphere points are noncollinear, we have \(0<\lambda<1\), \(w\ne0\). The actual affine triangle direction plane is \(U=\operatorname{span}(d,w)\).

Set
\[
             D=\max(\|w\|,\lambda(1-\lambda)\delta^2),\quad
          v=d/\delta,\quad \omega=w/D,\quad
                         \theta=\lambda(1-\lambda)\delta^2/D.
\]
Here \(0\le\theta\le1\), \(\omega\perp v\), \(\|v\|=1\), and \(\max(\|\omega\|,\theta)=1\). We pass to subsequence limits of these bounded quantities when analyzing a potentially difficult bank sequence. The defining scale \(D>0\) is not presumed comparable to the square of the largest chord or to either ordinary second difference.

Keep the five representative anchor value rows, the cluster representative now being \(a_0\). Replace the other two actual anchor value rows by
\[
      S_1(F)=\frac{F(a_1)-F(a_0)}{\delta},\qquad
      S_2(F)=
       \frac{F(a_2)-(1-\lambda)F(a_0)-\lambda F(a_1)}{D}.
                                                               \tag{2}
\]
This is an actual invertible linear transformation of the seven original value equations for every bank, independent of any asymptotic approximation. It stays valid with arbitrarily small \(\lambda\) or \(1-\lambda\), and with the third anchor exponentially closer to one endpoint.

For any quadratic polynomial in the original physical coordinates, exact Taylor expansion at \(a_0\) gives
\[
\begin{split}
   F(a_2)-(1-\lambda)F(a_0)-\lambda F(a_1)
        &=DF(a_0)w+\lambda D^2F[d,w]+\tfrac12 D^2F[w,w]\\
        &\quad-\tfrac12\lambda(1-\lambda)D^2F[d,d].
\end{split}
\]
After division by \(D\) the middle mixed term is \(O(\delta)\) times the bounded Hessian, because \(\|w\|/D\le1\), and the self term is \(O(\|w\|)\). Thus when the triple physically collapses, the limits of the two added actual transformed evaluations are exactly
\[
      S_1^\infty(F)= DF(a_*)v_\infty,\qquad
      S_2^\infty(F)= DF(a_*)\omega_\infty
                         -\tfrac12\theta_\infty D^2F[v_\infty,v_\infty].
                                                               \tag{3}
\]
This applies individually to each original feature; no uncontrolled divided-difference norm remains. The original sphere equation evaluated in these transformed constraints yields
\[
           a_*\cdot v_\infty=0,\qquad
                           2a_*\cdot\omega_\infty=\theta_\infty ,
                                                               \tag{4}
\]
using unit \(v_\infty\). This is important when distinguishing first and second tangent jets. Equations (2)–(4) are a physical interpolation scheme for the real anchors, not a constructed least-squares fitting approximation.

The construction also works with any fixed equivalent vector norm for the scales \(\delta,D\) after choosing the farthest pair in Euclidean distance. For example using \(\ell_1\) to keep a rational replay exact replaces \(\|v_\infty\|=1\) by \(1/2\le\|v_\infty\|\le1\) and the right side of (4) by \(\theta_\infty\|v_\infty\|^2\). This is just a bounded normalization of the same actual row equations and their limit.

## 3. Close triple: no adaptive jet needed

If the true cluster diameter \(\delta=O(h)\), all its actual projected directions are within \(O(h)\) of the representative center: true heights are \(O(h)\) and the tangential sphere radius is bounded below. The five representative centers remain separated and have no five concyclic. The earlier at-most-six-center ten-product pure transverse localization theorem therefore applies directly with all three extra-close actual anchors assigned to that same representative. It gives true physical reference-center distance \(O(e_i h)\) on finitely many parts and the usual first-moment diameter nets. This case does not need condition (1).

## 4. Far relative to \(h\): all adaptive normalized limits fall in the previous Hermite classifications

Consider a subsequence on which \(\delta/h\to\infty\), while the cluster collapses (the projected convergence and heights imply physical collapse). The normalized first difference \(v_\infty\) is orthogonal to \(n\) because both endpoint heights are \(O(h)\). It is tangent to the reference physical sphere by (4), so in the normalized tangential coordinates \(y=\operatorname{proj}_{n^\perp}x/\rho,\ z=n\cdot x-c\) its limit is a nonzero angular \((\xi,0)\) tangent to \(p_0\). Pass to limits of the five representatives, frame, offset, and \(\omega,\theta,v\). Their shape margins persist.

If \(\theta_\infty=0\), we have \(\|\omega_\infty\|=1\), perpendicular to \(v_\infty\), and it too is physically tangent to the sphere by (4). The two added transformed limit rows (3) are simply two independent first derivatives. If the height component of \(\omega_\infty\) is zero, its angular directions are independent in the tangent plane at \(p_0\); use the preceding same-center two-tangential-Hermite theorem (five centers and one triple, no four coplanar). If the height component is nonzero, the second limit derivative is genuinely mixed, and the earlier five-center mixed physical Hermite-saddle theorem applies. Both proofs select well-conditioned independent feature columns in their rank-seven transformed **limit** value/derivative matrix, adjust exact actual rows and then repair using true physical height freedom. Their arguments rely only on the exact invertible transformation of the seven actual value constraints and its limit, not the particular formula originally used for a divided difference; (2), (3) give exactly the required structure here.

If \(\theta_\infty>0\), multiply the second transformed equation by the fixed number \(-1/\theta_\infty\), which preserves exact equivalence of the seven actual value equations. Its limit becomes
\[
        DF(a_*)[-\omega_\infty/\theta_\infty]
                                +\tfrac12 D^2F[v_\infty,v_\infty].
\]
After the fixed linear change to \(y,z\) feature coordinates this is precisely a finite second Newton-type jet with the common initial tangent direction \(\xi\) and second vector \((\eta,b)\) given by the physical vector \(-\omega_\infty/\theta_\infty\). The sphere relation (4) converts to \(2p_0\cdot\eta+\|\xi\|^2=2kb\), \(k=-c/\rho^2\), as in the preceding finite second-jet theorem. Thus if \(b\ne0\), apply its mixed finite second-normal branch directly. If \(b=0\), the finite pure second angular jet needs its three-center circle compatibility exclusion. We check this next.

When \(\theta_\infty>0,b=0\), both \(v_\infty\) and \(\omega_\infty\) lie in \(n^\perp\), and they are nonzero independent: \(v_\infty\) is unit, \(\omega_\infty\perp v_\infty\), and the physical radial component of \(\omega_\infty\) is nonzero by (4). Their span is the limit of the actual triangle direction planes \(U\), since \(d,w\) are perpendicular and their respective directions converge (the normalization of \(w\) has a nonzero limit). The pure first direction \(\xi\) and the pure second acceleration coefficient \(\eta\) span, up to the fixed nonzero \(\rho\) scaling, this same limit two-plane. If a circle plane through the limiting \(p_0\) and two of the other centers were compatible to both jet orders, its direction plane would contain both of these independent directions and hence equal their span. This contradicts the positive projection-plane gap (1) in the limit. The pure finite second-jet theorem therefore also applies in this branch.

The preceding theorems obtain \(O(e_i h^3)\) true actual quadratic residuals with uniformly bounded physical coefficients by adjusting the independent selected columns of the transformed actual evaluation matrix. In this adaptive reduction the corresponding transformed bank matrices converge by (3) to exactly their respective reference rank-seven matrices (including any added physical height coefficients satisfying those limit constraints), so their independent-column and exact-actual-zero arguments apply verbatim. No division by \(D\) or \(\delta\) in the resulting physical coefficients is required; those scalars occur only in (2). Each branch has a finite root localization, actual regular-curve or nondegenerate critical-point repair and the common \(O(R)\) true first-moment net.

## 5. Uniformity

If the net-size ratio were unbounded under the stated quantitative shape margins, choose a sequence of ever larger ratios. Margins bounded away from zero have a trivial finite sphere-cell net bound, so restrict to \(h\to0\). Pass to convergent frame representatives and offset; the five-center determinant and separation conditions persist. The projected triple collapse and height bound ensure physical collapse. If \(\delta/h\) stays bounded on a subsequence use §3; otherwise pass to \(\delta/h\to\infty\) and extract the bounded \((v,\omega,\theta)\) limits. Every such limit is a previous well-conditioned reference model by §4, with any pure compatible-circle degeneracy excluded by (1). Its corresponding proof bounds the ratio uniformly on that subsequence, a contradiction.

This gives uniformity in the two intratriple distance ratios, including the regime where an ordinary second Newton difference would diverge or the normalized endpoint parameters coalesce catastrophically. The proof does not assert that the remaining triangle-plane alignment regime is benign; it identifies exactly the excluded pure curvature/circle alignment in this adaptive classification.

## 6. Independent exact scale-adaptive controls

The replay uses eight true rational \(S^3\) banks over the same five non-four-coplanar rational representative directions: one near triple, a far triple with unequal independent angular scales, two extremely unequal pure second-jet triples with the extra parameter spacing as small as \(h^3\), two normal-deviation-dominated triples, and two mixed finite-curvature triples. It uses the Euclidean furthest pair and \(\ell_1\) rational normalization for the two transformed rows, checks the strict \(0<\lambda<1\), exact orthogonality and exact sphere interpolation-residual identity, and forms the true original full feature matrix with the literal transformations (2).

The exact normalized feature Gram determinants stay positively bounded in all banks and the transformed feature row norms are bounded. The limiting classification diagnostics show \(\theta\to0\) in the independent and normal-dominated cases, \(\theta=1\) in the pure ultra-close-extra case (closest squared distance divided by \(h^2\) is less than one despite far diameter), and \(\theta\) near \(0.5796\) with nonzero height component about \(-0.2264\) in the mixed-curvature case. The six true physical projection-plane gaps of each bank are verified by exact rational projector calculations. The smallest gap squared among the examples remains positive (about \(0.234\) in the pure ultra-close-extra examples).

The replay has 72 true physical labels, 48 exact actual-plane gap checks, 288 exact weighted basis-volume tests (all original cluster anchors remain in the selected actual basis), 504 exact Cramer bounds, 72 weighted reconstruction checks and 2,340 literal score-margin inequalities. These are separate normalized matrix/physical geometry controls; the preceding corresponding limit theorems supply the exact row repair and first-moment net implications in each classified branch.