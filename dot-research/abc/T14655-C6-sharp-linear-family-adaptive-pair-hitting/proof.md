# Sharp N log log N order for adaptive pair hitting, with actual proper linear alternating tetra families

This closes the asymptotic order of the adaptive pair hitting graph introduced in T14615. It concerns the minimum number of graph pairs that hit all tetra, a stronger auxiliary requirement than the size of an independent vertex set or weak chromatic number.

## Theorem

For N ordered vertices on a three-dimensional moment curve, the maximum number of tetra in a proper LINEAR 4-uniform family (any two tetra share at most one vertex) is Θ(N(1+log log(N+2))). Consequently, the maximum over all proper tetra families of the minimum size of a graph on the same labels that includes at least one pair of every tetra is also Θ(N(1+log log(N+2))).

The upper follows from the previously proved adaptive O(N(1+log log(N+2))) hitting graph: in a linear family each chosen graph pair can hit at most one tetra. The lower is the explicit recursive construction below. This is actual proper affine moment-curve geometry, not arbitrary combinatorial hypergraph incidence.

## 1. A linear proper r by r cross family on 2r(r+1) labels

For any integer r≥1, put the labels in the following strictly ordered blocks. First r left groups:
* for p=1,...,r, a port interval (A_{p,1},...,A_{p,r}) of r distinct labels in that order, followed by one singleton anchor L_p.
Then r right groups:
* for q=1,...,r, a singleton anchor R_q, followed by a port interval (D_{q,1},...,D_{q,r}) of r distinct labels in that order.

For every p,q define the tetra
T_{p,q}={A_{p,q}, L_p, R_q, D_{q,p}}.
These are r² different tetra on exactly 2r²+2r labels. The two extreme ports are unique per tetra. Distinct tetra can share only L_p if their p agrees, or only R_q if their q agrees; agreeing in both indices means they are identical. Thus the family is linear.

We verify actual geometric properness for any strictly ordered parameters along the three-dimensional moment curve, using the alternating five-label Radon criterion. Label membership in two tetra by A,B. If both their p and q differ, each tetra uses one disjoint left group and one disjoint right group. At most four membership runs occur.

If p agrees but q<q', the two first ports occur A then B, and the common L_p may be assigned either role. Their two right groups occur in order A then B. Thus the whole sequence is A B (common L assigned A or B) A A B B, with at most four runs for either assignment. If q agrees but p<p', their left groups occur A then B; common R_q is followed by D_{q,p},D_{q,p'} in order. The full sequence is A A B B (common R assigned either role) A B, again at most four runs. In all cases any selection of distinct labels in increasing order cannot alternate five times. Consequently their actual convex tetra meet exactly in the convex hull of their common labels. Each tetra is nondegenerate by the affine Vandermonde.

## 2. Recursive insertion within each port interval preserves properness and linearity

In each of the 2r extreme port intervals, independently insert ANY proper linear tetra subfamily on its r labels (if r<4 take the empty one). Keep all cross tetra T_{p,q}. The union is again proper and linear.

Different port intervals are disjoint consecutive blocks, so their local tetra families have disjoint label sets and no alternating witness. A cross tetra uses at most one label of any one port interval, hence shares at most one vertex with a local tetra. If it uses no labels of that interval, the local tetra labels all lie in one consecutive region and produce at most three runs against the cross tetra. If a cross tetra uses a label in a left A-port interval, that label is its FIRST/extreme vertex, and all its other three labels are strictly after the entire interval. Within the interval it therefore has only one possible membership occurrence. Against a local tetra there can be at most four runs: local labels before the one foreign port, that port, local labels after it, then all remaining cross labels. Shared membership of the one port cannot increase this bound. The symmetric argument holds for a right D-port interval, where the cross vertex is its LAST/extreme label and all other cross labels lie before. No local recursion is placed on the singleton anchors (those are middle vertices with potentially foreign labels on both sides).

This is the key distinction from naive complete joins of overlapping local pairs: only the extreme port clusters recurse, while the shared middle anchors remain reserved. Every cross tetra is compatible with arbitrary local proper tetra on each of its extreme intervals.

## 3. Exact recursive counts

Set n_0=1 and f_0=0, the one-label empty family. For h≥0 define
n_{h+1}=2 n_h(n_h+1),
f_{h+1}=n_h²+2n_h f_h.
At stage h+1 apply the preceding r by r construction with r=n_h, and put a copy of stage h inside each of its 2n_h port intervals. By the geometric and linear compatibility proof this yields exactly f_h actual proper linear tetra on n_h ordered labels at every stage.

The normalized size rho_h=f_h/n_h obeys
rho_{h+1}=p_h(1/2+rho_h),  p_h=n_h/(n_h+1).
Unrolling gives rho_h=(1/2)Σ_{j=0}^{h−1} Π_{ell=j}^{h−1} p_ell. Since n_1=4 and n_{h+1}≥2 n_h², the sum Σ 1/n_h converges and the infinite product Π p_h is strictly positive. Every product in the sum is between that fixed positive number and one. Thus rho_h=Θ(h). Also 2n_h²≤n_{h+1}≤4 n_h² for h≥1, so log n_h=Θ(2^h) and h=Θ(log log n_h). Therefore
f_h=Θ(n_h log log n_h).

To obtain the matching lower for arbitrary sufficiently large N rather than only the rapidly spaced sequence, choose the largest n_h≤N and place floor(N/n_h) copies in disjoint consecutive intervals; leave any residual labels unused. Such copies are mutually proper and linear. Their total used label count is at least N/2. Also N<n_{h+1}≤4 n_h², so log log N and log log n_h agree up to an additive absolute constant for large h. This gives Ω(N log log N) tetra for all sufficiently large N.

As a graph edge can hit at most one member of a linear tetra family, the same lower holds for every adaptive pair hitting graph. Together with the earlier universal upper this establishes the claimed sharp asymptotic order, even if arbitrary pair choice is allowed.

The Lee–Nevo extension theorem (arXiv:2511.14176v2, theorem on extending simplicial complexes on a moment curve in dimensions 2–4) also implies each such proper tetra family can be included in a full triangulation on the same actual ordered labels, so the adaptive hitting graph lower applies to the worst full cyclic-three-polytope triangulation as well. This use of a geometric extension is for that optional full-triangulation corollary only; the direct lower does not require extension. We do NOT claim the particular recursive family has a coherent regular lower lift in a four-dimensional convex polytope. Nonregular cyclic triangulations exist and a physical 4D positive-contact lower would require additional realization proof.

## 4. Strong scope distinction: still weak two-colorable

At every recursive node color all its L anchors color 0 and all its R anchors color 1, then color each child port family recursively, and color final one-label leaves arbitrarily. Anchors are not recursively reused. Every cross tetra contains an L and an R anchor of different colors regardless of the colors of its two extreme ports, while local tetra are handled by the child coloring. Thus the entire superlinear linear family is weakly two-colorable. It demonstrates that no general O(N)-edge hitting graph exists in the alternating class, but NOT that the true independent set fraction tends to zero or the weak chromatic number grows. In particular the sharp Ω(N/log log N) independent bound obtained by the hitting graph's average degree is a method-bound only; this construction does not show that it is sharp for independence itself.

## 5. Exact controls

The deterministic checker constructs h=1,2,3, with actual label counts N=4,40,3280 and tetra counts 1,24,3520. It tests pairwise distinct sorted labels, the exact recursion count, all tetra's six pairs for global uniqueness (linear family), all two-color conditions, and every pair of tetra for absence of five alternating labels in their merged order, with shared labels assigned either role (exact alternating Radon test). The largest bank contains 21120 distinct graph pairs and all 6193440 pairwise properness tests pass; every adaptive pair hitting graph needs at least 3520 edges for these 3280 labels. Run node check.js and compare control.json. The infinite-family properness and asymptotic counting proof is analytic and not inferred from these finite controls.

The stronger Lee–Nevo weak-chromatic question (arXiv:2307.14195v3, Problem 2.7) and unrestricted Dobbins–Lee four-polytope transversal ratio one conjecture (arXiv:2603.16298v1 §1.4) remain unresolved. The precise solved auxiliary extremal problem is adaptive pair hitting and maximum linear tetra count on the alternating three-dimensional moment curve.
