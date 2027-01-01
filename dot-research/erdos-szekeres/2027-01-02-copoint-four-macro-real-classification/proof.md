# Complete actual four-root tropical macro census by exact rank-order feasibility

**Status: proved finite, exact classification.** There are 29 equivalence classes of pair-generic normalized tropical four-root directed class matrices under permutation of roots and roles, 17 with all three omitted roles, five of those with no nontrivial two-way module, and exactly one with no nontrivial one-way module. This is an exact finite geometry census, not a proof of face-union superadditivity for all of them.

## 1. Complete rank-order reduction

Normalize each tropical root as (a,b,0) and let c=a−b. Pair-genericity means each of a,b,c gives a strict total ordering of the four points. Relabel roots 0,1,2,3 in increasing a order. Then b and c have 4! possible orders apiece, so there are only (4!)²=576 candidate rank-order pairs. Each feasible pair determines the whole directed class matrix: for a pair of roots, the signs of Δa,Δb,Δc determine the order of (Δa,Δb,0), hence its unique max and min coordinate. Conversely any pair-generic real normalized tropical stock appears in one of these rank pairs.

Let b's increasing coordinate gaps be u_1,u_2,u_3 and c's v_1,v_2,v_3. Independent translations set their minimum values to zero without affecting any rank or directed class. Write a=b+c. For each rank pair, the condition that a_0<a_1<a_2<a_3 is three homogeneous strict linear inequalities D_r⋅x>0 in the six gaps x=(u,v)>0, with each coefficient in {−1,0,1}. Their derivation is explicit: a gap belonging to one of b,c contributes +1 to a difference between consecutive root labels if the upper root's rank passed it forward, or −1 if it passed backward, else zero.

By common positive scaling, strict feasibility is equivalent to weak inequalities x_j≥1 and D_r⋅x≥1. Set z_j=x_j−1≥0 and q_r=1−Σ_j D_rj, so the residual constraints are D_r⋅z≥q_r. This polyhedron is pointed (contained in the nonnegative orthant) and, if nonempty, has a vertex: minimize Σ_j z_j; the sublevel through any feasible point is compact, and the minimizing face is nonempty compact and has an extreme point of the original polyhedron. At a vertex supported on k positive variables, those k variables must be uniquely fixed by k independent active row constraints, because the zero-coordinate inequalities supply the other 6−k independent constraints. Thus k≤3. Equivalently if the active rows restricted to positive support had rank <k, a small nonzero null direction would vary those positive coordinates both ways while preserving all active constraints and the strictly slack ones, contrary to extremality.

The exact checker enumerates every support J of size k≤3 and every k-row subset I, solves the square system D[I,J]z_J=q_I by Cramer's rule when its determinant is nonzero, sets all other coordinates to zero, and checks all nine inequalities with the determinant-denominator cleared. This covers every possible feasible polyhedron, including degenerate vertices with some of the nominal support entries zero. If no candidate works, the rank pair is rigorously infeasible. Coefficients and determinants are tiny exact integers here; no floating-point solver or numerical nonrealizability conclusion is used. For every accepted pair reconstruct the integer gaps by clearing the common denominator, build actual integer a,b,c coordinates and recheck every strict order.

## 2. Equivalence and module checks

For every actual class matrix C (off-diagonal C[i,j]=argmax(z(j)−z(i))) canonicalize the twelve off-diagonal entries over all 4! root permutations and 3! global role permutations, choosing the lexicographically least string. This is an exact equivalence test. A macro's pair {i,j} omits the third role 3−C[i,j]−C[j,i]. Count distinct omitted roles.

For each nontrivial proper subset R of macro vertices with at least two elements, check the one-way module property directly: for every outsider y, C[x,y] is constant over x∈R. For a two-way module additionally require C[y,x] to be constant over x∈R. These are exactly the earlier geometric definitions; the finite test does not infer composition conditions from an unrelated graph. A one-way module may not be treated as a uniform two-way child substitution.

The complete exact result is:
- 576 rank pairs, 151 feasible and 425 infeasible;
- 29 distinct equivalence classes;
- 17 all-three-role classes;
- among those, 5 have no proper nontrivial two-way module;
- among those, exactly 1 has no proper nontrivial one-way module.

The five true three-color two-way primes have canonical strings
  000100121222
  000101121220
  000102222111
  001101121220
  001201211220 .
Only 000102222111 has no nontrivial one-way module. Its witness in increasing a order is
  (4,4,0), (5,0,0), (6,3,0), (9,5,0).
Three of its roots have constant outgoing classes 0,1,2 respectively; the fourth sees them in a cyclic permutation of these classes, distinct from the reciprocal class. Relabel the three outer roots by their constant classes i and the fourth as center. After a possible global role permutation, the center sees outer i in class i+1 modulo 3. This is exactly the separate four-root center/outer cyclic-prism theorem's macro. The opposite cycle is equivalent under role permutation. The other four primes have nontrivial one-way modules, but this classification alone does not yield arbitrary-child volume closure for them.

## 3. Reproducibility

Run node check.js and compare control.json. The output includes the canonical strings, an actual integer coordinate representative, its full directed class matrix, all one-/two-way module masks at that representative, and the count of feasible b,c rank pairs mapping to it, for all 29 classes. The exact enumeration examines 40,898 vertex candidates (early exit for each feasible rank pair), with strict integer rank rechecks on every accepted pair. These finite classes concern the pair-generic four-root tropical geometry; actual planar triangular-hull all-three-copoint stocks induce such classes via log barycentric coordinates, and the previously proved reverse bridge realizes pair-generic finite tropical types physically. No statement about larger primitive macros, arbitrary collinear/degenerate ranks, or unrestricted ES is inferred.
