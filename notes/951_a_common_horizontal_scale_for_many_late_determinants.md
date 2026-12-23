# 951　按同一个横距选出近线性多档相隔的真实晚期行列式

2026-12-23 · [两段共同标号](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#time) · [带内计数](750_one_horizontal_width_for_early_recovery_and_middle_growth.md#growth) · [分批读取](950_fixed_depth_recovery_in_independent_batches.md#main) · [算术限制](952_no_low_degree_algebraic_approximants_even_in_unrelated_fields.md#main) · [English proof](#english)

<a id="main"></a>

## 1　输出的尺度要和插值的损失匹配

假设平面一般凸集弱网没有任何固定幂的 $O(R^{3/2-\epsilon})$ 改进。用 [405 §2](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale) 和 [421](421_strictly_concave_rows_and_rank_separated_chords.md#main) 得到 750 §1 的近极值表，且每行严格凹。只用到下列性质，因而定理也适用于直接给出这些条件的表。

* 有 $m^{3+o(1)}$ 个标号和行，每行 $m$ 项，$x\in[0,1]$，行内横坐标互异。共标号行的割线方向区间不交。
* 行按正高度 $H_i$ 非降排列，每行都在竖直半宽 $H_i/100$ 的仿射带内，全部割线斜率离某个 $s_i$ 至多 $10H_i$。
* 对任意仿射函数 $g$、半宽 $v\ge0$ 和正整数 $t$，本行落在带 $|Y-g(x)|\le v$ 内且在此前至少有 $t$ 次高度不小于 $16v$ 的出现的标号至多 $C(Tm\log^2(2m)/t+\log(2m))$ 个，$T=m^{o(1)}$。这是 [373 式 (1)](373_multiple_matchings_at_separated_scales_of_affine_error.md#main)。

先作公共纵向正缩放使 $|Y|\le1$，所有 $H_i,s_i$ 同步缩放。以下所有量均在该坐标系中定义。

**定理 1。** 可选早、晚两段 $E,F$，共同标号集 $U$，早期关联子表 $\mathcal E$，以及
$$
                0<w\le1,\quad Q=8/w,\quad B=m^{1-o(1)},
                  \quad \tau=\max_{i\in E}H_i .
$$
对任意固定 $\xi>0$，从 $\mathcal E$ 任删至多 $m^{4-\xi}$ 次关联。给定任意固定 $0<\delta<1$，以下结论同时成立。

1. 用余下早期关联和横距至少 $w$ 的读法作 950 的分批恢复。任一晚期三元组如由已恢复标号组成，其三个读取式的叶标号表合计只有 $m^{6\delta+o(1)}$ 种可能。
2. 有至少 $B$ 个正闭区间 $[a_j,b_j]$，满足
   $$
                a_1\ge Q^{20B}\tau,\qquad a_{j+1}\ge Q^4 b_j .       \tag{1}
   $$
   每个区间都能取 $m^{2+o(1)}$ 条不同晚期行，各区间用行不重复。每行有横向依次排列的三组已恢复标号，每组 $m^{1+o(1)}$ 项，组间横距至少 $w$。在每组各取任一点 $u,z,v$，有
   $$
                 |\det(1,x,Y)_{u,z,v}|\in[a_j,b_j].                \tag{2}
   $$

这里的真行列式用原始数据计算。读法尚未作用到 (2)。$Q$ 可以大于 $m$ 的任意预设函数所允许的常规多项式范围，(1) 让后续算术复杂度能用 $\log_Q$ 计。无需对 $Q$ 另设上限。

<a id="prune"></a>

## 2　先保住早晚两侧的度

用 749 引理 1、2，取两段和共同标号 $U_0$。可以使两段内的保留行对同一集合 $U\subseteq U_0$ 有大度，同时每个 $U$ 中标号在两段分别有大度。具体取 $h_0=m^{o(1)}\to\infty$，使 $|U_0|\ge m^3/h_0$，其每个标号在每段至少有 $m/h_0$ 次出现，两段合计至多 $h_0m^3$ 行。反复作下列删除。

* 删掉在当前标号中度小于 $m/h_0^6$ 的行。
* 删掉在任一段度小于 $m/(2h_0)$ 的标号。

每个删去的标号可向此前删去的行收取至少 $m/(2h_0)$ 次关联。每条行只能按删除时尚在的标号支付，总费用至多 $m^4/h_0^5$。所以至多删除 $2m^3/h_0^4$ 个标号。这一同步修剪无需假设两段之间独立。

重新取 $h=m^{o(1)}\to\infty$ 足够大，支配 $T,\log(2m),C$、750 §1 的各次幂小量和 749 式 (1) 的因子。两段行数及标号数都至多 $hm^3$，$|U|\ge m^3/h$，两侧各段所有度在 $[m/h,hm]$。以后 $h$ 固定，不因删边和 $\delta$ 改变。

## 3　控制过密行要用带线性项的关联界

取 $k=\lfloor m^3/h^{2000}\rfloor$，选最短闭区间容纳 $k$ 个 $U$ 标号，记其长度为 $w$，将这 $k$ 个标号记为 $Z$。若 $w=0$，同横坐标在一行只能有一个，而 $km/h>hm^3$，矛盾。

若在一行中有至少 $d=m/h^{40}$ 项的跨度严格小于 $w$，称该行为坏行。将 $U$ 按横序每 $k$ 项切一组。每个坏行的见证落在至多相邻两组中，指派到其中含至少 $d/2$ 项的一组。对含 $a\le k$ 个标号、分到 $b$ 条行的一组，由 749 式 (1)
$$
        bd/2\le h((ab)^{2/3}+a+b),\qquad
        b\le O(h^3 a^2/d^3+ha/d).
$$
求和用 $\sum a^2\le k|U|$，两段共至多
$$
           O(m^3 h^{-1876}+m^2h^{42})\le m^3/h^{1850}               \tag{3}
$$
条坏行。这里保留 $2/3$ 指数很重要，稍后要控制坏行在一个特别小的集合 $Z$ 上的关联。

早段去坏行，余者构成 $\mathcal E$。再作定理允许的任意删除，去掉度不足 $m/(2h)$ 的行。这一步额外损失的关联至多是任删数的常数倍，因为被去掉的行至少已删一半。因此度小于 $m/(2h)$ 的标号至多 $2h^2m^3/h^{1850}+O(hm^{3-\xi})$。用 950，参数取 $h'=h^2$、$A=700$，低度标号数小于 $m^3/(h')^{A+2}$，每条余行的过密比例至多 $2h^{-39}$。得到一份满足第一项的读取方案，未恢复标号不足 $m^3/h^{1400}$。

<a id="scales"></a>

## 4　晚期的两种用途可以分开

在晚段中，不用坏行，也不用已恢复项不足 $m/(2h)$ 的行。后者每行至少有 $m/(2h)$ 个遗漏，故两类共至多 $m^3/h^{1390}$ 行。它们在 $Z$ 上的关联数至多
$$
    h\big((k m^3/h^{1390})^{2/3}+k+m^3/h^{1390}\big)=o(km/h).
$$
因此 $Z$ 在可用晚行上仍有至少 $km/(2h)$ 次关联。只保留至少有 $D=m/h^{2004}$ 个 $Z$ 项的可用行，其余至多损失 $hm^3D$ 次。得到至少 $m^3/h^{2004}$ 行。**用于证明高度增长的 $Z$ 项并不要求已被读取。** 真实三元组将从同一行上已读取的部分另选。

取 $P=\max(2,1/(160w))$，则 $P\ge Q^{1/12}$。任一档 $[z,Pz)$ 内，这些行各自的 $Z$ 项在某条仿射带中，半宽可取 $H_i\min(10w,1/100)$。第一项取过一个 $Z$ 点且斜率为 $s_i$ 的线，第二项取行本来的带。半宽的十六倍至多为 $z$。用历史条件，取 $t=\lceil h^{2010}\rceil$，每行至多 $D/2$ 个 $Z$ 项已在此档用过至少 $t$ 次。其余计入各标号在档内的前 $t$ 次。因此任一档内至多有
$$
                           2hm^3t/D\le m^2h^{4017}                  \tag{4}
$$
条所选行。

按原序将这些行每 $M=\lceil m^2h^{4020}\rceil$ 条分一块，舍弃末尾不足一块的部分。至少有 $m/h^{6100}$ 个整块。每块的最小、最大高度记为 $z_-,z_+$。由 (4)，每块均满足 $z_+\ge P z_-$，下一块起点不小于上一块终点。

## 5　在一个整块里找实际面积

在每块独立地，只对已恢复的项逐标号略去本块最早的 $\lceil h^{10}\rceil$ 次出现。每块损失至多 $2m^3 h^{11}$ 次。因此至少一半的行各剩至少 $m/(4h)$ 项，且各项都有至少 $\lceil h^{10}\rceil$ 次高度不低于 $z_-$ 的先前使用。对余项按横序取最前、正中和最后各八分之一。相邻组之间有多于 $d$ 项，故横距至少为 $w$。该秩差也超过 $C(Tm\log^2(2m)/h^{10}+\log(2m))+1$。由 [421 引理 3](421_strictly_concave_rows_and_rank_separated_chords.md#rank)，任意跨组三点的正弓高大于 $z_-/32$，又由整行带至多为 $z_+/50$。故行列式绝对值在
$$
                           [w z_-/32,\ z_+/50]                     \tag{5}
$$
内。

取 $B=\lfloor m/h^{6200}\rfloor$。只在后半段整块中每隔 121 块取一块，足够取出 $B$ 块。两次入选之间至少空出 120 个整块，故后一块的 $z_-$ 至少为前一块 $z_+$ 的 $P^{120}\ge Q^{10}$ 倍。首个入选块之前至少有 $300B$ 个整块，而且第一块起点至少为 $\tau$。由 $w=8/Q$ 和 (5) 即得 (1)。$\square$

**量词。** 早期表、宽度、$B$ 和 $\tau$ 在删边与选深度前已确定。区间和用于见证的晚期行允许随读取方案改变。本篇没有断言一个区间内的每个标号只使用常数次，也不需要 758 的奇异值条件。

<a id="english"></a>

## English proof

Take two ordered row intervals with many common sites as in Note 749. Repeatedly remove rows of low current degree and sites losing half their degree in either interval. At its removal a row pays only for its remaining sites. Charging each lost site to previously deleted rows leaves a common two-sided core. Normalize the ordinates to have absolute value at most one.

Let $w$ be the shortest horizontal span of $k$ sites and call them $Z$. Assign every row too concentrated in a shorter interval to a group of $k$ consecutive sites containing half its witnesses. Keeping the linear terms in the incidence estimate gives (3). After the allowed early deletions, apply Note 950 with parameter $h^2$ and $A=700$. Fewer than $m^3/h^{1400}$ sites are missed. Late rows either too concentrated or missing too many recovered sites account for $o(km/h)$ incidences on $Z$, by the same incidence estimate.

Select the remaining late rows rich in $Z$. Within a height interval of ratio $P$, their $Z$ entries lie in strips narrow enough to apply the history bound. Charging to the first $t$ uses gives (4). Each full block of $M$ selected rows therefore grows by a factor at least $P\ge Q^{1/12}$. Now work with the recovered entries of those rows, regardless of their membership in $Z$. Discard the first $\lceil h^{10}\rceil$ uses of each site in the block. On at least half its rows the rank lemma for concave chains gives three large separated groups with determinants in (5). Selecting every 121st block in the second half proves both scale estimates in (1).
