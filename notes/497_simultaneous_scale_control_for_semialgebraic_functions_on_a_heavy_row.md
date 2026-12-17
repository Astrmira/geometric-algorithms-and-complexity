# 497　同一组网点让重子表上的半代数函数同时稳定

2026-12-18 · [English proof](#english) · [任意中心](369_uniform_control_of_distance_bins_about_every_origin.md#main) · [分散横坐标](486_the_leading_exponent_for_weak_nets_with_dispersed_abscissae.md#main) · [曲线族](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#main)

<a id="main"></a>

## 1　先取网，再给出函数

给定平面 $n$ 个标号点，允许重合。令 $1\le k\le n$，
$$
       R=n/k,\qquad L=\log(2R),\qquad E=\exp\sqrt{(\log 2)L}.
$$
对数为自然对数。半代数描述复杂度有界指变量个数、多项式个数与次数均有固定上界，实系数任意。固定 $b,D$ 及 $0<\eta<1$。

**定理 1。** 可先取 $O_{b,D,\eta}(RE L^{18})$ 个点。此后给定任何未命中的凸集 $Q$ 和其中任意 $k$ 个标号 $S$。设 $x$ 是横坐标，在包含这些横坐标的区间上给出至多 $b$ 个正的连续单调半代数函数 $f_i$，各自的图像描述复杂度至多 $D$。单调方向可以不同，允许常函数。存在一个闭子区间，含 $S$ 中至少
$$
                             c_{b,D,\eta} k/(E L^{15})             \tag{1}
$$
个标号，且在**整个子区间**内每个 $f_i$ 的最大值与最小值之比均至多 $1+\eta$。允许单点区间。

即使各函数的临界位置完全不同，(1) 中也只有一份 $E$。由有限次分割，结论也适用于固定复杂度的分段情形，只需先择取一段并按固定比例降低 $k$。

<a id="centers"></a>

## 2　重用分散子集的显式估计

先给定常数 $0<\gamma<1/4$。按 [369 §2](369_uniform_control_of_distance_bins_about_every_origin.md#rank)，对任一中心 $c$，将 $x=c$ 单列，两侧分别按 $|x-c|$ 的二进档分组。用同一组点使每个未命中的 $Q$ 在任一侧均有
$$
                 \sum_G\min(q,|G\cap Q|)<\gamma k,\qquad
                     q\gg_\gamma k/(E L^{15}).                    \tag{2}
$$
这里 $G$ 遍历该侧的组。只需考虑 $R$ 足够大，$R$ 有界时用已有的一般平面弱网上界。

具体地，取 $h=2+\lceil\log_2(16R/\gamma)\rceil$，$K=\lceil\gamma k/(4h)\rceil$，$U=8Rh/\gamma$，$w=\sqrt{(\log 2)\log U}$，$A=e^w(\log U)^{14}$。则 $e^w=O_\gamma(E)$。若 $k<100h A/\gamma$，取全表即可。否则令 $q=\lfloor K/(4A)\rfloor$。

按横坐标的秩二分至深度 $h-1$，单项即停。对每个节点以其最小值 $s$ 为中心，在 $x>s$ 的部分用 [486 定理 1](486_the_leading_exponent_for_weak_nets_with_dispersed_abscissae.md#main)，门槛为 $K$，外部参数为 $U$，节点项数不足时略过。条件 $n/K\le U$ 成立，代价合计至多
$$
                       O_\gamma(h(n/K) E L^{16})
                            = O_\gamma(R E L^{18}).
$$
若正侧 (2) 失败，能选至少 $\gamma k$ 项在 $Q$ 中，每个旧档至多 $q$ 项。后缀 $x>c$ 分成至多 $h$ 个完整节点和至多一个残片，残片少于 $\gamma k/4$ 项。一个完整节点有至少 $3\gamma k/(4h)$ 份选中项。因 $s>c$，去掉 $x=s$ 至多损失 $q$ 份。每个 $x-s$ 的正档只遇到至多两个 $x-c$ 档，故尚有至少 $K$ 份，每个新档至多 $2q\le K/A$，与未命中矛盾。负侧反射处理。

<a id="polynomial"></a>

## 3　用多项式系数选中心

每个图像都在某条次数有界的非零实多项式 $P(x,y)=0$ 上。确实，将图像写成无量词公式，将其中非恒零的多项式相乘。若某图像点处都非零，公式在其邻域恒真，违背图像没有内点。此处和下文用 [Tarski–Seidenberg 定理](https://arxiv.org/pdf/2611.31550#page=29)，统一性可通过把所有系数也当作自由变量得到，代入后先去掉恒零多项式。

写 $P(x,y)=\sum_{j=0}^d p_j(x)y^j$。对所有函数取全部非零系数多项式的复根实部为中心，另加 $0$，共至多 $M=O_{b,D}(1)$ 个。用 $\gamma=1/(8M)$，其中 $M$ 取先验上限。按 (2)，每个中心可去掉少于 $2\gamma k$ 个 $S$ 的项，使剩余项落在至多 $1+2\gamma k/q$ 个组中。同步删除后至少保留 $3k/4$ 项。

每个组都是横轴上的区间，零组可退化。各份分割的共同细分在剩余项上至多有 $O_{b,D}(E L^{15})$ 段，因为每个分割点只需计一次。取最大段的最小至最大横坐标为 $I$。若 $I$ 退化，结论已得。否则每个非零 $p_j$ 在 $I$ 上处处非零，绝对值之比至多 $2^{\deg p_j}$，这由逐一比较 $|x-z|$ 与中心 $\Re z$ 的档得到。

<a id="roots"></a>

## 4　正根在整个区间上可比

固定一个函数。在任一 $x\in I$，等式 $\sum p_j f^j=0$ 的最大绝对值项必有另一项与它在因子 $d$ 内可比。于是 $f(x)$ 在某个
$$
             |p_i(x_*)/p_j(x_*)|^{1/(j-i)},\qquad i<j,\quad
                  p_i p_j\not\equiv0,
$$
的固定倍数内，其中 $x_*$ 为 $I$ 内固定点。候选数及倍数均有统一上限。$f(I)$ 连通，因而只能落在这些乘法区间的一个连通分支内。把相交区间串起来，最大最小值之比仍有固定上界。用单调性再按因子 $1+\eta$ 切成常数份，同时细分并取最重一份的极端横坐标即可。$\square$

<a id="english"></a>

## English proof

Let $R=n/k$, $L=\log(2R)$ and $E=\exp\sqrt{(\log 2)L}$ for a planar table of $n$ labelled points with possible repetitions. For fixed $b,D$ and $0<\eta<1$ one can choose $O_{b,D,\eta}(RE L^{18})$ points in advance. In any convex set avoiding them, take any $k$ labels and then give at most $b$ continuous positive monotone functions of the abscissa on an interval spanning those labels. The graphs have semialgebraic descriptions of complexity at most $D$, with arbitrary coefficients. On a closed subinterval containing $\Omega_{b,D,\eta}(k/(E L^{15}))$ of the chosen labels every function varies by a factor at most $1+\eta$ throughout that interval. The interval may be a singleton.

For any fixed $0<\gamma<1/4$ the proof of [369](369_uniform_control_of_distance_bins_about_every_origin.md#english) gives, simultaneously about every center $c$, on either side separately,
$$
      \sum_G\min(q,|G\cap Q|)<\gamma k,\qquad
                      q\gg_\gamma k/(E L^{15}),
$$
where $Q$ avoids the net and $G$ denotes a dyadic bin of $|x-c|$. Here are the parameters for the sharper estimate. Bounded $R$ follows from a general weak net. Otherwise let $h=2+\lceil\log_2(16R/\gamma)\rceil$, $K=\lceil\gamma k/(4h)\rceil$, $U=8Rh/\gamma$, $w=\sqrt{(\log 2)\log U}$ and $A=e^w(\log U)^{14}$. We have $e^w=O_\gamma(E)$. Take the whole table if $k<100hA/\gamma$ and otherwise put $q=\lfloor K/(4A)\rfloor$.

In a median rank tree of depth $h-1$, stopping at singletons, apply [486](486_the_leading_exponent_for_weak_nets_with_dispersed_abscissae.md#english) with threshold $K$ and external bound $U\ge n/K$ in each sufficiently large node on $x>s$, where $s$ is the node minimum. Total cost is $O_\gamma(h(n/K) E L^{16})=O_\gamma(RE L^{18})$. A violation on the positive side supplies at least $\gamma k$ labels with at most $q$ per bin. The suffix $x>c$ has at most $h$ canonical nodes and a remainder smaller than $\gamma k/4$. Some node contains at least $3\gamma k/(4h)$ chosen labels. Discarding $x=s$ loses at most $q$, since $s>c$. Each positive bin about $s$ meets at most two old bins, leaving at least $K$ labels with at most $2q\le K/A$ per new bin, a contradiction. Reflect for the other side.

Each graph satisfies a nonzero polynomial $P(x,y)=\sum_{j=0}^d p_j(x)y^j$ of bounded degree. By [quantifier elimination](https://arxiv.org/pdf/2611.31550#page=29) take a sign formula, treating coefficients as variables for uniformity. After specialization multiply all nonzero test polynomials. At a graph point one of them vanishes since the graph has empty interior. Use as centers zero and the real parts of all complex roots of all nonzero $p_j$ over all functions. Their number has a prior bound $M=O_{b,D}(1)$. Take $\gamma=1/(8M)$. At each center discard fewer than $2\gamma k$ labels to keep only the zero group and at most $2\gamma k/q$ other bins. At least $3k/4$ labels survive simultaneously. As all partitions are into intervals their common refinement has $O_{b,D}(E L^{15})$ runs on the survivors.

Let $I$ span a largest run. Unless it is a singleton each nonzero $p_j$ stays nonzero with magnitude ratio at most $2^{\deg p_j}$ throughout $I$, by factoring and comparing each $|x-z|$ about $\Re z$. At every $x\in I$ a term of largest magnitude in $\sum p_j(x)f(x)^j=0$ has another term within a factor $d$. Thus $f(x)$ lies within a bounded factor of one of the finitely many $|p_i(x_*)/p_j(x_*)|^{1/(j-i)}$ for $i<j$ with nonzero coefficients at a fixed $x_*\in I$. The continuous image $f(I)$ stays in one connected component of this union of multiplicative intervals. Chaining overlapping intervals gives a bounded ratio. By monotonicity subdivide each function into a bounded number of bands of ratio $1+\eta$. The common refinement has a heaviest piece whose extreme chosen abscissae give the required closed interval. $\square$
