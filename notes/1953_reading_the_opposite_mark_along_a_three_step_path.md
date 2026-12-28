# 1953　从一个固定起点沿三步路读出对端标记

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [六步计数](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#main) · [相容性](1952_first_order_compatibility_from_two_discrete_affine_fits.md#main) · [三步读数的使用](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md#enlarge) · [有限核验](../experiments/handbook_20261223/reversible_marks_and_changing_polynomial_weights.py) · [English proof](#english)

<a id="main"></a>

## 1　每块只留两个参照标号

仍在 [1951](1951_three_nearby_references_detect_noncollinear_rates.md#main) 的设定下，取 [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#main) 的任一固定平衡层 $A=B=t=m^a$，$3/8\le a\le1$。假设在 $m^{4-o(1)}$ 面旗上已有 [1952 式 (1)](1952_first_order_compatibility_from_two_discrete_affine_fits.md#main) 的相容矩阵。这里可放宽矩阵的大小。假定对某些合格 $R\gg_*S$，相容误差至多 $e^{-R}$，矩阵大小至多 $e^S$，且 $R$ 不超过标记传递误差的合格门槛。

**定理。** 可保留 $m^{4-o(1)}$ 面旗，每一非空块只取一个参照点和一条参照行。已知二者的坐标和标记，在原来的公共参数外再加固定个统一门槛，即可由每个所用标号自己的两个坐标短读其标记，误差可忽略。公式可逐标号变化。每个标号在一个块内只需固定一份读法。

具体地，对端点坐标 $z$ 可取读数
$$
                            h(z)=W(z,\theta(z)),                   \tag{1}
$$
其中 $W,\theta$ 都是短单值函数，$\theta$ 取值在固定有界区间。在所用输入处 $W$ 局部 $C^2$，其一、二阶导数有温和上界。没有要求 $W$ 的值有温和上界。

<a id="paths"></a>

## 2　对两侧分别选起点

按 [1949 引理 1](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#main) 只在本层剥度，仍保留原矩阵。以下在每一非空块论证。将 $x,s,y-s_0x$ 分别减去格左端后除以 $X,S,XS$。对行取相应截距
$$
                  b'=\frac{b+(s-s_0)x_0-c_0}{XS},
$$
$c_0$ 为第三格左端。坐标有界、误差至多 $O(\tau/(XS))$，两种星间距至少 $1/t$，根层允许常数倍。两点至多共一行，由两种间距之积大于四倍误差即得。故 [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#main) 用未归一化矩阵给出
$$
                   \sum_{q,i} n(q,i)^2\le t^6 m^{o(1)},           \tag{2}
$$
$n(q,i)$ 计点 $q$ 到行 $i$ 的三步游走数。对偶相同。此处必须使用块内的估计。

每个终点有 $t^3m^{o(1)}$ 条无立即回退的三步路。去掉一小批终点即可使每个余终点的平方和至多 $t^3m^{o(1)}$。更确切地，取 $K=m^{o(1)}\to\infty$，使两侧大小、度数、(2) 上界的次幂因子及相应下界的倒数均至多 $K$。去掉平方和大于 $K^{10}t^3$ 的终点，单侧至多 $t^3/K^9$ 个，所失旗至多 $t^4/K^8$。可以只取消这些标号作为终点的资格，路径仍用原块。由 Cauchy，每个余终点有至少 $t^3 m^{-o(1)}$ 个不同的可用起点。两侧独立均匀各取一个参照标号，每面两端均留下的旗以至少 $m^{-o(1)}$ 的概率两端都可达。故可在本块保留 $t^4 m^{-o(1)}$ 面旗。各块因子一致，合计仍有完整主幂。

<a id="stationary"></a>

## 3　对中间横坐标求导

设参照点为 $q=(x_0',y_0')$，固定 $u_q$。选定一条无立即回退的路 $q,j,p,i$，目标为 $v_i$。现在用原坐标，写 $z=(s,b)$ 为终行坐标，$w$ 为中间横坐标。取
$$
       p'=(w,sw+b),\qquad
       s'=\frac{sw+b-y_0'}{w-x_0'},\qquad b'=y_0'-s'x_0'.
$$
用 $(s',b')$ 作为 $j$ 的坐标。按所选路的三份公式，依次用 $G_{qj},F_{pj},G_{pi}$ 从 $u_q$ 传递，得 $W(z,w)$。在 $z=(s_i,b_i),w=x_p$，所有替换坐标相差 $O(m\tau)$，标记误差可忽略。因 $|x_p-x_q|\ge1/m$，坐标映射的一、二阶导数至多 $m^{O(1)}$，故复合在该处局部 $C^2$，一、二阶导数温和。

固定 $z$ 对 $w$ 求导。三面重建的旗都精确关联。起点的坐标与标记导数都为零。每过一边，由 [1952 式 (1)](1952_first_order_compatibility_from_two_discrete_affine_fits.md#main) 知标记导数等于该端矩阵乘其坐标导数，误差仍可忽略。具体地，若上一步误差为 $E$，本步至多
$$
                  K_1(E+e^{-R}+e^S e^{-R_1}),                    \tag{3}
$$
其中 $K_1$ 温和，$R\gg_*R_1\gg_* S$。最后一项计入用重建坐标和传递标记代入一阶导数的代价，以及 $dy$ 中系数的扰动。由二阶界与固定三步即可。反向相容公式的逆导数代价也并入 $K_1$。终行固定，故
$$
               W(z,x_p)\simeq v_i,\qquad W_w(z,x_p)\simeq0.       \tag{4}
$$
以行作参照给点标记的证明完全对偶，可用对偶坐标后再换回。

<a id="select"></a>

## 4　只选择一个有界的中间参数

取统一合格 $T$ 使 (4) 的误差均不超过 $e^{-T}$。固定一个包含所有横坐标的有界有理开区间。在其中考虑下列关于 $w$ 的集合。要求 $W$ 在 $(z,w)$ 附近为 $C^2$，其一、二阶导数在该处不超过统一的温和界，且 $\|W_w(z,w)\|\le e^{-T}$。这些条件有短描述。可用固定个实量词写导数和连续性，门槛作为共同实参数。

按 [1944](1944_controlled_charts_and_values_at_small_gradients.md#main) 将公共参数、参照数据、$z$ 放在 $w$ 前面分解。选包含 $x_p$ 的纤维格。点格直接取该点，开区间取两端点中点，记为 $\theta(z)$。这是短单值选择，实际选哪一个格允许随终点改变。沿格内线段变化至多为区间总长乘 $e^{-T}$，故 (1) 读数成立。整个选择不以 $x_p$ 为输入。$\square$

---

<a id="english"></a>

# Reading the opposite mark from a fixed start along a three-step path

Use [1951](1951_three_nearby_references_detect_noncollinear_rates.md#english) at a fixed balanced level $A=B=t=m^a$ of [1949](1949_expansion_from_narrow_intervals_and_balanced_boxes.md#english), $3/8\le a\le1$. Suppose $m^{4-o(1)}$ flags have the compatible matrices of [1952](1952_first_order_compatibility_from_two_discrete_affine_fits.md#english), allowing size at most $e^S$ and compatibility error at most $e^{-R}$ for admissible $R\gg_*S$. Assume also mark transfer errors at most $e^{-R}$.

**Theorem.** Retain $m^{4-o(1)}$ flags and choose one reference point and one reference row per occupied box. From their coordinates and marks, the original common parameters and boundedly many common thresholds, the mark of each used label is short-readable from its own two coordinates with negligible error. Fix one choice per label per box. For endpoint coordinates $z$ the reading has form $h(z)=W(z,\theta(z))$ with short single-valued maps, $\theta$ in a fixed bounded interval and $W$ locally $C^2$ at the selected input with moderate first and second derivative bounds. Its value can be unbounded.

**Proof.** Peel at this level by 1949, retaining the matrices. Subtract the interval origins from $x,s,y-s_0x$ and divide by $X,S,XS$ respectively, with new intercept $(b+(s-s_0)x_0-c_0)/(XS)$ for third origin $c_0$. Coordinates are bounded, error is $O(\tau/(XS))$, both separations are at least $1/t$ up to absolute factors. Two distinct points have at most one common row by the product of the separations. In each box [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#english) gives
$$
                     \sum_{q,i}n(q,i)^2\le t^6 m^{o(1)}
$$
for the three-step walk counts from point $q$ to row $i$.

There are $t^3 m^{o(1)}$ nonbacktracking three-step paths to each endpoint. Bound all subpower losses in sizes, degrees and the displayed estimate by $K=m^{o(1)}\to\infty$. Exclude as targets the at most $t^3/K^9$ vertices per side with square sum above $K^{10}t^3$, losing at most $t^4/K^8$ flags per side. Paths may still use the original box. By Cauchy each remaining target has $t^3 m^{-o(1)}$ distinct possible starts. Independently choosing a uniform reference on each side reaches both ends of each remaining flag with probability at least $m^{-o(1)}$. Fix a pair retaining $t^4m^{-o(1)}$ flags in the box. Losses are uniform across boxes.

Use original coordinates again. Hold the reference point $q=(x_0',y_0')$ and $u_q$ fixed. For a nonbacktracking path $q,j,p,i$ let $z=(s,b)$ be the terminal row and $w$ the intermediate abscissa. Set
$$
 p'=(w,sw+b),\quad s'=(sw+b-y_0')/(w-x_0'),\quad b'=y_0'-s'x_0'.
$$
Use $(s',b')$ for $j$. Compose the selected $G_{qj},F_{pj},G_{pi}$ from $u_q$ to obtain $W(z,w)$. At the actual $z,w=x_p$, coordinate substitutions cost $O(m\tau)$ and mark errors remain negligible. The denominator is at least $1/m$ in modulus, giving polynomial coordinate derivative bounds and moderate first and second derivatives of the composition.

Differentiate in $w$ with $z$ fixed. The reconstructed flags are exactly incident. At the start both derivatives vanish. At each edge compatibility gives the derivative of the mark as the endpoint matrix applied to the coordinate derivative, up to negligible error. Given previous error $E$ the next is at most $K_1(E+e^{-R}+e^S e^{-R_1})$ with moderate $K_1$ and $R\gg_*R_1\gg_*S$. The last term covers perturbing first derivatives and incidence coefficients, by the second derivative bounds. Inverse derivative costs are moderate too. The terminal row is fixed, so $W(z,x_p)\simeq v_i$ and $W_w(z,x_p)\simeq0$. Starting from a row is dual.

Take a common admissible $T$ for these two errors. In a fixed bounded rational interval containing all abscissae require local $C^2$ regularity at $(z,w)$, the uniform moderate derivative bounds there and $\|W_w(z,w)\|\le e^{-T}$. These are short conditions with common thresholds. Use [1944](1944_controlled_charts_and_values_at_small_gradients.md#english) with parameters, references and $z$ before $w$. In the fiber cell containing $x_p$ choose the point itself for a section or the midpoint for an open interval. This short selection $\theta(z)$ needs no $x_p$ as input. The variation of $W$ in this cell is at most the interval length times $e^{-T}$. This proves the asserted reading. $\square$
