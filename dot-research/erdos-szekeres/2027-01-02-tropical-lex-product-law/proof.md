# Exact tropical three-class lexicographic product law, and cubic lower family at triangular hull

**Status: proved complete for the specified homogeneous lexicographic tropical class hierarchy, with actual rational planar realizations.** This gives genuine stocks with all interior roots having exactly three copoints and a sharp cubic growth exponent already at a three-vertex actual hull. It does not prove the unrestricted graded Erdős–Szekeres bound or the independent virtual-phase completion conjecture.

## 1. Physical tropical class hierarchy

Fix L digit levels with branch sizes t_l≥2 and, at each level l, a distinct ordered pair of class indices (i_l,j_l) from {1,2,3}; the pair type may repeat across levels. Reversing the pair orientation just reverses that digit order, so one can use unordered pair types with one fixed orientation each. Let k_l be the remaining third class. There is one inner label for each digit vector a=(a_1,...,a_L), 0≤a_l<t_l.

For distinct digit labels a,b, let l be their first differing digit. Define the class of b at a as i_l if b_l>a_l, and j_l if b_l<a_l. This abstract hierarchy is a physically realizable ordinary three-copoint stock with three actual anchor vertices.

For clarity, a self-contained realization uses integer tropical vectors
    z(a)=Σ_l R^(L−l) a_l (e_(i_l)−e_(j_l))
in R³ modulo a common coordinate shift. Choose integer R>4 max_l t_l. In z(b)−z(a) the first differing digit dominates the sum of the remaining coordinate differences: for any pair of coordinates the absolute later contribution is at most 2(max t−1) Σ_(s< L−l) R^s, strictly smaller than R^(L−l). The leading coordinate differences have distinct order i_l, k_l, j_l or reverse. Thus all three differences are strictly ordered, with unique maximum exactly the displayed class of b at a. Add per-vector common integers to make exponents nonnegative, then take positive barycentric vectors X(a) proportional to coordinates T^(z_i(a)) for integer base T>4. Add the three actual anchor vertices e_1,e_2,e_3.

At any inner root a, the maximum coordinate ratio X_i(b)/X_i(a) gives this class; every nondominant ratio is at most 1/T of the dominant one. The corresponding statement for an anchor is immediate, with only one nonzero ratio. The three-class rooted closure equivalence is precisely the previously proved tropical bridge, and can be seen directly. If a subset misses class i, every member y has ratio_i≤(1/T) Σ_(j≠i) ratio_j; convexly averaging to a would require 1≤2/T, impossible. If a subset meets every class, choose one point of each. Normalize its ratio column by its dominant diagonal entry; the matrix is I+E with off-diagonal entries ≤1/T and row sum ||E||∞≤2/T<1/2. Its solution to (I+E)β=1 is strictly positive by the inverse series bound. Reversing the column scaling gives a strictly positive convex combination (sum automatically one in normalized barycentric coordinates), so a is inside the true triangle of the three chosen points. This proves that all actual copoints at every inner point are exactly the three complements of their nonempty classes. In particular the actual hull is the triangle and all inner labels have m=3. Strict ratio margins and this proof persist under arbitrarily small independent positive-coordinate perturbations. Avoiding the finitely many zero determinants and coincidences gives actual rational GP by density, as in the prior tropical realization theorem. This is not an assumption that every abstract coloring is geometrically realizable; the displayed first-difference order is expressly realized.

## 2. Exact eight-state recurrence

In an identical suffix hierarchy S, for any B⊆{1,2,3} let F_S(B) be the maximum number of inner labels selectable so that every selected root has some missing class after accounting for its relations to the other selected labels and to a set of external classes B present uniformly at every root. This is precisely the convex-independence condition for these rooted three-class stocks. B can be any set, even if not yet realized by actual anchors; when computing actual K at the top, it is exactly the set of chosen hull anchors.

For a terminal single label the table is F(B)=1 unless B is all three classes, in which case F(B)=0. Suppose we extend the suffix by a level of t identical child copies, linearly ordered, with later roots of common class i and earlier roots of class j (i≠j). If a selection occupies only one child, its capacity is F(B). If it occupies at least two, its earliest occupied child sees external class i, its latest sees class j, and every intermediate occupied child sees both. These relations are uniform for all child labels because of the first differing digit. Child selections are otherwise independent. Thus the exact recurrence is
    F'(B) = max{ F(B),
                 F(B∪{i}) + F(B∪{j}) + (t−2) F(B∪{i,j}) }.
The second expression is an upper bound for any multi-child selection. It is attained whenever both endpoint capacities are positive by choosing the earliest and latest actual children and all intermediate positive-capacity children. If an endpoint capacity is zero, the double-block capacity is zero by monotonicity in B, and the expression is at most F(B), attained in a single child. For t=2 there are simply no intermediate children. Thus no nonempty-endpoint assumption is concealed.

At the top the physical maximum convex subset has size
    K = max_B (|B| + F(B)).
Indeed the chosen true hull anchors are always extreme, and their classes are exactly B at every inner root. A selected inner label is extreme iff it misses some class. This formula is necessary and sufficient for actual ordinary convexity of every subset, not just for abstract tropical chain lengths.

## 3. Closed form for every homogeneous layer sequence

For each missing-class index k define
    w_k = ∏_(l:k_l=k) t_l
with empty product one. Let u=# {k:w_k=1} be the number of absent pair types. Then the full eight-state table is exactly:
    F(∅) = w_1+w_2+w_3 − min(2,u);
    F({k}) = Σ_(i≠k) w_i − 1[w_k=1];
    F({i,j}) = w_k for the omitted k;
    F({1,2,3}) = 0.
These formulas include the terminal hierarchy (all w=1,u=3).

Proof by the recurrence. Attach a layer with pair i,j, omitted class k and t≥2. The capacity F({i,j}) multiplies by t because both newly present classes were already blocked; capacities whose single missing class is i or j stay unchanged because only one endpoint child can remain nonempty. Thus w_k←tw_k and the other weights are unchanged.

For singleton external class k, the new F({k}) is exactly w_i+w_j: the endpoint capacities are respectively w_j and w_i, while intermediate capacity vanishes. Hence its singleton deficit from the sum of available weights becomes zero. For external singleton i or j, one of the new classes was already blocked, and the recurrence adds (t−1)w_k to the old capacity, keeping its deficit unchanged. Starting from singleton deficits one at the terminal label, this proves precisely 1[w_k=1].

For the empty external set let d be the previous deficit from Σ w_i, and d_i,d_j the singleton deficits just proved. The two branches of the recurrence give respectively the new full sum minus d−(t−1)w_k and minus d_i−d_j (i.e. deficits d+(t−1)w_k and d_i+d_j). Hence the new deficit is their minimum. Initially d=2. If only one pair type has appeared, both other singleton deficits are one and d remains 2; when the second type appears, the other singleton deficits sum to one and d becomes 1; when the third appears, their sum is zero and d becomes zero. Subsequent layers of already present types preserve these respective deficits by the same formula. Equivalently d=min(2,u), as claimed. This is an induction over all levels in reverse hierarchy order, and uses no measurements.

Evaluating max_B above gives the exact physical K:
- no pair type present: one inner label, K=3;
- one type present, weight w>1: K=w+2;
- exactly two types, weights v,w>1: K=v+w;
- all three types present: K=w_1+w_2+w_3.
The complete number of inner labels is N_inner=∏_k w_k. The proof checks all anchor subsets, so adding the three hull anchors cannot increase K beyond these values.

## 4. Sharp within this architecture and cubic geometric lower family

For any a,b,c≥2 take three levels of the three distinct pair types with branch sizes a,b,c. This gives a true rational GP stock with
    h=3,  N=abc+3,  K=a+b+c,
and every inner root having m=3. For fixed sum K≥6 the largest such product is the usual balanced integer product
    floor(K/3) floor((K+1)/3) floor((K+2)/3).
Thus already at a three-vertex actual convex hull there are Θ(K³) genuine three-copoint roots, leading coefficient 1/27 in this cubic family. This complements the prior upper (K−2)^3 counting theorem and establishes the exponent three in the triangular-hull case. The global sharp coefficient remains open; this construction is not proposed as its proof.

More generally the exact maximum N_inner among all homogeneous layer sequences with maximum convex size ≤K is the maximum of:
    1 (terminal),
    K−2 (one type, K≥4),
    floor(K²/4) (two types, K≥4),
    balanced three-factor product (three types, K≥6).
Each maximum is taken only over available cases; the integer balancing follows by replacing two factors differing by at least two with closer factors of equal sum. Conversely each integer factor≥2 is realized by one level of its type, so the upper within this architecture is sharp without assuming unrestricted convex geometry. For large K the three-factor term dominates. Repeating layers cannot improve the optimum since the products w_k already capture all such repetitions.

This hierarchy has a genuine addition/multiplication duality: the three direction-specific widths multiply point counts but add to the physical convex capacity once all three pair types are used. It is an explicit testbed for the stronger virtual-phase completion Hall conjecture and for future nonhomogeneous hierarchy generalizations. It is independent of the failed direct rank-sum and fixed-hull-copy approaches.

## 5. Exact independent controls

Run node check.js. It checks 720 deterministic abstract layer sequences against both the closed table and recurrence, and independently brute-forces 1,448,199 nonempty subfamilies of 321 smaller hierarchies for all eight external-class states. Additionally it produces 39 actual rational homogeneous planar stocks using the exponential integer-coordinate construction triangulated in the three actual anchors, with multiplicative integer perturbations preserving all dominant ratio margins. Every perturbation is accepted only after exact GP determinants. The checker verifies 354 physical inner roots, 19,714 GP determinants, 4,590 first-difference maximum-coordinate comparisons, and 310,848 actual rooted triangle containment tests against the three-class rule. Independent exact rational slope order and cup/cap path DP recover the predicted full physical K and h=3 in every bank. Since GP and triangle containment completely determine ordinary rooted closure by Carathéodory, these tests are actual geometry controls, not merely abstract signs. The analytic uniform margin and inductive formulas prove the general homogeneous model independently of this finite census.
