# 684　平面一般凸集弱网超过四指标等差列的下界

2026-12-19 · [English proof](#english) · [手册第 47 章第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [非等距标记](681_marking_unequally_spaced_rows_by_two_slope_references.md#main) · [共同数位](682_four_fine_indices_on_a_shared_set_of_binary_positions.md#main) · [两种编码](683_separating_slopes_without_an_integer_direction_tag.md#main)

<a id="main"></a>

## 1　结论

对非空有限平面点集 $P$，允许在平面任意位置取点，刺中所有包含至少 $|P|/R$ 个样本的凸集。记最小刺点数关于 $P$ 的上确界为 $f_2(R)$。对充分大的实数 $R$ 记
$$
      G(R)=\frac{(\log R)^4}
                    {(\log\log R)^{9/4}\log\log\log R}.
$$

**定理 1。** $f_2(R)=\Omega(RG(R))$。仅用有限多个凸多边形即可。可取 $\Theta(RG(R))$ 个无三点共线的整点，每坐标 $O(G(R))$ 位。一般上界仍见 [276](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#main)，紧阶尚未确定。

相对 [293](293_four_direction_indices_in_planar_weak_nets.md#main) 多出 $\Theta((\log\log R)^{3/4}/\log\log\log R)$ 倍。[294](294_optimal_grid_growth_and_bits_for_four_indices.md#models) 的紧阶假设每列是等差列。这里每行由许多短等差列组成，行内有两种相距很远的间距尺度。取点时刻随方向改变的想法来自 [Chaya Keller 2026 年 12 月 17 日的预印本](https://hexagonmath.org/2612.03333v1)。下面只需两段二进数位。四个细指标用不同步幅确定弯曲高度，同时用共同步幅分开斜率及控制平方项的支撑。

<a id="prune"></a>

## 2　只让常数个粗指标组留下

使用 682、683 的点集和映射。给 681 式 (2) 的任意一批方向及 $p,U,V$。每轮至多保留两个已出现的指标值，若不足两个则全留。舍弃其他值时，从保留的两个值各任选一条参考。以下 $R_v,B_v$ 均按 681 记。

**先保留最大的两个 $e$。** 若 $v$ 被舍弃、$v'$ 为任一参考，因 $\omega'-\omega\ge16h-(h-1)$，
$$
                 E_{v'}/E_v\le 8\cdot2^{257KL}H^{-(15h+1)}
                                     \le H^{-15h}.
$$
即使参考的 $\ell$ 不同，两斜率差也至少 $H^{-1}$。由 [683 §3](683_separating_slopes_without_an_integer_direction_tag.md#coarse)，$B_v\le H^{5h+1}$，故 $R_v\le2H^{1-10h}$。

**再在各保留的 $e$ 内取最大的两个 $\ell$。** 此时 $E_{v'}/E_v\le 8\cdot 2^{257KL}/H$。两参考中较大斜率超过另一个的四倍，也超过被舍弃的斜率，故 $B_v\le2$，$R_v\le32\cdot2^{257KL}/H$。两轮的上界都严格小于 $2^{-256KL}/4\le g^2/4$。每条被舍弃的列至多付一个标记。余下至多四组，每组 $\ell,i,j,k$ 已固定。

<a id="fine"></a>

## 3　每组的平方根和有常数界

每组共有至多 $KL$ 个方向，故 $\eta|\mathcal B|\le4KL 2^{-d}=O(1)$。以下不必再把半径压到最小间距以下。

**先取最小的两个已出现的块号 $r$。** 若还有更大块号，对其中各方向用两参考，按 [683 式 (4)](683_separating_slopes_without_an_integer_direction_tag.md#fine) 有
$$
   R_v\le2\cdot2^{3L}\cdot8\cdot2^{-256L+L}
                                          \le 2^{-240L}.
$$
这些项的平方根和至多 $KL\,2^{-120L}$。

**再逐位处理。** 固定一个留下的块。按 $u,x,y,z$ 的顺序，在每个已留下的共同前缀下，保留下一位最小的两个已出现的值。用这两个子组各一条参考处理更大的子组。若第二条参考的编号为 $f_2$，每条被处理的方向都满足 $f>f_2$。由 [683 式 (5)](683_separating_slopes_without_an_integer_direction_tag.md#fine) 及 [681 式 (5)](681_marking_unequally_spaced_rows_by_two_slope_references.md#two)，
$$
                        R_v\le128\cdot2^{f_2-f}.
$$
在同一块内 $f$ 不重复，故这一处处理掉的全部方向的平方根和至多 $\sqrt{128}\sum_{j\ge1}2^{-j/2}$。只有 $1+2+4+8$ 个可能的处理位置，至多 $16$ 个叶各付一。两条参考本身仍随所在子组继续处理。由此验证 681 式 (3)。

覆盖率由 682 给定，$D\le q<2D$，所以每份 $N$ 点构造的横截数为 $\Omega(N)$。赋每点 $2/q$ 的权重，得到总量 $R_s=2N/q$ 的分数横截。查询各含至少 $q/2$ 个标号。

<a id="all"></a>

## 4　任意门槛

在 682 中让整数 $s$ 逐一增加。$L=\lfloor s^{1/4}\rfloor^4\sim s$ 且 $h=2^s$。于是
$$
      \log R_s=\Theta(hL),\qquad
      q=\Theta(h^4 KL)=\Theta\!\left(
                         h^4\frac{L^{7/4}}{\log L}\right).
$$
取满足 $R_s\le R$ 的最大 $s$。由于 $\log R_{s+1}=O(\log R_s)$，有 $\log R=\Theta(hL)$，$\log\log R=\Theta(L)$，故 $q=\Theta(G(R))$。这里若只令 $s$ 遍历四次幂，便不能这样填补门槛。

在互不相交的方盒内放置 $\lfloor R/R_s\rfloor$ 份平移副本。每个查询仍含至少总点数的 $1/R$，刺穿费用逐份相加。总点数为 $\Theta(Rq)$，分数横截总代价至多 $R$。这同时给出整分比 $\Omega(G(R))$。

<a id="precision"></a>

## 5　坐标位数

写 $B_0=h^4KL=\Theta(q)$。所有初始系数和标号均有 $2^{O(B_0)}$ 的共同二进分母，绝对值至多 $2^{O(B_0)}$。这是因为 $\omega=O(h^4)$、$\log_2 H=4096KL$，各数位位置为 $O(KL)$。在 683 式 (2) 中清去正速度分母，初始余量至少 $2^{-O(B_0)}$。这些式子次数固定，项数为 $h^{O(1)}$，在全体标号的凸包上各系数项均有上述量级的上界。因此幅度 $2^{-C_1B_0}$ 的线性扰动可保持一半余量。

按 [294 §2](294_optimal_grid_growth_and_bits_for_four_indices.md#bits)，排除 681 的有限个线性阶段退化条件，并令第一坐标在标号上单射。列数至多 $DN$，需避开的常次多项式的总次数为 $2^{O(hL)}$。在每个系数的允许区间选多于总次数的等距二进有理数，对多项式乘积逐变量用根数界即可。所取系数仍有 $O(B_0)$ 位的共同分母。按 [284 引理 3](284_coordinate_cost_of_the_planar_lower_bound.md#separation)，取 $\rho=2^{-\lceil C_2B_0\rceil}$，$C_2$ 足够大，所有空交及 (2) 均保留。最后任意微调两个齐次二次式也可保留所需条件。三点共线行列式作为二次项系数的多项式不恒为零，在线性阶段第二坐标加 $\rho S^2$ 的任意倍数，其一次系数是非零 Vandermonde 行列式乘 $\rho$。再用二进网格同时避开全部三点退化，统一缩放即得整点。

副本依次放入分离的方盒。在每个预定平移向量附近另给整数方窗，边长大于总点数三次方的固定倍数。跨副本共线至多排除总点数三次方条直线，每条只排除至多一行的点数。可选合格平移且仍保持盒间分离。新增位数 $O(\log(Rq))=O(q)$，定理得证。

**精度参数。** 更一般地，若允许 $b\ge C\log R$ 位，所得下界为 $\Omega(R\min\{b,G(R)\})$。只需另加 $q_s\le c b$ 限制再取最大 $s$，用 $q_{s+1}/q_s=O(1)$ 即可。

[整数与有理数复算](../experiments/verify_four_fine_indices.py)核对了 158,488 个细编号、6,045 对保留段、58,250 个闭区间、294,258 次偏移还原、53,880 个子组三元组、768 个缩小参数的速度展开、2,688 对粗指标斜率和 1,800 次凸组合，并保留 6 个跨前缀直接外推失败的例子。有限计算不承担渐近证明。

<a id="english"></a>

## English proof

Let $f_2(R)$ be the supremum over finite nonempty planar point sets of the minimum size of a weak $1/R$-net for all convex sets. For all sufficiently large real $R$,
$$
 f_2(R)=\Omega(RG(R)),\qquad
        G(R)=\frac{(\log R)^4}{(\log\log R)^{9/4}\log\log\log R}.
$$
Finite families of convex polygons on $\Theta(RG(R))$ integer points in general position, with $O(G(R))$ bits per coordinate, suffice. The order for general convex sets remains open. The gain over [293](293_four_direction_indices_in_planar_weak_nets.md#english) is of order $(\log\log R)^{3/4}/\log\log\log R$. The models in [294](294_optimal_grid_growth_and_bits_for_four_indices.md#english) use arithmetic progressions. Our rows have two very different gap scales. We use the direction-dependent time sets of [Keller's preprint](https://hexagonmath.org/2612.03333v1) in a two-block version, with separate encodings of curvature and slope.

Apply [681](681_marking_unequally_spaced_rows_by_two_slope_references.md#english) to the point set and map of [682](682_four_fine_indices_on_a_shared_set_of_binary_positions.md#english) and [683](683_separating_slopes_without_an_integer_direction_tag.md#english). Given $p,U,V$ and any set of directions satisfying $0\le R_v\le1$, at each pruning keep up to two present values, choosing any one reference in each kept value when discarding others.

First keep the largest two $e$. A discarded direction $v$ and either reference $v'$ satisfy $\omega'-\omega\ge15h+1$, so
$$
           E_{v'}/E_v\le 8\cdot 2^{257KL}H^{-(15h+1)}\le H^{-15h}.
$$
The reference slope gap is at least $H^{-1}$ even at unequal $\ell$. Thus $B_v\le H^{5h+1}$ and $R_v\le2H^{1-10h}$. Within each surviving $e$ keep the largest two $\ell$. Here $E_{v'}/E_v\le8\cdot2^{257KL}/H$, and the greater reference slope is more than four times the other and exceeds the discarded slope. Hence $B_v\le2$ and $R_v\le32\cdot2^{257KL}/H$. Both bounds are below $2^{-256KL}/4\le g^2/4$. We have at most four groups left, each with all coarse indices fixed.

The remaining set $\mathcal B$ has $\eta|\mathcal B|\le4KL2^{-d}=O(1)$. In each group keep the smallest two present $r$. For each larger block the different-block slope bound of 683 gives
$$
             R_v\le2\cdot2^{3L}\cdot8\cdot2^{-256L+L}\le2^{-240L}.
$$
These square roots sum to at most $KL2^{-120L}$ per group.

In each kept block successively split by $u,x,y,z$. At each retained prefix keep the smallest two present next digits. Use one reference from each of these two children for all larger children. With $f_2$ now denoting the second reference index, every direction handled here has $f>f_2$. The common-prefix slope bound of 683 and affine interpolation give $R_v\le128\cdot2^{f_2-f}$. Since $f$ is injective in this block, the square roots processed here sum to at most $\sqrt{128}\sum_{j\ge1}2^{-j/2}$. There are at most $1+2+4+8$ such nodes and 16 leaves costing at most one each. The two references continue in their own children. This proves (3) of 681. Constant coverage and $D\le q<2D$ give piercing number $\Omega(N)$ on $N$ labels. Each test contains at least $q/2$ labels, and assigning weight $2/q$ per label gives a fractional transversal of total weight $R_s=2N/q$.

Use every large integer $s$, so $L=\lfloor s^{1/4}\rfloor^4\sim s$, $h=2^s$,
$$
 \log R_s=\Theta(hL),\qquad q=\Theta(h^4KL)=
                              \Theta(h^4L^{7/4}/\log L).
$$
For the largest $s$ with $R_s\le R$, we have $\log R=\Theta(hL)$ since $\log R_{s+1}=O(\log R_s)$. Thus $q=\Theta(G(R))$. This interpolation would fail using only fourth powers for $s$. Place $\lfloor R/R_s\rfloor$ translated copies in disjoint boxes. Every test remains heavy, costs add and the total sample size is $\Theta(Rq)$. The fractional cost is at most $R$, also giving an integrality ratio $\Omega(G(R))$.

For bit complexity put $B_0=h^4KL=\Theta(q)$. All initial coefficients and labels have absolute values and a common dyadic denominator at most $2^{O(B_0)}$ since $\omega=O(h^4)$, $\log_2 H=4096KL$ and all bit positions have magnitude $O(KL)$. After clearing the positive speed denominator in (2) of 683, initial margins are at least $2^{-O(B_0)}$. These expressions have fixed degree with $h^{O(1)}$ terms bounded by $2^{O(B_0)}$ on the full source hull. Linear perturbations of size $2^{-C_1B_0}$ preserve half the margins for large $C_1$.

Exclude the linear degeneracies of 681 and require the first coordinate injective on labels. There are at most $DN$ rows, so the polynomial product to avoid has degree $2^{O(hL)}$ at most. Use more dyadic choices per coefficient than its total degree and apply the univariate root bound successively as in [294 §2](294_optimal_grid_growth_and_bits_for_four_indices.md#bits). This still takes $O(B_0)$ bits for a common denominator. By [284, Lemma 3](284_coordinate_cost_of_the_planar_lower_bound.md#separation) we may take $\rho=2^{-\lceil C_2B_0\rceil}$ for a sufficiently large constant, keeping all relevant empty intersections and the strict margins. Perturb the homogeneous quadratics within those margins and displacement bounds. No collinearity polynomial is identically zero in their coefficients since at the linear stage varying a multiple of $\rho S^2$ in the second coordinate gives a nonzero Vandermonde coefficient. Use the same dyadic grid argument and scale uniformly to integers.

For successive copies use integer translation windows in widely separated boxes, with side exceeding a large constant times the cube of the total sample size. Each forbidden mixed triple eliminates at most a line of translations, containing at most one row's worth of grid points. The extra cost is $O(\log(Rq))=O(q)$ bits. With a budget of $b\ge C\log R$ bits we may impose $q_s\le c b$ in the maximal choice of $s$. Since $q_{s+1}/q_s=O(1)$ this gives $\Omega(R\min\{b,G(R)\})$.

[Exact finite checks](../experiments/verify_four_fine_indices.py) cover 158,488 fine indices, 6,045 pairs of bit blocks, 58,250 intervals, 294,258 offset recoveries, 53,880 triples of children, 768 reduced-parameter expansions, 2,688 coarse slope comparisons and 1,800 convex combinations. They include six failures of extrapolation without the prefix condition. The asymptotic proof is independent of these checks.
