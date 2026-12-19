# 887　从每圈再去掉一组，按接近线性的权计全部损失

2026-12-19 · [English proof](#english) · [固定代表](886_keep_one_heaviest_strip_per_bank_and_bound_the_truncated_loss.md#sum) · [同圈直走](585_one_bridge_graph_with_a_summable_tail_for_the_full_cycle_rank.md#cycle) · [路径费用的区别](875_ordered_obstacles_and_the_path_cost_of_opening_a_rectangle.md#lower)

<a id="main"></a>

## 1　每一个停止只需登记一次

用 886 的画法。在每个连线端点，如果同一观察边在同一交段点还给另一岸的一条连线，将两者配对。按同岸接点互异，配对唯一。要求配对处沿观察边的投影直通。对 885 第 2 节的上端确实如此，因为两张面分别取较低一侧，在交线两边，观察边投影横过这条线。下端同理。记未配对连线端数为 $M_0$。

在每岸保留最重组之后，从每个纯圈删去一个最小组，平局任选。包括两条平行边构成的圈。全部删去的组集合记为 $F$，包括 886 的 $F_0$。留下的是若干路径和孤点。

**定理 1。** 对所有整数 $t\ge1$，$H=2+t+b$，有
$$
    \mathbb E\left[\sum_{g\in F}\min(z_g,t)\ \middle|\ L,R\right]
       \le C_{\theta_0}\left((1+b)u^2\mathcal A(H)+m_R/H^2\right)
                      +\mathbb E[M_0\mid L,R].                   \tag{1}
$$

**证明。** 仍用 886 第 4 节的深度和好代表。含无代表组的圈所删最小组的大小之和至多 $E$。其余圈若在某岸上还接有另一个有代表的组，即 $r_a\ge2$，就各付 $t$。这些圈点不交，故合计至多 $t\sum_a(r_a-1)_+$。

对剩下的圈，给欲删的组指定一个出发方向。由组内各连线沿该方向走，在配对处直通。只要下一连线的组有代表，就必须还在该圈内，因为到达处另一岸上只有圈内那一个组有代表。这里检测的是所在组有无代表，所走的连线本身可以是坏的。

每步在同一原边竖平面内，其投影沿一条直线严格前进。不能再遇已经横穿的真交线，故必在未配对端或无代表组的一条连线入口处停下。每个终止入射至多用一次。若有两路共用，倒走时配对唯一，只能来自同一个圈，且会再次经过指定出发组所用的同一真交线。所有出发连线因此合计至多 $M_0+2E$。加上 886 式 (4) 即得 (1)。$\square$

<a id="weight"></a>

## 2　不能直接在每个碎段上截断

设 $b$ 有固定上界。$\mathcal A$ 如 879。对每个 $\xi>0$ 有
$$
 \boxed{\displaystyle
 \mathbb E\left[\sum_{g\in F}
       \frac{z_g}{\mathcal A(z_g)^{1+\xi}}\ \middle|\ L,R\right]
       \le C_{\xi,b,\theta_0}
          \big(u^2+m_R+\mathbb E[M_0\mid L,R]\big).}             \tag{2}
$$
特别地，分子也可直接换成 $z_g^\delta$ 并去掉分母，$0\le\delta<1$。

**证明。** 按 $2^j\le\mathcal A(z_g)<2^{j+1}$ 分档，$j\ge0$。一组在一条岸上用不同接点，同一观察边只能提供一次横穿，故 $z_g\le3u$。在有可能用到的各档，取档内不超过 $3u+1$ 的最大整数为 (1) 的 $t$。于是 (1) 估计整档未截断的分子，$\mathcal A(2+t+b)=O_b(2^j)$。除以 $2^{j(1+\xi)}$ 后可求和。次幂推论用 $\mathcal A(z)=O(1+\log(2+z))$。$\square$

例如给每个删去的组取若干**不交连线子表**，长度为 $a_{g,j}$，可略去一些连线。只要在所计子表上
$$
          \log^4(1+a_{g,j})
                     \le C a_{g,j}/\mathcal A(z_g)^{1+\xi},      \tag{3}
$$
这些子表的对数四次方之和也由 (2) 支付。若以有界重数使用子表，结论只差同一倍数。条件 (3) 允许每组出现很多子表。例如固定 $0<\xi<\xi'$，当 $a_{g,j}\ge\mathcal A(z_g)^{1+\xi'}$ 时即有 (3)，因为 $\log^4(1+x)/x=O_\delta(x^{-1+\delta})$，取 $(1+\xi')(1-\delta)\ge1+\xi$ 即可。

(2) 没有直接得到删去组的未加权总长度为线性。也不能把真实交段图上的路径分解直接当成原长列的森林分解。

<a id="english"></a>

## English proof

At a connector endpoint pair the continuation at the same point on the other bank with the same observing edge, if present. It is unique and the projections continue straight, since for upper roofs the two faces are used on the sides where they are locally lower. Reverse for lower roofs. Let $M_0$ count unpaired ends. After 886, remove one smallest group per remaining cycle, including a cycle of two parallel edges. Write $F$ for all removed groups. What remains consists of paths and isolated vertices. For $H=2+t+b$,
$$
        \mathbb E\left[\sum_{g\in F}\min(z_g,t)\ \middle|\ L,R\right]
        \le C_{\theta_0}\left((1+b)u^2\mathcal A(H)+m_R/H^2\right)
                                           +\mathbb E[M_0\mid L,R].
$$
Use the representatives and depth of 886. On cycles containing an unrepresented group the total of removed minima is at most $E$, the number of bad connectors. On other cycles with an extra represented group at some bank, charge $t$ per cycle to $t\sum_a(r_a-1)_+$ since these cycles are vertex-disjoint.

On each remaining cycle orient the chosen group and follow all its connectors in that direction through the prescribed pairings. If the next group has a representative it must be on the cycle, by uniqueness at the other bank. The traversed connector itself need not be good. Each path progresses strictly along the same projected line. It cannot cross the same true intersection line again, so it must stop at an unpaired end or an entrance to an unrepresented group. A common terminal incidence would force two starts on the same cycle by unique reversal and a second meeting with the same starting bank line. Hence the total number of these starts is at most $M_0+2E$. Combine with 886 (4).

For bounded $b$ and any $\xi>0$ it follows that
$$
       \mathbb E\left[\sum_{g\in F}
                 z_g/\mathcal A(z_g)^{1+\xi}\ \middle|\ L,R\right]
          \le C_{\xi,b,\theta_0}(u^2+m_R+\mathbb E[M_0\mid L,R]).
$$
Group by $2^j\le\mathcal A(z_g)<2^{j+1}$. One observing edge can cross a given bank line only once, hence $z_g\le3u$. For each possible bin use the largest integer $t$ in the bin up to $3u+1$. The truncated bound pays the full numerator in this bin with $\mathcal A(2+t+b)=O_b(2^j)$. Division by $2^{j(1+\xi)}$ makes the sum converge. This also pays any power $z_g^\delta$ with $0\le\delta<1$.

Consequently sublists of lengths $a_{g,j}$ with bounded multiplicity inside each removed group have summable fourth logarithmic costs when $\log^4(1+a_{g,j})\le C a_{g,j}/\mathcal A(z_g)^{1+\xi}$. For example it suffices that $a_{g,j}\ge\mathcal A(z_g)^{1+\xi'}$ with fixed $\xi'>\xi$, by the fixed positive power bound for a logarithm. The estimate does not pay the full unweighted length, nor does a path on true pair intervals imply a forest on the original columns.
