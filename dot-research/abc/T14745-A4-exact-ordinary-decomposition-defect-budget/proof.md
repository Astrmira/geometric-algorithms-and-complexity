# Exact ordinary-factor decomposition criterion and a sharp single-defect prime budget

## Scope and external provenance

We continue generalized line-null planar pebble measures on strictly convex m-gons (m≥3, arbitrary chord concurrence). Earlier T14665 proved their equivalence to nonnegative admissible odd-star sums Σw_C Z_{ES(C)}=k∂D in the auxiliary dual convex polygon, and T14630 proved ordinary sets correspond exactly to allowed dual triangulations. Iga's 2005 JMM preliminary abstract (https://jointmathematicsmeetings.org/meetings/national/jmm-archive/1003-05-1446.pdf) already formulated the generalized k-fold semigroup and possible prime decompositions; Iga–Maddox 2007 §6 p.700 also suggested the higher-multiplicity question. We do not claim semigroup existence as new. The exact instance-wise ordinary-factor criterion and quantitative defect bound below are direct new structural consequences of our star representation.

Call an actual chamber good if |ES|=3 (equivalently viable for ordinary pebble sets), bad otherwise (odd |ES|≥5). Put d_C=(|ES(C)|−1)/2. For any fractional or integer generalized pebble measure w of degree k≥0 define its weighted bad-winding budget
                     B = Σ_{C bad} d_C w_C.
We prove:

* An integer k-fold configuration decomposes into k ordinary pebble sets **if and only if all its occupied chambers are good**. For fractional w, its support lies entirely on good chambers iff after normalization degree 1 it lies in the convex hull of ordinary pebble incidence vectors (for k>0); arbitrary degree gives a scaled convex sum. Equivalently the fractional pebble polytope restricted to good coordinates is exactly the ordinary triangulation convex hull.
* Every k-fold configuration has a constructive ordinary-factor peeling of total multiplicity at least max(0,k−B), leaving a residual generalized configuration with degree at most B unless already exhausted. Integer peeling extracts actual ordinary integer copies. In fact a configuration whose positive good-triangle support contains no allowed triangulation necessarily has k≤B, a direct cut certificate.
* A prime integer configuration of degree k>1 obeys k≤B. If it has exactly one bad physical point in chamber C (with all other points good), then k must equal d_C. The sharp d_C-fold constructions from our earlier occupancy theorem attain this upper and are prime. Thus higher prime degrees with bounded selected winding cannot arise from a single bad unit: they necessarily involve collective bad occupancy.

No claim is made about maximal ordinary peeling exactly for general mixed contents, or full prime classification. Original A4 fixed-edge shaving additionally constrains peripheral masses and is not implied by this general decomposition theorem.

## 1. Constructive decomposition when all occupied stars are triangles

Under the exact star representation, good chamber columns are oriented boundaries of actual allowed dual triangles. Let nonnegative weights on only those triangles sum to k∂D, k>0.

Fix the dual root boundary edge (e_0,e_{m−1}). Consider the triangle incidence as a rooted interval grammar: triangle (a,c,b), 0≤a<c<b≤m−1, has parent interval [a,b] and children [a,c],[c,b], with oriented boundary
                ∂(a,c,b)=[a,c]+[c,b]−[a,b]
in increasing index orientation. Root boundary edge [0,m−1] has coefficient −k, and only parent triangles with that interval contribute to it (no outside vertices). Hence at least one positive root triangle exists. For any chosen positive parent, each of its child intervals that is not a single polygon side receives a positive forward-oriented edge contribution. The sum star chain has zero coefficient on that interior dual edge, so some positive triangle must use that child interval as its parent (negative coefficient). Select one such triangle recursively. The interval lengths strictly decrease, so the recursion terminates at boundary edges; by the standard interval triangulation decomposition it yields a genuine full allowed triangulation T, all of whose triangle weights are positive.

Choose δ as the minimum of the current weights of its triangles. Since each triangle of the root interval has weight at most k, 0<δ≤k. Subtract δ times the entire triangulation's incidence vector. The remaining triangle weights are nonnegative, their chain sum is (k−δ)∂D, and at least one formerly positive coordinate disappears. If k−δ=0, there is no residual mass since the chain equivalence gives total zero. Otherwise repeat. Finitely many iterations (bounded by number of positive coordinates) decompose the whole measure into nonnegative ordinary triangulation weights totaling k. If the original w is integral, every δ is a positive integer; each triangulation extracted is one ordinary physical class, so the integer coefficient specifies that many distinct representative copies.

Conversely every ordinary configuration uses only chambers with |ES|=3. A generalized configuration having any positive bad chamber weight cannot be a nonnegative combination of those ordinary incidence vectors: that coordinate is zero in every summand. The iff follows. This strengthens the earlier universal example that k-fold indecomposability occurs from polygon size five onward into a complete criterion for each physical input, and answers part of the historical higher-multiplicity semigroup problem.

## 2. A dual interval cut charging only nonviable stars

Now arbitrary bad stars may have positive weight. Let A_good be the set of allowed good triangles with strictly positive current weight. Use the usual interval dynamic programming feasibility: interval [a,b] of length one is feasible (empty triangulation); longer interval feasible iff there exists (a,c,b)∈A_good with both child intervals feasible. Write φ(a,b)=0 if feasible, 1 otherwise for every 0≤a<b≤m−1.

If the whole root interval is feasible, there is an allowed ordinary triangulation using only positive good coordinates; it can be subtracted with weight δ the minimum positive value among its triangles as before (regardless of bad weights). Such subtraction preserves all nonnegativity and degree. If it is infeasible, φ(0,m−1)=1 and φ(i,i+1)=0 at all leaves.

Define a linear functional Ψ on oriented dual edges by Ψ([a,b])=−φ(a,b) for a<b and reverse sign upon reversing orientation. Then
                  Ψ(∂D)=1.
For any positive good triangle (a,c,b),
        Ψ(∂(a,c,b)) = φ(a,b)−φ(a,c)−φ(c,b) ≤0.
Indeed if parent feasible this is immediate. If parent infeasible, its positive triangle has at least one infeasible child, or else the parent would be feasible. This uses only the actual positive support and does not require all physically viable triangles to be present.

For a bad star Z_S with s=2d+1 cyclically sorted labels, its forward step-d edges have exactly d backward-oriented arcs in the linear order (those starting among the last d labels of S) and d+1 forward-oriented arcs. The former contribute at most +1 to Ψ each; the latter contribute at most zero. Thus
                         Ψ(Z_S) ≤d.
Applying Ψ to the exact generalized chain equality yields
            k = Ψ(k∂D)=Σ_good w_C Ψ(Z_C)+Σ_bad w_C Ψ(Z_C)
                      ≤Σ_bad w_C d_C=B.
This is the claimed exact cut bound for absence of any ordinary support triangulation.

Consequently repeatedly extract an ordinary triangulation whenever one exists and subtract its minimum weight δ, deleting a positive good coordinate at each iteration. If the residue becomes zero, done; otherwise the terminal degree satisfies k_res≤B because its positive good support is now infeasible. No bad coordinate has changed. Thus total ordinary weight extracted is k−k_res≥max(0,k−B). This proof is exact for all real weights, and integer steps give integer copies for integer measures. It does not assert that every possible peeling strategy attains the optimal count of extractable ordinary copies; every full peeling procedure obeys this lower bound.

If an integer configuration of degree k>1 is prime, it cannot admit any positive-good-support triangulation, since subtracting one ordinary copy would leave a nonnegative integer solution of degree k−1>0. Hence k≤B. In particular for exactly one bad point, B=d_C; previous single-chamber occupancy necessity gives k≥d_C for that point, so equality k=d_C holds. Our earlier construction has exactly one bad point (all remaining points peripheral, hence good) at degree d_C and is prime. For general multiple bad units, k≤Σ d_C w_C is a quantitative collective requirement; this is not a subexponential upper on k in terms of m alone because bad multiplicities may themselves grow.

## 3. Native controls: complete one-defect budget and actual prime cut certificates

The standard-library verifier repeats the actual sharp single-chamber d-fold construction in 25 literal or deterministic rational strictly convex stocks m=3–13 (including exact multiple concurrence). For every one of their 4921 physical chambers it constructs the d-fold physical point count (near-vertex prefix formula), maps all its additional peripheral points to their actual support triples, and independently checks its original triangle loads. It then makes two distinct mixtures of this configuration plus an ordinary fan triangulation: one integer mix (one d-fold copy + two ordinary sets), and one rational mix (3/5 of a d-fold configuration + 7/3 ordinary weight). There are 9842 mixtures.

In each mix it performs the greedy ordinary extraction via actual interval support, verifies every extracted dual triangulation's original fan triangle loads on the actual physical representatives, and when no ordinary support triangulation remains, computes the full φ interval cut, checks every positive good and bad star's signed inequality and exact total chain functional. For a bad target chamber the exact amount extracted equals the originally added ordinary degree (2 or 7/3): the budget guarantees at least that much, and occupancy of the one remaining scaled bad point requires residual degree at least d times its mass, so cannot extract more. For a good target all mass decomposes completely. Across the mixtures it verifies 20308 actual peeling steps, 161693 terminal cut coefficient checks, and 918774 independent original triangle load checks of the underlying base configurations.

Separately on the ten primitive determinant prime witnesses from the two prior exact packets (degrees up to 304), it computes the actual positive good support, confirms no ordinary triangulation is available, and independently checks all φ coefficient inequalities and exact k≤B. Their bad budgets and degrees are recorded in replay.json. The k-fold prime proofs by full-rank determinant remain independent. This is exact arithmetic, not optimization or a statistical claim.