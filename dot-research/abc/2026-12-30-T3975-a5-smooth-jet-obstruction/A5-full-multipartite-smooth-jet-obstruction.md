# A5: a differential obstruction to a full-dimensional smooth multipartite limiting family

## Statement and scope

Fix 0<a<1 and m≥3. Write d=m+p, where p is the normal dimension available after the rank-m within-group Gram matrix. Let U be a nonempty open subset of R^q and let b_i:U→S^{d−1}, i=1,...,m, be C² maps. Suppose at every z in U the distinct within-group label products equal a, and for every z, all sufficiently near z' (z'≠z), every pair i≠j satisfies

    b_i(z)·b_j(z') ≥ a + c_z ||z−z'||²,

with c_z>0 (a local positive constant, not necessarily uniform on U).

Then q≤p−1. More precisely, for each z the derivative maps F_i=db_i(z) have images in the p-dimensional normal complement of span{b_1(z),...,b_m(z)}. The matrices F_i^*F_j, i≠j, are symmetric negative definite, with upper quadratic bound −2c_z I when the same lower comparison applies in both directions (indeed at fixed z both ordered label pairs do). In particular no smooth quadratically separated limiting family uses all p normal coordinates as independent parameters when m≥3.

The plateau equality within each group is the natural continuous limiting analogue of the full strict r-partite angular-margin table: continuity of cross comparisons at nearby parameters would force within product ≥a, while the nonedge condition is ≤a. This theorem is not a finite-r packing upper exponent, and does not rule out discrete, fractal, piecewise, or varying-scale constructions. The polynomial finite-margin theorem and the later pair-coordinate packing bound remain separate.

A distinct local counterpoint: for m=3, q=2, p=3, explicit rational first-order derivatives satisfy all these symmetry/negative-definiteness conditions. Their direct sums give q arbitrarily large in p=ceil(3q/2). Thus the tempting stronger first-order inequality p≥(m−1)q is false already at m=3. The examples are compatible jets, not asserted to integrate to any actual family.

## Proof

The fixed Gram G=(1−a)I+aJ is positive definite, so the span of the m sites at z has dimension m.

Fix z. For i≠j and y near z, the smooth function b_i(z)·b_j(y) attains its local minimum a at y=z. Therefore b_i(z)·db_j(z)=0. For i=j the unit norm identity yields the same equality. Thus for every z and every derivative coordinate, the derivative of any site lies in the p-dimensional perpendicular complement.

Since b_i·db_j vanishes as a 1-form throughout U, its exterior derivative also vanishes. In coordinates s,t this says

    ∂_s b_i · ∂_t b_j − ∂_t b_i · ∂_s b_j = 0,

because the two mixed derivatives of b_j cancel. In other words F_i^T F_j is symmetric. This uses C² only at this step.

For Δ near zero set D_i=b_i(z+Δ)−b_i(z). For distinct label indices i,j, the two within products are both a, the two cross products from z to z+Δ are each at least a+c_z||Δ||², and hence

    D_i·D_j ≤ −2c_z ||Δ||².

Put Δ=h v and take h→0. Then v^T F_i^T F_j v≤−2c_z ||v||² for every v. This gives negative definiteness and implies each F_i is injective (for each i choose any j≠i). As their images lie in a p-dimensional vector space, q≤p.

Suppose q=p. By an invertible real linear change of the parameter coordinates, and choosing an orthonormal basis of the normal space, arrange F_1=I. Symmetry and negative definiteness of F_1^T F_i imply each F_i for i>1 is symmetric negative definite. In particular F_2,F_3 are real symmetric negative definite. Symmetry of F_2^T F_3 means F_2 F_3=F_3 F_2. Commuting real symmetric matrices have a common orthonormal eigenbasis: diagonalize F_2, whose eigenspaces F_3 preserves, and diagonalize F_3 on each eigenspace. The product therefore has strictly positive eigenvalues. This contradicts negative definiteness of F_2^T F_3. Thus q<p as claimed.

The C² assumption and a quadratic cross-gap matter; without the latter the products need only be negative semidefinite, and the rank argument can fail. For m=2 the final contradictory triple is absent.

## Exact compatible first jets, m=3, q=2, p=3

Take rational symmetric matrices

    A = [[16,0],[0,1]],
    B = [[2,1],[1,1]],
    C = [[14,3],[3,15/23]].

All are positive definite: positive diagonal leading entry and determinants 16, 1, 3/23. Also

    AB+C = [[46,19],[4,38/23]]
         = (46,4)^T (1,19/46).

Define three 3×2 matrices

    F1 = [[1,0],[0,1],[0,0]],
    F2 = [[−16,0],[0,−1],[46,4]],
    F3 = [[−2,−1],[−1,−1],[−1,−19/46]].

Their cross products are exactly F1^T F2=−A, F1^T F3=−B, F2^T F3=AB−(AB+C)=−C. Thus all cross products are symmetric negative definite, as required at a derivative point. In particular p=3 < 4=(m−1)q.

At any fixed within-group actual unit stock with Gram G in R^3, use an orthogonal R^3 as its normal space and these F_i as formal first derivatives. All first-order constraints of within-group unit products are automatically satisfied. The exterior symmetry and quadratic comparison derivative conditions hold algebraically. This does not prove existence of a C² family with those derivatives.

For each q, use floor(q/2) independent block-diagonal copies of the example. If q is odd, append one scalar input and two additional output coordinates, with derivative vectors (1,0), (−1,1), (−1,−2) (their three pair products are −1,−1,−1). This yields p=3 floor(q/2)+2(q mod 2)=ceil(3q/2), with cross products block diagonal negative definite and symmetric. This is an exact compatible-jet family in the stated dimension; no stronger general minimum jet dimension has been established.

## Independent replay

Run `node A5-full-multipartite-smooth-jet-obstruction-replay.js`. The replay independently verifies all rational matrix products above, the rank-one factorization, the negative-definite symmetric products (Sylvester determinants), and the exact direct-sum extension q=1,...,12. It also verifies a rational positive commuting example as a control of the q=p contradiction (not a finite proof of the universal spectral argument). All arithmetic uses rational BigInts and no floating decision.

Dependencies: the earlier A5 full-multipartite equality-Gram and pair-coordinate margin packing submodels motivate the question, but the differential obstruction proof above is self-contained. No finite-table optimal dimension or best margin exponent has been changed by this result.
