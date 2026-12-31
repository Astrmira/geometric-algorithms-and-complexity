# C2: fixed quadratic projection shear gives a true extension of curvature-anchor flattening beyond raw collinearity

## Scope

This is an exact positive extension of the preceding actual competitor-miss curvature-anchor theorem. It handles banks that are not collinear in the original xy projection, but have robust barycentric brackets in one shared **quadratically sheared projected plane**. The shear is fixed per counted group (or from a fixed finite palette), not a different arbitrary shear at each row. No approximation of a near-line barycenter is asserted.

Work in a common Euclidean-normalized cube with coordinate bounds |x|,|y|,|z|≤1. The actual open-ball scores are
\[
          f_i(p)=z-\alpha_i x-\beta_i y-\kappa_i Q(p)-\tau_i,\qquad
           Q(p)=\|p\|^2,\quad 0<\kappa_i\le1/6,\quad
                            |\alpha_i|,|\beta_i|\le2 ,
\]
so their actual hits are exactly \(f_i>0\); the common z-side direction ensures this normalization. Each actual row has at most K stock hits, and every distinct stock-label pair belongs together to at most λ rows. Fix ε,ρ>0 and a fixed planar vector \(t=(t_x,t_y)\) with \(|t_x|+|t_y|\le1/32\). Define the common projection
\[
                       X_t(p)=(x-t_x Q(p),\ y-t_y Q(p)).
\]
Suppose each row has at least a sufficiently large constant number \(L_{\varepsilon,\rho}\) of marked actual hits p, each of which has the following robust competitor-exclusive bracket: for any other row j marking p as well, there is a convex combination of actual hits of i that actually miss B_j, not including p, whose \(X_t\)-barycenter is exactly \(X_t(p)\) and with Euclidean squared variance \(V=\sum\omega_\ell\|q_\ell-p\|^2\ge\rho^2\). One need only have the combination for the relevant minimum-effective-curvature competitor below; the stated all-competitor premise is convenient and restriction-hereditary.

Then the number of such rows satisfies
\[
                      M\le C_{\varepsilon,\rho}\lambda N^{1+\varepsilon}(1+K)^2.
                                                                    \tag{1}
\]
The constants can be chosen uniformly for the indicated small fixed t range. No mark power shallowness, effective-curvature comparison between rows, or coordinate precision condition is assumed. A finite palette of these fixed t choices multiplies the bound by its cardinality. This is a shared nonlinear projection in the original 3-space, but the final halfspace feature map will be a single true common map per stock group; actual ball signs, not approximate projection geometry alone, establish the proof.

For t=0 this recovers the common-cube part of the prior exact raw projection theorem. Nonzero t includes certain genuinely curved raw projected strands: if marked projections satisfy \(y-t_y Q=m(x-t_xQ)+b\), they are exactly collinear in the sheared coordinates while their raw xy barycenter can genuinely fail. Exact left/right brackets in the sheared line plus a physical variance lower bound give the condition. This is not a theorem for all variable-direction near-line strips, or for arbitrary row-dependent t values; the common shear and exact barycentric matching are essential premises here.

## 1. True shared-mark margin in effective curvature

Define row effective curvatures \(k_i=\kappa_i+\alpha_i t_x+\beta_i t_y\), which may be negative. The true score is exactly
\[
             f_i(p)=z-\alpha_i X_{t,1}(p)-\beta_i X_{t,2}(p)
                                  -k_i Q(p)-\tau_i .
\]
Because \(|t_x|+|t_y|\le1/32\), \(|k_i|\le1/6+1/16<1/4\). At a shared mark p, take an i-only combination against j as in the hypothesis. Write \(h=\bar z-z_p\), \(V=\sum\omega\|q-p\|^2\), and \(R=\overline{Q(q)}-Q(p)\). Matching \(X_t\) gives exact weighted displacement in the first two original coordinates equal to \(t R\). The actual quadratic identity centered at p yields
\[
             D R =V+2z_p h,\qquad D=1-2(p_x t_x+p_y t_y)>0.
\]
Indeed \(R=V+2p\cdot(\bar q-p)\), and its horizontal term is \(2(p_x t_x+p_y t_y)R\). Therefore
\[
    \overline f_i=f_i(p)+h-k_iR
        =f_i(p)+\frac{D-2z_p k_i}{D}\,h-\frac{k_i}{D}\,V .
\]
The analogous formula holds for competitor j. With the stated bounds, every \(D-2z_p k_i\) is in [1/4,2]; also D>0. The true exclusive-hit positive average and miss nonpositive average can therefore be divided by these positive coefficients, giving
\[
 \frac{k_i}{D-2z_p k_i} V-\frac{D f_i(p)}{D-2z_p k_i}<h
 \le\frac{k_j}{D-2z_p k_j} V-\frac{D f_j(p)}{D-2z_p k_j}.
\]
For \(k_i\ge k_j\), use \(f_j(p)>0\) (p is a shared actual hit) and the difference identity for the two fractions to get
\[
                            f_i(p)>
                  \frac{k_i-k_j}{D-2z_p k_j}V
                    \ge \tfrac12(k_i-k_j)\rho^2 .               \tag{2}
\]
This remains meaningful when effective curvature order reverses original curvature order, or either k is negative. We did not assume \(R\) itself positive; the lower bound is on full centered Euclidean variance V, and the true algebra eliminates R exactly. No approximation of raw projected displacement is hidden.

## 2. Scalar anchor stock grouping

On the marked stock define the fixed label anchor \(l(p)=\min\{k_j:p\text{ is marked in row }j\}\). Apply (2) with the actual minimum row if it differs; if it is the own row, strict original membership suffices. Thus \(f_i(p)>(k_i-l(p))\rho^2/2\) for every marked p.

Use the one-dimensional high-arity rank canonical stock library on the fixed scalars l(p), exactly as in the preceding theorem. Every row's marked set lies in the exact prefix \(l(p)\le k_i\); split it over a constant number of canonical stocks and select one U retaining a fixed fraction. For \(\bar k=\max_{p\in U} l(p)\), we get
\[
                        f_i(p)>\tfrac12(k_i-\bar k)\rho^2
\]
on every retained mark, with \(k_i-\bar k\ge0\). The group U fixes \(\bar k\) regardless of its sign or absolute precision. Library mass is \(O_\varepsilon(N^{1+\varepsilon})\), reducing ε beforehand if desired. The actual exclusive competitors used in (2) were considered before grouping; their witnesses need not be in U and their genuine miss signs are not altered.

## 3. Correct centered common feature transform for the quadratic shear

Define the group's common feature map from original three-space into real three-space
\[
       \Phi(u)=u-T Q(u),\qquad T=(t_x,t_y,\bar k).
\]
The actual row score with gap \(\Delta=k_i-\bar k\ge0\) is
\[
             f_i(u)=\Phi_z(u)-\alpha_i\Phi_x(u)-\beta_i\Phi_y(u)
                                  -\tau_i-\Delta Q(u).          \tag{3}
\]
Choose one subbox of a fixed small partition of the common physical cube, center \(u_0\), with maximum squared radius \(r^2\le\rho^2/32\), retaining a fixed fraction of the U-retained marks. Put \(v=u-u_0\), \(Q_c=\|v\|^2\). The exact feature translation identity is
\[
 \Phi(u)-\Phi(u_0)=M v-TQ_c,\qquad M=I-2T u_0^{\mathsf T},
 \qquad D_0=\det(M)=1-2u_0\cdot T\in[1/4,2].
\]
The matrix is invertible, and \(M^{-1}T=T/D_0\). Therefore the group-fixed affine transformation of the common features
\[
                        W=M^{-1}(\Phi(u)-\Phi(u_0))
                           =v-(T/D_0)Q_c
\]
satisfies the exact identity
\[
                       Q(u)=Q_c/D_0+2u_0\cdot W+\|u_0\|^2 .
\]
Insert this into (3). It shows that \(f_i\) is an affine function of the **three** fixed W-coordinates minus \((\Delta/D_0)Q_c\). Define the strict witness score
\[
                           H_i=f_i+\frac{\Delta}{D_0}(Q_c-r^2).
\]
This is affine in W (equivalently in the original Φ group features). For every physical stock point of the subbox, \(Q_c\le r^2\) so \(H_i\le f_i\); there are no false-positive true-ball hits. At every retained mark, (2) yields
\[
     H_i>\Delta\rho^2/2-4\Delta r^2\ge 3\Delta\rho^2/8\ge0 .
\]
When \(\Delta=0\), this simply preserves the strict original score. Thus all chosen actual hits survive. The translation formula is needed because naively flattening \(\|u-u_0\|^2\) in the original sheared coordinates could change its quadratic coefficient through the linear terms.

For each fixed U and subbox, its physical stock subset has now a single real feature map in dimension three (same for all assigned rows). The witness trace is shallow, at most K original real labels, and after the constant-size retention steps has at least two labels. The shallow halfspace count \(O(s(1+K)^2)\) for s labels and point-pair codegree λ bound the number of such assigned rows. Summing over the stock library mass and disjoint subbox partitions proves (1). The features can coincide for different labels without harming the finite halfspace trace count; no injectivity hypothesis is needed.

## 4. Remaining geometric question

The theorem permits exact barycenters in one shared asymmetric quadratic projection, and thus certain continuously curved raw projections for which the original raw-barycenter comparison was invalid. But a variable near-line row can require a different tiny shear t, and an arbitrary physical projected comb may have no robust high-variance bracket even in a suitable shared small shear. One would need a genuine common-shear selection or other argument for those rows. The proof does not simply replace such residuals by zero. It uses every original competitor miss and preserves actual true hits exactly after flattening.

## 5. Independent actual curved-projection sphere controls

The replay uses a rational parametrization of the ordinary auxiliary sphere \(x^2+z^2+(y-R)^2=R^2\), with \(R=32\). For its points the physical identity \(y=Q/64\) holds exactly. Thus pairs of opposite-x rational sphere sites have a nonzero raw horizontal barycenter displacement, but their projection \((x,y-Q/64)\) has exact zero barycenter. Actual physical ball rows used for testing are separately defined by the normalized \(f_i\) scores in this theorem, with real ordinary centers and positive squared radii.

Three genuine two-ball banks use these curved projected sites. In two cases the effective curvature order reverses the raw curvature order with positive effective curvatures; the third also has negative effective curvatures in both rows. The final two banks rotate the horizontal axes by a rational 3–4–5 rotation, so both shear components are genuinely nonzero while all true Euclidean powers are preserved. The short- and long-bracket marks are chosen from different rational auxiliary sphere arcs, with z values yielding strict own hits and actual strict competitor misses. All 36 original true sphere signs, including nearby misses, are evaluated exactly; all six raw projected barycenters are genuinely displaced, all six fixed-quadratic-projection barycenters exactly match, and all twelve competitor-exclusive endpoint checks pass. Three actual larger-effective-curvature anchors satisfy the strong physical margin.

Using a non-origin subbox center, the replay verifies 24 centered feature/quadratic identities and twelve exact affine-witness score identities, with all six intended actual shared hits retained strictly (three with zero gap) and all six tested nearby actual misses excluded. The interpolation and true score tests are rational arithmetic, not an approximate replacement of original sphere geometry. These small physical banks isolate the new shear/margin/feature-transform mechanism; the analytic theorem handles arbitrary stock and the pessimistic constant marker threshold.
