# 1093　让左右轨迹从同一点出发，两份角度费用相加

2026-12-23 UTC · 手册第 2 问 · [单向归约](1091_piercing_initial_segments_of_moving_points_and_the_planar_weak_net.md#transfer) · [单向反例](1092_a_stretched_grid_obstruction_for_one_sided_trajectories.md#main) · [English proof](#english)

<a id="model"></a>

## 1　双向条件

固定至多 $s$ 条有序竖线，称横坐标为时刻。有限表中的记录 $i$ 有一个起点 $p_i=(x_i,y_i)$，两份有限带权直线表 $F_i,B_i$ 都过 $p_i$，分别向右、向左使用。所有权非负。要求存在斜率 $\gamma_i$，使 $F_i$ 的斜率都至多为 $\gamma_i$，$B_i$ 的斜率都至少为 $\gamma_i$。没有要求不同记录的 $\gamma_i$ 相同。

对两个候选时刻 $a<b$ 和闭凸集 $K$，仅收 $a<x_i<b$ 的记录。$f_i$ 是 $F_i$ 中从 $p_i$ 到 $b$ 的整段在 $K$ 内的总权，$g_i$ 是 $B_i$ 中从 $p_i$ 到 $a$ 的整段在 $K$ 内的总权。令
$$
         M_{a,b}(K)=\sum_{a<x_i<b}\min(f_i,g_i),
        \qquad W=\sum_i(\|F_i\|+\|B_i\|).
$$
给定 $q>0$，只要求刺中存在一对 $a,b$ 使 $M_{a,b}(K)\ge q$ 的集合。用 $D(s)$ 记最坏的最少刺点数除以 $W/q$，$W>0$。允许任意平面刺点。

**引理 1。** $D(s)=O(\log(2s))$。对时刻表递归二分。在每个有至少两个时刻的节点，取介于两半之间的竖线。把起点落在本节点首末时刻之间的每条记录的两份表投到该竖线，在截点多重表上按门槛 $q$ 刺穿一维区间。每个 $K$ 在首次将 $a,b$ 分开的节点被命中。因为无论某条记录在分割线哪一边，至少有 $\min(f_i,g_i)$ 的权投到 $K$ 内。按不交区间计费，每层总价至多 $W/q$。$\square$

<a id="transfer"></a>

## 2　传回原问题

令 $T=\lceil\log_2(2R)\rceil$。对某个绝对常数 $A$ 有
$$
       f_2(R)=O\left(R^{3/2}T^{3/2}
                      \sqrt{1+D(\lceil AT^3\rceil)}\right).          \tag{1}
$$

**证明。** 采用 1090 的参数和共同分割，取 $A=2M+2$，把其中的 $H$ 换成 $1+D(\lceil AT^3\rceil)$。带内所有细条分界含带的左右边界为候选时刻。建表时不看 $K$。

用 1089 的共同类型，取满足该篇 (3) 的一档。令 $u_0,z$ 为该类型的最左、最右点。删除这两个点所在的两个细条，保留的类型项仍占至少一半，因为类型有至少 $c_\delta k/T$ 项，单条至多 $k/(CT)$，$C$ 可预先充分大。令 $a$ 为 $u_0$ 所在条的右界，$b$ 为 $z$ 所在条的左界。对同组的 $u,v$，$x_u<x_v$，这次同时要求
$$
                       v\in W_u^+,\qquad u\in W_v^- .               \tag{2}
$$
若类型原有 $m$ 项，则在 1089 第 4 节只需扣除至多 $6hm$ 个失败对。因 $h=\eta k/r$ 可先定 $\eta$ 充分小，通过 (2) 的期望同组数仍为 $\Omega(k^2/(Tr))$。

独立于上述选择，对同一细条内所有 $x_u<x_v$ 的点对建记录 $i=(u,v)$。起点始终是 $u$，$\gamma_i=m(u,v)$。记 $\rho_{uv}$ 为两点同组的概率。

* 对 1091 用的每个二进档 $J$，在 $u$ 右侧带内的角序中，取与 $v$ 相隔至多 $2J$ 个秩且在本细条右边的所有 $w$。若 $m(u,w)\le\gamma_i$，就把 $uw$ 以权 $\rho_{uv}/J$ 放入 $F_i$。
* 在 $v$ 左侧带内的角序中，以 $u$ 为中心取同样秩范围，限在本细条左边。此处**用 $v$ 查秩，但连线仍用 $u$**。若 $m(u,w)\ge\gamma_i$，把 $uw$ 以同样权放入 $B_i$。

两份表总权 $W=O(T n^2/r^2)$。对满足 (2) 的候选对，正向取 $D_u^+$ 的档，$W_z^+$ 全部出现在相应秩范围。每个 $w\in W_z^+$ 在 $uz$ 的延长线之下或线上。又 $u\in W_v^-$ 给出 $m(u,v)\ge m(v,z)$，故 $m(u,w)\le m(u,z)\le\gamma_i$。由 1089 的跨线性质，正向整段合格，$f_i\ge\rho_{uv}$。

反向取 $D_v^-$ 的档。由 $u\in W_v^-$ 及窗口包含，$W_{u_0}^-$ 全部在反向秩范围。由 $v\in W_u^+$ 得 $m(u_0,u)\ge\gamma_i$，且 $w\in W_{u_0}^-$ 在 $u_0u$ 向左的延长线之下或线上，故 $m(w,u)\ge m(u_0,u)$。对较晚的合格点 **$u$** 与较早的 $u_0$ 使用反向跨线性质，得到 $g_i\ge\rho_{uv}$。这说明左右档可以分别选取，计费无需遍历两档的笛卡尔积。

所以 $M_{a,b}(K)\ge c k^2/(Tr)$。用 $D(s)$ 得到 $O(D(s)R^2T^2/r)$ 的刺穿费用，其余费用和递归如 1090，得到 (1)。$\square$

<a id="restriction"></a>

## 3　水平反例为什么不自动传递

若两表中所有直线平行于同一个固定方向，则 $D$ 在这类表上至多为 $37$。剪切成水平方向，给每个起点权重 $\min(\|F_i\|,\|B_i\|)$，总重至多 $W/2$。每个正贡献记录都让 $K$ 包含从 $a$ 到 $b$ 的整个同高线段，故 $K$ 含有一个由 $a,b$ 和所有正贡献高度的两端定义的轴平行矩形。这个矩形含总权至少 $q$ 的起点。用[矩形线性弱网](53_rectangle_piercing_and_weak_nets.md)的系数 $74$ 即可。若方向来自固定的 $t$ 种，且每条记录只用同一种，逐方向用门槛 $q/t$ 给出 $37t W/q$ 的界。

1092 中的构造只提供向右的整段，未给出这一步需要的共同左端。对一般角度表还不能从本节的矩形论证得到常数界。

<a id="english"></a>

## English proof

Record $i$ has a starting point and two weighted lists of lines through it, the right slopes at most $\gamma_i$ and the left slopes at least $\gamma_i$. Count only starts strictly between two specified times. Give each start the lesser of the weights reaching the two endpoints within the hull. Write $D(s)$ for the normalized cost of piercing all hulls with total contribution at least $q$. Bisecting the list of allowed times and using interval piercing on each bisector gives $D(s)=O(\log(2s))$.

For (1) use a joint type from 1089 and remove its two extreme strips. Require both window tests in (2) for within-group pairs. The failure count at most doubles. Use the inner boundaries of the extreme strips as endpoints. Each sample pair $u,v$ defines one record based at $u$ with slope separator $m(u,v)$. On the right use the ranks at $u$ around $v$ as in 1091. On the left use ranks at $v$ around $u$ but draw the lines from $u$. In each class keep points outside the strip in the indicated direction and slopes on the indicated side, with weight $\rho_{uv}/J$.

For good pairs the entire right window of the last type point $z$ is included in the appropriate class. Its slopes from $u$ are at most $m(u,z)\le m(u,v)$ by the backward test. The entire left window of the first point $u_0$ is included by the forward test and the slopes from $u$ are at least $m(u_0,u)\ge m(u,v)$. Both crossing conclusions use $u$ as the start. Thus the minimum is at least the probability of sharing a group. The cost of the two rank lists adds. This proves (1) by the previous balance.

For a common fixed direction shear it to horizontal. Each contributing start supplies a full horizontal segment between the two times. Their convex hull contains a rectangle carrying starting weight at least $q$ with the smaller total weight at each start. Note 53 applies and the smaller weights sum to at most $W/2$.
