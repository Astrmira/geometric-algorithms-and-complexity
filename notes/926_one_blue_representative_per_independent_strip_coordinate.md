# 926　付过缺口树以后，每个独立的带坐标只需挑一段实际蓝接触

2026-12-19 · [English proof](#english) · [两色基](923_two_coordinate_systems_for_the_cycles_of_the_cell_table.md#mixed) · [缺口](924_a_gap_graph_for_ordered_strips_even_when_the_strip_graph_has_cycles.md#main) · [精确分价](925_exact_separation_into_a_gap_spanning_tree_and_a_strip_cycle_integral.md#main)

<a id="main"></a>

## 1　先选带坐标，再从接触段中挑代表

取 925 的 $D,H$，先在 $D$ 中选一棵生成树 $T_D$，包含行断口图的一份生成森林。令 $A$ 为树中非断口的坐标，$Z_A$ 是这些坐标同时为零的环向量。$Y$ 是 924 所允许的**全部**带向量，即只加行断口约束时的像。

**定理 1。** 投影 $Z_A\to Y$ 为同构。任选 $J$ 使带坐标 $(y_\lambda)_{\lambda\in J}$ 在 $Y$ 上给一组对偶基。则可以在每条 $\lambda\in J$ 上各挑**一段**蓝接触 $b(\lambda)$，使
$$
                         A\ \cup\ \{s_{b(\lambda)}:\lambda\in J\}
$$
给出 $Z^*$ 的一组基。特别地，$J$ 可以在 $H$ 任一生成森林之外选。这里先按代数坐标选择，若所用坐标不可打开，仍要按禁用或替代价格处理。

**证明。** 在 $D$ 上沿树解势方程，$f_o=0$。每个 $y\in Y$ 都有唯一树解。树外的断口只和树内断口形成基本环，其标号和对 $y$ 为零。故树解满足全部断口，不限制 $Y$。于是 $Z_A\cong Y$，$A$ 的坐标数恰为断口图分支数减一，由 925 式 (1) 的同一计数知它们独立。

在 $Z_A$ 的一组基上写这些带坐标的方阵，行列式为一。每一行都是所属带边上所有实际蓝接触坐标的和，按行展开行列式，至少有一个逐行取一项的行列式为一。加回 $A$ 便得结论。若只允许在 $H$ 的某个生成森林外挑带坐标，它们仍张成 $Y^*$，因为仅支撑在森林中的带环向量为零。$\square$

实际选择也可逐行做。先保持余下各行仍为和，逐一试把当前行改成一项，取仍有满秩者。每次都能继续。不保证每行取最便宜的那一项仍独立。

<a id="max"></a>

## 2　用每条带边的最贵一段计价

令 $p_e$ 为 925 的原价格。允许事先证明某段即使不能直接打开，它的坐标也由一批有限价坐标张成。具体给每个 $b$ 取
$$
  a_b=\min\{t\ge0:s_b\in\operatorname{span}
                   \{x_e:p_e\le t\}\},\qquad
  a_\lambda=\max_{b\mapsto\lambda} a_b ,
$$
$x_e$ 是相应红或蓝坐标，零向量取零。于是 $a_b\le p_b$。更紧地直接定义
$$
       \theta_\lambda=\min\{t\ge0:y_\lambda|_{Y_t}=0\}
                             \ \le\ a_\lambda.                    \tag{1}
$$
右端因为带坐标是各段坐标之和。取 $J$ 如定理 1。则
$$
       \boxed{B\le P_D+\sum_{\lambda\in J}\theta_\lambda
                            \le P_D+\sum_{\lambda\in J}a_\lambda.} \tag{2}
$$

事实上 $Y_t\subseteq Y$，故 $\dim Y_t\le\#\{\lambda\in J:\theta_\lambda>t\}$。按 925 积分即可。若在 $H$ 的某个生成森林外取**全部**带边，(2) 也成立。对所有生成森林取小，相当于在带图用 $\theta$ 的最大权生成森林。

这里用替代门槛时不需要真的把替代名单的价格相加。一个更一般的解释如下。若一组基的每个元素都能用价格至多各自 $t_i$ 的坐标张成，则对每个门槛 $t$，价格至多 $t$ 的坐标秩至少是 $\#\{i:t_i\le t\}$。贪心基逐档就不贵于这些门槛的总和。用这种替代时不承诺最终基还保留原来那一棵 $T_D$ 或逐带的单段选择。

<a id="cycle"></a>

## 3　怎样验证一条带坐标已消失

以 $L(C)=\sum_{e\in C}\ell_e$ 记缺口图一只环的标号和，限制在 $Z_1(H)$ 上。则
$$
 \theta_\lambda\le t
 \quad\Longleftrightarrow\quad
 (y\mapsto y_\lambda)\in
     \operatorname{span}\{L(C):C\text{ 为 }D_t\text{ 的环}\}.     \tag{3}
$$
的确，右侧这一批线性式的共同核就是 $Y_t$。给出 $D_t$ 的一份偶度边集，其标号和等于这条带坐标在 $Z_1(H)$ 上的限制，便给出一份证书。多条带可共用同一缺口边，不按共用次数重复收取该边的全价。

<a id="english"></a>

## English proof

In 925 take a spanning tree of the gap graph containing a spanning forest of the row breaks. Write $A$ for the nonbreak coordinates in the tree. Let $Y$ denote all attainable strip vectors with just the break constraints, and $Z_A$ the common kernel of $A$ in the cycle space. The projection $Z_A\to Y$ is an isomorphism. For each $y\in Y$ the tree equations give unique potentials with root zero. Each remaining break closes a cycle of breaks alone and is automatically satisfied. The number of coordinates in $A$ is the number of break components minus one, so these coordinates are independent by the dimension calculation of 925.

Choose any strip coordinate basis $J$ of $Y^*$. Such a basis may be chosen outside any prescribed spanning forest of $H$ since no nonzero strip cycle is supported in a forest. On a basis of $Z_A$, the matrix of the chosen strip coordinates has determinant one. Each row is the sum of the actual blue contact coordinates over its strip edge. Multilinearity gives a nonzero term choosing just one contact per row. Together with $A$ these contacts give a basis of $Z^*$. One can keep all later sums intact and replace rows successively by single terms preserving full rank. Choosing the cheapest term independently need not work. For operations, availability still matters.

Let $a_b$ be the first threshold where $s_b$ is spanned by available coordinates, zero for a zero vector. Let $a_\lambda$ be the maximum over its contacts. The first threshold $\theta_\lambda$ at which coordinate $\lambda$ vanishes on $Y_t$ is at most $a_\lambda$ since the strip coordinate is their sum. As $Y_t\subseteq Y$, its dimension is at most the number of coordinates in $J$ with $\theta_\lambda>t$. Integration gives (2), also for the whole complement of a prescribed strip forest. Minimizing that latter bound uses a maximum weight spanning forest for $\theta$.

Substitution uses thresholds rather than the total cost of all the certificates. At every price the rank of the available coordinates is at least the number of independent target vectors already spanned. Greedy basis selection realizes the resulting cost bound, possibly changing both the tree and the representatives. Finally (3) follows because $Y_t$ is the common kernel of the cycle label sums in $D_t$ on $Z_1(H)$. An even subgraph whose label sum gives the desired coordinate on that space is a certificate. Different certificates may use the same edges.
