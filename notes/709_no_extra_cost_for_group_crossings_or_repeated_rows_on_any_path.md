# 709　任意路径的跨组相交和新行重复都已按目标预算支付

2026-12-19 · [English proof](#english) · [合批](693_only_one_turning_charge_per_stopping_block.md#main) · [父体](694_one_nested_list_for_each_new_row_of_a_moving_base.md#cost) · [根串](695_one_blocked_side_suffices_and_only_the_group_roots_can_repeat.md#chains) · [整墙计数](700_two_endpoints_pay_for_all_mixed_pairs_across_a_tall_seam.md#wall) · [原三项](701_sharp_cuttings_with_unbounded_group_counts_and_unbounded_jumps.md#main) · [新行](706_pricing_new_row_graphs_without_a_row_repetition_term.md#groups) · [纯标记对](707_a_linear_bound_for_ghost_crossings_on_every_column_side.md#main) · [实交图](708_transferring_induced_edge_counts_with_a_vertex_weight_remainder.md#wall)

<a id="main"></a>

## 1　整墙内所有实际相交对

在任意 673 的路径分支上分组，允许 653 的初次有界截短。取每次入选内间隙的两岸。用 708 的图，以 $Q_D$ 计该岸整道闭侧层内实际相交对的权积和，$p=r/n,\ \mu_i=p+{\bf1}_{i\in G}$，只计非真面标签。$N=r^2+mp^3$。

**定理 1。** 对全部所取路径合计，
$$
              \boxed{\displaystyle
                  \mathbb E\sum_{j\in J}\sum_{\rm 两岸} Q_D=O(N).}  \tag{1}
$$
这里没有行通过的组数、端点跳幅、突起高度或两端退回量的限制。

**证明。** 记 $h$ 为截短前的原高，$g$ 为该图中纯标记数，$a$ 为其诱导边数。截短后的闭层包含在原层内。由 707，
$$
                      a\le C h+B_D .
$$
由 706 第 1 节，保留逐单位的平方和再用柯西不等式，
$$
        g\le \omega(V_{D,0})+\sum_y c_y
               \le \omega(V_{D,0})+\sqrt{h(Ch+A_D)} ,
$$
$V_{D,0}$ 用截短前整列。$A_D,B_D$ 都按原侧取。708 给出
$$
        Q_D\le321a+\Lambda_D(1+Z_D+9g).
$$
因 $h\ge1$，用 $2xy\le x^2+y^2$，特别是
$\Lambda_D\sqrt{h A_D}\le (h\Lambda_D^2+A_D)/2$，得到
$$
        Q_D\le C\big(h(1+\Lambda_D^2+Z_D^2)
                         +A_D+B_D+\omega(V_{D,0})^2\big).
$$
用 708 式 (3) 支付带高度项。每个原侧至多选一次，其余由 706、707 和 630 支付。只用到了两笔余项的**一阶**矩。$\square$

<a id="reduction"></a>

## 2　切割中只剩常面数操作的冲突

取 693 的两树和操作集 $\mathcal X$，令 $g_X$ 数操作闭集的实际纯标记。则各路径余层连同全部中间部分有期望规模
$$
                  O\left(N+\mathbb E\sum_{X\in\mathcal X} g_X^3\right)
                                                                     \tag{2}
$$
的切割。开内部两两不交，避开 $L$，各遇原输入至多 $n/r$ 张。

事实上 700 式 (3) 只把根的跨组接头记入墙，(1) 已经支付全部这些接头。695 中 $\mathcal L$ 的原交线段数和原边平方项分别由 632、694 式 (1) 给出 $O(N)$ 期望。故
$$
                \mathbb E\sum_A I_A
                    =O\left(N+\mathbb E\sum_{X\in\mathcal X}
                                                     \omega(X)^2\right).
$$
新行真图用 706 式 (4)，在 694 第 2 节的局部切割中只余 $\mathcal X$ 新旧图、降面和常面数操作的费用。由 675 式 (1)，这些操作的超额 $(p w_X-8g_X)_+$ 有可求和指数矩。具体地，693 的树内红拆、归并都是 675 的原操作。附记图是相邻操作的子集，直接用相邻操作的总权，不要求超额随集合包含而单调。635 的还原费用已支付。由 $\omega(X)\le(p w_X-8g_X)_++9g_X$ 及操作数期望 $O(N)$，得 (2)。与 675 的区别在于这里的 $\mathcal X$ **不含逐次添行**，合批只留下每次停止处的拆分、终端归并及有界重数的附记。

<a id="consequence"></a>

## 3　只看整数区间时的结论

**推论 2。** 用 701 的 $\mathcal A,D_\rho$，有
$$
 \boxed{\displaystyle
       O\left(N+\mathbb E\left[\mathcal A+
                     \sum_\rho D_\rho\log^3(2+D_\rho)\right]\right).} \tag{3}
$$
$\mathcal A$ 仍可用 697 的整组选线平均代替。特别是每块两端较小退回量的立方平均有界且 $\sum_\rho D_\rho^2=O(P)$ 时，有 $O(r^2+mp^3)$ 界。

由 693 式 (1) 和 697 的单点概率控制立即得到。701 中按间隙重叠计的 $\mathcal F$ 整项已消失，$\mathcal H$ 中所有涉及 $T_\rho$ 的项也已消失。$D_\rho$ 只在给内部折线上的停止操作定价时出现。以 $\sum_\rho D_\rho=\#\{\text{块}\}$ 及 $x\log^3(2+x)\le C(x+x^2)$ 得平方和推论。

例如取 $s\ge2$，$s+1$ 块，$a_i=i$，$b_i$ 在 $4s$ 与 $8s$ 之间交替，$0\le i\le s$。下端递增，$\eta$ 全为零。各 $h_i\ge3s$，故 $D_\rho\le(s+1)/(3s)$，(3) 给目标阶。同时至少 $3s$ 条行的 $T_\rho=s$，且 $P$ 在每块只取一列的区间模型中为 $\Theta(s^2)$。701 式 (1) 的行项在该模型上已达 $\Omega(P\log^2 s)$。这里比较整数条件，不要求每张表都能实现为一个空间样本。

一般路径上的式 (2) 仍缺常面数操作的总界，尤其在两端同时受阻时。任意分叉、环及高维原题也未由此解决。

<a id="check"></a>

## 4　复算范围

[整数与有理复算](../experiments/verify_two_scan_charging.py)在十份有向截线上枚举 5,120 个恢复结果。逐对核对 4,149 份双高相交的旁查包含、3,038 份混合封口的单射，另有 320 份双低交对单独记录。独立核对 16,382 个旁查子集、4,095 张非空三乘四二部图、16,384 次顶点染色以及 14,292 次空间截线反序。最后一项允许两截线在列内相交或位于同一对岸。程序还检查第 3 节 $2\le s\le300$ 的宽带例。这些是局部有限核对，没有模拟 611–633 的全空间分割，亦不提供概率矩的一般证明。

<a id="english"></a>

## English proof

In arbitrary paths of Note 673, allowing the preliminary bounded trim, use both sides of every selected internal boundary. Let $Q_D$ be the weighted sum of actual intersecting nonreal pairs anywhere in the whole closed wall layer of that side, using the graph of Note 708. Then
$$
                      \mathbb E\sum_{j\in J}\sum_{\rm sides}Q_D=O(N)
$$
without any restriction on the number of groups per row, jumps, excursions or losses.

Use the original height $h$, ghost count $g$ in this graph and induced edge count $a$. The trimmed layer lies in the original one. Thus $a\le Ch+B_D$ by Note 707. From Section 1 of Note 706 and Cauchy–Schwarz,
$$
                g\le\omega(V_{D,0})+\sum_y c_y
                     \le\omega(V_{D,0})+\sqrt{h(Ch+A_D)}
$$
where $V_{D,0}$ is the original column graph. Note 708 yields $Q_D\le321a+\Lambda_D(1+Z_D+9g)$. In particular use $\Lambda_D\sqrt{hA_D}\le(h\Lambda_D^2+A_D)/2$ to get
$$
             Q_D\le C\big(h(1+\Lambda_D^2+Z_D^2)
                                 +A_D+B_D+\omega(V_{D,0})^2\big).
$$
The height-weighted terms are paid by (3) of Note 708. Each original side is used at most once, so Notes 706, 707 and 630 pay the rest using only first moments of the two remainders.

For the batches and collection $\mathcal X$ of Note 693, write $g_X$ for actual ghost contacts. The remaining layers of the selected paths and the entire middle part admit a cutting of expected size
$$
                         O(N+\mathbb E\sum_{X\in\mathcal X}g_X^3)
$$
with disjoint interiors avoiding $L$ and meeting at most $n/r$ inputs each. Indeed (3) of Note 700 charges group transitions to walls, now paid above. The segment and squared edge terms of $\mathcal L$ in Note 695 are paid by Notes 632 and 694. Thus $\mathbb E\sum_A I_A=O(N+\mathbb E\sum_X\omega(X)^2)$. Pay the new row graphs by (4) of Note 706. The local cutting in Section 2 of Note 694 then leaves the constant-complexity operations and graphs. The red splits and joins are original operations of Note 675 with summable exponential excess moments. Charge extra graphs to the total weights of the adjacent operations containing them with bounded multiplicity, without assuming monotonicity of excess. Restoration uses Note 635. Apply $\omega(X)\le(pw_X-8g_X)_++9g_X$ and the expected $O(N)$ operation count. This collection omits the individual row additions of Note 675.

In particular, in the notation of Note 701 the expected size is
$$
                O\left(N+\mathbb E\left[\mathcal A+
                  \sum_\rho D_\rho\log^3(2+D_\rho)\right]\right).
$$
Use (1) of Note 693 with the point probability bound or the group average of Note 697. The entire $\mathcal F$ term and all $T_\rho$ terms disappear. Bounded mean cubed minimum loss per block and $\sum_\rho D_\rho^2=O(P)$ suffice since $\sum_\rho D_\rho$ counts blocks.

For example take $s\ge2$, $a_i=i$ and alternating $b_i=4s,8s$ for $0\le i\le s$. All losses vanish and $D_\rho\le(s+1)/(3s)$. Yet at least $3s$ rows have $T_\rho=s$. With one column per block the integer perimeter is $\Theta(s^2)$, so the row term of (1) of Note 701 is $\Omega(P\log^2 s)$. This comparison concerns interval conditions only. The remaining constant-complexity charges on general paths, arbitrary branching, cycles and the higher-dimensional problem remain open.

The [exact checks](../experiments/verify_two_scan_charging.py) enumerate 5,120 outcomes on ten oriented sections, with 4,149 high-start auxiliary inclusions, 3,038 mixed closure injections and 320 low-start pairs recorded separately. They also test 16,382 auxiliary subsets, 4,095 nonempty three-by-four bipartite graphs, 16,384 colorings and 14,292 spatial order reversals, allowing crossing transversals or two cuts on the same opposite side. The wide-band example is checked for $2\le s\le300$. These finite checks do not simulate the whole spatial partition of Notes 611–633 or prove the general moment bounds.
