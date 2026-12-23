# 1109　每单位出口权只选一行，内层拼接图只向新选的角和原底图收费

2026-12-23 UTC · [负端](1065_one_bottom_chord_replaces_the_sign_test_on_every_anchored_rectangle.md#proof) · [闭层原边](1106_an_unscaled_exponential_rim_budget_for_arbitrarily_disjoint_complete_layers.md#main) · [物理位置](1108_ordinary_end_prices_anchored_at_physical_exits_of_an_unsampled_edge.md#main) · [English proof](#english)

<a id="main"></a>

## 1　先分行，按整批选择一处

沿用 1106 的事后互不重叠的 $Y_K=[V_K,U]$。对每只 $K$ 列出 1106 式 (2) 的三类实际出口。所有在开层中的原顶点、实际原边与上沿的交点、与外红侧相对开部的横交点逐个列，不要求每条边只选一头。记出口权和为 $b_K$，每份权 $p$。逐样本
$$
                         x_K\le b_K\le C x_K .                 \tag{1}
$$
确实每个入层标签只有三个顶点、三条边。每边横截两个竖平面至多两次。因 $U$ 凹，原边与上沿至多两次相交，一般位置排除了重段。

按原行先后排出口，同一行内任排。连续积累到权至少一就封为一组，重新开始。末尾不足一的留下。每个足额组取 $D_\xi$ 最小的出口。把该行两旁的内部蓝线都取作分界。重复的分界只取一次，各取一份来源及 1108 给出的换面见证，记所选蓝线集为 $B_K$，价格为 $D_\lambda$。各线都在整只 $K$ 中横贯。分界将整行序列切成区间 $J$，每段沿用全宽。令
$$
 F_K|_J=V_J,\qquad
             Z_K=[V_K,F_K],\qquad Y_J=[V_J,U].
$$
则 $F_K$ 连续凹，$V_K\le F_K\le U$。确实相邻两图在公共蓝线取同一真值，两侧原凹上沿只向下降，折角保持凹。在一段内本来凹，整体凹后由原四角即得下界。图 $F_K$ 至多有 $2(1+|B_K|)$ 个仿射片。

**定理 1。** 有
$$
 \begin{gathered}
       |B_K|\le 2 b_K,\qquad
         x_J\le 4\quad\text{只要 }J\text{ 至少两行},\\
       \sum_{J:\,|J|\ge2} x_J\le b_K,\qquad
       \mathbb E\sum_K\sum_{\lambda\in B_K}e^{cD_\lambda}=O(r^2).
                                                               \tag{2}
 \end{gathered}
$$
这里 $|J|$ 是行数。约束只针对上部新分出的层，**没有**说 $Z_K$ 内没有原边。

**证明。** 每只足额组权小于二。一只至少两行的 $J$ 中不可能有被选行，所含出口只能来自两个相继组或更少。否则中间完整的一组会选出一行。按 1106 沿原边追踪，只要进入 $Y_J$ 就在该段内有上述原始出口。事实上 $V_J\ge V_K$，上沿不变，红侧在原红侧上，蓝端零厚。实际顶点若在子层开部就在原层开部。出口不在分界位置，故各段所用出口无重复。这证明前三式。

一只足额组中有 $e^{cD_{\min}}\le\sum_\xi p e^{cD_\xi}$。它至多给两道分界。同一个出口索引按所有 $K$ 计有界次。第一类用开部不交，第二类用真实上沿的局部侧别，第三类用同一竖平面的两侧。于是 1108 式 (1) 给出 (2) 最后一式。$\square$

<a id="floor"></a>

## 2　内层的非真面几乎都可以直接读出

用 $\omega$ 计非真标签的实际闭接触权。写 $a_K^0$ 为进入 $Z_K$ 开部的非真权。则
$$
       \boxed{\displaystyle
       a_K^0\le x_K+\omega(V_K)+
                               \sum_{\lambda\in B_K}D_\lambda.} \tag{3}
$$
尤其不需要给原来的两道蓝端另备价格。

**证明。** 去掉碰到 $Y_K$ 的原边主人和实际接触 $V_K$ 的标签。取余下一张进入 $Z_K^\circ$ 的片，平面高度为 $H$。从开命中点 $y$ 取 $V_K(y)<H(y)<F_K(y)$，$y$ 在某一段 $J$ 的投影开部。由 $F_K(y)$ 是该段四角高度的某一凸组合，有一角 $v$ 满足 $H(v)<U(v)$。沿投影直段 $[y,v]$，有 $H<F_K\le U$。若中途到达 $V_K$，已由原底图支付；若先离开实际片，必有实际原边命中。故该角上仍有实际点且 $V_K(v)<H(v)<U(v)$。原蓝端上 $V_K=U$，所以 $v$ 所在的这条蓝线必是新选的某个 $\lambda$。

沿 $\lambda$ 从 $v$ 向换面见证 $q$ 走。在到达 $q$ 以前，若 $\lambda$ 真高度和 $H$ 取等，就实际碰到 $\widehat q$。若碰到原底图或实际原边也已计入。故剩余情形在 $q$ 的水平位置满足
$$
                    V_K(q)<H(q)<U(q).
$$
1108 的原始侧 $F$ 从原蓝端到另一原蓝端连续有效。$V_K$ 沿此线的限制凹，其两端等于 $U$，故不低于两端弦。这道弦又不低于原始侧的端点弦 $\ell_F$，由同侧 $U$ 的凹性即得。因此该片实际遇到 $W_q$。按 $D_\lambda$ 定义得 (3)。$\square$

<a id="sum"></a>

## 3　只取有新增分界的层

令 $\mathcal K'$ 是 $B_K\ne\varnothing$ 的那些 $K$。由 (1)–(2)，此时 $x_K\ge 1/C$，所以 $|\mathcal K'|$ 的期望为 $O(N)$。由 (3)、1106 和平方和估计，
$$
   \mathbb E\sum_{K\in\mathcal K'}(1+x_K)a_K^0
               \le C\left(N+\mathbb E\sum_K\omega(V_K)^2\right). \tag{4}
$$
在新分界项上逐个用
$2(1+x_K)D_\lambda\le(1+x_K)^2+D_\lambda^2$，
故重复部分合计至多 $C\sum_K x_K(1+x_K)^2$。不必对所有段的 $\omega(V_J)$ 另取平方和。

<a id="english"></a>

## English proof

List actual input vertices inside a layer, edge hits on its roof, and transverse edge hits on its two outer red sides. Each has weight $p$ and each rim label supplies boundedly many. Order by row. In each successive group reaching weight one choose the least expensive exit of Note 1108 and cut at both sides of its row when internal. Each nonsingleton interval misses the chosen rows, so it contains exits of at most two consecutive groups. Any rim hitting its upper layer reaches an original exit in this interval. This proves (2), including the exponential cost by the weighted minimum in each group.

The joined graph of interval hulls is concave because it agrees with the old roof at each join and only decreases elsewhere. A triangle entering the region between the old bottom and this joined graph can be followed toward a corner strictly above its plane. Until that corner it stays actual unless it reaches a rim or the old bottom. An original end is therefore impossible. Walk on the new blue line toward its witness. A remaining contact reaches either the real interval or the vertical segment down to the raw side chord, since the original bottom dominates that chord. This proves (3). Each paid layer has exit weight at least one. Use the square inequality per new line and (2) to obtain (4).
