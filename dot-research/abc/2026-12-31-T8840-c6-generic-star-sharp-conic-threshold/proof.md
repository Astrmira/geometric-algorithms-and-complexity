# Sharp local straight-star thickening threshold: d=2, d=3, d≥4

**Theorem.** Fix a common point p in R^d and finitely many pairwise nonparallel nonzero directions V_i. Along each direction choose d+1 distinct labeled parameters t, including 0 and at least one t<0 and one t>0. Call this stock locally thickenable if arbitrarily close perturbations (keeping all copies of p shared) give full d-simplices whose pairwise intersections are exactly {p}. Then:

* In d=2, any two such straddling directions already make local thickening impossible.
* In d=3 with no three directions coplanar, local thickening has an exact finite sign criterion below. **Every such stock of at most five directions is locally thickenable. Six generic directions can already fail**, and by extension every larger cardinality has generic failure examples. There are also generic positive stocks of arbitrarily large cardinality.
* In every d≥4, every finite stock of pairwise nonparallel directions is locally thickenable, with no three-direction general-position requirement.

This is a local theorem for stars; it is not a global embedding theorem for Hales–Jewett or arbitrary linear hypergraphs.

## 1. Three-dimensional exact criterion

Write condition W: there are nonzero covectors ℓ_i⊥V_i such that for every i≠j, the two evaluations ℓ_i·V_j, ℓ_j·V_i have the same sign whenever both nonzero. Condition S requires every such evaluation nonzero and the signs equal.

**Local thickening ⇒ W.** For each i choose a labeled t_-<0<t_+. In a valid nearby configuration, the two exclusive points still straddle the common point p under coordinate V_i·x. Their strict convex combination of the same longitudinal coordinate as p has displacement C_i⊥V_i and C_i≠0 (otherwise p lies in its exclusive chord, contradicting full simplex). Normalize C_i to q_i. Given a sequence of valid perturbations converging to the fixed stock, choose convergent unit q_i and simultaneous unit separating normals n_ij, oriented positive on exclusive vertices of i and negative on those of j. Such strict separator through p exists: the two pointed tangent cones intersect trivially, so zero is outside the convex hull of the positive generators of one and negatives of the other. Otherwise a nonnegative dependence gives either a nonzero common cone vector, or a positive dependence within a pointed cone. The limiting normals annihilate both V_i and V_j by their two opposite straddlers, hence are ±(V_i×V_j)/||V_i×V_j||. The limiting q_i remain unit transverse vectors. Since n_ij·q_i≥0 and n_ij·q_j≤0 in the limit, the covectors ℓ_i=q_i×V_i obey W. Every zero boundary is allowed.

**W ⇒ S under no-three-coplanar.** For each i a nonzero ℓ_i⊥V_i can annihilate at most one further V_j, since annihilating two would be orthogonal to three independent vectors. For every unordered pair with a zero evaluation choose its target common sign to be the already nonzero partner's sign, or + if both vanish. For each row i with one zero, individually perturb ℓ_i within V_i⊥ so its formerly zero evaluation has that target sign. Such a direction exists because V_j is nonparallel to V_i. A sufficiently small perturbation preserves every formerly nonzero evaluation. These choices are independent, since each row has at most one zero. Rows with none remain unchanged. This proves S.

**S ⇒ local thickening, even without no-three-coplanar.** Set Q_i=V_i×ℓ_i and R_i=ℓ_i. They give a basis V_i,Q_i,R_i; Q_i×V_i=||V_i||²ℓ_i. Choose
    P_i(t)=p+tV_i+ε t² Q_i+ε² t³ R_i.
For each pair let n_ij be V_i×V_j oriented so n_ij·Q_i>0. The strict symmetric signs give n_ij·Q_j<0. This fixed normal annihilates both linear terms, and its quadratic term dominates the cubic for each of finitely many nonzero parameters at sufficiently small positive ε. So it strictly separates the exclusive vertices through p, proving the required convex hull intersection. The four distinct parameter values give a nonzero Vandermonde determinant in the basis V_i,Q_i,R_i, so the tetrahedra are full for all ε>0. As ε decreases the stock converges to the prescribed star.

Conditions W and S therefore coincide with the actual local geometric property for generic directions. They are invariant under invertible affine changes of the original stock (and oriented direction choices do not matter). For nongeneric directions W remains necessary and S sufficient, not claimed equivalent.

## 2. The five-direction conic theorem

Take five nonzero directions in R³, no three coplanar. The space of real symmetric 3×3 matrices H has dimension six. The five homogeneous equations
    V_i^T H V_i=0
admit a nonzero solution. Every such solution is nonsingular. Indeed a nonzero singular real symmetric form of rank at most two has zero set either a plane, a line, or a union of two planes (diagonalize and consider its signs). Each plane holds at most two of the given directions. Thus no such form can vanish on five of them.

For i≠j, V_i^T H V_j is nonzero: if it vanished, the two-dimensional span of V_i,V_j would be totally isotropic for the symmetric form H; H would map it into its one-dimensional Euclidean orthogonal complement, contradicting injectivity. Let ℓ_i=HV_i. These nonzero covectors annihilate their own V_i and their mutual evaluations are exactly equal and nonzero by symmetry. Thus condition S holds. For fewer than five directions, extend to five generic directions by avoiding the finitely many planes of earlier pairs, then restrict the resulting assignment. The same conic construction applies to any number of nonparallel directions lying on a nonsingular real projective conic.

This is the geometric reason for the threshold five: six coefficients of the symmetric form allow five independent homogeneous point constraints, and genericity prevents both singular conics and orthogonal distinct isotropic points. The theorem is not contingent on numerical experiments.

## 3. Explicit generic six-direction failures

Use the seven integer vectors, indexed 0 to 6:
(10000,-31,-16), (-15,9976,38), (10011,9994,16), (-38,-15,9963),
(10041,38,9997), (32,10021,10042), (9990,9987,9965).
All 35 triple determinants are nonzero. Four six-subsets have no strict assignment, with actual DFS counts at depths 0,...,6:
* 0,1,2,3,4,5: 1,10,50,98,130,64,0;
* 0,1,2,3,4,6: 1,10,50,98,106,64,0;
* 0,1,2,4,5,6: 1,10,50,98,98,22,0;
* 0,1,3,4,5,6: 1,10,50,98,98,22,0.

Exact sign enumeration: in the plane ℓ_i·V_i=0, eliminate one coordinate by a two-parameter linear integral map. Every other direction defines a nonzero central zero line, and genericity makes all these lines distinct. Compute the two exact primitive boundary rays of each, cyclically sort by halfplane and determinant, and use the sum of each pair of adjacent rays to sample its complete open sector. Each row has exactly 2(m−1) possible strict signs. Dynamic prefix DFS tests mutual equality of signs with all previously assigned rows. Every strict tuple would have a surviving prefix at every depth; final zero is exhaustive. As a separate check the weak sign enumeration adds every boundary ray and explicitly checks weak compatibility; the four six-subsets also have zero final weak tuples. This is consistent with the analytical equivalence W⇒S. All 21 five-subsets have exact positive symmetric-conic and full tetrahedral certificates; the full seven is also negative. The remaining three six-subsets have strict positive assignments (the exact controls record all subset counts).

These failures are real, generic open-neighborhood impossibilities for the prescribed straight stars, not restrictions on a particular polynomial perturbation. The vectors are close to the binary cube star but intentionally no longer obey its coplanar triples. The five-direction theorem is thus sharp at six, even under full local general position.

## 4. Dimension phase transition

**d=2.** A pairwise separator, if one existed in arbitrarily close perturbations, can be normalized and passed to a limit. The two straddling directions of each limiting line force the unit limit to annihilate both directions. Distinct nonparallel vectors span R², a contradiction.

**d≥4.** For every pair i,j, choose transverse vectors Q_i,Q_j whose projections to span(V_i,V_j)^⊥ are linearly independent. This can be done simultaneously for any finite stock. For a given pair the complement has dimension d−2≥2, so such a choice exists; its failure is a proper polynomial vanishing condition on the combined vector choices. A finite union of these proper algebraic sets cannot exhaust real coefficient space (equivalently take the product of a nonzero polynomial minor for each pair). This also implies each Q_i independent of V_i, for a stock with at least two directions; with one direction choose freely.

A linear covector n_ij orthogonal to V_i,V_j can take any prescribed pair of values on Q_i,Q_j, so choose it positive on Q_i and negative on Q_j. Independently extend V_i,Q_i to a basis V_i,Q_i,R_i,3,...,R_i,d and set
    P_i(t)=p+tV_i+ε t²Q_i+ε² t³R_i,3+...+ε^(d-1)t^dR_i,d.
For every nonzero parameter the quadratic term dominates the higher terms in all pair separating inequalities at sufficiently small ε>0. The basis and Vandermonde determinant show each d-simplex is full; pair separation gives precisely common p. This handles arbitrary real parameters and arbitrary finite pairwise-nonparallel directions in d≥4.

## 5. Reproduction and exact physical controls

Run `node check.mjs` (no packages). It emits one JSON object with keys subsets, negatives, conics, higher, checks. The frozen outputs split that object into subset.json, negative.json, conic-00/01/02.json arrays concatenated in that order, higher.json, and summary.json. The 15,468 BigInt assertions include:
* all 3–7-direction subsets of the explicit seven and strict/weak negative six controls;
* 21 exact symmetric conics, computed by alternating 5×5 cofactors of the isotropic equations; every pair's bilinear equality/nonvanishing;
* 105 actual full rational tetrahedra for those conic banks and all 210 intra-bank pair separators;
* d=4,m=9; d=5,m=12; d=6,m=15 actual full rational simplices, 207 intra-bank pair separators, each derived by exact 4×4 Cramer equations and complete basis extension.

In these physical controls integer coordinates are scaled by D^(d−1), corresponding to ε=1/D, with D chosen by an explicit domination bound on the higher powers. D may be increased arbitrarily to approach the fixed straight stock. All simplex volumes and every exclusive strict separation inequality are checked independently of the leading-order proof. `moment-check.mjs` gives an additional exact generic all-positive family of 4,7,12,24 moment-conic directions and repeats independent seven-star negative sign cells (including zero boundaries); output moment-result.json. None of these local success certificates is asserted to glue into a global HJ(4,3) stock.
