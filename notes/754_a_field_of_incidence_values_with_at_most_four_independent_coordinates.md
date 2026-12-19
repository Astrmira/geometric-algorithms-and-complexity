# 754　把关联上的值放在同一个域中，代数独立的坐标至多四个

2026-12-19 · [English proof](#english) · [两侧传播](597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md#propagate) · [单侧分割](747_a_polynomial_wall_for_three_coordinates_on_a_dense_table.md#main) · [一阶变化](755_algebraic_first_variations_are_projective.md#main) · [谱结论](757_at_most_one_direction_beyond_infinitesimal_projectivities.md#main)

<a id="main"></a>

## 1　同时沿一条行和一个行束插值

取一列二部表 $E\subseteq U\times V$，$N=|U|,\ J=|V|,\ n=N+J\to\infty,\ I=|E|$。固定 $1/2<p_0<1$ 和 $5/8<p<1$。对占比分别为 $a,b$ 的任意两侧子集，要求其间边的占比同时满足
$$
                       \mu\le(ab)^{p_0},\qquad \mu\le(ab)^p+o(1)       \tag{1}
$$
且余项一致。取 $x_u,s_i\in[-1,1]$，在每行以 $x$ 为参数，在每个标号处以 $s$ 为参数。设 $0<\omega\le1$，在每行和每束中任意至少 $\rho=o(1)$ 比例的关联，其相应参数跨度都至少为 $\omega$。记
$$
                    A=(2n/\omega)^{1+\log\log(4n)} .
$$
允许量级为 $A^{O(1)}$ 的值，称 $A^{-\omega(1)}$ 的误差可忽略。这里指数中的 $\omega(1)$ 表示趋于无穷，与跨度记号无关。下面的所有界都可沿任一固定非主超滤取极限。

称一个关联上的数表 $f_{ui}$ 满足沿两侧的多项式条件，若在每行上与 $x$ 的多项式、在每束上与 $s$ 的多项式相差一致可忽略，次数有固定上界，不同顶点的多项式可以不同。若次数都至多一，称为两侧仿射。

**引理 1。** 对满足两侧多项式条件的表，若在固定正比例的关联上一致可忽略，则在全部关联上一致可忽略。两侧所有用于逼近的多项式的系数也一致可忽略。

**证明。** 对次数上界 $d$，在一行或一束中从任意固定正比例的关联中取 $d+1$ 个间距至少 $\omega$ 的参数，逐次删除半开区间的方法见 746。用拉格朗日插值，从这些位置的值及原逼近误差推到系数和该顶点其余位置，损失至多 $(C/\omega)^{O_d(1)}$。由正比例边起步，有正比例的行达到固定比例门槛，用 (1) 第一项即可。按 597 第 3 节，两侧交替用充分小的固定门槛，$O_{p_0,\gamma}(1+\log\log(4n))$ 步覆盖全部边，$\gamma$ 为起始比例。累计只放大 $A^{O(1)}$ 倍。$\square$

<a id="field"></a>

## 2　只把统一足够小的误差置零

为在后面使用形式微分，明确所用的域。取表序号上的非主超滤 $\mathcal U$。沿它把标量序列中满足某个固定 $|c|\le A^k$ 的序列，模去对每个固定 $k>0$ 都有 $|c|\le A^{-k}$ 的序列，得有序域 $K$。非零类的代表在超滤意义下有 $|c|>A^{-k}$，故可取逆。这是 [Robinson 渐近数域](https://arxiv.org/abs/math/0601722)的构造。这里需要的实闭性可直接验证。正元素有平方根，首一奇次多项式在逐表取实根时有通常的系数根界，故根仍有固定幂上界。这给出实闭域的判据。

对逐表关联子集，其占比沿 $\mathcal U$ 趋于一时，要求它属于一个关联上的超滤 $\mathcal V$。还可预先给定每张表的一个子集，若其占比沿 $\mathcal U$ 的极限为正，可要求这些子集的并属于 $\mathcal V$。这些要求有有限交性质，取超滤扩张即可。现在逐关联用相同的 $A$ 和 $\mathcal V$ 作上述商，得有序扩域 $K'\supseteq K$。这样一个关联上的数表就给出一个域元素。

**引理 2。** 对满足两侧多项式条件的固定有限多个数表，在它们上取 $K$ 系数多项式。所得值在 $K'$ 中为零，当且仅当它在所有关联上一致可忽略（沿 $\mathcal U$）。因此选取上述任何 $\mathcal V$ 都给出同样的多项式关系。

**证明。** 多项式运算保持两侧多项式条件。关键在于引理 1 的传播损失可取为 $A^{C_d}$，其中 $C_d$ 只依赖 $d,p_0$，与固定起始比例 $\gamma>0$ 无关。确实 [597 式 (5)–(6)](597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md#propagate) 给出的前一段只需 $O_{p_0,\gamma}(1)$ 步，最后一段为 $O_{p_0}(1+\log\log(4n))$ 步。第一段的常数随 $\gamma$ 变化，但对每个固定 $\gamma$，充分大时总步数至多 $C(p_0)(1+\log\log(4n))$。分隔节点法的单步放大不含比例，只有 $\rho$ 需足够小。

若值在 $K'$ 中为零，则对每个固定 $j$，绝对值至多 $A^{-j}$ 的集合属于 $\mathcal V$，故其比例沿 $\mathcal U$ 的极限为正。用上述一致指数，得到全表绝对值至多 $2A^{C_d-j}$，分别对每个固定 $j$ 成立。让 $j$ 任意大即得。反向由定义。特别地，若值非零，则有固定 $j$ 使绝对值至多 $A^{-j}$ 的关联占比趋于零。$\square$

<a id="degree"></a>

## 3　五个独立值会使边数不够

**定理 3。** 在 $K'$ 中，任一固定有限族两侧仿射值生成的域对 $K$ 的超越次数至多四。

**证明。** 假设可从中取五个代数独立值，将每个关联作为 $\mathbb R^5$ 中一个带标号的点。按 [747 第 2 节](747_a_polynomial_wall_for_three_coordinates_on_a_dense_table.md#partition) 同时二分 $h$ 次，$T=2^h$ 充分大且固定。这次二分关联。每个开符号类至多含 $I/T$ 个关联，分割多项式的总次数加一至多 $R=C T^{1/5}$，逐个归一化系数无穷范数为一。每个多项式都给出非零的 $K$ 系数多项式，故其值非零。由引理 2，只需删 $o(I)$ 个关联，即可让剩余关联上全部符号和两侧各自仿射代入的符号一致且非零。于是每行、每束都至多经过 $R$ 个类。

在第 $l$ 个类，记余下关联的占比为 $e_l$，涉及两侧的顶点占比为 $a_l,b_l$。有 $\sum a_l,\sum b_l\le R$，由 (1) 第二项及 $e_l\le1/T$，
$$
 \begin{aligned}
  1-o(1)=\sum_l e_l
       &\le T^{-1+1/(2p)}\sum_l e_l^{1/(2p)}\\
       &\le T^{-1+1/(2p)}\sum_l\sqrt{a_l b_l}+o(1)\\
       &\le C T^{1/5-1+1/(2p)}+o(1).
 \end{aligned}
$$
因 $p>5/8$，矛盾。这里需严格超过 $5/8$，后面单独检查如何选表。$\square$

<a id="english"></a>

## English proof

For a sequence of bipartite incidence tables $E\subseteq U\times V$ let $N=|U|,J=|V|,n=N+J\to\infty,I=|E|$. For every pair of vertex sets of fractions $a,b$ assume the edge fraction obeys (1), uniformly with fixed $p_0>1/2,p>5/8$, both less than one. The parameters $x_u,s_i\in[-1,1]$ are used on rows and pencils respectively. On each side every fraction at least $\rho=o(1)$ of the incidences at a vertex spans at least $\omega\in(0,1]$ in its parameter. Set $A=(2n/\omega)^{1+\log\log(4n)}$. We use quantities bounded by fixed powers of $A$, with negligible errors bounded by $A^{-k}$ for every fixed $k$.

An incidence array is polynomial on both sides if on each row it agrees with a polynomial in $x$ and on each pencil with a polynomial in $s$, to uniformly negligible errors, with degrees bounded by a fixed $d$. The local polynomials can differ. Degree at most one on each side gives the affine case.

**Propagation.** Negligible values on a fixed positive fraction $\gamma$ of the incidences imply uniformly negligible values on all incidences and negligible coefficients on both sides. As in 746, interpolate on $d+1$ nodes separated by $\omega$ from any fixed positive fraction of a row or pencil. The loss is $(C/\omega)^{O_d(1)}$ per step. From a positive fraction of incidences, a positive fraction of the rows meet the threshold by the first inequality in (1). Use the alternating growth in 597 §3, which needs $O_{p_0,\gamma}(1)$ steps to reach a fixed neighborhood of full size by (6) there, then $O_{p_0}(1+\log\log(4n))$ steps by (5). Thus for each fixed $\gamma$ the total loss is at most $A^{C_d}$ for all sufficiently large tables, with $C_d$ depending only on $p_0,d$. Only the starting size requirement depends on $\gamma$. This uniformity of the exponent will be useful.

**Fields.** Take a nonprincipal ultrafilter $\mathcal U$ on table indices. Modulo the negligible sequences, scalar sequences bounded by fixed powers of $A$ along $\mathcal U$ form an ordered field $K$. A nonzero representative has magnitude greater than $A^{-k}$ for some fixed $k$ along the ultrafilter and can be inverted there. This is the construction of [Robinson's asymptotic field](https://arxiv.org/abs/math/0601722). It is real closed since positive elements have square roots and monic odd polynomials have real roots chosen table by table within the usual coefficient bound.

On the disjoint union of incidences take an ultrafilter $\mathcal V$ containing all sets whose fractions tend to one along $\mathcal U$. We may also require one prescribed set of positive limiting fraction, by the finite intersection property. The same construction on incidences, with the same $A$, gives an ordered extension $K'$ of $K$.

For a fixed finite list of incidence arrays polynomial on both sides, any polynomial in them over $K$ vanishes in $K'$ exactly when its evaluations are uniformly negligible on all incidences along $\mathcal U$. Indeed the local polynomial property survives polynomial operations. If the value vanishes in $K'$, for each fixed $j$ the set of magnitudes at most $A^{-j}$ belongs to $\mathcal V$, so its limiting fraction is positive. The propagation loss above gives a uniform bound $2A^{C_d-j}$ for each fixed $j$. The exponent $C_d$ is independent of the fraction, proving the claim. The converse is immediate. For a nonzero value there is therefore a fixed $j$ such that only a vanishing fraction has magnitude at most $A^{-j}$.

**Transcendence degree.** Any fixed finite family of arrays affine on both sides generates a field of transcendence degree at most four over $K$. Otherwise use five algebraically independent entries as coordinates of each incidence in $\mathbb R^5$. Bisect the incidences as in 747 §2 for $h$ rounds with $T=2^h$ sufficiently large and fixed. Each open sign class contains at most $I/T$ incidences. The sum of the degrees plus one is at most $R=C T^{1/5}$. Normalizing each polynomial to coefficient sup norm one makes its class over $K$ nonzero. By independence and propagation we may discard $o(I)$ incidences so that at all remaining ones the signs are nonzero and agree with the signs from substituting the respective affine maps on either side. Thus each row and each pencil visits at most $R$ classes.

If the remaining incidence fractions in the classes are $e_l$ and the participating vertex fractions are $a_l,b_l$, then $\sum a_l,\sum b_l\le R$. Using (1) and $e_l\le1/T$ gives
$$
    1-o(1)\le T^{-1+1/(2p)}\sum_l e_l^{1/(2p)}
        \le T^{-1+1/(2p)}\sum_l\sqrt{a_lb_l}+o(1)
        \le C T^{1/5-1+1/(2p)}+o(1).
$$
This contradicts $p>5/8$. $\square$
