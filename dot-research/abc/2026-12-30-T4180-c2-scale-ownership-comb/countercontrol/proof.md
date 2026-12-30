# Arbitrarily many physical localization scales at one central shallow shared marker

This is a negative control for extending precision-free radius coding to a bound on **the number of local metric scales given a shared marker p**. Even all centers on the same ray with essentially equal radius, robust centered tangent-plane projection, strict shallow hits, and point-pair codegree one do not imply such a scale bound. The construction does not have polynomial average incidence degree.

## 1. Rational physical construction

Given any integer m≥2 and b≥5, put
\[
t_i=2^{-b(m-i+1)}\quad(1\le i\le m),\qquad
\sigma=t_1^4/1024,\qquad s_i=\sigma 2^{-(i-1)}.
\]
The ring parameters grow by the factor \(2^b\). Let
\[
\tau_i=2t_i t_{i+1},\qquad
d_1=1,\quad d_{i+1}=d_i+\frac{s_i-s_{i+1}}{2\tau_i}.
\]
All center distances lie in the very short interval
\[
1\le d_i\le1+\sigma/(4t_1^2)<1+1/4096,
\]
by summing the positive increments \(s_i/(8t_i t_{i+1})\). Define rational
\[
r_i=d_i+\frac{s_i}{2d_i},\qquad \delta_i=s_i^2.
\]
Use the true open ball \(B_i\) with center \(c_i=(0,0,d_i)\) and squared radius \(r_i^2+\delta_i\). Its actual positive slack at p=(0,0,0) is
\[
S_i=r_i^2+\delta_i-d_i^2
=s_i+\left(1+\frac{1}{4d_i^2}\right)s_i^2.
\tag{1}
\]
The actual radii remain in \([1,1+1/1024]\) (indeed much closer to 1); squared radii and all coordinates are rational.

Choose a common finite family of distinct rational unit tangent directions \(u_g\in S^1\), including a fixed eight-direction set surrounding the origin. Put the ring points of row i at
\[
L_i=\frac{2r_i t_i}{1+t_i^2},\quad
H_i=d_i-r_i+\frac{2r_i t_i^2}{1+t_i^2},\qquad
x_{ig}=(L_i u_g,H_i).
\]
These points are exactly on the sphere centered c_i of radius \(r_i\), hence have strict actual ball power \(\delta_i\) for the slightly enlarged \(B_i\). Their height and tangent radius satisfy
\[
\tag{2}
t_i^2<H_i<3t_i^2,\qquad t_i<L_i<3t_i.
\]
Indeed the negative height term is \(s_i/(2d_i)\ll t_i^2\), \(r_i\) is close to 1, and \(t_i^2\le 2^{-10}\). The rings are mutually disjoint because their tangent radii grow by factors greater than \(2^{b}/3\), and every point is distinct from p. The stock consists **only** of p and all these rings.

## 2. All own rings are exact genuine ball traces together with the shared p

Consider the nominal lines
\[
\phi_i(H)=s_i+2d_i H.
\]
Consecutive lines intersect precisely at \(\tau_i\), and these crossing heights strictly increase. For \(j>i\), inequality (2) gives \(H_i\le\tau_i/2\le\tau_k/2\) for all \(k\ge i\), since b≥5. Telescope the consecutive slope changes:
\[
\phi_i(H_i)-\phi_j(H_i)
=\sum_{k=i}^{j-1}2(d_{k+1}-d_k)(\tau_k-H_i)
\ge (s_i-s_j)/2\ge s_i/4.
\]
For j<i use \(H_i\ge2\tau_{i-1}\ge2\tau_k\) for all k≤i−1:
\[
\phi_i(H_i)-\phi_j(H_i)
=\sum_{k=j}^{i-1}2(d_{k+1}-d_k)(H_i-\tau_k)
\ge (s_j-s_i)/2\ge s_j/4.
\]
Thus the nominal gap is always at least \(\max(s_i,s_j)/4\). Passing to the actual intercept \(S_i\) in (1) and the enlargement \(\delta_i\) perturbs the power comparison by at most \(C\max(s_i,s_j)^2\), much smaller than this gap.

Explicitly, for every g the actual ball power of \(B_j\) at \(x_{ig}\) is
\[
S_j+2d_jH_i-\|x_{ig}\|^2
=(S_j+2d_jH_i)-(S_i+2d_iH_i)+\delta_i .
\]
For j=i this is exactly \(\delta_i>0\); for j≠i the previous gap makes it strictly negative. The power at p is \(S_j>0\). Hence the complete genuine ball trace of each \(B_i\) on the stock is precisely the p label and that row's ring labels. Every two rows intersect only at p; every actual pair of distinct labels belongs to at most one row.

## 3. Centrality, local power, radius and scale implications

Take the physical local length \(\ell_i=4t_i\). From the exact sphere parametrization and the very small \(s_i\), every own ring point has norm≤\(\ell_i\). Its tangent projection is exactly \(L_i u_g\). Including eight surrounding directions makes their convex hull contain a disk centered at p's tangent projection of radius at least \(a\ell_i\) for a fixed small a (e.g. \(a=1/16\)), even after removing one direction; adding arbitrary further distinct rational directions cannot hurt this fixed anchor control. The common shared p is thus a robustly interior projection marker for every ring. All actual powers \(S_i\) at p and \(\delta_i\) on ring points are negligible relative to \(\ell_i^2\); even \(S_i/\ell_i^2\) tends uniformly to zero as the smallest parameter shrinks.

The actual ring diameters and their distances from p are \(\Theta(t_i)\) with absolute constants. They therefore supply m local scale bands separated by arbitrary factors (increase b). In contrast all true radii and center distances are virtually identical. This satisfies the previous precision-free central shallow and barycentric radius hypotheses; it is **not** a counterexample to those radius band bounds.

The common marker p has degree m, so simply bounding the number of metric cube/depth scale codes conditional on an individual marker cannot be a general consequence of robust centrality, shallow actual powers, comparable curvature, or low codegree. In the whole stock with K directions per ring the label number is \(N=mK+1\), and total incidence \(m(K+1)\). One may choose \(K=\Theta(\log m)=\Theta(\log N)\) by adding rational directions to the eight anchors: all exact powers and codegree remain. Average degree stays bounded, tending to \(1+1/K\), despite arbitrarily many scales at p. Thus this is a method obstruction for the localization stage of main note 103, not a high-average-degree counterexample to its remaining precision-free conjecture. An amortized/group-scale ownership argument would still be possible and is genuinely needed.

## 4. Independent exact controls

The replay constructs dyadic t,s, rational d,r,L,H and actual rational ring coordinates at three very different scale-gap choices. It checks norm-squared sphere identities, nominal line gaps, all true own/cross ball powers, common marker overlap/codegree, robust centered projected edge distances after deletion of any one anchor direction, comparable physical radii, and arbitrarily separated actual local diameters. The frozen banks have 5, 6 and 7 distinct lacunary scales with step exponents 5, 16 and 32, 144 actual exact spherical ring labels, 18 actual shared p slacks, 92 exact nominal interline gaps, 15 crossing heights, 880 original true own/cross powers, 46 physical pair-overlap checks, 1,152 centered disk edge checks, and 15 actual diameter gaps. The universal construction is the explicit algebra above, not inferred from simulation.
