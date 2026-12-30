# Full-jet rank-two cubic/quartic subfamily: one small curvature-coordinate derivative suffices

This is a strict extension of the small-transverse-derivative family in **2026-12-30-T2035-c2-moving-fulljet-secondary-finite-types-and-curvature**, §3. Only the derivative in one actual curvature-key direction must be $O(s^2)$; the other actual transverse derivative may be of its full physical order $s$. It covers a previously missing part of the large transverse direction family. The intermediate directions in which this one curvature-coordinate derivative is bigger than $s^2$ but still negligible compared with the other transverse derivative remain open.

The proof also gives a useful generalization of the chord-crossing theorem: the exact parabola need not be polynomial, as long as its planar graph has uniformly strongly signed, bounded curvature. This is an actual score/noise theorem, not a linear approximation to a fictitious replacement stock.

## 1. The strongly convex or concave graph version of the new chord theorem

Fix constants $0<c\le C$ and a $C^2$ function $g$ on a real interval with either $c\le g''\le C$ or $-C\le g''\le-c$ throughout the interval. Permit all actual separated scores
\[
        a t+b Q+c' g(t)+\sum_{j=1}^d D_j H_j-k,
             \qquad |D_j|\le K_0,\quad |\mathrm{score}|\ge\gamma,
                                                        \tag{1}
\]
on arbitrary finite labels $(t,Q,H_1,\dots,H_d)$, with fixed d. The coefficients on the three displayed exact base features are unrestricted; in particular **the coefficient on g need not be bounded**, since g has no residual attached to that term. The noise coefficients do have the stated fixed bound. Then at absolute hit threshold k' and inverse fraction $R=N/k'$, the conclusion is
\[
   \tau\le C_{c,C,d,K_0}R\ln(2+U)
        \quad\text{if }\sum_{j=1}^d |H_{ji}|\le U\gamma ,
\]
and quantitatively
\[
      \boxed{\quad \tau\le
        C_{c,C,d,K_0}\frac{N+\sum_{i,j}|H_{ji}|/\gamma}{k'}.\quad} \tag{2}
\]

Here is the only geometric change needed from **c2_parabolic_rank1_mean_chord_crossing_endpoint**. Perturb tied scalar keys if necessary preserving the finite true separated signs as before; if g concave, reflect its graph vertically. The graph points $(t_i,g(t_i))$ are genuinely in convex position. For two crossing actual pair traces with the same sign class of the unrestricted Q coefficient (zero belongs to the nonnegative class), cancel the two exact graph coordinates at the actual chord intersection. After normalizing the bounded noise coefficients, the interpolated noise vectors must have L1 difference at least $2\gamma$, just as in equations (4)–(6) of that theorem. Color edges by the sign and the bins of width $\gamma/(4d)$ of their actual two endpoint noise vectors; there are $O((1+U)^{2d})$ colors.

For interleaved endpoint times $t_1<t_2<t_3<t_4$ put $a=t_2-t_1,\ b=t_3-t_2,\ c_1=t_4-t_3$. Let $E_2$ be the vertical height of the chord $(1,3)$ above the graph at $t_2$, and $E_3$ the height of the chord $(2,4)$ above its graph at $t_3$. The one-variable linear interpolation remainder theorem gives
\[
  (c/2)ab\le E_2\le(C/2)ab,\qquad
  (c/2)bc_1\le E_3\le(C/2)bc_1.                         \tag{3}
\]
The chord intersection lies at abscissa $t_2+\theta b$, with $\theta=E_2/(E_2+E_3)$. Its right interpolation fractions on the two edges are
\[
          \lambda=\frac{a+\theta b}{a+b},\qquad
          \mu=\frac{\theta b}{b+c_1}.
\]
Consequently
\[
  0<\lambda-\mu=(1-\theta)\frac{a}{a+b}
                         +\theta\frac{c_1}{b+c_1}
       \le (1+C/c)\frac{\min(a,c_1)}b.                   \tag{4}
\]
For example if $a\le c_1$ use $\theta\le(C/c)a/(a+c_1)$ from (3); the other side follows from the analogous bound on $1-\theta$. This derivation is uniform in all three gap scales, including arbitrarily unequal or tiny ones. It does not replace the real curve by a parabola.

Same-color endpoint noise errors contribute at most $\gamma/4$ to their interpolated difference, and the remaining term has L1 norm at most $2U\gamma\,|\lambda-\mu|$. Thus a crossing imposes
\[
       \min(a,c_1)\ge \eta b,\qquad
       \eta=\frac{1}{8(1+C/c)U}.
\]
The exact crossing-clique ratio argument of the parabola endpoint theorem is unchanged. In any clique of m edges put the separator between all left and all right endpoints; their adjacent gap inequalities force each intermediate right/left distance ratio into $[\eta,1/\eta]$ and increase that ratio by factor at least $(1+\eta)^2$ each time. Hence m is $O_{c,C}(U\ln(2+U))$, without conditions on the extreme first/last ratios. Capoyleas–Pach on the actual convex graph points gives a hereditary separated two-trace bound $O(N(1+U)^{2d+2})$. The co-hit graph sampling/degeneracy step, Haussler separated-packing sampling, fixed-VC repair, and first-moment dyadic summation from the chord theorem apply literally; VC dimension is now bounded by d+4. This proves (2), including arbitrary overlap and all slopes within this abstract coefficient hypothesis.

## 2. An actual three-key radial approximation in the secondary full-jet graph

Use exactly the full-first-jet moving normalization of T2035. At a secondary rank-two zero with nonzero residual order $m=3$ or $4$, use fixed orthonormal coordinates $(t,q_1,q_2)$ and the actual moving graph
\[
q=b_j(t)=(b_{1j}(t),b_{2j}(t)),\qquad
\|q_i-b_j(t_i)\|\le C\epsilon_i,\quad
\epsilon_i=\delta_i/s^2 .
\]
Here s is the true normalization scale, $\delta_i$ the actual physical evaluation residual, and $t_i,q_i$ are actual normalized primary keys. The physical sphere map's three tangent coordinates are affine functions of these keys with scale s. Its only nonlinear coordinate is the real radial height $h(t,q)$, whose second and higher partial derivatives through order four are $O(s^2)$. The actual moving graph and its derivatives on a fixed small interval have bounded values. At a cubic or quartic root there exists a fixed choice of first transverse unit coordinate for which $b_{1j}''$ is bounded away from zero with constant sign on that interval; the other transverse coordinate is orthogonal. For a genuine quartic root the two vectors $b_j'',b_j'''$ are uniformly independent there. These are the exact finite-type facts from T2035, §2. The same finite Taylor-anchor argument yields fixed finitely many anchors $t_a$ (moving with the system but not with residual layers) such that $|t_i-t_a|^m\le C\epsilon_i$.

On each anchor piece find a single affine radial approximant $L(t,q)$ as follows. Put $G=\partial_q h(t_a,b_j(t_a))$, and $\phi(t)=h(t,b_j(t))-G\cdot b_j(t)$. At the anchor, and throughout the small interval, the second through fourth derivatives of $\phi$ are $O(s^2)$. Indeed the second and higher partial derivatives of h have that bound, while the sole first-transverse-derivative terms contain $\partial_q h-G=O(s^2)$ by the bounded chart diameter and Hessian bound. Terms involving the t-derivative of h never multiply higher derivatives of the t-coordinate itself since that coordinate is linear. The same chain-rule argument gives each derivative bound directly.

If m=3, choose $B_r=G+\lambda e_1$ with $\lambda=\phi''(t_a)/b_{1j}''(t_a)$, so $B_r-G=O(s^2)$. If m=4, choose $B_r=G+\Lambda$ by the two independent equations $\Lambda\cdot b_j''=\phi''$ and $\Lambda\cdot b_j'''=\phi'''$ at the anchor, again $\Lambda=O(s^2)$. Define
\[
 L(t,q)=h(t_a,b_j(t_a))+
            [h_g'(t_a)-B_r\cdot b_j'(t_a)](t-t_a)
            +B_r\cdot(q-b_j(t_a)),\qquad h_g(t)=h(t,b_j(t)).
\]
Then the graph radial residual vanishes through order two (m=3) or three (m=4) at the anchor, with next derivative O(s²). Thus its actual value there is $O(s^2|t-t_a|^m)=O(\delta)$. For off-graph actual points integrate $\partial_q h-B_r=O(s^2)$ along the actual transverse segment; its length is $O(\epsilon)$, so this too is $O(\delta)$. We have proved
\[
                   H_{\rm rad}(t_i,q_i)=h(t_i,q_i)-L(t_i,q_i)
                        = O(\delta_i).                         \tag{5}
\]
No two-affine-plane representation was assumed; L uses all three actual tangent keys.

## 3. Only the single curvature-coordinate derivative must be small

Any original physical unit-normal score on this anchor piece is **exactly**
\[
             A t_i+B_1 q_{1i}+B_2 q_{2i}
                             +D_0 H_{\rm rad}(t_i,q_i)-b_0,     \tag{6}
\]
where $|D_0|\le1$. The tangential affine-coordinate coefficients include the affine radial replacement L. Fix the same reference graph key $t_*$ used for the transverse-derivative matrix in T2035. Restrict original queries by the strictly weaker one-component condition
\[
       |n^{\mathsf T}\partial_{q_1}\Psi(t_*,b_j(t_*))|
                                  \le K_* s^2                  \tag{7}
\]
for any fixed K_*. There is no assumption on the q2 derivative: it may be arbitrarily large compared with $s^2$, up to physical scale s. By the $O(s^2)$ derivative variation of the actual radial height and the fact that $B_r-\partial_q h(t_a,b_j(t_a))=O(s^2)$, the effective first-transverse coefficient $B_1$ in (6) satisfies $|B_1|\le C_{K_*}s^2$ at every anchor. This is exactly why merely being a small *angle* to the orthogonal direction is insufficient for this step; (7) is an absolute physical bound.

Set $g=b_{1j}$, $Q_i=q_{2i}$, and the second actual noise ordinate
\[
                  H_{\rm graph,i}=s^2(q_{1i}-g(t_i))=O(\delta_i).
\]
Replace only the first actual key term in (6) by this exact identity:
\[
 \boxed{\quad
      A t_i+B_2 Q_i+B_1 g(t_i)
           + (B_1/s^2)H_{\rm graph,i}
           +D_0 H_{\rm rad,i}-b_0 .
       \quad}                                                   \tag{8}
\]
This is precisely the theorem of §1: the unrestricted coefficients on the exact graph and free key are allowed, while the two actual noises are O(δ) and their coefficients are bounded by fixed constants. In particular it is immaterial that $B_2/s^2$ can diverge arbitrarily fast. Every actual original score and its margin are unchanged, not just approximately preserved.

Apply (2) to each fixed anchor group at its absolute threshold share. The quantitative cost $O((n+\sum \delta_i/\gamma)/k')$ sums directly across the bounded anchor groups. The original high-residual/outside group and the regular/second-order groups are handled by their previously established squared-distance mean argument. Thus the actual full-jet rank-two secondary cubic/quartic neighborhoods have the linear bare first-moment endpoint for all queries satisfying (7), even if their remaining transverse derivative is arbitrarily dominant.

This includes the small-transverse-vector class of T2035, §3, but also genuine near-orthogonal large-transverse queries with the q1 curvature-coordinate derivative of physical order $s^2$ and q2 derivative of order s. The complementary curvature-dominant theorem in T2035, §4, still covers its original large directions with positive relative projection onto $b_0''$. Neither theorem yet covers the intermediate class in which $|B_1|/s^2$ diverges while $|B_1|/|B_2|$ tends to zero. Nor does this rank-two result assert a full resolution of secondary rank-one/horn or arbitrary full-first-jet sequences.

## 4. Exact finite controls

The exact rational replay checks 216 strongly convex nonparabolic chord intersections and curvature-gap inequalities with input gap scales from 2^-120 to 2^120, as well as both signs of the true nonlinear functions $g(t)=\pm(t^2+t^4/16)$ on actual complete pair banks of 8 and 12 labels (all 28 and 66 pairs for each sign). It audits 15,472 actual strict-score signs and 1,136 actual crossing-pair comparisons. Twelve independent actual moving-rank-four sphere stocks (168 sites), with genuine cubic and quartic graph models, verify 168 exact full Gram residuals, 168 actual radial-affine error bounds and 168 actual graph-noise error bounds. Their 480 distinct physical normals satisfy the one small curvature-coordinate derivative bound while their other derivative has magnitude at least a constant times s (so its ratio to s² diverges); the exact score identity is verified on 13,440 physical label-query tests. All 960 corresponding physical spherical tests have positive bounded-ball radius, and 13,440 actual Euclidean ball power/sign identities are checked. There are six real physical crossing pair comparisons in these stocks; other pair traces occur without crossings. Actual primary tangent keys are used throughout (not the unnormalized stereographic generator keys). These controls audit the exact structure and enlarged regime; universal asymptotics follow from the proof.
