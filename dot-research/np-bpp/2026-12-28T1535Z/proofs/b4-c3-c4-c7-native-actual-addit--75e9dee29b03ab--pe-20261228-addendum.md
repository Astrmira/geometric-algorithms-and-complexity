# Exact higher-degree attainable-syndrome feature propagation and nonlinear cut filters for tree packet menus

B4, 2026-12-28, with adjacent C3/C4/C7 finite algebra and cut-DP credit. This extends the exact conditional attainable-affine-hull packet theorem. All claims are for explicitly verified local menus and additive hidden syndrome vectors, or the abstract additive model. No new actual raw inventory, high-girth transfer, universal rank bound, or NP inclusion is asserted. Graph conceptual peer audit PASS.

## 1. Exact low-degree feature span of actual reachable sums

Let a tree have explicit finite local menus and adjacent compatibility tables. Each state carries g_i(σ_i) in F_p^δ, for fixed prime p (we use p=3). Global feasibility requires adjacent compatibility and total Σ_i g_i=0. This is the hidden-syndrome formulation of the previous local pair-closed GF3 character packet gluing theorem. Full actual target coverage, packet filtering and physical backfill have the same requirements as there.

For nonnegative integer h let P_h be the F_p vector space of formal reduced monomials s^α with 0≤α_j≤p−1 and total degree |α|≤h. Reduction uses s_j^p=s_j as pointwise identities on F_p^δ. Write Φ_h(s) for the vector of these monomial values, including the unit component. Let D_h=dim P_h; for fixed p, D_h≤(δ+1)^{O(h)}. It is polynomial for fixed h, quasipolynomial when δ≤poly(N), h=O(log N).

Define a bilinear map on feature vectors by the exact binomial coproduct

  B_h(u,v)_α = Σ_{β≤α} [Π_j binom(α_j,β_j)] u_β v_{α−β}.               (1)

All terms occur in the same feature dictionary. Binomial expansion in the finite field gives B_h(Φ_h(x),Φ_h(y))=Φ_h(x+y). This identity is about field addition of actual syndrome coordinates, not integer sums later reduced by an uncontrolled projection. Submonomial degrees and exponents never exceed the original α, so no higher-degree feature is required.

For any actual sets S,T⊂F_p^δ, let E_h(S)=span{Φ_h(s):s∈S}, with E_h(empty)={0} (and an explicit empty flag if desired). Then

  E_h(⋃_a S_a)=Σ_a E_h(S_a),
  E_h(S+T)=span{B_h(u,v): u∈basis(E_h(S)), v∈basis(E_h(T))}.              (2)

The first is immediate. For the second, every feature of an actual pair sum is a bilinear combination of the chosen bases, and conversely every basis vector in either input is a linear combination of actual features, so its bilinear pairs are in the span of actual pair sums. Empty factors produce zero span. Since unit feature of every point is one, the only empty feature span is the zero subspace. In particular no artificial tuple is declared reachable merely because it appears in a span.

For an oriented edge i|j and fixed endpoint state σ_i, use the exact attainable side set A_{i|j}(σ_i) of the previous affine-hull theorem. Store E_h(A_{i|j}(σ_i)) rather than just its degree-one affine hull. A child-to-parent union over compatible endpoint states uses the first operation in (2). Combining independent child sides after the parent state is fixed uses the second, repeatedly if necessary; add the node contribution by pairing with Φ_h(g_i(σ_i)). Reroot by a postorder/preorder pass, or even separate rooted passes for each edge, all polynomial in the explicit menus and D_h. Conditional independence is exact because the constraints are tree edges; after fixing the endpoint state, complete choices in disjoint child subtrees may be combined arbitrarily. Pruned arbitrary compatibility tables are permitted.

Consequently we mechanically acquire the exact feature span of the total syndrome conditioned on any node state or any adjacent pair, as well as the unconditioned total. If Φ_h(0) is not in such a span, the condition cannot extend to a zero-syndrome tuple. Delete impossible states/pairs, reroot and repeat. There are at most the initial explicit number of states/pairs deletion rounds. An empty node or empty global feasible feature test is exact NO for the target-necessary tree model. Inclusion of Φ_h(0) is only necessary, never asserted sufficient. The degree-one case is exactly the affine-hull test (constant plus linear features), and h>1 can be stronger.

Complexity is poly(explicit input,D_h), with binomial expansion at most p^{O(h)} per monomial. Gaussian ranks are exact field arithmetic. Polynomial growth in δ for fixed h is explicit; no bound on the acquisition rank beyond D_h is asserted.

### 1.1. Efficient exact quadratic propagation without full feature tensor products

For h=2, choose actual representatives x_0∈S,y_0∈T for nonempty input sets (a message can retain one attainable offset). Let

  C_S=span{(u, uu^T): u=s−x_0,s∈S},
  L_S=span{u:s∈S},

and analogously C_T,L_T. Work with symmetric degree-two coefficient slots, including diagonal; this is equivalent to the monomial features. For p=3, quadratic monomials need no reduction. Center S+T at x_0+y_0. Its C-space is exactly

  C_{S+T}=C_S + C_T + span{(0,u v^T+v u^T): u∈basis(L_S),v∈basis(L_T)}. (3)

Indeed u=0 and v=0 are actual baseline choices, so the separate C-spaces occur. Subtracting their actual feature vectors from the feature of u+v yields the mixed term. Bilinearity spans all such terms from directional bases. Conversely every centered pair feature expands into these three pieces. Translation of a centered feature space to a new actual origin is an exact linear operation after retaining the unit: (u+a)(u+a)^T=uu^T+ua^T+au^T+aa^T. For a union, choose the origin of one nonempty branch, include the other origins' features and their translated basis differences. This gives the exact union span.

Thus each quadratic Minkowski sum requires at most δ² new mixed-form vectors and the two existing basis sets, rather than D_2² unconstrained pairs of quadratic basis vectors. This is a practical algebraic refinement; no empirical N2115 runtime claim is made.

## 2. Nonlinear necessary cut hull by certified coordinate multiplication reductions

For an allowed adjacent pair σ_i~σ_j, write S=A_{i|j}(σ_i), T=−A_{j|i}(σ_j). A global zero tuple with these fixed endpoints must have side sum in the exact intersection S∩T. The affine filter from the prior theorem is aff(S)∩aff(T); we now permit a much smaller nonlinear necessary set.

From the exact feature spans at degree h+1 compute the spaces of vanishing coefficient polynomials

  I_S = { f∈P_{h+1}: f(s)=0 for every s∈S },
  I_T = { f∈P_{h+1}: f(t)=0 for every t∈T }.                              (4)

They are simply annihilators of E_{h+1}(S), E_{h+1}(T). Negating a side sum multiplies its monomial coordinate α by (-1)^|α|. Define J=I_S+I_T as a linear subspace of P_{h+1}. Every matching point in S∩T is a common zero of J. J is NOT presumed to be an ideal, or to give the exact intersection. If 1∈J, the cut pair cannot occur in a global solution; delete it. Otherwise consider the low-degree quotient

  V=P_h / (J∩P_h).                                                       (5)

Compute its exact basis b_1=1,b_2,...,b_r using reduced monomial representatives. Equivalently project the low-degree monomials into P_{h+1}/J and take independent columns, with the unit first. Using the intersection in (5) is important: sums of higher-degree vanishing polynomials may cancel their highest terms and produce additional low-degree relations.

For every syndrome coordinate s_k and each b_l ask whether the pointwise reduced product s_k b_l has a representative in span B modulo J. Its degree is at most h+1 (field reduction never increases degree). This is an exact linear test in P_{h+1}. If any test fails, this particular finite certificate is unavailable; use the affine filter or another method. Failure is not a NO conclusion. If all succeed, define r×r linear operators T_k by the verified unique residue representatives:

  T_k b_l ≡ s_k b_l (mod J).                                             (6)

The right meaning is that the difference of the reduced representatives is in J as actual polynomial coefficients. We do not assume these operators commute or that multiplying an arbitrary relation in J remains in J.

For every actual common zero s of J, evaluation gives a well-defined normalized functional λ_s on V, with λ_s(1)=1. Equation (6) implies

  λ_s T_k = s_k λ_s   for every k.                                        (7)

Now enumerate simultaneous left eigenprofiles in F_p^δ. Start with V*, and successively branch on s_k∈F_p, intersecting each current eigenspace with the indicated kernel of T_k−s_k I. Discard zero subspaces and any subspace all of whose elements vanish on the unit. At a branching node, the subspaces for distinct eigenvalues of the SAME operator are linearly independent in direct sum, because they are eigenspaces of one linear map (even if other operators do not commute). Thus the sum of dimensions across children is at most the parent's dimension. Induction gives at most r surviving profiles at every stage and total polynomial field work per coordinate. For each final profile s directly test every polynomial in a basis of J on s; retain it only if all vanish.

This is the exact common zero set Z(J), of cardinal at most r, under the measured multiplication-reduction certificate. Necessity follows from (7), so no true common zero missed. Conversely direct polynomial evaluation rejects every profile that is not a common zero; we do not identify an arbitrary normalized joint eigenfunctional with a ring homomorphism without this test. The resulting Z(J) may contain points outside S∩T. This distinction is essential to the subsequent exact DP.

The method is a polynomial-sized finite algebra style certificate for a *nonlinear outer hull* of matching syndrome values. It needs no associative canonical quotient algebra or unverified radical ideal property. It is adjacent to prior B4/C3/C4/C7 low-degree polynomial quotient and multiplier eigenmenu methods, but its acquisition comes from exact conditioned attainable-sum feature spans via (1)-(2), not a supplied set of global target modes.

## 3. Exact filter-list DP with no small affine width assumption

After the certificate above, use the candidate list Z(J) as a cut filter for that endpoint pair. Optionally intersect with the affine filter as an extra necessary condition. Pairs where the algebraic closure fails may still use previously certified explicit affine filters. A small list bound must cover every pair actually used by the dynamic program; one good cut alone does not prove a fast full algorithm.

As in previous exact DP, root a binary expansion of the packet tree (copies of the same menu with equality edges and contribution assigned once). Store only ACTUAL attainable side sums, indexed by both local and parent endpoint states, and discard sums outside the relevant explicit candidate list. At leaves form actual node contributions; at internal nodes enumerate compatible child states and actual sums, add them and the local contribution, then filter. At root require total zero. Every stored sum has a true side witness or exact count. Every global feasible assignment survives because its true matched sums lie in S∩T⊂Z(J). Thus exact feasibility, reconstruction and tuple counting follow. Neither the linear nor nonlinear hull invents attainable states.

If each filter list has cardinal at most K and each explicit local menu/table has size polynomial, runtime poly(input,K,D_{h+1}); at binary nodes pairs of child sums cost at most poly·K². For p=3, h=O(log N) and K≤exp(O(log² N)) a sufficient measured promise gives deterministic quasipolynomial time, even with original affine width linear. Fixed h and polynomial K give polynomial time. Candidate generation and membership verification are included. Full physical target/near ownership scope remains exactly the prior packet theorem; a projection or outer hull alone is not a legal word.

## 4. Strict controls

### 4.1. Degree two prunes a case where every degree-one conditioned hull survives

Reuse four projective GF3 sign labels q_i∈{±1}, with hidden constraints

  q_3−q_1−q_2=0, q_4−q_1+q_2=0.                                         (8)

Their four coefficient columns in the syndrome equations are (−1,−1),(−1,+1),(+1,0),(0,+1), all distinct projective lines. No all-sign solution exists, because when q_1,q_2 are signs one of their sum and difference is zero. On the other hand, any fixed pair of sign states leaves two independent columns, so a unique unrestricted GF3 extension to zero syndrome exists. The affine hull of each unfixed sign line is the full field line; thus every node and pair-conditioned degree-one total hull contains zero.

Fix an adjacent pair. The remaining two unrestricted values are affine linear functions of the total syndrome s, obtained by inverting their independent two-column matrix. At s=0 at least one of these values is zero, by (8). Call that particular affine function ℓ(s). For every actual assignment of the remaining two signs, ℓ(s)^2−1=0. At s=0 this polynomial is −1≠0. It is in the exact degree-two vanishing space of the pair-conditioned attainable sums. Therefore Φ_2(0) lies outside the span. For the path of four nodes with two sign states each and all pairs allowed, ALL twelve adjacent pair conditions are excluded by degree two and none by degree one. This is a strict polynomial feature-pruning improvement, even though the prior exact width-zero DP could also eventually reject this tiny model.

### 4.2. Exponentially large shore sets and affine width but small nonlinear filter

Take 2m syndrome coordinates divided into X and Y blocks of m each. For a block, write AMO={0,e_1,...,e_m} and BINARY={0,1}^m. Construct a path, all compatibility tables unrestricted:

* left m X-bit nodes contribute 0 or e_i;
* one left Y-mode node contributes 0 or one e_{m+j};
* two consecutive singleton-zero nodes;
* one right X-mode node contributes 0 or minus one e_i;
* right m Y-bit nodes contribute 0 or −e_{m+j}.

At the central cut between the singleton-zero nodes, the endpoint states are fixed and the two matching shore sets are

  S=BINARY_X × AMO_Y,   T=AMO_X × BINARY_Y.                              (9)

Both have cardinal 2^m(m+1) and full affine hull F3^{2m}. Exact intersection AMO_X×AMO_Y has only (m+1)^2 points. Therefore the prior affine filter dimension is exactly 2m, despite an exponentially smaller nonlinear intersection.

The degree-two vanishing spaces contribute to J (computed at degree three) all identities x_i²−x_i, y_j²−y_j, x_i x_k=0 for i≠k from the right shore, and y_j y_l=0 for j≠l from the left. Their products by a single coordinate are degree≤3 and vanish on the same respective shore, so are also in J. Reduced degree≤2 quotient is spanned by

  1, x_i, y_j, x_i y_j.                                                  (10)

Every coordinate product of a representative in (10) reduces into (10) by those identities and their multiples. The common zero set of the displayed constraints is exactly AMO_X×AMO_Y. The evaluations of (10) are independent on this support: evaluate at zero, each e_x, each e_y, then each (e_x,e_y) to eliminate the coefficients in order. Hence rank is exactly (m+1)^2, and the multiplication test closes mechanically.

Every other cut on this path also has a polynomial filter certificate of the same upper size. For cuts inside the prefix of X bit nodes, the left sum is binary on the prefix X coordinates and zero outside; the opposite right shore's projection to those coordinates is from the one X-mode node (future independent X bits have disjoint coordinate support), so satisfies AMO there. The common zero identities therefore describe a subset of one AMO block with others fixed zero, and their coordinate products through degree three suffice as above. The cuts between the completed X bits and Y-mode node, or between Y-mode node and X-mode node, have the same argument using at most one AMO X and one AMO Y. For cuts after the right X-mode node inside the Y bit suffix, the right matching sum is binary on the remaining suffix Y coordinates and zero on all others; the left projection to those remaining coordinates is from the one Y-mode node, so AMO. Fixing endpoint states only restricts these reachable shore sets and keeps the stated identities valid; additional J relations cannot obstruct closure if the displayed identities already reduce every degree≤3 variable product of the spanning low basis. Indeed choose the quotient basis as a subset of that spanning basis, then reduce all products first by the displayed relations and then by the additional low quotient relations. Thus all cutoff lists have size at most (m+1)^2. The true tuple count is (m+1)^2, since zero syndrome forces the X bit choices equal the right X-mode and the Y bit choices equal the left Y-mode.

This gives a scalable abstract strict separation: affine cut width 2m, both central attainable sets exponential, but mechanically verified degree-three common-vanishing reduction and eigenprofile filter lists polynomial, exact target count polynomial-time. It is a menu-tree control, NOT a newly compiled cubic physical family or a generic complexity lower bound.

## 5. Fixed exact replay and actual scope

Companion standalone JS (no raw) implements reduced GF3 monomial feature dictionaries, exact bilinear coefficient coproduct, path translations, both-direction endpoint conditioned spans, vanishing nullspaces, common low quotient, exact multiplication tests, successive eigenprofile intersections and point evaluation. Independent literal enumeration of attainable sums verifies the feature/point results.

* d=2,3 and h=1,2,3: all predeclared coproduct and independent two-shore basis comparisons PASS.
* Projective four-line control (8): h=1 excludes 0 adjacent pairs, h=2 excludes all 12.
* m=1,2,3 in (9): degree-three dictionary sizes 8,31,78. Shore sizes 4,12,32. Central affine dimensions 2,4,6. Exact eigenfilter ranks and counts 4,9,16. Every 13,27,41 conditional edge pair independently checked by brute attainable sums; all reductions close, the verified nonlinear zero sets in these runs equal the exact cut intersections (a stronger measured equality, not assumed by theorem), max filter sizes 4,9,16. All 16,144,1024 original tuples checked, zero-syndrome counts 4,9,16.

Root's actual N2115 packet benchmark previously has measured hidden δ=64, affine quotient Q dimension 173, 235 rank-three packets, but no degree-h attainable feature measurement or nonlinear filter certificate from this worker. This theorem gives a target-free next acquisition test. It may stall (large feature rank, failed multiplication tests, or large list width), and no conclusion about actual instance feasibility follows merely from a failed certificate. No new raw run, no universal low degree, no universal low nonlinear width.