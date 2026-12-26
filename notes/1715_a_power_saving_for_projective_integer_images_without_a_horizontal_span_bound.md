# 1715　取消全局横距比限制的射影整数像弱网幂次改进

2026-12-26 UTC · 手册第 2 问 · [原点提取](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) · [历史分批](1461_a_hereditary_lower_bound_on_projective_dimension_from_secants_in_ordered_rows.md#main) · [平移熵界](1710_an_entropy_bound_for_the_opposite_translation_from_seven_pairs_of_sums.md#main) · [同一外弦](1711_the_same_outer_chord_and_projective_images_with_controlled_horizontal_span.md#main) · [共同单位](1714_a_common_logarithmic_unit_for_horizontal_gaps_and_repeated_heights.md#main) · [有限核验](../experiments/handbook_20261223/common_unit_and_projective_bins.py) · [English proof](#english)

<a id="main"></a>

## 1　主结论

以下对数以二为底，$\alpha=497/1000$。对平面有限支撑概率 $\mu$，允许去掉总质量至多 $R^{-\delta}$ 的点，其中 $\delta>0$ 固定。余下的点假设有共同射影表示
$$
     (p,1)=Tz_p/d_p,\qquad d_p\ne0,\qquad z_p\in[-H,H]^q\cap\mathbb Z^q,
                  \qquad H\ge1,\quad q\ge2 .
$$
$T$ 是任意实矩阵，$d_p$ 可变号，不要求存在间距比受控的投影。

**定理 1。** 存在 $c=c(\delta)>0$，当
$$
                       q^{2+\alpha}\log(2qH)\le R^{1/2-\delta}      \tag{1}
$$
时，$\mu$ 对全部凸集有大小 $O_\delta(R^{3/2-c})$ 的弱 $1/R$ 网。特别地，若 $H\le R^C$，则 $q\le R^{500/2497-\delta}$ 足够，常数可再依赖于 $C$。此前无横距比限制的门槛为 $1/5$。

这里给出固定幂节省的存在性。若希望有显式网大小且有横距比上界，可用 [1711](1711_the_same_outer_chord_and_projective_images_with_controlled_horizontal_span.md#main)。本篇不把其中含横距比的显式公式直接推广给任意输入。

**定理 2。** 在 1714 的有序表中，任取一批承担 $m^{4-o(1)}$ 条旗的标号。若这些点有上面的表示，则
$$
                       q^{2+\alpha}\log(2qH)\ge m^{1-o(1)}.          \tag{2}
$$
因此多项式高度下所需维数从 $m^{2/5-o(1)}$ 提高到 $m^{1000/2497-o(1)}$。

定理 2 推出定理 1。若无统一正幂节省，沿子序列有需要 $R^{3/2-o(1)}$ 个网点的输入。用 [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main)，禁用声明去掉的点后仍能在互异原输入点上取 951 的有序严格凹表，$m=R^{1/2+o(1)}$。公共仿射变换可并入 $T$。(2) 与 (1) 矛盾。

## 2　统一面积档及分母组

证 (2)。用 [1714](1714_a_common_logarithmic_unit_for_horizontal_gaps_and_repeated_heights.md#main) 取 $m^{4-o(1)}$ 旗，同行横距大于 $2^{-W}$，且每点在长 $W$ 的对数高度区间至多有 $m^{o(1)}$ 次出现。可假设 $q\le m^{0.41}$，否则结论已成立。置
$$
   V=\max(W,\lceil\log(2qH)\rceil),\qquad
   j(p)=\lfloor\log |d_p|/V\rfloor,\qquad t=\lceil q^\alpha\rceil .
$$
于是 $t\le m^{0.21}$ 对充分大 $m$ 成立。组号集 $\mathcal J$ 至多有 $O(q)$ 个值。固定点 $p$，写
$$
 \begin{split}
 M_p(u,v)&=|\det((p,1),Tz_u,Tz_v)|,\\
 \mathcal B_p&=\{\lfloor\log M_p(u,v)/V\rfloor-2j(p):M_p(u,v)>0\},\\
 \mathcal C_p&=\mathcal B_p+\{-4,\ldots,4\},\qquad
 \mathcal D_p=\mathcal J-j(p).
 \end{split}
$$
有 $|\mathcal B_p|,|\mathcal C_p|\ll q^2$。以上用 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main) 的对数覆盖，分母是 $q$ 个整数的线性读数，固定 $p$ 后的未除面积是 $q^2$ 个高度至多 $H^2$ 的整数乘积的线性读数。

设行中按横序有 $p<u<v<v'$，$j(u)=j(p)$，$j(v)=j(v')=j(p)+d$。若 $v'$ 到 $pu$ 的竖距大于 $h/16$，该行高度至多 $H^*$，令 $I=[\log h,\log H^*]$。则存在 $b\in\mathcal B_p$ 使
$$
             b+d\in\mathcal C_p,\qquad
                     \operatorname{dist}(V(b-d),I)\le10V .           \tag{3}
$$
事实上 $p,u,v'$ 的行列式绝对值 $D_1$ 在 $[2^{-W}h/16,20H^*]$ 内，因割线斜率变化至多 $20H^*$，横跨度至多一。以 $p,v,v'$ 为第二个三角形得 $D_2$，由同一外弦的凹性有 $2^{-W}\le D_2/D_1\le 2^W$。取 $b=\lfloor\log M_p(u,v')/V\rfloor-2j(p)$。两个读数分别为 $|d_u d_{v'}|D_1, |d_v d_{v'}|D_2$。分母组内取整误差及两个面积之比给出 (3)，如 1711 第 2 节。若只有同组三点 $p<u<v'$，竖距条件相同，则直接有
$$
                \operatorname{dist}(Vb,I)\le10V
                         \quad\text{对某个 } b\in\mathcal B_p.         \tag{4}
$$

## 3　从历史中取间隔，逐点去掉相邻的档

取固定 $0<\epsilon<0.01$。一次分批的输入为各行内互不相交的片段，允许片段在横序中不连续。有 $m^{4-o(1)}$ 次出现，片段总数至多 $m^{3+o(1)}c_*$，$c_*$ 取 $1$ 或 $t$。置
$$
                   k=\lceil c_*m^{2\epsilon}\rceil,\qquad
                   T_*=m^{1-\epsilon}/c_*.
$$
按 [1461 第 2 节](1461_a_hereditary_lower_bound_on_projective_dimension_from_secants_in_ordered_rows.md#english)，对每个标号跳过最早 $k$ 次，仍计入历史。按当前行号到本次分批输入中该标号第 $k$ 个前驱的行号距离，保留出现最多的一个二进档 $[d_0,2d_0)$。丢掉余长小于 $T_*$ 的片段。三步后仍有 $m^{4-o(1)}$ 次，因为头部损失至多 $m^{3+o(1)}k$，距离只有 $O(\log m)$ 档，末步至多损失 $m^{4-\epsilon+o(1)}$ 次。

将原行号按每 $d_0$ 行一块，从零编号。记 $h_j$ 为第 $\max(0,j-2)$ 块的首高度，$H_j^*$ 为第 $j$ 块末高度。每个保留项在此前有至少 $k$ 次高度不低于 $h_j$ 的出现，故在所在片段，任一半宽 $h_j/16$ 的仿射带至多有
$$
                   m^{o(1)}(m/k+1)=o(T_*)                            \tag{5}
$$
项。每个点在同一块至多保留 $k$ 次，否则最后一次的第 $k$ 个前驱在同块。记 $I_j=[\log h_j,\log H_j^*]$，同一模三余类中的这些区间依次排列，内部不相交。

若有 $m^{4-o(1)}$ 条保留旗被选为首点 $p$，则某一固定 $p$ 在至少 $m^{1-o(1)}/k$ 个块被选。取最多的模三余类。从左到右保留第一个区间，再跳过所有距离它至多 $20V$ 的后继，如此继续。每步跳过的区间，至多一个可伸出当前右端之后长 $20V$ 的窗口，其余都在窗口内。每一个被跳过的块都有 $p$ 的实际出现，其对数高度落在相应区间内。因此由 1714，每步至多损失 $m^{o(1)}(1+V/W)$ 个块，留下两两距离大于 $20V$ 的
$$
                       N\ge\frac{m^{1-o(1)}}{k(1+V/W)}               \tag{6}
$$
个块。即使 $W$ 很大，这一步也只按两个单位之比付费。

## 4　多组行和少数组行

先以每行作一个片段，用 $c_*=1$ 分批。对余长为 $r$ 的行分两类。

第一类中没有至多 $t$ 个组覆盖至少 $r/4$ 项。取横序前半的每个点作 $p$，只除去每组在前半的最后一点。因为 $O(q)=o(T_*)$，每行有至少 $r/3$ 个这样的 $p$，且有同组 $u>p$ 仍在前半。在后半丢弃距 $pu$ 不超过 $h_j/16$ 的项，再去掉仅剩一个点的组。由 (5) 和组数界，仍多于 $r/4$ 项，故有至少 $t$ 个不同组各能取 $v<v'$。由 (3)，对每个这样的 $p$ 及其块区间 $I_j$，至少有 $t$ 个不同的 $d\in\mathcal D_p$ 可用。

若第一类共占 $m^{4-o(1)}$ 次出现，按 (6) 取一个 $p$ 及其 $N$ 个块。对每个块和每个所用的 $d$ 取 (3) 的见证 $b$。由于间距大于 $20V$，$b-d$ 能确定块。由 [1710 式 (4)](1710_an_entropy_bound_for_the_opposite_translation_from_seven_pairs_of_sums.md#main)，$N\ll q^{2+\alpha}$。

另一类每行选至多 $t$ 个组覆盖至少 $r/4$ 项。若这一类占 $m^{4-o(1)}$ 次，按所选各组切成单色片段，**重新**用 $c_*=t$ 分批。新片段前半每个 $p$ 除最后一个外，可取同片段的 $p<u$ 仍在前半，再用 (5) 在后半取 $v'$。此时用 (4)，在 (6) 选出的块中 $b$ 能确定块，故 $N\ll q^2$。重新分批的费用只在 $k$ 中多付 $t$。

总可取占比至少一半的一类。由 (6)，两种情形均有
$$
           m^{1-2\epsilon-o(1)}\ll (1+V/W)q^{2+\alpha}
                                  \ll q^{2+\alpha}\log(2qH).
$$
令 $\epsilon$ 任意小即证 (2)，从而也证定理 1。$\square$

<a id="english"></a>

## A power saving for projective integer images without a horizontal span bound

Use binary logarithms and $\alpha=497/1000$. From a finitely supported planar probability allow an exceptional set of mass at most $R^{-\delta}$ for fixed $\delta>0$. Suppose the remaining points have a common representation
$$
    (p,1)=Tz_p/d_p,\quad d_p\ne0,\quad
    z_p\in[-H,H]^q\cap\mathbb Z^q,\qquad H\ge1,\quad q\ge2 .
$$
The real matrix $T$ is unrestricted and denominators may change sign.

**Theorem 1.** There is $c=c(\delta)>0$ such that if $q^{2+\alpha}\log(2qH)\le R^{1/2-\delta}$ then the probability has a weak $1/R$-net for all convex sets of size $O_\delta(R^{3/2-c})$. In particular for $H\le R^C$ the condition $q\le R^{500/2497-\delta}$ suffices, allowing dependence on $C$. The previous threshold without a horizontal span condition was $1/5$. This is an existence result for a power saving. For a separate explicit size estimate with a horizontal span parameter see [1711](1711_the_same_outer_chord_and_projective_images_with_controlled_horizontal_span.md#english).

**Theorem 2.** In the ordered table of 1714, take any set of labels carrying $m^{4-o(1)}$ flags. If their points have the representation above then
$$
                       q^{2+\alpha}\log(2qH)\ge m^{1-o(1)}.         \tag{7}
$$
For polynomial height the necessary dimension thus increases from $m^{2/5-o(1)}$ to $m^{1000/2497-o(1)}$.

Indeed, if Theorem 1 failed there would be a sequence requiring $R^{3/2-o(1)}$ points. Even after forbidding the exceptional labels, [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english) extracts strictly concave ordered rows as in 951 on distinct original points with $m=R^{1/2+o(1)}$. Common affine changes can be absorbed in $T$. Now (7) contradicts the assumed bound.

**Area bins and denominator classes.** To prove (7) apply [1714](1714_a_common_logarithmic_unit_for_horizontal_gaps_and_repeated_heights.md#english) to obtain $m^{4-o(1)}$ flags with row gaps greater than $2^{-W}$ and at most $m^{o(1)}$ occurrences per point in a log height interval of length $W$. We may assume $q\le m^{0.41}$. Set
$$
 V=\max(W,\lceil\log(2qH)\rceil),\qquad
 j(p)=\lfloor\log |d_p|/V\rfloor,\qquad t=\lceil q^\alpha\rceil\le m^{0.21}
$$
for large $m$. The set $\mathcal J$ of classes has size $O(q)$. For fixed $p$ write
$$
 \begin{split}
 M_p(u,v)&=|\det((p,1),Tz_u,Tz_v)|,\\
 \mathcal B_p&=\{\lfloor\log M_p(u,v)/V\rfloor-2j(p):M_p(u,v)>0\},\\
 \mathcal C_p&=\mathcal B_p+\{-4,\ldots,4\},\qquad
 \mathcal D_p=\mathcal J-j(p).
 \end{split}
$$
Both $\mathcal B_p,\mathcal C_p$ have size $O(q^2)$. These bounds use the [logarithmic cover lemma](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english). The denominator is a reading of $q$ integers and the undivided determinant at fixed $p$ is a reading of $q^2$ integer products bounded by $H^2$.

Take $p<u<v<v'$ in horizontal order in a row with $j(u)=j(p)$ and $j(v)=j(v')=j(p)+d$. Suppose $v'$ is at vertical distance greater than $h/16$ from $pu$ and the row has height at most $H^*$. For $I=[\log h,\log H^*]$ there is $b\in\mathcal B_p$ with
$$
            b+d\in\mathcal C_p,\qquad
                    \operatorname{dist}(V(b-d),I)\le10V .           \tag{8}
$$
In fact the absolute determinant $D_1$ of $p,u,v'$ lies in $[2^{-W}h/16,20H^*]$ since the secant slope range is at most $20H^*$ and the span at most one. For $D_2$ from $p,v,v'$ concavity on the common outer chord gives $2^{-W}\le D_2/D_1\le2^W$. Take $b=\lfloor\log M_p(u,v')/V\rfloor-2j(p)$. The two readings are $|d_u d_{v'}|D_1, |d_v d_{v'}|D_2$. Rounding and the ratio bound give (8) as in 1711 §2. For just three points $p<u<v'$ of one class and the same vertical distance condition we have
$$
               \operatorname{dist}(Vb,I)\le10V
                       \quad\text{for some } b\in\mathcal B_p .     \tag{9}
$$

**Histories and separated intervals.** Fix $0<\epsilon<0.01$. A round starts with slices disjoint within each row, possibly nonconsecutive in horizontal order. We have $m^{4-o(1)}$ occurrences in at most $m^{3+o(1)}c_*$ slices, with $c_*=1$ or $t$. Put $k=\lceil c_*m^{2\epsilon}\rceil$, $T_*=m^{1-\epsilon}/c_*$. As in [1461 §2](1461_a_hereditary_lower_bound_on_projective_dimension_from_secants_in_ordered_rows.md#english), skip the first $k$ occurrences per label, retaining them in its history. Keep a most frequent dyadic bin $[d_0,2d_0)$ of distances in row numbers to the $k$-th predecessor of the label in the input to this round. Discard slices now shorter than $T_*$. We retain $m^{4-o(1)}$ occurrences since the initial loss is at most $m^{3+o(1)}k$, the number of bins is $O(\log m)$ and the last loss is at most $m^{4-\epsilon+o(1)}$.

Divide the original rows into blocks of $d_0$ starting at block zero. Let $h_j$ be the first height of block $\max(0,j-2)$ and $H_j^*$ the last height of block $j$. Every retained entry has at least $k$ preceding occurrences at heights at least $h_j$. Any affine band of half-width $h_j/16$ contains at most
$$
                          m^{o(1)}(m/k+1)=o(T_*)                     \tag{10}
$$
entries in the retained slice. A label has at most $k$ retained occurrences in a block, since otherwise the last has its $k$-th predecessor there. For a fixed residue of $j$ modulo three the intervals $I_j=[\log h_j,\log H_j^*]$ are ordered with disjoint interiors.

If $m^{4-o(1)}$ surviving flags are selected as first points $p$, some fixed $p$ is selected in at least $m^{1-o(1)}/k$ blocks. Keep a most frequent residue modulo three. From left to right take the first interval and skip all successors within distance $20V$, continuing greedily. At most one skipped interval can extend beyond the window of length $20V$ after the current right endpoint. Each of the others contains an actual log height of the selected $p$ in the window. Thus by 1714 each step costs at most $m^{o(1)}(1+V/W)$ blocks. We obtain pairwise distances greater than $20V$ on
$$
                         N\ge\frac{m^{1-o(1)}}{k(1+V/W)}           \tag{11}
$$
blocks. Only the ratio of units is charged here.

**Many or few classes.** Start with one slice per row and $c_*=1$. For each surviving row of length $r$ first consider the case where no collection of at most $t$ classes covers at least $r/4$ entries. In the first half use every $p$ except the last of each class there. As $O(q)=o(T_*)$, this gives at least $r/3$ choices with a later $u$ of the same class still in the first half. In the second half discard entries at distance at most $h_j/16$ vertically from $pu$ and then discard singleton classes. By (10) and the class bound more than $r/4$ entries remain. At least $t$ classes each supply $v<v'$. Thus each such $p$ and its block have at least $t$ distinct witnesses $d\in\mathcal D_p$ for (8).

If these rows account for $m^{4-o(1)}$ occurrences take $p$ and the $N$ blocks of (11). For each block and each chosen $d$ take a witness $b$ as in (8). Since distances exceed $20V$, $b-d$ determines the block. By [1710, equation (4)](1710_an_entropy_bound_for_the_opposite_translation_from_seven_pairs_of_sums.md#english) we get $N\ll q^{2+\alpha}$.

For every other row choose at most $t$ classes covering at least $r/4$ entries. If these rows account for $m^{4-o(1)}$ occurrences, slice into the chosen monochromatic parts and run the history selection again with $c_*=t$. Every $p$ but the last in the first half of a new slice admits a later $u$ there and, by (10), a suitable $v'$ in the second half. Now (9) gives $N\ll q^2$ since $b$ determines the block. This second selection incurs a factor $t$ in $k$.

One case always carries at least half the mass. In both, (11) gives
$$
           m^{1-2\epsilon-o(1)}\ll (1+V/W)q^{2+\alpha}
                                  \ll q^{2+\alpha}\log(2qH).
$$
Take $\epsilon$ arbitrarily small to prove (7) and Theorem 1. $\square$
