# Radius-band rigidity for actual 3D balls on common-base stocks, and unit-radius spherical lower transfers

## 1. Statements and distinctions

Fix L>1. A common-base stock in R^3 has nonzero absolute coordinates s_i L^{p_i}, p_i integers, one fixed positive s_i per coordinate, arbitrary signs/zeros/correlations; actual points may be very sparse and have unbounded coordinate ranges. Strong epsilon-nets must select actual labels. Put R=1/epsilon. In the preceding common-base dimension-phase packet, allowing all Euclidean ball radii on these stocks has sharp worst-case order Theta_L(R log log(4+R)), even for a family with a common strict inner ball. We now show:

**A. Radius-band rigidity.** For every rho>0 and the *whole continuous interval* of Euclidean ball radii [rho,2rho], all actual interior/exterior ball sign traces (strict or closed) on any common-base stock in R^3 admit one strong epsilon-net of O_L(R) labels, with constant independent of rho, points and coordinates. This is sharp Theta_L(R) already for strict balls of radius exactly rho, on stocks lying in an arbitrarily small physical cube. For any allowed radius palette coverable by K factor-two intervals the upper is
    O_L(R min{K, log log(4+R)}),
by combining radius-band nets and the earlier unrestricted-radius upper. No matching dependence on K is asserted, only sharp endpoints.

More generally A holds with upper O(M^2 R) under the following finite directional level-density condition, not requiring a common-base lattice. On each fixed support/sign stratum (nonzero coordinate set J), let z=(ln|x_i|)_{i in J}. For every difference of two exponent vectors in E_J={0,e_i,2e_i,e_i+e_j}, any scalar interval of width 2 ln 6 contains at most M distinct levels of that directional projection of z. Count distinct projection levels, not labels per level. A common base gives M<=1+floor(2 ln 6 / ln L). The M-dependence is not claimed sharp. Coordinate scaling by rho preserves this density property by adding fixed projection offsets.

**B. Spherical unit-radius transfer (different model).** On the unit sphere S^m subset R^{m+1}, take one fixed stereographic image of a common-base actual stock in R^m. For the traces of **ambient Euclidean balls of radius exactly one** the optimal order is still
    Theta_L(R)                   m<=2;
    Theta_L(R log log(4+R))       m=3;
    Theta_{L,m}(R log(2+R))       m>=4.
For m>=3 the lower can keep the entire spherical data stock in an arbitrarily small patch, and every real ambient unit ball can contain a common fixed positive chord-radius spherical cap. This is not a free R^3 unit-ball lower: intrinsic sphere dimension m=3 has ambient dimension 4. The spherical stereographic stock is not usually a common-base stock in its original ambient coordinates, so A and B do not contradict each other.

We retain existing ordinary geometry only. Neither statement solves arbitrary free-stock 3D fixed-radius strong nets.

## 2. Scaling and the central/far stock split for A

Scale all coordinates and radii by 1/rho; now radii r in [1,2], while log levels shift by fixed offsets and M is unchanged. Choose B=5. In any fixed sign stratum and far coordinate with |x_i|>B, a radius<=2 closed ball can meet only coordinate values from an ordinary interval of length <=4. On one fixed sign and >B, these values have logs in interval of width at most ln((B+4)/B)<2 ln 6. Hence the ball intersects at most M different levels of that coordinate, even if each level has many labels.

Partition the entire finite stock by its support/sign stratum and then by (i) all coordinates |x_i|<=B (central part), or (ii) first coordinate with |x_i|>B (far part, already fixed sign). A finite number of such strata occurs. On each far stratum partition by the exact value of the chosen far coordinate. On that plane the physical ball restriction is an ordinary actual disk, degenerate point, empty/full sign, or exterior disk; all are 2-variable conic signs on the remaining coordinate stock satisfying the inherited directional-density condition. The earlier planar log conic theorem gives O(M n_i/r_*) nets on each level class of size n_i>=r_* at any absolute integer threshold r_*. For an interior ball trace in a far stratum, only <=M levels may contribute, so its decomposition has <=M true pieces. For exterior traces in a far stratum: if the stratum contains >M levels, choose arbitrary representatives on M+1 distinct levels. No closed ball of radius<=2 can contain all of them, so every strict or weak exterior range is already pierced there. If there are <=M levels, the whole exterior trace is the union of <=M true level pieces; the same planar nets apply. These representative labels cost O(M) per fixed stratum. Coordinate-plane/axis parts of the central stock are directly handled by the earlier two-dimensional conic or one-dimensional interval nets.

It remains to handle central 3D open sign strata, where each |x_i|<=5. For a query whose closed ball has no label in this central stratum, interior trace is empty and strict exterior trace is all labels; include one arbitrary label if the stratum is nonempty. Otherwise its center c satisfies ||c||<=sqrt(3)B+2=:B_c. Set t_i=2|c_i| (linear term magnitudes), C=||c||^2-r^2. Then all t_i<=2B_c, |C|<=B_c^2+4. Also
    |C|<1/2 => ||c||^2>=1/2 => some t_h>=2/sqrt(6)>1/2.
This is the essential bounded-radius constraint. It supplies a uniformly large *linear coefficient* whenever the constant is small; this fails for unrestricted radius scale without rescaling the same stock per query.

## 3. Exact actual ball dominance, numerical thresholds and finite masks

On an open sign stratum use log absolute coordinates z_i and absorb coordinate signs in the coefficients. The actual sphere score is the separable polynomial
    F = sum_i x_i^2 + linear signed terms + C.
Let E_sep={0,e_i,2e_i}; square coefficients are all exactly 1 (positive), the other possible coefficients have magnitudes t_i or |C|. Zero coefficients are omitted. Let A=6 and say a separable term e dominates if its magnitude is strictly greater than A times every other present term's magnitude. Since at most 7 terms occur, dominance implies that the sum of all remaining magnitudes is strictly less than the winner's magnitude. Therefore it determines the **actual nonzero sign of F**. If no term dominates, the largest and second largest have magnitude ratio <=A and some pair e,f satisfies
    1/A <= |c_e/c_f| exp((e-f)·z) <= A.                      (1)
Its log level band contains <=M parallel level planes; signs there are evaluated using the full actual F.

For a chosen winner e, put u=ln(|c_e|/A). Every dominance comparison with f!=e is exactly
    (f-e)·z + ln|c_f| < u.                                 (2)
All square coefficients equal 1, which enables them to be grouped. For a non-square winner define
    W0(z)=max_{f square} (f-e)·z.
Then all square comparisons are the single constraint W0<u. Whenever u is restricted to a fixed bounded interval, the masks {W0<u} range over only O(M) distinct subsets of the entire fixed central stock. Indeed any value of W0 in that bounded interval is one of the three directional projection values of f-e; cover that interval by a fixed number of length-2 ln 6 intervals. The density condition gives O(M) distinct levels, so only O(M) masks. The same argument applies to a single directional bound whose threshold stays in a fixed bounded interval. The constants depend only on the fixed radius normalization, B, and A. They do not depend on individual stock coordinates, n or query coefficients.

If a grouped square threshold u may vary without bound, but there is some other competitor h whose coefficient magnitude t_h is bounded above and below by positive fixed constants, the following **winner split** avoids needing a new query-dependent projection. Write W1(z)=(h-e)·z, b=ln t_h. The joint comparisons are
    W0<u and W1+b<u.
Split the stock according to the two pre-mask regions
    W0-W1 >= b,     W0-W1 < b.
On the first mask the joint test is exactly W0<u; on the second it is W1<u-b. The function W0-W1=max_{f square}(f-h)·z, whose values in the bounded interval of possible b are again taken from only O(M) actual projected levels. Thus these possible masks, and their complements, form a family of cardinality O(M) fixed for the stock. Within each mask the scalar comparison function W0 or W1 is completely independent of the query. Equality of the two functions is assigned to the first mask without changing any true trace. This is essential: merely putting all variable-offset maxima into one approximate rank map would not justify exact inclusion for non-lattice stocks.

For common-base stocks an additional direct equivalent formulation is available. In integer exponent coordinates p, each strict comparison (2) has an integer upper endpoint b_f. All three square comparisons share the same real u except fixed coordinate scale offsets; the differences of their integer endpoints take a finite number of possible values independently of u. Adding one h competitor with bounded ln t_h also gives finitely many relative integer shifts. Their entire conjunction is exactly one max-projection threshold max_f((f-e)·p + b_ref-b_f)<=b_ref, for a finite palette of fixed max functions. The general winner split above is stronger (does not assume these aligned integer levels).

## 4. Every true dominant cell has <=3 variable one-sided bounds after fixed masks

Take t_0=1/2 and beta=min{t_0/2,A/(4B)}>0. The following cases exhaust every nonempty dominant cell (all coefficient signs, including exterior, are considered via the sign of its winner).

(i) **Non-square winner large.** If e is constant and |C|>=1/2, or e is linear e_i and t_i>=beta, then its nonzero coefficient is bounded both below and above. Therefore u lies in a fixed bounded interval. The entire square comparison group is one of the O(M) fixed masks of §3. The remaining comparisons are only the other non-square terms: <=3 linear terms for a constant winner, or the constant and <=2 other linear terms for a linear winner. All are <=3 variable one-sided fixed scalar projection comparisons.

(ii) **Non-square winner small.** For a constant winner this means 0<|C|<1/2. For a linear winner t_i<beta, if its dominant cell is nonempty then dominance over the constant gives |C|<t_i |x_i|/A<=beta B/A<=1/4 (also true when C=0). In both cases some t_h>=t_0, bounded above by 2B_c. If the winner was a small linear term, h cannot be i. Use this h competitor in the joint square-plus-linear winner split of §3. Each resulting fixed mask now carries just one variable one-sided comparison for that whole group. Remaining competitors are at most two (either two other linears for a constant winner, or the constant plus one other linear for a linear winner). Total <=3 variable one-sided comparisons, exactly. Supports missing zero coefficients reduce, never increase, this count.

(iii) **Square winner.** Its coefficient is exactly 1. All comparisons with the other two square terms are fixed inequalities independent of the query; put them into the mask. Of the remaining <=4 comparisons with linears and the constant, if |C|>=1/2 its constant comparison ranges over O(M) fixed threshold masks because its coefficient magnitude is bounded above and below. Otherwise |C|<1/2 and some t_h>=t_0, so the comparison with that linear term ranges over O(M) masks for the same reason. The remaining <=3 nonfixed comparisons are again one-sided scalar bounds with fixed directions. A square winner is positive, hence relevant to an exterior trace, but retaining it in this proof also gives a simultaneous inside/outside net.

All choices (winner, competitor support, designated h) are finite. The fixed masks above number O(M) overall, each with a finite fixed list of <=3 scalar projection functions (one may be the nonlinear fixed max W0). For any finite stock in such a mask, every conjunction of at most 3 one-sided scalar threshold tests has a linear strong epsilon-net irrespective of geometry of those functions. Indeed replace each scalar's distinct ordered values (with signs reversed if needed) by nonnegative integer ranks p_j, then embed labels as (5^{p_1},5^{p_2},5^{p_3}) padded by zero for unused dimensions. An upper rank threshold p_j<=b_j for each is exactly the single strict halfspace
    sum_j (1/4)5^{-b_j} X_j <1.
Inside, the sum <=3/4; outside one term >=5/4. This is the standard exponent-rank stretch for orthants (Pach–Tardos Lemma 2.3), used here only on three variables. If embedded labels coincide, choose arbitrary tiny generic perturbations of the finitely many embedded vectors preserving the finitely many strict realized traces; there are positive margins. Use the classical O(R) strong halfspace epsilon-net theorem in R^3, for example the primary article Har-Peled–Kaplan–Sharir–Smorodinsky, *Epsilon-Nets for Halfspaces Revisited*, Theorem 2.1, https://www.sarielhp.org/research/papers/14/enet/ ; PDF https://www.math.tau.ac.il/~michas/enet.pdf. The total cost across all O(M) masks per stratum at absolute label threshold r_* is O(M n/r_*), and the resulting selected label maps back to a true actual label. All dominant pieces are subsets of the actual signed ball trace by dominance, not just of an outer approximation.

## 5. Every near-tie plane preserves separable nonnegative supports

This is a useful contrast with the earlier rotated ellipsoid near-tie restriction. Compare only the separable exponent vectors 0,e_i,2e_i. A pair difference normal has one nonzero coordinate (fixing that log coordinate) or two with opposite signs, in the latter case proportional to k e_i-l e_j, k,l in {1,2}. For a fixed such plane, choose an integer kernel basis of two columns. If one coordinate is fixed, the other two coordinate unit vectors form the basis. If the plane links i and j, choose basis vector with positive i,j components (l/g,k/g), g=gcd(k,l), and the remaining coordinate unit vector. Then z=z0+B t, t in R^2. The full actual ball score restricts to
    F(z0+B t)= P(exp(t_1)) + Q(exp(t_2)),
two univariate ordinary polynomials (constants grouped), because each original monomial depends on only one original coordinate. All projected exponents are nonnegative and on one of the two coordinate axes, hence are boundary points of their Newton convex hull. This uses the geometry of a genuine axis-sum ball score; arbitrary rotated cross terms would not have this property.

For any pair of projected distinct exponents, their directional-level difference values in t equal an original pair level difference up to a fixed additive constant, as in the preceding plane pullback theorem. Thus the same M width-density condition holds for the fixed projected exponent support. The earlier planar log-grid Newton-boundary linear theorem gives O(M n_i/r_*) actual labels in each plane class of size n_i>=r_* for all these signed restrictions, including exact zeros, boundary cases and identically zero F. This is a **linear** rather than loglog plane bound; no 3D box theorem is needed in A. Sum across all planes in a fixed parallel direction (disjoint label classes) to obtain O(M n/r_*) total, then sum the fixed finite direction palette.

Every actual signed ball trace on the central stock is a union of its true dominant pieces (at most twice per winner) and its true plane restrictions at the <=M near-tie levels per pair (1). Choose
    r_* = max(1,ceil(epsilon n/[C_*(M+1)]))
where a fixed C_* covers all finite stratum counts, far-level pieces, dominant winner/split counts and near-pair level counts. If exterior was already hit by far representatives or a trivial all-stock central representative, done. Otherwise at least one actual piece of an epsilon-heavy trace contains r_* labels. Apply all the corresponding nets at absolute threshold r_* and choose all labels if r_*=1 and n small. Dominant masks, near-plane nets and far-level plane nets together cost O(M n/r_*)+O(M)=O(M^2 R). This proves A up to the linear lower. For a fixed common-base L, M is constant and coordinate offsets merely shift projected levels, not M.

## 6. True fixed unit-radius lower in an arbitrarily tiny common-base cube

Let m>=2 and k>=1. Choose h=L^{-H} so small that the stock fits any prescribed positive cube, and points
    p_j=(h L^j, h L^{-j}, 0),   j=1,...,m.
All nonzero coordinates are powers of L. These points lie on the strictly convex curve y=h^2/x in their coordinate plane. Each p_j has a supporting tangent line with all other p_i strictly on one side. Let u_j be its outward unit normal in the plane (choose the side opposite all other points). Then u_j·(p_i-p_j)<0 for every i!=j. The unit ball centered at p_j+u_j has p_j on its boundary and all other p_i strictly outside, since
    ||p_i-p_j-u_j||^2=1+||p_i-p_j||^2-2 u_j·(p_i-p_j)>1.
Move its center a sufficiently small distance toward p_j along this ray; p_j then strictly inside while all others remain strictly outside, by finite strict margins. The radius remains exactly 1. To obtain k labels per group, replace each p_j by the k physical points (p_{j1},p_{j2},L^{-M-i}), i=1,...,k, using one M so large that all the just-established finite strict inside/outside tests persist. Thus each genuine unit ball has strict trace exactly one group and they partition the stock. For epsilon=1/m each group is heavy and requires its own label. Taking m=floor(R) proves Omega(R); scaling gives the same for any fixed radius rho. This does not require the lower query balls to share a core. The replay constructs centers rationally using exact outward vector approximations and validates every physical squared-distance sign.

Covering a given permitted radius set by K factor-two intervals, apply A to every interval and take union. The prior unrestricted-radius 3D common-base theorem gives O_L(R log log(4+R)) regardless of K; choose minimum. This establishes the explicit palette upper in A.

## 7. Spherical stocks: exact unit-radius lifts of the lower

For any m-dimensional base ball with actual center c and squared radius rho>0 put
    F(x)=||x||^2-2c·x+C, C=||c||^2-rho.
Under fixed stereographic embedding phi(x)=(2x/(1+s),(s-1)/(1+s)), s=||x||^2, define n=(-c,(1-C)/2), h=-(1+C)/2. Then
    n·phi(x)-h=F(x)/(1+s).
If C>0 then h<0 and n!=0. This signed spherical halfspace is represented by a **true ambient Euclidean ball of radius exactly 1** with center
    a=(2h/||n||^2) n.
For any z in the unit sphere,
    ||z-a||^2-1 = (-4h/||n||^2)(n·z-h).
Since the scalar factor is strictly positive, this representation preserves all strict/closed scores' signs exactly. For rational base stock, centers and squared radii this construction is rational. It uses no approximation of the sphere or variable ambient radius.

The prior 3D real ball rectangle lower has C=T Lambda^a/8>0 in every query. It already meets the fixed common inner Euclidean core and arbitrarily small bound for base stock, so lifts directly to real unit-radius ambient ball masks on S^3 subset R^4. Its lower is Omega(R log log R). The prior upper for all ambient ball/cap traces on these stereographic stocks then yields the same sharp order for unit radius. For m<=2 the previous planar/interval upper linear applies; for lower, disjoint rank blocks on a positive coordinate line can be represented by balls with intervals excluding zero (so C>0), then lift as above.

For m>=4 we give a modified **C>0** real base ball encoding of all upper anchored 4D box traces, because the simpler earlier halfspace perturbation used C<0 and does not directly give fixed radius on the sphere.

Given the finite 4D upper orthant hard inventory from Pach–Tardos Theorem 2 (same primary article as previous packet), replace its four coordinate ranks by integer p_1,...,p_4 all <=-D, D>=0 arbitrarily large. Use Lambda=L^H>8. Choose one large integer K and embed every rank vector as
    x_1=Lambda^{p_1},
    x_j=Lambda^{p_1+p_j-K} for j=2,3,4,
    x_j=Lambda^{p_1-K} for j=5,...,m (if present).
This embedding is injective on the original four rank coordinates, consists of actual common-base powers, and can be in any tiny positive cube. Let pmin=min_stock p_1, T_min=8 Lambda^{pmin}. Choose K once so
    max_stock sum_{j>=2} x_j^2 / x_1 <= T_min/4.
For an upper orthant p_j<=b_j (j=1,...,4), take b_1>=pmin for any nonempty trace; empty ones are immaterial to lower. Define
    T=8 Lambda^{b_1}, U_j=T Lambda^{K-b_j}/8 (j=2,3,4),
    C=T Lambda^{pmin}/8 >0.
The genuine base ball score is
    F=||x||^2-T x_1+sum_{j=2}^4 U_j x_j+C.
Center c=(T/2,-U_2/2,-U_3/2,-U_4/2,0,...,0), squared radius rho=||c||^2-C>0, since T^2/4=16 Lambda^{2b_1} and C<=Lambda^{2b_1}. Dividing its exact full score by Tx_1>0 gives four upper terms Lambda^{p_j-b_j}/8, plus a globally-small lower guard Lambda^{pmin-p_1}/8<=1/8, minus 1, plus the true remaining square term <=1/4. Inside the desired orthant all five terms <=1/8, so F/(Tx_1)<=-1/8. Outside one upper term >=Lambda/8>1, hence F>0. Thus the entire actual upper orthant trace inventory is reproduced by strict real base balls with C>0.

For fixed common core, increase K once so uniformly over the finite endpoint choices sum_{j=2}^4 U_j >=8(T+C+1); this is possible because T has positive lower bound T_min and the upper thresholds b_j can be confined to the finite coordinate ranks (unrestricted side use maximal stock rank). Choose q0=(0,-1,-1,-1,0,...,0). Any w within radius1/4 of q0 has norm^2<(sqrt3+1/4)^2<4, |w_1|<=1/4, and w_2,w_3,w_4<=-3/4, so
    F(w) <= 4+T/4+C-(3/4)sum U_j <0.
This core is fixed independent of D and the ball family. As before phi maps the common base radius1/4 ball about q0 to a region containing a fixed spherical chord cap of radius 1/[10(m+1)] about phi(q0), using
    ||phi(x)-phi(q0)|| = 2||x-q0||/sqrt((1+||x||^2)(1+||q0||^2)).
For ||x-q0||>=1/4 and ||q0||<=sqrt m its lower bound is >1/[10(m+1)], by the monotonic estimate in the earlier sphere packet. Upper-rank lower inventories then lift exactly to actual ambient unit-radius balls on S^m by the C>0 formula. Pach–Tardos' Omega(R log R) lower therefore remains true for these sphere stocks even with all **identical radius 1** and fixed common cap. Their data lie in a tiny patch by choosing D large before embedding all labels. The matching upper follows from the earlier all spherical cap theorem on these stocks or bounded VC in intrinsic fixed dimension. This proves B.

## 8. Reproducible controls and caution

The replay independently computes true Fraction squared distances for hundreds of physical queries with radii squared in [1,4], including exact zeros, centers with tiny coefficients and vanishing C, and all four cases of the dominance compression. It compares direct magnitude dominance to the exact compressed fixed-mask and <=3-bound conditions and the rank-stretched halfspace signs. The physical winner split is tested both on common-base stocks and independently on perturbed rational non-lattice stocks. Near-tie Laurent supports are checked to lie on the positive coordinate axes, and all actual full-score signs are compared with their exact restriction. Additional far-level true sphere hits, strict exterior two-level controls, tiny-stock unit-radius disjoint groups, and actual unit-distance spherical lower witnesses in intrinsic 3,4,5 dimensions are exact separate checks. These checks do not replace the analytic proof; no general halfspace or published rectangle lower theorem is computationally asserted.

The finite directional-density property is crucial. Arbitrary perturbed log-grid stocks may have M unbounded; bounded radii on arbitrary planar/3D stocks do not automatically satisfy it. The result is for Euclidean balls (separable axis terms); the analogous rotated-ellipsoid fixed-radius/shape result is not obtained merely by substituting a variable rotated quadratic. The identical ambient unit-radius result on sphere-image stocks does not give a fixed-radius grid result in the base dimension via a fixed affine chart.
