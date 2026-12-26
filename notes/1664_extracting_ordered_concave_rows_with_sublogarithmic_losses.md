# 1664　提取有序严格凹行，只损失对数的任意小次幂

2026-12-26 UTC · 手册第 2 问 · [方向与四边形](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#main) · [秩分块](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) · [有序行条件](951_a_common_horizontal_scale_for_many_late_determinants.md#main) · [English proof](#english)

<a id="main"></a>
## 1　输入与结论

设 $m\to\infty$，$L=\log(2m)$，$u=m L^{o(1)},\ W=m^3 L^{o(1)}$。在至多 $m^2 k$ 个一般位置、横坐标互异的平面标号中取测试，每个 $T_i$ 含恰好 $t$ 项，$\beta k\le t\le k$，其中 $\beta>0$ 固定，$k\ge u$。各凸包 $Q_i$ 包含基线 $b_i(x)=s_ix+b_i$ 横跨 $[0,1]$ 的部分，$T_i$ 在基线上方、$0<x_p\le1/2$。设每个 $Q_i$ 内的每个闭三角形含少于 $\eta k/u$ 个输入标号。令
$$
 h_i(p)=y_p-b_i(x_p),\qquad z_{ip}=(x_p,y_p-h_i(p)/2),\qquad
 C_{ip}=[s_i-1000h_i(p)/x_p,\ s_i+1000h_i(p)/x_p].
$$
假设有 [1663 式 (2)](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#main) 的非负权，$W/2\le\sum\lambda_i\le W$。

**定理。** 对充分小的常数 $\eta>0$，可以取 $N=m^3 L^{o(1)}$ 个点、$J=m^3 L^{o(1)}$ 行，每行恰好 $d=mL^{o(1)}$ 个点，满足以下条件。

* 公共横向仿射变换后 $x\in[0,1]$。每行严格凹。各行按正数 $H_i$ 非降排列，在半宽 $H_i/100$ 的仿射带内，割线斜率与带方向相差至多 $10H_i$。共点行的这些方向区间不交。
* 任意正整数 $a$ 及仿射带 $|y-g(x)|\le v$，$v\ge0$，本行落在带内、此前有至少 $a$ 次高度 $\ge16v$ 的出现的标号数为
  $$
                 O(uL/a+L),\qquad a\ge C_1 L\text{ 时可用 }O(u/a+L). \tag{1}
  $$

## 2　先同时抽行、抽点

以概率 $c\lambda_i$ 独立抽测试，以概率 $\pi=u/k$ 独立抽各标号，两次抽样独立，$c>0$ 是小常数。由方向负载，每个 $\lambda_i\le1$。记 $V_i$ 为 $T_i$ 中的入样标号，不论该行是否入样。初始旗数的期望为 $\pi t c\sum_i\lambda_i\ge\beta cWu/2$。

对同一入样点，若两入样行的方向区间相交，删去冲突双方。相交的两个有界闭区间中至少一个含另一个的端点。每个端点的总权至多一，故被删旗数期望至多 $4c^2W\pi t$。

每行取 $V_i$ 与基线两端的凸包，只留上链的顶点。若某点 $p$ 入样且并非顶点，它在其余入样点与基线两端的凸包内。后一个事件与 $p$ 的抽样独立，且把 $p$ 的抽样恢复只会扩大该凸包。因此非顶点数的期望至多
$$
 \pi\,\mathbb E\big|T_i\cap
       \operatorname{conv}(V_i\cup\{\text{两端}\})\big|
      \le \pi\,(\pi t+1)\eta k/u.                                  \tag{2}
$$
末步按顶点三角剖分；没有入样点时基线上没有测试点。合计只损失 $O(cW u\eta)$。先前冲突删除与这一步均按原样本计算，再取交集。上链严格凹，其任意两点的割线在 $[0,1]$ 两端均不低于基线，故在 $p$ 处斜率离 $s_i$ 至多 $h_i(p)/x_p$。这用到 $x_p\le1/2$。

## 3　只对入样端点和第三个入样点计数

固定正权测试 $i$。对 $p,r\in T_i$，令 $A_{pr}$ 为两点到本行基线的两条竖段的凸包，允许 $p=r$。记
$$
              M_A(q)=\sum_{j:q\in T_j}\lambda_j
                                    {\bf1}_{z_{jq}\in A}.
$$
则 $\sum_{q\in T_i} M_A(q)\le2t$。考虑整数 $1\le a\le\lceil 3W\rceil$。

* 给定两端点入样后，$T_i$ 中满足 $M_A(q)\ge a/4$ 的点至多 $8t/a$ 个。除去已固定的两点，入样数期望至多 $8u/a$。故以至少 $1-m^{-30}$ 的概率入样数至多 $C(u/a+L)$。
* 若 $M_A(q)<a/4$，则覆盖 $A$ 的这些平移中来自入样行的数目期望至多 $ca/4$。即使条件化 $i$ 入样，再加一即可。对 $a\ge C_1 L$，达到 $a$ 的概率至多 $m^{-30}$。

这里用独立伯努利和的指数尾界，常数取充分大。第一条只用在入样端点，第二条只用在入样三元组，因而逐个测试条件化其自身入样，失败率至多
$O((1+u)^3(1+W)m^{-30})$。这是先对固定标号组乘其入样概率再求和，不对原输入规模取粗并集。每行入样标号数也以指数小的失败率不超过 $2u$。对入样行求和，另要求总入样行数至多 $3W$、点数至多 $3m^2u$，所有这些事件同时成立的概率趋于一。

取 $c,\eta$ 充分小，期望损失小于初始期望的四分之一。条件于入样行，$|V_i|$ 的二阶矩为 $O(u^2)$，故由柯西不等式及行数的二阶矩，初始旗数二阶矩为 $O(W^2u^2)$。于是所有失败样本对初始期望的贡献是 $o(Wu)$。因此有满足上述事件的样本，在两种删除后仍有 $\Omega(Wu)$ 旗。

## 4　固定一档并恢复历史

对余下的旗用 [1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main)。得到公共 $[X,2X)$，仍有 $m^4L^{-o(1)}$ 旗。每行的 $h_i(p)$ 在本档内最大最小比至多二。这是因为割线在两端不低于基线，比较两个横坐标以及二者到右端的距离即可。再在每行内分成常数个比值至多 $1.005$ 的组，取最大一组，设 $H_i$ 为该组最小值。按 $H_i$ 排序。丢弃行长低于平均数一半的行，其余截成这一半的下整。由于行长上限为 $2u$，所得行长 $d=mL^{o(1)}$，行数及所用点数都是 $m^3L^{o(1)}$。这里所用关联界是 [1662 式 (1)](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main)。

作 $x\mapsto(x-X)/X$。取基线向上平移 $H_i$ 作为带中心，割线方向误差至多 $1.005H_i$。原方向区间变换后半径至少 $500H_i$，故所需方向分离成立。

验证历史时，在给定带内取所计入样点中横向最左和最右的两个（单点允许重合）。每个所计点 $q$ 的每次合格先前出现都有
$$
        16v\le H_j\le h_j(q)\le1.005H_j\le1.005H_i\le1.005h_i(q).
$$
于是 $z_{jq}$ 在上述两端点定义的 $A_{pr}$ 内，理由同 [1663 式 (4)](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#main)。若 $a\ge C_1L$，第三节两条给出 (1)。

对 $a<C_1L$ 用行长上界即得第一项。两种情形都满足 951 的历史条件。$\square$

<a id="english"></a>
# Extracting ordered concave rows with sublogarithmic losses

**Statement.** Write $L=\log(2m)$, $u=mL^{o(1)}$ and $W=m^3L^{o(1)}$. Use at most $m^2k$ labels in general position with distinct abscissae, $k\ge u$. In the [weighted alternative](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#english) let each test have $\beta k\le t\le k$ labels for fixed $\beta>0$, strictly above a baseline of slope $s_i$ in its hull across $[0,1]$, with $0<x_p\le1/2$. Use downward shifts by half the height $h_i(p)$ and intervals centered at $s_i$ of radius $1000h_i(p)/x_p$. Suppose every triangle inside a test hull contains fewer than $\eta k/u$ input labels, for a sufficiently small constant $\eta>0$.

There are $m^3 L^{o(1)}$ sites and $m^3L^{o(1)}$ rows, each of the same length $d=mL^{o(1)}$. In one common affine abscissa coordinate in $[0,1]$ the rows are strictly concave and ordered by nondecreasing positive $H_i$. Each lies within vertical distance $H_i/100$ of a line. The intervals of radius $10H_i$ about its slope contain all row secants and are disjoint at shared sites. In any affine band of half-width $v\ge0$, the number of sites of a row with at least $a$ previous uses at heights at least $16v$ is $O(uL/a+L)$, improved to $O(u/a+L)$ for $a\ge C_1L$.

**Sampling.** Independently sample tests at rates $c\lambda_i$ and labels at rate $\pi=u/k$. The record loads give $\lambda_i\le1$. Write $V_i$ for the sample within $T_i$. The expected initial count is $c\pi t\sum_i\lambda_i\ge\beta cWu/2$. Delete both flags in any interval conflict at a sampled site. Charging an endpoint in the other interval and using the record loads costs at most $4c^2W\pi t$ in expectation.

Also keep only vertices of the upper chain of the hull of $V_i$ and the two baseline endpoints. If a sampled label is a nonvertex it lies in the hull formed without it. The latter event is independent of sampling this label. Restoring its sampling only enlarges that hull. Thus the expected number of nonvertices per test is bounded by $\pi\mathbb E|T_i\cap\operatorname{conv}(V_i\cup\{\text{baseline ends}\})|\le \pi(\pi t+1)\eta k/u$ as in (2), triangulating the sampled hull and using the triangle bound. The total expected loss is $O(cWu\eta)$. Both deletions use the original sample. Every surviving secant is above or on the baseline at both ends of the slab, so its slope at $p$ differs from $s_i$ by at most $h_i(p)/x_p$.

**Uniform history.** For $p,r\in T_i$ let $A=A_{pr}$ be the hull of their vertical segments to the baseline, allowing $p=r$. Let $M_A(q)$ sum the weights of tests $j$ at $q$ with $z_{jq}\in A$. By the quadrilateral bound $\sum_{q\in T_i}M_A(q)\le2t$. For $1\le a\le\lceil3W\rceil$ there are at most $8t/a$ labels with $M_A(q)\ge a/4$. Conditional on sampling the endpoints, the number of these sampled is at most $C(u/a+L)$ except with probability $m^{-30}$ by a Bernoulli tail bound. If $M_A(q)<a/4$, the expected number of contributing sampled tests at $q$ is at most $ca/4$, plus at most one conditional on sampling $i$. For $a\ge C_1L$ the probability of reaching $a$ is at most $m^{-30}$.

Use the first bound only on sampled endpoints, the second only on sampled triples. For fixed $i$ conditional on its selection, multiply by the probabilities of sampling the distinct labels in the tuple before summing. The union costs $O((1+u)^3(1+W)m^{-30})$, independently of $k$. Sum over selected tests in expectation. With probability tending to one these conclusions hold, all sampled rows have size at most $2u$, and the numbers of rows and sites are at most $3W$ and $3m^2u$, respectively. Conditional on the sampled rows each $|V_i|$ has second moment $O(u^2)$. Cauchy–Schwarz and the row count second moment give $O(W^2u^2)$ for the initial flag count second moment. Exceptional outcomes contribute $o(Wu)$ to its expectation. Taking $c,\eta$ sufficiently small gives a good sample retaining $\Omega(Wu)$ flags.

**One scale.** Apply [Note 1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#english) to obtain a common bin $[X,2X)$ retaining at least $m^4L^{-o(1)}$ flags. The height ratio in a row on this bin is at most two by secant comparisons at the two slab endpoints. Keep a largest group in a constant-size partition by factors of $1.005$ and use its minimum for $H_i$. Order by $H_i$, drop rows shorter than half the current average and truncate the rest to that half rounded down. The row cap and incidence bound yield the stated sizes. Under $x\mapsto(x-X)/X$ the baseline shifted up by $H_i$ gives the band. The slope error is at most $1.005H_i$, and the original interval radii become at least $500H_i$.

For the history test use the extreme qualifying labels as endpoints of $A$. At every qualifying label $q$ a counted previous row has $16v\le h_j(q)\le1.005h_i(q)$. Thus its shift belongs to $A$, as in [Note 1663](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#english). For $a\ge C_1L$ the sampling bounds apply. For smaller $a$ use the row cap. This gives all the hypotheses of [Note 951](951_a_common_horizontal_scale_for_many_late_determinants.md#main). $\square$
