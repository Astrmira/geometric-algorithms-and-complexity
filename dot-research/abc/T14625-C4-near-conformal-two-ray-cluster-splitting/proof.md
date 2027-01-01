# Near-conformal multi-scale cluster splitting: exact two-ray Voronoi obstruction

This theorem addresses genuine degenerating stocks, one direction beyond the earlier nondegenerate complete-weak Delaunay rigidity. The limiting *distinct centers* remain in affine general position; individual centers may contain arbitrarily many converging sites. All metrics are assumed near one common SPD metric in the chosen normalized coordinates.

## 1. Setup

Let C={p_1,...,p_s} be a finite planar center stock of distinct points with no three collinear (s>=3). Consider a sequence of finite actual stocks P_l, each partitioned into clusters C_i(l) contained in neighborhoods of p_i shrinking to zero, each cluster nonempty. Their cardinalities need not be uniformly bounded. Suppose every pair of distinct actual sites in P_l can be served as an ordinary strict empty-ellipse pair by some metric of a bank whose members, after common positive normalization, all converge uniformly to the same SPD matrix Q_0. Apply the fixed invertible linear transformation associated with Q_0 so that the common limit is I (normalizing by trace two if desired). All conclusions are stated in these Euclidean center coordinates.

A center p can split if its cluster has at least two distinct sites along a subsequence. We give a necessary condition for such splitting, independent of the number of allowed metrics and of the number of sites inside each small cluster.

First, the weak Euclidean Delaunay graph on the distinct centers C must be complete. This follows by taking one representative per center and using the affine lower/upper coefficients for a pair, as in the earlier weak/near-conformal equivalence: transverse coordinates of all other center representatives stay nonzero because the limiting centers are in GP. For a non-hull pair, the finite lower and upper constraints pass to the limit; for a hull pair one side is empty and a weak empty circle is available directly. Thus every distinct center pair has a finite weak empty circle.

## 2. The intrinsic two-ray condition

Let V_p be the ordinary closed Euclidean Voronoi cell of a center p with respect to C. It contains p in its interior. For a unit direction v define the radial endpoint of the ray p+t v, t>=0, in V_p. This is either a unique finite boundary point c_v or the entire infinite ray. Define its associated neighbor set B_p(v):

* If the endpoint c_v is finite, B_p(v) consists of every q!=p with c_v in V_q. These sites are exactly all other sites on the empty circle centered at c_v through p.
* If the ray is infinite, B_p(v) consists of any q!=p with (q-p)·v=0. The recession condition gives (r-p)·v<=0 for all centers r. Hence this is a possible neighbor on the supporting line at infinity. There is at most one such q, by no three collinear.

**Two-ray splitting theorem.** Suppose p splits. For every limiting unit direction d of a difference between two actual sites in its cluster, choose either unit v perpendicular to d. Necessarily

    C\{p} ⊂ B_p(v) ∪ B_p(-v).                       (1)

In other words every weak center neighbor must fit into one of two radial Voronoi endpoints along opposite rays perpendicular to the split. When both endpoints are finite, all other centers must lie on two empty circles through p whose centers lie on opposite rays from p; these two circles are externally tangent at p. An infinite endpoint contributes at most one center on a supporting line. If no such pair of rays exists, p is unsplittable.

This is a genuine condition on a geometric compactification of the metric/stock problem. It does not assert that satisfying (1) is sufficient for a split.

## 3. Proof by actual support gradients, including circles tending to infinity

Choose a subsequence and two distinct actual sites x_l,y_l in p's cluster with

    delta_l=||y_l-x_l||>0,
    d_l=(y_l-x_l)/delta_l → d,

where ||d||=1. Such a subsequence is always possible when p splits. Note delta_l can be much smaller than the diameter of the entire stock or of other clusters; the proof works at this arbitrary scale.

Fix a different center q and one representative q_l→q. Choose an actual serving metric Q_l and strict quadratic support f_l for pair {x_l,q_l}. All metric limits are I, so Q_l→I. Let g_l=∇f_l(x_l). From the two exact endpoint equalities,

    g_l·(q_l-x_l)=-(q_l-x_l)^T Q_l(q_l-x_l).

The right side is bounded away from zero in absolute value as l→infinity, so ||g_l|| is bounded away from zero. Extract a subsequence with n_l=g_l/||g_l||→n.

If g_l is bounded, extract its vector limit; the affine coefficients of f_l are bounded and determined by g_l and the single zero x_l. Their limiting weak support through p,q has Euclidean quadratic part I. Its circle center c belongs to V_p∩V_q, and n=(p-c)/||p-c||.

If ||g_l||→infinity, divide the endpoint equality and all outsider inequalities at center representatives by ||g_l||. They imply

    n·(q-p)=0,
    n·(r-p)>=0 for every other center r.

Thus v=-n is a supporting recession direction of V_p, with q on its support line. As the finite weak support centers for p,q already exist, any one center in V_p∩V_q can be translated along this recession ray indefinitely while staying in the same intersection, so n is a limit of normalized finite weak circle gradients for p,q. This argument handles arbitrarily large support ellipses in the original sequence; bounded centers are not assumed.

Now evaluate the strict support of {x_l,q_l} at the outsider y_l. The exact quadratic expansion gives

    0 < f_l(y_l)-f_l(x_l)
      = g_l·(y_l-x_l)+(y_l-x_l)^T Q_l(y_l-x_l).

Divide by delta_l ||g_l||. The quadratic remainder tends to zero, since Q_l is uniformly bounded, delta_l→0 and ||g_l|| is bounded away from zero. Hence n·d>=0.

Repeat with a serving support for {y_l,q_l}, using x_l as outsider. We obtain another allowed limiting unit normal n' with n'·d<=0. Both n,n' belong to the compact connected directional set

    N_{p,q} = closure { (p-c)/||p-c|| : c∈V_p∩V_q }.

Indeed V_p∩V_q is a nonempty convex subset of the perpendicular bisector, avoiding p; radial normalization is continuous there, and the closure of its connected image is connected. This remains true for a single Voronoi vertex, a bounded edge or an unbounded edge, and includes the recession normals just discussed.

The continuous function n↦n·d on N_{p,q} takes both weak signs. It therefore takes value zero at some n_0∈N_{p,q}. Its negative direction v=-n_0 is one of the two perpendicular rays ±v in the statement.

If the ray of v has finite radial endpoint in V_p, every weak circle center with asymptotically this radial direction is bounded: there is an inequality with (r-p)·v>0 that bounds the radius uniformly in a neighborhood of v. A convergent subsequence then gives a center c∈V_p∩V_q on the ray. Since p is interior and q equality is a boundary constraint, this must be the unique radial endpoint c_v. So q∈B_p(v).

If the ray is infinite, no finite point on its ray is on V_p's boundary (all nontrivial constraints remain strictly below their fixed positive right sides). Thus a weak-center direction limit that equals v can only escape to infinity; dividing the equality with q gives (q-p)·v=0. Therefore q∈B_p(v) by its definition. This proves (1) for every q. All extractions can be performed separately for each chosen q because the two-site difference limit d is fixed by the initial subsequence.

## 4. Unique-circle normal obstruction and a local quantitative form

Suppose p and q are nonadjacent vertices of the same cyclic Delaunay cell with at least four vertices. Then V_p∩V_q is the unique center c of that cell. One elementary proof chooses one other boundary vertex on each side of chord pq. For a weak quadratic support through p,q, the two corresponding lower/upper affine-coefficient bounds meet exactly at the value of the cell's circle support. Hence no other weak support is possible.

Consequently all limiting difference directions d of a split at p must be tangent to this circle at p: (p-c)·d=0. This is stronger than saying just the diameter of the leading cluster is tangent; it applies to every pair of distinct cluster sites, regardless of its tiny scale.

Moreover there is a local uniform estimate. For a fixed nondegenerate center stock and such a nonadjacent pair, suppose cluster centers are perturbed by at most epsilon_x and the SPD metrics by at most epsilon_Q in operator norm. For all sufficiently small epsilons, the two opposite-side boundary representatives remain on their respective sides. Their affine lower and upper bounds are smooth rational functions of the perturbed endpoints, the representative coordinates and Q, with denominators bounded away from zero near the fixed center configuration. At the center configuration both bounds equal the same unique constant. Thus every actual serving affine coefficient for a pair between these two clusters differs from that constant by at most C(epsilon_x+epsilon_Q), in the natural continuously chosen pair coordinates. Converting back, its gradient at the chosen p-cluster endpoint differs from the fixed nonzero vector g_0=2(p-c) by the same order.

For any two different p-cluster sites x,y, use serving supports for both x-q_rep and y-q_rep and the same exact quadratic expansion as in Section 3. With bounded metrics it gives

    |g_0·(y-x)| <= C'(epsilon_x+epsilon_Q) ||y-x||.

The term O(||y-x||²) is absorbed since both sites lie in the epsilon_x neighborhood. Thus all actual intra-cluster secant directions are uniformly within O(epsilon_x+epsilon_Q) of the tangent line, at every scale. In particular the cluster is locally a graph over its tangent direction with vanishing radial Lipschitz slope.

If p participates in nonadjacent diagonals of two distinct cyclic cells whose circle normals at p are nonparallel, this estimate for the two linearly independent normals contradicts any nonzero secant when epsilon_x+epsilon_Q is sufficiently small. Hence such a center is unsplittable with a uniform positive neighborhood. Distinct circles sharing an edge have nonparallel normals at each endpoint: otherwise their centers and the endpoint would be collinear, and the circles would be tangent there, impossible if they also meet at the other distinct endpoint.

The two-ray theorem also yields a uniform qualitative prohibition for any unsplittable fixed center, not only the two-normal case. If arbitrarily small center neighborhoods and uniform metric neighborhoods admitted a split, choose two distinct sites from that cluster and one representative per other cluster, extract a unit secant direction and apply Section 3 to this restricted stock, contradicting failure of (1). This works without a fixed bound on the total number of sites.

## 5. Applications to complete weak center classifications

Apply the earlier exact classification of complete weak Delaunay center stocks.

* **The exceptional six-center cyclic annulus cannot split anywhere.** Every center lies in exactly two of its three cyclic quadrilateral cells and is an endpoint of a nonadjacent diagonal in each. The cells share an edge through that center, so their normals are nonparallel. The uniform two-normal obstruction applies. Thus no stock with more than six sites and complete covers by a collapsing common-metric bank can converge to this particular nondegenerate six-center pattern with any actual collisions. This excludes the tempting idea of hiding arbitrary extra sites in that exceptional near-round K6 construction.

* **The apex of an empty-circle-plus-apex center pattern with at least five circle sites cannot split.** An empty circle through the apex can contain at most two of the other center sites, because they all lie on the one distinct base circle. A finite radial endpoint contributes at most two neighbors to B_p(v); an infinite one contributes at most one. Two opposite directions therefore cover at most four of the at least five required other centers, contradicting (1). This includes every n>=7 noncocircular complete-weak center pattern and the n=6 usual five-plus-apex pattern.

* **All split sites on a largest circle of at least four points are tangent clusters.** For any such circle vertex p choose a nonadjacent vertex q of the circle polygon. The unique normal argument applies. In a complete-weak center stock with at least six sites, excluding the unsplittable annulus, all possible splits are therefore at circle vertices and all their intra-cluster secants become tangent.

These are restrictions on any near-conformal degeneration with a distinct GP center stock; they are not a proof that all such tangent clusters are impossible. In particular limits whose distinct centers themselves have collinearities require a separate compactification treatment.

## 6. Exact physical controls of unsplittability

The supplied rational controls use the exceptional six-center annulus and three empty-circle-plus-apex center banks. For the annulus the checker computes the unique weak-support affine coefficient and gradient of every nonadjacent pair at each center, verifies exactly two such unique normals and nonzero determinant between them. For each apex it enumerates every empty circle cell and verifies each one meeting the apex has at most two further sites.

Then replace each designated unsplittable center by two nearby distinct rational sites in several exact directions and at scales 10^-5, 10^-7 and 10^-9. Each resulting actual stock is checked in global affine general position. For each full stock enumerate the actual opposite-side guard inequalities of all potential requested pairs in normalized metric disk coordinates (X,Y). A necessary inequality has form c+aX+bY>0. The checker finds one actual requested pair and its two explicit outsider guards with c<0, and verifies an exact rational radius R>0 such that

    c + R(|a|+|b|) < 0.

Thus that particular pair is impossible for every full-stock SPD metric in the square |X|,|Y|<=R, and hence for every metric in the disk of radius R. This is a physical universal negative certificate for that stock, not merely failure of a proposed finite metric bank. The stored exact rational control summaries retain the pair and outsider indices and winning radius, recomputed independently by the checker. These finite examples illustrate the uniform local obstruction, not a claim of a single numerical bound over all possible directions or center geometries.

No literature-priority claim is made. Run `python3 check.py`. The qualitative two-ray theorem and uniform secant estimate are proved without these controls.
