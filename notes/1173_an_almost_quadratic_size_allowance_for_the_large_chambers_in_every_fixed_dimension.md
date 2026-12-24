# 1173　大室的单形总数可放宽到任意固定的次二次幂

2026-12-24 UTC · [指定旧面的截面](1159_it_suffices_to_control_sections_that_avoid_all_new_facets.md#main) · [四维大室](1164_pay_extra_filling_cost_only_for_large_cells_whose_vertices_all_lie_on_old_facets.md#zone) · [内外抽样](1170_sampling_both_vertices_and_supports_limits_the_cost_of_each_clipped_simplex.md#main) · [室复杂度平方和，定理 2.1](https://cse.engineering.nyu.edu/tr/tr-cis-2000-08.pdf#page=7) · [English proof](#english)

<a id="main"></a>

## 1　任意固定维数的充分条件

在 1156、1157 的同一轮合并和补抽中，一只简单室有 $v$ 个顶点和 $h_C$ 张面，其中 $g$ 张在旧框上，其他为新面。称 $L$ 为所需截面，如果它进入该室开部且在该室内完全不接触新面。以下 $d\ge4$ 固定。

**定理 1。** 若有常数 $0<\tau,\delta<1$ 和 $A\ge0$，使每个这样指定旧面的简单多胞体都有一份开部不交的单形划分，同时满足
$$
 \begin{aligned}
     \text{所需 } k\text{ 维截面的开穿越数}
         &\le C(2+g)^A h_C^{k-\delta}
                                  && (1\le k\le d-2),\\
     \text{单形总数}&\le C(2+g)^A v^{2-\tau}
                                  &&\text{若所有顶点都在旧面上},
 \end{aligned}                                                     \tag{1}
$$
且其他室的总数有仅依赖 $h_C$ 的一致上界，则该维数的手册第 7 问成立。

第二行甚至可以仅对 $v> s^{1/2}$ 的室使用，$s$ 为本轮的放大率。第一行可以相应地用 $C s^{k-\xi}$ 代替，其中 $\xi>0$ 为固定常数。对其余室仍须检查同一份划分中的全部穿越数。证明沿用 1158 的递推和 1159 的判别，只需处理规模。

<a id="sum"></a>

## 2　任一旧面上的室

写 $\ell=\log s$，$b=s^\beta$，$h=C_d s\ell b^{d+3}$。每个内框有至多 $G=C_db^{d+3}$ 张旧面，连同补抽支撑在内至多有 $h$ 张超平面。用 1157 的一般位置内框。在一张旧面上，余下平面诱导的全部 $(d-1)$ 维室 $D$ 满足
$$
                 \sum_D v_D^2\le C_d h^{d-1}\log^d(2+h).
$$
$d=4$ 用 1164 第 4 节。当 $d-1\ge4$ 时，这直接来自 Aronov 和 Sharir 的[定理 2.1](https://cse.engineering.nyu.edu/tr/tr-cis-2000-08.pdf#page=7)，该文同时指明原结果出自 Aronov、Matoušek 和 Sharir。取完整排列，包括旧框的所有边界，只保留框内室。这里以及下文均放宽对数次数。

如果 $C$ 的每个顶点都在旧面上，则 $v_C$ 至多是相应旧面截出室的顶点数之和。一张旧面内的一个室至多用于一个框内的满维室。先用 Cauchy 不等式再对旧面求和，即有
$$
          \sum_{C\ \text{全部顶点在旧面上}} v_C^2
                \le C_d G^2 h^{d-1}\log^d(2+h).                 \tag{2}
$$

<a id="proof"></a>

## 3　还原到一次收缩

当 $v\le s^{1/2}$，用按旗标的普通单形化。大小 $O_d(v)$，已经同时满足 $O_d(s^{1/2})$ 的穿越界。总量期望由 1157 式 (1) 支付。

其余室若有一个顶点仅用新支撑，按 1157 第 3 节的 $a=d$ 项，只要原标号均完整，就由真实的 $d$ 重公共点支付。有部分标号的由实际边界面到访支付。一般位置使每个顶点至多用于 $2^d$ 个室。故这些室的总费用期望至多
$$
           B_s\left(mp^d+r^{d-1}+\sum_{j=1}^{d-2}\bar X_j\right).
$$
这是因为 $s$ 一旦固定，逐室上界为有限常数。这里没有以 $B_s$ 乘上所有框数。

其余大室由 $v^{2-\tau}\le s^{-\tau/2}v^2$、(2) 和 1156 式 (1) 得到总数期望上界
$$
       C_d(2+G)^{A+2}s^{-\tau/2}h^{d-1}\log^d(2+h)\, b^d F
                          =o(s^{d-1})F .
$$
只要先取 $\beta>0$ 足够小，使
$$
  4d^2\beta<1/2,\qquad
  \beta((d+3)(A+d+1)+d)<\min(\tau/4,\delta/2),
$$
再取 $s$ 充分大，上述估计及 1157 的小室项均成立。此时 (1) 给 $C s^{k-\xi}$ 的统一穿越界，例如可取 $\xi=\min(1/4,\delta/4)$。若直接给出 $s$ 形式的界，无须从 (1) 第一行再推一次。

因此可按 1159 只在未切的截面上用穿越估计，其余到访升到更高编号。1158 的权重从低编号到高编号依次选取，得到严格收缩。内框极限、换测试输入、有限轮归纳及去掉一般位置均沿用 1157–1159。$\square$

<a id="application"></a>

## 4　以顶点数计的一个直接范围

若只考察至多 $v\le s^{1+\kappa}$ 的室，存在只依赖 $d$ 的 $\kappa>0$，使 1170 的同一份划分已满足这里所需的全部穿越界与规模。确实取 1170 的指数常数 $C\ge1$，对大室用 $t=s^\alpha$，先令 $0<\alpha<1/4$ 且 $C\alpha<1/8$，再取 $\kappa<\alpha/4$。于是
$$
 \begin{aligned}
     C v t^C &\le C v^{5/4},\\
     C v t^C &\le C s^{1+\kappa+1/8},\\
     C\log^C(2+t)(1+v/t)&\le C' s^{1-\alpha/2}.
 \end{aligned}
$$
三行分别支付总规模、所有 $k\ge2$ 的穿越及直线穿越。小室仍直接按原有旗标处理。

这去掉了所有顶点数略高于 $s$ 的室。更大的室不能从总数期望小便推得穿越数小，因为测试截面可能集中在少数室内。特别地，式 (1) 是充分条件，尚未在一般维数验证。

<a id="english"></a>

## English proof

Only large chambers whose vertices all lie on old facets require a comparison with the previous total count. On each old facet the sum of squared chamber complexities is at most $O_d(h^{d-1}\log^d(2+h))$, by Note 1164 in dimension three and the hyperplane arrangement sum-of-squares theorem in higher dimensions. Cauchy over the $G$ old facets gives (2). Above the threshold $v>s^{1/2}$ a fixed subquadratic power of $v$ saves $s^{\tau/2}$. Choosing the first sample exponent sufficiently small absorbs every fixed power of $G$ and the logarithms. A chamber with an all-new vertex is paid for by actual intersections or by a rim, as in Note 1157. This proves the conditional result by Notes 1158 and 1159.

For $v\le s^{1+\kappa}$, Note 1170 with $t=s^\alpha$ already works. Its total size pays for every test of dimension at least two, and its line bound saves a fixed power if $\kappa$ is smaller than $\alpha/4$. This is a restricted range of the local problem.
