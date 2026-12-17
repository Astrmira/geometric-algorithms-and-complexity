# 357　一个自由坐标的凸集弱网与三次方程给出的指数

2026-12-17 · [English proof](#english) · [重数抽样](353_counting_all_earlier_translations_in_planar_weak_nets.md#main) · [密度选择](354_density_selection_and_spread_over_recovery_blocks.md#main) · [恢复定理](356_recovery_with_many_block_choices_at_each_position.md#main) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

<a id="main"></a>

## 1　上界

令 $R=1/\varepsilon\to\infty$，$\alpha=0.3532099641\ldots$ 是 $\alpha(1+\alpha)^2=1-\alpha$ 的正根。称一批实坐标有短表示，若它们都是同一组 $R^{o(1)}$ 个任意实参数的有理函数，分子分母均为次数有固定上界、每个系数用 $R^{o(1)}$ 位的整系数多项式，实际分母非零。允许改变仿射坐标。

**定理 1。** 平面任一有限支撑概率测度，若横坐标有短表示，纵坐标任意，则对全体凸集存在大小至多
$$
                       \boxed{R^{1+\alpha+o(1)}}                    \tag{1}
$$
的弱 $\varepsilon$ 网。不限制横向间距比。固定维数 $d\ge2$，若 $d-1$ 个坐标合在一起有短表示，最后一坐标任意，则相应上界为 $R^{d-1+\alpha+o(1)}$。

[301](301_planar_weak_nets_without_horizontal_spread.md#main) 的平面指数为 $\sqrt2$。这里改进的是不要求控制间距比的情形。若横坐标是 $R^{o(1)}$ 位有理数，[287](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md#main) 仍有较小的指数 $(1+\sqrt{17})/4$。任意实横坐标不一定有短表示，手册第 2 问的平面紧阶仍开放。

## 2　行可以剪短多少

先考虑平面等权标号表。固定 $\alpha<a<1/2$，$p=1+a$，$\eta>0$ 充分小。由 [301 第 2 节](301_planar_weak_nets_without_horizontal_spread.md#entropy)，正横距占 $R^{o(1)}$ 档。用 [353 命题 1](353_counting_all_earlier_translations_in_planar_weak_nets.md#main)，取 $M=\lceil R^{p+\eta}\rceil$。若得到网就已足够。否则有 $M$ 行，行长 $K$，$K\ge L^{20}(n_0/K)^a$，$n_0/K\le R^{1+o(1)}$，$L=\log(2R)$。

在这些行中按 [354 引理 1](354_density_selection_and_spread_over_recovery_blocks.md#main) 取子表。得到 $N=rm$ 个标号、$J$ 行、行长 $m$，且
$$
            m\ge L^{20} r^a,\qquad T=K/m,\qquad
            D=J/r\ge T r^a R^{\eta/2}.                            \tag{2}
$$
满足 [356 式 (2)](356_recovery_with_many_block_choices_at_each_position.md#main)。特别地，若一批行各有 $(1-o(1))m$ 项落在标号集 $W$ 中，这批行占比至多 $(1+o(1))(|W|/N)^p$。删项后行跨度只会减小，故仍有 353 的斜率界，重数估计也仍然适用。

<a id="first"></a>

## 3　前半行的高度

置 $\tau=H_{\lfloor J/2\rfloor}$。有一个标号集 $U$，对每个 $u\in U$ 都可由总共 $s$ 个种子真高度，使用真实横坐标、固定深度的二点仿射插值或外推，得到误差至多 $C_*\tau$ 的估计 $\widehat y_u$，且
$$
            (s+1)T\le D R^{-c},\qquad
            |U|\ge N(1/2-o(1))^{1/p}                              \tag{3}
$$
对某个固定 $c>0$ 成立。

若 $r\ge R^{\eta/4}$，则 $R^{o(1)}=r^{o(1)}$，各参数在 $r$ 的固定次幂内。对前半行使用 [300 第 2–4 节](300_two_horizontal_scales_for_stable_interpolation.md#patch)，斜率误差参数取 $5\tau$，把其中的三位置恢复换成 [356 定理 1](356_recovery_with_many_block_choices_at_each_position.md#main)。具体地，每行去掉两端各 $\lfloor m/\log(2r)\rfloor$ 项构成中段，选出三个位置及两种横距尺度 $d_0,W_0$。按这对尺度分成 $r^{o(1)}$ 组，各组只用中段与三个位置的并。删项、分组均保留原计数上界。新恢复定理仍用同样两种证明，位置精度仍分别为 $d_0/W_0,d_0/W_0,1$ 乘固定倍的 $\tau$。短路只输出普通精度。每个种子行用两个真高度。合计 $s\le r^{a-\nu+o(1)}$，前半行除 $o(J)$ 行外，整段中段可估计。每标号最终只固定一份普通估计。若 $r<R^{\eta/4}$，每当某前半行尚有至少 $m/L$ 项未覆盖，取它的两个极端标号作种子，插值整行，用至多 $2rL$ 个种子，窄带即保证误差。于是两种情形均由 (2) 和近整行的占比界得到 (3)。

<a id="second"></a>

## 4　后半行的记录

对 $u,v,z\in U$ 且 $x_u\le x_z\le x_v$、$x_u<x_v$，记 $E_{uvz}$ 为 $z$ 的高度减去用 $u,v$ 插值得到的高度。估计误差至多 $F=\max(1,2C_*)\tau$。由 [301 的算术估计](301_planar_weak_nets_without_horizontal_spread.md#entropy)，非零 $|E_{uvz}(\widehat y)|$ 只占 $s R^{o(1)}$ 个二进档。这里每个估计对种子高度保持线性，分母只涉及横坐标。清分母后，分子是种子乘有界次参数单项式的整系数组合，分母是参数单项式的整系数组合。两边分别用子集和计数即可。

按 $[h]=\lfloor\log_2 h\rfloor$ 分档。把 $[\tau]$ 到 $\lceil\log_2(128F)\rceil$ 以及距每个上述残差档至多十的档标出。标出的各档各为一组，未标出的按连续段成组。后半行按 $[H_i]$ 分为至多 $(s+1)R^{o(1)}$ 组，组内沿用原顺序。

置 $t=\lceil TL^5\rceil$。在每个组中，处理当前行时，令 $A$ 为它与 $U$ 的交中在本组此前已出现至少 $t$ 次的标号。断言
$$
                         |A|\le C(KL^2/t+L)<m/(2L).                \tag{4}
$$
第二个不等式由 $m\ge L^{20}$ 得出。单个标出档内，此前的高度都大于 $H_i/2$，对当前行的窄带用 [353 式 (1)](353_counting_all_earlier_translations_in_planar_weak_nets.md#main) 即得。对未标出的组，令 $T_0$ 为组内首次出现的高度，$T_0>128F$。若 (4) 第一个不等式失败，则 $A$ 不能落在任一竖直半宽 $T_0/16$ 的带内，因为每项都有 $t$ 次平移量至少为 $T_0$ 的先前使用。取 $A$ 中的最左、最右项 $u,v$，存在 $z\in A$ 使
$$
         T_0/16<|E_{uvz}(y)|\le2H_i/100,\qquad
         T_0/32<|E_{uvz}(\widehat y)|<H_i.
$$
故估计残差档至少为 $[T_0]-5$，至多为 $[H_i]$，从而本组中有标出档，矛盾。

所以后半行中，每个与 $U$ 交至少 $m/L$ 项的行都消耗本组内至少 $m/(2L)$ 次标号的前 $t$ 次出现。每组只有 $tN$ 次可用。这样的行数至多
$$
                   (s+1)R^{o(1)}\,2rLt=o(J)                        \tag{5}
$$
由 (3) 成立。这就是 $T=K/m$ 在密度选择和重数抽样中相消的地方。用近整行占比界于 $U$ 的补集，得 $N-|U|\ge N(1/2-o(1))^{1/p}$，与 (3) 矛盾，因为 $2(1/2)^{1/p}>1$。

故 353 中只能得到网，令 $\eta$ 趋零、$a$ 下降到 $\alpha$ 即得 (1)。对一般权重取总变差小于 $1/(2R)$ 的有理逼近，复制标号并以 $2R$ 应用。高维情形用 [302 第 3 节](302_weak_nets_over_finitely_many_real_parameters.md#transfer) 的截面传递。该论证只在根节点代入一次平面估计，截面所需的短表示由同一组参数经固定次四则运算给出，沿自由坐标平移副本不会改变参数条件。所得幂次是 $d-2+1+\alpha$。$\square$

[有限精确核验](../experiments/verify_translation_multiplicity_and_block_choices.py)覆盖 72,360 次平移次序比较、29,790 次区域包含、120 张密度最大化表（其中 55 张发生剪短）、213,566 项再剪比较、65,808 种叶位填法和 22,350 个有理分割区间。这些计算只检查证明中的有限步骤。

<a id="english"></a>

## English proof

Let $R=1/\varepsilon$ and $\alpha=0.3532099641\ldots$ be the positive root of $\alpha(1+\alpha)^2=1-\alpha$. In some affine coordinates suppose the abscissae are rational functions of a common list of $R^{o(1)}$ arbitrary real numbers. The numerators and denominators are integer polynomials of fixed bounded degree with $R^{o(1)}$ bits per coefficient and all denominators used are nonzero. Ordinates and horizontal spread are unrestricted. We prove a weak $\varepsilon$-net bound of $R^{1+\alpha+o(1)}$ for all convex sets and all finitely supported probability measures in the plane. In fixed dimension $d$ with a joint representation of this kind for $d-1$ coordinates the bound is $R^{d-1+\alpha+o(1)}$. This improves the exponent of [301](301_planar_weak_nets_without_horizontal_spread.md#main) without a spread restriction. [287](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md#main) remains stronger for short rational abscissae. The general planar order remains open.

Start with equal weights. Fix $\alpha<a<1/2$, $p=1+a$ and a small $\eta>0$. Positive horizontal gaps occupy $R^{o(1)}$ dyadic bins by [301, Section 2](301_planar_weak_nets_without_horizontal_spread.md#entropy). Apply [353](353_counting_all_earlier_translations_in_planar_weak_nets.md#main) with $M=\lceil R^{p+\eta}\rceil$. Its net alternative suffices. Otherwise apply [354, Lemma 1](354_density_selection_and_spread_over_recovery_blocks.md#main) to the resulting $M$ rows of size $K$ on $n_0$ labels, using $K\ge L^{20}(n_0/K)^a$ and $n_0/K\le R^{1+o(1)}$, $L=\log(2R)$. This gives $J$ rows of size $m$ on $N=rm$ labels satisfying (2) above and [356, (2)](356_recovery_with_many_block_choices_at_each_position.md#main). In particular the fraction of rows having $(1-o(1))m$ labels in $W$ is at most $(1+o(1))(|W|/N)^p$. Shrinking a row only decreases its span, so the slope bound and the multiplicity estimate of 353 still hold.

Put $\tau=H_{\lfloor J/2\rfloor}$. We obtain (3) for some constant $c>0$, where $U$ is a set of labels whose ordinates can be estimated to error $C_*\tau$ from $s$ true seed ordinates by bounded-depth affine interpolation or extrapolation with the actual abscissae. If $r\ge R^{\eta/4}$, the parameters have polynomial size in $r$ and the horizontal bin count is $r^{o(1)}$. Use [300, Sections 2–4](300_two_horizontal_scales_for_stable_interpolation.md#patch) on the first half with slope error parameter $5\tau$, replacing the three-position recovery theorem by [356](356_recovery_with_many_block_choices_at_each_position.md#main). Keep the middle after trimming $\lfloor m/\log(2r)\rfloor$ labels at each end, together with the three positions. Group rows by the two chosen horizontal scales $d_0,W_0$. There are $r^{o(1)}$ groups, each retaining the same counting bounds. The two certificates are unchanged, with error scales $d_0/W_0,d_0/W_0,1$ times a constant multiple of $\tau$ for the three positions. Paths give ordinary precision only. Two seed heights per seed row give $s\le r^{a-\nu+o(1)}$. All but $o(J)$ first-half rows have their entire middle estimated. Keep one ordinary estimate per label. If $r<R^{\eta/4}$, whenever a first-half row still has $m/L$ uncovered labels or more, use its two extreme labels as seeds and interpolate the row. This takes at most $2rL$ seeds with error controlled by the band width. In either case (2) and the near-full-row bound give (3).

For $u,v,z\in U$ with $x_u\le x_z\le x_v$ and $x_u<x_v$, let $E_{uvz}$ be the height at $z$ minus the height interpolated from $u,v$. Its error is at most $F=\max(1,2C_*)\tau$. By the arithmetic estimate of 301 the nonzero absolute estimated residuals occupy at most $s R^{o(1)}$ dyadic bins. The numerator after clearing denominators is linear in the seed heights with bounded-degree parameter polynomials as coefficients, and the denominator uses only the horizontal parameters. The subset sum bound applies separately to both.

Write $[h]=\lfloor\log_2 h\rfloor$. Mark all bins from $[\tau]$ through $\lceil\log_2(128F)\rceil$ and those within ten of any estimated residual bin. Group the second-half rows by $[H_i]$, using a separate group for each marked bin and one for each consecutive run of unmarked bins. There are at most $(s+1)R^{o(1)}$ groups. Preserve order in each.

Set $t=\lceil TL^5\rceil$. In a row take $A$ to consist of the labels in $U$ already used at least $t$ times earlier in its group. We claim (4). The second inequality follows from $m\ge L^{20}$. For a marked bin, the earlier heights exceed $H_i/2$, so use the row band in [353, (1)](353_counting_all_earlier_translations_in_planar_weak_nets.md#main). In an unmarked group let $T_0$ be the first height in the group, so $T_0>128F$. If the first inequality in (4) fails, $A$ cannot lie in a band of vertical half-width $T_0/16$, since each label has $t$ earlier uses of shift at least $T_0$. Taking the leftmost and rightmost labels $u,v$ in $A$ gives some $z\in A$ with $T_0/16<|E_{uvz}(y)|\le2H_i/100$. The estimated absolute residual is between $T_0/32$ and $H_i$. Its bin is at least $[T_0]-5$ and at most $[H_i]$, forcing a marked bin in this group.

Every second-half row with at least $m/L$ labels in $U$ therefore uses at least $m/(2L)$ of the first $t$ occurrences of labels in its group. Only $tN$ are available per group. By (3) the number of such rows is bounded by (5). The near-full-row estimate on the complement of $U$ gives $N-|U|\ge N(1/2-o(1))^{1/p}$, contradicting (3) since $2(1/2)^{1/p}>1$. This proves (1) by taking $\eta$ arbitrarily small and $a$ arbitrarily close to $\alpha$ from above.

For arbitrary weights approximate in total variation to within $1/(2R)$ by rational weights, replicate labels and use parameter $2R$. In higher dimensions [302, Section 3](302_weak_nets_over_finitely_many_real_parameters.md#transfer) uses the planar bound only at the root. Section coordinates need only a bounded number of field operations on the same parameters, and separating copies along the free coordinate preserves the restrictions. This adds $d-2$ to the planar exponent. $\square$
