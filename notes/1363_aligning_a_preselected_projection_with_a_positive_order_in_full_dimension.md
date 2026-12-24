# 1363　把预选投影的每一行对准全维正坐标，缺失行的位置

2026-12-24 UTC · 手册第 2 问 · [正比例列组与投影预选](1265_full_proof_of_a_dimension_minus_one_upper_exponent_for_weak_epsilon_nets.md#english) · [English proof](#english)

<a id="main"></a>

## 1　投影的每一行都只需读一个全维坐标

固定整数 $D>m\ge2$，常数 $H\ge(100D)^4$。有许多非空有序列组，组内为 $\mathbb R^D$ 的向量。存在两份线性坐标
$$
               f=(f_0,\ldots,f_{D-1}),\qquad u=(u_0,\ldots,u_{m-1})
$$
其中 $f$ 可逆。它们在所有这些向量上各项严格为正。对每份坐标的每个相邻比值，后一组的任一值均严格大于前一组任一值的 $H$ 倍。各组内比值跨度不受限制。这里 $u$ 可以是事先固定的投影坐标，而 $f$ 只需在证明中存在。

**引理。** 想保留任意固定的 $N$ 组，起初有 $C_{D,m}(N+1)$ 组即足够。可保留连续 $N$ 组，使存在严格递增的下标
$$
                     0\le n_0<\cdots<n_{m-1}<D
$$
及 $c_j>0$，对保留组的每一列 $v$ 有
$$
       u_j(v)=c_j f_{n_j}(v)(1+\delta_j(v)),\qquad
                              |\delta_j(v)|\le 1/100 .              \tag{1}
$$
特别地，若 $D=m+1$，恰有一个全维坐标没有被读出。

**证明。** 写 $u_j=\sum_k c_{jk} f_k$。对任一行及其中两个不为零的系数，按下标 $k<l$，绝对贡献比 $|c_{jl}| f_l/(|c_{jk}| f_k)$ 在组间至少按因子 $H$ 递增。取 $A=100D$。删除有某项比值落入 $[1/A,A]$ 的组，每一对最多删一组。若组内有比值在该区间两侧各取过值，也删去该组。每一对所删至多一个，因为后一条件意味着此后各组全在区间右侧，此前各组全在左侧。再在每对从左侧转到右侧处分开。删除数、切口数均至多 $m\binom D2$，故有足够长连续组段。

在这段上各行的绝对贡献次序固定，最大项超过每个其他项 $A$ 倍。其符号必为正，否则和为负。把它单列出来即得 (1)。若任一相邻对 $j,j+1$ 满足 $n_{j+1}\le n_j$，则 $f_{n_{j+1}}/f_{n_j}$ 在组间不增。由 (1)，对应的 $u$ 比值至多增长 $(101/99)^2$ 倍，与假设矛盾。只要求一组时先取两组。$\square$

<a id="selection"></a>

## 2　预选费用以哪一个维数计算

令 $D=d+1$，输入有 $n$ 个仿射标号，写 $\widehat p=(1,p)$。取一个秩 $m-1$ 的固定仿射投影，假设全维与投影均在一般位置。设 $S$ 为任意 $k=\lceil n/R\rceil$ 项子表。对任意给定的组数、倍率 $H$，可用 1265 第 6 节在 $S$ 上取同时满足上述条件的组，每组至少 $c k$ 项，$f$ 为全维变换，$u$ 只用投影。这里 $k$ 充分大，$c>0$ 只依赖各固定常数。

下面的预选先于 $S$。给参数 $s$，在 $(m-1)$ 维投影里取单形分块，至多 $s$ 块，每块至多 $4n/s$ 项，每一超平面严格穿过至多 $C s^{1-1/(m-1)}$ 块。每块标号在相应单形的相对内部。各非空块留一个代表。把投影坐标为正和每组每一相邻比值的区间界全部写成仿射符号测试。对这些测试在代表上的每种可实现记录，固定一份满足全部区间分离条件的实现。总数为 $s^{O_{D,H,N}(1)}$。不预选 $f$，也无需它在代表上满足任何条件。

若每块中 $S$ 项数均小于 $\lambda k/s^{1-1/(m-1)}$，则替换后的 $u$ 与原投影坐标在代表上有相同符号，原组中至多 $2JC\lambda k$ 项须丢弃，其中 $J$ 是固定测试数。因为符号相异就有相应的超平面严格穿过该块，原、替换两组测试分别计算。取 $2JC\lambda<c/2$，各组仍有至少 $ck/2$ 项，保留全维分离。对这两份坐标使用第 1 节即可。

这里的预选只用 $m-1$ 维分割。若要得到低于 $m-1$ 的主幂，单靠这个递归费用尚不足。若预选后的局部费用比 $R^{m-1}$ 少一个固定幂，则可让 $s$ 为 $R$ 的小正幂，将递归层数降至 $O(\log\log R)$。

<a id="english"></a>

## English proof

Let $f$ be an invertible system of $D$ linear coordinates and $u$ a system of $m<D$ linear coordinates, positive on ordered groups of vectors. Assume for either system every adjacent coordinate ratio increases across successive groups by a factor greater than $H\ge(100D)^4$, uniformly over the choices in the groups. On any prescribed number of consecutive groups, obtainable from sufficiently many initial groups, one has (1) with positive $c_j$ and strictly increasing indices.

Indeed expand each row in $f$. The ratio of absolute contributions of two nonzero terms in increasing order of indices grows by at least $H$ between groups. Delete any group whose range of ratios straddles or meets $[1/(100D),100D]$, at most one per pair, and cut at a transition between the two remaining sides. On a sufficiently long consecutive piece the largest absolute contributor is fixed in every row. It must be positive, and the other terms give relative error at most $1/100$. A nonincreasing pair of dominant indices would contradict separation in $u$.

For $D=d+1$ use simultaneous positive groups in full homogeneous coordinates and a fixed projection to dimension $m-1$ as in 1265, Section 6. In that projection partition into at most $s$ simplicial parts of size at most $4n/s$ with hyperplane crossing number $C s^{1-1/(m-1)}$. On one representative per part preselect one admissible projected chart and interval list per realizable record of all positivity and ratio-bound tests. There are $s^{O(1)}$ such records. If every part contains fewer than $\lambda k/s^{1-1/(m-1)}$ of the selected $k$ labels, the original chart and its replacement lose at most $2JC\lambda k$ labels in total by strict crossing, with $J$ tests. For small fixed $\lambda$ this retains at least half the guaranteed size of each group. Their full coordinates remain separated. Apply the first part to the replacement and these unchanged full coordinates. $\square$
