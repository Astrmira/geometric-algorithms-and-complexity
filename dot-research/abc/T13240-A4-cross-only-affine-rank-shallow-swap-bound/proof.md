# Cross-only depth barrier for two affine rank arrays

This result is independent of the earlier two-projection-line maximum pair-depth law, which includes both same-line and cross-line pairs. Here only *cross* pairs must be covered, and each row consists of affine score functions of a common real parameter with independently adjustable thresholds. It is the necessary local model for partially selecting two endpoint macro clusters in A4.

Let row A contain n_A finite affine score functions l_i(t), with positive masses totaling a, and row B contain n_B functions m_j(t), masses totaling b. Define r_i^A(t),r_j^B(t) as inclusive within-row cumulative rank masses (all functions with score ≤ the selected function). For a fixed cross pair, its least feasible total included mass with independent row thresholds at common t is inf_t [r_i^A(t)+r_j^B(t)]. Let D be the maximum of these minima over all cross pairs. The parameter can be restricted to any fixed intervals; allowing the entire real line can only reduce D.

**Theorem.**

    D ≥ a+b−sqrt(a²+b²).                               (1)

For two equal rows of m equal-unit labels, the integer max cross rank T must satisfy, whenever T≤m,

    m² + T(T−1)/2 ≤ 2m(T−1),                           (2)

or

    T ≥ ceil[(4m+1−sqrt(8m²−8m+1))/2].

Thus the asymptotic equal-row bound is T/m≥2−sqrt(2)=0.585786..., stronger than unrestricted swap counting with no level restriction. For equal total row masses a=b=1/2, this is absolute cross cap mass ≥1−1/√2≈0.292893. The earlier T2700 all-pairs two-line sharp law ≥1/3 is distinct because it also requires within-row pairs.

## 1. Which swaps matter to cross-pair coverage

First assume each row has unit copy masses and generic affine score coefficients: distinct slopes, all pair crossing times distinct across both rows. We may achieve this by arbitrarily small generic perturbations without worsening any fixed inclusive-rank witnesses: a strict original comparison at the witness remains strict, and between originally tied scores any breaking of the tie can only weakly decrease the chosen copy's inclusive rank. Since there are finitely many desired pair witnesses, simultaneous perturbation preserving these facts is possible.

Fix integer budget T. At any noncrossing parameter the two rank orders are permutations. The set of admissible cross pairs has cardinality

    Q(T,n_A,n_B) = #{(r,s):1≤r≤n_A,1≤s≤n_B,r+s≤T}.

At an adjacent swap between ranks r and r+1 of one row, only the entering lower-ranked copy can gain a new pair, and only with the opposite row's exact rank T−r. Thus at most one new product pair enters, and **no** product pair enters if r≥T. All relevant swaps are in ranks r≤T−1. Consequently if all n_A n_B cross pairs ever qualify,

    n_A n_B − Q(T,n_A,n_B) ≤ S_A + S_B,                 (3)

where S_i is the number of that row's swaps at positions r≤T−1 along the allowed parameter interval. Bound these by the full real-line sweep; intervals do not increase the number of swaps.

## 2. Exact shallow-level swap budget via width potential

The classical sharp bound for the number of intersections among the first k ranks of a simple line arrangement is

    U(n,k)=kn−k(k+1)/2,  0≤k≤n−1.

See Stephan Felsner, Geometric Graphs and Arrangements, Proposition 6.15, https://page.math.tu-berlin.de/~felsner/Buch/gga-book.pdf . Here is a self-contained elementary width proof convenient for our rank transfer.

Label n lines by their order 1,...,n at t=−∞. All slopes distinct, so the final order at +∞ is n,...,1. Each pair i<j swaps exactly once, when i is immediately before j, and its swap changes that order to j,i. For each rank boundary r∈{1,...,n−1}, the sum of the initial labels of the first r lines increases by exactly j−i at a swap at that boundary, and is unchanged by swaps at other boundaries. Its total increase from initial to final is r(n−r).

Therefore the sum of widths j−i over all swaps at rank boundaries r≤k equals

    W(n,k)=Σ_{r=1}^k r(n−r).

Among all pairs i<j, there are n-d pairs of width d. The complete collection of widths d≤k has exactly Σ_{d=1}^k(n−d)=U(n,k) pairs, and total width W(n,k). No larger subset of distinct pairs can have total width ≤W(n,k): the smallest U(n,k) widths are precisely these, and every additional width is positive. This proves the sharp upper bound on low-rank swaps. For example scores l_i(t)=−it+i² cross at t=i+j with exactly j−i−1 other scores below (the difference of another score is (h−i)(h−j)); hence all widths≤k attain the claimed low levels. Simultaneous times can be perturbed generically without changing the strict below counts.

Apply this in (3) with k_A=min(n_A−1,T−1), k_B=min(n_B−1,T−1):

    n_A n_B − Q(T,n_A,n_B) ≤ U(n_A,k_A)+U(n_B,k_B).    (4)

For n_A=n_B=m and T≤m, Q=T(T−1)/2 and U=(T−1)m−T(T−1)/2. Substitution gives (2) and its quadratic-root form.

## 3. Arbitrary positive masses

Given rational masses, replicate each affine score by identical copies of one common unit 1/N. Both row total counts then satisfy n_A=aN, n_B=bN. For each original pair and its witnessing slope, the duplicated inclusive ranks agree exactly with original masses (in absolute unit counts). Tiny generic perturbation preserves the required ranks or improves them by breaking ties. Hence we may apply (4) to duplicated scores. Arbitrary finite real weights are obtained by rational approximation with vanishing total error, allowing budget D+o(1), since any fixed original strict/inclusive witness rank changes by at most the total approximation error.

To prove (1), note its asserted lower value is strictly less than min(a,b). If D≥min(a,b) it is immediate. Otherwise assume D<min(a,b) (and preserve this strict gap during approximation). Divide (4) by N² for arbitrarily large common multiples, taking T=floor(N(D+o(1))). The grid count Q/N² tends to D²/2, and useful swap bounds tend to aD−D²/2 and bD−D²/2. Thus

    ab−D²/2 ≤ (a+b)D−D²,

or ab+D²/2≤(a+b)D. Solving gives D≥a+b−sqrt(a²+b²), proving (1). More generally (4) with clipped k_i gives a necessary piecewise rectangle/area condition even when D reaches a row total.

In two distinct *parallel* projected lines, affine downward planes permit exactly a common slope along the line direction and independently varying intercepts on the two lines. Their cross-only cap depths are precisely this affine rank model. Hence (1) is also a genuine lower bound for the cross-only objective of such physical two-row stocks (with arbitrary heights and weights, including projection coincidences). For intersecting lines this common-slope model need not hold as written; the theorem does not make that additional claim.

## 4. Context and open sharpness

The balanced six-macro construction in earlier T2700 (dot-research/abc/2026-12-30-T2700-a4-two-line-mass-and-ray-profiles/weighted/proof.md) gives cross and same-row maximum absolute mass at most 2a/3+o(1) for equal row masses a=b. Combined with the present cross-only lower, the equal-row cross-only affine rank radius is bracketed in units of one row's mass by [2−sqrt(2),2/3]. The exact asymptotic value is open. The lower bound is sharp as an upper bound on useful swaps, but achieving it as a cross-pair cover would additionally require arranging the other row's ranks so that essentially every useful swap introduces a previously unseen product pair. We do not claim that such a joint arrangement exists.

The proof also applies as a necessary component bound to any fixed-macro shared-slope rank profile: if both endpoint groups must be partially selected and their combined rank budget is below a+b−sqrt(a²+b²), no amount of affine score rearrangement along that common slope suffices. This is a local probabilistic/geometry lower bound, not an unrestricted A4 δ↓ bound.
