# 1091　同时经过一条竖线的初始线段能否用线性个点刺穿

2026-12-23 UTC · 手册第 2 问 · [共用分割](1088_a_common_distribution_of_partitions_for_convex_sets_spanning_a_slab.md#main) · [角窗](1089_two_angular_orders_and_one_cut_for_a_whole_type.md#windows) · [一般上界](1090_an_improved_logarithmic_factor_in_the_planar_weak_net_bound.md#main) · [English proof](#english)

<a id="problem"></a>

## 1　一个只问起点和截止时刻的问题

给一张有限的非负带权表，行 $e$ 在时刻 $a_e$ 出现，之后的位置是仿射函数 $y_e(t)$。给出至多 $s$ 个实截止时刻。对任意闭凸集 $K\subseteq\mathbb R^2$ 及一个截止时刻 $d$，记
$$
   M_d(K)=\sum_{e:\ a_e\le d,\ [(a_e,y_e(a_e)),\,(d,y_e(d))]\subset K}\lambda_e .
$$
允许起点和直线重复。只要某个 $d$ 有 $M_d(K)\ge q$，就要求刺中 $K$。设 $G(s)$ 为对每张表、所有截止时刻的选法和 $q>0$，最坏最小刺点数与 $(\sum_e\lambda_e)/q$ 之比的上确界，总质量取正。这里的刺点可在平面任意位置。把每一行理解为一个会移动的点时，$K$ 必须从该点出现起一直包含它到所选时刻。

先限制记账的出现时刻。用截止时刻排序得到 $d_1<\cdots<d_s$，把一行附在首个不早于它的截止时刻，下标记为 $i$。若一个也没有，则忽略该行。对目标 $d_j$，允许选任一整数 $a\ge1$，但只收下标满足
$$
                            a\le j-i+1\le 2a
$$
的行。这一版本记为 $G_*(s)$。对截止时刻不满 $s$ 个的输入也取上确界。
$$
                1\le G_*(s)\le 4(1+\lfloor\log_2 s\rfloor),\qquad
                G_*(s)\le G(s)=O(\log^2(2s)).                       \tag{1}
$$
下界用单行。取 $b$ 为不超过 $a$ 的最大二次幂，把 $j$ 向下取整到 $b$ 的倍数 $l$。因为 $j\ge a\ge b$，故 $l\ge b$。被收的行都有 $l-4b<i\le l$。在 $d_l$ 上取这些下标范围内**全部行**的位置，刺中质量至少 $q$ 的一维闭区间，费用至多该处总质量除以 $q$，由不交区间贪心即得。每行每个 $b$ 至多计四次。最后若没有下标限制，按 $j-i+1$ 作二进分档，某一档至少给 $q/(1+\lfloor\log_2s\rfloor)$ 的质量，代入限域界即可。

<a id="transfer"></a>

## 2　传回弱网的方向

令 $T=\lceil\log_2(2R)\rceil$。对任一非减函数 $B(s)\ge1$，若 $G_*(s)\le B(s)$ 且 $B(s)=O((\log(2s))^2)$，则
$$
        f_2(R)=O\!\left(R^{3/2} T^{3/2}
                              \sqrt{B(\lceil A T^3\rceil)}\right)     \tag{2}
$$
对某绝对常数 $A$ 成立。特别地，若 $G_*(s)=O(1)$，则平面上界可降至 $O(R^{3/2}T^{3/2})$。这是充分条件。

**证明。** 使用 1090 的粗带及细条，$s=2^{\lceil\log_2(MT^3)\rceil}$，取 $A=2M$，但取
$$
            r=\lceil\sqrt{RT B(\lceil A T^3\rceil)}\rceil,\qquad
            h=\eta k/r .
$$
与 1089 一样保留中间的合格点，删去档号在一条内变化的细条。按 1089 式 (3) 取共同类型及中位项。选横向次序使首项至中位项的条数不大于中位项至末项的条数，截取首项到中位项为候选点，末项为 $z$。这次把截止时刻 $d$ 定在 $z$ 所在细条的左边界。以各细条的右边界为时刻表，各候选点的附着下标正是其所在细条。若首、中、末条下标为 $i_0,j_0,l_0$，则对候选点有 $l_0-j_0\le l_0-i\le 2(l_0-j_0)$。因截止下标 $j=l_0-1$，这正是限域条件。由 1089 第 4 节的同组点对下界，期望至少有 $c_1 k^2/(Tr)$ 个同组有序对 $(u,v)$ 满足 $x_u<x_v$、$v\in W_u^+$。

现在**在选择任何凸集之前**给两个横向分别建一张行表。对每一对同细条的 $u,v$ 且 $x_u<x_v$，令 $\rho_{uv}$ 为它们同组的概率。对每一档 $J$（二次幂，覆盖 $[\delta k/16,n]$），在 $u$ 右侧带内点的角序中，取与 $v$ 的秩相差至多 $2J$ 的各个 $w$。给直线 $uw$ 加一行，起点 $u$，权重 $\rho_{uv}/J$。每对每档至多 $5J$ 个位置，故全表总质量至多
$$
               O_\delta(T)\sum_{u,v}\rho_{uv}
                       =O_\delta(T n^2/r^2).                        \tag{3}
$$

对上面选中的候选对，取该档 $J$。$W_z^+\subseteq W_u^+$，后者是含 $v$ 的长度小于 $2J$ 的角序段。前者至少有 $J$ 项，因此每对至少贡献 $\rho_{uv}$ 的质量。对每个贡献的 $w$，$uw$ 在 $d$ 的位置属于 $K$，又 $u\in K$，由凸性整段在内。所有候选对的这个 $d$ 相同。同组有序对的期望就是相应的 $\rho_{uv}$ 之和，故
$$
                       M_d(K)\ge c_1 k^2/(Tr).                      \tag{4}
$$
截止时刻只需各细条右界。用 $G_*(s)$、(3)、(4) 代替 1090 中的分尺度计数，得费用 $O(B(\lceil A T^3\rceil)R^2T^2/r)$。其余为 $O(R r T+r^2)$ 和原来的两种递归，按 1090 第 3 节归纳得 (2)。$\square$

<a id="english"></a>

## English proof

Each weighted trajectory starts at a specified time and moves affinely. A closed convex set qualifies if for some common deadline it contains the initial segments of trajectories of total weight at least $q$. Write $G(s)$ for the worst piercing number divided by total weight over $q$, for at most $s$ deadlines.

For $G_*(s)$ attach each row to the first available deadline $i$. Only count rows with $a\le j-i+1\le 2a$ for a common positive integer $a$ and deadline index $j$. Round $a$ down to a power of two $b$ and $j$ down to a multiple of $b$. At this earlier deadline each contributing row has already started and belongs to the preceding $4b$ positions including the deadline. Interval piercing at the multiples of $b$ charges each row at most four times at that scale. A further dyadic pigeonhole gives the unrestricted bound in (1).

To prove (2), use the two orientations and the joint type in 1089. Orient so the median strip is closer to the first than to the last, allowing equality. Take candidates through the median strip and use the boundary just before the last strip as the deadline. They all satisfy the index restriction. There are $\Omega(k^2/(Tr))$ expected good pairs.

The weighted list is independent of the hull. For each ordered pair $u,v$ from the same strip, take their probability of sharing a group. In each dyadic class $J$, give this probability divided by $J$ to the trajectories from $u$ through each of the at most $5J$ points within $2J$ ranks of $v$ in angular order. This yields (3). For a good pair in the chosen class, all the points in the window at $z$ qualify by nesting. There are at least $J$ of them and the whole initial segment lies in the hull. This proves (4). Apply the hypothesized bound for $G_*$ and balance as in 1090. No constant bound is assumed in the unconditional planar theorem.
