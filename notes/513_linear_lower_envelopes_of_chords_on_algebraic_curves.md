# 513　任意固定次数的严格凸代数弧，弦下包络都是线性的

2026-12-18 · [English proof](#english) · [端点分组](510_linear_lower_envelopes_of_parabola_chords.md#repeat) · [长弦](511_linear_chord_envelopes_under_power_bounds_on_the_second_derivative.md#active) · [幂区间](512_power_intervals_and_the_two_logarithmic_exceptions_on_algebraic_graphs.md#main) · [三维的名单](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#main)

<a id="main"></a>

## 1　切片中留下的弦参数

**定理 1。** 同一张连续严格凸函数图上的 $n$ 条弦，若原图包含于总次数不超过 $D$ 的非零多项式的零集，则下包络复杂度为
$$
                          O\big((D+1)^{C} n\big)                  \tag{1}
$$
其中 $C$ 为绝对常数，界统一于曲线系数和端点位置。对每个固定的 $D\ge2$，最坏阶为 $\Theta_D(n)$。

**证明。** 取 [512](512_power_intervals_and_the_two_logarithmic_exceptions_on_algebraic_graphs.md#main) 的分点，必要时加入定义域的有限边界。先处理两端在同一开段的弦。二阶导数比至多八时用 [510](510_linear_lower_envelopes_of_parabola_chords.md#main)。其余段用 [511](511_linear_chord_envelopes_under_power_bounds_on_the_second_derivative.md#main)，因为有理指数的分子与分母都是多项式量，非零的 $p+1,p+2$ 的倒数亦然。不同开段内的包络只需相加。

其余每条弦的闭横区间包含至少一个分点。按其中任选一个分组，每组的弦有公共横坐标，故在两侧用单侧序列界，组内包络复杂度为组大小的一次量。逐组用 [388 §1](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#main) 的合并规则，或直接在各组包络的公共分点之间取所有在场直线的最小值。组数至多 $(D+1)^{O(1)}$，连同上段包络得 (1)。抛物线和不交横区间给出下界。$\square$

换用端点处可能不连续的严格凸函数，只需另将共用定义域左端和右端的弦各列一组。半代数图只要格式有界，也有相应结论。对给定无量词描述，去掉恒零多项式，把用到的其余多项式相乘。图上每点至少有一个因子为零，否则在一个平面邻域中所有真假值不变。故总次数可取各次数之和。

<a id="circle"></a>

## 2　圆盘内的弦，从固定方向观察

**推论 2。** 圆或任一非退化椭圆上任取 $n$ 条弦，从任一固定方向观察，其下包络复杂度为 $O(n)$。

**证明。** 旋转后垂直观察。竖弦只影响自身的横坐标，另计 $O(n)$。在椭圆两极端横坐标之间，它的内部是一条下界严格凸、上界严格凹的开带。两端在下界的弦满足定理 1。其余非竖弦至少一端在上界或列端，由 [388 引理 2](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#band) 单独即有线性下包络。也可直接按左端在上界和右端在上界分两份。右端在上界的一份中若下包络胜者依次有 $abab$，则中间两次在二者共同定义域中使 $a$ 降到 $b$ 以下。此后 $b$ 要再获胜，必须延续到 $a$ 的末端以后，此时它在上界以下，矛盾。左端反向。合并各份即可。$\square$

这里可以直接在椭圆坐标中比较，不必假设将圆送到抛物线的射影变换保持平行视线。定理 1 和推论 2 对应 [Nivasch §1.3](https://arxiv.org/pdf/1503.03462#page=6) 的下包络序列。对于内区，某些贴弧面的顶边可以超出该面接触原弧的横坐标区间，因而还要处理不沿给定方向可见的部分。

<a id="folds"></a>

## 3　代回三维的直接换面

采用 [389 式 (1)](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#main) 的三维输入、一般方向、$1\le r\le n$ 及直接换面权 $z_{ij}$。这里的 $z_{ij}$ 计从原边沿同一竖线直接看见的真实折棱，按抽样概率加权。由定理 1，
$$
               \sup_{u\ge1}\zeta_D(u)=O\big((D+1)^C\big).
$$

**推论 3。** 对每个 $1\le D\le r^{1/3}$ 的整数，有一份只依赖原边和 $D$ 的无序标签对名单 $B_D$，使
$$
       |B_D|=O(n^2/D),\qquad
                 \sum_{\{i,j\}\notin B_D} z_{ij}
                     = O\big(r^2 (D+1)^{C+1}\big).               \tag{2}
$$
同一份名单对所有 $r\ge D^3$ 有效。取任意固定比例 $\epsilon>0$，可使名单至多有 $\epsilon n^2$ 项，其余费用为 $O_\epsilon(r^2)$。若 $r$ 小到不容许相应的 $D$，取空名单，用每条原边至多二次的截段交点数及 $p^3=(r/n)^3$，总量 $O(r^3)=O_\epsilon(r^2)$。

**证明。** 把上式代入 389 定理 1。该篇用 [Guth 的分割](https://arxiv.org/abs/1410.8871)控制两条原边遇同一开室的名单，名单外的真实交点归入曲边带的弦，故 (1) 正好适用。$\square$

这给出任意固定小比例名单外无额外增长因子的**直接**换面界。名单内的费用、侧向可达的换面，以及把切口代回实际空间分割的费用，还要分别控制。

<a id="english"></a>

## English proof

### Linear lower envelopes of chords on algebraic curves

**Theorem.** Suppose a continuous strictly convex graph lies in the zero set of a nonzero real polynomial of degree at most $D$. The lower envelope of any $n$ chords has complexity $O((D+1)^C n)$ for an absolute $C$, uniformly in the coefficients and the endpoints. For fixed $D\ge2$ the worst case is linear.

**Proof.** Split the graph by [512](512_power_intervals_and_the_two_logarithmic_exceptions_on_algebraic_graphs.md#english), also marking finite domain boundaries. For chords contained in an open piece apply [510](510_linear_lower_envelopes_of_parabola_chords.md#english) if the second derivative ratio is at most eight. Otherwise apply [511](511_linear_chord_envelopes_under_power_bounds_on_the_second_derivative.md#english). The rational exponent has polynomially bounded numerator and denominator, so $|p|$ and the reciprocals of the nonzero numbers $|p+1|,|p+2|$ are polynomially bounded. Envelopes in different open pieces simply concatenate.

Assign each remaining chord to one split abscissa in its closed interval. All chords assigned to that abscissa span it and have a linear envelope by the one-sided argument on each side. There are polynomially many such groups. Between consecutive breakpoints of all their envelopes and the first envelope, take the minimum of the active affine functions. This costs at most a polynomial factor. Disjoint intervals on the parabola give the lower bound. $\square$

One can group chords incident to either extreme endpoint separately if the graph has endpoint discontinuities. A bounded-format semialgebraic graph also satisfies the theorem. In a quantifier-free description the product of the nonzero test polynomials vanishes on the graph, since otherwise membership would be constant in a planar neighborhood.

**Circles and ellipses.** For chords of a circle or ellipse the lower envelope in any fixed viewing direction has linear complexity. Rotate to make the direction vertical. Vertical chords count only at individual abscissas. The interior is a band with strictly convex lower boundary and strictly concave upper boundary. Apply the theorem to chords with both endpoints on the lower boundary. The others have an endpoint on the upper boundary or a column end. Those ending on top avoid $abab$ on their envelope. At the middle visits $a$ passes below $b$. For $b$ to win again it must continue past the end of $a$, where it is strictly below the upper boundary, a contradiction. Reverse the argument for chords starting on top and merge the envelopes as in [388](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#band). This proof preserves the viewing direction. It concerns the lower envelope in [Nivasch, Section 1.3](https://arxiv.org/pdf/1503.03462#page=6). A face incident to the curve can extend outside its interval of contact.

**Application in three dimensions.** For the direct switch weights $z_{ij}$ and general position of [389](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#main), the theorem gives $\sup_u\zeta_D(u)=O((D+1)^C)$. Substitute in that note's bound from [Guth's partition theorem](https://arxiv.org/abs/1410.8871). For an integer $1\le D\le r^{1/3}$ the resulting list of unordered pairs depends only on the original edges and $D$ and satisfies
$$
         |B_D|=O(n^2/D),\qquad
         \sum_{\{i,j\}\notin B_D}z_{ij}=O(r^2(D+1)^{C+1}).
$$
A common list works for all $r\ge D^3$. For any fixed $\epsilon>0$ a list of size at most $\epsilon n^2$ suffices for an $O_\epsilon(r^2)$ bound outside it. At bounded $r$ use the empty list and the trivial $O(r^3)$ estimate from summing all triples with weight at most $(r/n)^3$. The cost inside the list, lateral switches and the spatial subdivision remain separate questions.
