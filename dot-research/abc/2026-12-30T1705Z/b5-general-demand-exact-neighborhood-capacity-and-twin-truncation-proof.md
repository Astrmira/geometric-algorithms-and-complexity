# Exact neighborhood-type capacity and sharper twin truncation in the general R19FP plane-demand model

## Statement and relation to current main

This is a follow-up to main commit snapshot chapter paper/geometric-transversals/chapters/19-free-pairs.tex (blob 3956f77ee8907e736cb457b45f790fa4ead380109cf39394b0a8821f0586985a), Theorem R19FP. That theorem establishes exact optimization parameterized by the number k of distinct open neighborhoods of the arbitrary demand graph H; its current proof truncates every equal-open-neighborhood class to at most 32t+3 representatives at budget t and uses a 1+16t bound on distinct first hidden sign sets. We obtain sharper structural bounds, not a change to its existing worst-case quadratic upper/lower order.

The free-placement physical model is unchanged: each old label has a single pole, each paid pair two actual opposite-valued poles connected by its retained matching edge, each comparison/contact wire imposes sum<=0, whole physical graph plane, and the projection equals the prescribed demand H. Two conventions distinguish allowing or forbidding wires directly between old labels.

Define a signed contact set of an old to be its set of actual hidden pole neighbors, equivalently (by taking mates) the set of first hidden signs entered by its old positive source in the reachability model. Its cardinality is its hidden-contact degree, not including any direct old-wire neighbors. The original one-positive test ensures no actual old contact set contains both poles of a paid pair.

### A. Exact total type capacity

For any stock on t paid pairs, under either direct-wire convention, the number of distinct signed contact sets occurring among all actual old labels is at most

    D(t) = 9t−9 for t>=2,  D(1)=3, D(0)=1.

The bound is sharp at every t by actual plane stocks with no hidden comparisons and no direct old-old wires.

In the no-direct-old-old convention, the maximum number k of distinct open neighborhoods realizable at budget t is exactly this D(t). In particular for k>=4 every finite realization needs at least ceil((k+9)/9) pairs, and the explicit family below reaches this inverse bound sharply for its k=D(t). No such k bound is claimed with direct old wires allowed: ordinary planar demand graphs at t=0 can have arbitrarily many distinct rows.

### B. Contact sets inside one independent demand class

Any independent family C of actual old labels (in particular one equal-open-neighborhood class) uses at most one sign per paid coordinate in the union of its signed contact sets. For t>=3 its distinct low hidden-contact-degree sets (sizes 0,1,2) number at most

    L(t)=1+t+(3t−6)=4t−5.

For t=2,1,0 instead L(t)=4,2,1. The *actual number of labels* in C with hidden-contact degree>=3 is at most 2t−4 for t>=2, and zero for t<=1. Therefore the maximum number of distinct contact sets within one independent demand family is exactly 6t−9 for t>=4, and respectively 8,4,2,1 for t=3,2,1,0. The t=3 correction is essential: with only three available signs there is only one possible distinct size-three set, although two distinct old labels may share it. These independent-family type bounds are sharp for actual stocks; the sharp stock's H may be empty, so this is a statement about a realization's capacity, not necessarily its minimum useful number of paid pairs.

### C. Sharper exact-budget equal-row truncation

Without direct old-old wires, retain at most

    C_no(t)=max{1,2t−3}

representatives of each distinct open-neighborhood class (retaining the entire class if smaller).

With direct old-old wires allowed, retain at most

    C_yes(t)=10t−13 for t>=3;  C_yes(2)=9, C_yes(1)=5, C_yes(0)=3.

In each case the truncated demand has a physical realization with at most t paid pairs iff the original demand does. Thus the original FPT-by-k exact optimization goes through unchanged with these smaller multiplicity caps, and the prior finite optimal-value cap 2k²+2k. These truncation thresholds are sufficient; unlike D(t), we do not claim their minimality.

## 1. Plane incidence counts on physical poles

Every actual old word uses distinct paid coordinates: if it contacted both opposite physical poles of a paid pair then its two contact inequalities plus their opposite values would imply y_i<=0. But H has no loops, and assigning just this old a positive a and all other old values −a is an admissible demand vector, so that constraint is impossible.

For t>=2 count different signed contact sets of size two. Keep one actual old witness for each distinct unordered pair of its two actual hidden neighbors. Delete all other old vertices, all direct old-old wires and hidden comparators, retaining all 2t actual hidden poles and all t matching edges. Suppress each kept degree-two old to one edge in the given plane drawing. The resulting graph is simple on 2t actual hidden vertices: duplicate S supports were removed, no support is a loop, and no S edge is a matching edge because an old cannot contact both mates. Hence its total edges are at most 3(2t)−6, including the t matching edges. Thus size-two contact sets number at most 5t−6.

For the actual labels (not just distinct sets) having hidden-contact degree>=3, keep any or all of them and their hidden contact wires, remove all other edges except the retained matching, and contract every paid matching edge. The graph is simple plane bipartite between t paid-coordinate vertices and r actual old labels, each of the latter of degree>=3. It is simple because an old contacts at most one physical pole per paid coordinate. Even if many actual old labels share the same signed contact set, they are distinct vertices of this simple incidence graph, so no deduplication is needed. Euler's bipartite bound gives

    3r <= 2(t+r)−4, hence r<=2t−4.

For the small t=2 case r=0 directly; for t>=3 the usual simple bipartite edge bound is valid for at least three vertices even if disconnected. For t<=1 no such old exists. This actual-label bound is important for restoring twins.

The empty set contributes at most one contact type and singletons at most 2t. Hence for t>=2 the number of all distinct signed sets is at most

    1+2t+(5t−6)+(2t−4)=9t−9.

For t=1 the only types are empty and the two singleton poles; t=0 only empty. This proves the upper D(t) without requiring comparisons to be semantically irredundant or the hidden comparison bank to have no unproductive components.

## 2. Sharp construction and exact neighborhood-type capacity with no direct old wires

For t>=3 take a simple plane triangulation on 2t actual hidden vertices with a perfect matching of its plane edges, for instance a bipyramid over a cycle of 2t−2 vertices. Place one apex on either side of the cycle's Jordan curve on the sphere. Match the first apex with cycle vertex 0, the other apex with cycle vertex 1, and pair the remaining cycle vertices consecutively along the cycle. Use the tetrahedron graph K4 for t=2 with either of its perfect matchings. Retain these t selected matching edges as actual paid edges.

Replace each other triangulation edge by its two-edge path through a new distinct degree-two old label. Because the original triangulation is simple and no replaced edge is a matching edge, each of these 5t−6 old words is a distinct feasible pair using different paid coordinates. Into the interior of every triangular face containing no matching side, add one actual old vertex with three contact spokes to that face's actual hidden vertices. There are exactly 2t−4 such faces: a simple triangulation on 2t vertices has 4t−4 triangular faces, each selected matching edge has two distinct incident faces, and a triangle cannot contain two vertex-disjoint matching edges. The 2t−4 face triples are distinct (for these simple triangulations on at least four vertices) and each uses three distinct paid coordinates, since a triangle containing two mates would contain their matching side. Add one singleton old leaf at each actual hidden pole in a small available physical wedge, and one isolated old label. All edges are plane in the actual drawing, with no hidden comparison or direct old wire. There are exactly 9t−9 different old contact sets. At t=1, one paid pair, both singleton leaves and an isolated old similarly realize three types; t=0 a single isolated old realizes the empty type.

For precision these constructions realize the continuous demand graph associated with opposite signed contact occurrences, not merely a Boolean bank. With no hidden comparators, each paid pair with opposite poles p,q gives the independent interval-extension condition

    max_{old i contacting p} y_i <= −z,
    max_{old j contacting q} y_j <= z

when p's value is z (swap the signs if desired). If both groups are nonempty, such z in the common symmetric interval exists iff every pair of one old from each group obeys y_i+y_j<=0; empty groups cause no constraint and can be lifted by a suitable extreme or available interval point. This remains true even if the common interval's endpoints are open, since the finitely many prescribed actual old values themselves lie in it. Hence H is exactly the graph joining two distinct old words if one requires a pole and the other requires its physical mate. No same-word opposite pair occurs.

When no direct old-old wires are permitted, the R19FP exact reachability relation ensures that two labels with identical actual hidden contact sets have identical demand open-neighborhood rows (starting from the same first hidden signs reaches the same old sinks). Thus k<=D(t) in every realization. In the explicit independent-pair construction the converse holds for its labels: take any two different signed contact sets W,W', choose a pole h in their symmetric difference, and consider the singleton old requiring mate(h), which exists. Its demand adjacency to W versus W' is different, since with independent pairs it is adjacent exactly to words requiring h. This also works when one of the two words equals that singleton itself (the corresponding self-edge is absent, as is membership of opposite h in its word). Therefore all constructed 9t−9 labels have distinct neighborhood rows. Their demand graph cannot be realized with fewer pairs under the no-direct-old-old convention, because D(t) is strictly increasing over nonnegative integer t. This proves the exact k-capacity and the explicit family attaining the inverse cost.

## 3. Independent demand classes use one common side per coordinate

For any independent family C of old labels, set y_i=a>0 for every i in C, and y_j=−a for every j outside C, choosing a positive magnitude inside the nontrivial symmetric interval. This demand vector is admissible: there is no edge internal to C, every cross edge has sum zero, and all other edges sum negative. Its actual physical hidden extension therefore has every hidden pole contacted by a member of C of value at most −a. Thus the union of all such signed contact sets includes at most one of each pair's opposite poles, simultaneously over the entire class. For unused coordinates choose either representative to complete a list of t possible physical poles. This direct continuous argument does not need a feasible Boolean sign extension on unused coordinates, productive pruning, or assumptions on hidden comparisons.

In a given independent class, choose one representative old for each of its distinct size-two sets and suppress them exactly as before, deleting all other poles except these t chosen physical sign poles. This gives a simple plane graph on t vertices, with at most 3t−6 edges for t>=3; t=2 permits one edge, t<=1 none. The possible singletons number at most t and empty at most one. Thus the low-type count is L(t) as above. Independently all actual high hidden-degree labels in the whole realization, hence in this class, number at most 2t−4 (or none for t<=1).

For t>=4 their distinct contact sets number at most 1+t+3t−6+2t−4=6t−9. At t=3 the high distinct sets are at most one, so at most eight total; t2/1/0 give respectively four/two/one. For sharpness t>=4 take any simple sphere triangulation on t selected negative physical poles (start with K4 and add vertices inside triangular faces if needed). Place each independent paid mate as a small leaf in a free sector at its corresponding pole. Replace each triangulation edge by a degree-two old and add an actual three-spoke old inside every triangular face. Add the t singleton leaves and isolated old. All word requirements use only the selected negative poles, so are jointly feasible (assign all selected poles negative) and there is no hidden comparison. The demand graph is empty, hence the entire old set is one equal-open-neighborhood independent class. The face triples are distinct for t>=4, so exactly 6t−9 types occur. For t=3 use a triangle and put a triple old in one of its two faces, since both have the same three vertices; all 8 subsets of those three signs then occur. For t=2 a single edge supplies the doubleton, singleton leaves and empty; the remaining small cases are trivial. This is sharp as a type-inventory bound, independent of the stock's optimal paid budget.

## 4. Exact twin truncation: forbidden direct old wires

The R19FP copying proof uses that equal open neighborhoods constitute independent classes, with complete or empty adjacency between any two classes. Restriction to any subset of old labels preserves the remaining graph because old positive sources and their negative sinks cannot be intermediate on any productive hidden route; deletion also preserves planarity. Retain at most C_no(t)=max(1,2t−3) old representatives of each original class. If the original instance is realizable with at most t pairs, so is the truncated one.

Conversely suppose the truncated instance has a realization with at most t pairs. In the convention forbidding direct old-old wires an old's full physical degree equals its hidden-contact degree. There are at most 2t−4 labels of degree>=3 across the entire realization (Section1, using its actual paid count at most t), so a class of retained size at least 2t−3 must have a degree<=2 representative. For t=0,1,2 every old degree is already <=2, and a single representative suffices. A degree<=2 old can be copied arbitrarily many times through the same physical neighbors, inserting parallel pendant edges or parallel two-edge paths in a thin neighborhood of its old contact drawing, or isolated copies if no contacts. The copies have exactly its demand row and no demand edges to each other because that original label has no self-reach. This restores every multiplicity while staying plane and using no extra pairs. Classes of originally smaller size were not truncated. Hence the exact-budget equivalence follows.

## 5. Exact twin truncation: allowed direct old wires

Remove every direct old-old wire whose demanded reach is already realized via hidden vertices. In the R19FP reachability model an old positive is a source and its negative a sink, so a direct old wire is never an intermediate part of some other old-to-old hidden route. Deleting redundant direct wires preserves every hidden-only reach and the projected demand graph.

After this deletion, for any fixed old label i, its remaining direct old neighbors are exactly its prescribed H row minus the neighbors reachable via its first hidden sign set. Thus two labels in one equal-open-neighborhood class with the same signed hidden contact set have identical entire physical neighbor sets (hidden and direct old neighbors), and equal full degrees. If their full degree is at least three, at most two labels can share this set: three such labels and any three distinct common neighbors form a K_{3,3} subgraph of the actual plane graph. The common neighbors are distinct from these labels, since the class is independent and no self or within-class direct wire occurs.

For t>=3 there are at most 2t−4 actual class labels of hidden degree>=3 by Section1. Among the remaining labels (hidden degree<=2), the independent-class common-sign bound permits at most L(t)=4t−5 distinct signed sets, and each such set can label at most two vertices if the full degree is at least three. Therefore the total number of class labels having full degree>=3 is at most

    (2t−4)+2(4t−5)=10t−14.

One more retained representative suffices to find some full-degree<=2 actual old. At t=2,1,0 all hidden degrees already <=2, so the number of high-full-degree labels is at most 2L(t)=8,4,2, respectively; one more gives 9,5,3. These are C_yes(t).

As before a degree<=2 representative can be drawn in arbitrary multiplicity with its existing full physical neighbors by parallel local paths in the actual plane drawing. This includes direct wires to other old classes, and does not introduce within-class reaches (any such reach would also have been a self-reach of the original representative). Restore original classes one at a time. Before choosing a representative of the next truncated class, remove any currently redundant direct wires again; the class's independent property and identical H rows still hold in the currently expanded demand, and the same counting bound applies since its paid budget has not increased. This avoids assuming that other labels' direct degrees stay fixed while cloning. Thus the truncated instance has a realization with at most t pairs iff the original does.

The truncation suffices for exact FPT by k because the arbitrary-demand original R19FP proof already bounds every finite optimal paid count by 2k²+2k, so the same finite enumeration over the at-most-k classes at each candidate t may use these smaller caps. We neither claim a better general worst-case quadratic budget upper nor an algorithm for unrelated complexity classes.

## 6. Independent exact construction replay

The companion b5-general-demand-type-capacity-replay.js generates actual oriented sphere triangulations for the full-stock sharp constructions (tetrahedron or even-cycle bipyramid) and independent-class sharp constructions (stacked triangulations). It verifies each edge occurs in two oppositely oriented faces, every vertex link is a single connected cycle, Euler characteristic is two, the chosen perfect matching uses actual edges and every actual pole once, and all signed old contact types are distinct and individually feasible. For the no-old-wire construction it builds the exact opposite-sign demand graph directly from the independent matching-pair words, checking all open-neighborhood rows are distinct and that a singleton opposite a symmetric-difference pole distinguishes every pair of different rows. For the independent class it uses the common selected negatives and verifies the exact type counts including t<=3.

Across t=0,...,40 the exact replay checks 7,024 full-stock signed types / distinct neighborhood rows, 828,363 demand pair tests and the corresponding singleton distinction tests, plus 4,566 independent-family types. At t=40 the full construction has 80 actual hidden poles, 234 triangulation edges, 156 faces, 194 doubletons and 76 high triples, and 351 distinct old types / distinct open rows, attaining 9t−9. No search over arbitrary signed banks or graph algorithms is needed for these sharpness controls; their explicit plane embedding and finite support counts are the mathematical certificate.
