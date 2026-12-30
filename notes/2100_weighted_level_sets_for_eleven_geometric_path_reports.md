# 2100　按权的大小分档，十一条三步路的几何信息量

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2099](2099_geometric_cell_reports_for_five_paths_with_a_common_target.md) · [2102](2102_geometric_reports_on_arbitrary_fixed_stars_with_unequal_precisions.md) · [有限核验](../experiments/handbook_20261223/four_step_counts_and_geometric_reports.py)

<a id="main"></a>

下文引用中，G 指[笔记 2098](2098_third_moments_of_four_step_counts_and_three_hidden_incidence_paths.md)、H 指[笔记 2099](2099_geometric_cell_reports_for_five_paths_with_a_common_target.md)。

沿用 [笔记 2099](2099_geometric_cell_reports_for_five_paths_with_a_common_target.md) 的图、记录、格号、短路表及记号。$\epsilon$ 是格子的精度指数，$r=m^{-\epsilon}$。用 $k$ 条路，均从给定起点走到同一条未知末行 $j$，每条路只报一个中间标量的格号。加上末行自身的两个格号，共 $k+2$ 个。路表允许每个起终对有 $m^{o(1)}$ 条路，样本为任意 $m^{3+3k-o(1)}$ 条记录的均匀分布。

**定理。** 对每个固定 $1\le k\le11$ 和 $0<\epsilon\le1$，有
$$
       H(j\mid p,B_j,Z)
          =\big((3-(k+2)\epsilon)_++o(1)\big)\ln m .                \tag{1}
$$
除比例 $o(1)$ 的记录外，候选末行至多 $m^{(3-(k+2)\epsilon)_++o(1)}$ 条。当 $\epsilon>3/(k+2)$ 时，唯一确定末行的比例趋于一。对任意固定 $k\ge12$，在 $\epsilon\ge 2/9$ 仍有 (1)，在 $\epsilon>2/9$ 有上述唯一性。

这是下述估计的适用范围。十二条路的最优临界精度是否为 $3/14$，尚不能由这个估计决定。末行格号也计入了信息量。这里既没有精确化点线关联，也没有推出新的弱网上界。

<a id="s1"></a>

## 1　从一次平均推出整条尾界

把 H 的引理 2 改成保留全部分档。设 $D=m^d$，$B=m^b$，$d,b\in\{1-\epsilon,1\}$，$0<\epsilon\le1/2$。设源侧非负权 $w$ 至多 $m^{1-\epsilon+o(1)}$，且以 $U$ 为源侧规模有
$$
     |\{w\ge m^u\}|\lesssim_* U m^{-I(u)}\qquad (0\le u\le1-\epsilon).
$$
这里 $I(0)=0$，分段线性，斜率均不小于二，最大斜率有固定上界。以下指数估计对全部 $u$ 一致。目标侧平均 $v=B^{-1}\sum_{x\sim y}w(x)$ 仍不超过 $m^{1-\epsilon+o(1)}$，并以 $V$ 为规模满足同种尾界，只需改成
$$
                       I_{\rm new}(u)=\min(2I(u),I(u)+d).           \tag{2}
$$

**证明。** 把源权和目标在当前源档的度数都按二进分组。若目标平均至少 $m^u$，有一档源权约 $m^t$，度数约 $l$，使 $t\ge u-o(1)$ 且 $l/B\ge m^{u-t-o(1)}$。这里 $u$ 若趋零，直接用总数 $V m^{o(1)}$ 已足够。否则沿任一子列取 $u$ 有正下界。因 $t\le1-\epsilon+o(1)\le b+o(1)$，度数 $l$ 必超过固定大常数。仅保留源权不低于一的档也无影响。该档源点数 $x\lesssim_* U m^{-I(t)}$，靠近端点时按区间截取 $t$，指数只改变 $o(1)$。

用遗传关联界，目标数为 $O(x^2/l^3+x/l)$。除以 $V$，由 $U^2=VB^3$ 及 $UD=VB$ 给出
$$
    \lesssim_*
       m^{-2I(t)+3(t-u)}+m^{-I(t)-d+(t-u)} .
$$
斜率下界使两项在 $t=u$ 时最大，允许 $o(1)$ 的指数误差。二进档数仍只付次幂因子，得到 (2)。若界不能一致，取违反任一固定幂松弛的子列，令 $u$ 沿子列收敛，前述两种情况都已包含。证毕。

<a id="s2"></a>

## 2　三次平均及最后一次截断

从 H 第五节的第一次平均前开始。合格点 $q'$ 的 $w_{q'}$ 有二次矩和最大值的控制，故 $I_0(u)=2u$。三次平均依次取
$$
                       d_1=1-\epsilon,\quad d_2=1,\quad d_3=1-\epsilon.
$$
依 (2) 迭代得到 $I_1,I_2,I_3$。第一次平均后加常数不改变尾指数。第二次后先对 $q'$ 求和，再在每个二进档对 $j$ 用 Markov 不等式，合计仍只剔除 $m^{3-\delta_m}$ 条末行。正数 $\delta_m\to0$ 取法同 H 第四节，预先计入所有二进档及短路表的次幂因子。这样对每个保留的 $j$，能用同一个 $I_2$ 对 $q'$ 控制全部分档，第三次平均合法。

令 $R(j,j')$ 为两路的起点相同、中间点不同、读数相同的选择数。要求两末行在同一个格内。可以同时允许第一步斜率或中间横坐标读数重合，路表可用各位置清单的并。因为 $k$ 固定，长度仍为次幂。由 H 第六节及短路表有
$$
           R(j,j')\lesssim_* m^3r Z(j,j'),\qquad
           R(j,j')\lesssim_* m^3 .                                 \tag{3}
$$
第二式只数起点，之后两路各来自一份短表。在 $Z(j,j')$ 的估计中，相当于把权在 $1/r$ 处截断。于是只需 $0\le u\le\epsilon$ 的 $I_3(u)$。用 (2) 展开得
$$
                 I_3(\epsilon)=\min(16\epsilon,\ 1+7\epsilon,\
                                        2+3\epsilon,\ 3).
$$
因 $I_3$ 为凹的分段线性函数，$ku-I_3(u)$ 在该区间至多取两个端点的最大值。故 (3) 的非对角 $k$ 次幂和至多
$$
    \lesssim_* m^{6+3k}r^{k+2}\,
                    m^{\max(0,k\epsilon-I_3(\epsilon))}.            \tag{4}
$$
共同中间点的估计仍同 H，非对角部分不超过 (4)。对角部分直接以每个起点对末行的预留表长控制，至多 $m^{3+3k+o(1)}$。

<a id="s3"></a>

## 3　指数比较

要得到 (1)，只须
$$
                  I_3(\epsilon)\ge\min(k\epsilon,3-2\epsilon).      \tag{5}
$$
当 $(k+2)\epsilon>3$ 时，只要 $I_3(\epsilon)>3-2\epsilon$，(4) 的非对角项就比记录数少一个固定幂，故 H 第六节的唯一性证明也适用。

左侧从零起凹且非降，右侧先升后降。对于 $k\le11$，在 $0<\epsilon\le1/2$ 只须检查 $\min(3/(k+2),1/2)$，逐项代入即可。在 $2/9<\epsilon\le1/2$，四项都严格大于 $3-2\epsilon$。当 $\epsilon>1/2$，$k\le5$ 已由 H 覆盖，$k>5$ 只取五个位置即可。更明确地，对五个位置的好路径，非对角碰撞对的数量小于其满规模一个固定幂，补入每个新位置至多将碰撞对的数量乘 $m^{3+o(1)}$，这是给定两末行后只需一个共同起点以及两份短表。原有删选的比例亦可按 H 第四节选到足够小。故对相关选择的全部 $k$ 条路仍成立。

在 $k=12,\epsilon=3/14$，$I_3(\epsilon)=5/2$，而 $12\epsilon=18/7$，确实相差 $1/14$。这给出本方法下一处需改进的量，不能据此推出实际存在如此大的碰撞。[复算程序](../experiments/handbook_20261223/four_step_counts_and_geometric_reports.py) 用分数核验分段式，同时在整数格上独立枚举 G、H 中的两种碰撞计数。
