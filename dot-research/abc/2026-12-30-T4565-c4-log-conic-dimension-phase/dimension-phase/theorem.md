# Strong nets on actual common-base Euclidean stocks: the sharp dimension transition for balls and ellipsoids

## 1. Model and result

For fixed L>1, a common-base stock in R^d is a finite set of distinct physical points such that each nonzero absolute coordinate is a power of L with an integer exponent, possibly times a fixed positive multiplier of that coordinate. Zero coordinates, any signs, arbitrary correlations and sparse subsets are permitted. The coordinate grid may be extremely sparse in ordinary Euclidean distance and enormously deep. It is one stock chosen before all queries. A strong epsilon-net selects only actual labels; R=1/epsilon, 0<epsilon<=1.

**Theorem.** For all fixed dimensions d>=1 the worst-case minimum strong epsilon-net size on these stocks for all Euclidean ball traces is
    Theta_L(R)                         d=1,2;
    Theta_L(R log log(4+R))             d=3;
    Theta_{L,d}(R log(2+R))             d>=4.
The upper bound also holds simultaneously for the interiors and exteriors of all real translated and arbitrarily rotated full-dimensional ellipsoids (and ball/ellipsoid boundary inclusions, as well as affine halfspaces). The loglog upper in d=3 covers any positive semidefinite quadratic threshold and its reverse. For d<=2 this follows from the earlier all-conic result (and interval nets for d=1). The d=3 and higher lower bounds below are strict *actual unweighted Euclidean balls* with positive radii, not only general quadratic polynomial inequalities. They can be realized with all physical data points in (0,1]^d and with a **common fixed positive-radius inner Euclidean ball** contained in every query of the explicit lower construction. Indeed the data stock can lie in (0,delta]^d for any fixed delta>0 while the common inner ball remains fixed.

We also prove a more general log directional-level separation upper in dimension 3, and transfer the entire sharp dimension transition to spherical stocks obtained as the single fixed stereographic image of a common-base stock in the intrinsic dimension. This is not asserted for arbitrary spherical stocks or for all arbitrary unconstrained physical 3D stocks. In particular imposing exact common-base coordinates on the *ambient unit sphere itself* is a different restriction.

## 2. Exact dominance for rotated positive semidefinite quadratics

Work on one open sign stratum of nonzero coordinates and write z_i=ln|x_i|. Absorb coordinate signs into linear/cross coefficients, keeping absolute magnitude. A rotated quadratic threshold and its reverse can be written
    F(x) = sigma (x^T Q x + ell^T x + c),   sigma in {+1,-1},  Q symmetric PSD.
Interior/exterior signs reduce to F<0 or <=0. A genuine ellipsoid is a special case with Q positive definite; we permit arbitrary c,ell here. PSD gives
    |Q_ij| <= sqrt(Q_ii Q_jj)
from all 2x2 principal minors, including vanishing diagonal entries. Define separable monomial palette E_sep={0,e_i,2e_i}; only nonzero coefficients from it are compared for dominance. Set A=64 d^2. The complete polynomial includes all cross-monomials, which will never be dropped from exact score/cancellation tests.

Let S be a nonzero separable monomial's magnitude. Say it dominates if every other nonzero separable term has magnitude strictly <S/A (equivalently it is strictly greater than A times each of them). If the dominant term is not a diagonal square, every diagonal quadratic magnitude T_i=Q_ii x_i^2 is <S/A or zero. The total magnitude of all cross terms is <=sum_{i<j}2 sqrt(T_i T_j)<d(d-1) S/A, and the other <=2d separable terms sum to <=2d S/A. Thus all other contributions in the actual F have total magnitude <S. If the winner is a square term T_i=S, the cross terms involving it total <=2(d-1)S/sqrt(A), the other pairs total <=(d-1)(d-2) S/A and the other separable terms <=2d S/A. For A=64d^2 their sum is strictly <S for every d>=1. Consequently the **exact actual quadratic's sign** is the sign of the winning separable term's coefficient. This argument is unaffected by an overall sign reversal, coordinate sign changes, Q degeneracy, or zero coefficients. If all separable terms are absent, then all cross terms are zero by PSD, so F is identically zero.

If no term dominates, the greatest and second greatest separable magnitudes have ratio between 1 and A. Thus at least one pair of separable terms e,f has
    1/A <= |c_e/c_f| exp((e-f)·z) <= A.              (1)
The query-specific near-tie band consists of the levels (e-f)·z in an interval of width 2 ln A. Labels in this band are not presumed to be inside: the actual quadratic is always evaluated with every cross term included.

## 3. General finite direction density and exact affine plane decomposition

For m=1,2,3 define E_m={integer exponents e>=0 with |e|_1<=2}. Suppose on each fixed nonzero-coordinate/sign stratum of an R^3 stock (of dimension m), the log-coordinate set has the following property: for every nonzero e-f, e,f in E_m, every interval of width 2 ln A contains at most M distinct values of (e-f)·z, where A=64*3^2 works uniformly. Here labels on one level can be arbitrarily numerous. The hypothesis concerns a finite fixed family of directions and counts distinct projected levels, not just a number of labels in each band. Common-base stocks satisfy it with
    M <= 1+ floor(2 ln A / ln L)
because each integer linear combination has a fixed offset plus integer multiples of ln L.

An R^3 open sign stratum is handled as follows. Every dominant negative term gives its whole true dominant cell:
- If e=0, comparing with x_j and x_j^2 bounds each z_j from above; this is an axis-aligned 3D box (possibly unbounded).
- If e=k e_i, k=1 or 2, comparison with the other terms on its own axis and the constant gives an interval of z_i (possibly unbounded). Comparing to l e_j, j!=i, l=1,2, gives
      z_j < (k/l) z_i + b_{jl}
  with b_{jl} depending on coefficients, not on stock. For each other axis j retain the minimum of at most two such affine expressions and divide the z_i-interval according to the winner. There are at most four overlapping pieces, with the winner conditions each restricting z_i further to an interval; equality ties of winner lines can lie in both pieces. An absent comparison gives an unbounded side. On each piece the fixed linear map
      (z_i, z_j - (k/l_j) z_i : j != i)
  gives one 3D axis-parallel box (an interval in the first coordinate and one-sided upper thresholds in the others). There are only finitely many such maps independently of the coefficients. The strict dominance inequalities ensure every label in each of these pieces is a true signed-range label. Positive winners are excluded even in a weak zero inequality.

Use the known strong epsilon-net theorem of B. Aronov, E. Ezra and M. Sharir, *Small-Size epsilon-Nets for Axis-Parallel Rectangles and Boxes*, SIAM J. Comput. 39 (2010), 3248-3282, DOI 10.1137/090762968, primary PDF https://www.math.tau.ac.il/~michas/epsrect.pdf: for 3D axis-parallel box ranges on finite points the order is O(R log log(4+R)). A fixed finite family of linear maps of our stock uses a fixed finite family of these nets. On a finite inventory all open/closed coordinate thresholds can be represented by closed boxes by moving thresholds between consecutive distinct coordinate values. Only three box coordinates are used.

For each pair e,f from E_sep, its near-tie band (1) meets <=M parallel level planes. Fix a primitive integer vector v normal to these planes. Choose an integer 3-by-2 rank-two matrix B whose columns span v^perp (such columns exist because v is integral; for separable differences v has at most two nonzero entries and this is elementary). Parameterize a particular plane v·z=h as
    z=z0+B t,   t in R^2.
Basis B is independent of h, while particular z0 may depend on h. For common-base stocks one can take t from an integer lattice after incorporating the common scale ln L into the parameterization, but that is not needed for the more general density argument. The *complete actual quadratic* restricts to
    F(z0+B t) = sum_{e in E_3} c_e exp(e·z0) exp((B^T e)·t).
Group equal projected exponent vectors and discard zero resulting coefficients. Because B is integer, this is an actual fixed-support Laurent polynomial in (exp(t_1),exp(t_2)); multiplying by one positive monomial makes all exponents nonnegative. The exponent support is fixed per B, not per query or plane. For any two distinct projected exponents k,l choose original e,f with k=B^T e, l=B^T f. Then
    (k-l)·t=(e-f)·z - (e-f)·z0.
Widths are not changed. Therefore the finite density bound M on original degree-2 exponent differences implies the same bound for the actual projected support differences, even if projected exponents have higher degree. Use A>=number of projected terms-1 as before (at most 10 terms). The prior planar logarithmic dominant-cell + exact near-tie line proof applies directly to this finite exponent support (no need to require density for *unused* exponents), and gives O(M R' log log(4+M R')) strong nets on the plane at relative threshold 1/R'. It covers all actual strict/closed signs, exact cancellations, and the identically zero restricted polynomial. Basis and exponent palette are fixed, so this is one net per entire level-plane stock serving all original queries.

For each fixed normal v, partition the entire log stock into ALL its disjoint plane level classes, and on each sufficiently large class build the preceding planar strong net. The mass sum across classes is the total original stock size. Only O(1) normal directions occur. For a given F the exact signed trace is the union of its true negative dominant-box pieces and its true trace on each selected near-tie plane (at most O(M) planes). This is an exact union, since every label not dominated satisfies (1), and every included true piece is a subset of the original signed trace; in particular no false positive near a cancellation plane is used for coverage.

Choose a common absolute threshold r=ceil(epsilon n/[C(M+1)]) with a large enough numerical C to absorb the finite number of sign strata, dominant-box pieces, near-tie planes, and coordinate-plane/axis contributions. On whole stock construct all fixed-map 3D box nets at threshold r, and on each plane class of mass n_i>=r its planar net at absolute threshold r. The sums of the latter sizes per direction are bounded by
    O(sum_i M(n_i/r) log log(4+M n_i/r))
    <= O(M(n/r) log log(4+M n/r)).
Total bound O(M^2 R log log(4+M^2 R)); if r=1 the entire original stock is already within this order. Every epsilon-heavy actual sign range must have a true piece of >=r labels, and the selected label lies in that original range. Points on physical coordinate planes, axes or the origin are partitioned by their zero/nonzero pattern. Their true quadratic restrictions have at most 2 variables and the previous all-conic or interval upper under the inherited same-stratum directional-density hypothesis. This establishes the general M-dependent bound; no claim of sharp dependence on variable M is made. For fixed L, M=O_L(1) gives the asserted O_L(R log log(4+R)).

The same 3D proof works for all fixed-degree **separable** polynomial signs sum_i P_i(x_i)+c with a suitable finite exponent palette and directional-density width, irrespective of coefficient signs (cross contributions vanish), on common-base stocks. In dominant cells of a term along axis i one still has an interval of z_i and each other coordinate bounded by a minimum of finitely many affine functions in z_i; partition into finitely many fixed shears. Near-tie planes restrict the actual polynomial to a fixed-support bivariate Laurent polynomial. The theorem's rotated ellipsoid part needs the PSD cross bound; arbitrary indefinite 3D cross-term forms with unbounded coupling are not asserted here.

## 4. Actual 3D Euclidean balls realize every rank rectangle on a fixed power stock

Let Lambda=L^H>8 for a fixed positive integer H. For arbitrary finite planar points (the lower-bound stock to be transferred), replace their two coordinate values by increasing integer ranks p,q, with ties retained. Shift the p ranks by one fixed integer so all p<=0 (they may be chosen <=-D for any prescribed D). For one sufficiently large integer K, embed this entire stock as actual positive 3D points
    X(p,q)=(Lambda^p, Lambda^{p+q-K}, Lambda^{p-q-K})=(x,y,z).
All nonzero coordinates are powers of the original base L. The map is injective on distinct rank pairs because x identifies p and y/x identifies q. K can be made large enough uniformly over the finite stock so its last two coordinates are <=Lambda^{-D} and
    max_stock (y^2+z^2)/x <= T_min /4,   T_min=8 Lambda^{min p}.
This is possible since the left side equals Lambda^{p-2K}(Lambda^{2q}+Lambda^{-2q}) and tends to zero uniformly. No target rectangle is used to choose K.

For a desired rectangle in ranks a<=p<=b and c<=q<=d (nonempty rank intervals suffice), choose
    T=8 Lambda^b, C=T Lambda^a/8,
    U=T Lambda^{K-d}/8, V=T Lambda^{K+c}/8.
Use the complete ordinary Euclidean ball threshold
    F(x,y,z)=x^2+y^2+z^2 -T x + U y + V z + C.
Its center is (T/2,-U/2,-V/2) and squared radius equals
    radius^2 = (T^2+U^2+V^2)/4-C >0,
since T^2/4=16 Lambda^{2b} and C=Lambda^{a+b}<=Lambda^{2b}. There is **no shape/aspect variation**: the quadratic form is the identity.

Divide the actual score by Tx>0:
    F/(Tx) = Lambda^{p-b}/8 + Lambda^{a-p}/8
            + Lambda^{q-d}/8 + Lambda^{c-q}/8 -1
            +(y^2+z^2)/(Tx).
If inside the rectangle, each of the four terms <=1/8 and the extra exact square term <=1/4 by the stock choice of K, giving F/(Tx)<=-1/4. If any coordinate rank is outside, one of four positive terms >=Lambda/8>1, while the remaining terms including the extra square term are nonnegative. Thus F>0. This realizes **strictly and exactly** every rectangle trace on the same embedded stock.

This construction also imposes one fixed physical inner ball. Since p<=0, all T<=8 and C<=T/8. Increase K once more so uniformly over all target rank intervals
    U+V >= 8(T+C+1).
This is possible because T>=T_min>0 and V>=T_min Lambda^{K+min q}/8, while T+C+1 has a fixed upper bound. For any physical point w in the closed Euclidean ball of radius 1/4 about q0=(0,-1,-1), w_y,w_z<=-3/4, |w_x|<=1/4 and |w|^2<= (sqrt(2)+1/4)^2<3. Therefore
    F(w) <= 3+T/4+C-3(U+V)/4 <0.
All query balls contain that **same fixed radius-1/4 Euclidean ball** strictly. This remains true when p shifted farther negative to put the stock in an arbitrarily small positive cube. The common ball need not contain any stock label; indeed a weak piercing point there costs 1, whereas the strong net lower is large.

Now use Theorem 4 of Pach–Tardos, *Tight lower bounds for the size of epsilon-nets*, J. Amer. Math. Soc. 26 (2013), 645-658, DOI 10.1090/S0894-0347-2012-00759-0, primary PDF https://cs.nyu.edu/~pach/publications/EpsilonNetAMS041311.pdf. Their planar rectangle stock has every strong epsilon-net of size Omega(R log log R). The entire actual label/range trace transfer above leaves epsilon and hitting numbers unchanged. The strict real Euclidean balls thus prove the matching 3D lower on the special common-base stocks, even with fixed common inner ball and arbitrarily small bounded stock. The finite control below checks actual squared distances to actual centers/radii, not only normalized surrogate scores.

## 5. Dimension four and above: full logarithm despite the common-base restriction

Pach–Tardos Theorem 2 provides a strong Omega(R log R) lower for upper anchored 4D boxes on positive stocks. Its primary proof explicitly maps a positive planar rectangle [x1,x2] x [y1,y2] to (x1,1/x2,y1,1/y2), and a planar test point (a,b) to the 4D upper box [0,a] x [0,1/a] x [0,b] x [0,1/b]. Thus it is the fixed *upper* orthant orientation, not an assumption about arbitrary orientations.

Replace each of its four coordinate ranks by powers Lambda^p with all ranks <=0 (or <=-D). This preserves every upper orthant trace. Their Lemma 2.3 already uses an exponential rank stretch to transfer orthants to halfspaces; here we then give actual ball realizations with explicit strict margins. For an upper box given by p_i<=b_i, let a_i=Lambda^{-b_i}/8 >0 and use the positive affine score G(x)=sum_{i=1}^4 a_i x_i. Inside, G<=1/2; outside one term >=Lambda/8>1. In d>4 append a fixed power Lambda^{-D} for each extra coordinate and omit them from G. Use the actual Euclidean ball score
    F(x)=||x||^2 + T (G(x)-1),
where T>4d suffices for the stock with every x_i<=1. Its center c=-(T/2)(a_1,...,a_4,0,...,0) and radius^2=||c||^2+T>0. On the true box F<=d-T/2<0, and outside F>0. Thus every upper anchored box trace is exactly a strict Euclidean ball trace on the same common-base actual stock, for any fixed L>1 using a sufficiently spaced fixed Lambda sublattice.

All these balls have one fixed common inner ball as well: about q0=(-1,...,-1) take radius 1/4. Every coordinate of w in it is negative; hence G(w)<=0, while ||w||^2<=(sqrt d+1/4)^2. Taking T>(sqrt d+1/4)^2 in addition to the preceding stock bound gives F(w)<0 simultaneously. The stock ranks can be shifted as far negative as desired without changing the ball or common-core argument's validity, adjusting each a_i naturally.

This proves Omega(R log R) in every fixed d>=4. The matching O_d(R log(2+R)) bound is the ordinary bounded-VC strong epsilon-net theorem for Euclidean balls (or fixed-dimensional ellipsoid signs via quadratic lifting), independent of the stock restriction. In d=1,2 disjoint consecutive groups of power coordinates on a physical line are true ball traces and force Omega(R); interval and planar all-conic results give the matching upper.

## 6. Spherical stocks via one fixed stereographic map

Let m>=1 be the intrinsic sphere dimension and X a common-base stock in R^m. Define
    phi(x)=(2x/(1+s),(s-1)/(1+s)) in S^m subset R^{m+1},   s=||x||^2.
This is a single fixed stereographic embedding (omitting north pole), injective; all its coordinates are rational for rational base stock. Ordinary ambient Euclidean ball traces on S^m are precisely affine halfspace traces restricted to the sphere, because ||z||^2=1. Conversely any nonconstant affine inequality n·z<h or <=h on the sphere is equivalent to an actual ball score by using center -t n and radius^2=1+t^2||n||^2+2t h>0 for sufficiently large t>0. The actual score equals 2t(n·z-h), hence exact trace equivalence. Constant all/none cases are trivial.

On substituting phi and multiplying by its positive denominator, the spherical halfspace n=(u,v) becomes
    (v-h)||x||^2+2u·x-(v+h) <0 or <=0.
Conversely, for any isotropic base quadratic A||x||^2+ell·x+C, set u=ell/2, v=(A-C)/2, h=-(A+C)/2. This gives exactly that base score over the positive denominator; the nonconstant halfspace is represented by a real ambient ball as above. Hence on X and phi(X) the full corresponding signed trace families (ball interior, exterior, halfspaces and degenerate thresholds) are identical up to label bijection. For a base true ball with center c, radius squared rho>0, one can take t=1 directly: A=1, ell=-2c, C=||c||^2-rho, resulting ambient center -n and radius^2=rho+(1-C)^2/4>0. The exact ambient ball score is 2F_base(x)/(1+||x||^2).

Consequently the strong net dimension transition for ambient spherical ball/cap traces on this special stereographic image stock is
    Theta_L(R)                         m<=2;
    Theta_L(R log log(4+R))             m=3;
    Theta_{L,m}(R log(2+R))             m>=4.
The dimension is the intrinsic m, not ambient m+1. This is a genuine sphere stock, though not one whose original ambient coordinates themselves are powers of L. The d=3 or d>=4 lower base constructions can put base stock into an arbitrarily tiny positive cube while retaining the fixed common inner ball, so their spherical image stock lies in an arbitrarily small spherical patch near south pole. Their common core maps to a neighborhood of the fixed phi(q0) contained in all ambient query balls. For an explicit common *spherical* cap radius, the chord identity
    ||phi(x)-phi(q0)||= 2||x-q0||/sqrt((1+||x||^2)(1+||q0||^2))
implies for ||x-q0||>=1/4 a chord distance at least
    (1/2)/sqrt((1+(||q0||+1/4)^2)(1+||q0||^2)).
Indeed substitute ||x||<=||x-q0||+||q0|| in denominator; the resulting function of ||x-q0|| increases since its derivative numerator is 1+||q0||^2+||q0||·||x-q0||>0. For the q0 in sections 4–5, ||q0||<=sqrt m, so this lower is >1/[10(m+1)]. North pole also lies farther than this from phi(q0). Thus the closed sphere chord-cap of radius 1/[10(m+1)] about phi(q0) is inside the image of the common base core and every lifted query, even as all stock points are in a tiny disjoint patch. The lower is for strong nets and not a weak spherical piercing lower.

## 7. Independent exact controls and limits

The accompanying script uses Python Fraction arithmetic only for the actual geometry. It generates independent integer SPD Gram matrices with genuine cross terms, actual translated ellipsoid centers and squared radii, evaluates exact inside/outside and strict/closed physical scores (including boundary zeros), checks the separated dominance tests, verifies every transformed 3D-box piece and every near-tie integer plane, constructs actual Laurent restrictions with all rotated cross terms, and compares every projected score with the full original quadratic value. It includes severe correlated plane grids, multiple bases including small L, and independent PSD Gram bounds.

Separate lower banks build the actual 3D ordinary ball center and squared radius for each entire rectangle family on a common stock, check the normalized strict margins against direct squared distances, verify the fixed common Euclidean inner-ball inequality as well as physical sample offsets, and independently verify the 4D rectangle-dual upper orthant transfer to actual balls. A rational stereographic replay checks exact unit-norm labels and actual ambient ball distance score identity, including direct lifted rectangle/orthant lower masks and fixed common spherical-cap labels. The published PT, AES and VC net theorems are cited mathematical inputs rather than numerically re-proven.

The result gives a sharp special-stock dimensional explanation for C1/C4: extraordinary dynamic range in itself does not force a complete logarithm in 3D. Arbitrary near-lattice perturbations, unrestricted general 3D stocks, arbitrary multidimensional charts that vary per query, simultaneous fixed-radius constraints, or unrelated spherical models are not claimed solved. In particular the lower balls here may have very large varying radii; the common positive-radius core does not imply the radii are prescribed equal.
