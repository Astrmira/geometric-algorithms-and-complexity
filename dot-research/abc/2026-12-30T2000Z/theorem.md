# Exact shape-law transfer from hyperbolic coefficient cubics to irreducible implicit cubic ellipse laws

## Claim

Fix 0<λ<3, m=6−2λ²/3 and b₀=min(1/2,λ/(2m)). Every finite strict incidence table
   Y_i < Q_j(X_i), 
   Q_j(X)=−z_j X³−z_j^(−1) X²+c_j X+d_j,  0<z_j≤1,        (1)
can be realized, with all true and false signs strict, by physical axis-parallel translated ellipses from one real-analytic irreducible implicit total-degree-three shape law g on [0,b₀], obeying |g'|≤λ and |g''|≤m. All those ellipses have a common strict interior point. The law may depend on the finite table and required sign margin, as in the question about uniform costs over the implicit cubic class.

This is a reduction of the unsolved implicit-cubic lower direction to a concrete restricted polynomial family. It does not assume or establish that this family has inverse-Ackermann-hard incidence tables.

## 1. A genuine implicit cubic pole profile

Choose e→0 through positive values, δ=e⁴, t=e⁸, and write F(z)=−1/z. Define
   w(s)=s/t+e,
   g(s)=−λs+(m/2)s²+δt²[F(w(s))−F(e)−F'(e)s/t].
                                                                    (2)
Here g(0)=0 and g'(0)=−λ. Clearing its single linear denominator gives
   (s+te)(g−Q(s))+δt³=0,
where Q(s)=−λs+(m/2)s²+δt²/e−δt s/e².
This is irreducible of total degree three: it is degree one in g and its constant coefficient is nonzero at s=−te. The graph is real analytic on [0,b₀]. Its curvature is
   g''(s)=m+δ F''(s/t+e)=m−2δ/(s/t+e)^3∈[m−2e,m].
For sufficiently small e it satisfies m/2≤g''≤m, hence −λ≤g'≤−λ/2 on the fixed interval. Thus no curvature-budget violation is hidden in the singular scaling.

Every table has a fixed positive z_min. On z∈[z_min,1], s=t(z−e) lies in [0,b₀] for small e and g'(s)=−λ+O_λ(t). Define the monograph deficit h=6−2g'^2/3−g''. Then uniformly on this window,
   h(s)=δ(−F''(z)+o(1)),
since t/δ→0.

## 2. Match the two varying graph coefficients

Use the exact shape-law graph variables of the monograph:
   A=e^{2s−2g/3}, B=e^{−2s−2g/3},
   U=−B'/A'=e^{−4s}(3+g')/(3−g'), 
   U'=−E h, E=6U/(9−g'^2).
For an upper ellipse graph translated to have given slope v at x=0 its quadratic and cubic Taylor coefficients are
   G(s,v)=−(A v²+B)^{3/2}/2,
   J(s,v)=v A(A v²+B)^2/2.
Their shape derivatives satisfy
   G_s=−D(v²−U), G_ss=−D_s(v²−U)+D U',
   D=(3/4) sqrt(A v²+B) A'.
Put v₀=−sqrt(U(0))<0, C₀=D(0,v₀)E(0)>0 and H=−J_s(0,v₀)>0. Indeed at this reference slope L_s=0, A'(0)=2+2λ/3>0, so H=−v₀ A'(0)L₀²/2. These constants are independent of e. Let s*=t(1−e) and choose the negative v with
   v²=U(s*)−E(0) δt F'(1).
For small e this is strictly positive. On the z window, U' is O(δ), whence v²−U=O(δt), and D_s stays bounded. Thus
   G_ss=C₀ δ(F''(z)+o(1)), 
   G_s(s*,v)=C₀ δt(F'(1)+o(1)).
Integration, including this derivative matching (there is no missing linear term), yields uniformly
   G(s,v)=G_*+C₀δt²[F(z)−F(1)+o(1)],
   J(s,v)=J_*−Ht[z−1+o(1)].
The latter follows directly from continuity of J_s in s,g,g',v; no bounded third shape derivative is required. All relevant graph spatial derivatives up to order four are uniformly bounded since the physical axes and slopes tend to fixed nondegenerate values.

## 3. Actual points, actual ellipse centers, all signs

Let ℓ=(C₀/H)δt and W=Htℓ³. For table column j take s_j=t(z_j−e), and prescribe the upper graph's height Wd_j and slope v_j=v+Htℓ²c_j at zero. Translation realizes these freely: for axes a=e^{g+s}, b=e^{g−s}, the center is
   (a²v_j/sqrt(b²+a²v_j²), 
    Wd_j − b²/sqrt(b²+a²v_j²)).
For table row (X,Y), take the physical point
   x=ℓX, 
   y=v x+(G_*−C₀δt²F(1))x²+(J_*+Ht)x³+WY.
The slope perturbations cost O(tℓ²) in G,J, giving o(W) at bounded sampled X. The fourth spatial Taylor remainder is O(ℓ⁴)=o(W) because ℓ/t=O(δ). As C₀δt²=Htℓ, the exact upper graph f_j satisfies
   [f_j(x)−y]/W = −z_j X³−z_j^(−1)X²+c_j X+d_j−Y+o(1).
All finite strict signs in (1) therefore persist. Each lower ellipse branch lies uniformly below the sites as e→0, since we are in a small chart around a nonvertical upper boundary. All centers tend to the common center of the unit circle with upper graph f(0)=0,f'(0)=v₀, so that center is a common strict interior point for small e.

No Taylor approximation is used as the final query: every witness is the translated original ellipse at s_j on (2). The error estimate is used only to establish exact strict signs.

## 4. Equivalent port problem and replication

On positive row abscissas, put x=1/X and multiply a comparison by x³>0. Equation (1) becomes the restricted family
   P_b(x)=−b x−1/b+a x²−c x³, b≥1,
with arbitrary remaining coefficients (rename signs). Thus a new hard-table construction can work entirely with the nonzero hyperbolic relation between constant and linear terms. The original monograph's quadratic relation P(0)=−κ (P'(0))² does not imply this family.

The restriction z≤1 costs no generality for finite tables after common scale changes. Indeed Q(X)↦r^(5/2)Q(X/r) preserves the relation, changing z to z r^(−1/2); row heights scale by r^(5/2). A common additive negative constant preserves all incidence signs and makes every free d_j<0. For finitely many columns/rows with X>0, geometric scale copies can therefore be isolated in this family: for X in a large copy, a sufficiently smaller copy has huge negative leading contribution; for X in a small copy, a sufficiently larger copy has huge negative constant contribution. More precisely, after division by the target factor, r→0 gives a negative cubic term of order r^(−1/2) at any fixed positive X, while r→∞ gives d r^(5/2) dominating all other terms. Finite strict cross-copy exclusions follow. A final common scaling puts all z≤1. This suffices for the usual threshold-filling step if future work obtains suitable base hard tables. It does not itself prove such tables.

## 5. Independent exact interval controls

The companion Python replay uses Fraction arithmetic with outward dyadic rounding at 640 bits, certified exponential Taylor remainders, exact integer-square-root interval enclosures, and interval ellipse membership evaluated directly in physical coordinates. Six explicit hyperbolic cubics and thirty-five strict comparison rows include a designated three-root alternating pair. Four slopes and three e scales give 1260 strict true and 1260 strict false physical signs and 72 common-interior checks, all resolved. The finite controls do not claim worst-case net growth; they independently verify the precise analytic transfer. The proof covers every finite strict input table.
