# 1487　五维一个未定切口，用七组标号支持一段可用尺度

2026-12-25 UTC · 手册第 2 问 · [五维三标记法](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md) · [区间选择引理](1486_interval_selection_from_disjoint_products_with_linearly_many_observed_scales.md) · [English proof](#english)

<a id="main"></a>
## 1　预选函数只占一格

沿用 [1395 第 2 至 4 节](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english) 的满秩有序组。六行 $F_0,\ldots,F_5$ 正且可逆，每个相邻比值从一组到任一后组至少增长 $H$ 倍。配对为 $(0,1),(2,3),(4,5)$。设有一个切口未定，两侧至少已读一侧。必要时同时反转行序和组序，把未读行置于左侧。令
$$
 U=F_u,\quad V=F_{u+1},\qquad u\in\{1,3\},\qquad S=V/U.
$$
已知预选函数 $W$ 在各待用组上满足 $cV/C\le W\le CcV$，$C$ 固定，$c>0$ 未知。取 $H$ 足够大。三个比较标号 $Z_0<Z_1<Z_2$ 来自不同组，记
$$
 w_i=\log_2(S(Z_{i+1})/S(Z_i))\qquad(i=0,1).
$$
在相邻比较组间各留足常数个完整组，在两端也留足其余块的位置。

**引理。** 若 $w_0\le Lw_1$，$L\ge1$，则存在一个整数区间 $\mathcal I$ 和七个不同组，满足下面两条。

1. 对每个 $b\in\mathcal I$，仅凭 $b,L,W$，就能按下式为每对左右标记 $A,B$ 给出至多 $\lceil12L\rceil$ 个相邻系数比，至少一个适用。各标记的参考单形相同。
$$
                 \frac{W(A)}{W(B)}2^{\,j2^b/(3L)},
                   \qquad 1\le j\le\lceil12L\rceil .                \tag{1}
$$
2. 在七组的有序笛卡尔积上，每个元组的下列档号有定义且属于 $\mathcal I$。$I$ 表示五个锚点，$[I,p]$ 为六列原齐次行列式。
$$
      \lambda=\log_2\left|\frac{[I,p]\,W(q)}{[I,q]\,W(p)}\right|,
             \qquad b=\lfloor\log_2\lambda\rfloor .                \tag{2}
$$

反转后按相反方向使用系数比，回到原序时取倒数。七个组只为证明存在可用档号，不加入生成刺点的三元组。

<a id="proof"></a>
## 2　用任意锚点估计实际增长

在 $Z_0$ 与 $Z_1$ 之间按序放置 $u$ 个锚点组、$p$ 组和整个左块。在 $Z_1$ 与 $Z_2$ 之间放置 $q$ 组和 $5-u$ 个锚点组。右块在 $Z_2$ 之后。令 $x_A=\log_2(S(Z_1)/S(A))$，$x_*=\max_A x_A$。

在六行坐标中，任意有序六列的行列式都是对角积的 $1+O(1/H)$ 倍。每纠正一次相邻逆序，乘积至少增大 $H$ 倍。将 $p$ 或 $q$ 插入相同的锚点组，其在对角积中对应的都是 $U$ 行。因而
$$
          |\lambda-\log_2(S(q)/S(p))|\le 1+2\log_2 C
$$
对七组的全部选择成立。增大 $H$ 后，右侧误差小于 $x_*/2$ 且小于 $w_1$。真实增长在 $x_*$ 与 $w_0+w_1$ 之间，从而
$$
                 x_*/4\le 2^b\le 3Lw_1 .                          \tag{3}
$$
以满足 (3) 的整数为 $\mathcal I$。任取其中一档，式 (1) 的指数步长不大于 $w_1$，末项指数至少 $x_*$。对任意 $A$，首个达到 $x_A$ 的指数 $z$ 不超过 $x_A+w_1$。于是 $S(A)2^z$ 在两固定参考比值 $S(Z_1),S(Z_2)$ 之间，可直接应用 1395 的共同单形论证。

在预选 $W$ 后，每个标号只需五个原坐标和一个实数读数。式 (2) 是固定多项式商的双对数档，满足 [1486 第 3 节](1486_interval_selection_from_disjoint_products_with_linearly_many_observed_scales.md#poly) 的线性计数。在任意输入上可预先对全部有定义的七元组使用区间选择引理。$W$ 在待用组外不需满足估计，未定义处可补零并跳过零因子。

<a id="english"></a>
# Seven witness groups for one undetermined cut in dimension five

**Abstract.** A single reading on the right of a cut suffices to define a function of seven labels. When two consecutive logarithmic increments do not decrease too quickly, a whole interval of bins works for the coefficient choice. Every tuple from seven large groups supplies a bin in that interval. The witness labels are not additional marks in the output formula.

## 1. Statement

Use the full-rank ordered groups of the [five-dimensional proof, Sections 2 to 4](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english). Invertible rows $F_0,\ldots,F_5$ are positive on the groups. Each adjacent ratio grows by a factor at least $H$ between any earlier and later group. Pair the rows as $(0,1),(2,3),(4,5)$. Suppose one cut is undetermined, with at least one side read. If necessary reverse both orders so that the unread row is on the left. Put
$$
 U=F_u,\qquad V=F_{u+1},\qquad u\in\{1,3\},\qquad S=V/U.
$$
A preselected reading $W$ satisfies $cV/C\le W\le CcV$ on the groups to be used, with fixed $C$ and an unknown $c>0$. Choose $H$ sufficiently large in terms of $C$. Take comparison labels $Z_0<Z_1<Z_2$ from distinct groups and put
$$
 w_i=\log_2(S(Z_{i+1})/S(Z_i))\qquad(i=0,1).
$$
Leave enough groups between consecutive comparisons for the fixed number of slots below, and on both ends for the other blocks and their cuts.

**Lemma.** If $w_0\le Lw_1$ with $L\ge1$, there are an integer interval $\mathcal I$ and seven distinct groups satisfying the following properties.

1. Each $b\in\mathcal I$ gives the list below of adjacent coefficient ratios for neighboring marks $A,B$. At least one choice works for every pair, with a common reference simplex.
$$
                 \frac{W(A)}{W(B)}2^{\,j2^b/(3L)},
                   \qquad 1\le j\le\lceil12L\rceil .                \tag{1}
$$
2. Every tuple in the ordered product of the seven groups has a well-defined bin in $\mathcal I$ by the following formula. Write $I$ for five anchors, and $[I,p]$ for the determinant of six original homogeneous columns.
$$
       \lambda=\log_2\left|\frac{[I,p]\,W(q)}{[I,q]\,W(p)}\right|,
              \qquad b=\lfloor\log_2\lambda\rfloor .               \tag{2}
$$

After reversing the orders, invert the coefficient ratio to return to the original convention. Only the three marks of the original construction enter the output.

## 2. Estimating the growth with arbitrary anchors

Between $Z_0$ and $Z_1$ place $u$ anchor groups, the group for $p$ and the whole left block in that order. Between $Z_1$ and $Z_2$ place the group for $q$ and then $5-u$ anchor groups. The right block follows $Z_2$. Write $x_A=\log_2(S(Z_1)/S(A))$ and $x_*=\max_A x_A$.

In the six row coordinates the determinant of any six ordered columns from distinct groups is the diagonal product times $1+O(1/H)$. Correcting an adjacent inversion in the assignment of columns increases the product by a factor at least $H$. Inserting either $p$ or $q$ into the same anchors puts it at row $U$ in the diagonal product. The coordinate determinant, the sorting sign and the contributions from all anchors cancel in the ratio of diagonal estimates. Thus for all choices from the seven groups
$$
              |\lambda-\log_2(S(q)/S(p))|\le 1+2\log_2 C .
$$
Increase $H$ so the error is less than $x_*/2$ and less than $w_1$, with $x_*/2\ge1$. The true increment is between $x_*$ and $w_0+w_1$. Consequently
$$
                  x_*/4\le 2^b\le 3Lw_1 .                          \tag{3}
$$
Take all integers satisfying (3) as $\mathcal I$. For each such bin the step in the exponents of (1) is at most $w_1$ and the last exponent reaches at least $x_*$. For any $A$ the first exponent $z$ reaching $x_A$ satisfies $x_A\le z\le x_A+w_1$. Thus $S(A)2^z$ is between the fixed ratios at $Z_1,Z_2$. Formula (1) gives the required coefficient ratio within the fixed factor $C^2$. The common simplex argument applies without changing the references. $\square$

Once $W$ is preselected, give each label its five original coordinates and one arbitrary real reading. Formula (2) gives double logarithmic bins of a fixed polynomial quotient. The [linear count for tuple functions](1486_interval_selection_from_disjoint_products_with_linearly_many_observed_scales.md#english) therefore applies to every subset. Undefined readings off the groups may be set to zero, skipping all zero factors. No comparison with $V$ outside the successful groups is required.
