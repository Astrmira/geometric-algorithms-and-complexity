# Arbitrarily many components with just three new labels

**Theorem.** For every integer k>=2 there is a fixed rational general-position planar embedding of at most 2k+26 old labels and a realizable uniform order type on those old labels and exactly THREE new labels, with the following properties. Every one-new restriction is a nonempty convex space; every two-new restriction is nonempty and contractible; but the full relative realization space has at least k connected components. All new points are inside the fixed old convex hull. In particular there is no bound depending only on the number of new labels (even when it equals three) on the number of components of the full relative realization space, despite uniform two-anchor compression and two-label contractibility.

The previous 27+3 and replicated examples had two components per three new labels. The present statement has unbounded component count with *three* new labels, with only one growing bank of old cell facets. It is not a theorem about the arbitrary simplicial complex representability question or an Erdős–Szekeres counterexample.

## 1. Three anchors give a strictly convex nonconvex-side boundary

Use three fixed rational anchors
    p0=(10^10,-9999999990),
    p1=(7999999994,-9999999970),
    p2=(728891/2000,-84099/200).
Let the first new point be free z=(u,v), and the latter two initially on central lines
    x1(t)=(10,-10)+t(0,1),
    x2(t)=(26,-30)+t(-4/5,2).
Write B_i,E_i for these bases and directions, N_i for their right-angle rotations, and allow later small transverse displacements. Define the following rational projection maps wherever denominators are nonzero:
    f0(z)=-det(z-p0,B1-p0)/det(z-p0,E1),
    g2(z)=-det(B2-p2,z-p2)/det(E2,z-p2),
    f1(t)=((1-40e)t+400e)/(1-e t), e=10^(-10).
The exact determinant identities respectively express collinearity of
    (p0,z,x1(f0(z))),
    (p2,x2(g2(z)),z),
    (p1,x1(t),x2(f1(t))).
The first two follow from solving a linear determinant in the scalar parameter; for the third, direct rational substitution at 0,1/2,1 verifies the degree-two numerator identity after clearing the linear denominator, hence proves it everywhere with nonzero denominator.

Take q1=x1(1/2), q2=x2(f1(1/2)), and q0 the intersection of the distinct fixed lines p0 q1 and p2 q2. Their coordinates are given exactly in results.json. They are rational and q0 is approximately (0.5000953085,-0.00009531752). The three old anchors are in general position; no old-pair line contains any q_i; the new triple q0,q1,q2 is noncollinear. Among old-anchor/new-pair triples exactly the three displayed intended collinearities occur at this limiting configuration. All these properties are checked with exact rationals, not an approximate diagram.

Let F(z)=g2(z)-f1(f0(z)). At q0, F=0, denominators are nonzero, and f1 is strictly increasing near the relevant parameters. Write f0=a/b and g2=c/d, where a,b,c,d are the specified affine linear determinants. Then
    F=[c(b-e a)-d((1-40e)a+400e b)]/[d(b-e a)]
with quadratic numerator G and locally nonzero denominator H. The verifier checks the exact signs
    F_v(q0)=G_v(q0)/H(q0)<0,
    g'(u*)=-G_u/G_v,
    g''(u*)=-(G_uu+2G_uv g'+G_vv(g')²)/G_v>0,
where q0=(u*,v*). The numeric curvature display is about 0.07597453; the exact rational value is recorded. These expressions are exact because G is a polynomial of degree at most two. One may recover its derivatives via symmetric central finite differences. By the implicit function theorem, in a sufficiently small open rectangle around q0 the boundary F=0 is a smooth graph v=g(u), with g strictly convex and F strictly decreasing in v. In that rectangle F>0 is precisely the side v<g(u).

Choose the three triple-sign prescriptions (one distinguished anchor per new pair) that, for x1,x2 on their central lines and all three sites sufficiently close to q0,q1,q2, are equivalent to
    t1>f0(z),  t2>f1(t1),  t2<g2(z).
This follows by factoring each oriented determinant as its nonzero local linear coefficient times the scalar difference. These same sign prescriptions are possible for every z strictly below the graph and sufficiently near q0: when F(z)>0, choose t1 strictly between f0(z) and f1^{-1}(g2(z)), then t2 strictly between f1(t1) and g2(z). These scalars tend to 1/2 and f1(1/2) respectively as z tends to q0, and can all be rational for rational z. Conversely their *weak* forms on the lines imply F(z)>=0, using monotonicity of f1.

## 2. Arbitrary many separated states with convex guards only

Fix k>=2. For arbitrarily small rational r>0, select k increasing rational nodes u_1,...,u_k in [u*-r,u*+r] with equal spacing. At each node choose rational v_j<g(u_j) arbitrarily close to g(u_j). By strict convexity, for the exact graph samples, the consecutive secant slopes are strictly increasing, every secant line through consecutive samples lies strictly below all other samples, and at the midpoint between its two nodes the secant value is strictly above g. These are finitely many strict inequalities. Therefore the rational approximations can be chosen close enough that all these properties still hold for z_j=(u_j,v_j). Move each consecutive secant line downward by a sufficiently small strictly positive rational amount. All k rational points are now strictly above every one of these k-1 lines, but at each midpoint m_j=(u_j+u_(j+1))/2 the corresponding lowered line height ℓ_j(m_j) still exceeds g(m_j). Choose approximation errors and shifts o(r²) for fixed k as r tends to zero (and small enough for the strict finite tests); the guard lines then tend to the tangent at q0.

Add two linear u-bound guards, just outside the extreme nodes, and one upper guard of slope 1, with all nodes strictly below it (e.g. v=v*+(u-u*)+C r with a fixed sufficiently large C). They restrict z to a compact shrinking neighborhood where all the properties of Section 1 hold, and all k states are strictly between the bounds. Their three limiting lines are respectively the vertical through q0 (two bounds with the same limit) and the slope-1 line through q0; the latter two directions differ from the tangent as checked in the verifier.

For each z_j choose rational t1_j,t2_j on the central lines satisfying the three strict inequalities of Section 1. All such selected site tuples converge to the same q0,q1,q2 as r tends to zero. Bound each t_i between two rational constants slightly outside its attained finite min/max, in a small interval shrinking to its limiting parameter, i=1,2. Also bound each transverse parameter s_i by |s_i|<w for positive rational w to be chosen, writing x_i(t_i,s_i)=B_i+t_i E_i+s_i N_i. This uses two guard lines per t bound and two per transverse bounds, four lines per site. The exhibited states all have s_i=0.

For every separating midpoint m_j there is no simultaneous realization of the three distinguished signs with z=(m_j,v) in the guarded region, if w is sufficiently small. To prove this rigorously, fix r and the sampled lines. At a midpoint the lower guard requires v>ℓ_j(m_j)>g(m_j), and the upper guard bounds v. Even replacing these by weak inequalities leaves a compact interval entirely on the side F<0, with a strictly negative upper bound for F by continuity and strict monotonicity in v. Suppose arbitrarily thin strips nevertheless admitted a realization with that midpoint. Taking a sequence w→0, compactness of the closed t bounds and z interval gives a subsequence converging to central-line sites. The three strict signs pass to their weak determinant inequalities. By the weak implication in Section 1, F>=0 at that limit, contradicting the uniform strictly negative bound. Since there are only k-1 midpoints, one common sufficiently small rational width w>0 excludes them all. As r shrinks we can also ensure w→0.

These midpoint exclusions were proved using only the three anchor signs and the specified linear guards. Additional old-pair constraints can never invalidate the exclusions; our next step is to realize all guards by genuine old pairs without losing any of the k exhibited states or introducing differing order types.

## 3. Genuine old-pair placement lemma

We give the placement argument, because arbitrary guard inequalities without actual old labels would not prove the theorem.

The limiting three new sites q0,q1,q2 have seven distinct limiting guard lines:
- tangent, vertical and slope-1 at q0;
- the central and transverse lines through q1;
- the central and transverse lines through q2.
The exact base verifier checks that each contains only its intended q among the three, contains none of the distinguished anchors, and the directions within each site are distinct. Thus distinct families have distinct limiting lines. The finite guards in each family tend to one of these lines; each is distinct within its family (strictly increasing lowered secant slopes, the two distinct parallel bounds, or the single upper bound). Every exhibited state lies on the intended strict side of each guard for its designated site, and lies on a common strict side for each undesignated site for all sufficiently small r, since that site is not on the limiting line.

If desired, add three auxiliary fixed old rational anchors forming a strict enclosing triangle of all q_i. We do so in the general proof. Choose their positions generically inside the open condition of strict enclosure. They avoid all seven limiting guard lines, all limiting new-pair lines, all collinearities of any two old anchors and a q_i, and all old triples. Existence follows by excluding finitely many nonidentically zero determinant equations on an open set of triangle choices (for an edge of the enclosing triangle, the condition of avoiding q is already strict). Let P consist of the initial three anchors and these optional three. No old pair line in P contains any q_i, and among old/new/new triples only the three specified anchor incidences remain zero at the limit.

For each limiting guard line L_h choose a remote point R_h on it, distinct from its intended site, avoiding every other limiting guard line, and satisfying:
   R_h lies on no line through two q_i and no line through an old P point and a q_i;
   for distinct h,j, the line R_h R_j contains no q_i.
This is possible successively: each listed forbidden line is distinct from L_h (it cannot coincide, since L_h contains only one q and no old anchor; a previously chosen R_j is not on L_h). Each therefore excludes at most one point. Choose also a transverse reference line M_h through R_h, not parallel to L_h and containing none of the q_i. These choices can be real; actual points below will be rational.

For all sufficiently small r every actual guard line in family h is close to L_h. Choose a rational transverse line M'_h arbitrarily close to M_h (within an arbitrarily small prescribed neighborhood), intersecting every actual line in that family at a distinct point. This is possible because the family is finite and its lines are distinct: avoid parallelism and the finitely many pair intersections. The intersections are rational and approach R_h as r→0. For each actual guard line choose two distinct rational old points on it in a sufficiently short open segment about its intersection with M'_h.

Check all types of determinants involving at least one of these new old points. For a pair of endpoints on the same actual guard line, every exhibited new state is on the common prescribed strict side (and undesignated sites are away from the limiting line). For two endpoints on distinct lines of the same family, initially take their distinct representative intersections on M'_h: their joint line avoids all exhibited new sites, with the same strict side across all states, since the limiting M_h contains no q_i. As the intersections are distinct for fixed r, continuity permits short enough segments around each intersection to preserve all these finite nonzero signs, even if the separations tend to zero as r tends to zero. For endpoints from distinct families, their limiting line R_h R_j contains no q_i, giving the same common strict signs for sufficiently small r. For one fixed old P point and one new old endpoint, its limiting line also avoids q_i by choice of R_h. All original P-pair/new signs were already stable by choice of P. These prove *all* old-old-new row signs constant across the k states, not just the guard signs.

For old-new-new triples with a guard endpoint, the limiting representative point avoids all q_i q_j lines, so these signs also are strict and stable. For old P point/new-new triples, all nonzero limit signs are stable and the three zero-limit anchor signs agree by the construction in Section 1. All-new triple has fixed nonzero limit sign. Finally we can choose the rational old endpoints in their sufficiently short segments to ensure old general position. Indeed each new endpoint is a variable along its designated guard line with a nonempty open interval. For any old triple the determinant is not identically zero on the product of the relevant intervals: for two endpoints on one line there cannot be a third variable forced to that same line (exactly two designated endpoints per line), and no fixed old P point belongs to that line for sufficiently small r. If on three distinct lines, the determinant cannot vanish identically, since fixing two points and varying the third would force the former two to lie on the third line for every choice, contradicting distinctness. With one variable and two fixed old points, the guard line cannot equal that old-pair line (its limit through q contains no P point). With two variables and one fixed old, the same variation argument applies, including the case of one shared guard line. Fixed old triples were already nonzero. Thus finitely many proper polynomial zero loci can all be avoided, while preserving every strict sign above. Distinct labels can likewise be ensured (or follow from strict triple signs). Rational choices are dense in these open parameter intervals.

This proves existence of a genuine fixed rational GP old stock with exactly two guard endpoints for every guard, and all k fully specified states having the same complete strict order type. The total old count is at most
    6+2[(k-1)+2+1+4+4]=2k+26.
The fixed enclosure ensures all new labels inside the old hull and each pair's old-side mask has both sides. The limiting argument is finite for each fixed k, then r sufficiently small, and for each r the strip width sufficiently small, then guard endpoints chosen sufficiently close to their representative intersections. No uniform lower bound on allowed geometric precision is claimed or needed.

## 4. Topology conclusion

Fix the old stock just constructed, and define the target T as the complete order type of any one of the exhibited states. Every state realizes T with those fixed old coordinates. Any realization of T satisfies all the guard inequalities because their old-pair/new-one orientations are prescribed, and all three distinguished anchor signs. Hence the first new site's u coordinate cannot equal any m_j, by Section 2: this is a true impossibility even off the central lines. Yet each of the k intervals separated by these values contains one exhibited state. The continuous first-site u coordinate separates the full realization space into at least k connected components. Each one-new restriction is convex. Each two-new restriction is nonempty, and its old mask has both sides because an exhibited new point is strictly inside the fixed enclosure, so the prior two-new contractibility theorem applies. This completes the arbitrary-k theorem.

## 5. Exact actual controls

Two independent rational stocks with five and nine states are included, using only 33 and 41 old points respectively (the additional fixed enclosure points were unnecessary; every state new point is verified inside an actual old triangle). The standard-library verifier checks every orientation determinant in all states using exact homogeneous integer signs; confirms all real guard lines, state inclusion, full old/new/new anchor signs, and the old triangle witnesses. It proves the four/eight forbidden midpoint sections directly by rational polynomial Bernstein coefficients, rather than relying on the discovery search or compactness.

For completeness, the exact finite check's off-line thresholds follow from determinant expansion. At a fixed midpoint and v varying from the specific lower guard to the upper guard, let eta0 be the strip width times the maximum absolute transverse coefficient for the first anchor divided by the minimum absolute scalar coefficient (both computed at interval ends, as they are affine in v). Define eta2 similarly for the third anchor. For the second anchor use the corresponding two transverse linear coefficients on the bounded t intervals plus their bilinear cross term as in the previous 27+3 proof, divided by the minimum absolute scalar coefficient. These are rigorous bounds:
    t1>f0(z)-eta0,
    t2>f1(t1)-eta1,
    t2<g2(z)+eta2.
The exact coefficients' signs match the prescribed target signs. The relevant f1 arguments lie in [-2,2], which avoids its pole and on which f1 is strictly increasing. The inequalities therefore require
    g2(z)+eta1+eta2-f1(f0(z)-eta0)>0.
After multiplying by the verified constant-sign denominator, the expression in v is a polynomial of degree at most two. Its three degree-two Bernstein coefficients over the entire guarded midpoint interval are obtained exactly from the two endpoint values and midpoint value. Every coefficient after normalization by the denominator sign is strictly negative, excluding that entire section. This covers actual alternate off-line positions, not only the finite exhibited states.

The general proof allows arbitrarily large k. The explicit stocks are independent finite controls of its geometric mechanism, not a numerical extrapolation. All one/two-new spaces in the controls satisfy the same prior convexity/contractibility because their fixed old triangle witnesses are strict.
