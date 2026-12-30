# 2087　只在母表检验七点，任一侧达到传播门槛就有三分之一次对数损失

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [短精度模型](1762_a_cubic_cost_algebraic_model_at_the_short_precision_threshold.md#main) · [遗传条件](1763_a_one_third_logarithmic_deficit_for_hereditary_seven_point_obstructions.md#main) · [真实早段](1693_merging_points_and_rows_with_population_dependent_triangle_thresholds.md#main) · [上界](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) · [English proof](#english)

<a id="main"></a>

## 1　母表和任意子表

令 $m\to\infty,\ L=\ln m$。简单二部母图有 $N_0,J_0=m^{3+o(1)}$ 个两侧标号和 $A_0=m^{4+o(1)}$ 面旗。任意比例 $x,y$ 的两侧集合之间的旗比例至多 $(xy)^{11/20}$。记
$$
                              Q=N_0J_0/A_0 .
$$
实平面上的点和行分别为 $(x,y),(s,b)$，坐标模至多 $B$。每旗有 $|y-sx-b|\le\tau$，同行横距及同点斜率差至少 $w\in(0,1]$。设
$$
              B\ge m^8/w,\qquad
              B^{L h_m}\tau\le\min(1,\rho),\qquad h_m\to\infty .
$$
把母表的点各移动至多 $\rho$ 后，总能找到有序四点射影标架 $F$ 和三个点 $p,q,r$，使
$$
                   0<D_F(p,q,r)\le \exp(-m^{1-o(1)}).               \tag{1}
$$
如 [1763](1763_a_one_third_logarithmic_deficit_for_hereditary_seven_point_obstructions.md#main)，在 $F$ 中以坐标点和全一向量为基准，每个待测点按最大模分量归一，取三列行列式的模。小量对移动一致。只对全表要求一次，可以预先给定这七个标号。

**定理。** 有绝对常数 $C,K$。任意选取 $u$ 个点和 $v$ 条行，记 $I=(uv)^{2/3}$。若
$$
           \max(u,v)\ge C Q L,\qquad
           a=I/\max(u,v)\ge L^K ,
$$
则其间旗数满足
$$
                  \boxed{\displaystyle e(u,v)\le C I/L^{1/3}.}     \tag{2}
$$
可以先把 $u,v$ 补大到至多 $m^4$ 再代入，所加标号均为孤立点。尤其可以只在线侧越过 $CQL$，点侧远小于 $m^2$。这里的门槛依赖母表的实际密度。

也允许在这批母表标号之间重选旗。只要求新旗表自身满足误差与两种间距条件，可将间距下界减半，并将误差放宽到 $\tau_*$，其中 $B^{L h_m/3}\tau_*\le\min(1,\rho)$。新旧旗无须同时满足间距。

<a id="start"></a>

## 2　任何一侧都能起步

从至少 $8Q$ 个已知点或至少 $8Q$ 条已知行出发，每轮加入有两个已知邻居的标号，$O(1+\log L)$ 轮可生成整个母表。

删去一个标号使用比例条件，得点、行最小度分别至少为 $(11/20)A_0/N_0,(11/20)A_0/J_0$。若已知点比例 $x\ge8J_0/A_0$，下一轮已知行比例 $y$ 满足
$$
               (xy)^{11/20}\ge (11/20)x-J_0/A_0\ge 2x/5.
$$
所以 $y\ge c x^{9/11}$，反向同理。第一次后比例至少 $m^{-9/11+o(1)}$，足以继续。交替迭代至一侧比例达到固定正常数，再一步使两侧都达到固定正常数。

记两侧已知比例为 $x,y$。跨越已知与未知的边所占比例至少为
$$
               1-(xy)^{11/20}-((1-x)(1-y))^{11/20}.
$$
由 Cauchy 不等式把指数换成 $1/2$ 时仍非负。在 $x,y$ 均有固定正下界且至少一个小于等于 $1-\eta$ 时，原式有正下界。每轮至多 $N_0+J_0$ 条跨边不能变成内部边。故用有界轮使两侧未知比例都低于小常数 $\eta$。若当前较大未知比例为 $z$，下轮未知点各有至少 $(11/20)A_0/N_0-1$ 个当前未知邻居，行亦然。下轮较大未知比例至多 $3z^{11/10}$。取 $\eta$ 足够小，再用 $O(1+\log L)$ 轮即告结束。

<a id="model"></a>

## 3　局部方程，最后才使用母图

只对待估图使用局部模型，随后切换到母表传播。未重选时置 $\tau_*=\tau$。反设有 $\Delta I$ 面旗，取 $\Delta=C_1 L^{-1/3}$，其中 $C_1$ 为足够大的绝对常数。$4\tau_*<(w/2)^2$ 给出 [1305](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply) 的两向割线表示。令 $M=I/\min(u,v)$。有 $\log M=O(L)$，故
$$
         D=1+\log\log(4a)+\log M/\log a=o(L).
$$
取 $K$ 充分大，满足 [1762](1762_a_cubic_cost_algebraic_model_at_the_short_precision_threshold.md#main) 的规模条件。使用该文第 1 节从非空余旗出发的构造，至少得到 $c\Delta^3\max(u,v)$ 个较大侧的真实标号。孤立点在剥离时已去掉。取定理中的常数充分大，这个数超过 $8Q$。

在 1762 的同一标架下，接上第 2 节的母图清单。每轮只用两个真实邻居的横距或斜率差下界。归一叉积误差至多乘 $B^{O(1)}$ 再加 $B^{O(1)}\tau$。送回实坐标总移动量至多 $B^{O(D+1+\log L)}\max(\tau,\tau_*)\le\rho$，于是 (1) 适用。

核对算术成本。新增读数不进入正则方阵。按 1762 第 4 节，每次叉积用两列已有的齐次分子，附加轮数只把待测分子分母的次数和对数系数和上界改为 $2^{O(D+1+\log L)}$。换到 (1) 的标架并选归一分量只需固定次数的有理运算，见 [1763](1763_a_one_third_logarithmic_deficit_for_hereditary_seven_point_obstructions.md#main)。非零读数至少为 $\exp(-W)$，其中
$$
               \log W\le C_2(\Delta^{-3}+D+1+\log L).
$$
选 $C_1$ 使右端最终小于 $L/2$，与 (1) 矛盾。$\square$

[1693 命题 3](1693_merging_points_and_rows_with_population_dependent_triangle_thresholds.md#main) 合并后的早段表具有所用比例条件。在 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) 的尺度上，取 $B=m^{10}/\xi$，$\rho=H_-e^{-G/3}$，由 $\log(1/\xi)\le G/m^{0.0001}$ 及 $\tau\le4\min(1,H_-)e^{-G/2}$ 可用上述精度。中段三点见 [1688 第 3 节](1688_a_reciprocal_square_root_logarithm_up_to_iterated_logs_for_planar_weak_nets.md#main)，标架取自 [1703 第 2 节](1703_a_subpower_of_the_double_logarithm_in_the_planar_weak_net_upper_bound.md#main)。标架变换及逆范数至多 $B^{O(1)}$，故在此移动下仍可用，三点行列式下界为非零，上界为 $\exp(-\Omega(G))$。这说明如何在弱网归约中使用 (2)。

---

<a id="english"></a>

# A seven-point test on the parent suffices once either side can start propagation

## 1. Hypotheses and statement

Let $L=\ln m$ with $m\to\infty$. A simple bipartite parent has $N_0,J_0=m^{3+o(1)}$ labels and $A_0=m^{4+o(1)}$ flags. Fractions $x,y$ of the two sides span at most a fraction $(xy)^{11/20}$ of the flags. Set $Q=N_0J_0/A_0$. The real point and row coordinates $(x,y),(s,b)$ have modulus at most $B$. Flags satisfy $|y-sx-b|\le\tau$. Abscissas on each row and slopes at each point are separated by $w\in(0,1]$. Assume
$$
        B\ge m^8/w,\qquad B^{L h_m}\tau\le\min(1,\rho),\qquad h_m\to\infty .
$$
After moving all parent points by at most $\rho$ each, there is an ordered projective frame $F$ and a triple $p,q,r$ with
$$
                   0<D_F(p,q,r)\le\exp(-m^{1-o(1)}).                  \tag{1}
$$
As in [1763](1763_a_one_third_logarithmic_deficit_for_hereditary_seven_point_obstructions.md#english), send the frame to the coordinate points and the all-ones vector and take the absolute determinant of the triple with each column normalized by a largest component. The exponent is uniform. Only one test on the entire parent is required.

**Theorem.** For absolute $C,K$, any $u$ points and $v$ rows with $I=(uv)^{2/3}$,
$$
              \max(u,v)\ge C Q L,\qquad a=I/\max(u,v)\ge L^K
$$
satisfy $e(u,v)\le C I/L^{1/3}$. The same statement allows padding either side by isolated labels to sizes at most $m^4$. The larger side may consist of rows even if the point count is much smaller than $m^2$.

The flags can also be reselected among the same parent labels. Require the gap and residual conditions on the new table separately, allowing gaps $w/2$ and errors $\tau_*$ with $B^{L h_m/3}\tau_*\le\min(1,\rho)$. The gaps need not hold on the union.

## 2. Starting on either side

At least $8Q$ known labels on either side activate the full parent in $O(1+\log L)$ rounds of adding vertices with two known neighbors. Indeed, deleting one label gives minimum degrees at least $11/20$ times the respective averages. Given a known point fraction $x\ge8J_0/A_0$, the next known row fraction satisfies
$$
             (xy)^{11/20}\ge (11/20)x-J_0/A_0\ge2x/5 .
$$
Thus $y\ge c x^{9/11}$, and conversely. After one step the new fraction is at least $m^{-9/11+o(1)}$, so the iteration continues until both fractions have a fixed positive lower bound.

The fraction of edges across the known cut is at least
$$
         1-(xy)^{11/20}-((1-x)(1-y))^{11/20}.
$$
With exponent $1/2$ this is nonnegative by Cauchy. With the given exponent it is bounded below by a positive constant if both known fractions are bounded below and one is at most $1-\eta$ for fixed $\eta>0$. All but at most $N_0+J_0$ crossing edges become internal at the next step. Thus in boundedly many steps both unknown fractions fall below $\eta$. If the larger unknown fraction is $z$, every point still unknown next round has at least $(11/20)A_0/N_0-1$ currently unknown neighbors, and likewise for rows. The next maximum is at most $3z^{11/10}$. Taking $\eta$ small gives completion in $O(1+\log L)$ further steps.

## 3. Using the parent only for the final readings

Build the local model on the tested flags alone and then switch to the parent for propagation. For the original flags set $\tau_*=\tau$. Suppose there are $\Delta I$ flags with $\Delta=C_1L^{-1/3}$ for a sufficiently large absolute $C_1$. The gap test in [1305](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply) applies. Write $M=I/\min(u,v)$. Since $\log M=O(L)$ we have $D=1+\log\log(4a)+\log M/\log a=o(L)$. Take $K$ large enough for [1762](1762_a_cubic_cost_algebraic_model_at_the_short_precision_threshold.md#english). Its construction starting at a surviving flag gives at least $c\Delta^3\max(u,v)$ genuine labels on the larger side, since isolates are peeled. With $C$ large this exceeds $8Q$.

Append the parent propagation from Section 2 in the same frame. Normalized cross products multiply the error by at most $B^{O(1)}$ and add at most $B^{O(1)}\tau$ per round. The total movement back in the real chart is at most $B^{O(D+1+\log L)}\max(\tau,\tau_*)\le\rho$. Apply (1).

No additional equations enter the regular square system. By Section 4 of 1762, using homogeneous numerators for the cross products raises the bound on degrees and log coefficient norms of the tested expressions to $2^{O(D+1+\log L)}$. The frame change and normalizations in (1) use boundedly many rational operations. The nonzero reading is at least $\exp(-W)$ where
$$
              \log W\le C_2(\Delta^{-3}+D+1+\log L).
$$
Choose $C_1$ so the right hand side is eventually below $L/2$, contradicting (1). $\square$

For the merged early table of [1693](1693_merging_points_and_rows_with_population_dependent_triangle_thresholds.md#english) at the scales of [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#english), take $B=m^{10}/\xi$, $\rho=H_-e^{-G/3}$. The precision follows from $\log(1/\xi)\le G/m^{0.0001}$ and $\tau\le4\min(1,H_-)e^{-G/2}$. The middle triple from [1688](1688_a_reciprocal_square_root_logarithm_up_to_iterated_logs_for_planar_weak_nets.md#english) and the frame from [1703](1703_a_subpower_of_the_double_logarithm_in_the_planar_weak_net_upper_bound.md#english) give (1). Both frame norms are at most $B^{O(1)}$, so this movement keeps the frame valid and the determinant nonzero and at most $\exp(-\Omega(G))$.
