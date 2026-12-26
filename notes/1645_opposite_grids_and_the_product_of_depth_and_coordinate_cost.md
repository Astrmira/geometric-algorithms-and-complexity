# 1645　相反方向的网格，深度增量与坐标代价的乘积

2026-12-26 UTC · 手册第 2 问 · [熵的下限项](1644_entropy_with_a_floor_from_a_bounded_price_range.md#main) · [单链上的最大值](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#main) · [English proof](#english)

<a id="main"></a>
## 1　两轴独立分层

在有限坐标格上取两个区间划分序列 $X_0,\ldots,X_M$ 和 $Y_0,\ldots,Y_M$，都随下标增大而细化。每块至多分成 $2^W$ 块，$M\ge2$，$W\ge M^{60}$。对数以二为底。

终点列 $\nu$ 为概率。每层 $(j,h)\in[M]^2$ 有自己的起点列，质量为 $m_{jh}$，合计为一。边权非负且至多为这两列相应质量的乘积。层内每条边 $p\le z$ 在横向初次分离于 $X_j$，纵向初次分离于 $Y_h$。等价地，两端同属一个父格
$$
                         P=X_{j-1}(z_x)\times Y_{h-1}(z_y)
$$
并在两轴下一步都分开。令 $S$ 为所有层的闭矩形深度，$e$ 为总边权。

**定理 1。** 设正价格最大最小比至多 $M^{16}$，且
$$
                 S(x,y_z)\le b_z\quad (x\le x_z),\qquad
                 B=\sum_z\nu_z b_z .
$$
则用[笔记 1644](1644_entropy_with_a_floor_from_a_bounded_price_range.md#main) 的函数有
$$
                       e^2\lesssim W B\,\log(2M)\,\mathcal H(M).       \tag{1}
$$

关键是 $(j,h)$ 按 $j$ 严格下降且 $h$ 严格上升排序。沿链可加的是深度增量，沿反链可加的是刻画一个子块所需的比特数。两项都没必要在整张网格上单独求和。

## 2　限制父格质量

写 $D=\max b_z\le M^{16} B$。取覆盖同一点的边中纵坐标最低的终点，将点沿竖线升到它的高度，所有这些边仍覆盖该点。故总深度至多 $D$。设 $B<1$，否则由 $e\le1$ 即得。令 $\lambda=\sqrt B$，$N(P)=\nu(P)$。

只保留
$$
                       \lambda\le N(P)\le 2^{3W}\lambda .             \tag{2}
$$
较轻格的边权合计至多 $\lambda$，因为每个起点只对应一个父格。每层较重格的个数至多 $2^{-3W}/\lambda$。在一个父格中，两端均跨过子块分界，故至多 $2^{2W}$ 个分界交点能刺中该格所有矩形，取分界右侧或上侧的首坐标即可。代价合计至多 $M^2 2^{-W}D/\lambda=O(\lambda)$。

将每个保留起点的两坐标分别移到下一横、纵子块的首坐标，移动只依赖于起点和层。以下按缩小后的矩形计深度。原来的价格仍适用。起点在两轴都已落在子块的首坐标。

## 3　链上的水平最大值

对 $1\le j,h\le M$，用 $S_{jh}$ 表示 $j'\ge j,\ h'\le h$ 的全部层的深度，$S_{M+1,h}=S_{j,0}=0$。写
$$
 A_{jh}(x,y)=\max_{v\le x,\ v\in X_{j-1}(x)}S_{jh}(v,y)
$$
并按同样约定把边界项置零。定义
$$
 \begin{aligned}
 F_{jh}(x,y)&=\max_{v\le x,\ v\in X_{j-1}(x)} S_{j+1,h-1}(v,y),\\
 d_{jh}&=A_{jh}-A_{j+1,h-1}.
 \end{aligned}
$$
有 $A_{j+1,h-1}\le F_{jh}\le A_{jh}$。在父格内，$F_{jh}$ 随 $x$ 不减、随 $y$ 不增。后者因为旧层底边均在 $Y_{h-1}$ 或其更粗划分的块首。所有 $A_{jh}(z)\le b_z$，这是采用水平方向的原因。

若 $(j',h')$ 在 $(j,h)$ 之前，即 $j'>j,\ h'<h$，则 $A_{j'h'}\le A_{j+1,h-1}$。所以每条链 $\mathcal L$ 都有
$$
                      \sum_{(j,h)\in\mathcal L}d_{jh}(z)\le b_z .    \tag{3}
$$

在当前层的任一相交子族中取横、纵坐标分别最小的终点 $z^x,z^y$。其总权 $w$ 满足
$$
 w\le A_{jh}(z^y)-A_{j+1,h-1}(z^x)
    \le F_{jh}(z^y)-F_{jh}(z^x)+d_{jh}(z^x)+d_{jh}(z^y).              \tag{4}
$$
确实，在 $z^x$ 取旧最大值实现处的横坐标 $v$，旧层为空时用 $x_{z^x}$。每条当前矩形的左边都在 $X_j$ 的块首，所以仍覆盖 $(v,y_{z^y})$。旧层深度在父格中下移时不减，$A_{jh}(z^y)$ 可使用这个测试点。这证明 (4)。

## 4　反链上的条件质量

固定终点 $z$。在满足 (2) 的各层，令 $P_x,P_y$ 为在父格中只沿相应轴细分一步后含 $z$ 的两块。记
$$
 r_{jh}(z)=\max\left\{W/M,\,
             \min\left(W,\log{N(P)\over N(P_x)},
                            \log{N(P)\over N(P_y)}\right)\right\}.
$$
仅需考虑正质量终点。同一反链上的下标可按 $j,h$ 同时不减排序，长度小于 $2M$。相邻两格至少在一轴上细化一步。因此前格的内层最小值不超过到后格的对数质量降幅。由 (2) 总降幅至多 $3W$。最后一项至多 $W$，所有下限项合计至多 $2W$。于是
$$
                    \sum_{(j,h)\in\mathcal A} r_{jh}(z)\le6W        \tag{5}
$$
对任意保留反链 $\mathcal A$ 成立。

置 $\tau=D/M^{18}$ 和 $d'_{jh}(z)=\max(\tau,d_{jh}(z))$。由 (3)，每条链上的新总和至多 $b_z+M\tau\le 2b_z$。给每个保留层安排一个长度为 $d'_{jh}(z)$ 的半开区间，左端为所有严格前驱的最大右端，没有前驱则取零。全部区间落在 $[0,2b_z]$ 内。同一点遇到的层构成反链。积分 (5) 得到
$$
                   \sum_{j,h\ {\rm retained}} d'_{jh}(z)r_{jh}(z)
                           \le12 b_z W.                               \tag{6}
$$
这里的保留条件是终点所在的父格满足 (2)，与该终点有没有入边无关。

## 5　把乘积用于边权

每层每格将 $F_{jh}$ 的值域 $[0,D]$ 等分成 $M^{18}$ 段。由[单调函数过门槛估计](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#main)交换坐标后的形式，两端落在不同段的总权至多
$$
        4M^{18}\sum_{j,h}\sqrt{D m_{jh}}
           \le4M^{19}\sqrt D\le4M^{27}\sqrt B\le4\sqrt{WB}.
$$

同格同段内，按 $d'_{jh}(z)$ 分成 $O(\log(2M))$ 个二倍档，每档上端 $t$ 不超过档内值的两倍。再按 $r_{jh}$ 内层最小值由横轴、纵轴还是常数 $W$ 给出分成三类，平局指定一次。每部分由 (4) 得深度至多 $\tau+2t\le3t$。

在横轴类把所有终点的横坐标移到所在 $X_j$ 子块的首坐标。因起点已在子块首，矩形只缩小。对该部分按终点质量归一化后，新横坐标的熵至多
$$
       \mathbb E\log{N(P)\over N(P_x)}\le\mathbb E r_{jh}(z).
$$
这是以父格的条件分布为编码分布的交叉熵上界。纵轴类同理。常数类任选一轴，支持数至多 $2^W$，熵至多 $W$。三类都能使用笔记 1644 式 (3) 所定义的[带下限的熵代价](1644_entropy_with_a_floor_from_a_bounded_price_range.md#main)，交换两列，让发生投影的终点列付熵。若起点质量为 $a$，该部分的边权为 $e_0$，则
$$
       e_0^2\lesssim \mathcal H(M)\,a
                    \sum_{z\ {\rm in\ piece}}\nu_z d'_{jh}(z)r_{jh}(z).
$$
这里用到 $r_{jh}\ge W/M\ge1$。所有 $a$ 之和为 $O(\log(2M))$，因为每个起点在自己的层只属于一个父格和一段。固定终点每层也只属于一个部分。由 (6) 及柯西不等式得到 (1)。

<a id="english"></a>
# Opposite grids and the product of depth and coordinate cost

**Abstract.** Two independent interval partitions give a grid of separation levels. An increment of a running maximum sums along strict chains. The logarithmic cost of specifying a child strip sums along antichains. Integrating one bound against the other controls their product for each target.

## 1. The grid estimate

Let $X_0,\ldots,X_M$ and $Y_0,\ldots,Y_M$ be refining interval partitions of two finite ordered axes with at most $2^W$ children per block. Assume $M\ge2$ and $W\ge M^{60}$. All logarithms are binary. The target probability $\nu$ is shared. Each layer $(j,h)\in[M]^2$ has its own source list of mass $m_{jh}$, with $\sum m_{jh}=1$. Nonnegative pair weights are bounded by the product of the respective endpoint masses. In each layer the pairs $p\le z$ first separate horizontally at $X_j$ and vertically at $Y_h$. In particular they share a parent cell $P=X_{j-1}(z_x)\times Y_{h-1}(z_y)$. Let $S$ be the total depth and $e$ the total weight of the closed rectangles.

**Theorem 1.** Suppose positive prices of ratio at most $M^{16}$ satisfy $S(x,y_z)\le b_z$ for $x\le x_z$. With $B=\sum\nu_z b_z$ and the [entropy loss with a floor](1644_entropy_with_a_floor_from_a_bounded_price_range.md#english),
$$
                        e^2\lesssim WB\log(2M)\mathcal H(M).
$$

The total depth is at most $D=\max b_z\le M^{16}B$, by moving any test point up to the lowest top of a covering rectangle. Assume $B<1$ since $e\le1$. Set $\lambda=\sqrt B$ and $N(P)=\nu(P)$. Retain only parent cells with
$$
                         \lambda\le N(P)\le2^{3W}\lambda .            \tag{7}
$$
Lighter cells cost at most $\lambda$ by summing over sources. Each layer has at most $2^{-3W}/\lambda$ heavier cells, each pierced by at most $2^{2W}$ points at pairs of child boundaries, using the first coordinates of the new blocks. Their cost is at most $M^2 2^{-W}D/\lambda=O(\lambda)$.

Move each remaining source to the first coordinates of the next child strips on both axes, a fixed move within the layer. This shrinks the rectangles. Use the resulting depths below.

## 2. Chains

Let $S_{jh}$ count all layers $j'\ge j,\ h'\le h$, with zero at $j=M+1$ or $h=0$. Set
$$
 \begin{aligned}
 A_{jh}(x,y)&=\max_{v\le x,\ v\in X_{j-1}(x)}S_{jh}(v,y),\\
 F_{jh}(x,y)&=\max_{v\le x,\ v\in X_{j-1}(x)}S_{j+1,h-1}(v,y),\\
 d_{jh}&=A_{jh}-A_{j+1,h-1},
 \end{aligned}
$$
taking the same zero boundary convention for $A$. We have $A_{j+1,h-1}\le F_{jh}\le A_{jh}$. In a parent cell $F_{jh}$ is nondecreasing in $x$ and nonincreasing in $y$ since the old lower boundaries start at blocks of $Y_{h-1}$ or coarser partitions. Each $A_{jh}(z)\le b_z$ by the horizontal test.

Order the layers by strict decrease of $j$ and strict increase of $h$. For any predecessor $(j',h')$ of $(j,h)$ we have $A_{j'h'}\le A_{j+1,h-1}$. Thus the increments sum to at most $b_z$ on every chain at $z$.

For an intersecting family of the current layer take targets $z^x,z^y$ with least first and least second coordinates. Its weight $w$ satisfies
$$
 w\le A_{jh}(z^y)-A_{j+1,h-1}(z^x)
   \le F_{jh}(z^y)-F_{jh}(z^x)+d_{jh}(z^x)+d_{jh}(z^y).               \tag{8}
$$
Indeed take the abscissa $v$ attaining the old maximum at $z^x$, using $x_{z^x}$ for an empty old family. All left boundaries of the current rectangles are starts of $X_j$ blocks, so all still cover $(v,y_{z^y})$. Moving down within the parent cell does not decrease old depth, and this point is available to the maximum at $z^y$.

## 3. Antichains

At a positive-mass target $z$ in a retained parent cell $P$, let $P_x,P_y$ be the cells containing it after refining just the indicated axis by one step. Put
$$
 r_{jh}(z)=\max\left\{W/M,\,
             \min\left(W,\log{N(P)\over N(P_x)},
                            \log{N(P)\over N(P_y)}\right)\right\}.
$$
On an antichain both indices can be ordered nondecreasingly. There are fewer than $2M$ terms. For consecutive members the next cell refines at least one of the two child strips. Thus the inner minimum is bounded by the logarithmic mass drop to the next cell. By (7) the drops sum to at most $3W$. The last term costs at most $W$ and all floors at most $2W$. This gives $6W$ for any retained antichain.

Let $\tau=D/M^{18}$ and $d'_{jh}=\max(\tau,d_{jh})$. On each chain the sum is at most $b_z+M\tau\le2b_z$. Assign each retained layer a half-open interval of length $d'_{jh}(z)$ starting at the maximum right endpoint of its strict predecessors, or zero when none exist. All intervals lie in $[0,2b_z]$. The layers covering any position form an antichain. Integration gives
$$
                   \sum_{j,h\ {\rm retained}} d'_{jh}(z)r_{jh}(z)
                           \le12 b_z W .                              \tag{9}
$$
Retention here uses only the parent cell, even for a target without incoming edges.

## 4. Applying the product estimate

In each parent cell divide $[0,D]$ into $M^{18}$ equal bands of $F_{jh}$, assigning internal boundaries to the upper band. The [level crossing estimate](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#english) with axes exchanged bounds the weight crossing bands by
$$
         4M^{18}\sum_{j,h}\sqrt{D m_{jh}}\le
          4M^{19}\sqrt D\le4M^{27}\sqrt B\le4\sqrt{WB}.
$$

Within a cell and band group the targets by $d'_{jh}$ into $O(\log(2M))$ dyadic classes, each with upper endpoint $t$ at most twice its members. Subdivide by which of the three terms attains the inner minimum in $r_{jh}$, breaking ties once. By (8) the depth of each piece is at most $\tau+2t\le3t$.

In the first-coordinate case move each target abscissa to the start of its $X_j$ strip. Sources already start at strip boundaries, so rectangles only shrink. In the normalized target list of this piece the entropy of the resulting coordinate is at most
$$
             \mathbb E\log{N(P)\over N(P_x)}\le\mathbb E r_{jh}.
$$
Indeed the conditional strip probabilities in the parent cell give a reference distribution for the cross-entropy bound. The second-coordinate case is identical. For the constant term use either axis, whose projected support has size at most $2^W$ and entropy at most $W$. In each case apply the definition of $\mathcal H(M)$ with the projected targets as the first list. Since $r_{jh}\ge W/M\ge1$, for source mass $a$ and piece weight $e_0$ this gives
$$
        e_0^2\lesssim\mathcal H(M)\,a
                       \sum_{z\ {\rm in\ piece}}\nu_z d'_{jh}(z)r_{jh}(z).
$$
All source masses here sum to $O(\log(2M))$ by the class count and disjointness of the cells and bands within each layer. Each target belongs to at most one piece per layer. Sum by Cauchy and use (9) to prove the theorem. $\square$
