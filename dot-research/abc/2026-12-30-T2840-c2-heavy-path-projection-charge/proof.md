# Robust projected-hull intervals and heavy-path charge, independent of geometric spread

**Theorem.** Let P be N distinct stock labels in R^3 and Q a family of true open or closed ball traces, each a subset of these labels. Assume distinct columns share at most s labels, for an integer s>=1. Fix any orthogonal projection to a plane, and for each column I define
\[
 K_I=\bigcap_{\substack{D\subseteq I\\|D|\le2s}}
              \operatorname{conv}(\pi(I\setminus D))
\]
(the robust projected convex hull; it can be empty). Let a finite arbitrary-depth tree partition the stock labels, with each child stock contained in its parent and sibling stocks disjoint, and leaves covering every label. Associate to each node v a compact convex projected cell C_v containing projections of its assigned stock P_v, nested under child inclusion. For each query I choose its maximal nodes with C_v contained in K_I and with at least one label of I. (Equivalently take maximal eligible nodes among hit-containing nodes.) They form an antichain. Then
\[
 \sum_I\ \sum_{v\ {\rm selected\ by}\ I}
              (|I\cap P_v|-2s)_+
           \le N(1+\lfloor\log_2 N\rfloor).               \tag{1}
\]
There is **no factor depending on tree depth** or numerical spread. For s=1 the assertion applies to pair-codegree-one ball incidence. Any arbitrary affine projection, after a fixed invertible affine change of spatial coordinates, also works because exclusive labels of two ball traces are strictly affine separable.

## 1. A common robust projected cell gives actual intervals of membership

For a fixed nonempty compact convex C contained in K_I for each of a group of columns, fix x0 in C. For each I, consider the finitely many convex hulls of its actual 3D hit labels after deleting <=s labels. Their vertical sections over x0 are nonempty compact intervals. Any two have intersecting sections, because the combined deletion has size <=2s and its projected hull contains x0. The intervals therefore have a common height T_I.

For distinct columns I,J, their exclusive label sets are strictly affine separable: subtract the two squared ball powers, canceling ||p||^2. This holds for either open or closed ball conventions. On each column delete all labels shared by the other (<=s). The resulting marked hulls contain (x0,T_I),(x0,T_J), respectively. A strict affine separator of these exclusive sets cannot be vertical because both hulls project onto x0; write it as graph of the affine function A_IJ. Its height at x0 lies strictly between T_I and T_J. In particular the T_I are distinct. Order columns in increasing T_I, with I below A_IJ below J in their exclusive sets for I<J.

The same height order works even when the individual robust hulls extend farther than the common cell. For I<J<K, the affine difference A_JK-A_IJ is strictly positive on every projected label of J not in I or K: each such label is above A_IJ and below A_JK. At most 2s labels of J are removed. Therefore this affine difference is strictly positive **everywhere on K_J**, by positivity on that surviving projected convex hull.

Consequently if a stock label p projects into K_J, it cannot hit both I,K and miss J when I<J<K. Indeed p below A_IJ as an I-exclusive label and p above A_JK as a K-exclusive label would contradict the strict affine difference at its projection. In particular for any p projecting in the common cell C, its hits in this height-ordered column group are a single consecutive interval. More generally the same consecutive-interval rule holds within any subsequence of the order whose columns all have K containing the projection of p. No color-box geometry, approximate heights or positive numerical gap is needed. Even singleton C is sufficient.

## 2. Heavy-chain grouping eliminates depth debt

Give each nonsingleton tree node a heavy child of largest assigned stock size (ties arbitrary). The other children are light. A light child has at most half its parent's stock size. The heavy edges form disjoint maximal heavy chains, including singleton chains; let n_H be the stock size at the top node of chain H. Every stock label belongs to the top subtree of at most 1+floor(log_2 N) chains, because reaching another chain on its path uses a light edge. Thus
\[
                    \sum_H n_H\le N(1+\lfloor\log_2N\rfloor).
\]

Fix one chain, numbering its nodes in order from top to terminal. Consider those columns which choose some node in this chain having **more than 2s hits**. A column chooses at most one such node on this chain because its selected nodes are an antichain. Let m_H be their number. All these robust hulls contain the **terminal cell** of the chain, which is nonempty (restrict to nonempty assigned stocks). Apply Section 1 using x0 anywhere in that terminal cell to get one fixed height order of all m_H columns, even though their selected-node indices may be different.

For a stock label p in the top stock of this chain, define attachment index j_p as the deepest chain node whose assigned stock contains p. For query I in this group let d_I be its selected-node index. Exactly the columns with d_I<=j_p have p in their selected assigned stock. Call those columns **eligible** for this label. Their cells all contain the projection of p; their cells are contained in their respective K_I. Hence Section 1 says the columns eligible for p which actually hit p form an interval in the **eligible subsequence of the same height order**.

Write q_p for the number of these incidences. Each of the (q_p-1)_+ adjacent pairs of hits is an adjacent pair of the eligible subsequence (not just of its hit sublist). As j increases, the eligible subsequences for all possible attachment indices j are obtained by incremental insertion of the columns in nondecreasing d_I, with arbitrary ordering inside tied batches. In the fixed height order, each new insertion creates at most two new adjacent pairs. Thus the number of different pairs of columns which ever become adjacent in any of these subsequences is at most 2m_H. This elementary history bound does not depend on the number of distinct depths or on geometric scales. Each such pair can be charged by at most s distinct labels, because it must be two columns sharing the charging label. It follows
\[
 \sum_{p\in P_{\rm top(H)}}(q_p-1)_+\le2s\,m_H,\qquad
 I_H=\sum_p q_p\le n_H+2s\,m_H.
\]
By the chosen group definition, I_H counts exactly the complete hits in the selected chain-node stocks of these columns. Subtracting 2s per selected node bounds their total positive excess by n_H. Sum over chains. Nodes with <=2s hits contribute zero by definition. This proves (1).

In fact Section 2 bounds **any** antichain of eligible nodes chosen per query, not just maximal ones; maximal selection is convenient for the next statement. This proof is an incidence bound, not a statement that a true ball contains an entire chosen geometric cell.

## 3. A scale-free geometric consequence for robust interior clusters

Use s=1. For any fixed projection, construct the nine standard adjacent nested shifted dyadic grids in the plane. One explicit convention is, in each coordinate and at scale L=2^j, intervals
\[
 [L(n+(-1)^j\tau),\,L(n+1+(-1)^j\tau)],\qquad
 \tau\in\{0,1/3,2/3\}.
\]
For each tau they are nested across scales, since a coarse boundary and a fine boundary differ by an integer multiple of the fine length (3tau is integer). At a fixed scale the three boundary sets are spaced L/3. For each grid build a finite tree over occupied cells covering all stock labels, adding one artificial root if top-level occupied squares have different roots. Choose top scale larger than 8 times the projected stock diameter. Refine to leaves isolating distinct projection coordinates; if multiple labels share a projection, split their terminal group into leaves with the same singleton convex cell. Assign boundary points consistently to one nested child. Unary chains may be compressed, since for each occupied node we use C_v=conv(projections of its assigned stock), not necessarily the whole square. These cells are convex and nested. The sum bound (1) has no dependence on the needed refinement scale or the spread.

If a dyadic square is contained in K_I and contains three hit labels assigned to that cell's stock (including labels on boundaries only according to the fixed assignment), its occupied stock hull is contained in K_I. That node (or its identical stock node after unary compression) lies in a maximal eligible hit-containing node, with at least three hits. By (1) for this grid the number of such queries is at most N(1+floor(log_2N)). Sum over the nine grids. Thus outside at most
\[
                      9N(1+\lfloor\log_2N\rfloor)               \tag{3}
\]
exceptional queries, no occupied square in any of these grids which is wholly contained in that query's K_I contains three assigned hit labels.

In particular, for any three hits whose projections have diameter d>0, if they all have distance at least 16d from the complement of K_I then one of the nine grids gives a square contained in K_I holding all three. Indeed choose L=2^j with 4d<L<=8d. In each coordinate their bounding interval has length <=d<L/3, so it lies strictly in one grid interval for at least one shift tau; choose the two shifts independently. The square of side L has all its points at distance at most sqrt(2)L<16d from any one of these projected points. Hence it is wholly in K_I. Size and levels are legitimate by the finite-tree construction. The d=0 coincident-projection case is isolated by its terminal group, with the same conclusion if the projection belongs to K_I. This proves a true **all-geometric-scales** robust-interior triple obstruction outside the exception set (3).

When K_I has positive planar diameter D and nonempty interior, for any fixed eta>0 there are O(eta^-2) hit labels at distance >=eta D from its planar boundary outside these exceptions. Cover its planar bounding box (both sides <=D) by squares of side eta D/64. Three such labels in any one square would have diameter <=sqrt(2) eta D/64 and the buffer needed above. Each cell contains at most two core labels. This gives the claimed constant bound for every eta independent of bits. No claim about K_I's near-boundary or outside labels follows.

With pair codegree lambda>1 and k-element columns, greedy thin into O((1+lambda)k^2) classes with overlap <=1 using the shared-label-pair argument. Apply (3) per class. The resulting exception bound is O((1+lambda)k^2 N log N), still N^{1+o(1)} if k asymptotic to ln N and lambda=N^{o(1)}. This makes the structural alternative necessary for almost every column of any hypothetical polynomial-average-degree low-codegree counterexample.

## 4. A multi-direction consequence (optional no-flatness regime)

For such a column also let K_I^3 be the intersection of the 3D convex hulls of its hits after every deletion of <=2 labels. Every orthogonal projection of K_I^3 is contained in the associated planar K_I, since projection commutes with each convex hull and inclusion suffices. Let D be the 3D diameter of the full hit stock, and suppose K_I^3 contains a closed ball of radius r with center q, r>0. Fix small delta>0. Choose a deterministic direction net on S^2 of angular resolution N^{-delta}, size O(N^{2delta}) (a fixed finite covering by spherical caps). Apply (3) simultaneously in all these projection directions. The total exceptional columns are O(N^{1+2delta} log N) (and the same coloring factor for lambda>1).

Outside this union, if r>=128 D N^{-delta}, no three actual hit labels can have 3D diameter <=r/64. Otherwise take one hit p of the triple and project along a net direction within angle N^{-delta} of the line through p and q; when p=q use any direction. As ||p-q||<=D (q in the hull of hits), the projected p differs from projected q by at most D N^{-delta}<=r/128. All three projected hits then lie within r/128+r/64 of the center of the projected radius-r disk, which is contained in K_I. Their distance from the complement of K_I is >=r-r/128-r/64>r/2, and their projected diameter <=r/64. This is the forbidden buffered triple (the d=0 case also applies). Covering the full 3D hit bounding box by cubes of diameter <=r/64 implies k<=C(D/r)^3. Thus for this non-flatness regime any such large-k column necessarily has r/D=O(k^{-1/3}), or already was exceptionally flat r/D<128N^{-delta}. The net-direction list is common to all columns; choose delta small relative to a hypothesized polynomial average degree exponent so the exception count remains negligible. This is a genuinely geometry-dependent corollary of the rank-free charge, not a restriction on unbounded centers, and it does not require local bank hypotheses.

## 5. Scope and exact controls

This new theorem constrains the microcloud regime of the open C2 problem: almost every column of a high-degree low-codegree family has no cluster of three projected hits lying in a robust projected interior neighborhood at its own cluster scale, even at arbitrarily small or large scales. It leaves open a configuration with at most one or two hit labels per microcloud, or with most hits at the boundary of their robust hull. These are genuine remaining obstacles; the theorem is not an unrestricted C2 upper. The optional multi-direction argument also does not preclude extremely anisotropic robust hulls.

The companion exact replay first uses 48 actual 3D balls with equal radius 20 and centers vertically spaced by 30. Each has at least three private auxiliary labels at each of four projected corners, so deleting any two leaves their common projected square. Shared info labels between neighboring balls, and private info labels at diverse projected positions, provide genuine pair-codegree-one traces. Assign varied eligible comb depths and verify conditional membership intervals in the true vertical height order and the ever-adjacent charge. The replay checks 43,728 exact physical ball-power signs, 1,128 query-pair overlaps, 335 eligible-label intervals, and 18 charged physical excess incidences. The assigned chain depths are arbitrary valid contained-cell choices in this control, not a claim that all are maximal for this simple stock.

A separate combinatorial control generates insertion histories of length 64,256,1024,4096 with depths and height order unrelated. It counts 121,504,2040,8180 ever-adjacent distinct pairs, close to the upper 2m, including exact eligibility-time adjacency. This exercises the crucial history bound on a long comb instead of incorrectly charging each depth's mass anew. Finally 168 exact one-dimensional tests verify the shifted dyadic interval covering across bit scales -240 to +240, composing them into the square covering argument. The asymptotic proofs of (1)--(3) are fully independent of finite controls.
