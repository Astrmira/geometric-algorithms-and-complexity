# Lacunary-coordinate stocked bands: linear nets for all planar conics; separable-polynomial and general-degree extensions

## The geometric stock condition and main results

Take a finite planar stock of n labels. After translating the horizontal origin, suppose its positive horizontal coordinate levels satisfy

    rho_1>rho_2>...>rho_m>0,  rho_i/rho_(i+1)>=L.

Each level may hold arbitrarily many labels, and ordinates y may repeat arbitrarily across levels. The labels are actual supplied points, not an assumed graph of a function. Let Y be its finite set of distinct ordinate levels. The required sufficiently large ratio L depends on Y via a finite Vandermonde separation constant, and on fixed degrees below, but **not** on the individual query coefficients. It may be extremely large. This is a genuine additional hypothesis, stronger than merely an unbalanced dyadic comb or unbounded bit precision. The same conclusions hold for two such signed lacunary sequences on opposite sides of one origin and any labels at the origin's vertical fiber.

1. For arbitrary coefficients of **every planar quadratic sublevel** (conic), including all ordinary rotated and axis-parallel ellipses of arbitrary shape/size/translation and both strict/closed conventions, there is a strong epsilon-net of size O(R), R=n/k. This is uniform in the actual coefficient/coordinate magnitudes once the stock meets the separation hypothesis, with absolute constants. In particular highly unbalanced deep coordinate stocks of this kind are an explicit linear-net subclass of the original C4 zero-margin affine law, even though their weighted dyadic mass depth D from the preceding theorem can be Theta(R).
2. For arbitrary fixed-degree separable form P(x)+Q(y), with all coefficients free, the strong bound is O_deg(R) on sufficiently lacunary x layers. The degree factors do not depend on precision.
3. For arbitrary fixed-degree bivariate polynomial sublevel (mixed terms allowed), there is a strong net O_deg(R log(2+log(2+R))) on the same type of stock. All actual strict and closed traces decompose into a bounded number of physical stock axis-aligned rectangle pieces plus univariate fiber intervals. Degree two is improved to linear by its more special piece types.

The linear order is sharp as a worst-stock bound even for ordinary ellipses: use many lacunary levels with equal k-label vertical clusters, and one sufficiently narrow translated ellipse around each. All clusters are disjoint traces. This does not imply linearity for all physical combs or all original stocks; lower constructions outside the ratio hypothesis remain possible.

## 1. Finite ordinate separation, valid for repeated levels

Fix degree e>=1. When there are at least e+1 distinct ordinate levels, let C>=1 bound the absolute monomials |y|^j, 0<=j<=e, on them. Choose eta in (0,1) small enough that for any nonzero univariate polynomial Q of degree <=e with coefficient L1 norm M,

    |Q(y)|<= C M at every level,
    fewer than or equal to deg(Q) distinct levels have |Q(y)|<eta M.

This uniform eta exists: for each degree t=0,...,e and each t+1 distinct ordinate levels, the evaluation map on coefficient vector is invertible (Vandermonde determinant). Its inverse has finite norm, so some one value is bounded below by a positive multiple of the coefficient norm. Take the minimum over the finite tuple arrays and decrease it, using L1 norm. Constants include a common C for convenience. If there are fewer than e+1 distinct y levels, one can directly use at most e horizontal fibers, each polynomial restricted to it is univariate, had no need for spectral separation.

For a concrete rational bound if all y share denominator D0, dimension r=t+1, the absolute Vandermonde determinant is at least D0^(-r(r-1)/2) and operator norm at most r C if C also bounds row norms. The least singular value is therefore at least this determinant divided by (rC)^(r-1). Passing between L1 and L2 coefficients and max coordinate of values gives some evaluation >=M/[r D0^(r(r-1)/2)(rC)^(r-1)]. Half the minimum over t suffices. The replay uses the conservative formula at maximum degree e; with C>=1,D0>=1 it also bounds all smaller degrees. The exceptional levels can be arbitrarily populated with repeated y labels; we will treat them as entire horizontal fibers, not pretend their total number of labels is small.

## 2. Warm-up: all axis-parallel ellipse traces decompose into at most eight simple true pieces

Normalize by the positive coefficient of y²; every axis-parallel ellipse has ordinary test

    a rho²+c rho+Q(y) <= 0,  a>0, Q(y)=y²+d y+e0,

or strict less-than. Set M=1+|d|+|e0|. For every positive horizontal layer put W=max(a rho²,|c|rho). As rho grows W grows by at least the same factor as rho itself. Choose L>max(4,16 C/eta), with margin, e.g. L>=64C/eta. Then:

* Tail layers: W<=eta M/4. Both x terms sum in absolute value <=eta M/2. Outside the at most two whole exceptional ordinate levels |Q(y)|<eta M, the true sign is exactly the sign of Q(y), strictly. These positive-x tail layers form one prefix in increasing rho. The negative Q interval after deleting the exceptional y levels splits into at most three ordinary y intervals on the finite level set. This gives at most three truly included three-sided rectangles (x-prefix times y-interval), with no false positive.
* Transition band eta M/4 < W < 4 C M has at most one distinct x layer by the prescribed lacunarity.
* Head layers W>=4 C M. If c>=0, the x polynomial is positive and dominates, so no hits. If c<0, possible cancellation ratio a rho/|c| in [1/2,2] occupies at most one distinct x layer. Else the larger x monomial dominates the other by a factor >2. The x polynomial has magnitude >=W/2>=2CM, so the whole layer is inside iff the dominating term is negative, that is c<0 and a rho/|c|<1/2. Such negative-head x levels form a consecutive interval (head lower threshold on rho, negative-monomial upper threshold). This contribution is an ordinary x interval with no y restriction. All other nonexceptional head layers are truly missed.

Each of the at most two exceptional x layers (one transition and one possible head cancellation) has the exact actual ellipse trace on that vertical fiber, an interval in y. On each of the at most two exceptional ordinate levels take its exact actual horizontal fiber trace (an interval in x), including any true tail hits that were removed above. All pieces are subsets of the original actual trace; they may overlap but their union is exactly that trace. Overall at most one head interval, three tail three-sided rectangles, two vertical fiber intervals and two horizontal fiber intervals suffice. Ties are confined to these exact fiber tests; outside exceptions the classification is strict, so both closed/open conventions are handled without approximation.

## 3. Why the pieces yield linear strong nets, even with whole exceptional coordinate levels

For an absolute threshold k0 on a finite stock, ordinary intervals in x order have a linear strong net by taking every k0-th label in sorted order (break repeated-coordinate ties arbitrarily; a coordinate interval contains all tied labels). The same works for y intervals. For a vertical fiber family take a univariate y interval net separately in each fiber of size >=k0; sum of the sizes is at most O(n/k0), as fibers partition labels. Likewise horizontal fibers.

A three-sided rectangle is an interval in one coordinate times a halfline in the other. For x-prefix and y-interval, partition sorted y ranks into consecutive blocks of size floor(k0/3), take a smallest-x label per block. If a rectangle is k0-heavy, at most two partial boundary blocks can contain fewer than k0 hits between them; some fully included y-block contains an actual x-prefix hit. Its minimal x is then also a hit. For x-suffix take a largest x per block; analogously swap x,y for the other orientation. If k0<3 simply select all labels.

We will also need **punctured** three-sided rectangles formed by removing any s whole y coordinate levels, for fixed s, with any number of labels on those levels. These still have O_s(n/k0) strong nets. Indeed:
* For an x-interval times a y-prefix/suffix cut, partition by x ranks as above. From each block choose a representative of each of the s+1 lowest and highest *distinct* ordinate levels (or all levels if fewer). If a fully included x block contains a permissible hit after <=s deletions, in its required extreme-y direction at least one chosen level survives and qualifies: either the hit's own level was chosen, or at least s+1 chosen distinct levels are at least as extreme.
* For a y-interval times an x-prefix/suffix cut, partition by y ranks. In each block compute the minimal (maximal) x within each of its distinct y levels; retain the realizing labels for the s+1 levels with smallest minima (largest maxima). If a fully included y block contains a true hit at an undeleted level, its min/max qualifies, so either that level is retained or s+1 equally good/better distinct levels are retained, one surviving deletions.

This proof does not bound labels per deleted level. The two partly covered interval blocks again cannot contain all k0 actual hits. The number selected is at most a dimension-free constant times (s+1)n/k0, with analogous full-y halfline inclusive endpoints. It applies to both strict and closed interval conventions because the included labels are contiguous in sorted order.

For the axis-parallel ellipse decomposition choose k0=ceil(k/8), use the union of the simple nets. At least one of the <=8 true pieces of any k-heavy original ellipse is k0-heavy, so the resulting selected label lies in a true piece, hence true ellipse. This proves the linear bound for all axis-parallel ellipses on the indicated stock, even with repeated x and y layers, with no false-positive repair cycle required.

## 4. General fixed-degree polynomial threshold decomposition

Now consider any mixed polynomial

    F(rho,y)=sum_(j=0..d) rho^j Q_j(y)

of fixed horizontal degree <=d and ordinate degree <=e in every term. Let J be the nonzero coefficients Q_j, with L1 norms M_j. If J empty the inequality is constant and trivial. For every Q_j take its exceptional y levels as in section 1; their union E has size at most (d+1)e distinct levels. On regular y all nonzero terms have magnitude between eta M_j rho^j and C M_j rho^j.

Put W_j=M_j rho^j, A=2d C/eta for d>=1 (increase harmlessly if only one term). Choose the stock lacunarity ratio L>A² as well as the preceding transition scale requirements, e.g. L>=100(d+1)²(C/eta)². A layer is regular-dominant if one W_j>A W_l for all other l in J. For each distinct pair j,l the ratio W_j/W_l is a nonconstant positive monomial in rho, so the comparability band [1/A,A] occupies at most one horizontal level by lacunarity. Every non-dominant layer contains one such pair; there are at most binom(d+1,2) exceptional x layers total. On a regular-dominant layer and regular y, the actual chosen term magnitude >=eta W_j strictly dominates the sum of all others, bounded by d C W_j/A=eta W_j/2. Thus its sign exactly decides the original F.

For a fixed winning j the region W_j>A W_l for all l is an interval in log rho (intersection of linear halfline tests) and hence a contiguous physical x interval. On that region the sign test Q_j(y)<0 is a union of at most e+1 intervals, with finitely many exceptional y levels deleted. Splitting these intervals at the exceptional ordinates gives a fixed number of ordinary rectangles, all genuinely included in F. On each exceptional x layer take the actual univariate y-polynomial sublevel, split into at most e+1 ordinary intervals. On each exceptional y level take the actual x-polynomial sublevel, split into at most d+1 intervals. Include these true fiber pieces. Because every nonexceptional point was classified correctly and every exceptional one has its actual fiber classification, we have decomposed the exact actual trace into O_(d,e)(1) true rectangles and fiber intervals, independent of stock size, coefficients and precision. A polynomial identically zero on a fiber is all/none according to the convention; otherwise at most its degree many roots give the stated interval/run bound. Cases x=0 are a single additional vertical fiber.

The standard strong-net upper for planar axis-aligned rectangles is O(R log(2+log(2+R))) (Aronov, Ezra and Sharir, *Small-Size Epsilon-Nets for Axis-Parallel Rectangles and Boxes*, SIAM J. Comput. 39 (2010), DOI https://doi.org/10.1137/090762968). At threshold a fixed fraction of k it therefore hits one true piece of any heavy mixed-polynomial range. Fiber intervals have the same or better bound. This proves item 3 for arbitrary fixed degrees, using only the explicit stock condition.

## 5. Sharper consequence for ANY quadratic in x,y, including rotation and nonconvex signs

If the total polynomial degree is at most two, then

    Q_2 is constant,
    Q_1 is affine-linear in y,
    Q_0 has degree <=2.

Apply the same mixed-term decomposition. When Q_2 dominates its sign is constant, so its piece is either empty or a full x interval with possibly deleted exceptional ordinates; this is a special punctured three-sided rectangle. When Q_1 dominates, its negative sign is a y-halfline (or all/none), so the piece is an x interval times that halfline, with the same at most three whole exceptional ordinate levels removed. When Q_0 dominates, its x region must be a **prefix**, not arbitrary interval: W_0=M_0 is constant and every other W_j, j>=1, increases with positive rho. Thus its negative intervals in y (degree at most two) each give an x-prefix times a y-interval, with those exceptional levels removed. These are exactly the punctured three-sided types from section 3. Use their net without splitting at the deleted levels.

Here the exception union can be bounded by sum of degrees <=3 (take the Vandermonde constant simultaneously for smaller degrees), and at most three x-comparability layers. Each exceptional vertical and horizontal fiber has its true univariate quadratic intervals (or whole/empty). Thus every actual quadratic sublevel is a bounded union of true punctured three-sided ranges plus actual fiber intervals. A union of their appropriate linear nets at constant fraction of k gives **O(R)**. No requirement of positivity or convexity of the quadratic was needed. In particular any actual rotated ellipse (arbitrary positive-definite quadratic part, all sizes/shapes/orientations) is covered. The shape law from the user's C4 is a special subfamily.

This improvement is why the full mixed-polynomial rectangle upper of section 4 is not the final bound for conics. In unrestricted higher degrees a dominating intermediate monomial may yield both a bounded x interval and a bounded y interval, so general rectangles rather than just three-sided pieces are needed by this decomposition.

## 6. Separable higher-degree improvement

For F=P(rho)+Q(y) of fixed degrees, move the constant coefficient of P into Q. Suppose both remaining polynomials nonzero, with all x monomials positive degree. Let M be Q's coefficient norm, W=max of absolute x monomial magnitudes. Tail W<=eta M/(2d) gives |P|<=eta M/2, so at regular y the sign is that of Q(y). This is a **prefix** in rho, since every remaining monomial magnitude grows with rho; its Q-negative y intervals are punctured three-sided pieces (or split the finitely many exceptional levels away). There is at most one whole x transition layer eta M/(2d)<W<4CM by the same lacunarity condition.

In the head W>=4CM, outside the finitely many monomial near-tie levels, the leading absolute x monomial alone determines the sign for *every* ordinate: require it greater than 2d times each other monomial, giving |P|>=W/2>CM. Each negative dominating monomial's region is an x interval (its factor dominance and head threshold are monotone ratio constraints). Thus all head contributions are full x intervals. Near-tie/comparability layers number at most binom(d,2); together with the one transition use their actual vertical-fiber Q sublevels. The at most e exceptional y levels use their actual horizontal-fiber P sublevels. All these univariate true pieces admit linear nets. If P or Q vanishes identically, the query is simply a univariate sign test in the other coordinate and has a linear interval-union net directly. This gives O_deg(R) even for higher-degree separable polynomials.

## 7. Signed layers and limitations

For x layers on both sides of a common anchor x0, rewrite the polynomial in rho=x-x0 and treat positive and negative parts separately (reflect rho on the negative side); adding a constant shift preserves fixed degrees. The same ordinate separation hypothesis can be used for both. Anchor x=x0 is just a vertical univariate fiber. Any k-heavy actual query has at least k/3 actual hits in one piece; choose corresponding nets at that absolute threshold and sum costs. Hence the stated signed extension holds. Repeated layer weights and repeated ordinates are explicitly handled by true fiber intervals or punctured three-sided nets.

The condition is **not** that the stock has many dyadic singleton branches or merely large bit-length, but that its successive occupied positive x layer ratios exceed a uniform finite bound built from the actual distinct ordinate levels. It is easy to make actual extreme-comb stocks fulfilling it by choosing the horizontal ratios after their finite ordinate values are fixed, which is independent of all ellipse queries. Conversely tightly clustered ordinate levels can make eta tiny, and an arbitrary unbalanced physical comb need not satisfy it. Together with the previous balanced-dyadic mass-depth theorem this gives two complementary precise classes of zero-margin C4 geometry; it does not yet settle the unrestricted original affine law.

## 8. Independent exact controls

The replay builds actual rational positive horizontal layers across enormous coefficient separation, deliberately with repeated ordinate levels and many labels per layer. For each actual axis-parallel ellipse it independently evaluates the true positive squared-axis distance and the transformed polynomial identity, verifies the complete exact trace union of at most eight specified pieces (including actual boundary conventions and whole-fiber exceptions), and checks actual heavy net incidences. Fixed-degree mixed-sign banks independently validate dominance intervals, exceptional layer counts, exact true rectangle/fiber decomposition. Separate repeated-coordinate stocks enumerate many heavy punctured three-sided tests and verify the distinct-ordinate extreme-label selection. Actual rotated ellipses use rational unit orthogonal frames and independently verified true quadratic scores, together with general indefinite conics, showing the sharpened linear piece types and actual net controls. These are finite exact rational tests of geometrical decompositions, not numeric coefficient approximations.
