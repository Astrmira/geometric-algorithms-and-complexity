# Bounded collinear multiplicity version of arbitrary-order rank-two refinement

The result below strengthens addendum-arbitrary-order-planar-refinement.md from no-three-collinear local direction stock to arbitrary bounded collinear multiplicity, including coincident first-order directions. It uses one established graph theorem (weak coloring numbers of planar graphs) and otherwise the same exact support/endpoint mechanism. The constant is polynomial in the collinear cap. It implies that at fixed macro scale, dense repeated-pair interactions cannot force sublinear local independent selection if all rank-two direction lines carry a bounded number of labels. All-singleton macro facets, pure rank-one banks, unbounded direction-line multiplicity and unrestricted intra-cluster facets remain open mechanisms.

## 1. Modified direction hypothesis and endpoint argument

At each source fixed macro i, the first-order direction labels in \(x_{ia}(\epsilon)=p_i+\epsilon y_{ia}+o(\epsilon)\) span an affine plane parallel to \(T_i\) of dimension two. Assume at most H labels lie on any affine line in that direction plane, **counting multiplicities**, where H is fixed. Thus H≥2, and several labels may have identical first-order direction locations (higher-order sites can still be distinct). A boundary pair now means two labels whose distinct direction locations lie on one common supporting boundary segment of the direction hull; all pairs at an identical direction location are considered allowed automatically. A pair at distinct locations which is not boundary forces a tangent macro support exactly as before: a nonzero projected gradient supporting both would give such a common boundary segment, whether or not third labels lie on it. The number of oriented tangent macro supports remains at most two.

In the arbitrary-order proof, for any current source label subset A spanning a plane, choose three references at noncollinear **locations**. For a distinct-location pair not sharing a boundary supporting line of conv(y_A), the same compactness inequality
\[
\min_{\|e\|=1}\max\left\{|e\cdot(y_b-y_a)|,\
\max_{c'\in A}[-e\cdot(y_{c'}-y_a)]_+\right\}>0
\]
holds: vanishing would be a supporting line, precisely the excluded pair relation. Its translation to actual projected differences, exact reference tie line, unique macro endpoint bound, and \(o(r_A)\) relative residual estimate are unchanged. They use no assumption of no-three-collinear beyond existence of the three references and this pair condition.

If the residual is zero, all labels of A contact the facet; selecting an independent set avoiding boundary-pair cliques still hits the entire facet (and a simplicial intermacro facet cannot contain all A when |A|≥4). If nonzero, the normalized residual lift is nonaffine by its three zero references at noncollinear locations, hence full-dimensional. Its lower hull projects to a planar regular polygon subdivision. A contact pair in a projected edge may now span a segment with multiple collinear labels; include **all pairs** of labels located on that cofacial edge. Likewise include all boundary-line pairs of the current hull and all same-location pairs at the start. For a lower 2D polygon recurse into its complete contact label subset, strictly smaller than A because of nonaffinity. Each such subset itself spans a plane. If a collinear subset is ever used as a terminal case, include its clique instead and no 2D interpolation is needed. Every supporting pair with distinct locations on a lower edge is captured by the segment clique; pairs inside a lower polygon descend just as before. Equal projected locations need no recursion. The finite stable-inventory and diagonal-subsequence proof applies verbatim.

Thus for each of at most two oriented tangent supports, the resulting combinatorial allowed-pair graph J consists of same-location cliques and cliques supported on a finite system of straight subdivision segments. Noncollinear segments cannot cross in their interiors except at actual direction labels. This follows from the nested disjoint polygon-interior recursion: each new subdivision refines its parent polygon, distinct child polygon interiors are disjoint, and any noncollinear meeting with a parent boundary occurs at a subdivision endpoint, itself a labeled direction location. Collinear overlaps along shared polygon boundaries may be merged.

## 2. The genuine planar skeleton and short collinear path representation

Identify identical direction locations temporarily. In the complete nested segment system for one support, subdivide every segment at **all** local direction locations on it (even a label not in that particular face subset), and merge overlapping elementary collinear segments. The preceding planar refinement argument ensures this is a planar straight-line graph G on distinct direction locations (with unused locations isolated): any noncollinear intersection is at a location and has been subdivided, and collinear overlaps are merged. No unlabeled intersection vertices are required.

For each allowed pair of labels at distinct locations u,v, their straight segment is contained in one of the drawn subdivision segments. Thus their locations are joined in G by a simple collinear path through consecutive locations of that segment. Its length is at most H−1 because the whole line carries at most H labels. At identical locations the pair is an ordinary same-location clique edge, not a long path. This is stronger than just being in a graph power: each witnessing path is straight and any one line contains few labels.

## 3. Weak coloring lemma for collinear path closures

Let an arbitrary planar straight-line graph G be on locations of a finite label bank in the plane with at most H labels on each affine line, counting coincidences. Let J be any graph on the original labels whose distinct-location edges each have a collinear G-path of length at most r=H−1 between their locations; same-location edges are allowed. Then J has an acyclic orientation of outdegree at most
\[
d_H=(H-1)(W+1),\qquad W=\operatorname{wcol}_{H-1}(G).
\]

Recall that \(m\in WReach_r(u,\prec)\) if some path of length at most r from u to m has m as its minimum vertex under the fixed linear order \(\prec\) on graph locations. Choose an order attaining W as its maximum weak reach count (including u itself). Order the labels lexicographically by location order and a fixed tie order for labels at the same location. Orient every edge of J from its later label to its earlier label.

For an edge whose tail label is at location u and head at distinct earlier location v, take the minimum location m of its witnessing collinear path. Then \(m\ne u\) and \(m\in WReach_r(u,\prec)\). Once u and m are fixed, the entire line containing that path is uniquely determined. It contains at most H labels (including any multiplicities), so at most H−1 possible distinct head labels v can be charged to the same m. There are at most W such minima, giving at most (H−1)W earlier neighbors at other locations. At u itself there are at most H−1 additional labels, controlling same-location earlier neighbors. This proves the claimed orientation bound, without replacing collinear path closures by arbitrary graph powers (which could have unbounded clique size even for a planar star).

By van den Heuvel, Ossona de Mendez, Quiroz, Rabinovich and Siebertz, *On the Generalised Colouring Numbers of Graphs that Exclude a Fixed Minor*, European Journal of Combinatorics 66 (2017), [arXiv:1602.09052](https://arxiv.org/abs/1602.09052), their stated planar weak-coloring bound is
\[
\operatorname{wcol}_r(G)\le \binom{r+2}{2}(2r+1)=O(r^3).
\]
This is a primary-source external theorem. Therefore we may use the explicit
\[
d_H=(H-1)\left[\binom{H+1}{2}(2H-1)+1\right]=O(H^4).
\]
For any induced subset of label vertices, the same acyclic orientation has outdegree at most d_H, hence at most \(d_H|U|\) induced edges. The union of at most two such graphs (from distinct fixed tangent support limits, potentially different skeletons and orders) has at most \(2d_H|U|\) edges in every induced subset, average degree at most \(4d_H\). It is consequently \(4d_H\)-degenerate and properly \((4d_H+1)\)-colorable. The no-three-collinear special case has the much stronger direct 12-color bound, as already proved.

## 4. Geometry consequence

Apply the lemma separately to each of the at most two recursively refined directional support graphs at each macro. The same stabilized-inventory proof ensures the graph union contains a pair within every actual intermacro facet which repeats some macro cluster, and every such repeated pair in the simplicial case (except zero branches, impossible there for a nonboundary pair on a 2D subset). At each cluster choose the largest color class within an arbitrary local independent set of size α_i. The globally selected labels have size at least
\[
\frac{1}{4d_H+1}\sum_i\alpha_i,
\]
and no intermacro full facet with a repeated cluster can be wholly selected. Four-singleton macro facets must still be avoided separately. For every fixed H this is a uniform positive constant factor, even with arbitrary higher-order remainders, any number of macros on a common support sphere/plane, and arbitrary bounded collinear multiplicities. The proof of uniform existence for all sufficiently small scales is unchanged; it does not require a fixed graph independent of ε.

In particular a rank-two first-order direction approach with H bounded independently of k cannot itself drive the fraction of locally available independent labels to zero just through repeated-pair cross facets. Any attempt to do so in this architecture must exploit unbounded direction-line stocks, pure rank one, all-singleton macro interactions, or different macro scale assumptions.

## 5. Literal collinear and repeated-direction physical controls

The independent exact replay adapts the arbitrary-order Laurent-polynomial reference endpoint and recursive lower-face construction to a 3×3 planar directional grid (H=3), and a fourth actual stock with the central direction label duplicated (H=4 counting multiplicities). Actual site polynomials have the same intentionally high-order radial/normal degeneracies and exact zero branches as before. The recursive graph now retains all boundary-line cliques; it builds and checks the actual planar skeleton by subdividing at every local direction location. It checks every allowed distinct-location pair has the required short collinear path and explicitly verifies the minimum-location charging inequality for a finite location order. The general wcol bound itself is from the cited theorem, not an inference from this finite ordering.

For each stock the literal rational 3D points at ε=2^{-6} are paraboloid-lifted; full actual polytope dimension and every actual supporting facet are checked by integer cofactors, deduplicating nonsimplicial faces. Every repeated intermacro pair of every simplicial cross facet is covered; for every nonsimplicial intermacro facet at least one of its local pairs belongs to the constructed graphs. The total results are 4 actual stocks, 111 site labels, 425 actual facets, 271 repeated cross facets, 558 simplicial repeated-pair checks and 23 actual nonsimplicial full-facet graph hits. The recursive exact construction gives 24 planar skeletons, 290 skeleton edges, 378 explicit short-path records, 83 reference endpoints, 153 lower faces, 10 exact zero nodes, and refinement depth up to four. There are 384 allowed oriented edges including interactions of coincident directions; these six extra edges in the repeated-direction stock are not short paths between different locations. All checks pass in the common-sphere, common-plane, exact-zero and coincident-direction cases. The literal controls corroborate all new geometric branches including collinear subdivision edges, not merely the graph theorem.
