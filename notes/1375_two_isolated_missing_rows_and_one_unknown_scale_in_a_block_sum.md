# 1375　正组合中的两个孤立缺口及一行未知尺度

2026-12-24 UTC · 手册第 2 问 · [单缺口的基本构造](1367_weak_epsilon_nets_with_a_polylogarithmic_loss_at_exponent_d_minus_one.md#english) · [已知函数的读数](1372_reading_a_hidden_coordinate_from_a_polynomial_and_its_first_derivatives.md#main) · [English proof](#english)

<a id="main"></a>

## 1　几何引理

全维正坐标在有序组间按因子 $H$ 分离。可见行依次为 $F_0,\ldots,F_{n-1}$，不含在其中的行称为缺口。每个缺口只有一行，相邻两缺口至少隔一可见行。所有坐标允许各自乘一个正的常数。可见行有已知正读数 $v_i(a)$，在所用各组上
$$
                      C^{-1}F_i(a)\le v_i(a)\le C F_i(a).
$$
读数不必线性。每一普通可见行的读数都有预选的相邻比值区间，确切地说，删去至多一行特殊读数后，其余读数依次构成 1370 预选的 $u$，有序组间各相邻比值按因子 $H$ 分离。特殊读数的比例单位吸收到相应 $F_i$ 中。这里 $H$ 对固定 $C$ 和维数充分大。

下文先安排分块并证明锥包含，随后说明怎样预选门槛。允许选择工作组的个数为任意足够大的常数。结论是所有标记的正组合都在同一批固定参考列的正锥中。

<a id="layout"></a>

## 2　每个单行缺口只指定一侧的顺序

每个组先固定一列用于比较及参考。对位于 $L,R=L+1$ 间的缺口 $g$ 置 $P=g/F_L,\ Q=F_R/g$。对任意三个递增组及其固定列 $p<x<q$，记录
$$
                      P(x)Q(x)\le P(p)Q(q).                          \tag{1}
$$
用所有内缺口同时着色。有限 Ramsey 定理给出所需常数长度的子序列，各缺口自己的判定结果固定。原组大小不变，后续标记仍能任取。全维坐标的正倍缩放不改变比较。

若 (1) 成立，要求 $L$ 单独成块，参考在标记前。若不成立，要求 $R$ 单独成块，参考在标记后。首行缺失时要求首个可见行单独成块，参考在标记后。末行缺失时要求末个可见行单独成块，参考在标记前。同一行被指定两次时，把两个标记分别放在参考之前和之后，这两份要求各有对应标记。其余行在每段中依次尽量两两成块，余一行作普通单项。由于缺口至少指定一端，配对不跨缺口。

每个可见行有参考 $b_j$。每一块通常只有一个标记 $a$，双标记单项例外。块间一切组按先后次序，双项块内 $b_j<a<b_{j+1}$。各组均不同。块间预留若干空组，足以安放下文的参考、选择门槛的列和比较列。所有标记组允许任取标号。

<a id="sum"></a>

## 3　门槛、峰值与缺口参考

同一双项块内的门槛 $s_j$ 为本块标记的 $v_j/v_{j-1}$。在块间的普通切口，门槛使之前所有块的实际 $F_j/F_{j-1}$ 小于 $s_j/H^{1/3}$，之后的均大于 $s_j H^{1/3}$。在含缺口的切口，先用中间一列固定参考 $x$ 的实际 $F_R(x)/F_L(x)$ 为门槛。写
$$
       w_0=1,\quad w_j=s_jw_{j-1},\qquad
       X=\sum_{a}\frac{w_{j(a)}}{d(a)v_{j(a)}(a)}a .                 \tag{2}
$$
这里 $j(a)$ 是该标记所在块的首个下标，$d(a)$ 是该块的标记数。若该块是双项则两个读数除以 $w$ 后在标记处相同。特殊读数只在列上使用，从未作用于总和 $X$。

对每个标记，其系数乘上所在块中任一 $F_j(a)$ 都介于 $w_j/(2C)$ 与 $C w_j$。用 $F_j/w_j$ 看，每离开本块一步至少下降 $H^{1/3}$ 倍。因为对双项块内的门槛，其余组的实际相邻比值至少已隔 $H/C^2$ 倍。因此 $F_j(X)\asymp_C w_j$，且可见参考 $b_j$ 的归一化分量 $F_l(b_j)/F_l(X)$ 在 $j$ 行占优，其余可见行相对它为 $O_C(H^{-1/3})$。在缺口参考 $x$，可见归一化最大值至多 $O_C(F_L(x)/w_L)$，因为其实际比值定义了切口门槛。这里及下文隐常数也可依赖维数。

令 $A_L$ 为左临块最晚的标记，$A_R$ 为右临块最早的标记。按切口两侧拆开求和，单调性给出
$$
               g(X)\asymp_C
                \max\{w_LP(A_L),\,w_R/Q(A_R)\}.                     \tag{3}
$$
又 $w_R/w_L=P(x)Q(x)$，故 $g(X)=O_C(w_LP(x)/H)$。在 $x$ 处缺口归一分量压过所有可见行，后者相对它至多 $O_C(1/H)$。

若 (1) 成立，左边全部可见参考均在 $A_L$ 之前。在任一这样的列 $b$，由 $P(b)\le P(A_L)/H$，$g(b)/g(X)$ 至多为 $F_L(b)/F_L(X)$ 的 $O_C(1/H)$ 倍。对右侧可见参考 $b$，用预留的 $p<A_L$ 及 $x<q<b$，其中 $p<x$，由 (1) 有
$$
                w_R/w_L\le P(p)Q(q)\le P(A_L)Q(b)/H^2 .
$$
代入 (3) 得 $g(b)/g(X)$ 至多为 $F_R(b)/F_R(X)$ 的 $O_C(H^{-2})$ 倍。若 (1) 不成立，右侧可见参考均晚于 $A_R$，直接用 $Q$。左侧用 $b<p<x$ 和 $q>A_R$ 得
$$
                   w_R/w_L\ge H^2 P(b)Q(A_R),
$$
给出逆向估计。比较列可随证明中所用参考而选，不进入公式。

在另一缺口的参考上，因两缺口之间至少有一整块，这一参考早于 $A_L$ 或晚于 $A_R$，直接用 $P$ 或 $Q$。所以此处 $g$ 的归一分量至多是某一可见归一分量的 $O_C(1/H)$ 倍，后者又已被另一缺口压过。首末缺口用外侧参考。以首端为例，所有其他参考晚于首块的最早标记，首缺口除以首个可见行的比值递减，而外侧参考早于全部标记。用首块最早标记对首可见行的贡献至少 $w_0/(2C)$ 和全部标记的次序，即得相同的压制估计。末端倒序即可。

由 1367 式 (4) 的矩阵判据，$H$ 足够大时 $X$ 属于所有这些参考的正锥。若每个含缺口的切口都有前后两列固定参考，欲用门槛夹在这两列实际比值之间，则在全部角点应用上面的证明。对固定标记 (2) 对每个块间门槛分别仿射，故内插后的 $X$ 在这些参考并集的正锥中。只需每个缺口至多两列附加参考。证明时可把多个门槛作为独立变量，即使公式最终让它们彼此相关。

<a id="count"></a>

## 4　两个缺口均孤立且没有特殊读数

每个块间切口对应两个相邻普通读数。预留前、后两组作比较，在其间另取两组，以前一组的比值预选上界和后一组的比值预选下界的几何平均为门槛。由 $H$ 倍分离及固定 $C$，它位于两比较列的实际比值之间，满足所需余量。含缺口的切口用两比较列作插值参考。这里在每两个位置间还可留出不用的组供 (1) 选择比较列。

两份单项要求若落在不同的行，用两个标记，余下至多三段，共 $n-2$ 行。若在同一行，用两个标记，余下至多两段，共 $n-1$ 行。故两种情况总标记数都至多
$$
                            2+\lfloor(n+1)/2\rfloor .                \tag{4}
$$
构造只需猜有限份组号和排法。齐次列按首项归一化后，所有结果都在同一个固定小凸包中。$\square$

<a id="english"></a>

## English proof

Suppose isolated single missing rows separate the visible full rows $F_0,\ldots,F_{n-1}$. After constant row scalings each known reading $v_j$ is within a fixed factor $C$ of $F_j$ on the working groups. They need not be linear. All but possibly one reading are ordinary with preselected adjacent ratio bounds after the exceptional reading is omitted.

Fix one reference column per group. For every internal missing row $g$ with neighbors $L,R$, write $P=g/F_L$, $Q=F_R/g$. Take a Ramsey subsequence homogeneous for the comparisons (1) on triples, simultaneously for the gaps. If (1) holds, make $L$ a singleton with reference before its mark. Otherwise make $R$ a singleton with reference after its mark. A missing first or last row requires respectively the first reference after its mark or the last reference before its mark. Two requirements on one row use two marks flanking its reference. Pair the remaining consecutive rows as far as possible. No pair crosses a gap.

In a pair put its mark between the two visible references and use its reading ratio for the internal threshold. At ordinary block cuts separate the actual ratios on the two sides by factors at least $H^{1/3}$. At a cut with a missing row use the actual ratio of an intermediate reference $x$. Form (2). Each mark contributes between $w_j/(2C)$ and $C w_j$ in the rows of its block. The normalized visible entries decay off the block by factors at least $H^{1/3}$ per step. Thus $F_j(X)\asymp_C w_j$. The normalized visible peak of each visible reference is at its own row up to off-diagonal ratios $O_C(H^{-1/3})$.

At an internal gap (3) follows by splitting the sum and using the latest left and earliest right marks. Since $w_R/w_L=P(x)Q(x)$, we have $g(X)=O_C(w_LP(x)/H)$. The missing entry dominates all visible ones at $x$. If (1) holds, every left reference precedes $A_L$ and the ratio $P$ there is at most $P(A_L)/H$. For any right reference $b$ use fixed columns $p<A_L$ and $x<q<b$ with $p<x$ to obtain $w_R/w_L\le P(A_L)Q(b)/H^2$. These inequalities give small normalized missing entries on both sides by (3). In the other case reverse the comparisons, using $b<p<x$, $q>A_R$ on the left. A reference for another gap is before $A_L$ or after $A_R$, so direct comparison makes the current missing entry small relative to a visible entry, which in turn is small relative to that other gap. Outside gaps follow from the monotone ratio to the end row and the contribution of the nearest mark.

The cone criterion (4) of 1367 applies. Bracket any internal gap threshold by two actual reference ratios. For fixed marks (2) is affine separately in the block cuts, so membership in the cone of the combined references follows by interpolation over all corners. Ordinary adjacent readings admit such thresholds by taking geometric means of preselected bounds in two intermediate groups strictly between the reference groups. When both gaps are isolated and all rows ordinary, the two singleton requirements use two marks. They leave either at most three runs of $n-2$ rows in total or at most two of $n-1$. Thus (4) here bounds the number of marks, with all outputs in one common small hull. $\square$
