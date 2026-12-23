# 1078　撤线宽度的精确分布，登记费用等价于原蓝接触的尾和

2026-12-23 UTC · [前缀纪录](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#event) · [登记表](1072_a_full_batch_rim_price_registered_once_at_every_removed_divider.md#main) · [两种尺度](1074_a_single_logarithm_of_inverse_ackermann_for_three_dimensional_cuttings.md#table) · [剔除停止项](1077_a_power_tail_for_true_stops_of_actual_through_pairs.md#cut) · [English proof](#english)

<a id="law"></a>

## 1　撤线具体发生在哪一档

固定 1066 的原曲面，次序仍为 838 的独立连续优先数。原蓝接触 $b$ 有 $w_b$ 次内部横穿。每次撤掉的分界 $z$ 用 1072 的宽度 $D+\delta_z$。设 $M_b(k)$ 为由 $b$ 撤掉且宽度恰为整数 $k$ 的分界数，两个方向合计。

**命题 1。** 对所有 $k$，
$$
 \boxed{\displaystyle
    \mathbb E_{\rm 次序}M_b(k)=
          \begin{cases} 2/k,&2\le k\le w_b,\\0,&\text{其余}.\end{cases}}    \tag{1}
$$
因此一条有横穿的接触平均撤线 $2(H_{w_b}-1)$ 次，$H_s=\sum_{j=1}^s1/j$。

**证明。** 从左数第 $j$ 道为新缝 $e$，右侧第一道已经插入的为第 $k$ 道 $f$。按 838 引理 2，向右撤线恰要求 $j<k$ 且前 $k$ 道中第一名是 $f$、第二名是 $e$。这时 $D=k-j$、$\delta_z=j$。反过来，前 $k$ 道中第一名在第 $k$ 道就是一次这样的事件，第二名决定唯一的 $j$。各横穿来自相异红接触，概率为 $1/k$。从另一头同理。两种撤线对具体的 $e$ 不能同时发生，但 (1) 不要求两个方向的计数独立。$\square$

<a id="scale"></a>

## 2　红拆不会多付一条长尾

设 $P$ 至少计入原红、蓝接触总数，取 1074 的 $P$ 即可。记
$$
   B_i=\mathbb E\#\{b:w_b\ge2^i\},\qquad
   P_*=\mathbb E P,\qquad W=2^i.
$$
$s_i$ 仍用 1072 的登记重数，含每个被撤分界的整批检验。各期望同时对几何和次序取。$B_0$ 只计至少有一次横穿的接触。

**定理 2。** 对 $i\ge1$，
$$
 c B_{i+1}\le s_i\le
       C\left(2^{-i}P_*+\sum_{j=0}^i 2^{j-i}B_j\right).            \tag{2}
$$
$s_0\le CP_*$。在 1077 的一般位置下，
$$
 \boxed{\displaystyle
     N+\sum_i\Phi_N(s_i)\asymp N+\sum_i\Phi_N(B_i).}              \tag{3}
$$
两侧常数绝对。这里比较的是该施工法的登记上界，(3) 不是最优切割的下界。

**证明。** 每个 $w_b\ge2W$ 的 $b$ 在 $[W,2W)$ 中按 (1) 有期望至少一次撤线，每份至少登记一次。给出左界。右界分三种。

1. 各分界和两个非根孩子的所有登记在分界档，按 (1) 至多 $C B_i$。每批的根及两外端按批宽 $D$，任取一道分界。也可把同批每道分界都计一次来作上界。固定方向、$D$ 及 $j$，必要事件概率为 $1/[(D+j)(D+j-1)]$。对 $j\ge1$ 求和为 $1/D$，再对本档 $D$ 求和，每条 $w_b\ge W$ 的接触只付常数量。
2. 一道红接触 $e$ 由一头读起，第一只旧块若宽度至少 $W$，则它首行中 $e$ 的一侧至少有 $\lceil(W-2)/2\rceil$ 道连续且晚于 $e$ 的红分隔。首行在次序揭晓前固定，行内各分隔相异，必要事件概率为 $O(1/W)$。这是 $O(P_*/W)$ 项。
3. 其后每只旧块按 838 取一条作为起始处的蓝接触 $b$，从有前缀纪录的一头读，$e$ 在第 $j$ 位。紧邻 $b$ 而位于该旧块的一行沿此前 $j-1$ 道全部直通，故 $j\le 2W$。固定该方向、$j$ 和所用岸，沿这条原行仍有上一步的连续晚到必要条件。即使不查前缀纪录，单位置概率也至多 $C/W$。每个位置供常数个开始，故每条 $b$ 至多付 $C\min(1,w_b/W)$。逐样本按二进档展开，得到 (2) 的右界。$W=1$ 时按同样的开始位置计数，或直接用 1074。

为证 (3)，记 $\Phi=\Phi_N$。它递增且 $\Phi(x)/x$ 递减，故次可加。对 $0<\lambda\le1$，
$$
   \Phi(\lambda x)\le
            C\lambda(1+\log(1/\lambda))^2\Phi(x).
$$
由 (2) 的几何级数卷积以及 $P_*=O(N)$，得到 (3) 的上界方向。反向用 (2) 左界，前两档 $B_i$ 直接吸收。$\square$

<a id="scope"></a>

## 3　与停止项的区别

(1) 不论一次撤线涉及多少行都成立。纵使所有非真交段均无真实停止，仍会产生这些登记。1077 的幂次尾界允许将真实停止另行支付。若保留 838 的逐道独立优先数并逐个分界收常数，剩余问题可直接对 $B_i$ 研究。若采用一次撤多道、对齐后再插入或不同次序，(1) 不提供普遍障碍。

<a id="english"></a>

## English proof

For a release to the right of $e$ at position $j$, let $f$ at position $k>j$ be the next earlier separator. The first two priorities among the first $k$ crossings must be $f,e$ in that order, and this suffices. The extended width is $k$. Thus the first priority at position $k$ determines one such release, of probability $1/k$. Count also the other direction. This proves (1) and the lower bound of (2).

For the upper bound, all nonroot registrations of the merge tree are charged to the dividers. At root width $D$ sum $1/[(D+j)(D+j-1)]$ over $j$, getting $1/D$. For a split at width in $[W,2W)$ the first old block of each red contact costs $O(1/W)$ in expectation, since one side must have at least $\lceil(W-2)/2\rceil$ consecutive later separators in its first row. Every further block starts at a prefix record, within $2W$ positions of the relevant blue end. For each fixed position the same row condition gives probability $O(1/W)$ without conditioning on the record. Thus each blue contact costs $O(\min(1,w_b/W))$. This yields (2). Subadditivity and the scaling estimate for $\Phi_N$ sum the geometric convolution, proving (3). The equivalence concerns the specific registration bound, not optimal cuttings.
