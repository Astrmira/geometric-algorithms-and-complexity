# Global contracted Radon tensor: chain two-graphs, seven-site boundary conservation and face-exposure depth identity

## 1. Setting and result

Let P be n distinct vertices of a convex four-polytope in affine general position (every five labels affinely independent). All results apply to actual ordinary three-dimensional ball stocks through the usual inverse stereographic or squared-norm lift, since the lifted labels are exposed vertices and the corresponding homogeneous sign systems agree up to positive row scalings. We assume the lift and the spatial coordinates general position whenever verifying ordinary physical controls.

For disjoint E,Q of sizes 2,4 let r(E,Q) be 1 iff conv E intersects conv Q. For disjoint A,B of sizes 3,3 let ell(A,B) be 1 iff conv A intersects conv B. Each six-label set has its unique affine circuit; since all vertices are exposed, its Radon partition is either 2+4 or 3+3. Let R2 and R3 count those types, so R2+R3=binom(n,6).

For **every** three-label A, not only a clique of exposed edges, quotient affinely by the two-plane aff A to obtain its complementary rank-two vector stock z_x, x outside A, with aff A mapped to the origin. Define T_A(B)=1 iff the origin is in the convex hull of the three projected vectors of B. The new complete row identity is

    T_A(B) = ell(A,B) + sum_{a in A} r(A minus {a}, B union {a}),

with all four terms mutually exclusive. The T_A rows are actual rank-two origin-containing-triangle hypergraphs. They obey exact 0/2 parity on each four-set, every basepoint graph is a chain graph, and their complete local admissibility is equivalently parity plus one chain graph. There is also the exact seven-label boundary relation below and the global face-depth sum identity. These are geometric constraints on individual rows and their simultaneous Radon tensor, not a characterization of their joint realizability by one physical stock, nor a solution of H(16,3).

## 2. Contraction and exact face repair

Any two projected vectors outside A are linearly independent, because otherwise A together with them (five labels) would affinely span dimension at most three. Hence origin containment of a projected triple is strict interior, with unique positive barycentric coefficients. It yields a unique point x in conv B intersect aff A. Its three A-barycentric coordinates sum to one and are nonzero: a zero coefficient would be an affine dependence among at most five distinct original labels. Two of the coordinates cannot be negative. If they were, rearranging the affine equation would express the remaining positive-coefficient A vertex as a convex combination of the other two A vertices and x in conv B, contradicting exposure of that vertex.

If all three A coefficients are positive the circuit is A versus B, giving ell=1. If just the coordinate of a in A is negative, move that term to the B side and normalize positive coefficients. This is the 2+4 circuit A minus {a} versus B union {a}. Conversely either indicated circuit gives positive B coefficients after projecting by aff A, so the origin condition holds. Uniqueness of the six-label circuit proves mutual exclusivity and the identity.

The row is empty exactly when A is an exposed triangular face. If empty, Caratheodory and no dependence on one or two projected vectors imply the origin is outside the projected convex hull of all other labels. Strictly separating it gives a supporting affine form vanishing on A and strictly positive elsewhere, exposing precisely A. The converse is immediate by projection. The same argument after deleting any outside labels proves that the minimum number k_A of outside deletions making A a face equals the minimum vertex transversal number of the row partners, or equivalently Tukey halfspace depth of the origin in its quotient. Indeed deleting a least open generic hemisphere leaves the other vectors in a strict halfplane; conversely if the remaining vectors have no origin-containing triangle they are strictly separable from the origin, so at least the original smaller-side depth had to be deleted. General position allows all relevant boundaries to be perturbed away from labels.

In particular the one-label **face-repair** set equals the intersection of all partner triples for a nonface A. This is not the same as ordinary-ball repair in general, and not necessarily the same as signed-cap repair for a nonclique A. For a clique A, exposed edge halfplanes cut out its triangle inside aff A; the earlier minimal missing-clique signed repair theorem is the special case in which all three r contributions vanish.

## 3. Local rank-two row characterization

For four outside vectors Q, the barycentric solution set for the origin inside their convex hull, if nonempty, is a nondegenerate line interval. There is a feasible strictly positive triple support, since support of size at most two is impossible; giving the fourth vector a small positive coefficient lets the other three remain positive by the independent three affine equations. Thus both endpoints of this interval have exactly three positive entries, and each gives one origin-containing triangle. No support of size at most two exists. Therefore the restriction of T_A to every four labels has exactly 0 or 2 partners.

For any base outside vertex v, define G_v on the remaining m-1 labels (m=n-3) by edge ij iff T_A(vij)=1. Four-set parity gives the odd-edge formula on every other triple, using v as an isolated vertex. Measure directions relative to v. Other angles split into alpha in (0,pi) and beta in (pi,2pi), and v plus one from each side contains the origin exactly when beta-pi<alpha. This bipartite graph has nested neighborhoods: it is a chain (Ferrers) graph, with no triangle or induced 2K2.

Conversely, any ternary Boolean table on m labels with four-set even parity and with one base graph a chain graph admits a real rank-two general-position vector realization (local row only). Choose a bipartition of that graph with nested neighborhoods and order the second part so every first-part neighborhood is an initial segment. Assign distinct angles beta-pi in (0,pi) to the second part in that order. Place each first-part angle alpha strictly between the last angle in its initial segment and the next (use endpoints 0,pi), choosing distinct angles even for identical neighborhoods. Give the base angle zero and shift the second-part angles by pi. All directions can avoid parallel or antipodal coincidences. The constructed row agrees on base triples, and parity forces every other value. In particular the forbidden induced 2K2 pattern of the base triples, not merely the 0/2 four-set count, is a genuine local rank-two requirement.

## 4. Exact seven-site endpoint conservation

For disjoint A,Q of sizes 3,4 define

    u_a = r(A minus {a}, Q),
    w_a = sum_{B subset Q, |B|=3} r(A minus {a}, B union {a}),
    u = sum_{a in A} u_a,
    v = sum_{B subset Q, |B|=3} ell(A,B),
    w = sum_{a in A} w_a.

The intersection of conv A (triangle) and conv Q (tetrahedron), if nonempty, is a line segment. Their affine direction spaces span R^4 whenever the affine planes meet, since any five labels span R^4. No intersection point can lie on a vertex of A, or on an edge of Q, by exposure or affine independence, respectively. It cannot lie simultaneously on an A edge and a Q facet, because those five labels are independent. Nor can it be an isolated tangency: a line contained in the affine hull of an A edge or Q facet would contradict the full affine rank of the corresponding six labels when the hulls meet. At a point in the relative interior of just one such boundary facet the line therefore crosses into the corresponding polytope. Thus a nonempty intersection has two distinct endpoints, each of one of two types: relative interior of an A edge and the Q tetrahedron (2+4), or relative interior of A and a Q triangular facet (3+3). Their labels match precisely the counted circuits. Consequently

    u+v is 0 or 2.

There is an independent pair quotient law. For a pair E of exposed vertices (not necessarily an edge), conv P intersect aff E equals the closed segment E: any continuation beyond an endpoint inside the hull contradicts extremeness of that endpoint. Projection by aff E leaves a rank-three stock with every three outside vectors linearly independent, and r(E,Q)=1 exactly when its four vectors contain the origin. On any five outside labels the origin-support barycentric polytope is either empty or a nondegenerate line interval with exactly two endpoints of support size four, by the same argument as Section 3 in one higher rank. Thus for each a,

    u_a+w_a is 0 or 2.

Finally Section 2 and the rank-two four-set law give

    v+w is 0 or 2.

In particular w>=u, their difference is even, and if u+v=2 then w=u coordinatewise (w_a=u_a for each a). If u=v=0 then w is 0 or 2, and when it is 2 precisely one outside-contracted missing-pair row contributes both counts. These are exact simultaneous boundary constraints rather than just parity.

One consequence for an A with exactly one nonedge E and third label a: if a does not repair E in signed separation, some true r(E,Q)=1 has Q outside A (signed noncap of E after deleting a; equivalently its segment intersects the other hull). The other two pairs of A are exposed, so u=1, hence v=1. In particular there is a real 3+3 Radon partner for A. If w2(E) denotes all 2+4 partners of E and d_a counts those containing a, the distinct 3+3 partners of A satisfy

    w3(A) >= ceil((w2(E)-d_a)/(n-6)),

since each Q avoiding a must have one such partner among its four subtriples, and each three-partner has at most n-6 possible fourth labels in the complement of A. The claim is scoped to exactly one nonedge, not arbitrary noncap triples.

## 5. Global tensor sum and exact depth formula

Each 3+3 six-label Radon partition contributes exactly two ordered (A,B) entries of T; each 2+4 partition contributes exactly four, by choosing the additional a from its four-side. Hence

    sum_{A, |A|=3} |T_A| = 2 R3 + 4 R2 = 2 binom(n,6) + 2 R2.

There is a self-contained ballot expression for the weight of each row with its face-exposure depth k=k_A and m=n-3. Choose a generic line attaining the smallest open halfplane size k through the quotient origin. Name those k directions A-letters and the remaining l=m-k directions B-letters for this paragraph only. Rotate the line through a half-turn. Each A-letter leaves that halfplane once and each B-letter enters once, in a strict angular order after moving the opposite-halfplane vectors to the same open semicircle. The count stays between k and l (by minimality of depth, applied to both halfplanes). Thus for the i-th A-letter, if u_i is the number of preceding B-letters, one has

    i <= u_i <= l-k+i-1,
    s_i=u_i-i, d=l-k-1=m-2k-1, 0<=s_i<=d.

No equality m=2k can occur with distinct nonantipodal directions, since crossing a label changes a side count by one.

A projected origin-containing triangle is exactly an alternating ABA or BAB subsequence in this two-letter word: the vector of the minority side must lie angularly between the two shifted directions of the other side. Therefore

    |T_A| = sum_i u_i(l-u_i) + sum_{i<j}(u_j-u_i)
          = sum_i [u_i(l+2i-k-1)-u_i^2]
          = k(k+1)(3m-4k-2)/6 + sum_i s_i(d-s_i).

Here the individual row formula is the ballot spectrum; it is included to make the new simultaneous contraction-depth identity self-contained. Its nonnegative residue gives the sharp rank-two minimum for any specified depth k. Substituting this formula for every actual triangle row in the preceding global sum is an exact depth census identity for the whole four-dimensional Radon tensor. For n=16 its row lower weights for k=1,...,6 are 11,29,50,70,85,91. These depth counts pertain to exposing the whole triangle as a face, not just signed halfspace separation of its labels.

For any pair E define k_E similarly as the number of labels to delete before the pair is an exposed edge, equivalently the rank-three quotient origin halfspace depth (and the minimum transversal of the positive tetrahedron partners). If E is contained in A, exposing A as a face necessarily exposes E as an edge, so k_A>=k_E. Consequently the global row sum also bounds from above the sum over all triples A of the row lower function evaluated at max_{E subset A} k_E. Any triple containing a pair of k_E>=2 cannot be a signed cap: deleting its third label would otherwise make the pair a strict signed cap, equivalently an exposed edge (the lower of two highest vertices of an objective has an increasing incident edge leading to the other one, or they form the maximizing two-vertex face). Thus a five-set in which every triple contains such a depth-two pair is automatically signed-safe. This is a sufficient condition only, not necessary.

## 6. Reproducible exact physical controls

Use three actual rational 3D stocks: original 13-hole sixteen-site mother T2580, the near-circular twelve-site no-safe-five stock, and the independent rank-two sharp29 sixteen-site stock. Their exact integer-scaled spatial and norm-lift determinant signs give all six-label Radon partitions. For every ordered disjoint pair of triples (A,B), compare the decomposition in Section 2 against the independent quotient sign formula: the three cyclic pair determinants of projected B are the ordered original five-label determinants on A plus those two outside labels, all with a common orientation factor. The origin lies inside precisely when the three cyclic signs agree.

For every A, reconstruct the entire actual facet catalogue before and separately after each possible outside deletion by testing supporting four-site hyperplanes. Verify directly T_A empty iff triangular face and its common partner intersection iff deletion exposes that face. For every outside Q four-set check all simultaneous endpoint counts in Section 4. For every base label verify its chain graph by bipartition and nested neighborhoods. Recover the actual depth-achieving angular word from ordered determinant signs (adjust all directions to one semicircle and sort by their consistent pair determinant ordering), verify its ballot prefix bounds and exact alternating formula. Compute each pair depth independently by rank-three central hemisphere signs: any chamber on the direction sphere meets a vertex at the intersection of two great circles, and the two boundary vectors can both be excluded by a small perturbation. Every other vector has strictly signed determinant by GP. Thus the minimum of the two strictly signed side counts for all such pairs is exactly the depth. This verifies the face-depth inequality and sufficient deep-pair five-set criterion.

The three independent physical controls give (R2,R3,sum T) respectively (1161,6847,18338), (306,618,2460), (3721,4287,23458). The row lower terms plus exact residual sums are 12430+5908, 1800+660, 16296+7162, respectively. Exact checks cover 338800 ordered row triples, 828520 seven-site endpoint cases, and 16540 basepoint chain graphs. The mother has triangular exposure-depth frequencies 144,178,113,80,42,3 at depths 0 through 5, with 238 nonface rows having no common repairer and six attaining the empty-repair sharp29. It has pair-depth frequencies 88,28,1,3 at depths 0 through 3. The sufficient deep-pair criterion does not assert any new five-set for the mother or the twelve-site stock; it gives twelve physical signed-safe fives in the separate sharp29 control. The complete per-row exact hashes and depth histograms are preserved. These are genuine physical validations of the identities and constraints, not a general H(16,3) conclusion.
