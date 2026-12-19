# 743　在随机封口点固定两条约束，就能向回扫描

2026-12-19 · [English proof](#english) · [向前扫描](625_linear_depth_even_at_a_prescribed_rank_on_a_sampled_roof.md#scan) · [封口](704_reading_crossings_by_two_descents_or_a_first_closure.md#close) · [差集](737_exponential_agreement_of_chord_lists_at_every_common_fold.md#main) · [有限截段](739_common_scans_with_finite_segments_and_persistent_endpoint_cuts.md#main) · [相反方向](716_a_square_root_bound_for_intermediate_depth_by_subtracting_scans.md#main)

<a id="main"></a>

## 1　任意尾长共用一个加法余项

在 739 的一个固定图中，用 $0$ 作起步横标。$U$ 为观察后从起点内侧所见上沿，$r$ 为所读格右端横标，可含事前指定的一道停止竖切。$P_x=(x,U(x))$，记 $D(x)$ 为未观察标签中实际线段横穿开弦 $P_0P_x$ 者。以下只用 $0<x<r$ 处的普通上沿折点。记 $k(x)$ 为从该点向右至 $r$ 还有多少张正长上片。各标签独立出现，概率至少 $\theta>0$。

**定理 1。** 有绝对常数 $C,c>0$，使
$$
           Z=\sup_{x}\big(\theta |D(x)|-C k(x)\big)_+,
                \qquad \mathbb E e^{c Z}\le C .                  \tag{1}
$$
空上确界取零。对两张共用观察的固定图，在每个 739 的共同折点 $l$，记两条弦的名单为 $D_i(l)$、余长为 $k_i(l)$。同时有
$$
       \theta\max_{i=1,2}|D_i(l)|
          \le C\min_{i=1,2}k_i(l)+Z',\qquad
                         \mathbb E e^{c Z'}\le C .              \tag{2}
$$
两个位置不必用相同的横坐标。与只对每个 $k$ 套 738 相比，(2) 的余项没有乘尾长。任意多图的固定 $k$ 一致界仍可用 739。

<a id="basis"></a>

## 2　封口点在场的条件

限定向右。若一次新增端点竖切进入固定多边形，就截去其右侧。右端的最高点 $P_r$ 由一对相邻支撑确定，分别为最后上支撑和竖切，或最后上、下支撑。按一般位置，除固定关联外无第三个约束同时起作用。将所用固定支撑也记入这一对，只需随机标签集合 $B$，$|B|\le2$。由已有全部固定约束和 $B$ 构造的格仍在原处截止且上端为 $P_r$。确实原起始侧位于这两个局部半平面内，交点仍在格中。若一条支撑是段，其自由端不能在更早位置截停。

对每个可能的这类基，先用基和固定约束确定候选点 $P$。令 $F$ 为除基外单独加入便删去 $P$ 的标签。基为实测末端的条件恰为
$$
                       B\subset R,\qquad F\cap R=\varnothing.   \tag{3}
$$
其中 $R$ 为观察集。无竖切先截断时，各约束在 $P$ 的判定独立于其他约束，保留者取交仍保留它。一般位置保证两条末端支撑不变。若端点竖切和本段在端部同时起作用，把它们作同一标签给出的两条支撑；上下和竖切三者的额外并列用一般位置排除。固定关联可给同一基规定唯一的支撑次序。只列 $r>0$ 的合法基。这些事件分割结果，给定某一事件，余下的自由标签仍按原概率独立。

$|F|$ 有统一的缩放指数矩。逐个标签将观察率 $q_i$ 换成 $q_i/2$。对给定基，(3) 的原概率与减半概率之比至多
$$
      2^{|B|}\prod_{i\in F}\frac{1-q_i}{1-q_i/2}
                             \le4\exp(-\theta |F|/2).
$$
所有基在减半试验下概率之和至多一，故 $\mathbb E e^{\theta |F|/2}\le4$。

<a id="scan"></a>

## 3　从末端向回读真实上支撑

固定基和 (3)，先除去 $F$。在 $(0,r)$ 内仍能提供约束的自由段，遇到开部时是完整弦，因为端点竖切不能早于 $r$。从最后一张上支撑沿实际上沿向左走。沿当前直线将从上方穿到它下方的候选按遇到的先后排列，依次读至首个在场者，或遇到常驻变化就停止该轮，再沿新支撑重复。下约束在开区间里不截上沿，前方各段的身份未读时仍按条件独立观察。若同一标签再遇，沿用先前结果。一个位置上每轮读到的**新失败数** $X$，给定已读历史，有
$$
                    \Pr(X\ge j\mid{\rm 历史})\le(1-\theta)^j.
$$

现取一个普通折点 $x$。从起点上方出发的 $D(x)$ 成员若不在 $F$，其支撑在 $r$ 处严格高于上沿，在 $x$ 处严格低于上沿。这里该段确在所需穿入位置存在。沿 $[0,r]$ 的多边形截条没有自由端，段的支撑穿过开弦，故在该截条中就是一个完整直线约束。从右回查时，第一次穿入上沿是在前 $k(x)$ 轮之内的一次新失败。若该段在起点较低而在 $x$ 高于上沿，实际相交意味着加入时下约束已在 $x$ 处封口或此前被竖切挡住，必属 $F$。因此
$$
                  |D(x)|\le |F|+\sum_{j\le k(x)}X_j.            \tag{4}
$$
读完后补零。即便有未入 $F$ 的竖切在 $r$ 以后改变完整线段，(4) 也只使用截条内的部分。

条件几何尾给 $\mathbb E(e^{\theta X_j/4}\mid{\rm 历史})\le 2$，例如以 $e^{\theta/4}-1\le\theta/2$ 求和。逐轮迭代再对 $k\ge1$ 求和，得
$$
 \Pr\left\{\sup_{k\ge1}
       \left(\theta\sum_{j\le k}X_j-8k\right)>z\ \middle|\ (3)\right\}
                \le e^{-z/4}\sum_{k\ge1}(2e^{-2})^k .
$$
与 $|F|$ 的估计合并，得 (1)。两张图各用一次 (1)，从短尾的图到另一张只需一次 739 的差集上确界，用凸性合并指数矩，得 (2)。$\square$

本篇用固定张数的图换取不随 $k$ 增大的余项。若有 $b$ 张，按 (1) 的尾估计用并集界，(2) 右侧可再加 $O(\log(2+b))$。这个附加量不依赖彼此是否独立。

<a id="english"></a>

## English proof

In one fixed chart of 739 start at coordinate zero. Write $U$ for the observed upper chain and $P_x=(x,U(x))$. Let $r$ be the right endpoint of its projection, possibly truncated by a prescribed vertical line. At an ordinary upper switch $0<x<r$ let $D(x)$ count the unobserved segments transversally crossing the open chord $P_0P_x$ in their relative interiors. Write $k(x)$ for the number of positive-length upper pieces remaining to the right. With independent observation rates at least $\theta>0$, (1) holds with an absolute constant, taking an empty supremum as zero. For two fixed charts sharing observations, (2) holds simultaneously at all common switches, with the smaller of the two tail lengths and a single additive remainder of bounded exponential moment.

**Proof.** The rightmost upper point is certified by the last upper support and either a vertical cut or the last lower support. The two local half-planes already force the endpoint, including when both constraints arise from one label. Include any permanent constraints for free. Use ordinary general position and a fixed convention for forced incidences. Removing all other observations preserves the point and the two supports. In the segment model no earlier cut can have come from a retained label.

For each possible basis let $B$ consist of its at most two random labels. Compute the candidate point with only the basis and permanent constraints. Write $F$ for other labels whose individual addition deletes it. The event that this is the observed basis is precisely (3). In the absence of an earlier vertical cut all the relevant tests are independent half-plane conditions at the point. The basis events partition the outcomes. Given one event, labels outside $B\cup F$ are still independent with their original rates. Halving all rates and comparing the probabilities of each basis event gives the ratio bound in Section 2. Summing the halved probabilities yields $\mathbb E e^{\theta |F|/2}\le4$.

Condition on the basis. A free segment giving a constraint in the open strip up to $r$ supplies a full chord there, since any earlier cut through the polygon would have removed the endpoint. Start with the known last upper support and walk backwards. On each current line inspect potential descents in order of encounter up to the first present one or a permanent switch. Lower constraints cannot end the upper chain inside this interval. Reuse all previous observations. The number $X_j$ of new failures in round $j$ has conditional tail at most $(1-\theta)^a$ at integer threshold $a$. Pad by zeros after reaching the start.

A crossing label outside $F$ starting above the chain lies strictly above it at $r$ and below it at $x$. It enters the upper chain on this reverse scan within the first $k(x)$ pieces. The supporting line crosses the chord and has no free endpoint in the open strip, so this is an actual encounter. Its first descent is a new failure or was already counted earlier. A label starting below and ending above the chain at $x$ forces the cell to end before reaching $r$, hence belongs to $F$. This proves (4).

The conditional bound $\mathbb E(\exp(\theta X_j/4)\mid\text{past})\le 2$ gives an exponentially bounded supremum of $\theta\sum_{j\le k}X_j-8k$ by summing the displayed geometric series in Section 3. Combine with the bound on $F$. In two charts transfer from the shorter suffix by the maximum directed difference of 739. For $b$ fixed charts a union bound adds only $O(\log(2+b))$ to the estimate. No independence across charts is required. $\square$
