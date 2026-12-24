# 1424　位逆序使严格递增选取也有对数费用下界

2026-12-24 UTC · 手册第 2 问 · [无序构造](1422_a_logarithmic_obstruction_on_a_spine_and_an_upper_bound_for_balanced_trees.md#main) · [几何叶序](1423_supporting_other_strips_gives_one_common_order_of_the_selected_records.md#order) · [English proof](#english)

<a id="main"></a>

## 1　同时控制时间和序号

即使正选权记录按叶序读出时序号**严格递增**，1420 的树分割问题仍需 $\Omega((U/q)\log s)$ 个记号。每个序号的权重上限可缩至 $q/\sqrt s$，甚至整个输入的序号都可以互不重复。

令 $N=2^d$，$d\ge9$，$s=N^2$。把序号 $1,\ldots,s$ 等分为 $N$ 个连续块，每块 $N$ 项。块和时间都从 $0$ 编至 $N-1$。第 $i$ 批按递增次序加入块号为 $i$ 的 $d$ 位二进逆序的所有序号，每项重 $1/N$。每批挂一棵有序二叉树，主链 $A_T$ 包含从第 $0$ 到第 $T$ 批，叶序是时间序再接批内次序。总权 $U=N$，取 $q=(d-5)/2$。

每个记号给出一对 $(i,t)$，主链记号取结点的时间，批内记号取所在批次，$t$ 是分界。独立均匀取整数 $N/2\le T<N$ 和 $0\le x<N/2$。对每个 $3\le j\le d-3$，看时间和块号组成的窗口
$$
        T-2^{j+1}<i\le T-2^j,\qquad
                 x+2N/2^j\le b<x+4N/2^j .                         \tag{1}
$$
它必含一整批。时间窗内有 $2^j$ 个连续整数，含一个对齐的长 $2^{j-1}$ 的二进区间。这些整数逆序后在每个对齐的长 $N/2^{j-1}$ 的块号区间内各有一个值。事实上它们构成公差 $N/2^{j-1}$ 的等差数列，故未对齐的 (1) 也有一个值。

若有记号满足
$$
             T-2^{j+1}< i\le T,\qquad
                  xN\le t\le (x+4N/2^j)N,                         \tag{2}
$$
便丢掉该尺度。固定记号在一个尺度上满足 (2) 的概率至多
$$
             {2^{j+1}\over N/2}\cdot
             {4N/2^j+1\over N/2}\le {40\over N}.
$$
不足 $N/128$ 个记号时，有一组 $T,x$ 保留至少一半尺度。每个保留尺度各取 (1) 中一批的全部记录。尺度由大到小时，时间和块号都严格增加，批内序号也递增。

任取一个能分开这些记录的 $A_T$ 内记号。取所分开的较大序号对应的尺度 $j$，该记录较晚或同批到达。记号的时间不早于该批且至多为 $T$，分界在两个序号之间，必有 (2)，矛盾。选权至少为 $q$ 且每个序号仅有 $1/N\le q/\sqrt s$。故至少要 $N/128$ 个记号。一般 $s$ 可用最大的、不超过 $s$ 的 $4$ 的整数幂并补空序号，$q\ge2$ 时同样满足更小的上限。

<a id="geometry"></a>

## 2　单纯加入两两支撑仍兼容这份叶序

给按时间再按批内次序编号的每一项 $i$ 分配不同的横坐标 $u_i\in(0,1)$，顺序依其序号。记最小横距为 $\Delta$，令 $\eta=\Delta/4$。取正数 $\delta_i$ 依叶序逐项缩小，后项不超过前项的 $\eta/4$ 倍。给出直线和起点
$$
            L_i(z)=\delta_i(z-u_i-\eta),\qquad
                    (u_i,L_i(u_i)).
$$
若叶序 $i<j$ 且 $u_i<u_j$，在 $u_i$ 处 $L_i<L_j$，在 $u_j$ 处 $L_i>L_j$。于是每份递增选择内，直线两两支撑其他起点。这里仅实现了支撑和次序。没有证明几何实例必须为每个树记号支付一个新刺点，也没有得到几何弱网下界。

<a id="english"></a>

## English proof

Let $N=2^d$ for $d\ge9$, $s=N^2$. Split the labels into $N$ consecutive blocks of $N$ labels each. At time $i$ insert in increasing order the block with index given by the reversal of the $d$ bits of $i$, each item having weight $1/N$. Use zero-based block and time indices. A spine node $A_T$ contains times $0$ through $T$ in order, and each batch may have a binary tree of its own. Thus $U=N$. Put $q=(d-5)/2$.

Charge each mark to its spine time or batch time, retaining its cut $t$. Choose integers $N/2\le T<N$ and $0\le x<N/2$ uniformly and independently. For each $3\le j\le d-3$ the window
$$
       T-2^{j+1}<i\le T-2^j,\qquad x+2N/2^j\le b<x+4N/2^j
$$
contains a batch with time $i$ and block $b$. Indeed the time interval contains an aligned dyadic block of length $2^{j-1}$, whose reversed values form a full residue class modulo $N/2^{j-1}$.

Discard a scale if some mark has $T-2^{j+1}<i\le T$ and $xN\le t\le(x+4N/2^j)N$. The probability for a given mark and scale is at most $(2^{j+1}/(N/2))(4N/2^j+1)/(N/2)\le40/N$. Fewer than $N/128$ marks leave at least half the scales for some choice of $T,x$. Take a whole batch in each remaining window. In decreasing scale order both the times and the labels increase strictly. Any mark in $A_T$ separating two selected labels would discard the scale of the larger one. The total weight is at least $q$ with only $1/N\le q/\sqrt s$ per label. This proves the logarithmic lower bound for increasing selections.

Pairwise supporting lines alone are compatible with the order. Give items in leaf order abscissae $u_i$ in $(0,1)$ ordered by label. Put $\eta$ equal to one quarter of the minimum spacing, and use $L_i(z)=\delta_i(z-u_i-\eta)$ with positive coefficients decreasing by a factor of at least $4/\eta$ per step. For $i<j$ and $u_i<u_j$ these lines cross strictly between the starts. This does not turn the marking lower bound into a geometric lower bound.
