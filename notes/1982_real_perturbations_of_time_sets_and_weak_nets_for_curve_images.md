# 1982　带有实数扰动的时刻表与平面曲线弱网

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [短表示](1981_discarding_irregular_real_summands_by_subwords_and_common_times.md#main) · [曲率表](1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md#main) · [射影方向](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#main) · [有缺口的格线](1825_direction_compression_by_entropy_with_holes_and_unrelated_row_clocks.md#main) · [有限核验](../experiments/handbook_20261223/block_resampling_and_subword_recovery.py) · [English proof](#english)

<a id="main"></a>

## 1　两种可检查的条件

沿用 [1981](1981_discarding_irregular_real_summands_by_subwords_and_common_times.md#main) 的点、块、方向和常数。下列两种情形都能直接检查该篇的子字条件。

**消去和为零的部分。** 固定参考方向、$D,\mathcal A$ 和 (2) 的表示。对于每个要检查的 $z$，只检查长度至多 $4lL$、满足 $z-[w]\in G(D,4LM)$、没有非空和为零的子字的那些字。若这些字合计用到的不同项至多 $q^\tau$，就可取 $M_1=4LM$。事实上任意合格字都可逐次删除和为零的部分，保持余量不变。特别地，若任一长度至多 $8lL$、向量和落在 $G(D,8LM)$ 的字，按项正负抵消后为空，则同一 $z$ 的所有字有相同的净系数。每个 $z$ 至多需要 $4lL$ 项。这条条件只需有限次相等检验。

**同一个实数可以在很多方向使用。** 在 $V=\mathbb R^n$ 中，设 $K$ 为一个实数子域，含全部 $v_i$ 的坐标。允许每个方向单独取 $b_0$ 个数 $\theta_{ij}\in K$。另取一张无大小限制的实数表 $\xi_\nu$，使 $1$ 与各 $\xi_\nu$ 在 $K$ 上线性无关。允许
$$
 t-o_i=\sum_{j=1}^{b_0} c_{tj}\theta_{ij}+
                   \sum_\nu n_{t\nu}\xi_\nu,\qquad
           c_{tj},n_{t\nu}\in\mathbb Z,\quad
           |c_{tj}|\le M,\quad\sum_\nu |n_{t\nu}|\le l .             \tag{1}
$$
记号中略去 $c,n$ 对 $i$ 的依赖。无须任何方向使用全表。各扰动项的实数大小及其比值没有限制。

取 $D$ 的列为各参考方向的 $\theta_{ij}v_i$，共至多 $Lb_0$ 列，取 $\mathcal A$ 为所有参考方向的 $\xi_\nu v_i$。对一个字把其和写成 $\sum_\nu \xi_\nu u_\nu$，$u_\nu\in K^n$。若与 $z$ 相差 $G(D,4LM)$ 中的向量，全部 $u_\nu$ 已由 $z$ 唯一确定。删掉 $u_\nu=0$ 的整组。若有合格的短字，只剩至多 $4lL$ 个指标 $\nu$，其对应的允许项至多 $4lL^2$ 个。当 $q$ 充分大时 (3) 成立，仍取 $M_1=4LM$。这允许同一组内不同方向彼此有线性关系。

由 [1981](1981_discarding_irregular_real_summands_by_subwords_and_common_times.md#main)，存在 $O_{a,\delta,l,L}(b_0+1)$ 列的共同矩阵，每个方向的一个非零倍数可用绝对值至多 $8LM$ 的整数坐标表示。还有一个额外限制。除有界个方向外，每个方向都至少有 $c q^{17/20}$ 个不同时刻，其**全部扰动系数相同**。确实，[1980 式 (5)](1980_removing_a_shared_reading_with_two_fixed_reference_directions.md#recover) 的线性形式可在 $K$ 上选取，用两个独立坐标解二元方程即可。因此这些时刻的任意差乘 $v_i$ 均在 $K^n$。取 $v_i$ 的任一个非零坐标并用线性无关性即得。如果在每个方向全部扰动系数向量两两不同，方向总数有界。

例如取 $K=\mathbb Q$，$\xi_\nu=\zeta^\nu$，其中 $\zeta$ 为任一实超越数、$\nu$ 为正整数。允许方向为任意有理向量，时刻同时带有整数部分、任意正幂和几个这样的幂之差。只需一个非零幂项的取法就能给单个方向带来任意大的有理秩。

<a id="net"></a>

## 2　弱网代价

给源点任意指定平面像。允许在上述方向的任意直线上取标号作查询见证，不要求使用计数时的块。设每份查询是至少 $k$ 个见证标号的像凸包或包含它的凸集，见证点在同一条源直线上。用该线的仿射参数，像点位于一条 $C^2$ 半代数参数曲线上，描述复杂度至多固定的 $D_0$。每个标号 $p$ 处有共同的线性映射 $L_p$ 和齐次二次映射 $Q_p$，源速度 $v$ 给出的平面速度和加速度为 $L_p v,Q_p(v)$。各线的曲线可以不同。

令 $R=N/k\ge2,\ B=\ln(2R),\ E=\exp\sqrt{(\ln2) B}$。在 1981 的假设下，$q$ 充分大时，这些查询有实际横截集，大小
$$
 \boxed{\quad O_{a,\delta,l,L,D_0}\left(
              R E B^{18}(b+1)^4\log_2(2(b+1)M_1)\right).\quad}      \tag{2}
$$
特别地，在 (1) 中可把 $b,M_1$ 换为 $b_0,M$，仅改变常数。若 $b_0+1$ 和 $\log(2M)$ 都为 $R^{o(1)}$，则代价至多 $R^{1+o(1)}$。

**证明。** 记 [1981 式 (4)](1981_discarding_irregular_real_summands_by_subwords_and_common_times.md#main) 的共同矩阵为 $U$，列数 $s=O(b+1)$。在横坐标导数非零的一段，图像 $y=g(x)$ 的二阶导数在标号 $p$ 满足
$$
       g''(x_p)=\frac{\det(L_p Uw,Q_p(Uw))}{((L_p Uw)_x)^3},
                       \qquad w\in[-2M_1,2M_1]^s\cap\mathbb Z^s .
$$
任意非零换参倍率已消掉。分子是 $O(s^3)$ 个有界整数单项式的线性形式，分母为 $s$ 项线性形式的立方。按 [1824 第 3 节](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#main) 的整数和计数，每个标号只需预列 $O(s^4\log(2sM_1))$ 个非零二进量级。矩阵 $U$ 可以有相关列。逐线切成有界多个直线段、常值段和横导数及图像二阶导数均非零的段，端点另计，保留最多见证标号的一段，再用 [1823 式 (3)](1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md#main)。这证明 (2)。$\square$

第 1 节允许的扰动由取点数据或有限相等检验规定。一般重凸集未必有这样的逐线见证，一般实数表也未必通过短表示检验。

---

<a id="english"></a>

## Real perturbations of time sets and planar weak nets

Use the points, blocks, directions and constants of Note 1981.

**Two sufficient conditions.** First, fix the references, $D,\mathcal A$ and the representations in that note. For each required $z$, consider the words of length at most $4lL$ with $z-[w]\in G(D,4LM)$ having no nonempty zero-sum subword. If the union of their entries has size at most $q^\tau$, the subword condition follows with $M_1=4LM$ by successive zero-sum deletions. In particular, suppose every word of length at most $8lL$ with sum in $G(D,8LM)$ cancels entry by entry. Then any two words for the same $z$ have the same net coefficients. At most $4lL$ entries are needed. These are finite equality tests.

Second, in $V=\mathbb R^n$ take a real subfield $K$ containing the coordinates of the $v_i$. Give direction $i$ its own $\theta_{ij}\in K$, $1\le j\le b_0$. Take any list $\xi_\nu$ such that $1$ and all $\xi_\nu$ are linearly independent over $K$. Allow the times
$$
 t-o_i=\sum_{j=1}^{b_0} c_{tj}\theta_{ij}+
                   \sum_\nu n_{t\nu}\xi_\nu,\qquad
           c_{tj},n_{t\nu}\in\mathbb Z,\quad
           |c_{tj}|\le M,\quad\sum_\nu |n_{t\nu}|\le l .
$$
Indices $i$ on the coefficients are suppressed. Any number of directions can use the same real perturbation, with no condition on magnitudes.

Use the columns $\theta_{ij}v_i$ for the references to form $D$, with at most $Lb_0$ columns, and use their $\xi_\nu v_i$ as entries of $\mathcal A$. Group a word sum as $\sum_\nu \xi_\nu u_\nu$ with $u_\nu\in K^n$. If it differs from $z$ by an element of $G(D,4LM)$ then $z$ determines all $u_\nu$ uniquely. Delete the whole groups with $u_\nu=0$. When a short word exists, at most $4lL$ indices remain, giving at most $4lL^2$ allowed entries. This proves the condition for large $q$ with $M_1=4LM$, allowing linear relations among different reference directions within one group.

Consequently a common matrix with $O_{a,\delta,l,L}(b_0+1)$ columns represents a nonzero multiple of every direction with integer coefficients bounded by $8LM$. In addition, outside boundedly many directions, each direction has at least $c q^{17/20}$ distinct times with identical perturbation vectors $(n_{t\nu})_\nu$. Indeed the linear form in Note 1980, equation (5), can be chosen over $K$ by solving two equations on two independent coordinates. Every such time difference times $v_i$ thus lies in $K^n$. Use a nonzero coordinate of $v_i$ and linear independence. If the perturbation vectors are distinct within each direction, there are only boundedly many directions. For instance one can take $K=\mathbb Q$ and $\xi_\nu=\zeta^\nu$ for any real transcendental $\zeta$ and positive integers $\nu$. Even one power term per time can give arbitrarily large rational rank within a direction.

**Planar application.** Assign planar images to the source labels. Each query contains the convex hull of the images of at least $k$ labels on a source line in one of the given directions. The witnesses need not use the original blocks. In an affine parameter on each line the images come from a $C^2$ semialgebraic curve of complexity at most $D_0$. At each label $p$ a common linear map $L_p$ and homogeneous quadratic map $Q_p$ give the planar velocity and acceleration $L_p v,Q_p(v)$ for source velocity $v$. The curves may vary by line.

Write $R=N/k\ge2,\ B=\ln(2R),\ E=\exp\sqrt{(\ln2)B}$. Under Note 1981 for sufficiently large $q$ the transversal number is at most
$$
         O_{a,\delta,l,L,D_0}\left(
               R E B^{18}(b+1)^4\log_2(2(b+1)M_1)\right).
$$
In the perturbation example one can replace $b,M_1$ by $b_0,M$ up to constants. This gives $R^{1+o(1)}$ if $b_0+1$ and $\log(2M)$ are $R^{o(1)}$.

**Proof.** Let $U$ be the common matrix of Note 1981 with $s=O(b+1)$ columns. Where the first coordinate has nonzero derivative, the second derivative of the graph $y=g(x)$ at a label $p$ is
$$
       g''(x_p)=\frac{\det(L_p Uw,Q_p(Uw))}{((L_p Uw)_x)^3},
                       \qquad w\in[-2M_1,2M_1]^s\cap\mathbb Z^s .
$$
Scaling cancels. The numerator is a linear form on $O(s^3)$ bounded integer monomials, the denominator a cube of a linear form on $s$ integers. The sum count of Note 1824, Section 3, gives $O(s^4\log(2sM_1))$ nonzero dyadic bins per label. No column independence is needed. Cut each curve into boundedly many constant or straight pieces and pieces with both the horizontal derivative and the graph second derivative nonzero, counting endpoints separately. Keep the piece with the most witnesses and apply Note 1823, equation (3). $\square$

General heavy convex sets need not have these line witnesses, and arbitrary real time sets need not pass the short-word test.
