# A true determinant-residual oscillation law for free 3D ball nets

This provides a new geometric inverse for any genuinely full-log hard stock. It extends the two-level lex/K-lifting case using actual one-coordinate residual sign oscillation, not approximate scalar scores. It does not assert that bit precision controls the oscillation; that is a new concrete C2 target.

## 1. Actual physical residuals and the ordered defect parameter

Let P_1,…,P_N be arbitrary GP real points in three-space, in ANY chosen label order. Choose ANY generic orthogonal projection onto a plane so that the actual projected points A_i∈R² have no collinear triples. Write coordinates P_i=(A_i,h_i) in a fixed corresponding orthonormal frame. For each triple of labels J and w∉J, define σ(w;J)∈{−1,+1} as the sign of the actual vertical height residual of P_w over the genuine affine plane through the three sites in J. Their projected noncollinearity makes the plane a height graph. For each tetrahedron K and w∉K let η(w;K)∈{−1,+1} be the sign of the actual inside/outside Euclidean sphere power of P_w relative to the true ordinary circumsphere of K, using positive for outside. Both residuals are never zero by GP.

Choose two arbitrary global sign schedules s_i,r_i∈{−1,+1}; they may be optimized, and are fixed across all certificates. For each ordered triple a<b<c define two binary sequences:
       F_1(w)=s_w σ(w;abc),         w>c;
       F_2(w)=s_c σ(c;ab w),         w<c, w≠a,b.
For each ordered tetrahedron a<b<c<d define
       G_1(w)=r_w η(w;abcd),         w>d;
       G_2(w)=r_d η(d;abc w),        w<d, w≠a,b,c.
Every occurrence is a genuine physical comparison, including the exchanged support cases; these are not side predictions based on an ideal lex model. In each sequence take w in the actual stock order, omitting the forbidden support indices. Let L≥1 bound the number of contiguous equal-sign runs in EVERY one of these four classes of sequences. The arbitrary schedules remove global alternating patterns, so L=1 includes stock-wide alternating-height lex lifts, rather than artificially charging each such height sign change.

## 2. Theorem

There is a universal C with
            τ_k(P) ≤ C R min{k, L[1+ln ln(4+RL)]},   R=N/k.    (1)
If L=1 the bound improves to τ_k(P)=O(R) (no log-log necessary).

In particular if τ_k(P)≥c R ln R for a fixed c>0 and R→∞, then FOR EVERY choice of the stock order, generic actual planar projection, and two global sign schedules, some actual residual sequence above has at least Ω_c(ln R/ln ln R) sign runs. This follows from (1); if L≥R the conclusion is immediate, and otherwise ln ln(4+RL)=O(ln ln R). Mere coordinate ordering or alternating-height normalization cannot remove such hard physical oscillation. This is necessary, not sufficient, and not yet a short-bit theorem.

## 3. Exact two-step determinant decomposition, now with arbitrary defects

Write D4(a,b,c,w) for the actual determinant with rows (1,P) at these four labels, and O(a,b,w)=sign orient(A_a,A_b,A_w) for the actual planar side sign. For a true support sphere of ordered tetrahedron a<b<c<d let F=sign D4(a,b,c,d). The in-sphere determinant in the lifted paraboloid can be computed by subtracting the height hyperplane through the four support points or alternatively through a,b,c,w. Expanding only the nonzero residual row in each case gives, for w<d not a support:
         true inside  iff  η(d;abc w) sign D4(a,b,c,w)=F.       (2)
For w>d, true inside is simply η(w;abcd)=−1.

For w<c not a,b, subtract the actual affine height plane over projected labels a,b,w instead from D4. The only residual is at c, with expansion sign minus:
         sign D4(a,b,c,w)=−σ(c;ab w) O(a,b,w).
For w>c, subtract the plane through a,b,c:
         sign D4(a,b,c,w)=σ(w;abc) O(a,b,c).
Thus (2) separates into the following three exact actual ranges:
* w<c: true inside iff −r_d s_c G_2(w) F_2(w) O(a,b,w)=F. Partition this prefix into the constant sign runs of G_2 F_2. Within each run the true incidence is precisely one planar open halfplane in A intersected with that label interval.
* c<w<d: true inside iff r_d O(a,b,c) G_2(w) F_1(w) s_w=F. Partition this middle interval into the constant sign runs of G_2 F_1. Within each, membership is the fixed sign class s_w=+1 or s_w=−1.
* w>d: true inside iff r_w G_1(w)=−1. Partition this suffix into G_1 runs and use the fixed appropriate r sign class.

The product of two binary sequences with at most L runs each has at most 2L−1 runs: its change locations belong to the union of the two sets of change locations (and restricting to a contiguous segment never increases this count). Thus the first two parts use at most 2L−1 pieces each, and the last at most L. Omitting a,b in the first segment causes no spurious point when we turn a run into an ordinary full label interval: both A_a and A_b are on the planar boundary and the halfplane is strict. The support c,d are excluded by the segments themselves. Hence EVERY actual circumsphere conflict is exactly the union of at most 5L physical ranges, each an interval-halfplane or an interval restricted to one of the fixed s/r sign schedules. There is no approximation, false-positive exception or mass replacement.

For an oriented actual plane through a<b<c, use the same D4 identities. The w<c part decomposes into at most L interval-planar-halfplanes via F_2; the w>c part into at most L interval∩s-sign ranges via F_1. Thus every oriented hull-facet-type conflict has at most 2L such physical components.

## 4. Strong-net implication and the L=1 endpoint

Take a strong net on all projected actual labels for interval-halfplanes of size ≥ceil(k/(20L)), using the preceding exact order-boundary log-log theorem. Include also such nets for plain index intervals restricted to each of the two s sign classes and two r sign classes, by regularly spacing selected ranks within the class. Duplicate labels in different classes are harmless. Include four arbitrary actual original seeds so every sample hull spans three-space; for tiny k relative to L use all N. Total cost is
                      O(LR [1+ln ln(4+LR)]).
A missed original k-heavy ordinary ball is covered by at most four actual active circumsphere/hull-halfspace conflict certificates of this selected S, via the true finite-and-ray Voronoi conic Carathéodory lemma. Each actual certificate conflict misses S. By §3, split these four full conflicts into at most 20L components of the stated range types. Some component contains at least ceil(k/(20L)) original physical labels; it must be hit by the constructed S, contradiction. This proves (1) after also allowing all N labels. Closed original ball traces use a fixed strict representative preserving the exact trace.

If L=1, the first (w<c) piece of every actual sphere or plane is a true planar halfplane on an entire label prefix, never an arbitrary interval. The middle and suffix pieces are only simple intervals in fixed sign classes. Thus the earlier linear prefix-halfplane theorem replaces the log-log net, giving O(R). This covers signed double-lex geometries even if the actual outer sphere-residual schedule r_i changes sign. In fact if just the swapped-site sequences F_2,G_2 have one run for all supports, a globally constant earlier-support residual sign exists for every new label: for fixed c, the graph of triples among earlier labels connected by swapping one element is connected, and F_2 constancy means a swap sharing two labels preserves σ(c;J). The same connected Johnson graph argument on earlier four-sets applies to η(d;K) using G_2. One can therefore choose s_c,r_d so that all defect sequences are +1, i.e. the stock is exactly signed successive lex with respect to the chosen projection/order. The previously proven positive sphere-lex Gonska–Padrol model is an important particular case.

## 5. Scope and independently checked physical identities

This theorem is an actual full-log inverse, but the arbitrary short-bit C2 stock might not admit a low-oscillation ordering/projection. Ordinary dense graph counts or coordinate range alone say nothing about these exchanged-site sequences. Establishing a nontrivial universal order/schedule with low residual run count under extra geometric assumptions is now a precise target. A stock with high oscillation and nevertheless easy strong nets does not contradict the theorem.

Run check.js. Four arbitrary real integer GP 3D stocks with independently random sign schedules, and two actual integer signed-height lex/positive-sphere-lex stocks with known schedules, generic actual planar projection. It checks 520 physical plane supports and 812 actual sphere supports, 3,224 residual run occurrences, 9,616 true plane side signs, 7,588 genuine ordinary sphere powers against the exact decompositions, 5,129 physical component-subset incidences, and 1,852 component count bounds. The arbitrary GP stocks have observed L=4,6,6,4 respectively and the two true lex stocks have L=1 exactly (maximum actual nonempty pieces 2). These are independent integer controls for the determinant identities and partitions, not validation of a bit-height→oscillation hypothesis.
