# 1702　先生成一部分，增长迟缓时改从更小的稠密图生成

2026-12-26 UTC · 手册第 2 问 · [共同切分](1690_a_single_logarithm_in_the_cubic_seed_bound_up_to_iterated_logs.md#main) · [原有轮数界](1692_quadratic_inverse_degree_cost_without_logarithms_in_secant_graphs.md#main) · [有限轮传播](1701_disjoint_dense_subgraphs_and_the_labels_reaching_each_vertex.md#main) · [应用](1703_a_subpower_of_the_double_logarithm_in_the_planar_weak_net_upper_bound.md#main) · [English proof](#english)

<a id="main"></a>

**定理。** 在简单双向割线图上，$n$ 是顶点数，$nd$ 是边数，$Z=\log_2(2n),\ Y=\log_2(2Z),\ M=n/d^3$。假设 $d\ge2 Z^{100}$，且任何占顶点比例 $x$ 的集合所含内部边比例至多 $x^{11/10}$。用两邻居规则生成**全图**，可以实现下列两行中的至少一行，$S$ 为种子数，$h$ 为轮数。
$$
\begin{array}{c|cc}
 &S&h\\ \hline
 \text{快}&CM\exp(C\sqrt Y)&\exp(C\sqrt Y)\\
 \text{慢}&CM Z^{-4}&CZ Y^2
\end{array}                                                         \tag{1}
$$
特别地 $S(1+h)\le CM\exp(C\sqrt Y)$。对大图成立即可，有界规模可增大常数。

## 1　预先分层

用 [1690 第 1、2 节](1690_a_single_logarithm_in_the_cubic_seed_bound_up_to_iterated_logs.md#main) 和 [1692 第 4 节](1692_quadratic_inverse_degree_cost_without_logarithms_in_secant_graphs.md#main) 的分层，改为
$$
 t_0=Z^{100},\quad t_{j+1}=2t_0(t_j/t_0)^{11/10},\quad
 a_j=\epsilon t_j/(j+1)^3,\qquad\lambda=\epsilon/Z .
$$
取所有满足 $t_{j+1}\le d$ 的 $j\ge0$，其上另加一层根，根的 $t_j$ 改为 $d$。共 $O(Y)$ 层。对每个非底层都有
$$
          t_j/t_0\le 2^{21/10}(t_{j-1}/t_0)^{121/100}.                \tag{2}
$$
根满足原来所需的 $x^{1+1/Z}$ 条件。每个第 $j$ 层余块 $P$ 满足
$$
 v_P\le C(j+1)M t_j^3,\qquad \min\deg P\ge a_j,\qquad
           |\partial_P U|\ge\lambda b\log_2(V/b),                    \tag{3}
$$
其中 $v_P$ 为顶点数，$V$ 为总体积，$b$ 为割的两侧中较小的体积。体积按本块度数和计。根为原图。子块是父块子图，同父各子块的边不交。可以标出一批可用块，包括根，使每个可用非底块的可用子块至少保留父块边数的 $\rho_j=\epsilon/(j+1)^2$。

具体地，[1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) 各层两参数取 $n^{1/3}t_j/d$，用固定大截尾加 $10j$，按本级及以上各级名字合并。切分损失至多 $nd/8$，每级顶点副本总数至多 $C(j+1)nd/t_j$。自顶向下剥去低度点并切开不满足 (3) 的割。每条边端沿嵌套块的体积对数计费之和至多 $2\lambda Z$，故总切割及剥离损失为 $O(\epsilon nd)$。底块都可用，逐层用 $\rho_j$ 检验父块。若根不可用，沿每条底边向上首个不可用祖先计数，全部底边至多 $nd\sum\rho_j$，矛盾。这里 $\epsilon$ 取充分小的固定正数。

由 [1690 第 1 节](1690_a_single_logarithm_in_the_cubic_seed_bound_up_to_iterated_logs.md#main)，一旦在 $P$ 的已知体积达到 $8v_P/\lambda$，$O(ZY)$ 轮内可生成整个 $P$。以下只在种子费用足够小时用这一轮数。

## 2　每层只取一个大子块，或直接用慢方案

在每个可用块 $P$ 上，目标为生成至少 $v_P Z^{-20}$ 个顶点。慢方案会生成整块。沿一个子块向下时，两种方案择一带回，费用都以根的 $M$ 计算。到底层直接用 [1701 式 (1) 第二行](1701_disjoint_dense_subgraphs_and_the_labels_reaching_each_vertex.md#main) 生成全块，由 (3) 得快方案的费用。

若 $P$ 在第 $j\ge1$ 层，置
$$
          k_P=\frac{128v_P}{\lambda a_j}.
$$
若有可用子块顶点数至少 $Z^{20} k_P$，只进入该块。返回时在 $P$ 至少已知 $k_P$ 个顶点，体积至少 $128v_P/\lambda$。若子块采用慢方案，用体积结论即可。若为快方案，用下一节。

若无此大子块，收集顶点不交的返回图至其并 $U$ 在 $P$ 的体积达到 $128v_P/\lambda$。在此之前，$|U|<k_P$，与 $U$ 相接的边数小于 $\rho_j |E(P)|/4$，由 $\lambda a_j\rho_j\gg1$ 即知。总有可用子块删掉 $U$ 后还余一半以上的边。用 1692 式 (4) 第一行在其余图中选一个返回图，下传的边数除以顶点数下界取 $a_{j-1}/4$。把返回图全部顶点加入 $U$。最后一次大小至多 $Z^{20}k_P$。所有返回图可并行生成，轮数 $O(ZY^2)$，种子数至多
$$
 C Z\frac{2Z^{20} k_P}{a_{j-1}^3}
 \le CM Z^{22}(j+1)^{13}\frac{t_j^2}{t_{j-1}^3}
 \le CM Z^{-4}.                                                       \tag{4}
$$
末步用 (2)，尺度商至多 $C Z^{-100}(t_{j-1}/t_0)^{-29/50}$。随后按慢方案生成整块。

## 3　迟缓的一步给出替代清单

现从大子块快方案返回，已知集 $U$ 体积至少 $128v_P/\lambda$。若 $x=|U|/v_P<Z^{-20}$，计算一轮后的 $U^+$。只要
$$
                         |U^+|\ge v_P x^{9/10}                      \tag{5}
$$
便做这一轮。连续成功至多 $O(Y)$ 轮已达到目标，因为 $\log(1/x)$ 每步至多剩九成。

若 (5) 失败，**重新选择起步图**。先前为到达 $U$ 所需的种子和轮数都不再计入新清单。记 $v=v_P,\ u=|U|,\ w=|U^+|$，$U$ 的体积为 $B$。从 $U$ 到 $P\setminus U^+$ 至多 $v$ 条边，因此 $U^+$ 内部边数 $e\ge(B-v)/2$，且 $B\ge a_j u$。在 $U^+$ 中重复以下操作，直到余边数低于 $e/2$。在余图中用 1692 式 (4) 第一行选返回图，传入 $e/(2w)$，随后连同其顶点删掉。所得各图不交，并行轮数 $O(ZY^2)$。它们的并在 $P$ 的体积至少为已删边数 $e/2\ge8v/\lambda$，这里计入了被删的跨边。种子总数至多
$$
       C Z w^4/e^3
       \le C Z (v/a_j^3) x^{3/5}
       \le CM Z(j+1)^{10}Z^{-12}
       \le CM Z^{-4} .                                                \tag{6}
$$
故可从这些图出发按慢方案生成整个 $P$。关键是 (5) 失败时 $w<vx^{9/10}$，给了 (6) 中的正幂节省。

整条链至多从快改慢一次。若一直快，向上增加 $O(Y^2)$ 轮。若出现慢方案，在 (4) 或 (6) 处只调用一次并行的 1692，向上每层增加 $O(ZY)$ 轮。因而种子费用没有随层数相乘，所得轮数也在 (1) 内。

## 4　根上完成

快方案到根时已知比例至少 $Z^{-20}$。写 $x$ 为已知比例，$y$ 为下一轮已知比例。最小度至少 $d$，由内部边的比例条件有 $y^{11/10}\ge(x-1/d)/2$。故 $O(Y)$ 轮内到达固定正比例。已知与未知比例都有固定下界时，跨边占比也有固定下界，去掉不能用于更新的至多 $n$ 条，下一轮已知集合中比原有内部边多出固定比例的边。故经常数轮便使未知比例足够小。若此比例为 $z$，下一轮未知顶点在当前未知集中各有至少 $d-1$ 个邻居，故下轮未知比例至多 $2d z^{11/10}/(d-1)$。再用 $O(Y)$ 轮即生成全部。$\square$

<a id="english"></a>

# Fast partial generation or a smaller dense subgraph

**Theorem.** Let a simple bipartite graph with two secant representations have $n$ vertices and $nd$ edges. Set $Z=\log_2(2n)$, $Y=\log_2(2Z)$ and $M=n/d^3$. Assume $d\ge 2Z^{100}$ and that every vertex fraction $x$ spans at most fraction $x^{11/10}$ of the edges. With two known neighbors required, the whole graph admits at least one of the two schedules in (1). In particular $S(1+h)\le CM\exp(C\sqrt Y)$.

**Proof.** Use the hierarchy of [1690](1690_a_single_logarithm_in_the_cubic_seed_bound_up_to_iterated_logs.md#main) with the common cut budget of [1692](1692_quadratic_inverse_degree_cost_without_logarithms_in_secant_graphs.md#main). Start at $t_0=Z^{100}$ and take $t_{j+1}=2t_0(t_j/t_0)^{11/10}$. Use levels with $t_{j+1}\le d$, followed by the root at scale $d$. There are $O(Y)$ levels and (2) includes the last step. Take $a_j=\epsilon t_j/(j+1)^3$, $\lambda=\epsilon/Z$, $\rho_j=\epsilon/(j+1)^2$.

For clarity, [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) at both parameters $n^{1/3}t_j/d$ with cutoff a large constant plus $10j$ gives the size bound (3) after refining by coarser names. It loses at most $nd/8$ edges and uses at most $C(j+1)nd/t_j$ vertex copies per level. Work downwards, peeling below $a_j$ and splitting cuts that fail (3), where $b$ is the smaller volume and $V$ the total volume of the current graph. The edge-end charges telescope over all nested levels to at most $2\lambda Z$ per end. Thus peeling and splitting lose $O(\epsilon nd)$ edges. The root already satisfies the required fraction bound with exponent $1+1/Z$. Mark the bottom blocks usable and each parent usable if usable children preserve at least edge fraction $\rho_j$. Otherwise charging each bottom edge at its first unusable ancestor would bound all bottom edges by $nd\sum\rho_j$ if the root were unusable. Choose $\epsilon$ sufficiently small. By 1690, once known volume in $P$ reaches $8v_P/\lambda$, all of $P$ takes $O(ZY)$ further rounds, where $v_P$ denotes its vertex count.

The target in each usable $P$ is only $v_P Z^{-20}$ known vertices. A slow schedule always returns the whole block. At the bottom, [1701, second bound](1701_disjoint_dense_subgraphs_and_the_labels_reaching_each_vertex.md#main) generates the whole block within the fast bounds by (3). At level $j\ge1$ put $k_P=128v_P/(\lambda a_j)$. If a usable child has at least $Z^{20}k_P$ vertices, descend only into it. It returns at least $k_P$ known vertices in $P$, with volume at least $128v_P/\lambda$. For a slow return use the volume bound. For a fast one proceed as below.

If all usable children are smaller, accumulate disjoint returned graphs until their union has volume at least $128v_P/\lambda$ in $P$. Prior to this the union has size below $k_P$ and meets fewer than $\rho_j|E(P)|/4$ edges. Some usable child retains over half its edges outside the union. Use the first bound of (4) in 1692 on that remainder with input edge-to-vertex ratio $a_{j-1}/4$, adding the returned graph to the union. The final addition has size at most $Z^{20}k_P$. These graphs take $O(ZY^2)$ parallel rounds and their total seed count satisfies (4) above by (2). Complete $P$ using the slow schedule.

For a fast return from a large child let $U$ be the known set. While $x=|U|/v_P<Z^{-20}$, compute the next set $U^+$. If (5) holds, make the update. Only $O(Y)$ successful rounds are needed since the log inverse fraction shrinks by a constant factor.

If (5) fails, replace the entire schedule used to reach $U$. Write $v=v_P$, $u=|U|$, $w=|U^+|$, $B=\operatorname{vol}_P(U)$. The induced edge count $e$ on $U^+$ is at least $(B-v)/2$, since at most $v$ edges leave $U$ for vertices still unknown. Also $B\ge a_j u$. While at least $e/2$ edges remain in $U^+$, apply the first bound of (4) in 1692 with input ratio $e/(2w)$ and remove the returned vertices. The returned graphs are disjoint. The volume of their union in $P$ is at least the deleted edge count $e/2\ge8v/\lambda$, including edges across the deletions. Their parallel schedules take $O(ZY^2)$ rounds. Their total seed count obeys (6) since $w<vx^{9/10}$ and $x<Z^{-20}$. This starts a slow schedule for all of $P$.

The chain changes from fast to slow at most once. A wholly fast chain adds $O(Y^2)$ rounds. A slow chain uses the parallel calls in either (4) or (6) once and adds $O(ZY)$ rounds per level. There are no multiplicative losses across levels.

Finally a fast return at the root starts with fraction at least $Z^{-20}$. If $x,y$ are successive known fractions, minimum degree at least $d$ gives $y^{11/10}\ge(x-1/d)/2$. This reaches a fixed fraction in $O(Y)$ rounds. When both fractions of known and unknown vertices are bounded below, a fixed fraction of edges crosses the cut. All but at most $n$ of these become internal to the known set, so only constantly many rounds occur in this range. From small unknown fraction $z$, the next unknown fraction is at most $2d z^{11/10}/(d-1)$ since each remaining vertex has at least $d-1$ neighbors in the previous unknown set. This finishes in $O(Y)$ more rounds. $\square$
