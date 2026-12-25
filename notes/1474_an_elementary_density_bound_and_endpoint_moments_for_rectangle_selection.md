# 1474　矩形选择的初等密度证明与两端局部覆盖权的矩估计

2026-12-25 UTC · 手册第 2 问 · [逐割线匹配](1473_a_local_matching_bound_on_each_vertical_cut_by_two_adjacent_sorts.md#main) · [单端熵](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#main) · [English proof](#english)

<a id="main"></a>

## 1　用匹配替换几何图中两两相交的线段

给平面两份有限概率表 $\mu,\nu$。取 $p\le z$ 的点对，闭矩形为 $[p,z]_\Box$。点对权 $0\le w_{pz}\le\mu_p\nu_z$，总权 $\alpha>0$。记最大覆盖权为 $D$，全篇取二进对数。

**定理 1。**
$$
                          D\ge\frac{2^{-20}\alpha^2}{\log(2/\alpha)}.
$$

令 $k=\lceil16\log(2/\alpha)\rceil$，$N=\lceil8k/\alpha\rceil$。每端独立有放回抽 $N$ 个标号。给定样本后，在每对副本之间独立地以概率 $w_{pz}/(\mu_p\nu_z)$ 取边。以 $Z$ 计有公共矩形交点的 $k$ 边匹配。每个匹配删除至多一边即可消去它们。由[两次排序的定理](1473_a_local_matching_bound_on_each_vertical_cut_by_two_adjacent_sorts.md#main)，剩余边数至多 $4N(k-1)$。重复坐标按起点在先的次序破同，破同后有公共点则原来的闭矩形也有。于是
$$
                       \mathbb E Z\ge\alpha N^2-4N(k-1)>1 .
$$

与[原来的两边编码](1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md#english)一样，给定左边最靠右的边、底边最高的边，便知一个公共点。若两边相同，补记另一条边。两条标号不交的边同时存在的概率为 $\alpha^2$。给定它们的抽样结果后，其余 $k-2$ 条边用的副本全部独立。因此
$$
            \mathbb E Z\le(\alpha N^2)^2
                     \left(\frac{\mathrm e D N^2}{k-2}\right)^{k-2}.
$$
若 $D\le\alpha^2/(2^{15}k)$，则括号小于 $1/32$，前因子的对数不超过 $13+4\log k+2\log(1/\alpha)<5(k-2)$，矛盾。故定理成立。任意朝向时保留至少四分之一的一个朝向并作反射即可，仅换常数。

## 2　两端不同的局部覆盖权

给起点和终点分别标正数 $a_p,b_z$。假设每个有公共点的非空选边子族 $\mathcal F$ 都满足
$$
            w(\mathcal F)\le \max_{pz\in\mathcal F} a_p,\qquad
            w(\mathcal F)\le \max_{pz\in\mathcal F} b_z .             \tag{1}
$$
只考虑有正权的边。可取 $a_p$ 为过 $p$ 的向上竖射线上最大的覆盖权，$b_z$ 为过 $z$ 的向下竖射线上最大的覆盖权。把公共点的横坐标分别移到最靠右的左边和最靠左的右边即证。也可取起点向右、终点向左的水平射线。

**定理 2。** 对 $0<\theta<1$，
$$
      \alpha^2\le C\log(4/\alpha)
        \left(\frac1\theta+\frac1{1-\theta}\right)
          \left(\sum_p\mu_p a_p^\theta\right)
          \left(\sum_z\nu_z b_z^{1-\theta}\right).                 \tag{2}
$$
特别地 $\theta=1/2$ 时只用两端各自的平均平方根。

对 $a_p\le b_z$ 的边按 $t/2<a_p\le t$ 分组，$t$ 遍历二的整数次幂。组内终点取 $b_z\ge t/2$，两端质量为 $m_t,n_t$。另一朝向 $b_z<a_p$ 对称处理，终点按同样的半开区间分组。为使两边合计损失至多 $\alpha/2$，两种分组分别使用门槛 $\alpha m_t n_t/4$。起点分组的一边由 (1) 和定理 1 归一化后，每组权重至多
$$
                 C\sqrt{t m_t n_t\log(8/\alpha)}.
$$
求和时，$\sum t^\theta m_t\le 2^\theta\sum_p\mu_p a_p^\theta$。终点一侧是尾和，交换次序后用等比级数，
$$
            \sum_t t^{1-\theta} n_t
                 \le \frac{C}{1-\theta}\sum_z \nu_z b_z^{1-\theta}.
$$
柯西不等式合并两项。反向分组只需把 $1-\theta$ 换成 $\theta$，得到 (2)。

在[同一等值档的增量估计](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#main)中，档宽 $u$、终点增量 $d(z)$ 给出 $b_z=u+2d(z)$，起点可暂取统一上界。由 (2) 直接令 $\theta$ 趋零会使系数发散。因此普遍的单端一阶矩控制仍未由此得出。

<a id="english"></a>

# An elementary density bound and endpoint moments for rectangle selection

**Abstract.** A sorting argument for comparable pairs gives a direct proof of the density inequality for axis-parallel rectangles. In a further estimate one can replace the global maximum depth by a product of moments of local depths at the two ends. In particular the means of the square roots suffice.

## 1. A density bound by sampling matchings

Let $\mu,\nu$ be finite planar probabilities. Give comparable pairs $p\le z$ weights $0\le w_{pz}\le\mu_p\nu_z$ of total $\alpha>0$. Write $D$ for the maximum depth of the closed rectangles $[p,z]_\Box$, counting weights. Logarithms are binary.

**Theorem 1.** We have
$$
                         D\ge\frac{2^{-20}\alpha^2}{\log(2/\alpha)} .
$$

*Proof.* Use $k=\lceil16\log(2/\alpha)\rceil$ and $N=\lceil8k/\alpha\rceil$. Sample $N$ independent labels from each probability, independently between lists. For each pair of sampled copies include its edge with probability $w_{pz}/(\mu_p\nu_z)$, independently given all sampled labels. Samples have positive endpoint mass almost surely.

Let $Z$ count matchings of size $k$ whose rectangles have a common point. Deleting at most one edge per matching removes them all. By the [bound from two adjacent sorts](1473_a_local_matching_bound_on_each_vertical_cut_by_two_adjacent_sorts.md#english), there are at most $4N(k-1)$ surviving edges. Ties are harmless since any common point in the refined orders gives one for the closed rectangles before refinement. Consequently
$$
                         \mathbb E Z\ge \alpha N^2-4N(k-1)>1 .
$$

Use the [two-edge encoding](1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md#english). Designate one edge with maximal left side and one with maximal bottom side. If they agree designate another edge as well. These two edges determine a common point by the two coordinate maxima. There are at most $N^4$ choices for them, and for disjoint sample indices both are present with probability $\alpha^2$. Conditional on their samples and inclusion, for each choice of the remaining $k-2$ disjoint index pairs, the corresponding edges are independent and each is present and covers that point with probability at most $D$. Thus
$$
          \mathbb E Z\le(\alpha N^2)^2
                   \frac{(DN^2)^{k-2}}{(k-2)!}
            \le(\alpha N^2)^2
                   \left(\frac{\mathrm e D N^2}{k-2}\right)^{k-2}.
$$
If $D\le\alpha^2/(2^{15}k)$, the parenthesis is less than $1/32$, since $N\le9k/\alpha$ and $k\ge16$. Also $2\log(\alpha N^2)\le13+4\log k+2\log(1/\alpha)<5(k-2)$. This gives a contradiction. The claimed constant follows from $k\le17\log(2/\alpha)$. $\square$

For arbitrary orientations retain one with at least a quarter of the total weight and reflect axes. This changes only the absolute constant. In particular the density input for the [one-sided entropy argument](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#english) follows without a theorem on pairwise crossing segments.

## 2. Local depth controls

Assign positive numbers $a_p,b_z$ to sources and targets incident to positive pairs. Suppose that every nonempty subfamily $\mathcal F$ of positive pairs with a common point satisfies
$$
             w(\mathcal F)\le\max_{pz\in\mathcal F}a_p,\qquad
             w(\mathcal F)\le\max_{pz\in\mathcal F}b_z .             \tag{1}
$$
For example let $a_p$ be maximum depth on the upward vertical ray at $p$ and $b_z$ maximum depth on the downward vertical ray at $z$. Move the common point horizontally to the greatest left side and to the least right side, respectively. The horizontal rays pointing right at $p$ and left at $z$ work as well. On isolated labels take the controls to be zero.

**Theorem 2.** For every $0<\theta<1$ and an absolute $C$,
$$
 \alpha^2\le C\log(4/\alpha)
       \left(\frac1\theta+\frac1{1-\theta}\right)
       \left(\sum_p\mu_p a_p^\theta\right)
       \left(\sum_z\nu_z b_z^{1-\theta}\right).                    \tag{2}
$$

*Proof.* First take pairs with $a_p\le b_z$ and group by $t/2<a_p\le t$ over dyadic powers $t$. Let $m_t$ be source mass in this band and $n_t$ target mass with $b_z\ge t/2$. Discard groups with weight at most $\alpha m_t n_t/4$. They cost at most $\alpha/4$. For the others the normalized density exceeds $\alpha/4$ and the unnormalized depth is at most $t$ by (1). By Theorem 1 the weight of each is at most
$$
                       C\sqrt{t m_t n_t\log(8/\alpha)} .
$$
The bands give $\sum_t t^\theta m_t\le 2^\theta\sum_p\mu_p a_p^\theta$. Interchanging summations for the upper tails gives
$$
             \sum_t t^{1-\theta}n_t\le
               \frac{C}{1-\theta}\sum_z\nu_z b_z^{1-\theta}.
$$
Apply Cauchy–Schwarz to sum the group bounds. With $b_z<a_p$ group by the target bands instead. The discarded mass is again at most $\alpha/4$ and the geometric series now costs $C/\theta$. Combining the two bounds proves (2). $\square$

At $\theta=1/2$ the product in (2) uses just the two mean square roots. In a band of width $u$ for the [vertical maximum estimate](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#english), with target increments $d(z)$, one may use $b_z=u+2d(z)$ and the global maximum for $a_p$. The coefficient in (2) is unbounded as $\theta$ tends to zero. The single first moment at the target end remains a separate question.
