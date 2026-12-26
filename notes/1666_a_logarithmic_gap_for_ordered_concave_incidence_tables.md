# 1666　有序凹关联表必须损失一个对数幂

2026-12-26 UTC · 手册第 2 问 · [跨段传递](1665_transferring_horizontal_separation_between_disjoint_intervals_of_rows.md#main) · [两侧传播](746_polynomial_values_on_expanding_tables_of_approximate_lines.md#main) · [小代数模型](1656_algebraic_height_and_an_exactness_threshold_for_approximate_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>
## 1　要排除的表

**定理。** 不存在趋于无穷的参数 $m$ 及一列满足 [1664 结论](1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#main) 的表。这里 $L=\log(2m)$，两侧规模为 $m^3 L^{o(1)}$，行长 $d=mL^{o(1)}$，$u=mL^{o(1)}$。只需其历史上界 $O(uL/a+L)$。特别地，对任一固定历史常数，若各规模与 $u$ 的上下偏差均限于因子 $L^\epsilon$，就有某个固定 $\epsilon>0$ 使这些表在充分大时不存在。

最后一句由反设中依次取 $\epsilon\downarrow0$ 得到。以下排除所述序列。证明只在辅助步骤允许 $m^{o(1)}$ 级损失，进入小代数模型的主表始终保有 $L^{o(1)}$ 级精度的规模估计。

## 2　共同标号与统一宽度

用 [1662 引理 1](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) 的关联界。若行数为 $J$，度至少 $t$ 的点共占 $O(J+J^2/t^2)$ 条旗，$t$ 大于绝对常数时成立。故可将两侧最大度截到 $mL^{o(1)}$ 并保留至少一半旗。在 [749 §1–2](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#time) 中此时可取所有粗因子 $H_0=L^{o(1)}$。具体地，若两侧标号及行子集大小为 $am^3,bm^3$，旗数除以 $m^4$ 后满足
$$
       e\le H_0\min\{(ab)^{3/5},(ab)^{2/3}+(a+b)/m\}.
$$
第一项由最大度和第二项插值得到。令 $H_0\to\infty$ 也控制总规模、最大度及总旗数下界 $m^4/H_0$，分成 $\lceil H_0^{40}\rceil$ 个均衡的连续行段。将每点指派给自身次数最多的一段，按第一项及赫尔德不等式，这些指派次数之和为 $o(m^4/H_0)$。由 [749 引理 2](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#time) 取五段
$$
                              E,\ Z,\ W,\ T,\ F
$$
及 $m^3 L^{o(1)}$ 个共同标号 $U$，每个标号在每段至少出现 $m L^{-o(1)}$ 次。这里只需把五段的位置固定，至多付 $\lceil H_0^{40}\rceil^5$。

写 $\tau=\max_E H_i,\ H_-=\min_W H_i,\ H_+=\max_W H_i,\ H_F=\min_F H_i$，并置
$$
        G=\min\{\ln(H_-/\tau),\ln(H_F/H_+)\},\qquad
                        w=\exp(-G/m^{0.0004}).
$$
取达到最小值的一侧，分别令 $D=Z$ 或 $T$。这一辅助段的全部对数高度跨度至多 $G$。由 [1665](1665_transferring_horizontal_separation_between_disjoint_intervals_of_rows.md#main)，$G\ge m^{1-o(1)}$，且在 $E,W,F$ 上删至多 $m^{4-\Omega(1)}$ 次出现后，每行长 $w$ 的横区间至多含 $m^{0.002}$ 项。删去在任一段丢失一半以上次数的标号，剩余共同标号及其三段次数仍有原量级。下文沿用 $U$。

## 3　早期密度与方向分散

对 $E$ 与 $U$ 用 [749 引理 3](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#maximize)，可取粗因子 $H=L^{o(1)}$。得到主表，点数 $N$、行数 $J$ 各为 $m^3L^{o(1)}$，旗数 $m^4L^{o(1)}$，两侧最小度至少 $m L^{-o(1)}$。在主表重新归一化后，每对占比 $a,b$ 的子集的旗占比至多
$$
                                (ab)^{11/20}.                         \tag{1}
$$
因此主表连通。记 $n=N+J$。在每行取两端的弦为直线，行内竖直误差至多 $\tau$。

先看 $F$ 中这些点的出现。对每点去掉本段最早的一半，保留它们作为历史。某行有 $m^{1-o(1)}$ 个余项，各有 $m^{1-o(1)}$ 次高度至少 $H_F$ 的历史。由历史上界，半宽 $H_F/16$ 的任意仿射带在这些项中至多含 $m^{o(1)}$ 个。用横向两端的弦，得一项的内插误差大于 $H_F/16$。

设早期弦斜率极差为 $S$。减去最小斜率乘 $x$，沿主表连通路径，纵向振幅至多 $n(S+2\tau)$，而上述内插误差不变。故 $S\ge H_F/(32n)$。平移纵坐标并除以 $S$，所有高度和误差同步缩放，仍用原符号。于是
$$
  |Y|,|b_i|\le 3n,\quad 0\le s_i\le1,\quad H_F\le32n,\quad
                    \tau\le H_- e^{-G},\qquad H_+\le32n e^{-G}.    \tag{2}
$$
前两个坐标界用于主表。由于有两条早期弦相差单位斜率且各自横距至少 $w$，$Y$ 与任何仿射函数的一致距离至少 $w/4$。

令 $\omega=(2m/w)^{-\log^2(2m)}$。则 $\log(1/\omega)\le G/m^{0.0003}$。以下核对 [954 §3–4](954_simultaneous_power_spread_in_rows_and_pencils.md#main) 的传播在本尺度可用。任取一长 $\omega$ 的方向区间，按共点把其中行分成分量。对其左端 $s$，每个分量上 $Y-sx$ 的振幅至多 $2n(\omega+\tau)$。若分量含至少 $m^{2.003}$ 个点，从这些点开始标记。标记点占比 $a$ 时至少承担 $(11/20)a$ 的旗；有至多 $m^{0.002}$ 个标记点的行共至多占 $m^{-0.998+o(1)}=o(a)$。其余行占比由 (1) 至少为 $c a^{9/11}$，各能用两个相距至少 $w$ 的标记点插值。把它们的全部邻点标出，点占比至少为 $c' a^{9/11}$。保留旧标记，在 $O(1+\log\log m)$ 轮内达到固定正比例。每轮把误差加上 $2\tau$ 后至多再乘 $8/w$。

因此在该正比例上 $Y-sx$ 减去同一常数后是 [746 引理 1](746_polynomial_values_on_expanding_tables_of_approximate_lines.md#main) 的可忽略量。主表有 (1)，逐行的横向重数占比趋于零，且 $\tau$ 也可忽略，故全表均如此，与 $w/4$ 的下界冲突。每分量的点数 $A$ 因而小于 $m^{2.003}$。若行数为 $D'$，逐行最小度及关联界给
$$
    D'\le m^{o(1)}(A^2/m^3+A/m)\le m^{1.006+o(1)} .
$$
分割方向轴为宽 $\omega$ 的半开格，各格按分量在点侧剪掉局部度至少 $m^{0.006}$ 的全部旗。按本篇开头的高次数估计，代价
$$
       O\left(\sum (D'+(D')^2/m^{0.012})\right)
                               \le m^{4-0.006+o(1)} .
$$
这里每行只付一次。于是每束任意长 $\omega$ 的闭区间至多有 $2m^{0.006}$ 行。可再删去损失超过一半的点及其旗，代价同阶，保留各点的早期次数下界。无需重算弦。

## 4　七点检验与矛盾

对这份早期表以间距参数 $\omega$、坐标界 $4n$ 用 [1660 定理 1](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main)。两侧共同邻居数至多一，局部重数至多 $2m^{0.006}$，小度参数为 $m^{1+o(1)}$，由 (2) 误差条件成立。再删 $m^{4-1/8+o(1)}$ 旗，得到真间距 $\omega'$，其中
$$
         B=16n/\omega',\qquad \log B\le G/m^{0.0002}.
$$
旗数仍为 $m^4 L^{o(1)}$。取 $M=\lceil\max(N,J)^{1/3}\rceil$，密度下界 $\Delta=L^{-o(1)}\le1$，使旗数至少 $\Delta M^4$。由 $4\tau<(\omega')^2$ 及 [1305](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply)，有两个方向的割线表示。以局部重数一和半径 $\omega'/4$ 用 [1656 定理 1](1656_algebraic_height_and_an_exactness_threshold_for_approximate_incidence_tables.md#english)。置
$$
    \ell=1+\log\log(4M),\qquad P=(C/\Delta)^C,\qquad
                  V=e^P(\log(4M))^C=m^{o(1)}.
$$
最后一步用 $P=L^{o(1)}=o(\log m)$。有 $M\ge P$ 和 $\tau\le B^{-2C\ell}$。在至少 $m^3L^{-o(1)}$ 个模型点上，回到现仿射图的位移至多
$$
             B^{O(\ell)}\tau \le H_- e^{-G/2}.                      \tag{3}
$$
对于模型点的有序标架 $F_0$，把它送至三个坐标点及全一向量，再将所测三点各除以一个最大模分量。所得行列式的模 $D_{F_0}$ 若非零，至少为 $e^{-V}$。这是 [1658 §2](1658_precision_for_unbalanced_incidence_tables_and_an_invariant_of_seven_points.md#english) 的有界次有理读法，在 1656 中相应增大绝对常数即可。它与初图无关。

验证这些标号在 (3) 位移后必有更小的非零读数。参照 [1333 §2](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#small)，用第三节剪完方向后的表，允许使用随后为制造真间距删掉的旗。所测点集在 $E$ 有 $m^4 L^{-o(1)}$ 旗。扔掉其上不足 $m^{1/2}$ 项的行，仍能选到一个点有至少 $m^{1-o(1)}$ 条长行通过。选其中方向相差至少 $\omega$ 的两行，每行另选两点，与中心点及同一行另一个点的横距都至少 $\omega$。四点互异。将其移到过中心点且依所选方向的两直线上，所需竖直位移至多 $2\tau$。四点的任意三阶仿射子式的模均至少 $\omega^3$，因为它等于一个行内横距、另一行上一点到中心的横距和两斜率差三者之积。

在 $W$ 中同样只看模型所用标号，照第三节对 $F$ 的历史论证取得一条长行，并取两端及偏离弦超过 $H_-/16$ 的一点。两端横距至少 $w$，行本身在半宽 $H_+/100$ 的带内。因此三点行列式的模在 $[wH_-/16,H_+/50]$ 内。返回实际点并施加 (3) 后，行列式变化均为 $O(n(\tau+H_-e^{-G/2}))$，同时是 $o(\omega^3)$ 和 $o(wH_-)$。故前三段所得的四点成为标架，所有子式的模至少 $\omega^3/2$，另三点的行列式模非零且至多 $H_+$。按余子式公式，标架变换及其逆的范数均至多 $(n/\omega)^{O(1)}$。于是
$$
                    0<D_{F_0}\le(n/\omega)^{O(1)}H_+
                               \le e^{-G/2}<e^{-V},
$$
矛盾。$\square$

<a id="english"></a>
# A logarithmic gap for ordered concave incidence tables

**Theorem.** There is no sequence of ordered tables satisfying the conclusion of [Note 1664](1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#english) with $L=\log(2m)$, side sizes $m^3 L^{o(1)}$, row length $mL^{o(1)}$, $u=mL^{o(1)}$ and history bound $O(uL/a+L)$. In particular, for a fixed history constant, restricting all deviations to factors $L^\epsilon$ excludes such tables for some fixed $\epsilon>0$ and all large $m$, by taking a diagonal sequence otherwise.

**Common labels.** From [Note 1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#english), labels of degree at least $t$ account for $O(J+J^2/t^2)$ flags above a constant threshold, for $J$ rows. Cap the maximum degrees at $m L^{o(1)}$ keeping at least half the flags. In [Note 749, Sections 1–2](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#time) all auxiliary factors can now be taken $H_0=L^{o(1)}$. Indeed on sides $am^3,bm^3$ the count divided by $m^4$ is at most $H_0\min((ab)^{3/5},(ab)^{2/3}+(a+b)/m)$ by the degree cap and incidence bound. Take $H_0\to\infty$ also bounding the size factors and giving at least $m^4/H_0$ flags. Cut into $\lceil H_0^{40}\rceil$ successive balanced intervals. The sum of each label's largest interval count is $o(m^4/H_0)$ by the first estimate and Hölder. Lemma 2 there gives five ordered intervals $E,Z,W,T,F$ with $m^3L^{o(1)}$ common labels $U$, each occurring at least $mL^{-o(1)}$ times in every interval.

Let $\tau,H_-,H_+,H_F$ denote the maximum height in $E$, minimum and maximum in $W$, and minimum in $F$, respectively. Take
$$
           G=\min(\ln(H_-/\tau),\ln(H_F/H_+)),\qquad
                            w=\exp(-G/m^{0.0004}).
$$
Use $D=Z$ or $T$ inside the smaller gap. By [Note 1665](1665_transferring_horizontal_separation_between_disjoint_intervals_of_rows.md#english), $G\ge m^{1-o(1)}$. In $E,W,F$ dropping $m^{4-\Omega(1)}$ flags ensures at most $m^{0.002}$ entries per row per horizontal interval of length $w$. Discard labels losing over half the occurrences in any of these three intervals. The sizes retain their logarithmic precision.

**Normalization and directions.** On $E$ and $U$ apply Lemma 3 of [Note 749](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#maximize) with $H=L^{o(1)}$. The main table has $N,J=m^3L^{o(1)}$ points and rows, $m^4L^{o(1)}$ flags, minimum degrees at least $mL^{-o(1)}$ and flag fraction at most $(ab)^{11/20}$ in every rectangle of side fractions $a,b$ as in (1). In particular it is connected. Take the endpoint chords with error at most $\tau$ and write $n=N+J$.

In $F$ omit the first half of each remaining point's occurrences, retaining them for history. Some row has $m^{1-o(1)}$ remaining entries with $m^{1-o(1)}$ earlier uses at heights at least $H_F$. Any band of half-width $H_F/16$ contains only $m^{o(1)}$ such entries. Hence there is an interpolation error above $H_F/16$ relative to the extreme entries. For early chord slope range $S$, subtract the minimum slope times $x$. The vertical oscillation is at most $n(S+2\tau)$ along connected paths. Thus $S\ge H_F/(32n)$. Translate and divide heights by $S$, retaining notation. We have $|Y|,|b_i|\le3n$, $0\le s_i\le1$, $H_F\le32n$, $\tau\le H_-e^{-G}$ and $H_+\le32n e^{-G}$ as in (2). The distance of $Y$ from affine functions is at least $w/4$ in sup norm by two endpoint chords of slope difference one and spans at least $w$.

Put $\omega=(2m/w)^{-\log^2(2m)}$, so $\log(1/\omega)\le G/m^{0.0003}$. As in [Note 954](954_simultaneous_power_spread_in_rows_and_pencils.md#english), in a slope interval of length $\omega$ and left end $s$, each component of rows connected by shared labels has oscillation at most $2n(\omega+\tau)$ for $Y-sx$. If a component has at least $m^{2.003}$ points, mark them. For marked fraction $a$, at least $(11/20)a$ of the flags are marked, while rows with at most $m^{0.002}$ marks account for at most $m^{-0.998+o(1)}=o(a)$ in total. By (1) a fraction at least $c a^{9/11}$ of the rows thus allows interpolation from two marks at distance at least $w$. Marking their neighbors gives at least $c'a^{9/11}$ of the points. Keeping old marks gives a constant fraction in $O(1+\log\log m)$ rounds, adding $2\tau$ then multiplying by at most $8/w$ at each round. Thus $Y-sx$ minus one constant is negligible there in the sense of [Note 746](746_polynomial_values_on_expanding_tables_of_approximate_lines.md#english). The horizontal occupancy is a vanishing row fraction and $\tau$ is negligible. Lemma 1 there propagates to the whole table, a contradiction.

Each component therefore has $A<m^{2.003}$ points and by the minimum degree and incidence bounds at most $D'\le m^{o(1)}(A^2/m^3+A/m)\le m^{1.006+o(1)}$ rows. Partition the slope axis into half-open $\omega$-bins and drop flags at local point degrees at least $m^{0.006}$ per component, costing $O(\sum(D'+(D')^2/m^{0.012}))\le m^{4-0.006+o(1)}$. Every row is charged once. A closed interval of length $\omega$ now has at most $2m^{0.006}$ slopes in any pencil. Remove points losing more than half their flags at comparable cost. Keep the chords unchanged.

**Algebraic model.** With width $\omega$ and coordinate bound $4n$, [Note 1660](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#english) applies. Codegrees are at most one, both occupancies at most $2m^{0.006}$, and the smaller degree parameter is $m^{1+o(1)}$. The error condition follows from (2). Delete at most $m^{4-1/8+o(1)}$ more flags for genuine gaps $\omega'$ with $B=16n/\omega'$ satisfying $\log B\le G/m^{0.0002}$. Let $M=\lceil\max(N,J)^{1/3}\rceil$. At least $\Delta M^4$ flags remain for some $\Delta=L^{-o(1)}\le1$. Since $4\tau<(\omega')^2$, both secant representations exist by [Note 1305](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply). Use [Note 1656](1656_algebraic_height_and_an_exactness_threshold_for_approximate_incidence_tables.md#english) at multiplicity one and radius $\omega'/4$. Take $\ell=1+\log\log(4M)$, $P=(C/\Delta)^C$ and $V=e^P(\log(4M))^C=m^{o(1)}$ because $P=L^{o(1)}$. We have $M\ge P$ and $\tau\le B^{-2C\ell}$. On at least $m^3 L^{-o(1)}$ points, returning the model to the affine chart costs displacement at most $B^{O(\ell)}\tau\le H_- e^{-G/2}$ as in (3). For any frame $F_0$ of four model points, the absolute determinant $D_{F_0}$ of three points sent to that frame and divided individually by largest components is either zero or at least $e^{-V}$. Use the bounded rational evaluation of [Note 1658, Section 2](1658_precision_for_unbalanced_incidence_tables_and_an_invariant_of_seven_points.md#english), increasing $C$.

**Seven points.** Use the model labels on the table just before the last gap deletion, as in [Note 1333](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#small). Their early occurrences number $m^4L^{-o(1)}$. Ignore rows with fewer than $m^{1/2}$ of them. Some center still meets $m^{1-o(1)}$ long rows. Take two with slope gap at least $\omega$ and in each two other labels at abscissae separated from each other and the center by at least $\omega$. The four are distinct. Moving them by at most $2\tau$ vertically to the lines of these slopes through the center gives all four maximal minors of modulus at least $\omega^3$, by the product of two horizontal distances and the slope gap.

In $W$ use only model labels and the previous history argument for $F$. A long row gives extreme points and one entry deviating from their chord by more than $H_-/16$. Its determinant with the extremes has modulus in $[wH_-/16,H_+/50]$. Returning to the actual points and moving them by (3) costs $O(n(\tau+H_-e^{-G/2}))$ in the determinants, negligible compared with both $\omega^3$ and $wH_-$. The four model points form a frame with every maximal minor at least $\omega^3/2$ in modulus. The tested triple has nonzero determinant of modulus at most $H_+$. The frame matrix and inverse have norms at most $(n/\omega)^{O(1)}$ by cofactors. Therefore
$$
              0<D_{F_0}\le(n/\omega)^{O(1)}H_+\le e^{-G/2}<e^{-V},
$$
a contradiction. $\square$
