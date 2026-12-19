# 651　离特殊片若干步的折线，删真面后仍有一段离特殊片不更远

2026-12-19 · [English proof](#english) · [粘回特殊片](621_extreme_fold_chords_survive_parallel_subdivision.md#parallel) · [小子弦](622_reading_one_subchord_on_the_smaller_real_sample.md#domain) · [真截点](623_exponential_cost_for_the_hull_of_all_outer_chords.md#sample)

<a id="main"></a>

## 1　从第零步推广到任意步

沿用 620–623。取一只梯形格 $Q$ 上端的一排，写 $f_0$ 为某个原外缘，$f_1,\ldots,f_k$ 为沿排顺次走过的折线。$f_0$ 的外侧是特殊片。计步时不理会 628 后来选的内部端线。下端翻转。

**定理 1。** 固定 $A,S$，将 $B$ 独立减半。每只小样本梯形格，在上、下每排从两头各列前 $k+1$ 条折线，包含外缘，在每条上记一个开弦中点和定义对。对指定的大样本 $f_j$，$0\le j\le k$，保留至多 $C+j$ 张 $B$ 标签即可使小表中有一条**不超过第 $j$ 步**的折线，其整个开弦在 $f_j$ 的开弦内，高度和屋面朝向相同。每个小表项在一份大样本中只供常数次，重复的目标折线只计一次。

小格可以比原格窄得多。引理所用的是同一批小条上的连续折线，不需要大格的任一指定横标在小表变成分点。

<a id="strip"></a>

## 2　从目标弦向外走

保留 622 第 2 节的常数张标签，将旧投影完整分成新小梯形。再按该篇第 3 节保住特殊片及它沿折线的邻片，并保住一直到 $f_j$ 的连续仿射片和 $f_j$ 另一岸的仿射片。额外所需不超过 $j$ 张，差一个固定常数。每片开部均在原高度上，且要走过的每片沿全部原折线的邻片都保留。因此对所取小梯形，若这片的截入部分有正面积，就恰是该小梯形上的一个完整仿射片，见 622。

先取所有开部遇 $f_j$ 的小梯形，按横标排序成一列。跟随折线朝 $f_0$ 走。如果有一片在小梯形内已经是特殊片，则起初的目标子弦在这个小梯形里离外缘至多为已经走过的步数。因为此前经过的都是常规四边形，进入片和离开片的折线互为对边。此时结论成立。

否则，当前折线在所用的全部小梯形中，向前的邻片都常规。用 621 引理 2 的粘合论证，但保留下一条折线的位置信息。每个内部切口上，两个片的公共边一端在当前弦上，另一端落在切口开部，位于同一条对边折线。两小片在原片中的截段相同，故这条对边直通下一只小梯形。两头的外端侧边在原投影边界上，否则当前弦的端点是切口造成的角，片便是特殊片。各小片粘合成为整个原片，因四条外边都是原片支撑线。所得原片常规，且对边折线的开部恰好经过**同一列小梯形**，每一只都经过。

所以若未遇小特殊片，就能在同一批小梯形里同时改沿前一条旧弦走。反复执行。到 $f_0$ 外侧，若这一步仍无小特殊片，就会把指定的原特殊片粘成常规片，矛盾。得到所需子弦。小开弦中点给出固定空间点和端侧，紧贴其下的开竖段处在唯一大格开部内。该点在此格投影开部的真折线唯一，故供给重数有界。$\square$

<a id="moment"></a>

## 3　用于恢复哪一份名单

对大格上端指定的 $f$，令 $J_f$ 收录满足以下条件的纯标记。其真实平面截面完整，严格高于原角列凸包上沿，在 $f$ 的整个闭投影上严格低于 $U$。更确切地，完整和高于凸包均在 $Q$ 中按 619、623 的上方余项条件理解，允许已碰到另一道外缘。另以 $\widehat f$ 记包含 $f$ 开段的两定义面真实交段间隔，沿两端延长到第一处第三真面或实际端点。

由定理 1 和 623 的条件扫描，
$$
      \mathbb E\sum_{Q,f}
                 \exp\!\left(c\big(|J_f|+|G(\widehat f)|\big)\right)
                                      \le C e^{Ck}N,            \tag{1}
$$
这里对距离任一外缘至多 $k$ 的不同折线计，$G$ 计实际接触的纯标记。给定小表，从所列空间中点在旧格高度方向向内，依次试到第一个实际真面。每一份 $J_f$ 中的标签都在试验未停止前给出真实截点，故用 623 式 (3)。沿两定义面交段从中点分别向两头读，见 633 第 3 节。三份名单不必独立，取较小指数用凸性相加。小表长期望 $O((k+1)N)$，保留概率至少 $2^{-C-k}$，得 (1)。有多个可选小弦只用其中一条，按中点重数计即可。

带格的原终端不是这份表的对象。带格的两条正厚侧面从投影角开始，角的真实支撑由 627 的起点表读取。

<a id="english"></a>

## English proof

Use a chain on a trapezoid of 620 before the extra terminal choices of 628. Let $f_0$ be its original outer fold and $f_1,\ldots,f_k$ the subsequent folds along the chain. Work at the top, reflecting for the bottom.

**Theorem.** Fix $A,S$ and halve $B$. In each small trapezoid list the first $k+1$ folds from each end of each chain, including the original end, recording a point in the open chord and its defining pair. For a given large $f_j$, $0\le j\le k$, retaining at most $C+j$ labels of $B$ ensures a listed subchord at distance at most $j$ from a small outer fold, entirely inside $f_j$ on its open part at the same true height and orientation. Each small entry supplies boundedly many distinct large folds.

Retain the projection data of 622 §2. Keep the special piece next to $f_0$ and all its fold neighbors, the successive pieces up to $f_j$ and the piece across it. This costs a constant plus $j$ labels. The large projection is partitioned into parallel strips. Every piece through which we walk, where it has positive area in a strip, is a whole affine piece there by 622 §3 since all its fold neighbors were retained.

Take precisely the strips whose interiors meet $f_j$. Walk from this chord toward $f_0$. If some forward piece in a strip is special, the original target subchord there is no farther from a small outer fold than the number of steps already taken. Otherwise all forward pieces are regular. Glue them as in 621 Lemma 2. At every intervening cut the other endpoint of the shared side is in its open part and on the opposite fold. This fold continues because the pieces restrict one original piece. The two extreme sides are on the old boundary, since a cut at an original chord endpoint would create a corner and a special piece. All four outer sides support the original piece, so it has been exhausted. It is regular, and its opposite fold traverses **exactly the same strips**, including every one of them. We may proceed in all those strips at once. If this continued past $f_0$ it would make the original special piece regular. A successful subchord therefore exists. Its open midpoint and orientation locate a unique large cell immediately below and a unique fold in its open projection. $\square$

Let $J_f$ count ghosts with complete sections in $Q$ strictly above the original corner hull and strictly below $U$ along the entire closed fold. Use $\widehat f$ for its real pair run extended to third real faces or actual endpoints. For distinct folds within distance $k$ of an outer fold,
$$
        \mathbb E\sum_{Q,f}\exp(c(|J_f|+|G(\widehat f)|))
                                                   \le C e^{Ck}N .
$$
From the small midpoint read down to the first real face as in 623 (3), counting all of $J_f$. Read both ways along the real pair as in 633 §3. These three scans have uniform exponential moments without any independence between scans. The table has expected length $O((1+k)N)$ and retention probability is at least $2^{-C-k}$. Bands use the original corner readings of 627 instead.
