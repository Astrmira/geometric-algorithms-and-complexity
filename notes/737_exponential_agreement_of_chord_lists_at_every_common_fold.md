# 737　任意多面墙上，所有共同折点的弦名单两两只差一份指数尾

2026-12-19 · [English proof](#english) · [首次封口](670_decoding_below_floor_ghosts_from_a_one_sided_wall_trace.md#collapse) · [双向相减](716_a_square_root_bound_for_intermediate_depth_by_subtracting_scans.md#main) · [公共前缀](735_recovering_insertions_at_the_first_disagreement_of_many_scans.md#decode) · [短尾](736_a_simultaneous_fold_before_the_first_of_many_wall_targets.md#main)

<a id="main"></a>

## 1　不用先选哪两面墙

用 736 的任意有限族固定凸多边形，只取投影尽头或固定竖线为终点。以下要求每个所用折点都在扫描开部，任一其余直弦不通过这些顶点。从指定上支撑出发向右，沿实际凸格上沿读字。不同图用同一标号表示同一标签。

称 $l$ 为共同折点，若各字至少有 $l+1$ 项，且这些字的前 $l+1$ 项相同。以 $s_i$ 表示图 $i$ 第 $l$ 片与下一片的换面点，以 $t_i$ 表示起点。记

* $D_i(l)$ 为在图 $i$ 中实际切开真高弦 $t_i s_i$ 的未观察标签。
* $D_i^+(l)$ 为其中在 $t_i$ 上方、在 $s_i$ 下方的标签，$D_i^-(l)$ 为反向的标签。

弦的两端都在格中，是否被切开等价于两端的严格侧号不同。用上标表示起点处的符号。空最大值取零。

**定理 1。** 对固定图族，令
$$
    M=\max_{l,i,j}|D_i(l)\setminus D_j(l)|,\qquad
    B=\max_{l,i}|D_i^-(l)|.
$$
则对整数 $q\ge0$ 及 $Z=M,B$ 分别有
$$
       \boxed{\displaystyle
        \mathbb E{Z\choose q}
                   \le [4(1-\theta)/\theta]^q.}                  \tag{1}
$$
尤其
$$
         \mathbb E e^{\theta(M+B)/32}\le 2,\qquad
         |D_i^+(l)\setminus D_j^+(l)|\le M+B .
$$
没有关于图数、扫描长度、共同位置处的绝对深度或末尾片数的限制。这里取的是最大差异的大小。把所有差异取并再计大小是另一件事。

<a id="read"></a>

## 2　放回以后不能同时保住那次换面

先固定观察结果，选择一份实现 $M$ 的差集，放回其中任意非空子集 $J$。各图都从同一起点选取缩小后的格。不论新增直弦从上方还是下方起步，格只会缩小。写 $p_1,\ldots,p_{l+1}$ 为原来的共同片名。

在图 $j$ 中，$s_j$ 仍在格内。确实各新增约束在此严格满足。原来邻接的两片 $p_l,p_{l+1}$ 在这道折点的左右仍各留有正长，且前后相邻。在图 $i$ 中，$s_i$ 不再属于格。它不可能读到相邻的 $p_l,p_{l+1}$，因为这两条直线只有这一个交点。

因此新字的最长公共前缀 $C$ 在图 $j$ 中还没有读到 $p_{l+1}$。在 $s_j$ 以前，新上沿只能是原上沿或新约束的一部分。于是 $C$ 中每个符号都在
$$
                           \{p_1,\ldots,p_l\}\cup J .             \tag{2}
$$
这里用了凸格同一上支撑只出现一次，故 $p_{l+1}$ 不可能在别处重现。

对 $B$，选实现最大值的 $i,l$，放回其中任意非空子集。在图 $i$ 中每张都是从下方加入的约束，到 $s_i$ 时已经严格超过原上沿。故缩小后的格在 $s_i$ 以前封口，它的所有上片都取自 $p_1,\ldots,p_l$。这也给出 (2)，无需第二张图。

<a id="decoder"></a>

## 3　只用放回结果读取四个候选

所有新字仍从 $p_1$ 起步。若 $C$ 末项来自 $J$，列它即可。否则设末项为 $p_u$，由 (2) 有 $u\le l$。看各个字在此处的下一项。

1. 若有一字结束，任选一个结束的图。该图不可能读完原 $p_{u+1}$ 才停，因为 $p_u$ 仍在原来的片上，且同一个上片只出现一次。终点不晚于这两片之间的原换面。原格到那里仍有正厚，任何固定停止竖线也还未到。因此新格提前封口。最后一片上沿是旧支撑 $p_u$，故封口前的最后**下**支撑必在 $J$ 中。
2. 若无一字结束，至少有两种不同后继。任选两种。旧片 $p_u$ 后若仍是旧片，只能是 $p_{u+1}$。事实上正长的原间片不可能凭缩小格就让另一张更高的旧支撑在这里变为上界。故两个候选至少有一个在 $J$。

读法不知 $J,l,i,j$。将 $C$ 末项、结束图的最后下支撑或两种后继合列，至多四个，固定次序。沿 735 第 3 节逐次删除，得 (1)。取 $v=\exp(\theta/16)-1\le\theta/8$ 展开，再用 Cauchy–Schwarz。最后的有向差包含在无向差与 $D_j^-$ 的并中。$\square$

<a id="limit"></a>

## 4　共用深度可以很大

把同一张图复制任意多次，共享全部观察位。所有差异都为零。用 625 的凹线与割线构造，原先指定次序处的绝对深度仍可以很大。具体可用常驻上沿截出凸多边形，把割线的两端放在起点以后，底面取足够低。若需避免一份构造有意制造的入射，按该篇第 5 节作小扰动。此时从起点到指定位置的每一张低割线都进入 $D_i^+$。所以 (1) 只能消去不同墙的损失，不能消去共同损失。

<a id="english"></a>

## English proof

Use the fixed charts of 736 with the end of the projection or a fixed vertical stop. A common fold of rank $l$ requires identical first $l+1$ upper pieces in every chart. Write $s_i$ for the switch between pieces $l$ and $l+1$ in chart $i$ and $t_i$ for the starting point. Assume no other constraint passes through the vertices in question. Let $D_i(l)$ be the unrevealed chords separating the two points. Use $+$ for those starting above the upper chain and $-$ for those starting below it.

**Theorem.** Put
$$
   M=\max_{l,i,j}|D_i(l)\setminus D_j(l)|,\qquad
   B=\max_{l,i}|D_i^-(l)|
$$
with empty maxima zero. For each $Z=M,B$ and integer $q\ge0$,
$$
      \mathbb E{Z\choose q}\le[4(1-\theta)/\theta]^q,\qquad
      \mathbb E e^{\theta(M+B)/32}\le 2.
$$
In particular $|D_i^+(l)\setminus D_j^+(l)|\le M+B$ simultaneously. The result concerns maximum cardinalities, not the cardinality of a union.

**Proof.** Choose a maximizing difference and reinsert any nonempty subset $J$ of it. The new cell in every chart is a subset of the old one. Write $p_1,\ldots,p_{l+1}$ for the old common prefix. In chart $j$ all new inequalities hold strictly at $s_j$, so $p_l,p_{l+1}$ still occur consecutively there. Chart $i$ loses $s_i$ and cannot have these two consecutive supports since their lines meet only there. Consequently the new longest common prefix $C$ stops before $p_{l+1}$ in chart $j$. Every letter of $C$ is in $\{p_1,\ldots,p_l\}\cup J$.

For the maximum $B$ insert any nonempty subset of a maximizing list. In its chart the added lower constraints lie strictly above the old upper chain at $s_i$. The new cell closes earlier, giving the same restriction on $C$.

The first support remains $p_1$. List the last symbol of $C$. If it is old, write it as $p_u$ with $u\le l$. If any word ends here, take any one of the ending charts. The last old upper support is still within its old interval. Thus the new stop occurs no later than the old change to $p_{u+1}$, before any fixed stop and while the old gap is open. The last lower support at closure belongs to $J$. List this support. Otherwise choose any two distinct successors. Only $p_{u+1}$ can be an old successor since any skipped nonempty upper interval must have been replaced by new upper pieces before the cell closes.

The list uses only the enlarged result and has at most four choices, one in $J$. Iterated deletion as in 735 proves the factorial moment bound. Expand with $v=\exp(\theta/16)-1\le\theta/8$ and apply Cauchy–Schwarz. The directed inequality follows by including $D_j^-$ in addition to the ordinary difference. $\square$

Identical copies of the chord construction in 625 with shared observations have zero differences and can still have large common depth. Place the start before all chords and take the permanent concave chain over a sufficiently low floor.
