# 421　统一选成严格凹链，用弦两侧的秩给出误差下界

2026-12-17 · [English proof](#english) · [带任意中心的抽样](370_ordered_rows_for_arbitrary_planar_tables_and_all_sampled_centers.md#sample) · [基边和贪心顺序](353_counting_all_earlier_translations_in_planar_weak_nets.md#greedy) · [受限匹配](420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#main)

<a id="main"></a>

## 1　每个被选的中间项都在弦上方

**命题 1。** 在 370 命题 1 中可以附加一项。每一行按横序连成严格凹链，即任取行内三点 $x_u<x_z<x_v$，均有
$$
             y_z-\frac{x_v-x_z}{x_v-x_u}y_u
                    -\frac{x_z-x_u}{x_v-x_u}y_v>0 .                \tag{1}
$$
只使用原来全表统一的纵向反射。行长、总行数及其余结论不变。

**证明。** 在 370 第 3 节的同一抽样空间中，给每个已保留的原凸包 $Q$ 固定其基边端点 $P_0,P_1$。每行抽中的候选项至少为 $2K L^2$。再要求下列高概率事件。

从 $P_0,P_1$ 和该行抽中的候选项中任选三个点，它们张成的闭三角形内只有 $O(L)$ 个抽样位置。为证此点，先固定原行及三个顶点的身份，其中至多三个为抽样位置。对这几个位置的结果条件化。若指定顶点都可用，三角形在 $Q$ 内。由于先前的三角形强网未命中 $Q$，三角形内原标号少于 $m_0/(K L^2)$。其余独立抽样位置中落入三角形的个数期望至多
$$
             (n_0/n)m_0/(K L^2)\le 5 .
$$
二项尾界允许对 $M(n_0+2)^3=R^{O(1)}$ 份指定取并，固定位置再加至多三即可。这也包括退化和重复的情形，无需按原标号总数取并。

把该行所有抽中候选项和两个端点一起取凸包。候选项严格在基边上方，横坐标严格在两端之间，故基边为下边，其他顶点全在上链。设上链有 $l$ 个内部顶点，对这个凸多边形作三角剖分恰得 $l$ 个三角形。故 $2K L^2\le O(l L)$，可从上链内部顶点中取 $K$ 个，各选一个抽样身份。它们满足 (1)，任一点也不落在另一点与两基边端点张成的三角形内。因此 370 末段所用的斜率估计仍成立。所有删项前已控制的重数和横距例外仍符合原界。$\square$

**推论 2。** 在 378、405 和 420 的必要条件中，都可以要求各行或元组满足 (1)。对恢复坐标只在保留的合格三点上要求这一点。

**证明。** 378 中只删项、删行并正仿射变换横坐标，这些操作保持 (1)。419 第 4 节在取绝对值之前就控制有符号内插残差的变化，变化量严格小于真实正残差。故匹配中每个元组在每一份实现中都满足 (1)。$\square$

<a id="rank"></a>

## 2　从一个三点误差到一段窄带

在满足 403 式 (1) 的严格凹行 $S_i$ 中取有序子列 $V$。设对每个 $u\in V$，都有至少 $t$ 次先前使用的高度不小于 $b>0$。设
$$
          D_t=\big\lfloor C_0(T_0m L^2/t+L)\big\rfloor+1 .
$$

**引理 3。** 若 $u,z,v$ 在 $V$ 中依次出现，且 $z$ 与两端在 $V$ 中的秩差都至少为 $D_t$，则 (1) 的左式大于 $b/32$。

**证明。** 从链上减去连接 $u,v$ 的直线，余函数 $f$ 在这段上凹、非负且两端为零。假设 $x_z$ 不超过该段横向中点。对 $u$ 至 $z$ 的每个 $w$，用 $w,v$ 之间的凹性得
$$
                  f(x_w)\le\frac{x_v-x_w}{x_v-x_z} f(x_z)
                           \le2 f(x_z).
$$
另一情形用 $z$ 至 $v$ 的一段。若 $f(x_z)\le b/32$，则至少 $D_t+1$ 项落在半宽 $b/16$ 的带内，与 403 式 (1) 矛盾。$\square$

由此每隔 $D_t$ 项取一项可让所有三点组同时满足误差下界。这里只用两侧秩差，不要求两端横距之比有界。

<a id="english"></a>

## English proof

In Proposition 1 of 370 all rows can be required to be strictly concave chains. Thus for each triple in increasing abscissa order the middle point lies strictly above the chord. Only the original common vertical reflection is used.

In the sample space of 370 §3 fix the base endpoints $P_0,P_1$ for each retained original hull $Q$. At least $2K L^2$ candidate occurrences are sampled in each row. Impose one further event. Every closed triangle with vertices chosen among the two endpoints and the sampled candidates of that row contains $O(L)$ sample positions. Fix a row and a specification of its three vertices, using at most three sample positions, and condition on those positions. When all vertices qualify, the triangle lies in $Q$. The preliminary triangle net misses $Q$, so fewer than $m_0/(K L^2)$ original labels lie in the triangle. Among the other independent draws the expected count is at most $(n_0/n)m_0/(K L^2)\le5$. Binomial tails allow a union bound over $M(n_0+2)^3=R^{O(1)}$ specifications. Add at most three conditioned positions. The bound includes repetitions and degeneracies.

Take the hull of all sampled candidates of a row together with its base endpoints. The candidates are strictly above the base and strictly between the endpoint abscissae. Hence the base is the lower edge. If the upper chain has $l$ internal vertices, a triangulation has $l$ triangles. Thus $2K L^2\le O(lL)$. Select $K$ internal vertices, with one sample identity per vertex. These form a strictly concave chain and none lies in another's base triangle. This preserves the slope proof of 370 and all the bounds already valid before deletion.

Restriction and positive horizontal affine changes preserve strict concavity. Thus one may impose this sign in the necessary configurations of 378, 405 and 420. For reconstructions, 419 §4 bounds the change of the signed residual before taking absolute values by less than the true positive residual for every retained good triple. In particular all triples in the resulting matching tuples have this sign in every copy.

**Rank bound.** Consider an ordered subsequence $V$ of a strictly concave row satisfying 403 (1). Each entry of $V$ has at least $t$ previous uses of height at least $b>0$. Put $D_t=\lfloor C_0(T_0mL^2/t+L)\rfloor+1$. For $u,z,v$ in order in $V$, if both rank differences from $z$ are at least $D_t$, the vertical interpolation error exceeds $b/32$.

Subtract the endpoint chord. The residual $f$ is concave, nonnegative between endpoints and zero at both endpoints. If $x_z$ is at or to the left of the horizontal midpoint, then for every $w$ from $u$ to $z$, concavity between $w$ and $v$ gives
$$
        f(x_w)\le (x_v-x_w)f(x_z)/(x_v-x_z)\le2 f(x_z).
$$
Otherwise use the subchain from $z$ to $v$. If $f(x_z)\le b/32$, at least $D_t+1$ entries lie in a strip of half-width $b/16$, contradicting 403 (1). Taking every $D_t$th entry controls all triples with no aspect-ratio condition.
