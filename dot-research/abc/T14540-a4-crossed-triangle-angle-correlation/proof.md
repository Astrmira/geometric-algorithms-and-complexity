# A4 — crossed-triangle correlation forces quartically many non-right-angle crossings

Use the strict convex simple-crossing m-gon V, its eligible K₂ core, and any feasible angle/shaving structure from A4-shaving-angle-structure-flip-transport. All angles below are normalized by π. We prove a universal fourth-order constraint on the angle allocation, for fractional as well as integer shaving. In particular, any integer shaving certificate has at least

                        (0.0095965565...−o(1)) m⁴

degenerate inner-crossing rhombi, where the precise leading constant is given by the integral equation below. This is a **necessary lower bound**, and the coefficient is sharp only for the explicitly stated single-correlation relaxation, not claimed attainable by any actual angle assignment. The result does not establish existence of continuous or integer shaving. For a fractional feasible structure, at least the corresponding fraction of aggregate twice-normalized absolute angle deviation from the all-right-angle assignment is necessary, even if none of its rhombi individually degenerates.

## 1. Actual three-chord triangles and local angle constraint

For any six original vertices a,b,c,d,e,f in cyclic order, the three chords (a,d),(b,e),(c,f) are mutually crossing. Conversely any three mutually crossing chords have six distinct endpoint vertices and exactly this pairing (each chord has two of the other four endpoints on either side). Thus there are exactly C=binom(m,6) such triples. They consist of long chords, since each has at least two strict intermediate original vertices on both arcs. Their three mutual crossings are distinct by simplicity, all strictly inside K₂, and form a genuine convex triangle T. Since K₂ is convex, T lies entirely inside its interior. By the earlier Euler additivity of the angle-deficit masses for polygons bounded by chord segments, including straight-side subdivision vertices,

                         M(T)=2(1−θ₁−θ₂−θ₃)≥0,              (1)

where θ_i are the actual formal **interior angles** at its three true crossing corners. All other intermediate crossings along its sides cancel through angle supplements.

For integer line-null shaving, wedge recovery gives θ∈{0,1/2,1} at each crossing. Thus at least one of the three mutual crossing corners in (1) has θ=0; the corresponding crossing's rhombus is degenerate in the dual metric. Consequently the set of degenerate inner crossings is an edge transversal of every triangle of the original long-chord crossing graph. This is stronger than merely hitting elementary triangular cells or the paths of three intact hyperplanes.

At crossing of chords (a,c),(b,d), cyclic a,b,c,d, let t₁,t₂,t₃,t₄ denote the numbers of strict intermediate original vertices respectively between a,b; b,c; c,d; d,a. Their sum is m−4. A third chord crosses both iff it connects one vertex of opposite gaps 1,3 or opposite gaps 2,4. Therefore this crossing belongs to exactly
                      t₁t₃+t₂t₄ ≤ floor((m−4)²/4)
such triples of chords. Each degenerate crossing can cover at most that many. With D the number of degenerate inner crossings in an integer certificate, for m≥6 this already gives

                   D ≥ ceil(C / floor((m−4)²/4))
                     = (1/180−o(1))m⁴.                       (2)

## 2. Exact signed imbalance correlation

Choose the angle θ_e of crossing e between the rays to a and b (and hence the opposite rays to c and d); the alternating corner angle is 1−θ_e. If the third chord joins gaps 1,3, the triangle corner at e must be one of the alternating sectors 2,4. Indeed after an invertible affine transformation put the two crossed chord lines on the horizontal and vertical axes meeting at the origin, with rays a,b forming, say, the southwest quadrant and c,d northeast. The third segment joins those opposite open quadrants; both its coordinates pass monotonically through zero, not at the same point by simplicity. Its two axis intersections lie in the two neighboring rays forming either southeast or northwest corner. The other opposite-gap pairing 2,4 analogously uses a sector 1,3. Thus exactly t₁t₃ triangles use 1−θ_e and t₂t₄ use θ_e at this crossing. This use of opposite-sector equality is independent of the geometric crossing ordering.

Put δ_e=θ_e−1/2 and w_e=t₁t₃−t₂t₄. Summing all three true angles over all C triangles gives

      Σ_T Σ_{corners of T} θ
        = Σ_e [t₁t₃(1−θ_e)+t₂t₄ θ_e]
        = (3/2) C−Σ_e w_e δ_e,

since every three-chord triangle has exactly three distinct crossings. By (1) we obtain the **exact identity**

                   Σ_e w_e δ_e = (C+Σ_T M(T))/2 ≥ C/2.      (3)

Orienting the crossing differently changes both w_e and δ_e by sign together; its product is invariant. This is a signed correlation between the geometric formal angles and the cyclic combinatorial gap products. It uses nonnegativity of each actual triangle's mass and preserves their total, not just the degree inventory.

For any feasible fractional structure set a_e=2|δ_e|∈[0,1]. Then (3) implies

                            Σ_e a_e |w_e| ≥ C.               (4)

For integer carving each a_e is 0 (right angle) or 1 (degenerate), so Σ a_e=D. For fractional carving Σ a_e measures aggregate twice-normalized deviation from the right-angle baseline. We may include in the sums all binom(m,4) original disjoint chord crossings: those on the core boundary involve an ear chord, so the two adjacent gaps on one cyclic arc of some crossed chord are both zero; w_e=0 in each case, and its angle is prescribed right, a_e=0. This padding is convenient for exact counts.

## 3. Exact finite weights and moment bound

Let X=binom(m,4). Associate to each unordered cyclic quadruple its absolute imbalance |w_e|. To find the strongest integral lower bound on D using (4) alone, sort these X nonnegative integer weights in descending order and let L_m be the least number whose sum is at least C. Then D≥L_m. The corresponding real-capacity lower bound on Σ a_e allows a fractional final weight in this sorted list. This is exact for the single linear constraint (4) with a_e∈{0,1} (or [0,1]), not necessarily attainable with the individual triangle and cell nonnegativity constraints.

A convenient exact independent bound follows from Cauchy–Schwarz:

                          D ≥ C² / Σ_e w_e².                 (5)

The same bound on Σ a_e follows from (4) and Σ a_e w_e²≤Σ w_e². For any rotation-invariant function of cyclic gaps, the unordered quadruple sum equals m/4 times the sum over all weak compositions (t₁,t₂,t₃,t₄) of m−4: choose a starting original vertex in m ways and the four gaps, counting each quadruple at its four possible starts. Absolute imbalance and even powers are rotation-invariant. For the exact square sum, use the generating functions Σ_{t≥0}t z^t=z/(1−z)² and Σ_{t≥0}t² z^t=z(1+z)/(1−z)³. Writing the coefficient at degree m−4, the composition sum of t₁²t₃² is

                     binom(m+1,7)+2binom(m,7)+binom(m−1,7),

while the composition sum of t₁t₂t₃t₄ is binom(m−1,7). Expanding w² and multiplying m/4 yields

                Σ_e w_e²=(m/2)[binom(m+1,7)+2binom(m,7)].     (6)

Take the usual zero convention for binomial coefficients when the top integer is too small. Equations (5-6) give the stronger asymptotic lower bound (7/1080−o(1))m⁴.

There is a fourth-moment bound too: normalized cyclic gaps converge to the uniform distribution on the three-dimensional probability simplex, the Dirichlet(1,1,1,1) law. For its coordinates x_i, E[Π x_i^{p_i}]=6Π p_i!/(3+Σ p_i)! for nonnegative integer p_i. Directly expanding (x₁x₃−x₂x₄)^4 gives E|w/m²|⁴→1/6930. Hölder (using 0≤a≤1) in (4) implies

      Σ a_e ≥ C^{4/3}/(Σ |w_e|⁴)^{1/3}
              = ((6930/810000)^{1/3}/24−o(1))m⁴
              ≈ (0.0085219339−o(1))m⁴.

The inequalities are valid independently of the eventual asymptotic refinement.

## 4. Optimal asymptotic bound for the pure correlation relaxation

For the limiting uniform simplex x, write
        r=x₁+x₂, c=x₁+x₄, a=x₁.
Then x₁x₃−x₂x₄=a−rc; the density in coordinates (r,c,a) is 6 on
        0≤r,c≤1, max(0,r+c−1)≤a≤min(r,c).
This is a unit affine Jacobian. The positive determinant's maximum at fixed r,c is min(r,c)−rc. By swapping r,c and changing a sign of the determinant via swapping coordinate labels, the distribution of the absolute determinant W=|x₁x₃−x₂x₄| has for 0≤z≤1/4 the tail formulas

        P(W≥z) = 24 ∫_{r,t≥0,r+t≤1} (rt−z)_+ dr dt,
        E[W 1_{W≥z}] = 12 ∫_{r,t≥0,r+t≤1} ((rt)²−z²)_+ dr dt.     (7)

Here t=1−c in the half-domain r≤c; the factor 24 includes the original simplex density and the two symmetries. Integrating over a gives the first identity, and integrating the linear determinant value over a gives the second. At z=0, the moment is 12 ∫ r²t² dr dt=1/15.

There is a unique z_*∈(0,1/4) satisfying
                          E[W 1_{W≥z_*}]=1/30,               (8)
because the tail moment decreases continuously and strictly from 1/15 to zero (every nonempty open interval of determinant values between 0 and 1/4 has positive probability; no determinant value has positive measure). Let p_*=P(W≥z_*). For numerical evaluation, set a_z=(1−√(1−4z))/2 and b_z=(1+√(1−4z))/2. The two integrals in (7) reduce to differences over r∈[a_z,b_z] of the following antiderivatives, with prefactors 24 and 12 respectively:

      F_z(r)=r²/4−r³/3+r⁴/8−z(r−r²/2)+(z²/2) ln r,
      G_z(r)=r³/9−r⁴/4+r⁵/5−r⁶/18−z²(r−r²/2)+(2z³/3) ln r.

The exact definition is (7-8). Ordinary numerical evaluation gives z_*≈0.1040763114, p_*≈0.2303173565; these decimal values are illustrations, not replacements for the exact integral constant.

As m tends to infinity, the cyclic gap composition sum, normalized by X, converges as a Riemann sum (at scale m) to the uniform simplex law. In particular w_norm=|w_e|/m² has empirical distribution converging to W, and all bounded continuous integrals converge. Since C/(m²X)→1/30, (4) requires the selected weight per padded crossing at least 1/30−o(1). For any z>0 and any 0≤a_e≤1,

            (1/X)Σ a_e w_norm
                ≤ z(1/X)Σ a_e+(1/X)Σ(w_norm−z)_+.

Apply this at z_*. The last term tends to E[(W−z_*)_+]=1/30−z_* p_* by (8). Rearranging gives

                      liminf_{m→∞} (Σ a_e)/X ≥ p_*           (9)

for every sequence of feasible fractional angle structures of increasing size. For integer certificates Σ a_e=D, hence D≥(p_*/24−o(1))m⁴, approximately 0.0095965565 m⁴. For arbitrary fractional certificates it gives aggregate absolute deviation at least (p_*/2−o(1)) per crossing (angles normalized by π), approximately 0.1151587 on average. Omitting the O(m²) boundary-ear crossings instead of padding makes no difference to this asymptotic fraction.

The leading p_* is the exact optimum of the **single relaxed selection constraint**: selecting all empirical weights above any z<z_* has asymptotically enough total weight since its tail moment exceeds 1/30, with chosen fraction approaching p_* as z↑z_*. One can assign δ_e=±1/2 aligned with sign of w_e on those selected crossings and zero elsewhere to satisfy the bare correlation inequality. This is not a construction of feasible individual cell masses or triangle constraints, and does not make the lower bound sharp for actual carving.

## 5. Native exact controls

verify.py uses exact rational angular recovery from actual mass representatives on four physical generic stocks: an integer 8-stock made simple by rational perturbation, its exact split extensions n9 and n10, and the literal positive fractional13. It enumerates every physical three-chord triangle by its six original vertices, computes its actual mutual crossing corners and formal angles, and tests the exact angle sum and physical triangle mass with rational determinants. It also independently counts how many times each alternating crossing sector occurs and confirms the two opposite gap products. Tests: actual triangles 28,84,210,1716; triangle-corner checks 84,252,630,5148. Signed correlation and exact squared imbalance inventory equations pass; in integer banks every three-chord triangle has a degenerate mutual crossing. The actual degenerate counts 10,26,54 exceed the stronger pure sort lower bounds 8,17,30. In fractional n13 there are no individually degenerate angles but twice deviation total 191399681/952487, weighted twice absolute deviation 1795240645/952487, exact correlation 1787741197/1904974 and crossed-triangle mass sum 153273505/952487.

The exact gap-composition histogram (multiplicity m/4, all integral entries) is separately replayed for m=6,7,8,9,10,13,20,40,80,128, confirming (6) and calculating L_m. At m=128, the sorted lower bound is 2382889 degenerate crossings out of 10668000 padded crossings, versus 1410930 from the simpler triple-count bound (2). Native output is in replay.json. The finite controls establish neither actual sharpness at that size nor a universal positive shaving solution; the analytic inequalities prove the stated lower bounds.
