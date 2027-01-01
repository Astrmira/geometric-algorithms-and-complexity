# A4/A1/C5 bridge — all-arity top-k Euler polynomial and extremal hole law

## 1. Exact universal factorization, arbitrary slope dimension

Let f_i(s)=a_i·s+b_i, i=1,...,n be real affine scores on R^d (lower score wins), d≥1. Assume generic score geometry: at any simultaneous equal-score value there are at most d+1 tied labels, and their gradients a_i are affinely independent. Ties at other score values do not matter for the cutoff. These hypotheses follow, for example, from distinct projected sites with every ≤d+1 affinely independent and no d+2 lifted sites on an affine d-plane in R^{d+1}. Squared Euclidean distance scores differ from such affine scores only by the common ||s||² term.

Let D be a sufficiently large convex polytope clipping the finite score-comparison arrangement, containing all its finite vertices in its interior, and meeting the interiors of every full-dimensional cell. For each subset S with |S|≤k, 1≤k≤n, define R_S^k to be the union in D of the **closures of actual open top-k cells selecting every label in S**. This is not the possibly larger intersection of closed individual regions at a cutoff tie. For S=∅ it is D; for an unrealizable tuple it is empty. Write Χ_m=Σ_{|S|=m}χ(R_S^k) (including Χ_0=1). Set

X_k(t)=Σ_{m=0}^k Χ_m t^m.

**Theorem.** For k≥d, there is a degree-d integer polynomial Q_d with constant term 1 and leading coefficient equal to the number T_k of actual top-k sets (distinct nonempty open cells), such that

                          X_k(t)=(1+t)^{k−d} Q_d(t).                     (1)

For k<d the local formula (2) below still holds without a factor claim beyond the trivial exponent zero. The factorization asserts root multiplicity AT LEAST k−d at −1, not that the reduced factor avoids another such root. It is an exact all-arity Euler invariant, not a count of actual tuples without topology corrections.

To see this, take the full finite polyhedral complex obtained by clipping the affine score-comparison hyperplanes in D (the maximal top-k mosaic is a coarsening). Each R_S is a subcomplex and Euler characteristic is additive over its relatively open faces with signs (−1)^dimension. At a relative interior point of a stratum, write b for the number of labels strictly below the cutoff score, r for its tied group and g=k−b for the number selected among them. If r=g, the local top-k set is unique and local membership generating polynomial is (1+t)^k. Otherwise 1≤g≤r−1≤d. All incident top-k cells include the b strict labels and exactly g of the r tied labels. There are no other eligible labels.

For a generic clip D, every choice of the g tied labels is achievable within the incident full cells, including a stratum on D's boundary. To justify the latter, choose D containing the finite arrangement vertices and with facet offsets generic relative to all tie affine flats: an occurrence of r−1 independent cutoff tie hyperplanes together with s active D facets has linearly independent combined normals (if there is a dependency involving facets, their generic independent offsets rule out the intersection; the tie normals themselves are independent), hence (r−1)+s≤d. Arbitrary infinitesimal differences among the tied scores can then be prescribed simultaneously with strict movement inward across each of those facets. A generic large simplex or bounded polytope is available by finitely many open avoidance conditions. Thus all r-tied orderings are accessible. At interior strata this is immediate from affine independence of tied gradients.

The local polynomial summing all S that occur in a neighboring full top-k cell is exactly

                    (1+t)^b Σ_{a=0}^g binom(r,a)t^a.                    (2)

In fact the factor claim does not need full genericity of D: at any truncated stratum every incident full top-k cell includes the same b labels, and has g selected among r tied labels, so the local polynomial still has factor (1+t)^b, multiplying the downward closure of its actual feasible tied g-subsets. At a unique local top-k set it is (1+t)^k. When the cutoff tie can vary, b=k−g≥k−d. Therefore every local membership polynomial has the desired common factor. Summing these polynomials over strata with their Euler signs proves divisibility. The top degree coefficient Χ_k is T_k because an actual k-set labels one convex comparison polyhedron (its trace signs are the between-selected/outside inequalities), and its clipped closure has χ=1. All unrealizable k-sets have χ=0. Hence X_k has degree k and positive leading coefficient T_k, and after division Q_d has the stated degree and coefficient. The empty set contributes χ(D)=1, giving Q_d(0)=1. This also proves alternating binomial-moment identities of all ranks <k−d by differentiating at t=−1.

## 2. Dimension two: an explicit two-parameter formula

In the A4 planar slope model of the companion T13550 free-cap Euler correction (also archived as A4-free-cap-topological-euler-correction), define V_j as the number of lifted triples with exactly j other labels strictly below their plane; V_j=0 outside 0≤j≤n−3. For 1≤m≤k and k≥2 write A_m=binom(k−1,m−1), B_m=binom(k−2,m−2), with out-of-range binomials zero.

Across a top-k swap edge, the multiplicity of m-subsets increases from binom(k,m) by A_m. At a choose-one triple vertex (V_{k−1}), it increases by 2A_m, because no two of the three tied can co-occur. At a choose-two triple vertex (V_{k−2}) it increases by A_m+B_m: expand the local polynomial (2) as (1+t)^{k−2}(1+3t+3t²); compared with (1+t)^k the difference is (1+t)^{k−2}(t+2t²). Thus subtracting A_m times the singleton multiplicity leaves the constant binom(k,m)−k A_m on all strata except the choose-two vertices, where it is larger by B_m. A boundary swap point obeys the same edge multiplicity. Euler summation gives

Χ_m=binom(k,m)+A_m(Χ_1−k)+B_m V_{k−2}.                                  (3)

In particular T_k=Χ_k=1+Χ_1−k+V_{k−2}. Eliminate V_{k−2} and use Pascal's identity:

Χ_m=binom(k−2,m)+binom(k−2,m−1)(Χ_1−k+2)+binom(k−2,m−2)T_k,

or the explicit form of (1),

              X_k(t)=(1+t)^{k−2}[1+(Χ_1−k+2)t+T_k t²].                  (4)

Thus every aggregate tuple Euler characteristic is determined by only the singleton Euler sum and the true count of full top-k cells. The singleton-exposed case has Χ_1=n, but hidden labels may give very different values. The reduced polynomial need not have all coefficients nonnegative (the exact controls include near-full levels with negative linear coefficient). For k=1, X_1(t)=1+T_1 t directly.

This formula extends the already proved A4 free-pair Euler identity, but is not a resolution of the global weighted pair depth. The geometric objects, not only formal signs, are the real order-k affine regions. Related primary work includes Lee (1982) on planar order-k Voronoi cell counts, Edelsbrunner–Nikitenko (2019 publication), 'Poisson–Delaunay Mosaics of Order k', https://doi.org/10.1007/s00454-018-0049-2, for local higher-order tessellation types, and Biswas–Cultrera di Montesano–Edelsbrunner–Saghafian (SoCG 2021), 'Counting Cells of Order-k Voronoi Tessellations in R³ with Morse Theory', https://doi.org/10.4230/LIPIcs.SoCG.2021.16. The latter already uses Euler characteristics of rank sublevel sets on actual pair-bisector arrangements to obtain cell-count formulas in the Euclidean/projective setting; its known singleton star-convexity as well as the earlier planar count theory are not new claims here. The result here packages the Euler sums of every arity in a common polynomial over arbitrary generic affine scores, with the direct factorization and the following bounded-component charge. This is an independent derivation; no exhaustive priority claim.

## 3. All-dimensional extremal-hole charge

For a region R_S, define h(R_S)=number of bounded connected components of its complement in R^d. For the compact clipped region this equals the rank of its reduced (d−1)-st homology by Alexander duality (d≥1), with the empty region convention h=0. It need not control intermediate Betti numbers in d≥3.

**Theorem.** For every 1≤m≤k,

Σ_{|S|=m} h(R_S^k) ≤ binom(k−1,m−1) Σ_i h(R_{i}^k).                     (5)

For d=2 this cancels the full hole contribution of every arity in (3); in higher dimension only the top complementary-hole Betti number is bounded, and no general claim about intermediate homology or positive Euler sign balance is implied.

### Exact description and local complement regularity

Work first with the full unbounded slope regions (no D clipping). For S nonempty, generic tie geometry gives the clean exact closed description

R_S^k = {s : #{j∉S : f_j(s)<max_{i∈S} f_i(s)} ≤ k−|S|}.                 (6)

Necessity follows from the strict comparisons and continuity. For sufficiency, at a tied maximum score of S, all strictly smaller selected and outside labels fit within the k slots remaining after the max-tied labels of S are also included, by the displayed inequality. Their max-tied group has independent differences; an infinitesimal perturbation orders the selected max-tied labels before its outside labels. Thus a neighboring strict full top-k cell includes S. This proves (6) even at ties under the hypotheses.

In any sufficiently small ball around a boundary point x_0 of R_S, its complement is locally star-shaped. Here is the needed argument, included because disjointness of hole closures is not automatic for arbitrary subcomplex unions. Let q=max_{i∈S}f_i(x_0), let A⊆S be the selected labels with score q, B the outside labels strictly below q, and U the outside labels tied at q. Choose the ball so every strict comparison between values separated at x_0 retains its sign. By (6), |B|≤k−|S|. Every nearby failure has a witness i∈S and k−|S|+1 outside labels strictly below i. Such an i must belong to A: for i with f_i(x_0)<q, every possibly lower outside label near x_0 lies in B, too few to witness failure. Likewise all outside labels in any failure witness for i∈A must be in B∪U. At a boundary point some nearby failure exists, so |B∪U|≥k−|S|+1. By affine independence of the max-tied gradients there is one direction putting every U score strictly below every A score, preserving all previously strict comparisons on a sufficiently small step. Choose the corresponding point y_* within the ball. It is a failure, and every nearby failure y can be connected linearly to y_* within the ball: the specific witness inequalities for y remain strictly true along that segment, since they are affine and also hold at y_*. Thus the complement intersected with this ball is star-shaped and connected. No two distinct global complement components can have a common closure point: a common boundary point would contradict the local connectedness just proved.

The full regions are finite polyhedral unions. A sufficiently large D containing all finite arrangement vertices preserves their bounded complement components. A bounded component's closure is a finite union of bounded full polyhedral pieces with vertices in D; each unbounded complement component can reach the exterior of D and remains unbounded in the complement of the clipped region. This also holds in d=1. Thus we can count holes in the full regions and transfer to D.

### Extremal charging

Let C be a bounded component of the complement of R_S^k. For each i∈S, any complement component of R_i^k intersecting C lies inside C. It is bounded. Away from score ties, R_S membership is exactly membership in all those singletons. Strict slopes are dense in the open complement component C, so C's closure is the union of the finitely many closures of singleton holes contained in C. Choose a single generic linear function ℓ with different values at all distinct finite arrangement vertices; every bounded polygonal/polyhedral hole closure has a unique maximum vertex x. At least one of the singleton holes H contained in C shares this maximizer; assign the charge for C to one such H, with owner i∈S.

Choose once a direction v with ℓ(v)>0 and not parallel to any score-equality hyperplane. For every charge to H at x, x+εv is outside C for ε>0 (ℓ strictly increases); for sufficiently small ε it is also outside the closures of all other complement components of R_S, since their finite number have disjoint closures at x by local complement regularity. Consequently x+εv is in R_S^k and, for sufficiently small strict ε, its scores are all distinct. Fix H and take ε small enough simultaneously for every charge to H; at this common slope every charged S is actually contained in the one strict top-k set. It already contains owner i. There is at most one charge from any fixed S to H, because different complement components of R_S cannot share x. Thus at most binom(k−1,m−1) distinct charges are possible for H, proving (5) by summation. In fact the sets charged across ALL arities are simultaneously subtuples of this one strict top-k set containing i.

For d=2, (3) and (5) imply that the total positive hole contribution on passing from Euler sums to tuple counts cancels at the final level for every m, and earlier singleton holes in the telescoped V_{k−2} term have nonpositive contribution. Explicitly with C_j=Σ_i c(R_i^j), H_j=Σ_i h(R_i^j), D_{k,m}=Σ_{S∈F_{k,m}}(c(R_S^k)−1) where F_{k,m} denotes actual realizable m-sets,

|F_{k,m}| ≤ binom(k,m)+A_m(C_k−k)+B_m V_{k−2}−D_{k,m}.

Then V_{k−2}=2Σ_{j<k}(C_j−H_j−j)−Σ_{j<k}u_j as in the companion proof. This gives a universal all-arity version of the component correction; the remaining disconnectedness debt is real, not assumed away.

## 4. Independent exact controls

The two standard-library Python scripts are independent of any floating Voronoi library.

* verify-2d.py reconstructs all exact rational full slope arrangement cells, then actually builds all subset regions at every rank; for each distinct true cell union computes its Euler characteristic, components and bounded complementary components, and verifies (3),(4),(5), including the simultaneous strict slope for every charged singleton hole across all arities. 19 real integer stocks, 154 levels, 60,681 actual nonempty subset instances, 21,301 distinct cached subset region complexes, 827 holes all assigned among 51 charged singleton holes. These include the earlier hidden-hole and deepest minimal-cover controls.
* verify-3d.py independently clips every real 3D affine score-comparison plane into rational convex polyhedra; builds the whole polyhedral cell complex (vertices, edges, polygon faces, volumes) exactly; computes Euler and component/hole ranks for all actual tuple regions, and separately verifies the full local polynomial (2) against the actual incident full top-k cell sets on every finite and box-boundary vertex, edge and face. It compares direct Euler sums with the independent stratum sum, checks (1) and all charges of (5), and computes β1 using components + bounded holes − Euler. 13 physical integer affine-score stocks, 81 levels, 8,333 exact volume cells, 23,213 polygon faces, 21,662 edges, 6,795 vertices, 363,047 local stratum/level tests including boundaries, 4,997 actual nonempty tuple instances, five bounded complement holes with three charged singleton holes, and 79 intermediate β1 generators counted across these regions. Two genuine squared-Euclidean examples have all labels exposed and an order-four pair with χ=0, one component, β2=0, β1=1; this demonstrates why one cannot generalize the planar count by dropping middle Betti numbers. See the separate explicit Euclidean bisector realization note.

Run each script and compare its corresponding replay JSON structurally. These finite controls are exact; the universal identities and assignment bounds are proved above. No arbitrary all-stock pair-depth extremal theorem is claimed.
