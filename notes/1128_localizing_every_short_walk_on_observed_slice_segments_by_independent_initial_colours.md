# 1128　沿截线转弯时，每一步用一份独立颜色

2026-12-23 UTC · [同室到端](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#main) · [两端的读法](879_localizing_filled_direct_walls_after_two_colour_sampling.md#segments) · [切片的零绕行](884_reaching_a_crossing_by_a_slice_path_with_few_blocking_labels.md#main) · [扩大表](1075_sampling_the_unmarked_pairs_without_moving_any_wall.md#inspection) · [English proof](#english)

<a id="main"></a>

## 1　一步可以越过许多观察交点

给定 1075 的扩大观察表 $H$，记 $u=|H|$。初始样本 $A_{\rm in}$ 是 $H$ 的逐标号独立抽样，条件概率 $\theta\ge1/4$。固定 879 的深度 $k\ge1$ 及其检验多项式 $F$，只依赖 $H$。先在未缩小的开室里讨论。

对每条观察原边 $e$，在 $P_e$ 中略去边主，列 $H$ 的实际截段，交点只取两段相对内部的普通横穿。一个点带着 $e$ 的身份。只保留 884 中 $b=0$ 可达的横穿，称为表点。近与非近按 879 判定，近点的两张定义片都沿本截段至少有一个实际端点可在不遇 $Z(F)$ 的情况下到达。

两表点若在同一条截段上，其间开段不碰初始样本的其他截段，就允许一步相连。本段自身的标号和观察边主人不查。中途可以有很多非初始的观察交点。也允许最后走到这条截段的实际端点或它通向原端的开区间尽头。

**定理 1。** 对任意整数 $j\ge1$，可以去掉一批起点，数目记为 $D_{k,j}$，使
$$
 \boxed{\displaystyle
    \mathbb E(D_{k,j}\mid H)\le
      C u^2\mathcal A(\min\{u,c^k\})[C(j+1)]^j .}                  \tag{1}
$$
从保留的每个起点出发，在**原表**上走不超过 $j$ 步，所有这样的行走同时满足以下结论。

* 每一个到达的表点都是近点，行走的全部闭段位于起点的同一开叶室，所用横穿的全部定义片在这只室内活跃。
* 没有一步能到达实际端点，或跨出该截段通向原端的无零点区间。对于不要求末点为表点的最后一小段，只要仍沿一条当前截段且开段满足同样的初始回避，它也留在同一室。

这里只对作为起点能否保留作断言。中途不必另查某个表点是否也被去掉。常数不依赖原段上实际经过的观察交点数。

<a id="seeds"></a>

## 2　多项式沿一条截段只要两处警戒位置

若一条截段上有近点，用两头各自第一次遇 $Z(F)$ 的位置，另取两只实际端点。没有零点只取实际端点。如原端本来就在零集，该头不能提供近点。恒零截段不含近点。全部固定位置数为 $O(u^2)$。凡从近点沿其定义段走到端点、零集或别的无零点分支，必先遇到其中一个位置。这一步可在碰到该位置时提前截停。没有对每个多项式根收费。

将不能满足定理的行走截在首次失败处。此处或者是一个表内非近点，或者是上述固定位置。若只是在开区间内另行终止，不遇这些点时整个闭段在同一室中。任一遇到的近点到相应的两个原端的道路也都在该室。需要 540 的小幅收紧时，先保存有限个表点、到原端的近路及本次所用闭段。上一节对任意截停小段的同时断言用的是未收紧的开室。

<a id="reverse"></a>

## 3　倒着计数，起点先不必真的在表中

条件于 $H$，把 $A_{\rm in}$ 表示成 $j+1$ 份独立表 $A_0,\ldots,A_j$ 的并，每份同一标号的概率为
$$
         \rho=1-(1-\theta)^{1/(j+1)}\ge \theta/(j+1).
$$
这不改变原表的分布。若一个非近点原来零绕行可达，删至 $A_0$ 后仍零绕行可达。由 884 的抽薄证明，在此概率下可以用
$$
       \mathbb E |E_k(A_0)|\le
                  C \rho^{-1}u^2\mathcal A(\min\{u,c^k\}).        \tag{2}
$$
确实先不看两张定义片状态，再要求二者出现，只损失 $\rho^{-2}$；抽样后的单面界同入样数成正比，乘回 $\rho u$。观察边仍用 $H$ 的所有原边。

从这些非近点及固定位置倒走。第 $a$ 步只查 $A_a$。给定前面几份表和已到的一个带身份的位置，最多沿两张定义片、各两向走。固定一向，把随后所有 $H$ 普通交点按次序排好。不同交点的另一标号相异，每条截段都是直段。能到第 $l$ 点要求前 $l-1$ 个均不在 $A_a$，故预期可取点数至多 $1/\rho$。算上起始处的偶然重合，可取 $C/\rho$。每一步都只对新的一份表积分，终点可取全部 $H$ 的普通横穿，甚至不要求零绕行。

原来失败的每条行走，倒过来一定在这些候选中。固定位置可附上所在段的身份，若恰为普通交点还可沿原路倒行；零长的最后一小段可把该交点自己列作起点。两种起源合计，预期可达到的起点数至多
$$
 C u^2\mathcal A(\min\{u,c^k\})\rho^{-1}
                 \sum_{a=0}^j(C/\rho)^a .
$$
代入 $\rho\ge 1/[4(j+1)]$，并用 $j+1\le2^j$，得 (1)。固定位置来源不需要 (2)。$\square$

<a id="english"></a>

## English proof

In each observation plane count a move along a segment if its open part meets no other initial segment. The number of intervening noninitial crossings is unrestricted. For a near point only the first zero of the partition polynomial from either end and the physical endpoints can be the first loss of an endpoint route. This gives $O(u^2)$ fixed positions even for a high degree product.

Represent the initial sample as the union of $j+1$ independent samples of rate $\rho\ge1/[4(j+1)]$. The first sample bounds the number of possible nonnear starting positions for a reverse walk by (2), using the linear dependence on the sample size in the planar estimate. At reverse step $a$ use only sample $a$. Along one ray the labels at the successive ordinary crossings are distinct. The expected number reachable is at most $1/\rho$ per ray, conditional on the earlier samples. Sum over at most $j$ steps and the initial positions. Every failure in the original table is included. The full closed path from a surviving start remains in one open leaf, with both defining labels active at every visited crossing.
