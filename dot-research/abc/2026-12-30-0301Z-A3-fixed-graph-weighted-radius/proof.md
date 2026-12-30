# Exact weighted perturbation radius of a fixed plane navigating graph

## Model and theorem

Fix a nominal feasible undirected plane strictly navigating graph G on distinct general-position planar sites p_i. Each site may be moved independently anywhere in the closed Euclidean disk of radius εw_i about p_i, with w_i>0 rational. We ask whether the **same fixed graph** remains strictly navigating and has no proper crossing for every such realization. We do not require the order type to be preserved; this radius can exceed the order-cell radius, and collision of sites is automatically a navigation failure. The metric here is Euclidean.

The supremal robust radius, an exact algebraic number for rational coordinates/weights, is the minimum of finitely many explicit row thresholds and proper-crossing thresholds. The row thresholds are attained failures and computable by constant-dimensional real algebraic quantifier elimination in polynomial bit time. The crossing thresholds have **rational squares**, exact constant-size convex-polygon formulas, and proper crossing is not attained at their own thresholds. This gives an exact endpoint flag for the closed uncertainty disks.

This is about verifying one fixed graph, not optimizing robust navigation outside a common order cell. The preceding continuous-disk FPT package solves the latter optimization only inside a stable order cell.

## 1. Exact row-failure radius

For a row s→t with the direct edge st bought, the only way it loses its improving witness is a collision of s' and t' (distance zero). A collision makes the row impossible regardless of other neighbors. Its first failure radius is

    ε_st = |p_s−p_t|/(w_s+w_t),

attained by moving both to a common point of their disks at the first meeting.

For a row with t not a bought neighbor, fix the actual target position x. Worst-case source distance is min |s'−x|=max(0,|p_s−x|−εw_s), and each neighbor u∈N_G(s) can independently achieve max |u'−x|=|p_u−x|+εw_u. The neighbor is distinct from both s and t, so all these extremal choices can be made simultaneously. Thus the row can fail with this x iff

    |x−p_t|≤εw_t,
    |x−p_s|−|x−p_u| ≤ ε(w_s+w_u)  for every bought neighbor u.

When the source minimum is zero the row fails automatically and these inequalities hold as well. Therefore

    ε_st = min_{x∈R²} max {
        |x−p_t|/w_t,
        max_{u∈N_G(s)} (|x−p_s|−|x−p_u|)/(w_s+w_u),
        0
    }.

The minimum is attained: the objective is continuous and coercive due to the target-distance term. At its minimum the extremal independent position choices realize the failure. At any ε≥ε_st failure persists by including those positions in larger disks. This handles simultaneous adversarial source, target, and all neighbors, not independent score boxes or a single perturbed query.

The radius also handles site collisions even for nonadjacent labels: at a collision of s' and t' their distance is zero so row s→t necessarily fails. Thus no separate distinctness threshold is needed.

Let Δ_u=|p_s−p_t|−|p_u−p_t|. The Lipschitz bound for the target's movement gives the simple estimates

    max_u Δ_u/(w_s+w_u+2w_t) ≤ ε_st ≤ max_u Δ_u/(w_s+w_u).

At least one nominal Δ_u is positive. The lower bound follows because each difference of distances changes by at most 2εw_t, and the upper bound uses x=p_t. In uniform disks these are the familiar Δ/4 and Δ/2 with Δ=max_u Δ_u. The lower constant is sharp for a single-helper row with nominal source and helper on opposite rays from the target, moving the target toward the source. A collinear one-row example gives equality, and nearby noncollinear one-row geometry approaches it.

### Polynomial-bit computation

For the row system put A=|x−p_s|², B=|x−p_u|², C=ε(w_s+w_u)≥0 and L=A−B−C². A neighbor inequality is equivalent to

    L≤0 or (L>0 and L²≤4C² B).

It follows by squaring the nonnegative sides, with the stated sign cases. Together with |x−p_t|²≤ε²w_t² and ε≥0 this is a Boolean combination of O(degree(s)) polynomials of degree at most four in just **three variables** (x₁,x₂,ε). Coefficients have polynomial bit lengths from the rational input. Standard fixed-dimensional real-algebraic quantifier elimination, e.g. Basu–Pollack–Roy, *Algorithms in Real Algebraic Geometry*, second edition, Springer 2006, DOI 10.1007/3-540-33099-2, yields an exact one-variable semialgebraic feasible set in polynomial bit time. Its least point is an algebraic endpoint which can be isolated exactly. Here the feasible set is an attained closed upper ray by the preceding geometric proof. This is a constant-dimensional algorithmic bound, not an implementation of a general QE library in the replay.

## 2. Weighted proper-crossing threshold of two nonincident edges

Let e=ab and f=cd be two bought edges with disjoint endpoint labels. Their nominal segments are disjoint (general position and nominal plane feasibility). For α,β∈[0,1] set

    y(α)=(1−α)p_a+α p_b,     z(β)=(1−β)p_c+β p_d,
    W_e(α)=(1−α)w_a+α w_b, W_f(β)=(1−β)w_c+β w_d.

The union of realizable points at parameter α on perturbed e is precisely the disk centered at y(α) of radius εW_e(α): the convex combination of the two displacement vectors fills this disk, by the triangle inequality and by choosing both displacements in the desired common direction with appropriate radial fractions. Similarly for f. Thus the first possible common point of the two segments occurs at

    ε_ef = min_{α,β∈[0,1]} |y(α)−z(β)|/(W_e(α)+W_f(β)).

The minimum exists and is positive.

### Constant-size exact formula

Let K be the convex hull of the four rational corner vectors

    (p_a−p_c)/(w_a+w_c), (p_a−p_d)/(w_a+w_d),
    (p_b−p_c)/(w_b+w_c), (p_b−p_d)/(w_b+w_d).

The image of the parameter rectangle under F=(y−z)/(W_e+W_f) is exactly K. To see this, express (α,β) as a convex combination of the four rectangle corners. Both numerator and denominator are affine in the parameters. Dividing makes F a convex combination of the corner ratios with coefficients proportional to each original coefficient times that corner's positive denominator. Conversely for any desired convex coefficients of the corner ratios choose the original coefficients proportional to the desired coefficient divided by that corner denominator. Their parameter point belongs to the rectangle and maps to the prescribed combination. This is the elementary projective convexity property, including degenerate hulls.

Therefore ε_ef=distance(0,K). The origin is not in K because the nominal segments are disjoint. Its closest point is on a polygon boundary segment (or the whole hull is a segment/point). Check the four vertices and at most six connecting segments with the standard clamped orthogonal-projection formula. All entries are rational, so ε_ef² is rational and obtainable by O(1) exact rational operations. With all weights one this reduces to half the distance between the nominal segments.

### Proper crossing is *not* attained at ε_ef

At ε=ε_ef the segments can meet, but cannot properly cross. Suppose a proper intersection used α,β strictly between 0 and 1. The inequality

    |y−z| ≤ ε(W_e+W_f)

must be equality at the threshold, and α,β minimize their ratio. Equality in all Euclidean triangle inequalities for the displacement vectors forces a unit direction n=(z−y)/|z−y| and endpoint displacements

    e_a=εw_a n, e_b=εw_b n,
    e_c=−εw_c n, e_d=−εw_d n.

(The positive interior parameter coefficients force equality for both endpoints, not just an averaged displacement.) Since the minimizer has interior α,β and positive nominal separation, differentiating the smooth ratio gives

    −n·(p_b−p_a) = ε(w_b−w_a),
     n·(p_d−p_c) = ε(w_d−w_c).

Consequently both perturbed edge direction vectors have zero dot product with n. In the plane they are parallel (or degenerate), so a transverse proper crossing is impossible. If either parameter were an endpoint, the intersection would not be proper in the first place.

For every ε>ε_ef, choose α,β strictly interior sufficiently close to a minimizer, so the ratio becomes strictly less than ε. Realize their common point using endpoint displacements with strict radius slack as above. If the two resulting edges are already transverse the crossing is proper. If they are parallel, an arbitrarily small rotation of one segment around its interior common point, within the strict endpoint slack, gives a proper crossing. Thus ε_ef is the infimum of proper-crossing scales and is not a proper-crossing scale itself. Edges sharing an endpoint cannot meet in a proper transverse interior crossing; they need not be included in this minimization.

## 3. Global first threshold and endpoint flag

Let ε_nav=min over all ordered rows ε_st and ε_cross=min over all disjoint-endpoint bought edge pairs ε_ef (take +∞ for an empty minimum). For n≥2 the row minimum is finite. The nominal feasible graph remains strictly navigating and proper-crossing-free for every realization at all

    0 ≤ ε < ε_* = min(ε_nav, ε_cross).

If ε_nav≤ε_cross, a row failure is realized at ε=ε_*, so the closed uncertainty ball at that radius is already not robust. If ε_cross<ε_nav, then no row failure and no proper crossing occurs at ε=ε_* itself, so the closed disk family **is** still robust at its supremum; every larger scale admits a crossing. Independent adversarial positions for different events need not be simultaneously realizable: one row failure or one crossing is sufficient to disprove universal robustness, so the minimum of their individual thresholds is exact. For n=0,1 the empty graph trivially has infinite radius.

This distinction between attained navigation failure and nonattained proper crossing is important; replacing proper crossing by any touching would give a different endpoint flag.

## 4. Weighted orientation-stability polygon

The companion continuous-disk theorem uses the first order-cell degeneration radius. For each nominal noncollinear triangle this is the centered inradius of

    conv{ ±(p_i−p_j)/(w_i+w_j): i<j in triangle }.

The formula follows from intersecting the allowable offset intervals of a common projection line with unit normal n; their pairwise overlap is equivalent to support radius ≤ε. The exact squared radius follows from its rational edge distances. In the uniform case it equals one quarter of the square of the minimum triangle altitude. Taking the minimum over triples gives the exact first possible collinearity (attained), hence the strict common-order cell condition used in the robust optimization theorem.

## 5. Independent exact polygon and endpoint controls

The companion BigInt replay constructs 600 noncollinear weighted triangle banks and 600 disjoint weighted segment-pair banks (200 uniform-weight items in each). For triangle banks it independently builds the symmetric rational hull, checks the support edge and all offset intervals, constructs rational projections onto the common critical line, verifies every displacement radius and exact collinearity, and checks the uniform formula against the longest-side altitude identity. For crossing banks it builds the normalized four-point polygon, projects 0 to its nearest boundary, checks the supporting projection certificate against all four vertices, converts the convex-combination weights back to rectangle parameters, and constructs actual rational endpoint displacements at the threshold giving a common point. It verifies the radius equality for every endpoint and the nonproper condition; general position random banks happen to attain one boundary parameter. A dedicated **nonparallel nominal, interior-parameter weighted threshold** bank forces interior midpoint parameters: a=(−2,−1), b=(2,−2), c=(−1,3), d=(1,1), weights (1,2,3,1); the threshold is exactly 1 because vertical separation equals the weight sum at all parameters and midpoints have equal horizontal coordinate. The limiting two perturbed segments are both horizontal and collinear, hence not proper.

The control also gives an actual full-navigation graph illustrating the endpoint flag: the four sites (−10,0),(10,0),(0,1),(0,10) with the complete plane K4. Its navigation radius is 9/2 (all rows direct, nearest nominal pair distance 9). Among nonincident pairs, the horizontal outer side and vertical interior spoke have distance 1, so the crossing threshold is 1/2, safely attained under the proper-crossing convention; an explicit radius-3/5 proper crossing uses scaled integer points. The other two opposite edge distances exceed 1 (their supporting-line distances from the opposite segment's endpoints, or direct clamped projection, confirm it). A weighted one-helper row s=−3,t=0,u=1 with weights (2,1,1) has first failure ε=2/5, attaining the lower bound; positions (−11,−2,7)/5 give equal target distances.

The replay summary emits deterministic checksums of all 1,200 exact banks plus representative data and the dedicated cases; running it with --full emits every complete certificate. No floating geometric comparisons are used. These controls verify the polygon formulas and endpoint constructions; the general navigation threshold's fixed-dimensional QE bound remains theoretical, separate from the exact replay.