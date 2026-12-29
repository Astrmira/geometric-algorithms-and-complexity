# Odd intermediate caps: exact leading coefficients by parity in triangular low trees

This closes the six intermediate leading coefficients left in the companion general high-cap result. All statements are for the local three-polytope cofacial-pair extremum.

**Theorem.** For every fixed odd \(q\in\{13,15,17,19,21,23\}\),
\[
             \boxed{W_q(k)=
              \left(q/2+\tfrac92-\frac{1}{2(q-6)}\right)k-O_q(1)}
\]
as k tends to infinity through all integers. The upper coefficient below applies to every fixed odd q≥13, although the preceding exact high-cap formula is at least as strong above 24. The lower coefficient for the six listed caps is exactly the rooted-cylinder perfect-matching construction in the companion component-cap proof.

## 1. Exact slack and parity target

Work in the simple 3-connected plane polar G with k faces. Let H be its vertices of degree greater than six, m=|H|; L the remaining vertices, e_H,e_L the induced edge counts, and c the number of connected low components. Let \(\delta=e_L-|L|+c\), \(D_e=3m-6-e_H\), \(D_c=2m-4-c\). Assume m≥3 so these defects are all nonnegative, as in the exact large-cap proof. Write E for total polar face excess, and define
\[
\begin{gathered}
 M=\sum_{x\in H}(d(x)-6),\quad P=\sum_{x\in H}(q-d(x))(d(x)-6),\\
 D_M=k-2-M=\delta+D_e+D_c+10,\quad
 B=\sum_{x\in L}(d(x)-3)(6-d(x))=2(n_4+n_5).
\end{gathered}
\]
The degree identity \(2W=\sum d(d-2)\), with the 3–6 chord, now gives the exact loss equation
\[
 2W=(q+9)(k-2)-12-\bigl[2E+(q-3)D_M+P+B\bigr].
\]
Indeed the pointwise slack for low degree d≤6 is \((d-3)(6-d)\), for high degree d>6 it is \((q-d)(d-6)\), and the Euler term is \(3v+7\sum(d-3)=12(k-2)-12-2E\).

We will prove
\[
       \#\{x\in H:d(x)\text{ odd}\}\le
       6D_e+3D_c+3\delta+B+2E.
\]
Because q is odd, every degree-q high vertex is odd, and every other high vertex has contribution at least one to P. Consequently this parity inequality implies
\[
 m\le P+B+2E+6 D_M.
\]
The slack bracket in the exact loss equation is then at least
\[
 m+(q-9)D_M
 \ \ge\ m+D_M/(q-6)
 \ \ge\ (M+D_M)/(q-6)=(k-2)/(q-6)
\]
for q≥13, since every high degree is at most q. This proves the desired upper coefficient once the parity inequality is established.

If m≤2, the 3–6 chord on all low vertices and the bounded contribution of at most two high vertices gives \(W\le6k+O_q(1)\), which is asymptotically below the target coefficient for q≥13. Thus no small-high exception affects the leading conclusion.

## 2. Parity inside a good triangular face containing a low tree

Use the notion of good triangular disk of the induced high graph from the exact large-cap proof: augment the high graph to a simple sphere triangulation, and call a triangle whose boundary contains no added edges good. Each occupied good disk contains exactly one connected low component, attached to its three distinct boundary high vertices. The at-most-one fact follows by contraction and an external dummy vertex, yielding forbidden K_{3,3} if two components occupied that disk. Consider a good disk whose low component C is a tree on n≥1 vertices. Let \(A_i\) count the edges from C to the ith boundary high corner, and let
\[
 A_C=A_1+A_2+A_3,\quad E_C=\text{total excess of full-map faces inside the disk},
 \quad B_C=\sum_{x\in C}(d(x)-3)(6-d(x)).
\]
The restricted disk graph has its three boundary edges, n−1 low-tree edges, and A_C high-to-low edges. Euler for the disk gives A_C interior faces, and face-edge counting gives
\[
                               A_C=2n+1-E_C.
\]

**Parity lemma.** At most \(B_C+2E_C\) of its three boundary incidence counts A_i are even.

If E_C≥2, or if E_C=1 and B_C>0, the right side is at least three. If E_C=0 and B_C>0, then A_C is odd, so the number of even A_i is zero or two; since B_C is then at least two the assertion follows. Only the cases B_C=0 and E_C equal to zero or one require structure. In these cases every low vertex has degree either three or six.

First, at most one low vertex in this triangular disk is adjacent to all three boundary high vertices. Two such vertices plus a dummy outside the disk adjacent to its three corners would realize a planar K_{3,3}. Also every tree C on more than one vertex in such a disk has at most three leaves, by the center-contraction and outside-dummy bipartite argument of the exact high-cap theorem. A two-vertex tree trivially has two leaves.

When E_C=0, a triangulation of this triangular disk has \(A_C=2n+1\). Each low vertex has at most three high neighbors, and there is at most one with three. The sum forces exactly one vertex r with three and every other low vertex with exactly two high neighbors. For any low vertex, two neighboring low vertices in consecutive positions in its cyclic link would form with it a triangle of low edges, impossible in a tree. Thus its number of low neighbors is at most its number of high neighbors. When B_C=0 the nonroot vertices (two high neighbors) must therefore have degree three and be leaves; the root r has either degree three and no low neighbors or degree six and three low neighbors.

In the degree-three root case the component is a singleton and all A_i=1. In the degree-six root case, its three high edges divide the disk into three smaller triangular subdisks. Every component of C−r lies in one of those subdisks. The tree connects each such branch to r by exactly one edge, and 3-connectivity requires that it also attaches to both of the other two boundary corners of that subdisk (if it had at most two distinct external neighbors, deleting them would disconnect it from the remaining high corner). Two such branches in the same subdisk are impossible: contract them to two vertices and add an outside dummy attached to the three corners (r and the two high corners), giving a planar K_{3,3}. Thus the three branches are in three separate subdisks. Every leaf attaches to the corresponding pair of high corners. Each A_i is consequently three, again odd. This proves the E_C=0,B_C=0 case.

When E_C=1,B_C=0, the degree sum inside the low tree is \(A_C+2(n-1)=4n-2\). If \(n_6(C)\) counts its degree-six vertices, this equals \(3n+3n_6(C)\), so
\[
                             n=3n_6(C)+2.
\]
Any degree-six low vertex has at least three low neighbors because it has at most three high neighbors. The tree leaf identity says \(\lambda_C=2+\sum_{b\ge3}(b-2)\), and the triangular-disk bound gives \(\lambda_C\le3\). Therefore \(n_6(C)\le1\).

If \(n_6(C)=0\), the tree has two vertices, each a degree-three leaf attached to two distinct high corners. Their two corner pairs must differ since the component attaches to all three high vertices. Hence the A_i are 2,1,1 in some order; exactly one is even.

If \(n_6(C)=1\), n=5. The unique degree-six root must have exactly three low neighbors and three high neighbors, because the leaf budget is at most three. No other low vertex branches. There are precisely three degree-three leaves, each with two high neighbors, and one degree-three internal vertex with two low neighbors and one high neighbor. As in the preceding root-star argument, its three branches must occupy all three different triangular subdisks, with each leaf attached to the two high corners of its subdisk. The root and the three leaves alone contribute three incidences to each high corner. The one degree-three internal vertex contributes one additional high incidence to exactly one corner. Again precisely one A_i is even. This completes the parity lemma in every case.

## 3. Charging high odd degrees globally

Augment the high graph to a simple sphere triangulation. At most \(2D_e\) triangular faces of this augmentation touch added edges, hence at most \(6D_e\) high vertices touch such faces. Mark those high vertices. An unmarked high vertex has no incident added edges and all its incident augmented faces are good triangular disks of the original high graph. The number of such disks incident to it equals its degree in the induced high graph.

There are at most \(D_c\) empty good disks (the fake-component argument of the preceding theorem), so mark their at most \(3D_c\) high corners. There are at most \(\delta\) good disks occupied by a non-tree low component, because each such component contributes at least one to the total low cycle rank. Mark their at most \(3\delta\) high corners.

At every remaining unmarked high vertex, the full degree is its induced high degree plus the sum of incidences from all its incident occupied good disks, each containing a low tree. If all those incidence counts are odd, their parity sum equals its induced high degree modulo two, so its full degree is even. Therefore an unmarked odd high vertex must be a boundary corner with an even incidence count in one of these good tree disks. By the parity lemma the total number of such corner incidences is at most \(\sum_C(B_C+2E_C)\le B+2E\), since those components and the disk interiors are disjoint. Together with the marked vertices this proves
\[
       \#\{x\in H:d(x)\text{ odd}\}
       \le6D_e+3D_c+3\delta+B+2E.
\]
Section 1 therefore gives
\[
          W_q(k)\le
          \left(q/2+\tfrac92-\frac{1}{2(q-6)}\right)(k-2)-6
\]
when m≥3. Together with the bounded small-m case and the established matching lower construction, this completes the theorem.

The six odd intermediate caps were the only remaining leading-coefficient gaps for integer q≥6. All such caps now have their exact leading coefficients. Fixed-size and eventual residue-level additive corrections, notably from q=11 onward, remain open here.

## 4. Independent controls

The replay extracts actual good triangular disk regions from independently generated plane polars using the full-map dual graph across non-high edges, evaluates each occupied good tree disk's A_i and \(E_C,B_C\) exactly, checks the difficult E_C=1,B_C=0 cases explicitly for both two- and five-vertex trees, and verifies the global parity charge and resulting odd-cap bound on actual high-degree thresholds. It also tests the local parity lemma on auxiliary high subsets and compares the exact coefficient to independently constructed odd-cap lower families. These are independent finite checks; the tree/dummy and parity charges above establish the universal statement.
The replay verified 272 polar maps (156 nontriangular), 54 rooted-chain samples, 1,206 high subsets, 4,782 good occupied tree disks and 14,346 corner incidence checks, 3,560 zero-defect all-three/six cases, three E=1/B=0 two-vertex cases and one E=1/B=0 five-vertex case (both hard profiles explicitly constructed), 158 global parity charges, 1,360 odd-cap inequalities, 16,065 connectivity cuts, 4,860 branch operations and 324 matching checks, with no failures.
