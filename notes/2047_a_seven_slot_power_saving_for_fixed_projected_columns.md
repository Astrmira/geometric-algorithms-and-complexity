# 2047　固定投影列的七标号降幂，以及按标号给定短整系数的扩展

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [线性读数](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) · [六标号构造](2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#main) · [组合判据](2046_induced_color_counts_on_h_slots_and_two_overlapping_covers.md#main) · [秩四表](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) · [有限核验](../experiments/handbook_20261223/rank_four_triple_interpolation_and_color_covers.py) · [English proof](#english)

<a id="main"></a>

## 1　同一类表在六和七之间分开

在 [1590](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) 的表中，给定位置 $t$，允许该位置各标号的列在一条共同方向上任意移动。具体地，有固定向量 $p_t,w\in\mathbb R^4$，出现于位置 $t$ 的标号满足
$$
          v_x=p_t+y_{t,x} w,\qquad d_a(x)=d_{a,t}\quad(1\le a\le4).
                                                                    \tag{1}
$$
同一个 $w$ 用于所有位置。$p_t,w,d_{a,t},y_{t,x}$ 均可为任意实数据，除原条件外无精度限制。不同位置按位置加标记，至多 $qM$ 个标号。只假定 (1) 在某个固定线性坐标变换后成立也可以，因为行列式只多一个共同倍数。

**定理。** 对任一枢轴，固定 $q,A$，满足 (1) 的原表最大行数在 $q=5,6$ 是 $\Theta(M^2)$，在 $q\ge7$ 是 $O_q(M^{29/15})$。二次下界由 [2045](2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#interpolate) 给出，该篇公共变换后的列仍有 (1) 的形式。后一个上界是这一类表的计数结论，一般五维弱网的归约还允许投影列自由变化。

<a id="linear"></a>

## 2　更一般的线性条件

固定每个可读位置 $r$，即 $j_*\le r\le q-4+j_*$。给每个标号指定一个实数偏移 $b_{r,x}$，可取零。在每行选取
$$
      Z_r=\ell_r+b_{r,x_r}+c_r',\qquad c_r'\in C_i,                \tag{2}
$$
$C_i$ 为 1590 式 (4) 中含零的系数平移集。$Z_r$ 对各个四位置测试须取同一值。假设对任意四位置 $I$ 及其中第 $j_*$ 个位置 $r$，任意非空分列标号集 $W$，在 $I$ 的四个标号都属于 $W$ 的全部行上，存在共同实向量 $Y_{I,W}$，长度至多 $C|W|$，有
$$
             |Z_r+\log_2|z\cdot Y_{I,W}||\le E/10,\qquad
                z\in\mathbb Z^{\dim Y_{I,W}},\quad \|z\|_2\le 2^{CE}.  \tag{3}
$$
$z$ 可逐行改变，内积须非零，$C$ 固定。则第 1 节的上界仍成立，常数还可依赖 $C$。

**证明。** 颜色取 $\lfloor 3Z_r/E\rfloor$。由 1590 式 (4)，同一标号处所有选中中心的距离严格大于或等于 $2E$，故颜色及该标号确定行。由 [1435 引理 1](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english)，非零内积绝对值的对数落在至多 $C|W|$ 个区间内，总长度至多 $C|W|\log_2(3\cdot2^{CE})$。反号并将各端扩大 $E/10$ 后，所交宽 $E/3$ 的格子仍仅有 $O_C(|W|)$ 个。固定一个可读位置即得 $O_C(M^2)$。七个及以上位置用 [2046](2046_induced_color_counts_on_h_slots_and_two_overlapping_covers.md#main) 取 $h=4$，得到 $2-1/15$。$\square$

对于 (1)，四列行列式按列展开后，含有两个及以上 $w$ 的项全部为零。因此归一化行列式为
$$
                       a_I+\sum_{t\in I} a_{I,t} y_{t,x_t}.
$$
将常数项和每个在 $W$ 中出现的单标号项直接列入 $Y_{I,W}$ 即可。系数只用零一，原表式 (2) 给出所需精度。

## 3　允许投影位置和权重随标号变化

还有下列充分条件。给一个共同可逆矩阵 $D$，设四个归一化向量 $d_a(x)v_x$ 的前三个坐标在 $D$ 坐标系中都是高度至多 $2^{C E}$ 的有理数（高度取分子模与正分母的最大值）。第四坐标可逐向量任意。则同样的上界成立。事实上每个测试按最后一行展开，先把 $|\det D|$ 或其倒数并入第四坐标。所有系数是固定大小的有理子式，同一测试共同清分母所乘整数的二进制对数为 $O_C(E)$。这只会给负对数带来 $O_C(E)$ 的误差。第 2 节中将 $E/10$ 改为任意 $C_1 E$ 仍只增加区间覆盖的固定倍数，故适用。这里一般实矩阵的四列子式能否满足 (3) 仍是独立问题。

---

<a id="english"></a>

# Seven labels with fixed projected columns and an extension to short integer coefficients

Suppose the table of [1590](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) has (1), with one common direction $w$ and arbitrary real positions along it. The normalization weights are fixed by slot. An invertible common linear change is harmless. For either pivot the maximum row count in this model is $\Theta(M^2)$ for lengths five and six and $O_q(M^{29/15})$ for lengths at least seven. The lower bound is [2045](2045_interpolation_in_triples_for_both_pivots_of_rapid_rank_four_tables.md#interpolate), which uses precisely this type of data. The restriction on projected columns is additional to the general criterion for dimension five.

More generally, at each readable slot $r$ choose $Z_r$ by (2) with a fixed label offset and a permitted row shift. This choice must be the same for all tests reading this slot. Assume (3) for each quadruple of slots $I$ reading $r$ and each nonempty set of slot labels $W$, with one common vector of length at most $C|W|$ for all rows supported on $W$ at those four slots. The integer coefficient vector of norm at most $2^{CE}$ may vary between rows.

Color by $\lfloor3Z_r/E\rfloor$. At a fixed label the shifted level centers are separated by at least $2E$ from the disjointness condition, so color and label determine the row. The logarithms of the nonzero inner product magnitudes lie in at most $C|W|$ intervals of total length at most $C|W|\log_2(3\cdot2^{CE})$ by [1435, Lemma 1](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english). Reflect and enlarge each interval by $E/10$ on both sides. They meet $O_C(|W|)$ bins of width $E/3$. This gives $O_C(M^2)$ by one readable slot and the claimed saving by [2046](2046_induced_color_counts_on_h_slots_and_two_overlapping_covers.md#main) with $h=4$ for length at least seven. The same reasoning allows any fixed multiple of $E$ as approximation error in (3).

In (1) every term using the common direction twice vanishes in the determinant expansion. The normalized determinant is a fixed constant plus one single-label term per slot. Store these entries for the labels of $W$ and use zero-one coefficients. The original determinant condition yields (3) with zero offsets and shifts.

One can also allow the first three coordinates of every normalized column $d_a(x)v_x$ in a common invertible frame to be rational of height at most $2^{CE}$, with arbitrary fourth coordinates. Expand along the last row, absorbing the common determinant factor into those coordinates. The rational minors have bounded size as expressions in the coefficients. Clearing their denominators separately for each test costs only $O_C(E)$ bits and changes the log by at most $O_C(E)$. This is covered by the relaxed error above. The unrestricted real case still needs its own argument.
