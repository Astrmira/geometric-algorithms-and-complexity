# Complete all-threshold strong nets at outer congruent-circle scales

## Result

Fix a noncircular ellipse shape of semiaxes a and b=a/kappa, kappa>1, and consider all its translates and rotations on an arbitrary stock P of n distinct unit-circle labels. Let tau_k(P) be minimum strong point-net size meeting every shape range containing at least k labels, 1<=k<=n. Define normalized size Z=(a²-kappa^-2)/(1-kappa^-2), and R=n/k.

* If Z<=0, every stock has tau_k(P)<=ceil(R).
* If Z>1, every stock has tau_k(P)<=ceil(R)+C_(kappa,a), where C is independent of n and k. An explicit choice is at most 2 ceil(2pi/eta)+3, eta=min(1/kappa,sqrt(Z-1)/(2kappa)).
* In both regimes, all sufficiently large R (with threshold depending only on the fixed a,b) admit actual regular-circle stocks with tau_k>=ceil(R). Hence the worst **complete** strong-net leading coefficient is exactly 1 as R grows, uniformly in integer threshold k (not only k=2). For Z<=0 the bound is exactly ceil(R) once R is sufficiently large.

Both closed and strict range conventions hold. For circular disks kappa=1 the one-run argument directly gives the same ceil(R) law, without the normalized scale notation. No such matching upper is asserted in the middle window 0<Z<=1: prior threshold-two resonances and even-threshold cloud lower show this can differ essentially. This theorem is restricted to one fixed congruent ellipse shape and a circular stock, not the general rotating-aspect or arbitrary planar point problem.

## 1. Arc component count and physical width obstruction

For kappa>1, the degree-two trigonometric circle restriction of the actual ellipse score is nonzero. There are at most four roots counting multiplicity. Thus its closed circle intersection, unless the whole circle or empty, has at most two connected components (proper arcs and isolated tangent points); its strict negative set also has at most two arc components, sharing isolated zero boundaries if needed.

Suppose there are two components with a positive outside-score arc. Lift the four transition roots as r1<=r2<=r3<=r4 in one period with the two intended inside arc half-widths alpha,beta>=0. An isolated zero component in the closed case is a double root of width 0; an excluded double-root boundary between strict arcs may have zero gap. The actual quadratic restriction is a positive multiple of the two cosine factors because its outside score is positive; by the four-root polynomial factorization, its normalized physical scale is still

      Z=sin² t+E,
      E=L[1-(A+B)²/4]+L*kappa²(A-B)²/4,
      L=cos²t+kappa²sin²t, A=cos(alpha), B=cos(beta),

where t is the folded half-distance between the root midpoints. This extends the strict four-distinct-root formula to double roots by the exact polynomial factorization (or directly its continuous physical matrix factors). The two distinct components imply t>0, even when they touch via an excluded strict zero boundary. Thus Z>0 in every such case.

If Z<=0 then a<=1/kappa<1, so the full circle cannot belong to the closed ellipse; a positive-score open arc necessarily exists. It follows that either range intersecting the circle is empty or has just one component (a single point included in the closed convention is fine). In particular all its stock traces are circular intervals.

If Z>1 and there are two components under the preceding positive-region condition, let M=max(alpha,beta). When M<=1/kappa ordinary cosine bounds give

      E <= (17/16) kappa² M².

But Z>1 and sin²t<=1 imply E>=Z-1. Hence

      M >= eta = min(1/kappa,sqrt(Z-1)/(2kappa)).

Indeed if M<eta, the displayed upper gives E<Z-1 (also when the more restrictive threshold is 1/kappa). At least one physical circle-intersection arc has angular length >=2eta. This is a genuine arc statement about the geometry before imposing a point stock; it does not assume a uniform stock or that the wide arc contains many points.

The only additional degeneracy is when the closed ellipse contains the entire circle. In the closed convention all labels are then contained. In the strict convention, if boundary labels are excluded, they all have zero circle score. With no positive region every zero has even multiplicity, so for a noncircle there are at most two excluded circle locations. Any three distinct stock guards therefore meet every such strict heavy range, whenever n>=3. If n<3 simply add all labels, a constant-size contribution. This handles the case where negative components are separated by isolated zeros and the positive-root-product argument would have the wrong sign.

## 2. Long-arc guard lemma without density assumptions

Partition the circle into N=ceil(2pi/eta) equal bins of angular length <=eta, with phase chosen to avoid labels on bin boundaries (or use a fixed half-open convention). In every nonempty bin select its first and last actual stock label in bin order. Let G be these guards, |G|<=2N.

Every circular arc of angular length >=2eta with at least one stock label meets G, for either open or closed endpoint convention. Proof: choose one stock label of this arc. If its component exits the bin of that label before the arc ends, it contains the extreme label of that bin in the exiting direction, including the case when its endpoint is the bin boundary (no label on phase boundary). If the connected arc does not exit that bin in either direction then its length is at most the bin length <=eta, contrary to >=2eta. This covers wrapped arcs by lifting relative to the chosen label; if the arc is the full circle the statement is immediate. The argument never assumes the arc has a positive fraction of the stock; one label suffices.

## 3. Full heavy-range upper

Choose ordinary circular interval net H0 of ceil(n/k) labels, e.g. labels 0,k,2k,... in cyclic order. Consecutive selected labels along the circle have at most k-1 unselected labels between, so every circular run with >=k original labels is hit. For Z<=0 every range stock trace is such a circular run, giving the exact upper.

For Z>1, take H=H0 union G union at most three additional stock labels covering entire-circle containment as discussed. Suppose any range of size >=k misses H. It cannot be a whole-circle-containment case or a single component with >=k labels. If its circle intersection has two components, by section 1 at least one is a long arc of width >=2eta. If this long arc contains a stock label, section 2 supplies a guard of G in it, contradiction. If it contains no stock label, then all included stock labels of this range belong to the other single connected component, forming one circular run of size >=k, which H0 hits. Contradiction in every case. The final size bound is

      |H| <= ceil(n/k)+ 2 ceil(2pi/eta)+3.

The proof concerns all heavy ranges, including those whose two inside arcs have extremely unequal point counts or one contains no point at all. It is not derived from pair-trace vertex covers or a fixed-point-density assumption.

## 4. Actual matching lower on regular stocks for large R, every k

For n equally spaced unit-circle labels and any k, put d=pi(k-1)/n as the angular half-span of a chosen cyclically consecutive k-label block. If k=1 use d=0. For all sufficiently large R=n/k, d<=pi/R is as small as desired in terms of the fixed a,b. In the radial/tangential coordinates around the arc midpoint put x0=cos d,y0=sin d and choose the ellipse major axis tangential, center radially

      c = x0+b sqrt(1-y0²/a²).

For d small enough that y0<a and c>1 (automatic as d tends to zero with fixed b>0), the block's endpoint(s) have actual physical score zero. For any point on the circle its score as a function of radial coordinate x is

      F(x)=(x-c)²/b²+(1-x²)/a²-1.

This is strictly decreasing for all x<=1 because c>1 and 1-b²/a²>=0. Every intermediate block label has radial coordinate >=x0 and every outside label has x<x0 (since R is large and the chosen consecutive arc is short). Thus all outside labels have strict positive scores and all intermediate labels have negative scores except possibly the endpoints. Move c a sufficiently tiny amount inward, preserving c>1 and the finite outside strict signs while making the endpoints negative. Now the same actual axes contain exactly the desired k consecutive labels, strictly. Rotation by angular step realizes every cyclic k-block with this fixed common shape. If k=1 the tangent case uses the same inward shift and excludes every other stock label.

To meet every k-consecutive block, a net must leave no cyclic gap with >=k omitted labels. Hence n<=k|H|, forcing |H|>=ceil(n/k). This gives the lower bound for the full range family by actual realized blocks. Since the signs are strict, rational Cartesian circle stock may be obtained by perturbing a regular stock's labels while retaining all chosen ellipses and their signs. The condition that R be sufficiently large can be chosen uniformly over the integer k,n: for example d<=min(a/2,sqrt(b)/2,pi/4) ensures y0<a/2 and c>1 by elementary cosine bounds. Consequently for each fixed shape the worst leading coefficient is 1 throughout both outer scale regimes for all threshold sequences R tending to infinity.

## 5. Controls

The companion exact replay validates the actual common-shape consecutive-block construction at several fixed axes, for k ranging from 1 to 11 (rotating each representative gives every cyclic block). It uses true physical radial/tangential scores with rigorously outward rounded rational trigonometric intervals and checks inward shifts preserve c>1 and all strict score signs. Separately, arbitrary highly nonuniform rational angular stocks are partitioned into shifted bins; every tested nonempty sufficiently long closed/open arc is checked to contain a selected first/last guard, not merely to overlap a bin. A further family checks the analytic forced-width inequality directly on exact normalized scales of actual four-root ellipse constructors whenever Z>1. These controls verify the mechanisms while the full theorem applies to every point distribution and every integer threshold.
