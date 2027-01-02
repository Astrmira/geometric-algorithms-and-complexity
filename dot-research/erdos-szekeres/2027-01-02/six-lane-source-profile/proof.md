# Certified source-side width-profile charge for six H-chain lanes

## Real theorem

Work in the common-(1,1,2) physical geometry, with ordinary cup<=3, second angular direction<=3, pure L/H cup<=1, pure M cap<=2. Let I be the H-internal vertices, M the nonisolated H-minima (no H predecessor, at least one H successor), and for v in I define

    A(v)=max_{r<=_H v} (H(r,v)+c_r),

where c_r is actual L-cup-out credit. Let S={v in I:A(v)=1}. Every internal A>=1 and A strict increases along H, so S is an H-antichain. In particular |S|<=6. M is an H-antichain with ordinary LM cup<=2, cap<=3, Lcup<=1,Mcap<=2, hence |M|<=9 by the previously independently certified 10-point impossibility in the product exterior credit theorem.

**Theorem.** |M|+|S|<=12. Consequently if I has H-width six, the maximum first-end rank sum over minimum six-chain covers satisfies

    max sum_i A(p_i) >= 12-|S| >= |M|.

The same cover may independently maximize the additive terminal B weights, by the proven simultaneous endpoint profile formula. This theorem does not charge H-isolated points, and does not establish the whole exterior-credit inequality.

## Necessary finite reduction to 13 physical points

Suppose |M|+|S|>=13. Since |M|<=9 and |S|<=6, write s=|S| in 4..6. For every v in S, A(v)=1 and v internal, so Hin(v)=1, and EVERY actual H predecessor r has c_r=0 (H(r,v)>=1). Such predecessors are H-minimal: an ancestor of r would force Hin(v)>=2. They have a successor v, hence belong to M. Retain all s vertices of S and one real c=0 predecessor in M for each (some can coincide). There are at most s<=6 distinct needed M labels. From the original M choose exactly 13-s labels including them; this is possible since 13-s>=7>=s and |M|+s>=13. The resulting B is a genuine 13-point stock with inherited weak/strict incidence and actual turn signs.

Partition its M labels into roles a (c=0) and b (c=1, the only other possible L credit). Role p denotes S. All H comparisons in this restricted stock can only be from a to p: M and S each antichain, no p H-before M due H-minimality of M, and c=1 ancestor of p would give A>=2. Every p has at least one actual H predecessor of role a retained. Every role a point has no L outgoing comparison to any later retained vertex (actual c=0). There is no need to retain a real L marker for b; allowing some b without a retained marker is a safe relaxation. All retained points have an H successor in the ORIGINAL stock, whether or not it remains in B. Consequently no actual ordinary three-edge LM-only cup can occur anywhere in B: append an H edge to its final point in the original stock (all earlier slopes LM) to get a forbidden ordinary four-edge cup. This is a real physical extension, not an assumption that each retained point still has an H successor.

The general necessary Boolean sector/turn conditions of the earlier M9 and two-pair proofs hold, including exact one of L/M/H sectors, transitivity and complement transitivity for the two threshold signs, forced cross-sector turns, L/H-only two-cup prohibition, ordinary four-cup and LM four-cap prohibition, pure M cap length<=2, and no LM cap length3 ending at a point with actual H predecessor (H-forward into that endpoint then reverse the cap would violate second angular window). The four triple signs of a quadruple in increasing-x order form a sign sequence with at most one change; this follows from weighted-average comparison of its three consecutive slopes (the earlier signotope proof gave the full elementary algebra). These are necessary, no abstract table is presumed realizable.

Add the explicit role partition and rank-count requirements above to that base model, the LM-three-cup exclusion, and 4<=#p<=6. Then any alleged 13-point B gives a satisfying assignment. The deterministic Boolean CNF encoding uses Tseitin gates with exact semantics and canonical row ordering.

## Complete independent certificate

The model has 3,054 variables and 21,372 clauses, canonical CNF SHA b6b957b36a730df1797f4a77f4913e73ff30b8fa359e0b5a7bd2058c735008b7 (390,783 bytes). Z3 separately observed UNSAT. Independent Glucose4 produced a complete proof (13,952 DRUP trace lines, hash and size in the result summary), all checked by the independent monotone RUP verifier. Its extracted compact proof consists of 8,135 original canonical clause indices and 8,627 RUP additions, raw SHA d6985fdc48c67f55d6ba3baffd5c72b714f395a93aff234c34e49fab568eb8b3, gzip SHA d118689f37005ae5223aabf6cf24b0764e7d87256f15acf3653f08fc646e85ff. That compact proof has been independently verified again against just those original rows, so the necessary model has a certified contradiction. It is supplied as five ordered base64 pieces of the exact gzip core. A solver-free portable reconstructor/verifier is included (use its named core-part files). The certificate proves no such actual B, hence |M|+|S|<=12.

By the endpoint width-profile theorem, the maximum start A sum for k=6 is at least the first two threshold terms

    (6-width(A<1)) + (6-width(A<2)) =6+(6-|S|).

All other terms are nonnegative. The desired charge follows.

## Scope and complementary negative evidence

The theorem only counts **nonisolated** H-minima M. If H-isolated Z labels were included, the LM-three-cup extension would no longer hold when ending at Z; allowing them in a weakened necessary model produced satisfying abstract assignments, so do not claim the same inequality for M+Z.

Likewise the tempting independent terminal estimate max sum B(end)>=|T|+6 is FALSE, even with no isolated points and the exact b+2 model. Explicit genuine coordinates in increasing x order:

    (0,0),
    (107000,535000),(107001,534986),(107002,534974),
    (107004,534924),(107005,534910),(107006,534894),
    (214000,856000),(214001,855982).

Use l=-17, h=0. Exact six ranks are (3,3,3,1,1,2), true convex maximum 5. There is one H-minimum, two H-maxima, six H-internal vertices forming an antichain. The only six-chain cover has singleton internal chains. On their six positions the actual A weights are all 1, actual B weights (1,1,1,2,1,1), so sum B=7<|T|+6=8. Total A+B−O=10, thus this does not refute a possible combined rank bound with lower constant, nor the full Ehat exterior charge. In the true product analysis the propagated polygon rewards also compensate. Exact native verification of these coordinates is separately frozen.

Future work must use a JOINT rank source/terminal charge or the actual polygon bonus; an unmatched terminal-only bound of six beyond the exterior count is not available.
