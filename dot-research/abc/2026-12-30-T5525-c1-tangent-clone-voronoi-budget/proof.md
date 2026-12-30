# C1/C6: a Voronoi-slice angle budget for genuine shared tangent-clone selector circles

## Real micro-prefix architecture and theorem

Consider a finite stock of \(N\) distinct points \(P\subset\mathbb R^3\), each assigned a fixed unit clone direction \(e_p\). Let \(\mathcal B\) be a family of genuine empty spheres with distinct contact sets \(S_B\subseteq P\), where each \(k_B=|S_B|\ge3\). Empty means every contact has zero power, and every other point of \(P\) is strictly outside. For each \(B\), with center \(c_B\), assume there exists a real vector \(w_B\) such that on every contact \(p\in S_B\)
\[
 (p-c_B)\cdot e_p=0,\qquad
 w_B\cdot e_p=1,\qquad
 w_B\cdot p=\alpha_B \ \ \text{(a constant across the contacts)}.     \tag{1}
\]
Write \(\kappa_B=\|w_B\|\ge1\). These are a natural sufficient architecture for an exact shared microscopic interval selector on straight tangent clones. Then
\[
 \boxed{\displaystyle
       \sum_{B\in\mathcal B} k_B
       \arctan\!\left(\frac{\cot(\pi/k_B)}{\kappa_B}\right)
       \le \pi N .}                                                \tag{2}
\]
In particular
\[
                  \sum_{B\in\mathcal B}\frac{k_B^2}{k_B+\kappa_B}
                         \le 2\pi^2 N .                            \tag{3}
\]
If all \(k_B\ge k\ge3\), \(\kappa_B\le K\), this gives
\[
                \#\mathcal B \ \le 2\pi^2N(k+K)/k^2 .
\]
Thus with \(\kappa_B=O(k)\) for equally rich rows, their total contact mass is linear. A mechanism using \(M\) true equally \(k\)-rich empty rows with \(M\ge N^{1+\eta}\) would instead require \(\max_B \kappa_B\ge M k^2/(2\pi^2N)-k\), a genuinely extreme common-shift condition.

This is a real-sphere, real Voronoi-geometry theorem, not an unrestricted bound on all ball traces, nor all empty contact sets. It is relevant to one proposed replacement of the four-dimensional line-and-microprefix architecture of main note 75 by three-dimensional tangent clone lines. If the hypothesized large family of strict contact sets existed, the identities below would supply its interval selector; (2) obstructs doing so with moderately conditioned common translations. It leaves arbitrary large \(\kappa_B\), other selector architectures and free C1 unresolved.

The C6 angle-budget results concern true projected facet interiors and normal cones of higher-dimensional polytopes; here we use **pointwise different Voronoi plane slices**, the concrete shared-clone shift and the two-dimensional sector distortion. The numerical condition \(\kappa_B\) is the physical center-motion length per unit clone position, not a free normalization.

## 1. Why the shared shift has the advertised geometric meaning

Write \(R_B>0\) for the original radius. For a point on a tangent clone \(p+u e_p\) of a designated contact, shift the sphere center to \(c_B+t w_B\) and choose squared radius
\[
 R_B^2+t^2(\kappa_B^2-1)-2t(\alpha_B-w_B\cdot c_B)+W^2 .       \tag{4}
\]
The radius is positive for sufficiently small \(t,W\), by continuity at the original positive radius. Expansion using (1) gives squared distance minus the new squared radius exactly
\[
                              (u-t)^2-W^2                       \tag{5}
\]
for every designated contact clone. Thus \(u\in(t-W,t+W)\) is a common strict interval test, independent of \(p\). For any fixed finite stock and query roster, sufficiently small clone displacements and sufficiently small center/radius moves preserve every strict off-contact miss, since all original off-contact powers were positive. This is a genuine sufficient physical selector architecture (it is not asserted necessary for all realizations of micro-prefix tables).

Also \(w_B\ne0\), so \(w_B\cdot p=\alpha_B\) says the designated contacts lie in a plane perpendicular to \(n_B=w_B/\kappa_B\). Its intersection with the actual sphere contains at least three distinct points and hence is a nondegenerate circle. No three distinct points of a circle are collinear. Each contact is an extreme vertex of its planar convex polygon. This is why these are genuine circular contacts, not arbitrary noncoplanar empty-sphere facets.

## 2. Two-dimensional Voronoi slices

For each stock point \(p\), let its closed usual nearest-site Voronoi cell in **center space** be
\[
         V_p=\{c:\|c-p\|^2\le\|c-q\|^2\text{ for all }q\in P\}.
\]
It is a convex polyhedron, with \(p\) in its interior because all stock points are distinct. Slice it by the plane
\[
                 H_p=\{c:(c-p)\cdot e_p=0\},\qquad K_p=V_p\cap H_p .
\]
The slice is a full two-dimensional convex polygonal region in its plane since it contains a relative neighborhood of \(p\); it may be unbounded.

Fix \(B\) and one contact \(p\in S_B\). Because the sphere is empty with all other stock points strict, its center \(c_B\) is in \(V_p\) and all inactive Voronoi inequalities remain inactive in a neighborhood of \(c_B\). Its local displacement cone is therefore
\[
                 \{u:u\cdot(q-p)\le0\text{ for every }q\in S_B\}.    \tag{6}
\]
Since \(q-p\in n_B^\perp\), this is a product of a planar pointed normal sector in \(n_B^\perp\) and a free line in direction \(n_B\). The sector is exactly the usual exterior normal sector at \(p\) of the convex contact polygon in its plane. Denote its angle by \(\beta_{B,p}\in(0,\pi)\). Over the \(k_B\) distinct vertices,
\[
                              \sum_{p\in S_B}\beta_{B,p}=2\pi.       \tag{7}
\]

By (1), \(c_B\in H_p\), and the normal of \(H_p\) satisfies
\[
                              e_p\cdot n_B=1/\kappa_B>0.
\]
Thus the orthogonal projection of the direction plane \(e_p^\perp\) onto \(n_B^\perp\) is invertible. Its kernel on \(e_p^\perp\) is trivial because \(n_B\notin e_p^\perp\). The singular values are \(1\) and \(1/\kappa_B\): the intersection direction of the two planes is unchanged, and the other orthogonal direction loses the cosine of their normal angle. When the planes coincide both values are one. Restricted to the slice, (6) is the inverse linear image of the planar normal sector. Hence the local polygonal angle at \(c_B\) in \(K_p\) is a genuine pointed interior angle \(\beta'_{B,p}\in(0,\pi)\). In particular \(c_B\) is an actual vertex of \(K_p\), with exterior turn \(\pi-\beta'_{B,p}>0\).

For distinct contact sets of empty spheres the centers are distinct, because at a given center the set of tied nearest sites is unique. Thus for each fixed \(p\), these contact incidences give distinct actual slice vertices. Their total exterior turn is at most \(2\pi\). For an unbounded slice this follows as well by intersecting it with a sufficiently large square in \(H_p\), containing all the finitely many vertices being counted strictly inside, and applying the total exterior angle formula for a bounded convex polygon. Local angles at those vertices are unchanged. Summing over all stock points gives the firm geometric budget
\[
                       \sum_B\sum_{p\in S_B}
                           (\pi-\beta'_{B,p}) \le 2\pi N.          \tag{8}
\]

## 3. Sharp two-dimensional sector distortion

A linear isomorphism of two Euclidean planes with singular value ratio \(\kappa\ge1\) maps a pointed sector of angle \(\beta\in(0,\pi)\) to a pointed sector of angle at most
\[
                      f_\kappa(\beta)=2\arctan(\kappa\tan(\beta/2)).
\]
For proof, pre- and post-rotate and rescale so the map is \((u,v)\mapsto(u,\kappa v)\). On the unit circle its angular derivative at input angle \(\phi\) is
\[
          \frac{\kappa}{\cos^2\phi+\kappa^2\sin^2\phi}.
\]
This positive density is \(\pi\)-periodic, symmetric about the minor-axis direction \(\phi=0\), and decreases from \(0\) to \(\pi/2\). The maximum of its integral over an arc of length \(\beta\le\pi\) is attained by an arc centered at that minor-axis direction. For instance each density superlevel set in a single period circle is a centered arc, and intersection length with an arc of prescribed size is maximized by a centered one; integrate the level sets. The centered integral is \(2\arctan(\kappa\tan(\beta/2))\), as claimed.

Also \(f_\kappa\) is concave on \([0,\pi]\), because its derivative
\[
                  f'_\kappa(\beta)=
                \frac{\kappa}{\cos^2(\beta/2)+\kappa^2\sin^2(\beta/2)}
\]
is nonincreasing there. Apply this to the inverse projection of section 2, with condition number \(\kappa_B\). Then (7) and Jensen yield
\[
        \sum_{p\in S_B}\beta'_{B,p}
       \le \sum_{p\in S_B} f_{\kappa_B}(\beta_{B,p})
       \le k_B f_{\kappa_B}(2\pi/k_B)
       =2k_B\arctan(\kappa_B\tan(\pi/k_B)).
\]
The total exterior turn at this sphere is consequently at least
\[
 \begin{split}
       k_B\pi-\sum_p\beta'_{B,p}
          &\ge 2k_B\arctan\!\left(\frac{1}{\kappa_B\tan(\pi/k_B)}\right)\\
          &=2k_B\arctan\!\left(\frac{\cot(\pi/k_B)}{\kappa_B}\right).
 \end{split}
\]
Combining with (8) proves (2).

For \(k\ge3\), \(\cot(\pi/k)\ge k/(2\pi)\): convexity of \(\tan x\) on \([0,\pi/3]\) bounds it by the secant slope \(3\sqrt3/\pi<2\). Also \(\arctan x\ge x/(1+x)\) for \(x\ge0\), as follows by subtracting their derivatives and using equality at zero. Each summand in (2) is therefore at least
\[
           \frac{k_B^2}{2\pi\kappa_B+k_B}
                 \ge \frac{1}{2\pi}\frac{k_B^2}{k_B+\kappa_B}.
\]
This proves (3) and the counting consequence since \(x^2/(x+K)\) increases strictly for \(x>0\). For a variable condition-factor bound this also gives a distributional statement: at most \(2\pi^2 N(k+K)/k^2\) distinct contact sets can have both \(k_B\ge k\) and \(\kappa_B\le K\).

## 4. Sharp local distortion examples and exact physical checks

The replay has two distinct controls, with real spheres and tangent clone lines.

* A planar \(23\times23\) integer grid inside \(\mathbb R^3\), its 484 elementary square circumcircles realized by genuine strictly empty spheres centered in the same plane, and the common unit perpendicular direction \(e_p=w_B=(0,0,1)\). There are four contacts per square and \(\kappa_B=1\). At every contact the actual Voronoi slice sector is a planar right angle, so (7) is exact and the total exterior angle charge is \(\pi/2\) per contact. Away from the boundary of the grid each point participates in four such charges, saturating its \(2\pi\) budget. This shows the \(\kappa=1\) linear budget of (2) is asymptotically tight for fixed richness 4. The replay directly checks all 256,036 sphere powers on the full grid, 1,936 true contacts, 7,744 exact Voronoi wedge-ray tests, and 92,928 genuine shifted interval selector signs with 46,464 off-contact strict misses.
* A true equatorial circle with four contacts at cardinal points, center zero and radius one. Let \(n\) be the normal to their plane, \(J_n p=n\times p\), and choose \(s,h\) with \(s>0,\ s^2+h^2=1\). Put \(e_p=s n+hJ_n p\) and \(w=n/s\), so all tangent conditions in (1) hold, with \(\kappa=1/s\). At a contact the planar normal sector has boundary rays \(p\pm J_n p\). In the slice their images are proportional to \(p\pm(J_n p-(h/s)n)\); their cosine is exactly \((s^2-1)/(s^2+1)=(1-\kappa^2)/(1+\kappa^2)\), giving \(\beta'=2\arctan\kappa\). Hence the maximum angle distortion and the Jensen bound for this individual circle are attained exactly, with exterior turn \(2\arctan(1/\kappa)\) at each of its four points. The replay uses rational Pythagorean parameters with condition factors up to the order of \(2^{180}\), checks 28 exact tangent and cosine identities, and verifies 1,008 actual shared interval power formulas for the resulting spheres plus 1,008 actual strict guard misses. This demonstrates that extreme tilt genuinely reduces the local angular charge. It does **not** exhibit a large-contact superlinear incidence family attaining that regime.

The preceding special circle also makes the geometric meaning of a large condition factor concrete: the clone tangent direction becomes nearly within the circle plane, and a large center translation per unit clone displacement neutralizes the original circular tangency.

## Open boundary

The theorem restricts one physically meaningful common-selector family, not all possible three-dimensional realization methods for full-scale hardness. In particular a genuine highly ill-conditioned \(\kappa_B\gg k_B\) rich contact family might evade the useful linear bound. Combining the angular cost with an independent precision, incidence or curvature constraint on these extreme shifts is a possible next step. No such additional constraint is assumed here.
