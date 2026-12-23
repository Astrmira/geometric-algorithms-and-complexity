# 1049　全部真面出发后，同时放一批只用原边的标记

2026-12-23 UTC · [候选的条件期望](1048_fractional_exponential_tails_at_adaptive_extension_junctions.md#recover) · [初始带](1047_a_monotone_firing_rule_using_only_original_edge_planes.md#main) · [保留整格](613_preserving_a_cell_under_deletion_of_edge_only_marks.md) · [English proof](#english)

<a id="main"></a>

## 1　最后一批之间无需互相截停

在 1047 的 $R$ 全部确定并出发后，在其余标签中再独立以概率 $p$ 取 $G$。记 $L=R\cup G$。$G$ 不作真面。暂时保留所有已放墙片。对每个 $i\in G$ **单独**作下述两件事。

1. 放下它自己的初始直接带，仍用 $A$，允许与以往的墙交叉。
2. 在延长带近端的每个 $R$ 开间隙出发，直走到收缩、原带末端或第一面已放的 $R$ 墙。用 1047 的整列规则。其他纯标记不参加这一步。所有这些新延长片可以相互横过。

在两种延长片的相遇位置登记一根开列 $I$。新片遇旧片取新片的开列。两张新片横过取共同的开列。若同一输入的相邻边在无关高度相遇也计。只计延长与延长，直接带另算。记 $W_I$ 为非真标签命中数，$J_I$ 为 $G$ 命中数。

**定理 1。** 连同 1048 取到的旧截停，在旧列上先按 $R$ 的实际高度分成最终间隙，按这些间隙记 $W_I,J_I$。则
$$
        \boxed{\displaystyle
              \mathbb E\sum_I\exp\big(c(pW_I+J_I)^{1/3}\big)
                        =O(r^2).}                                 \tag{1}
$$
对至少一面是新延长片的部分，甚至可以把指数中的三分之一次幂去掉。特别地，所有新片一起放下并计入全部相交，与每条新片只保留一个终点有相同的期望数目上界。

<a id="test"></a>

## 2　固定一个末批名字作检验

先给定 $A$，再指定 $i$ 最终不在 $R$ 而在 $G$。用 1047 的一只芽，要求供芽者最终到场，固定其时刻。在 $s=1/2$ 看过去。边主从未到场，考察其假想出发与 1048 完全相同。虽然假想出发时会把 $i$ 作为真面，但它在自己的开延长带内没有截痕，且没有其他纯标记参加试射。因此不会改变沿带的开片。

对第一面旧延长墙，在 $s$ 已有的只看最先的一面，其余按 1048 留表。对其他末批标签 $j$，**所有**实际横穿也应在同一份表中。确实两者到最后仍各自能通过该列，未到场的 $j$ 的可用性检验，正是将 $j$ 单独出发。如今 $i$ 没有真实身份，另一方向的检验也没有额外加入 $i$。两方向的假想开列从 $s$ 到末态均只缩小。故没有因其他末批新片而漏掉横穿。

等待标签权一。$s$ 时未到场的标签，此后成为真标签或纯标记的条件概率至多 $2p$。所以由 1045 式 (1)，含固定候选，合计候选期望 $O(1)$。逐候选指定它的最终身份、真面时刻。其余未知标签中成为真面的独立概率至少 $p/2$。在 $s$ 时的假想带中用 1046，实际位置的 $pW_I$ 有统一指数尾，未用的位置给零。这里**直接对各项的指数矩求和**，因为表的条件权期望有常数界。所涉事件不查看其他标签是否成为纯标记。给定 $R$ 及所需的一两个纯身份，其余 $G$ 仍是独立标记。二项矩给出 $pW_I+J_I$ 的估计。对固定例外标签和同批顶点另加常数。所有末批芽名期望 $O(r^2)$，与 1047 式 (1) 的证明相同，边主的边际概率至多 $p$。

旧片的交会与 $G$ 独立。1048 给每根旧列的全部原冲突和最终间隙数的伸缩指数矩。对每个间隙再作独立标记的二项估计，求和时将间隙数吸收到稍宽的尾界。即得 (1)。$\square$

<a id="identity"></a>

## 3　保持的对象

删去任意一批纯标记，不会改变任何剩余标签在上述阶段放下的原墙片。两纯标记的交会是否发生也不依赖第三个纯标记。这两点用的是新片**全部同时通过**，以及在到达全部纯标记以前不从旧墙上删掉多余部分。二者对后续按开格删墙很重要。

<a id="english"></a>

## English proof

After all real firings take independent pure labels $G$ at rate $p$ among the remaining labels. For each such label separately install its initial direct strips, and fire through the final real gaps at each launch section up to closure, the strip end or the first previously installed real wall. Ignore all other pure labels. Count all crossings between pure extensions, as well as their contacts with older extensions. On these sections the sum of exponential moments of the scaled nonreal count plus the pure count is $O(r^2)$.

Fix one pure owner and a possible germ. Use the candidate table of Note 1048 at $s=1/2$. Its hypothetical shot agrees along the open extension with the test using that owner as a real face, since its own trace is absent there. A meeting with an old extension is covered as before. A crossing with any other simultaneous extension must also have remained eligible. Each is tested separately without the other owner present. A waiting label has weight one, and for an absent label the conditional probability of eventual real or pure participation is at most $2p$. Thus the expected candidate weight is bounded by Note 1045.

Condition on each candidate's schedule and eventual status separately. Note 1046 gives a uniform exponential bound at the fixed position with the remaining real arrival probabilities at least $p/2$. Sum the exponential moments over candidates directly. No other pure status is used, so conditional binomial sampling adds the pure count. The expected number of names is $O(r^2)$ as in Note 1047. For the old contacts use Note 1048 and absorb the multiplicity of the final gaps into the stretched exponential. Before selection each wall sheet is independent of every other pure label once its owner is present.
