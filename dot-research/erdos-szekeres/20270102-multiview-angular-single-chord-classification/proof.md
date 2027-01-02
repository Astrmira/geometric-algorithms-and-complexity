# Exact angular classification of observations permitting a single lower chord

This geometric theorem strengthens multi-observation-common-anchor-core.md. It concerns the single-lower-hull-chord part of a joint anchor-free core, and yields new obstruction families without an opposite pair of directions. Endpoint full-length cup witnesses remain an additional condition.

Consider a planar general-position stock with at least three points. Use orientation-preserving rotated observations

    X_alpha(p)=(cos alpha, sin alpha) dot p,
    Y_alpha(p)=(-sin alpha, cos alpha) dot p.

Directions are angles modulo 2pi. A direction is single-chord admissible when its projection extremes are unique, and every other label is strictly above the chord between those extremes in these coordinates. Where necessary actual stocks additionally avoid projection ties among interior labels; for triangles the only ties occur at the explicitly excluded boundary directions below.

## 1. Exact allowed interval for a convex hull edge

Let p->q be a counterclockwise oriented edge of the convex hull, with tangent angle phi. Let theta_p and theta_q belong to (0,pi) be the positive exterior turning angles at its adjacent endpoints. Choose continuous angle representatives near phi. Its exact single-chord admissible observation interval is

    phi+pi/2-theta_p < alpha < phi+theta_q-pi/2.           (1)

If the left bound is no smaller than the right, the interval is empty. The interval length when nonempty is theta_p+theta_q-pi, strictly less than pi.

To prove (1), rotate coordinates so the edge direction is phi=0. The two incident rays from p into its hull tangent cone have direction 0 and pi-theta_p. The linear functional X_alpha has unique minimum at p exactly when its dot product with both incident outgoing rays is strictly positive, since their positive cone contains all hull differences relative p. These conditions are alpha in (pi/2-theta_p,pi/2). Similarly the two rays from q have directions pi and theta_q; strict negativity on both gives unique maximum at q exactly on (-pi/2,theta_q-pi/2). Intersecting proves (1). The CCW oriented edge p->q has the hull strictly on its left side, which is exactly above the p,q chord when p is projected leftmost and q rightmost. Conversely if a lower hull consists of one chord with strict other-side labels, that chord is an edge of the convex hull with this CCW orientation and these unique extrema. Thus the union of (1) over CCW hull edges is exactly the allowed set.

This argument uses exterior angles of extreme hull vertices; interior labels do not affect them.

## 2. At most three interval components; the half-circle refinement

Write theta_i for all exterior angles, summing to 2pi. An edge interval is nonempty exactly when its two adjacent exterior angles sum to more than pi.

If the convex hull has at least four vertices, two disjoint eligible edges cannot exist: their four distinct endpoint angles would sum to more than 2pi. In a convex hull cycle of length at least four, three distinct pairwise intersecting edges cannot exist. (Three pairwise intersecting simple edges are either a star at one vertex or a triangle, neither of which is a subgraph of such a cycle.) Hence there are at most two eligible edges, and if both exist they are adjacent.

If just one exists its interval lies in an open semicircle by its strict length bound. If the two are p->q and q->r, write their tangent angles as phi and phi+theta_q. Their intervals are

    (phi+pi/2-theta_p, phi+theta_q-pi/2),
    (phi+pi/2,         phi+theta_q+theta_r-pi/2).

Their entire span including the intervening gap is theta_p+theta_q+theta_r-pi, strictly less than pi since the hull has at least one other positive turning angle. Thus all simultaneously admissible directions for a hull with >=4 vertices lie in one open semicircle.

If the hull is a triangle, its three edges are all eligible, because the remaining exterior angle is less than pi. Their open intervals have lengths pi-theta_other, equal to the three interior angles of the triangle, totaling pi. Hence for any hull there are at most three admissible intervals, and only the triangular hull can realize directions not lying in any open semicircle.

No allowed interval can contain a direction opposite to another allowed direction: the two observations would reverse the same two projection extremes and require all other points strictly above their chord in one orientation and strictly below it in the other.

## 3. Exact simultaneous-direction characterization for some hull

Let D be a nonempty finite set of distinct observation directions.

If D contains an opposite pair, no stock on at least three points can be single-chord admissible in every direction. Otherwise D and its antipodal set -D are disjoint. Mark D positive and -D negative in their circular order. Let r be the number of maximal contiguous positive runs in this circular labeled order (equally, the number of negative runs, or the number of components of the circle minus -D containing a positive point).

Then the following are equivalent:

    (i)  some actual stock has a single lower chord in every direction of D;
    (ii) some actual triangle has that property;
    (iii) r <= 3.

In fact r is always odd when there is no opposite pair.

**Oddness.** Antipodal rotation preserves cyclic order and exchanges the two colors. The 2r gaps at which the color changes are paired by this fixed-point-free half-turn. The induced cyclic permutation is the shift by r such gaps (its square is identity and it is nontrivial), so the induced shift by r runs exchanges the alternating colors. Thus r is odd.

**Necessity.** Each single-chord allowed interval for any given hull is disjoint from -D if all of D is allowed, by the opposite-direction obstruction. Consequently each interval covers at most one positive run. Section 2 gives at most three such intervals, so r<=3.

**Sufficiency when r=1.** All points of D lie along one contiguous arc without any intervening antipodal point. Its span is strictly less than pi: otherwise the antipode of its first point would occur inside that arc (at its end would be the excluded opposite-pair case). Choose an angle length strictly between this span and pi. A triangle can have an interior angle of exactly that chosen length, and the opposite edge interval (1) has that same length. Rotate the triangle so the interval strictly contains D.

**Sufficiency when r=3.** There are six color-transition gaps, paired under the antipodal map. Choose one boundary direction strictly in each of three consecutive such gaps and its opposite in the paired gap. In their circular order call the chosen boundary angles beta_1,...,beta_6 so that beta_(i+3)=beta_i+pi for i=1,2,3. They divide the circle into six open arcs alternately containing only positive or only negative labels, and containing all labels of the corresponding runs.

These six directions are the two orientations of three distinct normal lines. Select unit outward normals at beta_1,beta_3,beta_5. Their three successive cyclic gaps are each strictly less than pi: their skipped even directions lie before the relevant antipodes. Thus the three normals positively span the plane (the origin is in the interior of their convex hull). The intersection of the three closed halfplanes n_i dot x<=1 is a bounded triangle, with each constraint a true edge: the origin is strictly interior and boundedness follows from positive spanning, while the point n_i lies on that constraint and strictly inside the other two. Its three edge normal lines give exactly the six selected angles at which some x-projection pair ties.

On the six intervening open direction intervals, every projected triangle order is strict. When a boundary is crossed exactly one pair of vertex projections exchanges order (the endpoints of that edge). Thus the orientation of the increasing-x ordered triple flips. A triangle has a single lower chord exactly when that ordered triple is a cap, so its allowed gaps alternate. If the allowed gaps do not already contain D, rotate the entire triangle through 180 degrees: the projection order of its three labels reverses at every fixed alpha, which swaps cup/cap and therefore swaps the allowed gaps. One of the two choices has all of D in its allowed gaps. This construction gives a real triangle with distinct projections at every direction in D.

The oddness result exhausts r<=3 by the two cases above and proves the equivalence.

## 4. Consequences for joint anchor-free cores

The core theorem requires these single chords plus the actual endpoint full-length cup witnesses in every observation. Thus r>=4 (equivalently r>=5 by oddness) is a sufficient certificate of empty common core without needing any cap/cup rank analysis. Equivalently, remove the antipodes of all observation directions from the circle: if actual directions occupy at least four distinct remaining connected components, no nonempty common anchor-free core is possible.

For five equally spaced directions with spacing 2pi/5 there is no opposite pair. Their five antipodes interleave alternately with the five originals, hence r=5. The core must be empty. The same argument works for every odd equally spaced number m>=5. At most four directions without opposite pairs always have r<=3, so some actual triangle satisfies their lower-chord constraints: five is the least number of non-antipodal directions that can force emptiness solely through these single-chord geometric constraints. This does NOT say four directions can never force an empty jointly full-cup core; those endpoint cup conditions are additional.

If directions are not contained in any open semicircle, a jointly anchor-free nonempty stock must have a triangular global convex hull by section 2. The sufficiency construction of section 3 gives a triangle for the chord-only problem but does not establish the existence of actual lower-chord stocks with prescribed full cup witnesses at all its observation endpoints. That stronger realization question is separate.

No numerical enumeration, abstract orientation pattern, or angle approximation is used in these conclusions.
