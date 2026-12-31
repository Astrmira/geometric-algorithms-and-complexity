# A1: planar sibling clusters have a sharp additional second-order relative-gauge scale

## Statement (strict origin-interior class)

Use the sibling group model from the previous packet: fixed actual coarse unit directions b_i∈W, connected hull graph, lifted unit group sites sqrt(1−τ²)b_i+τ u_{i,j} in W⊕Z. Here internal Z has dimension exactly two. Let at least two groups be present (as in any full-dimensional coarse stock with dim W≥1). Fix for each group a distinct labelled internal polygon of unit vertices with the origin **strictly interior** to its convex hull. Local parameters are the ordered vertex angles in small neighborhoods, of aggregate Euclidean radius S/2. The strict origin condition and cyclic labels persist for sufficiently small local perturbations. Fix all these reference polygons and coarse vectors; τ and S may be arbitrarily small positive within stock-specific ranges.

Let M be the total number of internal vertices across groups (one local coordinate per circle vertex). For a group of even size its internal fan has one exact alternating angular mode; for an odd-size group none. Let K be the direct sum of these alternating modes (dim K=k), H=K^⊥ (dim H=r=M−k).

Define common first-order support gauge K₀ as in the preceding sibling packet. Then:

       dim K₀ = k₀ =
          1 if every reference polygon is even and all the polygons
            have identical geometric vertex sets (labels may differ);
          0 otherwise.

Let K₁ be its orthogonal complement in K, dim k₁=k−k₀. The sharp local ambient decision-code entropy, allowing arbitrary decoder label functions, is

       B_planar-sib(S,τ,δ)
          = r log₂(1+S/δ)
             + k₁ log₂(1+τS/δ)
             + k₀ log₂(1+τS²/δ)
             + O_fixed(M).

This completes a planar analogue of the previous D≥3 three-scale sibling theorem within the stated strict-origin class. In particular, intrinsically even-circle fan-flex modes **do not** have the unscaled S² opening of dimension≥3. A synchronized common mode, when present, instead opens only at the second-order coarse-relative scale τS² in the full local family. Along the exactly synchronized identical-polygon submanifold it remains invisible exactly; the metric entropy is worst-case over all nearby independently variable groups, so generic relative rotations make that mode visible.

All outputs are true uniform-sphere top1 label disagreement of the lifted unit vectors. No result for an origin-exterior internal polygon or actual ANN traversal is asserted.

## 1. Exact angular internal decision map

For a reference circle stock P=(p_j) with p_j=(cos θ_j,sin θ_j), order angles counterclockwise, using consistent lifts through one full turn. Strict origin interior ensures every consecutive angular gap <π. On the unit query circle, adjacent winning regions meet at the midpoint angle of their consecutive vertex angles. For sufficiently small ordered angle perturbations, boundaries stay in disjoint fixed neighborhoods of their old distinct midpoint positions, and adjacent labels stay the same. Thus the exact internal label disagreement between angle shifts v,w is

       (1/(2π)) sum_j | (v_j−w_j+v_{j+1}−w_{j+1})/2 |.

Indeed each moved boundary changes precisely the label interval between its two positions; by disjoint neighborhoods there are no overlaps of these disagreement intervals. This formula also handles the cyclic wrap by using local unwrapped boundary coordinates.

Consequently the internal decision map has linear kernel zero for odd polygon size, and the one-dimensional alternating vector s_j=(-1)^j for even size. For any stock-specific small neighborhood its disagreement is equivalent to the Euclidean norm of the projection of v−w onto the complement of that kernel. Unlike the D≥3 theorem, this equivalence has no S-weighted lower on the kernel: it is exactly invisible for all small angle perturbations preserving cyclic order.

For an even polygon the support-function derivative along its unnormalized alternating velocity is

       g_i(u)=s_{j(u)} u·J p_{j(u)},

where J is a 90-degree rotation and j(u) the old winning label on a generic unit query. This is exactly the derivative of p_j under angular velocity s_j, and is nonzero as a function. On any open patch of a strict winner region its defining linear vector s_j Jp_j has norm one.

## 2. Exact classification of the common first-order gauge

If any group is odd, no nonzero alternating parameter is available in that group, so a common support derivative across all groups would have to be zero. Since g_i is nonzero for every even group, every other alternating coefficient must then be zero too. Hence K₀={0}.

Assume every group is even. A common derivative means λ_i g_i=λ_j g_j almost everywhere for all groups. If one λ_i is zero all must be zero; otherwise consider any pair of groups and a nonempty open common region of their respective strict winners. Equality of the two linear functions there implies equality of their ambient defining tangent vectors:

       λ_i s_{i,k} J p_{i,k} = λ_j s_{j,l} J p_{j,l}.

Both underlying alternating tangent vectors have norm one, so |λ_i|=|λ_j|. It follows p_{i,k}=±p_{j,l}. Their true support functions on this common patch are strictly positive (origin strictly interior gives a positive uniform support minimum). They cannot be negatives of one another there, so p_{i,k}=p_{j,l}. This holds on every common strict winner region, covering almost all queries. Thus the geometric support functions h_i and h_j agree a.e., and by continuity everywhere. Their convex hulls are equal, and distinct unit vertices are all extreme, yielding identical geometric polygon vertex sets.

Conversely if all even polygons have the same geometric vertex set, after choosing their alternating signs consistently (cyclic relabelling may flip a sign) all g_i are the same function. Then common support variation is exactly the common alternating coefficient. The gauge dimension is one. This proves the stated k₀ classification including possibly different labels or starting angles.

Indeed in this identical-polygon case shifting all polygons by the same finite alternating angles keeps the polygons identical as geometric sets, preserves each internal decision map exactly by the midpoint criterion, changes each support function by the same amount, and hence preserves the full lifted label fan exactly by the preceding relative-support metric. The next steps analyze what happens in the larger local family when groups move independently.

## 3. Internal hard metric and relative-support upper

From Section 1 the sum of internal decision metrics is ≍_fixed ||Δ_H||. The preceding general sibling metric for D≥2 gives

       D_full(v,w) ≍_fixed ||Δ_H|| + τ ℛ(v,w),

where ℛ is the sum across true coarse edges of the L¹ norms of the respective support-function difference contrasts. This uses the fixed actual coarse reference and sufficiently small τ.

The previous support-functional derivative estimate also applies in circle angular coordinates. On the fixed strict-winner region the angular score derivative is smooth; the remaining near-boundary arcs have O(S) total measure; the max difference on them is O(||Δ||). Hence with the linear relative support derivative ℐ at zero,

       | ℛ(v,w)−||ℐ(Δ)|| | ≤ C S||Δ||.

On the hard part all linear support derivatives are bounded; the relative map vanishes precisely on K₀ within K and is bounded on K₁. It follows

       ℛ(v,w)≤C(||Δ_H||+||Δ_1||+S||Δ||),

and therefore

       D_full(v,w)≤C'[||Δ_H||+τ||Δ_1||+τ S||Δ_0||]

for small S,τ. Covering the radius-S parameter ball by separate grids in H,K₁,K₀ proves the upper entropy bound. All decoder centers can be chosen actual local stocks; no issue arises if a scale is below the tolerance (use only one grid cell along that axis).

## 4. Matching lower when the first-order gauge is zero

If K₀={0}, relative support derivative ℐ is injective on K. Its L¹ norm has a positive lower bound on the unit sphere of the fixed finite-dimensional K. By the quantitative derivative remainder above,

       ℛ(v,w)≥c||Δ_K||−C||Δ_H||−C S||Δ||.

For sufficiently small S absorb the S||Δ_K|| term into c||Δ_K||. Therefore τ||Δ_K|| is controlled by a fixed constant times [τ ℛ+||Δ_H||], since τ≤1. This is bounded by D_full via the actual cluster metric. Combining both independent hard/soft lower inequalities gives

       D_full(v,w)≥c'[||Δ_H||+τ||Δ_K||]

throughout the local ball. Product packing at these two scales proves the lower in this case. No hidden soft second-order penalty is needed.

## 5. Matching second-order gauge opening for identical even polygons

Now all groups have the same even polygon geometrically. Match their cyclic ordering bases so their alternating derivative g is identical. Let k=m (one coefficient for each of m groups); K₀ is the common coefficient line, K₁ its orthogonal complement.

Choose one strict winner arc A of a reference vertex p_j, small enough that all groups have the same geometric winning vertex there. Its two functions

       g(u)=s_j u·Jp_j,     f(u)=s_j u·p_j

are linearly independent on every open subarc (their defining vectors are nonzero orthogonal vectors). Such arc remains strict for all angle parameters in a fixed small neighborhood.

Move only group 1 by a small hard global rotation t, rotating every one of its vertices by the same angle t, and leave other groups at their original values. This is a hard angular direction because the alternating vector in an even polygon has sum zero. On A the derivative in group 1's own alternating direction becomes exactly

       g_1^t(u)=cos(t) g(u)−sin(t) f(u).

All other groups retain g. This follows by rotating Jp_j by the same t; strict winner persistence makes the support derivative equal this score derivative, without ambiguity from moving boundaries.

Consider the relative-support derivative matrix restricted to A and to the K directions. Write ℐ_A(t). At t=0 its image consists of coarse-edge differences of alternating coefficients times the single function g, so its kernel is exactly K₀ (connected coarse graph). The derivative ℐ_A'(0) on the common coefficient direction produces on every edge incident to group 1 a nonzero multiple of f (with edge sign), not a multiple of g. Since m≥2 and the edge graph is connected, at least one such edge exists. Thus ℐ_A'(0)|_{K₀} is injective modulo im ℐ_A(0). This is an actual rank opening in the support function space, not a moving internal decision-boundary argument.

In finite-dimensional parameter terms the column map

       [ℐ_A(t)|_{K₁}, t^{-1}ℐ_A(t)|_{K₀}]

converges to an injective map into the normed space of edge-indexed L¹(A) functions. By compactness of the parameter unit sphere its lower norm is uniformly positive for small t. Consequently

       ||ℐ_A(t)Δ_K|| ≥ c(||Δ_1||+t||Δ_0||).

Now choose t a sufficiently small fixed multiple of S, so the rotated center lies in the allowed radius-S/2 parameter ball. Around it take an aggregate ball of radius κS (κ small, reference-specific). It fits inside the allowed domain and preserves the strict winner choices throughout A. On A all support derivatives are ordinary smooth angular score derivatives, with a fixed Lipschitz bound; compared to the center derivative, they change by O(κS) throughout this ball. For two parameters v,w in it, integrate the derivative along their segment, restrict the relative support norm to A, and separate hard and soft increments. The hard derivative part has norm≤C||Δ_H||. The soft derivative difference from its centered value has norm≤CκS||Δ_K||, absorbable in the displayed lower by choosing κ small. Therefore

       ℛ(v,w)≥ c'(||Δ_1||+S||Δ_0||)−C'||Δ_H||.

Multiply by τ≤1. The internal disagreement metric already controls ||Δ_H||, and the relative part is controlled by full disagreement through the sibling metric. Consequently on this actual contained radius-Θ(S) ball,

       D_full(v,w)≥c''[||Δ_H||+τ||Δ_1||+τ S||Δ_0||].

This lower on a contained ball is sufficient for the information theorem; it does not assert that along the exactly synchronized submanifold the common mode becomes visible (it does not).

Packing that ball in the three fixed orthogonal parameter subspaces gives pairwise full decision distances >2δ with cardinality at least c_fixed(1+S/δ)^r (1+τS/δ)^k₁ (1+τS²/δ)^k₀. Any arbitrary common label decoder has disagreement-triangle property, hence cannot cover two packed stocks. Taking logs and matching the upper from Section 3 proves the theorem.

## 6. Independent exact planar controls

The replay uses 12 actual rational circle stock families with odd triangles and even 4-, 6-, and 8-vertex polygons, all strict-origin interior. It enumerates combined true polygon decision cells by sorting exact rational midpoint directions and constructs actual support-derivative columns over their intersections; ranks use exact rational elimination. Five identical-even geometry families have gauge rank one and seven other families rank zero, including unequal even polygons and mixed odd/even choices. Across 81 query cells the rank equals the theorem's classification.

For the five gauge-positive families the replay independently constructs the relative support derivative matrix on one actual original winner patch, uses first-group hard rotation derivative for the common gauge column, and confirms the predicted rank opening versus the unperturbed visible columns. It also performs 20 actual pairs of rational small rotations and alternating shifts through scales 1/16,...,1/1024, verifies that each internal even polygon retains exactly its respective current boundary rays under alternating motion, and checks that the difference between group support changes is nonzero of quadratic order in the chosen angular parameters. Total 462 exact rational assertions. The continuous strict-patch and packing arguments, not the finite examples, prove the uniform stock-specific entropy scale.

The strict origin-interior hypothesis is essential to the simple classification proof: it excludes opposing vertex locations on the same winning-region overlap despite equal tangential directions. No exterior-origin polygon gauge classification is claimed here.
