# 1826　常见方向上任意多项式跨度的整数取点，深度装填下界有四次对数紧阶

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [方向压缩](1825_direction_compression_by_entropy_with_holes_and_unrelated_row_clocks.md#main) · [深度下界](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) · [等差列构造](293_four_direction_indices_in_planar_weak_nets.md#main) · [不等距列](681_marking_unequally_spaced_rows_by_two_slope_references.md#main) · [核验](../experiments/handbook_20261223/direction_entropy_and_depth_limit.py) · [English proof](#english)

<a id="main"></a>

## 1　要估计的量

任意维源空间的 $N$ 个不同点有指定平面像。每行在一条直线上，由
$$
              p_0+t v_i,\quad t\in T,\quad
       T\subseteq[-M,M]\cap\mathbb Z,\quad |T|=q\ge4
$$
给出。$q$ 为偶数，$R=2N/q$。起点和 $T$ 都可逐行更换。每个 $v_i$ 有一批同向、标号不交的这样的行覆盖至少 $\delta N$ 个标号。给各行非负权 $\omega_e$，总权 $J>0$。行的平面像标号集记为 $S_e$，保留重数。令
$$
          B=\sup_{z\in\mathbb R^2}\sum_e\omega_e d_{S_e}(z),
                    \qquad \mathcal P=Jq/(2B).
$$
$d$ 为闭半平面深度。由 [1816 式 (2)](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) 的逐行删除，所有行的任意半数子集的像凸包至少需 $\mathcal P$ 个刺点。

采用 [1824 第 1 节](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#main) 的逐点一、二阶导数兼容条件。这里不要求半代数性。具体地，行在其时刻区间上的平面曲线 $(x(t),y(t))$ 为 $C^2$，在各指定标号 $p$ 的速度和加速度分别为 $L_p v_i,Q_p(v_i)$，$L_p$ 线性，$Q_p$ 齐次二次。每行要求 $x'$ 处处非零，图像 $y=g(x)$ 的 $g''$ 处处非零。设各行 $|x'|,|g''|$ 在本行的最大最小比分别至多固定的 $C\ge1$。

**定理。** 设
$$
                 s=1+\frac{\log N}{\delta\log q}.
$$
则有
$$
              \boxed{\quad \mathcal P\ll_C
               R\min\{q,\,s^4\log(2sM)\} .\quad}                   \tag{1}
$$
对固定 $\delta>0$ 和 $a\ge1$，限于 $q\le R^a,\ M\le q^a$，(1) 给出
$$
                O_{C,\delta,a}\left(
                  R\,\frac{(\log R)^4}{(\log\log R)^3}\right).      \tag{2}
$$
取 $\delta=1/2,C=2$，在参数预算 $2N/q\le R$ 的这一模型中，$\mathcal P$ 的最大可能量级恰为 (2)。允许同方向各行有不同缺口，不需一个公共坐标同步前进。

## 2　每行在许多位置都有深的竖向平移

取 $K=\lceil128 C^6\rceil$。只需考虑 $q\ge100K$。以下常数可以依赖 $C$。写一行时刻为 $t_1<\dots<t_q$，置
$$
                 a_0=t_{\lceil q/4\rceil},\qquad
                 b_0=t_{\lfloor3q/4\rfloor}.
$$
将 $[a_0,b_0]$ 分成 $K$ 个等长段。取包含至少 $q/(2K)$ 项的一段，令其标号组为 $G$。取 $G$ 的中间项，使每一项左右在 $G$ 中各有至少 $\lfloor |G|/4\rfloor$ 项。这样的中间项有 $\gg_C q$ 个。

固定其中一个，在时刻 $t$ 处的标号为 $p$，令
$$
             A_p(v)= (L_p v)_x,\qquad
             D_p(v)=\det(L_p v,Q_p(v)),\qquad
             h_p=\left|\frac{D_p(v_i)}{A_p(v_i)}\right|
                                (t-a_0)(b_0-t) .
$$
对跨过 $t$ 的弦 $t_-<t<t_+$，弦点在 $x(t)$ 的竖距绝对值介于
$$
   \frac{1}{2C^3}\left|\frac{D_p(v_i)}{A_p(v_i)}\right|(t-t_-)(t_+-t)
       \quad\text{和}\quad
   \frac{C^3}{2}\left|\frac{D_p(v_i)}{A_p(v_i)}\right|(t-t_-)(t_+-t)
$$
之间。由图像二阶插值公式及 $g''(x(t))=D_p(v_i)/A_p(v_i)^3$ 得到，方向由 $g''$ 的符号确定。

若两端都在 $G$，这个距离至多 $C^3 h_p/K$，因为一个外因子至少是 $(b_0-a_0)/2$，对应内因子至多 $(b_0-a_0)/K$。若从 $a_0$ 左侧和 $b_0$ 右侧各取一项，距离至少是 $h_p/(2C^3)$。因此按上述符号平移竖距
$$
                         2^j\in [h_p/(8C^3),h_p/(4C^3)]
$$
后，所得 $z$ 的深度至少 $\lfloor |G|/4\rfloor\gg_C q$。确实，删去更少的标号，两侧内点和两侧外点仍分别有余，余下两条弦之间的竖段含 $z$。这里需要的是抵抗删除的深度，单个三角形包含平移点还不够。

## 3　全部行共用有限清单

由 [1825 定理 1](1825_direction_compression_by_entropy_with_holes_and_unrelated_row_clocks.md#main)，取 $b=1,\theta_{i1}=1,q_0=q$，有一个实矩阵 $U$，列数 $O(s)$，使
$$
               n_i v_i=U w_i,\qquad
           1\le |n_i|\le8M,\quad \|w_i\|_\infty\le8M
$$
且 $n_i,w_i$ 均为整数数据。固定标号 $p$，先计算
$$
                   \left|\frac{D_p(Uw_i)}{A_p(Uw_i)}\right|.
$$
分子是 $O(s^3)$ 个整数单项式的实线性形式，分母是 $O(s)$ 个整数的一次式。由 [1824 第 3 节](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#main) 的分段计数，非零比值皆落在 $O(s^4)$ 个对数长度 $O(\log(2sM))$ 的区间。恢复 $h_p$ 需再乘以 $(t-a_0)(b_0-t)/n_i^2$，介于 $(8M)^{-2}$ 和 $(2M)^2$ 之间，故只须将每段延长 $O(\log(2sM))$。由此，固定 $p$ 需要的两种符号和全部整数 $j$ 合计只有 $O_C(s^4\log(2sM))$ 个。

将所有标号的这些平移点作为一份带重数的清单。每行在其中至少有 $\gg_C q$ 个记录，各有 $\gg_C q$ 的深度。按行权相加，
$$
                  Jq^2\ll_C N s^4\log(2sM)\, B .
$$
同时在原 $N$ 个标号上求和总有 $Jq\le NB$，故 $\mathcal P\le N/2$，也覆盖小 $q$ 的情形。这证明 (1)。

对 (2)，若 $q\le\log R$ 就用第一项。其余情况下 $s\ll_{\delta,a}\log R/\log q$，$\log(2sM)\ll_{\delta,a}\log q$，即得结论。$\square$

## 4　下界与范围

用 [293](293_four_direction_indices_in_planar_weak_nets.md#main) 的完整等差列，每个方向的互不交列合计至少有 $N/2$ 项，$M=q$，$q\asymp(\log R)^4/(\log\log R)^3$，方向数为 $q/2$。其线性投影后再取足够小的二次扰动。对这张有限表，横向速度在每条列上趋于同一非零常数，曲率行列式沿每条列恒定且非零。因此可使 $|x'|$ 和 $|g''|$ 在列内的变化倍数均小于二。

该篇第 5 节给每个 $z$ 的标记总数至多 $256q$。其二阶矩公式适用于任意表示 $z$ 的凸组合，每个这样的组合都必须使用标记项，故每行深度至多是本行标记数。取行权一即有 $B\le256q$，$J\ge N/4$。用该篇第 6 节的参数选择，实际 $2N/q$ 与预算之比趋一，得到相符的 $\Omega$ 界。

(2) 是对上述模型中**深度装填证明的数值**的上界。它没有把每个横截集的最小大小限制在 (2)，也没有给所有多层取点时刻作多项式跨度假设。[1811](1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main) 的一般下界不受此限制。

---

<a id="english"></a>

# 1826　The sharp depth packing limit for popular directions with polynomial clocks

In any real vector space take $N$ distinct sites with designated planar images. A row has the form $p_0+t v_i$ for $t\in T\subseteq[-M,M]\cap\mathbb Z$, $|T|=q$ even, $q\ge4$. Origins and time subsets can vary between rows. For each $v_i$, disjoint rows with that vector cover at least $\delta N$ sites. Write $R=2N/q$. Give the rows nonnegative weights $\omega_e$ of sum $J>0$. With $S_e$ the row images retaining labels, put
$$
               B=\sup_z\sum_e\omega_e d_{S_e}(z),\qquad
                              \mathcal P=Jq/(2B).
$$
Here $d$ is closed halfplane depth. By [1816](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#english), $\mathcal P$ is a lower bound for piercing all hulls of half-row subsets.

On its time interval each row has a $C^2$ planar curve $(x(t),y(t))$ whose velocity and acceleration at label $p$ are $L_p v_i,Q_p(v_i)$ for common linear and homogeneous quadratic maps there. No semialgebraicity is required. Assume $x'$ never vanishes and the graph $y=g(x)$ has nonvanishing $g''$. Within a row the ratios of maximum to minimum of each of $|x'|,|g''|$ are at most a fixed $C$.

**Theorem.** With $s=1+\log N/(\delta\log q)$,
$$
                        \mathcal P\ll_C R\min\{q,s^4\log(2sM)\}.    \tag{1}
$$
For fixed $\delta>0$, $a\ge1$, if $q\le R^a,\ M\le q^a$ this gives
$$
                      O_{C,\delta,a}\left(
                        R\frac{(\log R)^4}{(\log\log R)^3}\right).   \tag{2}
$$
For $\delta=1/2,C=2$ this is the sharp order of the maximum packing bound under parameter budget $2N/q\le R$ in this model.

**Deep shifts.** Put $K=\lceil128 C^6\rceil$ and assume $q\ge100K$. In one row take $a_0=t_{\lceil q/4\rceil}$ and $b_0=t_{\lfloor3q/4\rfloor}$ in increasing order. Divide this interval into $K$ equal parts. One contains a group $G$ of at least $q/(2K)$ labels. At least a constant fraction of $G$ have $\lfloor |G|/4\rfloor$ or more group members on each side. For such a label $p$ at $t$ set
$$
       A_p(v)=(L_pv)_x,\qquad D_p(v)=\det(L_pv,Q_p(v)),\qquad
       h_p=|D_p(v_i)/A_p(v_i)|(t-a_0)(b_0-t).
$$
For a chord across $t$ with ends $t_-<t<t_+$, the absolute vertical distance at $x(t)$ is within factors $1/(2C^3)$ and $C^3/2$ of
$$
                      |D_p(v_i)/A_p(v_i)|(t-t_-)(t_+-t).
$$
This follows from the second derivative remainder, $g''(x(t))=D_p(v_i)/A_p(v_i)^3$ and the speed comparison. Its direction is the sign of $g''$.

For ends in $G$ the distance is at most $C^3 h_p/K$ since one outer factor is at least $(b_0-a_0)/2$ and its matching inner factor is at most $(b_0-a_0)/K$. For one end before $a_0$ and the other after $b_0$ the distance is at least $h_p/(2C^3)$. Shift in the indicated direction by any dyadic value in $[h_p/(8C^3),h_p/(4C^3)]$. The result has depth at least $\lfloor |G|/4\rfloor\gg_C q$. After fewer deletions both inner sides and both outer sides still have a member each. The vertical segment between their chords contains the shifted point.

**One list for all rows.** By [1825](1825_direction_compression_by_entropy_with_holes_and_unrelated_row_clocks.md#english) with $b=1,\theta_{i1}=1,q_0=q$, there is a common real matrix $U$ with $O(s)$ columns giving $n_i v_i=U w_i$, where the coefficients are integers, $1\le |n_i|\le8M$ and $\|w_i\|_\infty\le8M$. At each $p$ the absolute ratios $|D_p(Uw_i)/A_p(Uw_i)|$ use a linear form in $O(s^3)$ integer monomials and one in $O(s)$ integers. By the interval count of [1824, Section 3](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#english), nonzero values lie in $O(s^4)$ intervals of logarithmic length $O(\log(2sM))$. The remaining multiplier $(t-a_0)(b_0-t)/n_i^2$ lies between $(8M)^{-2}$ and $(2M)^2$, costing only $O(\log(2sM))$ more per interval. All signed shifts at a site thus use $O_C(s^4\log(2sM))$ records.

Count the list with multiplicity. Each row contributes $\gg_C q$ records of depth $\gg_C q$ each, so
$$
                        Jq^2\ll_C N s^4\log(2sM)\,B .
$$
Also $Jq\le NB$ by summing on the original labels, giving $\mathcal P\le N/2$ and covering small $q$. For (2) use this last bound up to $q=\log R$. Otherwise $s\ll_{\delta,a}\log R/\log q$ and $\log(2sM)\ll_{\delta,a}\log q$. $\square$

**Sharpness.** In [293](293_four_direction_indices_in_planar_weak_nets.md#english), disjoint complete progressions cover at least $N/2$ sites per direction, $M=q$, $q\asymp(\log R)^4/(\log\log R)^3$ and there are $q/2$ directions. After the linear projection take a sufficiently small quadratic perturbation. Along each row horizontal speeds approach a nonzero constant and the curvature determinant is constant and nonzero. Both ratios can be made less than two. The marking bound of Section 5 there is $256q$. Its second moment identity applies to every convex representation, forcing use of a mark in each. Thus for unit weights $B\le256q$ while $J\ge N/4$. Section 6 there makes the actual parameter asymptotic to the budget. This gives the matching lower bound.

The upper bound (2) concerns the value certified by depth packing. It does not bound the integral piercing number by the same quantity. Clocks in general constructions need not have polynomial span. The general lower bound of [1811](1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#english) is unaffected.
