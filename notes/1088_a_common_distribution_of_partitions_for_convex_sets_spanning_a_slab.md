# 1088　横穿一条竖带的凸集共用一种分割分布

2026-12-23 UTC · 手册第 2 问 · [原先的局部分割](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#partition) · [English proof](#english)

<a id="main"></a>

## 1　可以先选分布，再选凸集和截线

旧的分割先固定一条竖线，再选出在该线上截段两两不交的一批凸集。若想把同一凸集的穿越次数分给许多段，分割必须更早选定。我们把分割的费用分成两项，一项只看一条基边，另一项只看凸集含有的顶点。后一项可以用一份小弱网控制。

**定理 1。** 设 $\tau$ 是有左右边界的竖带，给定把带分成 $s$ 个细条的竖线。$P$ 是带内 $N$ 个横坐标各异、避开分界的点。给定非空有限集 $\mathcal B$，其中的直线都非竖直、避开 $P$。若 $1\le s\le r$、$r$ 为整数、$N\ge r^2$，则存在至多 $O(r^2)$ 个平面点 $X$，以及有限支撑的随机分割 $\Pi$，满足以下结论。

* 每份分割把 $P$ 分为 $O(r^2)$ 组。每组在同一细条内，大小不超过 $\lceil N/r^2\rceil$。
* 对任意闭凸集 $K$，只要 $K\cap X=\varnothing$ 且 $K$ 包含某条 $\ell\in\mathcal B$ 在整个 $\tau$ 内的线段，就有
  $$
       \mathbb E_\Pi\#\{G\in\Pi:G\cap K\ne\varnothing\}\le C r.      \tag{1}
  $$

常数绝对。这里允许各个集合用不同的基边。同一份分布对它们同时有效，未要求存在一份确定分割对所有集合都满足 (1)。

<a id="walls"></a>

## 2　先只控制基边与竖墙

取一个大矩形，横向就是 $\tau$，纵向把所有给定点和所有候选基边都包在内部。用至多 $r$ 条候选线和所有细条分界作直线排列，重复直线只画一次。给每个 $u\in P$ 预选略大于 $x_u$ 的 $x'_u$，使所有这些小位移都不越过任何其他点的横坐标或细条分界，$(x'_u,y_u)$ 相对任何候选线的侧别都不变，且 $x'_u$ 避开所有候选线两两交点的横坐标。有限性保证可取。

置 $b=\lceil N/r^2\rceil$。在每个开格内依横序每 $b$ 项选一项，相位可取 $1,\ldots,b$。对所选 $u$ 在 $x'_u$ 处画从格底到格顶的竖墙。每个新开格至多含 $b$ 个点，无点在边界。旧格 $O(r^2)$ 个，墙数不超过 $N/b$ 加旧格数。用非空开格的点集作分组。

记 $c_\pi(\ell)$ 为线 $\ell$ 与本次分割新增竖墙**相对内部**的相交次数。对候选线上的任意概率 $\lambda$，独立有放回抽 $r$ 条作排列，各旧格均匀随机选相位。对每个潜在的墙位，把候选线在该横坐标处依高度分在 $y_u$ 上下两侧，各自从近到远排。在某一侧，首个抽中位置之前的总质量期望至多 $1/(r+1)$。的确，若该质量大于 $t$，则抽样漏掉一个预定的质量至少 $t$ 的前缀，概率至多 $(1-t)^r$。该侧总质量不足时事件为空。对 $0<t<1$ 积分即得。与开墙相交的线都在这两个前缀内。给定排列，每个潜在位置实际出现的概率是 $1/b$。因此
$$
        \mathbb E\sum_{\ell}\lambda_\ell c_\pi(\ell)
                  \le {2N\over b(r+1)}\le 2r .                      \tag{2}
$$
所有可选排列及相位构成一个与 $\lambda$ 无关的有限列表。对每个 $\lambda$ 至少一份确定选择达到 (2)。故存在一份共同分布，使每条 $\ell$ 满足 $\mathbb E c_\Pi(\ell)\le2r$。直接看费用向量的凸包即可。若它不交各分量至多 $2r$ 的闭区域，则严格分离超平面的法向可取非负，否则在该区域的上确界无穷大。归一化便得到违反 (2) 的概率。将有限支撑的概率用有理权重近似，还可把上界改为 $3r$ 而令分布有理。

<a id="vertices"></a>

## 3　顶点费只要求一个二次弱网

对每份分割记多重表 $V_\pi$，收入旧排列的两两交点（按线对计，含矩形边界），以及每道新增墙的两端。只记矩形内的点，表长至多 $C_0 r^2$。设 $K$ 包含指定基边。则
$$
    \#\{G\in\pi:G\cap K\ne\varnothing\}
       \le 1+O(r)+ c_\pi(\ell)+|V_\pi\cap K| .                       \tag{3}
$$
逐条插入最初的直线。一次插入时，能使访问格数增加的旧开格都在新线与 $K$ 相交的一个区间上。这段在旧线排列中被分成的开段数至多一加其内的旧线交点数，端点和重合交点按上界计。再插入一条竖墙，若被分成的两个新开格内都有 $K$ 的点，则墙上有 $K$ 的点。基边在此横坐标也有一点属于 $K$。除非基边穿过开墙，这两点之间会包含相应的一个墙端点。式 (3) 因此成立，基边恰在排列内也一样。

令 $\nu$ 为 $V_\Pi$ 的期望计数测度。对 $\nu(K)\ge r$ 的闭凸集取弱网，大小 $O(r^2)$。这里仅需初等界。若总质量 $M<r$，取空网。否则按有理权重复制，参数 $D=M/r\le C_0r$。把等权副本轻微扰动到横坐标各异。

总副本数为 $N_0$，门槛 $k_0=\lceil N_0/D\rceil$。按横序在每个节点平分，节点有 $n'$ 个副本。在深度 $j$，两侧各自要求的数为 $a_j=k_0(1-2^{-1/4})2^{-j/4}/4$。若两侧都有至少 $a_j$ 个所选点，跨过中线的所选点对就有至少 $a_j^2$ 个，所有交点都在同一凸包的截段内。若未触发，则沿较重一侧向下走，至今损失小于 $\sum_j a_j=k_0/4$。节点小于 $k_0/2$ 时停止，故沿途必触发。每节点在所有跨中线的副本点对的交点中，按高度排序并保留重数，按 $\lfloor a_j^2\rfloor$ 间距取交点，副本可共同加倍使所有使用的 $a_j\ge2$。各层总费用至多
$$
          C\sum_{j\ge0}2^j\left({N_0 2^{-j}\over a_j}\right)^2
                    =O(D^2).
$$
原副本的指定凸包仅有有限多个，每个原先空交的子族在充分小扰动后仍空交，故每个刺点可换回对应原凸包的一个公共点。所得网取作 $X$。未命中时 $\mathbb E|V_\Pi\cap K|<r$，由 (2) 的共同分布结论及 (3) 得 (1)。$\square$

<a id="english"></a>

## English proof

Let $N\ge r^2$ points with distinct abscissae avoid the boundaries of $s\le r$ specified vertical strips in a slab. Fix any finite set of nonvertical lines missing the points. There is a set of $O(r^2)$ guards and a single distribution of partitions into groups within individual strips, each of size at most $\lceil N/r^2\rceil$, such that every convex set missing the guards and containing one full line trace across the slab meets $O(r)$ groups in expectation.

For a probability on the lines sample $r$ with replacement. Insert them and the strip boundaries, then cut each open cell vertically just after every $b=\lceil N/r^2\rceil$-th point with a random phase. The displacement preserves sides and horizontal order. At any potential cut the expected mass of lines between the point and the first sampled line on either side is at most $1/(r+1)$ on each side by integrating the prefix miss probability. Thus the expected weighted number of open wall crossings is at most $2N/(b(r+1))$. Finite minimax yields a common distribution with expected cost at most $2r$ for each line. Rational approximation allows $3r$.

Count old arrangement intersections with multiplicities and both ends of every new wall. The expected counting measure has mass $O(r^2)$. Hit all convex sets of mass at least $r$ using the elementary quadratic weak net bound at parameter $O(r)$. To see this bound for $N_0$ equal copies with threshold $k_0$, recursively bisect in horizontal order. At depth $j$ put $a_j=c k_0 2^{-j/4}$ with $\sum_j a_j< k_0/2$. On each bisector take every $\lfloor a_j^2\rfloor$-th segment crossing with multiplicity. Either both children have $a_j$ selected points or we can follow one child losing less than $a_j$. Stop below $k_0/2$. Squared local costs sum geometrically. Replication and a small perturbation followed by compactness handle coincident copies.

An initial line increases the number of cells visited by at most one plus the earlier intersections in the set. A vertical wall causing a further increase either meets the designated base segment in its relative interior or has an endpoint in the convex set, by vertical convexity. For sets missing the guards the expected total is $O(r)$ as claimed.
