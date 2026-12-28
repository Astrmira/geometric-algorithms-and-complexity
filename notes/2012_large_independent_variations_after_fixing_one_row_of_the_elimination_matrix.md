# 2012　只固定消元矩阵一行后仍须有许多独立的大变化方向

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [变化体](2011_differentiating_both_endpoints_with_a_variable_elimination_matrix.md#main) · [对数微分](2009_bounded_logarithmic_differentials_recover_one_scale_from_others.md#main) · [插值](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#weight) · [有限核验](../experiments/handbook_20261223/log_cones_and_ordered_derivatives.py) · [English proof](#english)

<a id="main"></a>

## 1　一行固定，另一行仍可变化

沿用 [2011](2011_differentiating_both_endpoints_with_a_variable_elimination_matrix.md#main)。令 $P>\max(t,2e+1)$，记 $p_0$ 为严格小于 $P$ 的最大整数。考虑该篇的共同变化体 $\mathcal K$，已经固定 $dr=0$。再固定 $B$ 的第一行，并任选一套预选的 $j$ 个有理函数 $\ell_i(\Lambda,r)$，其中 $e+1+j\le p_0$。所得变化体记为
$$
     \mathcal B=\mathcal K\cap\{(X_B)_1=0,\quad d\ell_i=0\ (1\le i\le j)\}.
$$
可以同时对预定固定多套函数给出以下判定。令
$$
     \mathcal W=\{(X_L)_1:X\in\mathcal B\}
$$
为第一行在原投影 $a$ 上的变化体。$U_1,\ldots,U_m$ 为有序可见坐标。预先给定任意大常数 $M$。

**定理。** 在原有及任意小比例的新增 $P$ 次幂子表费用下，可以读出一行，或者保留长组序列，满足以下条件。存在
$$
                                s\ge p_0-e-j                        \tag{1}
$$
个体内变化 $X^{(i)}$，其第一行形式 $A_i=(X^{(i)}_L)_1 a$ 各有不同的可见主项，且
$$
                 |A_i|\ge M G
$$
在每个保留标号上成立。可见主项的意思是展开为各 $U_l$ 的线性组合后，指定项的模至少为其余各项模之和的十倍。特别地，这些第一行线性无关。

每个相应第二行形式 $D_i=X^{(i)}_2 v$ 还满足
$$
                    |D_i-rA_i|\asymp (H/G)|A_i|                    \tag{2}
$$
只需 $M$ 充分大。若以原可逆齐次坐标 $F_1,\ldots,F_{d+1}$ 展开 $D_i-rA_i$，可在长段上为这些形式各选一个不同的主项。以 $U_{l_i}$ 表 $A_i$ 的主项所在行，以 $F_{j_i}$ 表后一个主项所在行，则 $F_{j_i}/U_{l_i}\asymp c_i H/G$，$c_i>0$ 固定。后一个主项不要求在原投影中。

当 $t<P\le t+1$，$j=0$，下界为 $t-e$。第二行的 $e$ 个消元系数始终可在这个体内随其他变量改变。若某一步还固定了它们，可另取 $j=e$，这时 (1) 相应减小。

<a id="proof"></a>

## 2　反证只需给少数第一行数值

在 $\mathcal W$ 的线性张成空间内，选取绝对行列式最大的一组行，使用任意固定基计行列式。紧性及有界性来自 2011 中对坐标的约束。若维数为零，下述基为空。由换行公式，每一行的表示系数模至多一。为每个所选行取一个 $\mathcal B$ 中的原像。

使用 [1995 第 2 节](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#basis) 的逐列消元，主元按系数模乘 $U_l$ 后比较。在长段上每个非零主元行的主项均占优到所需倍数，且主项下标互异。行运算和逆运算系数有固定界，故对原像作相同行运算后再除以一个固定正常数，即可使新的全部原像都属于 $\mathcal B$。相应第一行记为 $A_i$。每个 $\mathcal W$ 中的行仍是它们的有界组合。此处只选有界个方向来证明大小关系，无须预先列出这些方向。

为各标号按 $|A_i|\ge M G$ 的指标集着色。取各组最多类再取同色长序列，高指标数为 $s$。反设 $s\le p_0-e-j-1$。对每个高指标取一组作锚组。工作组插在 $U_{l_i}/G$ 由递减变为递增的分界，因 $G$ 为原未读行的常数倍，这个分界存在，允许一侧为空。给锚组的 $U_l$ 及相邻比要求、主项占优、全部高低判定及 $U_{l_i}/G$ 的组内区间作只关于投影的存在检验，允许以一正数代替 $G$。用 [1997 第 5 节](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#representatives) 的投影代表转移。代表处的 $G$ 证人以下只用作权重。该步费用指数只需超过 $t$。

令 $a_i$ 为这些代表。再固定各个 $L_1 a_i$，即要求变化的第一行在锚点上为零。若变化第一行写成 $\sum_k t_k A_k$，则 $|t_k|$ 有统一界。低项之和在每个锚点和工作标号上均为 $O(MG)$。高项之和在锚点上是低项之和的相反数。用 [1997 式 (5)](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#weight) 的 $w=1/G$ 插值，得高项之和在工作标号上也为 $O(M G)$。故此体上一切变化都满足
$$
                       |X_1 v|=|(X_L)_1 a|\lesssim M G .
$$
$Z=y_1-\Lambda_1 v$ 在实际处的模与 $G$ 可比。给出 $r$、$B$ 第一行、$j$ 个函数及 $s$ 个锚值所需的参数总数
$$
                         1+e+j+s\le p_0<P .
$$
由 [2010 第 3 节](2010_reading_cones_control_the_differentials_of_all_tests.md#test) 便能读出 $|Z|$，进而读出 $G$。这里用到 [2009](2009_bounded_logarithmic_differentials_recover_one_scale_from_others.md#main) 允许估计系数 $O(M)$，只需 $M$ 固定。于是未读时 (1) 必须成立。

最后由 [2011 式 (2)](2011_differentiating_both_endpoints_with_a_variable_elimination_matrix.md#main) 得 $D_i-r A_i=(\rho_0-r)A_i+O(H)$，取 $M$ 充分大即得 (2)。原坐标各行之间的组间分离允许选一长段固定所有主项。若两个 $D_i-r A_i$ 的主项在同一行，由 (2) 可知对应两个 $U_{l_i}$ 之比在固定倍数内恒定，矛盾。证明完毕。$\square$

---

<a id="english"></a>

## Many independent large variations are required after fixing one row of the elimination matrix

Use Note 2011 and $P>\max(t,2e+1)$. Let $p_0$ be the largest integer strictly below $P$. In the common bounded variation body with $dr=0$ impose $(X_B)_1=0$ and $d\ell_i=0$ for a preselected list of $j$ rational functions, $1+e+j\le p_0$. Call the intersection $\mathcal B$ and its first-row image $\mathcal W=\{(X_L)_1:X\in\mathcal B\}$.

**Theorem.** For any sufficiently large fixed $M$, with arbitrarily small additional sublist costs at exponent $P$, either a row can be read or on a long sequence there are at least $p_0-e-j$ variations $X^{(i)}\in\mathcal B$ with $|A_i|\ge M G$ throughout, where $A_i=(X^{(i)}_L)_1 a$. Each has a distinct leading $U_{l_i}$ term dominating the sum of absolute values of all other terms by a factor of ten, ensuring linear independence. For $D_i=X^{(i)}_2 v$, (2) holds. On a further long interval the leading terms of $D_i-rA_i$ in the full original coordinates have distinct indices $j_i$ with $F_{j_i}/U_{l_i}\asymp c_i H/G$. The result can be imposed for any fixed number of preselected lists.

**Proof.** In the span of $\mathcal W$ choose a maximum absolute determinant basis from the compact body and lift its rows to $\mathcal B$. Allow the empty basis. Every member of the image has coefficients of modulus at most one. Eliminate with column weights $U_l$ as in Note 1995. On a long interval the new leading terms have the required dominance and distinct indices. The operations and their inverses are bounded, so do the same on the lifts and divide by a fixed sufficiently large constant to put them back in $\mathcal B$. Each image row remains a bounded combination of the new first forms $A_i$. These directions need no preselection.

Color by the indices with $|A_i|\ge M G$. Take majority classes and a long common subsequence with $s$ such indices. Suppose $s\le p_0-e-j-1$. Reserve one anchor group per high index, putting work at the cut between decreasing and increasing $U_{l_i}/G$. This is determined by the original row corresponding to $G$. Transfer to projection representatives as in Note 1997, Section 5, using an existential positive witness for $G$, the ratio intervals, leading term bounds and high or low tests. This step needs exponent above $t$.

With those representatives $a_i$, additionally fix $L_1a_i$. Every first variation is a bounded combination of the $A_i$ vanishing in total on the anchors. The low sum is $O(M G)$ at anchors and work. Hence the high sum has that bound at the anchors, and weighted interpolation with $1/G$ from Note 1997 gives it at work as well. Thus $|X_1v|=|(X_L)_1a|\lesssim M G$. Now $|y_1-\Lambda_1 v|\asymp G$, and supplying $r$, the first row of $B$, the $j$ functions and the $s$ anchor values costs $1+e+j+s\le p_0<P$ parameters. Notes 2009 and 2010 read this value even with the large fixed differential bound $O(M)$. This proves (1) in the unread case.

Finally $D_i-r A_i=(\rho_0-r)A_i+O(H)$ by Note 2011, yielding (2). Select a long interval with fixed leading terms in the full separated coordinates. A shared leading index would force the corresponding two distinct $U_{l_i}$ to have bounded ratio up to a common unit, which contradicts separation. $\square$
