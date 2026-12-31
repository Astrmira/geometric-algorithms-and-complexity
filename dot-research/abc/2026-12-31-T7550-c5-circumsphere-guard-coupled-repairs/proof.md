# Circumsphere separator and exact coupled repair capacity (ordinary finite geometry)

## Scope

Let P be a finite d-dimensional Euclidean stock in affine and full lifted general position (every d+1 original affine rows and every d+2 paraboloid rows independent). A minimal absent target T is a subset that is absent as a strict ordinary ball trace while every proper subset is present. Its single-deletion repair set Rep(T) is the set of outside labels whose deletion makes T true, equivalently labels b with T+b true. Use the previously established complete physical Radon guard, Delaunay repair-star, common-center and polar upper regular subdivision theorems. The following supplies new cross-size geometric and label conditions. It does not settle the unrestricted three-space H(16,3) question.

## 1. The complete circumsphere of a nearly maximal repair core recognizes EVERY obstruction

Fix k=|T|, 2≤k≤d and R any d−k+1 element subset of Rep(T). J=R∪T is a full physical affine simplex on d+1 labels. Its unique ordinary circumsphere has center c* and radius r*. Let I be the outside labels strictly inside that sphere, and O those strictly outside; lifted GP excludes further ties. Then the complete family of minimal physical Radon guards of T is exactly

{R∪{w}: w∈I}.

Recall that a guard is the low side of an actual affine Radon circuit on d+2 labels, whose high side is all of T and whose high weighted mean of squared norms strictly exceeds the low mean. For a minimal absent trace the complete guard theorem says that T is absent exactly in the presence of such guards; a deletion list repairs T iff it intersects all its guards. As every repair label lies in every guard and the low side has d−k+2 labels, every guard here is R plus one additional w. If it is a guard, its strict signed squared-norm gap implies w is inside the sphere through J since all J are tied there.

For the converse let w be inside. Express w in the unique affine barycentric coordinates μ_i of J, so Σμ_i=1. Write g_w(c)=||c−w||²−||c−t₀||² where t₀∈T is fixed; use this notation for every other label too. For any common tie center of T, affine linearity in c and the barycentric equations imply

g_w(c)=g_w(c*)+Σ_(r∈R) μ_r g_r(c).

Indeed offsets involving squared norms cancel when subtracting the equation at c*; the gaps of all T vanish and those of R vanish at c*. For each r∈R choose c_r in the deletion stock with T tied and every other retained outsider strictly farther (available by the lower support induction applied to the true T after deleting r). Thus g_w(c_r)>0, and g_s(c_r)>0 for s≠r in R, while g_r(c_r)≤0. By the earlier max-min common-center lemma, a convex combination with all strictly positive weights λ_r of these centers has every R gap equal and strictly negative. Set M=(g_s(c_r))_(r,s). Off-diagonal entries are strictly positive, the positive λ-weighted sums of columns are strictly negative, and therefore the diagonal entries are strictly negative.

For completeness this sign system gives a short exact inverse lemma. Write M=B−D with nonnegative off-diagonal B (zero diagonal) and strictly positive diagonal D. The weighted column norm of BD⁻¹, using the positive weights λ, is strictly less than one by λᵀM<0. Hence (I−BD⁻¹)⁻¹=Σ_(n≥0)(BD⁻¹)^n entrywise nonnegative with diagonal at least one. Since M=(BD⁻¹−I)D, its inverse is entrywise nonpositive with strictly negative diagonal. The preceding affine equations give (M μ_R)_r=g_w(c_r)−g_w(c*)>0, because w is inside at c*. It follows that μ_s<0 for EVERY s∈R.

The physical affine dependence has coefficients μ_i on J and −1 on w. Full affine GP makes all nonzero. Its signed squared norm sum is

Σ_(i∈J) μ_i||p_i||²−||w||²=−g_w(c*)>0.

Every positive coefficient is on T; at least one exists by Σμ_i=1. If the positive side were a proper subset of T, the strict signed norm gap would obstruct that proper ordinary trace, contrary to minimality. Consequently all μ_t>0. The relation is precisely the asserted full positive Radon guard T vs R+w. This proves the exact iff, including all blockers not necessarily Delaunay neighbors of R.

Consequences: I≠∅. If |I|=1, its sole member is the extra repair b and Rep(T)=R+b. If |I|≥2, Rep(T)=R. This follows from the intersection of all guards. For arbitrary outside deletion sets, when no member of R is deleted, T becomes a true trace exactly when every site in I is deleted. Thus a single ordinary circumsphere supplies this exact deletion-control class, not merely a sample of obstructions.

## 2. One same-side rule for all target cardinalities (two lifted orientation bits)

Keep the same R and T. Every other minimal absent target U repaired by all members of R (of any allowed size 2≤|U|≤d+1) satisfies

NOT (U intersects I AND U intersects O).

Recall the fixed polar Q_R in the k-dimensional common tie space of R. Each link vertex is the positive rescaling p_w=2Proj_W(w−r₀)/α_w for a reference strict exposing center c₀ and strictly positive gap α_w. All minimal missing target vertices are actual nonzero link vertices and each such target is a simplex upper regular face of the same polar subdivision. The polar hyperplane through p_t, t∈T, is exactly p·(c*−c₀)=1. Indeed c* ties R+T, and their affine independence makes that hyperplane unique and excludes the origin. The linear identity α_w[1−p_w·(c*−c₀)]=g_w(c*) identifies its two sides with the actual sphere's sides, without approximation or independent projection assumptions. T is a full simplex section of Q_R across its interior (the preceding split theorem). If U has vertices strictly on both sides, a point of relint(conv(U)) lies on this separating plane. It belongs to the complete section conv(T). Since T and U are faces of the same face-to-face projected subdivision, their intersection is a common face of both. An intersection containing a relative-interior point of U must contain all U, impossible if U has vertices off the plane. Thus the crossing is forbidden.

In literal determinant terms, choose ONE fixed order on J=R+T. Let D_w=det(rows (1,p,||p||²) for ordered J, then w). Subtract the linear sphere interpolation from the last column: D_w=det((1,p)_J)·g_w(c*). Therefore in any valid repaired U, the signs of D_u and D_v are equal for any two u,v∈U\T. This is a simple two-lifted-bit equality clause, unlike the earlier five affine-orientation-bit nonalternation test which only compared pairs sharing d−1 repairs. It can be passed directly to a finite candidate orientation system once the relevant absent/true indicator conditions are mandatory. It is a necessary condition, not a sufficient realizability test. The origin belongs to the outside side; for boundary R the artificial origin can be the only polar vertex there, so separation into two NONEMPTY real label groups is guaranteed only for interior R or when a genuine outside link vertex is separately known.

In d=3, k=3, R={a}, let M_a be the graph on actual Delaunay neighbors of a with edge {u,v} iff uv is absent and uv+a a true trace. For a minimal absent triangle T repaired by a, deleting T vertices disconnects M_a across the in-sphere/out-sphere partition whenever both label sides are nonempty. The inside side always contains a true link vertex because the split crosses the interior of Q_R and the artificial origin is on the opposite side. On interior a the outside side also contains a true link vertex. This conditional separator is an additional physical constraint on abstract candidate trace tables.

## 3. Maximal ears isolate ALL target sizes, label-only

If T reaches its maximal possible repair cardinality d−k+2, let b be ANY of its repairs and take R=Rep(T)\{b}. As above its sphere has I={b}. If some other minimal absent target U repaired by R contains b, the same-side theorem forces U⊂T+b. But T+b is a true ordinary trace. If U contains all of T plus b it is T+b itself, also true; if U omits any label of T it is a subset of R+b plus a proper subset of T, which is a genuine Delaunay simplex face by the repair-star theorem for the full repair set. All subfaces of such a simplex are true. Hence no such U can contain b.

For three-space H16 this recovers the earlier saturated missing-pair triple-repair ear isolation, but also excludes any minimal absent triangle containing the omitted third repair and repaired by the other two. And for a maximal missing triangle T with exactly two repairs a,b, **no missing pair bw can be repaired by a**, and no other minimal absent target containing b of any size is repaired by a. The corresponding symmetric statement holds with a,b exchanged. The result makes direct negative clauses on logical trace labels (no unknown orientation bits necessary in the maximal case). An explicit example of its antecedent at k=3 needs all three pairs of T true, T absent, T+a and T+b true, bw absent and bw+a true. Such a combination is impossible. These clauses concern actual inclusion-minimal absence; one must not apply them to arbitrary nontraces.

## 4. Coupled three-space capacity of pair repairs and triple repairs

Fix an actual site in three-space. Put v=its true Delaunay link vertex count, h=its hull link vertex count when a is boundary, t=the number of minimal missing triples repaired by a, and m=the number of missing pairs repaired by a. For interior a:

m≤binom(v−3−t,2).

For boundary a:

Let B=v−3−t≥0. Then m≤binom(B+1,2)−(v−h−t) when h≥4 or t=0; otherwise m≤binom(B+1,2). In either case also use the independent original capacity binom(v−2,2)−(v−h); the minimum can be taken.

Proof: Q_a is a simplicial 3-polytope with V=v or v+1 vertices (extra artificial origin in the boundary case). Split it along all t actual full triangular sections. These cut planes face-to-face and introduce no new vertices. Every cell remains simplicial, because a triangular cutting face is new and any old boundary triangle is not cut across its relative interior: the section's boundary is already on the original boundary. Equivalently each split polygon is whole, its three edges are original boundary edges, certifying no original face edge is subdivided. Its final cells C_i with V_i vertices satisfy Σ(V_i−4)=V−4−t. By the common upper subdivision, any pair repaired by a is wholly in one of these cells. Its projected segment cannot be a boundary edge of Q_a: that would be an actual lower face R+pair, implying the pair itself true; an edge incident to artificial origin is not a target. A new interface between cells has edges already on the original boundary. Thus every missing pair is an interior chord within exactly one cell. A simplicial three-polytope of V_i vertices has exactly 3V_i−6 boundary edges by Euler and triangle incidence, leaving at most binom(V_i,2)−3V_i+6=binom(V_i−3,2) possible interior unordered vertex-pairs. We need not assume every such candidate is a real repaired pair.

Writing q_i=V_i−4≥0 and F(q)=q(q+1)/2, the possible pair count is at most ΣF(q_i), itself at most F(Σq_i) by convexity or pairwise expansion. This gives the interior inequality. In boundary case a unique cell C_o contains the origin and all its h hull neighbors (by the hull-star theorem). Its contribution must exclude the V_o−1−h=q_o+3−h nonedge chords involving origin. Thus with B=v−3−t, H=h−3, B≥q_o≥H≥0,

m≤F(q_o)−(q_o−H)+F(B−q_o).

The right side is convex in q_o and its endpoint maximum is max{F(H)+F(B−H), F(B)−(B−H)}. The difference second minus first is (H−1)(B−H). If H≥1 the second dominates, giving the stated correction B−H=v−h−t. If H=0 the first dominates and equals F(B). When t=0 the unique cell forces q_o=B regardless, yielding the stronger t=0 correction. The independent no-splits bound is always valid. The sum of these inequalities over actual sites a yields a joint bound on total pair-repair incidences Σ_|T|=2 |Rep(T)|, conditioned on the actual triple-repair incidence distribution rather than treating the two resources separately.

A sharper exact **allowed-pair count** is possible when split sphere signs are known. Start with the label set of Q_a. For each split use its in/out signs to divide the unique current cell with members strictly on both sides, duplicating its three on-sphere target vertices. This gives precisely the final vertex sets by the full-section geometry and noncrossing. The count of all same-cell unordered pairs excluding original boundary edges and artificial origin is

Σ_i binom(V_i−3,2) − [V_o−1−h on boundary, else 0].

Every genuine repaired missing pair belongs to that finite list; its actual count is at most this number. Equality of the count with the number of listed candidates uses no overlap of interior chords across cells (intersections consist of cut faces and their faces and every cut edge is original boundary). It does not assert that all candidates are genuine repaired pairs. This sign-level refinement and the maximal-ear negative clauses are distinct ways to reduce future fixed-label H16 candidates. Neither resolves the free H16 original gap.

## Reproduction

The verifier reconstructs all ordinary sign masks by direct norm-lift ray enumeration and independently by all actual affine Radon circuits, then all single-deletion repair sets. It checks the just proved exact guard-family iff by actual sphere interpolation, every common-repair pair of different or equal sizes against side equality, and each sphere sign independently by oriented lift determinants. It checks cross-size maximal-ear isolation and the 3D pair capacity by constructing all true split cells and the exact allowable chord label list. Four prior highly structured H16/15 stocks, eight higher-dimensional codimension-two references, four additional nontrivial boundary stars, and eight fresh physical ordinary GP integer stocks with saturated triangle repairs coexist with genuinely repaired pairs. The new literal stock coordinates are embedded in verify.py.

Use `python -B verify.py PATH_TO_POLAR_PACKET` (only its banks.json, codim-replay.json, codim.py, core.py dependencies). The EVIDENCE line prints canonical JSON. The previous scripts' generated data are not treated as an oracle for the new truth mask calculations; the only reused material is physical site coordinates.

Exact totals: 24 literal stocks, 249,856 full target masks exactly matched by 19,995 physical affine circuits, 229,012 score signs. 597 exact circumsphere-guard equivalences covering 1,371 guards and 5,323 separately computed lifted determinant signs. 1,130 same-side checks, 500 genuinely cross-cardinality; 318 maximal omitted-ear cases, 612 all-size ear target checks and specifically 78 maximal triangle ear-isolation checks. In 171 actual 3D vertex links with 396 repaired pairs and 251 repaired triangles, the old combined independent pair capacity 2,485 falls to 1,576 after the new coupled count and to 1,383 using the exact sign cells (422 cells in total). All controls pass. The four H16/15 stocks alone give prior caps (418,433,474,355), coupled (286,282,250,223), and exact sign cells (247,236,184,184), respectively. These are aggregate capacities, not counts of actual missing pairs or a global bound at fixed n across all possible stocks.
