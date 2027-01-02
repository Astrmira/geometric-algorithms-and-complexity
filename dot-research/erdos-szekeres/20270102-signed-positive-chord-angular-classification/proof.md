# Exact angular geometry of positive-slope lower chords

This extends multi-view-single-chord-direction-classification.md by imposing that the single lower chord itself have positive slope in each observation. That additional condition is necessary for a jointly anchor-free stock if **every** observation has ordinary full cup budget a_i>=2 and its own negative-only cup length bound one.

Write d=pi/2 (quarter-turn). Observation angles alpha use the same orientation-preserving coordinates as the earlier direction theorem.

## 1. From signed core to positive-slope lower chord

If a stock has a single lower chord between its x-extremes, its global minimum y is one of those extrema: any interior-in-x point is strictly above the endpoint chord. In a signed anchor-free observation the minimum y cannot be the right endpoint, because every ordinary cup ending there has negative final slope, so all its earlier slopes are also negative. The required full a_i-edge ending cup would violate the negative-only budget one. Hence the left endpoint is the simultaneous global minimum x and y, and the chord has positive slope. Conversely a single lower chord of positive slope ensures all other y coordinates exceed the left endpoint's y (interior points are above that increasing chord). This equivalence is only about the chord and extreme coordinates, not sufficiency of the cup witnesses.

The simultaneous-minimum condition immediately excludes any pair of allowed angles differing by d, 2d or 3d modulo 2pi. For example the two minima in the observation alpha+d correspond to the minimum old y and maximum old x, whereas in alpha they correspond to the same minimum old x and y. Those two distinct old extremes cannot coincide. The other quarter-turn cases are analogous. In particular the positive-chord allowed angular set and its three quarter-turn translates are pairwise disjoint.

## 2. Exact interval for one edge

Let p->q be a CCW hull edge of tangent angle phi. Let theta_p,theta_q in (0,pi) be its endpoints' exterior turning angles. The earlier ordinary single-chord interval was (phi+d-theta_p, phi+theta_q-d). In the chosen continuous representatives the chord has positive slope exactly when alpha<phi, because its x projection is positive and its oriented angle relative to x lies in (-d,d). Hence the signed interval for that edge is

    J(pq)=(phi+d-theta_p, min(phi,phi+theta_q-d)),

empty if its bounds reverse or coincide. It requires theta_p>d as well as being an ordinary eligible edge.

As proved previously, a hull with >=4 vertices has at most two ordinary eligible edges, and two such edges must be adjacent. The same holds for its nonempty J intervals.

## 3. Complete finite direction-set characterization

Let D be a nonempty finite set of directions. The following are equivalent:

1. Some actual stock on at least three points has a unique-extreme positive-slope single lower chord in each observation of D.
2. Some actual acute triangle has this property.
3. There exist a base angle beta and numbers 0<u<v<d such that, modulo 2pi, D is contained in the union of three open arcs

       beta+d+(0,u),
       beta+2d+(u,v),
       beta+3d+(v,d).                                      (A)

Equivalently choose a quarter-circle base beta and lift each direction to a quadrant index j and a residue in (0,d); no label lies in quadrant 0, and as residues increase the quadrant indices are nondecreasing in {1,2,3}, with possible missing classes. The two strict cut values are chosen in the gaps between these classes. This formulation applies with finite D and strictly distinct admissible observation projections.

**Sufficiency:** given (A), take the three directed edge tangent angles of an actual CCW triangle to be

    phi_1=beta, phi_2=beta+d+u, phi_3=beta+2d+v.

The successive angular gaps are d+u, d+v-u and 2d-v, all strictly between d and pi. Thus the three unit tangent vectors positively span the plane, and positive edge lengths can be chosen to sum to zero, producing a nondegenerate CCW triangle. For example positive spanning gives an origin-interior convex combination with all three weights positive. The resulting three-edge polygon is a genuine triangle, with all its exterior angles >d (an acute triangle). Its three J intervals from section 2 are exactly those in (A), proving 2 and 1. All projection extrema in these arcs are strict; for a triangle this excludes every projection tie.

**Necessity for a triangle:** an acute triangle has every exterior angle >d. Starting at any first edge angle beta, write its next two edge angles as beta+d+u and beta+2d+v with 0<u<v<d (the three exterior angles in (d,pi) are exactly the inequalities above). Its J intervals are precisely (A). If the triangle is not acute, exactly one exterior angle is <=d, and the other two are strictly >d (otherwise their total would be less than 2pi). Start numbering edges at the two consecutive vertices having exterior angles >d, with edge angles phi_1=beta, phi_2=beta+d+u0, phi_3=beta+2d+v0, where now 0<v0<=u0<d. These inequalities follow from the three turning angles respectively phi_2-phi_1 in (d,pi), phi_3-phi_2<=d, and beta+2pi-phi_3 in (d,pi). By section 2 its nonempty J intervals are

    beta+d+(0,v0),   beta+3d+(v0,d),

since the third edge starts at the small-angle vertex and its interval is empty. Finite D lies strictly within these two open intervals, so choose 0<u<v<d both in the small gap around v0 avoiding all observed residues. Then (A) contains D as well (the added quadrant-2 interval need not contain any actual observation).

**Necessity for a hull with at least four vertices:** if only one J is nonempty, use its edge angle beta=phi so it lies in the final quadrant-3 portion beta+3d+(pi-theta_p,d), with strictly positive left residue (since theta_p<pi). Choose 0<u<v<d before all the actual residues in that final quadrant to obtain (A). If two J intervals are nonempty they must be adjacent, on p->q and q->r. Set beta to the first edge's angle. As both edges start at exterior angles >d, the first J is

    beta+3d+(pi-theta_p,d)    modulo 2pi,

and the second is

    beta+d+(0,w),    w=min(theta_q-d,theta_q+theta_r-pi)>0.

Here w<pi-theta_p. Indeed if theta_r>=d, then theta_p+theta_q<2pi-d by the positive exterior angles at the other vertices (there are at least four vertices), giving theta_q-d<pi-theta_p. Otherwise theta_p+theta_q+theta_r<2pi gives theta_q+theta_r-pi<pi-theta_p. These two intervals thus occupy early residues of quadrant 1 and late residues of quadrant 3, with a strictly positive gap. Put two distinct cut values u<v in the gap to contain both J intervals within (A). No other signed edge interval is nonempty. This proves necessity in all cases.

The equivalent quadrant-order criterion uses a beta chosen away from the finite observed residues so all cuts are strict. It is stronger than merely excluding pairwise quarter-turn differences.

## 4. Measure consequence and signed joint cores

For every triangle, the union of its actual J intervals has angular length exactly d=pi/2: in the acute case the three lengths are u,v-u,d-v, and in the nonacute case the two lengths are v0,d-v0. For every hull with >=4 vertices the total length is strictly smaller: if one interval, its length is <=theta_p-d<d; if two, the above strict residue gap gives total w+d-(pi-theta_p)<d. This refines the disjoint-quarter-translate upper bound.

In a system of jointly a_i-anchor-free observations each having its own C-only cup budget one and a_i>=2, condition (A) is therefore necessary. In particular two perpendicular observations alone empty such a common core when the negative-only restriction is imposed in **both** views. The earlier perpendicular saturated-six example imposed that restriction in the original observation only, so there is no contradiction.

The theorem is exact for positive-slope single-chord geometry. The acute triangle realizes that necessary hull condition, not the simultaneous full-length endpoint cups under each additional negative-only restriction. Actual signed multiple-view full-cup realization for directions satisfying (A) is a different open question; the uniform-cup common-core constructions without signed restrictions do not settle it.