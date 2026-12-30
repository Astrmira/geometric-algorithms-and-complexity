# Radius-independent two-sided spherical traces and Möbius orbit exclusion

This is an addition to the concentric-two-shell single-sided ratio package. It proves an exact two-sided catalogue law for any finite angular data, any radius ratio, any trace cardinality, and any Euclidean dimension. It also gives an inversion reduction for arbitrary two strictly nonintersecting spheres in R³. It does not prove unrestricted H(16,3), nor claim that every angular 8+8 stock has a safe five.

## 1. Two-sided trace law

Let distinct unit direction labels X_i and Y_j define actual points a X_i and Y_j at concentric radii a in (0,1), one. A two-sided spherical trace is a strict trace of either the inside or the outside of an ordinary sphere; strict affine halfspace traces may also be used since on any finite stock they are limits of both signs of quadratic coefficient with all strict margins retained. Trivial empty/full traces are always feasible. For selected index sets I,J, consider this condition:

    exists a direction u such that u·X_i > u·X_l for every i∈I,l∉I,
    and u·Y_j > u·Y_m for every j∈J,m∉J.                       (D)

Then a two-sided trace exists if and only if (D), independently of the radius ratio a. Empty selections or full layers impose no inequalities on that layer.

Necessity: a generalized sphere/plane score can be written u·p−gamma ||p||²+b. Its quadratic term is constant on each layer, so selected labels strictly outrank excluded labels in the layer.

Sufficiency: choose u satisfying (D). Pick independent layer thresholds theta_A and theta_B in the respective projection gaps (unbounded above/below if a layer is empty/full). Solve for b,gamma using

    gamma a²−b = a theta_A,      gamma−b = theta_B,

which has a unique solution since 1−a²>0. The resulting score at each actual point has exactly the prescribed strict signs. If gamma>0, rescale to the inside of a ball by completing the square; for gamma<0, rescale to the outside of a ball. The relevant squared radius must be positive for a nontrivial trace, since the inside side contains at least one point with strict positive power. If gamma=0, perturb gamma slightly with either sign (hold u,b fixed); finitely many strict inequalities persist. Thus at least one of the two genuine ball directions realizes the trace at any a. This is an exact angular-only catalogue, not an asymptotic approximation at either radius endpoint.

The strict single-sided ratio law is different: the union of at most two endpoint intervals in the previous packet applies to each *ordinary inside* trace; the outside trace may fill its missing gap. For omission safety, avoiding every two-sided k-trace is a stronger condition than ordinary-ball safety, and is independent of a. All group-size or angular direction degeneracies are allowed in the theorem. If one wants only ordinary traces, the extra orientation restriction (which side of each sphere does not contain the projective pole) cannot be dropped.

## 2. Möbius invariance and reduction of two disjoint support spheres

For inversion with center o and unit radius, put q=(p−o)/||p−o||². Substituting p=o+q/||q||² into a generalized sphere score f(p)=A||p||²+B·p+C and multiplying by the positive factor ||q||² gives

    (A||o||²+B·o+C)||q||² + (2Ao+B)·q + A.

Thus every strict generalized sphere or plane trace maps to another such trace, with the same label signs, at every finite point different from the inversion pole. The map is invertible there, and strict planes may be approximated in both signs by balls/exteriors as above. Consequently the *two-sided* trace catalogue and every two-sided safe mask are invariant under inversion and similarities (hence under compositions of these Möbius operations) whenever no relevant finite labeled point maps to infinity. This includes inversions that swap which traces are ordinary inside or ordinary outside; the one-sided catalogue need not be invariant.

For two distinct strictly nonintersecting spheres with radii r,R>0 and centers 0,d e (e a unit direction, d>0), the unit inversion with pole t e sends their centers to

    −t e/(t²−r²),    (d−t)e/((d−t)²−R²).

These coincide precisely when

    d t² + (R²−r²−d²)t + d r² = 0.

The discriminant is (d²−(r+R)²)(d²−(r−R)²)>0, both for exterior-disjoint spheres d>r+R and strictly nested spheres d<|r−R|. Neither root lies on either sphere: substituting t=±r or d−t=±R would give an excluded tangency relation. Thus at either root both image spheres have finite positive radii r/|t²−r²| and R/|(d−t)²−R²|, a common center, and distinct radii. Distinctness follows also by invertibility of sphere sets. If d=0 the original spheres are already concentric. A similarity rescales the larger image radius to one. Specifically r=R=1,d=5/2 admits t=1/2, giving common center (2/3)e and radii 4/3 and 1/3; this is a literal rational separated-sphere example checked below.

Therefore any finite stock on a pair of strictly nonintersecting spherical supports has a two-sided trace hypergraph exactly equivalent to a common-direction two-layer ordering hypergraph (D) of unit directions. Its ordinary-ball trace hypergraph is a subhypergraph of that catalogue. For any angular stock for which (D) admits a safe omitted set, the same labels are ordinary-safe for *every* concentric radius ratio and every finite Möbius image. This reduction covers nested and exterior-disjoint sphere supports, not intersecting/tangent supports or arbitrary configurations. It is not a full angular 8+8 exclusion.

## 3. Independent actual-sphere replay

The angular input is the same balanced rational 8+8 stock as in the preceding single-sided ratio packet; its direction-only pair and triple catalogue was obtained by exact three-dimensional common-direction cones. Each layer has 18 pair edges, independence number two, and exact hull support controls. Condition (D) gives 153 triple masks and exactly 241 safe five-masks.

Independently, from the actual integer-scaled physical 3D coordinates at each of 91 ratios (all 45 single-sided candidate walls and 46 open interval representatives), enumerate all affine-independent 4-point sphere supports. This is complete for strict inside and outside traces because the four-dimensional score parameter chambers have pointed closures and contain vertices with four independent active support normals. At each support, noncontact positive powers are the forced interior labels and negative powers the forced exterior labels. For each side separately, complete a triple by selecting contact labels; with four independent contacts every sign subset is locally feasible, while larger contact sets are tested by strict affine split on the actual contact coordinates, exactly as justified in the preceding packet. All determinants and power comparisons are integer; at larger contacts every tested subset uses exact extreme rays of a pointed three-dimensional cone. This reconstruction never invokes the angular common-direction criterion or the ratio law when enumerating physical spheres. It compares every union mask to (D), not only cardinalities.

At all 91 ratios the inside/outside union was the identical 153-label-triple catalogue. Next at a=2/5 invert the actual stock at five distinct rational poles: (0,0,0), (2,-1,3), (1/7,-2/9,1/13), (2/3,1/4,-1/5), (-7/6,1/8,3/5). All image points are finite and distinct, and direct actual sphere support enumeration again produces exactly those same 153 triple masks. Inside trace counts vary among 140,147,148,146,134 and outside counts 71,67,52,55,65 respectively; their overlap is permitted and union remains constant.

Combined physical checks of all 96 stocks: 174,675 independent support quadruples, 45 rank-deficient quadruples, 161,427 distinct support spheres, 2,582,832 integer power comparisons, 40,514 / 22,033 relevant four-contact inside/outside supports, 97 / 95 relevant larger-contact supports, and 5,432 / 5,320 actual affine contact splits. The literal equal-separated-spheres inversion center/radius identity is also checked by rational arithmetic. The independent replay is node replay.js; all exact masks and per-stock counts are checked against expected.json. The 241 safe five-masks concern this fixed angular stock and its Möbius/radius orbit, whereas the two-sided angular reduction itself is general for the nonintersecting two-sphere support class.
