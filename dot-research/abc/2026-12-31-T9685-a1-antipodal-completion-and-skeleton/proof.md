# Convexification risk is equatorial for two antipodal guards; exact planar completion bound

## Problem and scope
Use true external λ-sink in the double-inverted variables: each specified target w requires greater-ball coverage of its open ball B(w,k||w||), where k=λ⁻¹∈(0,1), δ=1−k². The original finite stock W contains two antipodal equal-length guards g_±=±D e (unit e,D>0), and assume these two chosen neighbors alone already cover all its target small balls. A *completion* replaces only the target list by all nonzero w∈K=conv({0}∪W), while still requiring chosen neighbors to belong to the original finite W. This is distinct from adding interior target sites as selectable new neighbors and from the original finite-stock task.

We prove:
1. If the original finite stock is covered by just one guard, its convex completion is also covered by that one guard (any ambient dimension).
2. For two such equal antipodal guards, every bad query of a completion target that is not covered by the two guards has radial direction in an equatorial angular band
       |(x/||x||)·e| ≤ (2+√2)√δ .
3. In the plane, the completion requires at most six original neighbors; this bound is exact for every k≥4/5 (λ∈(1,5/4]) over the stated family. This planar result is about convexification with original candidates, not the already-solved unconstrained finite external degree.

## One selected ball: convexification is harmless
If every small ball B(w_i,k||w_i||) is contained in a fixed convex open ball G, then for any convex combination w=Σ a_i w_i, a_i≥0, Σa_i=1, the ball B(w,k||w||) lies in the Minkowski convex combination of the individual balls, whose radius is kΣ a_i||w_i||≥k||w||. The latter is contained in G by convexity. Including zero as a center is harmless (its small ball empty; the origin is on the big ball boundary but every nontrivial weighted convex combination with an open part is still inside). Equivalently the exact containment condition ||w−g||+k||w||≤||g|| defines a convex set containing 0. Thus no new requirement is created by the convex hull with one guard.

## Two antipodal guards: containment clusters
The two original large open balls B(±De,D) have disjoint interiors because their center distance is 2D and they touch only on their common excluded boundary origin. Each nonzero target small ball is connected, so if covered by their union it must lie entirely in one of them. Consequently split W=W_+∪W_−, with W_± contained in the corresponding convex Cartesian oval
    A_±={w: ||w∓De||+k||w||≤D}.
Both are convex and contain 0. Every nonzero w in A_+ has ||w||≤2D/(1+k)≤2D (triangle inequality), and exact squared containment gives
    2D e·w ≥ δ||w||²+2kD||w||,
so its radial unit direction has dot≥k with e, strictly positive. The reflected claim holds in A_−. Thus K_±=conv W_± are separated by the equatorial hyperplane, and their nonzero point directions lie in the corresponding cones of half-angle arccos k. The cones are convex. They include the guards and subsets of the A_±. Since the guards' midpoint is 0, K=conv(W_+∪W_−).

## Equatorial localization
Suppose a nonzero inverted query x is in a completion target small ball B(v,k||v||) but not covered by the two original guard balls. It is not bad for any target in A_+∪A_− by containment. Write v as a convex mixture of one w_+∈K_+ and one w_-∈K_−. Such a mixture exists by convexity; because v is not in either A, it uses strict mixture weight and both endpoints nonzero (if an endpoint were zero then v∈A of the other by convexity).
For f_x(w)=δ||w||²−2x·w+||x||², the actual bad condition is f_x(v)<0 while f_x(w_±)≥0. Let d=w_+−w_-, nonzero. Along w_-+t d, the convex quadratic has strictly negative derivative at t=0 and strictly positive derivative at t=1: it takes a negative interior value while both ends are nonnegative. Therefore
    δ w_-·d < x·d < δ w_+·d,
so |x·d_hat|≤δ max(||w_±||)≤2δD for d_hat=d/||d||.
As w_+ and −w_- lie in the cone around e of half-angle arccos k, so does their sum d. Hence ||d_hat−e||≤√(2(1−k))≤√(2δ).
If ||x||≥D√δ, divide the preceding projection bound:
    |(x/||x||)·e| ≤ 2√δ+√(2δ).
If ||x||<D√δ, the two guard sink constraints themselves give 2D|x·e|≤||x||², whence |(x/||x||)·e|≤√δ/2. This proves the band bound with no approximation or regularity assumption. It identifies where new convexification failures can occur; it is not by itself a sharp higher-dimensional count of additional neighbors.

## Plane completion upper six
In dimension two, if K is one-dimensional the result is trivial: the two guard clusters and segments from them to zero fill the line interval and cover every associated small ball. Otherwise K is a convex polygon. Every true hull vertex belongs to exactly one strict halfplane e·w>0 or e·w<0, as shown above. A boundary edge with both endpoints in the same cluster is contained in that convex A_±; every target along it is already covered by that guard. A mixed edge, with endpoints in opposite clusters, crosses the equatorial line in its relative interior. The line passes through the interior of K (guards on both sides, and K full-dimensional), so its intersection with polygon boundary consists of exactly two points. Thus at most two distinct mixed edges exist. Select both endpoints of each, adding at most four original W sites.

For any target w on a mixed edge with endpoints a,b, if x is actually bad at w then 2x·w>||x||² (indeed the bad condition has the additional positive δ||w||²). Since w is a convex combination of a,b, at least one of their large-ball strict improvement inequalities holds at x. Thus the selected endpoints cover all targets on the mixed edges. Every nonzero target in K is on an inward radial segment from a boundary point p, with w=t p, 0<t≤1. The small ball B(w,k||w||)=t B(p,k||p||). The union of selected origin-tangent open large balls is inward radially closed for positive scaling factors ≤1, by the inequality ||x||²<2x·s. Therefore coverage of all boundary targets implies coverage of every target in K. This proves ≤2+4=6 original neighbors, even if the origin happens to lie on a boundary radial face.

## Sharp six, although the original finite optimum is two
In the plane take X={+1,−1} in the horizontal line, B=2/δ,D=3B. The four endpoint sites a_σ^ζ=(σ,ζ B), σ,ζ∈{−1,+1}, and two guards g±=(0,±D) are exactly the same-hull family previously proved to have original finite optimum two. Guards remain mandatory for the completion.

Assume k≥4/5. Put t=7/4 and y=t²/(6B). For each endpoint a_σ^ζ choose completion target v=(σ,0) (a midpoint already in K), and inverted query x=(σ t,ζ y). It is a real bad query:
    ||x−v||²=(t−1)²+y²<k².
Indeed B≥50/9, so y≤441/4800 and the left side ≤(3/4)²+(441/4800)²<16/25≤k². Neither guard improves because their best value of 2x·g is 2D y=t²≤||x||²=t²+y². The same-sign endpoint gives 2x·a=2t+t²/3>t²+y². The other endpoint with matching horizontal sign gives 2t−t²/3≤t² (t>3/2), and those with opposite horizontal sign give negative values (−2t±t²/3). Therefore this real completion bad query accepts exactly a_σ^ζ among all original candidates. All four endpoints are independently indispensable for completion. Together with the guards it requires six, matching the upper.

## Suggestion for higher dimensions (open)
For d≥3 the same-hull family gives completion cost at least 2+Pack_{S^{d−2}}(α), although original finite optimum two. The equatorial band theorem explains a geometric codimension-one effect but does not yet convert it into a matching upper count: actual private target directions and spherical midpoints need not lie in the band of query directions. A natural conjecture is that for fixed d, among stocks covered by equal antipodal guards, the worst completion degree from original W grows Θ_d(α^{−(d−2)}) as α→0, with the plane result its exact bounded base. Proving this requires additional collective geometry of the mixed-face interface; the band lemma alone is insufficient. This is independent of global P and cannot be used to infer an unconditional collective degree bound.
