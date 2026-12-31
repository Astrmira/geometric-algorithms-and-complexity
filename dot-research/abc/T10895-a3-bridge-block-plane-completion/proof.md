# Plane navigation with every original bridge cut preserved

## Theorem
Let P be any finite set of distinct planar sites, no three collinear. Let G be any strict station navigating graph on exactly P, not necessarily straight-line plane. Delete all graph-theoretic bridges of G and let C_1,...,C_m be the vertex sets of the resulting connected components. There exists a plane strict station navigating graph H on exactly P with these properties:

- Every original bridge is in H and remains a bridge with exactly the same vertex cut as in G.
- The only H edges between distinct C_i are the original bridges. In particular H introduces no new cross-block edge.
- Inside each C_i, use only edges between its own sites; the induced H[C_i] is a connected strict navigating graph for station targets in C_i. Additional bridges inside blocks are allowed.

No distance tie or cocircularity assumption is needed. This is stronger than merely retaining a prescribed set of noncrossing bridge edges. For each C, a planar graph on |C| sites has at most e(|C|)=0 if |C|=1, 1 if |C|=2, or 3|C|−6 otherwise. Consequently the total length of H is at most W_bridges(G)+sum_C e(|C|)diam(C). In a two-cluster geometry with a unique cross bridge and each cluster diameter tending to zero with fixed n, plane-to-unrestricted optimum ratio tends to 1 if the chosen bridge has nonvanishing length and the two clusters' minimum intercluster distance is asymptotic to that length. The theorem itself has no asymptotics. It does not solve the general A3 length problem: nonbridge internal costs can still be large.

## 1. Bridge metric rigidity and convex separation
Strict station navigation implies all pairs have strictly decreasing-distance paths, hence G is connected. For a bridge ab, deleting ab gives A containing a and B containing b. Any strictly decreasing path from x∈A to y∈B must reach a, then b, so |xy|≥|ay| and |by|<|ay| (first strict if x≠a). Any decreasing path from y to a passes b, so |ay|≥|ab| (strict if y≠b). Therefore ab is the unique strictly shortest possible edge across this cut, so it belongs to every Euclidean MST by cut exchange. All bridges are consequently mutually noncrossing. Further, for every t∈A, |at|<|bt| (from path b→t), and each t∈B has |bt|<|at|. Thus their perpendicular bisector strictly separates A and B, including their convex hulls. Finally for each t∈B, a is the unique closest A station to t (from x→t path), and conversely b uniquely closest B station to each t∈A.

Contracting the components after deleting bridges gives a tree. Every pair of distinct components C,D is strictly convex-separated by a bridge cut on their tree path. Every bridge not incident to C lies entirely on the other side of the cut of the first bridge on its tree path from C (if e itself were the first bridge it would be incident).

## 2. The bridge inward endpoint strictly dominates a crossing helper

Orient bridge ab inward from a∈A toward b∈B; let ray R from a passing b. Every point of conv(A) lies strictly on a's side of ab's perpendicular bisector. Hence any proper intersection p of an internal segment cd with R lies strictly between a,b. Write p=(1−λ)c+λd, 0<λ<1. Since a is uniquely closest A point to b and c,d are distinct from a,
|a−b|² < (1−λ)|c−b|²+λ|d−b|²
= |p−b|²+λ(1−λ)|c−d|².
For every target t∈A, using n=(b−a)/|b−a|, a−p=−η n with η>0; (b−t)·n>|b−a|/2>0. Thus
|a−t|²−|p−t|²
= |a−b|²−|p−b|²+2(a−p)·(b−t)
< λ(1−λ)|c−d|².
Combining the squared-norm identity at t,
|a−t|² < (1−λ)|c−t|²+λ|d−t|².
In particular, if d strictly improves c towards t, then a strictly improves c; indeed if d ties c, a still strictly improves. The same is true reversing cd. If target t∈B, instead simply use a uniquely closest A point to t, yielding strict improvement from every c∈A except a. No size/separation assumption beyond the bridge rigidity is used.

## 3. All outgoing bridge rays from one block are pairwise plane

Fix C=C_i. Each bridge incident to C has endpoint a_i∈C and opposite endpoint b_i, and orient its ray from a_i through b_i. For distinct incident bridges i,j, both a_j,b_j lie on the C side of bridge i's cut (the graph of bridge components is a tree), except a_i=a_j is possible but then rays share only their start. Similarly both endpoints i are on j's C side. Under no-three-collinear, distinct such supporting lines cannot be the same, and cannot touch another actual endpoint in their interiors. If rays properly intersect p, since actual bridge segments do not cross, at least one parameter along its ray is beyond b_i. If p is on the other bridge's segment, this contradicts its entire placement on C side of first perpendicular bisector. The only remaining case: p is beyond both b_i,b_j. Set unit outward directions n_i,n_j and write a_i=p−A_i n_i, b_i=p−B_i n_i, A_i>B_i>0 (and analogously for j). Since b_j is strictly on C side of i's perpendicular bisector,
n_i·(b_j−a_i)=A_i−B_j(n_i·n_j)<(A_i−B_i)/2.
Thus B_j(n_i·n_j)>(A_i+B_i)/2>B_i. Symmetric inequality B_i(n_i·n_j)>B_j implies (n_i·n_j)^2>1, impossible. So the rays do not intersect except possible shared inward start. Parallel distinct rays also cannot cross.

For a fixed component C with ≥3 points, extend each ray from a_i to an auxiliary point z_i far beyond b_i. Choose each z_i so far that for every s∈C and every actual target t∈P, |z_i−t|>|s−t|, and so that C∪{z_i} has distinct sites and no three collinear. This is possible: finitely many distance inequalities hold for all sufficiently large positions, and every line through two previously chosen vertices intersects this ray in at most one point unless it equals its support. It cannot equal the ray since the only prior vertex on its support/ray might need care: a previous auxiliary may lie on the opposite half-line even when rays do not meet. Choose prior auxiliaries avoiding every OTHER outgoing supporting line (each pair distinct, intersections finite); likewise no other C site is on this support by original no-three-collinear. Thus finitely many excluded choices per ray suffice. The finite segments a_i z_i are a plane straight-line constraint set E_C. Their outer endpoints are not in conv(C).

## 4. A visible strict helper exists inside the component

Fix true source s∈C and true target t∈P\{s}. If t∈C, choose initial helper u=t. If t∉C, the unique bridge tree path from C to t exits by exactly one bridge a_i b_i. When s=a_i, its true bridge step improves strictly by Section 1, done. Otherwise a_i is uniquely closest to t among the C-side stations, so choose initial internal helper u=a_i (strict improvement).

For any improving internal helper u∈C, every proper blocker a_j z_j of su has its inward endpoint a_j strictly improving s. Indeed if t is on j's C side use Section 2 on cd=su; if t is on the opposite side use the unique-A-closest part of Section 1 (j then equals the unique exit bridge and we excluded s=a_j). The blocker intersection is before b_j because su lies in conv(C), strictly on the inward side of j's bisector.

If su is already visible through E_C, done. Otherwise select its first crossing p with blocker a_j z_j. Then K=conv(s,p,a_j) is a nondegenerate closed triangle. Apart from s all points of K lie inside the strict improving disk centered at t radius |s−t|. The two sides sp and pa_j have no proper blocker crossings, by firstness and ray planarity. If sa_j is blocked, choose the first crossing p' along it, with a new blocker. One ray-side of the blocker after crossing enters int K. It cannot leave K through the protected sides (would cross an earlier segment or another constraint), nor through s,a_j (line through a proper crossing point and either endpoint would coincide with sa_j), nor through p (only its original blocker can meet p). Since z endpoints are outside conv(C), an endpoint inside K is necessarily another actual inward endpoint a_k. The next triangle conv(s,p',a_k) is contained in K and excludes old extreme a_j, so the positive integer number of C sites in the closed triangle strictly decreases. Thus finitely many steps reach a visible improving internal site. These are the same full finite triangular-descent boundary arguments as in the separately frozen general-admissibility proof, specialized to rays; no Steiner point is used as a helper.

## 5. Local CDT to remove fake endpoints; combine true pieces

Use a constrained Delaunay triangulation on C∪{z_i}, requiring the plane segments a_i z_i. The classical constrained empty-circle property states that no strictly interior circumcircle site visible from an interior triangle point is allowed. For completeness the local consequence needed is: if a true source s has a visible improving site u to any query t (not necessarily a triangulation site), then some CDT neighbor improves t. Proof: if su an edge, done; otherwise ray su enters triangle sab strictly within the wedge, s translated to 0, u=αa+βb with α,β>0. If neither a,b improves, for circumcenter c,
2 t·u≤α|a|²+β|b|²=2 c·u.
Since u improves, |u|²<2 t·u, so u is strictly in the circumcircle and visible from an initial interior point along su, contradiction. General position ensures all wedge/visibility conditions. There is no dependence here on whether t is a triangulation site.

All auxiliary z_i were chosen strictly nonimproving for every true source and true target. Therefore the improving neighbor guaranteed for Section 4's visible helper is always a true C vertex. Delete auxiliaries and every incident edge. The remaining graph H_C on C is plane, avoids all outgoing ray constraints, navigates internal rows, and handles every external row except the exact exit endpoint, where the original bridge handles it.

For singleton C, no internal edges needed; all external routes use the relevant actual bridge. If |C|=2, connect its two sites; neither this segment nor any outgoing ray properly crosses because every ray starts at one of the two sites. The needed internal improvements are either the other site or the exit endpoint (which is the other site if not current source), so valid. For C with ≥3, use the CDT as above; zero outgoing rays is allowed (ordinary Delaunay triangulation).

Combine all H_C and all original bridges. H_C and H_D are disjoint for distinct blocks by strict convex-hull separation (Section 1). Every bridge incident to C avoids H_C by ray constraints, and every nonincident bridge is strictly separated from it by another bridge cut (Section 1). Bridges themselves are plane. Thus the union H is plane. Its strict station navigation follows from each internal/external local row result. Since any cut of an original bridge still has exactly that one cross edge, every original bridge remains a bridge with the original cut. All required vertices and edges are actual stations. This completes the proof.

Reference for the classical CDT empty-circle property and existence: CGAL 2D Triangulation manual, Constrained Delaunay Triangulations, https://doc.cgal.org/6.1.1/Triangulation_2/index.html . The new claim is the simultaneous original-bridge cut preservation, not the classical CDT fact.
