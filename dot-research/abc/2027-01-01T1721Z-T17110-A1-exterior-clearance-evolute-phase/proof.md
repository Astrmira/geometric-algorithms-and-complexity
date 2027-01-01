# A1 — exact exterior clearance phase controlled by the protruding evolute

The previous A1 exterior-rim theorem and graph sparsity phase allowed all exterior queries, including points arbitrarily close to the ambient convex body. This supplement imposes a positive query clearance and obtains an exact threshold in terms of the normal curvature centers. It gives a closed formula for ellipses and a rigorous boundary-degeneracy qualification. Approximate λ-query degree results below are stated separately from the exact graph-size phase.

## 1. Clearance model and theorem

Let Γ bound a compact strictly convex planar body K with nonempty interior, and be a regular C² simple closed curve. Write q for a boundary point, n(q) inward unit normal, κ(q)≥0 curvature, L(q)>0 the other inward normal intersection length. When all curvature is positive, put ρ(q)=1/κ(q), c(q)=q+ρ(q)n(q) (the curvature center, tracing its evolute), and define

    h_* = max_{q∈Γ} dist(c(q),K).
    
If κ vanishes anywhere, instead set h_*=∞. This convention is justified by the proof below, not an assumption about a compact evolute with poles.

Restrict queries to the strictly exterior clearance domain

    Q_h = { z : dist(z,K)>h },       h≥0.

For every finite stock S⊂Γ, the rim graph is an exact strictly-improving navigator for every query in Q_h if and only if h≥h_*. More precisely:

- If h≥h_* is finite, every stock rim works.
- If h<h_*, some physical four-site stock has a true nonnearest rim sink for an actual query in Q_h. In fact for every n≥3 there is a true n-site stock whose minimum undirected exact Q_h navigator requires all 2n−3 edges of one fan triangulation and maximum degree n−1.
- For h≥h_* every finite n-site stock (n≥3) has the rim as its unique minimum-edge exact Q_h navigator, with n edges and maximum degree two. Thus the worst exact graph edge and degree capacities have the same sharp n/2 versus 2n−3/(n−1) phase, now with clearance threshold h_* instead of the zero-clearance curvature condition. This is a statement about actual query progress, not about distance-evaluation runtime.

The preceding O(log n+k) cyclic-order exact top-k algorithm also works on the h≥h_* query class, because the proof gives the same strict continuous unimodality. No general planar nearest-neighbor asymptotic improvement or arbitrary HNSW performance is claimed.

## 2. Proof of the exact threshold on strict clearance

Fix q and consider the inward normal line parameter r. Let D_q(r)=dist(q+r n(q),K) for r≥L(q). It is zero at L, positive for r>L, and strictly increasing on (L,∞). Indeed the distance to a convex body is a convex function of position. For L<r1<r2, convexity gives

    0<D_q(r1)≤[(r1−L)/(r2−L)]D_q(r2)<D_q(r2).

One can derive convexity directly by taking the convex combination of closest body points for the two positions and applying the triangle inequality.

For any exterior query z, a stationary boundary distance at q either points outward (the unique convex projection of z) or inward with z=q+r n for r>L. In the inward case its squared-distance second derivative along the arclength curve is 2(1−κ(q)r).

If h≥h_* and z∈Q_h, no κ=0 is possible under the finite hypothesis, and all inward stationary radii satisfy r>ρ(q). If ρ≤L, this follows from exteriority. If ρ>L and r≤ρ, then D_q(r)≤D_q(ρ)=dist(c(q),K)≤h_*, contradicting the strict allowed clearance. Thus every inward stationary point is a strict maximum. The preceding exterior-rim proof gives the unique stationary minimum at the convex projection, the unique maximum, strict unimodality, and exact rim progression for all samples. The cyclic distance oracle algorithm applies directly.

Conversely suppose h<h_*. If curvature is positive then there is a q with dist(c(q),K)>h, so in particular ρ(q)>L(q). Choose r strictly between L and ρ sufficiently near ρ that D_q(r)>h by continuity. If κ(q)=0, choose r>L large enough that D_q(r)>h, possible since K is bounded, and regard ρ=∞. In either case the true exterior query z=q+r n has a strict nontrivial local minimum q (second derivative 2(1−κr)>0). The opposite boundary label p=a(q) is strictly closer to z because its distance is r−L<r. A four-site stock with q and its two sufficiently close boundary neighbors plus p exhibits a true false sink.

For the full n-site lower bound, shrink a small arc about q so that for each s in the arc its query z_s=s+r n(s) still lies in Q_h (distance continuous and reference D_q(r)>h), and the squared-distance function to z_s is uniformly strictly convex along the whole arc. This follows by joint continuity of its arclength second derivative at the reference (s=q,target=z) where it is strictly positive. It is stationary at s, so s is the unique closest point of that arc to its own query. The fixed outside-arc stock label p=a(q) is strictly closer than every point of the small arc to each such query by the reference strict gap and continuity. Choose n−1 distinct actual arc points plus p. For each such arc point s its own query has p unique nearest and s unique second-nearest, so every exact navigator must buy sp. This forces all n−1 star spokes and hub degree n−1.

Additionally every rim edge of any stock is forced even with Q_h restriction for exact navigation: the far-outward supporting-normal query from the earlier exterior theorem can be taken arbitrarily far and hence satisfies any finite h. The n−2 consecutive edges of the small arc are among these rim edges and different from the star spokes. Thus all 2n−3 fan edges are mandatory; ordinary global Delaunay triangulation gives an exact all-query navigator with at most 2n−3 edges, matching. On the other side h≥h_*, the rim graph succeeds and every one of its n edges is similarly forced. This completes the size and degree law.

## 3. The closed clearance endpoint and its exact flat-arc qualification

Now let h_* be finite and positive and allow z with dist(z,K)≥h_*, including equality (still exterior). At a query with strict inequality the previous theorem applies. At equality, call ν=(z−p_0)/h_* the outward unit normal of the offset body K+h_*B_2 at z, where p_0 is the unique convex projection to K. This is a supporting normal: for any k∈K and ||w||≤h_*, ν·(k+w−z)≤0 by the projection inequality and ν·w≤h_*.

If an inward stationary point q has r>ρ(q), it is again a strict maximum; r<ρ(q) is impossible because D_q(ρ)>D_q(r)=h_* would contradict the definition of h_*. The only marginal case is r=ρ(q), z=c(q), with positive clearance. We prove it is a local maximum (possibly flat), without requiring C³/C⁴ curvature derivatives.

Use local arclength γ(s) around q and put

    u(s)=(z−γ(s))·t(s),     v(s)=(z−γ(s))·n(s).

Then u(q)=0, v(q)=ρ(q), u'=κ(v−ρ), v'=−κu and F'=-2u for squared distance F. All curvature centers c(s) belong to the offset body K+h_*B_2 by definition of h_*. Thus the support normal at z yields

    −u(s) ν·t(s) + (ρ(s)−v(s)) ν·n(s) ≤0.

The dot ν·n(q)>0: the opposite boundary label p=a(q) lies in K and z−p=(ρ(q)−L(q))n(q), so ν·(z−p)≥h_*>0 from the convex support inequality at p_0. Continuity gives ν·n(s)>0 on a small arc. Rearrange the support inequality and use u' to obtain

    u'(s)+ κ(s)[ν·t(s)/ν·n(s)] u(s) ≥0.

The coefficient is continuous. Multiplying by the positive integrating factor shows the transformed u is nondecreasing. Since u(q)=0, we have u≤0 on the left and u≥0 on the right, so F is nondecreasing onto q from the left and nonincreasing away on the right. If u vanishes again on either nearby side, monotonicity makes it identically zero on the intervening interval. Then every curve point there is inward stationary to z, F is constant there, v'=0 and u'=0 imply ρ=v constant, and c(s)=z throughout. This interval is a literal circular arc centered at exterior z, a maximal-clearance point of the evolute.

Hence if no nontrivial curve arc has a common curvature center z with dist(z,K)=h_*, every marginal stationary point is a strict local maximum. The previous unique-minimum argument proves strict unimodality and exact rim navigation for all closed-threshold queries. Conversely if such an arc exists, sample three distinct sites inside that arc and the convex projection p_0 of its center z; all arc distances to z equal the circular radius, strictly larger than h_*. The middle arc label has both rim neighbors at the same radius and is a false nonnearest sink. Thus:

    For dist(z,K)≥h_*>0, universal exact rim navigation at the endpoint
    holds iff there is no nontrivial boundary arc centered at an
    extremal exterior curvature center with distance h_* from K.

If such plateau exists, sample n−1 arc points plus p_0. At their common allowed query z, every arc point is tied at radius>h_* and has only p_0 strictly closer among stock. Every fan spoke is compulsory, and the far normal top-two queries still force the consecutive rim sides. So the exact endpoint graph-size and degree worst case is 2n−3 and n−1; if the flat-arc obstruction is absent, the endpoint values are n and two. When h_*=0, restrict as always to strictly exterior queries, and the previous exterior theorem applies without an arc condition. No claim of a flat extremal arc example is needed for this conditional iff proof.

## 4. Explicit ellipse threshold, including equality

For the ellipse with semiaxes a≥b>0, its evolute curvature centers in angular parameter θ are

    c(θ)=((a²−b²)/a cos³θ, −(a²−b²)/b sin³θ).

This follows from the already derived κ and inward normal formula by substituting ρ=σ³/(ab). Put A=(a²−b²)/a≥0, B=(a²−b²)/b≥0. If a=b all centers coincide at the circle center inside K, so h_*=0. Otherwise all evolute points lie in the diamond convex hull of the four cusp points (±A,0),(0,±B), because |cosθ|³+|sinθ|³≤1. The distance to a convex body is convex, so its maximum on this diamond is at most the largest value at a cusp; since all cusps themselves are evolute points the maximum is exactly that. The horizontal cusp lies inside K since A<a. The vertical cusp has body distance max(0,B−b), attained at the corresponding minor-axis tip by symmetry and the vertical supporting halfplane. Therefore

    h_* = max(0, (a²−2b²)/b).

A noncircular ellipse has no nontrivial circular arc, because its analytic curvature radius σ³/(ab) is nonconstant on every interval. Thus if h_*>0, its closed clearance threshold also satisfies universal exact rim navigation. The vertical cusp distance function may have a degenerate stationary maximum, but it is strict (as the preceding endpoint proof handles); it does not create a false sink. For an ellipse a²/b²=2+δ the critical clearance is exactly δ b. This provides an actual external-query safety margin beyond the curvature transition, where the same simple rim and order-only exact index are restored for every finite stock.

## 5. Separate approximation observations for positive clearance

For finite λ>1 and strict clearance >h, a uniform fan degree lower n−1 holds whenever there are q and r>L(q) with D_q(r)>h, κ(q)r<1, and

    r/(r−L(q)) > λ.

Indeed the same small-arc fan construction preserves this strict ratio uniformly, making every second-nearest arc label not even λ-nearest. Equivalently, with positive curvature and r_max(q)=min(ρ(q),λ L(q)/(λ−1)), this suffices if some r_max>L and D_q(r_max)>h; continuity lets one choose strict r<r_max. This is a sufficient fan threshold, not an asserted necessary degree characterization for approximate queries.

For the supercritical ellipse it gives the explicit sufficient range

    h < min((a²−2b²)/b, 2b/(λ−1)),

by choosing the upper minor tip q and an exterior query below the opposite tip at distance ε from K greater than h but less than both displayed limits. This forces max degree n−1 even for λ-approximate local progress on some stocks. Positive clearance forbids the arbitrarily tiny tangent/near-site queries that our earlier unrestricted-exterior approximate edge-count proof used; we do not infer the full 2n−3 edge requirement for λ>1 here.

At the opposite extreme, for any convex body K of diameter D and any λ>1, the empty graph succeeds on every stock and all Q_h queries as soon as h≥D/(λ−1). Indeed the nearest stock distance is greater than h, and any other stock distance is at most it plus D by the triangle inequality. This universal empty-graph threshold is sharp as a universal guarantee over all finite stocks: take a diametral pair p,q of K (both on Γ), whose supporting normal at p is along p−q (otherwise a point farther in that direction has larger distance to q). For exterior z=p+r(p−q)/D with h<r<D/(λ−1), the convex projection is p, the two stock distances are r and r+D, and q exceeds λ times the nearest distance. Thus an empty graph fails on this two-label stock. This does not determine the intermediate approximate graph capacity.

## 6. Controls

The exact native checker uses rational unit-circle ellipse parameters with metric scaling in x. For the upper theorem, it takes exterior queries on literal outward normals with certified clearance above the computed threshold, and also the exact vertical-cusp queries at equality for supercritical ellipses; checks every stock rim source row. For the lower theorem it constructs finite fan stocks with K just above two and larger, at clearance zero, half the threshold, and 99.99% of the threshold; the literal queries lie below the ellipse by more than the clearance and have exact strict nearest/second-nearest rankings. Separate approximate-degree controls operate near the strict sufficient clearance limit at λ up to 10^6. No numerical point-to-ellipse solver is used. The general C² offset endpoint lemma and exact threshold are proved analytically.
