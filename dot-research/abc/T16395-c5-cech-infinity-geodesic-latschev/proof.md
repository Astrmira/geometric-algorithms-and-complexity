# An intrinsic Čech Latschev theorem via uniform barycentric refinement

## The exact theorem

Let M be a compact connected smooth closed Riemannian manifold with its geodesic distance (point case immediate). There exists r_0(M)>0 such that for each 0<r≤r_0 and each nonempty totally bounded metric space X sufficiently close to M in Gromov–Hausdorff distance, the *strict intrinsic abstract Čech complex* K_X(r) (finite subsets contained in a strict radius-r ball with center in X) has homotopy type M.

By the countable mass-good-cover theorem in T16295, this also gives the equivalence for the actual p=∞ intrinsic Čech metric thickening of all Radon probabilities, and its finite-support subspace. The proof works at a fixed scale and for arbitrary nearby metrics, not only subsets of M. No closed p∞ assertion is made.

## 1. Uniform small-scale geometry and constants

Choose r_0 so small that on M: squared geodesic distance to each q is smooth throughout B(q,5r_0) and has Hessian bounded below by the Riemannian metric there; all open balls of radius ≤2r_0 are strongly convex. Such positive uniform radius exists by compactness, positive injectivity/convexity radii, and the squared-distance Hessian equals twice the metric at the center, with continuous variation in a neighborhood of the diagonal.

Fix r≤r_0, and constants
  γ=1/1024, t=γ/8, α=t/8=γ/64, r'=(1−α)r.
Take δ>d_GH(X,M) with δ≤α r/1000. Choose a correspondence of distortion <2δ. Select arbitrary paired functions f:X→M and h:M→X. They need not be continuous as they will be maps of abstract vertex sets. The correspondence gives
  |d_M(f(x),f(y))−d_X(x,y)|<2δ,
  |d_X(h(a),h(b))−d_M(a,b)|<2δ,
  d_X(x,h f(x))<2δ, d_M(a,f h(a))<2δ.
These follow by comparing the two related pairs in the same correspondence (including two pairs with identical first or second component).

For endpoints u,v each within R+2δ of a point q, with R∈[r/2,r], their unique minimizing geodesic stays within 5r_0 of q: its length is ≤2(R+2δ), and distance to q along it is bounded by the endpoint distance plus length. If  m is their midpoint, the Hessian lower bound for squared distance gives
  d_M(q,m)^2 ≤ [d_M(q,u)^2+d_M(q,v)^2]/2 − d_M(u,v)^2/8.
This follows by evaluating the scalar second-derivative estimate along the constant-speed geodesic. Similarly squared distance to any point is convex on every geodesic segment used below as long as it stays in that point's B(·,5r_0), checked by the same triangle bounds.

## 2. Refinement map on the barycentric subdivision

Let K=K_X(r). For each nonempty simplex σ of K, let l(σ)=diam_M f(σ). Define a vertex g(σ)∈X of the barycentric subdivision's image as follows:
- if l(σ)<r/4, choose any original vertex of σ;
- otherwise choose two vertices of σ whose f-images realize l(σ)≥r/4, let m_σ be their geodesic midpoint in M, and put g(σ)=h(m_σ).

These choices are fixed once for each finite simplex; no continuity on X is needed. Call the first faces small and the second large. The labels g(σ) are defined for all barycentric vertices, including their restriction to K_X(r').

Consider any chain σ_1⊂...⊂σ_k with largest simplex in K_X(R) for R=r or r'. Choose an actual common witness y∈X with d_X(y,x)<R for every x∈σ_k, and write q=f(y). For each large face σ in the chain, both chosen endpoints lie in B_M(q,R+2δ), and the midpoint inequality yields
  d_M(q,m_σ)^2 ≤ (R+2δ)^2−r²/128 ≤ (R−γr)^2.
The last inequality holds uniformly R∈[r/2,r], since the difference between (R+2δ)^2 and (R−γr)^2 is at most 4rδ+4δ²+2γr²<r²/128 using the displayed constants. Thus
  d_M(q,f(g(σ)))≤R−γr+2δ,
  d_X(y,g(σ))≤R−γr+4δ<R.
For small faces g(σ) is already a vertex of σ_k, so its distance to y is <R. Hence the union of all g(σ_i) with all original vertices of σ_k lies in this same actual strict ball of radius R.

This proves that g is simplicial sd K→K and its restriction to sd K_X(r') maps into K_X(r'), and is contiguous at both scales to a standard subdivision-to-original simplicial approximation b (choose any vertex in each face). Such b is homotopic to the canonical barycentric subdivision homeomorphism, by linear simplex carrier. The contiguity here uses actual witnesses in X, so no topological or curvature assumption on X.

## 3. Uniform shrinkage of every image simplex

We now show more: g maps the entirety of sd K *into* K_X(r'), not merely K.

Take a chain with actual witness y at scale r, q=f(y). Each large target f(g(σ)) is within r−γr+2δ≤r−3γr/4 of q by §2. Every small target belongs to the f-images of the largest small face in the chain, which has diameter <r/4, and every such target is at distance <r+2δ from q.

If there are no small faces, all large targets already lie well within distance r−2αr of q. If all faces are small, choose any one of their targets as center; all lie within r/4. In the mixed case let v be any one small target point in M. Move along the minimizing geodesic q→v to z at fraction t=γ/8. The displacement d_M(q,z)=t d_M(q,v)<γr/4. Every large target remains within r−γr/2<r−2αr. For a small target u, one has d_M(q,u)<r+2δ and d_M(v,u)<r/4. Squared distance to u is convex along q→v because the path remains within distance 2r+4δ<5r_0 of u. Therefore
  d_M(z,u)^2 ≤ (1−t)(r+2δ)^2+t(r/4)^2
              ≤ r²(1−t/2).
Indeed after division by r², the excess of (1+2δ/r)^2 above 1 is <t/1000 (since δ/r≤α/1000=t/8000), while the drop from replacing unit squared distance by 1/16 for fraction t is 15t/16. Taking square roots and √(1−u)≤1−u/2 gives
  d_M(z,u)≤r(1−t/4)=r−2αr.
Thus in every case there is a center z∈M with all image target f(g(σ_i)) within distance r−2αr. Its representative h(z) in X satisfies
  d_X(h(z),g(σ_i))≤ d_M(z,f(g(σ_i)))+4δ
                 ≤ r−2αr+4δ < r−αr = r'.
This supplies an actual common strict radius-r' witness for every image simplex. It is uniform over all finite simplices, sizes, and X.

Hence regard g as a continuous simplicial map |sd K_X(r)|→|K_X(r')|. Let i:|K_X(r')|→|K_X(r)| be inclusion, and identify subdivided realizations by their canonical homeomorphisms. By §2, i g is homotopic to the identity at scale r, and g i to the identity at scale r' because the restricted chain contiguity stays in K_X(r'). Subdivision homeomorphisms commute with the subcomplex inclusion. It follows that this actual scale inclusion i is a homotopy equivalence.

## 4. Comparison with small-scale Čech complexes on M

For any small s>0 (≤2r_0), K_M(s) is the nerve of the cover of M by its open geodesic balls of radius s indexed by all center points of M. The nerve condition is exactly the intrinsic Čech simplex criterion since the metric is symmetric. Finite nonempty intersections of these strongly convex balls are contractible: the unique short minimizing geodesic between any two points in the intersection lies within each ball. The cover is numerable by compact metric paracompactness. Thus |K_M(s)|≃M. Moreover each scale inclusion between such small s is a homotopy equivalence: choose a subordinate partition of unity for the smaller cover, also subordinate to the larger indexed cover, giving commuting nerve equivalences from M.

Put s=r'+2δ, so s<r. The correspondence vertex functions induce simplicial maps
  f':K_X(r')→K_M(s),
  h:K_M(s)→K_X(r), 
  f:K_X(r)→K_M(r+2δ),
using the distortion bounds and actual centers, since s+2δ=r'+4δ<r. The composition h f' is contiguous to i: each original x and h f(x) are within 2δ, so all original/returned vertices of any simplex with witness radius r' lie in that same witness ball of radius <r'+2δ<r. Similarly f h is contiguous to the scale inclusion j:K_M(s)→K_M(r+2δ): each original/returned vertex is within 2δ and the witness at radius s works in the larger scale because s+2δ=r'+4δ<r+2δ.

Both i (by §3) and j (by the manifold good cover) are homotopy equivalences. Thus h has a right homotopy inverse f' i^{-1} and a left homotopy inverse j^{-1} f, so is a homotopy equivalence. Consequently K_X(r)≃K_M(s)≃M. All arguments are in actual abstract complexes, permitting arbitrary vertex cardinality; the definitions on finite simplices and standard realization/contiguity arguments need no local finiteness.

## 5. External scope and metric thickening transfer

For totally bounded X, the strict p∞ Čech metric thickening of all Radon probabilities and its finite support part are homotopy equivalent to this same abstract complex by the independent countable mass-open cover theorem. Thus the exact strict intrinsic Čech∞ fixed-small-scale Latschev theorem follows.

The classical Latschev theorem (J. Latschev, *Vietoris–Rips complexes of metric spaces near a closed Riemannian manifold*, Archiv der Mathematik 77 (2001), 522–528) concerns ordinary strict *VR* complexes. Our separate Q1 equivalence transfers that to both ∞-VR variants; the above proof supplies the intrinsic Čech counterpart rather than presupposing it from VR. Adams–Mémoli–Moy–Wang, AGT 24:1 (2024), §9 Q4 (arXiv:2109.15061, PDF p48), asks about Latschev-type theorems for p-metric thickenings. Together with the finite-p>1 geodesic theorem and the p=1 counterexamples, the classical-style strict small-scale answer is positive for all p∈(1,∞] and both families, but false without additional hypotheses at p=1. Closed finite-p>1 also positive by its separate proof; closed p∞ not claimed. No priority claim is made.
