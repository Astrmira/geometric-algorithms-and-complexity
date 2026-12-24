# 1259　两次使用 Pór 定理，得到同时控制投影和原空间的正比例点组

2026-12-24 UTC · 手册第 2 问 · [Pór 定理 1.3](https://arxiv.org/pdf/1805.07197#page=2) · [整表距离档](1258_simultaneous_concentration_of_the_whole_transversal_table_in_every_fixed_dimension.md#main) · [English proof](#english)

<a id="main"></a>

## 1　需要两个空间上的次序

令 $d\ge3$，$t=d-1$，在 $\mathbb R^d$ 中记
$$
              v(p)=(1,x_1,\ldots,x_t)^T,\qquad
              \widehat p=(v(p),z)^T .
$$
设任意 $d$ 个不同标号的 $v$ 线性无关，任意 $d+1$ 个不同标号的 $\widehat p$ 线性无关。固定 $H\ge 10^6 d^6$ 和正整数 $m$。

**引理 1。** 对一切充分大的 $k$ 项表 $S$，有 $m$ 个不交有序子表 $G_1,\ldots,G_m$，各有至少 $c k$ 项，$c>0$ 只依赖 $d,H,m$。存在可逆矩阵 $T$，写 $u(p)=Tv(p)$。各组中 $u_0,\ldots,u_t$ 全为正。每个比值
$$
                         r_i(p)=u_i(p)/u_{i-1}(p),\quad 1\le i\le t
$$
在各组内都有正有限闭区间界 $[L_{hi},U_{hi}]$，且 $L_{h+1,i}>H U_{hi}$。另外，从任意 $d+1$ 个不同组各取一项，按组序排列的 $\widehat p$ 行列式总是同一符号。

不要求组内的比值变化小。$T$ 和区间界在此可依赖 $S$。后面只须把投影部分离散化，无须预知原空间上的符号。

<a id="mass"></a>

## 2　从固定长子序列到正比例

[Pór 的向量序列定理](https://arxiv.org/pdf/1805.07197#page=2)说，在固定维数的线性一般位置向量序列中，只要原序列足够长，经同一可逆线性变换可得任意预定长度的 $H$-伪几何子序列。各坐标为正，两坐标之比或其倒数逐步增长超过 $H$ 倍。增长快慢给出全序，重排坐标即可令每个相邻比值递增。先用于 $v$，再在所得子序列上用于 $\widehat p$，保留第一次次序。所需长度只依赖指定的常数。

考虑由这两个空间中坐标正性和各相邻比值区间共同给出的区域。允许两套矩阵和全部界变化。这是固定数目的半空间相交，在任意 $a$ 项表上至多有 $C a^g$ 个迹，取正整数 $g$。先确定样本长度 $N$，使两次提取后至少有 $m(g+1)$ 项。

存在互异的 $N$ 项样本，使任何含至少 $g+1$ 项样本的上述区域都含 $S$ 的正比例。为证此点，独立有放回抽 $N$ 项，另抽 $h$ 项。若前样本有占比小于 $1/(2h)$ 的反例，固定一例，后样本完全避开它的概率至少 $1/2$。但在合并样本上随机指定 $N$ 个位置给前样本，某个至少含 $g+1$ 项的迹只落在前样本的概率，取并后至多
$$
                       C(N+h)^g (N/(N+h))^{g+1}.
$$
先取固定 $h$ 使此式小于 $1/8$，再令 $k$ 足够大，使前样本碰撞概率小于 $1/4$。这就证明了所需存在性。

对该样本两次提取，连续每 $g+1$ 项在两套坐标中同时取各比值的极值作界。各组取 $S$ 中满足对应区域的全部项。其占比至少 $1/(2h)$，各组之间在两套坐标中都保留 $H$ 倍分离。

在变换后的原空间，取任意递增的 $d+1$ 列。行列式正对角乘积为正，每从某排列中消除一个相邻逆序，对应乘积至少放大 $H$ 倍。非恒等项绝对值之和除以正对角乘积至多
$$
 \sum_{\sigma\ne{\rm id}}H^{-\operatorname{inv}(\sigma)}
 \le (1-1/H)^{-(d+1)}-1 <1 .
$$
不等式可按依次插入最大元素计算。故行列式为正。还原时只乘一个固定符号，引理得证。$\square$

<a id="english"></a>

## English proof

Let $d\ge3$, $t=d-1$, $v(p)=(1,x_1,\ldots,x_t)^T$, $\widehat p=(v(p),z)^T$. Assume linear general position in each space. Fix $H\ge 10^6d^6$ and an integer $m\ge1$. Every sufficiently large $k$-list contains $m$ ordered disjoint groups of size at least $ck$ for a constant $c=c(d,H,m)>0$, with the following properties. Under an invertible transformation $u=Tv$ all coordinates are positive. Each $r_i=u_i/u_{i-1}$, $1\le i\le t$, lies in a positive bounded closed interval in each group, with the next lower endpoint exceeding $H$ times the previous upper endpoint. All determinants of the original $\widehat p$ from $d+1$ distinct groups in increasing order have one sign.

By [Pór, Theorem 1.3](https://arxiv.org/pdf/1805.07197#page=2), a sufficiently long vector sequence in linear general position has, after an invertible transformation, an $H$-pseudo-geometric subsequence of any prescribed constant length. Coordinates are positive and each pairwise ratio or its reciprocal grows by a factor greater than $H$ at each step. Ordering the coordinates by relative growth makes all adjacent ratios grow. Apply this first to $v$, then to $\widehat p$ on the subsequence, preserving the first property.

Regions imposing coordinate positivity and intervals for adjacent ratios in both transformations have at most $C a^g$ traces on $a$ labels, for a positive integer $g$, since they are intersections of a bounded number of halfspaces. Fix a length $N$ sufficient to obtain $m(g+1)$ terms after the two extractions. There is a sample of $N$ distinct labels such that every such region containing at least $g+1$ sampled labels has positive constant mass. Indeed draw $N$ and then $h$ independent labels with replacement. If the first sample violates this with mass less than $1/(2h)$, fix a violating region. The second sample avoids it with conditional probability at least $1/2$. But randomly assigning $N$ of the combined positions to the first sample gives probability at most $C(N+h)^g (N/(N+h))^{g+1}$ for some trace of size at least $g+1$ to be confined to these positions. Choose a constant $h$ making this less than $1/8$, then take $k$ so large that a collision among the first $N$ positions has probability less than $1/4$.

After both extractions use consecutive blocks of $g+1$ terms. Take minima and maxima of each ratio on each block in both systems and include every original label in the resulting region. The groups have mass at least $1/(2h)$ and keep both separations. For any $d+1$ increasing columns in the transformed full space, removing an adjacent inversion of a permutation increases its product by a factor greater than $H$. Relative to the positive diagonal product all other products sum to at most
$$
          \sum_{\sigma\ne{\rm id}}H^{-\operatorname{inv}(\sigma)}
          \le (1-1/H)^{-(d+1)}-1<1
$$
by inserting the largest element successively. Undoing the full transformation changes all signs by a common factor. $\square$
