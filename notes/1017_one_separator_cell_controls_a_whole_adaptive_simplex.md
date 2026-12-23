# 1017　有环时只收第一只分隔格，单形经过的其他格不计次数

2026-12-23 UTC · [公共块](1015_a_common_cell_pays_for_undetected_rims_as_well_as_full_sections.md#main) · [树上长路](1016_a_logarithmic_conflict_bound_on_arbitrarily_branching_cell_trees.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一个不要求识别单形的归属规则

取 1016 的固定维凸格、名字、条件抽样与一般位置。允许邻接图任意有环。令
$$
     Z=\sum_C z_C+\#\{\text{小表名字}\},\qquad
     z_C=1+\sum_{\partial_{\rm rel}T_i\cap C\ne\varnothing}q_i.
$$
去掉已知真面。给定小资料，对邻接图作递归顶点分隔。一个含 $s$ 格的节点 $A$ 取至多 $K s^{1-\epsilon}$ 个格作分隔集 $D_A$，余下按连通分支递归，每个孩子至多 $\rho s$ 格。这里 $0<\epsilon\le1,0<\rho<1,K\ge1$ 固定。只要求给定的这棵递归树满足条件。单格节点取自身。下文允许一开始就用邻接图的任意子图，要求每个实际单形所用的格集在这张子图中连通。

大资料上任取开部不遇真面的满维闭单形。由一批格 $J(\sigma)$ 覆盖整只单形，内含全部角的所属格且在图中连通。可取开部实际访问的格，或允许更大的表。每角满足 1016 的固定直线条件。$J$ 第一次碰到 $D_A$ 时，任选一只 $C\in J\cap D_A$ 负责该单形。之前各轮没有碰到分隔集，连通性保证整张 $J$ 都在同一个孩子里。

**定理 1。** 在给定小资料后，有每格一份随大资料改变的价格 $V_C\ge1$，使
$$
 \boxed{\displaystyle
   \mathbb E\left[\sum_C e^{c V_C}\ \middle|\ \mathcal S\right]\le C_0 Z,
 \qquad w_\sigma\le C_0\left(V_C+\sum_{v\ {\rm 角}} b_v\right).}      \tag{1}
$$
第二式对全部实际选择同时成立。$b_v$ 的定义及零费用条件见 1016。常数只依赖维数、固定权界和三个分隔参数。这里不要求单名负载有界，也不付单形所经全部格的总次数。

<a id="node"></a>

## 2　给一整个节点只定一个价

固定节点 $A$。令 $Y_A$ 为其中全部闭格之并，令
$$
         m_A=\sum_{C\in A}(z_C+\#\{\text{本格名字}\}).
$$
由凸集的有限覆盖，$\dim H_1(Y_A;\mathbb F_2)\le |A|^2$。可直接逐格加入，取一份共同多面细分。加入一格造成的一维同调增量至多是它与旧并的交的连通分支数，这是 Mayer–Vietoris 正合列的直接推论。该交是至多 $|A|$ 个凸集的并。空交也满足。原边界概率和至多 $m_A$。

对所有包含于 $Y_A$、名字来自本节点的单形，用 1015，公共块取为当前单形开部实际遇到的一只节点格。$y$ 在两开部内任选，$o$ 固定在该格。对每名把本节点的全部格等权列为允许公共块，区域均用 $Y_A$。三段路合法，因为第一段留在角所属格，第二段在单形中，第三段在公共块内。将本节点的所有单名价格取最大值，扣掉常数倍 $\log(2+m_A)$，正部记为 $X_A$（无名时取零）。由指数矩和并集上界，
$$
           \mathbb E(e^{c_1 X_A}\mid\mathcal S)\le C_1,\qquad
 w_\sigma\le C_2\left(1+\log(2+m_A)+X_A+\sum_v b_v\right).       \tag{2}
$$
这里为每个节点各做一次同时估计，不要求不同节点独立。

<a id="sum"></a>

## 3　分隔格的价格有可求和指数矩

对 $C\in D_A$ 取 $V_C=1+\log(2+m_A)+X_A$。给 $0<\theta<\epsilon$，以下确定性估计是关键，
$$
                 \sum_A |D_A|(2+m_A)^\theta\le C_\theta Z .        \tag{3}
$$
按 $2^j\le s=|A|<2^{j+1}$ 分档。同档各格重复至多常数次，因为到后代时格数按 $\rho$ 衰减。故本档 $\sum s,\sum m_A=O_\rho(Z)$。由 $m_A\ge s\ge1$ 和 Hölder，本档费用至多
$$
 C 2^{-j(\epsilon-\theta)}
      \sum_A s^{1-\theta}m_A^\theta
 \le C'2^{-j(\epsilon-\theta)}Z .
$$
求和得 (3)，再由 (2) 取 $c\le\min(c_1,\theta)$ 得 (1)。$\square$

<a id="load"></a>

## 4　多轮的充分条件

对任一大表，可逐对象要求以固定正概率在小表上成功适用定理。令 $h_C$ 为成功归到本格的单形数。取固定 $s\ge1$，由 (1) 及 1016 的负载比较，若成功概率至少 $\delta$，有
$$
 \mathbb E\sum_{\rm 大}(1+w_\sigma)^s
     \le C_{s,\delta}\mathbb E\left[
          Z+\sum_C h_C\log^s(2+h_C)+
                    \sum_{\sigma\ {\rm 成功}}\sum_v b_v^s\right].  \tag{4}
$$

也可重用同一格做任意多轮。若第 $j$ 轮成功归属的期望总数至多 $CN2^{-\gamma j}$，每格本轮归属数至多 $C2^{Bj}$，且 $\mathbb E Z=O(N)$，则价格项总费用为 $O_s(N)$，不限制轮数。确实按 $V_C\le M(1+j)$ 截断，低处按本轮总数付，高处用 (1) 给 $O_s(N2^{Bj}e^{-cM(1+j)/2})$，取足够大常数 $M$ 即可。每格的确定上限还可放宽为某个 $\lambda>1$ 时
$\mathbb E\sum_C h_{C,j}^\lambda\le CN2^{Bj}$，对截断高处用 Hölder。**以上各处只统计所选的第一只分隔格。** 一只单形横跨很长的链不必在链的每一格都占一个名额。

<a id="english"></a>

## English proof

Fix an interior-disjoint convex layout in the small data. A recursive separator of a node of size $s$ uses at most $K s^{1-\epsilon}$ cells and leaves children of size at most $\rho s$ for constant $\rho<1$. One may work on a subgraph as long as each eligible open-real-empty simplex has a connected set of cells covering it and containing its vertex owners. Assign the simplex to any one of those cells in the first separator met. Until this happens the entire set lies in one child.

For a node $A$, let $m_A$ count cells, names and conditional rim mass with cell multiplicity. The closed union has first Betti number at most $|A|^2$ by adding cells and bounding the number of components of the new overlap with the old union. Apply Note 1015 using this union for every arm, and a uniform prior over cells for the common block. Use any cell meeting the simplex in its interior. The first connector lies in the owner, the middle segment in the simplex and the common end segment in the block. Taking the maximum over names leaves one exponential excess $X_A$ after allowing $O(\log(2+m_A))$.

Give every separator cell of this node the price $1+\log(2+m_A)+X_A$. In each dyadic node-size class, cell counts and masses sum to $O(Z)$, since an individual cell has bounded repetition. For $0<\theta<\epsilon$, Hölder bounds the class contribution to (3) by $O(2^{-j(\epsilon-\theta)}Z)$. Summation proves (1). Taking the actual assignment loads against these exponential prices proves (4). For geometrically decreasing counts and at most exponentially growing loads at a level, truncate the prices at a sufficiently large multiple of the level plus one. The same argument works with an exponentially growing bound on the sum of any fixed powers strictly above one. Only the first assigned separator cells enter this test.
