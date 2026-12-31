# Typical pair palettes on positively curved ovals: a universal exponent

**Theorem (new, scoped).** Let \(K\) be a compact convex body in the plane with \(C^4\) boundary of strictly positive curvature everywhere. Let \(P_n\) be \(n\) independent sample points on \(\partial K\) with arclength density \(f\in L^3\). Write \(E(P)\) for the minimum number of SPD *shapes* (positive scalar multiples identified) whose translated, expanded ellipses can separately select every unordered pair of \(P\), strictly including its two points and strictly excluding all other points.

There is a fixed spectral aspect ratio depending only on \(K\) such that all shapes may be required to have that aspect ratio and still
\[
 E(P_n)=O_{K,f}(n^{6/5})
\]
with probability tending to one and in expectation (upper bounds).

If moreover \(\partial K\) is real analytic and \(f\) is bounded above and bounded away from zero, then with probability tending to one
\[
 c_{K,f}n^{6/5}/(\log n)^2\le E(P_n)\le C_{K,f}n^{6/5}.
\]
The same bounds hold in expectation. In particular \(E(P_n)=n^{6/5+o(1)}\) in probability in this class. The lower bound permits arbitrary aspect and completely adaptive shape choices. The nonanalytic lower bound and removal of logarithms remain open here. This is pair selection, not all traces or two-dimensional interior sampling.

The ellipse case of the lower bound already follows (indeed without logarithmic loss) from the previous random-circle pair law (c4_cyclic_palette_sumset_final/random-circle-law.md), by invertible affine change of coordinates. The nonellipse proof below does not use concyclicity. The older circular worst-case palette and two-run trace criterion also remain prior results. New results here: the C4 universal fixed-aspect upper bound, the analytic nonellipse lower bound, and the affine midpoint mechanism.

## 1. Uniform estimates and tangent pencil

Let \(\gamma:\mathbb R/S\mathbb Z\to\partial K\) denote the positively oriented arclength parametrization. Constants below may depend on \(K\). For two distinct boundary points \(p,q\), put \(L=|q-p|\), \(e=(q-p)/L\), \(f_0=Re\), where \(R\) rotates by 90 degrees counterclockwise. Write \(z-p=Xe+Yf_0\) in physical chord coordinates. Let \(T_p,T_q\) be the unit boundary tangents, and set
\[
 m=\frac{T_p\cdot e}{T_p\cdot f_0},\quad n_0=-\frac{T_q\cdot e}{T_q\cdot f_0},\quad u_0=(n_0-m)/2.
\]
Denominators are nonzero: the supporting tangent at either endpoint of a genuine chord cannot contain the other endpoint. The convention is invariant under swapping endpoints: both basis vectors change sign, and \(m,n_0\) become \(-n_0,-m\).

There are constants \(a,b>0\) such that for all distinct boundary points \(p,q,z\),
\[
 |p-z|\ge a\,\operatorname{dist}_{\partial K}(p,z),\quad |Y|\ge b|p-z||q-z|. \tag{1}
\]
Here arclength distance is the shorter cyclic arc. The first bound follows by compactness of chord length divided by shorter arclength, with diagonal limit one. The second ratio is the reciprocal of twice the circumradius. For separated triples it is positive by strict convexity. If just two points coalesce its limit is the absolute tangent-to-remaining-chord determinant divided by the square of that chord length, positive by strict support. If all three coalesce, choose a tangent graph \(y=g(x)\) on the common neighborhood. The doubled triangle area equals the product of the three directed horizontal differences times \(g[x_1,x_2,x_3]\), up to sign. The divided difference tends uniformly to \(g''/2\), irrespective of the relative speeds of collision. All chord lengths divided by their absolute horizontal differences tend uniformly to one. The ratio therefore tends to curvature divided by two, bounded below. These collision cases exhaust the compact triple space.

There are finite \(U,U',D\) with
\[
 |u_0|\le U,\quad |Lm|\le U',\quad
 X(X-L)+(Lm+2u_0X)Y\ge-DY^2                 \tag{2}
\]
for every chord and boundary point \(z\).

Proof: near a short chord swap \(p,q\) if necessary so their short arc is positively oriented. In chord coordinates the local boundary is a graph \(Y=g(X)\) with \(g(0)=g(L)=0\), uniformly bounded derivatives through order four and uniformly positive \(g''\). Compactness, regularity and positive curvature give a uniform graph neighborhood; rotating to the short chord perturbs the tangent angle by \(O(L)\). Put
\[
 H(X)=g[0,L,X],\quad g(X)=X(X-L)H(X).
\]
The integral formula for the second divided difference on the 2-simplex shows \(H\) is bounded below by a positive constant and \(H,H',H''\) are bounded, including repeated nodes. Thus \(1/H\) has bounded derivatives through order two. By tangency,
\[
 Lm=-1/H(0),\quad Ln_0=-1/H(L),\quad 2u_0=-(1/H(L)-1/H(0))/L.
\]
All claimed coefficient bounds follow. For any local third point distinct from the endpoints, the last expression on the left of (2), divided by \(Y^2\), is exactly
\[
 \frac{(1/H)[0,L,X]}{H(X)}.                    \tag{3}
\]
This follows by substituting \(Y=X(X-L)H(X)\); linear interpolation of \(1/H\) at \(0,L\) appears in the numerator. The right quantity is uniformly bounded by the divided-difference estimate. For a third point outside the uniform local neighborhood of a short chord, its distances to both endpoints are bounded below, and (1) and the coefficient bounds suffice. Finally for chords bounded away from zero, \(m,n_0\) are bounded by compactness and strict support. The numerator in (2) vanishes to second order in arclength at both endpoints, since its gradient there is normal, with bounded second derivatives; (1) supplies a corresponding quadratic lower bound for \(Y^2\). Away from endpoints use compactness. This proves (2).

Choose \(\tau>4(1+(U+1)^2)\) large enough that
\[
 M(u)=\frac{\tau-2+\sqrt{\tau^2-4\tau(1+u^2)}}2\ge \max(D+2,2)
 \qquad(|u|\le U+1).
\]
The matrix \(Q(u)=\left(\begin{smallmatrix}1&u\\u&M(u)\end{smallmatrix}\right)\) is SPD with \((\operatorname{tr}Q)^2/\det Q=\tau\), so has a single fixed eigenvalue ratio \(r>1\) and geometric aspect \(\sqrt r\).

Define the physical conic
\[
 F_u(X,Y)=X(X-L)+[Ln_0+2u(X-L)]Y+M(u)Y^2.       \tag{4}
\]
For \(u=u_0\), (2) yields \(F_{u_0}(z)\ge 2Y^2>0\) at every other boundary point, and \(F_{u_0}(p)=F_{u_0}(q)=0\). The SPD sublevel is nonempty (the chord midpoint has value \(-L^2/4\)), so this is a genuine ellipse with those two exact tangencies. It is contained in \(K\): if a point of its compact convex sublevel were outside \(K\), the segment to the chord midpoint (inside both bodies) would cross \(\partial K\) at an interior ellipse point, impossible by the boundary inequality. This proves, even without a sample, that one fixed aspect suffices for an inscribed exact two-tangent ellipse through every pair on a \(C^4\) positively curved oval.

## 2. One-sided palette interval and deterministic bound

For a finite stock \(P\) and endpoint \(p\), let \(A(p)\) be the larger of its two immediately adjacent cyclic arclength gaps. For chord \(p,q\), choose the sign of \(\delta=u-u_0\) so that the possibly adverse term \(2\delta(X-L)Y\), when \(X<L\), is on the open boundary component from \(p\) to \(q\) that contains the larger immediate gap at \(p\); the two open components lie on opposite chord sides. If an outsider \(z\) is on this component, that route from \(p\) to \(z\) has arclength at least \(A(p)\), while the other route goes through \(q\) and has length at least \(L\). Thus (1) gives \(|z-p|\ge a\min(A(p),L)\). If \(X\ge L\) directly \(|z-p|\ge L\). Every point with a negative perturbation term therefore satisfies \(|z-p|\ge a_1\min(A(p),L)\), where \(a_1=\min(1,a)\).

Using \(|X-L|\le|q-z|\) and (1),
\[
 2|\delta||X-L||Y|\le 2|\delta|Y^2/(b|z-p|).
\]
Choose a fixed small \(c>0\) so that \(0<|\delta|<c\min(A(p),L)\) implies both \(|\delta|\le1\) and the final multiplier is less than one at every adverse point; all chord lengths are bounded. The unchanged numerator from (2) plus \(M(u)Y^2\) is at least \(2Y^2\). Equation (4) then has strictly positive value at every outsider, and zero at \(p,q\). Subtract a sufficiently small common positive level, leaving its SPD matrix unchanged, to strictly select the pair.

The smaller-eigenvalue axis of \(Q(u)\) relative to \(e\) has angle
\[
 \beta(u)=-\tfrac12\arctan(2u/(M(u)-1))\pmod\pi.
\]
On \([-U-1,U+1]\) its derivative is negative and bounded away from zero in absolute value: \(uM'(u)\le0\), hence the derivative of \(u/(M(u)-1)\) is positive, and the interval is compact. Consequently the possible axes include a one-sided open interval of length at least \(c_1\min(A(p),L)\). The same holds with \(q\) in place of \(p\), including adjacent pairs.

For \(h>0\), a regular angular grid with spacing less than \(c_1h\) on \(\mathbb R/\pi\mathbb Z\), using only the single fixed aspect, covers every pair with \(L\ge h\) and either endpoint having \(A\ge h\). Let \(C_h\) count unordered close pairs with \(L<h\), and \(W_h\) count points having both immediately adjacent arclength gaps less than \(h\). Every remaining pair can be covered by one additional fixed-aspect shape via (4). Deterministically,
\[
 E_r(P)\le C h^{-1}+C_h+\binom{W_h}{2},          \tag{5}
\]
where \(E_r\) restricts the spectrum to the single chosen one.

## 3. IID upper bound

Take \(h=n^{-6/5}\) (fixed arclength unit factors are immaterial). Chord/arclength comparability and convolution on the arclength circle give \(\mathbb E C_h\le Cn^2h\|f\|_2^2=O(n^{4/5})\). For \(W_h\), each marked point has at least one sample in each of its one-sided length-\(h\) intervals. By a union bound over distinct triples, Hölder and Young's convolution inequality,
\[
 \mathbb E W_h\le n^3\int f(s)
 \left(\int_0^h f(s-v)dv\right)
 \left(\int_0^h f(s+v)dv\right)ds
 \le n^3h^2\|f\|_3^3=O(n^{3/5}).
\]
Replacing an iid point by a copy can only change the marked status of the removed/added point and the two neighbors at each of its old/new gaps; the count changes by a fixed absolute bound, say six. Efron–Stein gives \(\operatorname{Var}W_h=O(n)\). Thus \(\mathbb E W_h^2=O(n^{6/5})\), and \(W_h=O(n^{3/5})\) with probability tending to one by Chebyshev. Markov yields \(C_h=O(n^{6/5})\) with probability tending to one. (5) proves both upper claims.

## 4. Shape incidence and affine midpoint characterization

For arbitrary symmetric matrices in physical coordinates define the homogeneous linear functional
\[
 \ell_{p,q}(Q)=Q_{ef_0}-u_0 Q_{ee}.              \tag{6}
\]
Its zero equation is necessary and sufficient for a quadratic conic with quadratic matrix \(Q\) passing through \(p,q\) and tangent at each: the coefficient in \(XY\) must equal \(2Q_{ee}u_0\), by the tangent slope equations. For singular matrices these are formal quadratic/gradient constraints only; the equation alone does not say a conic is a genuine ellipse. For SPD it gives a genuine ellipse but need not imply inscription.

Hereafter parametrize endpoints by \(\gamma(t),\gamma(s)\). The functional is smooth, and real analytic for an analytic oval, on the connected pair domain \(t\ne s\). Regard it as a function of chord angle \(\alpha\) and \(u_0\). Derivatives with respect to these abstract parameters are
\[
 \ell_\alpha=Q_{f_0f_0}-Q_{ee}-2u_0Q_{ef_0},\qquad \ell_u=-Q_{ee}.
\]
The three forms \(\ell,\ell_\alpha,\ell_u\) are independent on the three-dimensional vector space \(\mathrm{Sym}_2\).

**Affine midpoint lemma.** If \(\ell,\ell_t,\ell_s\) are dependent at every pair, \(K\) is an ellipse. Fix a direction \(e\) and write the endpoints of a horizontal interior chord as \(x_-(y),x_+(y)\) in the basis \(e,f_0\). At interior heights these are smooth graphs (boundary tangents have nonzero \(f_0\) coordinate). The slope equation gives
\[
 u_0=-(x_-'(y)+x_+'(y))/2.
\]
A varying horizontal chord keeps \(\alpha\) fixed. The assumed determinant vanishing forces \(du_0/dy=0\) because the \((\alpha,u_0)\) Jacobian has rank at most one, while the \(\alpha\) derivative does not vanish (e.g. \(|\partial_t\alpha|=|\det(q-p,T_p)|/L^2>0\) by strict support). Therefore every parallel chord family has affine midpoint line \(x=(x_-+x_+)/2=ay+b\). The map \((x,y)\mapsto(2(ay+b)-x,y)\) is an affine symmetry of \(K\) reversing the direction \(e\). It fixes the area centroid. Translate that centroid to zero and normalize the area covariance to identity by an invertible linear change. Every symmetry is now an orthogonal reflection (covariance invariance and determinant \(-1\)), with \(-1\) eigendirections ranging over all lines since original \(e\) did. Thus the transformed body is invariant under all Euclidean reflections and is a disk. Conversely an ellipse has affine chord-midpoint lines by affine equivalence to the disk.

**Fixed-endpoint second-derivative lemma.** For a nonellipse and any fixed \(q\), the determinant of \(\ell,\ell_t,\ell_{tt}\) is not identically zero as the other endpoint varies. Indeed \(\ell,\ell_t\) are everywhere independent by the independence of the three abstract forms and \(\alpha_t\ne0\). If the determinant vanished identically, \(\ell_{tt}\) would everywhere be a linear combination of the first two forms, with continuous coefficients. The derivative of \(\ell\wedge\ell_t\) would then be a scalar multiple of itself. On the connected punctured arclength circle its projective direction would be constant, equivalently there would be a fixed nonzero symmetric matrix \(H\) such that \(\ell_{p,q}(H)=0\) for every \(p\ne q\).

Such \(H\) must be definite. Chord directions from \(q\) cover all projective directions except the tangent and approach that tangent arbitrarily closely. By (2), \(H_{ef_0}=u_0 H_{ee}\) bounds the ratio uniformly wherever \(H_{ee}\ne0\). At a null direction of indefinite \(H\), \(H_{ef_0}\ne0\), contradicting the relation or its directional limit. For nonzero rank-one semidefinite \(H\), the ratio is unbounded near its null direction, also contradictory. Change sign if needed, then apply \(H^{1/2}\) to the curve. Every pair with fixed transformed \(q\) admits a Euclidean circle tangent at both. Its radius directions agree with the corresponding outward curve normals, since the chord has strictly inward/outward projections fixing the signs of the ellipse gradients. In transformed normal-angle coordinates, writing \(N(p)\) for the unit outward normal,
\[
 p-q=R(p)(N(p)-N(q)),\qquad R(p)>0.
\]
The radius is smooth for \(p\ne q\) as normals are distinct. Differentiate with respect to the varying point and dot with \(N(p)\): \(0=R'(p)(1-N(p)\cdot N(q))\), so \(R\) is constant on the punctured circle. The whole transformed curve is a single circle, contradiction. This also proves the characterization that just one fixed physical SPD shape admitting an ellipse tangent at a fixed point and every other boundary point forces the body to be an ellipse.

Now assume real analyticity and a nonellipse. The three determinants
\[
 (\ell,\ell_t,\ell_s),\quad(\ell,\ell_t,\ell_{tt}),\quad
 (\ell,\ell_s,\ell_{ss})                         \tag{7}
\]
are nonidentically zero analytic functions on the connected pair domain, by both lemmas and the symmetric fixed-endpoint version. Their nonzero sets are open dense; choose one pair where all three determinants are nonzero, and a small product rectangle \(I\times J\) of separated arclength arcs about it.

Compactify shapes by \(Q\succeq0,\operatorname{tr}Q=1\) (actual shapes remain SPD), and let \(G_Q(t,s)=\ell_{\gamma(t),\gamma(s)}(Q)\). From (7), for some fixed \(c>0\), each of the three triples \((G,G_t,G_s),(G,G_t,G_{tt}),(G,G_s,G_{ss})\) has at least one component of magnitude \(\ge4c\) at the center, uniformly in \(Q\). Shrink \(I,J\) so all components vary by less than \(c\) from the central values on the whole rectangle, uniformly in \(Q\). Thus for every shape satisfying \(|G_Q|\le C h\) anywhere in the rectangle for sufficiently small \(h\):

* one of \(G_t,G_s\) has fixed sign and magnitude at least \(3c\) on the whole rectangle;
* one of \(G_t,G_{tt}\) has fixed sign and magnitude at least \(3c\) on the rectangle;
* one of \(G_s,G_{ss}\) likewise has fixed sign and magnitude at least \(3c\).

No condition number assumption enters this step.

## 5. Real narrow triple guards give necessary incidence

Suppose an ellipse of any SPD shape strictly selects two points \(p=\gamma(t),q=\gamma(s)\) of a stock, with \(t\in I,s\in J\), and on both sides of each point there is an outsider at arclength distance at most \(h\).

Replace the selecting ellipse by a nested subellipse of the same shape putting both selected points on its boundary, leaving every outsider strictly outside. To verify: apply the shape square root to reduce to a disk, shrink radius to the farther chosen point, then take nested homothetic subdisks about that boundary point until the nearer point just meets the boundary too. The disks are nested by the triangle inequality. The nearer point starts inside unless equality already holds, and eventually lies outside; continuity supplies the transition. Undo the affine map.

Normalize the quadratic matrix to trace one. In chord coordinates the new boundary equation is
\[
 F=a_0X(X-L)+(B_0+2vX)Y+dY^2,\qquad
 a_0=Q_{ee},v=Q_{ef_0},d=Q_{f_0f_0}.
\]
At both selected points its value is zero. The positive-value guards on both sides bound \(|F'(p)|,|F'(q)|\le C h(1+|B_0|)\) by Taylor's theorem along the boundary. The second derivative bound follows uniformly from bounded matrix entries and fixed curve/chord scales. Since endpoints are in the fixed separated rectangle, \(|T_p\cdot f_0|,|T_q\cdot f_0|\) are bounded below. At \(p\), \(F'(p)=-a_0 L(T_p\cdot e)+B_0(T_p\cdot f_0)\), so \(|B_0|\le C'(1+|F'(p)|)\le C'+C''h(1+|B_0|)\), yielding \(B_0=O(1)\) uniformly. Now \(F'(p),F'(q)=O(h)\), and the two derivative identities give
\[
 B_0=a_0 Lm+O(h),\qquad B_0+2vL=a_0 Ln_0+O(h).
\]
Subtracting with \(L\) bounded below yields the necessary relation
\[
 |G_Q(t,s)|=|v-a_0 u_0|\le C_0 h.                \tag{8}
\]
No exact tangency, bounded eccentricity, or assumed center location is needed for the selecting ellipse.

## 6. Sparse random guarded pairs defeat all shapes

Poissonize at mean \(n/2\) over the arclength circle. Choose \(B=\lfloor n^{6/5}\rfloor\) equal arclength bins of length \(h=S/B\). Use only bins entirely contained in \(I\) or \(J\), each side containing \(\Theta(B)\) bins. A bin is active if it has exactly three points; its middle point is its demand endpoint, with the other two guarding it within \(h\). Occupancies of disjoint bins are independent. By the density bounds each active probability lies between positive constants times \(B^{-1/2}\): its Poisson mean is \(\Theta(n/B)\), and its exact-three probability is \(e^{-\lambda}\lambda^3/6\). Thus each side has \(\Omega(\sqrt B)\) active bins with probability tending to one (variance at most mean), and their cross pairs supply \(\Omega(B)\) real demands.

Take an \(h\)-net of the compact trace-one PSD shape disk, of \(O(B^2)\) points. By bounded derivatives in (6), if a physical shape selects middle points in bins \(i,j\), its nearest net shape satisfies
\[
 |G_Q(t_i,s_j)|\le C_1h,
\]
where \(t_i,s_j\) are the bin midpoints and \(C_1\) is a fixed enlarged constant. For each net shape build the deterministic bipartite graph of these midpoint candidate pairs.

Every graph has \(O(B)\) edges and maximum degree \(O(\sqrt B)\) on both sides. For a nonempty graph, the first bullet of section 4 makes one coordinate strictly monotone with derivative bounded away from zero. With the other coordinate fixed, sublevel magnitude at most \(C_1h\) has length \(O(h)\), yielding only \(O(1)\) bins. Hence one side has constant maximum degree and there are \(O(B)\) edges. The other bullets give \(O(\sqrt h)\) total sublevel length, with a constant number of interval components, in both coordinate directions: for second derivative fixed in sign and bounded away from zero, split off the interval where first derivative magnitude is \(\le\sqrt h\), of length \(O(\sqrt h)\); on at most two remaining monotone pieces derivative magnitude is \(\ge\sqrt h\), giving at most \(O(\sqrt h)\) additional length. The first derivative case is stronger. Thus every vertex has degree at most \(O(\sqrt B)\), uniformly over net shapes.

Retain only active bin vertices. For each graph vertex, the number of active neighbors is a sum of independent Bernoulli variables of total mean \(O(1)\). For \(k=\lceil A\log B\rceil\), its upper tail at \(k\) is at most \((C_2/k)^k\), by the factorial moment bound. A union over \(O(B^3)\) graph-vertex incidences shows all active induced graphs have maximum degree less than \(k\) with probability tending to one.

For the same \(k\), a fixed matching of \(k\) edges survives with probability at most \((C_3B^{-1/2})^{2k}\), by independence of its \(2k\) distinct endpoints. There are at most \((C_4B)^k/k!\) candidate matchings per graph. A union over the \(O(B^2)\) graphs costs \(O(B^2)C_5^k/k!=o(1)\). With probability tending to one every induced graph has matching number \(<k\) also. A maximal matching covers all edges by its endpoints, so each induced graph has fewer than \(2k^2\) edges.

Every actual physical shape, even one chosen after the whole stock is observed, therefore selects at most \(2k^2\) of the \(\Omega(B)\) guarded demands on this event. Consequently \(E(P)\ge c B/(\log B)^2\). Transfer from Poisson mean \(n/2\) to iid size \(n\) by coupling both to an infinite iid sequence: the Poisson size is at most \(n\) with high probability, and adding points cannot reduce the necessary shape count (restrict larger-stock selecting ellipses to smaller stock). The expectation lower follows from nonnegative cost and the high-probability lower bound.

## Scope and open targets

The logarithmic loss arises from adaptive choice of shape against realized random triples, not curvature approximation. Analyticity is used only to find one rectangle on which all three determinants (7) are nonzero simultaneously; the upper bound needs no analyticity. An ellipse itself is analytic as an embedded curve. The result does not settle typical all traces or interior-area sampling. The mechanism differs fundamentally from the circle: the dual shape-line field is genuinely two-dimensional for a nonellipse, but sparse guarded random incidences still have the same universal exponent.