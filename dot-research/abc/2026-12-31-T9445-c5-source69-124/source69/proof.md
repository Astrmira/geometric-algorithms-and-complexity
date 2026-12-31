# A second sparse forbidden edge-sign pattern (source 69)

## Human geometric theorem (11 labels)
In any actual prime simplicial convex 4-polytope under the no-safe-five hypothesis, with distinct labels a,b,c,d,e,f,j,k,l,m,n, the following 29 signed edge incidences are impossible.

Absent: ac, ae, bd, be, cd, ce, de, aj, ak, al, am, an, bf, bj, bk, bm, bn, cm, cn, df, dj, dk, dl, ef.
Present: ej, ek, el, em, en.

Here E is a true edge of the inverted convex stock boundary; A(xyz) means an ordinary ball cap triple in the fixed chart, T a true triangular face, and Q a true tetrahedral facet. As in the earlier geometric reduction, no-safe-five means each five-label subset contains a cap triple. Every cap triple induces a connected graph. For a missing pair xy, labels f with A(xyf) form a repair core of size at most three and are pairwise true neighbors; a repair core of size three is a true triangle R and both xR,yR are facets. Also, all triples of common nonneighbors of any pair are caps. A cap with all three constituent edges true is a true triangle. Primeness says four true boundary triangles on four labels force that tetrahedron to be a facet. These are the same independently proved necessary geometric relations used by the exact preceding source53 pattern.

1. a,b have common nonneighbors e,j,k,m,n. Hence every triple in {e,j,k,m,n} is a cap. Similarly a,d have common nonneighbors c,e,j,k,l. The missing pair ce has repairs j,k,l, forcing triangle jkl and facet Q(e,j,k,l). In particular S={e,j,k} is a true triangle. b,d have common nonneighbors e,f,j,k, so A(efj) and A(efk).

2. For each u=m,n consider the five-set {a,b,e,f,u}. Exactly two of its ten triples can be caps: a f u and e f u. In details the triples abe, ab u, aef, ae u, bef, be u, bf u are disconnected by the specified absent edges. The remaining abf is also impossible: d,e have common nonneighbors b,c,f, giving A(bcf); if A(abf), the missing bf has repairs c,a which are nonadjacent. Thus A(afu) or A(efu).

3. If A(efu), the missing ef has repairs j,k,u and forces E(ju), E(ku). If A(afu), consider E(ju) false: then c,j have common nonneighbors a,d,u, so A(adu). The missing au has repairs d,f, which are nonadjacent, contradiction. The same argument with k forces E(ku). Thus both edge signs are present for each u regardless of choice.

4. By step 1 cap triples eju, eku, jku all exist. Their constituent edge signs are present by the hypothesis and step 3, including jk from the earlier facet. They are true triangles. With S true and prime, this forces Q(e,j,k,u) for both u=m,n. Together with Q(e,j,k,l), three distinct facets contain true ridge S, contradicting the exact two-facet incidence of a simplicial closed sphere.

The human result needs no low-degree bound, no determinant assignment and no page bound for missing triangles. Scope is the forbidden finite pattern under the actual convex no-safe-five reduction, not a theorem that no-safe-five stocks themselves cannot exist.

## Exact source69 original proof
Concurrently the full common min-degree-six page/tight model produced a 96-step unit, 28 original reduced core and 2-step RUP certificate under these 29 input signs only; zero local link or determinant/Radon clause dependencies. It uses page degree for a true triangle, independently justified by prime and exact ridge degree. The manifest records exact original clause indices/hashes and an independent full common-CNF regeneration with standalone unit/RUP check. PySAT needed only for deterministic counter encoding, not to solve. It verifies no original input other than the listed 29 edge signs is used.

The source69 raw low representative contains the 29 signs after relabeling; the explicit high/low map and original raw orbit reconstruction are replayed by verify.py. This removes one still-unexcluded orbit of size two from the 185/451 raw inventory. All other current raw representatives were tested for this signed pattern by exhaustive low permutations plus high perfect matching; only source69 matched (no negative conclusion about those others). No unrestricted H16 claim.
