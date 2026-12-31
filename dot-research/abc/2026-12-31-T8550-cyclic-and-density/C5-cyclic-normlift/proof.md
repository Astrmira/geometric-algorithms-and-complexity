# Actual cyclic norm lifts: exact missing-triangle spectrum and whole overlap graph C_n

**Theorem.** For every n≥7 there is an explicit actual affine/cospherical GP 3D stock whose entire maximal repair-star overlap graph in its generalized 4D convex norm lift is the simple cycle C_n. In particular odd cycles occur (C7 on seven actual physical points). This is another sharp family and refutes any tentative general bipartiteness conjecture; it is distinct from the arbitrary larger-stock inserted even-cycle family. No no-safe-five H16 assertion follows.

## 1. Genuine 3D chart construction

Take p_t=(t,t²,t³), t=1,2,...,n, integer coordinates. Any four homogeneous physical affine rows give the usual positive Vandermonde determinant when sorted by t. The lifted rows are (1,t,t²,t³,t²+t⁴+t⁶). Subtract the t² column from the last column. On five increasing t slots the determinant equals the positive Vandermonde times the fourth divided difference of f(t)=t⁴+t⁶, which is exactly 1+h₂(t_1,...,t_5), where h₂ is the complete homogeneous degree-two symmetric polynomial Σ t_i²+Σ_{i<j}t_i t_j. This follows by the usual interpolation determinant (or the recursive divided-difference formula for monomials), and is positive. Thus all physical affine and norm-lift GP determinants are nonzero. No approximate moment curve projection is needed: these exact points produce the actual cyclic oriented matroid. For any six labels in linear t order, the signed affine dependence alternates positive and negative by cofactor signs; cyclically rotating a 6-order preserves the unordered two alternating triples. In particular all circuits are 3+3, no 2+4. All pairs are true generalized caps because a missing pair would have a pair-side 2+4 Radon obstruction (previous theorem). Everything is directly convex norm-lift geometry.

## 2. All missing triples and their exact support catalogues

Use cyclic index order mod n (even though coordinates use increasing t). A generalized triple is missing iff it has a 3+3 obstruction, since there are no pair-side circuits. For a triple S, let g1,g2,g3 be the cardinalities of the three open cyclic gaps between successive labels of S. The exact opposite support catalogue is all triples choosing exactly one label from each of the three gaps, because this is precisely alternation on the six-set. Thus S is missing iff each gap nonempty (equivalently no cyclic adjacent pair in S). Such S has all true edges, is a minimal noncap, and has exactly c_S=g1*g2*g3 opposite Radon supports. Its repair core consists precisely of the singleton gap labels. Since n≥7, there cannot be three singleton gaps. Hence maximal-core triangles (r=2) are exactly those with two singleton gaps, uniquely
    S_i={i,i+2,i+4}, R_i={i+1,i+3}, i mod n.
Their opposite supports are R_i+x over the long gap x=i+5,...,i−1; there are exactly n−5, consistent with the general star theorem.

The counts of all minimal noncap triangles by repair core size are
    b2=n,
    b1=n(n−7),
    b0=n(n−7)(n−8)/6.
Indeed for core2 choose unique start after long gap; for core1 choose one singleton gap and two ordered gaps≥2 summing n−4, giving n−7 possibilities for the latter, then divide the three starts per cyclic triple; for core0 all gaps≥2, stars-and-bars gives C(n−7,2) per fixed start and divide by3. These formulas at n7,8 correctly give zero core0. Total |B|=n(n−4)(n−5)/6. In n16, (b0,b1,b2)=(192,144,16) and all C(16,6)=8008 actual circuits are 3+3. This is a scoped complete closed form of the actual cyclic stock.

## 3. Whole maximal repair overlap graph

For S_i the two already consecutive-in-step gap labels R_i are {i+1,i+3}. An opposite support R_i+x is itself another maximal-core triple iff its second singleton gap is between x and i+1 or x and i+3. Thus x=i−1 or i+5, yielding precisely S_{i−1}, S_{i+1}. These are distinct because n≥7. By the general shared-facet/Radon duplicate equivalence, maximal repair overlap neighbors of S_i are exactly S_{i−1}, S_{i+1}. All maximal-core triangles have already been classified, there are no pair-side noncaps, and any larger minimal noncap would have a Radon small side of size≥4, impossible in this circuit catalogue. Therefore the entire maximal repair overlap graph is exactly C_n, not just an induced subgraph. In particular n7 gives a genuine odd cycle (the forest conjecture already failed by C6, and no general bipartite conjecture can hold). This construction does not assert preservation of its entire C_n under inserting arbitrary extra labels; indeed n7 has every actual facet covered by its max stars and no preserving convex insertion.

The whole generalized safe-set problem is also transparent for this specific stock: for size≥3 a subset is safe iff it is independent in the cycle of underlying label adjacencies (any contained cyclic adjacent pair forms a true cap triple with any third contained label). Maximum size therefore floor(n/2) for n≥7. For n16 there are C(11,5)*(16/11)=672 generalized safe fives (standard cyclic independent 5-subset count), including {0,2,4,6,8}; all these are also ordinary safe fives by inclusion. Thus not H16 counterexamples.

## 4. Independent exact replay

The verifier independently evaluates all integer affine and actual norm-lift determinants by direct Leibniz expansion for n7..17, checks the exact Vandermonde and h₂ formula for each determinant, every actual six-label Radon partition by cofactor signs, each actual facet and true graph, every missing triple's exact gap-product support catalogue and repair core, all three b_r counts, every maximal-core actual repair edge link, and the entire cycle adjacency for all n. Checks passed: 8,547 physical affine determinants, 18,557 actual lift determinants, 31,823 actual six-label Radon circuits, 649 true facets and 1,727 missing true-edge triples. Replay raw 1,453 bytes SHA256 819dcd1f91ddd972ff08f00713c4f21d97e94e4e88b19266265ba7524d3e8531. No float or optimization in the construction or verifier.

Replay: python -B verify.py manifest.json . The source reconstructs all integer p_t directly and compares canonical replay hash.
