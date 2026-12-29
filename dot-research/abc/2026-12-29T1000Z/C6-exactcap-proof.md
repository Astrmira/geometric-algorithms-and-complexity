# Exact leading cofacial coefficient for every fixed cap q ≥ 24

This closes the high-cap leading-coefficient gap left by the companion component and constant estimates. It is a local three-polytope theorem, not a solution to the global four-dimensional inscribed problem.

**Theorem.** For every fixed integer q≥24,
\[
              \boxed{W_q(k)=
              \left(q/2+4+\frac9{q-6}\right)k-O_q(1)}
\]
as k tends to infinity through all integers. Together with the companion strip and rooted-branch constructions, the leading coefficient is now known exactly for every q in [6,12], every even q in [12,24], and every q≥24. Only the six odd intermediate leading coefficients q=13,15,17,19,21,23 remain in the interval of width \(1/[2(q-6)]\) given by the preceding component theorem. No claim of exact finite-k formulas above ten is implied.

The lower coefficient and padding over all integer k are furnished by the companion fully branched rooted-cylinder construction. We prove the matching upper coefficient.

## 1. High-induced faces and low-component boundary budgets

Use the simple 3-connected plane polar G with k faces and degree cap q. Let H be the set of degree-greater-than-six vertices, m=|H|, L its complement of l vertices, e_H,e_L the internal edge counts, and c the number of connected components of G[L]. If m≤2, their total contribution to \(2W=\sum d(d-2)\) is at most \(2q(q-2)\), while all remaining degrees are ≤6 and hence contribute at most four times their degree sum. The total polar degree sum is \(3k+E\le6(k-2)\) (minimum degree three gives E≤3k−12). Thus \(W\le12(k-2)+q(q-2)\), lower than the asserted upper coefficient asymptotically for fixed q≥24. Henceforth m≥3.

For each low component C write \(s_C=|N(C)\cap H|\ge3\) by 3-connectivity. Contract all low components, delete loops and parallel edges, and retain just the edges between component vertices and high vertices. The resulting simple planar bipartite graph gives
\[
       \sum_C(s_C-2)\le2m-4,\qquad c\le2m-4.
\]
Put \(D_e=3m-6-e_H\ge0,\ D_c=2m-4-c\ge0\).

Augment the induced high graph in its inherited embedding to a simple maximal plane graph on its same m vertices by adding \(D_e\) missing edges. This can be done even if it is disconnected: add a bridge between two components sharing a face, and then add edges in faces until maximal. A maximal simple plane graph with at least three vertices has no cutvertex, since two consecutive neighbors belonging to different components after removal of a cutvertex could be joined inside their common wedge. Its facial walks are therefore simple cycles. If a face has length greater than three, at least one of two alternating chords between four consecutive boundary vertices is absent, since they cannot both be embedded in the complementary disk without crossing. Maximality then forces triangular faces. The resulting high augmentation may intersect the low graph; it is used only to count faces in the inherited high embedding.

There are \(2m-4\) triangular augmentation faces, at most \(2D_e\) incident to an added edge. Every other such triangle is an actual open triangular disk face of the original induced high graph: its entire three-edge boundary was original, and deleting added edges elsewhere cannot merge its interior with any other augmentation face. Call these good faces. Thus their number is at least \(2m-4-2D_e\). Other high faces may have repeated boundary vertices or multiple boundary components, and we make no disk assumption about them.

Every low component is contained in a face of the high induced graph, since its connected vertices and edges avoid that graph. A component in a good triangular face has exactly the three boundary high vertices as neighbors, by the preceding lower bound s_C≥3. There is at most one low component in that disk: if there were two, contract each to one interior vertex and join one extra vertex placed in the complementary disk to the three high boundary vertices. Keeping only those edges gives a planar \(K_{3,3}\), impossible. The number of empty good faces is at most D_c: place a fake new component vertex in each empty good disk and join it to the three boundary high vertices. The simple planar bipartite bound between H and actual contracted/fake components then gives \(c+\#\text{empty}\le2m-4\). Hence the number of good occupied faces, equivalently good components, is at least \(2m-4-2D_e-D_c\). Each good component contributes exactly one to the sum of s_C−2. Therefore the other components satisfy the sharper budget
\[
                   \boxed{\sum_{\text{bad }C}(s_C-2)\le2D_e+D_c.}
\]

## 2. Leaf bounds from a planar fan and a dummy vertex

Write \(b(x)=|N(x)\cap L|\) for the low internal degree, \(a(x)=|N(x)\cap H|\), so d=a+b≤6. Let \(\lambda_C\) count the leaves of a low component (its vertices with b=1), and \(\delta_C=e(C)-|C|+1\ge0\) be its cycle rank.

In a component on at least three vertices, all nonleaf vertices induce a connected, nonempty graph, because no simple path between two nonleaves can use a leaf as an internal vertex. Contract this graph to one center z. Retain the leaves, their one edge to z, their edges to the s_C high neighbors, and discard everything else. This is an embedded simple bipartite graph with parts the leaves and the set comprising z plus the high neighbors. Each leaf had a≥2 distinct high neighbors, since its original degree is at least three. Thus there are at least 3λ_C edges. Bipartite planarity gives
\[
                 3\lambda_C\le2(\lambda_C+s_C+1)-4,
                 \qquad \lambda_C\le2s_C-2.
\]
For a component of size two the same leaf bound is immediate (λ_C=2), and a singleton has no leaves.

If C is in a good triangular face, s_C=3, and all the retained embedded edges lie in its closed triangular disk. After contraction, place an additional dummy vertex in the complementary disk and join it to the three high boundary vertices; these arcs have no crossing and do not meet any retained edge except at endpoints. The dummy belongs to the leaf side of the bipartition. Thus for a component on at least three vertices the resulting simple bipartite graph has λ_C+5 vertices and at least \(3\lambda_C+3\) edges; planarity gives
\[
                 3\lambda_C+3\le2(\lambda_C+5)-4,\quad
                 \lambda_C\le3.
\]
The size-two and singleton cases also satisfy this. This improvement in the good triangular disks is the key to the exact coefficient.

For each non-singleton component, degree counting inside C gives
\[
              \sum_{x\in C}(b(x)-2)_+=2\delta_C-2+\lambda_C.
\]
For a singleton the left side is zero, and we omit that component from this equality. Put \(\delta=\sum_C\delta_C=e_L-l+c\). Using the respective leaf bounds, the total high-component boundary budget, and the sharper bad budget,
\[
\begin{aligned}
 \sum_{x\in L}(b(x)-2)_+
 &\le2\delta+\sum_C(s_C-2)+\sum_{\text{bad }C}(s_C-2)\\
 &\le 2\delta+2m-4+2D_e+D_c .
\end{aligned}
\]
Indeed good non-singletons have λ_C−2≤1=s_C−2, while bad ones have λ_C−2≤2(s_C−2). Omitting singleton components only decreases the right-hand sums of nonnegative s_C−2.

Independently the simple bipartite graph between H and low vertices with a≥3 gives \(\sum_{x\in L}(a(x)-2)_+\le2m-4\). For each low d≤6, the elementary excess over the 3–4 chord is \(g(d)=(d-3)(d-4)\le3[(a-2)_++(b-2)_+]\). It follows that
\[
                 \boxed{\sum_{x\in L}g(d(x))
                 \le12m-24+6\delta+6D_e+3D_c.}
\]
No triangulation or degree-distribution hypothesis on the original polar beyond simplicity and 3-connectivity has been used.

## 3. Pay the residual low variance using the exact high slack

Define \(M=\sum_{x\in H}(d(x)-6)\) and \(P=\sum_{x\in H}(q-d(x))(d(x)-6)\). As established in the component argument, Euler gives the exact identity
\[
               D_M:=k-2-M=\delta+D_e+D_c+10 .
\]
In particular M≤k−2. For high d>6, \(g(d)=(q-1)(d-6)+6-(q-d)(d-6)\). Write \(A=\sum(d-3)=2(k-2)-v=(3k-E-12)/2\). Then
\[
\begin{aligned}
2W&=3v+5A+\sum_xg(d(x))\\
 &\le 3v+5A+(q-1)M+6m-P+12m-24+6\delta+6D_e+3D_c\\
 &\le9(k-2)-6-E+(q-1)M+18m-P+6D_M\\
 &\le(q+8)(k-2)-6+18m-P .
\end{aligned}
\]
The last step uses q−1≥6. The constants from the good-face bound have only been relaxed, not required.

Now h=q−6≥18. For each high x set y=d−6∈[1,h]. The pointwise inequality
\[
      18-(h-y)y-\frac{18y}{h}=(h-y)(18/h-y)\le0
\]
implies \(18m-P\le18M/(q-6)\le18(k-2)/(q-6)\). Therefore when m≥3,
\[
               W_q(k)\le
               \left(q/2+4+\frac9{q-6}\right)(k-2)-3.
\]
For m≤2 the initial elementary estimate gives the same leading coefficient with an \(O_q(1)\) additive allowance. The earlier rooted-cylinder full-branch construction matches this coefficient for all q≥24 and its repeated primal triangular stacking fills all sufficiently large k. This proves the theorem.

## 4. Independent control

The replay tests all identities and charges on explicit high-branch chain spheres, double-pole families, random stacked sphere triangulations and nontriangular maps. Rather than assuming an augmentation of the high graph, it identifies its actual good triangular disk regions by forming connected components of full-map faces across edges not in H; their high-edge boundaries and high-corner sets identify the candidate good disks. It checks occupancy, the bad-component boundary budget, the stronger leaf-charge bound, and the exact cofacial inequality independently. In addition to the actual high threshold \(d>6\), arbitrary sampled high subsets stress the good-face and component arguments.
The run verified 306 maps (175 nontriangular), 51 rooted-chain constructions, 173 small-high subset cases, 1,663 nontrivial high subsets, 22,526 actual face regions including 18,436 good triangular disks and 13,007 empty good disks, 3,167 singleton and 913 two-vertex low components, 5,429 good and 4,139 bad leaf checks, 82,131 boundary neighbor incidences, 1,663 component charges, 2,754 cap inequalities, 50,164 pointwise payments, 20,740 connectivity cuts, and 11,988 branches, with no failures.
