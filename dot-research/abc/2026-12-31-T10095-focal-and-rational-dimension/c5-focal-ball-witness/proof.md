# One shared ten-point cap cover for every nonumbilic curvature type; balls near principal focal sphere

This independently strengthens the generic finite-sample trace result (the preceding local finite-ball trace stability packet), now with **exactly the same cap triple cover and coefficient certificates** in all three curvature classes, and an analytic localization to one tangent focal sphere.

## 1. Exact anisotropic stretching identity
Assume a finite planar stock P={ξ,η} has strict diagonal quadratic cap certificates F_t=a_t ξ²+b_t η²+ℓ_t ξ+m_t η+c_t with b_t>0, each selecting exactly its intended triple t. Suppose these triples cover every five-set on the stock. Stretch first coordinate by any positive integer M: P_M={(M ξ,η)}. Define
G_t(X,Y)=M² F_t(X/M,Y)=a_t X²+M² b_t Y²+M ℓ_t X+M² m_t Y+M² c_t.
On corresponding labels the values multiply by M², so every exact sign pattern and covering certificate is identical. Choose M so (M² b_t>|a_t|) for every t. Then each G_t belongs to all three normalized ordinary-ball coefficient cones simultaneously: B>A, A+B>0, B>0. Even |A|/B can be made arbitrarily small with M→∞. This is an exact diagonal transformation, not a limit argument or a search for common intersection triples.

Take the rank-one (b>0) 26 strict integer certificates and rational generic stock from the previous packet. For M=3 all strict inequalities hold. After stretching, common stock coordinates (division by 1000):
(27000,12005),(-6009,-10002),(20985,8998),(-36012,-5003),(-8991,-2),(6009,-3),(-24003,3004),(-6009,1997),(24006,-12005),(20988,3001).
The attached 26 integer polynomials (common across all three cases) select exactly their triples with minimum scaled integer sign margin numerator 4039045 on denominator 10^6. Genericity remains: full diagonal five-row determinants nonzero by invertible scaling of columns; for four-row augmented q feature determinants (same sign, opposite sign, zero second curvature), each det is nonzero either directly (x²) or checked exactly for M=3 (x²±y²). More generally each x²±y² four-row minor as function of first-axis stretch has at most one exceptional M², since the original coefficient x²-minor is nonzero. So arbitrarily large integer M can be chosen preserving all genericity too. All 252 five-sets contain one of the same 26 triples.

## 2. Direct principal focal localization on any nonumbilic C² surface
For any nonumbilic point at least one principal curvature nonzero; reverse normal if necessary and reorder so k1>k2 and k1>0. Work directly in orthonormal principal tangent coordinates, without dividing into curvature sign cases. Use the stretched stock P_M with b>0 and a/b→0. For each G_t set diagonal coefficients a,b and R³ graph f as in previous packet. The positive ordinary-ball norm coefficient condition is λ=(k1 b−k2 a)/(k1−k2)>0 for all t when M large enough. Its normalized actual center for scale h is
c_h=(-h ℓ/(2λ),-h m/(2λ),(b−a)/(k1 b−k2 a)),
and R_h²=||c_h||²-h² c_t/λ.
Here the constant c_t in G_t is its affine polynomial constant, not the center vector. By fixed strict sign margins of finite P_M, all these ordinary balls realize their exact prescribed triples on the actual C² graph at sufficiently small positive h (same proof: scaled actual power→G_t). They cover all five-sets, yielding no-safe-five actual ten points in any prescribed surface neighborhood.

Let r_t=a/b. Since r_t→0 uniformly over the fixed finite list when M→∞,
[
c_{h,z}=(1-r_t)/(k_1-k_2 r_t)\to1/k_1.
]
Indeed absolute difference from 1/k1 is |r_t| (k1−k2)/(|k1||k1−k2 r_t|). Choose M first large, avoiding the finitely many exceptional genericity values if desired, then h sufficiently small. All tangent center coordinates vanish, and R_h→|c_{h,z}| (constant coefficient term h²c_t/λ vanishes for fixed M). Therefore:

**Focal witness theorem.** At every nonumbilic C² surface point p, for every surface neighborhood and every ε>0, there exist ten distinct actual surface points in that neighborhood and a common finite cover of strict ordinary-ball triple traces, each witness center within ε of p+n/k1 and each radius within ε of 1/k1, where n is the chosen unit normal and k1>k2, k1>0. Every five of the actual points contains a witnessed triple. All witness sphere parameters may thus be made arbitrarily close to the same tangent principal-curvature focal sphere, not just arbitrary balls. Generic finite sample sign equivalence can hold as well under the determinant criterion. No uniform relation between M,h across arbitrary C² surfaces claimed; choose stretch first, physical scale second.

Geometric mechanism: cancel the quadratic curvature term in one principal direction at the corresponding normal curvature center while the other residual curvature is strictly positive. The remaining small anisotropic freedom is sufficient for a universal ten-point obstruction. The same strictly finite cap model works on all elliptic/saddle/parabolic nonumbilic patches; sign classification is not required for witness existence.

## 3. Exact rational ordinary-ball controls, same polynomial list
The representative exact quadratic surfaces K=(4,1),(4,-1),(1,0) use normalized u=(X/2,Y) first two and u=(X,Y) third. Physical scale h=1/10000. Derive each actual sphere center/radius² by exact rational formulas from the identical 26 integer polynomial certificates. Exact Fraction arithmetic verifies each actual ordinary ball selects its specified triple, all756 five-set coverage checks, and all1386 augmented feature determinant signs agree between finite real stocks and limiting model. Minimum scaled physical sign margin over all labels and all78 witness balls is 16220882482678047929/4000000000000000000>0. No floating LP required by verifier. This is an ordinary 3D ball-trace result only, no claim about unrelated extremal global stocks.