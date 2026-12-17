# 287　有序窄带与只限制一个坐标的平面弱网

2026-12-17 · [English proof](#english) · [抽样引理](285_sampling_blocks_by_binary_interpolation_trees.md) · [恢复定理](286_bounded_round_recovery_in_sparse_tables.md) · [手册 §47.6 第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

<a id="main"></a>

## 1　结论

令 $R\to\infty$。平面非空有限标号表 $P$ 允许重合，$f(P,R)$ 是刺中所有含有至少 $|P|/R$ 个标号的凸集所需的最少点数，刺点可在平面任取。

**定理 1。** 如果在一组仿射坐标中，所有横坐标都是分子、正分母各用 $R^{o(1)}$ 位的有理数，则
$$
                \boxed{f(P,R)\le R^{(1+\sqrt{17})/4+o(1)}.}         \tag{1}
$$
纵坐标可以是任意实数。指数 $(1+\sqrt{17})/4$ 约为 $1.28078$。例如在任意多条等距竖线上取点，只要竖线数为 $R^{O(1)}$，就有这一上界，点数和纵向间距完全自由。此处及下文的渐近式按任意满足假设的输入序列理解。

更一般地，允许存在 $B=R^{o(1)}$，$B\ge2$，以及 $b\le B$ 个任意实数 $\theta_1,\ldots,\theta_b$，使
$$
        x_u=\sum_{\nu=1}^b a_{u\nu}\theta_\nu,\qquad
        a_{u\nu}\in\mathbb Q,\quad
        \operatorname{bits}(a_{u\nu})\le B,\qquad
        \frac{\max |x_u-x_v|}{\min_{x_u\ne x_v}|x_u-x_v|}
                     \le 2^B.                                     \tag{2}
$$
位数条件分别用于分子和正分母。只有一个横坐标时用一维区间网即可，以下假定有至少两个。令 $\theta_1=1$ 并把位数上界乘一个固定倍数，便包括定理首段，因为两个不同有理数之差有分母乘积给出的下界。

**范围。** 一般实点集的[第 276 篇上界](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#main)为 $O(R^{3/2}\log^2(2R))$。如果两个坐标都只有 $R^{o(1)}$ 位，[体积比法](283_volume_ratios_and_weak_nets_in_fixed_dimension.md#main)已给 $R^{1+o(1)}$。本篇处理只有横向算术结构的情形。任意实横坐标即使间距比小，也未必有 (2) 所需的短表示。后续[笔记 301](301_planar_weak_nets_without_horizontal_spread.md#main) 在有共同实参数短表示时去掉横距比限制，所得指数为 $\sqrt 2$。手册第 2 问的紧阶仍开放。

证明把凸集按可平移的竖直距离排序。只对不能用以前的平移覆盖的凸集开新行。一批新行若太多，前半批能从少量种子近似求出许多高度，后半批却要求这些高度给出许多不同的尺度。通过最大化一个密度使两批都占用过半标号，就能把这两种要求放在同一批高度上比较。

<a id="strips"></a>

## 2　有序窄带命题

固定
$$
       a_*=(\sqrt{17}-3)/4<a<1/3,\qquad p=1+a,\qquad
       K=\lceil R^a\rceil,\qquad L=\log(2R).
$$
一张表有 $n_0\le R^{1+a+o(1)}$ 个标号，每个带平面坐标，满足 (2)。第 $i$ 行 $S_i$ 含 $K$ 个标号，附一个数 $H_i>0$，$H_i$ 非递减。假设

1. 每行在某条仿射函数的竖直半宽 $H_i/100$ 内，每个横坐标在该行出现至多 $R^{o(1)}$ 次。
2. 对每个 $i$、仿射函数 $g$ 和 $w\ge0$ 都有
$$
 \left|\left\{u\in S_i: |y_u-g(x_u)|\le w,
       \exists j<i,\ u\in S_j,\ H_j\ge16w\right\}\right|
                       \le K/L^4 .                                  \tag{3}
$$

**命题 2。** 行数至多 $R^{p+o(1)}$。

### 2.1　选取一张密度极大的子表

若结论不成立，沿一条子序列只保留最初 $M=\lceil R^{p+\eta}\rceil$ 行，$\eta>0$ 固定且可取小于 $1/10$。删行和在各行中删标号保持 (3)。在所有选行、限制到 $N$ 个标号并将所选行各自修剪到同一长度 $K/2\le m\le K$ 的方式中，最大化
$$
               J (n_0/N)^p (m/K)^{100L},
$$
其中 $J$ 为选中行数。保留原顺序。由与原表比较、
$J\le M$、$N\ge K/2$ 和 $n_0/K\le R^{1+o(1)}$，可知 $m\ge0.9K$。置 $r=N/m\ge1$、$D=J/r$，则
$$
                    D\ge R^{\eta/2}r^a                              \tag{4}
$$
对充分大的 $R$ 成立，因为 $J\ge M(N/n_0)^p$。取 $\gamma=L^{-2}$。对每个标号子集 $W$，
$$
       \#\{i: |S_i\cap W|\ge(1-\gamma)m\}
                \le (1+o(1))J(|W|/N)^p .                           \tag{5}
$$
这是将这些行限制到 $W$，长度取 $\lceil(1-\gamma)m\rceil$ 再比较，损失至多 $(1-\gamma)^{-100L}=1+o(1)$。这里及以下 $S_i$ 记修剪后的行。

### 2.2　用前半批恢复高度

只允许用前 $\lfloor J/2\rfloor$ 行作双点恢复。颜色为横坐标。存在固定的轮数 $T$、常数 $\epsilon>0$ 和 $s\le D R^{-\epsilon}$ 个种子，使得到的标号集 $U$ 在这些行中，除 $o(J)$ 行外，每行至少占 $(1-\gamma)m$ 项。

若 $r\ge R^{\eta/4}$，这是[第 286 篇定理 1](286_bounded_round_recovery_in_sparse_tables.md#main)。确实 $r\le R^{1+o(1)}$，故 $m\ge r^{a-o(1)}$，所有多项式与次多项式条件均满足，(5) 给出稀疏性，种子预算由 (4) 足够。若 $r<R^{\eta/4}$，逐次取一条与已取行的并没有两色交的前半行。每次至少新增 $m-R^{o(1)}$ 个标号，故至多取 $2r$ 行。每条取两个异色种子，两轮可恢复全部前半行，$4r\le D R^{-\epsilon}$ 也成立。

由 (5)，
$$
                      |U|/N\ge(1/2-o(1))^{1/p}.                    \tag{6}
$$
令 $\tau=H_{\lfloor J/2\rfloor}$。在每次恢复时选两个已知的异色标号，按横坐标用它们的估计高度作直线插值或外推。对 $u\in U$ 得到估计 $\widehat y_u$。真实高度在一条直线的竖直半宽 $\tau/100$ 内，插值系数绝对值至多 $2^B$。因此
$$
                         |\widehat y_u-y_u|\le 2^{O_T(B)}\tau.       \tag{7}
$$
每次恢复固定一种推导，所有后续行共用这些估计。

<a id="entropy"></a>

### 2.3　三点残差的尺度

对 $u,v,z\in U$ 且 $x_u<x_v$，$x_z\in[x_u,x_v]$，令
$$
       E_{uvz}(Y)=Y_z-\frac{x_v-x_z}{x_v-x_u}Y_u
                      -\frac{x_z-x_u}{x_v-x_u}Y_v .
$$
非零的 $|E_{uvz}(\widehat y)|$ 总共只落在
$$
                            sR^{o(1)}                              \tag{8}
$$
个二进区间 $[2^j,2^{j+1})$ 中。

先说明所用的整数计数。固定 $d'$ 个实数，系数为绝对值至多 $A$ 的整数。所有线性组合的非零绝对值所占二进区间数为 $O(d'\log(2d'A))$。隔一个有值的二进指数取一个，按符号调整后得到 $k'$ 个相邻比大于二的正数。其 $2^{k'}$ 个子集和互异，故 $2^{k'}\le(2k'A+1)^{d'}$，解得所述估计。参见[第 273 篇引理 2](273_rational_grid_curves_and_cubic_direction_counts.md)。

将每个横坐标看成 (2) 的一次式。任意一个三点残差只涉及 $O_T(1)$ 个标号的横坐标和种子高度。展开这棵固定深度的插值树，清去有理系数的分母，可将残差写成
$$
        \frac{\sum_{j=1}^s Y_j^* P_j(\theta)}
                    {Q(\theta)},\qquad Q(\theta)\ne0 ,
$$
其中 $Y_j^*$ 是种子真高度。每次相乘的表达式中至多一个含高度。整系数多项式次数至多 $O_T(1)$，系数位数至多 $B^{O_T(1)}$，因为参与的一次式个数有界，每个只有 $b\le B$ 个有理系数。只对单个表达式清分母。分子是 $s(1+b)^{O_T(1)}$ 个固定实数（种子高度乘单项式）的整数线性组合，分母对 $(1+b)^{O_T(1)}$ 个单项式同理。分别用上面的整数计数，分子占 $sR^{o(1)}$ 个二进区间，分母占 $R^{o(1)}$ 个。每对区间的绝对比落入至多三个二进区间。这证明 (8)，包括生成元之间存在代数关系的情形。

### 2.4　后半批必须使用另外一批标号

由 (7)，所有 $|E_{uvz}(\widehat y)-E_{uvz}(y)|$ 都至多为 $F=2^{O_T(B)}\tau$，选 $F\ge\tau$。对后半行看 $j_i=\lfloor\log_2 H_i\rfloor$。把从 $\lfloor\log_2\tau\rfloor$ 到 $\lceil\log_2(128F)\rceil$ 的指数逐一标出。对 (8) 中每个占用的指数，把与它相差至多十的全部整数也标出。将标出的每个指数单列为一组，其余按连续整数段分组。共有 $(s+1)R^{o(1)}$ 组。

在任一组内按行序处理。对当前行 $i$，记 $A$ 为 $S_i\cap U$ 中在本组较早的后半行已经出现过的标号。断言 $|A|\le K/L^4$。

若本组只有一个指数，较早行的高度参数都大于 $H_i/2$，直接用当前行的带及 (3)。对其他组，假定 $|A|>K/L^4$。令 $T_0$ 为本组最早后半行的高度参数。每个 $A$ 中标号都有参数至少 $T_0$ 的较早记录。由 (3)，$A$ 不能落在任何竖直半宽 $T_0/16$ 的带内。取 $A$ 中横坐标最小和最大的两个标号 $u,v$，它们的横坐标不同，因为单个横坐标的出现次数是 $R^{o(1)}$。过这两点的直线给出某个 $z\in A$ 满足
$$
                  T_0/16<|E_{uvz}(y)|\le 2H_i/100 .
$$
上界用当前行所在的带及内插。又 $T_0>128F$，故
$$
                 T_0/32<|E_{uvz}(\widehat y)|<H_i .
$$
该残差的指数至多比本组首个出现的指数小五，且不超过 $j_i$。于是从首个出现的指数到 $j_i$ 之间至少有一个标出的整数，矛盾。

每个满足 $|S_i\cap U|\ge\gamma m$ 的后半行因而在本组新用至少 $\gamma m/2$ 个 $U$ 中的标号。这类行总数至多
$$
                   (s+1)R^{o(1)}\,2r/\gamma=o(J)                    \tag{9}
$$
由 (4) 和种子数界得到。将 (5) 用于 $U$ 的补集，得到与 (6) 同样的下界。因 $2(1/2)^{1/p}>1$，矛盾。命题 2 得证。

<a id="geometry"></a>

## 3　从凸集到有序窄带

写 $n=|P|$，$k=\lceil n/R\rceil$。只需处理全部 $k$ 元标号集的凸包 $Q$。若沿某条子序列 $n\le R^{p+o(1)}$ 可直接取全部标号。为证定理，可反设所需刺点数至少 $R^{p+\eta}$，其中 $\eta>0$ 固定。因此 $n\ge R^{p+\eta}$。

取足够大的绝对常数 $C$，令
$$
                       m_0=\left\lfloor\frac{k}{C(B+1)}\right\rfloor .
$$
以强网刺中所有至少含 $m_0/K$ 个标号的三角形（含退化线段）。由[有限 VC 维强网定理](https://arxiv.org/pdf/1702.03676)，费用为
$$
                    O((nK/m_0)\log(2nK/m_0))=R^{p+o(1)} .
$$
未中凸包内任何三角形都含不到 $m_0/K$ 个输入标号。特别地，其任一竖线上也只有这么多。

在未中的一个 $Q$ 内取指定 $k$ 个标号的最左和最右标号 $P_0,P_1$。其横坐标不同。取连线为基准，在上、下两侧中有一侧至少有 $k/3$ 个标号。下面按上侧论，另一侧反射后另做一遍。令 $H$ 是上侧最大竖直高度，$P_2$ 为相应标号。在两端竖线严格之间，三角形 $P_0P_1P_2$ 的上界距基准线至少 $H/2^B$，这里的横坐标只取样本横坐标，使用 (2)。去掉三角形与两端竖线上的标号后，仍有至少 $k/4$ 个标号，其高度在 $[H/2^B,H]$ 内。

按比 $1+1/1000$ 分组，某一组有至少 $m_0$ 个标号。取其中 $m_0$ 个作一行。若组下端为 $h_0$，取 $H_i=h_0/4$。该行在竖直半宽 $H_i/100$ 的带内，且从每个标号向下长 $4H_i$ 的竖段都在 $Q$ 内。这是因为基准弦横跨整个凸包。所有候选行按 $H_i$ 非递减排序。

<a id="greedy"></a>

### 3.1　平移记录为何可在删点后继续使用

只保留一部分行。保留一行时把其中每个标号向下平移 $H_i$，按出现次数把所得点加入一张带重数的点表。当前行若满足下述条件就跳过。存在仿射函数 $g$ 和 $w\ge0$，使至少 $m_0/L^6$ 个当前标号距 $g$ 的竖直距离至多 $w$，且各自已在某个先前保留行记录过至少 $16w$ 的平移。否则保留。

跳过时，这些较早的平移点落在同一个包含于 $Q$ 的平行四边形中。确实，用这些标号的最左、最右横坐标作左右界，竖向取
$$
                         g(x)-2H_i\le y\le g(x)-2w .
$$
两端原标号距 $g$ 至多 $w\le H_i/16$，它们各自向下有长 $4H_i$ 的竖段，故整个区域在 $Q$ 内。已选平移量在 $[16w,H_i]$，对应平移点全在此区域中。对保留行自身，用其所在带和本行平移即可。因此每个 $Q$ 都含一个平行四边形，其中有至少 $m_0/L^6$ 个点表项，允许退化。若保留了 $M$ 行，取该点表对平行四边形的强网，费用为
$$
                         O(ML^6\log(2ML^6)).
$$
空表不需取点。关键是对保留行，(3) 的左侧在原表上小于 $m_0/L^6$，对所有可能的窄带同时成立。

### 3.2　把行长统一到命题 2 的尺度

若保留行数不满足 $M\le R^{p+o(1)}$，只保留开头 $\lceil R^{p+\eta'}\rceil$ 行，取适当固定的 $0<\eta'<1/10$。在全体输入上独立有放回抽取
$$
                       n_0=\lceil 4nK/m_0\rceil
$$
次。把每次抽取作为一个新标号，在所有行上一致地继承原标号的成员资格。以概率趋于一，每行含 $2K$ 到 $6K$ 个新标号，由二项尾界和并界即可。

给定一行的抽中次数，其中的标号独立均匀取自原行。任一横坐标的占比小于 $1/K$，故单个横坐标出现至多 $O(L)$ 次的结论对所有行同时成立，失败概率趋于零。可固定一个被抽中的位置，再对同横坐标的其他次数作二项尾估计，无须对不同横坐标总数取并界。

对固定行，将每个原标号的先前最大平移量记为 $z_u$，未出现过时记为 $-1$。所需控制的集合
$$
               |y_u-g(x_u)|\le w,\qquad z_u\ge16w
$$
是三维空间中三个半空间的交，VC 维有绝对常数上界。每个集合在原行中占比小于 $L^{-6}$。由 VC 一致收敛，给定行长在上述范围，经验占比对所有这些集合同时至多 $L^{-6}+1/(12L^4)$，失败概率至多 $K^{O(1)}\exp(-\Omega(K/L^8))$。所以对全部所选行同时成立的概率趋于一。这里也可直接用[手册第 47 章的有限 VC 维抽样界](https://arxiv.org/pdf/1702.03676)。

固定一次这样的抽样。各行任取 $K$ 个新标号，实际先前最大平移量只会减小，故满足 (3)。同时 $n_0\le R^{1+a+o(1)}$。这与命题 2 矛盾。于是两侧的保留行数都至多 $R^{p+o(1)}$，总刺点数也在此界内。令 $a$ 下降至 $a_*$，即得 (1)。$\square$

[整数与有理数复算](../experiments/verify_ordered_strips.py)覆盖 65,808 种叶位掩码、419,904 对证明、40,000 组相邻指数、2,754 个内接平移点、48,856 个三点残差及第 288 篇的 3,258 个正支撑元组。这些有限检查不替代证明。

<a id="english"></a>

## Ordered strips and planar weak nets with one rational coordinate

**Theorem.** Let $P$ be a finite nonempty list of planar points, with repetitions allowed. Suppose in some affine frame the abscissas are rational with numerator and denominator bit lengths $R^{o(1)}$. The ordinates may be arbitrary reals. There is a weak $1/R$-net for convex sets of size
$$
                           R^{(1+\sqrt{17})/4+o(1)} .              \tag{10}
$$
The same holds if the abscissas satisfy (2), namely they are rational linear combinations of at most $B=R^{o(1)}$ real generators with coefficient bit lengths at most $B$, and the ratio of largest to smallest positive horizontal gap is at most $2^B$. The rational case follows by increasing $B$ by a constant factor. A single vertical line uses the interval bound. All asymptotics are along any sequence of inputs satisfying the hypotheses.

This includes arbitrary points on polynomially many equally spaced vertical lines. The exponent is about $1.28078$. The [unrestricted bound](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#english) is $O(R^{3/2}\log^2(2R))$. With both coordinates of subpolynomial bit length the [volume ratio estimate](283_volume_ratios_and_weak_nets_in_fixed_dimension.md#english) already gives $R^{1+o(1)}$. The sharp order in Handbook Problem 2 remains open.

### Ordered strips

Fix $a_*=(\sqrt{17}-3)/4<a<1/3$, $p=1+a$, $K=\lceil R^a\rceil$ and $L=\log(2R)$. Consider a table on $n_0\le R^{1+a+o(1)}$ labels with coordinates as in (2). Each row $S_i$ has $K$ labels, with at most $R^{o(1)}$ of any one abscissa. The row lies within vertical distance $H_i/100$ of an affine function, where $H_i>0$ are nondecreasing. For each affine function $g$ and each $w\ge0$ suppose
$$
   |\{u\in S_i: |y_u-g(x_u)|\le w,\
          \exists j<i,\ u\in S_j,\ H_j\ge16w\}|\le K/L^4.           \tag{11}
$$
We claim there are at most $R^{p+o(1)}$ rows.

**Densest restriction.** Otherwise along a subsequence truncate to $M=\lceil R^{p+\eta}\rceil$ rows for some fixed $0<\eta<1/10$. Deleting rows and individual incidences preserves (11). Choose $J$ rows, restrict to $N$ labels and trim each row to the same size $K/2\le m\le K$, maximizing
$$
                         J(n_0/N)^p(m/K)^{100L}.
$$
Comparison with the full table, $N\ge K/2$ and $J\le M$ give $m\ge0.9K$. Keep the original order. Write $r=N/m$, $D=J/r$. We have
$$
                  J\ge M(N/n_0)^p,\qquad D\ge R^{\eta/2}r^a .
$$
For $\gamma=L^{-2}$ and every $W$, the number of trimmed rows having at least $(1-\gamma)m$ labels in $W$ is at most
$$
                       (1+o(1))J(|W|/N)^p .                          \tag{12}
$$
Indeed, restrict those rows to $W$ and trim to $\lceil(1-\gamma)m\rceil$, losing a factor at most $(1-\gamma)^{-100L}=1+o(1)$.

**The first half.** Use only the first $\lfloor J/2\rfloor$ rows for recovery with abscissas as colors. For some fixed $\epsilon>0$ and $T$, at most $s\le D R^{-\epsilon}$ seed labels recover in $T$ rounds a set $U$ meeting each of these rows except $o(J)$ in at least $(1-\gamma)m$ labels. For $r\ge R^{\eta/4}$ this is the [bounded-round recovery theorem](286_bounded_round_recovery_in_sparse_tables.md#english). We have $r\le R^{1+o(1)}$, hence $m\ge r^{a-o(1)}$, and (12) supplies the sparsity condition. For $r<R^{\eta/4}$ greedily choose first-half rows meeting the union already chosen in at most one color. Each adds at least $m-R^{o(1)}$ labels, so at most $2r$ suffice. Two seeds per chosen row recover the entire first half in two rounds and $4r\le D R^{-\epsilon}$ for small enough $\epsilon$. In particular (12) gives
$$
                         |U|/N\ge(1/2-o(1))^{1/p}.                 \tag{13}
$$

Put $\tau=H_{\lfloor J/2\rfloor}$. Estimate each recovered height by interpolating or extrapolating from a fixed pair of previously estimated heights of distinct colors in its row. All coefficients have absolute value at most $2^B$ by (2). Since the true heights of that row agree with an affine function to within $\tau/100$, after $T$ rounds the common estimates satisfy
$$
                       |\widehat y_u-y_u|\le 2^{O_T(B)}\tau .
$$

**Counting scales.** For triples in $U$ with $x_u<x_v$ and $x_u\le x_z\le x_v$, write
$$
       E_{uvz}(Y)=Y_z-\frac{x_v-x_z}{x_v-x_u}Y_u
                      -\frac{x_z-x_u}{x_v-x_u}Y_v .
$$
The positive values $|E_{uvz}(\widehat y)|$ occupy at most $sR^{o(1)}$ dyadic intervals. To see this, integer linear combinations of $d'$ fixed reals with coefficients of magnitude at most $A$ occupy $O(d'\log(2d'A))$ dyadic intervals in absolute value, zero omitted. Take one value from every other occupied interval, changing signs to be positive. The selected $k'$ values have successive ratios greater than two, so their $2^{k'}$ subset sums are distinct and $2^{k'}\le(2k'A+1)^{d'}$.

Each residual involves only $O_T(1)$ abscissas and seed heights. Expand its fixed-depth computation, substituting the linear forms in (2) and clearing rational coefficients within this one expression. It takes the form
$$
                    \frac{\sum_{j=1}^s Y_j^*P_j(\theta)}{Q(\theta)}
$$
where $Y_j^*$ are the true seed heights, $Q(\theta)\ne0$, and the integer polynomials have degree $O_T(1)$ and coefficient bit lengths $B^{O_T(1)}$. This follows by the bounded number of arithmetic operations on linear forms with at most $B$ rational coefficients each, with heights entering only linearly. Apply the preceding count to the fixed monomials times seed heights in the numerator and to the monomials in the denominator. There are at most $s(1+b)^{O_T(1)}$ and $(1+b)^{O_T(1)}$ such reals respectively. The two dyadic counts are at most $sR^{o(1)}$ and $R^{o(1)}$. A pair of intervals yields at most three intervals for the quotient.

**The second half.** Fix $F=2^{O_T(B)}\tau\ge\tau$ bounding all errors in the residuals. Mark all integer exponents from $\lfloor\log_2\tau\rfloor$ to $\lceil\log_2(128F)\rceil$ and all exponents within ten of any occupied estimated-residual exponent. Group the second-half rows by $\lfloor\log_2 H_i\rfloor$, giving each marked exponent its own group and taking each unmarked run as one group. There are $(s+1)R^{o(1)}$ groups.

In a row $i$ of a group let $A$ be the labels in $U$ that already appeared earlier in that group. Then $|A|\le K/L^4$. For a single exponent use (11) with the row strip, since earlier parameters in the group exceed $H_i/2$. Otherwise suppose $|A|>K/L^4$ and write $T_0$ for the first parameter in the group. Each of these labels has an earlier record at least $T_0$. By (11), $A$ fits in no strip of vertical half-width $T_0/16$. Its extreme abscissas are distinct by the multiplicity bound. Taking $u,v$ at these extremes gives some $z\in A$ with
$$
              T_0/16<|E_{uvz}(y)|\le 2H_i/100 .
$$
The upper bound follows by interpolation in the current strip. Since $T_0>128F$, we have $T_0/32<|E_{uvz}(\widehat y)|<H_i$, forcing a marked exponent in the run, a contradiction.

Each second-half row meeting $U$ in at least $\gamma m$ labels therefore uses at least $\gamma m/2$ new labels in its group. There are at most $(s+1)R^{o(1)}2r/\gamma=o(J)$ such rows. Applying (12) to the complement of $U$ gives the same lower bound as (13). The two fractions sum to more than one since $p>1$. This proves the ordered strip claim.

### From convex hulls to ordered strips

Write $n=|P|$, $k=\lceil n/R\rceil$. It suffices to hit all hulls $Q$ of $k$ labels. Suppose along a subsequence at least $R^{p+\eta}$ points are necessary for fixed $\eta>0$, so $n\ge R^{p+\eta}$. Put $m_0=\lfloor k/(C(B+1))\rfloor$ for a sufficiently large absolute constant $C$. A strong net for triangles, including segments, at threshold $m_0/K$ costs $O((nK/m_0)\log(2nK/m_0))=R^{p+o(1)}$ by the [finite VC dimension theorem](https://arxiv.org/pdf/1702.03676). No triangle or vertical segment inside a remaining hull contains that many labels.

Choose leftmost and rightmost defining labels of $Q$, necessarily with distinct abscissas. At least $k/3$ defining labels lie on one side of their chord. Treat the upper side, handling the other by reflection separately. Let $H$ be the greatest height above the chord. The triangle of the chord with an attaining label has height at least $H/2^B$ at each sample abscissa strictly between the ends, by (2). Removing this triangle and the end verticals leaves at least $k/4$ upper labels of heights in $[H/2^B,H]$. Grouping by ratio $1+1/1000$ gives $m_0$ labels in one group with lower endpoint $h_0$. Take them as a row with $H_i=h_0/4$. The row fits a strip of vertical half-width $H_i/100$, and the downward vertical segment of length $4H_i$ from each label belongs to $Q$.

Process these candidate rows by nondecreasing $H_i$. For every retained row add all its labels shifted down by $H_i$ to a multiset of points. Skip a row if some affine $g$ and $w\ge0$ give at least $m_0/L^6$ labels satisfying the condition inside (11), using earlier retained rows. For these labels their earlier shifted copies lie in a parallelogram contained in $Q$. Use the two extreme abscissas of these labels and the vertical bounds
$$
                          g(x)-2H_i\le y\le g(x)-2w .
$$
The extreme labels lie within $w\le H_i/16$ of $g$ and carry segments of length $4H_i$, proving containment. The earlier shifts belong to $[16w,H_i]$. For a retained row use its own strip and shift. Thus every hull under consideration contains a parallelogram with at least $m_0/L^6$ entries of the multiset. With $M$ retained rows, a strong net for parallelograms costs $O(ML^6\log(2ML^6))$ when $M>0$.

If $M$ exceeds $R^{p+o(1)}$, truncate to the first $\lceil R^{p+\eta'}\rceil$ retained rows for a suitable fixed $0<\eta'<1/10$. Sample $n_0=\lceil4nK/m_0\rceil$ labels independently with replacement from the input. Each draw gives a new label inheriting the same row memberships simultaneously. With probability tending to one every truncated row has between $2K$ and $6K$ draws by binomial tails and a union bound.

Given its count, each row has independent uniform draws from its original labels. A single abscissa has probability below $1/K$. Conditioning on one draw and using a binomial tail for the number of others agreeing with it gives multiplicity $O(L)$ simultaneously in all rows with probability tending to one. For each original label in a fixed row let $z_u$ be its largest earlier retained shift, or $-1$ if none. The ranges
$$
                 |y_u-g(x_u)|\le w,\qquad z_u\ge16w
$$
are intersections of three halfspaces in three dimensions. Their true row fractions are below $L^{-6}$. By VC uniform convergence the empirical fractions simultaneously in the row are at most $L^{-6}+1/(12L^4)$ except with probability $K^{O(1)}\exp(-\Omega(K/L^8))$. A union bound covers all truncated rows.

Fix a successful sample and trim each row to $K$ labels. The earlier recorded maxima can only decrease. Thus (11) holds and $n_0\le R^{1+a+o(1)}$, contradicting the ordered strip claim. Both orientations use at most $R^{p+o(1)}$ retained rows and the same bound holds for the net size. Letting $a$ decrease to $a_*$ proves (10). $\square$
