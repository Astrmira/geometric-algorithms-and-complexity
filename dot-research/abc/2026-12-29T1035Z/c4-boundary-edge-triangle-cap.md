# Boundary-edge collision clusters: the only full-dimensional first-scale hull is a three-label inward triangle

This extends the preceding interior collision geometry to a center on an edge of the *exterior limiting convex hull*. It does not concern a center at an extreme vertex of that hull, or an exterior hull that is itself a segment.

Keep the uniformly positive definite bounded metric family and collapsing cluster from `c4-interior-cluster-triangle.md`, but assume its limiting center c is in the relative interior of an edge of the convex hull of the other limiting centers, and that this exterior hull is two-dimensional. Make a fixed affine change and translation so the edge line is y=0, c=(0,0), all outside centers have y>=0, two outside centers are on the negative and positive x-axis respectively, and at least one outside center has positive y. Uniform metric eigenvalue bounds persist under this fixed map.

**Claim.** If the first-scale cluster hull is full-dimensional, it must consist of exactly three actual physical labels. Their leading triangle has one horizontal bottom edge and one inward (higher-y) apex. Moreover every external direction of positive limiting y strictly faces both nonhorizontal triangle edges. There are no more leading vertices or nested duplicate labels. The proof is purely local geometry for any number of uniformly elliptic empty-ellipse metrics.

## 1. Which empty-ellipse gradients can diverge?

For an ellipse through an inner site p and an outside site r, use the previous notation n=2Q(p−z) and nu=−n/||n||. The earlier argument still yields ||n||>=l||r−p|| away from zero, a limiting outward cluster support direction nu, and weak visibility nu dot d>=0 for d=r_limit−c.

If ||n|| is unbounded along a subsequence, apply the empty-site inequalities at all external sites and divide by ||n||. Since their displacements and quadratic terms stay bounded,

    nu dot (s_limit−c) <= 0    for every outside limiting center s_limit.

The two opposite horizontal outside displacements force nu_x=0; an outside center with positive y forces nu_y<=0. Since nu is unit, it must be (0,-1), the outside-facing normal of the exterior hull edge. This can be a support normal of the leading cluster hull only at a lowest-y leading location.

It follows that every inner label not at a lowest-y leading location has its ellipse gradients bounded for all outside endpoint choices (if not, an unbounded subsequence would violate the support condition). Also, for an outside endpoint of positive limiting y, the gradient is bounded irrespective of the inner label: the normalized equality at that endpoint would otherwise give nu dot d=0, which is impossible for nu=(0,-1), d_y>0. The bounds can depend on the chosen sequence and label, which suffices here.

Whenever the gradient is bounded, the previous strict-direction argument applies: uniform ellipticity gives nu dot d>0 in the limit. Thus the strict visibility data are:

* every non-bottom leading location has strict visibility for both opposite horizontal exterior directions, as well as all other exterior sites;
* every leading location, including a bottom one, has strict visibility toward every exterior direction with positive y;
* bottom leading locations retain weak visibility toward the two horizontal boundary directions.

## 2. Exactly two bottom vertices and one inward apex

As before, any leading location strictly inside the full-dimensional leading hull is impossible because it admits no unit support normal. A non-bottom location in the relative interior of a boundary edge has only one support-normal ray, and cannot have strict positive dot product with both opposite horizontal exterior directions. A bottom nonvertex location is inside the horizontal bottom edge and its sole support-normal ray is (0,-1), which cannot have strict visibility toward any positive-y exterior direction. Hence all distinct leading locations are true vertices.

At a non-bottom vertex, its pointed normal cone contains one vector with positive x and one with negative x (strict visibility to the two horizontal exterior directions). A positive convex combination is a nonzero vertical vector with the vertical ray strictly inside the cone. That vertical vector cannot point downward, since the vertex is not on the lowest-y supporting face. So the upward ray is strictly inside this vertex's normal cone. A polygon's upward support ray lies inside at most one vertex normal cone: strict interior is equivalent to that vertex being the unique support point of the maximum-y objective. Consequently there is at most one non-bottom vertex.

The lowest-y face of a polygon supplies at most two vertices. Full dimension requires at least three vertices in total. The only possible hull therefore has exactly two bottom vertices (a horizontal bottom edge) and one higher vertex (the unique inward apex).

For any outside direction d with positive y, the bottom horizontal edge's outward normal (0,-1) has a strictly negative dot product with d. At either bottom endpoint its other incident outward edge normal must have a strictly positive dot product with d, otherwise the entire vertex normal cone has nonpositive dot product, contrary to strict visibility. Thus both side-edge normals strictly face every such direction. This is a genuine restriction of the leading cap geometry; for example after the fixed affine shear making any such d vertical, the apex's x-coordinate lies strictly between the x coordinates of the two bottom endpoints.

## 3. Repeated leading labels are impossible

Let two labels at the same leading vertex have a nonzero smaller-scale unit separation limit v. The smaller-scale mutual emptiness argument of `c4-interior-cluster-no-nested-split.md` works also with weak visibility: for each outside endpoint one gets two normals in the same vertex's pointed cone N, opposite weak signs against v, and weakly nonnegative dot products with d. A convex combination produces a nonzero vector in N intersect v^perp with nonnegative dot product with d. Nonzeroness even in the weak case follows because the cone is pointed; two unit vectors inside it cannot cancel with nonnegative coefficients. If that outside endpoint has strict visibility, the combination has strictly positive dot product with d.

The intersection of the pointed cone with the perpendicular line is at most a single ray, so the same ray must work for all outside directions. At the apex, both opposite horizontal exterior directions have strict visibility. No ray can have strictly positive dot product with both; contradiction. At a bottom vertex, the two opposite horizontal outside displacements at least have weak visibility; any ray satisfying both is vertical. A positive-y outside direction then has strict visibility, forcing this ray to point upward. But an upward support normal is impossible at a bottom vertex of a hull with a higher apex. Contradiction.

Thus each of the three leading vertices has exactly one physical label. There can be no additional labels with the same leading position even at arbitrarily small nested scales.

This proves the boundary-edge full-dimensional cap theorem. For the seven-site critical ratio it eliminates all larger full-dimensional clusters of this type, but unlike the previous interior theorem it does not yet eliminate the three-label inward cap itself, its collinear counterpart, clusters at exterior hull vertices, or configurations whose limiting exterior centers are collinear. It is not a new global numerical lower bound.
