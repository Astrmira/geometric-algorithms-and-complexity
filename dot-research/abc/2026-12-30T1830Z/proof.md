# Five-point Helly obstructions and contractible induced cap complexes: direct three-ball identity and true-four types

_C5 ordinary Euclidean 3D ball geometry. This provides shorter independent exact proofs and a pair-indexed score for weighted searches. The global b3 identity was previously established by g-row algebra; the topological route below is independent. No universal H16 solution or improved unrestricted asymptotic constant is claimed._

## 1. The local forbidden-side lemma (all orders)

Let P have n>=5 physical distinct points in R³, affine GP (no four coplanar) and lifted GP (no five cospherical). For any five-label set K in increasing order write U_i=(1,p_i) and lambda_j=(-1)^j det U_{K minus j}. Every lambda_j is nonzero and their vector is the affine dependence. For monic sphere scores f_i=||p_i||²+a.p_i+b on K one has
\[
       \sum_{i\in K}\lambda_i f_i=c_K,
       \qquad c_K=\det(1,p_i,\|p_i\|^2)_{i\in K}\ne0.
\]
This is exact determinant expansion. Every vector of five scores obeying that one affine equation is reachable: the four free affine coefficients give a rank-four image contained in that exact affine hyperplane, hence equal to it. A ball trace has strict negative scores on selected points and positive scores outside. Exactly one local subset of K is disallowed, namely
\[
       F_K=\{i:\operatorname{sgn}(\lambda_i)=\operatorname{sgn}(c_K)\}.
\]
For that sign pattern every product lambda_i f_i has sign opposite c_K, which is impossible. For any other pattern at least one product has sign matching c_K. Assign sufficiently small strictly positive magnitudes to all other products with their required signs, then choose the magnitude for that one product so their sum is c_K; it has the required strict sign. Thus every other sign pattern is reachable. Nonempty negative trace implies a positive squared physical radius, and the empty trace is automatic. Closed finite traces can be enlarged slightly to make all included strict and all excluded still strict. For physical GP, F_K has size 2,3,or4 (no forbidden singleton, empty, or complete trace).

A global trace S is governed by open affine halfplane constraints on the four real monic coefficients. By finite-dimensional Helly, infeasibility implies an infeasible subfamily of at most five. Extend that subfamily to five distinct labels if necessary. Conversely any five-site infeasibility defeats S. Hence the exact all-order catalogue is
\[
 \boxed{S\text{ true trace}\quad\Longleftrightarrow\quad
              S\cap K\ne F_K\quad\text{for every five-set }K.}
\]
This is independent of the original contact-vertex catalogue; the controls verify agreement for every three-set and four-set.

### Direct pair blockers and multi-deletion interpretation
For each pair T collect
\[
 \mathcal B(T)=\{K\setminus T:\ |K|=5,\ F_K=T\}.
\]
These are three-label blockers, or pair-forbidden five-circuits. A global pair is missing iff this collection is nonempty: on a five-substock not containing both endpoints its restricted pair has at most one label and can never be the forbidden side. On a five-substock containing T it is forbidden precisely for F_K=T. This gives both directions by the local criterion.

If T is missing, deleting an old label s outside T makes it a true pair iff no blocker triple survives, equivalently iff s belongs to the intersection of all blocker triples. More generally, any deletion set outside T makes it a true pair precisely when that set hits every blocker triple (provided at least five labels remain; on a smaller remaining stock the same actual-pair conclusion is automatic for affine GP). Thus
\[
 u(T)=\left|\bigcap_{B\in\mathcal B(T)} B\right|\le3.
\]
Strong u(T)=3 is equivalent to having exactly ONE blocker triple: all blockers are distinct size-three sets. This is visible directly from exact five-site signs, and coincides with the earlier dependency-section result. For an affine-GP spherical weighted base (all vertices convex) each affine five-circuit is 2/3, so the pair blocker occurs iff the height circuit sum, oriented positive on the Radon pair, is positive. Moving on an affine line of weights, each individual five-minor event toggles exactly one blocker triple in exactly one pair's bucket. One may maintain per-pair total blockers and per-label blocker incidence counts to update its intersection cardinality in O(n) per event. This is a simple exact score mechanism for weighted physicalization searches, without regenerating all three-traces at every event.

## 2. Any strict cap's induced simplicial face complex is contractible

Use the physical homogeneous paraboloid lift V_i=(1,p_i,||p_i||²) plus north N=(0,0,0,0,1), normalized to a positive affine chart (e.g. divide by first+last coordinate), forming a convex 4-polytope W. Every finite label is an extreme vertex, because a sufficiently small monic sphere exposes precisely that point; north is exposed by the first coordinate. General position makes W simplicial (uniform augmented rank five). A strict true ball trace S corresponds to the negative set of a linear homogeneous functional on these labels, which in this affine chart is an affine functional f on W, with north strictly positive.

For a nonempty S, the geometric cap C=boundary(W) intersect {f<=0} is contractible: choose p in the interior of W on the positive f side (exists because north is strictly positive and arbitrarily near interior points). Radial central projection along segments from p maps C homeomorphically onto the convex three-dimensional section W intersect {f=0}. Every ray through that section point has a unique final boundary endpoint on or beyond the section, because p is interior and W convex; the endpoint varies continuously with ray direction, and the inverse projection is continuous. Hence C is a closed ball (contractibility alone suffices).

C strongly deformation retracts onto the induced simplicial boundary subcomplex on the negative vertices S. In each boundary simplex write a point of the cap in barycentric coordinates lambda_v. Since all outside vertices have strictly positive f and the point has f<=0, the sum of its selected vertex coefficients is strictly positive. Map it to the convex combination of the selected vertices after discarding outside coefficients and renormalizing by this positive sum. This image lies in the face of that simplex spanned by its selected vertices and is strictly negative. The straight line interpolation within the same simplex keeps f<=0, and agrees on shared faces because barycentric coordinates do. The map is continuous, and it fixes the entire induced selected-vertex subcomplex. This is an explicit strong deformation retraction, so the induced simplicial complex is contractible.

This is necessary for every nonempty true trace. We do not assert it is sufficient for separability.

## 3. Direct true-three classification and exact net identity
For a two-label trace the induced simplicial complex is contractible, which on two vertices requires the connecting edge. Conversely any boundary edge not containing north belongs to an augmented facet avoiding north (if every containing facet included north, it would be part of the edge's defining intersection). A supporting functional vanishing on the edge and positive on all other labels including north normalizes to a monic empty sphere through it, then a slight outward perturbation gives the strict pair. Thus actual pair graph is precisely the true Delaunay edge graph, by a direct cap argument. The same face-exposure reasoning applies to triangular and tetrahedral boundary faces excluding north, exactly the physical Delaunay simplices.

For a three-label trace, contractibility implies the induced graph is connected, so at least two of its three pairs are true. If exactly two pairs are true, the third pair T is missing, and its extra label is one of the unlockers of that pair. If all three pairs are true, the induced 3-cycle must also contain the triangular face: without it the complex is just the noncontractible circle. Therefore this true triple is exactly a physical Delaunay triangular face. Conversely every such triangular face is a true triple. For any missing pair T made true by deletion of s, take a ball realizing precisely that pair in the reduced stock. When s is restored, it MUST be included (otherwise T was already true on P); thus T+s is a true three-trace. These path-type triples contain exactly one missing pair, so each is counted exactly once by its missing-pair unlocker. They are disjoint from all triangle-face-type triples.

Writing f2 for the number of physical Delaunay triangular faces, we have the direct exact identity
\[
             \boxed{b_3=f_2+\sum_{T\ {\rm missing}} u(T).}
\]
No g-vector or weighted-relaxation assumption enters this proof. The Delaunay tetrahedra fill the convex hull, a triangulated 3-ball, and the triangular hull surface has 2h-4 triangles (h hull vertices). Let e,f2,t be edges, triangles, tetrahedra. The Euler and incidence equalities n-e+f2-t=1 and 4t=2f2-2h+4 yield f2=2e−2n−h+4. Substitute e=C(n,2)-R, where R missing pair count:
\[
        \boxed{b_3=(n-2)^2+n-h+
                \sum_{T\ {\rm missing}}(u(T)-2).}
\]
This is the previously found physical exact g-row identity, now proved entirely via the actual geometric cap and its elementary contractibility. In combination with the blocker intersection formula it gives the pair-indexed exact score used for exploration, and also reproves that only strong missing pairs can contribute positive net excess.

## 4. Necessary true-four cap types
For a true 4-trace S, the induced four-vertex face complex is contractible. If it contains its tetrahedron, it is a physical Delaunay tetrahedron and all six edges and all four triangles are actual faces. Otherwise it has no 3-dimensional face, and Euler characteristic gives 4-e_S+f_{2,S}=1. Its graph is connected. Let r be the number of missing pairs inside S, so e_S=6-r. Then r<=3 and f_{2,S}=3-r:
- r=0: exactly three of the four triangles are physical Delaunay faces (not their full tetrahedron);
- r=1: exactly the two triangles NOT involving the missing pair are actual faces (the other two necessarily absent);
- r=2: the two missing pairs must share an endpoint, for if disjoint all four triples would contain a missing edge, contradicting f_{2,S}=1; in the shared-endpoint case the unique triple avoiding the two missing pairs is the actual face;
- r=3: connected four-vertex graph with three edges is a tree, and there are no triangular faces.
The topological type check is necessary and does not imply actual four-trace existence. The five-site Helly criterion above is exact for the actual four-subsets; numerous induced contractible types are rejected by it. Thus this classification should not be confused with an unconditional stronger b4 estimate.

## 5. Independent physical controls
The replay uses 22 literal BigInt integer-coordinate physical stocks. Nineteen are the previously tested near-complete, cyclic, noncyclic and unrestricted H16 samples; the remaining three are actual radial realizations of noncyclic weighted spherical stocks with positive net b3 excess at n=9,12,15. In the latter, an exact weighted rational line-event search of finitely many directions supplied a candidate height vector, but every asserted result is verified anew from its actual physical integer coordinates. These three have respectively b3=52,105,174; hull h=n; net excess +3,+5,+5, and strong counts 3,6,5. These finite positive excesses do not exceed the known cyclic upper bound at those sizes, and the search does not imply a global optimum.

For every stock the controls independently (A) solve all four-contact true physical circumspheres with integer Cramer determinants, obtaining exact inside masks, Delaunay faces, two- and three-traces, all four-traces by contact expansions, and unlocker sets from the one-interior tetrahedra; (B) compute every actual five-point forbidden side from independent lifted and affine determinants and regenerate all three- and four-trace exclusions using the local criterion, together with missing-pair blocker triples and their intersections. All physical pair statuses, unlocker sets, exact three-trace sets and exact four-trace sets agree. For every true triple check the disjoint face-or-missing-pair unlocker classification; for every true four-trace check the complete tetra/0/1/2/3 cap types. Verify both exact three-count identities. The control also tallies concrete false positives of the merely topological four-type condition (i.e. contractible induced shape but not a true four-trace).

Control totals {"affine":54478,"power":865175,"contactZero":217912,"lifted":173035,"local3":181826,"local4":2752111,"blockerPairs":262,"blockerCircuits":1485,"triChecks":13775,"quadChecks":54478,"capRejected":4759}. Actual cap-type counts over all true fours: {"0":1845,"1":1634,"2":332,"3":13,"tet":1818}. The rejected topological type counts: {"0":237,"1":1439,"2":1871,"3":1212}. In total there are 4,454 actual three-traces and 5,642 actual four-traces over the 22 stocks, and 4,759 four-subsets satisfying the topological type characterization but absent as traces. The controls deliberately retain both successful and negative classifications.

Run node replay.js input-01.json input-02.json input-03.json > results.json, using exact BigInt arithmetic. Input contains the literal actual integer stocks (coordinate shards if needed for transfer). The five-point blocker/Helly identity and cap deformation retraction are analytic proofs; finite controls are independent verification, not assumptions of universality.
