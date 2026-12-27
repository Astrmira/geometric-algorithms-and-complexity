# 1822　只数顶点互不重复且内部有公共点的三角形，及上界降幂所迫使的另一组关联

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [深度装填](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) · [幂次判据](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) · [全局间距](1728_all_near_incidences_at_inverse_square_resolution_and_global_separation.md#main) · [共点行](1821_the_total_depth_of_rows_through_a_prescribed_site.md#main) · [有限核验](../experiments/handbook_20261223/pencil_depth_and_disjoint_rows.py) · [English proof](#english)

<a id="main"></a>

令 $F(R)$ 是平面上有限支撑概率的最坏弱 $1/R$ 网大小。这里用 $N=J=m^{3+o(1)}$ 表示点数、行数各有这个量级，两者不必相等。用 [1821](1821_the_total_depth_of_rows_through_a_prescribed_site.md#main) 开头的几何条件，暂不要求行序及历史。定义 $M$ 为下列三角形族的最大大小。

* 每个三角形的三个顶点来自同一行。同一行可给出多个三角形。
* 全族没有重复使用任何输入点，行的其余点可以共用。
* 有一个平面点同时在所有三角形的**内部**。

## 1　三角形内部相交的存在判据

**定理 1。** 以下等价。

1. $\limsup_{R\to\infty}\log F(R)/\log R\ge3/2$。
2. 沿某列 $m\to\infty$ 存在上述表，使 $M\le m^{1+o(1)}$。
3. 第 2 项成立，并可同时要求 [1821 式 (1)](1821_the_total_depth_of_rows_through_a_prescribed_site.md#main) 的历史、非降高度，以及任意两条不同行的参数 $(s_i,b_i)$ 间距至少 $m^{-3}$。

**证明。** 对任何满足几何条件的表，令 $D=\sup_z\sum_i d_{T_i}(z)$。有
$$
                        M\le D\le Am+10M .                            \tag{1}
$$
左边因为每个含 $z$ 的闭半平面都遇到每个包住 $z$ 的三角形，同行所选顶点互异。右边固定 $z$，只取正深度行，按 [1821 引理 1](1821_the_total_depth_of_rows_through_a_prescribed_site.md#main) 为这次查询删去距 $z$ 小于 $m^{-6}$ 的那个输入点（若存在，即使只用过一次），总深度损失至多 $Am$。每个余行仍有至少三点。若仍有正深度，反复取三个点使其闭三角形含 $z$，删掉这三个点。只要剩下至少三点且凸包含 $z$ 就可继续，这是平面 Carathéodory 定理，必要时补足三个点。严格凹性保证不退化。取到 $t$ 个则该行删公用点后的深度至多 $5t$。若最终凸包不含 $z$，至多 $3t$，若最终不足三点，则 $t\ge1$ 且全长至多 $3t+2$。

取到的全部三角形顶点互异，且没有顶点等于 $z$。取避开所有相关边方向的向量 $u$。对充分小的正 $t$，每个三角形的内部都至少包含 $z+tu,z-tu$ 之一。选较多的一侧即得 (1)。因此第 2 项蕴含 [1818 第 3 项](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 中 $q=3/2$ 的装填条件，从而推出第 1 项。

从第 1 项出发，沿用 1818 第 4 节进入共同坐标的那一步，用 [1728 定理 2](1728_all_near_incidences_at_inverse_square_resolution_and_global_separation.md#main) 同时取全局间距。具体地，截为相同最小行长并用它记 $m$，保留原有 $O(KL^2/b+L)$ 历史界，$K=m^{1+o(1)}$，$L=m^{o(1)}$。在 [1726 定理 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#main) 的后段中有 $m^{4-o(1)}$ 次出现，总行数至多 $m^{3+o(1)}$，高度至多 $\exp(-m^{1-o(1)})$。丢掉短于该段平均长度一半的行。各行至多 $m$ 项，原点度上界仍为 $m^{1+o(1)}$，所以余行数、活跃点数均为 $m^{3+o(1)}$。共用仿射换图保持横序，将纵向残差与高度乘同一正数，故历史界保留。同行横距与共点行割线斜率差大于 $1/m$，任意两点及任意两行割线参数的间距各大于 $m^{-2}$。用中心线代替割线，斜率和截距各只变 $m^{-\omega(1)}$。适当增大 $A=m^{o(1)}$ 即得全部条件。原来的 $D\le m^{1+o(1)}$ 在可逆仿射换图及删项下保持，由 (1) 得第 3 项。第 3 项显然给出第 2 项。$\square$

这里的搜索量 $M$ 不涉及深度、权重或历史。三角形内部的测试只用有向面积的严格符号。等价地，第 2 项可将几何条件中的非严格常数界放宽一个固定因子并改成严格不等式，证明中间距与残差仍有余量。

## 2　上界降幂对每张有序表的要求

取满足第 3 项全部结构条件的任意表，**不假设** $M$ 有上界。设对某个固定 $0<\delta<1/2$ 有
$$
                       F(R)=O(R^{3/2-\delta}).
$$
取任意固定 $0<\alpha<1$ 使
$$
           \lambda=3-(2+\alpha)(3/2-\delta)>0,\qquad
           s=\lfloor m^{1-\alpha}\rfloor .                             \tag{2}
$$
先用 [1821 定理 2](1821_the_total_depth_of_rows_through_a_prescribed_site.md#main) 得 $S_i$。各 $S_i$ 按横序分成 $s$ 点块，末尾不足 $s$ 点的部分丢弃。块总数 $B=m^{3+\alpha+o(1)}$。

**定理 2。** 存在 $|Y|\le m^{3-\lambda+o(1)}$ 个平面点。可给 $1-o(1)$ 比例的块各指定一个 $z\in Y$，满足以下各项。

* $z$ 在块凸包内，离该块所在整行 $S_i$ 的各点至少 $m^{-6}$。同一 $z$ 所服务的整行两两没有公共点，且每行至多用一次这个 $z$。
* 同一行的指定点依块序成严格凹链，横距大于 $m^{-3}$，仍在原行带内。同一 $z$ 处各服务行斜率差至少 $m^{-3}/2$，两行不能共用两个指定点。
* 每个用到的 $z$ 可要求服务至少 $m^{\alpha+\lambda-o(1)}$ 行，且这些块在 $z$ 的深度和至少 $m^{1+\lambda-o(1)}$。特别地，除 $o(J)$ 行外，每行都用到至少 $m^{\alpha-o(1)}$ 个不同的指定点。

**证明。** 取原输入上门槛 $\lceil s/2\rceil$ 的弱网 $Y$。所用参数为 $m^{2+\alpha+o(1)}$，得所述点数。对每个块 $C$ 有
$$
                         \sum_{z\in Y} d_C(z)>s/2.                     \tag{3}
$$
否则对每个 $z$ 取最少删除集并删其并，至少一半标号的凸包避开 $Y$，见 [1816](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main)。

同一行的块横区间不交，故在每个 $z$ 该行至多有一个正深度块。若某个 $p\in S_i$ 在 $z$ 的 $m^{-6}$ 开邻域内，去掉该行在 $z$ 的贡献。由 1821 式 (2)，每个 $z$ 至多损失 $m^{1+o(1)}$，总损失至多 $m^{4-\lambda+o(1)}=o(Bs)$。在每个 $z$，余下正贡献的整行两两无公用标号。

取 $U=m^{1+\lambda-o(1)}$ 使 $|Y|U=o(Bs)$。只要某个 $z$ 在尚未指定的块上余下深度之和至少 $U$，就把在该点有余下正贡献的全部未指定块分给它。这样每次至少分出 $U/s$ 块，同一 $z$ 不会再用。停止时未指定块的原深度总和至多是之前的总损失加 $|Y|U$。由 (3) 它们只有 $o(B)$ 个。若要同时保证几乎每行有很多块，须注意行长有次幂起伏。可直接取 $U$ 使 $|Y|U=o(Js\min_i\lfloor |S_i|/s\rfloor)$，上述损失也满足这个更强的界，故丢失一半块的行只有 $o(J)$ 个。

按块序任取三块，三点有向面积是三个块内原三点有向面积的凸组合，这是行列式对各行的线性。每个原三元组有同一严格符号，故新点严格凹，横距和带宽由凸性保持。同一 $z$ 处两行的截距差至多斜率差加 $2m^{-100}/100$，结合参数间距得斜率差下界。若共用两个点，则两点横距大于 $m^{-3}$，代入两条带的残差给出斜率差 $O(m^{-97})$，矛盾。$\square$

定理 1 给出上下两个方向都可用的检验。定理 2 描述的是在同一批行上新增的关联，点可以来自行外，未要求它们与所有未服务的行避开。这里尚未构造通过定理 1 的表，也未排除它。

---

<a id="english"></a>

# 1822　An endpoint test by disjoint triangles and the cost of an upper power saving

Write $F(R)$ for the worst weak $1/R$ net size for finitely supported planar probabilities. Use $N,J=m^{3+o(1)}$ sites and rows, respectively, with the geometric assumptions at the start of [1821](1821_the_total_depth_of_rows_through_a_prescribed_site.md#english). Initially there is no history requirement. Let $M$ be the maximum size of a family of triangles with all vertices distinct across the family, each triple in a single row, with a common point in their interiors. A row may contribute several triangles.

## 1　The endpoint

**Theorem 1.** The following are equivalent.

1. $\limsup_{R\to\infty}\log F(R)/\log R\ge3/2$.
2. Such tables exist along a sequence $m\to\infty$, with $M\le m^{1+o(1)}$.
3. Item 2 holds with nondecreasing heights, the history condition (1) of 1821 and distance at least $m^{-3}$ between the parameter pairs $(s_i,b_i)$ of any two rows.

Put $D=\sup_z\sum_i d_{T_i}(z)$. Then
$$
                         M\le D\le Am+10M .                           \tag{1}
$$
Every closed halfplane containing the common point meets each triangle, proving the first inequality by counting within each row. For the other inequality fix $z$. Keep the positive depth rows and delete the site within distance $m^{-6}$ of $z$ if it exists, even if used only once. This costs at most $Am$ in total. By Lemma 1 of 1821 the remaining sets are pairwise disjoint, and none contains $z$ as a site. Each still has at least three sites. In each set repeatedly remove a triple whose closed triangle contains $z$ while at least three sites remain and the hull contains $z$. This is possible by planar Carathéodory, extending a smaller choice if needed. Strict concavity prevents degeneracy. With $t$ triples taken, the depth after the initial site deletion was at most $5t$. It is at most $3t$ if the final hull misses $z$, and otherwise $t\ge1$ and the initial size was at most $3t+2$.

Choose a vector $u$ parallel to none of the edges. For sufficiently small $a>0$, each triangle contains at least one of $z\pm au$ in its interior since $z$ was never a vertex. The better choice retains at least half the triangles, proving (1). Item 2 now implies item 1 by [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#english).

For the converse use Section 4 of 1818 with the simultaneous gaps of [1728, Theorem 2](1728_all_near_incidences_at_inverse_square_resolution_and_global_separation.md#english). Truncate to the common minimum row length and use that length for $m$. The history bound retains the form $O(KL^2/b+L)$ with $K=m^{1+o(1)}$ and $L=m^{o(1)}$. The late stage of [1726, Theorem 2](1726_inverse_degree_gaps_in_a_common_chart_for_two_ordered_stages.md#english) has $m^{4-o(1)}$ occurrences on at most $m^{3+o(1)}$ rows, of heights at most $\exp(-m^{1-o(1)})$. Discard rows shorter than half the stage average. Each row has at most $m$ sites and site degrees remain at most $m^{1+o(1)}$, so both active counts are $m^{3+o(1)}$. The common affine changes preserve horizontal order and rescale heights and vertical residuals by the same positive factor. The history bound persists. Within rows the horizontal gaps and at shared sites the secant slope gaps exceed $1/m$. Distinct sites and distinct row secant parameters have global gaps greater than $m^{-2}$. Center lines change the secant parameters by $m^{-\omega(1)}$. Increasing $A=m^{o(1)}$ gives the stated hypotheses. Invertible affine changes and deletions preserve the upper bound on $D$. This proves item 3 by (1). Item 3 implies item 2. $\square$

The interior test in $M$ needs only strict orientation signs. The geometric constants in item 2 may also be relaxed by fixed factors to give strict inequalities, by the slack in the separation estimates.

## 2　A second incidence system required by any power saving

Take any table with all structural assumptions of item 3, without the bound on $M$. Suppose $F(R)=O(R^{3/2-\delta})$ for a fixed $0<\delta<1/2$. Choose any fixed $0<\alpha<1$ with
$$
          \lambda=3-(2+\alpha)(3/2-\delta)>0,\qquad
          s=\lfloor m^{1-\alpha}\rfloor .                              \tag{2}
$$
Use Theorem 2 of 1821 to obtain $S_i$ and divide each into consecutive blocks of $s$ sites, dropping the final remainder. There are $B=m^{3+\alpha+o(1)}$ blocks.

**Theorem 2.** There is a set $Y$ of at most $m^{3-\lambda+o(1)}$ queries. One can assign one $z\in Y$ to each of a $1-o(1)$ fraction of the blocks with the following properties.

* The query lies in the block hull, at distance at least $m^{-6}$ from every site in the whole row $S_i$. At each $z$ the served rows are pairwise site-disjoint and each occurs only once.
* In each row the assigned points form a strictly concave chain in block order with horizontal gaps greater than $m^{-3}$ in the original strip. At each $z$ the slopes differ by at least $m^{-3}/2$. No two rows share two assigned queries.
* Each used $z$ serves at least $m^{\alpha+\lambda-o(1)}$ rows, with sum of block depths at least $m^{1+\lambda-o(1)}$ there. All but $o(J)$ rows have at least $m^{\alpha-o(1)}$ distinct assigned queries.

Take a weak net $Y$ at threshold $\lceil s/2\rceil$ on the input. Its parameter is $m^{2+\alpha+o(1)}$, giving the stated size. For each block $C$,
$$
                         \sum_{z\in Y}d_C(z)>s/2 .                      \tag{3}
$$
Otherwise deleting the union of minimum deletion sets leaves at least half the sites in a hull missing $Y$, by [1816](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#english).

Only one block per row can have positive depth at a query by horizontal separation. Suppress the row at that query if a site of $S_i$ lies at distance less than $m^{-6}$. By (2) of 1821 this costs at most $m^{1+o(1)}$ per query, or $m^{4-\lambda+o(1)}=o(Bs)$ overall. The remaining positive rows at each query are pairwise disjoint.

Choose $U=m^{1+\lambda-o(1)}$ so that $|Y|U=o(Js\min_i\lfloor |S_i|/s\rfloor)$. While any query has remaining depth sum at least $U$ on unassigned blocks, assign it all such blocks with positive remaining depth there. Each step assigns at least $U/s$ blocks and uses that query for the last time. At termination the original depth sum of all unassigned blocks is bounded by the suppressed contributions plus $|Y|U$. Both are $o(Js\min_i\lfloor |S_i|/s\rfloor)$. By (3) only $o(B)$ blocks remain and only $o(J)$ rows can lose half their blocks.

For three ordered blocks the orientation of any three chosen hull points is a convex combination of the orientations of original triples by multilinearity. All signs are strict and equal. Horizontal separation and the strip constraint persist by convexity. At a shared query the intercept difference is at most the slope difference plus $2m^{-100}/100$, giving the claimed slope gap by parameter separation. Two common queries would have abscissas separated by more than $m^{-3}$ and thus force a slope difference $O(m^{-97})$, a contradiction. $\square$

The queries need only avoid the sites in the rows they serve. Neither the existence nor the exclusion of tables in Theorem 1 is claimed here.
