# 1990　弱网的编码可以随目标移动，记录维数加公共参数数目

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [固定编码](1591_weak_nets_with_different_algebraic_readings_for_each_heavy_sublist.md#main) · [切片代表](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main) · [对数微分](1984_a_finite_list_from_a_small_logarithmic_differential.md#main) · [有限核验](../experiments/handbook_20261223/moving_codes_and_two_differentials.py) · [English proof](#english)

<a id="main"></a>

## 1　同一个标号在不同目标中可用不同位置

给 $n$ 个标号及各自的物理点 $p_x\in\mathbb R^d$，$d\ge2$，$R\ge2$。对每个标号预先给出 [1988](1988_partitioning_moving_algebraic_codes_and_counting_crossings_on_a_slice.md#main) 的代数编码表，使用 $c$ 个参数，编码维数为 $r\ge1$。每个目标有至少 $n/R$ 个标号组成的见证，并包含这些标号的物理凸包。对一份见证，允许任意指定共同实参数 $\theta$ 和各个标号在此参数下的合格编码 $u_x$。这份选择须同时满足下列条件。

给任意物理仿射函数 $F$，可另选关于 $(u,Y)$ 的定次实多项式。在见证中满足 $F(p_x)\ne0$ 的每个标号上，它专门化为关于 $Y$ 的非零式，有实根的模与 $|F(p_x)|$ 相差至多固定倍数。多项式的次数上界以及估计倍数统一。系数可随见证和 $F$ 改变，不限制其高度，也不计入 $c$。

**定理。** 写 $b=\lceil(d+1)/2\rceil$。对每个
$$
                       P>\max\{b,\ r+c\}                            \tag{1}
$$
有一张大小 $O(R^P)$ 的网命中全部目标。若 $b>r+c$，可取 $O(R^b\log(2R))$。常数只依赖各固定复杂度、维数、倍数和所用指数。编码表可以在不同标号上用完全不同的系数。

例如，编码可以是任意固定的若干个输入字段，再加一列
$$
                 A_0(x)+\sum_{\nu=1}^s A_\nu(x) f_\nu(\theta) ,
$$
其中 $A_\nu(x)$ 逐标号任意给定，$f_\nu$ 为定复杂度的固定半代数函数，$s$ 固定。这一列只增加一个编码坐标。若只有一个公共实参数，允许 $s$ 远大于一。系数表不必是物理位置的函数。

<a id="proof"></a>

## 2　递归与局部组合

只取有限多份见证，每个标号子集至多留一套合格资料，刺中它的物理凸包即处理所有使用该子集的目标。对子表取交时，一份见证的任意子集都继承同样的编码和估计。因此可将见证的全部子集也列入任务，按各次门槛筛选。

按 [1591 第 3 节](1591_weak_nets_with_different_algebraic_readings_for_each_heavy_sublist.md#english) 在见证上选有序组和可逆坐标，物理坐标用仿射延拓。重复到固定比例的单个点可直接收入，数量 $O(R)$。其余在实际线性张成空间内选取。所需组数和相邻比的分离倍率只依赖比较倍数、单位种数及 $d$。对每行的见证多项式，取最大项和另一可比项，所求非零行值就是两份非零系数模之比的有界次方根，至固定倍数。

把所有这些系数多项式同时交给 [1989](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main)。先按该篇的单位数和比较倍数上界确定前述组数、倍率及初始比例，再定该篇的 $\eta$ 使每组仍留过半。取 $\delta$ 充分小，子表预算占比可小于 $1/4$。如均未达门槛，选各组最常用的单位及长段共同的单位组合，再在各组中单独固定表内位置。保留比例为固定正数。移动参数已由预选读数和单位吸收，以下只用物理标号及这些读数。

相邻行两两成块，可能有一个单行块。按 [1591 第 3 节](1591_weak_nets_with_different_algebraic_readings_for_each_heavy_sublist.md#english) 预选块间门槛，对每个相邻比的各表内位置组合，在全部标号上排序并分为 $w$ 份。部内递归门槛取剩余组大小下界的一半。$w$ 充分大时这批子表也只用 $1/4$ 的预算且子比值都至多 $R/2$。若没有子表达标，在每个预留的中间组内能选到一份预列的门槛。按 [1387](1387_adjacent_blocks_need_only_ratios_between_two_visible_row_growth_rates.md#english) 的正组合，每块一份物理标号，至多 $b$ 个标号就得到一个局部公式。对某个有界顶点数的固定见证凸包，固定正比例组的任意标号组合所得点都落在其中。全部组合取有重数的记录，在物理空间对这种凸包取有界 VC 维的强网，费用 $O(R^b\log(2R))$。只合并有限种公式的网。

用 (1) 归纳，局部项可吸收。若 $b>r+c$，在 1989 和门槛分部中直接按 $b$ 次幂留余量，子比值至多 $R/2$，对数因子不增。小门槛取全部输入，$R$ 有界可用经典弱网。这证明定理。$\square$

<a id="differential"></a>

## 3　可以只给微分条件

见证上的某个所需非零值 $T_x$，若能按下列方式检验，就有同样的读数结论。允许若干不计入 $c$ 的见证公共实数 $\Lambda$，给定有界次有界变量的多项式
$$
                     Z(u,\Lambda,w),\qquad F_j(u,\Lambda,w).
$$
允许逐标号另选隐变量 $w$ 及乘子 $\lambda_j$。要求
$$
  Z=T_x,\qquad d_w Z=\sum_j\lambda_j d_w F_j,\qquad
                      \sum_j|\lambda_j F_j|\le \epsilon |T_x| .
$$
取 $\epsilon$ 小于 [1984](1984_a_finite_list_from_a_small_logarithmic_differential.md#main) 的统一常数的倒数之半。该篇给 $|T_x|$ 近似于关于 $u,\Lambda$ 的有限半代数值表中一个数的模。量词消元后，每个值是有界次多项式的根，可逐标号选择是哪一份。此处只需在第 2 节把有界多份系数表一并列出。因此无须把所有候选式相乘，不会遇到某一候选式在特定标号处恒零的问题。

这一推论也可单独用于 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 尚未读出的行。只要逐对应用时的移动编码满足 $r+c<P$，每一对可以选自己的编码和公共参数，额外子表费用相加。此时还需满足原来正组合的标号预算。单有斜率或方向的读数仍然不自动提供上述微分条件。

---

<a id="english"></a>

## Weak nets with a code moving independently for each target

There are $n$ labels with physical points $p_x\in\mathbb R^d$, $d\ge2$, and $R\ge2$. Give each label a table as in Note 1988 with $c$ parameters and $r\ge1$ code coordinates. Each target contains the physical convex hull of at least $n/R$ witness labels. For one witness set choose a common real parameter $\theta$ and an admissible code $u_x$ for each of its labels. These choices must work for every affine function $F$ on physical space in the following sense.

For each $F$ one may choose a bounded-degree real polynomial in $(u,Y)$ which, at each witness with $F(p_x)\ne0$, specializes to a nonzero polynomial in $Y$ having a real root of modulus comparable to $|F(p_x)|$. The comparison and degree bounds are uniform. Its coefficients may depend on the witness set and $F$ and do not count toward $c$.

**Theorem.** With $b=\lceil(d+1)/2\rceil$, each $P>\max\{b,r+c\}$ gives one net of size $O(R^P)$ for all the targets. If $b>r+c$ the size can be taken to be $O(R^b\log(2R))$. Constants depend only on the fixed bounds, dimensions and exponent. The tables can have different coefficients at every label.

For example the code may include fixed fields and one additional coordinate $A_0(x)+\sum_{\nu=1}^s A_\nu(x) f_\nu(\theta)$ with arbitrary known values $A_\nu(x)$ and fixed bounded-complexity semialgebraic functions $f_\nu$. For fixed $s$ this adds one code coordinate even if $s$ is much larger than the common parameter count.

**Proof.** Keep one qualifying choice per witness subset. Every subset of it inherits the readings, so include all subsets and filter by size at each recursive call. As in Note 1591, Section 3, select ordered groups and invertible coordinates in the actual span, extending the forms to physical space. A point repeated on a fixed fraction of the witnesses can be listed directly at cost $O(R)$. Comparing a largest term with another comparable term of each witness polynomial reduces each positive row value to a bounded-order root of an absolute ratio of two nonzero coefficient values, up to bounded factors.

Apply Note 1989 simultaneously to all these coefficient polynomials. Its unit count and comparison bounds permit choosing the group count, separation and initial fraction first, and then $\eta$ so every group retains at least half its labels. Give the sublists at most a quarter of the sum-of-powers budget. If no subthreshold is reached, retain common units on a long subsequence by taking a most frequent choice in each group first. Fix the menu positions separately within each remaining group. These choices cost fixed factors.

Pair consecutive rows, allowing one singleton block. To obtain thresholds between blocks, for each choice of menu positions sort the adjacent ratios on the whole list and divide into $w$ parts, as in Note 1591. Use half the lower bound on the retained group sizes as subthreshold. For $w$ sufficiently large these parts cost at most another quarter of the budget and have subratios at most $R/2$. In the remaining case each reserved intermediate group supplies a prelisted threshold. The positive combination of Note 1387 uses one physical label per block, at most $b$ labels. For one formula a fixed hull of boundedly many witnesses contains the outputs for all choices from the designated groups. Use a bounded VC dimension net on the record multiset for these hulls at cost $O(R^b\log(2R))$. Combine the boundedly many formulas.

Induction at $P$ absorbs the local term. For $b>r+c$ use the power $b$ directly in Note 1989 and in the last subdivisions, with the logarithmic factor nonincreasing down the recursion. Small thresholds allow taking all labels, and bounded $R$ allows a classical weak net. $\square$

**Differential version.** To read a required nonzero value $T_x$ one may instead use bounded-degree polynomials $Z(u,\Lambda,w), F_j(u,\Lambda,w)$ in boundedly many variables, where $\Lambda$ consists of arbitrary witness parameters not charged to $c$. The auxiliary variables $w$ and multipliers may vary by label. Require
$$
     Z=T_x,\qquad d_w Z=\sum_j\lambda_j d_w F_j,\qquad
                  \sum_j|\lambda_j F_j|\le\epsilon |T_x|.
$$
Take $\epsilon$ smaller than half the reciprocal of the constant of Note 1984. Its finite semialgebraic list gives a comparable nonzero value in modulus. Elimination supplies boundedly many polynomial root descriptions, possibly selected by label. Apply Note 1989 to all coefficient lists together. This avoids multiplying equations when a specialized candidate may be identically zero.

This last conclusion can also be used just for individual unread rows in Note 1978. Each pair may use its own code and parameters with $r+c<P$, with additive costs for their sublists. The original local budget for the positive combination remains necessary.
