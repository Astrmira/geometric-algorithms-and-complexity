# 509　任意嵌套的退出次序都能用下降扇形实现

2026-12-18 · [English proof](#english) · [下降块](505_pierced_fans_with_nested_shortcuts_in_a_descending_roof.md#main) · [单层退出](508_a_long_descending_fan_with_asynchronous_exit_times.md#main)

<a id="main"></a>

## 1　只指定组合次序

给定 [505](505_pierced_fans_with_nested_shortcuts_in_a_descending_roof.md#main) 中任意递减子列 $S_0,\ldots,S_r$，以及每一步从新弦回到原子链的任意递归耳片树。要求 $S_0$ 是全链，首末两条初始边一直在场。允许某几步不删底点。

**定理 1。** 任取严格凸多边形，顶点按逆时针为 $a,\bar B_0,\ldots,\bar B_b$，即所有转角均严格为正。可以选择底点高度和扇心高度 $Z_0>Z_1>\cdots>Z_r$，使 $A_i=(a,Z_i)$ 及所给全部子列、耳片构成 505 的下降块。每只计入的锥都有正体积。投影可再微动至扇心投影互异。给定有理多边形时可全取有理数。

<a id="reverse"></a>

## 2　从最后的底链开始升高

可取 $Z_i=r+1-i$。把第 $i$ 步从 $S_{i-1}$ 到 $S_i$ 的全部新耳片，按放回中间底点的顺序编号，先放根，再放子树，互不相关者顺序任意。在 $(Z_i,Z_{i-1})$ 内按此顺序给各片严格递增的有理时刻。全程按时刻从小到大走，即从末态走回初态。以下时刻是扇心高度。

在 $S_r$ 上令全部底点高度为零。当前图由正在使用的扇面构成，下面还没放回的底点暂不出现。最初在凸多边形 $a$ 加 $S_r$ 上的扇形是凹图。事实上每条辐条的中间底点与两邻点所定平面高度为零，低于扇心。

在时刻 $T$ 把 $E$ 放回 $C,D$ 之间，当前 $CD$ 是底边，给 $E$ 的高度为通过 $(a,T),C,D$ 的仿射式在 $\bar E$ 的值。这样 $E$ 一经放回便高度不变。整个构造等价于一开始就把尚未放回的三角形铺在当前链外，所有这些三角形在初次规定高度后都已确定。

<a id="check"></a>

## 3　检查每条内部边

固定任一时刻 $Z$。使用已经放回的各底点作扇形，在仍未放回的部分铺上相应耳片。逐一验证局部凹性。

* 扇形内部的辐条。在相邻三底点固定的期间，凹性等价于扇心不低于经过这三点的平面在 $a$ 的值，因为四点投影按序严格凸。因此升高只会保持它。在一次放回的瞬间，旧扇面和耳片共面，用另一条对角线重剖后，已有共边处的高度比较不变，新辐条处取等号。归纳可知所有辐条条件成立。这个论证也可只看当时活跃的多边形，因为老边界向外附加的是原扇面在其平面上的延长。
* 扇面与未放回的第一只耳片之间。该耳片的平面在 $a$ 处高度就是其时刻 $T\ge Z$，故两面沿弦局部凹。
* 两只未放回耳片之间。父片的时刻小于子片的时刻，$a$ 与父片第三顶点在公共弦同侧。因此子片平面在父片第三顶点处高于父片，正好给出凹性。

整份图在固定凸域上凹。回到下降次序，每步旧扇心都严格高于新扇面，也严格高于本步每张新耳片，因为后者的时刻都在该步两高度之间。在旧扇形内向旧心取锥，按 [471 §2](471_persistent_fixed_edges_in_the_two_star_reductions.md#rays) 恰好填满本层，和之前已经留下的耳片只在边界接触。最后按 [508 §2](508_a_long_descending_fan_with_asynchronous_exit_times.md#verify) 作小有理剪切即可。$\square$

这个实现允许任意给定的嵌套深度。它表明 505 的条件不能单凭局部凹性推出单步只退出常数点，也不能推出各耳片互不嵌套。这里没有要求按选定的全局独立星算法生成该块。

[精确核验](../experiments/verify_nested_fan_blocks.py)在 63 组递归实例的 252 个变更步骤中复核 102,270 项支撑和 2,736 个正体积锥。在 508 的单层模型中另检验了 2,225 个正体积锥及 60 次逐层有向通量。有限测试不代替任意深度的证明。

<a id="english"></a>

## English proof

Prescribe arbitrary decreasing subsequences $S_0,\ldots,S_r$ as in [505](505_pierced_fans_with_nested_shortcuts_in_a_descending_roof.md#english), starting with the full chain and keeping both original end edges. Prescribe any recursive ear trees filling the gaps at each transition. Empty removal steps are allowed. Take any convex polygon with vertices $a,\bar B_0,\ldots,\bar B_b$ in counterclockwise order and all turns strictly positive. One can realize the schedule by heights on the base and apices $A_i=(a,Z_i)$ of strictly decreasing height. Every cone in 505 is nondegenerate. A small shear makes the projected apices distinct. All choices may be rational for rational input.

Use $Z_i=r+1-i$. For the ears added when going from $S_{i-1}$ to $S_i$ assign distinct increasing rational times in $(Z_i,Z_{i-1})$ in the order in which their vertices would be restored, parents first. Run all events by increasing time, from the final state back to the initial state. Time denotes apex height. Give all points in $S_r$ height zero. Their fan is concave since the apex is above every consecutive base triple plane. When inserting $E$ between $C,D$ at time $T$, assign it the height of the plane through $(a,T),C,D$ at $\bar E$. Each restored vertex then keeps its height permanently.

For every height $Z$ use the current fan and tile its remaining gaps with the ears yet to be restored. There are three local concavity tests.

* At each spoke the test is that the apex is above or on the plane of the corresponding consecutive base triple, by strict convexity of the projected quadrilateral. Raising preserves it while the triple stays fixed. At a restoration the old fan face and the adjoining ear are coplanar. Retriangulating by the other diagonal preserves the comparisons along all old neighboring edges and gives equality on the new spoke. This also proves the spoke tests inductively just on the growing active polygon.
* At a fan-to-ear edge the ear plane has height equal to its time $T\ge Z$ over $a$, giving the required comparison.
* At an ear-to-ear edge the child has later time. Its plane is higher at $a$ and hence at the third vertex of the parent, on the same side of their common chord.

Thus every state is concave over the fixed convex polygon. In the descending order each old apex is strictly above the new fan and every newly attached ear by the chosen time intervals. On the previous fan domain the cones fill exactly the layer by [471](471_persistent_fixed_edges_in_the_two_star_reductions.md#english), leaving earlier ears outside. Finally shear as in [508](508_a_long_descending_fan_with_asynchronous_exit_times.md#english). $\square$

Local concavity permits arbitrary nesting depth and unboundedly many removals at a step. The construction concerns the block hypotheses and does not impose a particular global independent-star algorithm.

[Exact checks](../experiments/verify_nested_fan_blocks.py) over 252 steps of 63 recursive instances verify 102,270 support comparisons and 2,736 positive cones, in addition to 2,225 positive cones and 60 layer flux identities for 508. These finite checks do not replace the proof for arbitrary depth.
