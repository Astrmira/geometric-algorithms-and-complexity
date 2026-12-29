# C5 — Exact positive-cone and hyperboloid certificates for tetrahedral-hull finite ball stocks

This packet provides a low-physical-hull geometric coordinate presentation and explicit small certificates for nontraces, plus an exact analysis of the strongest current free-position sixteen-site control. It does not prove all tetrahedral-hull stocks have a safe five (or close unrestricted H16).

## 1. Positive simplex coordinates for all hull-sign patterns

Let the ordinary physical convex hull of a finite R^3 stock be a tetrahedron with four affinely independent actual vertices h_1,...,h_4 and every remaining site strictly inside. For each interior site x let λ_i(x)>0 be its barycentric coordinates (Σ_iλ_i=1, x=Σ_iλ_i h_i) and define the positive quadratic Jensen remainder
```
J_x = sum_i λ_i(x)||h_i||² − ||x||²
    = sum_{i<j} λ_i(x)λ_j(x)||h_i−h_j||² >0.
```
Put b_x=λ(x)/J_x ∈ R^4_{>0}. A Euclidean ball has inside-positive affine-minus-quadratic score s(p)=a·p+c−||p||². Its four score values s(h_i) are arbitrary affine score parameters (the hull rows are independent). By affine interpolation,
```
s(x)= J_x + sum_i λ_i(x) s(h_i)
    = J_x(1 + b_x·s_H).
```
This is an exact score identity for actual Euclidean balls, not a separate artificial range family.

Fix a proposed trace T with selected hull subset U=T∩H and selected interior set K=T∩I; put O=I\K. Set σ_i=−1 if h_i is selected, +1 otherwise. Write −s(h_i)=σ_i t_i with t_i>0, and b_x^σ=(σ_i b_{x,i})_i. Then the required interior signs are exactly t·b_x^σ<1 on K and >1 on O.

If O is nonempty, feasibility is equivalent to **positive-normal linear separation**
```
exists t strictly positive in R^4:
max_{a in {0} ∪ b_K^σ} t·a < min_{b in b_O^σ} t·b.
```
Necessity by the strict threshold-1 signs, including t·0=0<1. Conversely max-left is nonnegative because of the synthetic 0 and the gap is strict, so scale all t_i by one positive constant to put 1 strictly in the gap. Recover the hull scores and the physical affine score. Whenever T is nonempty its positive score at a site guarantees positive squared radius on completing the square; the empty trace is always possible. When O is empty, choose all t_i sufficiently small to satisfy the selected interior signs (no excluded interior condition), with the required hull signs unchanged.

Equivalently there is **no convex dominance certificate** consisting of
```
a ∈ conv({0}∪ b_K^σ),    b ∈ conv(b_O^σ),    a_i ≥ b_i all i.
```
Such a certificate contradicts positive-normal separation immediately. Conversely if none exists, the closed polyhedron conv(b_O^σ)−conv({0}∪ b_K^σ)+R^4_{≥0} does not contain 0 (compact convex polytope plus closed polyhedral cone). Its nearest point z to 0 is nonzero, and z·w≥||z||²>0 for every w of this set. Upward closure implies z_i≥0, otherwise adding arbitrarily large positive coordinate i violates the inequality. Perturb z by a sufficiently small positive vector, preserving the strict finite separation margin, to obtain a strictly positive separating normal. This proves the equivalence without assuming a generic sample.

If all hull vertices are excluded, b_x^σ=b_x lies in the positive orthant, and every singleton interior site is a strictly exposed low point for some positive normal (a sufficiently small physical singleton ball exists). Thus a simplistic coordinatewise dominance among individual b_x in the all-positive case cannot be used to exclude interior triples; convex mixtures really matter. On a proper hull subset with no selected interior point, a positive normal can be concentrated on one nonselected hull coordinate (all interior b have that coordinate strictly positive), confirming every proper hull face/subset is itself an exact trace. All four hull vertices cannot be selected without all interior points by ordinary convexity.

## 2. Hyperboloid geometry of the positive coordinate surface

Center coordinates on the circumsphere of the hull tetrahedron, of radius R. Then J_x=R²−||x||²; every interior x has ||x||<R by strict ball convexity. Let
```
s_x = sum_i b_{x,i} = 1/J_x,
v_x = sum_i b_{x,i} h_i = x/J_x.
```
The change b↦(s,v) is a linear bijection in four coordinates because the tetrahedron is affinely independent. Directly
```
R² s_x² − ||v_x||² = s_x.
```
Normalize T_x=2R²s_x−1, X_x=2R v_x. Then T_x²−||X_x||²=1 and T_x≥1. This is precisely the future unit hyperboloid representation of the Poincaré ball coordinate x/R. The interior sites map to its strictly positive tetrahedral barycentric-coordinate patch before this last linear affine normalization. Euclidean ball score tests above become affine cuts of that hyperboloid with constrained normal signs determined by the selected hull vertices. This geometric identity is not an assertion that arbitrary projective maps preserve Euclidean balls, nor that every such cut is a hyperbolic metric ball.

## 3. Every generic nontrace has a strict explicit dominance certificate

Assume now that the stock is also generic (no four coplanar, no five cospherical). Let T be any nontrace. Strict ball-score feasibility lives in four affine parameters; by finite Helly an infeasible sign pattern has an infeasible subfamily of at most five labels. On at most four labels all signs are attainable by affine interpolation. On a generic five-set F, write its unique signed affine dependence weights W_j=(-1)^j det(F without j), orient them so
```
sum_{i in F} W_i = 0,   sum_{i in F} W_i p_i = 0,
E = sum_{i in F} W_i||p_i||² >0.
```
The affine score's weighted sum is −E. Its unique forbidden orthant is therefore positive exactly on the positive weights W_i, because that would give a positive weighted sum, contradiction; all other orthants are feasible on the four-dimensional score-image hyperplane. By Helly a nontrace has a five-circuit with positive support exactly T∩F. Extend W by zeros off F.

The circuit gives an **explicit** convex-dominance witness for the fixed hull signs of T. Because each barycentric coordinate is an affine function,
```
sum_{x interior} W_x λ_i(x) = −W_{h_i}.
```
Similarly sum_inner W_x J_x=−E<0 (J=0 on each hull vertex). Define
```
A = sum_{x in K} W_x J_x ≥0,
B = sum_{y in O} (−W_y) J_y,   B−A=E>0.
```
All displayed weights are nonnegative and B>0. Put
```
a = sum_{x in K} (W_x J_x/B) b_x^σ + (E/B)0,
b = sum_{y in O} ((−W_y)J_y/B) b_y^σ.
```
These are convex combinations on exactly the needed sides. In particular the synthetic 0 has **strictly positive mass** E/B, so the selected-side combination is truly radially contracted. Their coordinate slack is
```
a_i−b_i = (σ_i/B) sum_inner W_x λ_i(x)
        = −σ_i W_{h_i}/B ≥0,
```
because at any participating hull label W_{h_i} has the selected sign and σ_i has its opposite. The inequality is exact, with zero slack for absent hull circuit labels. This proves a matching signed five-circuit always provides a strict-origin-mass dominance obstruction, with at most its five original labels plus synthetic 0 as support. Conversely every dominance witness from Section 1 excludes the proposed trace. For a missing pair consisting of a hull vertex and one interior x, this specializes to a genuine contracted vector η b_x^σ with 0≤η<1 dominating a convex combination of other interior sites. A mere pairwise domination test is weaker.

For integer stocks all barycentric numerators and Jensen numerators can be taken over one positive determinant denominator L. Then B−A=LE and the slack numerator is −σ_i L W_{h_i}; the entire certificate is direct rational arithmetic, no approximate separating normal or LP residual.

## 4. Real strongest current free 16-point control

The earlier free-position integer stock with 31 safe five-sets has physical tetrahedral hull labels (2,6,10,13), 12 other strictly interior labels, 81 exact pairs and 202 exact triples. Here every missing pair/triple and every matching five-circuit is translated into the strict convex-dominance certificate above.

Across all 397 missing pair/triple queries (39+358), the generator finds 6,936 matching signed five-circuits. The independent audit uses direct lifted 5×5 determinant signs rather than the generator's residue expansion. Every circuit-to-trace match, all 6,936 strict synthetic-0 margins, and all 27,744 coordinatewise slack inequalities pass exactly. The full actual pair/triple catalogue independently matches Cramer physical sphere enumeration and witnesses. In particular these dominance certificates are genuine obstructions to actual balls.

### Minimum physical blockers for each safe five

For each safe five S in the full stock, ask how many other physical labels B must be retained so that S is already safe on the restriction S∪B. A triple t⊂S is absent on a generic restriction iff a matching forbidden five-circuit is wholly contained in the restriction, by the same exact Helly criterion. Therefore the required blocker problem is choose B outside S such that all ten triples t⊂S have at least one matching circuit supported entirely on S∪B.

The generator independently enumerates all 2^11 subsets outside each of the 31 safe fives. Exact result:
```
minimum number of extra physical labels   number of safe fives
                  4                              1
                  5                             25
                  6                              5
```
There is **no** safe five of this stock already safe in an at-most-eight-point restriction. The unique safe five with a nine-point certificate is
```
S = {0,5,8,9,12},
B = {1,7,14,15}.
```
All nine labels are original interior sites, not hull vertices. The ten exact forbidden five-circuits supporting this certificate are included in input.json. Every certificate has at most three outside interior mixture labels; at least one needs three in this chosen substock. Computing instead the minimum number of outside *interior* labels while allowing any outside hull labels for free gives a distribution of 13 safe fives requiring 3, 17 requiring 4, and one requiring 5 such interior labels.

The independent verification of minimum blockers uses a different procedure: for each of the ten target triples form every allowable blocker mask F\S for its matching circuits, combine masks by union one target at a time, and prune every union which contains another retained union. This finite dynamic program gives the exact minimum blocker masks and minimum interior counts. Across 43,618 union expansions it matches the exhaustive subset enumeration on every actual safe five.

For a direct actual substock check, Cramer four-contact sphere enumeration on the selected nine labels yields 48 actual triples, none contained in S. Removing each of the four listed blockers individually gives eight-point stocks with respectively 3,1,2,3 true triples contained in S (actual total trace counts 36,33,34,36). This independently verifies the selected small certificate's strict inclusion need, while the global minimum over every possible blocker subset follows from the full circuit DP.

These exact data also give a principled search implication: any true free16 counterexample with tetrahedral hull and no safe five must have its twelve interior-label restriction itself with no safe-five (attaining H12=8). The strongest current 31-hole stock fails that prerequisite already on a nine-interior-label restriction. Choosing an extremal twelve-point inner restriction first and jointly varying an enclosing tetrahedron is therefore a materially different search direction from unconstrained random motion of all sixteen positions or adding just one point to the known fifteen-point witness.

## 5. Replay and scope

construct.js computes the tetrahedral hull barycentric/Jensen numerators, signed five-circuit candidates, all strict dominance margins and coordinate slacks, full safe-five inventory and exhaustive minimum blocker subsets. input.json holds the exact original physical points and compact output including the selected ten explicit circuits and all 31 blocker minima. audit.js uses independent direct lifted determinant signs, direct Cramer sphere witnesses, and the independent union-mask DP, and directly replays the selected nine-point/each eight-point restriction. results.json records its fully exact output. All checks passed, with no numerical tolerances.

**Scope:** a positive-cone/hyperboloid presentation and exact low-hull nontrace certificates, plus specific minimal-support structure of a real difficult 16-point stock. No universal H16=11 proof or twelve-hit geometric counterexample is asserted.
