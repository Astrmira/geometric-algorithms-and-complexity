# Circular weak nets: the high-aspect leading coefficient 2 already when kappa/R tends to infinity

## 1. Statement and comparison

Let R→infinity, and let the exact aspect kappa vary with R so that kappa/R→infinity. There are rational n-point stocks on the unit circle, n=floor(2R), and finite **truly congruent** ellipse families with semimajor 2, semiminor b=2/kappa, for which every weak 1/R-net has size (2-o(1))R. The selected ellipses are actual thin chord-containing ellipses. Their traces need not be exactly the two chord endpoints: it is enough that each contains those two distinct points and hence is globally heavy. This is crucial for the improved aspect scale.

Combining the previous circular weak upper (../c4_circle_tangential_radial_fence) gives the two asymptotically sharp leading regimes:
    kappa log(2+kappa)=o(R)       => worst weak leading 1;
    kappa/R→infinity            => worst weak leading 2.
The intermediate transition remains open. The companion deterministic high-aspect exact n-1 result when kappa>=C R^36 is stronger in its exact finite hitting value but requires much larger aspect. Here we obtain the sharp leading asymptotic much earlier using a jittered-circle matching argument with LONG chord filtering, not generic exact concurrence alone.

Quantitatively, put delta0=max(2/kappa,n^(-2)), Delta=4 delta0, x=n Delta. For all large n along x→0, our lower is
    n - O(n x^(1/4)+1)
with absolute constants, already for the finite congruent test family. The usual n-1 stock-point upper when n/R∈(1,2] gives the asserted asymptotic.

## 2. Randomly jittered separated circular stock, nearest-anchor removal, deterministic degree

Use equally spaced angular anchors alpha_i=2 pi i/n, i=1,...,n, and choose independent theta_i uniformly in the disjoint circular windows of halfwidth pi/(4n) about alpha_i. Let p_i=(cos theta_i,sin theta_i). Every two actual site angles have cyclic separation at least c/n, between consecutive anchors (absolute c>0). Each window's uniform density is O(n), and because the windows are disjoint their density sum is O(n) pointwise on the circle.

For a fixed ambient point z, designate i0(z) to be the anchor with circular angle closest to arg(z) (if z=0 choose any fixed anchor). This depends on the fixed z and the deterministic anchors, not on the random stock. Every other label i has cyclic index distance k_i>=1 from i0. For every allowed jitter of p_i,
    |z-p_i| >= c k_i/n.                                  (1)
Indeed if |z| is outside [1/2,3/2] then all distances are >=1/2, which is enough. Otherwise the angular difference beta_i between arg(z) and theta_i is at least 2pi k_i/n - pi/n - pi/(4n) >= (3pi/4) k_i/n. Apply |z-p|²=(|z|-1)²+2|z|(1-cos beta) and sin(beta/2)>=beta/pi for 0<=beta<=pi. Also, writing h=||z|-1| when |z|∈[1/2,3/2], that same formula gives the stronger |z-p_i|>=c(h+k_i/n). There are at most two labels at each cyclic index distance.

For a fixed p_i, the unoriented line direction joining it to a varying unit-circle point p(theta) rotates at half the angular rate of theta (explicitly it is the tangent line at the midpoint angle of the two endpoints, modulo pi). Thus the set of theta with that chord line at perpendicular distance <=Delta from z has total angular length at most C min(1,Delta/|z-p_i|), formed by at most two intervals in linear angle coordinates. This follows from the distance |z-p_i||sin(angle of line versus z-p_i)|. By the deterministic c/n separation of actual sites, the number of such j is at most
    C(1+n Delta/|z-p_i|).                               (2)
We remove edges incident to i0, because an arbitrary weak point is allowed to behave like that one stock vertex; these are the only incident edges that will be freely charged to that endpoint.

## 3. Why filtering to long chords removes the harmonic logarithm

Take 0<eta<=1/10 eventually tending to zero, and call an edge long if the cyclic minor angular separation of its two endpoints is at least eta. Fix z as above and consider the random graph of long chord lines of distance <=Delta from z, after removing the designated vertex i0.

### 3a. Expected edge count O(n² Delta / eta), uniformly in z

For independent endpoint angles theta,theta', write phi=(theta+theta')/2 and d=(theta-theta')/2 using lifts to [0,2pi). Their unoriented chord line satisfies exactly
    (cos phi,sin phi)·p = cos d.
The distance from z is |(cos phi,sin phi)·z - cos d|. A long edge has |d| in [eta/2, pi-eta/2], so |sin d|>=sin(eta/2)>=eta/pi. For each fixed phi, on either of the two monotonic sign intervals of d, the distance condition therefore restricts d to length <=2pi Delta/eta. The total allowed (theta,theta') area is at most C Delta/eta, since the coordinate Jacobian is 2 and phi spans a bounded interval. The joint density SUM over distinct ordered independent window endpoint pairs is pointwise O(n²) by disjointness of the windows. Thus, even before removing i0,
    mu=expected number of long edges whose line passes within Delta of z <= C n² Delta/eta.      (3)
This estimate differs from summing reciprocal distances to sites, which loses log n on near-circle z. The long-edge filter and the midpoint/half-angle coordinate remove that loss.

### 3b. Deterministic high-degree near-vertex edges total O(n² Delta log(2/eta))

Assume x=n Delta→0, set eta=sqrt(x) (eventually <=1/10), and note Delta>=4/n² from its definition. Set K0=ceil(n² Delta). For i with cyclic index distance k_i>K0, (1) implies |z-p_i|>=c n Delta. The degree bound (2) is then O(1), with absolute constant. To control near labels k_i<=K0 we use the long-chord angle, not the unfiltered harmonic sum.

If |z| is outside [1/2,3/2], all degrees are already O(1) as n Delta→0, so the near labels contribute O(K0)=O(n² Delta). Otherwise write h=||z|-1| and beta_i the minor angular difference between theta_i and arg(z). A near label has beta_i<= C(K0+1)/n <= C n Delta = C x (upper bound follows from closest-anchor angular distance and jitter window width, using Delta>=4/n²). Suppose it has at least one counted long edge joining p_i to p_j, with unit chord direction v. Then
    |p_i·v| = sin(separation(p_i,p_j)/2) >= eta/pi.
Decompose z-p_i into parallel component t v and perpendicular part w of length <=Delta. The displayed inequality gives
    |p_i·(z-p_i)| >= |t| eta/pi - Delta,
    eta |z-p_i| <= C (|p_i·(z-p_i)|+Delta).
But |p_i·(z-p_i)|=||z|cos beta_i -1|<=h+C beta_i², and |z-p_i|>=c beta_i from (1)'s geometry. Therefore
    eta beta_i <= C(h+beta_i²+Delta).
Since beta_i<=C x and x/eta→0, for sufficiently large n the beta_i² term can be absorbed, proving
    beta_i <= C(h+Delta)/eta.
Combining the lower angular bound beta_i>=c k_i/n, only near labels with k_i<=K'<=min(K0,C n(h+Delta)/eta) can have long edges. For every such i use (2) and the stronger denominator |z-p_i|>=c(h+k_i/n). Sum with at most two labels per cyclic distance:
    total degree incident to near residual labels
       <= C [K0 + n² Delta sum_{j=1}^{K'} 1/(n h+j)]
       <= C n² Delta [1+log(1+K'/(1+n h))]
       <= C n² Delta log(2/eta).
The last follows because n(h+Delta)/(1+n h)<=1+n Delta, bounded. Empty K' needs no charge. Thus the number of graph edges incident to near labels is at most this degree sum. Since eta=sqrt(x), this is O(n x log(2/x))=O(n sqrt(x)), even when n Delta log n is not small. All remaining edges after deleting the near labels form a graph of bounded maximum degree, independently of the jitter outcome.

## 4. Matching tail and uniformly all ambient points

For fixed z, by (3) with eta=sqrt(x), mu<=C n sqrt(x). If the residual long graph after removing i0 has at least L=C1 n sqrt(x) edges, choose C1 larger than the absolute constant in Section 3b, so after removing the near labels there remain >=L/2 edges of maximum degree bounded by a fixed D0. A greedy matching has >=L/(4D0) edges. Take ell=floor(L/(8D0)); for large n this is >=c C1 n sqrt(x). Thus that event implies existence of a matching of size ell among the residual long near-line events.

For any fixed matching its edge events are independent, because each depends only on the two distinct random endpoint labels and disjoint matching edges use independent variables. They are not asserted independent for general overlapping edge sets. Let p_e be the probability for each residual edge at the fixed z, including the long condition. The union bound over all ell-edge matchings, relaxed to all unordered ell-edge choices for bounding the sum of products, gives
    Pr(exists such matching) <= (sum_e p_e)^ell / ell!
                            <= (e mu / ell)^ell
                            <= exp(-c' n sqrt(x))
for a sufficiently large absolute C1. If ell>n/2 the event is impossible; otherwise the bound applies. This is a tail for many edges from expectation plus bounded-degree extraction, not a false independence assertion for all chord lines.

Now consider the deterministic square mesh of pitch delta0/2 covering [-3,3]^2 with spare boundary, of size O(delta0^-2)<=O(n^4). Every point in this box has a mesh point z0 of distance <=delta0. For each z0 apply Sections 2–4 with Delta=4delta0 and i0(z0) the designated anchor. Since delta0>=n^-2, x=n Delta>=4/n, hence n sqrt(x)>=2 sqrt(n); the per-mesh failure probability above is superpolynomially small in n and the union bound succeeds for large n. We have an actual jitter realization in which at EVERY mesh point z0 the number of long-edge lines (minor angle>=eta) within Delta, excluding edges incident to i0(z0), is <=L=C1 n sqrt(x). This is a uniform ambient geometric conclusion from a finite deterministic mesh.

All stock points can now be taken rational on the circle. Rational circle points are dense, so make arbitrarily small rational perturbations within their jitter windows. The original points are distinct with strict angular separation and nonzero chord lengths. Finitely many chord-line distances to mesh points vary continuously under sufficiently small perturbations. Choose shifts so that each mesh distance changes by <=delta0 and each site angle changes by <=eta/4. Then any actual chord with minor angle>=2eta and line distance <=2delta0 at a mesh point was originally of angle>=eta and distance<=3delta0<Delta. Hence the same residual bound L holds for all these relevant actual chords, with the SAME deterministic i0 anchor chosen before perturbation. No discretization of incidence signs with vanishing margins is presumed. The shifted point stock still has c/n angular spacing.

## 5. Convert to true congruent ellipse lower and count unselected long edges

For every actual stock pair i,j of minor separation >=2eta, take the ellipse centered at the chord midpoint, major direction that chord, identical semiaxes a=2, b=2/kappa for all selected edges. Both endpoints are strictly interior because their axial distance <=1<a; we do NOT need to exclude other labels inside that ellipse. This finite family is genuine and congruent. All selected ellipses lie inside their b-neighborhood strips of chord lines and inside the radius-3 disk. Since n=floor(2R) and R>=2, n/R<=2 and n/R>1: any selected ellipse is globally heavy and the complete circle trace strong upper n-1 is valid.

Let a weak net of m_net points hit every selected ellipse; if m_net>n the desired lower is immediate, so suppose <=n. Ignore any point hitting none. For each weak point z choose a nearby deterministic mesh point z0 of distance <=delta0 and associate the stock index i0(z0). Any ellipse hit by z has chord-line distance from z0 <= b+delta0<=2delta0. If that edge does not use its associated index i0, it belongs to the uniformly bounded residual long-edge stock at z0 after rationalization, hence each z hits at most L such NONINCIDENT edges. It is not necessary to physically move z or to claim the corresponding stock vertex hits exactly its incident edges; the following counting argument uses only this association.

Let S consist of the distinct associated stock indices, |S|<=m_net, and put m=n-|S|. Among these m remaining vertices, the number of actual pairs of minor angle below 2eta is at most C m(n eta+1), by deterministic angular c/n spacing (for each vertex only that many neighbors lie in the short circular arc on either side). Therefore at least
    binom(m,2) - C m(n eta+1)
selected long edges have both endpoints outside S. Every such edge is hit by some weak point, and that hit is nonincident to the point's associated i0. Their total number is at most m_net L <=n L=C1 n² sqrt(x). If m<=C' (n eta+1) then already m=O(n sqrt(x)+1); otherwise the displayed long-edge lower is >=c m², giving
    m <= C n x^(1/4)+C.
Consequently m_net>=|S|=n-m >= n-O(n x^(1/4)+1). Under kappa/R→infinity, delta0=max(2/kappa,n^-2) and n~2R give x→0, so any weak net has size (2-o(1))R. The finite selected ellipse family suffices for this lower, hence also the complete congruent or complete prescribed-aspect rotating ellipse class. Together with the exact circle strong upper <=n-1 on this stock, it gives the asserted leading asymptotic. No step demands exact pair traces, which at this thinner-aspect scale can fail for closely adjacent stock points.

## 6. Independent finite controls

replay.py rationalizes actual independently jittered circle windows, constructs true integer homogeneous chord lines for n=12,16,20, and verifies every pair is strictly contained in its center-midpoint congruent ellipse. It gives an independent finite GLOBAL certificate for the maximum number of hit edge lines outside a single endpoint label, actually controlling ALL chord edges (stronger than the long-edge filter just for these finite samples): inflate each Euclidean b-strip to a rational strip using the line L1-norm, intersect all strip boundary line pairs and box edges inside [-3,3]^2, and compute every covering line set there using exact homogeneous integer inequalities. The residual statistic (covering edge count minus the maximum degree among its vertices) is monotone under addition of edges. Every nonempty intersection of closed strips with the box has an arrangement vertex whose covering set contains the original one, so its maximum over all ambient weak points in the box is achieved at an enumerated vertex. This proves the finite residual certificates by real planar geometry, not a sparse grid Monte Carlo. The jitter seeds and tangent-parameter rounding only construct rational stocks; all stated strip cover counts and residual lower tests thereafter are exact integers. In these cases maximum nonincident residuals are 2,3,3, with rigorous relaxed weak lower costs 7,9,12. Total 93,897 exact arrangement vertices and 15,172,676 integer strip tests. These small bounds are illustrative independent controls, not evidence used in place of the asymptotic probability proof.
