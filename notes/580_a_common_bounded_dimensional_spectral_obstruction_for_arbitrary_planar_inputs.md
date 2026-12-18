# 580　任意实坐标上的平面弱网反例都要求共同常数维谱障碍

2026-12-18 · [English proof](#english) · [横距分位数](579_spectral_multiplicity_at_a_horizontal_quantile_and_growth_at_the_same_scale.md#main) · [原来的横距比条件](574_late_errors_are_carried_by_a_bounded_dimensional_space_of_small_positive_singular_values.md#main) · [一般反例的行表](431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md#setup)

<a id="main"></a>

## 1　不限制两坐标的位数或间距

令 $f_2(R)$ 表示平面上关于所有凸集的最坏最小弱 $1/R$ 网大小。固定 $0<a<1/2,\ \beta>0$。假设沿一列 $R\to\infty$ 有
$$
                            f_2(R)>R^{1+a+\beta}.
$$
使用等权表，允许标号重合。对一般有限支撑权重的反设也可先减小 $\beta$，以误差小于 $1/(2R)$ 的总变差逼近、复制标号并用 $2R$。

**定理 1。** 有固定 $c>0,K<\infty$，可取 $R^c\le r\le R^{1+o(1)}$，$B=r^{a+c}$，一批 $U$ 中的真实标号，$|U|\le r^{O(1)}$，以及实数 $Q\ge8$。在 $U$ 上有一个固定的三点线性内插矩阵 $M$，来自全部目标行之前的行，规模至多 $r$ 的固定次幂。矩阵由满足 [573 式 (1)](573_only_constantly_many_small_singular_directions_under_row_spread.md#main) 的早期行表的全部三点式及至多 $K$ 条补充三点式构成，早期行长至少 $B$。令
$$
        \epsilon=Q^{-C(1+\log\log(4|U|))},\qquad
        V=\text{对应于 }(0,Q^{-B}]\text{ 的右奇异子空间}.
$$
这里 $C$ 固定。则有以下同时成立的结论。

* 奇异值不超过 $\epsilon/\sqrt{|U|}$ 的总重数至多 $K$，含零。$1\le\dim V\le K$。每个非零 $v\in V$，绝对值至多 $\epsilon\|v\|_\infty$ 的标号比例为 $O(r^{-c})$。
* 有一列相邻分开至少两倍的正误差区间，每区间有标号互不相交的三元匹配，总匹配数至少 $|U|B$，故至少有 $B$ 个区间。对全部所用的有符号三点泛函 $L_P$，有 $L_P\in\operatorname{rowspan}M$。令 $Y$ 为 $U$ 上的真实高度，**只投影一次**得到 $v_*=\Pi_VY$，则
$$
          \boxed{\displaystyle
          \left|\frac{L_P(v_*)}{L_P(Y)}-1\right|\le Q^{-B},
               \qquad
          \min_{z^\top M=L_P}\|z\|_1\ge Q^B .}                    \tag{1}
$$
真实与投影后的绝对误差共用上述区间。

$Q$ 由一组行内横距的分位数确定，分位比例随规模递减，允许任意大。原来 574 的多项式横距比条件已去掉。这里的分散门槛随 $Q$ 变化，例外比例是一个固定负幂。574 在有横距比条件下仍有更具体的例外数。

<a id="setup"></a>

## 2　先让行的密度扩张和宽度条件同时成立

取 $\eta>0$ 充分小使 $a_0=a+\eta$ 满足 $a_0+\eta<1/2$、$4\eta<\beta$。如 [431 第 2 节](431_weak_nets_with_one_free_coordinate_at_the_five_quarters_exponent.md#setup)，按 [427 第 2 节](427_planar_weak_nets_with_one_free_coordinate_via_line_blocks.md#inverse) 用 378、354 选表，指数用 $a_0$。这段提取不要求短表示。得到 $N=rm$ 个标号、$J=rD$ 行，$L=\log(2R)$，以及
$$
        R^{c_0}\le r\le R^{1+o(1)},\qquad
        m\ge L^{20} r^{a_0},\qquad D/T\ge r^{a_0}R^{\eta/4}.
$$
各量至多 $r^{O(1)}$，$T\ge1$。行满足 579 第 2、3 节全部条件，密度指数 $p=1+a_0,G=p^2/a_0$。横坐标在 $[0,1]$，经过共同正仿射变换，纵向可共同反射，这些操作不影响三点内插系数和绝对误差。

取 $\lambda=r^{-\sigma}$，$\sigma>0$ 固定，最后选得足够小。用 579 引理 2 得到 $s=\lceil\lambda m\rceil$、公共宽度 $w$ 及至少 $\lambda^{C_0}J$ 条原行。取
$$
        p_1=(1+p)/2,\qquad G_1=G+2C_0 .
$$
在这些行中选标号子集、删行、剪成统一正长度，使
$$
                 (J_1/J)(N_1/N)^{-p_1}(m_1/m)^{G_1}
$$
最大。其中 $N_1,J_1,m_1$ 为新标号数、行数、行长。目标至少为 $\lambda^{C_0}$，至多为 $(N_1/N)^{p-p_1}(m_1/m)^{G_1-G}$，由原表密度界即得。于是
$$
  m_1/m\ge\sqrt\lambda,\qquad N_1/N\ge\lambda^{C_0/(p-p_1)},
       \qquad J_1/J\ge\lambda^{C_3},\quad C_3=C_0p/(p-p_1).       \tag{2}
$$
新表自身有指数 $p_1,G_1$ 的密度界，理由为再剪到任意被测子集中的统一门槛并比较目标。**事先多给 $2C_0$ 的行长指数**保证删短后仍有 $s/m_1=O(\sqrt\lambda)$。

记 $r_1=N_1/m_1,\ D_1=J_1/r_1,\ T_1=Tm/m_1$。新表满足 373 式 (1)，因为已有 $t$ 次新表历史就有至少这么多原表历史，且 $T_1m_1=Tm$。还有
$$
               \frac{D_1}{T_1}
        =\frac DT\frac{J_1}J\frac N{N_1}(m_1/m)^2
        \ \ge\ \frac DT\lambda^{C_3+1}.                          \tag{3}
$$
以下固定 $\sigma$ 使 $\sigma(C_3+2)<\eta/4$。再取 $0<c<\min(c_0,\sigma/3,\eta/4)$。则 $m_1/2\ge B$ 且
$$
              \frac{D_1}{T_1 L^7}\gg B,\qquad
              \frac{D\lambda^{C_3+2}}{T L^2}\gg B.                \tag{4}
$$
这里两式的比值均趋于无穷。

<a id="prefix"></a>

## 3　固定一个早期矩阵

在新表上按 [574 第 2 节](574_late_errors_are_carried_by_a_bounded_dimensional_space_of_small_positive_singular_values.md#prefix) 再选一次。保留最后 $\lceil\xi J_1\rceil$ 行备用，在前缀上改用固定 $1<p_2<p_1,\ G_2>G_1$ 最大化同类目标，分母取新表参数。原样保留前缀得至少 $1-2\xi$。照 (2) 比较，有一张指数 $p_2,G_2$ 的早期表，标号集 $U$ 的大小至少 $(1-O(\xi))N_1$，行长 $d\ge m_1/2$。后缀中在 $U$ 上不足 $m_1/2$ 项者至多 $J_1 2^{G_1}O(\xi)^{p_1}$，取 $\xi$ 充分小可保住 $\xi J_1/2$ 条后缀行。

令 $Q=8/w$。每条早期行中，任意 $2s$ 项仍跨至少 $w$。用 [579 引理 1](579_spectral_multiplicity_at_a_horizontal_quantile_and_growth_at_the_same_scale.md#main)，取 $\rho=2s/d=O(\sqrt\lambda)$。早期矩阵核维数至多 $K$，且其后添行仍有定理的谱重数和小值比例界，因为 $\sqrt\lambda=O(r^{-c})$。

按时间扫描上述保住的后缀行在 $U$ 内的全部三点式，仅加入不在当前行空间中的式子。至多增加 $K$ 式，故存在连续至少 $\gamma J_1$ 条保住行的区段没有增加式子，$\gamma>0$ 固定。冻结该段开始前的矩阵为 $M$，用 $\tau$ 表示第 2 节新表的前缀末行和已加入式的来源行的最大高度参数。于是
$$
          \|MY\|_\infty\le\tau/50,\qquad
          L_P\in\operatorname{rowspan}M
$$
对这段内 $U$ 上的所有三点都成立。

<a id="late"></a>

## 4　用未剪的原行支付传播损失

取 $P_0=\max(2,1/(160w))$。从 $\tau$ 起按 $P_0$ 倍分档。由 [579 引理 3](579_spectral_multiplicity_at_a_horizontal_quantile_and_growth_at_the_same_scale.md#growth)，每档至多 $O(rTL^2/\lambda^2)$ 个入选行号。这里使用原来的 $m,N,T$，因为每个行号在**剪短前**都有那批集中的 $s$ 项。即使它们已经不在 $U$，该高度档也不可能多装行号。

这段的前半已占至少
$$
        \Omega\left(\frac{J_1\lambda^2}{rTL^2}\right)
                    =\Omega\left(\frac{D\lambda^{C_3+2}}{TL^2}\right)
$$
个不同档。由 (4) 和 $P_0\ge Q^{1/12}$，后半所有行高度参数至少为 $\tau_*=Q^{5B}\tau$。

对第 2 节的新表使用 [373 定理 1 和式 (4)](373_multiple_matchings_at_separated_scales_of_affine_error.md#triples)，取 $U$、此段后半行及估计预算 $\tau_*$。这些行在新表中占固定正比例，在 $U$ 中各有至少 $m_1/2$ 项。由 (3)–(4)，总匹配数至少 $N_1 B$，每个所用真实绝对误差大于 $\tau_*/16$。

把 $Y$ 正交分成精确核分量、$v_*$ 和剩余分量 $z$。有
$$
              \|z\|_\infty\le Q^B\|MY\|_2\le Q^B r^{O(1)}\tau.
$$
用 $Y-z$ 作共同估计即可，因所有目标消去精确核分量，它在这些目标上等同于 $v_*$。三点式的一范数等于二，故所得相对误差至多 $Q^{-B}$，特别 $v_*\ne0$。任意系数表示由 $\|MY\|_\infty\le\tau/50$ 给出 (1) 的放大下界。最后 $Q^{-B}\le\epsilon/\sqrt{|U|}$，由第 3 节得到全部维数和分散结论。$\square$

**尚缺的排除定理。** 已知任意实坐标大反例都能选出一张早期矩阵，由极少数分散的正奇异方向共同承载大量后期误差。仍可能有这样的方向。只对精确核证明刚性，或只排除具有多项式横距比的输入，都未排除这里的必要条件。

<a id="english"></a>

## English proof

Let $f_2(R)$ be the planar worst-case minimum weak $1/R$-net size for convex sets. Fix $0<a<1/2$ and $\beta>0$. Suppose $f_2(R)>R^{1+a+\beta}$ along a sequence tending to infinity. Use equal weights with repeated labels allowed. For finitely supported measures one may first reduce $\beta$, approximate to total variation below $1/(2R)$, replicate labels and use $2R$.

**Theorem.** There are constants $c>0,K<\infty$, parameters $R^c\le r\le R^{1+o(1)}$, $B=r^{a+c}$, a set $U$ of at most $r^{O(1)}$ sampled labels and a real $Q\ge8$. On $U$ one fixed polynomial-size interpolation matrix $M$ consists of all triples of an early table of row length at least $B$ satisfying the spread condition of Note 573, plus at most $K$ further triples. All precede the targets. Set $\epsilon=Q^{-C(1+\log\log(4|U|))}$ for fixed $C$, and let $V$ be the right singular subspace for $(0,Q^{-B}]$.

At most $K$ singular values are at most $\epsilon/\sqrt{|U|}$, counting zeros on the column side. We have $1\le\dim V\le K$. Each nonzero $v\in V$ has at most an $O(r^{-c})$ fraction of entries of absolute value at most $\epsilon\|v\|_\infty$. There are positive error intervals successively separated by factors of at least two with matchings of triples disjoint within each interval and of total size at least $|U|B$. In particular there are at least $B$ intervals. Every signed target $L_P$ belongs to the row space of $M$. For the true heights $Y$ on $U$, the single projection $v_*=\Pi_VY$ satisfies
$$
               |L_P(v_*)/L_P(Y)-1|\le Q^{-B},\qquad
               \min_{z^\top M=L_P}\|z\|_1\ge Q^B .
$$
The intervals work simultaneously for the true and projected absolute errors. Neither coordinate needs a bit bound or a spacing hypothesis. The entry threshold depends on the potentially unbounded $Q$.

**Proof.** Choose $\eta>0$ with $a_0=a+\eta$, $a_0+\eta<1/2$ and $4\eta<\beta$. Use only the selections from Notes 378 and 354 as in Sections 2 of Notes 427 and 431, with exponent $a_0$. We have $L=\log(2R)$, $N=rm$ labels, $J=rD$ rows, $R^{c_0}\le r\le R^{1+o(1)}$, $m\ge L^{20}r^{a_0}$ and $D/T\ge r^{a_0}R^{\eta/4}$. All sizes are polynomial in $r$. The hypotheses of Note 579 hold with $p=1+a_0,G=p^2/a_0$. The common horizontal affine change and vertical reflection preserve interpolation coefficients and absolute errors.

Put $\lambda=r^{-\sigma}$ for sufficiently small fixed $\sigma>0$. Note 579 gives $s=\lceil\lambda m\rceil$ and at least $\lambda^{C_0}J$ original rows with the same width $w$. Set $p_1=(1+p)/2$ and $G_1=G+2C_0$. On this family maximize
$$
                   (J_1/J)(N_1/N)^{-p_1}(m_1/m)^{G_1}
$$
over label subsets, subsets of rows and uniform positive trimmed lengths. The value is at least $\lambda^{C_0}$ and at most $(N_1/N)^{p-p_1}(m_1/m)^{G_1-G}$ by original spread. Hence
$$
         m_1/m\ge\sqrt\lambda,\qquad N_1/N\ge\lambda^{C_0/(p-p_1)},
        \qquad J_1/J\ge\lambda^{C_3},\quad C_3=C_0p/(p-p_1).
$$
Trimming again within a tested subset gives spread with exponents $p_1,G_1$. The deliberate increase in $G_1$ keeps $s/m_1=O(\sqrt\lambda)$. With $r_1=N_1/m_1$, $D_1=J_1/r_1$ and $T_1=Tm/m_1$, Note 373, equation (1), persists since all new histories count in the original table and $T_1m_1=Tm$. Also
$$
                 D_1/T_1=(D/T)(J_1/J)(N/N_1)(m_1/m)^2
                     \ge(D/T)\lambda^{C_3+1}.
$$
Take $\sigma(C_3+2)<\eta/4$ and $0<c<\min(c_0,\sigma/3,\eta/4)$. Then $m_1/2\ge B$, and both $D_1/(T_1 L^7)$ and $D\lambda^{C_3+2}/(TL^2)$ exceed $B$ by factors tending to infinity.

On this new table reserve the last $\lceil\xi J_1\rceil$ rows for small fixed $\xi>0$. As in Note 574 maximize the analogous objective on the prefix, normalized by the whole new table, with fixed $1<p_2<p_1,G_2>G_1$. The untrimmed prefix gives at least $1-2\xi$. Comparing as above yields early rows of length $d\ge m_1/2$ on $|U|\ge(1-O(\xi))N_1$ labels with spread exponents $p_2,G_2$. At most $J_1 2^{G_1} O(\xi)^{p_1}$ suffix rows have fewer than $m_1/2$ labels in $U$, leaving at least $\xi J_1/2$ rows.

Put $Q=8/w$. Every $2s$ entries on any early row still span at least $w$. Apply Note 579 with $\rho=2s/d=O(\sqrt\lambda)=O(r^{-c})$. The early nullity is at most $K$, and the small-value and multiplicity bounds persist after adding equations. Scan the retained suffix rows on $U$ and append only independent triples. At most $K$ additions occur. There is a gap of at least $\gamma J_1$ retained rows with no additions, for fixed $\gamma>0$. Freeze the matrix just before it. Let $\tau$ be the maximum height parameter of the prefix and the source rows of added equations. Then $\|MY\|_\infty\le\tau/50$ and all gap targets on $U$ are in the row space.

Starting at $\tau$, use bins of ratio $P_0=\max(2,1/(160w))$. Each holds $O(rTL^2/\lambda^2)$ selected indices by Note 579, using the **original** rows even if none of the $s$ clustered labels survived. The first half of the gap therefore spans at least $\Omega(D\lambda^{C_3+2}/(TL^2))$ bins. Since $P_0\ge Q^{1/12}$, all later rows in the second half have height parameter at least $\tau_*=Q^{5B}\tau$.

Apply Note 373 and its equation (4) to the new table of length $m_1$, these second-half rows, $U$ and estimation budget $\tau_*$. They form a constant fraction and retain at least half their entries. We obtain total matching size at least $N_1B$ and true absolute errors greater than $\tau_*/16$. Decompose $Y$ into its exact kernel component, $v_*$ and the remaining component $z$. We have $\|z\|_\infty\le Q^B\|MY\|_2\le Q^B r^{O(1)}\tau$. Use $Y-z$ as a common estimate. All targets annihilate the kernel and have coefficient one-norm two, giving the relative error and $v_*\ne0$. The representation bound follows from $\|MY\|_\infty\le\tau/50$. Finally $Q^{-B}\le\epsilon/\sqrt{|U|}$, so the dimension and small-entry estimates apply. $\square$

The existence of such very small positive directions has not been excluded. This is a necessary condition for large weak nets and leaves the general upper exponent open.
