# 1366　任意固定六维及以上凸集弱网上界的额外因子降至多对数

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [此前上界](1265_full_proof_of_a_dimension_minus_one_upper_exponent_for_weak_epsilon_nets.md#main) · [预选](1363_aligning_a_preselected_projection_with_a_positive_order_in_full_dimension.md#selection) · [少标记公式](1365_bracketing_the_missing_coordinate_by_two_references_saves_marks_in_every_projected_chart.md#main) · [English proof](#english)

<a id="main"></a>

## 1　去掉一层取尺度的代价

**定理。** 对每个固定 $d\ge6$ 和 $R\ge2$，任意非空有限 $\mathbb R^d$ 点表关于全部凸集有弱 $1/R$ 网，大小至多
$$
                   \boxed{C_d R^{d-1}(\log(2R))^{C_d}}.              \tag{1}
$$
同样适用于有限支撑概率权重。此前 1265 的额外因子为 $\exp(O_d(\sqrt{\log(2R)}))$。本篇降低了额外因子，主幂仍为 $d-1$。没有确定手册所问的紧阶。

令 $m=d,\ D=d+1,\ t=m-1$。关键是 1365 只需要
$$
                 b=\lceil d/2\rceil+1<d-1
$$
个标记。它直接把全部标记元组映入一个小凸包，因而无需另给每个标记的位置做二维截面网，也不必先把标记组内的比值集中到窄档。

<a id="recursion"></a>

## 2　递归中的局部费用留有一个固定幂

先取一般位置输入，选一个固定到 $t$ 维的仿射投影也在一般位置。设标号数 $n$，$k=\lceil n/R\rceil$。只需击中每份 $k$ 项子表 $S$ 的凸包。在 $R$ 充分大时，若 $n\le R^t$ 可直接取全表，否则 $k\to\infty$，足以使用所有固定长度的抽样。

用 1363 第 2 节的单形分块，参数 $s$ 稍后选择。对各非空块的**原空间**标号递归，在块内以实门槛 $\lambda k/s^{1-1/t}$ 取网。若 $S$ 的凸包未被这些网击中，则满足预选条件。总共有至多 $C s^A$ 份投影方案，$C,A$ 只依赖 $d$。对每份方案考虑 1365 所有固定的公式和组编号选择，数目仍可计入 $C$。

若一种公式用 $j\le b$ 个标记，在全部有序 $j$ 元组上计算其点。只保留坐标为正且公式有定义的元组，按标号计重，共至多 $n^j$ 项。由 1363–1365，对每个未命中的 $S$，某一份公式有至少 $(c k)^j$ 个元组的像都在由 $S$ 中至多 $D+1$ 个标号张成的同一凸包内，常数 $c>0$ 只依赖 $d$。这里每组标记都有至少 $ck$ 个独立选项，图、公式、组号和块外的门槛均已预选。参考列只出现在覆盖证明中。

这样的凸包由至多 $C'_d$ 个可能退化的单形覆盖，每个都在 $\operatorname{conv}S$ 内。因此对每张像点表作单形强网，门槛 $(ck)^j/C'_d$，表长不足则略过。单形的 VC 维只依赖 $d$，所有局部网总计
$$
                         O_d(s^A R^b\log(2R)).                       \tag{2}
$$
至此当前节点必命中所有待处理的凸包。

<a id="cost"></a>

## 3　把分块数取为幂次

取固定 $0<\gamma<1$ 满足 $b+A\gamma<t$，令 $s=\lceil R^\gamma\rceil$。每子块的标号数除以实门槛至多
$$
                 Q=C_0R/s^{1/t},\qquad C_0=4/\lambda .
$$
当 $R$ 充分大，$2<Q<R$ 且 $\log(2Q)/\log(2R)\le1-\gamma/(2t)$。按标号数归纳，以 $C_1 R^t\log^p(2R)$ 为目标，子块总费用所占比例至多
$$
                \frac{s Q^t}{R^t}
                    \left(\frac{\log(2Q)}{\log(2R)}\right)^p
                         \le C_0^t(1-\gamma/(2t))^p .
$$
取 $p=p(d)$ 充分大使右边小于一半。(2) 是 $o(R^t)$，足以支付余下部分。$R$ 有界时用经典固定比例弱网存在定理并增大 $C_1$，归纳成立。

最后用 1265 第 10 节的有限凸包紧性论证去掉一般位置。有限支撑实权重先在总变差小于 $1/(2R)$ 下以有理权重逼近，再对重复标号用 $2R$。$\square$

<a id="english"></a>

## English proof

For every fixed $d\ge6$, weak $1/R$-nets for convex sets on arbitrary finite lists in $\mathbb R^d$ have size at most $C_d R^{d-1}\log^{C_d}(2R)$. Put $t=d-1$ and $b=\lceil d/2\rceil+1<t$. Assume general position in the full space and a fixed $t$-dimensional projection. For large $R$ take the entire list when $n\le R^t$ and otherwise put $k=\lceil n/R\rceil$.

Partition the projection as in 1363 with parameter $s$. Recurse on the original labels in each part at threshold $\lambda k/s^{1-1/t}$. If a selected $k$-label hull is missed, the preselection of 1363 applies. There are $O_d(s^A)$ charts and formulas, including all fixed group layouts of 1365. On every ordered tuple of $j\le b$ labels where the formula is defined with positive visible coordinates, form its point. For some chart and formula at least $(ck)^j$ images lie in one common hull of at most $d+2$ selected labels. This follows from 1365 for all independent choices from the marked groups. That hull is covered by at most $C'_d$ possibly degenerate simplices inside the selected hull. Strong nets for simplices on the image lists at threshold $(ck)^j/C'_d$ cost $O_d(s^A R^b\log(2R))$ altogether.

Choose $s=\lceil R^\gamma\rceil$ with $0<\gamma<1$ and $b+A\gamma<t$. The local cost is $o(R^t)$. The parameter in each of at most $s$ children is bounded by $Q=C_0 R/s^{1/t}$ with $C_0=4/\lambda$. For large $R$ the children use a fraction at most $C_0^t(1-\gamma/(2t))^p$ of the induction budget $C_1R^t\log^p(2R)$. Choose fixed $p$ making this less than half and absorb bounded $R$ by the classical weak-net theorem. Use compactness for the finitely many selected hulls to remove general position. Approximate finite real weights by rational ones and double $R$. $\square$
