# 2198　同一点和两条行的四个自由坐标不能一起贴近短方程

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md) · [2195](2195_excluding_algebraic_surfaces_in_the_three_free_flag_coordinates.md) · [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md) · [2197](2197_joining_records_with_a_common_last_line_at_a_fixed_start.md) · [有限核验](../experiments/handbook_20261223/an_order_cut_and_two_records_with_the_same_terminal_line.py)

<a id="main"></a>

<a id="s1"></a>

## 1　不预先固定中心坐标

沿用 [2194](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s1) 的早图和公共表，$0\le\rho,\theta<1$，令 $r=h\exp(m^\theta)$。图的两侧可互换。用 $(t,u)=(x,y)$ 表点，用 $(t,u)=(s,-b)$ 表行。相邻顶点 $v,w$ 满足
$$
                         u_v+u_w=t_v t_w+O(\tau).
$$
每份有序记录 $(i,p,j)$ 由同一中心 $p$ 和两个不同邻居 $i,j$ 组成。取四元组
$$
                         (t_p,u_p,t_i,t_j).
$$
**定理。** 每份记录可单独选一个在代入整张公共表后非零的短多项式。四元组距其实零集至多 $r$ 的记录不能有 $m^{5-o(1)}$ 份。相同结论适用于归一化小值 $(r/C)^D$，$C$ 取充分大绝对常数。对固定 $D,\rho,\theta$，存在 $\sigma>0$，表长至多 $m^\sigma$ 和整式对数系数和至多 $m^\rho$ 时，成功记录数至多 $m^{5-\sigma}$。

以下证明按距离的结论。小值形式用 [2195 第四节](2195_excluding_algebraic_surfaces_in_the_three_free_flag_coordinates.md#s4) 的插值，把三轴换成四轴。固定幂形式取 $\sigma\downarrow0$ 的反例子列。中心为行时用到 [2195](2195_excluding_algebraic_surfaces_in_the_three_free_flag_coordinates.md#s1) 的对偶版，直接交换两侧或把 $(s,-b,x)$ 换为 $(s,sx-y,x)$ 即可，实际位置差 $O(\tau)$。这种换元是多项式可逆的。

<a id="s2"></a>

## 2　对邻居参数敏感的记录

若有满幂反例，对每个命中取一处邻近零点，仍按 [2195](2195_excluding_algebraic_surfaces_in_the_three_free_flag_coordinates.md#s2) 取在该处为零且有非零梯度的短式 $Q$。记单位法向按四个坐标依次为 $(A,B,C,D_1)$。

先设 $|D_1|\ge m^{-10}$。用 [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md#s1)，以 $t_j$ 为唯一保留坐标，前三项作 $Z$，它们的真实值作 $Z_*$，$X$ 为空。得到一元式的指定根，离 $t_j$ 至多 $m^{O(1)}r$。若有 $m^{5-o(1)}$ 份这样的记录，每个 $p$ 固定一个能照顾最多 $j$ 的 $i$。此时共有 $m^{4-o(1)}$ 面不同的旗 $(p,j)$，用一个逐中心的组即可读第一坐标。每组含公共表、$p$ 的坐标及 $t_i$，还可附上 $r,m$。这与 [2194 第三节](2194_reading_from_a_subpower_table_above_the_least_late_height.md#s3) 矛盾，误差取稍大的 $\theta'<1$。$|C|\ge m^{-10}$ 同理。

故可设 $|C|,|D_1|<m^{-10}$。在各记录内排序，使
$$
                           |A+t_i B|\ge 1/(20m).                  \tag{1}
$$
确实 $|t_i-t_j|\ge1/m$，若二者都不合格则 $|B|\le1/10$ 且 $|A|<1/3$，与单位长度矛盾。此处 (1) 用真实 $t_i$，法向在邻近零点计算。

<a id="s3"></a>

## 3　两处零点可以各自移动

由 [2197](2197_joining_records_with_a_common_last_line_at_a_fixed_start.md) 选固定 $i$ 及 $m^{4-o(1)}$ 面不同的 $(q,k)$。逐面取两份成功记录 $(i,p,j),(k,q,j)$，其中 $p\ne q$。固定 $i$ 的真实坐标为 $(a,b)$，只把这两个数添到公共表。写
$$
        X=t_p,\quad z=t_j,\quad v=(t,u,s)=(t_q,u_q,t_k).
$$
两记录的短方程记为 $Q_1,Q_2$。写出三条方程，把 $X,z$ 当作中间未知量，
$$
 \begin{split}
       Q_1\big((X,aX-b,a,z)+\eta_1\big)&=0,\\
                 (X-t)z-aX+b+u+\eta_0&=0,\\
       Q_2\big((t,u,s,z)+\eta_2\big)&=0.
 \end{split}                                                       \tag{2}
$$
$\eta_1,\eta_2$ 各有四个分量，$\eta_0$ 是一个标量。由三处旗误差及两处邻近零点，在给定真值可取 $\|\eta\|_\infty\le 2r$ 满足 (2)。特别是无需让两处零点给 $z$ 完全相同的坐标。

以第一和第三行各自在零点的梯度长度归一相应的微分，仅为估计，不改写 (2)。记两个单位法向为 $(A_l,B_l,C_l,D_l')$，$l=1,2$。前两行关于 $(X,z)$ 的矩阵为
$$
               \begin{pmatrix}A_1+aB_1&D_1'\\ z-a&X-t\end{pmatrix}.
$$
由 (1)、$|X-t|\ge1/m$ 和 $|D_1'|<m^{-10}$，行列式模至少 $1/(40m^2)$，逆矩阵范数 $O(m^2)$。前两式消去 $(X,z)$ 后，第三行对 $(t,u)$ 的微分为
$$
                          (A_2,B_2)+O(m^{-8})
$$
因为它只经 $z$ 受到前两式的影响。至少一个分量的模大于 $1/2$。将该分量同 $(X,z)$ 一起作未知量，(2) 的相应方阵可逆，解对全部 $\eta$ 的变化率为 $m^{O(1)}$。各行用过的梯度长度在矩阵和右端同时消去。

在 [2196](2196_projecting_a_regular_solution_by_the_variation_of_its_parameters.md) 中保留 $v$，取 $Z=\eta$、$Z_*=0$，可用 $K=m^{10}$。于是 $(t_q,u_q,t_k)$ 落在某个非零短方程的 $m^{O(1)}r$ 邻域。即使 $Q_1,Q_2$ 分别改变，公共表只添加了 $a,b,m,r$。这些旗有 $m^{4-o(1)}$ 面，故与 [2195](2195_excluding_algebraic_surfaces_in_the_three_free_flag_coordinates.md) 矛盾。

这里用到的是一条三步路的两个位置上都有检验。只知道每个点有一份指定的邻居对满足方程时，配对数可能远远不足。
