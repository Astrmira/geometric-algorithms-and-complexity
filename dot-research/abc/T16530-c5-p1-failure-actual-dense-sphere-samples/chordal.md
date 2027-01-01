# p=1 reconstruction failure even for arbitrarily dense actual Euclidean sphere samples

## The strengthened theorem

Let A=S^k⊂R^{k+1} be a unit round sphere with its Euclidean chord metric, k≥1. Fix any 0<r<1 (arbitrarily small), ε>0 and integer m≥1. There is a finite set of actual sphere points X⊂A, with the inherited Euclidean chord metric and d_H(X,A)<ε, such that both its actual p=1 VR and intrinsic p-Čech metric thickenings at radius r, in strict and closed conventions, have b1≥m.

There is no metric perturbation beyond choosing the actual finite point set. For k≥2 the target sphere is simply connected; for k=1 choose m≥2 to rule out the circle type. This strengthens the separate GH-near finite metric counterexample to classical Latschev p=1. It shows failure even under a strong usual sampling hypothesis and on smooth Euclidean positive-reach targets.

## 1. Start with finitely many exactly critical edges

Choose m disjoint marked endpoint pairs (a_j,c_j) on a common great circle with chord length exactly 2r. Such a pair has angular separation 2 arcsin r∈(0,π); rotations give infinitely many pairs, and endpoints can be made disjoint by avoiding finitely many forbidden rotation values. Add a finite fine δ-net of A, excluding duplicates (retain marked labels if necessary). Let P be this initial finite set. Choose δ much smaller than ε and r, so that the graph joining mesh points at chord length ≤3δ is connected and contains no marked edge.

The connectivity claim holds for any finite δ-net on path-connected A: join two points by a continuous path, subdivide it into sufficiently short chord segments ≤δ, and choose nearest net representatives within δ of the subdivision points; consecutive representatives are ≤3δ apart. Additional marked points are themselves labels and do not disrupt connectivity.

For a marked pair a,c, every third distinct b∈P satisfies the strict Euclidean triangle inequality
  d(a,b)+d(b,c)>d(a,c)=2r.
Indeed equality would force b on the line segment between a and c, impossible because that line meets the round sphere only at its two endpoints. Starting at μ0=(δ_a+δ_c)/2, whose p1 VR energy Q is exactly r, put mass t∈(0,1) at b and scale the two endpoint masses by 1−t. The energy is
  Q(t)=(1−t)^2 r+t(1−t)[d(a,b)+d(b,c)].
Its derivative at t=0 is d(a,b)+d(b,c)−2r>0. Hence for some sufficiently small t>0 this actual three-label probability has energy strictly greater than r.

Thus for every triangle containing any marked edge we have an explicit strict bad-probability inequality. There are finitely many such triangles, each with a strictly positive margin.

## 2. Perturb the endpoints only on the sphere

Move each c_j an arbitrarily small positive amount toward a_j along the shorter great-circle arc. The distinct endpoints remain distinct for sufficiently small motion, and all other sample points remain fixed. Each marked pair now has chord length D_j<2r, giving maximum two-label VR energy D_j/2<r. By continuity of all finite many involved distances and of the quadratic energy at the fixed bad-probability witnesses from §1, choose the endpoint motions sufficiently small that every marked-edge-containing triangle still has an actual probability with energy strictly >r. All mesh graph adjacency lengths remain well below2r and keep their connectivity, and all marked edges remain long compared to them. Also the finite set remains arbitrarily Hausdorff dense by taking initial δ and motions small (e.g. both <ε/3).

No global multiplication of the metric or additive off-diagonal perturbation is performed; the final metric is precisely inherited Euclidean chord distance on actual sphere labels.

## 3. Actual p1 topology

For a finite Euclidean stock, the chord distance d itself is conditionally negative definite. A self-contained reason is that absolute scalar distance is the squared Hilbert distance of indicator functions of intervals, and Euclidean norm is a positive constant times the average of absolute projected scalar distances; average preserves negative definiteness. Thus the actual finite metric with p=1 is negative type.

By the finite negative-type VR theorem the prior Euclidean/Hilbert offset theorem (Hilbert embedding of squared distance) and the prior finite negative-type intrinsic VR–Čech equivalence, its actual strict/closed p1 VR has homotopy type of the simplicial subcomplex K_h of all faces whose every probability satisfies the energy bound (strict or closed as appropriate). Equivalently embed d as squared Hilbert distances; the maximum half-energy on each finite face is the squared radius of its minimal enclosing ball, giving the genuine ambient Čech nerve of radius sqrt(r/2). The ordinary offset/variance incidence theorem gives this exact homotopy identification, including exact closed thresholds. Thus no generic maximum-face threshold assumption is needed.

Every marked edge is in K_h because its maximum energy is D_j/2<r. No triangle containing it is in K_h because the explicit probability witness from §2 has energy>r. The connected short mesh graph remains in K_h because its edge lengths are all <2r. Choose for each marked edge a short-graph path between its endpoints, not using any marked edge. Their differences with the marked edges are m independent 1-cycles modulo boundaries: the corresponding coefficient at the marked edge is 1 and at every other marked edge zero, while no 2-simplex contains any marked edge. Hence b1≥m over any field for the actual VR thickening, both conventions.

The same finite negative-type theorem proves the actual intrinsic p1-Čech inclusion equivalence at the same scale, both conventions, so its b1 is equally large. All probabilities on X already have finite support.

## 4. Meaning

The earlier p1 counterexample used finite metrics d_A+ε off diagonal and worked even for a geodesic circle. The present theorem needs no such perturbation for chordal sphere samples. It complements the positive actual-M intrinsic/extrinsic Hausmann theorem at p1: the sphere itself has the correct topology for sufficiently small r, but no uniform Hausdorff-density threshold on arbitrary finite samples guarantees it for p1, even with the exact same extrinsic metric. By contrast the positive-reach chordal Latschev theorem for every p>1 does provide such a guarantee. This is a sharp exponent distinction in the topology of relaxed expected-distance thickenings, not a counterexample to classical ordinary ambient Čech reconstruction (the negative-type Hilbert embedding at p1 is a different geometry).

The theorem is a strengthened negative case of Adams–Mémoli–Moy–Wang 2024 §9 Q4 concerning Latschev-type theorems for p-metric thickenings. No priority claim is made.
