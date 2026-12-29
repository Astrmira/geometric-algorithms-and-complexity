# Adaptive error-layer cones and the angularly matched unbounded-curve regime for ten equations

This removes a new class of genuinely unbounded interpolation coefficients from the remaining ten-equation directional problem. The key is not to demand \(O(e_i\gamma)\) physical curve approximation in every direction: a near-normal test's tangential coefficient may be much smaller than one, while its global affine-slab residual is already \(O(e_i\gamma)\). Combine that with an angular dictionary whose size grows polynomially in the **point error layer**, not in the absolute inverse angle.

## 1. Adaptive error-layer angular dictionaries

Keep the fixed weighted actual anchors of the earlier ten-equation theorem. Assume four anchors with three-dimensional affine span \(H\), diameter \(D\), normalized spatial normal \(n_H\), margin \(\gamma=h^2\), and point weights \(e_i\ge1\) with bounded mean. We may take \(D\ge h\), since the entire smaller-diameter case is already linear. All nonconstant queries are normalized to spatial norm one. Write
\[
            \theta(u)=\|\operatorname{proj}_{n_H^\perp}u\| .
\]
Partition the stock by its **original** weighted-error layers \(e_i\le1\) or \(2^{j-1}<e_i\le E_j=2^j\). Fix constants \(L>0,a\ge0\), and call a label direction-eligible for a query when its layer satisfies
\[
                              \theta(u)\le L E_j^a D.               \tag{1}
\]
There is a common strong net of size \(O_{C,L,a}(R)\) hitting every separated query that has at least the prescribed absolute threshold \(k=N/R\) **direction-eligible actual hits**. We do not require that every label or every hit of a query be direction-eligible.

Here is the proof, including the necessary separate treatment of the distant labels in the earlier arbitrary-axis cone theorem. On a given layer \(E\), the sphere-normal cone (1) about \(n_H\) and its negative has a cover by
\[
                       B_E=O((1+L E^a)^3)
\]
predetermined spherical axis cones of angular radius \(O(D)\). For small cone size this follows by covering the three-dimensional stereographic parameter ball of radius \(O(L E^aD)\) by a fixed mesh of width \(D\); the sphere chart is uniformly Lipschitz there. If \(L E^aD\) is bounded below, cover the entire unit three-sphere by two bounded stereographic charts and \(O(D^{-3})=O((1+L E^a)^3)\) mesh sites. Both constructions include the negative cone. Only a constant multiple of axes per mesh point is needed, and the axes can depend on the layer, not on the test.

Use the previously established arbitrary-axis cone's common configurations on the fixed near stock \(\|x_i-a_1\|\le\varepsilon_0\). As proved there, for each prescribed axis, a fixed four-plane partition exists in that chart, with normalized height residual \(O(E\gamma/D^2)\). Every direction in its \(O(D)\) axis cone is represented by \(O(E)\) three-dimensional shear configurations (up to four fixed parts and signed dummy labels). Across this layer's \(B_E\) axes the joint halfspace-net theorem pays only
\[
                    O((n_E/k_E)\ln(2+B_E E))
                          = O_{L,a}((n_E/k_E)(1+\ln E)),            \tag{2}
\]
using the same label stock and the same one-quarter part threshold as in that theorem. This is a simultaneous configuration argument, not the union of \(B_E\) individually constructed axis nets. One near-stock representative covers constant-sign queries on the near stock.

Use the standard square-root layer mass allocation with \(\sum p_E E=O(1)\); then the sum of (2) at the half-global-threshold shares is \(O(R)\). Every query with at least half the global threshold of eligible near hits qualifies in some direction-eligible layer. For the omitted fixed far stock, the original four-anchor product bound gives mass \(O_C(\gamma)\) when \(D\) is small. An ordinary fixed-VC net at the other half-threshold costs \(O(R\gamma\ln(2R))=O(R)\) when \(\gamma\le1/\ln(2R)\). For larger \(\gamma\), the monograph's global support-representative bound \(O(\gamma^{-3/2})\) is already \(O(R)\). The fixed-positive-diameter case was previously closed by the noncollapsed-anchor theorem. Thus the claimed net hits every query heavy in its eligible hits, including those essentially carried entirely by the original far outliers.

Two related refinements of the immediately preceding line-tube direction theorem follow by exactly the same layer principle:

* On a fixed line tube, for \(\theta\ge h\) call the edge eligible on layer \(E\) if \(|u_H\cdot d_f|\ge \kappa\theta/E^a\). Its uncertain key interval in the line-tube proof is now \(O_\kappa(E^{1+a}h)\), independent of the individual query. Tile at that width. The true physical diameter net on a tile still costs \(O_\kappa((n'/k')[1+(1+a)\ln E])\). The same stride argument and first-moment summation give a linear net for every query heavy in its hits on these eligible line-tube layers. The case \(\theta<h\) is in the old \(O(D)\) cone.
* For a fixed predetermined spatial line direction \(v\), call the layer eligible when \(|u\cdot v|\le K E^a\gamma/D\). As long as \(K E^a\gamma/D<1/2\), the earlier weak-axial shear grid enlarged to this interval uses \(O_K(E^{1+a})\) values, and its joint three-dimensional configurations still cost logarithmically in \(E\). If the permitted axial bound reaches \(1/2\), use a different coordinate as the retained reference and a full bounded-ratio grid: a normalized test has some component at least \(1/2\), and the ratio of the dropped component to it is at most two. For the fixed axis to be dropped, ensure a complementary component is large by separating tests with complementary norm at most a fixed constant; alternatively in this saturated-layer situation use the adaptive angular dictionary (1), since \(D\ge h\) and \(K E^a\gamma/D\ge1/2\) imply \(2K E^aD\ge1\), so **all** query directions are eligible in (1). This latter argument avoids any need to use a complementary component that could vanish. It shows with fixed threshold division that the adaptive weak-axial layer claim holds also for the saturated case.

For the angular curve theorem below only (1) with \(a=1/2\) is needed. It is significant that high-error hits can be removed **query-dependently** by a single net throughout the whole stock; we do not fix one threshold-dependent angular cutoff for all tests.

## 2. The circle/sphere within the actual global affine slab

Write \(H=\{x:n_H\cdot x=c\}\), put \(\rho=\sqrt{1-c^2}>0\), and identify its intersection with the unit three-sphere as the two-sphere of radius \(\rho\) centered at \(c n_H\). It contains all four actual anchors. Use a two-dimensional stereographic chart of this actual two-sphere, with one selected anchor \(a_1\) at its north pole and a first tangent axis aligned along the chart displacement of a farthest anchor (or any axis with a key of magnitude comparable to \(D/\rho\)). For the anchor chart coordinates write
\[
         (t_j,y_j),\qquad L_j=t_j^2+y_j^2,\qquad
       p_j=\frac{(2t_j,2y_j,1-L_j)}{1+L_j},\qquad
                             a_j=c n_H+\rho p_j .                  \tag{3}
\]
Here \(p_j\) is a unit three-vector in the orthogonal direction space of \(H\). When \(D/\rho\) is sufficiently small all anchors belong to this chart and \(\|(t_j,y_j)\|\lesssim D/\rho\).

Suppose the four-by-four matrix with rows \((1,t_j,L_j,t_jL_j)\) is invertible. Let its unique transverse interpolant be
\[
                  y_j=B t_j+C L_j+F t_jL_j,\qquad
                       M=\max\{1,|B|,|C|,|F|\}.                   \tag{4}
\]
The constant term vanishes at the actual pole anchor. Unlike the earlier bounded-curve theorem, no bound on \(M\) is assumed; \(\rho\) also may collapse. Define
\[
                                 \Lambda=\rho/M .
\]
For every fixed \(K>0\) there is one strong net of size \(O_{C,K}(R)\) for all original separated test directions with
\[
                                    \theta(u)\le K\Lambda .        \tag{5}
\]
This is a genuine additional angular interval when \(M\to\infty\) but \(D M/\rho\to0\). It can contain the entire range \(D\ll\theta\lesssim\rho/M\), which is outside the original \(O(D)\) cone.

If \(\Lambda\le C_0D\) for a fixed large constant then (5) is already covered by the \(O(D)\) arbitrary-axis cone. We henceforth assume \(D M/\rho\) is below a sufficiently small fixed constant. This also implies \(D/\rho\) is small, so the chart is valid. Choosing a far anchor with \(|t_j|\gtrsim D/\rho\), its actual equation (4) gives
\[
 |B|\le |y_j/t_j|+M|L_j/t_j|+M|L_j|
              \le C_1(1+M D/\rho+M (D/\rho)^2)=O(1).              \tag{6}
\]
If the chart axis is directly aligned with the far anchor displacement then \(y_j=0\), making the estimate even smaller. Thus the possible blowup of the interpolation is confined to the \((L,tL)\) coefficients; the crucial linear coefficient is bounded in the new nontrivial regime. If \(D/\rho\) is not small, (5) is again in the old cone, since \(M\ge1\).

## 3. The exact quadratic residual in the original \(S^3\)

For an actual label write \(z_i=n_H\cdot x_i-c\), and let \(p_i=\operatorname{proj}_{n_H^\perp}x_i/\rho\), expressed in the chart-oriented orthonormal coordinates of \(H\)'s direction space. Then
\[
                         \|p_i\|^2
                  =1-(2c z_i+z_i^2)/\rho^2,\qquad
                            |z_i|\le C_2 e_i\gamma .               \tag{7}
\]
The last inequality is the actual global affine residual, not a radial approximation.

Take a **fixed near stock** \(\|x_i-a_1\|\le c_\star\rho/M\) for very small absolute \(c_\star>0\). Then \(\|p_i-p_1\|\le c_\star/M\), so \(\|p_i\|\) is bounded away from zero and infinity. Put \(\widehat p_i=p_i/\|p_i\|\), a true unit vector with a near-pole chart \((t_i,y_i)\) having magnitude \(O(c_\star/M)\). The radial correction satisfies, by (7) and the bounded norm,
\[
          \|\widehat p_i-p_i\|\le C e_i\gamma/\rho^2.               \tag{8}
\]
Using the sphere identities in this chart, the expression
\[
  \mathcal P(p)=\frac{
       p_2(1+p_3)-B p_1(1+p_3)-C(1-p_3^2)-F p_1(1-p_3)}4         \tag{9}
\]
is a degree-two polynomial in the three coordinates \(p\). On unit \(p\) it equals
\[
             \mathcal P(p)=\frac{y-Bt-(C+Ft)(t^2+y^2)}{(1+t^2+y^2)^2}.
\]
Evaluate (9) as an actual restriction on the original sphere using \(p=\operatorname{proj}_{n_H^\perp}x/\rho\), without normalizing. Its coefficient norm is \(O(M/\rho^2)\): \(\rho\le1\), the cubic chart mode \(tL\) in (9) is only quadratic in \(p\), and the orthogonal coordinate map has norm one. By (4) the row vanishes at the four real anchors. The weighted quadratic scaffold gives
\[
                       |\mathcal P(p_i)|
                               \le C e_i\gamma M/\rho^2.            \tag{10}
\]
Replacing \(p_i\) by \(\widehat p_i\) changes (9) by at most \(O(M\|\widehat p_i-p_i\|)\), using a uniform bounded region for \(p\) and its polynomial derivative. By (8), (10) and the bounded chart denominator,
\[
           |y_i-Bt_i-(C+Ft_i)(t_i^2+y_i^2)|
                                 \le C e_i\gamma M/\rho^2.         \tag{11}
\]
All constants here are independent of both \(\rho\) and \(M\); the displayed factors are explicit.

## 4. Contraction at the adaptive key scale

Choose small fixed \(c_1>0\) and consider \(|t|\le c_1/M\). Let \(Q(t)=C+Ft\), \(B_0(t)=Bt+Q(t)t^2\). By (6), \(|B_0(t)|\le C c_1/M\). Choose a fixed large \(C_3\) for the contraction ball \(|y|\le C_3 c_1/M\). Then
\[
                  y\longmapsto B_0(t)+Q(t)y^2
\]
maps that ball into itself and has derivative magnitude at most \(2M(1+c_1/M)C_3c_1/M\le1/2\), by choosing \(c_1\) sufficiently small. This estimate uses the adaptive key radius \(1/M\) and does not assume bounded \(C,F\). It defines a unique fixed point \(y_c(t)\). Its format is bounded independently of numerical coefficients: it is the small root of a quadratic in \(y\), equivalently
\[
                       y_c(t)=\frac{2B_0(t)}
                            {1+\sqrt{1-4Q(t)B_0(t)}}              \tag{12}
\]
with the same formula valid for \(Q=0\). The contraction choices make the discriminant uniformly positive. Choose \(c_\star\) from §3 sufficiently small that every near-stock chart label has \(|t_i|\le c_1/M\) and lies in the contraction ball.

Subtract the fixed-point identity from (11). By contraction,
\[
                            |y_i-y_c(t_i)|
                                  \le C e_i\gamma M/\rho^2 .
\]
The spherical inverse chart is uniformly Lipschitz. Define the physical curve inside the actual global slab
\[
  C_H(t)=c n_H+
        \rho\frac{(2t,2y_c(t),1-t^2-y_c(t)^2)}{1+t^2+y_c(t)^2}.
\]
It is genuinely spherical and in \(H\). The physical projected label \(x_{H,i}=x_i-z_i n_H\) first differs from \(c n_H+\rho\widehat p_i\) by at most \(C e_i\gamma/\rho\) by (8), and then differs from the curve by at most \(C e_i\gamma M/\rho\). Consequently
\[
                    w_i=\frac{\rho}{M}(x_{H,i}-C_H(t_i)),
                           \qquad \|w_i\|\le C e_i\gamma .         \tag{13}
\]
No physical error \(O(e_i\gamma)\) is claimed without the scaling; the unscaled error may be arbitrarily larger.

## 5. Query-angular compensation and the first-moment curve theorem

For a normalized original test \(F(x)=u\cdot x+b\), the exact score on near labels is
\[
         F(x_i)=u\cdot C_H(t_i)+b+
                             \frac{M}{\rho}u_H\cdot w_i+u_n z_i.  \tag{14}
\]
The coefficient vector of the actual fixed residual feature \((w_i,z_i)\) is bounded by a constant depending only on \(K\) for every query (5), since \(\|(M/\rho)u_H\|\le K\). Its norm error mean is \(O_C(\gamma)\) by (7) and (13). The first term in (14) is an affine score on the fixed bounded-format curve (12); it has a bounded number of monotone key intervals and bounded finite predicate complexity. These facts do not depend on \(M,\rho\), since (12) is a rational expression and a single square root of a bounded-degree polynomial on its positive-discriminant interval. The earlier polynomial/semialgebraic-key arbitrary-vector first-moment net theorem therefore gives a linear strong net for **all** original separated tests (5) on the near stock, at its assigned half threshold. The same proof works with coefficient norm bounded by \(K\) rather than one: rescale the residual features by the corresponding fixed constant.

For the complement of the fixed near stock, (1) of the preceding weighted-radius theorem and \(D\ge h\) imply
\[
        c_\star\rho/M<\|x_i-a_1\|\le C\sqrt{e_i}D .
\]
Hence \(\theta(u)\le K\rho/M\le C_K\sqrt{E_j}D\) at every such label's layer. Every hit of a query (5) outside the curve domain is therefore direction-eligible in §1 with \(a=1/2\) and a fixed sufficiently large \(L\). Use that *one adaptive-cone net* at the other half threshold. A heavy original query must be heavy in the near stock or among these eligible hits. Both nets cost \(O_{C,K}(R)\), proving (5), including all possible residual outliers.

## 6. Scope

This is a near-global-slab-normal theorem for unbounded coefficients and arbitrary \(\rho>0\), distinct from the earlier all-direction bounded-coefficient theorem. The condition \(M\theta\le K\rho\) is substantive: it makes the tangential score error \(O(e_i\gamma)\) while keeping the global order-one normal coefficient on the actual thin slab residual \(z_i\). The adaptive angular dictionary is necessary to cover the high residual labels outside the small contraction domain. Merely discarding them as a small mass would be insufficient for arbitrary \(R\).

The invertibility/interpolation condition (4) can fail, or \(M\) may be so large that \(\rho/M=O(D)\), in which case this supplies no new angular interval. The still potentially hard directions for this shape have \(\theta\gg\max(D,\rho/M)\), intermediate axial projections from the preceding line-tube theorem, or a truly degenerate interpolation matrix. The proof does not settle those unrestricted cases.

## 7. Exact independent physical controls

The rational replay uses two new physical banks on actual two-spheres inside distinct affine three-planes of the original \(S^3\). Their intersection radii are \(4/5\) and \(512/65537\), and their transverse cubic interpolation coefficients are of orders \(2^{10}\) and \(2^{14}\), diverging from the previous bounded-coefficient model. Four true original anchors in each bank, plus four off-plane perturbations and three distinct midpoint keys, are projected to the actual four-dimensional quadratic-evaluation span and undergo exhaustive weighted maximum-volume basis selection. Both selected anchor sets are exactly the original four. The 22 labels have verified mean weights less than 1.25 and 1.003 respectively. The exact \((\Lambda/D)^2\) ratios exceed 262,144 and 1,073,741,824 respectively (with downward rounding).

The replay checks 660 exact volume determinants, 88 Cramer bounds, 22 actual weighted reconstructions, 22 radius/slab inequalities, 22 literal original quadratic residual inequalities for (9), 22 exact radial normalization controls, 22 cleared chart numerator identities and residual bounds, 22 adaptive contraction brackets, 1,705 rational bisections, 22 root brackets and 22 scaled physical residual bounds (13). Each constructed surrogate curve point is exactly on the actual affine two-sphere; bisection uncertainty is bounded by the final bracket width using the contraction bound. It then generates 70 real separated affine test offsets with true tangential normal magnitude strictly greater than the physical anchor diameter and at most \(\Lambda\). All 770 exact original margins, bounded rescaled coefficients and full score identities (14) are checked. No assertion of arbitrary ill-conditioned interpolation is inferred from those finite banks.

A separate exact rational angular-grid control uses five layers \(E=1,4,16,256,2^{22}\), including a saturated global angular cone. For 290 actual unit directions it independently rounds their chart coordinates to the radius-\(D\) mesh axes and verifies both squared physical chord distance and squared sine of the inter-axis angle at most \(D^2\). The total dictionary slot count is computed symbolically and bounded by a fixed polynomial in \(\sqrt E\); enormous meshes are not materialized. This verifies the geometric covering mechanism used in §1; the common-label joint halfspace net and first-moment summation themselves are the analytic argument.
