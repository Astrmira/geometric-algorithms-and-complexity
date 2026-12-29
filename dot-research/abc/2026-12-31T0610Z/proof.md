# A4/A5: exact shared-site guard lift of downward halfspace cover tables

## 1. General finite geometric theorem
Let a finite abstract cover system have distinct rational points p_i=(y_i,h_i) in R^{d−1}×R as candidates and finitely many distinct strict downward-affine tests
                         h_i < a_r+b_r·y_i
as rows. Assume every comparison is strict (boundary ties can instead be shifted uniformly on a row to preserve its finite trace), each row is nonempty, and there is at least one row. Let K≥1 be its integral unit-cost cover optimum and W its fractional optimum. Given any integer g≥1 such that g≥K−1 and g≥W, and g equal-norm nonzero rational guard vectors q_j in R^k satisfying
                  2 q_i·q_j<|q_i|² for distinct i,j,                 (1)
there is an actual finite rational Euclidean stock in R^{d+k}, with source 0 and every site both target and candidate, strict predicate 2u·t>|u|², whose integer and fractional optima are exactly K,W. It has n+g m sites (n core points, m row types times g witness classes). Core-to-witness incidences are exactly the abstract traces repeated g times. Every core covers every core, no witness covers any core, and a witness covers no witness of a distinct guard class. If g≥K, **every** minimum-cardinality actual cover uses only core sites, matching the original optimum. If g=K−1 this latter purity assertion is not made.

In particular for any downward-halfspace instance with K=3 and W≤2, one extra dimension with guards +1 and −1 suffices to preserve exactly K,W. For arbitrary K=3 (W≤3), two extra dimensions suffice with three guard directions (e.g. first three signed coordinate axes). For any K, choose g=K or a known upper bound on K; guard dimension k≤min(ceil(g/2),8 ceil(log₂g)) for g≥2 using the elementary code construction in §4. For g=1 one extra dimension suffices. This is a geometric table-realization and exact objective preservation theorem; no general computational-complexity assertion is made.

## 2. Explicit physical coordinates
Shift all h_i and a_r by a common rational constant so h_i>0, leaving all incidences exact. Define X_i=1/h_i and Y_i=y_i/h_i, and choose positive rational T,c. In dimension d+k form
 B_i = (T X_i, Y_i/c, 0_k)/(1+T X_i),
 U_i = B_i/|B_i|²,
 V_{rj}=((1+a_r/T)/2, c b_r/2, M q_j).
The last k coordinates of all cores are zero. For T large enough the B_i approach (1,0,...,0) as c→∞, so with T fixed sufficiently large and c sufficiently large, all cores mutually cover, by continuity and strict positivity at the common limiting vector. (Finite instance, no uniform bound assumed.) Fix such T,c. As M→∞ all witnesses have norm→∞, hence eventually none covers any bounded core. Distinct guard classes have outer score
2V_{r i}·V_{s j}−|V_{r i}|²
 = M²(2q_i·q_j−|q_i|²) + fixed axial/tangent term,
negative for all sufficiently large M by (1) and finitely many row pairs. Thus they cannot cover each other. Same-class outer coverage is immaterial and need not be specified.

Exact algebra:
2B_i·V_{rj}−1 = (a_r X_i+b_r·Y_i−1)/(1+T X_i)
              = (a_r+b_r·y_i−h_i)/(h_i(1+T X_i)).
Therefore U_i covers V_{rj} iff the original strict test contains p_i. It is independent of j and M.

The map p_i→(X_i,Y_i)→B_i→U_i is injective, all core sites nonzero. Distinct affine test parameters give distinct outer sites within a guard class; distinct classes differ in the guard coordinates. If identical rows with identical a,b occur their duplicate tests can simply be consolidated, preserving both optima. Norm separation disjoins cores and witnesses. All coordinates are rational for rational choices. Finite strict comparisons used here can be made generic by sufficiently small rational independent perturbation if desired; no claim is made that unspecified same-class comparisons are necessarily tie-free without this step. An analogous real-coordinate statement follows directly without rationality requirement.

## 3. Exact integer and LP values, including actual witness candidate roles
An abstract optimum K-core set covers every copy of every row and all core targets, so actual optimum ≤K. Conversely, every feasible actual cover needs at least one core because witness candidates cover no core target. If its chosen core subset hits every abstract row, this subset has at least K points. If its cores miss some abstract row r, then none of its cores covers any of V_{rj}, j=1,...,g. To cover all these g targets, at least one witness candidate from each guard class j is needed because no other class covers V_{rj}. Thus the actual cover uses ≥g+1≥K total candidates, proving equality. With g≥K, the latter case needs strictly more than K; the former at minimum cannot include any additional witness. This proves the stronger optimum purity statement.

For LP choose an optimal abstract primal x_i (nonnegative) of value W. Set all actual witness candidate weights to zero and core weights x_i. The core targets see total W≥1; every witness target receives its original row sum ≥1. Thus actual LP≤W. For a matching abstract dual y_r, assign actual witness target j of row r weight y_r/g and core target weight zero. Each core candidate sees exactly its original dual column sum, because all g copies have original coverage status. Each witness candidate covers only one guard class and no core targets, so its load is at most ∑_r y_r/g=W/g≤1. All dual columns feasible with sum W; hence exact LP optimum W. Nothing is assumed about which same-class witnesses cover each other.

The one-dimensional ± guard K=3,W≤2 case is special only because g=2=K−1 meets both conditions. It completely eliminates the unwanted mixed-pair obstruction of the unguarded affine-test lift. It does not prove that arbitrary abstract table can be realized in the original dimension, nor that a general weighted pair-depth extremizer has abstract K=3. It provides a dimension-shifted model comparison only.

## 4. A logarithmic-dimensional rational guard bank
The elementary choice of signed distinct coordinate unit vectors in dimension ceil(g/2) satisfies (1). For a smaller asymptotic dimension, put k=8 ceil(log₂ g) for g≥2. Take guard sign vectors in {−1,+1}^k with Hamming separation >k/4: their common squared norm k and dot k−2Hamming then give (1). By greedy choose a code word and discard its radius-k/4 Hamming ball, continuing until exhaustion. Since k divisible by 4, the number discarded per choice is at most
∑_{j≤k/4} binom(k,j) ≤ 3^{k/4}(4/3)^k.
Indeed weight each term by (1/3)^j≥(1/3)^{k/4}, and include all terms of (1+1/3)^k. Thus the number of choices is at least
2^k / [3^{k/4}(4/3)^k] = (3^{3/4}/2)^k ≥ g,
because the factor raised to the eighth power is 729/256>2. Exact integer sign vectors need no irrational normalization. This proves the claimed dimension bound purely geometrically.

## 5. Independent exact rational controls
The attached standalone replay starts from 72 small rational random downward-halfspace systems in chart dimensions 2,3,4 (each strict and row nonempty), 7 explicit singleton-row parabola systems K=2...8, and 3 m=2,3,4 instances of the exact three-cluster abstract K3 table with W≤2 using only ± one-dimensional extra guards. It computes original integer K by full finite candidate-subset enumeration, and original fractional value by independent exact rational dual simplex. It then constructs all actual sites rationally (T=c=1000,M=10^7 on these literal banks), classifies every true physical comparison by separate BigInt integer-coordinate scores, checks core mutual, exact row repetitions, witness/core and all distinct-guard-class noncoverage, and primal/dual weights on every actual row/column. For every proper abstract core subset with size<K it chooses an actual missed row and certifies each guard copy forces its own witness class, and explicitly checks all candidate pairs in the three ± K3 banks.

Totals: 82 banks, K=1,...,8 all present, 2111 actual sites, 62201 exact true coverage signs (no ties), 23996 distinct-class noncoverage checks, 1531 omitted-core-subset guard witnesses, 2111 primal rows and dual columns, 1215 exact actual all-pair failures for the ± examples, 276 total exact simplex pivots. Independently construct rational binary guard banks g=2,3,4,5,8,16,32,64 in logarithmic dimension and check 2680 pairwise Hamming separations. The JSON contains every bank's summary and the explicit sign-code words. These are literal lower-dimensional geometric cover controls, not a claim about computational hardness.
