# 1667　平面凸集弱网的上界省去一个固定正幂的对数

2026-12-26 UTC · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [方向与平移](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#main) · [保留密度](1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#main) · [排除有序表](1666_a_logarithmic_gap_for_ordered_concave_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>
## 1　结论

给 $R\ge2$，令 $f_2(R)$ 为有限支撑平面概率测度下，刺中每个质量至少 $1/R$ 的凸集所需的最少点数的上确界。刺点可以选在支撑集外。

**定理。** 存在绝对常数 $\delta>0$，使
$$
                          f_2(R)=O(R^{3/2}\log^{1-\delta}(2R)).     \tag{1}
$$
此处没有显式优化 $\delta$。相对于 [1651](1651_a_log_star_loss_for_planar_weak_nets.md#main)，改进发生在第一个对数的幂。与 [平面下界](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) 之间仍有 $R$ 的幂次差距。

## 2　一根条带内的覆盖

先考虑一般位置、横坐标互异的 $n$ 个等权点，$k=\lceil n/R\rceil$，只需刺中所有 $k$ 点凸包。写 $m=\sqrt R,\ L=\log(2m),\ T=\lceil\log_2(2R)\rceil$，取
$$
                       u=m/L^\gamma,\quad W=m^3/L^\gamma .
$$
常数 $0<\gamma<1$ 将由下述反证固定。可先作等倍复制和小扰动，取 $k$ 任意大，见第四节。

一根条带归一到 $0\le x\le1$，分成 $s$ 个有序竖条，边界避开输入点。考虑每个包含一条贯穿基线的候选凸包 $Q$，指定至少 $\beta_0 k$ 个上方标号，均在 $0<x\le1/2$，每个竖条内至多 $k/(CT)$ 个。$\beta_0>0$ 固定。要求凸包内每个闭三角形所含输入点少于 $\eta k/u$。

用 [1434 引理 5](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english)，在左半条带的全部标号上，以 $\lceil\beta_0 k/4\rceil$ 为阈值，花 $O_{\beta_0}(R^{5/4})$ 点。遗漏凸包各可保留至少 $\beta_0 k/2$ 个指定标号，分布在至多 $O_{\beta_0}(T)$ 个二进横档。把每档 $[X,2X)$ 等分为 $2^{18}$ 段，按半开规则唯一归属，调用几何引理时取闭包。每个凸包所保留的起点集 $S_Q$ 至多用 $A T$ 个这样的短区间，$A$ 只依赖 $\beta_0$。短区间 $I$ 向两侧各延长 $100$ 倍自身长度，所得 $I^+$ 在条带内，且任一 $p\in I$ 至任一延长后横坐标的横距至多 $101 X/2^{18}<x_p/1000$。

用 [1663](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#main)，取 $t=\lfloor\beta_0 k/4\rfloor$。每个标号在其凸包中向下平移自身基线高度 $h_Q(p)$ 的一半。其方向区间中心为基线斜率 $s_Q$，半径为 $1000h_Q(p)/x_p$。固定 $\eta>0$ 充分小，由 [1664](1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#main) 取 $\beta=\beta_0/5$ 所需。存在固定 $\gamma>0$，使充分大的 $R$ 下 1663 的第二种情形不可能发生。否则依次取 $\gamma\downarrow0$ 及趋于无穷的反例参数。这时 $n\le m^2k,\ u=mL^{o(1)},\ W=m^3L^{o(1)}$，1664 给出的表违反 [1666](1666_a_logarithmic_gap_for_ordered_concave_incidence_tables.md#main)。

故有 $O(W\log(2W))$ 个刺点和总权至多 $tW$ 的方向记录。每个仍遗漏的凸包按 1663 式 (1) 可在每个起点选至多一单位的兼容记录权，合计至少 $t/2$。在同一个短区间内至少有
$$
                            q=t/(2AT)
$$
的选择权。每个竖条贡献至多 $k/(CT)$，可取 $C$ 充分大使之至多 $q/(4D_0)$，$D_0=7000^2$。过所选起点按兼容方向作直线，由上述横距不等式，在 $I^+$ 上不低于相应基线。对每个短区间，把其全部原记录和原来的竖条划分限制到这里，按 [1434 引理 2b](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) 落点。每个记录只付一次，总费为
$$
       O\left(D(s)^2 tW/q\right)=O_{\beta_0}\left(D(s)^2 WT\right),
   \quad D(s)^2=\log_2(2s)\log_2\log_2(4s).                        \tag{2}
$$
这里只需原参数树估计；用 1651 也可。左右反射和上下反射仅付常数倍。

## 3　递推

沿 [1434 §7](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english)，取充分大的常数 $B$，作 $B$ 根等量条带，各有 $s=2^{\lceil\log_2(MT^3)\rceil}$ 个等量竖条。若一个条带内有至少 $k/100$ 个所选标号，或一个竖条内有至少 $k/(CT)$ 个，分别在相应局部递推。对其余凸包，将其所选标号按横序排列，中间一半内有一个条带容纳至少 $k/(3B)$ 个。条带两侧各有一个所选外点，二点连线给出基线。上下和左右分别取多的一侧，反射后有第二节条件，$\beta_0=1/(12B)$。用有界 VC 维三角形强网，$O_\eta(RuT)$ 个刺点保证余下凸包符合三角形条件。

取定 $B$ 后依次定 $\beta_0,A,\eta,\gamma,C$，再取大常数 $M$。对固定 $M$，$D(s)^2=L^{o(1)}$。由第二节，非递推费用为
$$
       O(R^{5/4}+RuT+W\log(2W)+D(s)^2WT)
                     =O(R^{3/2}T^{1-\gamma/2}).
$$
取整后有 $B$ 个参数 $200R/B$ 的调用及 $Bs$ 个参数 $2CTR/(Bs)$ 的调用。两项相对于 $R^{3/2}T^{1-\gamma/2}$ 的系数分别至多 $200^{3/2}/\sqrt B$ 和 $(2C)^{3/2}/\sqrt{BM}$，可依次取至小于 $1/4$。大参数时每项至少减半，有限初段用 [1434 §3](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) 的二次界。取 $\delta=\gamma/2$。

## 4　退化输入及一般权重

对固定 $R$，先将各原标号等倍复制至足够多，再作一般位置扰动。每个原重选择的所有副本的凸包仍对应重选择。有限个原凸包中每个空交子族在小扰动下仍无公共点，由紧性同时取定扰动。因此每个新刺点可移回它所刺中的对应原凸包的公共交。对一般有限支撑概率，在全变差距离 $1/(2R)$ 内取有理近似并在参数 $2R$ 使用等权结论，即得 (1)。$\square$

<a id="english"></a>
# Saving a fixed power of the logarithm in planar convex weak nets

**Theorem.** For some absolute $\delta>0$, every finitely supported planar probability measure has a weak $1/R$-net for all convex sets of size $O(R^{3/2}\log^{1-\delta}(2R))$, $R\ge2$. This improves the first logarithm in [Note 1651](1651_a_log_star_loss_for_planar_weak_nets.md#english). The polynomial gap to the [lower bound](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#english) remains.

**One slab.** Start with $n$ equal labels in general position with distinct abscissae, $k=\lceil n/R\rceil$ arbitrarily large. Write $m=\sqrt R$, $L=\log(2m)$, $T=\lceil\log_2(2R)\rceil$, $u=m/L^\gamma$ and $W=m^3/L^\gamma$. Normalize a slab to $[0,1]$, with $s$ ordered strips whose boundaries avoid labels. Each candidate hull contains a baseline throughout the slab, and has at least $\beta_0k$ selected labels strictly above it at $0<x\le1/2$, at most $k/(CT)$ in any strip. Suppose each closed triangle inside the hull contains fewer than $\eta k/u$ input labels.

Use [Lemma 5 of Note 1434](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) on the labels in the left half with threshold $\lceil\beta_0 k/4\rceil$. This costs $O_{\beta_0}(R^{5/4})$ and allows at least $\beta_0 k/2$ selected labels on each missed hull in $O_{\beta_0}(T)$ dyadic bins. Split each bin $[X,2X)$ into $2^{18}$ equal intervals. Use unique assignments and closed intervals for the geometric step. Each hull's retained list $S_Q$ uses at most $AT$ intervals, $A$ depending only on $\beta_0$. Extending such an interval by 100 lengths at each end gives $I^+$ inside the slab, with every extended abscissa within $101X/2^{18}<x_p/1000$ of any start $p$ in the interval.

In [Note 1663](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#english) take $t=\lfloor\beta_0 k/4\rfloor$, downward shifts by half the height $h_Q(p)$, and intervals about the baseline slope of radius $1000h_Q(p)/x_p$. Choose $\eta>0$ as in [Note 1664](1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#english) with $\beta=\beta_0/5$. There is a fixed $0<\gamma<1$ for which the second alternative is impossible for all sufficiently large $R$. Otherwise take $\gamma\downarrow0$ with counterexamples tending to infinity. Then $n\le m^2k$, $u=mL^{o(1)}$, $W=m^3L^{o(1)}$, and the resulting ordered tables contradict [Note 1666](1666_a_logarithmic_gap_for_ordered_concave_incidence_tables.md#english).

We therefore have $O(W\log(2W))$ piercing points and records of total weight at most $tW$. On every remaining hull select compatible weights of total at least $t/2$ with at most one per start. Some short interval contributes at least $q=t/(2AT)$. With $C$ sufficiently large the strip cap gives at most $q/(4D_0)$ per strip, $D_0=7000^2$. The compatible lines dominate the baseline over $I^+$ by the horizontal distance bound. Apply Lemma 2b of Note 1434 separately to the original records of each interval. Each record pays once, giving $O_{\beta_0}(D(s)^2WT)$ as in (2), where $D(s)^2=\log_2(2s)\log_2\log_2(4s)$.

**Recurrence.** As in Section 7 of Note 1434 use $B$ balanced slabs with $s=2^{\lceil\log_2(MT^3)\rceil}$ balanced strips in each. Recurse on $k/100$ selected labels in one slab or $k/(CT)$ in one strip. Otherwise some slab contains at least $k/(3B)$ of the middle half in horizontal order, with selected exterior endpoints on both sides. Their joining line gives the baseline. Using both reflections gives the preceding setup with $\beta_0=1/(12B)$. A strong triangle net at cost $O_\eta(RuT)$ gives the triangle condition.

Choose $B$ large, then $\beta_0,A,\eta,\gamma,C$, then $M$ large. Since $D(s)^2=L^{o(1)}$ the nonrecursive cost is
$$
          O(R^{5/4}+RuT+W\log(2W)+D(s)^2WT)
                               =O(R^{3/2}T^{1-\gamma/2}).
$$
Allowing rounding, the $B$ calls at $200R/B$ and the $Bs$ calls at $2CTR/(Bs)$ have relative coefficients at most $200^{3/2}/\sqrt B$ and $(2C)^{3/2}/\sqrt{BM}$, respectively. Both can be made less than a quarter. Parameters at least halve for large $R$. Start the induction with the elementary quadratic bound from Note 1434. This gives $\delta=\gamma/2$.

Replicate labels equally before perturbation. All copies of an original heavy choice again give a heavy choice. Each empty intersection among the finitely many original hulls remains empty for all sufficiently small perturbations by compactness. Hence each piercing point can be replaced by a point common to the corresponding original hulls. Approximate general finite weights by rationals within total variation $1/(2R)$ and use the equal-weight result at $2R$. $\square$
