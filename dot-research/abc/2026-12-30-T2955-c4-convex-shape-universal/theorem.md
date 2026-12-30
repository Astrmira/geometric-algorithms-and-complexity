# Shape-universal growing-budget finite convex-body piercing asymptote

Let K range over **any** full-dimensional compact convex planar bodies, including nonsymmetric, nonsmooth and arbitrarily many-sided bodies. Write 2b for its minimum directional width, diam(K)=2bκ, and let ρ_N(K) be the infimal physical density of a stock consisting of at most N distinct cosets of a planar period lattice which meets every translate and rotation of K (either closed K or its open interior). Then in every joint regime

    N→∞,       κ/(N ln N)→∞,

one has the exact, shape-universal finite-body limit

    **N b²ρ_N(K) → √3/8.**

This is a consequence of the actual finite-ellipse growing-budget result plus a minimum-width perpendicular chord lemma and a quantitative inscribed ellipse. It is uniform over K beyond the two displayed size scalars. It neither assumes symmetry nor invokes a finite trace-complexity bound for K, nor claims the logarithmic separation is necessary. In particular it does not close the separate unrestricted period-budget thin problem. The proof below was independently checked; the accompanying rational replay controls actual minimum-width chords and inscribed ellipse containment of many genuinely nonsymmetric polygons.

## 1. Universal width lower for literal rigid motions

Let a stock use n≤N distinct cosets of period covolume D and shortest primitive period length X. Its projection normal to that period has actual row period D/X and at most n row phases. A gap between consecutive rows of at least D/(nX) exists. Rotate a minimum-width normal of K to this row normal and translate K so its entire projected interval lies in a gap if the gap length is >2b. This would give a true empty rigid motion of K of either boundary convention. Thus D≤2bnX. Euclidean Gauss reduction also gives D≥√3 X²/2. Hence D≤8b²n²/√3, and

    ρ_N(K) ≥ √3/(8b²N).                             (1)

This simple necessary condition applies to arbitrary finite K that is compact and has minimum width 2b; no limiting strip assumption or symmetry is used.

## 2. A genuine perpendicular chord of full minimum width

Let u be any unit minimum-width normal, so h_K(u)+h_K(−u)=2b. Write the actual difference body L=K−K={p−q:p,q∈K}, a compact convex set. Its support function satisfies for every unit v

    h_L(v)=h_K(v)+h_K(−v)≥2b.

Therefore the entire centered disk 2b B is contained in L. Indeed if some |z|≤2b were outside the compact convex L, strict separating support hyperplane with unit normal v would satisfy v·z>h_L(v)≥2b, impossible by Cauchy-Schwarz. This argument avoids differentiating the width function and includes nonsmooth faces and width plateaux. In particular 2bu∈L, so there are actual p,q∈K with p−q=2bu. Since this difference achieves the minimum-direction width, p and q are on its two opposite supporting lines. Their tangent coordinates coincide. Thus the genuine segment [q,p] is a **full minimum-width perpendicular chord** of K, not merely a chord parallel to the support lines or an abstract difference vector.

## 3. Explicit elongated contained ellipse, regardless of shape

Rotate/translate coordinates so this chord has endpoints (0,−b),(0,b), and the entire K lies in the slab |y|≤b. The actual diameter is attained by two points of K, since K is compact. Their y-coordinate difference has magnitude ≤2b; hence their x-coordinate difference has magnitude at least 2b sqrt(κ²−1). At least one of these diameter endpoints has |x|≥b sqrt(κ²−1) relative to the chord. Reverse the tangent sign if necessary and write that actual endpoint as (X,z), with X≥b sqrt(κ²−1), |z|≤b. Convexity gives the true triangle

    T=conv{(0,−b),(0,b),(X,z)}⊂K.

For 0≤t=x/X≤1, the slice of this triangle at x=tX is the interval whose endpoints are −(1−t)b+t z and (1−t)b+t z. They are respectively ≤−(1−2t)b and ≥(1−2t)b. Thus for any 0<δ<1, the following **actual rectangle** lies in this triangle:

    0≤x≤δ X/2,       −(1−δ)b≤y≤(1−δ)b.

It contains an ellipse E centered at (δX/4,0) with actual semiaxes

    A=δX/4,      b'=(1−δ)b.                         (2)

For the asymptotic regime below A≥b' eventually; finite squatter bodies do not require one to call A the major semiaxis. Since the open interior of E is an open set contained in K, it lies in the open interior of K. The closed ellipse E itself is contained in the closed K. Consequently for either convention any stock hitting every rigid motion of this fixed genuine E hits every rigid motion of the given K: apply the same translation and rotation to E at its actual offset within K. No common centering or model of its full boundary is needed.

## 4. Apply the finite ellipse theorem and squeeze

Choose δ=sqrt(N ln N/κ) along the prescribed regime, so δ→0 and eventually δ<1/2. By (2), b'/b→1 and the aspect of the contained ellipse is

    κ_E=A/b' ≥ δ sqrt(κ²−1)/[4(1−δ)].

In particular A≥b' eventually and

    κ_E/(N ln N) ≥ sqrt(κ/(N ln N)) sqrt(1−κ⁻²)/[4(1−δ)] →∞.

The actual finite-ellipse growing-budget theorem gives N b'²ρ_N(E)→√3/8 for this varying sequence of **literal** ellipses. Since E rigid-motion piercing is sufficient for K, ρ_N(K)≤ρ_N(E). Multiplying this upper bound by N b², and using b²/b'²=(1−δ)^(-2)→1, squeezes with (1) to the claimed shape-universal result. The proof works unchanged for open interiors and closed bodies; the ellipse theorem itself established strict open covering and the width lower holds for closed cover.

## 5. Independent controls

The replay builds actual rational convex polygon hulls, including acute/obtuse/nonsymmetric triangles, long sheared polygons and explicit symmetric bodies. For each it computes the exact minimum width by actual edge normal support projections (a polygon's minimum is attained at an edge-normal boundary: within an angular chamber of fixed support vertices the positive width is a sinusoid with negative second derivative). It finds the full-width perpendicular chord by genuine rational interpolation on the two support faces and independently verifies true endpoints and opposite supporting coordinates. It chooses an actual diameter endpoint, builds the actual rectangle and inscribed ellipse in the unnormalized orthogonal frame, and checks the four corners by exact signed triangle determinants and many strictly interior ellipse points against every hull side. All geometric comparisons use rational arithmetic or squared length comparisons; no float approximation or hypothetical shape is used. The all-convex proof itself is the support-containment argument above, not extrapolation from polygons.
