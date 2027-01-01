# Planar common-metric pair windows: exact anchored polygon realization and full incidence universality

## 1. Definitions and results

A request {p,q} in a finite planar stock P is served by one symmetric positive definite matrix Q if a quadratic f(x)=x^TQx+a·x+b is zero precisely on p,q and is strictly positive on every other site. This is the strict empty ordinary ellipse pair model. Different requests may use different affine parts, but designated metrics are shared. Normalize tr Q=1 and write

    Q(X,Y) = (1/2) [[1+X, Y], [Y, 1-X]].

The SPD parameter domain is the open unit disk D={X²+Y²<1}, with the rank-one positive semidefinite matrices at its boundary.

**Window characterization.** For a pair in a planar stock in affine general position (no three collinear), its metric feasibility set is the intersection of D with finitely many strict affine halfplanes, all of which contain strictly the same boundary anchor A: the rank-one matrix whose kernel is the direction of the pair. Conversely, any finite intersection of D with strict affine halfplanes strictly containing a prescribed boundary anchor A is the metric feasibility set of one actual pair in a finite stock (the exact realization may have degeneracies).

**Simultaneous realization on a compact domain.** Fix a compact subset K of the SPD disk (not necessarily convex). Any finite family of such anchored polygonal windows, allowing a different anchor for each, is simultaneously realized on the same stock by pairwise disjoint requested pairs, with exact agreement of each window on K. This does not assert agreement outside K.

**Incidence universality.** For every finite binary matrix B of size m by r, with m,r>=1, and every K0>1, there is a single planar rational stock in affine general position, m distinct designated SPD matrices each of condition number less than K0, and r pairwise disjoint, exactly parallel requested edges, such that the i-th designated matrix serves the j-th pair iff B_ij=1. All positive incidences are strict actual ellipse traces avoiding every other site of the entire stock. All negative incidences have strict stable certificates, not merely endpoint ties. In particular both directions of the metric/pair incidence VC dimension are unbounded over finite planar stocks, even with arbitrarily small allowed metric contrast.

This is consistent with the sharp Helly number 3 for common-metric pair families: Helly concerns simultaneous feasibility by an arbitrary metric in the convex disk; incidence universality concerns prescribed finite metric banks.

## 2. Necessity of the anchored polygon structure

A translation, rotation and common scale put the pair at (-1,0),(1,0). After the endpoint equations the quadratic has the form

    f(x,y)=Q_11(x²-1)+2Q_12 xy+Q_22 y²+c y.           (1)

Write F_Q(x,y) for the first three terms. For each outsider u with y_u>0, (1) requires c> -F_Q(u)/y_u; for each outsider v with y_v<0 it requires c< -F_Q(v)/y_v. If there are both signs, such a c exists iff every lower bound is strictly less than every upper bound. If one side is empty, the one-sided family is always feasible. Since the stock is in affine general position no outsider has y=0.

For opposite-side outsiders u,v put

    alpha = -y_v/(y_u-y_v),  beta=y_u/(y_u-y_v).

These are positive, add to 1, and alpha*y_u+beta*y_v=0. The condition for the two corresponding bounds is exactly

    alpha F_Q(u)+beta F_Q(v)>0,

i.e. <D_uv,Q>>0 where

    D_uv=alpha u u^T+beta v v^T-e_1e_1^T.            (2)

At the rank-one anchor A=e_2e_2^T the value is alpha*y_u²+beta*y_v²>0. Thus all the necessary and sufficient strict halfplanes in the trace-one disk contain A strictly. With finitely many inequalities there is a relative disk neighborhood approaching A in the feasible set. Rotating the stock rotates the anchor to the PSD rank-one matrix perpendicular to the original pair. This proof gives the exact region, not just an outer approximation.

For a degenerate stock, a collinear outsider strictly inside the segment makes the region empty; collinear outsiders strictly outside the segment are automatically strict, since Q_11>0. This explains why the GP condition is included in the forward statement.

## 3. Realizing an arbitrary anchored intersection by symmetric guard pairs

Rotate the desired anchor to A=e_2e_2^T and put the request at ±e_1. Every affine halfplane in the trace-one space has the form <D,Q>>0 for a symmetric matrix D, since a constant is a multiple of tr Q. It contains A strictly iff D_22>0.

If D is positive semidefinite, the halfplane is redundant for SPD matrices (D is nonzero because D_22>0). Otherwise D_22>0 implies D is indefinite. Define

    c = D_12²/D_22 - D_11 > 0.

Then D+c e_1e_1^T has zero determinant, positive second diagonal and is rank-one positive semidefinite. Hence there is a real vector u with u_y !=0 such that

    u u^T = D/c + e_1e_1^T.

Insert the two symmetric guards u,-u. For any Q serving the request, averaging their two strict outsider values cancels the linear coefficient in (1), forcing

    u^TQ u - Q_11 = <D,Q>/c >0.               (3)

Conversely, if (3) holds, both guards are strictly outside using the centered quadratic f(z)=z^TQz-Q_11 (i.e. c=0 in (1); the positive scalar above is unrelated to that affine coefficient).

For every prescribed nonredundant halfplane insert its guard pair. The same centered quadratic works simultaneously for all guards whenever their inequalities are valid, so the intersection of all the halfplanes is exactly the request region. Conversely averaging each symmetric guard pair shows no other metric can serve. If some guard points duplicate, retain each distinct point once; duplication changes none of the inequalities. Guard y coordinates are nonzero, so none coincides with either requested endpoint.

The realization is finite and exact, but need not be in general position when many guards happen to align. General-position robust incidence will be obtained separately below, not by claiming that arbitrary exact halfplane arrangements survive a perturbation unchanged.

## 4. Multiple requests on one stock, uniformly over any compact SPD domain

For each target window, make its local stock as in Section 3, with the corresponding pair direction. The requested pair is ±a_j with ||a_j||=1; the guard points lie in a fixed finite ball. Translate gadget j by c_j=L*j*w for any fixed unit vector w and sufficiently large L. Since K is compact and consists of SPD trace-one matrices, there is mu>0 such that x^TQx>=mu||x||² for every Q in K.

For a local gadget served by some Q in K, the centered support is

    f_j(x)=(x-c_j)^TQ(x-c_j)-a_j^TQ a_j.

For every remote gadget site the squared distance to c_j grows uniformly without bound as L→infinity, while a_j^T Q a_j<=1. Thus one sufficiently large L makes every remote site strict for every Q in K and all j. This uniform separation needs no positive lower bound on the local guard margin. The local averaged guards still force the corresponding inequalities, because translating equally weighted antipodal pairs preserves their quadratic difference after affine cancellation. Hence all windows are realized exactly on K in one stock. The marked segments are spatially disjoint.

The restriction to compact K is important: a family approaching a singular metric may allow unbounded ellipsoid extents, and this argument does not assert simultaneous global window realization without it.

## 5. Incidence universality in an arbitrarily small neighborhood of I/2

Use the common anchor A=e_2e_2^T, corresponding to disk coordinates (-1,0). Choose a rational rho>0 sufficiently small that (1+rho)/(1-rho)<K0. Choose m distinct points z_i on the radius-rho circle, all with positive first coordinate (e.g. rational parametrization of a right-side arc).

For each i,

    z_i·z_i = rho²,
    z_i·z_k < rho² (k != i),
    z_i·(-1,0)<0<rho².

Choose a scalar h_i strictly between the largest of the values on all other designated points and the anchor, and rho². In particular the strict halfplane

    H_i = {z : z_i·z < h_i}

contains the anchor and every designated matrix point except z_i; the excluded z_i violates the inequality strictly. For each request column j of B, form the anchored window

    W_j = D ∩ intersection_{i: B_ij=0} H_i.

This window has exactly the desired binary incidence with the designated z_i. It is all D when the column is all ones. It remains an anchored window even when the column is all zeros. Each halfplane has a genuine indefinite normal by the strict violation at one SPD matrix and satisfaction at the boundary anchor.

Apply Section 4 with K equal to the finite designated bank (or any compact disk neighborhood including it). All pair base directions are horizontal, and their disjoint segments lie in separated gadgets. Every positive incidence is witnessed by centered true quadratics, with finitely many strict positive outsider gaps. Every negative incidence is certified by one symmetric guard pair u,-u with strict negative difference (3). No metric serving the requested pair could make both guards strict when their average is negative.

These finite incidences survive sufficiently small stock perturbations with the designated matrices kept fixed. For positives, correct the affine part continuously at the two perturbed endpoints, using the rank-two map of affine functions to the values at these distinct endpoints. All finite strict inequalities persist. For negatives, the four local sites ±e_1, ±u form a nondegenerate affine circuit, since u_y!=0. Their Radon equality has positive weights on the two requested endpoints and positive weights on the two guards. Perturbing the sites slightly preserves that partition and the continuous normalized circuit weights. The difference of weighted quadratic values at each fixed excluded metric remains strictly negative. Thus no affine part can simultaneously obey the endpoints and the two guards.

We can choose the perturbation rational, keep all requested segments exactly parallel, and achieve global affine general position. Indeed, within the restricted coordinate space where the two endpoints of each requested pair have the same y coordinate, let these per-pair heights vary independently, and let every other coordinate vary independently. Each individual three-site collinearity determinant is a nonzero polynomial on this restricted space: if two sites are the endpoints of the same pair, choose their distinct x values and the third height different; otherwise at least the relevant site heights vary independently, so the three can be made noncollinear. There is no triple of three endpoints of one pair. A finite union of zero sets of nonzero real polynomials has empty interior. Therefore every sufficiently small relative neighborhood has a dense open set of globally GP stocks. Rational coordinates are dense in this restricted space. Choose such a rational perturbation, retaining pairwise disjointness and all strict incidence signs. Distinct per-pair heights follow naturally from no three collinear.

This proves the full arbitrary finite matrix assertion even for parallel requests and contrast converging to 1. It uses no arbitrary metric selection algorithm, only explicit real and rational geometric realizations.

## 6. Both VC directions

For every m select m designated metrics and 2^m request columns listing every binary vector of length m. The incidence theorem realizes this entire matrix on one stock, so the set system on metrics with ranges given by actual pair feasibility windows shatters those m metrics.

Conversely, choose m marked requests and 2^m designated metrics whose rows enumerate all subsets of the requests. The set system on requested pairs with ranges given by the pairs served by a single actual metric shatters the m requests. These are the two dual VC viewpoints. No contradiction with bounded Helly number arises: Helly controls emptiness of an intersection of convex feasible windows, not the size of a finite pattern bank shattered by those windows. The number of stock sites grows with the desired incidence matrix; no unbounded VC for a single fixed finite stock is claimed.

## 7. Exact controls and replay

Four rational GP stocks are provided: full metric shatter banks on four and five metrics, a full dual shatter bank on five requested pairs, and an irregular 7-by-19 matrix. All marked pairs remain exactly horizontal and have distinct heights after rational perturbation. Every designated metric has exact disk radius rho=1/1000 and condition number 1001/999.

The independent checker uses the actual full stock, not the originally prescribed local halfplanes. For an arbitrary actual pair let m=(p+q)/2, u=(p-q)/2, Y=det(u,x-m) and F=(x-m)^TQ(x-m)-u^TQ u. Every quadratic satisfying the pair endpoint equations has form F+cY. The exact lower and upper affine-coefficient constraints provide both a necessary and sufficient decision. On every positive incidence the checker explicitly evaluates one such true support at all outsiders (strictly positive) and endpoints (exact zero). On every negative incidence it verifies strictly conflicting lower and upper constraints. It additionally checks all global affine GP triples by integer arithmetic, and each designated SPD matrix and exact condition radius by rational arithmetic.

The native generator uses mpmath only to approximate ideal guard coordinates before rounding and perturbing them. The complete checker uses only the Python standard library and exact fractions. Run `python3 check.py`. All matching decimal summaries are post hoc reports of exact rational tests. No literature-priority claim is made; the connection between anchored metric polygons and physical pair requests, and the explicit incidence universality, are proved here.
