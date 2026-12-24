# 1377　八维起任意凸集弱网的上界主幂降到维数减二

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [前一上界](1367_weak_epsilon_nets_with_a_polylogarithmic_loss_at_exponent_d_minus_one.md#english) · [English proof](#english)

<a id="main"></a>

## 1　定理

令 $f_d(R)$ 表示非空有限 $\mathbb R^d$ 点表对全部凸集的最坏弱 $1/R$ 网大小，$R\ge2$。则对每一固定 $d\ge8$ 有
$$
        \boxed{ f_d(R)\le R^{d-2}\exp(C_d(\log(2R))^{a_d}) },
       \qquad
         a_d=\begin{cases}
                 2/3& d=8,9,\\
                 1/2& d\ge10 .
              \end{cases}                                          \tag{1}
$$
有限支撑概率测度也成立。特别地，任意固定 $\xi>0$ 可取 $O_{d,\xi}(R^{d-2+\xi})$。本篇是上界，未证明该主幂最优，也未推出低维情形或手册所问的紧阶。

<a id="budget"></a>

## 2　先于所有被查询子表的预算

固定 $t=d-2,\ m=d-1$，$b_*=\lceil d/2\rceil+2$。对 $n$ 个标号置 $k=\lceil n/R\rceil$。先假设 1370 所用的一般位置。对充分大的 $R$，若 $n\le R^t$ 直接取全表，否则 $k>R^{t-1}$，能用于所有固定长度的抽取。对任一 $k$ 项表 $S$，目标为 $\operatorname{conv}S$。

**常数次序。** 在 [全维分割](1370_obtaining_one_plane_curve_per_projected_anchor_by_leaving_a_flat.md#main)先取 $\beta,b,B$，使全维树的两项底数小于一。其余固定参数按下列依赖顺序选择。

1. [平行切线引理](1373_two_repeated_cancellations_after_rescaling_force_a_pair_of_parallel_tangents.md#main)给出仅依赖 $B$ 的组数、倍率和相消门槛。[有限锥](1369_a_finite_cone_cover_for_polynomial_tests_at_the_parameter_dimension.md#main)对固定次数、固定参数个数所用的每锥生成元数有统一常数界。[读数分类](1372_reading_a_hidden_coordinate_from_a_polynomial_and_its_first_derivatives.md#read)和[导数曲线](1374_one_parameter_saved_by_a_tangent_condition_at_a_terminal_double_gap.md#menu)中的类别数及比较常数因此不依赖分割层数、输入规模、读出的共同单位和曲线系数。所有读数常数取统一上界。
2. 取倍率 $H$ 足以完成上述论证以及 [参考锥](1375_two_isolated_missing_rows_and_one_unknown_scale_in_a_block_sum.md#sum)、[两道门槛](1376_a_single_extra_label_sets_both_cuts_around_an_estimated_row.md#two)。由后往前取足够多的组，以便先满足有限 Ramsey 选组、全部块和预留位置，再覆盖读数分类、前后两批工作组、每侧锚点和 [坐标对准](1367_weak_epsilon_nets_with_a_polylogarithmic_loss_at_exponent_d_minus_one.md#english)的损失。由有序组引理，初始各组在 $S$ 中有固定正比例 $c_0$。
3. 再定全维树深度 $j$，使 1370 式 (1) 小于 $c_0/10$，同时全维叶子费用比例小于 $1/8$。整树的多项式数固定后，取投影递归门槛常数 $\lambda$ 足够小，保住原组的大部分及每个指定锚点组中至少一个满足 1370 式 (4) 的代表。最后取 $\lambda'>0$ 足够小，使对某个实际方案所用的有界个锥各丢失不足 $\lambda' k$ 项后，各组仍至少保有 $c_0 k/2$ 项。这里把投影替换损失预先压到 $c_0 k/4$ 以下。

**递归表。** 记 $r,s$ 为待定的两个大参数。构造三批递归，均在原空间中进行。表长不足门槛则省略。

* 全维树叶按 $k/b^{d\beta j}$ 取网，总费用占按 $R^t$ 归纳的预算至多 $1/8$，比值统一上界为 $2R/b^{dj(1-\beta)}$。
* $t$ 维投影的 $O(r^t)$ 个单元按 $\lambda k/r^{t-1}$ 取网，比值上界 $Q_1=C_1R/r$。
* 对 1370 的所有预选图和曲线锚点方案，列出 [空出一条曲线](1371_interpolating_projected_anchors_and_testing_a_single_omitted_curve.md#test)的值及导数测试和 [平行切线约束](1374_one_parameter_saved_by_a_tangent_condition_at_a_terminal_double_gap.md#menu)的移动残量测试。分别使用 [装填](1368_uniform_packing_of_normalized_polynomial_images_independent_of_the_number_of_coordinates.md#main)–1369，参数增长指数是 $m-1=t$。每张锥异常表在原标号上取并，表长至多 $3n/s$，按 $\lambda'k$ 取网，比值上界 $Q_2=C_2R/s$。所有方案的异常表**相加**共至多 $C r^A s^t\log^A(2s)$ 张。这里 $C,A,C_1,C_2$ 均为固定常数，取 $A\ge1$。

若一个 $S$ 未被前两批击中，则全维树及投影的假设适用。代表上各坐标测试的符号记录有 $r^{O(1)}$ 种。曲线编号取自固定全维树，投影锚点取自 $O(r^t)$ 个代表，个数固定。故上述第三批在 $S$ 选出前即可建立。若它仍未击中，则每份实际使用的异常表在 $S$ 中均不足 $\lambda' k$ 项，即使这些表本身有重合也足够。此处没有对全部候选锥的异常表求并集。

<a id="local"></a>

## 3　局部强网

若两个缺失行不相邻，1375 第 4 节对普通可见行直接给出预定组合。若两者相邻，先按 1371–1374 读出一行，只余一个孤立缺口。1375–1376 适用。实际需要的锥各选一个，最大项编号、幂次、导数分量和组布局都是有界种选择。所有选择的乘积计入局部公式数，至多 $C r^A s^A$，必要时增大 $A$。每个公式只在已知读数有定义且为正、所需除数非零的标号元组上计算。对其余元组不输出。读数中的共同单位始终只用于证明。

某一公式使用 $b'\le b_*$ 个标号，各独立取自至少 $c k$ 个标号的组，故至少 $(c k)^{b'}$ 个像在 $S$ 中固定常数个参考标号的共同凸包中。即使一个标号只决定门槛也按一个独立位置计。每份像表按有序元组保留重数，长至多 $n^{b'}$。由 Carathéodory 定理，参考凸包由至多 $C'_d$ 个单形覆盖，允许低维单形，均在 $\operatorname{conv} S$ 中。对每表在门槛 $(c k)^{b'}/C'_d$ 作单形强网，全部局部费用至多
$$
                         C r^A s^A R^{b_*}\log(2R).                  \tag{2}
$$
到此不能再有漏掉的 $S$。

<a id="cost"></a>

## 4　两级参数与归纳

令 $L=\log(2R)$，$a=a_d$。取
$$
          r=\lceil\exp(L^{1-a})\rceil,\qquad
          s=\lceil\exp(\gamma L^{2-2a})\rceil ,
$$
固定 $0<\gamma<1/2$，当 $a=1/2$ 再要求 $A\gamma<t-b_*$。此时 $d\ge10$，确有 $b_*<t$。对于 $a=2/3$ 有 $b_*\le t$。对大 $R$，两比值 $Q_i$ 均在 $2$ 与 $R$ 之间，所有子表严格变短。

目标为 $C_0 R^t\exp(K L^a)$。全维树部分因余项递增仍在 $1/8$ 内。由凹性，对充分大的 $R$，
$$
  L^a-(\log(2Q_1))^a\ge a/2,\qquad
  L^a-(\log(2Q_2))^a\ge (a\gamma/2)L^{1-a}.
$$
故第二批费用所占比例至多 $C C_1^t e^{-Ka/2}$，第三批至多
$$
       C C_2^t r^A\log^A(2s)
                     \exp(-K a\gamma L^{1-a}/2).
$$
取 $K$ 足够大，两者均低于 $1/8$。若 $a=1/2$，(2) 为 $o(R^t)$。若 $a=2/3$，其对数至多 $t\log R + A\gamma L^a+o(L^a)$，再取 $K>A\gamma+1$ 即够。按标号数归纳，$R$ 有界时用固定比例的经典弱网存在定理并增大 $C_0$。把前因子吸入指数即得 (1)。

给定原始 $R$，后续参数均不增，因而一般位置只需事先满足有界的多项式次数。其余有限点表按 1367 第 7 节的有限子族紧性转移。实权重用有理近似及比值 $2R$。$\square$

<a id="english"></a>

## English proof

For every fixed $d\ge8$ and all $R\ge2$ the weak $1/R$-net size for convex sets on arbitrary finite lists in $\mathbb R^d$ is at most $R^{d-2}\exp(C_d\log^{a_d}(2R))$, where $a_d=2/3$ for $d=8,9$ and $1/2$ for $d\ge10$. Finite probability distributions are included. This gives no matching lower bound.

Write $t=d-2$, $m=d-1$, $b_*=\lceil d/2\rceil+2$, $k=\lceil n/R\rceil$. First impose genericity for the finite degrees of 1370. Take the whole list for $n\le R^t$. Otherwise for large $R$ the fixed extractions are available. Choose the base of the full partition tree in 1370 first. Its degree bound fixes the parallel tangent lemma of 1373 and the complexity of the cone decompositions in 1369. Hence we may fix reading constants and the separation factor, then the required number of groups, their guaranteed density, and only then the depth of the full tree. Make the fraction in (1) of 1370 smaller than a tenth of the group density and the full-tree recursion cost fraction less than $1/8$. Choose the projected threshold constant $\lambda$ small enough to preserve the groups and the projected anchor representatives. Choose the exceptional-list threshold constant $\lambda'$ to lose only a small part of each group for the bounded number of lists used by one successful formula.

The full-tree recursion is as in 1370. Recurse also on the original labels in each of $O(r^t)$ projected cells at threshold $\lambda k/r^{t-1}$. This gives ratio at most $Q_1=C_1R/r$. All charts, curve assignments and anchor representatives in 1370 have $r^{O(1)}$ choices. For each take the separate cone covers of the omitted-curve tests in 1371 and the moved residuals in 1374. Their parameter growth exponent is $m-1=t$. At parameter $s$ there are at most $C r^A s^t\log^A(2s)$ exceptional lists altogether. Each contains at most $3n/s$ labels. Recurse separately on these lists at threshold $\lambda' k$, giving ratio at most $Q_2=C_2R/s$. The list counts add. Only the local formulas take products of choices.

If the selected hull is missed by all three recursions, the isolated gaps use 1375 directly. Consecutive gaps use 1371–1374 to read one more row, then 1375–1376. In particular all but small fractions survive the particular exceptions involved. Among at most $C r^A s^A$ prescribed formulas, one maps at least $(ck)^{b'}$ ordered tuples of $b'\le b_*$ labels into one common hull of constantly many selected labels. Increasing $A$ is harmless. By Carathéodory and strong nets for simplices on the image lists of length at most $n^{b'}$ this costs (2), and hits every remaining hull.

Put $L=\log(2R)$, $a=a_d$, $r=\lceil\exp(L^{1-a})\rceil$ and $s=\lceil\exp(\gamma L^{2-2a})\rceil$. Choose $0<\gamma<1/2$, requiring also $A\gamma<t-b_*$ when $a=1/2$. In the induction target $C_0R^t\exp(KL^a)$ the projected and exceptional shares are at most $CC_1^t e^{-Ka/2}$ and $CC_2^t r^A\log^A(2s)\exp(-Ka\gamma L^{1-a}/2)$, respectively, by concavity. Choose $K$ large enough for both shares to be smaller than $1/8$ for all large $R$. The local cost is $o(R^t)$ if $a=1/2$ and otherwise has logarithm at most $t\log R+A\gamma L^a+o(L^a)$. Increase $K$ as necessary. All children have strictly fewer labels and ratios can be taken smaller than $R$. The classical weak-net theorem covers bounded $R$. The compactness and weight arguments of 1367 remove genericity and give the stated extension. $\square$
