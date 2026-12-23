# 1118　全部中间操作的凸父体可以选到原边项不含对数

2026-12-23 UTC · [切片的局部参数](1034_all_short_slice_terms_above_a_quadratic_budget_are_summable.md#main) · [原操作数](1074_a_single_logarithm_of_inverse_ackermann_for_three_dimensional_cuttings.md#wide) · [多轮原边](1114_a_summable_rim_moment_over_every_width_of_the_entire_insertion_sweep.md#main) · [整叶](1115_the_total_leaf_price_at_the_actual_width_and_maximal_extension_of_a_batch.md#main) · [交错分段](1116_two_independent_partitions_of_the_same_roof_and_their_cheaper_common_part.md#labels) · [小门槛](1117_exit_selection_at_a_shrinking_threshold_in_every_blue_batch.md#inner) · [English proof](#english)

<a id="main"></a>

## 1　按实际进入量计费

三维，$1\le r\le n$，保持 1066 的标记，$p=r/n,\ N=r^2+mp^3$。记
$$
       A=1+\alpha(\lceil r\rceil+2),\qquad
       L_*=1+\log(2+A).
$$
取 1113 的全部操作 $\mathscr O$。对一步 $K$，用 $I(K)$ 计两张非真片在**该步实际扫出的开层**内相交的权积，每对至多一次。红拆可分两孩子取开部，略去投影恰在新墙上的点。蓝并是整批一次。写 $I_*=\sum_K I(K)$。

**定理 1。** 全部这些实际扫出的正体积有一份开部不交的凸父体划分。各开部避开真面和标记原边，父体可依赖全部输入。对每只 $C$ 用 $f_C$ 记面数，$a_C,s_C,I_C,x_C$ 如 1034，特别 $x_C$ 只计原边进入开部的标号乘 $p$。有
$$
 \begin{aligned}
   \mathbb E\sum_C(f_C+s_C+a_C)&\le C_0 N L_* ,\\
   \boxed{\displaystyle
   \mathbb E\sum_C\left[x_C(f_C+s_C+a_C)+ f_C x_C^2\right]}
                                                 &\le C_0 N,\\
   \mathbb E\sum_C x_C^b&\le C_b N \qquad (b\ge1\text{ 固定}),\\
                         \sum_C I_C&\le C_0 I_* .              \tag{1}
 \end{aligned}
$$
这里 $x_C^b$ 对小于一的 $b$ 未作断言。第一行仍有 $L_*$，最后一行没有把同一对在不同操作内的费用合并。原中间体及最终复原另有 1058、1068 的切割。

<a id="red"></a>

## 2　红拆只用常数只凸体

旧块图为 $V_K$，沿新墙分成两个孩子，取各自的四角图为新下界。旧图在新端角上取真值，故不低于新下界。按各自新下界的对角线分开。令 $y_K=x_{K_1}+x_{K_2}$ 计两只孩子完整上层的原边量。每只凸父体面数有绝对上界，且
$$
            x_C\le y_K,\qquad
            a_C+s_C\le C_1(y_K+d_K).
$$
确实从开命中点向新下图相应仿射支撑低于实际片的一个角走，必先到达旧图或遇实际原边。该角在旧图上取真值，论证如 1116。$s_C$ 用面数常数即可。这里实际下降发生在旧图**以下**，须用孩子的上层。按 1115 和 1072 每档的 $d_K+y_K$ 有总指数矩 $O(N)$。按 1114 的孩子版每档 $\mathbb E\sum y_K^2=O(NW^{-1/2})$，故与 $d_K$ 的乘积可用 Cauchy 逐档求和。直接由 1114 得各次幂的估计。

<a id="blue"></a>

## 3　蓝并用两份分段的共同下方和其余部分

取 1117 的 $\sigma=1/8$，其内层用该篇式 (4) 支付。内层的 $f_C x_C^2$ 还可直接用 $f_C\le C(1+W^\sigma x_K)$ 和 1114，因 $x_C\le x_K$。两层之间的公共边界不计开体积。

上部按 1116 的各 $J$ 分开，单行没有正体积。因 $F\le U$，有
$$
        x_C\le 2W^{-1/8},\qquad
        \sum_{C\ {\rm 同批上部}}x_C\le 12 x_K.                  \tag{2}
$$
第二式用每条实际原边至多四次、每标号三条边。特别地，$x_C\le x_K$ 逐只成立，故对上部也有全部 $b$ 次矩。对每一批由 1116 得
$$
  \sum_{C\ {\rm 上部}}(f_C+a_C+s_C)
          \le C_2\left(h_K+1+b_K+x_K+\sum_{J\ {\rm 旧叶}}d_J\right).
                                                                   \tag{3}
$$
$b_K$ 与 $x_K$ 可按所有批合计 $O(N)$。其余由 1115 得到逐档 $O(N)$，乘 (2) 的 $W^{-1/8}$ 后足以求和。这证明第二行。

一对实际三角形的公共直段在同批上部父体最多出现四次，在内层最多出现两次。红拆只用常数只父体，所以 (1) 最后一行也成立。不同步骤之间的开部不交是 838 的单调降图，因各步只在自身的上下界之间重划分而保持。

<a id="tail"></a>

## 4　单次项只付原有的档数

每一档红拆数、蓝批数与蓝叶数的期望总和为 $O(\min(N,r^2 A/W))$。第一项由 1115 和 1072。第二项用 1074 第 3 节**合计宽度至少 $W$ 的所有横穿**，实际宽度达到 $W$ 的每一道撤线都有延长宽度至少 $W$，每批叶数至多撤线数的二倍。宽度一用第一项。因而在未乘 $x_C$ 的第一行里，对 $d_K,d_J$ 用 Cauchy 及每档的二阶矩 $O(N)$，每档只需
$$
                 C N\min(1,\sqrt{A/W}).
$$
对二进数 $W$ 求和得所称的 $C_0 N L_*$。这些步骤均在一般位置下对原输入计，内缩时的 $s_C$ 采用 1116 第 4 节的稳定版本。$\square$

<a id="english"></a>

## English proof

A red split has at most four convex parents. Each entering face can be followed to the old graph or to a physical rim. Apply Cauchy to the root price and the width-discounted rim square of the two children. For each blue batch take the smaller of the old leaf graph and the new exit graph. The inner part has bounded total second moment by Note 1117. Each upper parent has rim weight at most twice the inverse eighth power of the width scale. Each physical segment visits at most four upper parents. The total upper facet and section complexity is bounded by the old leaf count, new cut count, old leaf contact weights and the rim load of the root. Multiplication by the inverse eighth power makes the dyadic estimates summable. A pair is charged only constantly often per operation. For the unmultiplied terms use the tail of all registrations above the actual width, since every extended width is at least the actual one. The first line of (1) and the total cost of repeated pairs still have to be distinguished from the summable rim budget.
