# 933　把一端的弦换到另一端，允许无界的单侧突起

2026-12-23 · [原始路径与分组](673_weighted_records_for_boundaries_with_contained_columns.md#mass) · [全输入转移](675_reading_the_actual_triangles_after_arbitrary_reversals_of_a_strip.md#main) · [旧的双端条件](678_sharp_cuttings_with_arbitrarily_many_shallow_reversals_on_each_row.md#main) · [接缝换端](932_changing_the_positive_roof_endpoint_at_record_drops.md#proof) · [核验程序](../experiments/handbook_20261223/reflection.py) · [English summary](#english)

**适用范围。** 这里在 633 的抽样和未截短曲面上提取局部换端工具。另用 782 的抽样时，[796](796_sharp_three_dimensional_cuttings_for_all_straight_through_paths.md#main) 已处理全部直通路径，[819](819_the_three_dimensional_cutting_for_all_column_trees.md#main) 已处理整树。本篇的路径充分条件不扩大该整树定理的覆盖范围。

<a id="main"></a>

## 1　只要求一个方向有路

采用 633、673 未额外截短的路径分支。每步从长列一侧入、从另一侧出。相邻两端相同的列合成块，顺次记
$$
  I_i=[a_i,b_i),\qquad h_i=b_i-a_i\ge2,\qquad 1\le i\le m_0.
$$
公共单位行都已实际配对。同一行号在中断后再次出现时另计为新极大行。只在本篇用 $m_0$ 计这条路径的块数。全输入有 $n$ 张三角片，$m$ 组真三重交，$p=r/n$，$N=r^2+mp^3$。一条路径的边界小边数为 $P$。沿用
$$
 L_i=1+|a_{i+1}-a_i|+|b_{i+1}-b_i|,\quad
 L_0=h_1,\quad L_{m_0}=h_{m_0}.
$$
因此 $\sum_{i=0}^{m_0}L_i=O(P)$。

对一块 $i$ 的内部横线 $a_i<v<b_i$，分别看行 $v$ 和行 $v-1$ 在这里所属的极大行。向上检查时，从块 $i$ 沿行 $v$ 到该极大行的左或右端，要求所经每块的上端都至少为 $b_i-k$。向下检查时，从 $i$ 沿行 $v-1$ 到它的左或右端，要求所经各块的下端都至多为 $a_i+k$。$k\ge0$ 固定。条件为

* 对每一对 $(i,v)$，向上、向下两种检查**至少有一种**可选到一头满足要求。

横向走哪头、用哪一行都可逐对改变。外端线不用作检查。令
$$
 e_i=\min(h_i,L_{i-1}),\qquad
 d_i=\min(h_i,L_{i-1})+\min(h_i,L_i),\qquad
 A_\rho=\sum_{i:\rho\text{ 经过 }i} e_i/h_i.
$$

**定理 1。** 上述路径分支的余层和 631 中间部分，有开冲突至多 $1/p$、同时避开所有标记片的四面体切割。期望规模至多
$$
 O_k\left(
 N+\mathbb E\left[
 \sum_i d_i\log^3(2+d_i)+
 \sum_\rho(1+A_\rho)\log^3(2+A_\rho)\right]\right).             \tag{1}
$$
可在看到大样本后取满足条件的任意整条分支。两项附加费用均可从整数列区间直接计算。这里边界处的 $L_0,L_{m_0}$ 可从 $d_i$ 中**删除**，即用
$$
 d_i'=1+{\bf1}_{i>1}\min(h_i,L_{i-1})+
           {\bf1}_{i<m_0}\min(h_i,L_i)                         \tag{2}
$$
替换 $d_i$。这项加强对很高的首末列有用。

**推论 2。** 设相邻两块的端点改变量有固定上界，每条极大行所经的上端和下端序列各能分成固定段数的单调段。只要满足上面的单向检查，便达到 $O(N)$。特别地，下端单调时，上端可以长距离上升再下降任意高度，或有固定次数的任意大折返。两端可交换。

例如 $H\ge4$，取 $0\le j\le 2H$，用
$$
           [\,j,\ 4H+\min(j,2H-j)\,).
$$
所有列有公共行。下端单调，内跳有界，上端两段单调。中列向上突起 $H$，同一行可过 $2H+1$ 个不同块。因而 678 的统一双向突起假设和 662 的统一块数假设在此均不成立。这里验证的是列区间条件，未断言任意这样的表均为某一个具体抽样的输出。

<a id="reflect"></a>

## 2　不改变旧图，只改变用来作证的红弦

使用 [676 引理 1](676_shortening_a_chord_once_at_its_positive_end.md#main) 的行价 $B_\rho$ 和选线价。给每个块 $i$ 取一条固定代表原列 $D_i$，将其上、下端的价格相加记为 $C_i$，邻域半径取 $k+2$。代表可以是最左列，均为不同原列。对某个 $c_k>0$ 有
$$
         \mathbb E\left(\sum_i e^{c_k C_i}
                   +\sum_\rho e^{c_k B_\rho}\right)=O_k(N).     \tag{3}
$$
用上面较大的半径也给其他原列的端线及对岸单格端线定价。

**引理 3。** 设旧图 $V_K$ 的投影跨过整块 $i$，行区间为 $[s,t)$。两条蓝整段的费用另付。取其中一个端点 $v\in\{s,t\}$，只计该端严格为负的横贯纯标记。它们的数量至多
$$
                   C_k(C_i+B_\rho),                            \tag{4}
$$
其中 $\rho$ 是单向检查所用极大行，即经过 $i$ 的 $v$ 或 $v-1$。若 $v$ 本身是列端，直接用 $C_i$。也可以把 (4) 用于一个指定的实际原列，只需用该列的端价。

**证明。** 在代表原列的一侧取旧弦。按 [676 §2](676_shortening_a_chord_once_at_its_positive_end.md#main) 的内缝论证和 671 引理 2，平面在该格的完整截面都在实际三角片上，$v$ 为负，旧弦的另一端为正。两条蓝整段上的实际相交已经排除，故在本列两端所用的这两道横线上符号严格。若选中端线 $v$ 自身为负，使用 671 的 $J_Q(v)$ 即可。

现在 $v$ 为内部横线。按单向检查选择的方向，令 $c$ 为整列的相应端点 $a_i$ 或 $b_i$。**允许 $c$ 在旧区间之外，也允许在 $v$ 的另一边。**

1. 若 $c$ 上有等高，完整截面说明是实际接触，由 $C_i$ 中的整段支付。若 $c$ 上严格为负，仍以旧弦的正端为正线，故接触属于 $J_Q(c)$，也由 $C_i$ 支付。
2. 若 $c$ 上严格为正，则在同一实际原列的红侧取连接 $v,c$ 的**新弦**。其投影区间都在这条长列内。弦在原格内，严格异号，故与实际三角片相交。新矩形只取一条原列，蓝边和旧图不需同宽。将 [676 引理 2](676_shortening_a_chord_once_at_its_positive_end.md#one) 用于新弦。从 $v$ 向 $c$ 的首行正是 $\rho$。沿所选方向延至行端时，只须将 $c$ 向内退至多 $k$ 行，保留至少首行。所退真行、截短后的蓝整段及 $c$ 的蓝整段均可由 $C_i$ 付，$v$ 的整段和最后的负端由 $B_\rho$ 付。

这里没有让支撑平面在离开真实三角片后继续承载接点。换弦只用于估计名单，不改变 675 的任何几何操作。$\square$

<a id="work"></a>

## 3　哪些步骤使用代表列

照 [673](673_weighted_records_for_boundaries_with_contained_columns.md#mass)、[675](675_reading_the_actual_triangles_after_arbitrary_reversals_of_a_strip.md#schedule) 分组、在每组的严格内部公共折线中均匀取 $f$，作两次阶梯。照 [678 §§2–3](678_sharp_cuttings_with_arbitrarily_many_shallow_reversals_on_each_row.md#payment) 分类。以下写向上，向下对称。由 629 式 (3)，只须估计每步的旧图。

* **有组内行端的添行。** 取一处该行的组内外露端，使用对岸已删单格的记录。真行、旧图 $[f,y)$ 的上蓝整段、上端为负的接触用这份记录，见 678。对下端 $f$ 用 (4)，取这一外露端所在的块。下蓝整段也可用含 $f$ 的实际行价。首行无需交来图。
* **红拆与最后归并。** 红拆母块内取本条拆线所邻的止块，以其上端支付上端为负的接触和上蓝整段，下端仍用该止块与 (4)。最后归并对该块上下半图分别使用本块真端和 (4)。沿用旧的实际端线记录，它们的复用数为常数。
* **整组宽的添行。** 新行直接使用行价。若组在路径的一头，旧图可向该头完整走到两个端点各自紧邻的行端，由行价支付。否则从这一组任选一块，两种符号都用 (4)。需要的行价只在 $f$ 和新行附近。取到路径两端的情形也按前一种处理。

第一项中，某块因内间隙 $j$ 被指定的次数至多 $O(\min(h_i,L_j))$。确实被指定的一行在本块出现，在相邻块缺失，暴露单位数至多为两端改变量之和，每个单位只添一次。第二项每块至多常数次。故前两项合计使用 $C_i$ 至多 $O(d'_i)$ 次。它们另外使用的对岸单格、止块和归并端线仍各自有界重。

给定分组，单组高度下限为 $H$，操作数 $O(H)$，每道指定 $f$ 的概率为 $O(1/H)$。给定实际行 $\rho$，使用其行价作为 $f$ 邻行时，$f$ 最多取两个行号。另作新行及其紧邻行计费的步骤只在整组宽的添行中出现，每行只用常数次。故每组对 $\rho$ 的条件期望使用次数为 $O(1)$，且必须实际经过这组。由 673 的间隙概率，每条行经过的组数期望至多 $1+C A_\rho$。尚需给整组宽的操作分配代表列。

## 4　两端都随机时，窄组的期望费用也有界

固定大样本。对两端均在路径内部的组 $J=[l,r']$，在组内以 $d'_i/\sum_{j\in J}d'_j$ 的概率选一个代表块。整组宽的步骤可以共用它。该选择只分配证明中的上界。对任意块 $i$，此部分使用 $C_i$ 的期望次数为 $O(d'_i)$。

的确，令 $h=h_i$。含 $i$ 的组中各高均在 $[h/2,2h]$，因组内总变动至多 $H/4$。两内边界同时被选的概率由 [666 引理 1](666_random_boundaries_and_a_common_fold_in_monotone_strips.md#choice) 和 673 至多为
$$
                   C\frac{d'_l d'_{r'}}{h^2}.
$$
这也适用于 $l=r'$，此时仍用两个不同间隙。每组至多 $O(h)$ 步。除去 $O(d'_i)$ 因子，所需的和至多
$$
             \frac1h\sum_{l\le i\le r'}
                 \frac{d'_l d'_{r'}}{\sum_{l\le j\le r'} d'_j}.  \tag{5}
$$
只对实际可能的内组求和。从最早可能的 $l$ 到 $i$，内间隙的 $L_j$ 和至多 $h/4$，外端的截断项至多 $2h$，且内间隙数也至多 $h/4$。故这一侧 $d'_j$ 总和为 $O(h)$。另一侧同理。将两个可能范围扩充为完整区间，写 $U_l=\sum_{j=l}^i d'_j$，$V_{r'}=\sum_{j=i}^{r'}d'_j$。分母至少为 $(U_l+V_{r'})/2$。于是和式未除以 $h$ 时至多为
$$
           2\int_0^{Ch}\int_0^{Ch}\frac{dx\,dy}{x+y}=O(h).
$$
每个小矩形的宽高是 $d'_l,d'_{r'}$，右上角取到最小值。由此 (5) 有界。对触到固定路径端的组，先前已直接使用行价，无须声称只有一个随机边界也能这样积分。

## 5　总价与推论

每步只用了固定个数的价格。由 (3) 和 §3–4，各步的纯标记数立方和的期望至多为
$$
 O_k\left(N+\mathbb E\left[
    \sum_i d'_i C_i^3+\sum_\rho (1+A_\rho) B_\rho^3\right]\right).
$$
将 $xy^3\le C_c(x\log^3(2+x)+e^{cy})$ 逐项代入。由 675 式 (2) 和 635 的终态拆分，得到 (1) 及 (2) 版本。用 $d'_i\le 2d_i$ 也得较粗版本。$\square$

证明推论 2。内端改变量有界给 $d'_i=O(1)$。对 $A_\rho$ 用 [677 的平方展开](677_packing_rows_after_compressing_shallow_changes_of_both_ends.md#main)，此处复述需要的装填界。固定块 $i$。向右至最远的仍与它分享一行的块，这整段有一条公共行 $y$。按假设，同时分成常数个上、下端均单调的段。在每段内，高度至多 $h_i$ 的块的两端都在 $[y-h_i,y+h_i+1]$。从首个这样的块到最后一个，两个坐标的总变动 $O(h_i)$。中间每一间隙至少有一端移动一个单位，故间隙数也为 $O(h_i)$。首个块的 $e_j$ 至多 $h_i$。合计这些较矮块的 $e_j$ 为 $O(h_i)$，向左同理。按高者 $i$ 对平方展开的每一对归类，共有行至多 $h_j$ 条，所以
$$
 \sum_\rho A_\rho^2\le
 2\sum_i \frac{e_i}{h_i}
   \sum_{\substack{j:\ h_j\le h_i\\i,j\text{ 有公共行}}} e_j
             =O\left(\sum_i e_i\right)=O(P).
$$
行数也为 $O(P)$。由 $(1+x)\log^3(2+x)=O(1+x^2)$ 和边界总数的期望界得结论。$\square$

本篇不要求每张旧图的两个端点同时保留原来的通路。未处理同一处两个相反方向都被深度截断的情形。路径以外的接触也不能直接套用 675 的删样转移。

<a id="english"></a>

## Proof in brief

At each internal level choose just one of the two permissible escape tests. When the available direction is reversed, replace the witnessing chord on the representative column by one extending toward the opposite end. The trace remains actual by the full-section argument. Selected endpoints near the new end and the terminal row list give (4). Group the columns as in §3. Averaging over both random ends of a group reduces the narrow-group term to (5). Its inner sum is bounded by the integral of $1/(x+y)$ over a square of side $O(h)$, yielding a bounded charge after division by $h$. Substitution of the exponential moments gives (1) with (2). The one-sided test allows unbounded protrusions. The stronger tree theorem uses a different sampling construction.
