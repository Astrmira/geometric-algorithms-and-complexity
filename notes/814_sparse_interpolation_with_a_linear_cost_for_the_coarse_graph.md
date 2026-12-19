# 814　稀疏插值的中间层只付一次截深，切完列片新行及所有根列

2026-12-19 · [English proof](#english) · [单格式](592_absorbing_full_and_short_slice_costs_by_the_growth_of_a_fixed_partition.md#local) · [副本](631_the_middle_cutting_can_avoid_all_marked_triangles.md#copies) · [上带](661_sparse_interpolation_removes_the_product_of_edge_load_and_roof_size.md#upper) · [交对](811_counting_intersecting_pairs_in_the_new_rows_of_a_column_piece.md#pairs) · [截深](813_depth_of_every_subchord_in_the_new_rows_of_a_column_piece.md#main)

<a id="main"></a>

## 1　先只降到每批新行自己的四角图

**定理 1。** 对 811 的所有列片新行及单独根列，全部 $[V_E,U]$ 的正厚部分可用期望
$$
                       \boxed{O(N),\quad N=r^2+m(r/n)^3}         \tag{1}
$$
只四面体分完。开部两两不交、避开 $L$，各遇至多 $1/p$ 张实际输入，$p=r/n$。特别地，单独根列已降到 $b_D$。列片仍要把不同宽度的图接到每列的 $b_D$。

**证明。** 按 811，$\sum_E I_E^\mu$、$\sum_{E,j}(1+w_{E,j}^2)$ 及 $\sum_E(1+x_E)^a$ 对每个固定 $a>0$ 都有期望 $O(N)$。按 631，另有一次性总费用 $O(1+W^2+M)$，期望也是 $O(N)$。下文只需估计这些项之外的费用。

取一份 $E$，略去下标。令 $q=\lceil(1+x)^2\rceil$。沿行分成至多 $q$ 个等长到差一行的非空组。每组取整宽四角图，拼成 $H$。在蓝界上两边都到真高度，拼成的图凹。还在全块的四角取真高度，故 $V\le H\le U$。

从 $U$ 降到 $H$ 用 661 第 2、3 节。具体地，一个直段至多进入两只开上带，各带依下图至多分成两只凸父体。因此各带开原边费 $x_J$ 之和至多 $6x$，实际交对只收 $4I^\mu$。若 $q\ge h$，上带全空。否则令 $\ell_J$ 为组高，$b_J=\sum_{j\in J}w_j$，则
$$
          \sum_J\ell_J x_J^2\le (2h/q)(6x)^2\le72h,\qquad
          2\sum_J x_J b_J\le72h+\sum_j w_j^2.
$$
于是 661 式 (3) 被上述各项控制。所用条件只有一批内的凹性、原边费及真实行权，不需上带两侧为外露边。

<a id="middle"></a>

## 2　中间层保留实际面片

对 $[V,H]$ 沿 $V$ 的对角线分成至多两只凸父体，至多 $O(1+q)$ 个面。记 $B=B_E^*$。一只开父体内实际进入的非真面总权至多
$$
                              a=x+qB.                            \tag{2}
$$
确实从接点所在的 $V$ 的仿射三角片朝其一个角走，使平面在该角不低于 $V$。沿路直到首次碰 $H$ 或原边。三角片内一直不低于 $V$，三个角上 $H=V$，因而相遇必存在。原边由 $x$ 收取，$H$ 上只有至多 $q$ 份 813 的子图。

现在对这两只凸父体**直接**使用 592 式 (3)，按 631 第 4 节在内框加副本。凸体顶点数为 $O(1+q)$，加权截面顶点总数为 $O((1+q)a)$。实际相交对项至多为 $2I^\mu$。只有无副本的组能以原边进入，访问原边数为 $O(x/p)$。每次访问所在竖平面与父体的截面顶点数为 $O(1+q)$，平面中实际截段的加权数为 $O(a)$，短段数及短段对数分别为 $O(x/p)$ 和 $O((x/p)^2)$。这些估计在内框中仍成立。只需用有限个真实闭接触保住上界，原开体中未相交的对在收缩后可同时保持不相交。

所以在总费用及实际交对以外至多再收
$$
    C\big((1+q)(1+a)+x(1+q+a)+x^2+x^3\big)
                    \le C'(1+x)^4(1+B).                         \tag{3}
$$
三重交只按全体开父体一次收取。这里若把每个接触面都延长成完整支撑面，再在每只四面体内分别切割，就会从 $B$ 付到 $B^3$。

<a id="sum"></a>

## 3　指数矩只留给原边费

由 813，写 $L_E=\log(2+h_E)+Z'_E$，则
$$
 (B_E^*)^{3/2}\le C\left(h_E^{3/4} L_E^{3/4}+L_E^{3/2}\right)
                   \le C'(1+h_E+(Z'_E)^3).
$$
最后一步用杨氏不等式及 $\log^3(2+h)=O(1+h)$。再次用杨氏不等式，(3) 由
$$
                    C''\big((1+x)^{12}+1+B^{3/2}\big)
$$
控制。逐份求和取期望即得 (1)。按 631 取极限，各个满维体取闭覆盖。单独根列用自己的两端，四角图本来就是 $b_D$。$\square$

<a id="english"></a>

## English proof

For all batches of new rows and isolated root columns in 811 the positive-thickness layers $[V_E,U]$ admit a cutting of expected size $O(N)$, $N=r^2+m(r/n)^3$, with disjoint open tetrahedra avoiding $L$ and meeting at most $1/p$ actual inputs each, $p=r/n$. This finishes the isolated roots down to $b_D$.

By 811 the sums of $I_E^\mu$, of $1+w_{E,j}^2$ over rows and of $(1+x_E)^a$ over batches for any fixed $a>0$ have expectation $O(N)$. The global charge $O(1+W^2+M)$ in 631 has the same bound. In a batch write $q=\lceil(1+x)^2\rceil$. Partition into $\min(q,h)$ nonempty groups of rows of sizes differing by at most one. Join their full-width four-corner graphs into $H$. They agree at true height on the joins, so the union is concave and $V\le H\le U$.

For the upper bands $[H,U]$ use Sections 2 and 3 of 661. A straight segment enters at most two open bands of at most two convex parents each. Their open edge charges satisfy $\sum_J x_J\le6x$, and actual pairs cost at most $4I^\mu$. For $q\ge h$ all bands are empty. Otherwise, writing $\ell_J$ for the group sizes and $b_J=\sum_{j\in J}w_j$, we have
$$
       \sum_J\ell_J x_J^2\le (2h/q)(6x)^2\le72h,\qquad
       2\sum_J x_J b_J\le72h+\sum_j w_j^2.
$$
This controls (3) of 661, without exposed-side assumptions.

Split $[V,H]$ along the diagonal of $V$ into at most two convex parents of $O(1+q)$ faces. Write $B=B_E^*$. The entering nontrue weight of a parent is at most $a=x+qB$. From a contact move on its plane toward a corner of the lower affine triangle where the plane is at least as high as $V$. Up to a first meeting with $H$ or an edge the plane stays above or on $V$. At the corners $H=V$. Charge the edge to $x$ or the graph contact to one of the at most $q$ graphs of 813.

Apply (3) of 592 directly in these convex parents with the inner frames and copies of Section 4 of 631. The vertex count is $O(1+q)$ and the weighted section vertex count is $O((1+q)a)$. Actual intersecting pairs cost at most $2I^\mu$. Only labels without extra copies can contribute entering edges, giving $O(x/p)$ visits. At each visit the vertical plane section has $O(1+q)$ vertices and the actual slice segments have weight $O(a)$. The short segments and their pairs number $O(x/p)$ and $O((x/p)^2)$, respectively. These bounds persist on inner frames by simultaneous preservation of exclusions and missing pairs under sufficiently small perturbations. Charge triples once over the disjoint open parents. Beyond the global and pair terms this costs at most
$$
 C\big((1+q)(1+a)+x(1+q+a)+x^2+x^3\big)
                            \le C'(1+x)^4(1+B).
$$
The linear dependence on $B$ uses the actual sections in the convex parents.

By 813 and Young's inequality,
$$
 B^{3/2}\le C\left(h^{3/4}L_E^{3/4}+L_E^{3/2}\right)
                \le C'(1+h+(Z'_E)^3),
$$
using $\log^3(2+h)=O(1+h)$. Another application of Young bounds the cost by $C''((1+x)^{12}+1+B^{3/2})$. Sum and take expectations, then pass to the limit as in 631. Each isolated root already has its own full graph. For the column pieces it remains to stitch graphs of different widths down to the original column graphs. $\square$
