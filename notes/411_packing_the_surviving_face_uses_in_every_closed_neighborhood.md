# 411　删去线性次面边使用后，每个闭邻域都能装下

2026-12-17 · [English proof](#english) · [投影估计](410_projecting_a_face_walk_onto_a_subarrangement.md#main) · [支配估计](407_single_faces_charged_by_actual_intersecting_cliques.md#dominate) · [早先的中等次数区间](185_sharp_average_cuttings_and_intermediate_degrees.md#window)

邻域筛选及随机标记去掉高端的做法已有 [351 §2、§4](351_sparse_recurrent_crossings_on_a_single_face.md#remove)。该文用平均相交次数。本篇把 [407](407_single_faces_charged_by_actual_intersecting_cliques.md#dominate) 的相交团尺度接到同一方法上，并对原面上各段的全部使用计重。两种尺度可以逐表取小。

<a id="main"></a>

## 1　一次删除，同时限制所有邻域内的重数

固定一张线段排列面 $F$，线段数 $s$。对实际段交图 $G$，写 $N[v]$ 为闭邻域，$N[D]=\bigcup_{v\in D}N[v]$。$f_u$ 为 $F$ 沿段 $u$ 走过的有向边次数。取固定整数 $i\ge1$，$B=L_i(2+\omega(G))$，$L_i$ 如 [183](183_dominating_segments_and_single_face_complexity.md#result)。

**定理 1。** 可删去一批段的全部使用，满足
$$
 \boxed{\displaystyle
   \sum_{u\ {\rm deleted}} f_u=O_i(s),\qquad
   \max_{v\in G}\ \sum_{\substack{u\in N[v]\\u\ {\rm kept}}} f_u=O_i(B).} \tag{1}
$$
这里 $v$ 遍历原图，允许 $v$ 自身已删。删去的是原面上记账的次数，不重画面。

**证明。** 对任意 $D$，只保留 $N[D]$ 时，$D$ 支配该子族。由 [407 式 (3)](407_single_faces_charged_by_actual_intersecting_cliques.md#dominate) 及 [410 式 (1)](410_projecting_a_face_walk_onto_a_subarrangement.md#main)，固定常数 $C_i\ge1$ 使
$$
                 \sum_{u\in N[D]} f_u\le C_i(s+B|D|).                    \tag{2}
$$
只要存在仍有超过 $2C_i B$ 次剩余使用的闭邻域，就选其中心并抹去该邻域尚余的所有使用。中心组成 $D$，共抹去 $M$ 次。每个中心只需选一次。若 $D$ 非空，则 $M>2C_iB|D|$。由 (2) 有 $M\le C_i s+M/2$。停机时即得 (1)。这里从未假定一条段的使用次数彼此独立。$\square$

**次数后果。** 交换 (1) 的两重计数，剩下的 $\sum f_u(1+\deg u)$ 至多 $O_i(sB)$。因此对固定 $b>0$，
$$
              \sum_{\deg u\ge b B} f_u=O_{i,b}(s).                          \tag{3}
$$
亦可直接在固定的 $F$ 上以概率 $1/B$ 标记每段并用 (2)。次数至少 $b B$ 的每一次使用都以至少 $1-e^{-b}$ 的概率落在所标闭邻域的并里。这样无需让所有高次段同时被覆盖。

<a id="sample"></a>

## 2　抽样之前选定要删的段

沿用 [408](408_sampled_clique_profiles_for_three_dimensional_cuttings.md#main) 的一份开缝表 $V$，每标签至多两段，同标签不交。$n$ 个可能标签独立以概率 $p$ 抽取，$r=np\ge1$。对 $u\in V$，令 $d_u$ 为与 $u$ 相交的不同标签数，$x_u=pd_u$。置
$$
                 B_0=L_i(2+\min\{\omega(G),\lceil r\rceil\}).
$$
取任意固定 $A\ge1$ 和 $b>0$。样本中可以任选一张面，允许事后选择。未入样段的 $f_u$ 取零。则
$$
           \mathbb E\sum_{u:\ x_u\le A\ {\rm or}\ x_u\ge b B_0}
                         f_u=O_{i,A,b}(p|V|).                              \tag{4}
$$

**证明。** 条件于 $u$ 入样，相交的入样标签数 $Z_u$ 服从均值 $x_u$ 的二项分布。样本度至多 $2Z_u$，故 $f_u\le 2(1+2Z_u)$。这处理低端。样本标签数超过 $4r$ 时，仍在 $u$ 入样条件下，标签数由 $1+\operatorname{Bin}(n-1,p)$ 给出。二项上尾与二阶矩的平方根相乘，得该事件上 $f_u$ 的条件期望贡献为 $O((1+r)e^{-c r})=O(1)$。调常数包括有界 $r$。

其余样本的 $L_i(2+\omega(G[R]))\le C'_i B_0$，因为团中标签各不相同。对 $x_u\ge b B_0$ 且 $Z_u\ge x_u/2$ 的所有使用，在**固定样本**中同时用 (3)，其中 $b$ 换为 $b/(2C'_i)$。对剩下的高端，条件于 $u$ 入样，
$$
     \mathbb E[f_u\,{\bf1}_{Z_u<x_u/2}\mid u\ {\rm retained}]
                         \le 2(1+x_u)e^{-x_u/8}=O(1).
$$
逐段加上入样因子 $p$。固定样本的线性项取期望也只付 $p|V|$，得 (4)。$\square$

**两种尺度取小。** 记 $J$ 为全表相交对数，非空时 (4) 的 $B_0$ 可进一步换为
$$
             B_*=\min\{B_0,L_i(2+pJ/|V|)\}.
$$
第二个参数用 [351 §4](351_sparse_recurrent_crossings_on_a_single_face.md#sample)。当样本中相交的标签数至少为 $bL_i(2+pJ/|V|)/2$ 时，该文标记覆盖概率下界换为 $1-e^{-b/2}$。交点数改为有向边数只需常数倍及线性端点项。静态式 (1) 也可取 $B=\min\{L_i(2+\omega),L_i(2+J/s)\}$，在本篇式 (2) 中并用 [289 式 (1)](289_localizing_the_cost_of_a_dominating_family.md#main) 即可。

这里删除高端的起点是 $b B_*$，可以任意指定常数 $b>0$。[185 §3](185_sharp_average_cuttings_and_intermediate_degrees.md#window) 用的是 $8B\log(2+B)$。更重要的是，(4) 直接估计原样本面上由这些段产生的使用，允许保留其余交点的具体位置。

<a id="english"></a>

## English proof

The neighborhood selection and marking method of [351, §§2 and 4](351_sparse_recurrent_crossings_on_a_single_face.md#remove) uses average intersection counts. Here we apply that method at the clique scale of [407](407_single_faces_charged_by_actual_intersecting_cliques.md#dominate), keeping the multiplicity of the original uses. The smaller scale can be chosen table by table.

Fix a face $F$ of an arrangement of $s$ segments. Let $G$ be their intersection graph, $f_u$ the number of oriented edges of $F$ supported by $u$, $N[v]$ a closed neighborhood, $N[D]$ the union of the neighborhoods centered at $D$, and $B=L_i(2+\omega(G))$ for fixed $i\ge1$ as in [183](183_dominating_segments_and_single_face_complexity.md#result).

**Packing.** Discard all uses of certain segments at total cost $O_i(s)$ so that the surviving uses in every original closed neighborhood total $O_i(B)$, including neighborhoods of discarded segments. Keep the original face throughout.

On the subfamily $N[D]$ the marks $D$ dominate. By [407, (3)](407_single_faces_charged_by_actual_intersecting_cliques.md#dominate) and [410, (1)](410_projecting_a_face_walk_onto_a_subarrangement.md#main),
$$
                  \sum_{u\in N[D]} f_u\le C_i(s+B|D|).
$$
As long as a closed neighborhood carries more than $2C_i B$ remaining uses, add its center to $D$ and discard all remaining uses in that neighborhood. For the total $M$ discarded we have $M\le C_i s+M/2$. This proves the claim. Double counting bounds the sum of $f_u(1+\deg u)$ over surviving supports by $O_i(sB)$. Hence the original uses on supports of degree at least $b B$ cost $O_{i,b}(s)$ for any fixed $b>0$. Alternatively, mark segments independently at rate $1/B$. Every such use is covered with probability at least $1-e^{-b}$, so the same conclusion follows by expectation.

**Predetermined degrees.** Use one slit table $V$ of [408](408_sampled_clique_profiles_for_three_dimensional_cuttings.md#main) with at most two disjoint pieces per label. Sample $n$ labels at rate $p$, $r=np\ge1$. Let $d_u$ count the distinct labels meeting $u$, $x_u=pd_u$, $B_0=L_i(2+\min\{\omega(G),\lceil r\rceil\})$. For any face chosen after sampling, with absent pieces contributing zero, the expected total use on $x_u\le A$ or $x_u\ge b B_0$ is $O_{i,A,b}(p|V|)$ for fixed $A\ge1$ and $b>0$.

Given retention of $u$, the number $Z_u$ of sampled neighboring labels is binomial of mean $x_u$ and $f_u\le2(1+2Z_u)$. This covers the low end. If the sample has more than $4r$ labels, its conditional contribution per retained segment is $O((1+r)e^{-cr})$ by the binomial upper tail for $1+\operatorname{Bin}(n-1,p)$ and Cauchy–Schwarz. Otherwise the sample clique parameter is at most $C'_i B_0$ since a clique uses distinct labels. On the high end with $Z_u\ge x_u/2$ use the deterministic degree estimate on the whole realized sample with $b/(2C'_i)$. The other high-end uses contribute at most $2(1+x_u)e^{-x_u/8}$ per retained segment by the lower tail. Multiplying by $p$ and adding the expected sample size proves (4). For nonempty tables with $J$ intersecting pairs one can take $B_*=\min\{B_0,L_i(2+pJ/|V|)\}$ by [351, §4](351_sparse_recurrent_crossings_on_a_single_face.md#sample), using a marking probability of coverage at least $1-e^{-b/2}$ at the sampled threshold. Charging directed uses adds only constant multiplicity and a linear endpoint term. In the deterministic bound take the minimum with $L_i(2+J/s)$ by [289, (1)](289_localizing_the_cost_of_a_dominating_family.md#main). This charges the actual uses and replaces the upper endpoint $8B\log(2+B)$ of [185](185_sharp_average_cuttings_and_intermediate_degrees.md#window) by $bB_*$.
