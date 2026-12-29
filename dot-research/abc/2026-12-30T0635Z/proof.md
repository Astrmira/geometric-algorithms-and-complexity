# C6: an explicit binary inscribed refinement has no independent one-per-cluster transversal

This is a finite positive partial-substitution phenomenon complementing c6-full-binary-substitution-law. It disproves the tempting claim that one can always avoid refined facets by taking exactly one copy of every old vertex. It is **not** a claim that the full independent number is below half the refined vertex count; allowing doubled clusters and empty clusters makes a different question.

## 1. Explicit rational geometry

Take 60 rational circle directions in cyclic order, constructed from 15 first-quadrant rational half-angle parameters in witness.json and their quarter-turn rotations. From a direction (c,s) form the inscribed rational trigonometric moment-curve vertex
\[
u=(3c/5,\ 3s/5,\ 4(c^2-s^2)/5,\ 8cs/5)\in S^3.
\]
The positive equal-weight sum of a quarter-turn orbit is zero. The 60 vertices have full affine span (independently checked by a nonzero five-point affine determinant), so their hull Q contains zero in its interior. Every point is extreme by strict sphere convexity.

The old facets used are all four-sets consisting of two disjoint cyclically adjacent pairs. There are exactly \(60\cdot57/2=1710\) such sets, and the exact rational support test in the replay confirms that every one is a strict tetrahedral facet, with all other old vertices strictly below. This also matches the upper possible number \(f_1-f_0\le\binom{60}{2}-60\) for a simplicial four-polytope. We do not need exhaustiveness of the old facets for the no-one-copy claim, only these certified supporting facets.

At vertex u_i the explicit ambient rational vector \(w_i\) from witness.json (four integer coordinates over the common denominator) is projected onto its tangent space:
\[
v_i=w_i-(w_i\cdot u_i)u_i.
\]
Both refined copies, labeled bit 0 (minus) and bit 1 (plus), are the rational inscribed points
\[
u_i^\pm(\epsilon)=
\frac{(1-\epsilon^2\|v_i\|^2)u_i\pm2\epsilon v_i}{1+\epsilon^2\|v_i\|^2},
\qquad \epsilon=2^{-24}.
\]
Here each v_i is nonzero, all 120 refined points are distinct, and their unit norms are checked exactly. This is a finite specified geometry, not an infinitesimal-only result.

For every certified old tetrahedral facet F compute an outward normal n_F exactly by signed affine cofactors. Its four tangent signs \(n_F\cdot v_i\), i∈F, are all nonzero (6840 exact tests). For each of its four macro vertices choose the plus copy if the sign is positive, minus if negative. The full refined rational facet test checks this four-copy set lies on a strict supporting hyperplane of the actual 120-point hull at the above specified epsilon, with every other refined point strictly below or above according to the orientation. All 1710 predicted one-plus-one-plus-one-plus-one lifted facets are thus actual strict refined facets. The certificate needs no assumption about any other refined facets.

## 2. Boolean formulation of one-per-cluster independence

A choice of exactly one point from each of the 60 clusters is specified by Boolean variables \(x_0,\ldots,x_{59}\), with bit 1 meaning plus. Every certified old lifted facet gives the four-label clause forbidding the particular preferred sign tuple \((\sigma_i)_{i\in F}\):
\[
\bigvee_{i\in F}(x_i\ne \sigma_i).
\]
In particular if the preferred tuple contains bit 0, that position gives the positive literal x_i; if preferred bit 1 it gives the negative literal not-x_i. All 1710 clauses are derived from exact geometric cofactor signs, rather than a numerical flag. If the formula is unsatisfiable, every choice of exactly one refined point per cluster contains one of the 1710 strict refined facets, and therefore is not independent in the full facet hypergraph.

## 3. Independently checkable resolution refutation

The attached resolution.b64 is a zlib-compressed JSON resolution sequence, encoded in base64. Its decompressed SHA-256 is recorded in resolution-meta.json. Number the original 1710 clauses in lexicographic order of their old four-set F, then number resolution steps sequentially. Each triple (a,b,x) refers to two already established clause indices a,b and a pivot variable x whose opposite literals occur in them. Derive the standard resolvent: union the literals of the two clauses, deleting both literals on x. The verifier checks the opposite-pivot condition and that no step is tautological. The final derived clause is empty.

The discovery used a numerical SAT/MILP search on nearby tangent directions, but the actual certificate uses only exact rational geometry and integer mask operations. The raw DPLL proof has 4100 resolution steps, trimmed to the 3974 ancestors of its final empty clause. An independent verifier reconstructs all original clauses from witness.json, confirms the actual strict refined facets at epsilon=2^-24, and checks all 3974 resolutions, including hash and final empty clause. Thus it does not rely on the DPLL solver or any numeric optimization. generate_resolution.py additionally regenerates the proof if desired.

## 4. Scope

This explicitly refutes universal one-per-cluster independence for generic-looking binary inscribed close substitutions, even using only the one-plus-one-plus-one-plus-one lifted facets. It exhibits a way in which partial substitution creates genuine constraints that the simple “take one copy of every old vertex” argument cannot evade. It makes no assertion that there is no independent subset of 60 (or more) vertices with some doubled and some empty clusters. Nor does it yet give a polynomial-rate inscribed four-polytope construction. A global alpha estimate must account for those alternate occupancies and all refined facet types.

