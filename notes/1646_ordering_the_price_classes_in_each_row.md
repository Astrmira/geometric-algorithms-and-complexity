# 1646　逐行排列价格档，给双探针问题降参

2026-12-26 UTC · 手册第 2 问 · [两个极值函数](1644_entropy_with_a_floor_from_a_bounded_price_range.md#main) · [双向网格](1645_opposite_grids_and_the_product_of_depth_and_coordinate_cost.md#main) · [水平探针](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md#main) · [English proof](#english)

<a id="main"></a>
## 1　定理

沿用[笔记 1644](1644_entropy_with_a_floor_from_a_bounded_price_range.md#main) 的两个单调函数。对每个整数 $s\ge2$，
$$
              \boxed{\mathcal P(s)\lesssim\log(2s)\mathcal H(s).}    \tag{1}
$$
因此 $\mathcal P(s)\le C\log(2s)\mathcal P(\lceil c l_2(s)\rceil)$。这项递推对任意排列成立，尚有随参数增长的因子。

先用水平探针。起点与终点各有一列有限概率 $\mu,\nu$。边 $p\le z$ 的权重至多 $\mu_p\nu_z$，总重 $e>0$。设终点价格 $b_z>0$ 满足
$$
 S(x,y_z)\le b_z\quad(x\le x_z),\qquad
 {\max b_z\over\min b_z}\le2^M,\quad B=\sum_z\nu_z b_z,
$$
其中 $S$ 为边矩形的总深度，$M\ge2$ 是整数。写
$$
          L=\log(8/e)+M^{64},\qquad W=\lceil L/M\rceil .
$$
以下证明
$$
                  e^2\lesssim B L\log(2M)\mathcal H(M).              \tag{2}
$$

## 2　同时整理一行的两个次序

两轴都把相等坐标按起点在前拆开。在终点的两种排序上分别作累计质量分割，分成 $2^{MW}$ 个等质量块。若一个标号内部有来自两轴的分界，在它自己的质量区间上取两组分界的并，按小段拆成副本，在两序中都按段排列。入边按份拆分，价格不变。起点放在相邻的块内，保持块为区间。每个探针都可按原坐标折回，折回保留它所见的每一份边权，且仍在相应终点的水平左射线上。所以水平探针条件不变。

两轴由粗到细作 $M$ 次细化，每次细分为 $2^W$ 块，记为 $X_j,Y_h$。在任一轴的最细块中未分开的边合计至多 $2\cdot2^{-MW}\le e/4$。其余按横纵初次分离下标 $(j,h)$ 分层。

写 $r_{pz}=w_{pz}/\mu_p$，略去零质量。令
$$
        C_p=\sum_{z\le z'}r_{pz}r_{pz'},\qquad
        \sum_p\mu_p C_p\le\sum_z\nu_z S(z)\le B .                     \tag{3}
$$
求和可只用本步留下的边。第一处不等式把 $r_{pz}$ 放大到 $\nu_z$，仍要求 $p\le z$，故另一条边覆盖 $z$。

对每个起点，层按 $j$ 递增、同 $j$ 时 $h$ 递减排列。若前层 $j$ 较小，前层所有终点的横坐标都比后层的大。若 $j$ 相同，前层所有终点的纵坐标都比后层的小。两种情况下，另一坐标次序不符合
$$
       \text{前层横坐标较大，纵坐标较小}                              \tag{4}
$$
的配对都已计入 (3)。

每对层删去至多 $2\sqrt{C_p}$ 行权就能保证 (4)。例如横序已定时，删前层最高的 $\sqrt{C_p}$ 权，或整层若不足。尚有前层时，凡与剩余前层有冲突的后层终点，都与删去的这段前层冲突，故其权至多 $\sqrt{C_p}$。允许把边权切开。纵序已定时删前层最靠左的一段。逐对在剩余表上执行，总代价至多 $2M^4\sqrt B$。

于是每个起点的非空层同时满足 $j$ 不减、$h$ 不增。事实上若 $j<j'$ 而 $h<h'$，则前层终点的两个坐标都更大，违背 (4)。故每行至多 $2M-1$ 个非空层。

## 3　价格上跳和有界次数的起点复制

取 $Q=M^{16}$，从最小价格起按公比 $Q$ 作半开档，档号递增，至多 $M$ 档。逐行沿 (4) 的次序扫描。每层进入前，记 $i$ 为所有较早非空层中出现过的最小档号；没有较早层时取最高档号。档号 $\ell\le i+1$ 的项为普通项，$\ell>i+1$ 的为上跳项。

**上跳项。** 固定 $(j,h,i,\ell)$。每个有关起点在较早层选一个档号 $i$ 的终点 $v_p$。将本组的起点纵坐标升至 $y_{v_p}$。由 (4)，该纵坐标低于本组同一行的全部终点纵坐标，而 $x_{v_p}$ 大于它们的全部横坐标。若移动后一些矩形共含 $(x,y)$，取其中最高的 $y_{v_p}$。原来的这些矩形全部含 $(x,y_{v_p})$ 且 $x\le x_{v_p}$。因此本组移动后的深度至多 $b_{\ell,\min}/Q$，其中 $b_{\ell,\min}$ 是第 $\ell$ 档的价格下端。

令 $n_\ell$ 为该档的终点总质量，有 $b_{\ell,\min} n_\ell\le B$。至多 $M^4$ 个组，每组若权重至多 $e/M^8$ 就直接略去，合计至多 $e/16$。对其余各组，归一化后[矩形密度估计](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#main)中的对数至多 $\log(8M^8/e)=O(L)$，故组权的平方至多 $C BL/Q$。全部上跳项的代价至多
$$
                   e/16+C M^4\sqrt{BL/Q}\le e/16+C\sqrt{BL}.          \tag{5}
$$

**普通项。** 一行的一层最多有两档普通项不低于旧最小档号。所有低于旧最小值的不同档，按最小档的下降量付费，一行累计至多 $M$。所以同一行至多使用 $5M$ 个普通的 $(j,h,\ell)$。给每个这样的三元组复制一次起点概率，记第 $\ell$ 档各层的复制质量总计为 $a_\ell$。于是
$$
                             \sum_\ell a_\ell\le5M.                   \tag{6}
$$

对每个普通档单独使用[网格定理](1645_opposite_grids_and_the_product_of_depth_and_coordinate_cost.md#main)。保留同一档的整张终点列，起点只按刚才的规则复制。该档所有层的矩形总深度仍服从原来的水平探针条件，因为每条原边只保留在一个位置。将起点、终点质量分别按 $a_\ell,n_\ell$ 归一化，边权和价格同除以 $a_\ell n_\ell$。价格比至多 $M^{16}$，且 $W\ge M^{63}$。由该定理，普通项总权 $e_\ell$ 满足
$$
             e_\ell^2\lesssim W\log(2M)\mathcal H(M)\,
                            a_\ell\sum_{z\in\ell}\nu_z b_z .
$$
由 (6) 和柯西不等式，所有普通项合计至多 $C\sqrt{MW B\log(2M)\mathcal H(M)}$。再用 $MW\le2L$ 以及上述所有删去量，吸收 $e/4+e/16$，即得 (2)。

## 4　回到原价格

在 $\mathcal P(s)$ 的定义中固定 $u\le s$ 和一张总权 $\alpha$ 的表。[两对角象限论证](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md#english)可直接用于给定价格。具体地，行内可比对的总权至多 $2B$。若一行任一反向象限在两个坐标中位数处的权不到行权的四分之一，两同向闭象限就各有至少四分之一。这样的行合计至多 $4\sqrt{2B}$。故 $\alpha^2\le128B$，或其余行至少占一半。

在每个剩余行的两个反向象限中，从支配起点的所有终点选一枚最便宜的探针，允许没有入边。保留探针落在同一方向的行，至少占原权四分之一。必要时换轴，使探针在左上。将起点横坐标移到该行的横中位数，只取右下象限的边。保留权至少 $\alpha/16$。若某个水平左射线测试点被新矩形覆盖，它对应的终点在每个相关行的右下象限内。取这些行所选探针中最靠右的一枚，与测试终点取坐标最小值，落在所有相关原矩形内，价格和至多是测试终点价格的两倍。

这样得到水平估计 (2) 的输入，价格仅整体加倍，价格比不变。取 $M=u$，再用 $\mathcal H$ 的单调性，得到 (1)。证明没有把某一张表的两个探针最优值当作水平最优值。

<a id="english"></a>
# Ordering the price classes in each row

**Abstract.** After trimming comparable pairs, the occupied separation levels in each row are ordered. A large price increase exposes a cheap earlier probe. The remaining entries require only linearly many copies of each source in the number of coarse scales. This reduces the price parameter in the two-probe estimate.

## 1. Horizontal probes

For the two nondecreasing functions of [Note 1644](1644_entropy_with_a_floor_from_a_bounded_price_range.md#english) we prove
$$
                   \mathcal P(s)\lesssim\log(2s)\mathcal H(s).         \tag{7}
$$
Consequently $\mathcal P(s)\le C\log(2s)\mathcal P(\lceil c l_2(s)\rceil)$. The loss still depends on the parameter.

First take two probability lists with comparable pairs $p\le z$, product capacities, total weight $e>0$ and depth $S$. Suppose the positive prices have ratio at most $2^M$ for an integer $M\ge2$, with $S(x,y_z)\le b_z$ whenever $x\le x_z$. Put $B=\sum\nu_z b_z$, $L=\log(8/e)+M^{64}$ and $W=\lceil L/M\rceil$. We claim
$$
                    e^2\lesssim B L\log(2M)\mathcal H(M).             \tag{8}
$$

Split coordinate ties with sources first on each axis. Use $2^{MW}$ equal target-mass blocks on each axis. When a label is split on both axes, use the union of its two sets of internal breakpoints on its own mass interval. Put the resulting copies in piece order on both axes, splitting incoming weights proportionally and retaining prices. Extend the blocks to the sources in order. Collapsing the refinements preserves every covered edge portion and the test point remains on the original leftward ray. This proves the horizontal test for the refined lists.

Use $M$ refinements per axis, branching by $2^W$. Pairs still together on either axis at the last step cost at most $2\cdot 2^{-MW}\le e/4$. Group the others by their first separation levels $(j,h)$ in $X,Y$.

## 2. Ordering a row

Write $r_{pz}=w_{pz}/\mu_p$ on positive rows and $C_p=\sum_{z\le z'}r_{pz}r_{pz'}$. Then
$$
                     \sum_p\mu_p C_p\le\sum_z\nu_z S(z)\le B.
$$
Replace $r_{pz}$ by $\nu_z$ retaining $p\le z$, so the other edge covers $z$.

Order a row's layers by increasing $j$ and then decreasing $h$. For a pair of layers with different $j$ every earlier target is farther right. For equal $j$ every earlier target is lower. In either case violations of the other required comparison are comparable pairs.

Remove at most $2\sqrt{C_p}$ row weight per pair of layers to make the earlier group strictly farther right and lower. For example, if abscissae are already ordered, remove the highest $\sqrt{C_p}$ weight of the earlier layer, or all if smaller. Every later target conflicting with what remains conflicts with this entire removed weight. Thus such later targets have weight at most $\sqrt{C_p}$. Split weights if necessary. When ordinates are already ordered remove the leftmost portion of the earlier group. Apply this successively on the remaining table at total cost at most $2M^4\sqrt B$.

The occupied indices in each row now have nondecreasing $j$ and nonincreasing $h$, since a strict increase in both would force comparability. There are at most $2M-1$ occupied layers per row.

## 3. Price increases

Use consecutive half-open price classes of ratio $Q=M^{16}$ starting at the minimum price. Their indices increase with price and there are at most $M$ classes. In each row scan the ordered layers. On entry to a layer let $i$ be the smallest class index in previous layers, using the highest index if there is no previous layer. An entry of class $\ell$ is regular if $\ell\le i+1$.

For an irregular entry, group by $(j,h,i,\ell)$. On each contributing row choose a target $v_p$ of class $i$ in a previous layer. Raise the source ordinate to $y_{v_p}$. This ordinate is below every current target of the row, while $x_{v_p}$ exceeds all their abscissae. At any common point $(x,y)$ of the new rectangles take the highest raised ordinate $y_{v_p}$. The corresponding original rectangles all contain $(x,y_{v_p})$ and $x\le x_{v_p}$. Hence depth is at most $b_{\ell,\min}/Q$ with $b_{\ell,\min}$ the lower class boundary.

Class mass $n_\ell$ satisfies $b_{\ell,\min}n_\ell\le B$. Omit groups of weight at most $e/M^8$ at total cost at most $e/16$ since there are at most $M^4$ groups. In all other groups the logarithm after normalization in the [rectangle density estimate](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#english) is at most $\log(8M^8/e)=O(L)$. Thus the square of each group weight is at most $C BL/Q$. The total irregular weight is at most $e/16+C M^4\sqrt{BL/Q}\le e/16+C\sqrt{BL}$.

In a layer at most two regular classes are at least the previous minimum. Pay for all lower occupied classes by the decrease in that minimum, at most $M$ over a row. Each row therefore uses at most $5M$ regular triples $(j,h,\ell)$. Make one copy of its source mass per such triple. The total copy masses $a_\ell$ per class satisfy $\sum a_\ell\le5M$.

Apply the [grid theorem](1645_opposite_grids_and_the_product_of_depth_and_coordinate_cost.md#english) separately to each regular class. Keep its entire target list. The original horizontal test holds since each retained edge occurs just once. Normalize the source and target masses by $a_\ell,n_\ell$ and divide edge weights and prices by $a_\ell n_\ell$. The price ratio is at most $M^{16}$ and $W\ge M^{63}$. For regular weight $e_\ell$ we obtain
$$
                 e_\ell^2\lesssim W\log(2M)\mathcal H(M)
                                a_\ell\sum_{z\in\ell}\nu_z b_z .
$$
Cauchy gives a total at most $C\sqrt{MW B\log(2M)\mathcal H(M)}$. Use $MW\le2L$ and include the discarded terms, absorbing $e/4+e/16$. This proves (8).

## 4. The original prices

Take a table in the definition of $\mathcal P(s)$ with parameter $u\le s$ and total weight $\alpha$. The [opposite-quadrant argument](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md#english) applies to the given prices. The total comparable-pair mass within rows is at most $2B$. If either opposite quadrant at the two marginal medians has less than a quarter of row weight, both closed southwest and northeast quadrants have at least a quarter. Such rows cost at most $4\sqrt{2B}$. Thus either $\alpha^2\le128B$ or the other rows retain at least half the weight.

Among all targets dominating the row source in the two opposite quadrants, choose a cheapest probe, allowing unused targets. Keep the rows whose chosen probes have a common orientation, of weight at least $\alpha/4$. Exchange axes if necessary to put the probes northwest. Move each source to its horizontal median abscissa and retain only southeast edges. At least $\alpha/16$ remains. For a horizontal leftward test every contributing row contains the tested target in its southeast quadrant. The rightmost chosen probe of those rows forms with that target a meet inside all contributing original rectangles, at price sum at most twice the tested price.

This proves the hypotheses of (8) with $M=u$, preserving price ratios and doubling the mean price. Monotonicity of $\mathcal H$ proves (7). $\square$
