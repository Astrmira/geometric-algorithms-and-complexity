# 419　三分之一次幂种子，同时恢复同一批指数精度的误差

2026-12-17 · [English proof](#english) · [抽块](418_one_local_chord_and_subpower_many_evaluation_cells.md#copies) · [成批求交](402_recovering_both_coordinates_from_fewer_seeds_than_row_length.md#proof) · [时间分块](403_one_recovered_point_per_label_preserving_many_error_scales.md#ages)

<a id="main"></a>

## 1　固定的行、标号和三点组

用 [403 定理 1](403_one_recovered_point_per_label_preserving_many_error_scales.md#main) 的全部条件。记 $L=\log(2m)$。固定 $0<\sigma<1/3$。

**定理 1。** 403 的长行和匹配结论同时成立于 $m^{2-o(1)}$ 份恢复坐标。每份只用
$$
                            m^{1/3+\sigma}                         \tag{1}
$$
个以内的原标号作种子，不同份的种子标号两两不交。每个恢复点是对应种子的有界深度连线、求交表达式，深度上界只依赖 $\sigma$。存在 $a_*=m^{1-o(1)}$，使每个保留的合格三元组的真实竖直内插误差 $e$ 和每一份恢复误差 $\hat e$ 满足
$$
                         |\hat e/e-1|\le 2^{-a_*}.                 \tag{2}
$$
保留的行、标号、三元组、方向和误差区间都在各份之间共用。每份之内，每个所用标号只有一个恢复点。若有 403 推论 2 的横向逼近表，横向窗口也共用。不同份允许使用不同的表达式。种子标号不交不表示实坐标在代数上独立。

<a id="sets"></a>

## 2　先让每份都服务相同的目标

在 400 中取 $\xi=\sigma/2$，应用 418。只看已标记的出现，再照 402 第 2 节去掉整表度数超过 $U=\lceil\sqrt{J/m}\,L^2\rceil$ 的标号上的出现。在余下的子表上按原行序使用 396，除 $o(I)$ 次出现外，每个目标有两份各 $h=m^{1-o(1)}$ 条先前行的清单，跨清单的任意两方向满足 398 式 (4)，$P=O(J^2)$。这里 $I=Jm$，$h$ 指 400 的方向清单长度。每份清单去掉距目标不足 $h/2$ 个原出现位置的行，仍余至少 $h/2$ 行。

这批清单按 418 推论 3 取多套不交块。每套对每份清单给出一条求值线，按 418 引理 1 使用 $2M$ 代替 398 中的 $M$ 即可。每套的种子总数至多
$$
              m^{o(1)}m^{1+o(1)}m^{-2/3+\xi}\le m^{1/3+\sigma}.
$$
在每标号上按**原出现序列**每 $\lfloor h/4\rfloor$ 次分一批，末批可短。每套分别在该批为保留目标所选的全部参考行中取原方向差最大的一对。对任一目标，这对原方向到其方向的距离均至多是这对方向差的 $P+1$ 倍，因为该目标自己的两条参考行也在所选行中。两条行至少早于目标 $h/4$ 个位置。

取 $g=8\lfloor h/128\rfloor$。由 398 引理 2，每套中该对估计线的交点在本批每个保留目标 $(i,u)$ 上满足
$$
   |\delta y-s_i\delta x|\le m^C H_{-g}(i,u),\qquad
              |\delta x|\le m^C H_{-g}(i,u)/(F H_i).               \tag{3}
$$
其中 $C$ 固定，$H_{-g}$ 为该标号在目标前第 $g$ 次出现的高度。每标号有保留目标的批数至多 $1+U/\lfloor h/4\rfloor=m^{o(1)}$。**用批号对齐各套的候选表**，省去无保留目标的批，保留同一批号即可同时指定每套的一个候选。

<a id="window"></a>

## 3　在长历史窗口内跳过失败比较

取 $t=\lceil T_0L^6\rceil$，$t=L^{O(1)}$。在每个标号自身的原出现序列中记第 $s$ 次的高度为 $Y_s$。称 $s>t$ 且 $Y_{s-t}\ge Y_s/2$ 的位置为失败。对每行用其自身的带中心及半宽 $H_i/32$ 代入 403 式 (1)，失败数为 $O(I/L^4+JL)=o(I)$。

去掉每标号的前 $g$ 个位置，共 $Ng=o(I)$。如 403 第 2 节，按向前 $t$ 次的**行号差**选档 $w$，用长 $w$ 的行块，当前块编号为 $b$，仍用其中的 $h_b,H_b^+$。若某标号在当前与前两块合计出现超过 $g/2$ 次，去掉其在当前块中这一档的出现。所费仍为 $O(LIt/g)=o(I)$，于是 $Y_{s-g/2}\le h_b$。

再去掉在 $(s-g,s-g/2]$ 内失败位置超过 $g/8$ 个的目标。每个失败位置至多参与 $g$ 个检查，故所费为 $o(I)$。从 $s-g/2$ 开始，当前位置大于 $s-g+t$ 时，若失败则退一位，否则退 $t$ 位。失败步至多 $g/8$ 次，总共退至少 $g/2-t$ 位，故成功步至少 $g/(4t)$ 次。每步高度不增，成功步至少减半，于是
$$
                H_{-g}(i,u)=Y_{s-g}\le 2^{-g/(4t)}h_b .            \tag{4}
$$
只对连续成功的比较链逐位取并会产生过大的损失。这里允许跳过少数失败位置。

<a id="common"></a>

## 4　最后只抽一次批号

由 (3)–(4)，在 403 式 (3) 中可将 $m^{-10}$ 换成 $\epsilon_m=m^C 2^{-g/(4t)}$。照 403 第 3 节先取同一档及一类块，再对每标号独立均匀选一个候选批号，**所有套共用这次选择**。留下的出现只取决于批号。行长、真实窄带、预先排除点对的计数均只在真实标号表上进行，故同一份抽样满足所有套的要求。

403 第 3 节保留的每个合格三元组满足 $e>h_b/16$，三个横距均至少为 $h_b/(320H_i)$。由该节的减斜率残差估计，各套横序不变且 $|\hat e-e|\le22\epsilon_m h_b$。故 (2) 可取 $a_*=\lfloor g/(8t)\rfloor$。同样的论证允许在一个合格三元组中为三个标号分别选不同套。按 403 第 4 节抽取匹配及窗口时，合格性只需检查真实表，误差余量对各套同时有效。$\square$

<a id="english"></a>

## English proof

Assume the hypotheses of 403, Theorem 1, and fix $0<\sigma<1/3$. Its long-row and matching conclusions hold for $m^{2-o(1)}$ reconstructions using pairwise disjoint sets of at most $m^{1/3+\sigma}$ seed labels each. The rows, retained occurrences, good triples, directions, intervals and, when applicable, horizontal windows are common. Each copy has one point per used label, obtained by joins and meets of depth bounded in terms of $\sigma$. For every retained good triple, the true vertical interpolation error $e$ and every reconstructed error $\hat e$ satisfy $|\hat e/e-1|\le 2^{-a_*}$ for some $a_*=m^{1-o(1)}$. Disjointness of seed labels does not imply algebraic independence.

Use $\xi=\sigma/2$ in 400. Keep the marked occurrences of 418 excluding, as in 402, labels of total degree above $U=\lceil\sqrt{J/m}\,L^2\rceil$, $L=\log(2m)$. Apply 396 in original row order to this subtable with the parameters of 400. Except for $o(I)$ occurrences, $I=Jm$, each target has two lists of $h=m^{1-o(1)}$ earlier rows with the cross-list direction bound of 398 (4), $P=O(J^2)$. Removing rows fewer than $h/2$ positions earlier in the original occurrence order leaves at least $h/2$ per list. Use 418, Corollary 3, for these lists. Each disjoint group supplies an evaluation line per list, with $2M$ in place of $M$ in 398, at total seed cost at most $m^{o(1)}m^{1+o(1)}m^{-2/3+\xi}\le m^{1/3+\sigma}$.

At each label batch the original occurrences in groups of $\lfloor h/4\rfloor$, allowing a short last batch. Within each copy take the two selected reference rows of largest original direction difference in each used batch. For every retained target of that batch both directions differ from the target direction by at most $P+1$ times this difference, since the target's own reference pair is among the selected rows. Both references precede the target by at least $h/4$ positions. Put $g=8\lfloor h/128\rfloor$. By 398, Lemma 2, the intersection of the two estimated lines satisfies (3) of the Chinese text with a fixed $C$. This works for the growing lag $g$ by the direct comparison above. Across copies align the candidate lists by their common batch indices. There are at most $1+U/\lfloor h/4\rfloor=m^{o(1)}$ used batches per label.

Set $t=\lceil T_0 L^6\rceil=L^{O(1)}$. Write $Y_s$ for the height of the $s$th occurrence at a given label. Call $s>t$ a failure if $Y_{s-t}\ge Y_s/2$. Applying 403 (1) with each row's own strip center and half-width $H_i/32$ gives $O(I/L^4+JL)=o(I)$ failures. Remove the first $g$ positions per label at cost $Ng=o(I)$. Form the dyadic classes $w$ of row-index gaps to the $t$th preceding occurrence, and blocks indexed by $b$, with $h_b,H_b^+$ as in 403 §2. If the current and two preceding blocks contain more than $g/2$ occurrences at this label, remove its current-block entries of this class. The cost is $O(LIt/g)=o(I)$ as in 403, and now $Y_{s-g/2}\le h_b$.

Discard targets with more than $g/8$ failures in $(s-g,s-g/2]$. Each failure belongs to at most $g$ checks, so this costs $o(I)$. Starting at $s-g/2$, while the position exceeds $s-g+t$, move back one at a failure and $t$ otherwise. There are at most $g/8$ single steps and the total distance is at least $g/2-t$. Hence at least $g/(4t)$ successful steps halve the height, and $Y_{s-g}\le2^{-g/(4t)}h_b$.

Thus 403 (3) holds with $\epsilon_m=m^C 2^{-g/(4t)}$ replacing $m^{-10}$. Follow 403 §3, selecting a common class and residue and choosing just one random batch index per label for all copies. The row sizes, true narrow strips and excluded pairs are tested on the original labels. Every good triple has $e>h_b/16$ and all three horizontal distances at least $h_b/(320H_i)$. The residual calculation of 403 §3 preserves order and gives $|\hat e-e|\le22\epsilon_m h_b$ in every copy, even when copies are selected separately at the three labels. Take $a_*=\lfloor g/(8t)\rfloor$. The same true triples and pair exclusions thus work in the matching and window sampling of 403 §4.
