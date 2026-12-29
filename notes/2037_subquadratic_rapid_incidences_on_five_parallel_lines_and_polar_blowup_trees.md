# 2037　五条平行线上的急降残差表有 $O(S^{11/6})$ 条行

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [弦高](2036_nonconsecutive_secant_injectivity_mds_hypergraph_barriers_and_sector_forests.md#main) · [整数行](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) · [成对插值](2038_paired_double_column_microclone_lower_bounds_anisotropic_whitening_and_web_rigidity.md#main) · [有限核验](../experiments/handbook_20261223/five_parallel_lines_and_paired_microclone_trees.py) · [English proof](#english)

<a id="main"></a>

## 1　任意实纵坐标

在 $x_1<\dots<x_K$ 处分别给至多 $S$ 个实纵坐标，$K\ge5$。一行 $e$ 各取一个标号和一个仿射函数 $l_e$。假设各竖差非零，
$$
 \lambda_e(t)=-\log_2|y_{e,t}-l_e(x_t)|,\quad
 \lambda_e(t+1)-\lambda_e(t)\ge98E,\quad E\ge15.
$$
在同一位置共用标号的任意两行，其该位置深度相差至少 $E$。对前五列的任意 $a<b<c$，要求 $(x_c-x_a)/(x_c-x_b)\le2^E$。则
$$
                         |\mathcal F|\le C S^{11/6}.
$$
不假设不同列之间同一个纵坐标只能出现一次。指数是这个平面辅助表的行数上界，原题的凸集没有这样的列限制。

对每一列用颜色 $c_t(e)=\lfloor 3\lambda_e(t)/E\rfloor$，标号和颜色一起确定行。任取 $1\le a<b<c\le5$。若三标号限制在 $u$ 个分列标号中，可见的 $c_a$ 至多 $C u$ 种。固定这三个位置后，[2036](2036_nonconsecutive_secant_injectivity_mds_hypergraph_barriers_and_sector_forests.md#main) 的 $\mu$ 是常数，把三列纵坐标分别乘 $1,-\mu,\mu-1$。每个 $G$ 是公共向量上一个恰有三项为一的整数行。由 [1435 引理 1](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english)，$\log_2|G|$ 落入至多 $u$ 个总长 $O(u)$ 的区间。反号后各扩一比特，仍只碰到 $O(u)$ 个宽 $E/3$ 的档。这里无需控制 $\mu$ 的算术高度。

<a id="covers"></a>

## 2　同一首列颜色的六份覆盖

对第一列颜色 $b$，在六个 $(1,i,j)$ 三列投影上分别取最大匹配，设六个大小的最大值为 $\nu_b$。若 $\nu_b\ge D\ge1$，至少在一个投影内可取 $D$ 条不交边，先按此投影分组。以 $D^{-1/3}$ 的概率独立取标号，故这个颜色被看见的概率至少为 $1-(1-1/D)^D$。由上一节的诱导颜色上界及期望样本量，
$$
                  \#\{b:\nu_b\ge D\}=O(SD^{-1/3}).               \tag{1}
$$

取六个匹配的标号并 $U_b$，大小至多 $18\nu_b$。该色中第一标号属于 $U_b$ 的行至多 $18\nu_b$ 条。其余行在位置二至五中任两位置至少有一个标号在 $U_b$，否则相应最大匹配还可增加。因此有三个后续位置的标号都在 $U_b$。固定这三列，最早位置的颜色按上节至多 $O(\nu_b)$ 种，标号至多 $18\nu_b$ 种。由确定性，颜色 $b$ 的整组行数为 $O(\min(S,\nu_b^2))$，第一项直接数第一标号。

在 $D\le\nu_b<2D$ 上使用 (1)，得
$$
       |\mathcal F|\lesssim
       \sum_{D=1,2,4,\ldots\le S} SD^{-1/3}\min(S,D^2)
       =O(S^{11/6}).
$$
在 $\sqrt S$ 两边分别为几何和。$\square$

若各位置的横坐标还随标号变化，则乘在纵坐标上的系数也随另外两点变化。上面的线性计数不能直接移用。

---

<a id="english"></a>

# At most S to the power 11/6 rows on five parallel lines

Suppose each of $K\ge5$ vertical lines has at most $S$ labeled ordinates. Assume the nonzero residuals, rapid depth increases, local depth separation and abscissa ratios of §1. Use colors $\lfloor3\lambda_e(t)/E\rfloor$. The label at a slot and its color determine the row. For any three of the first five slots in increasing order, the first depth is within one bit of the negative log of the absolute chord extrapolation. The three coefficients are fixed. Absorb them into the ordinates. Integer linear forms of norm $\sqrt3$ on $u$ such entries have logarithms in at most $u$ intervals of total length $O(u)$ by [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english). Thus the three labels in any set of size $u$ see at most $O(u)$ first colors.

For each first color $b$ take a maximum matching on each projection $(1,i,j)$, with maximum size $\nu_b$ over those six tests. Sampling each label with probability $D^{-1/3}$ sees any color with $\nu_b\ge D$ with probability bounded below in one of these tests. This gives (1). The union of matching vertices has size at most $18\nu_b$ and meets every test. Charge rows whose first label belongs to the union directly. In all others at least three of the last four labels lie in the union. On any fixed such triple the earliest label and color each have $O(\nu_b)$ choices. Thus there are $O(\min(S,\nu_b^2))$ rows of color $b$. The dyadic sum in §2, split at $\sqrt S$, gives $O(S^{11/6})$. This proof needs fixed columns and does not apply to general convex sets.
