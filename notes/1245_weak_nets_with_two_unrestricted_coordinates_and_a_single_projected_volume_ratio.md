# 1245　保留两个任意实坐标的高维弱网界

2026-12-24 UTC · [手册第 47 章第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [三维证明](1241_quadratic_up_to_subpowers_in_space_with_only_one_coordinate_of_polynomial_spread.md#main) · [平面截面](1243_two_remaining_positions_after_fixing_the_other_anchors_of_a_planar_section.md#main) · [低维投影与截值](1244_deleting_the_heaviest_flat_and_passing_a_finite_menu_to_degenerate_projections.md#flat) · [English proof](#english)

<a id="main"></a>

## 1　只在投影中比较正体积

固定 $d\ge3$，$a=d-2$。在任意给定的三维或更高维标号表 $P$ 上，取任意秩 $a$ 的仿射投影 $\pi$。记 $\Delta$ 为 $\pi P$ 中 $a$ 维单形的最大正体积与最小正体积之比。若无正体积，约定 $\Delta=1$。允许退化单形和重合投影，不将零列入分母。

**定理 1。** 任意 $R\ge2$，对全部凸集有弱 $1/R$ 网，大小至多
$$
                  \boxed{R^{d-1}
                  \exp\left(C_d\sqrt{\log(2R\Delta)}\right).}        \tag{1}
$$
特别地，若 $\log(2\Delta)=o(\log^2 R)$，上界为 $R^{d-1+o(1)}$。如在某组仿射坐标中，前 $d-2$ 个分量是分子绝对值和正分母均为 $R^{O_d(1)}$ 的有理数，则 $\Delta\le R^{O_d(1)}$，因为每个行列式只含固定个数的有理数。最后**两个**分量可取任意实数。各个投影点上方的重数无需有界。

条件只涉及一个低维投影，允许事先选择一个使比值较小的投影。不要求完整 $d$ 维体积比有界。对毫无条件的一般点集，(1) 仍可能劣于已有的一般界。

<a id="volume"></a>

## 2　一次体积下降的价格

固定 [1244 引理 2](1244_deleting_the_heaviest_flat_and_passing_a_finite_menu_to_degenerate_projections.md#menu) 的 $B,L,h,\delta,\epsilon_0$。取 $0<\epsilon<1/2$ 不超过 $\epsilon_0$ 和 [1243](1243_two_remaining_positions_after_fixing_the_other_anchors_of_a_planar_section.md#main) 对该 $\delta$ 所需的常数。用
$$
 C_a'=a^{a/2+1}2^a,\quad T=\sqrt{\log(2\Delta)},\quad
 \rho=e^{-T}/(2C_a'),\quad J=1+\lfloor\log(\Delta)/T\rfloor .
$$

在给定凸集内保留一批标号 $S$。若 $\pi S$ 满维，取其中体积最大的单形，作可逆仿射变换，将它的顶点送到 $0,e_1/\sqrt a,\ldots,e_a/\sqrt a$。以任意标号替换其中一个非零顶点，体积不增，因此每个坐标的绝对值至多 $1/\sqrt a$，全表 $\pi S$ 在单位球内。

若一张超平面的闭 $\rho$ 邻域含超过 $\epsilon|S|$ 项，只留这些项。新表任意单形，沿法向展开边向量的行列式，绝对值至多 $a(2\rho)2^{a-1}$。原最大行列式为 $a^{-a/2}$。故退回原坐标后，最大体积至多为原来的 $C_a'\rho<e^{-T}$ 倍。若满维丧失，直接用 1244 引理 1。否则在任意不断取子表的过程中，总共至多做 $J$ 次这样的限制，包括最后可能的降维。比较的是**原表中**各个正体积，其他取子表的步骤也不能增大最大体积。

<a id="recursion"></a>

## 3　不同递归节点共用下降次数的界

用 1244 引理 2 的子表递归建树。深度 $j$ 的节点标号数为 $n_V$，不超过 $n(4/B)^j$。所有节点按下列门槛预付费用，
$$
      k_j=\frac{n\epsilon^J}{R L^j},
      \qquad r_V=n_V/k_j\le r_*h^{-j},\qquad r_*=R\epsilon^{-J}.      \tag{2}
$$
$n_V<k_j$ 时停止且不付。$n_V<B$ 或 $k_j<4a(a+1)$ 时可取全表，费用 $O_a(r_V)$。其他节点做三件事。

1. 为投影不满维的子集取 1244 引理 1 的网。
2. 对 1244 引理 2 的常数个截值取 1243 的网，门槛 $k_j$、厚度 $\rho$。
3. 对至多 $B$ 个预设子表递归。

证明它能命中。取任意待命中的凸集，从其中至少 $n/R$ 个标号出发。在同一节点先反复作第 2 节的限制。在整条路径上，若已进子表 $j$ 次、薄层限制 $i$ 次，当前保留数至少为
$$
                         \frac{n\epsilon^i}{R L^j}\ge k_j .
$$
若维数下降，第一步已命中。否则得到满足 1243 厚度条件的子集。由 1244 引理 2，或某个截值合用，第二步已命中，或某个子表保持至少 $1/L$ 的比例，进入该子表。由 (2)，路径有限。这里从根至叶只付一份 $\epsilon^{-J}$，不在每一层重新支付。

深度 $j$ 上，$r_V^{a+1}$ 之和至多
$$
         r_*^{a+1}(B h^{-(a+1)})^j\le r_*^{a+1}2^{-j}.
$$
以 $E(u)=\exp(\sqrt{\log(2u)})$，总费用至多
$$
                O_a\left(r_*^{a+1} E(r_*)^{C_a}
                                   \rho^{-2}\log(2/\rho)\right).
$$
用 $J,\log(1/\rho)=O_a(\sqrt{\log(2\Delta)})$、$a+1=d-1$ 即得 (1)。$\square$

<a id="weights"></a>

## 4　权重与一个直接后果

有限支撑概率分布同样成立。有理权重按标号重复。实权重用同一支撑的有理概率在总变差 $1/(2R)$ 以内逼近，按 $2R$ 取网即可。

若某列输入在维数 $d$ 上必须用至少 $R^{d-1+\xi}$ 个点，$\xi>0$ 固定，则对每个秩 $d-2$ 的投影均有
$$
                        \log\Delta\ge c_{d,\xi}\log^2 R
$$
对充分大 $R$ 成立。这是必要条件。没有由此得到这种输入的存在性。

<a id="english"></a>

## English proof

Let $a=d-2\ge1$ and let $\pi$ be any rank-$a$ affine projection of a finite labelled table. Write $\Delta$ for the ratio of largest to smallest positive $a$-simplex volume in the projection, taking one if all volumes vanish. The size in (1) suffices for a weak $1/R$-net for all convex sets. In particular the exponent is at most $d-1+o(1)$ if $\log(2\Delta)=o(\log^2 R)$. The other two coordinates and all multiplicities are unrestricted.

Fix the constants $B,L,h,\delta,\epsilon_0$ from [1244, Lemma 2](1244_deleting_the_heaviest_flat_and_passing_a_finite_menu_to_degenerate_projections.md#menu). Choose $\epsilon\in(0,1/2)$ at most $\epsilon_0$ and the constant required by [1243](1243_two_remaining_positions_after_fixing_the_other_anchors_of_a_planar_section.md#main) for this $\delta$. Take $C'_a,T,\rho,J$ as in Section 2. When the current projected subset spans, normalize a maximum-volume simplex to $0,e_1/\sqrt a,\ldots,e_a/\sqrt a$. Replacing its nonzero vertices one at a time shows that all coordinates have absolute value at most $1/\sqrt a$. Hence all projected labels lie in the unit ball. If more than an $\epsilon$ fraction lie within distance $\rho$ of a hyperplane, retain just those labels. The determinant of any new simplex has absolute value at most $a(2\rho)2^{a-1}$ by expansion along the normal. The old maximum is $a^{-a/2}$. Thus, in the original coordinates as well, the maximum volume decreases by a factor at most $C'_a\rho<e^{-T}$. Along any nested sequence of subsets there are at most $J$ such steps, counting a possible final loss of dimension. Passing to other subsets cannot increase the maximum volume.

Build the subtable tree of 1244, Lemma 2. At depth $j$ use the threshold $k_j$ and ratio $r_V$ in (2). Omit nodes below threshold. Take all labels if $n_V<B$ or $k_j<4a(a+1)$, costing $O_a(r_V)$. At every other node use 1244, Lemma 1 for subsets projecting into a proper flat and apply 1243 to every one of the constantly many candidate centers of Lemma 2, with threshold $k_j$ and thickness $\rho$. Recurse on the at most $B$ subtables.

For any heavy convex set start with at least $n/R$ labels. At each node first apply the thin-slab restriction repeatedly. After $i$ such restrictions and $j$ subtable steps at least $n\epsilon^i/(R L^j)\ge k_j$ labels remain. Loss of dimension is handled by the proper-flat net. Otherwise the normalized subset meets the thickness condition. Either a preselected center works, or some child retains at least a $1/L$ fraction. This proves coverage, since $r_V\le r_*h^{-j}$ and $h\ge2$. The factor $\epsilon^{-J}$ is charged only once along a path.

The sum of $r_V^{a+1}$ at depth $j$ is at most $r_*^{a+1}(B h^{-(a+1)})^j\le r_*^{a+1}2^{-j}$. Multiply by $O_a(E(r_*)^{C_a}\rho^{-2}\log(2/\rho))$ from 1243 and sum. Since $J,\log(1/\rho)=O_a(\sqrt{\log(2\Delta)})$ this proves (1). Rational masses follow by repetition and real masses by rational approximation within total variation $1/(2R)$ at parameter $2R$. $\square$
