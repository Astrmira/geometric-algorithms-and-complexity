# One spherical stock with sharp simultaneous metric-palette spectrum

Fix d>=2. Put

    D=d(d+3)/2, L0=floor((d+1)/2), K=floor((D-1)/2).

For every sufficiently large N and every eta>0, a single stock of N rational spherical points can be chosen with the following simultaneous properties:

- One fixed SPD shape Q_* with ||Q_*-I||_op<eta realizes, by varying centers and radii, **every nonempty subset of size k<=L0** on that stock. That same Q_* works for all these sizes, not merely one palette per size.
- For each L0<k<=K, every k-subset is strictly realizable by some SPD ellipsoid with form within eta of I, but the minimum number of shapes needed to cover all those k-subsets is Theta_{d,k}(N^k), even allowing arbitrary SPD forms for the palette lower bound. The same stock works for every k in this upper range. At maximal K for d>=3 one may additionally impose the companion pairwise-disjoint shape-space condition, giving the stronger designated cap one.
- For every k>=K+1 with N>=k+D, no spherical stock of N distinct sites can realize all k-subsets by arbitrary ellipsoids, by the sharp Radon upper. This is a large-stock obstruction (in particular for each fixed k>K as N grows), not a claim for k near N outside that condition.

Thus for the special common stock the fixed-k shape-palette spectrum is one in its low range and grows as the full binomial order in each feasible upper range before all-subset feasibility eventually fails. For example d=3 gives one metric covering all pairs and singletons, but Theta(N^3) and Theta(N^4) shape requirements on the same stock for triples and four-sets. d=4 gives low range k<=2 and high k=3,...,6. The low statement is about this constructed stock, not a universal one-metric theorem for every spherical point set. All site coordinates and near-I witnesses can have O_{d,eta}(log N) bits for fixed d and fixed rational eta>0.

We use the companion spherical Chebyshev trace theorem and sunflower palette theorem. The genuinely new step below is the single fixed shape for the entire low range, including the odd-dimensional borderline not covered by the affine space alone.

## 1. Low range with twice the selected number at most d

Let F be the dimension-D spherical quadratic numerator space and L the dimension d+1 subspace of affine-linear restrictions along the stereographic base-five rational curve. The companion proofs supply a common small interval (0,t0) in which each has a complete ordered Chebyshev basis, after row-echelon lowest-exponent Vandermonde Wronskians (and elementary Rolle induction). When 2k<=d, use the first 2k+1 basis functions of L to impose double zeros at k selected parameters. There is a nonzero rational solution, with those double roots and no others by the zero-count bound. Orient it positive between and outside the roots, and subtract a small rational constant below the minimum of its positive values on outsiders. Because dividing by the positive stereographic denominator preserves signs/zeros, this gives an affine g(x) with strictly negative values at the target and strictly positive values at every other site of the finite stock. On the unit sphere the power

    ||x||^2-1 + g(x)

has exactly that trace, with fixed identity form and positive squared radius (there is a strict hit). Thus for even d, L0=d/2 and one Q_*=I covers all required low sizes at once. For odd d these constructions also give the affine-only strictly separating functions for all sizes below the borderline.

## 2. Odd dimension: one fixed quadratic shape reaches k=(d+1)/2

Suppose d is odd, put k0=(d+1)/2, so dim L=2k0. Choose once and for all any rational spherical quadratic restriction q outside L, for instance the restriction of x_1^2. The subspace J=L+span(q) has dimension d+2=2k0+1. Its polynomial numerator space has its own ordered Chebyshev basis on a sufficiently small positive interval by the same lowest-exponent Vandermonde and Rolle proof for any independent polynomial subspace. Shrink the common t0 to accommodate J as well as F,L. All statements about the previously chosen spaces continue to hold on this smaller interval.

For any ordered k0 distinct parameters 0<t_1<...<t_k0<t0, impose double roots on

    f=q+l,       l in L.

The 2k0 conditions determine l uniquely: the Hermite evaluation matrix of L is square and nonsingular because its Chebyshev zero bound is 2k0-1. The solution is rational at rational parameters. The function f is nonzero, since q is outside L, and belongs to J. Its J zero bound equals 2k0, so it has precisely the selected double roots and no others in the whole interval. Its sign is constant off those roots.

Crucially the sign can be selected *once for all root tuples*, not separately at each target. In fixed coordinates of L the unique solution l(t_1,...,t_k0) depends continuously on the ordered tuple, by nonsingularity and continuity of the Hermite matrix. Evaluating the resulting f at the interior parameter t_1/2 (strictly before every root) gives a continuous nonzero real function on the connected open simplex 0<t_1<...<t_k0<t0. Its sign is therefore constant. Because all roots are even, this is the sign everywhere else in the interval for that tuple. Replace the initially chosen q by -q, and correspondingly its unique affine corrections by -l, if needed. From now on the single fixed q has the property that *every* such uniquely interpolated f=q+l is strictly positive away from the selected roots.

Take one fixed rational epsilon>0 small enough that Q_*=I+epsilon A_q is SPD and at operator distance <eta from I, where A_q is the symmetric quadratic matrix of the chosen fixed representative q. This is independent of the target and indeed of the eventual finite stock. For any k0-subset of the stock, solve its unique l and choose positive rational delta below the minimum of f on all outsiders (any positive delta if none). The power

    ||x||^2-1 + epsilon (q(x)+l(x)-delta)

strictly realizes the target, has exactly that fixed Q_* and a positive squared radius by strict inclusion. The adjustment l-delta is affine so it cannot change Q_*. The coefficient orientation and epsilon are not chosen anew per target.

For any smaller k, section 1 gives a strictly separating affine function g on the stock. Choose sufficiently large positive rational M so that q(x)+M g(x) has the same strict signs as g(x) at every stock point (finite minimum nonzero affine clearance and finite bound on |q|). Then

    ||x||^2-1 + epsilon (q(x)+M g(x))

realizes that smaller target with the SAME Q_*. Thus the fixed shape for the borderline also covers every lower size simultaneously. If a target is the whole finite stock the same argument works with any choice yielding strictly negative powers there.

All coefficients of q and epsilon are fixed rational constants once d,eta and the common interval are fixed. At polynomial-bit rational stock parameters, the fixed-size Hermite linear solutions have O_{d,eta}(log N) bits, and the finite outsider minima for delta and affine margin for M are rational of that bit size. One can take integer M larger than the ratio of the fixed finite |q| bound to the nonzero affine margin, so bit size remains as claimed. Completing the square for the fixed rational SPD Q_* preserves rational coefficient bit order.

## 3. Simultaneous high-range shape lower bounds on that same curve stock

Now fix the one common interval shrunk above and choose n core parameters inside a compact rational subinterval. For every high k with L0<k<=K, the inequality 2k>d+1 holds; apply the companion sunflower-palette proof's generic rank conditions to every abstract R-sunflower of core k-sets (R=dim(F/L)+1 fixed in terms of d). For each such condition its joint Hermite/quotient matrix has a nonzero maximal minor polynomial by the preceding petal-avoidance argument in any sufficiently small common interval. Multiply one chosen nonzero minor for every sunflower over **all** these finitely many k, and the core distinctness product. If desired also multiply the nonzero pairwise minors for the maximal-K pairwise-disjoint condition when d>=3. The product is nonzero and its degree polynomial in n at fixed d since k,R are bounded constants. A rational grid of polynomial cardinality in the compact interval therefore provides one choice of distinct core parameters with all these conditions simultaneously. In particular the earlier shrinking for the low fixed-q interpolation imposes no obstacle.

Choose one common inverse-polynomial positive guard spacing epsilon_g smaller than all interval and core gap clearances and smaller than the quantitative inverse-matrix/residual bounds of the sunflower proof for every high k (and optional maximal-K pair condition). This is possible with O_d(log n) bits because fixed finitely many polynomial bounds can be dominated by one polynomial. Add both adjacent guards for every core. All resulting 3n parameters still lie in the common smaller interval. For arbitrary N add up to two extra generic rational parameters in that interval; these cannot break any previously proved designated core shape-cap obstruction. The high spectrum proofs survive since every core-only trace excludes all its guards. The low fixed-Q property from sections 1–2 works for every finite rational parameter stock in the common interval, so in particular it works for this exact same generic guarded stock including every guard and extra parameter.

The original full F Chebyshev interpolation gives all k<=K traces actual near-I witnesses; the high palette lower/upper from sunflower is Theta(N^k) for every high k. The universal large-stock Radon obstruction gives the final range. All rational construction and witness coefficient bit bounds remain O_{d,eta}(log N) for fixed d (only finitely many k and constant-dimensional polynomial systems).

## 4. Independent controls

A companion fixed-low replay checks the borderline odd-dimensional interpolation on rational spherical banks in dimensions d=3 and d=5, using one fixed quadratic coefficient and one globally chosen sign, independently solving each affine Hermite correction and verifying all strict actual powers against all stock points. It then checks every smaller target via affine domination by the very same fixed Q. The even-dimensional control uses the same fixed identity shape for all low targets. In dimension three the replay additionally uses the literal quantitatively certified 18-site maximal-K guarded stock from the companion rank/guard control, so both the low one-shape property and the high core-shape exclusion apply to one explicit physical bank. The generic simultaneous all-high-k stock is established by the polynomial proof above rather than extrapolation of finite samples. This theorem does not claim the exact high-range constant or extend to arbitrary spherical input stocks.
