# 825　沿红墙截短一行，每对标签只在共同穿缝时重复

2026-12-19 · [English proof](#english) · [原极大行](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#rows) · [上带](661_sparse_interpolation_removes_the_product_of_edge_load_and_roof_size.md#upper) · [行片](807_row_sweeps_from_red_contacts_in_a_column_tree.md#main) · [切口](822_stopping_a_row_sweep_on_an_entire_removed_contact.md#main)

<a id="main"></a>

## 1　一条行的确定性恒等式

取 822 切开前的一条极大行 $\rho$，其真实屋面是一只平面凸四边形，仍记 $\rho$。用该行中若干道红缝从一端到另一端分成 $D_1,\ldots,D_s$，均取闭集。令 $u_a=D_a\cap D_{a+1}$，即这道缝在该行上的闭屋面线段。按 811 用非真面三角形 $T_i$ 和权重 $\mu_i$。写
$$
             H_i=\{a:T_i\cap D_a\ne\varnothing\}.
$$
则逐份样本有
$$
 \begin{aligned}
 \sum_{a=1}^s\omega(D_a)^2
   &=\sum_{i,j}\mu_i\mu_j{\bf1}_{H_i\cap H_j\ne\varnothing}
       +\sum_{a=1}^{s-1}\omega(u_a)^2\\
   &\le \omega(\rho)^2+\sum_{a=1}^{s-1}\omega(u_a)^2.           \tag{1}
 \end{aligned}
$$
第一项取有序对，含 $i=j$。两个标签只须遇到同一块，接点可以不同。

**证明。** $T_i\cap\rho$ 凸。按行的线性次序，$H_i$ 是整数区间或空集，且 $a,a+1\in H_i$ 当且仅当 $T_i$ 遇 $u_a$。一步跨缝须遇该缝，反向由闭集给出。对 $H_i\cap H_j$ 计元素数，非空时等于一加相邻对数。乘权求和得 (1)。此论证也包括只在缝的端点接触。$\square$

<a id="sum"></a>

## 2　只需付实际切口

将 $F$ 中一道接触 $c$ 沿其行单位 $y$ 各取一条上述线段 $u_{c,y}$，定义
$$
               A(c)=\sum_{y\in c}\big(1+\omega(u_{c,y})^2\big).
$$
用 822 的 $\mathcal E$ 和 811 的真实行权 $w_{E,j}$。有
$$
      \boxed{\mathbb E\sum_{E\in\mathcal E}\sum_{j=1}^{h_E}
                    (1+w_{E,j}^2)
       \le C\left(N+\mathbb E\sum_{c\in F}A(c)\right).}         \tag{2}
$$
事实上每一条森林行只负担至多三个所用行段，分片内部取子段只会降低闭接触权。新增行数正好是 $\sum_{c\in F}|c|$。对每条原行用 (1)，再用 630 的指数和界即得 (2)。这一步不需要切开后各短行权的指数矩。

同一证明适用于任何正整数次方，按有序多元组求和即可。这里二次方来自 661 的上带估计。

<a id="english"></a>

## English proof

### 1. Repeated pairs on a row

Let $\rho$ denote the actual roof of a maximal row before the operation of Note 822. This is a convex planar quadrilateral. Certain red seams divide it, in order, into closed pieces $D_1,\ldots,D_s$, with closed roof segments $u_a=D_a\cap D_{a+1}$. Use the nontrue triangles and weights of Note 811 and put $H_i=\{a:T_i\cap D_a\ne\varnothing\}$. For every realization,
$$
 \begin{aligned}
 \sum_{a=1}^s\omega(D_a)^2
   &=\sum_{i,j}\mu_i\mu_j{\bf1}_{H_i\cap H_j\ne\varnothing}
       +\sum_{a=1}^{s-1}\omega(u_a)^2\\
   &\le \omega(\rho)^2+\sum_{a=1}^{s-1}\omega(u_a)^2.            \tag{1}
 \end{aligned}
$$
The first sum uses ordered pairs including the diagonal. Contacts with the same piece can be at distinct points.

Indeed $T_i\cap\rho$ is convex, so $H_i$ is an integer interval or empty. It contains both $a$ and $a+1$ exactly when $T_i$ meets $u_a$, by separation and closedness. The size of $H_i\cap H_j$, if positive, is one plus its number of adjacent pairs. Summing this identity proves (1), including contacts at the endpoints of a seam.

### 2. The charge on opened contacts

Write $u_{c,y}$ for this segment in unit row $y$ of contact $c$ and put
$$
               A(c)=\sum_{y\in c}\big(1+\omega(u_{c,y})^2\big).
$$
For the batches of Note 822 with the true row weights of Note 811,
$$
         \mathbb E\sum_{E\in\mathcal E}\sum_{j=1}^{h_E}
                    (1+w_{E,j}^2)
       \le C\left(N+\mathbb E\sum_{c\in F}A(c)\right).          \tag{2}
$$
Each forest row supplies at most three pieces to this sum, and restricting a closed contact list to a subrow only reduces its weight. The increase in the row count is exactly $\sum_{c\in F}|c|$. Sum (1) over original rows and apply Note 630. This requires just a second moment after opening. The identity itself works for all positive integer moments by summing over ordered tuples.
