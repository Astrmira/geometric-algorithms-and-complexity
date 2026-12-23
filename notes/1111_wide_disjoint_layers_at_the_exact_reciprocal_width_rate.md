# 1111　宽矩形上层的附加费用降到宽度的一次倒数

2026-12-23 UTC · [实际交段](1075_sampling_the_unmarked_pairs_without_moving_any_wall.md#main) · [内部位置](1084_averaging_the_rim_cost_over_every_internal_wall_of_a_wide_rectangle.md#names) · [普通端点](1085_pricing_each_unselected_ordinary_switch_in_its_own_raw_side.md#average) · [原估计](1086_cutting_arbitrary_disjoint_wide_roof_layers_at_the_target_cost.md#main) · [按真实排列收费](1110_a_linear_arrangement_price_for_any_disjoint_complete_roof_layers.md#main) · [English proof](#english)

<a id="main"></a>

## 1　同时对所有宽度使用

一般位置，采用 1066 的局部选线。记
$$
    p=r/n,\quad N=r^2+mp^3,\quad A=1+\alpha(\lceil r\rceil+2),
    \qquad X_0=r^2 A .
$$
选 1106 的完整矩形 $K$，高度至少二，层开部互不相交。可在看完全部原始资料以后任取。令 $w_K$ 为原列宽度，$h_K$ 为行数。用 $f_K$ 计非真面在上沿逐行联系两条红侧的实际弦权，$T_K$ 计非真标号对的实际相交段从一张开红侧连到另一张，开段在层的开部，按权积计。用 $d_K=\omega(V_K)$ 记底图价。用 $\tau_{\rm top}$ 表示切完这些上层所需的满足配额的四面体数。

**定理 1。** 对任意固定 $W\ge1$，若都满足 $w_K\ge W$，有
$$
         \boxed{\displaystyle
          \mathbb E\tau_{\rm top}
                 =O\left(N+\frac{r^2 A}{W}\right).}           \tag{1}
$$
这里没有 $1+\log W$ 的幂。特别当 $W\ge A/(1+mp^3/r^2)$ 时便达到目标预算。在稀疏情形直接取 $W=A$ 即可，不必采用 1087 的随机红线选择。结论同时适用于任意事后选择的子族，但不计互相重叠的多批高度。

<a id="pair"></a>

## 2　先把实际交段走到头

对任意宽度先有
$$
          \mathbb E\tau_{\rm top}
       \le C\left[N+\mathbb E\sum_K(h_K+f_K+T_K+d_K^2)\right].  \tag{2}
$$
证明用 1110。实际接触片项由 1086 式 (3)–(4) 及 1106 得到
$$
              \mathbb E\sum_K a_K\le
          C\left[N+\mathbb E\sum_K(h_K+f_K)\right].
$$
这里也可直接在每一整层追到上沿，按 1110 第 2 节区分横贯弦、非真原边和真折线命中。

**交对项不能重新放回 $x_K a_K$。** 对每个实际相交的非真对，直接看它在 $Y_K^\circ$ 内的一只非空开分支。遇到某张实际片的边时就以真正的边面交点收费。全部父体合计该项的期望为 $O(r^2)$，因为固定两标号至多常数个端点，开部不交，每对的权积期望为 $O(p^2)$。若同时在边界上，则优先按下列出口计，或用非定义标号的一般位置。

遇真实上沿时由实际三重交支付，合计期望 $O(N)$。遇底图时两张实际片都接触该图，费用至多 $d_K^2$。蓝端厚度零。若两个端点都没有这些事件，则它们只能在不同红侧，正是 $T_K$。一般位置排除实际交线在竖侧内重合；若一张为墙主，其在墙中只有原边，已按实际端点或边界处理。只要选择一只开分支，便已支付原对一次，无需收费所有可能延长。这样得到 (2)。

<a id="average"></a>

## 3　用每个位置作一次平均

每只 $K$ 取 $b_K$ 道穿过整层的墙，宽度至少二时用全部内墙 $b_K=w_K-1$，宽度一时用一张外红侧 $b_K=1$。总有 $b_K\ge w_K/2$。依次在这些墙上数

1. 内部真换面，每墙 $h_K-1$ 次；
2. 横贯实际弦的接点；
3. 贯穿实际交对的接点。

这些都是 1084、1086 的零绕行位置。宽度一时在外侧读法同 1087 第 3 节。若为某一墙主在自己墙上的实际原边接点，则不在所用的闭层内。一个定义对和一个观察原边只给一个横穿位置，按局部扇区至多常数重，原单位不重复。对非真标号用 1075 的独立观察。故
$$
           \mathbb E\sum_K b_K(h_K+f_K+T_K)=O(X_0).             \tag{3}
$$
有弦端碰到真实蓝折线时也可直接由三重交支付其在 (2) 中的**一次**费用，并在 (3) 中不列该弦。普通位置情况下横贯到给定墙上的弦端没有这样的重合。

每道所用墙与两道原蓝端给出 1085 的普通换面名字。对宽一用原单位内的见证侧。每个换面按所用单元和方向至多常数重。该篇式 (2) 逐墙成立，因而
$$
 \begin{split}
       \mathbb E\sum_K d_K^2
       &\le C\mathbb E\sum_K x_K^2
          +\frac{C}{W}\,\mathbb E\sum_q D_q^2\\
       &=O(N+X_0/W).
 \end{split}                                                     \tag{4}
$$
第一项只用一次 1106，不再乘上墙数或行数。联立 (2)–(4) 得 (1)。$\square$

<a id="scope"></a>

## 4　距离原问还有哪步

(1) 支付从 $U$ 到各自四角图 $V_K$ 的正体积。它没有说明怎样把所有长列只用一次宽块切完。窄块和大块底图到原列图之间的过渡仍可能占主要费用。特别地，用 $W=A$ 得到三维一批层的 $O(N)$，不能代入 1074 将全空间切割中的 $1+\log(2+A)$ 删去。

<a id="english"></a>

## English proof

For any interior-disjoint family of complete layers, Note 1110 gives the linear price of actual label incidences and pair intersections plus the squared bottom prices. Charge an intersection component ending at a physical edge to that actual edge-face event, once globally. Other exits use a true triple or the bottom. A remaining pair goes from red side to red side. This gives (2) with no product of the rim load and the number of entering faces.

Use every internal separator for width at least two and one outer wall for width one. Actual roof switches, spanning chord contacts and through-pair crossings are zero-detour positions. With independent observation their weighted sum is $O(X_0)$ in expectation, with bounded incidence at each position. This gives (3). Average the two ordinary end prices over the same carriers. The rim term in the bottom estimate costs only $O(N)$ for the entire family by Note 1106. This proves (4) and the claimed $O(N+X_0/W)$ bound without width logarithms. The transition from a selected state to the original columns is not included.
