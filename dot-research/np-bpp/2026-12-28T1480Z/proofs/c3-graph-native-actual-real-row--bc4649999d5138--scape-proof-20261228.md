# Nonuniform Chebyshev invariants at real row-circle local minima: robust endpoint and interior charge theorem

## Scope

For the actual proper cubic positive incidence, this combines the earlier C3/Graph discrete-corner critical-tree Hessian and exact common-interior Chebyshev/golden-ratio stationarity results, with Graph's independently developed robust near-corner extension. It handles opposite-sign endpoint neighborhoods by a purely local orientation convention, and makes no assumption that the row invariants are globally equal. The conclusion is a method-specific landscape necessary condition on every continuous LOCAL MINIMUM of the exact row-circle objective on a native fixed-gap NO. It is not an optimizer or a generic guarantee about gradient descent. No raw data or experiments were used.

There are N actual material IDs, N proper ternary row owners, and degree three on both sides. Assume N divisible by 3 and Berge girth g (counted in row steps) large enough for the stated constant-radius tree trials; specifically no two rows share more than one material. The actual gap promise is that all legal binary words (weight<=N/3) on a NO have parity residual D>=delta N. The degree-six actual owner graph G_R has row vertices and one edge for each unordered pair of owners of each material (3N edges). The girth assumption makes this graph simple as an owner-pair graph, although it contains material triangles. We do NOT assume any global graph expansion.

The real row-circle variables are unit vectors u_r in the plane, with three 120-degree axes e_(rv), port values a_(rv)=u_r dot e_(rv), sum zero and squared sum 3/2 per actual row. For every such row, its Chebyshev invariant T_r=4a_(rv)^3-3a_(rv) is independent of its port v and belongs to [-1,1]. The energy E2=sum_owner_pairs(a_(rv)-a_(sv))^2 is the previous sparse quadratic objective. For any independent row onehot states let C be their owner-pair bit disagreement count; previous targeted mixed-material decoding produces a legal physical word with D<=2C/3. All these statements concern actual owner counts.

**Theorem.** For each fixed delta>0 there are constants g0, zeta>0 and kappa>0, depending only on delta, such that a real continuous local minimum on any such native delta-gap NO with g>=g0 must have MORE than kappa N actual owner-pair edges with |T_r-T_s|>zeta. In particular a common or nearly locally uniform invariant cannot hide a large native gap at a continuous local minimum. The theorem is a necessary condition, not a sufficient condition for being a local minimum or a global complexity result. We obtain the constants by exact inequalities and a finite-dimensional compact pattern separation; no measured empirical cap is assumed.

## 1. Stationary fields, a global zero-sum bracket, and uniform eligible-extreme margin

For a real stationary point put q_v=sum_(r owns v) a_(rv), and on each row write

    q_(r)=m_r * 1 + lambda_r a_(r).                             (1)

This follows from orthogonality to the row's angular derivative, which is perpendicular to the zero-sum port vector and to the all-one vector. The two-dimensional single-row field is F_r=sum_{v in r} e_(rv) sum_{s != r} a_(sv). Its radial scalar is ell_r=F_r dot u_r=(3/2)(lambda_r-1). At a local minimum ell_r>=0. As in the previous exact landscape theorem, the Taylor quadratic of E2 in angular perturbations theta is

    Q_Taylor(theta)=sum_r ell_r theta_r^2
          -2 sum_owner_pairs d_(rv)d_(sv) theta_r theta_s,

where d is the angular port derivative. Thus its matrix has nonnegative principal minors. If two rows share only one material the off-diagonal entry is exactly -d_(rv)d_(sv), with no possible cancellation by a second shared material.

The identities sum_v q_v^2=(3/2)sum_r lambda_r and 3 sum_v q_v^2=sum_r(3m_r^2+(3/2)lambda_r^2) follow by double counting actual incidences and the row sum/norm identities. Hence the stationary bracket

    J_r=lambda_r(3-lambda_r)-2 m_r^2
    satisfies sum_r J_r=0.                                    (2)

This global identity is valid even when all T_r are different. The crude bounds |m_r|<=3 and |lambda_r|<=6 follow from |a_(rv)|<=1, |q_v|<=3 and the explicit projections in (1). Thus J_r>=-72 and |J_r|<=72 suffice for all rows. Also |ell_r|<=6 by its field expression.

We require the following uniform strengthening of the exact common-interior-T local arithmetic lemma. Let a>b>c be the roots of a common interior T in (-1,1), ordered by value. The residual triple m+t(a,b,c), with t=lambda-1>0, is assumed to consist of sums of two of these roots, one sum for each slot, with repetitions allowed within a sum. It must have t<=2 by its range. The earlier six-sum/golden-ratio argument proves J>=0, with equality only lambda=3,m=0. We strengthen its strict sign for a relevant local conflict:

**Eligible-extreme margin.** If T>=-1/2 and at the MAX root slot at least one of the two other owners' rank labels differs from max, then J>=gamma with gamma=1/25. The symmetric statement holds for the MIN slot if T<=1/2 and one other owner differs from min. This bound is uniform up to the relevant open endpoint, not shrinking with distance to that endpoint.

Indeed when t<1, the earlier common-root six-sum classification forces the golden-ratio slope and J=(9phi-6)/4>1, independent of the choice of conflict. For t>=1 put u=3-lambda=2-t in [0,1]. Since no residual sum exceeds 2a and none is below 2c, m is between u c and u a. A max conflict sharpens the residual upper bound at that slot to a+b, implying

    m <= (1-t)a+b = u a-(a-b) <= b.

Together with m>=u c this implies u>= (a-b)/(a-c). On the three root branches, P(x)=4x^3-3x is increasing on (-1,-1/2) and (1/2,1), and decreasing on (-1/2,1/2). For T>=-1/2 one has

    a>3/4, b<1/4, c>-19/20,

by the exact values P(3/4)=-9/16, P(1/4)=-11/16, P(-19/20)=-1159/2000, all less than -1/2, using the appropriate monotonic branch. Thus u>1/4 since a-c<=2. If m<=0, then |m|<=(19/20)u and

    J >= (3-u)u - 2(19/20)^2 u^2
      = u(3-(561/200)u) >= 39u/200 > 39/800 > 1/25.

If m>=0, then m<1/4 and J>=u(3-u)-1/8> (1/4)(11/4)-1/8 >1/25. Negation interchanges max and min. This proves the uniform margin. It is important that we charge only an eligible selected extreme: conflicts between the two roots collapsing at one endpoint do not have a uniform bracket margin and are not needed for the final onehot decoder.

## 2. Robust coherent interior rows by finite residual pattern compactness

Fix a small eta>0. Consider an actual row r with |T_r|<=1-eta and every owner-neighbor s satisfying |T_r-T_s|<=zeta, with zeta<=eta/2. Then both r and its neighbors have all root values in the interior regime |T|<=1-eta/2. Every such port |a|<=1-eta/18: otherwise using P(+/-1)=+/-1 and the derivative bound 9 would contradict the invariant distance eta/2. Thus each angular derivative squared 1-a^2>=eta/18. Since the Taylor matrix is PSD at a local minimum, use any sole-sharing neighbor of r. Its off-diagonal magnitude is at least eta/18 and its diagonal ell_s<=6. Hence

    ell_r >= (eta/18)^2/6,
    t_r=lambda_r-1 >= eta^2/2916 >0.                          (3)

This excludes a sequence of locally zero radial fields in the coherent interior region without assuming any common invariant a priori.

On the same closed interior interval, the three ordered cubic roots vary Lipschitz continuously with the invariant. For any root, its distance from each of +/-1/2 is at least eta/18 because P(+/-1/2)=mp1 and |P'|<=9. At least one of those two distances is at least 1/2. Therefore |P'(a)|=12|a-1/2||a+1/2|>=eta/3 on each branch along this interval, and the inverse branch derivative is at most 3/eta. Each neighbor's rank root differs from the corresponding root of T_r by at most 3 zeta/eta.

Use the sorted canonical roots of T_r itself in each of its three slots. For each slot, record the two neighbor-owner rank labels in {max,mid,min}; there are at most 3^6 possible local patterns. The exact residual q_v-a_(rv) is the sum of the two actual neighboring port values. Thus (1) implies that the triple m+t(a,b,c) differs, in each coordinate, by at most 6 zeta/eta from the two-root sums in this fixed canonical triple prescribed by the recorded rank pattern.

For any beta>0 there exists sufficiently small zeta>0, depending only on eta,beta and gamma, for which all such coherent interior rows satisfy

    J_r>=-beta, and J_r>=gamma/2 if they have an eligible
    extreme-port rank conflict.                              (4)

Here an eligible max conflict means T_r>=-1/2 and its maximum port has some other owner at a different rank; min analogously. To see (4) rigorously, take the compact parameter domain

    T in [-1+eta,1-eta], m in [-3,3],
    t in [eta^2/2916,5],

and the finite set of rank patterns. Let f be the maximum magnitude of the three residual errors using the exact roots of T. It is continuous on each pattern (the roots are simple on the interval). The set with J<=-beta is compact and contains no zero of f by the exact common-root lemma. Its minimum f is strictly positive if nonempty. Similarly the pattern-restricted compact sets with an eligible extreme conflict, the closed eligibility interval, and J<=gamma/2 contain no zero by the uniform margin of Section 1. There are only finitely many such sets. Choose a positive lower bound alpha for their nonempty minima (if all empty, no bound needed), and choose 6 zeta/eta<alpha. This is the stated finite-dimensional separation, not an assumption about the actual instance. All relations involve fixed-degree real algebraic roots and finitely many patterns; constants can be selected sufficiently small as dyadics via this compactness. A fixed-dimensional real-algebraic quantifier elimination could also certify admissible dyadics if explicit constants were required. No efficient computation of such constants as delta tends to zero is claimed. The uniform gamma in Section 1 is critical: it has no dependence on eta, avoiding a circular choice of radius versus interior margin.

## 3. Robust same-sign endpoint neighborhoods and local low-edge packing

We detail the local version of Graph's robust near-corner argument, since global opposite endpoint signs need not be consistent. Let R>=1 be a constant radius satisfying g>2R+3, and put

    L0=floor((R-1)/2), s=floor(L0/2),
    rho=1/(4*2^s-3), K_R=sum_{j=0}^{R+4}6^j.

Fix angular tolerance eps<=min(1/200,2^(-R)/100). For rows in a neighborhood within angular eps of the SAME endpoint sign, round each to its closest corner of that sign. On a negative neighborhood multiply all row vectors and their rounded corners by -1 while analyzing local fields; this preserves all energy derivatives on pairs whose two endpoints are in the neighborhood. No cross-boundary sign normalization is performed on the actual global energy. All derivative estimates below are only used when the row and its needed neighbors lie in this common-sign buffer.

The row field norm is at most 6. Rounding changes each relevant unit vector or scalar projection by at most eps, hence the field by at most 6 eps if its neighbors also round within the buffer. The angular gradient changes by at most 24 eps and radial scalar by at most 12 eps. At a rounded positive corner the nonzero tangential gradient magnitudes are integer multiples of 3 sqrt(3)/2, and a negative radial value is at most -3/2, by the exact owner-count formula in the previous landscape theorem. Thus an actual local minimum (zero gradient, nonnegative radial scalar) has rounded stationary nonnegative radial condition wherever the row plus its neighbors all lie in this buffer. In local owner counts k (using the rounded discrete row choices), the selected material j obeys k_i=k_l=s for the two unselected, k_j-1>=s.

A selected k=1 material in such a rounded row forces both unselected k=0 and rounded radial scalar zero. Use a neighboring owner at one of these k=0 materials. Both ports are unselected in positive-corner convention, so the rounded off-diagonal Taylor entry has magnitude 3/4; the actual entry differs by at most 2 eps. The selecting row actual diagonal is <=12 eps, and the neighbor diagonal <=6. The sole shared material condition holds. Therefore the actual PSD principal determinant would be at most

    72 eps - (3/4-2 eps)^2 < 0

for eps<=1/200. This is impossible. The neighbor only needs its port angle in the buffer for this conclusion; its own full rounded stationary check is not needed.

If no material in a rounded stationary row has k=1, it has the exact A/B types of the discrete theorem: A selects k2 or k3 with both unselected k0; B selects k3 with both unselected k2. Form the (possibly subcubic, outside the buffers) graph H on global rounded k0 materials, with one edge for every rounded A row joining its two unselected materials. Here the global rounded labels outside the eventual endpoint neighborhoods can be arbitrary independent row labels; H need not be globally cubic. A LOW edge is a rounded A row selecting k2.

Call a LOW edge good if all rows within owner-graph distance R+3 of that row are angular eps-close to the same sign endpoint, and their rounded labels are the closest corners of that sign. For such an edge, every row within graph distance R+2 has rounded stationary nonnegative field as proved above; any material incident to a row within distance R+1 cannot have k1, by applying the preceding negative-principal test to its unique selecting row (distance at most R+2) and its neighboring unselected owner (at most R+3). Every encountered owner of a rounded k0 material inside the line-ball radius R along H is therefore a rounded A row and has its two unselected k0 endpoints. The underlying H ball is fully cubic through its outer vertices and tree-shaped at the required radius since any collision makes a short original Berge cycle. Thus the critical tree trial is available on its full line-ball.

For each supported row, the Taylor diagonal changes by at most 12 eps, and each sole-sharing off-diagonal by at most 2 eps; there are at most six such entries per row. The Taylor operator perturbation on these angles is at most 24 eps by the symmetric absolute row-sum bound, or 32 eps after the previous 4/3 scaling. The radial trial z_e=2^(-dist(e,e0)) truncated at radius R has ||z||^2<3. If a second LOW edge lies within line-distance L0 of a good root low e0, the rounded quadratic still has the negative bound <=-2^(1-R) from the exact tree calculation (the second low need not itself be good). The actual perturbation is less than 96 eps <= (96/100)*2^(-R) <2^(1-R), so the actual Taylor form is negative, contradiction. All involved rows share the same sign buffer; a low in an opposite endpoint cluster cannot be within this line-ball without violating the buffer.

It follows that the line-balls of radius s of all good lows are pairwise disjoint, and each has 4*2^s-3 actual A-edges. Even though H elsewhere may be subcubic, these local balls are full, and their total number of edges cannot exceed N. Therefore the number of good LOW edges is at most rho N. This is exactly the local buffer form of the robust corner packing needed below, not a global uniform-angle assumption.

## 4. Deep rows, invariant jump set, and global physical charging

Take eta=eps^2. For eps<=1/200, the nearest same-sign endpoint corner is within angular eps whenever |T|>=1-2 eta: in nearest-corner angles T or -T is cos(3 theta), and 1-cos(3 eps)>=9 eps^2/4>2 eta (use 1-cos x>=x^2/4 for |x|<=1, from the elementary sine or Taylor bound). Choose zeta so that zeta(R+4)<=eta, in addition to the interior requirements (4) and zeta<=eta/2.

Call an actual owner-pair edge BAD if |T_r-T_s|>zeta, and let B_count be their number. Let U be the set of shallow row IDs within G_R distance R+4 of any endpoint of a BAD edge. Since each row has degree at most six,

    |U| <= 2 B_count K_R.

All other rows are deep. If r is deep, no path of length at most R+4 from it meets an endpoint of a BAD edge. Thus every row in that ball differs in invariant from T_r by at most zeta(R+4). Define a deep row as endpoint if |T_r|>=1-eta, and interior otherwise. Every deep endpoint row has its whole radius R+4 neighborhood same-sign near endpoint, angular eps-close to its respective corners. Every deep interior row has all neighbors within zeta of its invariant and thus satisfies Section 2.

Now use ONE common threshold tau uniformly in [-1/2,1/2], choose maximum for T_r>tau, minimum otherwise, skipping the finitely many equality thresholds. Every row chooses exactly one material (since ties that could affect a gate occur at T=+/-1 outside this interval). The rounded labels of every row anywhere in a deep endpoint buffer are independent of tau and are the nearest corners of its sign: + chooses max, - chooses min, as desired. Other row labels can vary with tau; this is harmless because the robust endpoint packing is local. For each tau use the global resulting local onehot assignment to define k counts and H.

If a mixed material touches a deep endpoint row, its unique selecting owner in case k=1 would be within distance one of it, and the local negative-principal test of Section 3 would rule that out inside the buffer. Hence any such mixed material has k=2. Both its selecting owners are rounded A low rows within distance one of the deep endpoint row. Their radius R+3 buffers lie inside that row's radius R+4 same-sign region, so BOTH lows are good. Each low row selects only one material. Consequently the total number of these mixed materials is at most rho N/2 and their entire owner-pair disagreement count (two per mixed material) is at most rho N. Also each deep endpoint B-type row has two distinct unselected k2 materials, yielding four distinct good lows by the same argument. Across distinct B-type rows the unselected k2 materials are distinct, since each k2 has exactly one unselected owner. Thus

    number of deep endpoint B-type rows <= rho N/4.             (5)

This argument counts actual rows and incidences, not a quotient and not disjoint neighborhoods between opposite signs. Any possible overlap of buffers with a BAD-edge neighborhood is already handled by the definition of depth. A good low need not itself be a deep endpoint core row; the local buffer condition, not its classification by T threshold, is what the packing requires.

At a deep endpoint row compare its actual bracket J to the rounded same-sign value J0 computed from the rounded owner sums. The individual q errors are at most 3 eps, hence |m-m0|<=3 eps and |lambda-lambda0|<=12 eps by (1), the row projections and |q|<=3. On |lambda|,|lambda0|<=6, |m|,|m0|<=3 this gives

    |J-J0| <= 15*12 eps + 2*6*3 eps =216 eps.

For a rounded positive corner of type A selecting k=3 or2 and unselected k=0, (1) gives respectively (lambda0,m0)=(3,0) or (2,-1/2), so J0=0 or 3/2. For B selecting k=3 with both unselected k=2 it gives (lambda0,m0)=(1,2), so J0=-6. Negating all local ports changes m's sign and preserves lambda and J, so these are the only rounded values needed at either endpoint. Summing over deep endpoint rows and using (5), their total bracket is bounded below by

    - (3/2)rho N - 216 eps N.                                  (6)

For deep interior rows mark P_conflict those with an eligible max or min extreme-port conflict, independent of tau. They satisfy J>=gamma/2, while all other deep interior rows satisfy J>=-beta by (4). The shallow rows contribute at worst -72 |U|. The exact global zero sum (2) therefore implies

    |P_conflict| <= (2/gamma) [
                  (beta+216 eps+(3/2)rho) N + 72|U| ].         (7)

Finally bound actual owner-pair disagreements C for the common-threshold local onehot choices. Edges incident shallow rows contribute at most 6|U|. All remaining edges with a deep endpoint row at an endpoint have their disagreement count bounded by the total mixed endpoint material charge rho N above. The remaining edges have both rows deep interior. If the two rows make the same max/min gate choice but disagree on the material's selection, the selecting row has an eligible extreme-port conflict (the other owner does not carry that rank), so charge the disagreement to an edge incident P_conflict, at most 6|P_conflict| total. If the rows make different gate choices, the probability of this event under the common threshold in an interval of length one is at most |T_r-T_s|<=zeta, since the edge is deep. This holds regardless of ranks. There are 3N owner pairs, so these contributions add at most 3 zeta N in expectation. Thus for some threshold in the finite set of invariant cells,

    C <= rho N + 6|P_conflict| + 3 zeta N + 6|U|
      <= N [451 rho + 64800 eps + 300 beta + 3 zeta]
         + 21606 |U|,                                        (8)

using gamma=1/25. Every term is charged to actual incidences. Double counts, if any, only overestimate the cost.

## 5. Choice of constants and conclusion

It remains to choose constants without a hidden dependence of the endpoint tree radius on the shrinking interior margin. The uniform eligible-extreme gamma=1/25 was the necessary ingredient. Fix any delta in (0,1] (for larger delta there are no nonempty parity-gap instances). First choose an integer R large enough that, for s=floor(floor((R-1)/2)/2),

    451/(4*2^s-3) <= delta/8.

Set g0=2R+4 so that g>=g0 implies the tree condition. Choose positive eps small enough that

    eps <= min(1/200,2^(-R)/100,delta/(8*64800)),

and positive beta<=delta/(8*300). Set eta=eps^2. Then use Section 2's compactness with this fixed eta,beta and gamma (the endpoints no longer affect gamma), choose a positive zeta satisfying its separation and

    zeta <= min(eta/(R+4),eta/2,delta/24).

These choices give the first four terms in brackets in (8) together at most delta/2. If |U|/N<=delta/(2*21606), it follows C<=delta N. The targeted owner-majority decoder from the previous theorem then gives a legal word D<=2C/3<=2delta N/3<delta N, contradicting a fixed-gap NO. In particular define

    kappa = delta/(4*21606*K_R)>0.

If B_count<=kappa N, its shallow neighborhood has |U|<=2 B_count K_R<=delta N/(2*21606), giving the contradiction. This proves the claimed necessary density of real invariant jumps. The constants are conservative; their significance is that they are independent of N for a fixed gap, not that they make practical numerical thresholds.

For a supplied stationary local-minimum system with these few jumps, the same common-threshold sweep as the earlier circle rounding realizes the bound (8) and outputs its verified legal word. The hypotheses concern the actual Riemannian first and second variation, not a black-box stationary output without verified local-minimum signs. The proof works with conditions stronger than necessary (full PSD principal tests and the specific local tree directions suffice), but it does not certify arbitrary numerical convergence or an unverified Hessian.

This theorem does not rule out stationary configurations or local minima with many spatial invariant jumps. Nor does it say how to move away from those local minima, find a near-exact configuration in polynomial/QP time, or ensure that an optimizer ever reaches a favorable coherent invariant regime. It does isolate a precise genuinely nonuniform landscape mechanism that a more general algorithm would have to handle. The positive fixed-gap NO implication is a method boundary for the continuous circle objective, not a complexity lower bound. No information from an actual raw inventory is used.
