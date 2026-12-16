# 283　单形体积比受控时各固定维数的一般凸集弱网

2026-12-17 · [English proof](#english) · [平面平移定理](282_planar_weak_nets_from_a_finite_list_of_vertical_shifts.md) · [常数个截平面](279_planar_transfer_for_weak_nets_in_every_dimension.md#menu) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

<a id="main"></a>

## 1　仿射不变量和结论

对有限支撑 $P$ 取其仿射包，维数记为 $d$。当 $d\ge2$ 时记
$$
             \Sigma(P)=\frac{\text{输入单形的最大 }d\text{ 维体积}}
                {\text{输入单形的最小非零 }d\text{ 维体积}}.
$$
只看由 $d+1$ 个输入点给出的单形。比值不受可逆仿射变换影响，允许共线、共面等退化。记 $f(P,R)$ 为对全部凸集的最小弱 $1/R$ 网大小。支撑上的权重任意，非负且总和为一。

**定理 1。** 对每个固定 $d\ge2$ 和 $R\ge1$，
$$
                  \boxed{ f(P,R)\le C_d R^{d-1}\log^2(2\Sigma(P)).}    \tag{1}
$$
特别地，若在某个固定维数的坐标系里每个输入坐标都是分子绝对值和正分母都至多 $B\ge2$ 的有理数，则
$$
                             f(P,R)=O_d(R^{d-1}\log^2 B) .           \tag{2}
$$
若环境维数更高，可先选出 $d$ 个在仿射包上单射的坐标。对一个非零单形行列式只需清除 $d(d+1)$ 个坐标的分母，故 $\Sigma(P)\le B^{O_d(1)}$。一维用分位点，零维取唯一支撑点。

取 $B=R^{O(1)}$ 时，平面界是 $O(R\log^2(2R))$，空间界是 $O(R^2\log^2(2R))$。对照[平面下界](272_two_quadratic_coordinates_for_planar_weak_nets.md)，若一族平面实例给出 $\Omega(R(\log R)^3/(\log\log R)^2)$，则每个可逆仿射坐标系都必须允许
$$
                  \log(2\Sigma(P))=\Omega\left(
                          \frac{(\log R)^{3/2}}{\log\log R}\right).   \tag{3}
$$
在任何有理实现中，若该实现本身仍有这个横截下界，则最大坐标位数也至少为这个量级。不能把“已扰动成一般位置整数样本”理解成“只用对数位”。[第 284 篇](284_coordinate_cost_of_the_planar_lower_bound.md)给出下界构造的位数上界。

<a id="width"></a>

## 2　很窄的带与真正的低维支撑

取最大体积单形并送到 $0,e_1,\ldots,e_d$。每个输入点的每一坐标绝对值至多一，可由替换相应顶点并比较行列式得到。归一化后每个非零 $d$ 维行列式绝对值至少 $1/\Sigma(P)$。取
$$
            \delta=2^{-L},\quad L\ge4,\quad
              L=O_d(\log(2\Sigma(P)))
$$
使每条半宽 $2(d-1)\delta$ 的超平面带中的输入都落在某个真正的仿射超平面内。确实，若带中有 $d+1$ 个仿射无关点，将法向量作为最后一坐标方向，沿这一行展开点差的行列式，其绝对值为 $O_d(\delta)$，选小常数就矛盾。即使在任一子表上也可用这项性质。

另有 $|P|\le (C_d\Sigma(P))^d$，此处只数互异的支撑点。任意两点可扩充到满维单形，故二者距离至少 $c_d/\Sigma(P)$，用不交球计数。若 $R>|P|$ 直接取全部支撑，否则 $\log(2R)=O_d(\log(2\Sigma(P)))$。

平面情形由[第 282 篇 §4](282_planar_weak_nets_from_a_finite_list_of_vertical_shifts.md#inverse)立即得到。以下设 $d\ge3$，先对等权标号表证明，允许重复。归一化坐标及 $L$ 在递归中保持固定。

<a id="menu"></a>

## 3　截平面允许与输入退化

写 $a=d-2$，$t=a+1=d-1$。固定一个满秩线性投影 $\pi:\mathbb R^d\to\mathbb R^a$，使它在每个输入子表所张成的仿射空间 $F$ 上秩为 $\min(a,\dim F)$。只需避开有限个秩下降条件。因此对任一真子空间 $F$ 和任一平面 $H=\pi^{-1}(v)$，只要 $F$ 由输入子表张成，$F\cap H$ 不是空集就至多是一条线。

使用[第 279 篇 §2](279_planar_transfer_for_weak_nets_in_every_dimension.md#menu)的分割，记其块数参数为 $b$，集中门槛的分母为 $A=4(a+1)c_{\rm sp} b^{1-1/a}$，横截概率下界为 $\delta_a>0$，与 $b$ 无关。当前标号表大小为 $n\ge b$。我们需要下述允许退化的形式。

* 预先给出至多 $b$ 个大小至多 $4n/b$ 的块和常数个平面 $H=\pi^{-1}(v)$。每个平面另有一张长至多 $n^t$ 的表，以有序 $t$ 元组为标号，每个元组在同一平面上至多记录一次。记录点满足
  $$
                    z(x)\in H\cap\operatorname{conv}(x_1,\ldots,x_t). \tag{4}
  $$
* 对任何 $|S_0|\ge4a(a+1)$ 的子表，要么某块含至少 $|S_0|/A$ 个相应标号，要么某平面记录了至少 $\delta_a|S_0|^t$ 个来自 $S_0^t$ 的元组。

**证明。** 把输入作趋于零的一般位置扰动，在扰动后的表上用第 279 篇的结论，每张平面表记录全部横截元组。块和元组的名单都只有有限种，沿子列使它们固定。去掉空表，余下的平面都经过有界区域，可再取子列令参数和有限个截点全部收敛。取极限即可，(4) 由凸组合系数的紧性得到。计数只涉及固定名单，对每个子表同时有效。这里没有把扰动后的体积比代回上界。$\square$

<a id="tube"></a>

## 4　把截面上的窄带拉回输入

取固定常数 $\gamma=\delta_a/(16 t)$。对门槛为 $n/R$ 的重凸集 $K$，取其中的全部输入标号 $S$。

若某个真仿射超平面含至少 $\gamma |S|$ 个 $S$ 标号，取这些标号作 $S_0$，并把它们自己的仿射包记为 $F$。否则取 $S_0=S$。先假设第 3 节的第二项成立，在相应平面取全部已记录的 $S_0^t$ 元组的像组成的子表 $Z$。它完全在 $K$ 中，且占平面表至少 $\delta_a(\gamma/R)^t$ 的比例。

**有重超平面。** 此时 $Z\subset F\cap H$，故它张成一条线段或一个点。给每张平面表预作此质量门槛的线段强网，代价 $O_d(R^t\log(2R))$。

**无重超平面。** 对 $H$ 内任意直线 $g$，若 $z(x)$ 离 $g$ 至多 $2\delta$，则在 (4) 的一份表示中选权重至少 $1/t$ 的位置 $i$。固定其余 $t-1$ 个标号，写
$$
                    W=\operatorname{aff}\big(g\cup\{x_j:j\ne i\}\big).
$$
它的维数至多 $1+(t-1)=d-1$，将它包含在一个固定超平面里。点 $x_i$ 到该超平面的距离至多 $2t\delta$，因为凸组合中其余项都在平面上。由第 2 节和无重超平面条件，给定其余标号后，这样的 $x_i$ 至多有 $\gamma |S|$ 个选择。故
$$
             |Z\cap U_{2\delta}(g)|\le
                 t\gamma |S|^t\le |Z|/16 .                          \tag{5}
$$
这是按元组计数，即使截点重合也有效。没有用投影后任一三角形的面积下界。

平面表在原立方体内，用平面等距坐标再除以一个维数常数即可装入 $[-1,1]^2$。相应把第 282 篇的尺度再缩小一个维数常数，$L$ 只增加 $O_d(1)$。由 (5)，对每张完整平面表预作[竖直平移网](282_planar_weak_nets_from_a_finite_list_of_vertical_shifts.md#main)，代价 $O_d(R^t L^2)$。这一项和线段网都在选取 $K$ 之前确定，平面数为维数常数。

<a id="sum"></a>

## 5　递归和权重

若 $n<b$ 或 $\gamma n/R<4a(a+1)$，取全部标号只需 $O_d(R)$ 点。第 3 节的第一项出现时，某块中的局部质量至少为 $h/R$，其中
$$
                         h=\gamma b/(4A).
$$
因 $h=\Omega_d(b^{1/a})$ 且 $t=a+1$，可预先选大 $b$ 使 $h\ge2$，$b/h^t\le1/2$。在全部块对参数 $R/h$ 递归，$R<h$ 时无此项。保留 $\log(2R)$ 一项，在递归中不用局部支撑大小估计。各层求和得到
$$
                       O_d\big(R^t(L^2+\log(2R))\big).              \tag{6}
$$
最后用第 2 节对原支撑的估计吸收对数。

有限支撑上的任意权重可由总变差小于 $1/(2R)$ 的有理概率向量逼近。按共同分母复制标号，在等权表上取参数 $2R$ 的网，即命中原权重下全部重凸集。整个论证的常数与共同分母无关。$\square$

**更一般的形式。** 对任意放在 $[-1,1]^d$ 中的输入，只要半宽 $2(d-1)2^{-L}$ 的任意超平面带内标号都落在一个真超平面里，(6) 就成立。下述变式允许忽略质量不足的带。

<a id="small"></a>

## 6　局部质量版本

**推论 2。** 固定 $d\ge3$ 和 $\xi>0$。可取常数 $c=c(d,\xi)>0$，使得只要半宽 $2(d-1)2^{-L}$ 的每条带内的输入或者共超平面，或者总质量小于
$$
                              c R^{-(d-2+\xi)},                      \tag{7}
$$
就有 (6)，常数还可依赖 $\xi$。在 $d=2$ 时可直接用第 282 篇，(7) 的门槛取 $1/(8R)$。

**证明。** 先对等权表用绝对标号数门槛 $k=n/R$，在第一项的每个块内取新门槛 $k'=\gamma k/A$，块大小 $n'<k'$ 则跳过。局部参数 $n'/k'$ 至多是父参数的 $1/h$，所以第 5 节的求和仍有效。取大 $b$ 还可使
$$
                  \log_h(A/\gamma)\le a-1+\xi,\qquad a=d-2.
$$
递归深度不超过 $\log_h R$。每个活动节点的标号数门槛至少是最初的 $n R^{-(a+\xi)}$。因此只要全局带内质量小于 $\gamma R^{-(a+\xi)}$，它在所有节点都达不到该节点门槛的 $\gamma$ 倍。第 4 节的 (5) 仍成立。对一般权重先取 $c=\gamma 2^{-(a+\xi+1)}$，再作误差小于 $\min(1/(2R),c R^{-(a+\xi)})$ 的有理逼近并把参数换成 $2R$ 即可。$\square$

对于一般实点，所需的 $L$ 可以任意大。(1) 和 (6) 不给出全部输入上的同阶无条件界。

<a id="english"></a>

## Simplex volume ratios and weak nets in fixed dimension

Work in the affine hull of a finite support $P$ of dimension $d\ge2$. Let $\Sigma(P)$ be the ratio of the largest to the smallest nonzero $d$-volume of a simplex on $d+1$ input points. This is affine invariant and allows degeneracies. Write $f(P,R)$ for the minimum size of a weak $1/R$-net for all convex sets, allowing arbitrary probability weights on $P$.

**Theorem 1.** For every fixed $d\ge2$ and $R\ge1$,
$$
              f(P,R)\le C_d R^{d-1}\log^2(2\Sigma(P)).
$$
In particular if each coordinate is rational with absolute numerator and positive denominator at most $B\ge2$, then $f(P,R)=O_d(R^{d-1}\log^2 B)$. Indeed one may first select $d$ coordinates injective on the affine hull, and clearing denominators in each individual determinant shows $\Sigma(P)\le B^{O_d(1)}$. In dimension one take quantiles and in dimension zero take the only support point.

For $B=R^{O(1)}$ the bounds are $O(R\log^2(2R))$ in the plane and $O(R^2\log^2(2R))$ in space. Thus any planar family attaining the [lower bound of Note 272](272_two_quadratic_coordinates_for_planar_weak_nets.md#english) must have
$$
            \log(2\Sigma(P))=\Omega\left(
                        \frac{(\log R)^{3/2}}{\log\log R}\right).
$$
This also bounds from below the maximum bit length in any rational realization retaining that piercing lower bound. See [Note 284](284_coordinate_cost_of_the_planar_lower_bound.md#english) for an upper bound on the bit length of the construction.

### Very narrow strips

Send a maximum-volume simplex to $0,e_1,\ldots,e_d$. Replacing its vertices and comparing determinants shows that every input coordinate has absolute value at most one. Each nonzero $d$-dimensional difference determinant has absolute value at least $1/\Sigma(P)$. Choose $L\ge4$ of order $O_d(\log(2\Sigma(P)))$ and $\delta=2^{-L}$ so that in every closed hyperplane strip of half-width $2(d-1)\delta$ all included labels lie in an actual affine hyperplane. Indeed the determinant of any $d+1$ points there is $O_d(\delta)$ by taking the strip normal as last coordinate and expanding along its row. This property persists on every sublist.

The number of distinct support points is at most $(C_d\Sigma(P))^d$. Every pair extends to a full-dimensional simplex, so the points are separated by at least $c_d/\Sigma(P)$ and we can pack disjoint balls. Take the support if $R>|P|$. Otherwise $\log(2R)=O_d(\log(2\Sigma(P)))$. The planar assertion now follows from [Note 282](282_planar_weak_nets_from_a_finite_list_of_vertical_shifts.md#english). Let $d\ge3$. Work first with equally weighted labels, allowing repetitions. Keep the normalization and $L$ fixed during recursion.

### Plane selection in the presence of degeneracies

Put $a=d-2$ and $t=a+1=d-1$. Choose a linear projection $\pi:\mathbb R^d\to\mathbb R^a$ of rank $\min(a,\dim F)$ on each affine span $F$ of input labels. Only finitely many rank conditions are involved. Thus a proper such $F$ meets any plane $H=\pi^{-1}(v)$ in at most a line.

In the [plane selection of Note 279](279_planar_transfer_for_weak_nets_in_every_dimension.md#english) write $b$ for the partition parameter and $A=4(a+1)c_{\rm sp}b^{1-1/a}$. The transversal probability bound $\delta_a>0$ is independent of $b$. The following variant holds on each list of $n\ge b$ labels.

* Preselect at most $b$ blocks of at most $4n/b$ labels and a constant number of planes $H=\pi^{-1}(v)$. For each plane record a list of length at most $n^t$ indexed by ordered $t$-tuples, at most once per tuple on this plane, with entries
  $$
                 z(x)\in H\cap\operatorname{conv}(x_1,\ldots,x_t).
  $$
* For any sublist $|S_0|\ge4a(a+1)$, either a block contains at least $|S_0|/A$ of its labels or some plane records at least $\delta_a|S_0|^t$ tuples of $S_0^t$.

To see this apply Note 279 to perturbations tending to the input in projected general position, recording all transverse tuples. Pass to a subsequence with fixed block and tuple lists by finiteness. Omit planes with empty lists. The remaining planes meet a bounded region. Pass to a further subsequence along which their parameters and all recorded points converge. The convex containment holds in the limit by compactness of the coefficient simplex. The counts depend only on the fixed lists. No volume ratio of a perturbed configuration enters the estimate.

### Pulling a narrow strip back to the input

Set $\gamma=\delta_a/(16t)$. For a heavy convex set $K$ take all its input labels $S$. If a proper hyperplane contains at least $\gamma |S|$ of them, let $S_0$ be these labels and $F$ their affine span. Otherwise set $S_0=S$.

Consider the plane alternative and let $Z$ be the sublist recorded from $S_0^t$ on this plane. It lies in $K$ and has relative mass at least $\delta_a(\gamma/R)^t$ on the complete plane list. In the heavy hyperplane case it lies in $F\cap H$ and spans a segment or a point. Preselect a strong net for segments at the stated threshold on each complete plane list, costing $O_d(R^t\log(2R))$ by the [VC net theorem](https://arxiv.org/pdf/1702.03676).

Otherwise consider any line $g$ of the plane. For a recorded point within $2\delta$ of $g$ take a position $i$ of weight at least $1/t$ in a convex representation on its tuple. Fix the other $t-1$ labels. The span
$$
                 W=\operatorname{aff}\big(g\cup\{x_j:j\ne i\}\big)
$$
has dimension at most $1+t-1=d-1$. Fix a hyperplane containing it. The distance of $x_i$ to this hyperplane is at most $2t\delta$, since all other terms of the combination lie in it. By the narrow strip property and the absence of a heavy hyperplane, at most $\gamma |S|$ choices are possible. Counting tuples, even with coincident images, gives
$$
             |Z\cap U_{2\delta}(g)|\le t\gamma |S|^t\le |Z|/16 .
$$
No bound on the areas of projected triangles is needed.

The plane list stays inside the original cube, so isometric planar coordinates and a dimensional rescaling put it in $[-1,1]^2$. Decrease the planar scale by a dimensional factor, increasing $L$ by $O_d(1)$. The vertical shift nets of Note 282 on the full plane lists now cost $O_d(R^t L^2)$. Both kinds of nets precede the choice of $K$.

### Recursion and weights

If $n<b$ or $\gamma n/R<4a(a+1)$, use all labels at cost $O_d(R)$. Otherwise in the block alternative the local fraction is at least $h/R$ for $h=\gamma b/(4A)$. Since $h=\Omega_d(b^{1/a})$ and $t=a+1$, choose $b$ with $h\ge2$ and $b/h^t\le1/2$. Recurse at parameter $R/h$ in every block, omitting this term for $R<h$. Summing and retaining the logarithm throughout the recursion gives
$$
                    O_d\big(R^t(L^2+\log(2R))\big).                  \tag{6}
$$
The bound on the original support absorbs the logarithm. For arbitrary weights take rational probabilities within total variation $1/(2R)$ and replicate by their common denominator. A net at parameter $2R$ on the resulting list serves all original heavy sets. The constants are independent of this denominator. $\square$

### A local mass variant

Bound (6) applies whenever the input is in $[-1,1]^d$ and every strip of half-width $2(d-1)2^{-L}$ meets the input in a set contained in a hyperplane. One can also ignore strips of small mass.

**Corollary 2.** Fix $d\ge3$ and $\xi>0$. For some $c=c(d,\xi)>0$, (6) holds with constants also depending on $\xi$ if the labels in every such strip either lie on a hyperplane or have mass below $c R^{-(d-2+\xi)}$. For $d=2$ the corresponding mass threshold $1/(8R)$ suffices by Note 282.

First use an absolute threshold $k=n/R$ for equally weighted labels. In each child use threshold $k'=\gamma k/A$, skipping lists shorter than $k'$. The local parameter is at most the parent parameter divided by $h$. Choose $b$ large enough also to have $\log_h(A/\gamma)\le a-1+\xi$. The depth is at most $\log_h R$, so thresholds at active nodes are at least the original $n R^{-(a+\xi)}$. A strip of global mass below $\gamma R^{-(a+\xi)}$ cannot reach a $\gamma$ fraction of the threshold in any node. Thus the strip count still holds. For arbitrary weights take $c=\gamma 2^{-(a+\xi+1)}$, approximate within $\min(1/(2R),c R^{-(a+\xi)})$ in total variation and use parameter $2R$. $\square$

On unrestricted real inputs the scale parameter can be arbitrarily large.
