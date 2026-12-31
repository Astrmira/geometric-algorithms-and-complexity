# Exact anisotropic secant normalization for near-plane and near-line column geometry

This extends the prescribed dyadic-table common-chord obstruction into a controlled near-perpendicular regime. The actual Euclidean sphere signs are never replaced by limiting cylinder signs. The extra assumption is **coherent scaled flatness of all relevant horizontal ancestor anchor clouds**, which was NOT established by the prior global short-chord degeneracy theorem (that one supplies local bottom components only). This distinction is essential. The result covers exponentially tiny physical apertures provided the rescaled aperture and full ancestor coherence hold; the unrestricted degenerate branch remains open.

## 1. Exact transformed geometry

Let H be a fixed linear subspace of R³ of dimension r∈{1,2}, F=H^⊥, and write physical points as (x,y)∈H⊕F relative to a fixed origin. Use a fixed small δ>0 and the invertible scaling
      T_δ(x,y)=(x,y/δ),     p' = T_δ p = (x,Y).
The actual physical squared norm in this chart is
      r_δ(p')² = ||x||² + δ² ||Y||².                         (1)
Use G_δ for this positive definite quadratic form; its zero-δ limit is not substituted in the proof.

Assume original physical columns are individually collinear with unit longitudinal directions d_t=(d_{H,t},d_{F,t}) satisfying ||d_{H,t}||≤Cδ and ||d_{F,t}||≥c>0 for fixed C,c. For a physical query center c_B and its actual radius r_B, the power becomes EXACTLY
      F_B(p') = -r_δ(p')² + 2 c'_B·p' + K_B,
      c'_B=(c_{H,B}, δ c_{F,B}),    K_B=r_B²−||c_B||².
A physical column's centers consequently map to a line in coefficient space with direction proportional to
          w_t=(d_{H,t}/δ,d_{F,t}) ,
whose norm is bounded above and below by fixed constants. Its longitudinal scalar score is w_t·p' (the original physical d_t·p equals δ w_t·p'). This is still the true sphere inequality. It has a common positive definite metric in transformed point coordinates and arbitrary individual intercepts/radii.

For a fixed physical chord A,B, translate midpoint to origin and let A',B'=±E in the chart. The physical half-chord length is ℓ=r_δ(E). If w_t·E≠0, let Q'_t be the intersection of the actual transformed coefficient-center line with E^⊥. Changing the base point of this affine line changes the anchor graph by just an affine function of w_t·p'. With base Q'_t the two chord endpoint graph values are exactly ℓ². The secant identity is
          D_t(p') = ℓ² − r_δ(p')² + 2 Q'_t·Z',
                       Z'=proj_(E^⊥)p'.                        (2)
It is the same common-plane reduction as before even though the original physical lines can be exponentially near-orthogonal to the physical chord. Crucially Q'_t is an intersection in coefficient space, not a physical ball center intersection in an untransformed Euclidean plane.

For input bit estimates, fix an orthonormal frame and δ of fixed algebraic degree and bit-height O(b+m), as when δ is a dyadic exp(−Θ(m)) and the frame comes from a fixed number of short anchor vectors. All transformed data, actual query coefficients, nonzero scalar/secant values and Q'_t obtained by fixed algebraic operations retain fixed degree and log-height O(b+m). This technical restriction avoids an unaccounted enormous real change-of-coordinate complexity.

## 2. A sufficient ancestor-flatness and rescaled aperture assumption

Use the exact dyadic prescribed table extraction of the previous transverse-chord obstruction (q=16,m=floor(d/15)), all required horizontal singleton anchors. Suppose along its allowed horizontal blocks I, the physical anchor cloud satisfies the **coherent scaled diameter** condition
                      diam(T_δ I) ≤ K diam(I)                (3)
for one fixed K. Equivalently it is sufficient that the flat-coordinate spread within each actual block is O(δ diam(I)). The flat-coordinate offset may differ between disjoint blocks; for a block containing the reference chord midpoint it can be eliminated by that actual translation. This is much stronger than every individual bottom block containing some small nearly planar connected component; the latter does not bound an ancestor containing multiple distant components.

Use the same short physical reference chord requirement in every allowed bottom block as in the previous transverse theorem, but impose the aperture in rescaled coordinates: for an exp(−o(m)) fraction of the selected actual vertical columns,
       |w_t·E| / (||w_t|| ||E||) ≥ exp(−m/100).               (4)
The physical aperture |d_t·(B−A)|/||B−A|| may be much smaller by a factor δ. The chord endpoints and favorable columns may depend on each bottom block.

For r=2 (a near-plane stock and near-normal column directions), under (1)–(4) the actual finite prescribed sphere table still requires Ω(d²) both-end bit bound b. This holds even with unbounded number of different line directions, and with δ exponentially small. It is an alternative to the original physical aperture hypothesis, not a deduction that it always holds.

For r=1 (near-line anchors, columns near the orthogonal 2-plane), the same proof gives a clear additional alternative: after the random-chain/common-two-layer/band selection, the dense set of occupied later vertical prefixes cannot have direction-diverse retained matching columns in more than q^(j−Ω(m)) of its prefixes. A prefix is called direction-diverse if among the retained matching t's before reducing to one representative per j-prefix there are two whose flat direction vectors in F satisfy
                       |det(d_{F,t},d_{F,t'})|
                                  ≥ exp(−m/100).             (5)
Their earlier ancestor prefixes are also diverse. Thus in a hypothetical short-bit realization obeying (3)–(4), almost every late prefix in that dense retained group must have its matching column flat directions nearly parallel to one another (projectively). This does not yet prove the near-line case impossible with arbitrary column directional variability.

## 3. Why the stochastic chain and local estimates remain true

In transformed coefficients the singleton anchor tests are exactly f_t(p')<L_{s,t}(w_t·p'), with f_t=r_δ(p')²−2 c'_{0,t}·p'. Nothing in the convex-anchor order argument uses the quadratic form being the identity matrix. Exclusive anchor tests still force distinct projected coordinates, ordered supporting affine lines, strict convexity of their values, and each dyadic horizontal block a contiguous interval for that particular t. The positive curvature span W_I(t) is defined from these scalar actual anchor graphs. Its children still obey Σ sqrt W_child≤sqrt W_parent. The bounded-height W ranges remain O(b+m) in logarithm, so the earlier random horizontal chain gives two good layers i in [m/2,5m/8] and j in [3m/4,7m/8], centralized both consecutive steps, no tiny-bearing parents there, and the same shrink estimates. Averaging over columns, intersecting (4), selecting common i,j and five W bands loses only an exp(−o(m)) fraction of columns. Choose a dense J0 and one retained representative per occupied late prefix. Keep track of the other retained matching columns for use in (5). This stage makes no common horizontal order or parallel transverse coefficient assumption.

The local matching/nonmatching secant score inequalities remain identical, because their proof uses only the actual scalar convex anchor sequences, fixed chord secant, and strict incidence signs. They use W'≍w_{a+1} and g≍exp(−2αm)w_a at a∈{i,j}, α=1/100. In particular row p at a matching column has its projected scalar u=w_t·p' inside its parent anchor span (the selected chain's central child provides outside neighbors on both sides). Actual D_t(p') is bounded between g and C W' for matching and at most g/8 for nonmatching columns. Parent anchor D_t values have modulus ≤C W'. This proves the needed true prefix separation in the actual effective planar Q'_t coordinates by (2).

The three exceptional-prefix counts of note 90 depend only on this gap and anchor score bound and the common-plane expression D=2Q'·Z'−r_δ²+ℓ². Put
     R = max_parent anchor p_s' r_δ(p_s'),  U=max_parent anchor ||Z'(p_s')||.
For any fixed sufficiently large C0, all but O((1+b+m)W'/g) occupied prefixes satisfy
                 ||Z'||>10U,   r_δ(p')>C0 max(R,sqrt(W')).    (6)
In detail the small-||Z'|| exception derivation is unchanged; replacing the threshold 4 in the two small-r exceptions of note 90 by C0 merely enlarges the constants in the multiplicative component group bound and the inverse projection group bound, since there r_δ²≤C0² max(R²,W'). Their determinant/sign comparison counts and factor W'/g are unchanged. There is no use of the original rank3 metric at this interface beyond the actual score formula and fixed height ranges. For sufficiently large m this count is ≤q^(m/16) at each chosen layer. The short chord measured physically gives ℓ≤R/4 in any parent containing it.

## 4. Restoring control of actual radius by the rescaled transverse vector

For a parent containing the chord midpoint, (3) gives ||p_s'||≤2K R for every parent anchor. Since u=w_t·p' is in the parent's actual projected anchor span for any retained matching column satisfying the centralized chain, and ||w_t|| is bounded, we have
                       |w_t·p'|≤C_1 R.                      (7)
This is a real score bound, not a limiting or formal power-series equality.

In the near-plane branch r=2 the flat variable Y is scalar. With |d_{F,t}|≥c and ||d_{H,t}/δ||≤C, equation (7) implies
                  |Y|≤C_2(R+||x||).
Since ||x||≤r_δ(p'), a nonexceptional row satisfying (6) has
                       ||Z'|| ≤||p'||≤C_3 r_δ(p').            (8)
This handles precisely the possible blowup of the scaled flat coordinate; it cannot blow up independently of physical tangent displacement when the matching column direction has its nonzero flat component.

In the near-line branch r=1, for a diverse occupied prefix there are two retained matching t,t' from before the singleton selection. Their chains are both centralized at this same layer, so (7) applies to both. Solve two linear scalar inequalities/equations for the TWO flat coordinates of Y; the 2×2 determinant lower bound (5) and bounded coefficient norms give
                  ||Y||≤C_2 exp(m/100)(R+||x||),
so (8) is replaced by
                       ||Z'||≤C_3 exp(m/100) r_δ(p').         (8')
No such assertion follows from one flat direction; a component orthogonal to it may be arbitrarily large even if actual metric weights make it physically short.

The reverse comparison uses rescaled aperture in either case. Choose any matching representative t satisfying (4). The scalar u lies in an interval between two projected parent anchors: there is a convex combination p'_0 of two parent anchors with w_t·p'_0=w_t·p'. Then p'−p'_0 is perpendicular to w_t. On this plane the Euclidean map proj_(E^⊥) has minimum singular value ≥exp(−m/100) by (4). Also ||p'_0||≤2K R and ||Z'_0||≤U. Hence
    r_δ(p')≤||p'||≤2K R+exp(m/100)(||Z'||+U).
Here r_δ≤||·|| uses δ≤1. Choose C0>4K in (6) and use ||Z'||>10U, obtaining
                       r_δ(p')≤ C_4 exp(m/100)||Z'||.         (9)

This is the crucial quantitative repair of the physical near-orthogonality case under the added ancestor coherence. It does not assume the actual directions are exactly parallel or that the actual sphere metric is rank-deficient. It uses the transformed longitudinal constraints themselves, with a necessary additional mode in the rank1 tangent case.

## 5. Common planar support and final contradiction/direction diversity constraint

As before, take the convex polygon of the retained Q'_t coefficients. Every occupied late prefix has a unique representative and local score separation so these are strict convex polygon vertices; each earlier prefix is a consecutive block. For a nonexceptional matching row n'=Z'/||Z'||, the positive support height H(n') obeys
                   H(n') ≍ r_δ(p')²/||Z'||.
This follows directly from (2), the actual matching lower/nonmatching upper D gaps, and r_δ²≫ W',ℓ² in (6). Its logarithmic range is O(b+m), because nonzero fixed-degree coordinates have that log-height. Apply the common support-height marker construction of note 90/85 on this polygon. Apart from O(1+b+m) earlier i-prefix arcs, all descendant relevant H values in one i-prefix differ by only an absolute factor.

In the near-plane case (8),(9) give c||Z'||≤H≤C exp(2m/100)||Z'||. In the near-line diverse case (8'),(9) give c exp(−2m/100)||Z'||≤H≤C exp(2m/100)||Z'||. So in a marker-free nonexceptional parent and nonexceptional descendant, both satisfying the respective bounds,
      ||Z'_j|| / ||Z'_i|| ≤ C exp(2m/100) (plane),
      ||Z'_j|| / ||Z'_i|| ≤ C exp(4m/100) (diverse line).
The same planar extreme-point comparison as before says any descendant containing neither of the two ancestor extreme vertices has advantage at most O(W_i'/||Z'_i||). Its required actual gap advantage is ≥g_j/(4||Z'_j||). The stochastic width chain ensured
              g_j/W_i' ≥ c exp(−2αm)16^(m/16−O(1)),
whose log is >0.15m−O(1), much larger than both 0.02m and 0.04m. Thus each marker-free earlier prefix satisfying the controlled norm bounds can have at most two later nonexceptional descendants satisfying them.

For the near-plane branch every relevant nonexceptional prefix satisfies the controlled norm bound. Counting exceptional earlier parents (≤q^(m/16)), marker parents (O(b+m)), and exceptional later prefixes gives
      # occupied j-prefixes ≤ 2q^i + (q^(m/16)+O(b+m))q^(j−i)+q^(m/16)
                        = q^(j−Ω(m)),
contradicting q^(j−o(m)) retained j-prefixes. This proves the claimed quadratic-log conditional bit obstruction. In the near-line branch use this same count on **diverse** nonexceptional later prefixes only: any ancestor of a diverse descendant also has the two independent actual retained matching columns, so it has (8'). The entire bound therefore applies to the number of diverse later prefixes. This proves the stated extreme concentration alternative. We never use absent pairwise matching scores after compression; the two original columns remain available for these actual geometric inequalities even when only one representative is kept for the support polygon.

The bit hypothesis here is on both ends with bounded-height frame/scaling. A data-only extension can in principle reconstruct individual column parameters while imposing the fixed-frame near-normal and rescaled-aperture inequalities, as in the previous coupled proof; this note does not claim that extra one-sided reduction. We also do not claim (3) or (4) follows automatically from the prior global chord-degeneracy theorem. Coherent ancestor thickness, the transformed directional aperture, and the diversity constraint are explicit remaining issues.

## 6. Exact limit check and physical controls

For any true original tests in this chart the rank-deficient formal limiting score, if one drops the flat square term, is
    F_0(p') = F_δ(p') + δ²||Y||² .
Consequently true positive marks stay positive, and true misses stay misses only when F_δ is at most the negative of the dropped quantity (with boundary conventions); a real miss near the sphere can flip. This is a one-sided error identity, not a license to infer stability from small δ or near-planarity alone. A physical sphere example with actual p=(0,0,3), center 0 and radius squared 8 has power −1 while its rank-2 limit is +8 if the z-square is dropped.

Run node check.js. The exact integer reference covers 24 real geometry banks (12 near-plane with one flat coord, 12 near-line with two independent flat matching directions), 24 physical angles with tiny actual aperture but robust rescaled aperture, 216 actual transformed center-line identities, 6,480 direct sphere comparisons and common-chord secant identities, 408 far matching physical projection bounds and 408 rescaled chord norm comparisons. The dropped-flat-square difference is independently checked in all actual tests; a separate explicit real sphere miss flips if one assumes a limiting rank reduction. Another physical fixture with one flat direction constructs a far matching projection whose other flat coordinate makes the normalized metric ratio squared exceed 10,000, verifying why the near-line mode requires two independent directions. These are interface controls, not short-bit table realizations.

The strongest remaining gap is geometric coherence of *many hierarchical parent blocks*, not merely the existence of a dense near-plane component in one bottom block. A bounded-diameter graph fact useful for attempting a further extraction is that in any physical anchor block, connecting pairs of distance≤diam/4 has at most 729 components and every shortest path within a component has at most 1458 edges: every other vertex along a graph-shortest path must be farther than diam/4 from all other such vertices, otherwise there is a shortcut, so the same disjoint-ball packing applies. Therefore prior near-plane chord thickness estimates on a bottom block do apply to an exponentially large anchor population inside each component with a **dimension-only** path multiplier, not a factor equal to the number of anchors. It remains nontrivial to extract a synchronized sufficiently deep horizontal hierarchy within such a component and preserve the thinness at every one of its ancestor scales.
