# C6 convex-projection model: exact secondary-shadow flip cycles and angular coverage bound

This gives an intrinsic combinatorial model for every simplicial four-polytope whose vertices have a common strictly convex planar projection. In particular it applies to the parabolic/round-cylinder inscription-transfer route. It neither asserts that every abstract flip cycle is realizable nor closes the unrestricted polynomial independence-saving question.

## 1. Statement of the exact structure

Let the n vertices of a full-dimensional simplicial four-polytope be
\[
P_i=(p_i,A_i,B_i),\qquad p_i\in\mathbb R^2,
\]
where the planar projections p_i are distinct and the vertices of a strictly convex polygon in fixed cyclic order (no three collinear). For each nonzero direction \(w=(a,b)\) in the other two coordinates, define the heights \(h_i(w)=aA_i+bB_i\) on that convex polygon. At generic directions the actual lower regular subdivision of the polygon by these lifted heights is a triangulation.

Every true tetrahedral facet F of the four-polytope corresponds to a direction at which four polygon labels are a lower quadrilateral face of the lifted height subdivision. Conversely every such lower quadrilateral corresponds to a true tetrahedral facet. The four cyclically ordered labels of F determine their unique pair of crossing polygon diagonals. As w rotates once around its circle, the lower triangulations pass through isolated quadrilateral flips, each exchanging precisely these two crossing diagonals. We can assume distinct flip directions after an arbitrarily small generic perturbation of A,B preserving the entire simplicial facet inventory.

The graph whose vertices are the nonboundary polygon diagonals that occur in some lower triangulation, and whose edges are the crossing diagonal pair of each true tetrahedral facet, is a disjoint union of cycles. In the generic rotating sweep each edge is directed from the removed diagonal to the newly inserted diagonal. Every graph vertex has exactly one incoming and one outgoing edge. No cycle has length below three. The underlying cycle graph depends only on the original labeled facet inventory and cyclic projection order; hence the statement survives simultaneous nongeneric flip angles.

Further, each used nonboundary diagonal occurs over exactly one connected angular open arc of positive length at most pi. For a generic direction sweep its length is strictly less than pi if the two endpoint directions are not antipodal (an assumption we may also arrange generically). Each cycle contributes a constant positive integer r_C diagonals to every generic-angle triangulation. Its total lifetime-arc length is \(2\pi r_C\), so \(1\le r_C\le |C|/2\) (strict upper inequality with generic nonantipodal directions). Summed over cycles,
\[
\sum_Cr_C=n-3,\qquad
\sum_{\text{used diagonals }d}\operatorname{length}(I_d)=2\pi(n-3).
\]

Thus a constructive route to the C6 polynomial saving can be phrased as building a realizable convex-polygon regular-flip cycle inventory with no large subset of vertex labels avoiding the union of the two diagonals in every exchange. An arbitrary 4-uniform hypergraph of quadruples is not an allowed target here.

## 2. Lower subdivisions, exact facet correspondence and generic flips

For fixed w, let the lifted three-dimensional points be (p_i,h_i(w)). A lower exposed set is exactly the set on which \(h_i(w)=\ell(p_i)\) for some affine function ell with \(h_j(w)\ge\ell(p_j)\) at every other point. The same inequality is a supporting affine functional on the original four-dimensional vertices, with last-coordinate coefficients (a,b). Conversely a supporting hyperplane of an actual tetrahedral facet necessarily has a nonzero pair (a,b): if both were zero, its planar linear functional would support the convex polygon at at most two consecutive labels, not four. Orient the last pair as coefficients of \(h-\ell\) nonnegative everywhere. It gives exactly one oriented nonzero direction on the w-circle, and the four contacts form a lower quadrilateral (strict convexity of the planar projection makes any four such labels a genuine convex quadrilateral). The opposite direction cannot also support exactly this four-point facet from below, since the polytope is full-dimensional and there are other vertices strictly off its supporting hyperplane.

At every direction, all base polygon vertices occur in the lower subdivision: a sufficiently steep supporting planar linear functional at an extreme p_i extends to a lower affine function touching just that lifted point. The lower convex envelope defines a planar subdivision with all polygon vertices as sites, no crossing internal edges. Since the original polytope is simplicial, every proper exposed face of it has at most four vertices. Thus every lower face of the lifted height bank has at most four contacts. At directions not corresponding to tetrahedral facets all lower polygon faces are triangles, giving a triangulation of the original convex polygon.

For any four distinct labels S, there is an affine circuit vector \(\lambda_S\) supported on them with \(\sum\lambda_i=0,\ \sum\lambda_i p_i=0\), unique up to nonzero scale. All four coefficients are nonzero because no three base vertices are collinear. Four lifted heights are coplanar exactly when \((\lambda_S\cdot A)a+(\lambda_S\cdot B)b=0\). Perturb A,B generically so neither projected circuit vector is zero and no two different four-subsets have proportional projected circuit vectors. The excluded conditions are finitely many nonidentically-zero polynomials: distinct supports give nonproportional circuit vectors, so their two linear evaluations in independently variable A,B need not be proportional. Such a perturbation can preserve every original strict simplicial facet, making the entire labeled inventory stable by the usual ridge-closure argument (as in c6-cylinder-inscription-transfer). It preserves the cyclic projections exactly. Full dimension remains. Thus we may analyze a generic bank with all possible quadrilateral event directions distinct even projectively.

At any actual quadrilateral event the circuit equation changes sign transversely as the angle passes its single oriented zero. The quadrilateral is lower, with all remaining vertices strictly separated from its supporting plane. Therefore locally the only change of lower triangulation is which diagonal triangulates this one quadrilateral (one verifies the two alternatives by the four-point lifting determinant sign). The rest of the lower subdivision stays strict and unchanged. This is precisely a flip. Every actual four-dimensional facet gives its one lower such event, and every such event gives one facet. This is a full facet correspondence rather than a designated subset.

## 3. Each actual nonboundary diagonal has one exposure arc

A nonboundary polygon diagonal d={i,j} crosses some other diagonals of the convex polygon and is not itself a polygon edge. Define
\[
K_d=\{(a,b):\exists\text{ affine }\ell,\ 
aA_i+bB_i=\ell(p_i),\
aA_j+bB_j=\ell(p_j),\
aA_k+bB_k>\ell(p_k)\quad(k\ne i,j)\}.
\]
This is a convex cone: in the joint space of (a,b) and the three affine coefficients of ell, its defining contact equalities and strict inequalities are homogeneous linear. Projection to (a,b) preserves convexity and positive scaling. It is open (as a subset of the 2D direction plane), because the contact-equality space projects surjectively onto all (a,b): for any height values at two distinct p_i,p_j one can solve the two affine interpolation equations. A surjective linear map between finite-dimensional spaces sends relatively open sets to open sets. The strict-inequality solution space is relatively open in that equality space.

The zero direction is not in K_d. Otherwise an affine plane functional ell would vanish at both endpoints with all other base sites strictly on one side of the line, impossible for a nonboundary diagonal of a strictly convex polygon (there are sites on both open sides). By convexity K_d therefore cannot contain opposite directions. If nonempty, its intersection with the unit direction circle is one open connected arc of length at most pi: a convex cone avoiding zero and opposite vectors is contained in some closed halfplane through zero (separate its open convex domain from the origin), and convexity within that halfplane means its angular directions form an interval. The openness excludes arc endpoints. Write this arc I_d.

A nonboundary diagonal belongs to a lower triangulation exactly when it is a strictly lower exposed edge in the indicated lifted bank: two adjacent lower triangles are exposed by lower affine planes, and a strict intermediate combination of the two supporting planes exposes exactly their common edge. Conversely a strictly exposed edge is part of the lower subdivision and hence belongs to the triangulation at generic directions. Thus I_d is exactly its set of generic-angle presences (with any strict-edge directions at unrelated degeneracies also included). The cone is nonempty exactly for each used diagonal.

This also identifies all original four-dimensional nonboundary edges with used diagonals: any actual polytope edge admits a strict exposing functional, with nonzero (a,b) for the same nonboundary reason, so supplies some lower exposure direction. Conversely the strict contact pair defines an actual polytope edge. Boundary polygon edges occur at every direction (and are always present in the lower triangulation), and never flip; they are not counted in I_d.

## 4. Exchange cycle and lifetimes

In the generic sweep each used nonboundary diagonal appears over its one open arc and has exactly two transition endpoints, one entering and one leaving. Each endpoint is a quadrilateral flip time by section 2: the triangulation is locally constant away from those events. At every flip the removed and inserted diagonals are crossing pairs, and contribute respectively one outgoing and one incoming directed edge in the exchange graph. Thus every used diagonal has indegree and outdegree one. The graph is a disjoint union of directed finite cycles. Self-loops are impossible for a flip; a two-cycle would exchange precisely the same crossing pair in opposite directions twice, corresponding to the same four-label facet at two orientations, ruled out by the unique facet-to-direction correspondence. Hence cycle lengths at least three.

The undirected graph uses the unique crossing pairing of each original facet, independent of chosen perturbation. Because the generic perturbation leaves the labeled facet inventory and cyclic projection order unchanged, the undirected union-of-cycles assertion holds for every original simplicial bank in the theorem. Even when nongeneric flip directions coincide, the strict exposure cones and arcs still exist for all original actual diagonal edges by section 3, rather than being an artifact of the perturbation.

Along the generic sweep, whenever a particular cycle has an event it loses one active diagonal and gains one in that same cycle; other cycles' active sets remain unchanged. Its active diagonal count r_C is constant and at least one (its diagonals are all used at some time). Integrating this count over theta gives \(\sum_{d\in C}|I_d|=2\pi r_C\). Each arc has length at most pi, yielding r_C<=|C|/2. With nonantipodal distinct endpoints its length is strictly less than pi. Sum over all cycles; a convex n-gon triangulation always has n−3 internal diagonals, giving the stated total lifetime and occupancy identities.

As a check the number of tetra facets equals the number of used diagonals (one outgoing edge per used diagonal), which is also the Euler relation f_3=f_1-n for a simplicial 4-polytope since the n polygon edges account for the omitted boundary pairs. The exchange-cycle result is an actual decomposition underlying this count, not merely that scalar Euler identity.

## 5. A two-dimensional secondary shadow formulation

For a triangulation T of the base polygon define its GKZ vector \(\phi_T\in\mathbb R^n\), component i equal to the sum of Euclidean areas of the triangles of T containing i. For any height vector h, the integral over the polygon of its linear interpolation on T is \(\langle h,\phi_T\rangle/3\), by the average of an affine function over each triangle. The lower convex envelope of the lifted data is pointwise below every such interpolation: convexity gives the lower value at every interior convex combination of their triangle vertices. Hence its integral is minimum over all triangulations, and a generic lower triangulation is the unique minimizer (a different triangulation disagrees on some region of positive area). At a single lower quadrilateral event precisely its two possible triangulations tie, retaining all other lower faces.

Define the planar polygon
\[
S=\operatorname{conv}\{(\langle A,\phi_T\rangle,\langle B,\phi_T\rangle): T\text{ any base triangulation}\}.
\]
Minimizing a linear functional with normal (a,b) on S is exactly the lower triangulation problem for heights \(h(w)\). At a generic flip its two minimizing triangulations give distinct projected points: their difference is a nonzero multiple of the quadrilateral circuit vector (the area-weighted interpolation difference changes sign under the circuit and is nonzero for generic heights), and the projected circuit vector was chosen nonzero. Thus the edges traversed by the boundary of S correspond exactly to the quadrilateral flip events/facets above. This is the 2D shadow of the polygon's secondary polytope (associahedron), with proof supplied directly by the interpolation integral rather than reliance on a shadow theorem.

## 6. A quantitative angular-coverage obstruction to high transversal ratio

Fix an angular threshold lambda in (0,pi]. Choose q=ceil(2pi/lambda)+1 equally spaced direction angles, with a common rotation chosen to avoid the finitely many quadrilateral events. Every lifetime arc of length at least lambda contains at least one sample (the angular step is strictly smaller). Form the planar-diagonal union graph of all q sampled triangulations on the n cyclic labels, including boundary edges. Each triangulation has 2n−3 total edges, so this graph has average degree less than 4q. An independent set of this graph of size
\[
M\ge n/(4q+1)
\]
exists by the random-order local minimum argument: the probability a vertex comes before all its neighbors is 1/(1+degree), and the expected total is at least n/(1+average degree). Such a subset cannot contain a whole four-facet if either of its two exchange diagonals has lifetime length at least lambda, because that diagonal is covered by some sampled triangulation.

Let S_lambda denote the number of facets whose **both** exchange diagonals have lifetime length less than lambda. Among the chosen M labels the only possible remaining full facets are from this set. The simple independent random thinning/alteration argument (select each of the M labels with probability p, then delete one per surviving included facet) gives
\[
\alpha(Q)\ge c\min\{M,M^{4/3}/S_\lambda^{1/3}\},
\]
for an absolute c>0, interpreting the second term as infinity when S_lambda=0. Indeed the expected retained count after deletion is at least pM-p^4S_lambda; choose p=min(1,(M/(4S_lambda))^{1/3}) when S_lambda>0. In particular if every facet has at least one exchange diagonal with a constant angular lifetime lower bound, the independence number is a constant fraction of n. The same holds if S_lambda=O(n) for constant lambda. Hence a high transversal ratio in this model requires many flips with **both** diagonals having small angular lifetimes, not just a large nominal facet count.

The total-lifetime identity gives additional intuition (not a stronger independence bound on its own): when m is quadratic, average diagonal angular duration is O(1/n). The problem is to realize enough short-short exchanges with sufficiently diverse endpoint labels.

## 7. Scope and arithmetic controls

This theorem applies to all simplicial four-polytopes with strictly convex planar projection (including the source strict-projection and parabolic-cylinder models), whether initially inscribed or not. The independent cylinder inscription transfer can convert suitable parabolic models to true inscribed geometry while preserving the facet inventory. No theorem that arbitrary prescribed exchange cycles or interval lifetimes can be realized is asserted.

The replay enumerates every four-point supporting facet for actual rational parabolic-cylinder banks, extracts its actual normal direction, then constructs the lower regular triangulation independently by every three-point lower support at a rational sample between each pair of successive event angles. It verifies the exact flip's two exchanged diagonals, the cycle inventory, one connected lifetime per used diagonal and its angle<=pi via exact orientation, constant active count per cycle, and the interpolation shadow polygon equality by independently enumerating all Catalan triangulations on small base polygons and projecting their exact area-weighted scores. All geometry is rational and every facet comparison uses literal determinant signs. This is a finite independent test of the model, not a polynomial-rate construction.
