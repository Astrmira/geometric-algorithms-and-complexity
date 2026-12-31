# Local overlap rigidity and angular parabolic depth of hard ordinary ball traces

This localizes the free-precision overlap-interpolated parameter rigidity theorem to actual ball-radius spatial charts. The shallow proxy count sums physical label incidences, not the number of spatial cells. It gives a new *angular-depth* necessary property of full-log hard families at bounded logarithmic radius spread, including the original short-bit 3D C2 regime. It neither assumes approximate spherical signs are exact nor proves that the necessary depth configuration is impossible.

## 1. Radius chart stock and local parameter tests

Let P be N distinct physical 3D labels and F a family of actual ordinary sphere traces with one consistent open/closed membership convention. All original eligible balls B have at least k physical labels, R=N/k, and positive radii in a fixed interval [r_min,r_max]⊂(0,∞). Define
                   L = 1+ceil(log_2(r_max/r_min))+O(1),
the number of dyadic scale classes used below. The argument counts L explicitly; no data minimum spacing is needed. For a true ball B(c,r), choose one dyadic side length a with 8r≤a<16r. Use the eight Cartesian grids with shifts 0 or a/2 independently in each coordinate at this scale. Each coordinate projection of B has length 2r≤a/4; one of these two shifted grids has no dividing wall on its closed projection interval (their walls alternate at separation a/2). Thus one of the eight grids contains the entire actual ball, including its boundary, in the interior of a single cube Q of side a. Fix a deterministic such cube for each B. Ordinary half-open cell assignment of stock labels causes no boundary issue for B. Every stock label has exactly one cell in each grid and therefore belongs to at most 8L grid cells when profiles over all used scales are considered.

In each cube Q normalize physical points by the exact local Euclidean similarity p↦(p−o_Q)/a, with o_Q its corner or center chosen consistently. The normalized actual ball B has center in a fixed bounded region (e.g. within sqrt(3) of its corner) and radius ρ∈[1/16,1/8]. Its homogeneous power parameter q=(1,−2c',||c'||²−ρ²) obeys 1≤||q||∞≤C_0, absolute C_0. The same local normalization can be used for any other actual ordinary ball C, even if its center/radius is unbounded or C extends far outside Q.

Fix L0 affine parameter hyperplanes in the normalized q0=1 chart of each cube; they may be the same list in each local coordinate chart or differ arbitrarily. Let an original ball B be locally eligible if it admits an actual ordinary C of such that
       |I_B∩I_C| ≥ α |I_B|,       |I_C∩P∩Q| ≤ H |I_B|,
and the straight segment between their **locally normalized actual** power parameter vectors meets one selected affine slice of Q. No bound on the global outside-Q inventory of C is needed. Then all these original eligible rows have a physical strong net

           O((R/α) ln(2 L L0 H/α)).                         (1)

The constant is absolute for fixed original range VC dimension.

Proof: use the exact parameter interpolation formula inside this Q. It preserves all shared original true hits (which all lie in Q because B is contained) and introduces no point outside the union of original B,C traces, with the same boundary convention. Restrict the resulting auxiliary slice range to P∩Q, then to one fixed sign class of its affine score normalization so the proxy is a three-dimensional halfspace as in the preceding overlap-interpolated theorem. Some such sign class retains ≥α|I_B|/3 hits and the entire proxy footprint has ≤(1+H)|I_B| labels. On any m-label substock, shallow trace counts for that cube/slice/sign class are O(m_Q(j+1)^2) where m_Q is its population in Q. Summing over the L0 slices, sign classes, eight shifts and all scale cubes costs
               O(L0 L m (j+1)^2),
since each physical label is counted in at most 8L cells. Empty traces contribute only one; no number-of-cells or coordinate-precision factor enters the coefficient. The main monograph's 10-proxies theorem gives (1) with a=α/3 and b=1+H. This is a local **union inventory** control, not a claim that projecting or cropping the original spheres preserves all signs globally.

## 2. A short-radius-window full-log inverse in local coordinates

Suppose F is hard with τ(F)≥c R lnR as R→∞, and L=R^{o(1)}. This hypothesis holds for a polynomially many-bit radius spread in the original C2 N=Θ(R lnR) regime; in particular if all positive squared radii are rational B-bit with B=O(log N), then L=O(B). It also holds on any fixed span of positive radii. Original data coordinates and center precision need NOT be restricted by (1); actual squared-distance labels are used throughout.

Choose m0=ceil(R^δ), H=R^δ for a sufficiently small fixed δ(c,α)>0. At each chart use the O(m0) hyperplanes q_i=(j/m0)q_l (i≠l, |j|≤m0) restricted to q0=1. Equation (1) permits removing all eligible B at cost ≤(c/4)R lnR for large R, because log L=o(log R). The residual still costs ≥3cR lnR/4. As in the preceding global parameter lemma (but now in B's local cube similarity chart), for EACH residual actual B and ANY actual C with
          |I_B∩I_C|≥α|I_B|,  |I_C∩P∩Q|≤H|I_B|,
their local projective normalized parameter vectors must lie in the same unique open cell and obey
                      ||u_Q(B)−u_Q(C)||∞ ≤1/m0,             (2)
where u_Q=q'/||q'||∞ after the exact physical similarity rooted in cube Q. Otherwise the segment crosses one of the listed chart slices, contradicting B's surviving eligibility. The normalized weights here are localized to B's own radius scale, not globally normalized original coordinates where huge translations or tiny radius can make the parameter differences invisible.

We can also remove heavy balls of mass >Ak at cost ≤(c/4)R lnR by the generic VC gate for sufficiently large fixed A(c), if useful for comparing α|I_B| with αA k. This is optional and independent of the local sliced proof.

## 3. Actual internally tangent subballs force angular-parabolic shallowness

For a residual actual B of center c and radius r and ANY unit direction n, define the genuine internally tangent ordinary ball
              C_t = B(c+t r n, (1−t)r),      0<t<1.
Its physical geometry is exact: an internally tangent homothetic ball is contained in B by triangle inequality, for both consistent open and closed conventions. Consequently its local inventory in Q is at most |I_B| (indeed all C_t labels are in I_B). In B's local Q coordinates, both actual centers of B,C_t are bounded and radii ≤1/8, so their q vectors have sup norm ≤an absolute C_1. Their q0 is one. If (2) held between these two parameters, then their affine-normalized original local q vectors differ in every coordinate by at most C_2/m0: recover q_i=u_i/u_0 and note u_0≥1/C_1, so
         |q_i−q'_i| ≤ C_1|u_i−u'_i|+C_1²|u_0−u'_0|.
But the local center displacement has norm t r/a≥t/16, hence some center coefficient q_i=−2c_i' differs by ≥t/(8sqrt(3)). Thus there is an absolute C_3 such that any t>C_3/m0 yields a normalized parameter separation larger than 1/m0. Choose t0=(2C_3+1)/m0, which is ≤1/4 for sufficiently large R. If |I(C_t0)|≥α|I_B|, then C_t0 would qualify as an overlapping locally sparse partner and violate (2). Therefore for every direction n simultaneously,
                    |I(C_t0)| < α |I_B|.                    (3)

For u=p−c, its actual physical sphere power satisfies the exact identity
 F_{C_t}(p)=(1−t)²r²−||u−t r n||²
           =F_B(p)−2t r(r−n·u).                            (4)
Hence a stronger geometric form of (3) is that fewer than α proportion of actual hits obey
                F_B(p)>2t0 r(r−n·(p−c))
for any fixed n (using ≥ if closed).

For any angular cap on B's sphere of unit-direction chord radius 0<s≤2 centered at n, let p be an actual interior hit with u≠0 and v=u/||u|| satisfying ||v−n||≤s. Its actual radial depth is d_p=r−||u||. Then
   r−n·u = d_p+||u||(1−n·v) ≤ d_p+r s²/2,
   F_B(p)=d_p(r+||u||)≥r d_p.
If d_p>2 t0 r s², since t0≤1/4 we have
 F_B(p)−2t0 r(r−n·u) ≥ r[d_p(1−2t0)−t0 r s²]>0,
so this actual hit lies in C_t0. A center point u=0 can separately be included in every C_t0 if present; it does not weaken the bound on angular-cap noncenter hits. Thus for EVERY cap center n and EVERY angular scale s on every unhit original sphere B,
    # {p actual hit with ||(p−c)/||p−c||−n||≤s,
                         d_p>2 t0 r s²} < α |I_B|.           (5)

In words: a local true-mark group with spread s cannot have a substantial portion of its mass at actual radial depth larger than O(R^-δ r s²). This is a genuinely angular-dependent factor: in a narrow cap it demands much less radial depth than the ordinary concentric relative shell condition. We used actual internally tangent subballs with globally no new stock labels to enforce it, not an imagined shift of per-label power or an independent perturbation of outer signs.

This statement is consistent with near-spherical dense near-miss configurations and could hold for some cheap disjoint local banks. It is necessary, not sufficient for full logarithmic cost. It controls depth at any prescribed angular scale, but does not guarantee every hard row has a rich cap at a tiny polynomial angular scale. Thus one cannot substitute an exponentially small angular cap s while assuming it contains αk labels. Nor does this prove general C2 short-coordinate impossibility: actual depths may be very small within their bit budget.

The bounded logarithmic radius-window requirement L=R^{o(1)} is essential to this proof. For arbitrary free-radius representatives over enormously many different scales, the naive grid membership catalogue can make log L comparable to log R or worse. The theorem does not replace that condition by a stock diameter bound or infer it from coordinate spacing alone. It is distinct from the global parameter rigidity (precision-free even at arbitrary radius spread).

## 4. Exact actual geometric controls

Run node check.js. Nine physical integer 3D stocks, 189 actual sphere radii/centers spanning many dyadic scales, 189 true padded-cell certificates, 7,938 physical stock membership checks and 24,192 actual grid-level label incidences verify the shape-independent counting interface. The exact rational tangent test checks 2,835 actual internally tangent sphere configurations in five rational unit directions, 119,070 exact actual sphere power identities, 76,485 original outside-site containment checks, and 2,835 normalized-local parameter separations. A separate rational spherical direction and specified true radial depth bank gives 615 exact point configurations and 151 actual parabolic depth certificates, all of which physically lie inside their internally tangent C_t. The finite tests validate local coordinate, tangent geometry and angular-depth proof interfaces, not the asymptotic VC sampling constants or existence of a full-log hard sample.
