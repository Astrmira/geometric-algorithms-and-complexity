# Fixed-rim directed reduction: the exact color-run budget for local sign-ring overhead

## Result and dependency
In the same reduced ordinary planar DAG of the published T3100 fixed-rim bipartite compression (actual disk drawing, old pure sources A and pure sinks B, no old internal transit, connected productive component), let l be its number of old terminals and r the number of A runs, equivalently B runs, in the **original cyclic subsequence of its own old labels**. Both classes occur in every nontrivial component. Let r_v be the number of incoming runs around a hidden vertex's directed physical rotation, as in T3100. Then
                            sum_hidden (r_v-1) <= r-1.       (new)
This is stronger than T3100's bound (l-2)/2 on the extra paid rings, because 2r<=l. In particular if each color forms one contiguous rim block in that component's old subsequence, every hidden vertex has one contiguous incoming block and one outgoing block, hence receives just its original single matched pair: no extra local ring splitting is needed.

Combined with the new half-coefficient cap and its m-1 path-length saving, this gives for l>=3, m=min(a_local,b_local):
                  t_component <= (l-2)(m-1)/2 + l + r - 2.
This is the previous (l-2)m/2+l-1 bound improved by l/2-r. One may always take the previous exact embedding-dependent inequalities as well. For l=2 there is one direct demand arc, one pair; isolated roots zero. We do not sum r across components as if it were the total full-rim run count: interleaved components and deleted roots may change this count. The result is local to each genuine reduced connected component, and it is about ring overhead, not a complete general price characterization.

## 1. Exterior corners have the original relative circular order
An ordinary connected plane graph lies in a disk with specified old roots on its rim and all other vertices/edges (except root endpoints) in the interior. Each root has a unique outer sector of its physical local rotation facing the disk exterior; at degree one this is the one corner using the incident edge twice. In the outer facial walk choose the occurrence of each old label corresponding to this corner. These selected occurrences are in the original rim relative circular order, up to reversal. Here is a proof that also handles bridges and multiple visits to a vertex.

Take a sufficiently small regular neighborhood of the connected plane graph in the ordinary plane (not constrained to remain inside the disk); fill its internal holes. The boundary of its unbounded complementary component is a simple curve, smoothing polygonal corners as necessary. Its walk along the graph's outer side corresponds to the graph's exterior facial walk with the appropriate individual corner occurrences; each edge side and each vertex sector is represented by its own short corridor/arc. A marked old root has a small vertex neighborhood straddling its exterior-facing sector, so the corresponding outer-boundary arc exits the disk near that root. Map the disk to a round disk if necessary. At each distinct marked root take a short outward radial ray through this specific neighborhood arc to a sufficiently large concentric outer circle. With the regular neighborhood chosen small enough, these rays beyond their starting arc lie outside it and are pairwise disjoint; they connect the selected outer curve points to the original old-root radial order on the large circle. If their circular orders disagreed up to orientation, two connecting arcs in the annulus between the outer curve and large circle would cross (cut along one and use Jordan separation in the resulting disk). Therefore the selected corners appear in the original relative order. Equivalently one can add a temporary marker rim cycle through all old roots with a spacer between consecutive roots, then each selected corner is the one gap between consecutive ordinary darts containing the two marker rim darts when the marker cycle is deleted. Their cyclic order is exactly that of those root positions on the marker rim. Neither argument requires the ordinary exterior facial walk to be simple.

For a component of a larger disk graph, delete all other components before this argument; the surviving old relative cyclic order is the induced original order, and each selected exterior-facing sector persists. All T3100 contractions retain marked root positions and place no ordinary edges in their exterior sectors.

## 2. Stronger exterior same-sign corner count
Use T3100's s0 statistic: the number of corner occurrences on a traversal of the exterior facial walk where both incident directed edges have the same local sign (both into the corner vertex or both out). It equals the number of reversals of direction along the walk (following an arc versus against it), including at bridges and repeated corner occurrences. At every chosen old A sector the incoming traversal step goes against its pure-source arc and the outgoing traversal step follows a pure-source arc: direction changes from minus to plus. Every selected B corner instead changes from plus to minus. Thus the l selected corners are l distinct counted reversals.

Consider the l disjoint intervening cyclic intervals of the walk between consecutive selected old corners. If both endpoints have the same color, say A,A, the walk leaves the first following an arc (plus) and enters the second against an arc (minus). Hence between them it has at least one additional reversal at an interior corner. For B,B the argument is dual. This includes the case of revisiting some old root at an *unselected* corner: it is still a different corner occurrence and legitimately counts. These additional reversals for different intervals are disjoint, and are distinct from the selected endpoint reversals. If the same-color endpoints were separated by only one edge it would have to lie in two opposite directions, impossible, so there is no degenerate interval exception.

The original relative color sequence has 2r changes, hence l-2r adjacent equal-color pairs, by §1. It follows that
                                s0 >= l + (l-2r) = 2l-2r.  (1)
All quantities count actual facial occurrences, not distinct vertices.

## 3. Plug into the exact angle identity
T3100 proves the identity in each nontrivial connected directed acyclic ordinary plane component
         sum_faces(s(f)-2) + sum_hidden(alpha(v)-2) = 2l-4,
where s(f) is its same-sign corner count and alpha(v)=2r_v counts the in/out changes around v. Every summand is nonnegative: each facial directed traversal needs an even positive number of reversals in a DAG; each productive hidden vertex has both in/out arcs. Taking only exterior contribution and hidden sum,
               2 sum_hidden(r_v-1) <= 2l-2-s0
                                     <= 2r-2  by (1).
This proves the new ring budget. The identity and its local actual signed ring realization are unchanged.

For price, retain the half-coefficient proof's outer edge-side and path inequality
                  h <= [l-2 + D_o/2-D](m-1)/2,
                  D_o <= D+B
for direct old-only arc count D, its outer occurrences D_o, and its direct bridges B. Use t=h+D+sum(r_v-1) and the new r-1 summand:
                  t <= (l-2)(m-1)/2 + r-1 + B + (D-B)(5-m)/4.
The half-coefficient proof §4 already established B+(D-B)(5-m)/4<=l-1 for every m, using bipartite outerplanar old-only graph and the m=2 K_(2,3) obstruction. Hence the displayed new price formula. Same exact actual physical network, no re-embedding or extra approximation.

## 4. Controls and limitations
A strengthened replay of T3100's actual rotated reduced plane components identifies the exterior-facing corner at each old root via its original marker rim darts, verifies their selected walk order against the old component's induced circular order, computes local r, independently checks s0>=2l-2r and the exact ring budget, and checks the combined price. This is in addition to the previous bridge/degree/outer walk and full signed reachability tests. In particular it does not use a guessed exterior face that merely happens to contain every old root. This is an all-size corner argument; no finite data are an assumption. The proof assumes actual planar ordinary pure-source/pure-sink DAG reduction as in T3100, not an arbitrary signed implication drawing or a noncofacial model.
