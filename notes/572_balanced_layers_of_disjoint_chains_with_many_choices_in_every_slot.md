# 572　每层行数与窗内选择数同时有下界的分离斜率表

2026-12-18 · [English proof](#english) · [公共窗口](571_common_horizontal_windows_with_long_subchains_after_recovery.md#main) · [关联界](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) · [种子恢复](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#main)

<a id="main"></a>

## 1　同层完全不交，跨层反复共用

采用 571 的假设、参数和结论。固定 $0<\theta\le1$。在同一套横窗中可以取得如下表。

**定理 1。** 有 $m^{\theta+o(1)}$ 层，每层 $m^{3-\theta+o(1)}$ 行，每行在每个窗口有 $m^{\theta/2+o(1)}$ 个标号。这些数量在相应各层、各行、各窗上一致到指数的 $o(1)$。还有以下同时成立的性质。

1. 同层所有行互不共用标号。整表中每个仍出现的标号至少在 $m^{\theta/2-o(1)}$ 个不同层出现。任意两条不同行至多共用一个标号，共用标号时仍有 422 的方向分离。
2. 每层有一个误差区间。相邻层的区间至少分开 $F$ 倍，$\theta<1$ 时至少分开 $2^{m^{1-\theta-o(1)}}$ 倍。各层所有跨三窗的三点组都满足 [571 式 (1)](571_common_horizontal_windows_with_long_subchains_after_recovery.md#main)。在固定三窗或四窗上，斜率差的范围也随层分开，至多损失两倍。整行严格凹。
3. 571 的各套种子、恢复精度、按标号混选的自由全部保留。标号不交是指身份，不声称同一标号在不同套中的坐标互异。

特别是 $\theta=1$ 时，同时有 $m^{1-o(1)}$ 层，每层至少 $m^{2-o(1)}$ 条互不共点的标号链，每条链在每个窗内都可独立挑选至少 $m^{1/2-o(1)}$ 项。只取每条链的一个三元组会丢掉这层选择。以上为一般平面弱网上界没有固定幂次改进的必要条件。

<a id="layers"></a>

## 2　先把误差区间合并成大层

在 571 中有 $J=m^{3+o(1)}$ 行，标号数 $N\le m^{3+o(1)}$，每行每窗 $d=m^{1-o(1)}$ 项。原区间内每标号重数至多 $t_0=m^{o(1)}$。因此每个非空区间的行数至多
$$
                         U=Nt_0/d\le m^{2+o(1)}.
$$
取 $w=\lceil\max\{m^{3-\theta},U\}\rceil$。按区间从低到高累加行数，第一次达到 $w$ 就结束一组，末尾不足 $w$ 的略去。每组有 $[w,2w]$ 行。整组取从最小下端到最大上端的一个区间。隔组留一组，仍有 $m^{\theta+o(1)}$ 组且保留 $m^{3+o(1)}$ 行。每两个保留组之间跳过至少 $w/U$ 个原区间。由 571 即得所需分离。各保留组各取 $w$ 行。

<a id="hall"></a>

## 3　每一层同时分配标号

对同一层及固定窗，在每行的该窗中有 $d$ 个候选。任取 $j$ 行，候选并集大小为 $n'$。由 397 式 (2)，$L=\lceil\log_2(2J)\rceil$，有
$$
       jd\le j+O(n'L+(n'j)^{2/3}L^{1/3}),
       \qquad
       \frac{n'}j\ge c\min\left\{\frac dL,
                         \frac{d^{3/2}}{\sqrt{wL}}\right\}.         \tag{1}
$$
后一式来自 $1\le j\le w$，且 $d$ 趋于无穷。取右边向下取整为 $h=m^{\theta/2+o(1)}$。给每行做 $h$ 个相同邻域的副本。任意一批副本来自某 $j$ 行，共至多 $jh$ 个，按 (1) 邻域至少这么大。由 Hall 婚配定理，能给所有副本分配不同标号。不同窗的横区间不交，故各窗独立选择，在整层上也是不交的。

此时各行各窗都恰为 $h$ 项。这里用到行内有整块选择。只对每个区间取一个代表，再给这些代表分横距档，无法导出 (1)。

<a id="peel"></a>

## 4　保住每个标号的跨层重数

写 $J'$ 为第 3 节所得总行数。反复执行以下删除，直到无法继续。

* 若某个标号当前出现次数小于 $D=J'h/(16N)$，删除它的全部出现。
* 若某行某一窗少于 $h/2$ 项，删除整行。
* 若某一层少于 $w/2$ 行，删除整层。

第一种操作累计删去少于或等于 $ND=J'h/16$ 次出现。每条由第二步删除的行，在某窗中已经由第一步失去超过 $h/2$ 项。故这样的行至多 $J'/8$ 条。每个由第三步删除的层已在第二步失去超过半数行，故至多四分之一的层被删掉。其余层、行均满足数量要求，且每个存活标号出现至少 $D\ge m^{\theta/2-o(1)}$ 次，由同层不交可知全在不同层。若需固定每层同样多条行，或每窗恰好同样多项，不可在这一步后直接裁短并继续声称所有标号的重数下界。$\square$

<a id="gap"></a>

## 5　固定杠杆仍可能出现任意多层

这个命题不只依赖横距冻结。举例取 $q\ge2$，给三组种子分别赋 $2^i,2^{qj},2^{q^2 k}$，$0\le i,j,k<q$。每个乘积 $a$ 用三点 $(-1,0),(0,a),(1,0)$ 表示。每组三点严格凹、横距完全相同，误差刚好为 $a$，斜率差刚好为 $2a$。只有 $3q$ 个参数就有 $q^3$ 个二进层。把种子都提高到同一正整数次幂可任意加宽相邻层的间隔，仍以新值为种子。此例缺少上述跨层高重复和长链。因而要得到真正的幂次改进，仍需同时使用行间关联或其他几何信息。

<a id="english"></a>

## English proof

Use the hypothesis and parameters of Note 571. Fix $0<\theta\le1$.

**Theorem.** There are $m^{\theta+o(1)}$ layers of $m^{3-\theta+o(1)}$ rows each, with $m^{\theta/2+o(1)}$ choices per row in each common window. The exponents are uniform. Within a layer all rows are label-disjoint. Every surviving label occurs in at least $m^{\theta/2-o(1)}$ different layers. Distinct rows share at most one label and retain the slope separation of Note 422 at shared labels.

Each layer has a single positive error interval for every cross-window triple. Consecutive intervals are separated by at least $F$, and for $\theta<1$ by at least $2^{m^{1-\theta-o(1)}}$. The normalized slope conclusions for three or four fixed windows, strict concavity, simultaneous recovery and freedom to mix recovery schemes by label persist. At $\theta=1$ this provides at least $m^{1-o(1)}$ layers of at least $m^{2-o(1)}$ disjoint rows each, with at least $m^{1/2-o(1)}$ independent choices in every slot of every row.

**Proof.** Write $N\le m^{3+o(1)}$ for the label count and $J=m^{3+o(1)}$ for the initial row count in Note 571. Each slot has $d=m^{1-o(1)}$ choices and the multiplicity per label per initial interval is at most $t_0=m^{o(1)}$. Thus every initial interval has at most $U=Nt_0/d\le m^{2+o(1)}$ rows.

Set $w=\lceil\max\{m^{3-\theta},U\}\rceil$. In order of increasing intervals, start a new group whenever the accumulated number of rows reaches $w$. Omit the last incomplete group. Each complete group has between $w$ and $2w$ rows. Take the enclosing interval of each group. Keep every other group and take $w$ rows in each kept group. There are $m^{\theta+o(1)}$ such groups and $m^{3+o(1)}$ rows overall. Between two consecutive kept groups at least $w/U$ initial intervals have been skipped, giving the claimed separation.

Fix one layer and one slot. Any $j$ rows have a union of $n'$ candidate labels in that slot. Note 397 gives, with $L=\lceil\log_2(2J)\rceil$,
$$
       jd\le j+O(n'L+(n'j)^{2/3}L^{1/3}),\qquad
       n'/j\ge c\min\{d/L,\ d^{3/2}/\sqrt{wL}\}.
$$
The last inequality uses $j\le w$. Let $h=m^{\theta/2+o(1)}$ be the integer part of its right side. Replace each row by $h$ copies. A subset of copies coming from $j$ distinct rows has at most $jh$ members and at least $jh$ neighbours. Hall's theorem supplies distinct labels to every copy. The windows are disjoint, so the allocations in different slots are compatible.

Write $J'$ for the row count just obtained. Repeatedly remove any label of current degree below $D=J'h/(16N)$, any row with fewer than $h/2$ labels left in some slot, or any layer with fewer than $w/2$ rows left. The label deletions remove at most $ND=J'h/16$ occurrences. Every individual row deletion requires a loss of more than $h/2$ occurrences from such deletions, so at most $J'/8$ rows are deleted individually. Every discarded layer already lost more than half its rows individually. At most a quarter of the layers disappear. Remaining labels have degree at least $D\ge m^{\theta/2-o(1)}$, and disjointness makes these occurrences lie in distinct layers. This proves the theorem without a final trimming that could destroy minimum degree. $\square$

**Limitation.** Three groups of $q$ parameters with respective values $2^i,2^{qj},2^{q^2k}$ for indices from zero through $q-1$ yield $q^3$ distinct dyadic product levels. For each product $a$, the triple $(-1,0),(0,a),(1,0)$ has fixed abscissae, strict concavity, error $a$ and slope gap $2a$. Replacing each parameter value by a common positive integral power gives arbitrarily wide separation. This example lacks the long rows and label reuse of the theorem. Freezing horizontal distances alone does not control the number of cancellation scales.
