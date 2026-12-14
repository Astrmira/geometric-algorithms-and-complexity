# Dynamic disk-prefix: a release budget even for Cantor-spaced centers

The equal-pitch argument is not needed for the separated vertical digit chart of note 49. Here we allow vertical ordinates of the planar disk centers of the form

    v_t = Σ_{j=1}^m t_j λ_j,       (15/8)8^{−j} ≤ λ_j ≤ 2·8^{−j},

where t_j are the m binary digits of t, most significant first. A common translation and rescaling by similarity are immaterial. This includes the **unwrapped angles** in note 49 on the even roster after multiplying by K: λ_j=2K arctan(1/(K8^j)) for K≥1, by z−z³/3≤arctan z≤z. We are not flattening the actual 3D point realization by an incidence-preserving map.

As in the three-release obstruction, planar centers are (u_s,v_t), prefix cutoff common across t and nondecreasing with s. Either all singleton guard sites share one horizontal coordinate a with arbitrary R_{s,t}, or all sites are free and the radius is R_s per row. In both cases no representation of the complete even-block roster exists at depth d≥600, even though every non-guard site may be positioned independently.

## 1. Extracting a chain

Put M=2^d, m=d−1. Test only even vertical addresses 2t. The [0,M)×[2j,2j+1) guards (0≤j<2^m) must all be available in every tested row, with exactly guard t hit among them. For each i=4,…,m−2 choose the retained rectangle

    [0,M/2^{i+1}) × [2·2^{i+1},3·2^{i+1}).

On the tested addresses this gives the block J_i=[2·2^i,3·2^i) of t values. All these sites are available at s=0 and stay available. Test s=0 and then the successive right endpoints for i=m−2,m−3,…,5. At each step precisely the named site stops being hit anywhere, while every site of smaller index is still hit on its whole block and missed outside. Site 4 survives. This uses only the stated portion of the roster.

We have at every grid value, with e=18·8^{−m},

    0 < R_{s,t}² − (u_s−a)² ≤ e².                                     (1)

Indeed with a common guard abscissa the guard heights are strictly increasing and consecutive midpoints lie between the intended ordinates. In the aligned group of four t values containing t, at least two neighbors lie to one side. The nearer neighbor in index is internal to that group and its guard height lies between the adjacent ordinates, at distance ≤e from v_t. That guard misses. If radii are constant per row use instead the abscissa a of guard 1. Its height lies between v₀ and v₂ since it is closest in vertical distance at t=1 among these three tests. Its miss at t=0 gives (1).

## 2. An individual release

Measure ordinates in units h_i=8^{−m+i−1}. Block J_i spans a length S between 15/8 and 16/7 in these units. It contains both endpoints and a point at distance in [15/64,1/4] inward from each endpoint, by changing the second free bit. There is a missed ordinate on either side within 150 units of the midpoint: use the two adjacent blocks of the same length (indices 1 and 3). All three blocks lie in one aligned four-block group of span at most 2(64+8+8/7)<150. Also e/h_i≤18/512<1/20.

Write U_s=u_s−a and d_i for the site's abscissa minus a. Its horizontal advantage F_i(s)=d_i(2U_s−d_i) satisfies, while live,

    0.8 h_i² ≤ F_i(s) ≤ 65536 h_i²,                                   (2)

and at the step where the site is released, F_after ≤ (24/25) F_before.

For the details let z be the absolute displacement of its height from the block midpoint in units h_i. Set L=(z+S/2)² and l the minimum squared distance to a block ordinate in the same units. A live row gives F/h_i²>L−1/400 by the far endpoint. The missed exterior ordinate in the direction of the site's height is at distance |z−a₀| with S/2≤a₀≤150. Thus (z+S/2)²−1/400 < (z−a₀)², giving z<78 by factoring the difference. The same miss bounds F/h_i²≤(150+78)², proving (2).

At release F_after/h_i²≤l. If z≤1/8 the inward point on the nearer side gives L−l≥(15/64)(15/8−1/4)>0.38. If 1/8≤z≤78, even just the nearer endpoint gives

    (L−l)/L ≥ (15/4)z/(z+8/7)² ≥ 1/22

(the minimum occurs at an endpoint). In both cases l≤(24/25)(L−1/400), proving the release ratio.

## 3. No long chain

Reflect horizontally so U₀>0, possible by (2). All d_i lie in (0,2U₀). Each release strictly decreases U. By survival of site 4 and (2),

    2U_s−d₄ ≥ 10^{-5}(2U₀−d₄),   hence U_s≥10^{-5}U₀.

At a release with d_i≤U_before the drop is

    U_before−U_after ≥ (2U_before−d_i)/50 ≥ U_before/50.

There are fewer than 575 such steps, since (49/50)^575<10^{-5}. For a release with d_i>U_before we have d_i≥10^{-5}U₀. Suppose i>j are two such indices. During release i the loss of i is ≥0.8 h_i²/25, while j is still live and loses at most 65536 h_j². The loss ratio is d_i/d_j<200000. This is impossible for i−j≥7 since h_i/h_j=8^{i−j}. Thus at most seven steps of this second kind occur. There are d−7 releases, ruling out d≥600.

This is a bound on a direct dynamic encoding with its specific center geometry and guard conditions. Neither arbitrary time cutoffs depending on both coordinates nor unrestricted planar disks with arbitrary sites and centers are ruled out.
