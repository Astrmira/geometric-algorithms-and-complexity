# Real row-circle energy landscape: exact block updates, high-girth corner saddles, and the common-interior-Chebyshev golden-ratio alternative

## Scope

This is a conditional landscape theorem for the universal actual row-circle quadratic energy previously derived from the native positive cubic incidence and the paired Max2Lin3 minority-consensus identity. It does not solve its nonconvex global minimization problem. We consider all actual row owners and material IDs, each with three distinct incidences, and explicitly require absence of two-row double-material overlaps for the negative principal-minor arguments (equivalently no Berge cycle of length two). Where high girth is used, g means Berge-cycle length counted in actual row steps, not twice that length in the bipartite incidence graph. No raw instance, hidden target, fitted coefficients, or external data was read. Fixed abstract exact quadratic-coefficient controls accompany the proof. Graph independently conceptually audited both the discrete/Hessian critical tree theorem and the common-interior-T local classification; his separate robust angular extension is not claimed as part of this exact theorem.

For each row r, let u_r be a real unit vector in R^2, and let e_(rv) be the three fixed axes at angles 0,120,240 degrees, one per actual material slot v. The actual port values a_(rv)=u_r dot e_(rv) have zero sum and squared sum 3/2 on each row. The energy is

    E2= sum_v sum_{unordered pairs r,s of its owners}
                 (a_(rv)-a_(sv))^2.

This is the sparse PSD quadratic objective on a product of unit circles of the preceding C3/Graph theorem. A discrete positive corner is a row with port values (1,-1/2,-1/2) permuted, with the 1 at its locally selected slot. For an all-corner assignment let k_v be the number of its local selecting owners, n_j the count with k_v=j, and C=2(n_1+n_2) the owner-pair disagreement count. The prior exact physical decoder gives D<=2C/3 when N divisible by 3; this is the actual legal parity residual. No argument assumes the current local owner assignments were globally consistent.

## 1. Exact single-row update, first and second variation

Each actual port belongs to two owner pairs, and all row squared norms are 3/2. Thus

    E2 = 3N - 2 sum_v sum_{r<s owners(v)} a_(rv) a_(sv).

With other rows held fixed, define the two-dimensional row field

    F_r = sum_{v in r} e_(rv) sum_{s != r, s owns v} a_(sv).

The exact optimal unit row update is u_r=F_r/||F_r|| if the field is nonzero; if zero every row angle has the same objective. The achieved decrease is exactly 2(||F_r||-u_r dot F_r). This is an elementary deterministic block step, not a global convergence claim. Sequential updates or simultaneous updates on independent row sets (no shared actual material) are safe; arbitrary concurrent updates need not be monotone. The owner-neighbor graph has degree at most six, so a greedy seven-color schedule gives independent blocks.

Parameterize each row by an angular perturbation theta_r from its current u_r. Write d_(rv) for the first derivative of its port value, namely the dot product with the 90-degree rotated unit vector. Then its second derivative is -a_(rv). At a stationary point the field is parallel (possibly zero) to u_r. Its scalar radial component ell_r=F_r dot u_r is the coefficient of theta_r^2 in the Taylor quadratic of E2. A necessary condition for a local minimum on the product of circles is ell_r>=0. The full Taylor quadratic at stationarity is

    Q_Taylor(theta) =
          sum_r ell_r theta_r^2
          - 2 sum_v sum_{r<s owners(v)}
                 d_(rv) d_(sv) theta_r theta_s.                (1)

The linear term is zero at stationarity. Formula (1) follows by expanding each product -2 a_(rv)a_(sv) to second order, using the port second derivative and the definition of F_r for the diagonal term. It is the coefficient of the second-order energy increment (half the conventional Hessian quadratic); multiplication by a positive scalar preserves its sign. If two neighboring rows share only one actual material and both port derivatives there are nonzero, their off-diagonal matrix entry in (1) is nonzero. In particular a stationary row with ell_r=0 adjacent through such a pair yields an indefinite 2-by-2 principal minor, excluding a local minimum. This assertion is deliberately restricted to a sole shared material: otherwise different derivative products could cancel.

## 2. Stationary corner structure and exclusion of type k=1

At an all-corner assignment, denote the local selected indicator by b_(rv). Then a_(rv)=(3b_(rv)-1)/2 and the sum of the other owner's port values at v is (3/2)(k_v-b_(rv))-1. Since the three axes sum to zero,

    F_r=(3/2) sum_{v in r}(k_v-b_(rv)) e_(rv).

Consider a corner of row r that selects j and not i,l. The unchosen axes have opposite nonzero transverse components and both dot -1/2 with the selected axis. Therefore stationarity is equivalent to k_i=k_l=s. Under local-minimum radial sign, it additionally requires k_j-1>=s and then

    ell_r=(3/2)(k_j-1-s).                                      (2)

If a material has k=1, its unique selecting row must have both unchosen materials of type k=0 and ell=0 by (2). At either such unchosen material v another owner is also unchosen. On both rows its angular derivative is +/-sqrt(3)/2, hence nonzero. The two rows share only that material by the Berge assumption. The principal minor of (1) has zero first diagonal and nonzero off-diagonal, hence negative determinant. Thus no genuine local minimum at an all-corner configuration can have n_1>0. This is a concrete negative curvature direction on two rows; no finite angle escape or generic local optimization result is needed.

Assume now n_1=0 and that the all-corner point is stationary with nonnegative radial components (otherwise it is already not a local minimum). Every row is exactly one of these two possibilities:

* Type A: selected material has k=2 or 3, both unchosen materials have k=0. The radial component is respectively 3/2 or 3.
* Type B: selected material has k=3, both unchosen materials have k=2. The radial component is zero.

Indeed an unchosen material cannot have k=3, k=1 is absent, and for a selected k=2 the inequality (2) permits only s=0. For selected k=3 it permits s=0 or 2. Each k=2 material is selected at exactly two A rows and unselected at exactly one B row. Every k=0 material has all three of its owners unchosen and all are A rows. These are actual incidence statements, not a probabilistic distribution of row types.

## 3. The critical cubic graph operator on the A-row angles

Make a graph H with one vertex for each actual k=0 material and one edge for each actual A row, joining its two unchosen k=0 materials. It is cubic since each k=0 material has three such owners. Its edges have distinct endpoints by properness of each row, and parallel edges would give two actual rows sharing both unchosen materials, excluded here. A simple cycle in H gives a Berge cycle of the same row length in the original incidence, so H has girth at least g when the original has Berge girth g. H may have several connected components; the following reasoning works separately or with infinite distance between them.

Call an edge LOW if its A row selects a k=2 material. Denote this actual edge set by L. Each of the n_2 such materials has exactly two selecting A owners, hence

    |L|=2 n_2 = C,                                            (3)

since n_1=0. On each A row orient its H edge by its derivative signs at the two unchosen endpoints: they have opposite signs. Let B be the ordinary oriented vertex-edge incidence matrix of H, with its column signs chosen to equal the two port derivative signs divided by sqrt(3)/2.

Perturb only A-row angles, holding B rows fixed. At selected ports the derivative is zero, so every nonzero cross contribution between A angles in (1) is at a k=0 endpoint. For an A-edge angle vector z, its endpoint terms satisfy

    sum_{k=0 materials v} sum_{pairs of incident A edges}
        sign_e sign_f z_e z_f = (||B z||^2-2||z||^2)/2.

Every A edge has two endpoints, explaining the factor two. Substituting the diagonal values (2), and the derivative magnitudes sqrt(3)/2, into (1) gives exactly

    (4/3) Q_Taylor(z)
       = z^T [ 6 I - B^T B - 2 diag(1_L) ] z.                 (4)

The high-A diagonal on the scaled Taylor form is 4 and the low-A diagonal is 2, while the cross entry for adjacent oriented edges is minus their incidence-sign product. This matches (4) since every column of B has squared norm two. All other material types and B-row angles contribute zero to the restricted cross expression; no A/B boundary term is discarded incorrectly.

The operator in (4) has a critical single-defect radial mode on a cubic tree. To use it on a finite high-girth graph, choose a low root edge e0 and let line-distance be graph distance on H's line graph (edges adjacent iff sharing a vertex). If g>2R+3, the underlying edges in the line-distance ball of radius R around e0 form a tree with the full cubic branching through that radius. For example explore outward trees from the two endpoints of e0, not traversing e0 back. An early repeated vertex, extra edge, or collision between the two branches would yield two paths to the central edge and a cycle of length at most 2R+3. This conservative inequality avoids any two-root BFS boundary convention. The ball has one root edge and 4*2^(k-1) edges at every layer 1<=k<=R.

Within this tree switch the column signs of B, with the corresponding signs of z, to orient all edges from one bipartition shore to the other. Each pair of adjacent tree edges then has incidence dot product +1, and B^T B restricted to the nonzero support is 2I plus the usual line adjacency. Thus 6I-B^T B acts on its supported coordinates as 4I minus line adjacency, irrespective of orientations or edges outside the support (all outside z coordinates will be zero). Take the explicitly rational trial vector, in these switched column signs,

    z_e = 2^(-dist_line(e,e0))   for dist_line<=R,
    z_e = 0                     otherwise,

for R>=1. At a layer k between 1 and R-1 a line vertex has one parent, one sibling at the same layer, and two children. Thus

    (4I-Adj_line) z at layer k =
           3*2^(-k)-2^(-(k-1))-2*2^(-(k+1))=0.

At the root the operator value is 4-4/2=2. At the boundary layer R the two absent child entries leave operator value 2^(-R). The base quadratic is therefore

    z^T(6I-B^T B)z = 2 + (4*2^(R-1))*2^(-2R)
                   = 2+2^(1-R).

The root low-edge diagonal term subtracts precisely 2 z_(e0)^2=2, leaving the boundary cost 2^(1-R). A second low edge e1 at line-distance l<=R subtracts a further 2*2^(-2l). Other low edges can only decrease this trial value. Consequently if R>2l,

    z^T[6I-B^T B-2 diag(1_L)]z
       <= 2^(1-R)-2^(1-2l) < 0.                               (5)

This is the exact negative-curvature witness. It is a critical tree calculation (geometric decay 1/2 per line step), not a spectral estimate relying on a planted graph distribution. One can mechanically find the two close low edges by BFS, orient the local tree, and emit the finite rational direction; the other B rows and all outside angles are fixed. Positive scale choice for z does not change the sign of the Taylor quadratic.

## 4. Landscape exclusion at all discrete corners of high-girth fixed-gap NO

Let

    R=floor((g-4)/2) >=1,   L0=floor((R-1)/2),
    s=floor(L0/2).

At a genuine local minimum consisting entirely of positive discrete corners, n_1=0 by Section 2. If two distinct low A edges had line-distance at most L0, (5) would give a negative Taylor direction since R>=2l+1 and g>2R+3 by the definition of R. Hence all distinct low edges are at distance >L0 in H's line graph. Their line-distance balls of radius s are pairwise disjoint; each is a full tree ball of 1+4*(2^s-1)=4*2^s-3 edges (also for s=0). H has at most N A edges. Consequently

    C=|L| <= N/(4*2^s-3),
    D_decoded <= 2N/[3(4*2^s-3)].                             (6)

Every constant-positive-gap NO in the native promise with g growing as a positive constant times log N therefore has NO genuine local minimum consisting entirely of such discrete corners for sufficiently large N. More constructively, at any all-corner configuration in such a NO, either a row has a nonzero angular gradient, or a stationary row has negative radial curvature, or one of the explicit two-row/signed-tree negative quadratic directions is attainable. For the last case, if none were found the packing and physical legal decoder would contradict the gap. The same result holds for the all-negative endpoint corners by global negation of the real ports.

This is a restriction on the landscape at discrete corners. It is stronger than merely ruling out a strict coordinate update trap there, since zero-field rows and multirow negative Hessians are handled. It does NOT show that gradient descent on the entire product of circles reaches a corner or an exact solution. Noncorner local minima with varying Chebyshev invariants may exist; no guaranteed snap from an arbitrary noncorner stationary state to a lower-energy corner follows. In particular a negative continuous curvature trial does not automatically yield a discrete improvement after a discontinuous rounding. This distinction is essential to the complexity scope.

## 5. A noncorner theorem: common interior Chebyshev invariant forces exactness at every local minimum

The preceding universal row-circle proof establishes for each row the Chebyshev invariant T=4a^3-3a, the same at its three actual ports. If |T|<1 the port values are the three distinct real roots of 4z^3-3z=T. Suppose now that EVERY actual row of a real stationary local-minimum candidate has the SAME value of this invariant, strictly interior T in (-1,1). This is not assumed for arbitrary stationary points. Denote its ordered distinct roots by a>b>c, with a+b+c=0 and a^2+b^2+c^2=3/2. A row may attach these three values to its own material IDs in any permutation; the proof does not assume a global rank assignment.

For each material set

    q_v = sum_(r owns v) a_(rv).

At stationarity on row r, its row triple q_(r) is orthogonal to the angular derivative, since sum_{v in r} a_(rv)d_(rv)=0. The angular derivative vector is also orthogonal to the all-one row vector (row sums remain zero). These two orthogonal nonzero vectors span the perpendicular to the derivative in the three-dimensional row coordinates. Therefore there are unique real numbers m_r and lambda_r such that

    q_(r) = m_r * 1 + lambda_r * a_(r).                        (7)

This decomposition is valid at any stationary row-circle system, not just common T. Its radial field component is

    ell_r = sum_(v in r) a_(rv)(q_v-a_(rv))
          = (3/2)(lambda_r-1).

Local-minimum radial sign requires lambda_r>=1. In the common interior case all actual port angular derivatives are nonzero (a unit-circle port has derivative of magnitude sqrt(1-a^2), and no value has modulus one when T is strictly interior). If lambda_r=1, the zero radial diagonal and any sole-sharing owner neighbor give the negative 2-by-2 principal minor of (1). Thus at a genuine local minimum with the stated incidence condition every lambda_r>1. More generally any common-interior T stationary configuration with strictly positive radial fields satisfies the algebraic argument below without any Hessian premise.

Set t=lambda_r-1>0 at a row and omit r subscripts. Since its residual q_v-a_(rv) sums two other owners' port values, the ordered triple

    (m+t a, m+t b, m+t c)

is a triple of distinct, strictly ordered elements of the six-value set

    Rvals={2a,2b,2c,a+b=-c,a+c=-b,b+c=-a}.                    (8)

It follows t<=2 from the full range 2a-2c of this set. We will show the local quantity

    J = lambda(3-lambda)-2m^2                                 (9)

is strictly positive unless lambda=3 and m=0.

For 1<=t<=2 (lambda>=2), membership between endpoints 2c and 2a gives

    (2-t)c <= m <= (2-t)a.

Since |a|,|c|<1, if lambda<3 then |m|<3-lambda. Therefore

    J > lambda(3-lambda)-2(3-lambda)^2
      = 3(3-lambda)(lambda-2) >=0.

If lambda=3 the endpoint inequality directly forces m=0 and J=0.

It remains to check the surprisingly rigid small-slope case 0<t<1. Negating all the row values reverses the root order, changes m to -m, and leaves J unchanged. Thus write the consecutive gaps as A=a-b, B=b-c, with r=A/B>=1 by this possible negation. The six numbers in (8), in increasing order, are

    2c < -a < 2b <= -b < -c < 2a,

with successive gaps, in units B, exactly

    1, 1, r-1, 1, r.

At r=1 the middle equality is harmless because the affine image triple must be distinct. The lower-middle gap of that image is t B<B and is positive. It can only be the central gap between 2b and -b, requiring 1<r<2, t=r-1. Any gap involving one of the other adjacent gaps already has length at least B. The higher value must then be -c or 2a. Its gap above -b must equal t A=r(r-1)B, which is <2B when r<2. The gap to 2a is (1+r)B>2B, excluded. The gap to -c is B, hence

    r(r-1)=1,  r=(1+sqrt(5))/2.

This golden ratio is the only possible stationary affine-copy pattern of slope less than one; it is a LOCAL algebraic pattern, not a claimed globally consistent local minimum. The residual triple in descending order is (-c,-b,2b), with t=r-1. The middle equation gives m+t b=-b, so lambda=r and m=-r b. Expressing the normalized roots in terms of A=rB yields b=(1-r)B/3 and B^2=9/[4(r^2+r+1)]. For the golden ratio r^2=r+1, so |m|=(r-1)/(2 sqrt(2)). Then (9) is exactly

    J = r(3-r) - (r-1)^2/4 = (9r-6)/4 > 0.

This proves the asserted local sign classification including all possible positive slopes, without assuming that the six values in (8) are all distinct or that every such sum pattern is globally feasible.

Finally an exact global identity at ANY stationary row-circle point satisfying (7) is

    sum_v q_v^2 = sum_(r,v) a_(rv) q_v = (3/2) sum_r lambda_r,
    3 sum_v q_v^2 = sum_(r,v) q_v^2 = sum_r (3 m_r^2+(3/2)lambda_r^2).

The first equality in the first line follows by the definition of q, and each incidence is counted exactly three times per material on the second line. Eliminating the common quantity yields

    sum_r [lambda_r(3-lambda_r)-2 m_r^2] = 0.                 (10)

If all T agree and are interior, and the fields are strictly positive, the local classification proves every summand nonnegative and zero only at lambda_r=3,m_r=0. Hence these values hold on EVERY row. It follows q_v=3 a_(rv) at every incidence, so all owners of a material have the same value q_v/3. E2=0. Since the roots are three distinct values, each material value class gives one of three disjoint exact words partitioning the actual materials.

We have proved: EVERY genuine real local minimum whose rows share a common strictly interior Chebyshev invariant is exact (a rainbow partition). In fact any stationary point with common interior T but not exact must have some lambda_r<=1; a strict inequality gives negative one-row curvature, while equality gives the explicit two-row negative Hessian under the sole-sharing condition. This is a noncorner restriction, distinct from Section 4. It does not rule out stationary configurations whose invariants vary; for them the residuals q-a are sums of possibly different root triples, and the six-value affine-copy classification cannot be silently reused. No general global minimizer or local-minimum elimination follows from a common-invariant hypothesis which has not been acquired.

## 6. Fixed exact abstract controls

Two standalone exact scripts accompany this note.

The corner replay checks all 19,683 row corners on the fixed nine-material proper Latin cubic stock; only three are block-stationary with nonnegative field and all are exact. It also constructs a fixed proper twelve-material cubic stock illustrating the k=1 negative principal direction: six k=1 materials indexed cyclically pair into six selected-k=3 rows (alternating two k=3 material IDs), and six selected-k=1 rows use the six edges of K4 on four k=0 materials as their other two slots. No two rows share more than one material; all six k=1 selecting rows have zero field. A verified two-row angular trial gives scaled exact Taylor coefficient -2.

The critical tree replay constructs a fixed finite cubic graph H from a central edge, binary branches of depth four on its two endpoints, and a cycle through its leaves. It has 62 vertices and 93 edges. The central line-ball of radius 3 has the full tree structure of 29 edges, though the entire graph is not claimed high-girth. Mark 12 fixed low edges including the central edge and a distance-one neighbor, and ten distant boundary edges. Realize the graph as the actual stationary A-row graph of a proper cubic 96-material inventory: pair the 12 low A edges into six chosen-k=2 material groups, add three B rows each using two of those k=2 groups, and group the remaining chosen-A and chosen-B occurrences into triples of chosen-k=3 IDs. All owner degrees and stationary fields are exactly checked. With the trial z scaled by 8, the base form has value 144, the single-root subtraction leaves the exact boundary cost 16, and the full two-low trial has direct physical Taylor coefficient -16 after the scaling (4/3) of (4). The independently computed oriented-incidence quadratic agrees exactly. This is a fixed finite analytic local-tree control, not a raw high-girth family experiment or evidence of a generic optimizer.

The common-interior replay checks all 120 fixed six-value affine-copy triples at the rational gap ratios 1,4/3,3/2,2,3,5: 28 affine patterns pass, all slopes at least one and exact bracket tests pass. In the exact quadratic field Q(phi) with phi^2=phi+1, enumerate all twenty triples; six affine patterns pass, exactly one has slope below one, the indices corresponding to (2b,-b,-c) in increasing order. Its exact bracket (9phi-6)/4 is positive. It also exhaustively enumerates all 46,656 rank-label assignments on the fixed six-material proper cubic cyclic stock, and all 10,077,696 rank-label assignments on the fixed nine-material Latin stock, at T=0 (roots proportional to 1,0,-1). The former has no coordinate-stationary state with nonnegative fields; the latter has exactly six, all with positive fields and full rank-owner consensus. Every reported computation uses explicit integer counts or exact rational/quadratic-field sign tests. These controls verify the formulas, not the full arbitrary dimension classification by enumeration; the proofs in Sections 2–5 are general.

## 7. Remaining issue

The universal circle relaxation admits an elementary exact block update, and neither discrete-corner saddles at sufficiently large Berge girth nor common-interior Chebyshev stationary traps can hide a fixed positive native gap. The critical cubic-tree operator and the golden-ratio affine-copy calculation are two complementary mechanisms for detecting non-global landscape structure. The unresolved issue is a stationary configuration with spatially varying row invariants. A separate robust near-corner argument can constrain such configurations, and approximate common-invariant arguments require additional quantitative care; no universal exclusion or efficient acquisition is supplied here. In particular none of the exact negative-curvature witnesses on these specific landscape classes yields a worst-case convergent polynomial/QP search for the entire product of circles.
