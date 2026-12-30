# Convex normal codes for every micro pair, and a genuine inscribed 4D star

## 1. Local convex-position code theorem

Let 0<b_0<⋯<b_(k−1) satisfy b_(j+1)≥4b_j for every j, and set B_j=(b_j^3,b_j^4). For each unordered pair i<j put a=b_i,c=b_j, D=a²+4ac+c², and
\[
 w_{ij}=(2(a+c)/D,-1/D).
\]
For the scalar lower height h_w(z)=z²−w_1 z³−w_2 z⁴, the pair {b_i,b_j} is strictly exposed on its lower convex chain at w=w_ij. Indeed choose affine ℓ(z)=(2ac(a+c)z−a²c²)/D, and the exact identity is
\[
 h_{w_{ij}}(z)-\ell(z)=(z-a)^2(z-c)^2/D.
\]
It vanishes exactly at the specified two labels and is strictly positive at every other distinct sample label.

**All choose(k,2) code points w_ij are simultaneously in strict convex position**, specifically a strictly concave chain with strictly increasing first coordinate when sorted by j decreasing and, for fixed j, i decreasing. Moreover at each code point one can choose an exposing line of this convex chain whose outward support from the origin is strictly positive. Thus the requirement that an opponent-normal stock is in convex position by itself does NOT prevent realizing a full complete set of local exposure pairs; any no-poly-saving argument based on that requirement alone is insufficient. The strongly separated b-scale is deliberate; this does not contradict the earlier quasiuniform one-parameter quartic pair-count result.

Proof: for fixed c=b_j write u=a/c∈(0,1/4]. Then
\[
 X=\frac{2(1+u)}{c(1+4u+u^2)},\qquad
 Y=-\frac{1}{c^2(1+4u+u^2)}.
\]
X strictly decreases with u. The tangent slope is 
\[
 s=\frac{dY}{dX}=-\frac{2+u}{c(3+2u+u^2)}.
\]
Its derivative in u is positive while dX/du<0, so each fixed-j piece is strictly concave. The tangent intercept is
\[
 H=Y-sX=\frac{1}{c^2(3+2u+u^2)}>0.
\]

For successive pieces take old c=b_j and new t=b_(j−1), q=t/c≤1/4, r=b_(j−2)/t≤1/4 and u=b_0/c≤qr≤1/16. Write A=1+4r+r²,B=1+4u+u², C_r=3+2r+r²,C_u=3+2u+u²,
\[
 D_0=(1+r)B-q(1+u)A,\qquad E=B-q^2A.
\]
The last old point (i=0) precedes the first new point (i=j−2) in strictly increasing X because X_old≤2q/t≤1/(2t), while X_new≥2/(At)>1/(2t). Likewise Y_new<Y_old. Thus D_0,E>0 and the connecting chord slope is -E/(2tD_0). The adjoining old and new tangent slopes are -q(2+u)/(tC_u), and -(2+r)/(tC_r).

The chord lies strictly between these two tangent slopes, in decreasing slope order. The two comparisons, after positive denominator multiplication, reduce exactly to
\[
\begin{aligned}
 E C_u-2q(2+u)D_0
 &=B(q^2r^2+4q^2r+q^2-2qru-4qr-2qu-4q+u^2+2u+3)>0,\\
 2(2+r)D_0-E C_r
 &=A(q^2r^2+2q^2r+3q^2-2qru-2qr-4qu-4q+u^2+4u+1)>0.
\end{aligned}
\]
For the first use q,r≤1/4,u≤1/16: even dropping all positive terms except 3 leaves at least 3-1/128-1/4-1/32-1>0. For the second regroup the bracket as
\[
 (1-4q-2qr+3q^2+2q^2r+q^2r^2)
 +(4-4q-2qr)u+u^2.
\]
Its constant part is at least 1-(9/2)q+3q²≥1/16 on (0,1/4], and the u-coefficient is positive. This proves global strict concavity. Every fixed-piece tangent at its own code point lies strictly above all other code points, because its slopes bracket the joining chords and its own within-piece secants, and has the positive H intercept already computed. 

This allows nonuniform multiplicative gaps, not just equal-base powers. When b_j=M^j for any rational M≥4, each parameter is rational with bit height O(k log height(M)). Strict inequalities imply stability under sufficiently small rational perturbations. The independent arithmetic checker validates 214 banks including 100 varying-ratio stocks, 41,750 distinct pairs, 1,153,186 exact quartic residual identities, 1,069,686 strict off-contact checks, 41,536 secant orders and 6,644 bridge factor identities.

## 2. Actual inscribed 4D geometric realization of the entire star

**Theorem.** For every such rational micro stock b_0,...,b_(k−1), there is a rational inscribed 4D point stock with k source vertices and two distinct target vertices for each unordered source pair, such that for every pair (i,j), the four-point set consisting of the two source labels i,j and the corresponding two target labels is an actual strict supporting tetrahedral facet. The source pair codes are exactly those of Section 1 in their limiting normal plane. The total number of vertices is k+2 choose(k,2)=k². No assertion is made that all other facets are controlled, or that its independent number is polynomially small. A generic rational perturbation on S³ can if desired make the complete polytope simplicial while retaining all the strict designated tetrahedra.

We construct it directly with stereographic coordinates on the unit S³. Let U_0=(0,0,0,1), V_0=(1,0,0,0), and for t∈R³ define
\[
 U(t)= (2t,1-\|t\|^2)/(1+\|t\|^2).
\]
For code w=w_ij let s be its fixed-piece tangent slope, H=Y-sX>0, and q=(-s,1). The support line q·w'=H exposes exactly this code among all codes, and the origin is strictly in the permitted halfplane. Put
\[
 z_{ij}= H q/\|q\|^2,\qquad
 U_{ij}=U(0,z_{ij}),\qquad n_{ij}=(0,w_{ij},1).
\]
Direct calculation gives
\[
 n(w')\cdot U(0,z)\le1 \quad\Longleftrightarrow\quad
 w'\cdot z\le\|z\|^2 .
\]
Hence n_ij·U_0=n_ij·U_ij=1, and every other target macro point U_rs has strict smaller n-product. Also n_ij·V_0=0. Thus the source has a true macro support with each target, and at the source its transverse normal coordinates are precisely the desired code. The positive tangent intercept was essential: these support lines all permit the radial source normal w'=0 strictly.

For each target choose a nonzero rational tangent V_ij with first coordinate zero and last-three-coordinate block equal to the cross product of the last-three-coordinate blocks of U_ij and n_ij. They are not parallel, since n·U=1 while ||U||=1 and n=(0,w,1) has norm >1. Hence V_ij is orthogonal to both n_ij and U_ij. Furthermore V_0, V_ij, U_ij−U_0 are linearly independent: the first has nonzero first coordinate and the latter two do not; if the latter two were parallel, (U_ij−U_0)·U_ij=1-U_0·U_ij>0 would contradict V_ij·U_ij=0. Their common orthogonal is the one-dimensional span of n_ij, whose last coordinate is positive one.

Now for lambda>0 small put the source vertices at
\[
 P_b=U(\lambda b,\lambda^2 b^3,\lambda^2 b^4).
\]
For each target macro put two copies
\[
 Q_{ij}^{\pm}=
 \frac{(1-\delta^2\|V_{ij}\|^2)U_{ij}\ \pm2\delta V_{ij}}
      {1+\delta^2\|V_{ij}\|^2},\qquad \delta=\lambda^2.
\]
All coordinates are rational when inputs and lambda are rational; every point is exactly on the unit sphere. 

Fix a source pair a=b_i,c=b_j. Its four desired labels have three independent differences for sufficiently small lambda: the source difference divided by 2lambda(c−a) tends V_0; the target difference divided by 4delta tends V_ij; and the cross-macro difference tends U_ij−U_0. The unique common contact normal normalized to last coordinate one, say n(lambda), thus exists and tends to n_ij. This normalization is legitimate by the independent limiting equations. All labels belonging to any other target macro retain strictly smaller n-product by strict finite macro gaps and continuity.

For the remaining source labels use the expansion at fixed finite b. Write n_1(lambda) for the coefficient on V_0 and n_perp(lambda) for the next two coefficients; n_perp→w_ij and the last coefficient is one. Taylor expansion of the rational stereographic expression gives
\[
 n(\lambda)\cdot P_b
 =1+2\lambda b\,n_1(\lambda)
    +2\lambda^2[n_\perp(\lambda)\cdot B_b-b^2]+O(\lambda^3).
\]
Uniformity is over the fixed finite b-stock. Equality at a and c forces n_1=O(lambda) and
\[
 n_1(\lambda)/\lambda \longrightarrow
 \frac{h_{w_{ij}}(c)-h_{w_{ij}}(a)}{c-a},
\]
the slope of the exposing affine function ℓ from Section 1. Thus the limiting normalized support gaps between the pair and any off-pair source are twice the strictly positive quartic residual h(b)−ℓ(b); they are strictly positive for sufficiently small lambda. The pair and its two target copies all have exactly the common supporting value by the solved linear contact equations. The independent differences show this exposed face is a tetrahedron. Finitely many designated pairs allow a single sufficiently small rational lambda to work for the whole stock.

The target tangent splitting is not a formal combinatorial prescription: all sphere points and all four-contact normals are actual rational geometric objects. All points are extreme simply because they are distinct on a strictly convex sphere. Strictly supported four-contact facets remain facets under sufficiently small sphere perturbations, which can also avoid any unwanted affine five-point dependencies.

### Exact complete replay

check-star.py constructs the literal rational stereographic stocks for k=3,4,5,6,7,8,9,10,12 and b_j=4^j. It selects lambda from explicit powers of two, using exponent 48 for k≤7 and 80 for k=8,9,10,12. Target split is lambda². Each macro strict support and tangent equation is checked. Every designated four-point support normal is computed from exact signed minors of integer denominator-cleared homogeneous rows and is checked against **every other actual sphere vertex**. Altogether 230 strict actual tetrahedra, 19,734 off-facet support checks, and 9,042 strict macro checks pass. This includes up to 144 actual vertices. There is no approximation in the test.

## 3. Limits and relevance

This is a positive geometric programming theorem for a whole local complete pair set, including convex normal directions and physically realized star partners. It is not a polynomial upper bound for the independent number of general inscribed 4-polytopes. In this star, the number of target macros is quadratic, and choosing one label of each target pair kills the designated facets independently of the source selection. Moreover each individual fixed lower normal can expose only edges of a lower chain in the common ordered micro coordinate. To cover all pairs of k ordered labels by such chains requires at least floor(k²/4) normal directions even combinatorially: choose a gap between floor(k/2) and ceil(k/2) labels, across which all floor(k²/4) pairs pass; any one chain has at most one edge straddling that gap. The present choose(k,2) code size is thus within a factor two for that one-source, one-order model. A global polynomial saving must either share target effort across many sources with difficult coupling, exploit further non-designated facets, or escape the common-order pair-star architecture.

Run python3 check-convex.py and python3 check-star.py. Their exact outputs are convex-results.json and star-results.json.
