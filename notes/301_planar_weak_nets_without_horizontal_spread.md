# 301　不限制横向间距比的平面弱网

2026-12-17 · [English proof](#english) · [稳定恢复](300_two_horizontal_scales_for_stable_interpolation.md#main) · [有间距比条件的上界](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md#main) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [整数与有理数复算](../experiments/verify_three_role_recovery.py)

**后续。** [357](357_a_cubic_exponent_for_weak_nets_with_one_free_coordinate.md#main) 将保留一个自由坐标的平面指数降至 $1.3532099641\ldots$，在固定维数 $d$ 再加 $d-2$。这里保留原估计和后续引用的证明。

<a id="main"></a>

## 1　结论与范围

设 $R\to\infty$，平面标号表 $P$ 有 $n>0$ 项，允许重合。考虑刺中所有含至少 $n/R$ 项的凸集的弱网。点数与 $R$ 的关系任意。

**定理 1。** 假定在某组仿射坐标中，所有横坐标可以写成
$$
          x_u=P_u(\theta_1,\ldots,\theta_b)/
                   Q_u(\theta_1,\ldots,\theta_b),\qquad Q_u(\theta)\ne0 .
 \tag{1}
$$
其中 $b=R^{o(1)}$，$\theta_j$ 为任意实数，$P_u,Q_u$ 是次数有固定上界的整系数多项式，每个系数只用 $R^{o(1)}$ 位。则存在大小
$$
                      \boxed{R^{\sqrt2+o(1)}}
 \tag{2}
$$
以内的弱网。纵坐标完全自由，横向最大距离与最小非零距离之比也完全自由。

例如 $x_u=\sum_{j=1}^b a_{uj}\theta_j$，其中 $b$ 和有理系数各自分子分母的位数都是 $R^{o(1)}$，满足 (1)。生成元可以随 $R$ 变化，可有任意多重的近乎相消。在 [287](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md#main) 所要求的短表示及横向对数间距比均为 $R^{o(1)}$ 时，仍应使用该篇更小的指数 $(1+\sqrt{17})/4$。对任意平面实点集，[276](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#main) 给出 $O(R^{3/2}\log^2(2R))$。本篇去掉间距比限制，保留了生成元条件。手册第 2 问的一般紧阶仍开放。

<a id="entropy"></a>

## 2　需要的两个算术估计

称 $\lfloor\log_2|z|\rfloor$ 为非零 $z$ 的档号。对 $s$ 个固定实数，整数系数的绝对值至多 $A\ge1$ 时，所有线性组合占用至多 $O(s\log(2sA))$ 个档号。确实，按奇偶选取至少一半有值档号，各取一个值并调整符号为正。相邻比大于二，故 $l$ 个所选值的子集和互异，$2^l\le(2lA+1)^s$。取对数即得估计。

由此在 (1) 下有以下两个结论。

* 一切非零横距总共占 $R^{o(1)}$ 个档号。清分母后分子、分母都是有界次整系数多项式，单项式个数和系数位数都是 $R^{o(1)}$。分别应用上述估计，再对两档取商即可。
* 给定 $s$ 个种子高度，从这些高度出发，通过固定深度的二点仿射插值或外推得到各估计 $\widehat y_u$。对任意 $x_u<x_v$、$x_z\in[x_u,x_v]$，记
  $$
        E_{uvz}(Y)=Y_z-\frac{x_v-x_z}{x_v-x_u}Y_u
                         -\frac{x_z-x_u}{x_v-x_u}Y_v .
  $$
  则所有非零 $E_{uvz}(\widehat y)$ 占至多 $s R^{o(1)}$ 个档号，设 $1\le s\le R^{O(1)}$。因为每个表达式只涉及固定个数的 (1) 和种子，且对种子高度线性。清分母后，分子是各个种子与有界次单项式之积的整系数组合，系数位数仍为 $R^{o(1)}$。分母不含种子，按上一项处理。

这里控制的是有值档号的**个数**。它们之间允许有任意大的空缺。

<a id="table"></a>

## 3　行数上界

固定 $\sqrt2-1<a<1/2$，$p=1+a$，$K=\lceil R^a\rceil$。固定充分小的 $\epsilon>0$，取 $6\epsilon<a$。一张表有 $n_0\le R^{p+o(1)}$ 个满足 (1) 的标号。每行 $S_i$ 有 $K$ 个横坐标不同的标号，附非递减的 $H_i>0$。设每行都满足

* 包含在某条仿射函数的竖直半宽 $H_i/100$ 的带中；
* 所有点对的斜率与某个 $s_i$ 相差至多 $5H_i/w_i$，其中 $w_i$ 是行的横向跨度；
* 对每个仿射函数 $g$ 和 $w\ge0$，
  $$
       |\{u\in S_i:|y_u-g(x_u)|\le w,\quad
               u\in S_j,\ H_j\ge16w\text{ 对某个 }j<i\}|
                              \le K R^{-2\epsilon}.
  \tag{3}
  $$

**命题 2。** 行数至多 $R^{p+o(1)}$。

**证明。** 反设沿某子序列可留最初 $M=\lceil R^{p+\eta}\rceil$ 行，$\eta>0$ 固定，可取 $\eta<1/10$。这些条件在删行和各行内删标号后继续成立，(3) 右边保留原值。允许选择行、把标号限制在某个 $N$ 元集合中、再把每个所选行剪成同样长度 $1\le m\le K$。取使
$$
                      J (n_0/N)^p (m/K)^G
$$
最大的选择，$J$ 为所选行数，$G$ 为足够大的固定数。由于 $J\le M$，与原表比较可得
$$
     \frac mK\ge (N/n_0)^{p/G}\ge R^{-\epsilon},\qquad
     r=N/m,\quad D=J/r\ge R^{\eta/2} r^a .
 \tag{4}
$$
第一式取 $G>2p(p+1)/\epsilon$ 即可。第二式用
$J\ge M(rK/n_0)^p(K/m)^{G-p}$。
而且 $m/K\ge(rK/n_0)^{p/(G-p)}$，所以 $r\le n_0/K\le R^{1+o(1)}$，$m\ge r^a R^{-o(1)}$，这里取 $p/(G-p)<a$。

由极大性，对任意 $0<\lambda\le1$ 和任一标号集 $W$，
$$
        \#\{i: |S_i\cap W|\ge\lambda m\}
                \le J (|W|/N)^p \lambda^{-G} .
 \tag{5}
$$
这里及下文 $S_i$ 指已剪短的行。证明只需再剪到 $\lceil\lambda m\rceil$ 项。用固定 $G$ 是为了能处理 $R^{-o(1)}$ 比例的行片段。为此 (3) 预留了一个小幂次的余量。

**前半行。** 令 $\tau=H_{\lfloor J/2\rfloor}$。存在固定 $\eta'>0$，用 $s\le D R^{-\eta'}$ 个种子高度即可在一批标号 $U$ 上得到固定深度的估计，误差至多 $C_*\tau$，并且前半行除 $o(J)$ 行外都至少有 $(1-o(1))m$ 项在 $U$ 中。

确实，若 $r\ge R^{\eta/4}$，则 $R^{o(1)}=r^{o(1)}$，(4) 给出所需的多项式范围，(5) 给出 [299 式 (1)](299_three_roles_in_bounded_depth_recovery.md#main)。横距档数由第 2 节控制。对前半行用 [300 定理 1](300_two_horizontal_scales_for_stable_interpolation.md#main)，其误差参数取 $5\tau$。若 $r<R^{\eta/4}$，只要一行还含至少 $m/\log(2R)$ 个未估计标号，就用该行首尾两个真高度作种子，插值整行。共至多 $2r\log(2R)$ 个种子，单行带宽保证误差界。两种情形种子数都由 (4) 控制。于是 (5) 给出
$$
                          |U|/N\ge (1/2-o(1))^{1/p}.
 \tag{6}
$$

**后半行。** 置 $F=\max(1,2C_*)\tau$。由内插的非负系数，$|E_{uvz}(\widehat y)-E_{uvz}(y)|\le F$。把 $\lfloor\log_2\tau\rfloor$ 到 $\lceil\log_2(128F)\rceil$ 的整数全部标出。对 $U$ 中每个非零估计残差的档号，把与其相差至多十的所有整数也标出。每个标出的整数单独为一组，其余按连续段分组。第 2 节给出组数至多 $(s+1) R^{o(1)}$。

按 $H_i$ 的档号分配后半行，组内保留原顺序。处理某行时，设 $A$ 为它在 $U$ 中且在本组较早后半行已用过的标号。断言 $|A|\le K R^{-2\epsilon}$。单个档号时较早的 $H_j>H_i/2$，用本行的带及 (3) 即可。其余各组令 $T_0$ 为组内最早出现的 $H_j$，则 $T_0>128F$。若断言不成立，由 (3)，$A$ 不能落在任何竖直半宽 $T_0/16$ 的带内。取 $A$ 的最左、最右两点 $u,v$，插值得某个 $z\in A$ 满足
$$
       T_0/16<|E_{uvz}(y)|\le 2H_i/100,\qquad
       T_0/32<|E_{uvz}(\widehat y)|<H_i.
$$
后一档号至多比本组首个出现的档号低五，且不超过当前档号。这迫使本组含一个标出的整数，矛盾。

故每个与 $U$ 交至少 $m/\log(2R)$ 项的后半行，在本组至少新用 $m/(2\log(2R))$ 项，由 (4) 的首式可知。这样的行至多
$$
               (s+1) R^{o(1)}\cdot 2r\log(2R)=o(J).
$$
用 (5) 于 $U$ 的补集，得与 (6) 相同的下界，和 $2(1/2)^{1/p}>1$ 矛盾。命题得证。$\square$

<a id="geometry"></a>

## 4　从任意重凸集取出斜率受控的行

令 $k=\lceil n/R\rceil$，$L=\log(2R)$，只需对全部指定 $k$ 元标号集的凸包 $Q$ 作网。记 $B\ge1$ 为非零横距占用的档数（至少取一），$m_0=\lfloor k/(10^6 B^2)\rfloor$。若 $m_0<K L^2$，则 $n\le R^{p+o(1)}$，取全部标号即可。否则先取一个强网命中所有至少含 $m_0/(K L^2)$ 项的闭三角形，含退化情形。三角形的 VC 维有界，故代价为 $R^{p+o(1)}$，见[手册第 47 章](https://arxiv.org/pdf/1702.03676)。

在未命中的 $Q$ 中取指定标号的最左和最右点 $P_0,P_1$。其横坐标不同，任一竖线上指定标号均少于 $m_0/(K L^2)$ 个。以 $P_0P_1$ 为基准，把一侧反射到上方，使严格在上方且严格在两端竖线间的标号至少有 $k/3$ 个。基准线上的标号也由退化三角形控制。

**只用横距档数。** 按到两端的两种横距的档号分组，某一组至少有 $k/(3B^2)$ 个标号。在该组取相对基准线竖直高度最大的点 $v_*$，高度为 $H$。对组内任一点，若在 $v_*$ 左侧，到左端的横距至少是 $v_*$ 到左端横距的一半。右侧同理。因此三角形 $P_0P_1v_*$ 在每个组内横坐标上的高度至少为 $H/2$。去掉这个三角形中的标号，余下的高度介于 $H/2$ 与 $H$。按比 $1+1/1000$ 分组，有一组可取 $m_0$ 个标号。令下端为 $h_0$，取行参数 $H_i=h_0/4$。这些标号都在一条平行于基准线的竖直半宽 $H_i/100$ 的带内。每个标号向下长 $4H_i$ 的竖段在 $Q$ 内。

对两种反射选择分开处理。将所得候选行按 $H_i$ 排序。像 [287 第 3.1 节](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md#greedy) 那样，每保留一行，把它的 $m_0$ 项各向下平移 $H_i$ 记入点表。若当前行存在一条竖直半宽 $w$ 的仿射带，其中至少 $m_0 R^{-3\epsilon}$ 项已在较早保留行有过不小于 $16w$ 的平移，就跳过当前行。

确实，记该带中心为 $g(x)$，取这些项的两个极端横坐标作左右界，取 $g(x)-2H_i\le y\le g(x)-2w$。因为 $16w\le H_i$，两端的竖段包含在相应标号向下的 $4H_i$ 竖段中，故整个平行四边形在 $Q$ 内。每一项的一次合适平移都落在其中。保留行自身用其所在带和本行平移也有此结论。若共保留 $M$ 行，则每个相关 $Q$ 含有一个内部或边界上共至少有 $m_0 R^{-3\epsilon}$ 个记录的平行四边形。对点表用平行四边形强网的代价为
$$
                  O\big(M R^{3\epsilon}\log(2M R^{3\epsilon})\big).
 \tag{7}
$$
空表无需取点。下面证明 $M\le R^{p+o(1)}$。

<a id="sample"></a>

## 5　同时取得互异横坐标与斜率约束

否则截取最初 $\lceil R^{p+\eta}\rceil$ 个保留行，$\eta>0$ 固定。全体标号上独立有放回抽取
$$
                    n_0=\left\lceil 4n K L^2/m_0\right\rceil
                                  \le R^{p+o(1)}
$$
次，每次作一个新标号，跨行统一继承。以下事件可同时成立。

1. 每个保留行抽中 $2KL^2$ 至 $6KL^2$ 项，由二项尾界和并界可知。
2. 对一行中的每个抽中项 $v$，三角形 $P_0P_1v$ 内至多有 $O(L)$ 个该行抽中项。固定行与一个抽样位置，在给定该位置的 $v$ 后，其余抽样落在三角形内的期望总数至多 $5$，因为它在未命中凸包内。再用二项尾界对行及抽样位置取并。
3. 在每行抽中项中，同一竖直半宽 $w$ 的仿射带内已在较早行平移过至少 $16w$ 的比例至多 $2R^{-3\epsilon}$。用原保留表中该项较早的最大平移量作第三坐标，从未平移时取 $-1$。所问集合是三个半空间的交。给定行的抽中次数，行内样本独立均匀。原比例小于 $R^{-3\epsilon}$，由 [VC 一致收敛](https://arxiv.org/pdf/1702.03676) 取误差 $R^{-3\epsilon}$，失败概率至多 $R^{O(1)}\exp(-\Omega(K L^2 R^{-6\epsilon}))$，可对全部行取并。

每行把落入另一项 $v$ 的三角形 $P_0P_1v$ 的标号与 $v$ 连边，忽略自环。由第二项，任意诱导子图的平均度为 $O(L)$，故贪心可选至少 $K$ 个两两不连边的标号。各行各留 $K$ 项。横坐标重复的一对一定连边。第三项给出 (3)，因为 $12K L^2 R^{-3\epsilon}\le K R^{-2\epsilon}$，删标号只可能减小较早的最大平移量。

最后核对所有点对的斜率。用 $x_0,x_1$ 表示两端横坐标，$h_u$ 表示相对基准线的高度。对保留的 $x_u<x_v$，由互不落入对方的三角形，
$$
                 h_u>h_v\frac{x_u-x_0}{x_v-x_0},
         \qquad h_v>h_u\frac{x_1-x_v}{x_1-x_u}.
$$
两种横距各在一档，故任一端的最小横距都至少为所留行跨度 $w_i$。又 $h_u,h_v\le 5 H_i$，于是
$$
               |h_v-h_u|\le 5H_i (x_v-x_u)/w_i .
$$
这正是相对基准斜率的约束。应用命题 2 得矛盾，故 (7) 的代价为 $R^{p+3\epsilon+o(1)}$ 以内。先令 $\epsilon$ 趋于零，再令 $a$ 下降到 $\sqrt2-1$，得到定理 1。$\square$

<a id="english"></a>

## Planar weak nets with no bound on horizontal spread

[Note 357](357_a_cubic_exponent_for_weak_nets_with_one_free_coordinate.md#english) improves the one-free-coordinate exponent to $d-2+1.3532099641\ldots$. The argument below is retained for reference.

Let $P$ be a nonempty planar table of $n$ labels, allowing coincidences. A weak $1/R$-net meets every convex set containing at least $n/R$ labels.

**Theorem.** Suppose that in some affine coordinates every abscissa is
$$
             x_u=P_u(\theta_1,\ldots,\theta_b)/
                    Q_u(\theta_1,\ldots,\theta_b),\qquad Q_u(\theta)\ne0,
$$
where $b=R^{o(1)}$, the parameters are arbitrary reals, and the integer polynomials have bounded degree and coefficients of $R^{o(1)}$ bits. There is a weak net of size at most $R^{\sqrt2+o(1)}$. The ordinates, the ratio of the largest to the smallest nonzero horizontal distance, and the relation between $n$ and $R$ are unrestricted.

The parameters may depend on $R$. This includes rational linear combinations of $R^{o(1)}$ real numbers with numerators and denominators of $R^{o(1)}$ bits, by clearing denominators. Under the stronger hypotheses of [287](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md#english) the smaller exponent $(1+\sqrt{17})/4$ remains available. For arbitrary real inputs the bound of [276](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#english) is $O(R^{3/2}\log^2(2R))$. The general tight order in Handbook Question 2 remains open.

### Arithmetic estimates

The bin of a nonzero number $z$ is $\lfloor\log_2|z|\rfloor$. Integer combinations of $s$ fixed real numbers with coefficients of magnitude at most $A\ge1$ occupy $O(s\log(2sA))$ bins. Choose one absolute value from each occupied bin of the more frequent parity. Consecutive ratios exceed two, so the subset sums of the $l$ chosen numbers are distinct and $2^l\le(2lA+1)^s$.

All nonzero horizontal distances occupy $R^{o(1)}$ bins. Indeed their numerators and denominators are bounded-degree polynomials in the parameters, each with $R^{o(1)}$ monomials and coefficient bits. Apply the estimate to both and take ratios.

For $x_u<x_v$ and $x_z\in[x_u,x_v]$ write
$$
      E_{uvz}(Y)=Y_z-\frac{x_v-x_z}{x_v-x_u}Y_u
                     -\frac{x_z-x_u}{x_v-x_u}Y_v.
$$
Suppose heights $\widehat y$ are obtained from $1\le s\le R^{O(1)}$ seed heights by bounded-depth affine interpolation or extrapolation at the actual abscissae. All nonzero $E_{uvz}(\widehat y)$ occupy at most $sR^{o(1)}$ bins. Each expression uses only a bounded number of abscissae and is linear in the seed heights. After clearing denominators, the numerator is an integer combination of the seed heights times bounded-degree monomials with $R^{o(1)}$ coefficient bits. The denominator uses the monomials alone. The same bin count applies. No bound on gaps between bins is needed.

### An ordered table

Fix $\sqrt2-1<a<1/2$, $p=1+a$, $K=\lceil R^a\rceil$ and $\epsilon>0$ with $6\epsilon<a$. Consider a table on $n_0\le R^{p+o(1)}$ labels satisfying the abscissa hypothesis. Each row $S_i$ has $K$ labels with distinct abscissae, horizontal diameter $w_i$ and a parameter $H_i>0$ in nondecreasing order. Suppose the row lies within vertical distance $H_i/100$ of an affine function, and all its pair slopes differ from some $s_i$ by at most $5H_i/w_i$. Suppose also that for each affine $g$ and $w\ge0$,
$$
 |\{u\in S_i:|y_u-g(x_u)|\le w,\quad
            \exists j<i\text{ with }u\in S_j,\ H_j\ge16w\}|
                             \le K R^{-2\epsilon}.
 \tag{A}
$$
Then there are at most $R^{p+o(1)}$ rows.

Otherwise take the first $M=\lceil R^{p+\eta}\rceil$ rows along a subsequence, for fixed $0<\eta<1/10$. Among restrictions to $N$ labels and $J$ rows trimmed to a common length $1\le m\le K$, maximize
$$
                       J(n_0/N)^p(m/K)^G
$$
with $G>2p(p+1)/\epsilon$ fixed and $p/(G-p)<a$. Keep the original row order. Deletion preserves all hypotheses with the original right side of (A). Put $r=N/m$, $D=J/r$. Comparing with the original table and using $J\le M$ yields
$$
    m/K\ge (N/n_0)^{p/G}\ge R^{-\epsilon},\qquad
    J\ge M(rK/n_0)^p (K/m)^{G-p},\qquad
    D\ge R^{\eta/2}r^a.
$$
Moreover $m/K\ge(rK/n_0)^{p/(G-p)}$, so $r\le n_0/K\le R^{1+o(1)}$ and $m\ge r^a R^{-o(1)}$. For any $0<\lambda\le1$ and label set $W$, trimming again to $\lceil\lambda m\rceil$ gives
$$
       \#\{i:|S_i\cap W|\ge\lambda m\}
                   \le J(|W|/N)^p\lambda^{-G}.
 \tag{B}
$$
Here $S_i$ now denotes a trimmed row.

Set $\tau=H_{\lfloor J/2\rfloor}$. For a fixed $\eta'>0$ we can use $s\le D R^{-\eta'}$ seed heights to estimate the heights on a set $U$ to error $C_*\tau$ by bounded-depth interpolation, with all but $o(J)$ first-half rows having $(1-o(1))m$ labels in $U$. Indeed, if $r\ge R^{\eta/4}$ then $R^{o(1)}=r^{o(1)}$, (B) supplies the sparsity condition of [299](299_three_roles_in_bounded_depth_recovery.md#english), and the arithmetic estimate bounds the number of horizontal distance bins. Use [300](300_two_horizontal_scales_for_stable_interpolation.md#english) on the first half with error parameter $5\tau$. If $r<R^{\eta/4}$, whenever a first-half row has at least $m/\log(2R)$ unestimated labels, interpolate it using its two extreme true heights. This uses at most $2r\log(2R)$ seeds and the strip condition bounds the error. In both cases the estimate on $D$ suffices. By (B),
$$
                           |U|/N\ge(1/2-o(1))^{1/p}.
$$

Put $F=\max(1,2C_*)\tau$. The residuals on $U$ have error at most $F$ by nonnegative interpolation. Mark every integer from $\lfloor\log_2\tau\rfloor$ to $\lceil\log_2(128F)\rceil$ and all integers within ten of each occupied nonzero estimated residual bin. Group the second-half rows by the bins of $H_i$, making each marked integer a group and each consecutive unmarked interval a group. There are at most $(s+1)R^{o(1)}$ groups.

In the original order within a group let $A$ consist of the labels of the current row in $U$ used earlier in this group. Then $|A|\le KR^{-2\epsilon}$. For a singleton bin this follows from the strip condition and (A), since earlier heights exceed $H_i/2$. Otherwise let $T_0$ be the first height in the group, so $T_0>128F$. If the claim failed, (A) would exclude containment of $A$ in any strip of vertical half-width $T_0/16$. Interpolating between its extreme labels $u,v$ gives a label $z\in A$ with
$$
             T_0/16<|E_{uvz}(y)|\le2H_i/100,\qquad
             T_0/32<|E_{uvz}(\widehat y)|<H_i .
$$
The estimated bin is at most five below the first occupied bin of this group and at most the current bin. This forces a marked integer in the group.

Since $m\ge K R^{-\epsilon}$, each second-half row with at least $m/\log(2R)$ labels in $U$ uses at least $m/(2\log(2R))$ new labels of $U$ within its group. Their number is at most $(s+1)R^{o(1)}2r\log(2R)=o(J)$. Applying (B) to the complement of $U$ gives the same lower bound on its fraction. This contradicts $2(1/2)^{1/p}>1$, proving the row bound.

### From convex hulls to rows

Let $k=\lceil n/R\rceil$, $L=\log(2R)$ and $B$ be the number of occupied horizontal distance bins, increased to one if necessary. Take $m_0=\lfloor k/(10^6 B^2)\rfloor$. If $m_0<KL^2$, the sample itself costs at most $R^{p+o(1)}$. Otherwise take a strong net for all closed triangles, including degenerate ones, containing at least $m_0/(KL^2)$ labels. Its cost is $R^{p+o(1)}$ by the [bounded VC dimension theorem](https://arxiv.org/pdf/1702.03676).

Consider the hull $Q$ of any designated $k$ labels missed by this net. Its leftmost and rightmost designated points $P_0,P_1$ have distinct abscissae. The baseline and each vertical line contain fewer than $m_0/(KL^2)$ of these labels. Reflect if necessary to obtain at least $k/3$ labels strictly above the baseline and strictly between the extreme vertical lines. Group these by the two bins of their horizontal distances from the ends. One group contains at least $k/(3B^2)$ labels. Choose a point $v_*$ of greatest height $H$ above the baseline in this group. The triangle $P_0P_1v_*$ reaches height at least $H/2$ at every group abscissa, using the left distance to the left of the apex and the right distance to its right. Delete its labels. The remaining heights lie between $H/2$ and $H$. Group by ratio $1+1/1000$ and keep $m_0$ labels from one group. With lower endpoint $h_0$, let $H_i=h_0/4$. They lie in a strip of vertical half-width $H_i/100$ parallel to the baseline, and the downward segment of length $4H_i$ from each is contained in $Q$.

Work separately for each orientation and process the candidate rows in nondecreasing order of $H_i$. On retaining a row record all $m_0$ labels translated down by $H_i$, with multiplicity. Skip a row if some strip of vertical half-width $w$ contains at least $m_0R^{-3\epsilon}$ of its labels each already translated by at least $16w$ in some earlier retained row. For strip center $g(x)$ use the extreme abscissae of these labels and the vertical limits $g(x)-2H_i\le y\le g(x)-2w$. As $16w\le H_i$, the two vertical ends are in the available downward segments, so the parallelogram lies in $Q$. For each of the designated labels a qualifying earlier translate lies in it. Retained rows have the same guarantee using their own strip and translations. For $M$ retained rows a strong parallelogram net on the translated table thus costs $O(MR^{3\epsilon}\log(2MR^{3\epsilon}))$, with the empty case immediate.

If $M$ exceeded $R^{p+o(1)}$, take the first $\lceil R^{p+\eta}\rceil$ retained rows and sample
$$
                   n_0=\lceil4nKL^2/m_0\rceil\le R^{p+o(1)}
$$
labels uniformly with replacement. Each draw is a new label inheriting its membership consistently across rows. The following hold simultaneously with positive probability.

1. Each row receives between $2KL^2$ and $6KL^2$ samples by binomial tails.
2. For each sampled label $v$ of each row at most $O(L)$ samples of that row lie in $P_0P_1v$. Conditional on that draw, the expected number of other draws there is at most five by the triangle net. Apply a binomial tail and a union bound over rows and draw positions.
3. In each row the sampled proportion in any strip of vertical half-width $w$ already translated by at least $16w$ is at most $2R^{-3\epsilon}$. Use the largest earlier translation as a third coordinate, or $-1$ if absent. These ranges are intersections of three halfspaces. Conditional on the row sample size the draws in it are uniform and independent. The original proportion is below $R^{-3\epsilon}$, so [VC uniform convergence](https://arxiv.org/pdf/1702.03676) gives failure probability at most $R^{O(1)}\exp(-\Omega(KL^2R^{-6\epsilon}))$, allowing the union bound.

In each sampled row join a label to every other label inside the triangle it makes with the ends. Every induced subgraph has average degree $O(L)$ by item 2. Greedily take $K$ independent labels. Labels with equal abscissae are adjacent. Item 3 gives (A) since $12KL^2R^{-3\epsilon}\le K R^{-2\epsilon}$ and deletion can only reduce earlier translations.

For retained $x_u<x_v$ write $h_u,h_v$ for heights above the baseline and $x_0,x_1$ for the end abscissae. Independence gives
$$
         h_u>h_v\frac{x_u-x_0}{x_v-x_0},\qquad
         h_v>h_u\frac{x_1-x_v}{x_1-x_u}.
$$
The distances from each end are in one bin, so their minimum on either side is at least the retained row span $w_i$. As both heights are at most $5H_i$, the absolute difference is at most $5H_i(x_v-x_u)/w_i$. This verifies the pair slope condition relative to the baseline. The ordered table bound contradicts the assumed number of retained rows. The net therefore costs at most $R^{p+3\epsilon+o(1)}$. Let $\epsilon$ decrease to zero and then $a$ decrease to $\sqrt2-1$. $\square$
