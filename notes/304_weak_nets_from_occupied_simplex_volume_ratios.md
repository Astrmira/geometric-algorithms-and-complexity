# 304　由单形体积比实际占用的尺度控制任意维弱网

2026-12-17 · [English proof](#english) · [截面高度与共用三角形](303_heights_of_sections_and_a_common_triangle.md#triangle) · [中心与退化](288_arithmetic_preservation_for_affine_sections.md#centers) · [第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

<a id="main"></a>

## 1　一个不受最大空档影响的判据

取满仿射维数的有限支撑 $P\subset\mathbb R^d$，$d\ge2$。记 $a=d-2$，$f(P,R)$ 为刺中所有质量至少 $1/R$ 的凸集所需的最少点数，允许任意给定的概率权重。取[第 303 篇 (1)](303_heights_of_sections_and_a_common_triangle.md#ratios) 的两种档数 $M_A,L_A$，令
$$
          T(P)=1+\max_{A\in P^a} M_A L_A .
$$
平面时只用空锚元组。如果 $d=2$，还可以将第二种比值中的分母 $B(r)$ 统一改为 $B(\varnothing)$，此时 (5) 中 $\lambda_r=1$，固定弦的高度与分子成正比。

**定理 1。** 对 $R\ge2$，
$$
         \boxed{f(P,R)\le C_d R^{d-1} T(P)\log(2R).}               \tag{1}
$$
若所有正体积 $V$ 除以最大体积后只占 $J$ 个二进区间，则
$$
 f(P,R)\le C_d R^{d-1}\log(2R)
      \begin{cases}
           J^3,&d=2,\\
           J^4,&d\ge3 .
      \end{cases}                                                  \tag{2}
$$
确实，若档号集合为 $D$，任意两个正体积的比值档在 $(D-D)+\{-1,0\}$ 中。故每份档数至多 $2|D-D|\le 2J^2$。在平面改分母后 $L_\varnothing\le J$。若 $D$ 有小差集，上式可直接用 $|D-D|$ 改进。

(1) 是仿射不变量给出的充分条件。若 $J=R^{o(1)}$，即使相邻两档间隔任意大，仍得到 $R^{d-1+o(1)}$。另一方面，若档相当连续，[第 283 篇的体积比界](283_volume_ratios_and_weak_nets_in_fixed_dimension.md#main)可能更好。允许稀少的例外后，可得到[条件重抽逆定理](305_fractional_weights_and_local_inverse_theorems_for_sections.md#main)。两个上界都不解答无约束第 2 问的紧阶。

<a id="lift"></a>

## 2　一次强网覆盖所有锚元组

先取等权标号表，允许重复。在原表上固定第 303 篇的正规化。记当前子表为 $Q$，有 $n$ 个标号，当前质量门槛用绝对个数 $k$ 表示，$1\le k\le n$，写 $r=n/k$。**整篇递归中用原表的 $B$ 以及同一组坐标。**

固定一个正交投影 $\pi$、一个中心 $v$、一个常数 $\gamma>0$。对全部 $A\in Q^a$ 以及所有满足第 303 篇 (4) 和横截条件的末标号，列出第 303 篇的所有平移记录及未移动记录，沿用 $w=L_A$。一条记录保存锚元组 $A$ 及移动后的截面点 $z$，总权至多 $C_{d,\gamma} T(P)n^{a+1}$。

设凸集 $K$ 允许下列选择。

* 一个固定复杂度半代数集 $U$，含至少 $\eta k^a$ 个 $Q^a$ 的锚元组。
* 一份 $Q$ 中至少 $\eta k$ 个标号的子表 $S$。任取 $A\in U\cap Q^a$ 和 $s\in S$，该截点 $z(A,s)$ 均满足上述记录条件且在 $K$ 中。

$\eta>0$ 是固定常数。由[共用三角形引理](303_heights_of_sections_and_a_common_triangle.md#triangle)，有三个固定标号 $p,q,u\in S$，使下列范围中的记录总权至少为 $\kappa_{d,\gamma}\eta^2 k^{a+1}$。
$$
 A\in U,\qquad z\in \operatorname{conv}\big(z(A,p),z(A,q),z(A,u)\big). \tag{3}
$$
范围还要求三个截点都定义良好。命中该范围就得到 $K$ 中的点，因为每个出现的三角形都在 $K$ 中。

**只抽一次。** (3) 是记录空间上的有界复杂度半代数范围。$p,q,u$ 作为参数，截点由固定大小的重心系统给出，三角形成员资格可用至多三个仿射无关的顶点子集检查，包含线段和单点。权、位移和档号都已在表内处理，无需在范围里测试。有限 VC 维的加权强网定理给出费用
$$
            O\big(r^{d-1} T(P)\log(2rT(P))\big).                   \tag{4}
$$
固定所有这些范围后一次取网，只输出命中记录的 $z$ 坐标。$d=2$ 时直接用空锚、$S=Q\cap K$ 即可。下面证明如何在其余维数提供这些选择。

<a id="directions"></a>

## 3　常数个投影足以保留正密度

设 $d\ge3$。对每个固定 $\delta>0$ 可预选常数个正交投影到 $a$ 维的坐标系，使对每个仿射无关的 $(a+1)$ 元组 $X$，至多 $\delta$ 比例的投影有
$$
                    |\det_a\pi(X)|<\gamma W_a(X).                  \tag{5}
$$
这里 $\gamma>0$ 只依赖 $d,\delta$。

**证明。** 置 $D=\binom da$，选 $F>D/\delta$ 个 $a$ 维方向，使其单位外向量中任意 $D$ 个线性无关。可先选 $F$ 份 $a$ 个任意向量，取外积。每组 $D$ 个外积的行列式多项式都非恒零，因可在该组取坐标外积基。避开有限个零集，再分别正交归一化。对每组 $D$ 个单位外向量，任一单位向量与它们内积的最大绝对值在单位球上有正的最小值。取所有组的最小值作 $\gamma$。对 $X$ 的单位外向量，至多 $D-1$ 个方向失败。$\square$

取[第 288 篇 §3](288_arithmetic_preservation_for_affine_sections.md#centers) 的常数 $\delta_d>0$，使得在不集中时，某个 $t\le a+1$ 至少有 $\delta_d |S_0|^t$ 个来自 $S_0^t$ 的横截元组。它只取决于中心深度下界和常数次抽样，与块数参数无关。以上引理取 $\delta=\delta_d/2$。对给定重集 $S_0=Q\cap K$，至少一个投影在 $S_0^{a+1}$ 上的失败数至多 $\delta |S_0|^{a+1}$，只计仿射无关元组。**选投影时无需知道中心。**

对每个投影都提前作[分块与中心表](279_planar_transfer_for_weak_nets_in_every_dimension.md#menu)，使用第 288 篇允许重合投影及低维支撑的版本。取足够大的固定块数参数 $b$。在选出的投影上有两种可能。

1. 某个至多 $4n/b$ 项的块含至少 $k/L$ 个 $S_0$ 标号，其中 $L=4(a+1)c_{\rm sp} b^{1-1/a}$。此情形递归。
2. 对某个预选中心 $v$ 和某个 $1\le t\le a+1$，上述正密度横截成立。若 $t=a+1$，删去 (5) 中的坏元组，仍至少有 $(\delta_d/2)|S_0|^{a+1}$ 个。

<a id="amplify"></a>

## 4　横截时可附加投影下界

在 $t=a+1$ 时，用[第 278 篇定理 1](278_a_sharp_threshold_for_convex_sections_of_transversals.md#threshold) 的平面情形，位置表都取 $S_0$，目标取 $K\cap\pi^{-1}(v)$。除横截外额外要求 $|\det_a\pi(X)|\ge\gamma W_a(X)$。平方后是固定次数多项式不等式。

说明为何这一步仍然成立。在[放大迭代](278_a_sharp_threshold_for_convex_sections_of_transversals.md#iterate)中，初始 $E$ 加入这个条件，初始 $G$ 用满足新要求的好元组。在每次更新时，$E'$ 除了原来的余表条件和凸包条件，还要求原元组满足 $E(x)$。满表事件已保证这一项，删除引理只用满表的横截，密度下界不变。固定次迭代后的复杂度仍有界。最后取单形块时仍对全部实锚点保留这个条件。

所得 $a$ 个锚位置与剩余一个位置给出 §2 所需的 $U,S$。锚的排列只需常数种。密度 $\eta$ 是维数常数。即使 $U$ 还选到 $S_0^a$ 以外的原表元组，乘积保证仍然有效。

在 $t\le a$ 时，按[第 288 篇 §§2–4](288_arithmetic_preservation_for_affine_sections.md#span) 先固定投影张成的同一 $(t-1)$ 维空间，再在其原像中放大。无需投影质量条件。抽 $O_d(r^{t-1}\log(2r))$ 个锚元组，每个接上一张参数 $O_d(r)$ 的平面弱网，$t=1$ 时用空锚。平面用 $O(r^2)$ 足够，例如用[第 276 篇](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#main)并吸收对数。合计 $O_d(r^{d-1}\log(2r))$。不知道具体的低维张成空间也能预作这些网，因为锚范围允许附加属于该空间的线性等式，标号表只检查唯一的正重心表示。

<a id="sum"></a>

## 5　递归、截断与权重

每节点只需固定多份 (4) 及低秩费用。若 $n<b$ 或 $k$ 有界，直接取全部标号。至多 $Fb$ 个递归子表用门槛 $k/L$，过小的子表跳过。子参数至多 $r/h$，$h=b/(4L)$。在投影数 $F$ 已固定后取 $b$ 大到 $h\ge2$ 且 $Fb/h^{d-1}\le1/2$，可行是因为 $h=\Omega_d(b^{1/a})$。递归求和给出 (4) 在 $r=R$ 的界。

当 $T(P)\le R$，直接得到 (1)。当 $T(P)>R$，不使用 (4)，直接用[一般平面传递](279_planar_transfer_for_weak_nets_in_every_dimension.md#main)和 $O(r^2)$ 平面界，费用至多 $O_d(R^d\log(2R))$，仍满足 (1)。平面本身同理。最后对一般概率权重，用同一支撑上总变差小于 $1/(2R)$ 的正有理权重复制标号，把参数换成 $2R$ 即可。$B$ 和各档数只依赖支撑。$\square$

<a id="english"></a>

## Weak nets from the occupied scales of simplex volume ratios

Let $P$ be a finite support spanning $\mathbb R^d$, with any probability weights. Write $f(P,R)$ for the minimum size of a weak $1/R$-net for all convex sets. Put $a=d-2$ and $T(P)=1+\max_{A\in P^a} M_A L_A$ using the two bin counts of [303](303_heights_of_sections_and_a_common_triangle.md#english). For the empty planar anchor we may use $B(\varnothing)$ in place of $B(r)$ in the second ratio, since the section coefficients are one.

**Theorem.** Inequality (1) holds for $R\ge2$. If the positive absolute determinants divided by the maximum occupy $J$ dyadic bins, (2) follows. In fact for the set $D$ of bin indices, every quotient of two positive determinants has bin in $(D-D)+\{-1,0\}$. This gives at most $2J^2$ choices, and the modified planar second count is at most $J$. Consequently $J=R^{o(1)}$ suffices for $R^{d-1+o(1)}$ independently of how far apart the bins lie.

**One net for all anchors.** Start with uniform labels, allowing repetitions. Keep the normalization and $B$ of the original input throughout. At a node with table $Q$ of size $n$ and absolute threshold $k$ put $r=n/k$. For a fixed orthogonal projection, center and quality constant $\gamma$, form the weighted shifted records of 303 for all anchors from $Q^a$ and all qualifying last labels from $Q$. Use constant weights $L_A$ on shifted copies and one on unmoved copies. The record stores the anchors and the resulting point in the section plane. Total weight is $O_{d,\gamma}(T(P)n^{a+1})$.

Suppose a convex set $K$ admits a bounded-complexity semialgebraic $U$ containing at least $\eta k^a$ anchor tuples and a common table $S$ of at least $\eta k$ last labels. For every anchor in $U\cap Q^a$ and every label in $S$, assume the section is defined, qualifies and belongs to $K$. By 303, averaging the **same three labels** $p,q,u$ over $S$ yields a range (3) containing weight at least $\kappa_{d,\gamma}\eta^2 k^{a+1}$. Every record in this range gives a point in $K$.

Require the three sections to be defined in (3). These are bounded-complexity semialgebraic ranges on the stored records. The section points are rational functions of the anchors with the three labels as parameters. For membership use independent subsets of the three vertices, including the degenerate cases. Neither bins nor weights are tested by the range. One weighted strong VC net therefore costs (4). In dimension two simply take the empty anchor and $S=Q\cap K$.

**Projections and centers.** For $a>0$ and any fixed $\delta>0$ choose $F>\binom da/\delta$ orthogonal coordinate systems so that any independent $(a+1)$-tuple satisfies the bad event (5) in at most a $\delta$ fraction of the systems. Indeed choose $F$ frames such that any $\binom da$ of their unit exterior vectors form a basis. Each independence determinant before normalization is a nonzero polynomial, witnessed on the coordinate exterior basis. Avoid finitely many zero sets and orthonormalize. For each basis the maximum absolute scalar product against its members has a positive minimum on the unit sphere. Take the minimum of these constants for $\gamma$. Fewer than $\binom da$ projections can fail for a unit exterior vector.

Use the center construction of [288 §3](288_arithmetic_preservation_for_affine_sections.md#centers), whose transversal density $\delta_d$ does not depend on the block parameter. Take $\delta=\delta_d/2$. For $S_0=Q\cap K$ averaging gives a projection with at most $\delta |S_0|^{a+1}$ failures among independent tuples, before choosing a center. Prepare the partitions and center lists for all $F$ projections. For the selected projection, either a block of size at most $4n/b$ contains $k/L$ labels, where $L=4(a+1)c_{\rm sp} b^{1-1/a}$, or a listed center has at least $\delta_d |S_0|^t$ transverse tuples of some length $1\le t\le a+1$. In full rank at least half the guaranteed count remains after discarding failures.

**Amplification.** In full rank use [278](278_a_sharp_threshold_for_convex_sections_of_transversals.md#iterate) with plane target $K\cap\pi^{-1}(v)$ and the additional squared determinant inequality. To check this extension, include the extra predicate in the initial $E$ and restrict the initial good tuples accordingly. At each update also require $E(x)$ for the current tuple in $E'$. The full table event already guarantees it. The deletion argument uses only transversality, and a bounded number of updates keeps bounded complexity. The final product thus supplies $U,S$ as required, even on all real anchors in $U$. The anchor positions have constantly many choices.

For $t\le a$ use 288 §§2–4 directly. Fix a common projected span by pruning and amplify in its preimage. A strong net of $O_d(r^{t-1}\log(2r))$ anchors followed by a planar $O_d(r^2)$ net per anchor costs $O_d(r^{d-1}\log(2r))$. The linear span equations can be part of the anchor range, so the unknown span need not be enumerated. For $t=1$ the anchor is empty. The planar estimate follows, for example, from [276](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#english).

**Summation.** Take all labels if $n<b$ or $k$ is bounded by a sufficiently large fixed constant. Recurse on at most $Fb$ blocks at threshold $k/L$, skipping smaller tables. The new parameter is at most $r/h$, $h=b/(4L)$. After fixing $F$, choose $b$ so $h\ge2$ and $Fb/h^{d-1}\le1/2$, possible since $h=\Omega_d(b^{1/a})$. Summing (4) gives (1) if $T(P)\le R$. Otherwise the general [planar transfer](279_planar_transfer_for_weak_nets_in_every_dimension.md#english) and the quadratic planar bound cost $O_d(R^d\log(2R))$, which suffices. For arbitrary weights use positive rational approximants on the same support within $1/(2R)$ in total variation, repeat labels, and replace $R$ by $2R$. The bin counts are unchanged. This proves (1).
