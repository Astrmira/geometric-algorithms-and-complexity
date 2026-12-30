# A3: a sharp eccentricity threshold for navigable ellipse boundaries, and four-row plane hull closure

## Results and scope

Let E be the Euclidean ellipse p(θ)=(a cos θ,b sin θ), a≥b>0, let κ=(a/b)^2, and let P be an arbitrary finite stock of distinct sites on E. The strict-navigation row s→t is served by an undirected purchased edge sh with ||h−t||<||s−t||. All physical pairs are available; a plane graph forbids proper straight-line crossings. Distances may tie. Hull sides are consecutive in cyclic order. For the convex hulls H^j and P_nav of plane edge-incidence vectors, use exactly the definitions in main's paper/geometric-transversals/chapters/19-plane-caps.tex (Circle and tree tests).

1. The boundary cycle strictly navigates every distinct finite stock (n≥3) iff a/b≤√2. Equality is included. Above √2 there are exact four-point failures.
2. Throughout a/b≤√2, selecting responders for the two immediate neighbor rows at every source suffices for all rows, even when neither selected responder is a hull neighbor.
3. Throughout 1≤a/b≤√2, at most TWO hull sides uv have a common strict closer site w, meaning ||u−w||,||v−w||<||u−v||. Consequently H^4=P_nav on every such stock, with arbitrary signed edge prices allowed. n=1 or 2 are trivial base cases. The bound of two exceptional sides is sharp for every noncircular ellipse, even arbitrarily close to the circle and after small generic tie-removing perturbations along that ellipse.
4. The ordinary undirected covering LP, unrestricted integer unit-edge price, and plane integer unit-edge price coincide; their value is n−1 if a chosen Euclidean MST navigates, n otherwise (n≥3). This applies throughout that aspect range, not merely to circular stocks.

This extends the circle result in the main chapter. On the circle itself the stronger H²=P_nav is already known. The present argument does NOT establish that H⁴ is the least sufficient level for noncircular ellipses, or any statement about all convex stocks / above-threshold LP integrality / general signed-cost approximability. The sharp eccentricity threshold is for the boundary cycle universally, not a general price transition.

## 1. Exact distance unimodality

Fix a target t∈E. Differentiate F_t(θ)=||p(θ)−t||². At any non-target stationary point p=p(θ), t must lie on the normal line through p. Put
A=cos²θ/a²+sin²θ/b², B=cos²θ/a⁴+sin²θ/b⁴, N=(cos θ/a,sin θ/b).
The other normal-line intersection is t=p−λN where λ=2A/B, obtained by substituting into the ellipse equation. Since ||p'||²=a²b² A and N·p''=−1,
F_t''(θ)=2A(a²b²−2/B).
Moreover a²b² B=cos²θ/κ+κ sin²θ≤κ.

If κ<2 every non-target stationary point is a strict local maximum. At κ=2 the only possible zero second derivatives are the two minor-axis tips p=(0,±b), and the target is the opposite tip. For example t=(0,b) gives F_t(θ)=4b²−b²(1+sin θ)², with unique strict maximum at (0,−b); the other sign is symmetric. Thus any non-target stationary point is a strict local maximum. The analytic distance function is nonconstant, has at least one maximum, and cannot have two different maxima because an intervening open arc avoiding t would have an interior minimum. There are no other stationary points. Hence F_t is strictly increasing from t to the unique maximum along one arc and strictly decreasing on the other, and is strictly increasing in either direction from t until the corresponding first maximum.

Every stock vertex has one of its immediate cyclic neighbors strictly closer to any given different target (follow the monotone return arc toward the target). Thus the hull cycle navigates. This works including distance ties elsewhere.

For κ>2 use normalized b=1, target t=(0,1), source s=(0,−1). The two neighbors
u=(a·2h/(1+h²),−(1−h²)/(1+h²)), v=(-a·2h/(1+h²),−(1−h²)/(1+h²))
are strictly farther from t than s when 0<h²<κ−2: their squared distances are 4(κh²+1)/(1+h²)²>4. These four distinct sites form a strictly convex quadrilateral in which s has precisely neighbors u,v and its boundary-cycle row toward t fails. This proves sharpness.

## 2. Only the two neighbor rows are needed

Fix a source s. Let t_* be the other intersection of its normal line with E. From section 1, s is the unique farthest point from t_*; consequently every possible helper h≠s is strictly closer to t_*.

For any helper h, its served targets on E are the intersection of E with the open halfplane
2(h−s)·(t−s)>||h−s||².
This is a connected open arc excluding s and containing t_*. Unroll E counterclockwise after s to a linear order. All these served arcs are intervals in that order with common t_*. Let q_1,q_2 be the first and last other stock targets. A helper serving q_1 covers the interval between q_1 and t_*; a helper serving q_2 covers the interval between q_2 and t_*. Their union contains all stock targets, whether t_* lies between q_1,q_2 or outside that finite range. Thus satisfying both immediate neighbor rows at s suffices. This proof uses actual halfplane service, not a threshold approximation.

## 3. Angle estimates

### 3.1 Uniform angular reach of monotone distance

The normal antipode relation on the preimage unit circle has the form
v=u−2(u·Mu)Mu/||Mu||²,    M=diag(1/a²,1/b²),
where u is the preimage of a source point and v that of its other normal-line intersection (scales of M cancel). If χ is the ordinary angle between the unit vector u and Mu, then the smaller angular separation between u and v is π−2χ. Indeed v is the reflection of u across the line perpendicular to Mu. With m_1=1/a²,m_2=1/b², u=(c,s),
tan χ=(m_2−m_1)|cs|/(m_1 c²+m_2 s²)≤(κ−1)/(2√κ)
by the elementary arithmetic-geometric mean inequality; at cs=0 the formula is zero. Therefore for any target and its unique farthest point, BOTH directed angular separations are at least
θ0=π−2 arctan((κ−1)/(2√κ)).
In particular distance from any target strictly increases along either angular direction for parameter displacements between 0 and θ0, including an endpoint maximum when equality occurs. If x,y lie in that order on an oriented subarc starting at u whose total span through y is ≤θ0, then
||x−y||≤||u−y||
by applying this monotonicity backwards from y. This comparison uses the ellipse distance, not merely parameter-space distance.

### 3.2 A common-closer witness requires a long vacant gap

For consecutive sites u,v, let g be their vacant oriented parameter arc (0<g<2π). Suppose w is another stock point with both distances to u and v strictly below ||u−v||. In the true ellipse triangle the angle at w is strictly greater than π/3. The corresponding unit-circle triangle has angle g/2 at the preimage of w by the inscribed-angle theorem, since w lies off the vacant open arc.

Put g0=4 arctan(1/(√3√κ)). We show g>g0. If g≤g0, normalize the two unit-circle chord vectors from w to unit length U,V. Their angle α=g/2 satisfies tan(α/2)≤1/(√3√κ). Let L=diag(a,b). Then
||LU−LV||/||LU+LV||≤√κ·||U−V||/||U+V||=√κ tan(α/2)≤1/√3.
The true transformed angle β is acute because the numerator is smaller than the denominator. For acute β, the ratio ||LU−t LV||/||LU+t LV|| over t>0 is minimized at t=||LU||/||LV|| with value tan(β/2), as follows by writing its square in terms of the cosine. Thus tan(β/2)≤1/√3, β≤π/3, contradiction. There are no boundary ties because the hypothesized witness is strictly closer in both distances.

The estimate is sharp locally: place the two sites at (±a sin(g/2), b cos(g/2)) and w=(0,−b), with the top vacant arc g≤π. The two equal distances to w are strictly shorter than the between-site chord iff 3κ(1−cos(g/2))>1+cos(g/2), equivalent to g>g0. The equality gives nonstrict distances and does not count.

Crucial joint estimate in the whole range κ≤2:
2θ0+g0>2π,
because arctan(1/(√3√κ))>arctan((κ−1)/(2√κ)), or 1/√3>(κ−1)/2.

## 4. At most two common-closer hull sides

Call a hull side bad if it has a common strict closer witness w as above. If there are no bad sides, done. Otherwise choose a bad side uv of minimum Euclidean length L among bad sides, and choose one witness w. The vacant parameter arc u→v has span g>g0. The complementary arc splits at the actual stock site w into two arms v→w and u→w (the latter in the reverse cyclic direction), of spans h,k with h+k=2π−g.

On the v→w arm every point is at distance <L from v. To prove it, unroll the forward angular order from v. The witness w appears strictly before the later point u, and F_v(w)<F_v(u)=L². By section 1, w must precede the unique maximum of F_v in this order; if it were at or after the maximum, the later u would have strictly smaller distance. All earlier arm points are therefore closer still, and h<2π−θ0 by the upper bound on that maximum's angular location. The same argument in the reverse order gives k<2π−θ0 and distance <L from u throughout the other arm. This also covers w itself.

Any other bad hull side belongs wholly to one arm (w is an actual site, so no side straddles it). Orient that arm from its anchor v or u, and let x,y be the ordered endpoints of the other side. If y is at angular offset ≤θ0, section 3.1 gives ||x−y||≤||anchor−y||<L, contradicting choice of L. Therefore y has offset >θ0. In addition this side's own angular span is >g0 by section 3.2.

Two other bad sides on the same arm would put the second terminal offset above θ0+g0, since their vacant open arcs are disjoint. But the entire arm span is <2π−θ0<θ0+g0. Two other bad sides on different arms would give h+k>2θ0, yet h+k=2π−g<2π−g0<2θ0. Both are impossible. Hence there is at most one further bad side besides uv. The proof does not assume unequal side lengths or distinct target distances.

## 5. Four-row plane hull closure

Let uv be a hull side with no common strictly closer site. Consider a plane graph that serves both ordered rows u→v and v→u without purchasing uv. In the cyclic order u,v,x_1,...,x_m, the alternatives that serve u→v form a prefix of the list x_1,...,x_m, since the distance sublevel set to v is a connected open interval after removing u and includes v. Alternatives to v→u form a suffix. The prefix and suffix are disjoint, or there is a common strict closer site. Each indirect alternative pair ux_i, vx_j therefore has i<j, and these two chords properly cross on a strict convex ellipse. This contradicts planarity. Thus in every vector x∈H² the coordinate of every nonbad side equals 1.

For x∈H⁴, take the single plane-graph convex decomposition witnessing all ordered neighbor rows of the bad hull sides at once. There are at most four rows by section 4. Each positive-weight constituent contains every nonbad hull side because their coordinates in x are 1. Hence every constituent serves both immediate neighbor rows at every site, and by section 2 it navigates globally. Thus x∈P_nav, while P_nav⊂H⁴ always. This argument is at the level of incidence vectors and hence handles all signed edge-price linear objectives without assumptions on costs. If there are zero bad sides, use the empty or any singleton row decomposition; if one, only two rows are needed.

The two-bad-side count cannot be improved to one for noncircles. In the unit-circle parameter model choose a unit vector p in quadrant II, so p_x<0<p_y, and choose B=R_ε p for a small positive counterclockwise rotation, with A=p,C=−p,D=−B. These four parameters occur in cyclic order A,B,C,D. Under the ellipse map L=diag(a,b) the squared distance ||L(B+p)||² has positive derivative at ε=0:
4 (Lp)·(LJp)=4(b²−a²)p_x p_y>0 for a>b,
where J is the counterclockwise quarter turn. Thus both BC and DA are strictly longer than AC, and AB=CD is arbitrarily short. A is a common closer witness for BC, and C for DA. All inequalities persist under small independent perturbations of the four parameters; the analytic pairwise squared-distance functions for distinct edges are not identically equal as functions of the independently chosen endpoint parameters, so one may remove all distance ties in the open neighborhood. This only shows that the "at most one exceptional side" argument of the circle theorem fails off a circle; it is NOT a proof that H²≠P_nav.

## 6. Unit-cost LP consequence

Main's paper/geometric-transversals/chapters/19-plane-caps.tex, Circle and tree tests, proves the following metric fact independently of circular geometry; the proof is recalled to specify the exact LP. Run Kruskal with a specified order of all edges to realize any chosen MST, prioritizing its edges at equal lengths. At each premerge, the row u→v along the selected edge has responders in v's premerge component (strictly closer than u), so its supporting physical edges cross exactly these components. Rows for different merges have disjoint physical edge sets. Therefore the standard unit-price covering LP on undirected physical pairs costs at least n−1.

If the chosen MST fails a row s→t, root the tree at s. For each merge take the parent→child row except at edges incident to s, where use child→s. The former can contain no edge incident to s: the responder lies on the child side of the selected tree edge, and the parent is not s. The latter can contain an edge incident to s only as the actual tree edge, which does not serve s→t. Thus the additional missed row s→t is disjoint from all n−1 merge rows. This forces LP≥n. A Euclidean MST is plane (including ties), by the standard exchange property for properly crossing straight edges. If the chosen MST navigates it attains n−1; otherwise the hull cycle from section 1 attains n. In either case the unrestricted integer and plane integer prices agree with the LP since the LP is a relaxation. No claim is made about the boundary-cycle total Euclidean length premium.

## 7. Independent replay

A3-ellipse-sharp-hull-cycle-replay.js uses rational homogeneous points on the original circle and exact BigInt squared distances under Q=diag(κ,1), equivalent to the actual ellipse L=diag(√κ,1). It includes κ=2 exactly, all near-circular perturbations and five above-threshold four-point obstructions; no angular floating approximations are used in any comparison.

A3-ellipse-sharp-hull-cycle-data.json records 295 distinct stocks (2,934 aggregate sites), 30,782 true ordered rows and responder interval checks, 30,782 normal-antipode unique farthest checks, 11,648 helper-pair choices with 123,754 true target checks, 4,162 indirect crossing controls, all 200 exact local angular threshold tests, seven genuine two-bad stocks including κ=1+10^-9, and five physical four-site obstruction certificates. The bad-side histogram is [200,88,7] for counts 0,1,2. The full proof above establishes universal results; finite replay is independent control, not a substitute for proof.
