# 939　实际线段可以在检验途中出现或消失

2026-12-23 · [完整段与中心恢复](938_recovering_multiple_crossings_from_one_gap_and_a_fixed_line.md#main) · [联合抽薄](770_deletion_certificates_for_posts_with_unknown_sources.md#restore) · [空间起步](782_two_independent_reserves_and_direct_signals_at_corners.md#prices) · [精确复算](../experiments/handbook_20261223/gap_decode.py) · [English proof](#english)

<a id="main"></a>

## 1　第一次跳变与第一次指定方向的横穿

用 938 的模型、一般位置、实际非真状态权 $0\le\mu_i\le2$ 和条件 $\mathbb E[\mu_i{\bf1}_{i\text{ 非真}}]\le D\Pr(i\text{ 真})$。无合格前缀时计零。以下相交均取两段内部和开间隙。

**定理 1。** 938 定理 1、定理 2 中的完整性条件均可删除。特别地，对预先给定的任意仿射检验线 $g$，设 $D_g$ 是沿任意合格前缀在开间隙里实际横穿 $g$ 的非真段的最大总权。则有
$$
                      \mathbb E e^{c D_g}\le C .                 \tag{1}
$$
在 938 推论 3 中也可删去高者的完整性条件，低者向前延续至真上沿的条件仍然需要，或另给低者总权的上界。

**证明。** 先看检验线。按 938 的两个起步符号分组，固定一组、一份最大名单，将任意 $k$ 个标签改真。设这组起步在上沿以上。仍取极端相交位置 $x_*$，使各选中线的**仿射延长**在此处均不低于 $g$。它们在 $[0,x_*]$ 严格高于原下沿。选中段可以在这片区间的中间才出现，也可以提前结束。

从起点给定的上支撑出发，考虑两个候选。

1. 第一次正厚连续凸凹间隙无法继续，且原因是某一实际端点引起的跳变。列出这个端点的标签。
2. 在仍正厚连续凸凹的前缀内，检验线首次沿指定方向横穿新上沿。列出横穿处的支撑标签。方向由选中组在起点与 $g$ 的相对次序确定。

到 $x_*$ 为止，下沿不变，上沿为原上沿与当时实际存在的所选段的最小值。上沿始终高于下沿。若此前中断，则中断必是某一所选段的有效开始或结束。确实，非活动端点不会改变上沿，活动端点不与其他支撑共点，因而必有跳变。没有跳变时每次连续换线都取局部较小者，上沿仍凹。原前缀本身处处可继续。在没有中断的情形，负责 $x_*$ 的选中段在其邻域确实存在，其他选中延长线在那里严格偏高，原上沿也严格偏高。因此 $x_*$ 就是第二种候选，给定方向的横穿在该前缀至多一次。若跳变更早，不要求第二种候选也正确。起步在下方的一组用相反次序和新下沿。

取掉读到的一个标签，对其余所选段重复。算法不需要知道哪一种候选正确，只对所有分支计数。最终一份表至多对应 $2^k$ 个成功的标签集。非真状态本身仍按概率合并，故 938 式 (2) 的右端改成 $(2D)^k$。这足以得到 (1)。

再看一低一高的星。改真一个低中心 $i$ 和 $k\ge1$ 个高邻居。到第一个所选交点以前，各高段已经开始的部分不会提前结束，低中心亦然。原间隙若先发生下沿跳变，就找到了中心。若先发生上沿跳变，找到一张高邻居，取掉它并对剩余星重复。如果先封口，末段下支撑为中心。每次找到中心后，删去中心，以其为检验线读其余高邻居。若恰好删完 $k$ 张高邻居而中心尚未读出，用最后取掉的高邻居为检验线，在仅含已改真中心的表上按第一部分读回中心。其相交方向和中心起步在原上沿以下均已知。全过程候选数至多 $2^{k+1}$。故
$$
       \mathbb E\sum_{i\ {\rm 非真}}\mu_i(\exp(c d_i)-1)\le C .    \tag{2}
$$
由 938 §4 得推论的改进。$\square$

不能只用第二个候选。检验线可能先遇到原上沿，随后一张新段才开始，在上沿造成跳变。只用第一个候选也不够，因为所选段可能贯穿全程。

<a id="axis"></a>

## 2　用直线上先遇到的实际标签作检验线

给定一条直线轴和一个轴上基点。所有这些数据及初始扫描均在恢复前固定。在轴的一侧按距离列出与轴实际横截的各标签，遇第一张真面停止，不计该面。可有有界多个固定例外和固定的常驻真支撑。把此前非真标签记为 $E$。对 $i$ 的截面仿射延长 $g_i$，令 $D_i$ 为其在定理 1 中的价格，计算时删去 $i$ 本身。没有相交条件时取零。允许不同固定平面上的轴和检验线，二者使用同一份标号状态。

**引理 2。** 若 $\mu_i$ 在非真状态上的取值和轴上名单满足上述条件，则
$$
   \mathbb E\exp\left(c\sum_{i\in E}\mu_i\right)\le C,\qquad
   \mathbb E\sum_{i\in E}\mu_i\exp(c D_i)\le C.                   \tag{3}
$$
因此 $Z=\sum_{i\in E}\mu_i D_i$ 满足 $\mathbb E\exp(c\sqrt{Z})\le C$。两条方向和有界多项的并只改变常数。

**证明。** 第一式可由前缀的任意所选子集改真后读回前 $k$ 张得到。写 $t_i=\Pr(i\text{ 真})$。给定 $i$ 非真，其余标签仍独立。前面的标签一个也不真的概率至多 $\exp(-\sum_{j<i}t_j)$。即使 $D_i$ 与此事件相关，用 Cauchy–Schwarz 和 (1) 也给出
$$
  \mathbb E[{\bf1}_{i\in E}\mu_i e^{c D_i}]
       \le C D\, t_i \exp\left(-\tfrac12\sum_{j<i} t_j\right).
$$
因 $0\le t_i\le1$，右侧按 $i$ 求和有常数界。固定例外直接用 (1)。设 $A=\sum_E\mu_i$，$B=\sum_E\mu_i e^{cD_i}$，则 $cZ\le A\log(B/A)$。对 $A=0$ 按零计，对 $A>0$ 用 $-A\log A\le 1/e$。于是 $\sqrt{Z}$ 被 $C(1+A+\log(1+B))$ 控制，取足够小的指数并用 (3)。$\square$

<a id="record"></a>

## 3　按真实端线记录汇总

在 782 的输出中，取该篇 §3–4 已能事先读回的每份起步 $\alpha$，包括指定岸、微移截线、起点、初始真支撑和方向。用这张截线的真实开间隙。可以把每个方向截到任一时刻，只需上沿凹、下沿凸、正厚、连续、之间没有真截段。其所属格为 $Q$，端线的普通真交段为 $\widehat q$。给非真面权 $p+{\bf1}_G$。计两类实际相交对，每对至多一次。

* 在某个允许前缀中，交点位于开间隙内，至少一张从起点偏低。要求每张参与的偏低者此后在本前缀内实际升过上沿，或有原边进入 $Q^\circ$。
* 在某个允许前缀中，交点位于开间隙内，至少一张实际接触 $\widehat q$。

以 $M_\alpha$ 为两类并集的权积和。第一类允许每对的前缀不同。若计偏低者的入边例外，只在选定格所用的前缀上计。则
$$
                 \mathbb E\sum_\alpha e^{c\sqrt{M_\alpha}}=O(N).   \tag{4}
$$

**证明。** 给定 782 的第一种候选表，使用 770 的剩余独立状态，暂不要求候选成为实际记录。取两侧轴前缀。基点选在起步的普通交段上，止于第一张实际真面或定义面用尽。由 (3) 已得第二类的条件估计。第一类中偏低者总权至多为 938 §4 的 $A$ 加 $p u_Q$，后者只在实际表中使用。两偏低者付总权平方。一低一高用 (2)，按 938 最后的 Jensen 估计，故 $\sqrt{M_\alpha}$ 至多为常数乘
$$
        1+p u_Q + A+\log(1+B_1)+\sqrt Z,\quad
        B_1=\sum_{i\ {\rm 非真}}\mu_i(e^{c d_i}-1).
$$
除 $p u_Q$ 外各项有条件指数矩。不要求在小表读回 $Q$。对实际记录的 $p u_Q$ 用 781 和 782 的逐记录估计。其余项按 775 §4 的成功计数转回。具体地，截尾参数取 $j$，有 $O(e^{Cj}N)$ 份期望候选，成功但未入表的期望记录数至多 $O(e^{-c'j}N)$。在价格阈值 $z$ 下取 $j=\max(1,\lfloor\delta z\rfloor)$，$\delta$ 足够小；未超限者由条件尾给 $O(e^{-c''z}N)$。使用重数有界及统一正成功概率，积分得 (4)。$\square$

本节只对可预读的指定岸断言 (4)。它没有给出另一端任意一条横侧上的相同估计。第 2 节的前缀也不能换成同一直线上任意挑选的一段。

<a id="english"></a>

## English proof

For arbitrary actual segments, promote any subset from one of the four sign classes of Note 938. Up to the extreme crossing selected there, all promoted supporting lines stay on the required side of the opposite boundary. A first discontinuity must come from a promoted endpoint. In the absence of a discontinuity the directional crossing identifies a promoted support. Trying both possibilities costs at most $2^k$ for a subset of size $k$, which preserves the exponential moment. For a star with a low center, the first bottom jump or closure gives the center. A first upper jump gives a neighbor, which can be removed. If all neighbors have been removed, the last one serves as a fixed test for the center. This proves (1) and (2).

For a label at rank $i$ on a fixed ray, the event that no earlier label is true has probability at most $\exp(-\sum_{j<i}t_j)$. Apply Cauchy–Schwarz to this event and (1) after fixing $i$ to be nontrue. Summing proves (3) and Jensen gives the square-root exponential moment. For a starting record recoverable before restoration, this handles all pairs involving an axis contact. For the other pairs use (2) and bound the total weight of low labels by the upward crossings plus the rim cost of the realized cell. Apply the candidate count of Notes 775 and 782 to the conditional terms and the existing rim bound to the last term. This proves (4) for the specified side only.
