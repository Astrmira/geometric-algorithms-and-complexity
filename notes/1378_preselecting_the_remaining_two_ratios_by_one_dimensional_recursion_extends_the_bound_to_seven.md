# 1378　对两份一维比值再分割，七维也省去上界的一个主幂

2026-12-24 UTC · 手册第 2 问 · [两级费用](1377_an_upper_exponent_of_dimension_minus_two_for_all_convex_sets_from_dimension_eight_on.md#cost) · [有序块](1375_two_isolated_missing_rows_and_one_unknown_scale_in_a_block_sum.md#layout) · [English proof](#english)

<a id="main"></a>

## 1　不必为特定读数另付一个标号

沿用 1377。若读出一个原先缺失的坐标，则至多两份相邻比值没有预选区间。每一份候选读数 $W$ 在全体输入标号上是一个已知函数，虽然证明中它所代表的坐标单位未知。与左右相邻的普通读数相除或作被除数，所得两份比值也是已知标量函数。忽略未定义或非正的标号。

对每种候选的一份比值，按数值排序，平局按标号打破。分为至多 $v$ 份，各至多 $\lceil n/v\rceil$ 项，保留每份的最小值和最大值作候选。对每份的原标号以门槛 $\mu k$ 递归，$\mu$ 为下文的小常数。

在实际选出的有序组上，若某个保留组含至少 $2\mu k$ 个原标号，而递归都未击中 $\operatorname{conv} S$，则该组在排序中占据至少两份。从其最小到最大标号值间必有一份的末值，包括端点。故可以在这个组内的值域中选定一个预存的数。只要求落在最小和最大值之间，不需要它来自保留的标号。

在 1375 的每道涉及特殊读数的块间切口处预留这样一个组，并在其两侧各留一个固定参考组。$H$ 充分大时，预存数被两参考列的**实际行比值**夹住，并与外侧各块保持所需余量。原因是同一对行的读数比与实际比值相差至多 $C^2$ 倍，实际比值按至少 $H$ 倍分离。含缺口的切口使用两参考内插。块内比值仍由标记自身给出。取 $\mu$ 小于各保留组质量常数的一半即可。这个质量常数与 $r,s,v$ 均无关。

因此，两个缺口不相邻时仍用 1375 式 (4)，标记至多 $2+\lfloor d/2\rfloor$ 个。相邻时，读出一行后只需单缺口指定一个单项，标记至多 $1+\lceil d/2\rceil$ 个。两者中的较大值为
$$
                 b_0=2+\lfloor d/2\rfloor\le d-2\quad(d\ge7).
$$
$d\ge9$ 时严格小于 $d-2$。这里以额外的一维递归换去 1376 的额外位置，不影响该篇直接选取门槛的结论。

<a id="cost"></a>

## 2　实际费用

**定理。** 对任意固定 $d\ge7$，令 $t=d-2$，则
$$
                f_d(R)\le R^t\exp(C_d\log^{a}(2R)),
       \qquad a=\begin{cases}2/3&d=7,8,\\1/2&d\ge9.\end{cases}       \tag{1}
$$
本篇沿用 1377 的任意输入和实权重范围。

**证明。** 所有候选读数及比值数至多 $C(rs)^A$，其中 $r,s$ 为 1377 的投影和锥参数。增大 $A$ 也可计入原局部公式。第四批递归至多 $C(rs)^A v$ 张子表，子比值至多 $Q_3=C_3R/v$，其中 $C_3=2/\mu$，假设 $v\le n$。取
$$
                 v=\lceil(rs)^{B_0}\rceil,\qquad B_0(t-1)>A+1 .
$$
若 $2<Q_3<R$，在 1377 的归纳中这一批的份额至多
$$
                 C C_3^t(rs)^A v^{1-t}=o(1).
$$
各比值分开做递归，只在局部公式里同时选两道门槛。门槛选择至多 $(2v)^2$ 种，局部费用至多
$$
                      C(rs)^{A'}R^{b_0}\log(2R)
$$
对某固定 $A'$ 成立。

取 $L=\log(2R)$，$r=\lceil\exp(L^{1-a})\rceil$，$s=\lceil\exp(\gamma L^{2-2a})\rceil$。固定充分小的 $\gamma>0$。当 $a=1/2$ 时要求 $B_0\gamma<1/2$ 且 $A'\gamma<t-b_0$，两者可以同时满足。当 $a=2/3$ 时 $v=R^{o(1)}$。两种情况下对大 $R$ 都有 $v\le n$、$2<Q_3<R$，局部费用仍可按 1377 第 4 节吸收。前三批递归完全不变。增大余项的常数，按原归纳得 (1)。$\square$

<a id="english"></a>

## English proof

In 1377 after reading a missing row, at most two adjacent ratios lack prescribed bounds. For each candidate reading separately, these are known scalar functions on the original labels where defined and positive. Sort each list, breaking ties by label. Split into at most $v$ parts of at most $\lceil n/v\rceil$ labels, recording the extreme values in each part. Recurse separately on their original labels at threshold $\mu k$.

If the selected hull is missed, any retained group of at least $2\mu k$ labels spans at least two parts. A recorded value lies between its extremes. At each block cut involving the special reading, reserve such an intervening group between two fixed reference groups. The reading ratio is comparable to the actual ratio on this group, so for large separation the recorded value is bracketed by the two actual reference ratios and has enough margin from the outside blocks. Use interpolation for a cut with a gap. Internal thresholds of pairs still use the marks. Choose $\mu$ below half the guaranteed group density. Thus no extra label is needed. For two isolated gaps the maximum arity is $2+\lfloor d/2\rfloor$ by 1375. After recovering a row it is at most $1+\lceil d/2\rceil$. The larger bound $b_0=2+\lfloor d/2\rfloor$ is at most $t=d-2$ for $d\ge7$, strictly smaller for $d\ge9$.

For at most $C(rs)^A$ candidate lists take $v=\lceil(rs)^{B_0}\rceil$ with $B_0(t-1)>A+1$. This fourth recursion has at most $C(rs)^A v$ children of ratio at most $C_3R/v$. Its share in the induction of 1377 is $O((rs)^A v^{1-t})=o(1)$. Only local formulas take pairs of recorded thresholds, so their cost is $O((rs)^{A'}R^{b_0}\log(2R))$. Use the two parameters of 1377 with $a=2/3$ for $d=7,8$ and $a=1/2$ for $d\ge9$. In the second case take $B_0\gamma<1/2$ and $A'\gamma<t-b_0$. The ratios and the local cost meet the same induction estimates. This proves (1), including arbitrary lists and finite probability distributions. $\square$
