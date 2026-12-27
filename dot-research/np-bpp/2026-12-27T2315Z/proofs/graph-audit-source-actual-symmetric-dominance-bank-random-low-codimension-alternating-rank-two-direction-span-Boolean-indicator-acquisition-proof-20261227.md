# Random acquisition of the rank-two span in a low-codimension alternating direction space

## 1. Actual projected direction chart

Use the preceding actual verified symmetric affine dominance-bank coefficient parameterization. Let L be its entire true linear direction space (including intercept and retained-input coefficients), with an injective binary parameter chart. Its internal coefficient-matrix direction map B:L→Alt_d(F2) is linear, where Alt_d consists of symmetric zero-diagonal d-by-d matrices. Compute its image V=B(L), its kernel K=ker B and a linear lift of any given image direction back to L by exact binary linear algebra. Let c=binom(d,2)−dim V be the codimension of V in the entire alternating matrix space. This is an exact measured parameter, not presumed small. Compute linearly independent linear functionals B_1,...,B_c on alternating matrices whose simultaneous kernel is V.

Our aim is to acquire W=span{M∈V: rank M<=2}. Every nonzero rank-two alternating matrix is a binary wedge u∧v=u v^T+v u^T, as proved in the preceding rank-two factor theorem. Conversely every binary wedge has rank at most two. The algorithms below maintain the actual span of sampled admissible wedges and never add a direction outside V or of higher rank as a basis candidate. The full span W can itself be smaller than V.

## 2. Exact Boolean indicator and sampling success

Maintain G, the span of the actual independent admissible wedges already sampled. Suppose G is a proper subspace of W. Then some actual rank-two wedge M*=u*∧v* in V lies outside G; otherwise all generators of W would belong to G. Choose any linear functional D on the ambient alternating matrix space such that D vanishes on G and D(M*)=1. Such a functional exists by ordinary binary linear algebra. It is an existential separating functional used only in the probability proof; the algorithm does not need to know this omitted wedge or D.

For independent uniform u,v∈F2^d consider the Boolean polynomial

    P_D(u,v) = D(u∧v) * product_{i=1}^c (1+B_i(u∧v)).

This is exactly the indicator of the event that u∧v is admissible (belongs to V) and D evaluates to one. Each off-diagonal coordinate of u∧v is u_i v_j+v_i u_j, polynomial degree two. Thus after Boolean multilinear reduction P_D has degree at most 2(c+1). It is nonzero because P_D(u*,v*)=1. By the previously proved maximum-degree-monomial support bound for nonzero Boolean polynomials, a uniform random pair (u,v) makes it one with probability at least

    rho=2^(−2(c+1)).

Whenever this event occurs, the sampled wedge is in V but outside G (D vanishes on G), so it yields a genuine independent rank-two direction. The bound holds for every current G strictly smaller than W, even though the witness D may depend on G. No distributional assumption on the code of admissible wedges or any unknown true physical assignment is needed.

## 3. Complete high-probability span acquisition with one-sided validity

Let m=binom(d,2); for m=0 all internal directions are zero and no samples are needed. Start G=0. Independently sample pairs (u,v), compute their actual binary wedge, test the c exact membership forms, and retain the ORIGINAL wedge matrix if it increases the rank of the current direction span. Rank is checked exactly; zero/dependent or inadmissible candidates are discarded. Never replace chosen basis wedges by arbitrary combinations that might have rank greater than two.

Run m stages, each of L0 independent trials, with

    L0 >= rho^(−1) ln(max(1,m)/epsilon)

rounded up (at least one). The algorithm may continue updating G within each stage. Conditional on any history before a stage, if G is still incomplete and no previous trial in that stage increases it, the same per-trial failure probability is at most 1−rho. Hence the probability that a stage begins with incomplete G and makes no increase is at most exp(−rho L0)≤epsilon/m. A union bound over the m stages proves that with probability at least 1−epsilon every stage that begins incomplete increases the dimension. Since dim W≤m, this implies G=W by the end. The probability statement is only about acquisition completeness. On every run, each retained basis wedge is actually admissible and rank≤2 and G⊆W is exactly checked. A miss can leave a larger complement, not introduce invalid directions. The algorithm need not claim to certify equality G=W on a particular run without another proof.

For each retained original basis wedge in G solve the exact map B(h)=wedge to obtain an original complete coefficient-space direction h. Include an actual basis of K=ker B, whose internal matrices all have rank zero. Because the wedge basis is independent in the image, the lifts together with the kernel basis are independent in L. Complete them by arbitrary independent original allowed directions to a basis of L. In the resulting verified full chart, every selected local basis direction has rank at most two internally; only b=dim V−dim G complement directions remain apart. On the high-probability completeness event b equals dim V−dim W, the intrinsic dimension not generated by rank-two members. On any miss, the actual measured b is still correct.

The sampling acquisition uses O(m 4^(c+1) log(max(1,m)/epsilon)) trials and polynomial exact arithmetic per trial, plus ordinary linear algebra in the coefficient chart. For measured c=O(log N) this is polynomial. Then enumerate 2^b complement assignments and apply the previous rank-two per-parameter extension rank and deterministic Boolean rounding theorem to each, giving actual valid function-bank output and optimal rank with separately assigned probability. If b=O(log N) and the actual local dominance-table acquisition fits polynomial time, the combined result is a conditional randomized polynomial rank acquisition. The probability of insufficient basis span and the probability of extension rank miss can be combined by an ordinary union bound, allocating separate failure budgets. In all cases returned physical canonicalization uses only the genuinely verified rounded actual Boolean bank.

No assertion that W=V, that c or b is small on general actual native inventories, that the local dominance bank is easy to acquire, or that maximum rank is near full. This is a structural randomized acquisition for a measured alternating coefficient-direction space, not a generic low-rank-matrix basis recognition theorem, actual arbitrary physical carrier, fixed-gap promise discrimination or NP inclusion. No raw stock rerun.
