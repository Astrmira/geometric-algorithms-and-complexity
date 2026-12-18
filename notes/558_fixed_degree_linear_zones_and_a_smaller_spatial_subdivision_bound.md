# 558　固定次数内区与单面线性，三维精确分割去掉内区损失

2026-12-18 · [English proof](#english) · [有界二阶导数比](557_linear_inner_zones_of_circles_and_convex_graphs_with_bounded_curvature_ratio.md#main) · [空间分割的归约](543_an_unrestricted_triple_count_in_the_reduction_to_fixed_degree_inner_zones.md#main) · [第 7 问原题](151_handbook47_cuttings_and_exact_subdivisions.md)

<a id="main"></a>

## 1　次数只进反 Ackermann 函数

令 $\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$。下列两种量都有绝对常数上界
$$
                 O\big(n\mathcal A(\min\{D,n\})\big).             \tag{1}
$$

* 对位于非零实二元多项式零集上的一张连续严格凸函数图，数 $n$ 条弦在图内侧所有不同贴图面的边界总复杂度。
* 给定 $n$ 条平面线段，所有端点都位于同一个非零实二元多项式的零集上，数**任一指定面**的有向边侧，桥可计两侧。

两处 $D\ge1$ 都是多项式的总次数上限。采用 [522](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#main) 和 [523](523_single_faces_with_endpoints_on_a_curve_reduce_to_one_convex_arc.md#main) 各自的一般位置。证明直接取 557 的 $M=8$，故 522 的 $\Psi(n)$ 为绝对常数阶。代回两篇的定理 1 即得。特别地，固定次数均为线性。第二条允许零集可约，允许两端在不同分支。没有把第二条推广到所有面复杂度之和。

<a id="spatial"></a>

## 2　三维的无条件上界

取三维 $n$ 张三角形，$m$ 个真有公共点的无序三元组。$\tau_0$ 为内部两两不交、覆盖空间且开内部避开全部三角形所需的最少四面体数。一般位置下取 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的普通横穿数 $X$，以及 543 选出的叶室中恰有两个活跃标签的三重交数 $t\le m$。写
$$
 N=1+n^2+m,\quad L=\log_2(4+X/N),\qquad W=1+\log^*(2+L).
$$
则
$$
              \boxed{\tau_0=O(N+n^2\mathcal A(L)+tW).}            \tag{2}
$$
确实，对 543 的固定次数 $d_*$，$\Psi_{d_*}(n)\le\Psi(n)=O(1)$。这消去了式中的内区项，即使侧向换面数很大也成立。

对任意输入，取 $L_n=1+\log_2(2+\mathcal A(n))$ 和 $W_n=1+\log^*(2+L_n)$，有
$$
 \boxed{\tau_0=O\big(m+\min\{n^2 L_n,\ n^2\mathcal A(L_n)+m W_n\}\big).} \tag{3}
$$
由 $X=O(n^2\mathcal A(n))$ 得 $L=O(L_n)$。先在一般位置用 (2)，再用 [151 的极限](151_handbook47_cuttings_and_exact_subdivisions.md#survival) 回到原输入。这里使用 $m$ 代替 $t$，不要求扰动保留每个活跃标签。最后与 [309](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact) 取小。特别地若 $m=0$，额外因子从 $L_n$ 降到 $\mathcal A(L_n)$。若 $m=O(n^2)$，额外因子至多 $O(W_n)$。

## 3　尚需控制什么

[543 的深度计算](543_an_unrestricted_triple_count_in_the_reduction_to_fixed_degree_inner_zones.md#balance)仍按整棵树的分组数收取加法合并费用。固定次数把每个分组内部的费用压到线性，但组数随树深增长。另一项来自活跃边界腔室中的混合三重交。现有证明若能把分组合并费用和 $tW$ 同时压至 $O(N)$，就给出三维精确端。式 (3) 没有给出三维任意冲突预算下的紧阶，也没有解决高维原题。

<a id="english"></a>

## English proof

Use $\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$. For either of the following counts we have an absolute bound $O(n\mathcal A(\min\{D,n\}))$.

1. The total inner boundary complexity of the incident faces of $n$ chords of a continuous strictly convex graph contained in a real algebraic curve of degree at most $D$.
2. The number of oriented edge sides of any one specified face of $n$ planar segments with all endpoints on the zero set of one nonzero real polynomial of total degree at most $D$.

Use the respective general position conventions of [522](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#english) and [523](523_single_faces_with_endpoints_on_a_curve_reduce_to_one_convex_arc.md#english). The [bounded ratio theorem](557_linear_inner_zones_of_circles_and_convex_graphs_with_bounded_curvature_ratio.md#english) with $M=8$ gives $\Psi(n)=O(1)$ in 522. Substitute this into the first theorem of each note. The second assertion allows reducible curves and endpoints on different branches.

For $n$ triangles in three dimensions, let $m$ count intersecting triples, $N=1+n^2+m$, and $\tau_0$ denote the minimum size of a tetrahedral subdivision with no input in any open cell. In general position use the ordinary switch count $X$ and selected mixed triple count $t$ of [543](543_an_unrestricted_triple_count_in_the_reduction_to_fixed_degree_inner_zones.md#english). Put $L=\log_2(4+X/N)$ and $W=1+\log^*(2+L)$. As $\Psi_{d_*}(n)\le\Psi(n)=O(1)$, the first theorem there yields
$$
                      \tau_0=O(N+n^2\mathcal A(L)+tW).
$$
This holds regardless of how many switches are hidden from direct view. For arbitrary inputs let $L_n=1+\log_2(2+\mathcal A(n))$, $W_n=1+\log^*(2+L_n)$. We obtain
$$
         \tau_0=O\big(m+\min\{n^2 L_n,\ n^2\mathcal A(L_n)+m W_n\}\big).
$$
Indeed $X=O(n^2\mathcal A(n))$ implies $L=O(L_n)$. Use $t\le m$, then take the limit in [151](151_handbook47_cuttings_and_exact_subdivisions.md#survival) and combine with [309](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#english). In particular the extra factor falls to $\mathcal A(L_n)$ for $m=0$ and is $O(W_n)$ for $m=O(n^2)$. The group combination cost with a growing tree and the cost of mixed triples are still outstanding in the exact three-dimensional problem. Arbitrary conflict budgets and higher dimensions remain open.
