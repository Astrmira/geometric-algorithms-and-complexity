# 1249　两端的斜率尺度决定弦上位置，同一个小凸包包含正比例的指定点

2026-12-24 UTC · 手册第 2 问 · [带方向的边计数](1248_a_directed_edge_count_for_balancing_transverse_offsets_at_a_chord.md#main) · [English proof](#english)

<a id="ranks"></a>

## 1　局部尺度

取 [1248](1248_a_directed_edge_count_for_balancing_transverse_offsets_at_a_chord.md#main) 的一般位置。两表 $A,B$ 分居
$$
                 -.001\le x_a\le0,\qquad 1\le x_b\le1.001.
$$
写 $\theta(u,v)=(y_v-y_u)/(x_v-x_u)$。以下固定
$$
                   p=10^{-10},\quad q=10^{-24},\quad D=10^9 .
$$
对 $(a,b)$，记 $\theta=\theta(a,b)$。$L_A,H_A$ 是 $|\theta(w,b)-\theta|$ 在 $w\in A$ 上的 $p,2p$ 分位数；$L_B,H_B$ 是 $|\theta(a,w)-\theta|$ 在 $w\in B$ 上的 $q,2q$ 分位数。分位数取达到指定比例的最小值，包含中心。表长充分大，所有这些半径为正。

**秩估计。** 对固定的 $a$ 及实数 $c$，满足 $|\theta(a,b)-c|<H_B$ 的 $b$ 不超过 $5q|B|$。在 $c$ 每一边，从 $c$ 到 $\theta(a,b)$ 的闭区间内不足 $\lceil 2q|B|\rceil$ 项。等号处最多一项。这也适用于 $A$ 及 $5p$。因此对任何固定的两个不同 $a,w\in A$，除了至多 $5q$ 比例的 $b$，都有
$$
                 |\theta(a,w)-\theta(a,b)|\ge H_B.                 \tag{1}
$$

<a id="main"></a>

## 2　两张分块表

**定理 1。** 设 $A,B$ 各分成至多 $M$ 块，$\min(|A|,|B|)\ge 10^{15}M$ 且两表充分大。假定至少 $0.9$ 比例的 $(a,b)$ 同时满足
$$
\begin{aligned}
  H_A&\le L_B/D,\\
  |\theta(w,b)-\theta|&\le L_A,\quad
        |x_w-x_a|\le 10 L_A/H_B && (w\text{ 与 }a\text{ 同块}),\\
  |\theta(a,w)-\theta|&\le 10^{-6} L_B && (w\text{ 与 }b\text{ 同块}).
\end{aligned}                                                       \tag{2}
$$
存在 $W\subseteq A\cup B$，大小 $O(M)$，使至少一半的 $(a,b)$ 满足 (2)，且对**全部** $L_A\le r_A\le H_A,\ L_B\le r_B\le H_B$ 均有
$$
             (1-t)a+tb\in\operatorname{conv}W,\qquad
                      t=1000 r_A/r_B.                              \tag{3}
$$

**证明。** 取 $u=10^{11},v=10^4$，分别以 $A,B$ 为近侧，作 [1248 第 2 节](1248_a_directed_edge_count_for_balancing_transverse_offsets_at_a_chord.md#sample) 的抽样。$W$ 是两次的公共辅助表之并。块太小的总查询比例至多 $2uM/\min(|A|,|B|)$。两次 (2) 式抽样失败界（指 1248 的编号）之和小于 $.002$。

以 $A$ 为近侧时，要求其余 $v-1$ 个远侧 $b'$ 满足 $|\theta(a,b')-\theta|\ge H_B$。反向时要求远侧 $a'$ 满足 $|\theta(a',b)-\theta|\ge H_A$ 和 (1)。先对所有查询取平均，不条件化于 (2) 或抽样成功。分位数定义及秩估计给出额外失败概率至多 $v(4q+4p+5q)$，其中已容许排除被标记项。不在小块时才用相应样本，远侧样本也可对所有查询定义。故有一份 $W$ 使至少一半查询通过全部要求。

从现在起固定这样的查询。用 1248 的余量 $Y,Z$，记 $h=r_A/r_B$，$x_t=x_a+1000h(x_b-x_a)$，有 $h\le 1/D$。

* 从 $A$ 端作平衡。近点有 $|Y|\le2r_A$，且 $x\le x_a+10h$；远点有 $|Y|\ge r_B$。允许的配对中，远点的系数至多 $2h$，故每个平衡点 $x\le x_a+13h<x_t$。
* 从 $B$ 端作平衡。近点 $w$ 有 $|Y_w|\le 2\cdot10^{-6}r_B$，$x_w-x_t>.99$。远点 $a'$ 满足
  $$
        |Y_{a'}|\ge r_A,\qquad |Y_{a'}|\ge r_B|x_{a'}-x_a| .
  $$
  第二式由 (1) 得到。于是
  $$
       \frac{|Y_w|}{|Y_{a'}|}(x_t-x_{a'})_+
          \le 2\cdot10^{-6}(1002+1)<.01 .
  $$
  这个比值正是远点权重与近点权重之比，故混合平衡点也严格在 $x_t$ 右侧。两个近点直接满足要求。

每个方向上都有两种 $Z$ 符号，所以 $\operatorname{conv}W$ 与直线 $ab$ 在 $x_t$ 的两边各有交点。再用一次凸性得到 (3)。证毕。$\square$

这里的 $W$ 只用于证明。实际取网时要能事先列出斜率尺度的候选，不能付出枚举 $W$ 的代价。

<a id="english"></a>

## English proof

Let $A,B$ satisfy the general position assumptions of [1248](1248_a_directed_edge_count_for_balancing_transverse_offsets_at_a_chord.md#main) and lie in the two stated $x$ intervals. Write $\theta(u,v)$ for the $xy$ slope and $\theta=\theta(a,b)$. The radii $L_A,H_A$ are the $p,2p$ quantiles of $|\theta(w,b)-\theta|$ over $A$, and $L_B,H_B$ are the $q,2q$ quantiles of $|\theta(a,w)-\theta|$ over $B$, including the center and taking the first radius attaining the indicated fraction. Use sufficiently large lists. For fixed $a,c$, at most $5q|B|$ labels $b$ have $|\theta-c|<H_B$: on either side the interval from $c$ to $\theta$ contains fewer than $\lceil 2q|B|\rceil$ slopes. Taking $c=\theta(a,w)$ gives (1) outside this exception. The other side has the bound $5p|A|$.

Partition each list into at most $M$ blocks and suppose each has at least $10^{15}M$ labels. If (2) holds for at least nine tenths of all pairs, there is a common $W$ of $O(M)$ labels such that at least half the pairs satisfy (2) and (3) simultaneously for all radii in the stated intervals.

Apply [1248 §2](1248_a_directed_edge_count_for_balancing_transverse_offsets_at_a_chord.md#sample) in both directions with $u=10^{11},v=10^4$, and take the union of the samples. Small blocks lose at most $2uM/\min(|A|,|B|)$ in probability. The two sampling failure bounds sum to less than $.002$. Require every other far label $b'$ to satisfy $|\theta(a,b')-\theta|\ge H_B$ in the first direction. In the reverse direction require every other far $a'$ to satisfy $|\theta(a',b)-\theta|\ge H_A$ and (1). Before any conditioning, the additional loss is at most $v(4q+4p+5q)$ by the quantile definitions and (1), allowing for exclusion of the marked label. Fix samples by averaging.

For a successful query write $h=r_A/r_B$, $x_t=x_a+1000h(x_b-x_a)$, so $h\le 1/D$. In the first direction near labels have $|Y|\le2r_A$ and $x\le x_a+10h$ while far labels have $|Y|\ge r_B$. Each allowed balance point gives the far label weight at most $2h$, so lies to the left of $x_t$. In reverse, near labels $w$ have $|Y_w|\le2\cdot10^{-6}r_B$ and $x_w-x_t>.99$. Far labels $a'$ satisfy $|Y_{a'}|\ge r_A$ and, by (1), $|Y_{a'}|\ge r_B|x_{a'}-x_a|$. The ratio of far to near weights times $(x_t-x_{a'})_+$ is at most $2\cdot10^{-6}(1002+1)$. All allowed balance points therefore lie to the right. Each direction supplies both signs of $Z$, yielding a point of the common hull on $ab$ on the prescribed side. Convexity proves (3). $\square$
