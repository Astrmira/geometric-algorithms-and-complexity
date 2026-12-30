# A genuine higher-order lower separation on two parallel planes: b4 ≥ (7/9)n²−O(n)

The ordinary two-surface exact-three ball trace problem has leading coefficient 1/2 by the preceding theorem. A natural extrapolation of its interval construction would be b_k≤(k−1)ml+O_k(n) for two groups of sizes m,l. This extrapolation is already FALSE at k=4. We construct actual rational stocks on two fixed parallel planes, with balanced sizes n=6q, such that

  b4(P) ≥ 28q²−16q+1 = (7/9)n²−(8/3)n+1.

In particular the leading lower coefficient exceeds 3/4, the coefficient from the two-line consecutive-interval construction. This is a new unconditional physical lower bound for exact four-point ball traces (not empty-contact sphere faces, not a claim about the optimal b4 coefficient, and not a proof of any unrestricted omission threshold). The same construction can be scaled/repositioned to any two distinct fixed parallel planes.

## 1. A one-dimensional order-table gadget

Let q≥1, t_j=10j (j=1,...,q), ε=1/100. Place three scalar score functions per block, all to be minimized:

  f_{j,a}(x)=(x−t_j)^2+ε ℓ_a(x−t_j),
  ℓ_0(u)=−u, ℓ_1(u)=1, ℓ_2(u)=u.

Since the common term x² has no effect on order, these are ordinary distinct affine scores. We explicitly exhibit top-i sets (sets of i smallest scores, strictly below all remaining scores; ties within chosen set allowed), for i=1,2,3.

Within block j, test x=t_j−2,t_j,t_j+2. No other block can compete at these locations: any other |x−t_i|≥8, hence its score≥8²−8ε, while each local score≤4+2ε. Top-one sets include {a=2} at −2 and {a=0} at +2. Top-two sets are {1,2}, {0,2}, {0,1} respectively at −2,0,+2. Top-three is all three labels, e.g. at u=0. The gap from the maximum included score to the minimum excluded score is always at least ε (when an outside score exists).

Between blocks j and j+1, test the midpoint x=t_j+5 (u=5 for the left block and u'=-5 for the right). The six scores in units relative to the common base 25 are −5ε on left a=0 and right a=2, +ε on both a=1, +5ε on the remaining two. So the top-two set is the mixed set {left0,right2}. At x=t_j+5−ε/8, the two block baselines differ by 2.5ε (right larger); the top-three set is {left0,left1,right2}. At x=t_j+5+ε/8 the symmetric top-three set is {left0,right1,right2}. The minimum external gap at these transition witnesses is at least ε (for top-three it is at least 2.5ε minus any smaller O(ε²) terms; in the given formulas both a=1 scores differ exactly 2.5ε). All other blocks have distance at least 15−ε/8 and cannot compete. Every demonstrated mixed set is genuinely distinct from all single-block sets and from mixed sets at other adjacent-block boundaries.

Consequently distinct top-i score-set counts c_i satisfy

  c1≥2q,
  c2≥3q+(q−1)=4q−1,
  c3≥q+2(q−1)=3q−2.

We need only these witnessed sets, not completeness of a score table.

## 2. Realize two independent copies of the score table by Euclidean distance rankings

Write ℓ_a(u)=s_a u+c_a with (s,c)=(-1,0),(0,1),(1,0). For each label (j,a) define rational numbers

  a_{j,a}=t_j−εs_a/2,
  w_a=ε c_a−ε²s_a²/4.

Take H=1000(q+1). Put one physical group in the plane z=0:

  P_{j,a}=(a_{j,a}, H+w_a/(2H), 0),

and an independent equal-sized group in the fixed parallel plane z=1:

  Q_{j,a}=(H+w_a/(2H), a_{j,a}, 1).

For a full ball center (x,y,z), the projected squared distance to P_{j,a} is

  (x−a_{j,a})²+(y−H−w_a/(2H))²
    = f_{j,a}(x)+(y−H)²+e_a(y),

where e_a(y)=w_a²/(4H²)−y w_a/H. Similarly the projected squared distance on the second group is f_{j,a}(y)+(x−H)²+e_a(x).

All chosen ranking witness coordinates satisfy 0<x,y≤10q+3. Since |w_a|≤ε and H=1000(q+1), each |e_a(x)| and |e_a(y)| is less than ε/50 (indeed (10q+3)/H<0.01, with the squared correction negligible). Every witnessed top-i set therefore remains exactly the top-i set of its physical group for EVERY concurrent witness coordinate of the other group; a gap≥ε cannot be closed by two errors each<ε/50. The common terms do not affect ordering. This is the independent product mechanism.

For a selected top-i set of P at x and a selected top-j set of Q at y with i+j=4, choose squared projected disk thresholds u,v strictly separating the included and excluded squared distances in their respective groups. If all group labels are selected (only possible for q=1 and size3), use any strictly larger positive threshold. These thresholds can be arbitrary rational numbers in the nonempty strict gaps. Choose the actual 3D ball center and squared radius by

  z=(1+v−u)/2,  R²=u+z²=v+(z−1)².

Then the two actual ball restrictions have precisely those projected disk thresholds, so their union is EXACTLY the desired four labels, with strict positive power margins at every label inside/outside. The radius is positive because the thresholds include nonempty groups. All constructions are rational (R² rational, radius its positive square root).

All combinations for fixed i,j distinguish both labeled group subsets and are therefore distinct four-point traces. Combinations from different i,j also differ in group counts. Summing i=1,2,3 gives

  b4(P∪Q) ≥ c1 c3 + c2 c2 + c3 c1
           ≥ 2(2q)(3q−2)+(4q−1)²
           = 28q²−16q+1.

For n not divisible by six, extra labels may be placed sufficiently far away in either of the same planes so that none of this finite list of witnessing balls gains an extra point. Thus the asymptotic lower coefficient 7/9 holds for the class even at arbitrary large n.

This scores-to-parallel-planes product works more generally for any two explicitly witnessed one-dimensional finite affine-ranking tables (with a finite witness set and strict gaps): use a large common offset in the orthogonal coordinate and encode the intercept corrections via tiny coordinate offsets. One can therefore seek better b_k lower constants by optimizing the vector of top-order counts for scalar line arrangements, then multiplying complementary degrees. The present three-line block is one analytic construction, not an optimality claim.

## 3. Independent exact replay

The replay uses a common positive integer grid D=80000H. Every physical coordinate and every tested x,y is an integer multiple of 1/D, so all projected squared distances have denominator D². Choose each disk threshold as the midpoint of its actual inside maximum and outside minimum; if no outside in one group, choose a strictly greater threshold. The resulting exact center z has denominator 4D² and squared radius denominator 16D⁴. Every full 3D power sign is checked by BigInt integer arithmetic; no floating point or assumed ranking implication substitutes for the actual sphere test.

Seven literal physical stocks q=1,2,3,5,8,12,24 (n=6,12,18,30,48,72,144) directly verify the prescribed distinct counts 13,81,205,621,1665,3841,15745. At n=144, the witnessed count 15745 even exceeds (3/4)n²=15552 outright despite the linear loss. Actual group projected ranking margins (q≥2) exceed .0099. An independent complete Fourier-Motzkin test over every four-subset of the three smallest parallel-plane stocks computes the full actual four-trace counts 15,111,275, containing every prescribed witness. The extra traces are not extrapolated into the general lower theorem. This independent feasibility test compares the common projected center's distances in each desired group to every undesired label; the two radii can be independently realized by the explicit z equation, so the filter is exact including degeneracies.

Full literal coordinates, code, actual selected rational center/radius witnesses, and aggregate exact comparison counts accompany the proof. The proof uses the fixed parallel planes z=0,z=1, not a sequence of varying surfaces.

## Scope

This is a genuine lower-bound separation between threshold 3 and 4 in the two-parallel-plane geometric subclass. The universal leading coefficient for b4 on this subclass remains open. In particular any attempt to prove (k−1)ml+O_k(n) across all fixed k on two planar/spherical surfaces is refuted at k=4, without assumptions about external packing hypothesis (P). The previous exact-three theorem and finite H16 uncertainty remain unchanged.

Aggregate exact replay: {"stocks":7,"n":330,"witnessed":22171,"FMchecks":3570,"idealChecks":21726,"physicalChecks":2647122}
