# 519　同一端点组可以任意多次重现，每条中心弦在前后都能复用任意多次

2026-12-18 · [English proof](#english) · [退出与嵌套](518_expiration_and_nesting_in_the_inner_zone_of_convex_graphs.md#main) · [有理数重建](../experiments/verify_inner_zone_expiration.py)

<a id="main"></a>

## 1　两端各删常数次仍不够

**定理 1。** 给任意正整数 $m,h$。存在抛物线上的一般位置弦系，至多 $2m(4h+3)$ 条弦。其中同一个 [510 的二进分组](510_linear_lower_envelopes_of_parabola_chords.md#packing) 内有至少 $m$ 条不同中心弦的左半段内部记录，且中心弦各自在此前、此后都至少还有 $h$ 条左半段内部记录。还可令选中的 $m$ 条在各中心弦上的序号同奇偶。换线按 [517](517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#main) 的整张上链计，取 $K=256$。

这只排除了给每个端点组收常数笔的推广。对固定 $h$，构造中指定的次数和输入大小同阶。它不提供内区超线性下界。

<a id="one"></a>

## 2　一个中心的前后记录

先写相对坐标。弦 $[a,b]$ 在横坐标 $x$ 的支撑高度减去抛物线高度为 $(x-a)(b-x)$，区间外仍按这个公式比较。取大参数 $U>1$，中心弦为 $j=[0,U]$。对 $-h\le r\le h$，记
$$
 \rho_r=4^{-r},\quad
 H_r=1-\rho_r,\quad T_r=1-3\rho_r/4,\quad
 C_r=1-2\rho_r/3,\quad G_r=1-\rho_r/3.
$$
有 $H_r<T_r<C_r<G_r<H_{r+1}$。放
$$
     k_r=[U^{H_r},(r+h+1)U^2],\qquad
     i_r=[-2U^{C_r},U^{G_r}],\qquad t_r=U^{T_r}.
$$
在 $t_r$，除 $j$ 外在场的恰为 $k_s$ 中的 $s\le r$ 和 $i_s$ 中的 $s\ge r$。

$j$ 与 $k_r$ 和 $i_r$ 的横穿分别满足
$$
       y_r=(1+o(1))U^{H_r}>U^{H_r},\qquad
       x_r=(2+o(1))U^{H_r}.
$$
确实，设 $B=(r+h+1)U^2$，则
$$
       y_r=\frac{B U^{H_r}}{B+U^{H_r}-U},\qquad
       x_r=\frac{2U^{1+H_r}}{U-U^{G_r}+2U^{C_r}},
$$
这里用到 $C_r+G_r=1+H_r$。在 $[y_r,x_r]$ 的两个端点，中心弦高差同阶于 $U^{1+H_r}$。较早的 $k_s$ 高差同阶于 $U^{2+H_r}$，较晚的 $k_s$ 高差为负。其余 $i_s$ 中，$s>r$ 时高差同阶于 $U^{1+H_s}$，$s<r$ 时为负。故所有其他在场线严格较高，所有不在场线严格较低。目标两相邻线由交点次序分居中心段上方，仅在相应端点取等号。

支撑之间的差仿射，比较延续到整条中间边。该边贴着 $F_{t_r}$，因为在两端都能从下方接近中心线，而在 $t_r$ 处贴弧的开凸面由同一份严格符号决定。宽度量级依次为 $U^2,U,U^{G_r}$，两次换线都在左半段。于是确有连续记录 $k_r\to j\to i_r$。尤其 $r=0$ 的左端点对恒为 $(0,1)$。

<a id="many"></a>

## 3　分层加入而不会遮住旧交点

将一整份构造的横坐标同加 $c$，所有高差公式照旧。取 $2m$ 个严格递减的中心 $c$，均在 $1/7$ 的一个充分小邻域内。按此顺序加入各层，每次在前层都定好以后再取充分大的 $U$。每层先选 $c$ 避开旧端点。可同时使各层负下标的接触及指定换线都小于各层的 $c'+1$，非负下标的接触都大于各层的 $c'+1$，并且第零次的进入位置大于本层 $c+1$。

**新层不遮旧层。** 每个旧指定位置和接触都在新 $c$ 右侧。新中心及负下标的 $k_r$ 在所有旧接触处在场，在旧指定换线的高差趋于正无穷。负下标的 $i_r$ 两端趋向 $c$，在旧接触处不在场，在旧换线处高差为负。正下标的 $k_r$ 跑到右侧，正下标和零下标的 $i_r$ 横跨全部旧数据，高差趋于正无穷。对于 $k_0$，旧负下标记录的接触与两换线都在 $c+1$ 左边，旧非负下标的都在右边，后者用到中心按严格递减次序选取。在右侧旧换线处它的高差也趋于正无穷。故新支撑严格留在所需一侧。

**旧层不遮新层。** 新负下标记录的接触和换线都趋于 $c$，中心高差趋零，因为 $1+H_r<0$。每条旧弦在 $c$ 处高差非零，其符号恰决定该弦在新接触处是否在场。新第零次记录的接触趋于正无穷，旧弦全退，两个换线位置有界而中心高差趋于正无穷。正下标记录的接触和换线都跑到旧弦右端以外。三种情形均满足严格比较。

每层 $r=0$ 的点对 $(c,c+1)$ 在 510 的分组中均用无偏移网格，最小共同祖格为 $[0,2)$，往下十层的两个子格在所选邻域内固定。全部指定记录涉及有限多个严格比较与开条件。最后做充分小的一般扰动，仍在同组，且可避开端点重合和三线共点。各接触确定的面互异，层内由不同的在场名单区分，跨层的指定第零次记录由新中心弦与旧中心弦的在场情况区分。取第零次记录中序号同奇偶的至少 $m$ 条即可。$\square$

[精确复算](../experiments/verify_inner_zone_expiration.py)用交点处全部支撑的严格上下关系独立恢复各个在场名单的上链。在 1,015 张表中复算了 4,555 次上换线，找回全部 41 条指定记录及 71 对中心复用。另有 15 张小整数表出现共点，未用于一般位置断言。

<a id="english"></a>

## English proof

### Arbitrarily many repetitions away from both ends

**Theorem.** For any positive integers $m,h$ there are at most $2m(4h+3)$ parabola chords in general position with at least $m$ left-half internal records in one dyadic group of [510](510_linear_lower_envelopes_of_parabola_chords.md#packing), with distinct centers. Each center has at least $h$ earlier and $h$ later left-half records. The selected records can have the same rank parity on their respective centers. Use $K=256$ and the full ceilings of [517](517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#english). This disproves a constant bound per group after trimming either end by a constant. The example itself gives only linearly many specified records.

**One layer.** In local coordinates a chord on $[a,b]$ has signed excess $(x-a)(b-x)$ over the parabola, using its complete supporting line. For large $U$ take $j=[0,U]$. For $-h\le r\le h$ set
$$
 \rho_r=4^{-r},\quad H_r=1-\rho_r,\quad T_r=1-3\rho_r/4,\quad
 C_r=1-2\rho_r/3,\quad G_r=1-\rho_r/3 .
$$
Then $H_r<T_r<C_r<G_r<H_{r+1}$. Set
$$
   B_r=(r+h+1)U^2,\qquad k_r=[U^{H_r},B_r],\quad
   i_r=[-2U^{C_r},U^{G_r}],\quad t_r=U^{T_r}.
$$
At $t_r$ the active lines besides $j$ are precisely the $k_s$ with $s\le r$ and the $i_s$ with $s\ge r$. The crossings of $j$ with $k_r,i_r$ are at
$$
 y_r=\frac{B_r U^{H_r}}{B_r+U^{H_r}-U}=(1+o(1))U^{H_r}>U^{H_r},
 \qquad
 x_r=\frac{2U^{1+H_r}}{U-U^{G_r}+2U^{C_r}}=(2+o(1))U^{H_r}.
$$
Here $C_r+G_r=1+H_r$. At both positions the excess of $j$ is of order $U^{1+H_r}$. Earlier $k_s$ have excess of order $U^{2+H_r}$ and later ones have negative excess. For $i_s$ with $s>r$ it is of order $U^{1+H_s}$, and for $s<r$ it is negative. All active and inactive comparisons are strict except for the designated ties. The two neighboring lines are above $j$ on the intervening open edge. Affine comparison throughout and convexity of the sign cell certify the consecutive switches on the ceiling at contact $t_r$. Both are in the left halves, with widths of orders $U^2,U,U^{G_r}$.

**Superposition.** Translate every abscissa of a layer by $c$, which preserves the excess formula. Use $2m$ strictly decreasing centers $c$ in a sufficiently small neighborhood of $1/7$. Avoid old endpoints and take $U$ sufficiently large after each addition. Negative-index contacts and specified crossings can all be kept to the left of every $c'+1$ in this neighborhood. Nonnegative contacts can all be kept to the right. The zeroth entry is strictly to the right of its own $c+1$.

At the old contacts the new center chord and negative-index $k_r$ are active and at the old switches their excess tends to positive infinity. Negative-index $i_r$ shrink to $c$ and are inactive and strictly below. Positive-index $k_r$ move to the right. The other $i_r$ span all old data with excess tending to infinity. For $k_0$, old negative-index contacts and switches are on the left of $c+1$ and old nonnegative ones are on the right by decreasing centers. On that right side the excess at each old switch tends to infinity.

Conversely, at new negative indices the contacts and crossings tend to $c$ and the center excess tends to zero since $1+H_r<0$. Each old line has nonzero excess at $c$, with the sign required by activity. At the new zeroth index all old chords have expired, and the new center excess at the two bounded crossing locations tends to infinity. At positive indices both the contact and crossings move beyond all old ends. Thus all specified records survive.

Every zeroth pair is $(c,c+1)$ and uses the unshifted grid with smallest common ancestor $[0,2)$. The two descendants ten levels down are fixed in this neighborhood. A small generic perturbation preserves the finite strict comparisons, all designated adjacencies and the grouping. The contacts in a layer have distinct active sets, and different layers have distinct sets at the zeroth contacts since earlier centers have expired at the later zeroth contacts. Select at least $m$ zeroth records with equal rank parity. $\square$

The [exact check](../experiments/verify_inner_zone_expiration.py) reconstructs ceilings by comparing each crossing with every supporting line. It checks 4,555 ceiling switches on 1,015 tables, recovering all 41 designated records and 71 repeated-center pairs. It skips 15 small integer tables with concurrency.
