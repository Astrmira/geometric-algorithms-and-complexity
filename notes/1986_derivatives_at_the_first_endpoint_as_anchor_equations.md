# 1986　只读到方向时，把零端偏导变成锚点方程

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [两个物理坐标](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate) · [纯偏导的匹配](1977_two_coordinate_lines_at_the_second_endpoint_save_three_parameters.md#corner) · [梯度列](1985_recovering_a_scale_by_separated_columns_of_the_gradient_matrix.md#main) · [有序组](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#main) · [有限核验](../experiments/handbook_20261223/logarithmic_differentials_and_ordered_columns.py) · [English proof](#english)

<a id="main"></a>

## 1　沿固定物理方向求导

采用 [1975](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate) 的坐标
$$
            y=L(a)+Bz+p g+q h,\qquad g,h>0,\quad
                   e_1=(1,0)^\top=\alpha p+\beta q .
$$
$a$ 是 $t$ 维投影的齐次列，$m=t+1$。$z$ 有 $e$ 个坐标。$p,q$ 为物理平面的一组基。给出定次测试 $Q(a,Y,B)$，在 $Y=L(a)$ 与 $Y=L(a)+p g+q h$ 两端符号不同。系数记为
$$
                   Q(a,L(a)+p X+q Z,B)=\sum c_{ij}X^i Z^j .
$$
下文常数只依赖测试次数上界。按 [1977](1977_two_coordinate_lines_at_the_second_endpoint_save_three_parameters.md#corner) 检查，若检验给出 $g$ 或 $h$ 就按该篇使用。若只留方向，可以同时要求某个 $1\le n\le\deg Q$ 及某个 $A>0$ 满足
$$
        |c_{ij}|g^i h^j\le A,\qquad
        |c_{ij}|g^i h^j\ge c A\quad(i+j=n) .                        \tag{1}
$$
第一项对全部系数成立。确实取全表最大值为 $A$，1977 式 (3) 的大项在前 $n+1$ 行列各一个。若有大项不在反对角线上，用已经读到的 $h/g$ 与一份纯系数比较即读出长度。因此可以只留整条反对角线的情形。

交换 $g,h$ 及其方向后，假定
$$
        \alpha\ne0,\qquad |\beta|/h\le c_0|\alpha|/g                 \tag{2}
$$
且 $c_0>0$ 充分小。取
$$
     P(a,Y,B)=\frac{\partial_{Y_1}^{\,n-1} Q(a,Y,B)}{(n-1)!},
     \qquad b=A(|\alpha|/g)^{n-1}.
$$
在 $Y=L(a)$ 处记对 $Y$ 的微分为 $N$。则
$$
 \begin{split}
          |P|&\le C b,\qquad
          |Np|\asymp b/g,\quad |Nq|\asymp b/h,\quad
          |Ne_1|\asymp b|\alpha|/g .                                \tag{3}
 \end{split}
$$
确实 $P$ 是 $Q(a,L(a)+s e_1,B)$ 的 $s^{n-1}$ 系数。$Np$ 与 $Nq$ 是先取 $X$ 或 $Z$ 偏导再取该系数，首项分别为
$$
                 n c_{n0}\alpha^{n-1},\qquad c_{n-1,1}\alpha^{n-1}.
$$
其模有 (1) 的双向界，含至少一个 $\beta$ 的项的和由 (2) 及 (1) 控制在相应尺度的 $O(c_0)$ 内。再用 $Ne_1=\alpha Np+\beta Nq$，取 $c_0$ 足够小即得 (3)。这个 $P$ 的定义只用物理坐标和整数阶数，未把 $p,q$ 放入方程系数。

<a id="representatives"></a>

## 2　把梯度比较送到投影代表

给定 [1978 第 2 节](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#select) 的有序组，设预选的 $m$ 个可见线性坐标为 $U_i(a)$。在这一节的工作组和锚组上，每个标号均已选到一份满足 (1) 的测试，(2) 在全组成立。取某个 $I\subseteq[m]$。设
$$
                   1,\quad U_i/g\ (1\le i\le m),\quad
                         U_i/h\ (i\in I)                              \tag{4}
$$
有 [1985](1985_recovering_a_scale_by_separated_columns_of_the_gradient_matrix.md#main) 的强分离次序。工作组均在常数一所在槽位。此处的分离指先后两组间任意两列，组内无条件。设 $\|p\|_\infty g$ 和 $\|q\|_\infty h$ 中同一项在各工作组上一致占优至少两倍。

**命题。** 在通常的投影分割和参数锥的例外以外，可以用有限预选表，在工作组上读出同一个占优行，至固定倍数及有限种共同正单位。新增的参数锥只需增长指数
$$
                            2e+m-|I| .                               \tag{5}
$$
选锚点时还沿用已有 $t$ 维投影分割。比较常数、单位种数及足够的分离倍率均可在选全维分割树的深度之前固定。

**证明。** 先在每个锚组给 (4) 的相邻比记录一个上下限区间，取该组的实际最小和最大值。每个锚组里取共用一个测试 $Q$ 和整数 $n$ 的正比例标号。所取比例可依赖全维树深度，选投影分割门槛时已知其下界。现在只对 $a$ 作检验。要求 $U_i(a)>0$，且存在正数 $g_j,h_j,b_j$ 使 (2)、(3) 和全部区间限制成立，其中 (3) 在 $L(a)$ 处计算，$g,h,b$ 换成这三个变量。使用实际公共参数及实际区间端点作系数。证人为实数，无须来自另一个输入标号。

相应的半代数检验次数有界。每个上述锚组中有正比例的投影满足检验。按 [1976 第 3 节](1976_reading_one_of_two_affine_forms_or_their_quotient.md#common) 所用的投影室和代表，只要目标未在某室达到递归门槛，就有一位预选代表 $a_j$ 满足该室要求的检验。这里对每个已选锚组只用了固定个定复杂度测试。可将投影室门槛常数取到足够小。只枚举 $a_j,Q,n$ 的选择，不枚举证人、实际区间或 $L$。即使 $U_i$ 的选择来自本轮的投影代表，穿越室数的上界也对全部定次测试一致。

写 $L(a)=\sum_i U_i(a)C_i$，使用 $P_j(Y,B)=P(a_j,Y,B)$。在每个选出的代表处，(3) 给 [1985 式 (2)](1985_recovering_a_scale_by_separated_columns_of_the_gradient_matrix.md#main)。由于相邻比落在原有区间中，所有代表与任一工作标号仍满足同样的有序分离。由该篇定理及 [1984 第 4 节](1984_a_finite_list_from_a_small_logarithmic_differential.md#reading)，得到关于工作标号与 (5) 个实参数的有界次多项式读法。单位中再吸收 $\|p\|_\infty$ 或 $\|q\|_\infty$ 即为所求行。

对每一固定份已选代表和方程，用 [1976 第 4 节](1976_reading_one_of_two_affine_forms_or_their_quotient.md#cones) 另选一份锥。其例外子表大小至多 $n_0/s_0$，其中 $n_0$ 是原表大小，$s_0$ 是新的分辨率。此处 $n_0,s_0$ 与偏导阶数无关。锥的总数至多
$$
                         C_* s_0^{2e+m-|I|}\log^{O(1)}(2s_0).
$$
$C_*$ 可依赖此前全部选择的数量。选定一份方程以后，锥中生成元个数、估值倍数和可用单位数量只依赖固定次数和维数。不同的锚点方案仅在局部预选表数目以及 $C_*$ 上累加。若梯度比较的常数事先给定，方程的系数和代表本身均不影响 [1984](1984_a_finite_list_from_a_small_logarithmic_differential.md#main) 的常数。$\square$

当 $e=1$ 时，$|I|\ge3$ 就使 (5) 不超过 $t$。不需要恢复任一曲线上的锚点位置，也没有断言截断后的方程存在公共实根。

---

<a id="english"></a>

## Turning derivatives at the first endpoint into anchor equations

In the coordinates of Note 1975 write $y=L(a)+Bz+p g+q h$ with $g,h>0$ and $e_1=(1,0)^\top=\alpha p+\beta q$. The homogeneous column $a$ comes from a $t$-dimensional projection, $m=t+1$, and $z$ has $e$ coordinates. Let the bounded-degree test $Q(a,Y,B)$ have different signs at $Y=L(a)$ and $Y=L(a)+p g+q h$. Write
$$
                 Q(a,L(a)+p X+q Z,B)=\sum c_{ij}X^i Z^j .
$$
If the test of Note 1977 gives a length, use it. In the remaining direction case we can require
$$
      |c_{ij}|g^i h^j\le A,\qquad |c_{ij}|g^i h^j\ge cA\quad(i+j=n)
$$
for some $n\ge1$, taking $A$ to be the maximum over the whole array. Indeed the large entries occupy the first $n+1$ rows and columns once each. Any large entry off the antidiagonal determines a length using the ratio already read and a pure coefficient.

After interchanging the roles assume $\alpha\ne0$ and $|\beta|/h\le c_0|\alpha|/g$ with small enough $c_0$. Put
$$
         P(a,Y,B)=\partial_{Y_1}^{\,n-1} Q(a,Y,B)/(n-1)!,
         \qquad b=A(|\alpha|/g)^{n-1}.
$$
At $Y=L(a)$ write $N$ for the differential in $Y$. Then
$$
        |P|\le C b,\qquad
        |Np|\asymp b/g,\quad |Nq|\asymp b/h,\quad
        |Ne_1|\asymp b|\alpha|/g .
$$
Extract the coefficient of $s^{n-1}$ along $s e_1$. For $Np,Nq$ first differentiate in $X,Z$ respectively. The terms with no $\beta$ are $n c_{n0}\alpha^{n-1},c_{n-1,1}\alpha^{n-1}$ respectively. All remaining terms together are $O(c_0)$ on the respective scales. Use $Ne_1=\alpha Np+\beta Nq$ and decrease $c_0$ if needed. In particular the formula defining $P$ does not require $p,q$.

**Proposition.** In the ordered groups of Note 1978 suppose each label in the anchor and working groups has a test as above with the same choice of the dominant component of $e_1$. Let $U_i(a)$ be the preselected visible coordinates. For $I\subseteq[m]$ assume
$$
             1,\quad U_i/g\ (1\le i\le m),\qquad U_i/h\ (i\in I)
$$
are strongly separated as in Note 1985. All working groups use the slot of the constant column. Between groups the inequalities hold for every pair of labels. On the working groups suppose the same one of $\|p\|_\infty g,\|q\|_\infty h$ dominates the other by a factor at least two. Outside the projection and cone exceptions a preselected finite list reads that dominant row up to a bounded factor and finitely many common positive units. The additional cones require growth exponent $2e+m-|I|$, using also the existing $t$-dimensional projection partition. The comparison factors, number of units and sufficient separation can be fixed before choosing the full partition tree depth.

**Proof.** On each anchor group record intervals from minimum to maximum for the consecutive ratios in the ordered list. Keep a positive fraction with a common test $Q$ and order $n$. The fraction can depend on the full tree depth. For the projection variable $a$ alone require positivity of the visible coordinates and existence of positive $g_j,h_j,b_j$ satisfying the dominant component comparison, all the derivative bounds above at $L(a)$, and the interval bounds. The actual common parameters and interval endpoints serve as coefficients. The witnesses need not be input coordinates.

These are bounded-complexity semialgebraic tests. A positive fraction of the anchor group passes. As in Note 1976, Section 3, with the projection cell threshold sufficiently small, a preselected representative $a_j$ passes unless a recursive threshold has been reached. This uses only a fixed number of tests per chosen group. Enumerate only $a_j,Q,n$. The crossing bound is uniform even for visible coordinates chosen from the same projection representatives.

Expand $L(a)=\sum_i U_i(a)C_i$ and take $P_j(Y,B)=P(a_j,Y,B)$. The interval conditions preserve the ordered separation of all representatives and every working label. Note 1985 and Section 4 of Note 1984 give the required readings, absorbing the norm of $p$ or $q$ into the common unit. For each fixed choice use a cone family as in Note 1976, Section 4. With resolution $s_0$ and input size $n_0$, each exceptional sublist has size at most $n_0/s_0$ and the total count is at most
$$
                C_* s_0^{2e+m-|I|}\log^{O(1)}(2s_0).
$$
The prefactor may depend on the number of choices made earlier. The number of generators, comparison factor and number of units on a chosen cone have uniform bounds depending only on degrees and dimensions. $\square$

For $e=1$ it suffices to have $|I|\ge3$ to make the exponent at most $t$. We have not assumed that the truncated equations have a common real zero.
