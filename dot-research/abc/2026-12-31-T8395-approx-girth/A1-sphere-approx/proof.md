# A1: dimension-free additive approximate probe bound on full sphere despite exact affine obstruction

The previous exact sphere example C=1,D=d invalidated a universal exact certificate-square law for arbitrary affine offsets. This packet restores a quantitative **additive-approximate** result for bounded score coefficient norms, relevant to normalized ANN score comparisons. The parameter C is still the worst exact certificate cardinality on the entire residual sphere, not an approximate certificate complexity.

## 1. Model and result

Let finite exact scores f_i(w)=c_i+b_i·w on the entire residual unit sphere S^{d−1}, with arbitrary known real offsets c_i and a common known bound ||b_i||≤B. The allowed operations probe individual coordinates w_k exactly, at unit tariff. Let C be the worst minimum coordinate certificate cardinality for **exact any-max** as in the preceding packets. Given additive score tolerance ε>0, define D_ε as the minimum deterministic worst-case probes needed to return a label i whose score regret

    R_i(w) = max_j f_j(w) − f_i(w)

is at most ε.

Then for C≥1,

    D_ε ≤ min{ d, C(2C−1) + ceil(80 B² C / ε²) }.

If C=0 a common exact maximizer exists and no probes are needed. B=0 similarly trivial. In normalized ANN with true known residual scaling, coefficient norms are bounded (e.g. by one), so this is dimension-independent for fixed C and additive ε. It does not assert a bound on actual Recall@k or multiplicative Euclidean ANN without further distance-margin assumptions.

## 2. Spread-completion compatibility lemma

Suppose we have measured coordinate set A and know a nonempty actual sphere fiber. Its residual radius is r=sqrt(1−Σ_{k∈A}w_k²). Let m=d−|A| be the number of unmeasured coordinates. If m=0 or r=0, all scores already determined. Else choose a known actual sphere completion z using the measured values on A and spreading the remaining energy uniformly over every unmeasured coordinate:

    z_k = r/sqrt(m)   for k∉A

(any fixed sign pattern works). Choose an exact common-max certificate S_z,label i for z of size≤C. Let x be any other actual sphere query consistent with the measurements, and fix any exact certificate S_x,label j at x.

Assume their fixed coordinate assignments are compatible (no shared unseen coordinate with x_k≠z_k). We prove that i's regret at x is at most

    2 sqrt(5) B sqrt(E),    E = Σ_{k∈S_z \ (A∪S_x)} z_k² ≤ C r²/m.

This is a stability version of the earlier full-ball conflict lemma; unlike exact sphere compatibility it tolerates a small norm mismatch.

Sphere exact certificates also certify their closed **ball** coordinate slices, because a positive-dimensional sphere slice's convex hull is the closed residual ball and affine inequalities extend to the convex hull. Zero-radius or completely measured compatible slices are singletons, so this remains valid there.

Construct W by the actual x values on A∪S_x, the z values on S_z outside A∪S_x, and zero elsewhere. It agrees with both certificates wherever those assignments are fixed. Let

    O = Σ_{k∉A∪S_x} x_k².

Then ||W||² = 1 − O + E. There are three exact cases.

**O>E (strict interior).** W is inside the full ball and belongs to both ball coordinate certificate fibers. Thus i and j are tied maxima at W. Since j dominates i on the whole S_x ball slice and W is its relative interior, affinity forces equality on that slice, including x. Therefore i is actually a maximizing label at x, with regret zero. This also handles any tie at the original query.

**O=E (unit union).** W is an actual sphere point agreeing with both certificates, hence i maximizes there. The omitted portion of x has norm sqrt(O), and the inserted portion of W has norm sqrt(E), so ||x−W||≤2 sqrt(E). Every score difference f_u−f_v has Lipschitz constant at most 2B (offsets cancel in displacement), so R_i is 2B-Lipschitz. Consequently R_i(x)≤4B sqrt(E), which is within the stated bound.

**O<E (outside union).** W lies outside the sphere, and no exact joint completion of these two certificate assignments is implied. We can nevertheless construct an actual sphere point v matching S_z and close to x.

Write I=S_z\A, J=I\S_x. On A and I∩S_x the assignments already agree. Replace x's coordinates on J by z's values. The squared norm of this replacement part is E, whereas its prior x squared norm is ≤O<E. Thus the Euclidean cost of this part's replacement is at most sqrt(O)+sqrt(E)≤2 sqrt(E). Keep all measured coordinates A and common coordinates I∩S_x fixed.

On the remaining unmeasured coordinates outside I, rescale x's old residual vector to make total norm exactly one. The desired remaining norm is nonnegative because z is a valid sphere completion; the change in its squared norm is the energy difference on J, between zero and E. The absolute change in remaining norm is therefore at most sqrt(E). If this vector has zero norm the same bound follows by choosing any residual direction of the necessary norm (in the present strictly increased-J-energy case a positive old remainder is in fact necessary for feasibility). The resulting v is an actual sphere point with all S_z coordinates fixed to z, so i maximizes at v.

Changes on the two disjoint coordinate groups J and the remaining unseen complement have squared lengths at most 4E and E. Hence ||v−x||≤sqrt(5E), giving R_i(x)≤2 sqrt(5) B sqrt(E), as claimed.

This proves the lemma in all cases, including exact affine ties and heterogeneous known offsets. There was no assumption that x itself is near the uniform spread completion in the full coordinate space.

## 3. Approximate disjoint acceptable classes in any uncertified symmetric sphere fiber

For a fixed observed sphere fiber, let the center completion z0 use the observed values on A and zeros elsewhere. This center need not itself be on the sphere, but its affine offsets are known. Let i0 maximize scores at this center, so the effective offsets c'_i=f_i(z0) satisfy c'_i≤c'_{i0}.

Suppose no single label is ε-optimal at every actual sphere point of this fiber. In particular i0 has some actual consistent point x with regret R_{i0}(x)>ε. Reflect x's unmeasured coordinates, obtaining y with y_A=x_A and y_{A^c}=−x_{A^c}. This is another actual consistent sphere point because its norm is preserved.

If label k is ε/2-optimal at x, then

    f_k(x) ≥ max_j f_j(x)−ε/2 > f_{i0}(x)+ε/2.

By reflection of residual coordinates and the center's offset order,

    f_k(y)−f_{i0}(y)
       = 2(c'_k−c'_{i0}) − [f_k(x)−f_{i0}(x)]
       < −ε/2.

Thus k is not ε/2-optimal at y. We have found two actual consistent sphere points with **disjoint ε/2-acceptable label sets**. This is a quantitative analogue of the generic disjoint exact maximizing classes argument on convex fibers, but now explicitly exploits reflection on the full sphere slice rather than convexity.

## 4. Algorithm and charging bound

At each stage first check whether some label has regret≤ε at every actual point consistent with the observations. If yes, return it. This is an exact information test by the same spherical support inequality with an additive ε on each score difference.

Otherwise residual r>0 and m≥1. Form the known spread completion z and choose a minimum exact certificate S_z,label i for it (cardinality≤C). If

    m < 80 B² C r² / ε²,

simply probe all remaining coordinates and return an exact maximizer. Otherwise probe every currently unmeasured coordinate of S_z and iterate. In implementation the threshold may use |S_z\A| in place of global C, because that bounds the actual inserted energy in the lemma; it need not know the worst C ahead of time.

For each prior spread round (the nonfallback case), suppose a later consistent point x has regret R_i(x)>ε/2 for that round's selected label i. Fix any exact certificate S_x for x of size≤C. If its assignments were compatible with that round's spread certificate, the lemma would give

    R_i(x) ≤ 2 sqrt(5) B sqrt(C r²/m) ≤ ε/2,

contradiction. Therefore the assignments conflict on some shared coordinate not yet measured at the start of that round, and that coordinate is probed in that round. This charges one distinct newly acquired coordinate in the fixed S_x, just as in the earlier full-ball exact proof.

At any later stage where no common ε-optimal label has yet been found, use the previous section to choose two consistent points x,y whose ε/2-acceptable sets are disjoint. Every earlier spread round's selected label is absent from at least one of those acceptable sets, so charge its probe to that point's fixed exact certificate. Neither certificate can be entirely measured yet (otherwise it would give a common exact, hence ε-optimal, label over the current fiber). Each has at most C−1 acquired coordinates. Hence the number of completed spread rounds before such a still-unresolved stage is at most 2(C−1).

Thus at most 2C−1 spread rounds ever occur, each probing at most C coords. When fallback occurs, the remaining number of unseen coords is <80 B² C r²/ε²≤80 B² C/ε². Reading them all costs at most the ceiling of this quantity. This proves the bound in the theorem. We could take the simpler minimum with just reading d coords in advance, yielding the stated min(d,...).

The algorithm uses an exact certificate for a known artificial sphere completion, not a predictor of the actual hidden query or its future label. It always describes valid sphere completions and exact reliable scores. Computational search for a minimum certificate may itself be expensive; this is an adaptive coordinate-probe complexity theorem.

## 5. Why the earlier exact obstruction does not contradict this

In the C=1,D=d sphere counterexample, the constant score t=sqrt(1−1/d) is within additive regret at most 1−t of every signed-coordinate maximum. If ε≥1−t the constant label alone is an ε-optimal zero-probe answer, whereas if ε<1−t the signed-axis queries still force all d probes deterministically in the worst case. The gap 1−t≈1/(2d) tends to zero. Under the actual unit-vector fixed-known-anchor realization, all scores are scaled by ρ≈1/sqrt(2), so the actual inner-product regret gap also tends to zero. Thus exact ambient-dimensional hardness is compatible with a dimension-free additive bound at a fixed positive tolerance.

For unit database/query vectors, additive dot-product regret at most ε implies squared Euclidean distance at most optimum squared distance plus 2ε. It does **not** uniformly imply a fixed multiplicative nearest-neighbor factor when the optimum distance can be arbitrarily small, and says nothing automatically about ordered top-k recall. This is an information-model regret guarantee, not an empirical ANN recall/latency result.

## 6. Native exact controls

The verifier constructs actual rational unit sphere completions z and x sharing observed coordinates, integer affine score banks, and enumerates all exact valid certificate subsets in small dimensions. For every compatible certificate pair it checks the exact union norm-energy identity and then the exact squared regret bound in each of the three cases, including genuine outside-sphere unions with nonzero regret. It tests uniform balanced actual sphere completions where rational and verifies the energy bound. It also checks the reflected residual approximate acceptability disjointness using exact affine score inequalities. An independent exact radical-sign certificate evaluator for z=r/sqrt(m) is checked against actual rational balanced completions; additional true large-dimensional one-active-axis stocks exercise the spread-round logic with explicit exact certificates.

MATCH:
- 180 actual sphere completion banks, including 68 actual uniformly balanced banks.
- 1,760 compatible certificate pairs: 507 strict-interior unions, 271 boundary unions, 982 outside-sphere unions (372 outside with nonzero regret). 1,253 exact squared regret controls; 103 balanced energy checks.
- 77 actual reflected approximate-disjointness banks, 101 exact accepted-label checks.
- 10,240 algebraic balanced-cert checks vs actual rational balanced certs, 627 valid balanced certificate cases.
- 5 actual high-dimensional sphere stocks (d=401,...,8193) with explicit C=1 certificates, one spread probe each at positive ε.
- 999 exact axis-gap threshold algebra checks.
- 17,776 assertions MATCH. The general result is analytic; this is not a production ANN benchmark.

## 7. Stronger parameter: certificates at a tighter additive tolerance

For practical approximate queries, one can replace the worst **exact** certificate complexity C with worst **δ-approximate** certificate complexity C_δ. Here a coordinate certificate S,label i guarantees regret≤δ at every compatible actual sphere point. Suppose ε>8δ≥0. Then

    D_ε ≤ min{ d, C_δ(2C_δ−1) + ceil(80 B² C_δ / (ε−8δ)²) }

for C_δ≥1. If C_δ=0 a common δ-acceptable label already meets ε. This is an information/probe theorem for two different additive tolerances, not a claim that C_ε itself controls D_ε at the same tolerance.

### Approximate compatibility lemma

Use the previous compatible spread and target certificates S_z,label i and S_x,label j, now both certifying additive tolerance δ. Approximate certificates extend to their closed ball coordinate slices too, since every affine difference inequality f_i−f_k≥−δ extends to convex hull. Define W,E,O as before.

If W lies outside the unit ball (E>O), the same explicit replacement and residual rescaling constructs an actual sphere point v matching S_z with ||v−x||≤sqrt(5E). Because source certificate i is δ-optimal at v, its regret at x is at most δ+2sqrt(5) B sqrt(E).

If W lies in the unit ball (E≤O), let W0 have x values on A∪S_x and zeros elsewhere, omitting the extra z coordinates of W, so ||W−W0||=sqrt(E). It is the midpoint of two actual sphere points x and x′, where x′ reflects exactly the omitted coordinates of x. Both x and x′ match the target certificate S_x. Because W agrees with the source approximate certificate, i has regret≤δ there even in the closed ball slice. Lipschitz continuity gives regret_i(W0)≤δ+2B sqrt(E). In particular for the affine difference g=f_j−f_i,

    g(W0) ≤ δ+2B sqrt(E),    g(x′) ≥−δ

(the latter follows from target certificate j being δ-optimal at x′). By the midpoint identity

    g(x)=2g(W0)−g(x′) ≤ 3δ+4B sqrt(E).

Target j is δ-optimal at x, so source i regret_i(x)≤δ+g(x)≤4δ+4B sqrt(E). This proof works at the boundary and does not assume exact ties.

Combining cases, whenever the δ-cert assignments are compatible,

    regret_i(x) ≤ 4δ + 2sqrt(5) B sqrt(E)
                  ≤ 4δ + 2sqrt(5) B sqrt(C_δ r²/m).

### Charging with two tolerances

At a nonfallback spread round require m≥80B² C_δ r²/(ε−8δ)². The compatibility bound is then at most 4δ + (ε−8δ)/2 = ε/2. Choose a δ-certificate of the known spread completion, probe its new coords; for any later consistent x with regret_i(x)>ε/2, the assignments of any fixed δ-certificate of x must conflict on a newly acquired shared coordinate. The previous reflected approximate-disjointness lemma is independent of δ and still provides two actual consistent sphere points with disjoint ε/2-acceptable sets whenever no common ε-optimal label is certified. Neither fixed target δ-certificate can then already be fully measured, because δ<ε. The same distinct-coordinate charge gives at most 2C_δ−1 spread rounds, each with at most C_δ probes. Fallback reads at most the ceiling of 80B² C_δ/(ε−8δ)² remaining coordinates. This proves the generalized bound.

The source and target certificate tolerances need not be known from the exact optimal labels; throughout they certify only their stated additive regret. The theorem still uses reliable affine score functions, full residual sphere, and coordinate-only probes. As before it does not directly imply multiplicative Euclidean ANN or Recall@k without additional score/distance assumptions.

Additional exact controls: verify-approx-cert.mjs and replay-approx-cert.json (alongside the exact-C verifier) generate 180 actual sphere affine banks with δ>0 and exhaust 5,585 compatible approximate-certificate pairs, including 4,431 inside unions, 1,154 outside unions, and 616 source labels whose actual regret exceeds δ. Each pair checks the exact midpoint difference or outside rescale squared bounds, and the unified regret bound at 4δ. The additional replay including prior controls has 37,808 exact assertions MATCH. This is a distinct stronger analytic result with its own real score controls.
