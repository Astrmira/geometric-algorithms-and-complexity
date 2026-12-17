# 477　用固定点和二次不等式恢复真实弦，无需输入原斜率

2026-12-18 · [English proof](#english) · [稀疏线性约束](476_sparsifying_the_local_constraints_without_losing_uniform_stability.md#main) · [横距表](474_disjoint_balanced_quadruples_with_a_short_local_width_list.md#ranks)

<a id="main"></a>

## 1　从线性估计到实际坐标

采用 476，$0\le x_u\le1$。在同一块、宽度、颜色表中，假设每个余组的割线斜率距其行方向 $s_i$ 至多 $10H$。$H\ge0$ 可按表选。

**定理 1。** 每表只用 $m^{o(1)}$ 个本块真实点作输入，还可给出 $n m^{o(1)}$ 位离散数据，$n$ 是本表剩余标号数的两倍。由这些数据组成的实优化问题有以下性质。

* 使用 $n m^{o(1)}$ 个变量和同量级个次数至多二的约束。把输入点坐标也看作变量时，次数仍至多二。整数系数只用 $O(\log m)$ 位，目标是最小化一个非负变量。最小值达到。
* 在**任意**最优解中，从任意余组两侧各取一点连线，得到 $g$。若余组来自行 $i$，对原行上任一标号 $u$ 有
$$
         |g'-s_i|\le m^{o(1)}H,\qquad
         |g(x_u)-y_u|\le m^{o(1)}H .                               \tag{1}
$$
这里第二式要求整条原行也满足割线条件，横坐标也在单位区间。给定余组的端点身份就能读取答案。单个查询只需两个标号下标。读出用的组可以没被列入二次约束。

$H$、$s_i$ 和 475 的估计系数均无需提供。$H=0$ 时在这些方向上得到精确恢复。这里没有给出多项式时间实优化算法。

<a id="program"></a>

## 2　只输入粗略横距

使用 476 重选后的固定标号，称为锚点。再添两个原块标号，提供 $d$。为此在 474 选分隔位置时，一律取左段的最后一个横坐标，仍满足 [474 式 (1)](474_disjoint_balanced_quadruples_with_a_short_local_width_list.md#main)。若这两个标号不在本表内，仅使用它们的坐标差。

对本表标号建图，在每个余组内连齐各对，取一份生成森林。未知坐标记为 $(\tilde x_u,\tilde y_u)$，要求 $0\le\tilde x_u\le1$，锚点固定在真实位置。对每条有向森林边 $uv$，给出整数
$$
             k_{uv}=\left\lfloor m^4(x_v-x_u)/d\right\rfloor .
$$
要求 $m^4(\tilde x_v-\tilde x_u)$ 位于 $[k_{uv}d,(k_{uv}+1)d]$。因为原边长至多 $2d$，每条只用 $O(\log m)$ 位。令 $X_u=\tilde x_u-x_u$，$Y_u=\tilde y_u-y_u$。沿森林路相加，**每个余组**内任两项满足
$$
              |X_u-X_v|\le n d/m^4\le \delta d,\qquad
                            \delta=m^{-2}.                         \tag{2}
$$

对 476 抽到的每个四元组 $G$，引入各自的两个变量 $a_G,b_G$。引入公共变量 $\eta\ge0$，最小化 $\eta$，要求
$$
       |\tilde y_u-a_G\tilde x_u-b_G|\le\eta d
                         \qquad (u\in G).                           \tag{3}
$$
这些约束只给出标号及组的身份。原坐标、$a_G=s_i$ 及适当平移量使 $\eta=20H$ 可行，因为组内横向跨度至多 $2d$。

<a id="absorb"></a>

## 3　用同一组内的两个端点控制非线性余项

考虑任意满足 $\eta\le20H$ 的可行解，写
$$
  f_i(u)=Y_u-s_i X_u,\qquad
  Z=\max_{(i,u)\ {\rm 在余组内}} |f_i(u)|/d .
$$
对被抽到的 $G$，原位置与新位置分别贴近斜率为 $s_i,a_G$ 的直线。两式相减，存在常数 $c_G$ 使
$$
          |f_i(u)-(a_G-s_i)\tilde x_u-c_G|\le40Hd .
$$
两侧各取一点。由 (2) 它们的新间距至少 $d/3$，从而
$$
              |a_G-s_i|\le 6Z+240H.
$$
在这组上把 $\tilde x_u$ 换为 $x_u$，将一个固定项的横移并入常数项。由 (2) 余下误差至多 $[40H+\delta(6Z+240H)]d$。所以 475 式 (1) 在抽到的全部组上以 $\epsilon=C(H+\delta Z)$ 成立，其中 $C$ 为绝对常数。

现在使用 476。锚点处的 $X,Y$ 都为零，故有与可行解无关的 $A=m^{o(1)}$ 使
$$
                    Z\le A(H+\delta Z),\qquad Z\le2AH .             \tag{4}
$$
第二步对充分大 $m$ 用 $A\delta\le1/2$。这也说明 $\eta\le20H$ 的可行集有界。事实上横坐标有界，各标号在某个余组中，由 (4) 其纵坐标也有界。所用的 $a_G$ 由上式控制，截距由 (3) 控制。该集非空且闭，故存在最优解。

在任意余组取相对的两个端点，有
$$
  |(\tilde y_v-\tilde y_u)-s_i(\tilde x_v-\tilde x_u)|
          \le (20H+2Z)d.
$$
利用新间距至少 $d/3$ 得 (1) 的斜率界。从一个端点外推，原位置与新位置的减斜率高度之差至多 $Zd$，且 $d\le1$。再用整行割线界即得 (1) 第二式。$\square$

输入的离散部分只含锚点及分隔标号下标、森林边及其整数、所抽四元组和变量编号。整个可查询组表无需写入优化问题。每组可查询的保证由原表的证明给出。

<a id="english"></a>

## English proof

**Theorem.** In a block-width-color table of [476](476_sparsifying_the_local_constraints_without_losing_uniform_stability.md#main) suppose $0\le x_u\le1$ and the secants in each surviving quadruple have slopes within $10H$ of their row direction $s_i$. Use $m^{o(1)}$ original points of the block and $n m^{o(1)}$ bits, with $n$ twice the surviving label count. One can specify an optimization with $n m^{o(1)}$ variables and constraints of degree at most two even counting input coordinates, with integer coefficients of $O(\log m)$ bits. The minimum is attained. In every optimum any chord across the gap of any surviving quadruple satisfies (1), with the value estimate assuming the same secant condition and horizontal bounds on the full original row. Only two indices are required to read a chord, even one outside the constraints. The input omits $s_i,H$ and all coefficients of the linear estimates. There is no polynomial running time assertion.

**Proof.** Pin the labels chosen in 476. For separators in 474 use the last abscissa of the part to the left. Two more original labels thus give the width $d$ by subtraction. Within each surviving quadruple join all pairs and take a spanning forest of the resulting graph. Require new abscissae in $[0,1]$, pins unchanged and on each oriented forest edge impose
$$
                k_{uv}d\le m^4(\tilde x_v-\tilde x_u)\le(k_{uv}+1)d
$$
with $k_{uv}$ from §2. Each integer takes $O(\log m)$ bits by the edge length bound. Writing $(X_u,Y_u)$ for the change of coordinates, summing along paths gives (2) for all pairs in each surviving quadruple. For each quadruple sampled in 476 use its own slope and intercept in (3), minimizing a common $\eta\ge0$. The true coordinates work with $\eta=20H$ by the span bound. The description needs only indices, the forest integers and the sampled quadruples.

For any feasible solution with $\eta\le20H$, set $f_i(u)=Y_u-s_i X_u$ and $Z=\max |f_i(u)|/d$ over all surviving incidences. Subtract the original affine estimate from (3). Within a sampled group $G$, $f_i$ differs from $(a_G-s_i)\tilde x+c_G$ by at most $40Hd$. Two opposing members still have separation at least $d/3$, so $|a_G-s_i|\le6Z+240H$. Replacing the new abscissae by the original ones and absorbing a common translation in the intercept costs at most $\delta(6Z+240H)d$ more. The bounded interpolation coefficients now give the hypotheses of 476 on all tested groups with $\epsilon=C(H+\delta Z)$ for an absolute $C$. At the pins the vectors vanish. Thus (4) follows, since $A\delta=o(1)$.

The feasible sublevel $\eta\le20H$ is closed and bounded. Indeed every label is in a surviving quadruple, so the projection bound controls its ordinate, and (3) and the slope bound control all fitted lines. The sublevel is nonempty, giving attainment. Across any surviving group the difference of new reduced heights in direction $s_i$ is at most $(20H+2Z)d$. The gap bound gives the slope estimate in (1). Extrapolate from one endpoint using $|f_i(u)|\le Zd$, $d\le1$ and the original full-row secant bound. This proves (1). $\square$
