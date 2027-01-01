# 291. Tolerant LP-type refinement with polynomial-in-k dimension via sunflower sparsification

This packet supplies a genuinely bounded-combinatorial-dimension formulation for the best-with-b-deletions symbolic Lorentz optimizer of 290. The result is useful independently in LP-type optimization whenever the ordinary values are defined on all subsets. It is distinct from the linear sampling bound of 289: the latter works even for general cyclic/degenerate violator spaces, while this packet assumes a totally ordered ordinary LP-type objective and constructs an explicit refined tolerant value. We do not claim an optimal dimension bound or priority over all literature on tolerant LP-type problems.

Let (H,w) be an LP-type problem of ordinary combinatorial dimension δ>=1, with all subset values defined in a linearly ordered set and the ordinary full locality axiom (no special undefined-value exception). Let b>=0 be the allowed number of deletions. There is a refinement of its best-after-at-most-b-deletions objective which is again an LP-type problem, with combinatorial dimension at most

    D_b = δ·δ!·(b+1)^δ + b.

For b=0 the original dimension δ of course suffices. The dimension bound is polynomial in b for fixed δ. We give a direct proof using ordinary bases, a rank-δ bad-subset hypergraph, and sunflower reduction. For the symbolic Lorentz optimization of 282/290 the refinement also has a simple exact geometric violation test and small-subproblem solver.

## 1. Refine the ordinary value by its violation set, without changing dimension

For any G⊂H let

    V(G)={h∈H without G: w(G union {h})>w(G)}.

For nested F⊂G with w(F)=w(G), ordinary monotonicity and locality imply V(F)=V(G). To see this for h outside G, w(F union {h})>w(F) implies the same strict increase at G by monotonicity, and the reverse implication is locality. For any h∈G without F, adding h to F cannot exceed w(G)=w(F), so h is not in V(F) either. Thus complete violation maps agree, not just their restrictions outside G.

Break ties between distinct V sets at the same w-value by any fixed total ordering of all subsets of the finite ground set. Define refined ordinary state

    omega(G)=(w(G), index(V(G)))

lexicographically, where index is that ordering. Equal refined states determine the same violation set W, which we denote V(state). On nested subsets equal ordinary value already implies equal V, so monotonicity, locality, violation tests and ordinary dimension are unchanged by the refinement. In particular omega can be used exactly as an LP-type value of dimension δ.

For the concrete Lorentz optimizer, we instead refine the ordinary value by a fixed lexicographic ordering of the unique positive maximizer's coordinates, which determines its violation set and its physical center polynomial. On nested subsets equal ordinary value gives the SAME unique optimizer, so the same monotonicity/locality/dimension argument holds. At each numerical box the optimizer vector orders lexicographically, and in the symbolic setting each coordinate comparison is eventually the sign of an affine polynomial; if primary quadratic values tie, use that exact eventual lex order. Nothing depends on a numerical tolerance or nondegeneracy of active bases.

## 2. Best tolerant state and its violation-count refinement

Define the best allowed-deletion state and its exact sample violation count by

    s_b(G)=min_{D⊂G, |D|<=b} omega(G without D),
    c_b(G)=|V(s_b(G))∩G|,
    phi_b(G)=(s_b(G), c_b(G)),

ordered lexicographically, with smaller state and then smaller count preferred. This minimum is over finitely many ordinary refined states. The count is always at most b: if a witnessing deletion set D attains the state, consistency forces all its violated sample labels to lie in D.

We need one normalization fact stronger than just equality of violation sets. Let K=V(s_b(G))∩G. Every h in D without K is an ordinary nonviolator of the state, so adding these labels back one by one to G without D leaves its ordinary objective value unchanged. At each step the nested-value property also preserves its complete V. Thus

    omega(G without K)=s_b(G),   |K|=c_b(G)<=b.                  (1)

For the physical concrete case this also follows by feasibility and the unique optimizer order; the abstract proof uses only ordinary locality and monotonicity.

**Monotonicity.** If F⊂G, a best deletion set D_G for G induces F without D_G⊂G without D_G. Ordinary monotonicity gives s_b(F)<=s_b(G). If these states are equal, their V sets agree and the count of violations cannot decrease when passing from F to G. Hence phi_b(F)<=phi_b(G).

**Violation and locality.** Let h∉G and let s=s_b(G), c=c_b(G). If h∉V(s), (1) permits retaining the same state after adding h, by ordinary nonviolation. Monotonicity rules out any improvement and the count is unchanged. If h∈V(s) but c<b, (1) and the larger allowed deletion set K union {h} preserve the state after adding h; the count increases by one, so the refined value strictly worsens. If h∈V(s) and c=b, the same state cannot be attained at all after adding h: consistency would require deleting its now b+1 violated labels. Hence the best state itself strictly worsens. In summary

    phi_b(G union {h})>phi_b(G) iff h∈V(s_b(G)).                (2)

If F⊂G and phi_b(F)=phi_b(G), in particular their best refined states are equal and determine the same V. The same criterion (2) holds in F and G. This proves locality (indeed the complete violation test agrees). Thus phi_b is an ordinary LP-type value on the original optional ground set. The second coordinate c_b is essential when allowing at most b rather than exactly b deletions: a newly violated label can consume unused budget without changing the best state.

## 3. Rank-δ obstruction hypergraph for one optimal tolerant state

Fix G and let t=s_b(G). Define a hypergraph of bad ordinary subsets on labels of G:

    E is bad if |E|<=δ and omega(E)>=t.

Only sets whose ordinary value reaches or exceeds t matter. For any subset S⊂G, its ordinary value is at least t iff it contains a bad E. One direction is monotonicity. For the other choose an ordinary basis E of S with omega(E)=omega(S)>=t, whose cardinality is at most δ by assumption. Thus no geometry or convexity is needed for the rank bound.

Since t is the minimum attainable state after removing at most b constraints of G, every such remaining stock has ordinary value at least t. Equivalently the bad-edge hypergraph has no transversal of size at most b: a set of removed labels hits all bad edges precisely when the remaining ordinary stock has value <t. If the empty set happens to be a bad edge, then the empty subset already forbids any better value, and the following first-coordinate certificate is immediate. Otherwise every bad edge is nonempty and of size at most δ.

We will sparsify this obstruction hypergraph without changing whether it has any transversal of size <=b. There is no need to list it in the actual optimization algorithm; it is a finite proof of dimension.

## 4. Sunflower sparsification and a polynomial-size state certificate

A sunflower of b+2 distinct bad edges is a family whose pairwise intersections all equal the common core C, with mutually disjoint petals outside C. If such a family is present, delete one of its edges from the hypergraph. This does not create a new transversal of size <=b: any such transversal of the remaining b+1 sunflower members must hit C. Otherwise it must hit their b+1 disjoint petals with distinct labels; if a petal is empty, avoidance of C is impossible already. So it hits the deleted edge as well.

Repeat until no sunflower with b+2 members remains. The elementary Erdős–Rado sunflower lemma bounds a uniform δ-element family with no such sunflower by δ!(b+1)^δ distinct edges. It applies to nonuniform rank-at-most-δ families by padding each edge to size δ using new dummy elements private to that edge: a sunflower of at least two padded edges has no private dummy in its core, and unpadding preserves the sunflower property (original edges were distinct). The standard induction proof is quick: if there are b+2 disjoint edges, they form a sunflower with empty core; otherwise the union of a maximal disjoint family has at most δ(b+1) labels and hits every edge. If the family is too large, one of these labels belongs to more than (δ-1)!(b+1)^(δ-1) edges. Remove it from those edges, apply induction in rank δ-1, and add it back into the common core. The rank-one base is immediate. The primary lemma is Erdős and Rado, *Intersection Theorems for Systems of Sets*, J. London Math. Soc. 35 (1960), 85–90, https://doi.org/10.1112/jlms/s1-35.1.85.

The remaining bad-edge family therefore has at most δ!(b+1)^δ edges and still no transversal of size <=b. Let B0 be the union of its edges, so

    |B0|<=δ·δ!·(b+1)^δ.

For every deletion D0⊂B0 with |D0|<=b at least one retained bad edge survives, and consequently omega(B0 without D0)>=t. Hence s_b(B0)>=t; monotonicity and B0⊂G give the reverse inequality. We obtain the exact state certificate

    s_b(B0)=s_b(G).

Now add the original best state's actually violated labels K=V(t)∩G to B0, at most b labels, obtaining B=B0 union K. Monotonicity forces the best state on B to remain t, and because B contains all original K it also has exactly the original violation count. Thus phi_b(B)=phi_b(G), with |B|<=D_b. Every set has such a certificate. Applying the argument to an inclusion-minimal basis itself shows no basis can exceed D_b. This proves the claimed LP-type dimension bound.

This is the tolerant-Helly/sunflower mechanism specialized to an ordinary LP-type bad-value threshold. Classical tolerance-Helly theory already connects bounded-rank hypergraphs with deletion-tolerant certificates; see Montejano and Oliveros, *Tolerance in Helly-Type Theorems*, Discrete & Computational Geometry 45 (2011), https://doi.org/10.1007/s00454-010-9296-6. The proof here states explicitly its application to the refined best ordinary state and to the additional violation-count coordinate, rather than claiming the combinatorial tolerance principle itself is new.

## 5. Physical geometric interpretation and exact symbolic application

For the specific Lorentz optimization with fixed hard box, possible narrow cone, and positive maximum, the refined optimizer order also has a direct convex interpretation. At a fixed real box T, the set of feasible hard-domain points with strictly better objective value than a given positive optimum is convex by concavity of the Lorentz norm. With a fixed lexicographic tie preference, one may add any lexicographically preferable equal-value boundary points: between DISTINCT equal-positive-value points the Lorentz norm strictly increases, by the reverse-Minkowski equality case. Thus the strictly better threshold remains convex even with the tie refinement. Any optional infeasible subfamily relative to this convex better-set has a Helly witness of at most d original optional rows; all original Voronoi halfspaces contain zero, so the better-set must be included in any ordinary infeasibility witness. This recovers the rank-d bad-hypergraph property geometrically as well. The LP-type proof of section 3 avoids any need for this separate geometric argument, but the physical interpretation can be useful.

The symbolic hard-box ordinary LP-type values of 282 are defined on ALL optional subsets (positive objective is guaranteed on a sufficiently small positive w ray), of dimension δ<=d. Refine them by eventual lexicographic optimizer coordinates as described in section 1. The finite comparison orders stabilize for every subset; the LP-type proof of sections 1–4 applies directly to the resulting symbolic ordered states and their exact eventual violation tests. Thus the global tolerant Lorentz winner of 290 can be treated as a refined LP-type problem of dimension

    D = d·d!·(b+1)^d + b,

with the same polynomial coefficient bound for every optional subproblem. The violation primitive (2) is exactly one affine eventual-sign feasibility test at the stored optimizer. Its coincident-state violation count is obtained by exact scan of the optional labels. This refinement preserves the global optimum and the original geometric cover: selecting any maximizer was sufficient for 288, hence breaking ties lexicographically is harmless.

The enriched optimizer can be found by the direct active-row enumeration of 290 on small subproblems. Enumerate at most d independent active hard/optional rows, solve the constant-size nonsingular symbolic stationary systems, test hard feasibility and count optional eventual violations, then choose largest quadratic value with the fixed lex optimizer tie convention. At the chosen winner compute the violation count. For a subproblem of L optional labels the arithmetic is O_d((L+1)^(d+1)). To extract an inclusion-minimal basis, one can test removal of each optional label in a single greedy pass, retaining a deletion if the full refined value is unchanged. A label found essential stays essential when other labels are subsequently removed without value change, by monotonicity; thus at most L+1 such direct solves suffice. This yields O_d((L+1)^(d+2)) work for the simple basis primitive. The basis may have multiple algebraic certificates, but the selected refined value and optimizer are exact.

Use the classical fixed-dimensional LP-type/violator-space randomized framework of Gärtner–Matoušek–Rüst–Skovroň (2008, Theorem 27, https://arxiv.org/pdf/cs/0606087) with dimension D. Its basic violation operation at a basis can be implemented by the exact small-subproblem solve and (2), and its elementary constant-dimensional solves handle sets of size O(D²). A conservative bound on the arithmetic for any one such subproblem/basis primitive is polynomial in D, O_d((D+1)^(2d+4)). The expected number of operations of the abstract algorithm is O(D M + D^{O(D)}) for M optional constraints, so the resulting exact global tolerant optimizer has expected arithmetic bound, e.g.,

    O_d((D+1)^(2d+5) (M+1) + (D+1)^{O(D)}).

This is an additional construction alternative to the exponential-in-b deletion tree and the fixed-degree polynomial-in-M direct enumeration of 290. The coefficient of linear M is polynomial in b for fixed d, while the additive dimension term is very large (D itself grows as b^d). It may be preferable only in certain asymptotic parameter regimes. We do not claim it is the faster practical method, or that standard LP-with-violations fast algorithms apply to the Lorentz objective without proof. The sampling bound on actual unsampled conflicts remains the much sharper linear-in-(d+b) bound of 289; applying a generic LP-type sampling bound to enlarged dimension D alone would be weaker.

## 6. Relation to prior k-optimized LP-type results and dynamic consequences

Gärtner, *Sampling with removal in LP-type problems*, Journal of Computational Geometry 6(2) (2015), 93–112, https://jocg.org/index.php/jocg/article/view/2980, constructs a k-optimized LP-type problem under nondegeneracy assumptions, bounds its dimension by O(δ^(k+1)), and proves a matching lower as δ grows for fixed k (see Section 7.2 of its primary ETH-hosted PDF: https://www.research-collection.ethz.ch/server/api/core/bitstreams/8e3028c5-9aa3-44f0-afb5-da718e07eaa6/content). The lower construction explicitly fixes k and requires k+1 to divide δ; it does not contradict a bound polynomial in k for fixed δ. Our sunflower argument is complementary in parameter dependence. It also handles ordinary abstract degeneracies through the refined V state and violation-count coordinate, rather than relying on a regular unique-basis assumption. The actual new sampling improvement in all violator spaces is the separate packet 289, which does not require constructing this larger-dimension problem. No priority claim about the tolerated dimension refinement is made.

For the compressed rank-k geometric index, this smaller polynomial bound on the tolerant enriched basis has another consequence. In a fixed site/direction program on r optional constraints, at most D labels can be extreme for phi_b (removing them strictly improves the refined value), by the ordinary basis argument. In particular at most D labels can change the chosen global optimizer when removed (a changed optimizer necessarily changes its refined state). Random incremental insertions therefore have a polynomial-in-k backwards-analysis count of region changes, independent of the exponential deletion-tree output count. The persistent all-prefix physical incidence theorem using this observation is separate; this packet establishes only the optimizer dimension and exact algorithmic primitive.

Native controls verify the count-refined tolerant LP-type axioms on degenerate small abstract objective problems and physical symbolic Lorentz stocks, plus exact preservation of tolerant threshold infeasibility under sunflower reduction. They do not attempt to infer the polynomial dimension bound from finite cases alone.
