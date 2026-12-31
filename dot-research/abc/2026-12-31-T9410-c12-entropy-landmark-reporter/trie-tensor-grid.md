# Exact lex range reporting after entropy landmarks, with a constructive tensor-grid bank

This gives a concrete fixed-dimensional engineering theorem complementing the rank certificate of packet 93. The first part is a real dyadic range reporter with explicit query work and storage, not an unaccounted range-report oracle. The second supplies an efficiently specified actual landmark bank on a restricted but useful regular tensor-grid model, including distant external queries and exact ties. The rational replay tests implemented point/cell predicates and that model only, not general entropy-net construction or production latency.

## 1. Input, storage, and exact lex reporter

Let d≥2 be fixed, N physical labels in a bounded root box normalized by a Euclidean similarity into [-1,1]^d, with distinct fixed IDs, repeated positions allowed. Extend the containing root to a finite union of depth-zero grid cubes, e.g. [-2,2)^d to avoid the outer positive boundary. Use the untranslated half-open dyadic hierarchy to depth
\[
 J=\lfloor\log_2 R/d\rfloor,\quad R=N/k\ge2,\quad r_J=2^{-J}.
\]
Keep its occupied nodes, a standard fixed branching (2^d) trie. The labels are sorted by the Morton key of their actual leaf grid coordinates, then ID; each occupied hierarchical node has a contiguous interval of original labels in that layout and pointers to its occupied children. The half-open ownership assigns every original point to exactly one cell even on dyadic walls. Total storage is \(O_d(N+2^{dJ})=O_d(N+R)\) words (plus the landmark list if not already indexed by label). This ordinary count treats fixed-dimension coordinates and their labels as stored words; it is not a bit-complexity or a disk-page guarantee. A sort-based construction of the trie and intervals uses O(N log N) comparisons of Morton keys, separate from the construction of the entropy landmarks.

For a query q and lex cutoff (r,z) as in 93, traverse the actual trie as follows. Compute the minimum and maximum squared Euclidean distances from q to the **closed cube** corresponding to each visited half-open cell. These are exact separable coordinate calculations: the minimum uses nearest points of the interval in each coordinate and the maximum the farther endpoint. If the minimum exceeds r², skip the whole node. If the maximum is strictly below r², emit its entire stored label interval without inspecting individual distances (each label is strictly inside irrespective of ID). Otherwise it is a boundary node. At a non-leaf boundary node inspect its occupied children; at a leaf boundary node test every actual label's squared distance and, on exact equality, its ID against z.

Both strict tests are necessary for lex ties. Equality to the minimum cannot be discarded because a label at the touching face may have admissible ID. Equality to the maximum cannot be accepted wholesale because a boundary label may have a disallowed ID. The closed geometric cube is used only for conservative bounds; actual label ownership is always half open. A node classified as boundary has minimum ≤r²≤maximum, so its closed cube meets the true sphere by continuity and connectedness. The algorithm therefore reports the exact lex trace (including radius-zero cases and arbitrary repeated coordinates), with no false omission or false inclusion. For a lex cutoff supplied by the t-th nearest landmark of 93, the number of returned labels is at most k and the reported set includes the original exact top-t.

## 2. Real sphere-tube bound, including arbitrary distant centers and radii

In a bounded root neighborhood, the number of grid cubes of side \(h=2^{-j}\) whose closures meet any actual sphere of radius \(\rho\ge0\) is \(O_d(h^{1-d})\) uniformly over the sphere center and radius. To see this, all such cubes are contained in the Euclidean distance-\(\sqrt d h\) tube of that sphere inside a slightly enlarged bounded root box. A sphere patch inside any fixed bounded box has \((d-1)\)-area bounded by a dimensional constant, uniformly in the center and radius. If the radius is comparable to or smaller than the containing-box diameter this follows by taking the full sphere area. Otherwise fix a patch point and include the patch in the corresponding sphere cap of bounded Euclidean chord radius. For radius much larger than that chord, the cap is a graph over the tangent plane with uniformly bounded gradient and bounded projected diameter, yielding the required area bound. These cases also cover patch absence.

Integrating that uniform area bound over concentric spherical shells of radii between \(\max(0,\rho-\sqrt d h)\) and \(\rho+\sqrt d h\), the root-restricted tube has volume O_d(h), by polar coordinates about the actual center. At radius zero the tube is simply a small Euclidean ball, with volume O(h^d), also within the bound. The grid cubes have disjoint interiors of volume \(h^d\). This proves the asserted boundary count, without assuming the query center is inside the stock or that the radius is comparable to the stock diameter.

The total number of visited trie nodes is therefore \(O_d(\sum_{j=0}^J2^{(d-1)j})=O_d(R^{1-1/d})\): inspect the fixed number of roots, and only a boundary node can cause inspection of children. Accepted full intervals cost O(1) to identify and then one unit per emitted label (or whatever actual output representation is required). In particular one does not descend into a wholly included subtree merely to count or locate its labels.

At depth J the number of scanned boundary cells is at most \(C_d R^{1-1/d}\). If \(M_{\max}\) is maximum label occupancy of any untranslated depth-J cell, the number of boundary-label distance tests is at most
\[
 C_d M_{\max}R^{1-1/d}.
 \tag{1}
\]

## 3. Entropy-controlled boundary-label work

The same count gives a deterministic alternative even when individual leaf occupancies are very uneven. Let \(\mu_X\) be the original label counting measure, and let p be its mass in the union of all boundary leaf cells. Let the reference law on the depth-J grid be uniform over **all** cells of the fixed depth-zero root union, including its empty cells. Its root volume V_d is a fixed constant. The reference mass v of that union is at most
\[
 v\le C_d 2^{-J}\le C'_d R^{-1/d}.
\]
The relative entropy of the actual counting law's grid distribution to this reference is exactly \(dJ\ln2-H_J(\mu_X)+\ln V_d\), at most \(E_R(X)+C_d\) by the monotonicity of volume entropy deficit and the definition of E in 92. Log-sum under the two-class partition into boundary and nonboundary cells yields the binary lower
\[
 E_R+C_d\ge p\ln(p/v)+(1-p)\ln((1-p)/(1-v))
 \ge p\ln(1/v)-\ln2 .
\]
The last inequality uses nonnegativity of the second reference cross-entropy term and binary entropy at most ln 2. If v=0 there is no boundary cell mass; for large R, \(\ln(1/v)\ge c_d\ln R\). Bounded R is absorbed by the generic all-label bound. Thus
\[
 N p\le C_d N E_R/\ln(2R).
 \tag{2}
\]
Only **actual label counts on all boundary cells**, not just their output candidates, are charged in (1),(2). A single exceptionally heavy boundary cell cannot be disregarded; it is included in p and in maximum occupancy.

For a lex rank cutoff from 93 choose t≤k/2, and let \(M=|L|\) be that theorem's landmark count \(O_d(t R\min(\ln(2R),E_R))\). Compute exact squared distances to all landmarks and select their t-th lex minimum by linear-time selection (or sort, at its separately larger comparison cost). Apply the exact trie reporter. The returned ≤k labels can be ranked exactly to obtain the original full-stock top-t, with linear selection followed by sorting the t retained labels if sorted output is requested. A conservative arithmetic-operation / distance-test bound with linear selection is
\[
 O_d\!\left(M+R^{1-1/d}+k+t\ln(2t)
 +\min\{N,\ N E_R/\ln(2R),\ M_{\max}R^{1-1/d}\}\right).
 \tag{3}
\]
This explicitly accounts for scan of boundary labels, and for the ≤k actual candidate labels (some already have exact distances from the boundary tests). Lex cutoff and reporting uses true squared comparisons; exact rational bit growth or floating-point certification overhead is not charged by a real-arithmetic count.

For example, for a family with \(E_R=O(1)\) at \(R\asymp N^\alpha\), fixed \(0<\alpha<1\), t fixed, (3) is \(O_d(N/\ln N)\). Even \(E_R=o(\ln R)\) gives a sublinear bound in this regime. These are actual worst-query-count bounds under the specified occupied-volume entropy hypotheses, not statements about arbitrary input distributions. If the leaf occupancy satisfies \(M_{\max}=O(N/R)\), then \(E_R=O_d(1)\) as well: every finer same-grid cell at the required constant-offset depth has at most this mass, so its log density is uniformly bounded. In that balanced case choosing \(R\asymp N^{d/(d+1)}\) for fixed t gives \(O_d(N^{d/(d+1)})\) work, with range-output cutoff \(k\asymp N^{1/(d+1)}\). This is an exact geometric model in low fixed dimension, not a universal high-dimensional ANN index.

The general landmark set of 93 is an existence construction using local finite-VC nets. Its construction, or separate certificate/enumeration of all finite lex traces, is an **offline** cost not included in (3); no efficient arbitrary-stock optimal net builder has been proved here. The trie construction/storage itself is the explicit one above. We next give a restricted model where the landmark bank also has a simple direct construction.

## 4. Constructive tensor-grid landmarks, with ties and far external queries

For the complete integer tensor grid \(\{0,\ldots,m-1\}^d\), N=m^d, let 1≤s≤m be an integer stride. The coarse coordinate list is the multiples of s in [0,m−1], adding m−1 if not already present. The landmarks L are its entire Cartesian product, with the original data IDs at those positions. Their count is \(O_d(N/s^d)\). They can be constructed directly from the grid indexing without any VC-net search. For every external q and \(1\le t\le |L|\), let r_t be the physical distance to its t-th exact lex landmark. Then even counting *all* distance ties on that sphere,
\[
 |\{p\in\{0,\ldots,m-1\}^d:|p-q|\le r_t\}|\le C_d t s^d.
 \tag{4}
\]
The proof is independent of q, t, and the original IDs.

For each axis, map a fine integer coordinate x to the nearest-to-x coarse value lying between q_i and x if one exists; otherwise map it to the closest coarse coordinate to q_i (arbitrarily fixing a coordinate tie). The maximum coarse gap is s. Thus the mapped coordinate has distance ≤s from x, and its squared distance to q_i increases by at most s². In the first case the squared distance does not increase. In the second case either the two values lie in a single coarse gap containing q_i, or x is an endpoint; the included coarse endpoints guarantee that a query outside the coordinate range always had a coarse value between it and x. Hence the bound also holds at arbitrary external distances. Each coarse coordinate can be assigned at most 2s+1 fine integers, so the full product maps every fine point within distance r_t into a coarse point with squared distance at most \(r_t^2+d s^2\), with fibers at most \((2s+1)^d\).

To bound the expanded coarse count, fix in each coordinate one closest coarse index to q_i. Put \(B=d+4\). If an expanded coarse point differs in some axis from that axis's closest coarse index by at least B index positions, move exactly B index positions toward it along that axis, leaving the others unchanged. The sequential squared coordinate distances cannot increase while moving toward a closest coarse position, by monotonicity of the quadratic on either side of q_i. Of these B traversed gaps at most one is the short terminal gap (if it was added), and at most one crosses q_i. Each remaining complete noncrossing gap has length s and reduces squared distance by at least s², since for two points of distance a and a+s on the same side the squared difference is \(2as+s^2\). Thus the decrease exceeds \(d s^2\), putting the modified coarse point **strictly closer than r_t**. This is strict even if the original expanded point was at its largest allowed squared radius. The number of coarse points strictly closer to q than r_t is at most t−1, regardless of the tie ordering. Each such modified coarse point has at most \((2B+1)^d\) possible preimages of this bounded-index move (choose any one qualifying axis deterministically).

All expanded coarse points not in that case have every axis index within B of a closest coarse index; there are at most \((2B+1)^d\) of these total. Hence the expanded coarse count is at most \((2B+1)^d t\). Multiplying by the fine-coordinate assignment fiber bound proves (4), for example with the explicit loose constant \(C_d=3^d(2B+1)^d\) for s≥1. No near-boundary or external-gradient approximation is used.

Consequently the direct tensor landmark bank supplies a t-th landmark cutoff of rank at most \(C_d t s^d\) including all tied points; its exact lex cutoff contains the original top-t as always. If this rank cap exceeds N use the all-label cap. For fixed d,t and large m, take \(s\asymp m^{1/(d+1)}\) and \(k=\min(N,\lceil C_d t s^d\rceil)\), and use the trie at \(R=N/k\). The actual depth-J lattice cell loads are \(O_d(N/R)\), because a side length on the original grid is \(O_d(mR^{-1/d})\) (up to the fixed root normalization factor). Thus the explicit landmark scan plus reporter of Sections 1–3 uses \(O_d(N^{d/(d+1)})\) work for fixed t. The count includes actual boundary-label scans and emitted candidate labels, with grid bank construction and Morton sorting explicit and offline. The constant from (4) is intentionally loose; for bounded small grid sizes the resulting all-label fallback is legitimate. This exact tensor-grid theorem is not claimed for nonuniform or arbitrary high-dimensional ANN data.

## 5. Independent exact rational replay

The accompanying check.js implements a small 3D integer-numerator reference. Physical coordinates and external queries have common denominator 4; all squared distances and cube lower/upper bounds are exact safe integer arithmetic on the tested domain. It uses actual Morton-sorted original labels and recursively stored contiguous trie intervals. The reporter follows precisely the strict outside/full-inside/boundary predicates above, with lex ID comparisons on equality.

Three regular integer grids (12³,20³,32³ labels; independently permuted IDs) use explicit tensor stride 3,4,5 landmark banks. Over 126 queries per grid, including very distant corner/edge/face queries, exact half-grid ties and inside points, it compares top-1, top-2 and top-5 reported answers with the full exact labeled scan. It verifies equality of the entire reported lex cutoff set with the full-scan prefix, not only recall of the first result. For each t it records the actual cutoff rank, inclusive sphere count, boundary-label tests, emitted labels and trie visits. A separate arbitrary-label stock of 300 labels including 40 coincident original positions tests 48 cutoffs with exact ID ordering, including radius-zero and equal-distance boundary traces. Finally exact one-axis maps and strict cost-decrease inequalities in the proof of (4) are checked on regular lists with potentially shorter terminal gaps and distant coordinate queries. These are deterministic exact checks, not timings or comparisons on real embedding workloads.

The replay's trie depth is chosen near the natural stride scale (floor(log2(m/s))), rather than from the deliberately loose universal constant in (4); correctness of the actual reporter and observed rank counts is independent of that depth. The asymptotic theorem above uses the certified rank cap, while recorded small-test rank/scan ratios are observations only. See results.json for the fixed replay output. No claim about general 93 entropy-net construction, production HNSW/TriviumDB recall, Windows performance, physical I/O or GPU throughput is made.
