# A1 method obstruction: the central unit-radius three-site reflection family cannot improve its 2D threshold

The companion exact-call theorem \`A1-separated-relative-noise-exact-call-low-dimensional.md\` provides a fully adaptive three-call lower bound for hidden planar relative-error queries above \(\rho_0=2\sin50^\circ\), i.e. relative error \((\rho_0-1)/(\rho_0+1)=0.2101383127\ldots\). The following local extremal result proves that optimizing the angles or using a smaller common central query circle in that natural unit-radius central three-site construction cannot lower this threshold.

The scope is deliberately narrow. It does not settle the unrestricted planar gap between the known two-call and three-call noise thresholds.

## Exact restricted statement

Let
\[
 p_0=0,\quad p_1=1,\quad p_2=e^{i\theta},\qquad
 60^\circ\le\theta\le180^\circ.
\]
These sites are pairwise separated by at least one. Take two true queries \(q_1=re^{i\phi_1},q_2=re^{i\phi_2}\) of the same radius \(0<r\le1\), where \(q_1\) has unique nearest site \(p_1\), and \(q_2\) has unique nearest site \(p_2\). Include their radial mirror partners \(q'_1=re^{i(2\theta-\phi_1)}\) across line \(p_0p_2\), and \(q'_2=re^{-i\phi_2}\) across line \(p_0p_1\). These four actual queries will be part of any central-first common-response adaptive lower construction of this specific form.

For any common relative-noise transcript at the three sites for these four queries, its distance ratio \(\rho=(1+\varepsilon)/(1-\varepsilon)\) must obey
\[
 \boxed{\rho>\rho_0=2\sin50^\circ}
\]
(or at least \(\rho_0\) if weak winner ties are permitted in a limiting construction). In particular the infimum of the ratio over this strict family is exactly \(\rho_0\), by the companion \(160^\circ\) construction approaching equality from above. The proof uses only the four radial queries; including the additional two chord-reflected queries to enforce arbitrary-first adaptive lower bounds cannot improve this local infimum.

## Proof

Suppose for contradiction that all four queries have a shared relative report at each outer site with ratio \(\rho\le\rho_0\). At each outer site one of the original queries has distance strictly below \(r\) because it uniquely beats the central site's distance \(r\). Thus every outer-site distance of the four queries is strictly below \(\rho_0 r\).

Let \(\gamma\in[0,180^\circ]\) denote the smaller angular distance between any of their directions and either outer-site direction. The squared distance \(1+r^2-2r\cos\gamma\) then gives
\[
 \cos\gamma > {1+(1-\rho_0^2)r^2\over2r}.
\]
The right side is decreasing for \(r>0\), since its derivative is \(-1/(2r^2)+(1-\rho_0^2)/2<0\). For \(r\le1\) it is at least its value at one, \(1-\rho_0^2/2=\cos100^\circ\). Hence **all four directions are within strictly \(100^\circ\) of both outer-site directions**.

Winning against the central site also implies that each original query is within strictly \(60^\circ\) of its own site: its normalized directional cosine is greater than \(1/(2r)\ge1/2\). Choose angle representatives
\[
 -60^\circ<\phi_1<60^\circ,\qquad
 \theta-60^\circ<\phi_2<\theta+60^\circ .
\]
As \(60^\circ\le\theta\le180^\circ\), the second interval gives \(0<\phi_2<240^\circ\). Being within strictly \(100^\circ\) of site \(p_1\)'s direction 0 forces \(\phi_2<100^\circ\); it cannot wrap to the alternative interval starting at \(260^\circ\). Therefore \(\theta<160^\circ\). Also \(q'_2\) has direction \(-\phi_2\); its smaller circular angular distance to \(p_2\) is below \(100^\circ\), and the positive sum \(\theta+\phi_2<260^\circ\) cannot wrap into the opposite allowed interval. Thus \(\theta+\phi_2<100^\circ\) and \(\theta<100^\circ\).

Now the reflected \(q'_1\) has represented direction \(2\theta-\phi_1\in(60^\circ,260^\circ)\) and is within strictly \(100^\circ\) of direction 0. Again no wrap is possible, so \(2\theta-\phi_1<100^\circ\). Consequently \(\phi_1>2\theta-100^\circ\ge20^\circ>0\). Since \(q_1\) strictly prefers \(p_1\) over \(p_2\), the two outer sites having equal radii, necessarily \(\phi_1<\theta/2<50^\circ\). This follows by comparing \(\cos\phi_1\) and \(\cos(\theta-\phi_1)\) on \([0,180^\circ]\). It follows that the direction of \(q'_1\) is greater than \(3\theta/2\ge90^\circ\). Its squared distance to \(p_1\) is therefore greater than \(1+r^2\).

On the other hand \(q_1\)'s own squared distance to \(p_1\) is less than \(r^2\), and also less than \(1+r^2-2r\cos50^\circ\).
* If \(r\le5/6\), the squared-distance ratio at \(p_1\) between \(q'_1\) and \(q_1\) exceeds \(1+1/r^2\ge61/25\).
* If \(5/6\le r\le1\), use \(\cos50^\circ>3/5\) and \(2r/(1+r^2)\ge60/61\). Then the ratio exceeds
\[
 \frac{1+r^2}{1+r^2-2r\cos50^\circ}
 >\frac{1}{1-36/61}=\frac{61}{25}.
\]
For an entirely algebraic check of the trigonometric constants: \(\rho_0\) is the root in \((1.5,1.6)\) of \(x^3-3x+1=0\). The polynomial is increasing there; its value at \(31/20\) is positive, so \(\rho_0<31/20\), \(\rho_0^2<61/25\), and \(\cos50^\circ=\sin40^\circ>\sqrt{1-(31/40)^2}>3/5\).

Both cases contradict the supposed shared report ratio \(\rho^2\le\rho_0^2<61/25\). This proves the restricted sharp lower bound.

## Independent exact controls

The standalone companion replay verifies the exact rational root bracket for \(\rho_0\) and the algebraic comparisons just used. It then enumerates a separate finite bank of rational unit directions, \(p_2\) directions and five central radii from \(3/5\) to 1. In 150 actual physical site/radius banks there are 21,303 query pairs with the required strict outer winning labels. Every radial reflection is computed rationally; 41,090 literal nonzero site distance-range comparisons are made, and no bank violates the exact rational lower bracket \(1.532088886237<\rho_0\). The finite replay is only a control, since the preceding proof covers the entire continuous restricted family.

Other three-site arrangements with unequal outer radii, different first-query witness sets, more sites, or central-query radius greater than one are not ruled out. An unrestricted lower threshold closer to the proven upper interval remains a genuine new problem.
