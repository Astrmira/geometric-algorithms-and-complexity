# A3: normal-antipode criterion and full two-row hull closure on constant-width curves

## Statement and relation to earlier result

Let Γ be a C² regular strictly convex closed planar curve (the boundary of a compact convex body with no boundary segment). Use arc length s, length L, counterclockwise tangent T(s), inward normal N(s), and nonnegative curvature k(s). Let F(p) be the unique *other* intersection of the inward normal ray from p with Γ, and ℓ(p)=||F(p)−p||>0. For any finite distinct stock on Γ the hull cycle means its cyclic boundary edges, and strict-navigation rows and H^j are those of main paper/geometric-transversals/chapters/19-plane-caps.tex.

The following conditions are equivalent:
(a) The hull cycle strictly navigates every finite stock (n≥3) on Γ.
(b) ℓ(p)k(p)≥1 for all p, and F is not constant on any nonempty open arc.
(c) F is an orientation-preserving homeomorphism of Γ.

Whenever these conditions hold, serving the two immediate neighbor rows at each source suffices to serve all its rows, even if neither helper is a hull neighbor; ordinary unit-edge undirected covering LP, unrestricted integer, and plane integer prices equal n−1 if a specified Euclidean MST navigates, n otherwise.

Every C² regular strictly convex constant-width curve satisfies the criterion. On each such curve, at most one hull side has a common strict closer site, so H²=P_nav on every finite stock, including all distance ties and arbitrary signed edge prices. More generally the normal-antipode map F is an involution if and only if the smooth strictly convex curve has constant width. This last statement characterizes the stronger geometrical mechanism, not a converse for H²=P_nav.

The earlier independent A3-ellipse-sharp-hull-cycle.md proves the sharp ellipse aspect threshold and H⁴=P_nav up to that threshold. The present proof gives a curvature-level criterion for arbitrary Γ, then full two-row closure on a separate broad noncircular family. It does not claim H²=P_nav for every curve obeying (b).

## 1. Differentiating the normal-antipode map

The inward normal ray enters the body's interior immediately. Convexity gives one other boundary intersection t=F(p), distinct from p. At t the point p lies strictly in the inward open support halfplane, because Γ is strictly convex. Thus
(p−t)·N(t)>0, whence N(p)·N(t)<0 and also T(p)·T(t)<0.
In arc-length coordinates choose the continuous lift φ(s) with s<φ(s)<s+L and p(φ(s))=F(p(s)). It is C¹: the normal-line intersection equation det(p(u)−p(s), N(s))=0 has nonzero partial derivative in u at u=φ(s), namely T(φ(s))·T(s)<0; apply the implicit function theorem, and uniqueness joins the local maps. Its lift satisfies φ(s+L)=φ(s)+L.

Differentiate t(s)=p(s)+ℓ(s)N(s), using N'=−kT:
φ'(s) T(φ(s))=(1−ℓ(s)k(s))T(s)+ℓ'(s)N(s).
Dot with T(s). The denominator T(φ(s))·T(s) is strictly negative, so
sign φ'(s)=sign(ℓ(s)k(s)−1).
Consequently ℓk≥1 everywhere exactly when the lift is nondecreasing. Adding the absence of constant intervals makes it strictly increasing; the periodic degree-one lift is then an orientation-preserving circle homeomorphism. Conversely an orientation-preserving homeomorphism has strictly increasing lift and hence φ'≥0 wherever differentiable, with no constant interval. This proves (b)↔(c).

## 2. Distance functions and exact iff

For fixed target t, let f_t(s)=||p(s)−t||². A non-target stationary point p must have t=F(p): orthogonality to T says the distinct target lies on its normal, and strict convexity places t on the inward ray. At such a point
f_t''(s)=2[1−ℓ(p)k(p)].
Under (c), each target has precisely one non-target stationary point, since F is bijective. It must be the unique global maximum (there is a maximum away from t, where the minimum f_t=0 occurs). There are no other stationary points. Thus f_t is strictly increasing from t to that maximum along either arc and strictly decreasing on return along the other. A stock source s always has an immediate cyclic neighbor strictly closer to target t by following the return arc from s to t. This proves (c)⇒(a), including nondegenerate equality points where ℓk=1 in (b).

Conversely if ℓk<1 at p, choose t=F(p). The displayed second derivative is positive; two sufficiently near neighbors of p, one on each side, have strictly greater f_t than p. The four sites consisting of p, those two neighbors, and t give failure of the hull-cycle row p→t. If ℓk≥1 everywhere but F is constant on an open arc with common value t, every point on that arc is a non-target stationary point of f_t, so f_t is constant along it. Choose three distinct sites in the arc plus t (which cannot lie in the arc because F(p)≠p); the middle arc site has both neighboring distances equal, not strictly improving. Again four sites suffice. Thus (a)⇒(b).

The no-constant-arc condition cannot be omitted, even for a C² regular strictly convex curve with the claimed global nonstrict inequality; section 5 constructs one explicitly. For a real analytic regular strictly convex curve, constancy of F on an arc would make f_t constant on an open arc and hence everywhere by the identity theorem, contradicting t∈Γ and f_t(t)=0. Thus for such analytic curves ℓk≥1 alone suffices. The C² criterion allows isolated or other noninterval equality sets.

## 3. Neighbor rows and unit-price consequences

Under the criterion, F(s) is the target for which s is uniquely farthest. Every helper h≠s therefore serves F(s). Its true target set on Γ is the intersection of Γ with
2(h−s)·(t−s)>||h−s||².
For a strictly convex closed curve this is a connected open arc excluding s, and it contains F(s). Unroll Γ after s into a linear order. Any helper serving the first stock target covers the interval between that target and F(s); similarly a helper serving the last covers its intervening interval. The two intervals together cover every stock target. This proves the two-neighbor-row sufficiency.

The ordinary unit-cost LP conclusion follows from the independently general metric disjoint-row argument of main 19-plane-caps.tex: n−1 Kruskal merge rows are disjoint in physical pairs, and if a chosen MST misses a row s→t the rooted orientation of those merge rows yields n disjoint rows including the missed row. If the MST navigates, it is plane in Euclidean straight-line geometry and attains n−1; if not, the hull cycle attains n. Thus both integer prices and the LP relaxation agree. The n=1,2 base cases are immediate. This concerns unit-edge costs, not Euclidean length sums or general signed-cost LP integrality.

## 4. Constant width: exact H²=P_nav

Use the outward normal angle θ∈R/(2πZ). On a regular C² strictly convex curve this angle is a continuous strictly increasing parametrization around Γ: a constant tangent angle on an interval would give a boundary segment. Write n(θ)=(cos θ,sin θ), t(θ)=(-sin θ,cos θ), and h(θ) for the support function. Strict convexity ensures a unique continuous support point p(θ), and h is differentiable with h'(θ)=p(θ)·t(θ), by squeezing the difference quotient of the two active support values. Hence p=h n+h' t.

The width function w(θ)=h(θ)+h(θ+π) is constant exactly for a constant-width curve. For opposite support points,
p(θ)−p(θ+π)=w(θ)n(θ)+w'(θ)t(θ).
For constant width, the chord goes along the outward normal with length w, so F(p(θ))=p(θ+π). This is an orientation-preserving homeomorphism and the criterion applies. Indeed, since F is a C¹ involution, its derivative in arc length is everywhere strictly positive (differentiate F²=id); the sign identity from section 1 then even gives ℓ k>1 everywhere. When parametrized smoothly by normals, curvature radius satisfies R(θ)+R(θ+π)=w, giving the same strict inequality.

Conversely if F²=id, the paired chord is normal at both endpoints and the normals point opposite by the strict support inequality in section 1. Thus F pairs opposite support points and the displayed chord formula forces w'=0. This proves the stated equivalence between involution and constant width.

For the price polytope, call a hull side uv bad if a third stock site w is strictly closer to both u and v than ||u−v||. If any bad side exists choose one of minimum Euclidean length L0, and choose its witness w. The complementary arc of uv splits at w into two arms v→w (forward) and u→w (backward). All their points are at distance <L0 from their respective anchors v and u, and each arm has *normal-angle* length <π: from its anchor, the witness precedes the later other end of uv, yet has strictly smaller distance, so by strict unimodality it must precede the unique maximum at the opposite normal angle π.

For any other side xy on such an arm, x,y in anchor-outward order, the oriented normal-angle distance from y back to the anchor is <π. Distances from y are strictly increasing over this whole backward angular interval. Therefore ||x−y||≤||anchor−y||<L0. Any other bad side lies wholly on one arm, since w is an actual stock vertex, and would violate minimality of L0. Thus at most one bad side exists.

If uv is not bad, the two indirect responder sets at source u toward v and at source v toward u are disjoint prefix/suffix sets of stock vertices on the complementary arc (connectedness of strict distance sublevel arcs from section 2). Any two indirect replies would properly cross. Hence every plane graph serving both reciprocal rows contains uv. Each x∈H² thus has x_uv=1 for every nonbad side. In the single convex decomposition witnessing the two rows of the possibly remaining bad side, all positive-weight constituents contain all the nonbad sides. Their two neighbor rows at every site are served and by section 3 they all navigate. Therefore H²=P_nav. If zero bad sides, any row decomposition suffices. This proves the assertion at incidence-vector level with ties and arbitrary signed prices. The n=1,2 cases are trivial.

## 5. Sharp C² equality-platform counterexample

We construct a regular strictly convex closed C² curve on which ℓk≥1 holds everywhere but F is constant on a tiny arc. This distinguishes the two necessary conditions, not just a local equality.

Measure signed normal angle φ from the top direction. The baseline disk of radius 1/2 centered at c=(0,1/2) has support h0=(1+cos φ)/2. Put Δ=(1−cos φ)/2. Let δ1=1/10, δ0=δ1 exp(−100), and define an even C² cutoff χ(φ) by
* χ=1 when |φ|≤δ0;
* χ=0 when |φ|≥δ1;
* χ=1−10t³+15t⁴−6t⁵ with t=ln(|φ|/δ0)/100 in the transition.
Extend across the full normal circle. Its first two derivatives match zero at both transition ends. Set h=h0+χΔ.

We verify that h is the support function of a C² regular strictly convex curve. Put R=h+h''. On the unmodified region R=1/2; on the top plateau R=1. In the positive transition with r=φ∈(δ0,δ1), elementary differentiation gives
R=1/2+χ/2+(χ_t'/100)(2Δ'/r−Δ/r²)+(χ_t''/10000)(Δ/r²).
The formula is symmetric for negative φ, using r=|φ|. For 0<r≤1/10, we have 0≤Δ≤r²/4 and 599r/600≤sin r≤r by the elementary sine bound. Therefore
0<2Δ'/r−Δ/r²≤1,
0≤Δ/r²≤1/4.
Also −2≤χ_t'≤0, |χ_t''|≤15, and χ_t''≤0 when t≤1/2. These follow from χ_t'=-30t²(1−t)² and χ_t''=-60t(1−t)(1−2t). Thus R≥1/2−2/100−15/40000>0 everywhere. The support curve p=h n+h' t_θ has p'(θ)=R t_θ, and for any fixed α its projection onto n(α) has derivative R sin(α−θ), attaining its unique maximum h(α) at θ=α. Hence p is the boundary with support h, strictly convex with positive curvature k=1/R. Reparametrized by arc length it is C² regular since R is positive continuous and the tangent angle has a C¹ arc-length inverse. Because h≥h0, the baseline disk is contained in the body.

We show ℓ≥R globally. On unmodified normal angles, p is the original disk support point and its inward normal crosses that entire disk diameter, so ℓ≥1>R. In the transition, express p−c in its normal and tangential components (1/2+χΔ, χ'Δ+χΔ'). The absolute tangential component A satisfies |A|≤Δ': from χ'≤0 and 0≤χ≤1 its upper bound is Δ'; its lower bound is −2Δ/(100r)≥−r/200≥−Δ', using the same sine bound. The inward normal line therefore intersects the old disk; since |A|≤Δ'=sin r/2, its farthest intersection is at inward length
at least 1/2+χΔ+sqrt(1/4−A²)≥1/2+χΔ+(cos r)/2=1−(1−χ)Δ.
The full body contains that disk, giving this lower bound on ℓ.

For the first half t≤1/2 of the transition, both derivative contributions in R are nonpositive, so
ℓ−R≥(1−χ)(1/2−Δ)≥0.
For the second half, 1−χ≥1/2 and R≤1/2+χ/2+15/40000. Consequently
ℓ−R≥(1/2)(1/2−1/400)−15/40000>0.
On the top plateau h=1, p=n(θ), and the unmodified bottom support point is t=(0,0). Its inward normal line hits t as the unique other boundary point, so ℓ=R=1. This finishes the verified global inequality ℓk≥1.

Nevertheless all points of the top plateau are on the unit circle centered at t; F is exactly constant there. Select three different points on that plateau (middle source plus its two cyclic neighbors) and t. The middle has no strictly improving neighbor toward t. For an explicit rational four-point stock, take q=10^60 and unit normals
(−2q/(q²+1),(q²−1)/(q²+1)), (0,1), (2q/(q²+1),(q²−1)/(q²+1)).
Their angular offsets 2 arctan(1/q) are strictly below δ0 because e<3 and 3^100<10^50. All three distances to t equal 1. This is an actual strictly convex four-site obstruction on the constructed smooth curve, with no corners or hidden sites.

## 6. Independent exact controls

A3-constant-width-normal-antipode-replay.js evaluates seven noncircular constant-width support functions using nonzero odd harmonics of degrees 3,5,7 (including mixed phases). If Σ |e_m|(m²−1)<1, h=1+Σ e_m cos(mθ) or sine terms has R=h+h''>0 and width 2. The support point h n+h' t_θ is rational for a rational unit normal; the replay uses exact homogeneous coordinates and BigInt distance comparisons. These genuine noncircular curves differ from the ellipse family.

A3-constant-width-normal-antipode-data.json records 224 actual finite stocks on seven curves, 2,395 sites and exact width identities, 4,790 positive-curvature checks, 2,395 antipodal radius sums, 27,592 true ordered-row and normal unique-maximum checks, 10,813 neighbor-helper pairs and 127,526 true target comparisons, 3,565 forced-side crossing checks, bad-side histogram [146,78] (0 or 1). The replay also verifies the exact rational plateau stock, strict convexity and unit squared distances, and the rational signs of the uniform R and ℓ−R estimates in section 5. The cutoff proof supplies the full real-curve inequality; finite controls are independent coordinate checks.
