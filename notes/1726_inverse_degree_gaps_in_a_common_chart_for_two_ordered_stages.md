# 1726　同一坐标图中两段的同行与同点间距都可取 $1/m$

2026-12-26 UTC · 手册第 2 问 · [单尺度增益](1725_projective_ball_and_sector_bounds_from_discretized_furstenberg_incidence.md#main) · [平衡图](1718_logarithmic_fourth_power_precision_in_balanced_incidence_tables.md#main) · [两段选取](1720_one_chart_for_the_early_edges_and_many_separated_late_areas.md#main) · [核验](../experiments/handbook_20261223/projective_sector_and_flag_selection.py) · [English proof](#english)

<a id="main"></a>

## 1　把球质量估计推到次数的倒数

**定理 1。** 在 [1718](1718_logarithmic_fourth_power_precision_in_balanced_incidence_tables.md#main) 的假设中只需 $B\ge m$，仍要求原残差为 $B^{-\omega(1)}$，原同行横距与同点斜率间距至少 $1/B$。可用其中同型的保序变换，使两侧参数有界于一，正逆系数至多 $B^{O(1)}$，残差仍为 $B^{-\omega(1)}$。保留 $m^{4-o(1)}$ 条旗，使任一侧的任意半径 $t\in[1/m,1]$ 的球及半宽 $t$ 的带内，活跃标号数分别至多
$$
                      m^{3+o(1)}t^2,\qquad m^{3+o(1)}t .           \tag{1}
$$
可取所有活跃度数为 $m^{1+o(1)}$。若两侧共度均为 $m^{o(1)}$ 以内，可同时取两种间距均大于 $1/m$。此处保留的是幂次，未给出只删 $m^{4-\theta}$ 条旗的断言。

**证明。** 用 [1551 第 2 节](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md#main) 的全律 $\lambda$ 与限制律 $\lambda_0$，按 1718 前两段在 $\lambda_0$ 下平衡。原窗口 $1/(2B)$、矩阵及逆矩阵界和新残差均合用。两律两侧的射影边缘均弱收敛到旋转不变概率，且 $\lambda_0\le(1+o(1))\lambda$。全律对边缘质量 $a,b$ 的矩形有
$$
                      \lambda(A,D)\le C(ab)^{p_m}+m^{-\theta},
            \quad p_m\to2/3,\qquad 0<\theta<1                       \tag{2}
$$
由 1551 式 (6) 和小边缘界得到。固定 $0<d<2$，记 $\kappa=\theta/8$。全律的最大球质量最终满足
$$
                      M(t)\le t^d\quad(m^{-\kappa}\le t\le1/2).
$$
否则取 $r$ 为违规半径中大于上确界一半的一个。必有 $r\to0$，因为旋转不变概率的正弦半径 $t$ 球质量为 $1-\sqrt{1-t^2}\le t^2$，球心紧致且球面零测。在 $[r,1]$ 已有 $M(t)\le C_d t^d$，在最小一倍范围可用 $3r$ 的上界。令 $x=r^d$。若 $ab\ge x^4$，则 $(ab)^{p_m}\le r^{-o(1)}(ab)^{2/3}$，否则第一项为 $O(x^2)$。误差 $m^{-\theta}\le x^2$。应用 [1725 定理 1](1725_projective_ball_and_sector_bounds_from_discretized_furstenberg_incidence.md#main) 即矛盾。

在 $\lambda_0$ 下反复删去当前未归一化质量低于 $m^{-3}/L$ 的标号，$L=m^{o(1)}$ 足够大使两侧标号总数为 $o(Lm^3)$。损失 $o(1)$，归一化为 $\lambda_1$。每个活跃标号质量至少 $m^{-3}/L$，每条旗质量至多 $m^{-4+o(1)}$。用原图的遗传关联界，
$$
                  \lambda_1(A,D)\le m^{o(1)}
                    \big((ab)^{2/3}+m^{-1}(a+b)\big),              \tag{3}
$$
这里 $a,b$ 用新边缘计。因为两端标号数至多 $Lm^3a,Lm^3b$，线性项的尺度确为 $m^{-1}$。

据支配关系，$\lambda_1$ 在第一段半径上满足 $M_1(t)\le2t^d$。若这个界在 $[1/m,m^{-\kappa}]$ 失败，仍取超过违规半径上确界一半的 $r$。此时 $m^{o(1)}=r^{-o(1)}$，选固定 $0<\eta<1/4$ 使 $d(1/2+\eta)<1$，则 $m^{-1}\le x^{1/2+\eta}$。由 (3) 再用 1725 矛盾。取 $r=1/m$，再用该文式 (2) 得半宽 $1/m$ 的带质量至多 $m^{-d/2+o(1)}$。对每个固定 $d<2$ 均成立，选律与平衡不依赖 $d$。因此在 $1/m$ 处球、带的质量分别至多 $m^{-2+o(1)},m^{-1+o(1)}$。

按 1718 将逆矩阵的第三、第一、第二行依次正交化。取小固定 $c>0$，删去 $|P_3|\le c$ 或 $|L_2|\le c$ 的端点，旋转不变极限保证仍留至少一半质量。用
$$
             X=c P_1/P_3,\quad Y=c^2 P_2/P_3,\quad
             S=-c L_1/L_2,\quad Q=-c^2 L_3/L_2 .
$$
两片均双 Lipschitz，仿射带拉回为常数倍宽度的射影带。由标号质量下界和覆盖，在 $1/m$ 处及以上得到 (1)。旗数由单旗质量上界得到。

若有共度条件，同行横距至多 $1/m$ 的点对在平面距离 $O(1/m)$ 内，按 (1) 和共度总共只有 $m^{4+o(1)}$ 次，另一侧同理。以旗为顶点，把冲突对连边。独立集下界 $N^2/(N+2J)$（$N$ 个顶点、$J$ 条边，按随机顺序取先于所有邻居者）保留 $m^{4-o(1)}$ 条旗。无论是否要求间距，反复删去低于当前这一步初始旗数除以两倍初始总顶点数的顶点，损失至多一半。$\square$

## 2　有序表中同时留足两个阶段

**定理 2。** [1720](1720_one_chart_for_the_early_edges_and_many_separated_late_areas.md#main) 的全部结论成立，可直接取 $w=1/m$。特别地，两段共用 $m^{3-o(1)}$ 个真实标号，每点每段有 $m^{1+o(1)}$ 条旗。在同一坐标系，同行横距、同点任意所选行割线的斜率间距均大于 $1/m$，包括跨段。全局和逐点两套面积区间各有 $m^{1-o(1)}$ 档，每两档的比至少 $m$。还可令每条所选行的所有割线斜率有界于一。

**证明。** 按 1720 取五段 $E,B_1,W,B_2,F$，在早段首次取得细间距 $\xi$ 后取 $B=m^{11}/\xi$ 并用定理 1。记所得早段点集为 $S$。仍按 1720 用 $F$ 上的历史界得到 $\min_F H_i\le32$，故 $W$ 及更早的行带半宽均至多 $\exp(-m^{1-o(1)})$，且两次过渡比保持。将 $S$ 横跨度归一到 $[0,1]$，其原表横跨度至多一，故总横倍率至少一。由 (1) 和 $|S|=m^{3+o(1)}$，刚才换图所得的横跨度至少 $m^{-o(1)}$。再作因子为 $m^{\pm o(1)}$ 的对角变换后，半径 $O(1/m)$ 的球与半宽 $O(1/m)$ 的带仍分别至多有 $m^{1+o(1)},m^{2+o(1)}$ 个点。

从 $S$ 上的早段旗及指定后段旗开始。令 $d_*=m^{1-o(1)}$ 为每点每段的共同度数下界。按 1720 的单位窗口历史筛选和两端高度数剪除，损失 $o(|S|d_*)$，保留后段长 $O(\log m)$ 窗口的每点重数 $m^{o(1)}$。另删去短于 $m/L_1$ 的行及横跨度低于 $1/L_1$ 的行，取 $L_1=m^{o(1)}$ 足够大，总损失仍为 $o(|S|d_*)$。对后一结论，用宽 $1/L_1$ 的横格给短跨度行收费，每行碰至多三个格。各格点数 $n_j$ 的最大值至多 $m^{3+o(1)}/L_1$，各格点数和、收费行数 $l_j$ 之和均至多 $m^{3+o(1)}$。关联界的混合项之和至多
$$
        m^{o(1)}(\sum n_j^2)^{1/3}(\sum l_j)^{2/3}
                  \le m^{4+o(1)} L_1^{-1/3},
$$
其余项至多 $m^{3+o(1)}$，损失中的次幂因子可先固定。现在行带中心斜率绝对值至多 $3L_1$。把纵坐标、高度同时除以 $10L_1$。中心斜率有界于 $1/2$，球带计数仍成立，行残差小于任意固定负幂。

对两段所有余旗定义冲突。同一行横距至多 $4/m$，或同一点的两行中心斜率差至多 $4/m$，均算冲突。第一种总数至多 $m^{4+o(1)}$，由球计数及点对共行至多一次。第二种的两行截距差至多 $5/m$。在斜率截距平面划边长 $1/m$ 的格，任一格的 $J$ 行全在同一宽 $O(1/m)$ 的点带内。带中点数 $P\le m^{2+o(1)}$，所以
$$
                  Jm/L_1\le m^{o(1)}((PJ)^{2/3}+P+J)
                     \quad\Longrightarrow\quad J\le m^{1+o(1)} .
$$
每行只有常数个邻格要查，且行对共点至多一次。第二种总数同样至多 $m^{4+o(1)}$。

以 $1/L_2$ 独立抽旗，$L_2=m^{o(1)}$ 足够大，使抽中冲突对期望为 $o(|S|d_*/L_2)$。删除此前度数损失过半的点时只需在计数中忽略它们，共 $o(|S|)$ 个。在其余每点每段抽到至少 $d_*/(4L_2)$ 条的概率同时趋一，由二项下尾界与并集界。故可选一次抽样，删去所有冲突端点后，仍有 $|S|-o(|S|)$ 个点在两段均留下至少 $d_*/(8L_2)$ 条。限于这些点。余行任取割线与中心斜率之差至多 $O(m)$ 乘残差，故割线斜率绝对值小于一且同点间距大于 $1/m$。

此时两段最大度 $m^{1+o(1)}$、早段最小点度 $m^{1-o(1)}$、后段总数 $m^{4-o(1)}$ 及窗口重数齐备。直接从 1720 的 $k=\lceil L^{30}\rceil$ 前驱选择起，作同一分块、删除短行与低点度、取三组和跳过对数窗口的论证。后段带宽给上界，外横跨度至少 $1/m$ 给面积下界 $h_j/(16m)$。使用 $4\log m$ 的跳距即得两套区间。所有间距在继续取子表时保持。$\square$

有界横区间装下 $m^{1-o(1)}$ 项，最小间距至多 $m^{-1+o(1)}$。故这里的幂次已最优。结论仍相对于共同换图，未控制原表横跨度，也未压低 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) 的一般弱网界。

---

<a id="english"></a>

# Inverse-degree gaps in one chart for two ordered stages

**Theorem 1.** In [1718](1718_logarithmic_fourth_power_precision_in_balanced_incidence_tables.md#english) it suffices to assume $B\ge m$, still with initial residual $B^{-\omega(1)}$ and initial row and pencil gaps at least $1/B$. There is an order-preserving change as there, with parameters bounded by one, coefficients in both directions bounded by $B^{O(1)}$ and residual $B^{-\omega(1)}$. Retain $m^{4-o(1)}$ flags so every ball of radius $t$ and strip of half-width $t$, $1/m\le t\le1$, on either side has active label count at most, respectively,
$$
                      m^{3+o(1)}t^2,\qquad m^{3+o(1)}t .           \tag{1}
$$
All active degrees can be $m^{1+o(1)}$. Under the codegree bounds $m^{o(1)}$ on both sides, both gaps can simultaneously exceed $1/m$. The retained exponent is asserted without a power bound on the number of deletions.

**Proof.** Use the full law $\lambda$ and restriction $\lambda_0$ of [1551, Section 2](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md#english). Balance under $\lambda_0$ as in the first two proof paragraphs of 1718. The initial window $1/(2B)$, conditioning and residual bounds apply. Both laws have both projective marginals tending weakly to rotation-invariant probability, and $\lambda_0\le(1+o(1))\lambda$. For rectangles of marginal masses $a,b$ the full law satisfies
$$
                      \lambda(A,D)\le C(ab)^{p_m}+m^{-\theta},
             \qquad p_m\to2/3,\qquad 0<\theta<1                    \tag{2}
$$
by (6) of 1551 and the marginal bound. Fix $0<d<2$ and $\kappa=\theta/8$. Eventually the full law has maximum ball mass
$$
                      M(t)\le t^d\quad(m^{-\kappa}\le t\le1/2).
$$
Otherwise take a violating radius $r$ above half the supremum of such radii. Necessarily $r\to0$, since rotation-invariant ball mass is $1-\sqrt{1-t^2}\le t^2$ in the sine metric, centers are compact and boundaries null. Thus $M(t)\le C_dt^d$ for $r\le t\le1$, using the bound at $3r$ near the lower endpoint. Put $x=r^d$. When $ab\ge x^4$ we have $(ab)^{p_m}\le r^{-o(1)}(ab)^{2/3}$, otherwise the first term is $O(x^2)$. Also $m^{-\theta}\le x^2$. This contradicts [1725, Theorem 1](1725_projective_ball_and_sector_bounds_from_discretized_furstenberg_incidence.md#english).

Under $\lambda_0$ iteratively delete labels of current unnormalized mass below $m^{-3}/L$ where $L=m^{o(1)}$ is large enough that there are $o(Lm^3)$ labels. Lose $o(1)$ and normalize to $\lambda_1$. Each active label has mass at least $m^{-3}/L$ and each flag at most $m^{-4+o(1)}$. Hence by the hereditary incidence bound
$$
                  \lambda_1(A,D)\le m^{o(1)}
                    \big((ab)^{2/3}+m^{-1}(a+b)\big),             \tag{3}
$$
using the new marginals, since the sets have sizes at most $Lm^3a,Lm^3b$.

By domination $M_1(t)\le2t^d$ on the first interval. If this fails on $[1/m,m^{-\kappa}]$ take a violating radius $r$ above half the supremum again. Now $m^{o(1)}=r^{-o(1)}$. Fix $0<\eta<1/4$ with $d(1/2+\eta)<1$ to get $m^{-1}\le x^{1/2+\eta}$. Apply 1725 using (3) for a contradiction. At $r=1/m$ apply (2) of 1725 for strips of mass at most $m^{-d/2+o(1)}$. As neither the law nor the balancing depends on $d$, the ball and strip bounds at $1/m$ are $m^{-2+o(1)},m^{-1+o(1)}$.

Orthonormalize rows three, one and two of the inverse matrix in this order as in 1718. Discard labels with $|P_3|\le c$ or $|L_2|\le c$ for a fixed small $c>0$, retaining at least half the mass by the uniform limits. Use
$$
             X=c P_1/P_3,\quad Y=c^2 P_2/P_3,\quad
             S=-c L_1/L_2,\quad Q=-c^2 L_3/L_2 .
$$
Both maps are bi-Lipschitz on the patches and affine strips pull back to projective strips of comparable or smaller width. Apply the label mass cutoff and coverings to get (1). The flag count follows by the flag mass cap.

Under the codegree hypothesis a row pair at abscissa gap at most $1/m$ has planar gap $O(1/m)$, giving at most $m^{4+o(1)}$ occurrences by (1) and codegrees. Likewise in pencils. Joining conflicting flags, the independent set bound $N^2/(N+2J)$ for $N$ vertices and $J$ edges retains $m^{4-o(1)}$ flags, by keeping vertices preceding all their neighbors in a random order. With or without the gap condition, prune vertices below half the ratio of the current flag count to total vertex count, fixing this threshold before pruning. Lose at most half the flags. $\square$

**Theorem 2.** All conclusions of [1720](1720_one_chart_for_the_early_edges_and_many_separated_late_areas.md#english) hold with $w=1/m$. In particular the stages share $m^{3-o(1)}$ actual labels each incident to $m^{1+o(1)}$ flags per stage. Row abscissa gaps and pencil gaps of arbitrarily chosen row secants exceed $1/m$, including across stages. Both the global and the per-label collections have $m^{1-o(1)}$ area intervals separated by factors at least $m$. All surviving row secant slopes can also be bounded by one in modulus.

**Proof.** Use the five stages $E,B_1,W,B_2,F$ of 1720. After obtaining the initial fine gaps $\xi$ use Theorem 1 with $B=m^{11}/\xi$. Write $S$ for the active early point set. As in 1720 history in $F$ gives $\min_F H_i\le32$. Thus bands in $W$ and earlier have half-width at most $\exp(-m^{1-o(1)})$ with both transition ratios retained. Normalize the abscissa span of $S$ to $[0,1]$. Its original span was at most one so the total horizontal factor is at least one. By (1) and $|S|=m^{3+o(1)}$ its span just before this normalization was at least $m^{-o(1)}$. Under further diagonal changes by $m^{\pm o(1)}$ the ball and strip counts at $O(1/m)$ remain at most $m^{1+o(1)}$ and $m^{2+o(1)}$.

Start with the early flags and designated later flags on $S$, with a common lower point degree bound $d_*=m^{1-o(1)}$ per stage. Apply the unit-window history pruning and upper degree tail cuts of 1720, losing $o(|S|d_*)$ and bounding per-label later multiplicities by $m^{o(1)}$ on log windows of length $O(\log m)$. Also drop rows shorter than $m/L_1$ or with horizontal span below $1/L_1$, choosing $L_1=m^{o(1)}$ sufficiently large to lose $o(|S|d_*)$ again. Indeed each row of small span meets at most three abscissa cells of width $1/L_1$. For point counts $n_j$ and charging row counts $l_j$, both sums are at most $m^{3+o(1)}$ and $\max n_j\le m^{3+o(1)}/L_1$. The mixed terms sum to at most
$$
        m^{o(1)}(\sum n_j^2)^{1/3}(\sum l_j)^{2/3}
                  \le m^{4+o(1)} L_1^{-1/3}.
$$
The remaining terms are at most $m^{3+o(1)}$, with losses fixed before choosing $L_1$. Center slopes are now bounded by $3L_1$. Divide ordinates and heights by $10L_1$, bounding slopes by $1/2$ and preserving the ball and strip counts and superpolynomially small residual.

Two flags conflict if on one row with abscissa gap at most $4/m$, or at one point with center slope gap at most $4/m$. The first count is at most $m^{4+o(1)}$ by the ball count and uniqueness of a common row. In the second case the intercept gap is at most $5/m$. Divide parameter space into squares of side $1/m$. For the $J$ rows of any square all points are in a single strip of width $O(1/m)$. Their count $P\le m^{2+o(1)}$ satisfies
$$
                  Jm/L_1\le m^{o(1)}((PJ)^{2/3}+P+J)
                      \quad\Longrightarrow\quad J\le m^{1+o(1)} .
$$
Each row need only check boundedly many nearby squares and a row pair has at most one common label, giving at most $m^{4+o(1)}$ conflicts again.

Sample flags independently with probability $1/L_2$ for $L_2=m^{o(1)}$ sufficiently large to have expected sampled conflict count $o(|S|d_*/L_2)$. Ignore the $o(|S|)$ points previously losing over half their degree threshold in either stage. On the rest all sampled degrees in both stages simultaneously reach $d_*/(4L_2)$ with probability tending to one by binomial tails. Thus some sample after deleting conflict endpoints has at least $d_*/(8L_2)$ remaining in both stages at $|S|-o(|S|)$ points. Restrict to these points. All surviving secants have slopes within $O(m)$ times the residual of the center slope. Thus slopes are bounded by one and pencil gaps exceed $1/m$.

We have maximum degrees $m^{1+o(1)}$, minimum early point degree $m^{1-o(1)}$, later count $m^{4-o(1)}$ and the window bound. Resume 1720 at the $k=\lceil L^{30}\rceil$ predecessor selection, using the same blocking, short-row and low-degree pruning, triple groups and log-window skipping. The bands give the same upper bounds and outer abscissa spans at least $1/m$ give area lower bounds $h_j/(16m)$. Skipping $4\log m$ gives the two interval claims. All gaps persist under restriction. $\square$

In a bounded abscissa interval $m^{1-o(1)}$ entries force a gap at most $m^{-1+o(1)}$. This proves optimality of the exponent in this chart. We obtain no absolute original span or improvement of [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#english).
