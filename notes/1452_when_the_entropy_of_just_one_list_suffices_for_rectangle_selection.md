# 1452　矩形选择中何时只需要一端的坐标熵

2026-12-24 UTC · 手册第 2 问 · [双端熵界](1451_a_coordinate_entropy_bound_for_rectangle_selection.md#main) · [批次问题](1432_summing_the_prefix_bounds_by_the_logarithmic_mass_drop_of_side_subtrees.md#classes) · [English proof](#english)

<a id="main"></a>

## 1　一个有方向的估计

沿用两份有限概率表 $\mu,\nu$，点对权不超过两端质量之积，总权 $\alpha$，闭矩形最大覆盖权 $D$。记 $P=\mu_x$，$H$ 为二进熵。所求的单端形式为
$$
                         D\ge c\alpha^2/(1+H(P)).                  \tag{1}
$$
以下给出两类允许 $\nu_x$ 具有任意大熵的情形，再给出可以逐段使用的推广。一般情形留待解决。只需证明 $p\le z$（两坐标都不大于）的情形，选取边权最多的方向后作轴反射即可。

给定质量不超过一的辅助测度 $\lambda$，写
$$
                b_p(\delta)=\nu\{z\ge p:\lambda([p,z]_\Box)<\delta\}.
$$
对 $0<\delta\le1$，把覆盖权对 $\lambda$ 积分得
$$
                 D\ge\delta\left(\alpha-\sum_p\mu_p b_p(\delta)\right).       \tag{2}
$$
若对每个 $\delta$ 可另选 $\lambda$ 使和式至多 $A\delta$，$A\ge1$，代入 $\delta=\alpha/(2A)$ 得 $D\ge\alpha^2/(4A)$。

## 2　乘积分布及其有界密度推广

假设 $\nu\le C Q\otimes S$，其中 $Q,S$ 为任意一维概率，$C\ge1$。取
$\lambda=(P+Q)\otimes S/2$。固定 $p=(i,a)$，记 $p_i=P\{i\}>0$。若 $z=(t,b)\ge p$ 被计入 $b_p(\delta)$，则
$$
                    S([a,b])<2\delta/(p_i+Q([i,t])) .
$$
任一 $u>0$ 下，满足 $b\ge a,\ S([a,b])<u$ 的 $b$ 的 $S$ 质量至多 $u$。故
$$
 b_p(\delta)\le 2C\delta\int_{t\ge i}\frac{dQ(t)}{p_i+Q([i,t])}
                \le 2C\delta \ln(1+1/p_i).
$$
最后一步用递减函数在各质量增量右端的值，原子无需拆开。有限表时也可先把 $Q,S$ 限在相应的有限坐标上，再把缺少的质量任意补回。对 $\mu$ 平均并用 (2) 得 (1)，其中 $c$ 为常数乘 $1/C$。

## 3　可排序的分布

把 $\nu$ 的点依某一次序放在单位区间上，各占本身质量。假设对任意 $p$ 和任意象限，其在该次序下的原像至多是 $B$ 个区间的并，$B\ge1$。则
$$
                              D\ge c\alpha^2/B                       \tag{3}
$$
甚至无须 $P$ 的熵。

在所选方向，把单位区间分成长度 $\delta$ 的连续整段及可能的一个尾段。在每个整段内取出现的两坐标各自的最小值，作为一点，放质量 $\delta$。只计有正长度的交。若一整段都落在 $z\ge p$ 的原像中，这一点在该段所有对应矩形里，故 $b_p(\delta)\le2B\delta$。每个原像区间仅可能在两端损失长度，尾段若遇到也属于末端损失。用 (2) 即可。特别地，两坐标分别单调时 $B=1$，增加和减少的组合全部允许。

## 4　只计算连续大块之间的熵

把横轴按顺序分成有限多个区间 $J$，边界避开坐标。记
$$
 m_J=\mu\{x\in J\},\quad n_J=\nu\{x\in J\},\qquad
                         H_J=H(\mu_x\mid x\in J).
$$
若 $m_J=0$ 则置 $H_J=0$。假设对每个 $m_Jn_J>0$ 的块，限制在块内并重新归一化的两表具有深度下界 $c_0\beta^2/A_J$，其中 $\beta$ 是任一选取的归一化边权，$c_0$ 是统一的绝对常数。可使用第 2 节的 $A_J=C_J(1+H_J)$ 或第 3 节的 $A_J=B_J$。则
$$
 D\ \ge\
 \frac{c\alpha^2}
 {1+H((m_J)_J)+H((n_J)_J)
              +\big(\sum_{J:m_Jn_J>0}\sqrt{m_J n_J A_J}\big)^2}.     \tag{4}
$$

跨块边先分左右方向。对从左至右的边，把起点横坐标改到本块最右输入坐标，终点横坐标改到本块最左输入坐标。矩形只会缩小。另一方向对称。对每一方向用 [双端熵界](1451_a_coordinate_entropy_bound_for_rectangle_selection.md#main)，点表中未用的项也照常投影。跨块总边权至多 $O(\sqrt{D(1+H((m_J)_J)+H((n_J)_J))})$。

同块边的原权至多 $\sqrt{D m_J n_J A_J/c_0}$，因为归一化要将边权及相应深度除以 $m_J n_J$。相加得 (4)。当各块内都可取 $A_J=O(1+H_J)$ 时，最后一项由 Cauchy 不等式至多是
$$
                       O\left(1+H(P)-H((m_J)_J)\right).
$$
若块号在第二张表中的熵为 $O(1+H(P))$，即得 (1)。块内横坐标可以任意多，块与块之间可以换用不同的证明。

<a id="english"></a>

# When the coordinate entropy of one endpoint list suffices

**Abstract.** In the second selection problem for rectangles we obtain a bound depending on the horizontal entropy of one list when the other has bounded density relative to a product law. We also give a bound using an ordering of the second list and a decomposition that charges entropy only across consecutive blocks. The unrestricted one-sided inequality remains open.

## 1. Averaging over a measure of marks

Let $\mu,\nu$ be finite probability lists of sites in the plane. Each ordered pair has weight $0\le w_{pz}\le\mu_p\nu_z$. Write $\alpha>0$ for the total and $D$ for the maximum weight of the closed rectangles $[p,z]_\Box$ containing one point. Let $P=\mu_x$ denote the horizontal marginal and $H$ entropy in bits. We seek conditions giving
$$
                         D\ge c\alpha^2/(1+H(P)).                  \tag{1}
$$
An [unconditional estimate](1451_a_coordinate_entropy_bound_for_rectangle_selection.md#main) also charges the horizontal entropy of $\nu$.

First consider only $p\le z$ in both coordinates. The largest of the four orientations carries at least a quarter of the weight, and reflections suffice for the others. For any measure $\lambda$ of mass at most one put
$$
                b_p(\delta)=\nu\{z\ge p:\lambda([p,z]_\Box)<\delta\}.
$$
Integrating the depth against $\lambda$ gives
$$
                 D\ge\delta\left(\alpha-\sum_p\mu_p b_p(\delta)\right).        \tag{2}
$$
If the sum can be made at most $A\delta$ for each $0<\delta\le1$, where $A\ge1$, take $\delta=\alpha/(2A)$ to get $D\ge\alpha^2/(4A)$. The choice of measure may depend on the threshold.

## 2. Domination by a product law

Suppose $\nu\le C Q\otimes S$ for two univariate probabilities and $C\ge1$. One may restrict $Q,S$ to the finite coordinate sets and add back any missing mass on those sets. Take $\lambda=(P+Q)\otimes S/2$. For $p=(i,a)$ and $p_i=P\{i\}>0$, each $z=(t,b)$ counted by $b_p(\delta)$ satisfies
$$
                      S([a,b])<2\delta/(p_i+Q([i,t])) .
$$
The $S$-mass of $b\ge a$ with $S([a,b])<u$ is at most $u$. Thus
$$
 b_p(\delta)\le 2C\delta\int_{t\ge i}\frac{dQ(t)}{p_i+Q([i,t])}
                \le 2C\delta\ln(1+1/p_i).
$$
The last inequality uses right endpoints of mass increments for a decreasing integrand. Averaging over $\mu$ and using (2) gives (1) with $c$ an absolute constant times $1/C$.

## 3. A bound using an order on the sites

In some order place the sites of $\nu$ on the unit interval with lengths equal to their masses. Suppose the preimage of each closed quadrant is a union of at most $B$ intervals up to endpoints, where $B\ge1$. Then
$$
                            D\ge c\alpha^2/B .                       \tag{3}
$$

In the chosen orientation take consecutive full intervals of length $\delta$ and possibly a shorter final piece. In each full interval put mass $\delta$ at the point formed by the two separate coordinate minima of the sites occurring with positive length. If the full interval belongs to the preimage of $z\ge p$, this point belongs to every corresponding rectangle. Each component of the preimage loses at most $\delta$ at either end, including a possible final piece, so $b_p(\delta)\le2B\delta$. Apply (2). In particular, $B=1$ suffices when each coordinate is monotone in the site order, in either direction independently.

## 4. Entropy across consecutive blocks

Split the horizontal axis into finitely many consecutive intervals $J$ with boundaries avoiding the coordinates. Write
$$
 m_J=\mu\{x\in J\},\quad n_J=\nu\{x\in J\},\qquad
                          H_J=H(\mu_x\mid x\in J),
$$
putting $H_J=0$ if $m_J=0$. In each block with $m_J n_J>0$, assume the two restricted, normalized lists have depth at least $c_0\beta^2/A_J$ for every choice of pairs of total normalized weight $\beta$, with $c_0$ absolute. We may use $A_J=C_J(1+H_J)$ from Section 2 or $A_J=B_J$ from Section 3. Then
$$
 D\ \ge\
 \frac{c\alpha^2}
 {1+H((m_J)_J)+H((n_J)_J)
                  +\big(\sum_{J:m_Jn_J>0}\sqrt{m_J n_J A_J}\big)^2}. \tag{4}
$$

For pairs going from a left block to a right block move each first coordinate of the first list to the rightmost horizontal site coordinate in its block, and each first coordinate of the second list to the leftmost one in its block. All these rectangles shrink. Apply the [two-sided entropy bound](1451_a_coordinate_entropy_bound_for_rectangle_selection.md#main) to the two projected lists, including unused entries. Treat the opposite direction symmetrically. The cross-block weight is at most $O(\sqrt{D(1+H((m_J)_J)+H((n_J)_J))})$.

The original weight of internal pairs in a block is at most $\sqrt{D m_J n_J A_J/c_0}$, since normalization divides both the edge weights and the corresponding depth by $m_J n_J$. Summation proves (4). If all blocks allow $A_J=O(1+H_J)$, Cauchy–Schwarz bounds the last term of the denominator by
$$
                       O\left(1+H(P)-H((m_J)_J)\right).
$$
This gives (1) whenever the block index on the second list has entropy $O(1+H(P))$. Each block can use its own criterion and arbitrarily many horizontal coordinates.
