# 1151　从任意粗四面体切割出发，只合并有界多只小格

2026-12-24 UTC · [删面](1142_erasing_a_common_polygon_inside_two_unmatched_facets_preserves_convexity.md#main) · [触框](1143_a_zone_estimate_for_actual_pairs_across_the_unmerged_part_of_a_facet.md#main) · [按点断树](1144_pruning_the_merger_forest_by_rim_mass_and_counting_line_visits_to_all_components.md#prune) · [English proof](#english)

<a id="main"></a>

## 1　不要求粗切割的原边总量小

给紧大四面体内 $n$ 张三角形，$m$ 计实交三元组数。固定一份覆盖大框、开部不交的 $F$ 只闭四面体的划分，输入与划分相对一般。取 $q=u/n$，$1\le u\le n$。以下作用于任意凸体 $P$ 的记号为
$$
 a_P=q\#\{i:T_i\cap P\ne\varnothing\},\qquad
 R_P=\#\{e:e\cap P^\circ\ne\varnothing\},\qquad
 I_P=q^2\#\{i<j:T_i\cap T_j\cap P^\circ\ne\varnothing\}.
$$
$e$ 遍历 $3n$ 条有身份的实际原边。$a_P$ 用闭量，$R_P$ 和 $I_P$ 用开量。相对一般位置下每条原边接触原四面体就进入其开部。

假定每只原四面体 $P$ 的 $a_P\le2$。写 $X=q\sum_P R_P$。取 $b\ge2$，$bq\le1$。设 $H=\lceil b^2\rceil$，$D=\lceil b^4\rceil$。

**定理 1。** 有随机凸划分 $\mathcal Q$，满足
$$
 \begin{aligned}
       a_Q\le 2D,\qquad f_Q&\le D(4+H)\qquad (Q\in\mathcal Q),\\
            \mathbb E|\mathcal Q|&\le C b^3 F,\\
       \boxed{\displaystyle\mathbb E\sum_Q I_Q
                      \le C\big(u^2+b m q^3+F/b+bX\big),}        \tag{1}\\
       \boxed{\displaystyle\mathbb E\,q\sum_Q R_Q
                      \le X+C b u^2.}                            \tag{2}
 \end{aligned}
$$
$f_Q$ 是面数。所有 $C$ 均为绝对常数。特别是 (1) 中 $F/b$ 的系数不依赖合并后的面数。

<a id="size"></a>

## 2　按小格数断树

独立以 $bq$ 补抽原标号，得 $S$。一只原格若有样本原边接触闭格，或者接触闭格的样本数 $h_P>H$，则禁用并整格保留。禁用格数的期望至多
$$
                       bX+2b F/H.                               \tag{3}
$$
其余格按 1142 由样本切成小格，建立可删面的森林。每格 $\mathbb E h_P\le2b$，二项矩给 $\mathbb E(1+h_P)^3\le C b^3$。全部小格连同禁用格总数的期望至多 $C b^3 F$。

对森林每点赋权一，按 1144 第 2 节在门槛 $D$ 处选点并截断，所有邻接选中点的边都不合并，其余全部合并。每份分支至多 $D$ 点，选中点数期望至多 $C b^3 F/D$。由 1142，每份并为凸体，只用旧支撑。每只至多来自 $D$ 只小格，原格闭量给出 $a_Q$ 的上界，各小格至多 $4+H$ 个面。禁用格两界更直接。

<a id="charge"></a>

## 3　两个不同的计数

对实际交段用 1144 第 3 节的行走，外部格为空。那里按哪种点权选择断口不影响行走证明。禁用格和含选中点的原格每只 $a_P^2\le4$，故期望费用由 (3) 及 $C b^3 F/D$ 支付。逐原格在四个原面上相加 1143 式 (1)，总期望费用至多
$$
                    C(F/b+X).
$$
余下是实交段的起步 $O(u^2)$ 和穿过第三张样本片时的 $O(b m q^3)$。$D\ge b^4$，得到 (1)。

对**实际原边**另算。补抽切开前，开原格到访数的总和恰为 $X/q$。在可用原格内，所走开段每多出一次到访，必穿过另一标号的样本支撑平面。自身标号若被抽中且边进入，则该格已经禁用。每一对原边和不同标号支撑平面在全空间至多一个交点。只在开原格内计，所以即使两者在许多原格里都出现，也至多收一次。于是新增开小格到访数期望至多 $3n^2 bq$。

合并不会增加开部到访数。每个命中开合并体的原边都有一段在原划分的某只开格中，因测试输入与原划分相对一般。它也不沿另一标号的样本支撑面。可在有限边界以外选取一处开小格命中。因此不同合并体的到访可用不同合并前的小格到访支付。乘 $q$ 得 (2)。$\square$

<a id="english"></a>

## English proof

Resample labels globally at rate $bq$. Forbid any tetrahedron hit by a sampled rim or by more than $\lceil b^2\rceil$ sampled triangles. These exclusions cost (3). The expected total number of arrangement cells is $O(b^3 F)$. In the join forest use unit weights and prune at size $\lceil b^4\rceil$. At most $O(b^3 F/D)$ parent occurrences in expectation need to pay for selected vertices. The proof of Note 1144 applies independently of the weights used for pruning. Together with the four facet zones per original tetrahedron this proves (1), including the excluded cells themselves.

Count physical edge visits separately. Each additional visit before merging requires an open-parent crossing of a sampled plane by a physical edge of another label. Each edge and plane have at most one such point globally. Merging can only reduce visits, as an edge cannot run along an old parent face or a different label's plane. This gives (2). No estimate on the old physical edge mass was assumed.
