# 723　按线性目标选择内部折线，全部实际冲突有指数矩

2026-12-19 · [English proof](#english) · [补回](619_unscaled_exponential_moments_for_all_spatial_column_cores.md#transfer) · [两种保留](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [负号](671_one_marked_price_per_selected_fold_for_all_opposite_ends.md#main) · [横截线](705_starting_an_interior_scan_from_each_end_of_a_whole_column.md#read) · [原输入](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#graph) · [固定格](722_pricing_retained_folds_in_one_fixed_planar_gap_by_the_ratio_of_counts.md#gap)

<a id="main"></a>

## 1　不要求折线靠近某个端点

对每条 633 的原长列 $D$ 按 705 从一头 $t$ 取一种起步来源，借对岸时仍按该篇约定。记 $v$ 为它的单位扫描方向，从 $t$ 走向另一头。沿红侧向内稍移可以用平移，取方向的单侧极限也足够。对两条侧都是 $x=$ 常数的外缘读法用沿 $y$ 轴的方向。若在对岸扫描，采用所借四边形的方向。所有这些方向均在如下有限表中：

* 本列的两条红侧及 $x=$ 常数的方向；
* 在每条侧的紧邻对岸原格中，所借排的两条红侧方向。

每种都试两个朝向。列上两道原蓝端的空间支撑对也可作记录的一部分。只用大样本确定的起步来源和方向，不根据删样后的其他选择改变方向。

允许按 $A$、固定输入、所在端朝向、$t$ 的定义真面及方向 $v$ 事先指定任一实数上的概率测度 $\nu$。在每条所用内部折线 $y$ 两侧，按行进次序的仿射支撑梯度为 $P_y^-,P_y^+$，高度符号一律朝外。记
$$
         \sigma_D(y)=\nu\big((P_y^+\cdot v,P_y^-\cdot v)\big).
$$
用严格开区间。$P_y^-\cdot v>P_y^+\cdot v$，沿整列斜率递减，故 $\sum_y\sigma_D(y)\le1$。这里 $v$ 为单侧极限时只取方向仍横过所有折线的记录。允许测度集中于一点。

沿用 710 的格 $Q$ 和非真面权重，记
$$
    F_D(y)=1+p u_Q+\omega(\widehat y)
                          +\sum_{j\in J_Q^*(y)}\mu_j ,
    \qquad N=r^2+mp^3 .
$$
$\widehat y$ 是所在的整个普通真交间隔，$J_Q^*(y)$ 取格中原排，另一道正号横线没有距离限制。即使内部折线没有被选作列端，也能定义这两项。

**定理 1。** 对任意上述测度，
$$
         \boxed{\displaystyle
          \mathbb E\sum_D \sum_{y\ {\rm 内部}}
                   \sigma_D(y)e^{c F_D(y)}\le C N .}              \tag{1}
$$
常数与测度、折线的秩、原列长、722 的候选数无关。可将有限表中有 705 读法的常数种起步相加或取最大。任取一个固定斜率 $\lambda$，全价适用于最大化 $z-\lambda u$ 的严格内部折点，$u$ 为沿扫描方向的长度坐标。

<a id="real"></a>

## 2　保留最优点只须两张面

先计纯标记。对给定大样本和 $y$，保留 722 的起步与 $y$ 的两支撑，条件概率有统一正下界。给定 $A,S,B_0$，每次起步用 722 的固定凸多边形。截线在 $D$ 或对岸，所用真实仿射片的支撑及次序相同。原折点 $Q_y$ 仍是这只多边形的上界折点。对落在上式开区间的每个 $\lambda$，它还是 $z-\lambda u$ 的唯一最大点。因为两条局部支撑仍在，而且方向导数严格分居 $\lambda$ 两侧。故小表上从本起步所见每个候选 $Q'$，按它自己的两侧斜率计算同样的开区间质量，所有质量之和至多一。对小表中实际使用的每份，质量与原值相同。微移有需要时可取极限方向计算两支撑导数，次序按实际截线。更具体地，有限多支撑使所有非零方向比较在充分小的扰动下不变，等号可合并，开区间仍不交。

从固定折点向两头沿真实定义交段读到第一张其他真面，给定小表时，所遇未恢复标签数分别有统一几何尾。其和加常数记为 $H_{Q'}$。任何成功读法的 $\widehat y$ 在这两段上，借对岸也如此。不经过意外三面点由 705 的一般位置和真实直通保证。对 722 的名单 $J_{\alpha Q'}$，置
$$
     K_{Q'}=|J_{\alpha Q'}|
                   {\bf1}_{J_{\alpha Q'}\cap(B\setminus B_0)=\varnothing}.
$$
其条件指数矩也有统一界。两种检验不要求独立。

若纯标记在 $J_Q^*(y)$，沿起步原端 $t$ 检查。那里全负则已在 $J_Q^*(t)$，有等高则已遇 $\widehat t$，因截面完整。否则整道 $t$ 为正。在本格沿 $t$ 到 $y$ 的弦转移，或按 722 第 3 节在对岸格转移。除 $\widehat t,\widehat y$ 上的等高外，它必在 $J_{\alpha Q_y}$，名单又未遇恢复标签。故纯标记的两项合计至多
$$
                         C_t+2H_{Q_y}+K_{Q_y},
$$
$C_t$ 取常数倍原端价格。$C_t$ 在本列以总质量至多一计，按 633、671 支付。余下两项给定小表按候选质量求和，同一份起步的成功使用重数有界，于是按 705 与保留率得到纯标记版的 (1)。可对各项分别减小指数，用凸性合并。

<a id="all"></a>

## 3　对未标记三角形使用同一权重

现在固定 $A,B$，减半 $G$。按 633 定理 2 保留 $D$ 为同排至多九列之并，连它所在的格和两侧。若借对岸，再保留所借格和相应原排。只须有界个标签。原排由不动的真面和格确定。各候选并列出第 1 节的方向表。对岸只需在本侧紧靠所借常规片内读一只邻格，因 633 同时保留了这一侧共用的邻格。可以在整侧要用的首个单位读它，不必沿所有单位尝试。每份并只列常数种可能，包含真实使用的方向和原端支撑。对某方向仅在候选并的所有单位都横过、且斜率沿指定次序递减时列出它的权重。每份候选并的总质量因此有常数界，小表总质量期望 $O(N)$。这里的每个内部位置可以列出，哪怕折线数本身很大。

给定小表和该项，$\widehat y,J_Q^*(y)$ 的实际非真面名单已定，质量也已定。给两份样本时同一项的成功使用次数有界，因整列两端及格已定。对任一长度 $w$ 的名单，小表已见的纯标记当然在大表中，未见者独立补回率至少 $p/4$。因此大表纯标记数低于 $pw/8$ 的条件概率至多 $e^{-pw/32}$。用 619 的补回证明，坏事件对小表质量求和，好事件用第 2 节的纯标记矩。转回原表只损失保留率的常数。$p u_Q$ 则直接按每列总质量至多一用 710。得 (1)。$\square$

此处允许初次有界截短后的内部位置，因可把它们包含在原列求和中。所用测度若依赖整个 $S$ 或所删的真面身份，第 2、3 节中至少一个权重保留步骤需要另证。

<a id="pay"></a>

## 4　同一结论给出一份同时上界

存在每列一个 $Z_D\ge1$，满足
$$
       \mathbb E\sum_D e^{c' Z_D}=O(N),\qquad
       F_D(y)\le Z_D+C\log(1/\sigma_D(y))
                \quad(\sigma_D(y)>0).
$$
取 $Z_D=1+c^{-1}\log(1+\sum_y \sigma_D(y)e^{cF_D(y)})$ 即得。因此任何在同一列不重复使用的折点选择，若支持它的斜率区间有固定正质量，就不需要为这张图的负端再付秩或高度。零质量的位置没有这个结论。

<a id="english"></a>

## English proof

For each original long column $D$ choose a start from 705 at an original end $t$. Write $v$ for the unit scanning direction into the column. Use the direction along an offset red side, the direction parallel to $x=$ constant for parallel sides, or the corresponding direction in the borrowed quadrilateral. Take limiting directions in the case of infinitesimal perturbations. The list consists of the two red directions, the direction parallel to $x=$ constant, and the two red directions in a borrowed row on either adjacent side, with both orientations tried. Only directions that traverse all the folds are used.

Fix any probability law $\nu$ on the real line as a function of the fixed input, $A$, the orientation, the defining faces of $t$ and $v$. Write $P_y^-,P_y^+$ for the successive gradients of the outward heights before and after the internal fold $y$ in scan order. Put
$$
 \sigma_D(y)=\nu((P_y^+\cdot v,P_y^-\cdot v)),\qquad
 F_D(y)=1+p u_Q+\omega(\widehat y)+\sum_{j\in J_Q^*(y)}\mu_j .
$$
Here $Q$ is the actual cell, $\widehat y$ the ordinary real intersection interval and $J_Q^*$ the complete-section negative list of 710 with any positive crossbar in the original row. The open slope intervals are disjoint. The law may be a point mass.

**Theorem.** With $N=r^2+mp^3$,
$$
                 \mathbb E\sum_D\sum_y
                          \sigma_D(y)e^{cF_D(y)}\le C N .
$$
This includes the constant number of choices with a reconstruction from 705. For a prescribed slope $\lambda$ the fold can be the strict interior maximizer of $z-\lambda u$ in the section, where $u$ is length along the scan. The constants are independent of rank, height and the number of pilot vertices.

**Proof.** First count ghosts. On thinning $B$, retain the start and the two supports of $y$ at constant conditional probability. The fixed polygon from 722 still has this upper vertex $Q_y$ with the same incident gradients. The two slopes straddle every $\lambda$ in the specified open interval, hence the vertex still uniquely maximizes the linear functional. Conditional on the pilot, the total mass of all forward candidate vertices of this polygon is at most one. If a limiting direction is used, the weak order of the slopes is preserved by taking limits over a finite family. Coincident limiting slopes contribute no open interval. The retained mass is unchanged.

At a fixed candidate $Q'$ follow the actual intersection of its defining faces in both directions to the first other real face. The two counts of unretained ghosts have uniform geometric tails. Write $H_{Q'}$ for their sum plus a constant. The full interval used by any successful reading is covered, including a borrowed quadrilateral. For the chord test of 722 put
$$
 K_{Q'}=|J_{\alpha Q'}|
       {\bf1}_{J_{\alpha Q'}\cap(B\setminus B_0)=\varnothing}.
$$
This too has a uniform conditional exponential moment. The two tests need no independence.

For a ghost in $J_Q^*(y)$ examine $t$. A wholly negative sign is already charged at $t$ using the same positive crossbar. An equality is on $\widehat t$ by completeness. Otherwise $t$ is positive. Transfer across the chord in the original cell or use the argument of 722 in the borrowed cell. Apart from equalities on $\widehat t,\widehat y$, this ghost appears in the observed-empty chord test. The two ghost terms in the price are thus at most $C_t+2H_{Q_y}+K_{Q_y}$ for a constant multiple $C_t$ of the old end price. Sum the latter at total mass at most one per column using 633 and 671. Sum the other two tests conditionally with the candidate masses. The expected start count, bounded reuse and retention probability of 705 give the ghost version. Decrease the exponent and combine by convexity.

Now fix $A,B$ and thin $G$ by half. Use Theorem 2 of 633 to retain $D$ as a union of at most nine consecutive columns in the same row with the same cell and sides. Also retain the borrowed cell if needed. These requirements cost a bounded number of labels. For each candidate union try the finite list of directions above. A borrowed row can be found in the adjacent cell at the first red unit on that side, trying bounded local incidences. On retention this cell is common along the side, and the row is determined by its real roof. Only list a direction if transverse to the folds with slopes decreasing in the indicated order. Each union has bounded total mass. The expected mass of the small table is $O(N)$ even if it has many individual folds.

The actual nonreal lists on $\widehat y$ and in $J_Q^*(y)$, and the mass for that direction, are fixed given this table. A record has bounded successful use because its endpoints and cell are fixed. For a list of size $w$ the already present ghosts count in full, and the other labels are restored independently with probability at least $p/4$. The conditional probability of fewer than $pw/8$ actual ghosts is at most $e^{-pw/32}$. Apply the transfer of 619 with the small-table mass on this bad event and the ghost moment otherwise. The term $p u_Q$ follows from 710 using mass at most one per column. This proves the theorem. A bounded initial trim simply restricts the set of internal positions. $\square$

In particular set $Z_D=1+c^{-1}\log(1+\sum_y\sigma_D(y)e^{cF_D(y)})$. Then $\mathbb E\sum_D e^{c'Z_D}=O(N)$ and simultaneously $F_D(y)\le Z_D+C\log(1/\sigma_D(y))$ for positive masses. No such assertion is made for a zero mass.
