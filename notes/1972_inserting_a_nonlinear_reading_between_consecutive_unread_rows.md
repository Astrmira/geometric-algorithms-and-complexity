# 1972　在相邻的未读行之间插入一份非线性读数

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [孤立缺口](1375_two_isolated_missing_rows_and_one_unknown_scale_in_a_block_sum.md#main) · [两行的顺序选择](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [有限核验](../experiments/handbook_20261223/fiber_edges_and_augmented_orders.py) · [English proof](#english)

<a id="main"></a>

## 1　只在最后一步需要线性

给定齐次列 $v=(1,x)$ 的若干有序组，及这些列所在的 $D$ 维向量空间的一套可逆线性坐标。保留全部 $D$ 行，还可按指定次序插入若干行。插入的行仅为原标号上的正数表。假定各组上所有行均正，而且任意相邻两行的后前比在任意先后两组之间增长至少 $H$ 倍。这里和下文均对组内任取的两列成立。

全部插入行和一部分原行有预选读数。设这 $l\ge1$ 行依次为 $F_0,\ldots,F_{l-1}$，吸收正单位后，其读数满足
$$
                         F_i/C\le V_i\le C F_i .                    \tag{1}
$$
另有 $h$ 行未读，均为原行，在扩充序列中没有两个相邻。所有行数和 $C$ 固定，$H$ 对它们足够大。

**定理。** 依照 [1379 第 10、11 节](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 的标量门槛选择，足够多的有序组可给出一个正组合公式，至多使用
$$
                       h+\lfloor(l+1)/2\rfloor                    \tag{2}
$$
个标记。在指定的标记组中各自任取一列，该公式的仿射归一化结果都在同一批至多 $D+h$ 个固定原标号的凸包内。精确的门槛要求见第 2 节。公式的系数只用 (1) 的读数和可选门槛，不计算任何插入行在新点处的值。

例如某两未读原行 $g,h'$ 相邻时，有一份读数在相同正单位和固定倍数内给出
$$
                    g^{1-\alpha}(h')^\alpha,\qquad 0<\alpha<1      \tag{3}
$$
就可以把这两个缺口分开。只需原来的分离倍率对固定的 $\alpha$ 足够大。不必分别得到两个行值。

<a id="sum"></a>

## 2　安排标记与参考

固定每组的一列作比较。对内部未读行 $g$ 及其左右已读行 $F_L,F_J$，置 $P=g/F_L,\ Q=F_J/g$。在所有这类位置同时给递增三列 $p<x<q$ 着色，检验
$$
                         P(x)Q(x)\le P(p)Q(q).                      \tag{4}
$$
用有限 Ramsey 留任意预定固定长度的同色子序列。若成立，要求 $L$ 为单行块且标记在其参考之后。否则要求 $J$ 为单行块且标记在参考之前。首行未读时要求第一已读行的标记在其参考之前并单独成块，末行未读时反过来。同一行被要求两次时在参考两侧各放一个标记。

其余每一连续段尽量两两配对，余一行单放。双行块的一个标记放在两参考之间，未指定的单行块任选标记与参考的次序。所有组按块次序排列，各槽位用不同组，比较所需的空组预先留足。若被要求的行有 $a$ 个，余下 $l-a$ 行至多分为 $a+1$ 段，故其标记数至多 $\lfloor(l+1)/2\rfloor$，加上恰好 $h$ 个指定标记即得 (2)。

相邻已读行之间取比值门槛 $s_i$。同块用 $V_i(A)/V_{i-1}(A)$。块间要求门槛比之前所有块上的实际比值大至少 $H^{1/3}$ 倍，比之后所有块上的实际比值小至少 $H^{1/3}$ 倍。有缺口的切口还要求在两列固定中间参考的实际比值之间。每个切口若有预选值介于一整组读数比的极值之间，在该组前后留空组和参考即足够。按各份已知读数比独立排序、分块并记录端值的方法与 1379 相同。

设 $w_0=1,\ w_i=s_iw_{i-1}$。$i(A)$ 是标记 $A$ 所属块的首行下标，$d(A)$ 是其块内标记数。取
$$
          c_A=\frac{w_{i(A)}}{d(A)V_{i(A)}(A)},\qquad X=\sum_A c_A A.
$$
对扩充序列的每一行 $f$ 只定义数
$$
                         m_f=\sum_A c_A f(A).                       \tag{5}
$$
仅原行上使用 $m_f=f(X)$。

<a id="proof"></a>

## 3　先比较全部行，再只保留原行

对有缺口的每一切口先取某一个固定中间参考 $x$ 的真实比值 $P(x)Q(x)$ 作门槛。在这些角点，记 $a_f(b)=f(b)/m_f$。各已读行满足 $m_{F_i}\asymp w_i$。本块每个标记在该行贡献介于 $w_i/(2C)$ 与 $Cw_i$，离开本块每走一步，按 $w$ 归一的贡献至少衰减 $H^{1/3}$ 倍。在已读行自己的参考上，其 $a$ 值压过其他已读行至少常数乘 $H^{1/3}$ 倍，因为同块的比值在标记处取，块间的门槛有上述余量。以下隐常数只依赖行数与 $C$。

对内部缺口令 $A_L$ 为左块最晚的标记，$A_J$ 为右块最早的标记。把 (5) 从此处拆开，按 $P,Q$ 的单调性得到
$$
              m_g\asymp\max(w_L P(A_L),\, w_J/Q(A_J))
                       \ll w_L P(x)/H.                             \tag{6}
$$
故在 $x$ 处 $a_g$ 压过两相邻已读行至少常数乘 $H$ 倍，它们按 $w$ 归一后支配其余已读行。在 $A_L$ 之前或 $A_J$ 之后的参考上，由 (6) 的下界，$a_g$ 至多是相应相邻已读行的 $O(1/H)$ 倍。

若 (4) 成立，左块的已读参考已经在 $A_L$ 之前。对任何右块已读参考 $b$，在 $A_L$ 前留 $p$，在 $x,b$ 间留 $q$。则
$$
             w_J/w_L\le P(p)Q(q)\le P(A_L)Q(b)/H^2.
$$
故 $a_g(b)\ll a_{F_J}(b)/H^2$。若 (4) 不成立，右块已读参考在 $A_J$ 之后。对任一左块已读参考 $b$，用 $b<p<x$ 及 $q>A_J$ 得 $w_J/w_L\ge H^2P(b)Q(A_J)$，故 $a_g(b)\ll a_{F_L}(b)/H^2$。其他缺口的参考与当前切口至少隔一整块，适用 (6) 的直接比较。首尾缺口在所有块外放参考。以首行为例，$g/F_0$ 递减，最早标记已给 $m_{F_0}$ 正比例的贡献，首参考早于该标记，其他参考全在其后，故两边都有所需比较。末行反序即可。

现在每行都有一列参考，在该列上别行的 $a$ 值均为本行的 $O(H^{-1/3})$ 倍。**同时删掉所有插入行和分配给它们的参考列。** 剩下的方阵仍满足逐列比较，且各行分母都是 $f(X)$。把对角元调成一便得 $I+E$，其中最大绝对行和 $\|E\|_\infty<1/4$。其逆把全一向量送到正向量，原坐标可逆，故 $X$ 在原行参考列的正锥内。

对有缺口的每个切口，分别把门槛从两端参考值插到实际预选值。固定标记时 $X$ 对这些门槛分别仿射，故在全部角点参考列的并所张的正锥中。每个内部缺口至多多用一个参考，仿射归一化给出定理。式 (3) 形成的两个相邻比值正好是原比值的 $\alpha$ 次幂和 $1-\alpha$ 次幂。$\square$

**计数示例。** 在 $D=d+1$ 行中，若有两个相邻缺口，插入一行后 $h=2,\ l=d$，故至多用 $2+\lfloor(d+1)/2\rfloor$ 个标记，$d\ge10$ 时不超过 $d-3$。三缺口若至多插入两行后分开，$h=3,\ l\le d$，$d\ge12$ 时不超过 $d-3$。这只计算标记。预选读数和控制递归仍须另证。

---

<a id="english"></a>

# Inserting a nonlinear reading between two unread rows

## 1. The augmented order

Start with homogeneous columns $v=(1,x)$ and $D$ invertible linear coordinates on their $D$-dimensional span. Keep all original rows and insert any fixed number of positive functions on the input labels. On the ordered groups require positivity and growth of every adjacent ratio by a factor at least $H$ from any group to any later group. All choices within the groups are allowed.

All inserted rows and some original rows have readings. Write these $l\ge1$ rows in order as $F_i$, starting at zero, absorbing their unknown positive units so that $F_i/C\le V_i\le CF_i$. The $h$ unread rows are original and no two are consecutive in the augmented order. All counts and $C$ are fixed and $H$ is sufficiently large.

**Theorem.** With the thresholds below and sufficiently many ordered groups, at most
$$
                          h+\lfloor(l+1)/2\rfloor
$$
marks suffice for a positive combination whose affine normalization belongs to the hull of at most $D+h$ fixed original labels for all independent choices of marks from their assigned groups. Coefficients use readings and thresholds only. In particular a reading of $g^{1-\alpha}k^\alpha$ up to a common unit and a bounded factor, for fixed $0<\alpha<1$, separates consecutive unread rows $g,k$ if the original separation is sufficiently large. The two new ratios are powers $\alpha$ and $1-\alpha$ of the old one.

## 2. Blocks and coefficients

Fix one comparison column per group. For each internal unread row $g$ between $F_L,F_J$ put $P=g/F_L$, $Q=F_J/g$. Take a long homogeneous subsequence for the simultaneous tests on increasing triples $p<x<q$,
$$
                        P(x)Q(x)\le P(p)Q(q).
$$
Finite Ramsey suffices. If the test holds, require $L$ to be a singleton with a mark after its reference. Otherwise require $J$ to be a singleton with a mark before its reference. An unread first row requires the first read row to be a singleton with a mark before its reference. Reverse this rule for the last row. Two requirements at one row place marks on both sides of its reference.

Pair consecutive rows in each remaining run, leaving at most one singleton. A pair has one mark between its two references. Unassigned singletons can use either order. Use separate groups for the slots in block order with spare comparison groups. If $a$ distinct rows have requirements, the other $l-a$ rows form at most $a+1$ runs and need at most $\lfloor(l+1)/2\rfloor$ marks. Exactly $h$ marks meet the requirements.

Inside a pair set $s_i=V_i(A)/V_{i-1}(A)$. Between blocks require thresholds for $F_i/F_{i-1}$ above the earlier blocks and below the later blocks by factors of at least $H^{1/3}$. Across a gap require in addition that the threshold lie between actual ratios at two fixed intermediate references. A recorded value between the extreme reading ratios of an intermediate group suffices with spare groups on both sides, as in [Note 1379, Section 11](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english). Put $w_0=1$, $w_i=s_iw_{i-1}$. For each mark $A$ take the first index $i(A)$ and number of marks $d(A)$ of its block. Define
$$
    c_A=\frac{w_{i(A)}}{d(A)V_{i(A)}(A)},\qquad X=\sum_A c_A A,\qquad
                    m_f=\sum_A c_A f(A)
$$
for every row $f$. Use $m_f=f(X)$ only for the original rows.

## 3. Comparisons and restriction

First take actual ratios at fixed gap references $x$ for the internal gap thresholds. Write $a_f(b)=f(b)/m_f$. Each read row satisfies $m_{F_i}\asymp w_i$. Each mark of its block contributes between $w_i/(2C)$ and $Cw_i$. Moving away from that block costs a factor at least $H^{1/3}$ per step after normalization by $w$. At each read reference its own normalized value dominates the other read values by at least a constant times $H^{1/3}$, by the placement within pairs and the margins at cuts.

For an internal gap take the latest mark $A_L$ of the left block and earliest mark $A_J$ of the right block. Splitting the sum for $m_g$ and using monotonicity gives
$$
           m_g\asymp\max(w_LP(A_L),w_J/Q(A_J))\ll w_LP(x)/H .
$$
Consequently $a_g(x)$ dominates both adjacent read entries by at least a constant times $H$, and they dominate the remaining read entries after normalization by $w$. At a reference before $A_L$ or after $A_J$, the lower bound on $m_g$ makes $a_g$ at most $O(1/H)$ times the corresponding adjacent read entry.

If the triple test holds, left block references precede $A_L$. For a right block reference $b$, use $p<A_L$ and $x<q<b$ to get $w_J/w_L\le P(A_L)Q(b)/H^2$, so $a_g(b)\ll a_{F_J}(b)/H^2$. Otherwise right block references follow $A_J$. For a left block reference $b$, use $b<p<x$ and $q>A_J$ to obtain $w_J/w_L\ge H^2P(b)Q(A_J)$, giving the opposite comparison. A different gap reference is separated by at least one full block and uses the direct estimate. An initial unread row has its reference before all blocks. Its ratio to the first read row decreases, the first mark supplies a constant fraction of the first read total, and all other references follow that mark. This gives the two required comparisons. Reverse for a final gap.

Every row now dominates at its own reference with relative errors $O(H^{-1/3})$. Delete all inserted rows together with their assigned reference columns. The remaining square matrix retains the estimates and its row divisors are exactly $f(X)$. Scaling columns to unit diagonal gives $I+E$ with maximum absolute row sum of $E$ less than $1/4$. Its inverse sends the ones vector to a positive vector. Invertibility of the original coordinates puts $X$ in the positive cone of the remaining references.

For fixed marks, $X$ is affine separately in the gap thresholds. Interpolate over their box before affine normalization. The union of corner references adds at most one label per internal gap. This proves the assertion. $\square$

For $D=d+1$ with two consecutive unread rows separated by one insertion the count is at most $2+\lfloor(d+1)/2\rfloor$, at most $d-3$ for $d\ge10$. With three unread rows separated by at most two insertions, the bound is $3+\lfloor(d+1)/2\rfloor$, at most $d-3$ for $d\ge12$. These counts alone give neither the readings nor the recursive estimates.
