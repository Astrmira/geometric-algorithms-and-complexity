# 657　两向同时截短的精确障碍是一块只缺两个对角的方格阵

2026-12-19 · [English proof](#english) · [列条件](653_weak_contacts_can_break_cycles_and_narrow_dominoes_can_be_removed.md#erosion) · [临时切口](655_temporary_blue_cuts_with_nearby_witnesses_and_a_return_to_the_original_columns.md#main) · [行条件](656_shortening_horizontal_contacts_even_when_both_rows_continue.md#paths)

<a id="main"></a>

## 1　一个厚度条件和一个宽度条件必须同时出现

固定整数 $k,s\ge0$。用 633 的原格，在列接触图中取 653 的 $H_k$，即只留长度至少 $2k+2$ 的列和长度至少 $2k+1$ 的接触，只计两端都在的边。本篇假定 $H_k$ 为森林，原图仍可有圈。

取一条沿行方向直通的简单列路径
$$
                          L,D_1,\ldots,D_w,R .
$$
沿它依次对齐原行坐标，允许整体翻转。这里 $L,R$ 仅在局部表示两条外列。每列所占行区间记为 $I$，每小格用一个半开单位区间。考察以下形状，$t=b-a$。
$$
 \begin{array}{ll}
  \sup I_L=b,\quad [a-1,b)\subseteq I_L,\\
  \min I_R=a,\quad [a,b+1)\subseteq I_R,\\
  [a-1,b+1)\subseteq I_{D_i}\quad(1\le i\le w).
 \end{array}                                                     \tag{1}
$$
即在 $w+2$ 条连续列、$t+2$ 条连续行组成的阵中，恰好缺左上、右下两个角格。两只缺角在外列的**列端**，不要求以外的行停止。只说沿路径的格和配对，不对远处分支投影加限制。

**定理 1。** 先按 652 纵向截去两头各 $k$ 格，再按 656 横向截去行和蓝接触两头各 $s$ 格。所得曲面含诱导多米诺，当且仅当原图有式 (1) 的路径，且
$$
                      \boxed{t\ge2k+1,\qquad w\ge2s+1.}          \tag{2}
$$
若不存在这样的路径，则原分支及中间部分合计可用期望 $O_{k,s}(r^2+mp^3)$ 只四面体切完，开部两两不交、避开 $L$ 且各遇至多 $1/p$ 张输入。

这允许有的交错高度任意大，另一些交错宽度任意大。只有同一块阵同时满足两个下限时，这一次截短才不足以排除全部多米诺。该等价性没有给切割数下界。

<a id="width"></a>

## 2　在一棵列接触树中读出宽度

先设 $k=0$，也就是从任意一棵长列接触树开始。行接触图是树，见 328 引理 2。其上 656 的删短接触操作当然留下森林。因此，横向截短后仍有多米诺，当且仅当在某条原行 $Y$ 上，有两条别的行 $X,Z$ 与它的公共列区间交错，且公共部分含 $w\ge2s+1$ 列。确实满足这项长度的路径全部在 $A_s$ 内，不会因先删短行或短接触而失去。两行的公共列恰为 656 的路径通行区间，这里用到了行接触树。

把这 $w$ 列依次记作 $D_1,\ldots,D_w$。在 $Y$ 上紧邻两端各取一列 $L,R$，按交错方向令 $X$ 到达 $L$ 而不到 $R$，$Z$ 到达 $R$ 而不到 $L$。这两条外列一定存在。$X,Y,Z$ 在所有中列都经过，在列内按此顺序或整体反向排列。若 $X,Z$ 在 $Y$ 的同一方向，则在一条中列上由 $Y$ 走向较远者必过较近者。行树的唯一性使这两条路径一条为另一条的前缀，与交错矛盾。

沿 $Y$ 对齐列坐标，使 $X$ 在 $Y$ 下方。每条中列都含从 $X$ 至 $Z$ 的全部位置。$L$ 含 $X,Y$ 却不含 $Z$，$R$ 含 $Y,Z$ 却不含 $X$。这里若外列在对应坐标还有小格，该格一定沿红配对接到第一条中列的同行，因为 653 的直通性不允许两列都继续而红接触先断。记 $b$ 为 $L$ 的上端、$a$ 为 $R$ 的下端。两列均含 $Y$，故 $b-a\ge1$。把最下面和最上面的行改取 $a-1$ 和 $b$，就得到 (1)。因此甚至可以令行和列都连续。

反之，从 (1) 取 $a-1$ 行、任意一条中间行和 $b$ 行。它们分别在左侧多一列、经过全部列、在右侧多一列。树上不可能绕过缺角再与同一外列相交。故两份公共列区间交错，中间至少有 $w$ 列。由 656，只要 $w\ge2s+1$，横向截短后仍有多米诺。

<a id="height"></a>

## 3　还原纵向截短

对一般 $k$，按 653 式 (3)，纵向截短后列接触图正是 $H_k$。沿选定路径，所有区间的左端统一加 $k$，右端统一减 $k$。若原来有 (1)、(2)，两条外列长至少 $t+1\ge2k+2$，所有接触长至少 $t\ge2k+1$，整条路径仍在。新形状仍满足 (1)，其参数为
$$
                 a'=a+k,\qquad b'=b-k,\qquad t'=t-2k,\qquad w'=w.
$$
反过来，在任一剩余树中取第 2 节所得形状。将原列两头各恢复 $k$ 格，逐条接触按原先的坐标对齐，立即得 (1)，其中 $a=a'-k$、$b=b'+k$。其高度为 $t'+2k\ge2k+1$，宽度不变。原来别处的圈不改变这条路径上的计算。

这证明等价性。没有这样的阵时应用 652、656 和 655，即得切割结论。$\square$

<a id="check"></a>

## 4　有限复算

[程序](../experiments/verify_two_directional_trimming.py)从每个横向位置的原列区间出发，允许有多条列、裂缝、空缺和环。横向开缝后从保留的小格与蓝配对重新求两张接触图，并从所有三行直接检验多米诺。另一边仅用未截短的原列端枚举 (1)，无须构造行标号。

在四行四列、五行三列的逐位置非空排布和 1,900 个随机长例上，纵向选择 17,252 次，横向选择 40,204 次。满足纵向后森林条件的 35,913 次，两个检验全部一致。纵向断圈 2,522 次，纵向后仍有圈而横向断圈 2,411 次。横向消去全部多米诺 3,716 次。纵横均正量截短后仍有多米诺 192 次。

另在斜折线的有理数模型上核对 654，沿途到墙 764 次，改换负端补弦 331 次，缩短后继续横贯 120 次，连过五列 27 次。上面各项按选择或沿途事件计，不要求互斥。程序没有检验随机删样的概率估计，也未假设每只组合格网都可由真实三角形实现。

<a id="english"></a>

## English proof

**Theorem.** Fix integers $k,s\ge0$. Use the original columns of 633. Assume $H_k$ of 653 is a forest, retaining columns of length at least $2k+2$ and contacts of length at least $2k+1$ between retained columns. The original graph may have cycles. On a straight simple column path $L,D_1,\ldots,D_w,R$ align original row coordinates, allowing a simultaneous reversal. Here $L,R$ denote the two outer columns locally. Write $I$ for the half-open interval of each column. Consider the pattern
$$
 \begin{array}{ll}
        \sup I_L=b,\quad [a-1,b)\subseteq I_L,\\
        \min I_R=a,\quad [a,b+1)\subseteq I_R,\\
        [a-1,b+1)\subseteq I_{D_i}\quad (1\le i\le w).
 \end{array}
$$
This is a consecutive array of $w+2$ columns and $t+2$ rows, $t=b-a$, missing exactly two opposite corner cells at ends of the outer columns. It is specified along the path with no requirement on distant projections.

Trim both ends of each column by $k$ as in 652, then both ends of each row and each blue contact by $s$ as in 656. The remaining incidence graph contains an induced domino if and only if the original surface has such a pattern with
$$
                             t\ge2k+1,\qquad w\ge2s+1 .
$$
In its absence the original components and the middle part admit expected $O_{k,s}(r^2+mp^3)$ tetrahedra with disjoint interiors avoiding $L$ and meeting at most $1/p$ inputs each. A single array must meet both thresholds. The equivalence concerns the specific trimming test and gives no lower bound on cutting size.

**Width in a column tree.** First take $k=0$. By Lemma 2 of 328 the row contact graph is a tree, so its shortened graph is a forest. By 656 a domino survives precisely when some row $Y$ has crossing common-column intervals with two rows $X,Z$ and their overlap has $w\ge2s+1$ columns. Indeed paths supporting that much overlap lie in $A_s$ automatically. The common columns of two rows are given by their unique row path.

Call the overlap $D_1,\ldots,D_w$. Take the immediately preceding and following columns $L,R$ along $Y$. By crossing, orient so $X$ reaches $L$ but not $R$, and $Z$ reaches $R$ but not $L$. All three rows pass through every middle column. The order there is $X,Y,Z$ up to reversal. If $X,Z$ lay on the same side of $Y$, a path towards the farther one in a middle column would pass the nearer one. By uniqueness in the row tree one path would be a prefix of the other, contradicting crossing.

Align the columns along $Y$, with $X$ below $Y$. Every middle column contains the entire interval from $X$ to $Z$. The column $L$ contains $X,Y$ and misses $Z$, while $R$ contains $Y,Z$ and misses $X$. Indeed an additional cell at the missing position would connect to that row in the adjacent middle column by the red continuation property of 653. Let $b$ be the upper end of $L$ and $a$ the lower end of $R$. Since both include $Y$, we have $b-a\ge1$. Taking the new outer rows at $a-1$ and $b$ gives the displayed pattern, consecutive in both directions.

Conversely take the rows at $a-1$, at any middle position and at $b$. Their common-column intervals in the middle row cross with at least $w$ columns in common. The tree precludes reaching a missing corner in the same outer column by a detour. Apply 656.

**Restoring height.** For general $k$, formula (3) of 653 gives exactly $H_k$ after vertical trimming. On a path all lower ends increase by $k$ and all upper ends decrease by $k$. In the displayed pattern with the stated thresholds each outer column has length at least $t+1\ge2k+2$ and each contact has length at least $t\ge2k+1$. The pattern persists with $a'=a+k$, $b'=b-k$, $t'=t-2k$ and $w'=w$. Conversely restore $k$ units at both ends of all columns of a pattern found in a remaining tree. Alignment along the original contacts gives $a=a'-k$, $b=b'+k$, $t=t'+2k\ge2k+1$ and the same width. Cycles elsewhere do not affect this calculation. This proves the equivalence. Use 652, 656 and 655 for the cutting. $\square$

**Finite checks.** The [verifier](../experiments/verify_two_directional_trimming.py) rebuilds contacts from retained cells and blue pairings, then examines triples of rows directly. Independently it searches the untrimmed column ends for the array. Exhaustive nonempty profiles on four-by-four and five-by-three grids and 1,900 random larger examples give 17,252 vertical choices and 40,204 horizontal choices. Both tests agree in all 35,913 cases satisfying the vertical forest condition. Vertical trimming breaks all cycles in 2,522 cases and horizontal shortening breaks remaining cycles in 2,411 cases. Horizontal shortening eliminates all dominoes in 3,716 cases. A domino remains in 192 cases with both trimming parameters positive.

Separate rational tests of 654 on slanted folds count 764 wall arrivals, 331 changes of negative witness for extension, 120 shortened crossings and 27 runs across five columns. Counts need not be disjoint. The computations do not test probabilistic thinning estimates or assume geometric realizability of all abstract grids.
