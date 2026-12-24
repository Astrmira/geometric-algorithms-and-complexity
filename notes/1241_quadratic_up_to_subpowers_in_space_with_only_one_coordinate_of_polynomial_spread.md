# 1241　只限制一个坐标的间距比，三维弱网上界接近二次

2026-12-24 UTC · 手册第 2 问 · [弦的投影](1240_passing_a_chord_of_the_anchor_simplex_to_a_pencil_in_the_cutting_plane.md#spread) · [任意平面表](1102_a_three_halves_logarithmic_power_for_weak_nets_in_the_plane.md#main) · [另一个扰动模型](362_weak_nets_with_one_adversarial_coordinate_after_perturbation.md) · [English proof](#english)

<a id="main"></a>

## 1　一个坐标的条件

给定三维 $n$ 个标号 $P$，允许重合，$R\ge2$。若 $x$ 是任意固定的非恒定仿射泛函，令
$$
   \Delta=\frac{\max_{p,q\in P}|x(p)-x(q)|}
                 {\min_{p,q\in P:\,x(p)\ne x(q)}|x(p)-x(q)|},
$$
全表同值时约定 $\Delta=1$。其他两个坐标为任意实数。

**定理。** 对所有凸集有弱 $1/R$ 网，大小至多
$$
                \boxed{R^2\exp\big(C\sqrt{\log(2R\Delta)}\big).}     \tag{1}
$$
特别地，$\log(2\Delta)=o(\log^2 R)$ 时为 $R^{2+o(1)}$。例如任意多张平行等距平面上任取点，只要平面数为 $R^{O(1)}$，结论即成立。无需对其余坐标、各平面上的重数或坐标的有理性作任何假设。

<a id="tree"></a>

## 2　在坐标树上找出两侧高度组

令 $t$ 为 [1240 定理 2](1240_passing_a_chord_of_the_anchor_simplex_to_a_pencil_in_the_cutting_plane.md#spread) 中的绝对常数。取任意整数 $B\ge 8t$，先保留参数，记
$$
     A=8t,\qquad J=1+\lfloor\log_B\Delta\rfloor,\qquad
     k_j=\frac n{R A^j},\qquad r_*=R A^J .
$$
将全表的闭坐标区间作为根，每个节点的区间等分成 $B$ 份，分界处只归一侧，按标号递归。只含一种坐标值时停止。至深度 $J$ 区间长度严格小于最小正间距，故已停止。根同值时直接停止。

取任一要命中的凸集 $K$。在深度 $j$，当前节点内至少有 $k_j$ 个 $K$ 标号。若为终端，在该节点所在平面上用门槛 $k_j$ 的平面网。否则称至少含 $k_j/(2B)$ 个 $K$ 标号的孩子为重。轻孩子合计不足 $k_j/2$ 个。

* 若重孩子少于 $4t$ 个，有一个至少含 $k_j/(8t)=k_{j+1}$ 个，沿它继续。
* 若至少有 $4t$ 个，按序隔一个取一个，选出 $2t$ 个两两不相邻的重孩子。以第 $t$ 和第 $t+1$ 个之间某个未选的孩子的区间中点作截值。节点区间长为 $L$ 时，所选孩子中的点到截平面的高度在 $[L/(2B),L]$ 内，同侧跨孩子的高度差至少 $L/B$。故可用 1240，取门槛 $k_j/(2B)$、$\eta=1/(2B)$。未选孩子中可以有输入点。

每节点预做全部 $B$ 个中点的截平面网。终端预做相应平面网。建网不依赖 $K$。

<a id="cost"></a>

## 3　费用

对节点 $V$，写 $n_V$ 为标号数，$r_V=n_V/k_j$，$r_V<1$ 时可略过整个节点及其后代。在任一深度，
$$
                 \sum_V r_V^2\le\left(\sum_V r_V\right)^2
                                  \le (R A^j)^2 .
$$
终端用 [1102](1102_a_three_halves_logarithmic_power_for_weak_nets_in_the_plane.md#main) 即可，甚至平面初等二次界也够。其余节点按 1240 的费用，令 $E(u)=\exp(\sqrt{\log(2u)})$，总和至多
$$
       C (J+1) B^5\log(2B)\ E(2B r_*)^C\,r_*^2 .                   \tag{2}
$$
这里五次幂来自截值数、门槛折损的平方和径向余量的倒数。取 $B=\lceil 8t\exp(\sqrt{\log(2\Delta)})\rceil$，则 $\log B$ 与 $J$ 都是 $O(\sqrt{\log(2\Delta)})$，代入得 (1)。$\square$

**范围。** 这是对特定输入的上界。对任意实坐标，$\log\Delta$ 可能远大于 $\log^2 R$。仅按秩把区间分成等项数的小块不保证所需的相对高度差。

<a id="english"></a>

## English proof

Let $P$ be any table of $n$ labels in three-space. Let $\Delta$ be the ratio of the largest to the smallest positive gap in one nonconstant affine coordinate, with value one when the table is constant in that coordinate. For $R\ge2$ there is a weak $1/R$-net for all convex sets of size at most
$$
                          R^2\exp(C\sqrt{\log(2R\Delta)}).
$$
In particular the bound is $R^{2+o(1)}$ whenever $\log(2\Delta)=o(\log^2 R)$. There are no restrictions on the remaining coordinates or on multiplicities.

Fix $t$ from [1240, Theorem 2](1240_passing_a_chord_of_the_anchor_simplex_to_a_pencil_in_the_cutting_plane.md#spread), an integer $B\ge8t$, $A=8t$, $J=1+\lfloor\log_B\Delta\rfloor$, $k_j=n/(RA^j)$, and $r_*=RA^J$. Subdivide the full coordinate interval into $B$ equal intervals at every step, assigning ties to just one child. Stop on a constant table. The depth is at most $J$ since the final interval length is strictly less than the smallest positive gap.

Suppose a convex set contains at least $k_j$ labels at a node of depth $j$. A child is heavy if it contains at least $k_j/(2B)$ of these labels. The light children contain fewer than $k_j/2$ in total. If there are fewer than $4t$ heavy children, some child has at least $k_{j+1}$ such labels. Otherwise choose $2t$ pairwise nonadjacent heavy children, by taking alternate ones. Cut at the midpoint of an intervening child between the two central selected children. For node length $L$ the altitudes of the selected labels are in $[L/(2B),L]$ and same-side altitudes from distinct selected children differ by at least $L/B$. Apply 1240 with threshold $k_j/(2B)$ and $\eta=1/(2B)$. Prepare these nets for all $B$ possible midpoints and use a planar net of threshold $k_j$ on each terminal plane.

For node size $n_V$ write $r_V=n_V/k_j$. Nodes with $r_V<1$ need not be visited. At depth $j$ the sum of $r_V^2$ is at most $(R A^j)^2$. The cost at a terminal is $O(r_V^2)$ by [1102](1102_a_three_halves_logarithmic_power_for_weak_nets_in_the_plane.md#main). In the other nodes pay for $B$ cuts, the squared threshold loss $(2B)^2$, and the factor $(2B)^2\log(4B)$ in 1240. Summation gives (2). Taking $B=\lceil8t\exp(\sqrt{\log(2\Delta)})\rceil$ proves (1). Merely partitioning by rank would not guarantee the relative gaps used here. $\square$
