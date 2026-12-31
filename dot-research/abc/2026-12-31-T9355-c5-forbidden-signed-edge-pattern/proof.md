# An eleven-label forbidden signed edge pattern; partial proof covers four raw masks orbits

**Analytic theorem.** Any actual prime simplicial convex affine-GP four-polytope with no generalized safe five cannot contain the following partial signed true-edge pattern on eleven distinct labels. This theorem is independent of a low-degree assignment, local link catalogue, absolute determinant signs, Grassmann–Plücker, or the new page/tight-edge conditions. Applying it to the currently remaining five-low raw mask inventory excludes four explicit orbits (six labelled masks). No unrestricted H(16,3) closure.

## 1. Pattern and short human proof

Use distinct labels a,b,c,d,p,z,x1,x2,w,y1,y2, write X={x1,x2}, Y={y1,y2}. The only required true-edge signs are:
- Required absent pairs among the five a,b,c,d,p: ac, ap, bd, bp, cd, cp, dp.
- a is nonadjacent to x1,x2,w,y1,y2.
- b is nonadjacent to x1,x2,y1,y2.
- c is nonadjacent to z,y1,y2.
- d is nonadjacent to z,x1,x2,w.
- p-z is absent.
- p is adjacent to all four labels in X∪Y.
These are exactly 24 absent and four present pairs. All other edges are unconstrained. The numerical source53 labelling is a=0,b=1,c=2,d=3,p=4,z=5,x1=10,x2=11,w=12,y1=13,y2=14.

Recall actual geometric rules already proved:
(i) any cap triple induces a connected true graph, and if all three true edges are present then the cap is a true triangular face;
(ii) every triple of common nonneighbors of any two distinct labels must be a cap, because otherwise the five-set formed by those three and the two original labels has no cap triple (there are no cross edges and the original pair has only two labels);
(iii) for a missing pair, its cap middle labels are exactly indispensable repairs; they form an actual exposed face, size at most three, and when size three both four-sets consisting of that core plus one endpoint are genuine facets;
(iv) prime says every four-set with all four true triangles is an actual tetrahedral facet; every actual triangle has exactly two incident facets.

Apply (ii) twice. Common nonneighbors of a,b include W={p,x1,x2,y1,y2}, so every triple of W is a cap. Common nonneighbors of a,d include W'={c,p,x1,x2,w}, so every triple of W' is a cap. Since cp is a missing pair, x1,x2,w are all three indispensable repairs by (iii); hence E(x1,x2) is true and Q(p,x1,x2,w) is a genuine facet. From W we also have caps p+x1+x2, p+x_i+y_j, x1+x2+y_j.

Next use common nonneighbors of d,p to force A(b,c,z), and common nonneighbors of c,p to force A(a,d,z). Thus b is an indispensable repair of missing pair cz, and a is an indispensable repair of missing pair dz. Since b is nonadjacent to both x_i, no x_i can be an additional repair of cz; thus A(c,z,x_i) is false. Likewise A(d,z,y_j) is false because a is nonadjacent to y_j.

Fix x∈X,y∈Y. The five-set {c,d,z,x,y} must contain a cap triple. Seven of its ten triples are noncaps:
- {c,d,z},{c,d,x},{c,d,y},{c,z,y},{d,z,x} each has a disconnected true graph by the listed pairs.
- {c,z,x},{d,z,y} are the repair exclusions just established.
The only remaining possibilities are {c,x,y},{d,x,y},{z,x,y}. If E(x,y) were absent, the first is disconnected because cy is absent, and the second because dx is absent. The third would make z a repair middle of missing xy. But p is already a repair middle for xy because A(p,x,y) is true by W, and pz is a known missing edge, contradicting that repairs form a true clique. Thus all three remaining possibilities would fail, impossible. Therefore all four cross edges xy are TRUE.

Now E(p,x_i), E(p,y_j), E(x1,x2) and all four E(x_i,y_j) are true. The caps in W thus give actual triangular faces p+x1+x2, p+x_i+y_j, and x1+x2+y_j. By prime, both Q(p,x1,x2,y1) and Q(p,x1,x2,y2) are true facets. Together with Q(p,x1,x2,w) already established, they are three distinct actual facets containing the same true triangle p+x1+x2. Contradiction. This proves the forbidden pattern in actual geometry without any search assumption, no low degree quantifier involved.

## 2. Exact small independent original-clause certificate

Discovery source53 in a larger necessary CNF produced an independent mapped RUP proof, but every clause and input actually used by this proof lies in the START of the common clause sequence: no determinant sign clause, no Radon selector, no page bound, no local link selector. Only the 28 required edge units above are used (no global orientation gauge or other raw adjacency unit). In particular no source-specific low vertex-link domain may be assumed for its transfer to other masks.

The largest original index used is 262734 (zero based). The verifier independently regenerates just the first 262735 clauses of the fixed E/A/T/Q/cap/repair/common-neighbor/cardinality prefix, 1185736 original literal occurrences; SHA 69ba83bb6f8f24dafd9dd89cf950ffe11e20c6b6cef007a5c50f683267e590af. It retains 74 distinct original clause indices, decodes exactly the 28 referenced raw E literals, checks all 76 chronological unit witnesses and the 26 mapped residual clauses, and independently verifies 5 lifted RUP additions ending with empty clause. The 26 clauses semantically implement the human contradiction above, so no unsupported numerical output stands in for geometry. PySAT only generates the deterministic sequential cardinality encoding used in the original prefix. No solver is invoked in verification. Raw proof 2306 bytes SHA74f895a49c1e08e2dbe585a78e1b89c8e124f27394b7d2a9d2392f82e13ebc2f, single b64 fragment 1536 characters.

## 3. Explicit cross-orbit partial-mask transfer

The verifier reconstructs original 185 orbit keys and source53's exact raw row. It extracts the 28 actually referenced raw edge assumptions directly from the proof; no unreferenced input assumption or source pattern selector is considered necessary. The above analytic pattern also independently proves that arbitrary realizable targets satisfying these signed edges are impossible. For each target raw mask, an explicit bijection on all sixteen labels (target to source) is recorded. Permutations of low and high labels are allowed, not merely source orbit-preserving low automorphisms; every required source E sign is checked against the corresponding exact target low-low or low-high raw adjacency. For these partial raw masks all required edges must be known, and no unassigned high-high edge is presumed. (Indeed each pattern role a,b,c,d,p has at least six prescribed incidences, so any embedding entirely into a raw low-incident known-edge mask must map these five roles to its five low labels.)

On the 68 previously remaining orbits after the six low-C5 exclusions and the two nonisolated-group proofs, this exact matching search found four disjoint target orbit keys: 53 (one mask), 65 (two), 76 (one), 82 (two), all with explicit matching. The verifier checks these four maps, exact representative raw rows and masks; the claimed closure counts ONLY these four orbits/six masks, not other untested or abstract patterns. In particular orbit76 is outside the identical nonisolated-row signature group of source53, demonstrating genuine partial-proof transfer. Absence of a match in another orbit is not feasibility evidence.

Independent source verification exited 0, reporting VERIFIED_PARTIAL 4 6 28 76 26 5, with exact prefix SHA and count above. This packet needs only original high mask inputs, short proof and small prefix verifier; it does not require the earlier full common CNF or case-specific link selectors to be regenerated.
