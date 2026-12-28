# Compressed affine Boolean menu query and rank-drop extension boundary

All statements concern abstract finite Boolean menus and exact rational/integer affine charts. They do not give a general native solver, nor imply a small-rank decomposition for arbitrary input.

## 1. Compressed implicit bank

Let P be a nonempty explicitly represented finite subset of {0,1}^m, with affine dimension r. Write F=aff_Q P. Suppose a previously certified actual projection y(x) has values in aff_Z P on the current integer affine chart L (for example, after an actual valid menu-hull restriction). The complete implicit bank consists of affine rational functions f:F→Q with f(p)∈{0,1} for every p∈P. These functions are integer-valued on aff_Z P by integer affine extension. Every actual exact target whose projection lies in P obeys every bank bit. One stores P, an affine basis, and the exact projection map, not the individual functions.

On any nonempty current affine subchart L'⊆L, let A'=aff_Q L'. Composition with y defines the linear restriction R:Aff(F)→Aff(A'), including constants. Let h=dim ker R. Equivalently h=r−dim aff_Q y(L'), including rank loss only in this block's image. All spaces and maps have direct rational matrix descriptions.

For a supplied homogeneous normal subspace U⊆(direction A')* of dimension k, form V=R^{-1}(Aff_U(A')), where Aff_U(A') is the space of affine forms with linear part in U. This has dimension k+1, including the offset; the preimage is obtained by ordinary exact elimination and has dimension s≤min(r+1,h+k+1).

Evaluation of affine functions on P is injective because P spans F. Thus evaluation restricted to V is also injective; choose s independent evaluation rows from P. Enumerate their 2^s binary assignments. For each solve the unique affine function in V with those evaluations and check all of P. Retain exactly the successful functions and deduplicate their actual restrictions Rf. This returns exactly all bank readouts restricted to the supplied U: every valid function occurs in its evaluation assignment, and every accepted function is valid on the complete old menu, not merely on a projected or shrunken sample.

Complexity is 2^s poly(input bit size), with exact rational Gaussian elimination and explicitly bounded output size. In particular, whenever the original projection retains full affine span (h=0), this costs 2^{k+1} poly(input), even if the complete bank contains exponentially many distinct functions. Given several compressed blocks, query each and take the union of actual restrictions. This does not find all U, nor compress arbitrary nested derivations into a polynomial number of blocks.

For a specific requested current affine form g (normal AND offset), solve Rf=g. If inconsistent the answer is empty. Otherwise solutions form f0+ker R. Choose h evaluation rows independent on ker R, enumerate their 2^h binary values, solve the resulting unique member of the affine fiber and check every p∈P. The same completeness and soundness proof applies. Thus membership or extension of a single actual current readout costs 2^h poly(input), with no unnecessary factor 2^k. Dropping the constant in this test is unsound.

For the previously established Walsh simplex example with q affinely independent actual points, the full 2^q virtual bank has a single explicit menu of q points. Its members are subset sums of the affine barycentric coordinate functions. The given-U query avoids expanding that bank at full image rank. Merely replacing the readouts by the barycentric coordinates need not preserve every low-normal-rank inference, so the implicit query is useful.

## 2. A genuine extension limitation when image rank drops

Take any finite positive exact-one source on proper three-element clause scopes C⊆[n]. Let G have an edge precisely when two source variables occur together in some clause. Include one extra isolated vertex d, ensuring the subsequent chart is strictly lower-dimensional. Put n'=n+1 and consider the old integer chart Z^{n'}, with original affine readouts y_i and y_i+y_j for every nonedge ij of G.

The simultaneous Boolean menu P of these readouts, represented by the y coordinates, is exactly the set of indicator vectors of cliques, including the empty clique. Indeed every y_i must be binary, and a nonedge sum is binary precisely if at most one of its endpoints is selected. Conversely a clique satisfies all these actual readout conditions. The old menu spans the full affine space and full integer lattice, since it contains zero and every unit vector. Thus this example uses a stable integer menu; there is no hidden old hull loss. For source occurrence at most Δ, the graph has maximum degree at most 2Δ. Enumerating all subsets of each vertex's neighborhood and testing pairwise adjacency enumerates every nonempty clique (deduplicate), in O(n' 2^{2Δ} poly(Δ)) time. The old menu is explicit polynomial size for fixed Δ.

Supply the new genuine integer subchart L'=span_Z{1_C:C is a source clause}, all with zero dummy coordinate, and request the actual affine form g(y)=(Σ_i y_i)/3. This form is integer-valued on L', because every generating clause vector has total 3. No claim is made that L' is produced by the prior hull closure or is a target-preserving restriction for an arbitrary original source. It is a mathematical input to the general extension query.

**Equivalence.** An old implicit affine Boolean readout f extends g (that is, Rf=g) if and only if the positive exact-one source is satisfiable.

Proof: Since 0∈L', f(0)=0. Since each e_i belongs to P, f(e_i)=a_i∈{0,1}, so f(y)=Σ_i a_i y_i. Equality on each clause vector 1_C precisely requires Σ_{i∈C}a_i=1. Hence any extension yields source satisfaction. Conversely, a satisfying assignment has at most one selected endpoint of every edge of G, because every edge is contained in an actual clause. Choose dummy coefficient zero. Then the selected set is independent in G, so it intersects every clique in at most one vertex. Its affine readout is Boolean on the entire old menu, and agrees with g on generators and thus on the entire current chart. QED.

This is an exact many-to-one algebraic encoding of the source decision into the rank-drop extension question, even when a bounded-degree old clique menu is explicitly small. It is not a statement about native physical rows, a universally acquired rank drop, a complexity lower bound for arbitrary algorithms, or a new NP inclusion. Any complexity claim would separately need the appropriate source hardness theorem and bounds on parameters. The dummy forces proper image rank loss even when the real span of the clause vectors fills the original source coordinate space.

## 3. Fixed finite control (complete direct evaluation)

Two positive source examples on the same seven vertices before adding the dummy:
- YES: clauses 012, 034, 056. Choose variable 0; every clause sum is 1.
- NO: clauses 012, 034, 056, 135, 146, 236, 245 (Fano triples). Every original vertex has degree 3, so summing all seven equations would imply 3Σa_i=7, impossible for binary integers.

In the YES example G consists of three triangles sharing vertex 0; the clique menu contains zero, the eight singleton vertices including dummy, nine graph edges and three triangles (21 points). In the NO example G=K7 plus isolated dummy; the clique menu consists of all 128 subsets of seven vertices plus the dummy singleton (129 points). In both cases the old menu contains the eight basis units and zero. The complete old affine form candidates with f(0)=0 are precisely 256 choices of binary coefficients before filtering all menu points; exact chart equality is tested on the generating clause vectors. Companion verifier directly enumerates all candidates and reports the matching source/extension counts. These are fixed abstract finite controls, not physical native inventories.

## 4. Scope

The principal positive result is exact local query complexity governed by actual projection rank loss plus requested subspace rank. The limitation explains why simply forgetting old-menu validity after rank loss does not implement the same bank. One can still safely generate new readouts from a separately verified current menu; that is a different operation and cannot be claimed equal to restriction of an old bank. No general method for acquiring all low-rank subspaces or compressing all recursively generated banks is established.
