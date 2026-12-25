# 1547　排列耦合与每列各自延后等价，时刻的总负载可以不限

2026-12-25 UTC · 手册第 2 问 · [耦合的对偶](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#main) · [排列条件与弱网](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#main) · [两探针法](1482_projecting_sources_between_two_probes_forces_valley_order_and_empty_strips.md#main) · [English proof](#english)

<a id="main"></a>
## 1　去掉一个边缘约束

按时刻 $1,\ldots,n$ 给出排列 $y_1,\ldots,y_n$。每个 $i$ 有一单位质量，可以任意拆给时刻 $t\ge i$，纵坐标保持 $y_i$。同一时刻可以收到任意多质量。记这张表为 $q_{ti}$。它可以看到完整排列。

**延后问题。** 是否有绝对常数 $c>0$，使得对于每个 $n$、每个排列和每个整数 $1\le h\le n$，都能一次选定表，让任何前缀 $T$ 和门槛 $a$ 满足
$$
 \#\left\{i\le T:y_i\ge a,\
       \sum_{\substack{i\le t\le T\\ a\le y_j\le y_i}}q_{tj}
                 <\frac{ch}{\log_2(4n/h)}\right\}<h\,?
$$

**定理。** 这个问题与 [1477 的假设 A](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#english) 等价，允许绝对常数变化。不要求给另一端预留容量，也不再检查收到质量的时刻 $t$ 自身的纵坐标是否足够高。等价性说的是对全部输入成立的断言，转换时会改动矩形的起点。

按原平面坐标 $z_i=(n+1-i,y_i)$ 看，延后就是把每一份终点质量沿水平射线往左移。设正向矩形 $[p,z]$ 的权重 $w_{pz}\le\mu_p\nu_z$，两端均为概率，边总权为 $\alpha$，深度为 $S$。等价地只需证明
$$
    \sum_z\nu_z\sup_{x\le x_z}S(x,y_z)
                    \ \gtrsim\ \frac{\alpha^2}{\log_2(4/\alpha)}.     \tag{1}
$$
这里各个上确界独立。困难在于它们取在规定的纵坐标上。

## 2　中位数的两个对角区域

取耦合对偶价格 $b_z$，即 $S(u\wedge z)\le b_u+b_z$，记 $B=\sum_z\nu_z b_z$。对每个起点按本行权重分别取横、纵中位数 $X,Y$。只在支配该起点的终点中考虑
$$
  A=\{x\le X,\ y\ge Y\},\qquad C=\{x\ge X,\ y\le Y\}.
$$
价格取遍区域内的全部终点，包括本行未用的点。两区若有一个占本行不足四分之一，则西南、东北两区各占至少四分之一，由可比较对即可支付这类行。

其余行若最便宜的点在 $A$，就把横起点移到 $X$，只保留 $C$ 侧的边。水平射线上凡能读到这些矩形的探针 $z$，对相应每一行都在 $C$ 中。取所有被读到的行中横坐标最大的廉价见证 $u$。原来的每个矩形都含 $u\wedge z$，故新深度至多 $2b_z$。若较便宜的一侧在 $C$，就换轴。至少一个方向能留下固定比例的总边权，或原对偶价格已足够高。

这样就把双边耦合归约到了单边的 (1)。目前尚待证明 (1) 的一般形式。若能证明，则 [1477](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#english) 给出一般平面凸集弱网 $O(R^{3/2}\log R\sqrt{\log\log R})$，主幂仍不变。

<a id="english"></a>
# Permutation couplings are equivalent to delaying each column independently

**Abstract.** In a rectangle selection problem the two margins of a coupling can be replaced by a single margin and a direction of motion. The reduction uses opposite quadrants at two marginal medians. It applies to arbitrary finite weighted lists and gives an equivalent one-dimensional scheduling question with no capacity constraint on the receiving times.

## 1. Independent horizontal probes

Let $\mu,\nu$ be finite planar probabilities, possibly on lists with repeated positions. Give pairs $p\le u$ in the coordinatewise order weights $0\le w_{pu}\le\mu_p\nu_u$ of total $\alpha>0$. Write $S$ for the depth function of the closed boxes with these weights. Use the coordinatewise minimum $\wedge$ and binary logarithms. Compare
$$
 \begin{aligned}
   M&=\max_{\pi\in\Pi(\nu,\nu)}
                  \mathbb E_{(Z,U)\sim\pi} S(Z\wedge U),\\
   E&=\sum_z\nu_z\sup_{x\le x_z}S(x,y_z).
 \end{aligned}
$$
Here $\Pi$ fixes both margins. The suprema in $E$ are independent. Clearly $M\le 2E$, by taking the endpoint supplying the smaller ordinate.

**Theorem 1.** The two universal estimates
$$
            M\gtrsim\alpha^2/\log(4/\alpha),\qquad
            E\gtrsim\alpha^2/\log(4/\alpha)                          \tag{2}
$$
are equivalent. More precisely, either $M\ge\alpha^2/64$, or there is a table of the same kind, with the same target measure up to exchanging axes, of total weight at least $\alpha/16$ and horizontal quantity at most $M$ of the original table. The comparison does not require a pointwise reverse inequality for the same table.

By [the transport dual in Note 1476](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#english) choose prices $b_z\ge0$ with
$$
            S(z\wedge u)\le b_z+b_u,\qquad
            B=\sum_z\nu_z b_z=M/2 .
$$
Drop zero masses. Put $r_{pu}=w_{pu}/\mu_p$ and $a_p=\sum_u r_{pu}$. The mass of ordered comparable pairs within the rows satisfies
$$
   \sum_p\mu_p\sum_{z\le u} r_{pz}r_{pu}
       \le\sum_z\nu_z S(z)\le 2B=M.                                \tag{3}
$$
In the first inequality use $r_{pz}\le\nu_z$ only when $p\le z$.

## 2. Opposite quadrants

For each nonempty row take separate medians $X,Y$ of the coordinates with weights $r_{pu}$. Both closed half-planes at each median have at least half of that row's weight. In the list of **all** targets dominating $p$, including unused ones, put
$$
            A_p=\{x\le X,\ y\ge Y\},\qquad
            C_p=\{x\ge X,\ y\le Y\}.
$$
If one set has row weight less than $a_p/4$, then both the southwest and northeast closed quadrants have row weight at least $a_p/4$. For instance, if $A_p$ is small, use the left and upper half-planes after removing $A_p$. By (3) the total weight of such rows is at most $4\sqrt M$, by Cauchy. Unless $M\ge\alpha^2/64$, the remaining rows carry at least $\alpha/2$.

On each remaining row choose a minimum-price target $v_p$ in $A_p\cup C_p$. If it belongs to $A_p$, assign this row to the first class. Otherwise assign it to the second. One class has weight at least $\alpha/4$. By exchanging the coordinates assume it is the first.

Keep only these rows, move their sources to $p'=(X,p_y)$ and retain precisely the edges to $C_p$ with their original weights. Keep all labels distinct, allowing unused mass. All retained boxes shrink, the product bounds are unchanged and at least $\alpha/16$ weight remains.

Let $S'$ be the new depth. Test any $(x,y_z)$ with $x\le x_z$. For each contributing row,
$$
                  X\le x\le x_z,\qquad p_y\le y_z\le Y .
$$
Hence $z\in C_p$ for that row and $b_{v_p}\le b_z$. If any rows contribute, take the witness $v=v_p$ of largest abscissa among them. Then $x_v\le x$, $y_v\ge y_z$ and $x_v$ is at least the original abscissa of every contributing source. Every original box being counted covers $(x_v,y_z)=v\wedge z$. It follows that
$$
                 S'(x,y_z)\le S(v\wedge z)\le2b_z .
$$
Averaging the independent maxima gives $E'\le M$. This proves the quantitative statement, and hence (2). $\square$

## 3. The scheduling formulation

**Theorem 2.** Equivalently, for each permutation $y_1,\ldots,y_n$ and $1\le h\le n$, there should exist numbers
$$
           q_{tj}\ge0,\quad q_{tj}=0\ (t<j),\qquad
                   \sum_{t\ge j}q_{tj}=1
$$
such that for every prefix $T$ and threshold $a$ fewer than $h$ indices $i\le T$ with $y_i\ge a$ satisfy
$$
             \sum_{\substack{i\le t\le T\\ a\le y_j\le y_i}}q_{tj}
                           < c h/\log(4n/h) .                       \tag{4}
$$
The constant $c>0$ is absolute. There is no bound on the row sums. Neither the release time nor the amounts are required to be online.

First, the coupling estimate in (2) implies [Hypothesis A of Note 1477](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#english). Write $z_i=(n+1-i,y_i)$. For each ordered pair in its doubly stochastic matrix, put its mass on the column supplying the smaller ordinate, at the later time of the two indices. Each column supplies at most two units. Divide by two and fill deficits at the original times. This gives (4) with half the constant.

Conversely take uniform targets on a permutation in this convention. Put $h=\lfloor n\alpha/2\rfloor$ if $n\alpha\ge 2$. The table in (4), divided by $n$, moves each target's probability horizontally to its left. Its integral against $S$ is at most $E$. At each original source, boxes missed at the threshold in (4) have total target probability at most $h/n\le\alpha/2$. Indeed an arbitrary source is a time cutoff and a lower ordinate. Thus at least $\alpha/2$ of the total pair weight gets probability at least $ch/(n\log(4n/h))$. Since $h/n\ge\alpha/4$ we obtain the bound for $E$. For $n\alpha<2$ use $E\ge\sum_z\nu_z S(z)\ge\alpha/n$.

For general targets approximate their positive probabilities by rational probabilities, keeping each ratio $w_{pu}/(\mu_p\nu_u)$ fixed. Split into equal copies and refine both coordinate orders to permutations, retaining the original order of distinct values. Place each source before all target copies tied with it on either axis. A horizontal probe in the refined order can be collapsed to an original probe. In fact a probe of positive depth may be moved to the greatest abscissa of a contributing source. The collapse preserves every covered box. Thus the refined quantity $E$ is at most the quantity on the rational list. Pass to the limit, using continuity of the maximum of finitely many linear depth functions at each target and of the weights. This proves Theorem 2. $\square$

The scheduling bound is an equivalent open estimate. If established, it gives the one-coordinate entropy inequality and the corresponding logarithmic improvement for planar weak nets by Note 1477. This reduction by itself makes no change to the unrestricted weak-net bounds.
