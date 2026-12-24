# 1125　整层中部的交对费可以逐段平方后相加

2026-12-23 UTC · [普通换面](1085_pricing_each_unselected_ordinary_switch_in_its_own_raw_side.md#main) · [逐段拼接](1109_selecting_whole_rows_at_actual_exits_and_controlling_the_inner_graph.md#floor) · [取低](1116_two_independent_partitions_of_the_same_roof_and_their_cheaper_common_part.md#main) · [实际原端](1119_charging_an_actual_pair_endpoint_even_inside_overlapping_ancestral_caps.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只看两条外侧和新分界处的竖直线段

用 1066 的完整矩形 $K$，至少两行。上界 $U$，四角上凸壳 $V$。沿任意几条内部蓝线 $\Lambda$ 切成连续行段 $J$。记 $G|_J=V_J$，即每段的四角上凸壳，$Y=[V,U]$，$Z=[V,G]$。两道外红侧记为 $c_1,c_2$。只计同一局部投影中的点，允许下端翻转。

给非真三角片任意非负权 $\mu_i$，用 $\omega$ 计闭接触权。记
$$
 \begin{gathered}
   d=\omega(V),\qquad
   x=\sum_i\mu_i\,{\bf1}_{\{\partial_{\rm rel}T_i\cap Y\ne\varnothing\}},\\
   P_\lambda=\omega(U|_\lambda)
       +\sum_{e=1}^2\omega\big([V,U]|_{\lambda\cap c_e}\big),\\
   E(Y)=\sum_{i<j}\mu_i\mu_j\,\#\{\text{实际交段 }T_i\cap T_j
                                                \text{ 的原端在 }Y\}.
 \end{gathered}
$$
令 $I(Z)$ 为在 $Z^\circ$ 内确有实际相交的非真片对权积和。高度图也表示其空间图像。记 $S_{Je}$ 为 $[V,G]$ 在 $J$ 的第 $e$ 条红侧上的闭梯形，允许退化为三角形或线段。$V$ 在整条红侧上仿射，$G$ 在每个 $J$ 的两条红侧上分别仿射。

**定理 1。** 在 1116 的一般位置下有
$$
 \boxed{\displaystyle
    \sum_J\left[\omega(V_J)^2+\sum_{e=1}^2\omega(S_{Je})^2\right]
       \le C\left(d^2+x^2+\sum_{\lambda\in\Lambda}P_\lambda^2\right),}
                                                               \tag{1}
$$
$$
 \boxed{\displaystyle
   I(Z)\le E(Y)+ C\left(d^2+x^2+\sum_{\lambda\in\Lambda}P_\lambda^2\right).}
                                                               \tag{2}
$$
切分可在看到全部输入以后选取。分界数没有乘在右边。这里的 $P_\lambda$ 要看**两个外侧的实际高度**，1109 的任意一份内部见证不直接给出这个数。

<a id="side"></a>

## 2　侧面上每次只走到梯形的一条边

没有内分界时 $G=V$，两条退化侧面也都在 $V$ 中，结论成立。否则在任一条外红侧上，$U$ 的每次内折都严格，故所有内分界的高度都严格高于整条端点弦 $V$。在相继分界之间 $G$ 就是这两点的弦。

遇 $S_{Je}$ 的片，沿这张竖平面内的实际截段从命中点往一个方向走，直到先到截段端或梯形侧边、底边。可令截段高度减去梯形上边所在直线不增，故不必从上边跳出。若最初就在上边，取朝下的一向，平行情形沿边走到底。截段退化为一点时本身就是原边接触。因而
$$
 \omega(S_{Je})\le \omega(V|_{J\cap c_e})+
               \sum_{\lambda\in\Lambda\cap\partial J}P_\lambda+
               \sum_i\mu_i{\bf1}_{\{\partial_{\rm rel} T_i\cap S_{Je}
                                                       \ne\varnothing\}} .
$$
在两外蓝端，梯形竖边只有 $V$ 上一点。每个内部竖边只供相邻两段。整条底弦与固定片至多相交一次，一次落在至多两个闭段中。每条原边至多横交本侧一次。若片是该红墙的主人，实际截痕只在原边上，已由 1066 排除。底弦若落在另一个非真平面内就要求它同时经过两个不同普通换面点，参考 1116 第 4 节的一般位置论证。于是底弦项和原边项分别先合计再平方，内部竖边项则逐项平方。得到 (1) 中的侧面部分。

<a id="roof"></a>

## 3　顶面和交对

固定 $J$。实际片遇 $V_J$ 的一个三角面时，两平面不同。相交段若有一点在这三角面的非对角边上，就遇 $S_{Je}$ 或蓝端。否则相交在对角线上或内部，沿两平面的交线走向一条非对角边或走到原边。的确，一条直线在三角形中的弦若两头都在同一条边上，就在该边上，沿边可走到角。只有一处切点时它是顶点。因而
$$
 \omega(V_J)\le
   \sum_e\omega(S_{Je})+\sum_{\lambda\in\Lambda\cap\partial J}P_\lambda
    +d\,{\bf1}_{\{J\text{ 贴外蓝端}\}}+
        \sum_i\mu_i{\bf1}_{\{\partial_{\rm rel}T_i\cap V_J\ne\varnothing\}}.
$$
最后一项逐 $J$ 求和为 $O(x)$。因为整张 $G$ 凹，任一原边至多两次达到 $G$，一般位置排除沿面重合。若原边所属片在标记集，整层已避开其原边；余下的原边不参与图的定义。四角共面时任选对角线即可。于是 (1) 全部成立。

最后沿一条实际交段从 $Z^\circ$ 内的交点走到实际原端或边界。若先出界，两张片同时遇到 $V$、某个 $V_J$ 或某个 $S_{Je}$，外蓝端属于 $V$。每一名单内的无序对权积和不超过名单权和平方的一半，得 (2)。$\square$

<a id="use"></a>

## 4　无需第一份分段也遵从第二份

若还有原叶拼接图 $F$，则
$$
                   [V,\min(F,G)]\subseteq Z .
$$
其开部中的交对仍由 (2) 支付。其余 $G<z<F$ 的实际交段开部按 1116 最多落入两只 $J$。只遇到 $F=G$ 接缝的情形可直接使用闭顶面名单。若目标是切割数，原来也可略去只落在新界面的接触。下面把两处应用分开，先控制所有宽度上的实际分界价格，再计算余下的小段需要多长。

<a id="english"></a>

## English proof

Splice four-corner graphs at arbitrary interior blue dividers. Price each divider by the actual roof trace and the two vertical segments down to the original lower graph at its ends. On either exterior red side the region between the graphs is a sequence of trapezoids. From a contact move along the physical trace in the vertical wall in the direction of nonincreasing height relative to the upper edge. This reaches the bottom, an end segment or an input rim. A bottom contact or a physical rim has bounded total multiplicity over all the trapezoids. Each divider borders two intervals.

On a triangular face of the spliced graph a trace can be followed to an edge other than the internal diagonal or to an input rim. Each physical edge has at most two contacts with the whole concave graph. These facts give (1) by summing the squares of the local lists. A genuine pair in the inner open layer either has a physical endpoint or meets a common boundary list. This proves (2). The individual vertical prices are taken at the two exterior sides.
