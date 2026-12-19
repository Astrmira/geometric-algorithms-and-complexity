# 919　第七问的红切口预算可用整数高度逐层数环

2026-12-19 · [English proof](#english) · [原切割](826_a_cutting_bound_by_the_actual_load_on_a_feedback_set.md#main) · [环秩](828_choosing_feedback_contacts_by_a_weighted_spanning_forest.md#main) · [前缀](847_a_cutting_bound_by_the_first_separator_seen_from_each_unaligned_end.md#main) · [熵](848_a_fractional_packing_of_blue_prefixes_with_an_entropy_objective.md#main) · [方孔](849_dilated_staggered_holes_can_force_a_large_prefix_charge.md#main) · [实价路表](896_a_cutting_bound_from_serial_routes_in_the_column_graph.md#main) · [层流](905_fractional_lens_packing_at_the_actual_column_prices.md#main) · [私有面](909_bottleneck_lenses_with_distinct_private_faces_control_the_red_budget.md#main) · [真高度](914_every_fixed_roof_moment_costs_only_the_shared_rows.md#moment) · [严格过墙](916_linear_excess_for_the_actual_intersection_price_of_every_red_contact.md#main) · [开缝后](918_counting_red_rows_after_three_blue_opening_rules.md#main)

<a id="main"></a>

## 1　选择切口只需行数

在 782 的三维抽样中取原长列图，或按 918 的三种规则之一先开蓝缝并删单行段。记图为 $G$，预算为 $M$，原图取 $M=N=r^2+m(r/n)^3$。红接触的实际费用写成 $l(c)$，行数记为 $h(c)$。在开缝后一定取实际子接触行数。令 $\mathcal F$ 为按样本任选的非空可行边集族，可有任意非负附加费用 $u(F)$。写
$$
        B_w=\min_{F\in\mathcal F}
                      \left(u(F)+\sum_{c\in F}w(c)\right).
$$
**定理 1。** 对同一几何选择和可行族有
$$
 \boxed{M+\mathbb E B_l\ \asymp\ M+\mathbb E B_h.}                \tag{1}
$$
特别地，取 $u=0$ 和删后为森林的所有 $F$。以 $G_{\ge j}$ 表示保留 $h(c)\ge j$ 的红接触所得多重图，$\beta$ 表示无向环秩。得到手册第 7 问三维切割数上界
$$
 \boxed{\displaystyle
        O\left(M+\sum_{j\ge1}\mathbb E\beta(G_{\ge j})\right).}    \tag{2}
$$
上述括号中的量与对应的最小实际开红缝预算加 $M$ 同阶。没有断言它是任意切割的下界。

**证明。** $l(c)\ge h(c)$。由 914、916 或 918，存在同一份
$$
               X=\sum_c [l(c)-C h(c)]_+,\qquad \mathbb EX=O(M).
$$
每个 $F$ 都有 $\sum_{c\in F}l(c)\le C\sum_{c\in F}h(c)+X$。取 $C\ge1$，代入按行数的极小集，得 $B_h\le B_l\le C B_h+X$。这也给出只按行数选择切口的保证。按 828 的最大生成森林，整数价下逐份样本恰有 $B_h=\sum_{j\ge1}\beta(G_{\ge j})$。代入 826、857、865 或 872 即得 (2)。$\square$

<a id="route"></a>

## 2　确定性的比较也只用行

每条现有极大行给一条单位权的路，它依次经过自己的红分隔。令行数为 $R_0$，允许单点行。这些行逐边相加恰好给出 $h$。路是简单的，且在中间列从相反侧进出，见 827、857、865。合组后每组在一行上仍占一段。原行数按周长计，去单行段每次至多新增一行，故 $\mathbb E R_0=O(M)$。

若有 900 的合用单调平面画法，在 909 的任一轮选取包含极小的透镜，删其边界上**共同行最少**的一道分隔。给这次操作记数 $b_i$，即所删接触的行数。逐份样本就有
$$
             \sum_i b_i\ \le\ \sum_{j\ge1}\beta(G_{\ge j})
                       \ \le\ 6\sum_i b_i+5R_0 .                  \tag{3}
$$
由 909 直接代入单位行路表。这份路表也能代入 896 第 2 节及 905。需要先去掉部分红边才有画法时，去掉的行数合计 $b$，把断行后的单位路表大小界为 $R_0+b$，上界再付所去边的 $b$。

更具体地，**同一趟操作**在每个高度 $j$ 都有
$$
            \#\{i:b_i\ge j\}\le\beta(G_{\ge j}).                  \tag{4}
$$
这些透镜的整条边界全在 $G_{\ge j}$，在各自被删边上的三角形子矩阵仍可逆，见 909。因而可对一族有不同高度的私有面作联合检验，无需针对每个 $j$ 重新择盘。

<a id="prefix"></a>

## 3　不要求删至森林时

只对原图，在 847 中用 $u(F)=\sum_a\log^4(1+g_a(F))$，所有红边子集可行。由 (1) 其切割界变为
$$
 O\left(N+\mathbb E\min_F\left[
          \sum_{c\in F} h(c)+
                   \sum_a\log^4(1+g_a(F))\right]\right).          \tag{5}
$$
因此可在 848 中**直接用行数作为容量**，其连续最优值给 (5) 的上界。这里先替换离散价格，避免把超额 $X$ 乘上无界的连续强度。也可用 889 的免费项，先在每条前缀费用中扣除，再用 (1)。

(2) 和 (5) 对一般输入的目标阶估计仍开放。828 的方孔阵列阻挡只用周长控制 (2)，849 的放大阵列对 (5) 给出独立限制。这些抽象例子未给手册问题的反例。

<a id="english"></a>

## English proof

Consider the original column graph or any of the three blue operations of 918, with budget $M$ before red costs, $M=N=r^2+mp^3$ in the original case. Write $l(c)$ for the actual price and $h(c)$ for the number of shared rows of the resulting contact. For any nonempty sample-dependent family of feasible edge sets with nonnegative surcharge $u(F)$ let $B_w$ be the minimum of $u(F)+\sum_{c\in F}w(c)$. We have (1) since $l(c)\ge h(c)$ and the single variable $X=\sum_c[l(c)-Ch(c)]_+$ has expectation $O(M)$ by 914, 916 and 918. Taking $C\ge1$ and testing the minimizer for $h$ yields $B_h\le B_l\le C B_h+X$.

For feedback sets with zero surcharge, let $G_{\ge j}$ retain all edges of height at least $j$, and write $\beta$ for cycle rank. The maximum spanning forest identity of 828 gives $B_h=\sum_{j\ge1}\beta(G_{\ge j})$ exactly. Apply 826, 857, 865 or 872 to obtain (2). The expression is comparable to the optimized red budget plus $M$. It gives no lower bound for arbitrary cuttings.

Give each of the $R_0$ current maximal rows unit weight on its path of red separations. This realizes $h$ exactly. The paths are simple and cross intermediate columns on opposite sides by 827, 857 and 865. A whole group occupies a consecutive interval of any row it meets. Deleting a singleton adds at most one row, so $\mathbb E R_0=O(M)$. For an admissible monotone plane drawing use 909, repeatedly choosing an inclusion-minimal lens and deleting a boundary edge with the fewest shared rows, at cost $b_i$. This gives (3) deterministically. The unit paths work also in 896 §2 and 905. If edges of total height $b$ are first removed to obtain the drawing, pay $b$ and use at most $R_0+b$ path pieces. At each threshold the selected lenses with $b_i\ge j$ have boundaries in the threshold graph and remain independent by the same triangular pivot submatrix of 909, proving (4).

In 847 the unaligned prefix penalty is a nonnegative surcharge on arbitrary red subsets. Use (1) first, then 848 with integer row capacities to upper bound (5) by the continuous objective. This order avoids multiplying the excess by unbounded intensities. The deductions of 889 can also be made in the discrete surcharge first. Sharp estimates for general inputs in (2) or (5) remain open. The abstract holes of 828 and 849 obstruct perimeter-only arguments for the respective budgets.
