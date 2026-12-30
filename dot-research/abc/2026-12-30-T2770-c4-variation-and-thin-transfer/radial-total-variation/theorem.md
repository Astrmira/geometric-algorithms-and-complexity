# Sharp log-radial variation envelope for arbitrary planar convex bodies

Let K be any compact convex planar body containing its rotation center in its interior. Let ρ(φ) be its continuous positive radial function, and put

    L = ln(max ρ / min ρ) ≥ 0.

Then its circular total variation has the universal bound

    TV(log ρ) ≤ 2π L / arccos(e^(−L)),              (1)

interpreted as zero when L=0. In particular it is O(sqrt(L)+L), with no smoothness assumption, generic position or bound on the number of oscillations. The envelope is attained exactly at the infinite sequence of log-aspects L=−ln cos(π/N), N≥3, by polars of regular N-gons. Ellipses have TV(log ρ)=4L, approaching the envelope at large L. Thus the order near the circle and at extreme aspect is sharp, though no assertion is made that this continuous envelope is attained for every prescribed L.

Two consequences are an improved margin-dependent fixed-center net bound and a smoothed radial-level net estimate even for non-smooth bodies or bodies with infinitely many zero-margin oscillations.

## 1. Support-function excursion geometry

Let h(φ)=h_(K°)(u_φ)=1/ρ(φ), where K° is the polar. At a local maximum h(φ0)=M, choose any support maximizing point z of K°. Its tangential component must vanish: otherwise z·u_φ increases on one side of φ0, which would force h above its local maximum. Thus z=M u_(φ0) lies in K° and

    h(φ)≥M cos(φ−φ0).

For an angular excursion of length d along the circle from this local maximum to any smaller h-value, the log variation is bounded by L globally and by −ln cos d when d<π/2. Put a=arccos(e^(−L))∈(0,π/2). The function −ln cos d is convex on [0,π/2), vanishes at zero, and hence its ratio to d is nondecreasing. For d≤a this gives −ln cos d≤(L/a)d. For d≥a the same upper bound follows from the global bound L on log variation. Therefore **every** excursion from a local maximum to a chosen lower value satisfies

    |ln M−ln h(φ)| ≤ (L/a)d.                       (2)

The same estimate holds when traversing the excursion in reverse.

For arbitrary circular total variation partitions, remove repeated/monotone adjacent values leaving cyclically alternating sampled maxima and minima of ln h. This does not decrease the sum of absolute consecutive differences. If all sampled values agree the sum is zero. Each marked sampled high now strictly exceeds its adjacent sampled lows. Replace it by an actual maximum of h over the closed arc between those two neighboring sampled lows. This maximum is attained in the interior and is a true angular local maximum. The high-selection arcs of consecutive highs overlap only at a shared sampled low; thus their selected maxima retain circular order. Between consecutive selected maxima choose an actual minimum over the connecting arc. That connecting arc contains the sampled low that separated their original high-selection arcs, so its minimum is no higher. The resulting alternating partition has sum variation at least that of the original sampled one. All excursions of this new partition are between a true local maximum and a lower value; their angular lengths sum to the full 2π. Apply (2) and take the supremum over all finite partitions to prove (1). This avoids any assumption about a finite critical-point set or differentiability.

For a regular N-gon polar with circumradius one, h_max=1 and h_min=cos(π/N), each sector goes monotonically from a vertex-normal maximum to the adjacent midway minimum and then to the next maximum. Thus TV(log h)=2N L, and a=π/N gives equality in (1). For an ellipse the radial/support axis extrema alternate over four monotone quadrants giving exactly 4L; arccos(e^(−L))→π/2 as L→∞. As L↓0, a~sqrt(2L); these examples establish the stated two asymptotic orders.

## 2. Margin-dependent strong nets refined by total radial variation

As in the verified robust fixed-center theorem, count a query heavy by the inner body (1−η)K, 0<η<1, and require hitting only the corresponding outer body K, under rotations in an angular interval length β. Put δ=−ln(1−η)>0. In one label's intermediate angular set retain only outer connected components that contain a true deep point. Two successive retained components have deep representatives with h≤(1−η)t and a separating peak h>t. Thus the log variation between those representatives is at least 2δ, and each such arc segment is disjoint in the linear angular order. Hence the number of retained components is bounded both by the earlier angular-separation estimate and the new variation estimate:

    m_eff ≤ 1 + min{ β/[2 arccos(1−η)], TV(logρ)/(2δ) },

with integer floors understood if desired (and counting labeled center separately). The primal sweep theorem gives a robust strong net of size

    O( (1/ε) log( 2 + min{ β/sqrt(η), TV(logρ)/δ } ) ).

Using (1) gives an explicit bound from radial aspect alone, in addition to the earlier aspect-free angular bound. In the particular case L≤δ, there is a stronger trivial conclusion: every inner-member point has radius at most (1−η)maxρ≤minρ, so belongs to every outer rotation. If any query is heavy, one such label hits them all. For open conventions use strictly inner and strictly outer, which preserve the needed strict inequality. If no query is heavy the empty net suffices.

No statement about deterministic zero-margin oscillation follows from the finite variation alone: infinitely many alternating tiny excursions can have finite total variation and unbounded level counts at special values.

## 3. Smoothed radial levels and weighted strong nets

Let finite weighted labels have total W and (possibly random) angular positions, and suppose the log radius u_i of every noncentral label has an absolutely continuous distribution with density bounded by C, conditional on its angular position. No independence between labels is needed. A central label has identically constant incidence and contributes no variation. We claim the expected weighted sweep variation over the full circle satisfies

    E D ≤ C W TV(logρ).

Indeed for any finite angular partition and level u, let D_partition(u) be the number of adjacent crossings of the membership threshold by the sampled values f(φ)=logρ(φ). Away from the finitely many sampled equalities,

    integral_R D_partition(u) du = sum |f(φ_(i+1))−f(φ_i)|.

Take nested refining finite partitions with dense union of angular points, including the circular seam. At levels avoiding all sampled values, crossing count never decreases under refinement (triangle inequality for the binary membership differences). The right side tends to TV(f) by continuity and the density of partitions. Thus monotone convergence gives that the integral of the limiting crossing count is exactly TV(f).

For almost every level this limit is finite. Also the values of angular local maxima or minima are at most countable: each is the maximum or minimum over some neighboring interval with rational coordinates in a fixed angular lift, of which there are countably many. At levels outside that exceptional set, a membership singleton or isolated equality hole cannot occur. Every actual enter/exit transition is detectable by dense samples on either side (or, equivalently, all nontrivial level-set components contribute ordinary open interval signs). Therefore the limiting crossing count equals the actual number of membership changes for almost every level; this conclusion also handles a profile with infinitely many oscillations, since the exceptional/infinite-crossing level sets have measure zero. Under absolutely continuous radial-level sampling, almost surely each of the finitely many labels has finite sweep variation. A shift in angular position does not change the cyclic count (and a linear cut only reduces it). Conditioning on that angle and using the density bound establishes E D_i≤C TV(f). Summing with weights proves the claim.

Apply the verified weighted heavy-trace strong-net theorem to this actual finite sweep for each realization. It gives deterministic single-scale and nested all-scale choices bounded by O((W/r) log(2+D/W)) simultaneously for all positive thresholds r≤W (the full variation dominates each heavy-only or rounded heavy variation). By Jensen's inequality for concave logarithm, the expectation of this valid common size bound at each r is

    O( (W/r) log(2+C TV(logρ)) ).

One can use different individual density bounds C_i by replacing C W with sum w_i C_i. This is explicitly a **smoothed log-radius model**, not a deterministic precision bound; a deterministic finite set of radii can lie precisely on the exceptional levels and still see arbitrarily many oscillations. Nor is it a claim about radial sampling altering stock size or absolute position distribution beyond the stated conditional-density premise.

## 4. Exact independent controls

The replay uses actual regular polar polygons and rational convex polygons containing the center. It computes all true support switches (outward edge normals) and radial critical directions, orders them exactly on the circle by rational half-plane/cross-product tests, and calculates support values squared via rational normalized dot products. It verifies the local-max radial support property and cosine comparison without floating signs, and independently computes the log-total-variation integral via actual crossing counts on the intervals between all critical/switch levels, using an exact rational product identity equivalent to coarea. Regular polygon equality and elliptical monotone quadrant profiles are independently checked. Numerical displays of total log variation versus the proved envelope are diagnostic only; the analytic inequality itself supplies the exact universal proof.
