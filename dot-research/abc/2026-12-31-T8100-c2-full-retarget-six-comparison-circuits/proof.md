# Full line-direction retargeting: exact critical circuits with <=6 original comparisons

This strengthens c2_convex_retarget_direction_circuits to remove its fixed-new-longitudinal-center limitation. A candidate common direction now permits arbitrary independent movement of *every* ball center along its new line, in addition to a common offset and separately optimized radii. The exact direction cells need not be convex. Nevertheless their local exclusion admits a bounded physical certificate, and their area inverse remains valid. This concerns the specified ordinary 3D collinear-column dyadic table, not unrestricted C2.

## 1. Full direction feasibility as projected physical center cells

In one actual column let all original centers be c_s=o+λ_s v_t, with (v_t)_j=1 in one longitudinal chart. Every original ball has a nonempty proper trace on the real stock. For an actual comparison i=(s,p,q) with p an inside label and q an outside label, put
  a_i=2π(q−p) ∈ R²,
  b_i(v)=2v·(q−p) ∈ R,
  C_i=||q−o||²−||p−o||²,
  g_i=||q−c_s||²−||p−c_s||²=C_i−λ_s b_i(v_t)>0,
where π deletes coordinate j and v always has v_j=1. These are physical quantities, and strict positivity of g_i holds with either original open or closed convention.

For a candidate direction v, allow every new center
                       c'_s=o+Δ+µ_s v,
where Δ_j=0 is the same (arbitrary) two-coordinate offset for the entire column, and µ_s ∈ R is independently unrestricted for each sphere. Thus we do not keep their original longitudinal order, positions or spacing by assumption. Exact physical gap expansion shows that all original traces can be realized iff
                  a_i·Δ + b_i(v) µ_s < C_i    for every i.   (1)
If feasible, separately choose each squared radius strictly between the maximum actual inside squared distance and the minimum actual outside squared distance of that ball. This positive real squared radius preserves the full original trace regardless of boundary convention. Conversely the desired true sphere signs force (1). Geometrically each ball's true-trace center region is an open convex polyhedron in R³; we ask whether a common line of the target direction intersects every such center cell. No abstract signs are replaced by approximate geometry.

Let W_t denote the full feasible direction set in the fixed chart square (−4,4)² for original unit directions with |(d_t)_j|≥1/2. The original normalized directions lie in [−2,2]². W_t contains v_t and is open: at any feasible v fix a realizing Δ and all realizing µ_s, and the finitely many strict inequalities remain true on a small direction neighborhood. W_t contains the earlier fixed-longitudinal convex cell U_t, but may be nonconvex (the exact tiny two-ball fixture gives directions on both sides of an infeasible central direction). Thus we do not invoke the earlier convex triple count for W_t itself.

## 2. Fixed target direction: eliminate each ball's longitudinal freedom independently

Fix any real target v. In (1), for each ball s an index with b_i(v)=0 gives the direct constraint a_i·Δ<C_i. Positive b_i gives an upper bound on µ_s and negative b_i gives a lower bound. Every lower bound must be strictly below every upper bound. For a pair i,k of comparisons within this same ball s with b_i>0>b_k, set
   bar a=(-b_k)a_i + b_i a_k,
   bar C=(-b_k)C_i + b_i C_k.
Their exact eliminated inequality is bar a·Δ<bar C. These upper/lower pair tests together with the b_i=0 direct tests are sufficient as well as necessary: if both bound types exist their finite extrema have a strict gap; if only one type exists choose µ_s past its finite bound; if neither exists choose any µ_s. There is no tradeoff among µ_s because they are independent given Δ and v. Every eliminated constraint is a strictly positive combination of one or two original comparisons, all from the same original physical ball, with the combination's coefficient of µ_s exactly zero.

Now the remaining system is just a finite strict two-dimensional affine feasibility system in the common Δ. By precisely the strict positive-balance alternative from the predecessor packet, infeasibility is witnessed by a nonnegative balance of at most THREE of the eliminated rows (normalize the weights to sum one and take an extreme point of the balance polytope with three equations). Expanding them back to original comparisons gives weights w_i>0 supported on at most SIX actual inside/outside comparisons, involving at most THREE original balls, with
            sum_i w_i a_i=0,
            sum_{i from s} w_i b_i(v)=0 for every involved s,
            sum_i w_i C_i≤0.                                  (2)
These conditions are also directly sufficient to exclude v, since taking that positive combination of (1) would say 0<sum_i w_i C_i≤0. Thus (2) is an exact necessary-and-sufficient bounded-support certificate for full line-direction failure at any fixed v. At least two different original balls are involved; if the support were all from one s, the argument in §3 would give L=0 and contradict the strictly positive G. In particular any infeasible common direction is already infeasible for some at-most-three-ball subset of that column, witnessed by at most six real point-pair tests. This is a finite physical line-transversal Helly mechanism with explicit comparisons, not a fractional or approximate substitute.

Although weights depend on the tested direction v, the source comparisons and their true original g_i are unchanged. The two levels of positive balances are exact with zero longitudinal coefficients retained explicitly.

## 3. True critical gap identity after complete retargeting freedom

For certificate (2) define
                   G=sum_i w_i g_i>0,
                   L=sum_i λ_{s(i)} w_i a_i∈R².
Because b_i(v_t)=b_i(v)+a_i·(v_t−v), the per-ball longitudinal balances in (2) cancel every target b_i(v) term, and
  G = sum_i w_i C_i − sum_s λ_s sum_{i from s} w_i b_i(v_t)
    = sum_i w_i C_i + L·(v−v_t)
    ≤ L·(v−v_t) ≤ ||L|| ||v−v_t||.                            (3)
In particular L≠0. This is stronger than the predecessor's fixed-λ critical circuit in its physical interpretation: new centers were allowed *all* longitudinal positions and all common offsets before the obstruction was detected. Unlike that earlier circuit, the present weights also satisfy separate real longitudinal balance in each involved ball. A putative tiny gap arising from fixing the original spacing but repairable by moving positions along the new line is not counted.

This result does not assert each individual g_i is small in absolute scale, since positive weights may differ strongly. It bounds the exact combined weighted gap relative to the physical angular lever L. If only one ball were involved, L=λ_s sum_i w_i a_i=0, contradicting G>0. No use of a small-δ limit or replacement by an exact parallel configuration precedes this certificate.

## 4. Finite low-degree direction atlas

The full W_t need not be convex, but its open semialgebraic geometry has a particularly low-degree actual comparison description. Split the target chart by signs of the finitely many affine b_i(v); in each sign part, the eliminated one-row and two-row constraints above have coefficients (both bar a and bar C) affine in v. A strict two-dimensional system fails precisely through a positive balance supported on at most three such rows. The support-one case requires its two bar a components to vanish and bar C≤0. The support-two case requires two nonzero opposite collinear bar a vectors (determinant zero and appropriate component signs); choose positive cancelling weights proportional to the magnitudes of their nonzero common coordinate. The threshold weighted bar C is then of degree≤2 on each component-sign part. The genuine support-three vertex case has determinant weights cross(bar a_2,bar a_3), cross(bar a_3,bar a_1), cross(bar a_1,bar a_2), all nonzero of a common sign after cyclic orientation, and their weighted bar C threshold has degree≤3. Degenerate supports reduce to smaller ones, as in the predecessor Farkas proof.

Hence membership in W_t is fixed by the signs (including zero cases) of a finite set of polynomials of degree at most three in the two actual direction coordinates, together with the chart boundaries. The sign data use only a bounded number of original physical comparisons per polynomial. This yields a finite exact boundary atlas of lines, conics and cubics (in the sense of containment in their zero sets, ignoring identically-zero defining polynomials). With short rational physical data and a short pivot, all coefficient bits are O(b+1) by fixed-degree arithmetic; there is no claim the huge atlas is efficiently enumerable. The argument is sign-exact including singular parameter directions; an open-cell genericity assumption is unnecessary.

## 5. Exponentially small full-retargeting radius in a narrow direction cluster

Use the same q=16,m=floor(d/15), selected T=q^(3m) column representatives of the prescribed dyadic table, and the previously established sparse parallel direction theorem. Assume the original data coordinates have a rational bit bound b<c d² for sufficiently small absolute c, and allow arbitrary real original query parameters. (Both-end rational precision is a special case.) Set M=ceil(T q^(−m/32))−1. For any chart and any subcollection of columns eligible for it, the full W_t have point multiplicity at most M: otherwise retarget >M original columns to the very same real v using §1, with arbitrary new real longitudinal positions, offsets, and radii, keeping the original short data unchanged and preserving all needed actual signs. This contradicts the data-only sparse parallel-column theorem. This is stronger than requiring a common exact original direction or the earlier fixed-longitudinal U_t to overlap.

Define the full directional clearance
                   ρ_t=dist(v_t,R² \ W_t)>0.
Here W_t is clipped to (−4,4)², so ρ_t finite; chart boundary at distance≥2 from v_t. Positivity follows from openness and v_t∈W_t. Every open Euclidean disc of radius min(δ,ρ_t), for 0<δ≤1, lies in W_t. For any direction cluster of n actual original normalized directions at distance≤δ from v_*, all these discs lie in the disc of radius 2δ around v_*. Their actual multiplicity is bounded by M. Integrating physical direction-chart area gives
                   sum_cluster min(δ,ρ_t)² ≤4Mδ² .
No convexity of W_t or triple Helly inference is used. Thus at most 4M q^(m/64)=O(T q^(−m/64)) columns of any cluster can have ρ_t≥δ q^(−m/128). For every OTHER original column choose an infeasible actual target direction v at distance <δ q^(−m/128) from v_t; this is possible by the definition of distance and ρ_t strict below the threshold, and it lies inside the square. By §§2–3 it admits the full physical circuit of ≤6 comparisons / ≤3 balls, with both global transverse and per-ball longitudinal balances and
                          0<G/||L|| < δ q^(−m/128).          (4)
The same near-normal projective unit-cone conversion as in the predecessor packet gives δ=O(physical angular cone radius). The result is informative for any dense direction cluster containing far more than the exception count. In particular the clustered direction scale itself is already small, and precisely controlled *complete* line retargeting becomes impossible at an additional exponentially smaller angular displacement for almost every such column.

A query-only short bound with unrestricted original data admits the reconstructed-stock alternative in the predecessor's query-only supplement; the same data reconstruction preserves original queries and yields bounded-height coefficients in this low-degree atlas. We assert the main gap statement here for data-only short rational original data. We do not claim (4) for arbitrary original real data under only short original query parameters, and do not assert any unrestricted C2 lower bound. The ratio in (4) may be tiny consistently with linear bit-height, which is the remaining difficulty.

## 6. Independent physical replay and distinction from the fixed-longitudinal obstruction

Run node check.js. The independent exact BigInt/rational replay builds real ordinary 3D sphere columns and derives all actual maximal-inside/minimal-outside pair comparisons. For each candidate direction it eliminates each sphere's full longitudinal freedom, solves the strict two-coordinate offset system by independent Fourier–Motzkin, and reconstructs actual independent longitudinal positions, new centers and midpoint squared radii when feasible. It checks all new sphere memberships independently. For each failure it enumerates outer positive balances, expands to original physical comparisons, verifies all per-ball target longitudinal balances, the global transverse balance and direct impossibility (2), and the actual gap and squared Cauchy identity (3). Actual negative and positive controls include a tiny-direction full line failure at v displacement 1/100000, and the previous fixed-λ three-comparison fixture where all four tested directions in fact admit FULL retargeting. This confirms the earlier fixed-λ condition was genuinely weaker. Some actual random banks give six-comparison and three-ball certificates, although their minimality is not claimed by this search.
