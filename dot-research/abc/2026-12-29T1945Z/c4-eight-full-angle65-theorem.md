# Global K8 exclusion through G=13/2 with exact paired projection charts and ratio-phase branches

**Result.** A full K8 exact-pair union of two axis-aligned ellipse ratios is impossible for every g≤13/2=6.5. Combined with the verified strict rational g=40 witness, 13/2≤g*_8<40. This is a rigorous extension of the previous G=6 linear-angle exclusion. It uses a symmetry quotient of the projection charts plus two limited exact nonlinear branch trees. All seven necessary eight-point orientation classes are excluded; no untested chart or branch is silently ignored.

## 1. Pairing the two projection-exchange charts per orientation

The exact eight-combinatorial-atlas theorem and the full-angle55/6 theorem previously generated seven necessary eight-point orientation representatives and for each exactly two projection-exchange charts at a chosen chord (a,b), a<b. Each admissible permutation p has a followed by b in the projection order just before the chord goes vertical; the neighboring order q swaps these adjacent labels. The construction enumerates all such p satisfying the four-triple order test in both p and q, and records the relabeled orientation signature, vertical edge, and limiting direction zero/one.

There is an exact physical symmetry: reverse the projection covector and approach the vertical event from the opposite side. The new sorted order is reverse(q), with a again followed by b. This is available for the **same actual configuration**, not a new embedding. On the combinatorial side verify for every admissible p that q exists, reverse(q) is admissible, and that the projection chart of reverse(q) is the other one of the two recorded charts. The exact enumeration checks this involution for every one of the seven representative orientations; each selected chord has exactly two admissible directed permutations and the two distinct chart records interchange. Consequently any physical configuration would provide both chart records by the two opposite projection covectors; closing the first chart of each paired class suffices, not merely a heuristic reflection reduction. This argument uses a real generic perturbation to make chord directions distinct and preserves all strict pair witnesses as in the source. The checker verifies all pairing conditions afresh.

## 2. Linear chart and exact geometric constants

Use the same enhanced half-angle model as the established full-angle6 theorem: 28 directions in each of the mean and two endpoint coordinates, two additive shifts, positive margin coordinate86, identically one coordinate87, total 88 nonnegative entries. All source direction orders, crossing ownership, Lipschitz and denser universal half-angle tangent rows are unchanged, with the rational G updated to 13/2. The exact outward constants are
```
R=3187/1250, h=143803/1000000, hpair=73607/1000000.
```
They follow by the same verified integer-square-root and alternating arctangent calculations. Every linear inequality on these variables is necessary for any physical configuration at g≤13/2. The pinned source and its reusable geometry are the same as in the full-angle6 proof. The broader exact tangent grids for mean/end and endpoint pairs are regenerated, not imported as numeric LP matrices.

Five first charts (classes 0,1,4,5,6, in the seven-type order of the eight-combinatorial-atlas theorem) are impossible already by exact positive integer combinations of the linear rows, with all combined coordinates nonnegative and strictly positive constant coordinate87. Those five cases are in `c4-eight-full-angle65-base.json`.

## 3. Two nonlinear branch charts; rigor at the larger ratio

The pinned source's switching-metric geometry for any convex quadruple gives two positive arcs U,V in mean coordinates with normalized u=U/π,v=V/π, and lifted phase z=2(α−β)/π satisfying
```
sin²(α−β) ≥ sin²((U−V)/2)
          + G/(G−1)² * sin²(U−V)/(sin U sin V).
```
Here the metric interpolating the endpoint quadratic forms at which the diagonal switches lies within the source singular-value bound, so the inequality applies for this G as well; no old small-G sinc estimate is required.

Use the exact universal ratio-phase theorem `c4-phase-ratio-theorem.md`. For every s>1,
```
M(s)=inf_{U/V≥s} sin²(U−V)/(sin U sin V)
    =min_{0≤t≤π/(s+1)} sin²((s−1)t)/(sin(st)sin t).
```
For s≤2+sqrt(3) this equals (s−1)²/s. Above that threshold, the replay rigorously lower bounds it with 128 rational t intervals on [0,355/(113(s+1))], outward alternating sinc polynomials, and monotonicity. All thresholds actually appearing in this packet are at most 5, and the checked polynomial arguments are strictly below π_lower, with positive lower sinc bounds. The replay's fixed Taylor order is chosen for this finite grid; it is not asserted valid unchanged for arbitrarily large s.

For selected arc pair (possibly swapping U,V) and rational s>1, d∈(0,1/2), certify
```
sin²(π d) < G M_lower(s)/(G−1)²
```
by an alternating rational sine upper bound. Then the physical point is in the closed branch u≤s v, or in one of the other four closed branches
```
u≥s v,  2j+2d≤z≤2j+2−2d,  j=−2,−1,0,1.
```
The latter follows from the exact ratio-phase sine lower, and the source bound |z|≤3 makes the four intervals exhaustive. Every recorded branch inequality is rebuilt in the checker and its rational threshold separately verified; this works for actual U/V arbitrarily large relative to s. Branches use true geometric comparisons only, not conclusions of a numeric LP.

The remaining two first charts have complete trees:
- Class 2: 4 internal splits, 17 leaves, 464 positive integer terms; `c4-eight-full-angle65-class2.json`.
- Class 3: 5 internal splits, 21 leaves, 484 positive integer terms; `c4-eight-full-angle65-class3.json`.

Each split has all five possible closed children. Each leaf has a positive integer row combination of its base rows and exactly the branch inequalities on its path; all 88 combined coefficients nonnegative and with strictly positive coefficient of either ξ (coordinate86, strictly positive in any physical chart) or constant one (coordinate87). Thus every leaf is impossible. The replay checks path coverage and rejects unused records or missing branches. It does not run the nonlinear or LP search that found the trees.

## 4. Exact independent replay and resulting bound

The full replay has been independently run to exit zero (distinct from both the linear generator and nonlinear branch generation). Counts:
```
class 0: 191589 base rows, 1 leaf, 0 splits, 52 weights
class 1: 189044 base rows, 1 leaf, 0 splits, 51 weights
class 2: 192131 base rows, 17 leaves, 4 splits, 464 weights
class 3: 194173 base rows, 21 leaves, 5 splits, 484 weights
class 4: 185409 base rows, 1 leaf, 0 splits, 38 weights
class 5: 193092 base rows, 1 leaf, 0 splits, 45 weights
class 6: 193089 base rows, 1 leaf, 0 splits, 44 weights
Total 7 paired chart representatives (each pair necessary by covector involution), 43 leaves, 9 splits, 1178 positive integer weights.
```
Reproduce in the pinned source repository context:
```
python3 c4-eight-full-angle65-replay.py PINNED_REPO c4-eight-full-angle65-base.json c4-eight-full-angle65-class2.json c4-eight-full-angle65-class3.json
```
The source SHA256, original chart routine plus the explicit index/tangent modifications, complete eight-type atlas, reverse-covector chart pairing, all branch thresholds, all integer combinations and all coverage are checked. The exact recorded output is in `c4-eight-full-angle65-replay.txt`.

Thus no physical K8 exists through G=13/2. The exact finite H profile H_g(N,2)=N−2 for g°<g≤13/2 and 8≤N≤14 follows from the source strict K7, separated cliques, and noncompleteness. The K8 critical threshold is bounded above by the actual strict g=40 witness. No higher lower bound is obtained from this packet.
