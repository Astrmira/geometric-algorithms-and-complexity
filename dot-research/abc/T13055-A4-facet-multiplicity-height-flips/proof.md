# A4: height-independent projected depth-facet multiplicity and exact pair-depth flip locality

This is a structural result about downward halfspace pair-depth geometry. No unrestricted extremal value δ↓ is claimed. For context, Edelsbrunner–Garber–Saghafian–Welzl, "The Deepest Pairs of Points Are Not as Deep as Conjectured", arXiv:2611.19600v1, §§3,7, discuss the connection between saturated low-depth pair counts and weak pseudomanifolds. The results below use arbitrary height lifts of fixed planar projections and *free containing downward caps* where specified, rather than assuming paraboloid lifts or only through-pair planes.

Let P={p_i}⊂R² be n distinct projected points, no three collinear. Give each height z_i; for the primary formulas suppose no four lifted points are coplanar. For j=0,...,n−3 a lower j-facet is a triple whose affine plane contains exactly j other lifted points strictly below it. At a point x lying on no projected pair line define M_j(x) to be the number of projected lower j-facet triangles containing x. Set M_{−1}=0.

## Theorem 1: multiplicity depends only on projections

For each i write a_i(x) for the number of other projected rays from x in the open counterclockwise semicircle from ray xp_i (angles in (0,π)), and b_i=n−1−a_i. No ray coincidences or antipodes occur. Then

    M_j(x) = binom(j+2,2) − Σ_i (j−b_i(x)+1)_+.              (1)

In particular it is independent of all heights, and it is at most binom(j+2,2), with equality precisely when the planar Tukey depth of x in P is at least j+1. This holds also for hidden lifted sites.

Proof: For each subset of m≥3 labels, the lower facets of the lifted subset project to a triangulation of its projected convex hull, including only lower-visible vertices. Exactly one projected triangle covers x if it belongs to this convex hull, and zero otherwise (x is on no pair line). Each j-facet of the full stock that covers x remains a lower facet in exactly binom(n−3−j,m−3) m-subsets containing all its three labels and none of its below labels. Thus double counting gives

    Σ_j M_j(x) binom(n−3−j,m−3)
      = #{m-subsets whose projected convex hull contains x}.   (2)

For generic x the convex hull of an m-subset misses x iff its rays fit in an open semicircle. For m≥3 such a subset has a unique initial ray (the ray immediately after the unique circular gap strictly bigger than π). The remaining m−1 labels are chosen among that ray's a_i following neighbors. Hence the RHS of (2) equals binom(n,m)−Σ_i binom(a_i,m−1). Put s=n−m and use binomial coefficients defined as zero outside their valid integer range. For all 0≤s≤n−3,

    Σ_{j=0}^s M_j(x) binom(n−3−j,s−j)
      = binom(n,s)−Σ_i binom(n−1−b_i,s−b_i).

This triangular identity uniquely determines M_s. To invert, work with formal generating series modulo degree n−2. Multiply each equation by u^s and sum; the left is (1+u)^(n−3) Σ_j M_j [u/(1+u)]^j. The right is (1+u)^n −Σ_i u^b_i (1+u)^(n−1−b_i). Divide by (1+u)^(n−3), substitute y=u/(1+u); its inverse u=y/(1−y) respects the truncation. The resulting series is

    Σ_j M_j y^j = (1−y)^(-3) − Σ_i y^b_i/(1−y)^2.

Coefficients give (1).

Each b_i is an attainable halfplane count through x after a tiny rotation that leaves label i outside; conversely a minimizing open semicircle can be rotated in increasing angle until its first entry event, without encountering an exit that would contradict minimality. The count equals b_i at the entry boundary, with i excluded. Thus min_i b_i is exactly the minimum closed-halfplane count containing x (translate boundary to x and perturb away its unique boundary label when needed). This proves the Tukey equality statement.

## Theorem 2: an independent oriented boundary/winding characterization

Orient every projected j-facet triangle counterclockwise. For directed edge uv let R(uv) be the count of other labels to its strict right. Its signed boundary coefficient in the sum of all oriented j-facet triangles equals

    1_{R(uv)≤j} − 1_{R(vu)≤j}.                         (3)

In particular the oriented chain boundary is the sum Γ_j of all directed edges with R(uv)≤j, allowing opposite directed terms to cancel. Therefore the winding number of Γ_j about x is exactly M_j(x), independent of heights. This also implies that the sum of projected areas of all exact-depth j-facet triangles is height-invariant.

Proof: Parametrize the slopes of affine planes through lifted u,v by t along the normal in the horizontal projection pointing to the left of u→v. At t→−∞, the count below the plane among other sites is R(uv); at t→+∞ it is R(vu). By genericity each event is one other label w entering or leaving. When exactly j other-than-w labels are below at the event, its j-facet contributes +1 along uv if w lies left (the count increases from j to j+1), and −1 if w lies right (decreases j+1 to j). These signed exits minus entries telescope the indicator of being at most j, giving (3). Any generic x has winding 1 for each CCW projected triangle containing it and 0 otherwise. Sum by linearity. Integrating the equality of multiplicity indicators over the plane gives sum-area invariance.

## Corollary: exact local rotation winding for exposed deep-core sites

Let p_i be strictly lower-visible in the lifted stock. Suppose its projected Tukey depth with respect to all other projected sites is ≥j+1. Then the incident j-facet triangles at p_i cover every generic angular direction at p_i exactly j+1 times. Equivalently their angular sectors have total angle 2π(j+1).

Indeed a sufficiently small neighborhood of p_i is off all projected pair lines not containing p_i, so the depth formula holds with equality there both for the full stock and for the other stock. Every nonincident triangle projecting over p_i has lifted plane strictly above p_i: convexly combine its vertices using the affine exposing plane for p_i. Its depth in the full stock is exactly one more than in the other stock. Therefore the nonincident j-facet projected multiplicity near p_i equals binom(j+1,2). Subtract from binom(j+2,2) to get j+1 (including j=0 with zero nonincident contribution). Each incident projected triangle covers nearby x precisely when its direction lies strictly within the triangle sector; the angle at p_i is in (0,π). This proves the formula.

If in addition each through-pair slope line's below-count sublevel {count≤j} is connected whenever nonempty, then each projected pair line gives at most two j-facets (one endpoint for each boundary of its interval; two unbounded ends cannot both be low for edges incident to a site of projected depth≥j+1). For such a deep-core site p_i the oriented link graph consists of disjoint directed cycles, with each used neighbor having one incoming and one outgoing oriented triangle-side along its angle. Every link step has positive CCW angular increment strictly less than π. The sum of their winding numbers is exactly j+1. If all through-pair depths are ≤j, every one of its n−1 neighbors occurs in the link. This gives a concrete topological condition for a saturated EGSW-like weak pseudomanifold, not a claim that an entire stock of any proposed size exists.

Without lower visibility, define U_k(p_i) as the number of lower k-facet triangles of the other stock projecting over p_i whose lifted plane is above p_i; put U_{−1}=0. At projected depth≥j+1, the identical subtraction gives incident j-facet angular multiplicity U_j−U_{j−1}. In particular U_j≥U_{j−1} at such levels, regardless of p_i's hidden status. This differs from assuming the full link always has winding j+1.

## Theorem 3: local height flips preserve all but Radon-pair depths

Now attach fixed positive weights w_i, and define d(i,k) as the minimum weight of a downward halfspace containing those two distinct labels. Open or closed cap minima are identical on a finite stock: shift intercept slightly to make the selected/excluded signs simultaneously strict.

Fix projections as above. Suppose a continuous height path goes through a single four-coplanarity event at t=0, crossing its height circuit sign, with all other four-circuit signs nonzero near this event. Let the four event labels have Radon partition A,B (either 2+2 or 3+1). Let S be the labels strictly below their common affine plane at the event; S is disjoint from A∪B. Label A to be the side selected by the disappearing local trace, B by the appearing local trace. Then, for sufficiently small before/after times, the strict cap trace family loses exactly S∪A and gains exactly S∪B. Pair-depth changes, however, are only possible rather than unconditional because a pair can have a different optimal trace.

Here is a direct verification that avoids any genericity assumption about the parameter witnesses. For fixed queried trace T, the strict affine sign constraints on (a,b,c) are open halfspaces of R³. If they have no common point, finite Helly's theorem supplies at most four infeasible constraints. At most three are always simultaneously feasible because the corresponding projected sites are affinely independent. For four projected sites let λ be their unique affine dependency, with λ positive on one Radon class and negative on the other, no zero coefficients. The possible affine residual values g_i=a x_i+b y_i+c−z_i are exactly the affine hyperplane

    Σ_i λ_i g_i = −Σ_i λ_i z_i = D.

For a given strict sign pattern of g, the products λ_i g_i are either all positive, all negative, or mixed. In the mixed case their sum can take any real D, so the four signs are feasible. In the all-positive case feasibility holds iff D>0; in the all-negative case iff D<0 (explicitly choose g_i=D/(4λ_i)). Thus the only four-label feasibility change is between the two Radon sign patterns of the unique changing circuit.

For any global trace potentially disappearing, its signs restricted to the event circuit must be the disappearing Radon pattern A. Along a sequence of feasible times approaching the event, all four λ_i g_i have the same sign and absolute sum |D|→0. Thus every g_i→0 and the affine plane parameters converge to the unique common plane (three independent evaluations suffice). All other labels have strict nonzero signs at this plane, so the trace must equal S∪A. The same argument for the other side gives S∪B as the only possible added trace. This also proves the claim if witness parameter sets are unbounded; the four forced small residuals make this particular sequence bounded. Conversely choose g_i=D/(4λ_i) on each respective side. These residuals realize the admissible Radon signs with an affine plane tending to the common event plane, so S∪A actually exists before and S∪B after. Each is forbidden everywhere on its opposite side by the circuit equation. Hence exactly those two traces exchange, not merely potentially.

Every mixed sign pattern on the event circuit, with exactly S as outside-circuit included labels, is feasible near the event on both sides. At D=0 choose arbitrarily small mixed-sign residuals with sum λ_i g_i=0. Since projections have affine rank three, such residuals are realized by an affine plane arbitrarily close to the common plane. Other signs remain strict by their finite margin. That fixed witness persists under the small height change.

### Case 2+2

If A and B each consist of two endpoints, the only pair depths that can change are the two exact Radon diagonals A and B. In fact

    0≤d_after(A)−d_before(A)≤min_{b∈B}w_b,
    0≤d_before(B)−d_after(B)≤min_{a∈A}w_a.

For any other pair contained in S∪A, it is also contained in S or S plus one label of A, a strictly smaller feasible local trace on both sides. Thus the possible lost trace cannot be minimum for that pair. The symmetric argument rules out any effect of the possible gained trace on other pairs. For A, the gained trace cannot contain both endpoints. If depth increases, old minimum was w(S∪A); after the flip S∪A∪{b} is feasible for either b∈B (mixed signs). This gives the bound. The B inequality is symmetric. In particular at equal unit weights, a flip changes any given pair count depth by at most one, and only the two specific diagonals.

### Case 3+1: lowering the projected interior label

If p lies inside projected triangle abc and moves from above its lifted affine plane to below, take A={a,b,c} and B={p}. This is the disappearing/appearing orientation: with affine circuit positive on abc and negative on p, D decreases through zero. Every pair in S∪A is contained in S plus at most two of A, a proper smaller mixed-sign local trace persisting on both sides. Thus **no pair depth increases at all**. Only pairs p,s with s∈S can improve (pairs within S have a smaller feasible trace S). For any improved pair the decrease is at most min(w_a,w_b,w_c), since S∪{p,a'} for each a'∈A is a mixed-sign local trace feasible before and after. Reversing this flip reverses monotonicity.

### Global interpolation consequence

From any generic lifted heights choose target heights arbitrarily close to ||p_i||², keeping every site strictly lower-visible. Interpolate linearly in heights. For every 3+1 projected circuit the sign corresponding to the strictly convex target places the projected interior point below the interpolated triangle, by strict convexity. Hence every 3+1 sign crossing along this path is favorable in exactly the sense above. Select the target generically to ensure event times are distinct: with initial nonzero circuit values A_c and target values B_c, equality of two crossing times is the nontrivial linear condition A_c B_d=A_d B_c on the target (distinct projected four-circuits have different supports). Avoid the finite union of such hyperplanes and all endpoint coplanarities in the open target neighborhood.

Therefore this path's only possible worsening of any pair occurs when that *specific pair* is the disappearing diagonal of a 2+2 crossing flip, by at most the smaller weight on the competing diagonal. Every hidden-versus-visible 3+1 flip is globally pair-depth favorable. This does not assert a global max-depth nonincrease path, nor contradict the separate five-point Farkas obstruction to preserving all projected crossing signs. Instead it identifies exactly which events could obstruct a bottleneck-preserving convexification, allowing targeted next research.

## Provenance and scope

The downward cap blocker equivalence from prior T2520 remains separate. The link conditions apply to through-pair depths, while Theorem 3 applies specifically to free containing halfspace traces, including hidden sites. These are not interchangeable. Related order-k Delaunay mosaics arise from lower hulls of sums of lifted sites, but (1) concerns overlapping projections of individual exact-depth facets at their original locations. No general EGSW 99-point existence or original A4 extremal constant is claimed.
