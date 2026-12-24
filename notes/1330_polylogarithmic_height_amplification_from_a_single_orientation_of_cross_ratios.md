# 1330　只给一个方向的交比，恢复全局高度的损失可为多对数

2026-12-24 UTC · 手册第 2 问 · [一般高度估计](1328_from_average_line_cross_ratio_height_to_a_common_low_height_projective_frame.md#proof) · [短插值](1329_polylogarithmic_linear_reads_by_sampling_point_blocks_with_whole_row_pieces.md#main) · [线性消元](1327_linear_interpolation_with_a_single_denominator_for_the_whole_kernel.md#linear) · [English proof](#english)

<a id="main"></a>

## 1　一个可变的切分尺度

令 $m\to\infty$，实参数 $S$ 满足
$$
                     (\log(2m))^{2048}\le S\le a\le m .
$$
用 1325 第 1 节的临界表条件，规模和度数的次幂因子均至多 $S^{o(1)}$，且有一份实点线实现。给出该图的任一两侧单射复实现，较小侧作点，同行指定点的一切交比属于某个数域 $K$。写 $Z$ 为 1328 的平均同行交比对数高度。

**定理 1。** 存在一次共同换图，使整个给定实现使用 $K$ 坐标且
$$
         \mathcal H=
         \frac{\sum_v d_v h(P_v)+\sum_i d_i h(L_i)}{|E|}
                              \le 2S^{12}(1+Z).                   \tag{1}
$$
只要 $a$ 及图的参数允许 $S=\lceil(\log(2m))^{2048}\rceil$，损失就是固定的对数幂。$K$ 不须固定，常数无数域次数依赖。实实现只用来选分块和保证子表关联数上界。

**证明。** 若 $a\le S^8$，直接用 1328。这里 $\log(2m)\le a^{1/2048}$，$a^{3/2}\le S^{12}$。其余情形，可在 1329 中直接以 $S$ 代替 $T$。该篇只需 $\log(2m)\le S^{1/2048}$，且 $a\ge S^8$。取样数取整，所有指数余量不变。末步由 $\log\log m=O(\log S)$ 及体积起点 $S^{-o(1)}$ 得到相同的展开界。

按 1328 取初始 $\mathcal H\le H_*+1$，$q=S^6$，小于最短行长。在 1325 的缩放后，取
$$
 V=C\log(2m)\left(\frac{H_*+1}{S^6}+S^6(1+Z)\right),
                       \qquad U=S^{1/8}V .
$$
去掉齐次参数高度超过 $U$ 的关联并稳定修剪，余图仍满足 1329 的条件。取该篇的清单，$s\le S^{4.7}$，$L\le S^{o(1)}(\log(2m))^2$。把漏读点的关联删去，损失为 $o(|E|)$，因为 1325 式 (1) 可取点比例为 $o(1)$、行比例为一。再次稳定修剪得到满足 1327 标量条件的目标子表。使用的读取式在前一份图上执行。

由 1327 式 (1)，除了 $o(1)$ 比例的点，新标架下的高度至多
$$
   C s((1+L)U+\log(2s))
        \le S^{4.7+1/8+3/2048+o(1)}
                       \left(\frac{H_*+1}{S^6}+S^6(1+Z)\right).
$$
回到全图用 1328 的尾部估计。因为 $4.7+1/8+3/2048<5$，有
$$
                     H_*\le S^{-1}(H_*+1)+S^{11}(1+Z)
$$
对充分大的 $m$ 成立。吸收第一项即得结论。$\square$

<a id="spread"></a>

## 2　从一份有大度数质量的局部标架出发

**引理 2。** 在同样的临界表上，若某一份标架中有高度至多 $W\ge1$ 的一批点或线，其度数和占总边数至少 $S^{-o(1)}$，则同一份标架中
$$
                              \mathcal H\le S^{o(1)}W.             \tag{2}
$$
若起点的度数比例有固定正下界，可使放大倍数为固定常数。若已知起点坐标在数域 $K$，且全表各顶点在此图以复数坐标给出，则全部坐标都能在 $K$ 中表示。

**证明。** 由两个已知不同的邻居生成顶点。每轮两侧可同时更新，高度至多加倍。以已知顶点体积占比 $z$ 计，由 1325 引理 2，每轮增长至少
$$
                       \phi \min(z,1-z)-\frac{N+J}{2|E|}
                    \ge \phi \min(z,1-z)- S^{-1+o(1)} .
$$
因为每个不能更新的接收者只接到至多一条来自已知点的边。先在 $o(\log S)$ 轮内达到 $1-1/\log(2S)$，再用 1328 第 2 节即得 (2)。

若初始比例固定，要得到固定放大倍数，可以先在固定轮数内达到 $1-\epsilon_0$，其中 $\epsilon_0$ 为足够小的固定数。说明为何可停在此处。由 1325 式 (1) 的第二项，对每个固定 $\delta>0$，存在足够小的常数 $\epsilon_1$ 使充分大时 $u+v\le\epsilon_1$ 即有 $f\le\delta(u+v)$，否则可取 $\epsilon_1\downarrow0$ 反例列。最小度把 $u+v$ 控制为相应度数质量的固定倍数。故可选 $\epsilon_0,\delta$ 使 1328 式 (2) 在此后每层均给至多四分之一的度数质量，仍可求和。常数只需依赖这份表列的一致参数。在固定正密度的 1325 选择中只依赖密度和绝对关联常数。

最后，域内叉积保持可表示性。已有高比例可用 $K$ 坐标的顶点后，若未能用 $K$ 表示的顶点不空，其两侧内部边占比至少为两侧顶点占比和的固定倍数，因为每个此类顶点只有至多一个已知邻居。这与 1325 式 (1) 的小矩形条件矛盾。此处只传递域，不声称固定轮数就已生成每个顶点。$\square$

<a id="english"></a>

## English proof

For $(\log(2m))^{2048}\le S\le a\le m$ assume a real realizable graph satisfying the critical conditions of 1325 with all size and degree losses $S^{o(1)}$. In any sidewise injective complex realization with the smaller class as points and all row cross-ratios in a number field $K$, one common frame over $K$ gives (1), where $Z$ is the degree-weighted mean row cross-ratio height.

For $a\le S^8$ apply 1328. Otherwise replace $T$ by $S$ in 1329, whose proof uses only the lower logarithmic bound and $a\ge S^8$. As in 1328 start within one of the infimum $H_*$ of $\mathcal H$ over frames defined over $K$ after normalization. In the arithmetic rescaling use $q=S^6$ and remove edges with parameter height above $U=S^{1/8}V$ with $V$ as in Section 1. Stable pruning preserves the hypotheses. Use the interpolation scheme with $s\le S^{4.7}$ and $L\le S^{o(1)}(\log(2m))^2$. Missed points have vanishing degree mass by (1) of 1325. Prune again and use 1327 on the resulting target, retaining the previous reading scheme. The height for almost all points is bounded by the last display before the infimum estimate in Section 1. Its leading exponent $4.7+1/8+3/2048$ is less than five. The tail estimate of 1328 on the entire graph then gives $H_*\le S^{-1}(H_*+1)+S^{11}(1+Z)$. Absorb the first term.

If points or lines of height at most $W$ in one frame already carry at least $S^{-o(1)}$ of the edge count in degree mass, generation from pairs of known neighbors doubles the height at most per round. Conductance gives volume growth at least $\phi\min(z,1-z)-S^{-1+o(1)}$ from readable volume fraction $z$. In $o(\log S)$ rounds the unknown fraction is below $1/\log(2S)$, so the tail estimate yields (2). At a fixed positive starting fraction stop within a sufficiently small constant of one in a constant number of rounds. The vanishing small-rectangle ratio gives the requisite uniform tail contraction already below a sufficiently small fixed threshold by a diagonal sequence argument. This gives a constant loss. If the initial coordinates lie in $K$, continue generation for the field assertion. Any remaining nonrepresentable vertices have at most one representable neighbor, contradicting the small-rectangle condition once their fractions tend to zero. $\square$
