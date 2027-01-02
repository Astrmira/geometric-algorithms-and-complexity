# Weighted path-capacity characterization of relative realization complexes

This is a separate strengthening of the directed-cycle representation theorem (dependency manifest 28e276f65c3e7bdf344ce45e526d9efd7e00b38335147717c6bf102a4b26b554). The underlying rational guard construction and generic row arguments are those in that paper and the previous arbitrary-cycle packet.

## 1. Statement

Let G be any finite oriented simple graph on V, let each directed edge e carry a rational factor r_e>1, and let each vertex i carry rational interval parameters 0<l_i<U_i. Suppose no finite simple directed path P from i to j has
l_i product_(e in P) r_e = U_j.
(Zero-length paths automatically satisfy strict comparison by l_i<U_i.)

Define a family K of subsets I of V by both conditions:
1. the induced graph G[I] has no directed cycle;
2. every directed path P from i to j inside G[I] obeys l_i product r_e < U_j.

There are fixed rational old embeddings P0 and P1 with identical GP chirotopes, 8|V|+|E| old points, and a full true rational realization T on P1 indexed by the new vertices V, such that the exact geometric extension complex of T relative to P0 is K. Namely a subset I can be simultaneously realized with old P0 iff I belongs to K. All positive cases can use rational positions.

This is a representation theorem for the indicated weighted graph/path complexes. It does not assert that these are all possible geometric extension complexes, and it does not treat equality at a path capacity threshold without an additional strictness analysis.

## 2. Generic anchors and prescribed radial guard ranges

Use generic rational centers c_i with distinct radial lines and all the nondegeneracies required for the old guard construction. Define alpha_e=r_e/(r_e-1)>1 and, for e=(i,j), choose anchor
a_e=alpha_e c_i-(alpha_e-1)c_j.

To avoid a possible incidental collinearity among three anchors of a triangle for special weight values, perturb the rational r_e slightly if necessary. There are only finitely many simple path products and each comparison to its capacity U_j is strict, so an arbitrarily small rational perturbation preserves all path comparison signs and r_e>1. The family K is therefore unchanged. Choose the perturbed factors avoiding all three-anchor triangle coefficient determinant zero loci. Each such determinant is a nonidentically-zero polynomial in the independent alpha_e-parameters (it is nonzero when all alpha_e=2, by the earlier three-edge argument); a finite union cannot cover a parameter neighborhood. All other coefficient-vector constraints needed in the previous generic-center proof remain valid with any alpha_e>1: the support of each anchor row is exactly the corresponding two center labels, the two coefficients nonzero with sum one, and distinct edges have supports sharing at most one label. Three anchors on a forest have independent rows by leaf elimination. Thus the same generic center and finite guard endpoint selection proof applies after this permissible perturbation. We thereby represent the *exact original K*, not necessarily the identical numerical r_e in a nongeneric coefficient example. In particular all-r_e=2 requires no perturbation.

Choose rational small delta and eta=delta²/100. Each new label i is guarded by the eight old endpoints from the previous construction, with rectangle in basis (c_i,perp(c_i)) defined by
1/(1+U_i delta)<s_i<1/(1+l_i delta), |t_i|<eta.
The proof that full old-pair rows remain constant across these shrinking rectangles is unchanged: all unintended limiting lines miss centers; cross-lines within a radial/normal guard group extrapolate outside the appropriate strip; and their boundary pairs give the four strict guard walls. These arguments use only that both cap parameters approach one with s_min<s_max<1, not the old common-cap constants.

## 3. Complete target and necessary edge inequalities

Set u_i=1/s_i-1. For the radial positions and edge e=(i,j), the determinant identity is now
det(a_e,s_i c_i,s_j c_j)
=det(c_i,c_j) (alpha_e-1) s_i s_j (u_j-r_e u_i).
This follows by expanding with a_e=alpha_e c_i-(alpha_e-1)c_j; all multipliers outside the final bracket except det(c_i,c_j) are positive.

Let P0 have these anchors and guards. Let P1 have the same guards and anchor translations sign(det(c_i,c_j)) K_e delta perp(c_j-c_i), where K_e is a sufficiently large fixed positive rational. For the full target on P1 choose the radial u_i=delta(l_i+U_i)/2 for each i. The ideal normalized edge determinant is O(delta) with bounded coefficient; the normalized contribution of the anchor translation divided by delta tends to K_e |c_j-c_i|²>0. Thus K_e can be chosen to force every target edge sign to equal sign(det(c_i,c_j)). Every other limiting orientation is nonzero except the intended guard degeneracies, so sufficiently small delta gives the same old GP chirotope for P0/P1, the same one-new rows throughout the rectangles, and an entirely genuine GP full target order type T on P1.

Any realization of the target restriction with old P0 has u_i in (l_i delta,U_i delta), |t_i|<eta by the four guard-pair signs. Uniformly over the finitely many edges, transverse deviations add an error O(eta) to the radial determinant, and each positive scale s_i stays bounded away from zero for delta small. The desired edge orientation therefore implies
u_j > r_e u_i - epsilon,
with a common explicit epsilon=O(delta²). For example let M=max||c_i||_infty and B=max||a_e||_infty, and take
epsilon = [4M(M+B)eta+2M²eta²] (1+delta max_i U_i)^2 / min_e[|det(c_i,c_j)|(alpha_e-1)].
The numerator is a uniform determinant error bound from the two transverse linear terms and one quadratic term. The formula applies when edges exist; no-edge case has no obstruction.

If there is a directed cycle, summing its edge inequalities gives sum (1-r_e)u_i > -epsilon*cycle length, impossible for epsilon<delta min_e(r_e-1) min_i l_i. If there is a violating path with l_i product r_e>U_j, propagate the edge lower inequalities along it. The result is u_j > delta l_i product r_e - epsilon C_P, where C_P is the sum of products of the trailing edge factors (including the empty product). Under the strict-comparison assumption the path violation has positive gap from U_j; finitely many simple paths and epsilon=O(delta²) allow choosing delta small enough that epsilon C_P<delta(l_i product r_e-U_j) for every violating simple path. This contradicts u_j<U_j delta. With cycles already excluded, every path is simple. Thus physical realizability implies the two conditions defining K.

## 4. Sufficiency with exact positive margin

If G[I] is acyclic and every directed path respects capacity strictly, choose a rational inflation factor lambda>1 sufficiently close to one that for every path P of length k from i to j,
lambda^(k+1) l_i product r_e < U_j.
The set of paths in a finite DAG is finite, so such a common factor exists. On each vertex j let w_j be the maximum of these inflated quantities over all paths ending at j, including the zero-edge path. Then l_j<w_j<U_j. For an edge i->j, a maximizing path into i can be extended into j because the induced graph is acyclic, giving w_j>=lambda r_e w_i>r_e w_i. All w_i are rational.

Set u_i=delta w_i, t_i=0 and x_i=c_i/(1+u_i) in P0. Each active edge orientation agrees with T by the exact radial determinant identity and strict ratio margin. Every undesignated old/new pair and all-new triple orientation has the same nonzero limiting determinant as the target; all old-pair rows agree by the full guard argument. Thus the whole target restriction T|_(old union I) is simultaneously physically realized. Choose delta sufficiently small uniformly for finitely many I, or use uniform continuity of the undesignated determinant signs across all allowed radial bands. This proves exact equality with K.

## 5. Consequences for single-label simplicial realizability

**Every flag complex on its vertex set is realizable with single new labels, no bundling.** Orient each forbidden pair edge arbitrarily, use every r_e=2 and common l=1, U=3/2. Any selected edge already violates the one-edge path bound; if no edges are present the induced DAG is feasible. The exact complex is thus the independence complex of the forbidden-pair graph, equivalent to any flag complex containing all its singleton labels.

For any integer L>=1, common r=2, l=1 and U strictly between 2^(L-1) and 2^L yield the simplicial complex of induced acyclic subsets with maximum directed path length <L. L=1 is the preceding flag case. L>=2 gives higher-arity exclusions even when every two-label subset is simultaneously feasible. The more general vertex capacities and edge weights create mixed path-threshold complexes.

The arbitrary finite single-label simplicial universality conjecture is not resolved. The present theorem is an important additional exact expressive family beyond pure directed cycles and bundled universality. Its path-capacity constraints may be useful for identifying possible general invariants, but are not asserted to characterize all geometric extension complexes.

## 6. Exact physical controls

Two actual m=5, old-size-45 examples:
- flag case U=3/2 with five forbidden pair edges: all 32 subsets classified, 12 feasible faces and three maximal faces;
- path2 case U=3 with five directed edges: all 32 subsets classified, 23 feasible faces and seven maximal faces.

Each has identical GP old chirotopes P0/P1, full GP true target on P1, and actual simultaneous integer-scaled P0 witnesses for every maximal feasible subset. The standard-library verifier independently enumerates all simple directed paths/cycles, checks all facets, verifies every exact orientation determinant and the uniform error/gap inequality for the constructed examples. All smaller faces follow by deletion, and every nonface by the analytical inequality proof. The examples require no weight perturbation since all edge factors are 2.

Run `python verify.py` with standard Python. The optional discovery source reconstructs integer-scaled coordinates using deterministic rational choices. We do not claim any no7/gate or unrestricted ES7 conclusion.
