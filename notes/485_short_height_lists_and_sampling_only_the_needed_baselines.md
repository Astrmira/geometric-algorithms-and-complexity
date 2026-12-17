# 485　高度两表只留对数项，基线只抽实际所需的数量

2026-12-18 · [English proof](#english) · [统一的特殊档表](484_uniform_exception_lists_from_joint_counts_and_minimax.md#main) · [平面分散子集](367_finitely_many_baselines_and_nets_for_dispersed_rows.md#main)

<a id="main"></a>

## 1　只放宽长区间的要求

沿用 484 的 $M,L,z,P,Q$。只看该篇定理 1 的第一条。

**引理 1。** 可以同时取
$$
 |X_i|=O(P),\qquad |D_i|+|H_i|=O(L),\qquad
 \text{剩余不交数}=O((1+z)Q).                                    \tag{1}
$$
只有按横坐标排除的档号需要保留 $P$ 这一量级的上限。

**证明。** 在 [484 §4](484_uniform_exception_lists_from_joint_counts_and_minimax.md#long) 单独把条件比例的门槛从 $1-\eta$ 改成 $3/4$。长区间两端仍落在主格中，两边的外部比例都至多 $1/4$。这一部分的总加权费用降为 $O(ML)$。[484 §3](484_uniform_exception_lists_from_joint_counts_and_minimax.md#short) 保持原样，仍要求每个区间至少有一个端点落在外部比例至多 $\eta=e^{-z/4}$ 的主格中。

分裂树中，若两侧各有孩子，各取其中一项，两边的外部比例都至多 $\eta$。若只有一个孩子，必有长区间当场停止，下一环境重的比例至多 $1/4$。因而 [483 §2](483_paying_for_opposite_branches_when_one_interval_can_stop.md#sum) 的归纳上界改成
$$
                         200(1+z)m_v^\beta-8,\qquad \beta=(\log 2)/z.
$$
双孩子情形原来的证明不变。单孩子时忽略过边费用，因 $200(1+z)(1-4^{-\beta})>1$，仍能吸收一次停止。空孩子时显然。故 484 的逐行不等式中第一项只需改成 $200(1+z)Q$。

设 $C_i^X,C_i^D,C_i^H$ 为三个费用总数。极小极大时以 $C_i^X/P+(C_i^D+C_i^H)/L$ 为代价，加权平均仍为 $O(1)$，故可同时取得 (1)。$\square$

<a id="sample"></a>

## 2　按同一标号上的区间选择少量记录

给定 $n$ 个标号 $(t_u,y_u)$，$t_u>0$。有有限多行 $F$，每行由一条基线 $g_F(t)=a_Ft+b_F$ 和 $k$ 个互异标号组成。只用 $h_{Fu}=y_u-g_F(t_u)>0$ 的关联。记 $M\ge2$ 为**抽样大小**，$L,P,Q$ 均对 $M$ 计算，原始基线数不受此限。

**定理 2。** 存在绝对常数 $C_1$ 使得若
$$
       Mk\ge C_1 n (1+z)Q,                                      \tag{2}
$$
且每行每个 $[t_u]$ 档至多 $k/(C_1P)$ 项，每个 $[h_{Fu}/t_u]$ 和 $[h_{Fu}]$ 档各至多 $k/(C_1L)$ 项，就能在记录 $(u,a)$ 上分配总重至多 $8Mk$ 的非负有理权重，使每行 $F$ 至少有重量 $k$ 的记录满足
$$
           u\in F,\qquad a_F\le a\le(y_u-b_F)/t_u .               \tag{3}
$$
$a$ 可只用该标号各区间的端点。同一标号上的总重量不另外设限。

**证明。** 看以行为一方、有限记录为另一方的零一矩阵，矩阵元为 (3) 的指示量。若所需权重不存在，有限极小极大给出行上的概率分布，使每个记录被随机行包含的概率小于 $1/(8M)$。有理权重的要求不影响结论，因为是有理系数有限线性规划。

独立有放回地抽 $M$ 行，保留副本编号。固定某次抽到的行，在它的一个标号上，每个端点被任何指定的另一次抽样包含的条件概率都小于 $1/(8M)$。对该标号上的每对相交闭区间，至少一个端点被另一方包含。因此将每个标号上相交的无序对数求和，期望小于
$$
                         2Mk(M-1)/(8M)<Mk/4 .
$$
固定一份达到此界的抽样，每个冲突删去一个关联，于是各标号上的剩余区间两两不交，合计至少 $3Mk/4$ 项。

对这 $M$ 条带副本编号的基线使用引理 1，按原行分散条件，特殊档共删至多 $Mk/4$ 项，只需 $C_1$ 足够大。余下至少 $Mk/2$ 项，但按标号计算又至多 $O(n(1+z)Q)$，与 (2) 矛盾。$\square$

<a id="segment"></a>

## 3　从加权记录到共同直线

若原行共用至多 $B$ 条基线，则每份 $(u,a)$ 令 $b=y_u-t_ua$，在全部基线的斜率和截距上分别建中位数搜索树。把搜索 $a,b$ 的两条路径上的键配对，给每个键对 $(a',b')$ 对应的点 $(t_u,a't_u+b')$ 同一份重量。总重 $O(Mk\log^2(2B))$。

如 [365 §4](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#median)，对每条满足 (3) 的记录，都有一个键对同样在该行基线参数的两条搜索路径上，且
$$
                     g_F(t_u)\le a't_u+b'\le y_u .
$$
每行可用的键对只有 $O(\log^2(2B))$ 个。故对每行，至少一条直线在这些竖段内收集到 $\Omega(k/\log^2(2B))$ 的重量。这些点的最小包含线段落在竖段并集的凸包内。逐条键对直线按横坐标放置加权分位点，便以 $O(M\log^4(2B))$ 个点同时击中各行的上述凸包。可将有理权重统一乘成整数后按重数取分位，所需点数只看总重与门槛之比。

这里的 $B$ 只进入多对数，决定 $P,Q$ 的是 $M$。这一差别在 $B$ 接近 $R^2$、$M$ 接近 $R$ 时会改变平方根指数的首项。

<a id="english"></a>

## English proof

Use $M,L,z,P,Q$ of [484](484_uniform_exception_lists_from_joint_counts_and_minimax.md#english) with $z\ge8$. In its first assertion one can take
$$
 |X_i|=O(P),\qquad |D_i|+|H_i|=O(L),\qquad
 \text{residual packing number}=O((1+z)Q).
$$
Indeed, only for the additional long-interval charges, lower the required conditional fraction from $1-\eta$ to $3/4$, with $\eta=e^{-z/4}$. Both endpoints of a long interval still belong to main cells, now with outside fractions at most $1/4$. The extra total weighted cost becomes $O(ML)$. Keep the first list's test that every interval has at least one main endpoint with outside fraction at most $\eta$.

At a node with both children, each side has a member belonging to just its own main cell. Both outside fractions are thus at most $\eta$. With just one child a long interval must stop, and the child's ambient ratio is at most $1/4$. Change the inductive bound of [483](483_paying_for_opposite_branches_when_one_interval_can_stop.md#english) to $200(1+z)m_v^\beta-8$, $\beta=(\log 2)/z$. The binary case is unchanged. In the unary case ignore the edge cost and use $200(1+z)(1-4^{-\beta})>1$. Thus the row bound starts with $200(1+z)Q$. In the minimax step use $C_i^X/P+(C_i^D+C_i^H)/L$ for the three total charges. Its weighted mean remains bounded, proving the refined budgets.

**Sampling.** Give $n$ labels $(t_u,y_u)$ with $t_u>0$. Each of finitely many rows $F$ specifies an affine function $g_F(t)=a_Ft+b_F$ and $k$ distinct labels with $h_{Fu}=y_u-g_F(t_u)>0$. Now $M\ge2$ is a sample size, independent of the number of original rows. Suppose for a sufficiently large absolute $C_1$ that $Mk\ge C_1 n(1+z)Q$, and each row has at most $k/(C_1P)$ entries per dyadic bin of $t_u$ and at most $k/(C_1L)$ per bin of either $h_{Fu}/t_u$ or $h_{Fu}$. There are nonnegative rational weights of total at most $8Mk$ on records $(u,a)$ such that each row has weight at least $k$ satisfying
$$
                    u\in F,\qquad a_F\le a\le (y_u-b_F)/t_u.
$$
Only interval endpoints at the given label are needed for $a$.

Otherwise finite minimax for the row-record indicator matrix gives a distribution on rows with inclusion probability below $1/(8M)$ for each record. Rational weights suffice by rational linear programming. Draw $M$ independent rows with replacement, distinguishing the copies. Condition on one draw. Each of its two endpoints at a label has probability below $1/(8M)$ of being covered by a specified other draw there. Every pair of intersecting closed intervals contains such an endpoint. The expected total number of conflicting pairs over labels is at most $2Mk(M-1)/(8M)<Mk/4$. Fix a sample meeting this bound and remove one incidence per conflict. At least $3Mk/4$ incidences remain with disjoint intervals at each label. Apply the refined budgets to the $M$ copies. The dispersion conditions lose at most $Mk/4$ further incidences for large $C_1$, leaving at least $Mk/2$ but at most $O(n(1+z)Q)$, a contradiction.

**Piercing.** If the original rows use at most $B$ baseline functions, build the two median search trees for their slopes and intercepts as in [365](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#english). For a record $(u,a)$ search for $a$ and $b=y_u-t_ua$. For every pair of path keys $(a',b')$ give $(t_u,a't_u+b')$ the record's weight. The total is $O(Mk\log^2(2B))$. Each covered record for a row supplies a pair also on the baseline's search paths, with $g_F(t_u)\le a't_u+b'\le y_u$. Only $O(\log^2(2B))$ pairs are possible for the row. One line therefore collects weight $\Omega(k/\log^2(2B))$ on these vertical segments. Their convex hull contains the spanning segment of the collected points. Weighted quantiles along each key-pair line hit all these hulls with $O(M\log^4(2B))$ points in total. Rational weights may be scaled to integers. Only $M$ enters the expressions for $P,Q$, while the original list size $B$ enters polylogarithmically. $\square$
