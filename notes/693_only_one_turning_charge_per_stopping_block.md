# 693　把添行合批，只在块停止时付换弦费

2026-12-19 · [English proof](#english) · [阶梯分层](638_sharp_cuttings_on_histogram_components_by_nested_roof_prefixes.md#main) · [分组](673_weighted_records_for_boundaries_with_contained_columns.md#main) · [单行次序](675_reading_the_actual_triangles_after_arbitrary_reversals_of_a_strip.md#schedule) · [翻向](692_replacing_the_positive_end_by_either_extreme_of_the_column.md#main)

<a id="main"></a>

## 1　两棵树，只改添行

取 673 的路径、随机连续组和各组的公共内部折线 $f$，允许事先作固定上限的自选截短。给定大样本和组后，$f$ 的单点概率只须至多 $C/H$，$H$ 是组内最小块高。用 $f_i$ 表示块 $i$ 所在组的公共线。$N=r^2+mp^3$，$p=r/n$，$m$ 是输入实际相交三元组数。

每组上半从 $f$ 向上作 637 的树。节点 $A$ 有连续块集，进入高度 $d$，停止高度 $t=\min_{i\in A} b_i>d$，根取 $d=f$。上次分给它的四角图 $V_A^-$ 占 $[f,d)$，根无此图。本次将 $[d,t)$ 所有真行和 $V_A^-$ 一起降到 $[f,t)$ 的四角图 $V_A$。置
$$
 H_A=V_A^-\ \text{与新行真高度的拼接},\quad
 Z_A=[V_A,H_A],\quad \ell_A=t-d .
$$
两图都按节点全宽取。沿下图至多两片之间的分界将 $Z_A$ 切成至多两只凸父体，下图只有一片时不用切。这里 $H_A$ 凹，因为接缝取真高度、两旁不超过真上沿。按 629，整层处在原长列的闭层中，包括内部墙上的两侧极限。

在 $t$ 处每块止块独占一项，其余继续的极大连续段各占一项。照 675 平衡红拆至单项，继续项交给各子节点。下半向下作同样的树。随后在每块将两半归并，再按 635 还原每条长列。按真行逐条降的 675 和这里的合批在每次红拆前有相同的图，所以红拆及归并的闭集逐个相同。这一观察还保证竖线分割和闭层避边。

记 $\mathcal X$ 为各树的红拆、各块的归并及 635 的还原操作，包含相应新旧图和降面闭层。另给每个节点各记一次 $V_A$ 及非空 $V_A^-$。不含 $Z_A$ 本身。按 637，每块在每棵树只停止一次，红拆、归并及节点数合计至多常数乘块数。$Z_A$ 的新行总数由 675 给出 $\sum_A\ell_A=O(P)$，$P$ 为边界小边数。

<a id="charge"></a>

## 2　一块只在至多两道拆线作证

记 $h_i=b_i-a_i$。按实际极大行 $\rho$ 置
$$
 D_\rho=\sum_{i:\rho\ \text{经过块 }i}h_i^{-1},
 \qquad
 \mathcal E=\sum_i\eta_i(f_i)^3,\qquad
 \mathcal D=\sum_\rho D_\rho\log^3(2+D_\rho).
$$
$\eta$ 用 692 式 (1)。各项都只需整数区间、分组和所选折线。给闭集 $X$ 记
$\omega(X)=p w_X+g_X$，其中 $w_X$ 计实际遇到的非真面标签，$g_X$ 计其中的纯标记。

**定理 1。** 对任意所取路径合计，
$$
   \boxed{\displaystyle
      \mathbb E\sum_{X\in\mathcal X}(1+\omega(X))^3
                      =O\big(N+\mathbb E[\mathcal E+\mathcal D]\big).} \tag{1}
$$
若 $\eta_i(f_i)$ 一致有界且 $\mathbb E\sum_\rho D_\rho^2=O(N)$，则左侧可换为 $\mathbb E\sum_X e^{c\omega(X)}$，右侧为 $O(N)$。

**证明。** 归还原列直接用 635。对每道树内红拆，在拆线处取一侧止块 $i$ 的极端原列。至少有一侧可取，否则这两个继续项本应合为一项。所拆母图在该列的区间恰为 $[f_i,b_i)$ 或 $[a_i,f_i)$。由 629 碰到整个操作的纯标记必碰到母图。用 692。每处项间墙只打开一次，一块作为止块每棵树至多供应两次。归并两张半图时仍用 629 和 692，同一块只再供应一次。

一个节点的 $V_A$ 在本节点第一次红拆上，只有一项时它就是单个止块交给最后归并的半图。$V_A^-$ 在产生继续项的那次红拆上，每步至多给两个孩子。因此补记的图只增加常数重数。

两端的 $C'_q$ 由 692 式 (2) 按有界重数支付。给定大样本和分组，每块使用一条指定 $\rho$ 作 $B_{\rho_\pm}$ 的条件期望重数至多 $C/h_i$，因 $h_i\le5H/4$ 且只有两种可能的 $f_i$。故行价三次方的期望需要
$$
 \mathbb E\sum_\rho D_\rho B_\rho^3
       \le C\,\mathbb E\sum_\rho
              \big(D_\rho\log^3(2+D_\rho)+e^{c B_\rho}\big).
$$
用 680 的初等不等式即可。回退项的三次方只需 $O(\mathcal E)$。对同一批 675 的操作有
$$
       \omega(X)\le (p w_X-8g_X)_+ + 9g_X .
$$
第一项的指数矩已由 675 给出。以上证明 (1)。若要指数版，改用 $D_\rho e^{c' B_\rho}\le D_\rho^2+e^{2c' B_\rho}$ 及有界退回量，减小 $c'$ 即可。$\square$

式 (1) 没有给每条新行单独使用 $\eta$。例如一块比邻块高出一万行，仍只在两棵树各停止一次。剩下的合批体有两项工作，须控制原边来访以及相交对被切断的次数。

<a id="english"></a>

## English proof

Use the paths and random groups of Note 673, allowing a fixed bounded trim. In a group of minimum height $H$ choose a common strictly interior fold $f$ with each conditional point probability at most $C/H$ given the large sample and partition. Write $f_i$ for the choice at block $i$. Use $N=r^2+mp^3$, $p=r/n$, with $m$ counting intersecting triples.

Use the tree of Note 637 on the upper half. On a consecutive node $A$ starting at $d$ and ending at $t=\min_{i\in A} b_i>d$, take the incoming four-corner graph $V_A^-$ on $[f,d)$ and the true roof on $[d,t)$. The root starts at $f$ with no incoming graph. Their concatenation $H_A$ is concave by true height at the seam and domination by the true roof on both sides. Drop at once to the four-corner graph $V_A$ on $[f,t)$. The layer $Z_A=[V_A,H_A]$ gives at most two convex parents on the domains of the lower facets. Put $\ell_A=t-d$. Split at $t$ by the balanced tree on individual stopping blocks and maximal continuing intervals. Recurse on the latter. Do the reverse in row order on the lower half, join the two halves at each block and finish with Note 635. These batches give exactly the graphs of Note 675 before each red split, hence the same closed red operations and final joins. The partition and avoidance of marked edges follow from Note 629. The number of nodes, splits before restoration and joins is linear in the number of blocks. The total number of added rows is $O(P)$ by Note 675.

Let $\mathcal X$ include all red splits, final joins and restorations including old and new graphs, plus a separate copy of each $V_A$ and nonempty $V_A^-$. Exclude $Z_A$ itself. With $\omega(X)=p w_X+g_X$ for actual nonreal and ghost contact counts, respectively, set
$$
 D_\rho=\sum_{i:\rho\ \mathrm{passes\ through}\ i}1/h_i,\qquad
 \mathcal E=\sum_i\eta_i(f_i)^3,\qquad
 \mathcal D=\sum_\rho D_\rho\log^3(2+D_\rho).
$$
Here $h_i=b_i-a_i$, $\rho$ is an actual maximal row and $\eta$ is from Note 692. Then
$$
      \mathbb E\sum_{X\in\mathcal X}(1+\omega(X))^3
                           =O(N+\mathbb E[\mathcal E+\mathcal D]).
$$
If the losses are bounded and $\mathbb E\sum_\rho D_\rho^2=O(N)$, the sum of exponential moments is $O(N)$ for a sufficiently small exponent.

Indeed Note 635 handles restoration. At each splitting wall some incident item is a stopping block $i$, since consecutive continuing items would be one item. The parent graph spans $[f_i,b_i)$ or $[a_i,f_i)$ at its incident original column. All ghost hits on the operation are hits on this graph by Note 629. Use Note 692. Each stopping block supplies at most two walls per tree and one final join, where both half graphs are used. Each $V_A$ occurs at the first split or as the single item in a final join. Each incoming graph occurs in the split that produces its continuing item, at most two such graphs per split. Thus copies cost bounded multiplicity.

End records have summable exponential moments with bounded reuse. Each specified row is used for a block with expected multiplicity at most $C/h_i$, since $h_i\le5H/4$ and at most two choices of the fold work. The row contribution is therefore bounded using
$$
 D_\rho B_\rho^3\le C_c(D_\rho\log^3(2+D_\rho)+e^{cB_\rho}).
$$
The losses cost $O(\mathcal E)$. Finally $\omega(X)\le(p w_X-8g_X)_++9g_X$ and the first term has summable exponential moments by Note 675. For the exponential variant use $D_\rho e^{c'B_\rho}\le D_\rho^2+e^{2c'B_\rho}$ and a smaller exponent. No loss was charged once per new row. The batches still require estimates for original edges and intersecting pairs.
