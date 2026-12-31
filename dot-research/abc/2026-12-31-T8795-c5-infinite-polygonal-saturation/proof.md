# An infinite doubly polygonal family of real saturated repair stars in dimension four

For each integer m≥3, construct an actual unit-sphere stock in R^4 with n=2(m²+2m) labels, exactly 18m² true tetrahedral facets and 12m² maximal-repair triple stars. Every facet belongs to two such stars and the entire overlap graph is connected, cubic, and bipartite. Strict support and exterior barycentric inequalities imply rational physical GP norm-lift realizations after small generic spherical perturbation. This gives an unbounded family beyond the minimal n10 signed simplex and the n48 normalized F4 construction (m4 here reproduces F4 up to rotation). It is not a no-safe-five H16 witness or closure. The incidence inspiration comes from Paffenholz's classical 2s2s E_mn product-of-polygons constructions, New polytopes from products, https://arxiv.org/abs/math/0411092; we prove a different actual spherical union and its repair-star conditions, without assuming each color separately has that nonsimplicial convex hull.

## 1. Coordinates and incidence

Put alpha=pi/m, c=cos(alpha), s=sin(alpha), h=1/sqrt(2), t=1-h, k=1-c. Thus 1/2≤c<1, s>0, t<hc. In two mutually orthogonal planes let u_i,v_j be unit regular m-gon vertices with angle 2i alpha and 2j alpha. Let U_i,V_j be their half-step directions at angles (2i+1)alpha,(2j+1)alpha. Indices cyclic modulo m.

Color A has products P_ij=(h u_i,h v_j), axes X_i=(U_i,0) and Y_j=(0,V_j). Color B has products Q_ij=(h U_i,h V_j), axes x_i=(u_i,0) and y_j=(0,v_j). All labels are unit vectors and the two colors are disjoint. Both have m²+2m labels. Rotating each plane by alpha exchanges A and B (shifting indices for the axes, and after a second rotation shifting both product indices); the two planes may also be exchanged.

Define the intended A core edges and their opposite S triples:
- P_ij P_{i+1,j}: {y_j, Q_{i,j-1}, Q_ij}.
- P_ij P_{i,j+1}: {x_i, Q_{i-1,j}, Q_ij}.
- X_i P_ij: {x_i, Q_{i,j-1}, Q_ij}, and X_i P_{i+1,j} with x_{i+1} instead.
- Y_j P_ij: {y_j, Q_{i-1,j}, Q_ij}, and Y_j P_{i,j+1} with y_{j+1} instead.
Use half-step rotation for B core edges and their A triples. There are 6m² distinct edges per color. Symmetries reduce all checks to A types P-P in one direction and X-P. For each edge R, W=R union S has five labels. We prove directly that W is an affine basis and every exterior label has strictly negative coefficients on both R points and strictly positive coefficients on all three S labels.

Throughout the coefficient checks use local orthonormal coordinates (X,Y;Z,W0), choosing first plane direction U_i and second plane direction v_j. A products have first-plane odd-alpha angles, second-plane even-alpha angles, and both plane lengths h; B products first-plane even-alpha and second-plane odd-alpha. A axes have first angle even and second odd; B axes first odd and second even. For convenience, “even grid” and “odd grid” are modulo 2pi. Every angle maximum statement below follows from the monotonicity of cos(theta-shift) away from its maximizing direction, with strictness except the explicitly identified adjacent grid points.

## 2. Product-product basis and strict signs

In this basis R points are (hc,±hs;h,0) and S points are (0,0;1,0), (h,0;hc,±hs). Write U for the sum of R coefficients, V for sum of the latter two S coefficients, G for the S-axis coefficient. Directly solving the coordinate and affine-sum equations gives
  K=1-hc, T=h-1+cK=(1-c)[h(1+c)-1]>0,
  U=(Z-1+K X/h)/T, R coefficient difference=Y/(hs),
  V=[(h-1)X/h+c(1-Z)]/T, S-product difference=W0/(hs),
  G T=(1-c)[h(1+c)-X-Z].
These equations uniquely determine all five coefficients. The desired strict signs reduce to
  Z+K X/h+T |Y|/(hs) < 1,                 (R coefficients)
  c Z+t X/h+T |W0|/(hs) < c,              (S-product coefficients)
  X+Z < h(1+c).                            (S-axis coefficient)

Elementary inequalities used below:
  T<h s², T<hc(1-c), cT<K s², t<hc,
  max(K,cK+T)<h.
Indeed positivity follows from h(1+c)>1. The first two follow from T=h s²-(1-c) and T=(1-c)(h(1+c)-1) with h<1. For the third divide by 1-c: K(1+c)-c[h(1+c)-1]=1+2c-2hc(1+c), a concave quadratic whose endpoint values on [1/2,1] are positive. The fourth was noted. K≤1-h/2<h. Also cK+T=2c-2hc²-t≤h-t<h by completing the square (1/(2h)=h).

For the R inequality consider f(theta)=K cos(theta)+(T/s)|sin(theta)|. On absolute angles in [0,pi] its peak is strictly before alpha because cT<K s². On the even grid its maximum is f(0)=K (f(2alpha)<K by the same inequality); on the odd grid its maximum is f(±alpha)=cK+T=1-h+2T. Away from those nearest odd points it is at most f(3alpha)<1-h; explicitly cos(3alpha)-c=-4c s² and sin(3alpha)/s=4c²-1 (alpha≤pi/3), so this last strict inequality is exactly cT<K s². Hence:
- A product at θ=±alpha, φ=0 is an R basis label. For any other second angle it contributes at most h cos(2alpha)+1-h+2T<1 using T<h s². For any other first angle its f value is <1-h, so total <1.
- B products have f≤K and Z≤hc; equality exactly the two S-product labels. Every other is strict.
- First-plane axes contribute at most max(K,cK+T)/h<1. Second-plane axes contribute Z≤1, equality only S-axis label.
Thus both R coefficients are strictly negative for every exterior label.

For the S-product inequality, on product angles set g(phi)=ch cos(phi)+(T/s)|sin(phi)|. Its peak is before alpha since T<h s²; the even maximum is g(0)=ch (also g(2alpha)<ch); odd maximum g(±alpha)=hc²+T. Thus A products give at most tc+ch=c, equality exactly R; B products at most t+hc²+T=c, equality exactly S-product labels. For first-plane axes t/h<c. For second-plane axes, function c cos(phi)+(T/(hs))|sin(phi)| has peak before alpha and even maximum c at φ=0 only, while odd maximum c²+T/h<c by T<hc(1-c). Thus all exterior labels satisfy the strict S-product inequality.

For G, products satisfy X+Z≤h(1+c), equality exactly the cited R/S product labels; axes have X+Z≤1<h(1+c). This proves the remaining strict sign.

## 3. Axis-product basis and strict signs

In local coordinates R points are (1,0;0,0), (hc,-hs;h,0). S points are (c,-s;0,0), (h,0;hc,±hs). Denote R coefficients by a,b, S-axis by gamma, and S-product sum by V, difference W0/(hs). Coordinate elimination gives
  V=[1-X+k Y/s-t Z/h]/(t k),
  b=Z/h-c V, gamma=-Y/s-h b,
  a=1+Y/s-t b-V.
The strictly positive denominator t k (and s>0) proves affine independence. The signs to prove are equivalent to:
  X-k Y/s + (t/h) Z + (t k/(hs)) |W0| <1             (V>absolute diff),
  X-k Y/s + (t/(hc)) Z <1                             (b<0),
  L X - k(h-tc)Y/s + t Z <h,  L=1-tc                 (a<0),
  hc X - k(hc-t)Y/s + t Z <hc                        (gamma>0).

For the first two, f(theta)=cos(theta)-(k/s)sin(theta) peaks at -alpha/2, with value 1 at nearest even θ=0 and nearest odd θ=-alpha; all other grid points are smaller, and other odd points have f≤2c-1. The absolute version cos(phi)+(k/s)|sin(phi)| on the second-angle grids is ≤1, equality at even φ=0 and odd φ=±alpha. Thus for the first inequality products give at most h+t=1, equality exactly the R-product and two S-products; first-plane axes reach 1 only at R-axis and S-axis; second-plane axes ≤t/h<1. All exterior points strict.

For b, B products give at most h+t=1 (S-product labels exactly); A products with nearest first angle and other second angle give h+(t/c)cos(2alpha)<1 since cos(2alpha)<c. With any other first angle the bound h(2c-1)+t/c<1 follows from t/c<2h. The exceptional nearest θ=-alpha,φ=0 is the R-product. First-plane axes reach 1 only at the two basis axes, and second-plane axes t/(hc)<1. Hence b<0 outside.

For a consider f3(theta)=L cos(theta)-k(h-tc)sin(theta)/s. Its maximizing angle lies strictly between -alpha/2 and 0 because the ratio of the positive sine coefficient to L is less than k/s. Even-grid maximum is L at 0; all other even values at most f3(-2alpha)=2ch-L<h, since (2c-1)h<L. Odd-grid maximum is f3(-alpha)=h. The two product colors then give maxima respectively h²+th=h and hL+thc=h, attained only at the R-product and S-products. First-plane axes are strictly below h except R-axis (excluded) and S-axis (equality); second-plane axes ≤t<h. Thus a negative.

For gamma let f4(theta)=hc cos(theta)-k(hc-t)sin(theta)/s. Here hc-t>0; again the maximizing angle is strictly between -alpha/2 and 0. Even-grid maximum hc, odd-grid maximum f4(-alpha)=hc-tk<hc. The A product maximum is h(hc-tk)+th=hc; B product maximum h²c+thc=hc; only the corresponding basis products attain each. First-plane axes <hc except R-axis (excluded), second-plane axes ≤t<hc. Hence gamma strictly positive. This finishes every exterior affine sign, including all axis and product labels.

## 4. Exact facets, overlap graph, and physical realization

For any R,S just proved, every W minus an s in S is a genuine strict supporting tetrahedron, and S is a minimal noncap with exactly the two indispensable repairs R: all its pairs are actual edges (the three supporting tetrahedra contain all such pairs); every exterior x gives Radon sides S and R+x. Any convex combination of points outside S intersecting conv(S) must include both R labels to cancel the negative R affine coordinates supplied by outside-W labels (and W itself is affine independent). This is a true maximal repair star.

For completeness, the simple incidence table in Section 1 has the following reciprocal operation: for each A edge R, the three pairs of its S_B are B core edges whose S_A triples include both endpoints of R. This follows by the half-step rotation and the listed local PP/axis-P patterns (or the explicit finite index incidence table of the verifier). Thus the tetrahedra generated by A stars are exactly those generated by B stars, each shared by two stars. There are 6m² A edges and three facets each, giving 18m² distinct tetrahedra. Each ridge has two neighbors in this collection: for an A-edge plus one B label, two choices of other B in its S triple; symmetrically for a B-edge plus one A. These are all ridge types. Since these are strict actual support facets and every listed ridge has both incidences, connectedness of the true convex facet-dual graph excludes all further facets. Each facet already has two stars, so the general maximal-star capacity theorem excludes any additional stars. The saturated-component theorem then makes the whole graph connected. This yields the stated unbounded actual saturated cubic bipartite family.

All the inequalities are strict for every fixed m, so they persist under sufficiently small general-position spherical perturbation. Avoid finitely many affine-dependence loci (not identically zero on the sphere), choose rational stereographic chart perturbations, and obtain rational GP physical balls via their norm lifts. This proves actual physical realizability, not merely abstract E_mn cells. The fixed polygonal examples do not exclude or imply global H16 closure.

## 5. Full exact rational GP physical replay, m=3,5,6

Use Householder H=I-ww^T/15, w=(1,2,3,4), followed by stereographic y=(Hx)_{1:3}/(1-(Hx)_4). The displayed integer physical R³ stocks were obtained by rounding 100000 y and adding small integer offsets of magnitude at most 4. Treat the actual integers in physical.json as the exact input, with norm lift (x,y,z,x²+y²+z²); no numerical inference is used. Their first half of labels is A (products first, then X axis, Y axis), second half B (x axis,y axis, products last), lexicographic indices within each type.

Exact full catalogues from independent integer determinants: m3 n30, 27,405 affine four-point tests, 142,506 five-point norm-lift tests, 108 stars and162 facets; m5 n70, 916,895 and12,103,014, 300 stars and450 facets; m6 n96, 3,321,960 and61,124,064, 432 stars and648 facets. No zero in any catalogue. Aggregate 4,266,260 affine +73,369,584 norm-lift determinants, 93,528 genuine support signs, 307,560 exact exterior barycentric signs, 2,520 ridges each exactly double, 1,260 facets each exactly double-star, 840 stars. The independent verifier reconstructs incidence from B-index sets and uses explicit 2x2 minors/Laplace, while discovery used A-oriented incidence and direct 3x3 cofactor determinants. Replay 696 bytes, SHA256 fc4f36d999384c3f120e032e1d346f382a1294594ecb4f6773ba72ea759b9e8c.
