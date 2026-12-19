# 712　新行给出一端，分批从终点反向按二次幂取样

2026-12-19 · [English proof](#english) · [两端查表](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#main) · [嵌套名单](638_sharp_cuttings_on_histogram_components_by_nested_roof_prefixes.md#nested) · [有质量的上尾](674_exponential_tail_for_the_excess_over_observed_contacts_at_weighted_anchors.md#main) · [原分批](694_one_nested_list_for_each_new_row_of_a_moving_base.md#main) · [裁开的两树](711_clipping_two_independent_sweeps_at_a_shared_fold.md#order)

<a id="main"></a>

## 1　不需要提前知道另一头

对 711 使用**整条有共同严格内部折线的路径**。两树都计，以下写上树。对节点 $X$ 的每个 $d<w\le t_X$，设
$$
         x_X(w)=p\#\{i:\partial T_i\cap Y_X(s_X,w)\ne\varnothing\}.
$$
名单使用裁开以前的整个区间，从 $s_X$ 起。另在 $\ell_X=0$ 的节点列一份 $x_X(t_X)$。

**定理 1。** 允许看样本自选共同内部线，存在绝对常数 $c>0$ 使
$$
 \boxed{\displaystyle
    \mathbb E\sum_X\left(\sum_{d<w\le t_X}e^{cx_X(w)}
                 +{\bf1}_{\ell_X=0}e^{cx_X(t_X)}\right)=O(N).} \tag{1}
$$
有固定初次截短上限时，常数可依赖该上限。

**证明。** 先取正长度处的每个 $w$。其轴为外线 $w$ 所在真交段。由 711 第 3 节，行 $w-1$ 的两端各有一道外露红小边。在 $G$ 减半的表上，从两边各取这一小边对岸的单格端线记录，并给墙线与入射方向。两项同时以统一正概率读回，表长期望 $O(N)$，见 633、648、652。这两项在轴上的位置之间就是此行段。一次只用一行，故按空间位置和局部扇区计，全部区间的重数有绝对界。两树可分开计。

现在固定小表的两项，已知两条侧线、$w$ 和向内支撑。列出所有沿这两条侧线向内的候选终线，条件同 638 第 2 节。要求真上沿以所给支撑起步、连续凹、在普通真换面处取低者，矩形内没有原真边和真三面点。实际 $s_X$ 可列，因为删纯标记不改真面。公共开部的上沿按 636 唯一，两道终线不相交，所得矩形按包含排序。向内延长时原图拼真屋面给出凹上界，故这里的整个 $Y$ 以及原边名单都嵌套。

给定 $z>0$，取 $p$ 倍名单大小至少 $z$ 的**第一个**候选。若一份成功读法给出 $x_X(w)\ge z$，这个固定名单没有标记原边。条件于小表，概率至多 $e^{-z/4}$。如 634，轴区间含小记录超过 $k$ 的成功读法至多 $C M/k$，其余至多枚举 $C M k^2$ 份，$M$ 为小表长。同一读法只能给常数个使用，因为行在本向只加一次。取 $k=\lceil e^{z/32}\rceil$，由成功概率下界转回大样本，积分得正长度部分。这里**不必**报告 $f$ 或确认候选终线是最大下端。

<a id="ties"></a>

## 2　空批也要有记录

若 $d=t_X$，就在 $t_X$ 轴上读两侧。对岸若早于 $t_X$ 停止，或已在路径外，用末行的对岸单格。若恰在 $t_X$ 停止，用它在该墙的端线。两种记录均在小表内，且未要求左、右用同一种来源。

以 $k_X$ 记 $X$ 中满足 $b_i=t_X$ 的块数。按 $2^j\le k_X<2^{j+1}$ 分档。在同一档，含同一个末行单位且同一终线的节点不能严格嵌套。因为沿着相同终线向下一级，中位取法使出现次数至少减半。沿树一旦上端升高就不能退回。在同一道空间轴上逐点只有常数个入射末行单位。因此每档查找区间重数有统一上界。该档节点所数的中位候选块集两两不交，不同终线对应不同上端，同终线按刚才的论证。该档节点数期望至多 $C2^{-j}N$。

逐档用第 1 节的嵌套检验，每档的指数和期望至多 $CN$。指数减半，用柯西不等式与节点数合并后为 $O(2^{-j/2}N)$，求和得到 (1)。$\square$

<a id="batches"></a>

## 3　用少数批次保留行数乘子

令 $\ell=\ell_X>0,\ t=t_X$。对所有满足 $2^j\le\ell$ 的整数 $j\ge1$，各在
$$
                    \{w:2^{j-1}\le t-w<2^j\}
$$
均匀选一个位置。按 $j$ 递减使用，再加终点 $t$。节点共 $1+\lfloor\log_2\ell\rfloor$ 批。若 $[v,w)$ 是一批，$w$ 落在大小 $2^{j-1}$ 的表中，则 $w-v\le 4\cdot 2^{j-1}$，包括第一批。终点所在批长一。

因此，条件于原表，
$$
        \mathbb E_{\rm 批}\sum_{[v,w)}(w-v)e^{c x_X(w)}
              \le 4\sum_{d<w\le t} e^{c x_X(w)}.
$$
各表不交。用 (1) 得
$$
 \boxed{\displaystyle
       \mathbb E\sum_{X,\,[v,w)}(w-v)e^{c x_X(w)}=O(N).}          \tag{2}
$$
这一步也可以确定地在每张表中取 $x_X(w)$ 最小者，同一个不等式成立。

这里用 $Y_X(s_X,w)$ 来给当前整批收费，包含位于 $f$ 的另一侧而实际不取出的部分。若只在节点最后一次检验 $x_X(t_X)$，(1) 并未给出带 $\ell_X$ 乘子的结论。

<a id="english"></a>

## English proof

On whole paths of Note 711 choose the common internal fold arbitrarily. Use both trees, writing the upper one. For each $d<w\le t_X$ let $x_X(w)$ be $p$ times the number of original edge labels meeting the full $Y_X(s_X,w)$ before clipping. Add the terminal test also when $\ell_X=0$. Then
$$
     \mathbb E\sum_X\left(\sum_{d<w\le t_X}e^{cx_X(w)}
                     +{\bf1}_{\ell_X=0}e^{cx_X(t_X)}\right)=O(N).
$$

For a new row use the true run of $w$ as axis. Both ends have an opposing singleton at the exposed unit of row $w-1$. Read both selected end records and the wall lines on the table with $G$ halved. This succeeds with constant probability by Notes 633, 648 and 652. The expected table size is $O(N)$ and the lookup intervals have bounded depth, since each row run is added once.

With both records fixed, enumerate possible opposite ends on those wall lines as in Note 638. The continuous concave true roof starts with the specified support and takes the lower support at ordinary crossings. It has no true original edges or true triple points. The actual opposite end is among the candidates. Uniqueness on common interiors and disjointness of distinct end folds order the rectangles by inclusion. Extending the shorter hull by the true roof gives a concave upper bound on the longer hull. The full layers and original edge lists are thus nested. To test a threshold $z$ use only the first list with scaled size at least $z$. This fixed list must contain no marks, an event of probability at most $e^{-z/4}$ given the small table. If its size in records is $M$, at most $CM/k$ successful lookups span more than $k$ records, and at most $CMk^2$ short readings need testing. The multiplicity of a reading is bounded. Take $k=\lceil e^{z/32}\rceil$, transfer by the success probability and integrate. The lookup never needs the shared fold.

When $d=t_X$, read the two ends on the $t_X$ axis. An earlier stop or path boundary supplies an opposing singleton. An adjacent block ending at $t_X$ supplies its own end record. Group nodes by $2^j\le k_X<2^{j+1}$, with $k_X$ the number attaining the minimum. In the same class, two nested nodes cannot have the same terminal row, since choosing a median at least halves the count while the terminal stays fixed. The terminal can only increase. Thus each class has bounded lookup depth by local incidence. Its sets of minimizing blocks are disjoint, giving $O(2^{-j}N)$ nodes in expectation. The previous argument gives $O(N)$ for the exponential sum in each class. Halve the exponent and sum by Cauchy–Schwarz.

For $\ell=t_X-d>0$ choose one end $w$ uniformly from every set $2^{j-1}\le t_X-w<2^j$ with $j\ge1$ and $2^j\le\ell$. Use the choices in descending order of $j$, then $t_X$. The length of a batch ending in a set is at most four times its cardinality, including the first batch. The terminal batch has length one. The sets are disjoint, so
$$
          \mathbb E\sum_{X,[v,w)}(w-v)e^{cx_X(w)}=O(N).
$$
Minimizing $x_X(w)$ in each set gives the same conclusion deterministically. This uses only $1+\lfloor\log_2\ell\rfloor$ batches per nonempty node.
