# 758　保住五个时间段，同时得到横坐标和斜率的分散性

2026-12-19 · [English proof](#english) · [密度选择](749_several_ordered_row_sets_sharing_a_dense_set_of_labels.md#maximize) · [共同横距](750_one_horizontal_width_for_early_recovery_and_middle_growth.md#main) · [斜率分散](746_polynomial_values_on_expanding_tables_of_approximate_lines.md#pencils) · [十阶门槛](757_at_most_one_direction_beyond_infinitesimal_projectivities.md#main)

<a id="main"></a>

## 1　为什么要再选一次

在 [751](751_a_single_positive_singular_direction_carries_all_late_errors.md#main) 的反设下，仍可得到 750、751 的结论，并使最终早期表满足 754、757 的条件。下面列出定量形式。写 $Q=8/w,\ B_0=m^{1-o(1)}$ 如 750，$n$ 为最终早期表两侧大小之和。

**定理 1。** 可用同一正纵向缩放及剪切、平移，使 $|y_u|,|b_i|\le O(n)$，早期每行端点弦的斜率 $s_i$ 落在 $[0,1]$，截距为 $b_i$。早期表满足 754 式 (1)，可取
$$
             p_0=27/50,\qquad p=63/100>5/8.
$$
两侧的参数 $x,s$ 满足该篇的跨度条件，比例参数趋零，且
$$
                A=(2n/\omega)^{1+\log\log(4n)}
                              \le Q^{O(\log^4(2m))}.                 \tag{1}
$$
写 $\tau,\tau_1$ 为缩放后的 $E,W$ 两段最大高度。则
$$
   |y_u-s_i x_u-b_i|\le\tau,\qquad
   \tau\le Q^{-9B_0},\qquad
   \min_F H_i\ge Q^{10B_0}\tau_1\ge Q^{20B_0}\tau.                  \tag{2}
$$
其中首式只在早期保留的关联上使用。$W,F$ 两段仍各有 751 第 2 节的长行与分离区间。端点弦是早期表用来计算微分的直线。原表各行用于割线分离的方向仍按原来方式保留并随坐标变换。

<a id="first"></a>

## 2　大子表上给指数留出余量

在 750 第 3 节从 $E$ 中选表时，用 $q=19/30$ 替代 749 引理 3 的 $5/8$。沿用 $H=m^{o(1)}$ 的记账。仍在 $ab\ge m^{-1/8}$ 上最大化 $e/(ab)^q$，仍有
$$
              H^{-4}\le 2H(ab)^{1/30}.
$$
因此 $ab\ge H^{-180}$，$a,b\ge H^{-181}$，$e\ge H^{-118}$。两侧最小度数至少 $m/H^{120}$。按这张表的两侧占比 $u,v$ 计，只要 $uv\ge m^{-1/16}$，极大性就给精确上界 $(uv)^q$。所有规模仍有 $(uv)^{11/20}$，小规模用 749 式 (1) 吸收 $m^{o(1)}$ 因子。记该表为 $G$，行数和关联数为 $J_G,I_G$，两侧总大小为 $n_G$。

在 $G$ 上取 $\rho=H^{-80}$ 就有 $w$ 的横向跨度。标号集大小至少 $m^3/H^{181}$，故在 $W,F$ 各有至少 $m^4/H^{182}$ 次出现。按 750 第 3 节改取 $l=\lfloor m/H^{190}\rfloor$ 仍可行，因为 $l/\log^4(2m)>m/H^{200}$。两个中间段的高度增长不受影响。

<a id="scale"></a>

## 3　把端点弦方向化到单位区间

先在 $G$ 中取各行真实端点弦的最小斜率 $s_-$ 和跨度 $S$。由 746 引理 3 或密度界直接可知 $G$ 连通。减去 $s_-x$ 后，任意同行两点的高度差不超过 $S+2\tau_{\rm old}$，这里 $\tau_{\rm old}$ 为缩放前的早期最大高度。故全部标号高度振幅至多 $n_G(S+2\tau_{\rm old})$。另一方面在 $W$ 中用 [751 §2](751_a_single_positive_singular_direction_carries_all_late_errors.md#late) 已能读到一个大于 $Q^{10B_0}\tau_{\rm old}/32$ 的内插误差。因此
$$
                   S\ge Q^{10B_0}\tau_{\rm old}/(64n_G)>0.
$$
将高度平移后除以 $S$。高度和行截距都是 $O(n_G)$。令 $\tau=\tau_{\rm old}/S$，得到 (2)。此时 $y$ 到 $\operatorname{span}(1,x)$ 的无穷范数距离至少 $w/4$，因为至少两条端点弦的斜率相差一，且各自横距至少 $w$。

<a id="second"></a>

## 4　去掉差的行束而不丢掉密度指数

取
$$
                  \omega=(2n_G/w)^{-\log^2(2n_G)} .
$$
对 746 的量级，$\omega$ 和早期残差均可忽略。由 746 引理 2，对每个固定 $\eta>0$，除 $o(I_G)$ 次关联所在的一批标号外，每束的任一长 $\omega$ 区间内，行数少于 $\eta$ 乘**标号侧平均度数**。该篇证明只需把最后的 $\alpha\eta a/2$ 换成 $\eta a/2$，因为现在例外直接按平均度数定义。对 $\eta\downarrow0$ 作足够慢的对角选择，仍只需删去 $o(I_G)$ 条边。

在删边图中再按 $G$ 的顶点占比 $u,v$ 和删前关联占比 $z$，在 $uv\ge m^{-1/16}$ 上最大化 $z/(uv)^p$。有
$$
                        1-o(1)\le z/(uv)^p\le(uv)^{q-p}.
$$
所以 $u,v,z$ 都为 $1-o(1)$，两侧最小度数至少是原平均度数的一半。再取子集时，在仍符合截断条件的范围内以新分母得到 $(ab)^p$。否则 $ab<m^{-1/16}/(uv)$，用原来的 $(ab)^{11/20}$ 界，换分母只损失 $1+o(1)$ 倍，可吸收到 $(ab)^{27/50}$ 内，同时给 $o(1)$。这就是所需的两档密度。横距条件可取比例 $2H^{-80}$，斜率条件可取比例 $2\eta$。

最终表的部分行端点可能改变。为使用**最终端点**，将弦重算，斜率改动至多 $2\tau/w=o(\omega)$。可将公共跨度下调到 $\omega/2$，仍满足 (1)，截距与残差仍有原界。若要求斜率恰在 $[0,1]$，可先将未重算的斜率统一送到 $[1/4,3/4]$，即另作 $y\mapsto y/2+x/4$，所有高度参数同乘 $1/2$。此时重算后仍在 $[0,1]$，斜率跨度门槛改用 $\omega/4$。

最终标号数仍至少 $m^3/(2H^{181})$。重新在 $W,F$ 数关联并取长行，仍可用同样的 $l$。最后一次选表保证所需早期横距与双侧密度，故 751 可在同一张最终表上重作。$\square$

<a id="english"></a>

## English proof

Under the hypothesis of 751 the same conclusions of 750 and 751 hold with an early table satisfying 754 and 757. In a common normalization the early endpoint slopes $s_i$ lie in $[0,1]$, heights and intercepts are $O(n)$, and one can use $p_0=27/50,p=63/100>5/8$ in (1) of 754. Both spread conditions hold with vanishing fractions and (1) above. The normalized early and intermediate maximum heights $\tau,\tau_1$ satisfy (2). The original directions used for secant separation transform with the coordinates and are kept separately from the endpoint chords used in the Jacobian.

In the first choice of an early table in 750 §3 replace the exponent $5/8$ in 749 by $q=19/30$. Retain the same accounting parameter $H$. Maximization over $ab\ge m^{-1/8}$ gives $H^{-4}\le 2H(ab)^{1/30}$, hence $ab\ge H^{-180}$, $a,b\ge H^{-181}$ and $e\ge H^{-118}$. Minimum degrees are at least $m/H^{120}$. Within this table $G$, for vertex fractions $u,v$ with $uv\ge m^{-1/16}$ the bound $(uv)^q$ is exact by maximization. For all sizes we have $(uv)^{11/20}$, using (1) of 749 to absorb subpower factors at smaller sizes. Denote the total number of vertices by $n_G$ and the edge count by $I_G$.

A fraction $H^{-80}$ of each row spans at least $w$. The labels contribute at least $m^4/H^{182}$ incidences to each of $W,F$. Use $l=\lfloor m/H^{190}\rfloor$ in 750 since $l/\log^4(2m)>m/H^{200}$. Both intermediate growth bounds are unchanged.

Let $s_-$ be the minimum endpoint slope and $S$ their spread in $G$. This table is connected by the exact density bound. Subtract $s_-x$. Heights on any row differ by at most $S+2\tau_{\rm old}$, so the full height range is at most $n_G(S+2\tau_{\rm old})$. In $W$, 751 §2 gives a triple with interpolation error greater than $Q^{10B_0}\tau_{\rm old}/32$. Hence $S\ge Q^{10B_0}\tau_{\rm old}/(64n_G)>0$. Translate the heights and divide by $S$. Heights and intercepts are $O(n_G)$ and (2) follows. The sup distance of $y$ to $\operatorname{span}(1,x)$ is at least $w/4$, since two chords of horizontal length at least $w$ now have slopes differing by one.

Set $\omega=(2n_G/w)^{-\log^2(2n_G)}$. This and the early errors are negligible on the scale of 746. For each fixed $\eta>0$, outside labels carrying $o(I_G)$ edges, each pencil has fewer than $\eta$ times the **average** label degree in any interval of length $\omega$. Indeed in Lemma 2 of 746 replace $\alpha\eta a/2$ in the last estimate by $\eta a/2$ since the exception now uses the average directly. Let $\eta$ tend to zero slowly by diagonal choice and remove these exceptional incidences.

In the remainder maximize $z/(uv)^p$ over $uv\ge m^{-1/16}$ using fractions relative to $G$ on both vertex sets and edges. Since
$$
                    1-o(1)\le z/(uv)^p\le(uv)^{q-p},
$$
we get $u,v,z=1-o(1)$ and minimum degrees at least half the original averages. For further fractions $a,b$ staying within the cutoff the bound $(ab)^p$ is exact with new denominators. Otherwise $ab<m^{-1/16}/(uv)$. The former $(ab)^{11/20}$ bound loses only a factor $1+o(1)$ on renormalization, absorbed into $(ab)^{27/50}$, and is also $o(1)$. The spread fractions can be taken as $2H^{-80}$ and $2\eta$ respectively.

Some row endpoints may change. Recomputing the chords changes slopes by at most $2\tau/w=o(\omega)$, with the same bounds for residuals and intercepts. To keep slopes in the unit interval first apply $y\mapsto y/2+x/4$ and halve the height parameters. Recomputed slopes remain in $[0,1]$ and a common spread $\omega/4$ still satisfies (1). The final label set has at least $m^3/(2H^{181})$ elements. Count the incidences with $W,F$ again on this set and use the same $l$. This permits 751 on the very same table. $\square$
