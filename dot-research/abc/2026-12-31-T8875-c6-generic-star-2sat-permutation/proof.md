# Projective slopes reduce generic local tetrahedral-star thickening exactly to 2-SAT

**Theorem.** Let V_0,…,V_{m−1} be pairwise nonparallel nonzero vectors in R³, with no three coplanar. The local straight-star thickening problem of the predecessor packet is decidable in O(m³ log m) real-arithmetic comparisons and operations; for rational input the exact procedure has polynomial bit complexity. A yes case returns strict symmetric covectors, hence explicit small full tetrahedra by the prior construction. A no case consists of finitely many exact 2-SAT implication-cycle certificates. This is a local geometric theorem, not a global Hales–Jewett decision algorithm.

In addition, every strict reciprocal sign graph of such a direction set is switching-equivalent to a graph whose negative edges are inversions of two linear orders (with one isolated anchor). Its symmetric zero-diagonal sign rank is at most four, and four is attained. These are exact structural not just algorithmic statements.

## 1. Strict reciprocal signs and projective chart

The earlier packet proved local thickening equivalent, under the no-three-coplanar assumption, to the existence of nonzero covectors ℓ_i perpendicular to V_i with
    sign(ℓ_i·V_j)=sign(ℓ_j·V_i) ≠ 0  for all i≠j.
We work with this precise strict condition. For m=1 or 2 the condition is immediately satisfiable (choose each covector perpendicular to its own direction and, for two distinct directions, positive on the other). Assume m≥3.

Fix root index 0. In its covector plane V_0^⊥, the other m−1 directions prescribe m−1 distinct zero lines: identical lines would mean V_0,V_i,V_j linearly dependent. Every candidate ℓ_0 must lie in an open sector, and all candidates in the same sector have exactly the same other-direction sign row. Thus enumerate all 2(m−1) open sectors, using the sum of cyclically adjacent primitive boundary rays in an integral two-parameter map for rational data. For arbitrary real data use any interior vector in each sector. Because replacing a feasible ℓ_0 by one in the same sector preserves all strict compatibility inequalities in sign, this is complete. No search over ℓ_0 magnitude is needed.

For a particular candidate L=ℓ_0, use the linear coordinates
    X = V_0×L,  Y=V_0,  Z=L
as covectors. They are independent, with V_0 having X(V_0)=Z(V_0)=0, Y(V_0)>0. Let σ_i=sign Z(V_i) for i>0. In a feasible tuple, switch V_i and ℓ_i simultaneously by σ_i, preserving orthogonality and changing every pair's two evaluations by the same product σ_i σ_j. Then root interactions become strictly positive; in particular the switched ℓ_i(V_0)>0. Normalize the switched V_i by its positive Z coordinate. In the affine chart Z=1 the finite points have coordinates
    x_i=X(V_i)/Z(V_i),    y_i=Y(V_i)/Z(V_i),    i>0.
Their x-coordinates are distinct: equality for i,j means the two normalized points differ by a vector whose X and Z coordinates vanish, hence by a multiple of V_0, contradicting independence of V_0,V_i,V_j. Also no three finite chart points are collinear, because that would mean the corresponding three projective direction vectors are dependent.

A switched covector annihilating its own normalized point and positive on the root is, after positive scaling, of the unique form
    f_i(x,y,z)=y−a_i x−(y_i−a_i x_i)z,
where a_i is a real slope. Indeed its coefficient of Y is positive because only Y(V_0) is nonzero, so it can be normalized to 1.

For i,j>0 let s_ij=(y_j−y_i)/(x_j−x_i), defined by distinct x. Its two mutual evaluations are
    f_i(V_j')=(x_j−x_i)(s_ij−a_i),
    f_j(V_i')=(x_i−x_j)(s_ij−a_j),
where V_i' is the positive-chart normalized switched direction. They have equal nonzero signs iff **s_ij lies strictly between a_i and a_j**. All remaining reciprocal sign constraints are therefore exactly pairwise slope betweenness of fixed numerical secants.

## 2. Exact 2-SAT reduction

For each ordered pair i≠j with i,j>0 create Boolean variable B_ij meaning a_i>s_ij (equality will be forbidden). There are (m−1)(m−2) variables. For each unordered pair, impose the XOR
    B_ij ≠ B_ji,
which is two 2-CNF clauses. It expresses strict betweenness precisely once the variables can arise from slopes.

For each fixed row i sort the secant thresholds s_ij increasingly. A single real a_i realizes the row iff its truth values are a prefix of true values followed by false values when read in increasing threshold order. Between adjacent thresholds impose implication
    B_i,k ⇒ B_i,j  if s_ij≤s_ik.
If thresholds are equal also impose the reverse implication; the shared value has one truth outcome. In the current general-position scope the thresholds for a fixed i are in fact all distinct (equal slopes along two other points would mean three collinear finite points), but the checker handles equality correctly too. Adjacent implications suffice by transitivity.

This is necessary and sufficient. From any satisfying Boolean row take a_i strictly between its last true and first false thresholds; for all false use a value one below its minimum, for all true one above its maximum. Thus no pair has equality. The XOR clauses yield the desired mutual signs. The recovered original covectors are
    ℓ_0=L,
    ℓ_i=σ_i [Y−a_i X−(y_i−a_i x_i)L], i>0.
Here X,Y,L are the original coordinate covectors. They annihilate V_i and obey the strict reciprocal signs, since the positive chart scaling and simultaneous switching reverse neither member's pairwise agreement. Hence each chart is feasible precisely when its 2-SAT instance is satisfiable.

The number of variables and clauses per chart is O(m²); threshold sorting costs O(m² log m), and standard implication-graph SCC gives linear time in the clause graph. The chart count is O(m), so total O(m³ log m). For rational V, exact integer ray and rational secant computations use constant-depth products and quotients of input coordinates, therefore polynomial bit sizes; comparison, sorting, construction, and SCC have polynomial bit complexity. Unsatisfiable chart certificates give one variable with both its positive and negative literals in a common SCC, explicitly supplying implication paths in both directions. This is a directly checkable combinatorial refutation independent of numerical eigenvalues or conditioning.

## 3. Reciprocal sign graphs are switched permutation graphs

In the positive-root chart for a strict solution, no two slopes a_i,a_j can be equal, since their secant is strictly between them. For each finite pair, its switched common sign is positive exactly when the order of x_i and x_j agrees with that of a_i and a_j: if x_j>x_i and s_ij is between, f_i(V_j')>0 exactly when a_j>a_i. Therefore negative edges on indices i>0 are precisely inversions of the x-order and the a-order. Root edges are all positive. The canonical switching by signs σ_i thus produces a permutation graph of the negative edges with isolated root. This holds for every feasible strict tuple and for every choice of root. It is not a claim that any permutation graph is realized by a given physical direction stock: its slope threshold constraints still matter.

A further algebraic consequence is symmetric zero-diagonal sign rank at most four. Put root first in both orders and choose distinct real ranks r_i,t_i realizing those orders, with r_0=t_0=0. The symmetric matrix
    K_ij=(r_j−r_i)(t_j−t_i)
has zero diagonal and the switched sign matrix, including root. It is a sum of four rank-one matrices: the expansion contains r_j t_j, r_i t_i, −r_i t_j, −t_i r_j. Thus rank≤4. Conjugate by a diagonal matrix of switching signs to restore the original signs and preserve rank.

**Sharpness.** rank4-check.mjs gives an explicit generic six-direction integer bank and compatible integer ℓ tuple whose complete sign matrix has positive triangle product on indices (0,1,2) and negative on (0,1,3). Such mixed triangle signs cannot have a symmetric rank≤3 zero-diagonal real realization with every off-diagonal nonzero. To see this, any symmetric rank-r matrix factors A=F H F^T for nonsingular real symmetric H in R^r; zero diagonals make all row vectors of F isotropic. Positive/negative definite H admits no nonzero isotropic vectors. For r=2 an indefinite H has two isotropic lines; at least three rows force two on the same line and hence a zero off-diagonal. For r=3 indefinite signature is (2,1) or (1,2); switch each row to make its one-dimensional time coordinate positive. Then the Cauchy–Schwarz inequality on the two-dimensional parts and equality of time/spatial lengths show all nonzero pairings have the same sign (negative for (2,1), positive for (1,2)); a zero pairing is forbidden. Switching signs leaves every triangle's product unchanged, so mixed triangle products contradict rank≤3. The explicit K of rank at most4 therefore has minimum possible rank4 for its sign pattern. This illustrates why the five-direction conic solution cannot be generalized merely by always finding a symmetric rank-three form.

The same explicit direction bank is also **not projectively convex in any affine chart**, although it is locally thickenable. The independent checker enumerates the 32 choices of direction representatives up to simultaneous sign and all covector sectors. Projective convexity would require one orientation in which for each i there is a supporting ℓ_i whose signs on all other chosen representatives are positive; equivalently the original row's signs agree with that orientation at every other index. Every orientation fails at least one row. This refutes the tempting stronger claim that every positive local star is just an affine-projectively convex polygon in disguise. It is a finite negative statement about this explicit bank; it does not impose a general forbidden-pattern size.

## 4. Independent exact controls and reproduction

Run `node check.mjs`. All arithmetic uses BigInt or exact reduced fractions. Independent complete strict-sector backtracking is compared against 2-SAT on all 99 size 3–7 subsets of the earlier generic seven-direction stock and 240 random integer generic stocks of sizes 3…10. Every yes chart's recovered integer covectors and every row's slope values are verified against the exact inequalities. Every no chart provides actual implication edge paths in both directions. Additional positive conic banks of 16,32,64,128 directions pass; extensions of the known bad six to 16,32,64 directions refute all 30,62,126 possible charts respectively, with 12,150 / 113,398 / 976,374 explicit clauses across their charts. Total 1,278,608 exact assertions.

The emitted JSON has keys subsets, random, large, checks. Concatenate numbered subset-*.json and random-*.json arrays in ascending index; large-positive.json is the 4-entry positive array; append large-neg16.json, large-neg32.json and the restored large-neg64.json object in increasing size to get large. The neg64 charts are split: append large-neg64-charts-extra.json to large-neg64.json's charts array. Summary.json records the file list and counts. Run `node rank4-check.mjs` for the independent mixed-triangle rank4 and non-projective-convex positive example (262 exact checks); output rank4-result.json.

This exact polynomial classification is scoped to generic straight stars in R³. Coplanar triples can require zero boundary signs, for which weak-to-strict need not hold; the previous binary-cube obstruction and 60/61 saddle construction explicitly demonstrate why that non-generic setting is separate.
