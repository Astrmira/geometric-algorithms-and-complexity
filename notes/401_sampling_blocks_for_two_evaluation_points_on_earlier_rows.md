# 401　只抽约八分之五次幂个块，为先前行找到两个求值点

2026-12-17 · [English proof](#english) · [块内恢复](400_recovery_inside_cells_near_the_incidence_exponent.md#main) · [不平衡关联界](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) · [连线精度](398_stable_join_and_intersection_at_local_horizontal_radii.md#main)

<a id="main"></a>

## 1　先确定可选的行，再指定哪些清单要命中

用 400 的行表和分块。行长 $m$，标号数 $N$ 和行数 $J$ 均为 $m^{3+o(1)}$，总出现数 $I=Jm$。有至多 $m^{2+o(1)}$ 个块，每块大小至多 $m^{1+o(1)}$，关联至多 $m^{2+o(1)}$ 行，各非空行块交至多有 $c=m^{o(1)}$ 个**已获估计**的出现。共 $I-o(I)$ 次出现有估计。记精度为 $(M,W_{iu})$，$W_{iu}$ 是整行的第 $K$ 近横距，$K=o(m)$。仅在选取一个块时，才支付该块的种子费用并使用该块的估计。

**定理 1。** 可标出 $I-o(I)$ 次出现作为求值目标。随后任意给定至多 $m^{O(1)}$ 份清单，每份有一个标号 $u$ 和至少 $m^{1-o(1)}$ 条不同的行 $i$，要求 $(i,u)$ 均为已标目标。给定固定 $\xi>0$，选择至多
$$
                              m^{5/8+\xi}                          \tag{1}
$$
个块，就能同时满足每份清单的下述要求。

在清单中找到一行 $i$，用所选块中该行的两个标号 $v,z$ 的估计点连线，所得 $g$ 满足
$$
               |g'-s_i|\le100 M H_i,\qquad
           |g(x_u)-y_u|\le300 M H_i\, {\rm diam}_x(S_i).           \tag{2}
$$
其中 $M$ 至多为固定多项式。求值目标本身不必在所选块内，计算只输出直线，不需要读入 $x_u$。

<a id="bound"></a>

## 2　排除关联过多的单块和双块

以下称有估计的项为可用项，记其块为 $D(v)$。记 $j_D$ 为在块 $D$ 有可用项的行数，$j_{DE}$ 为在两块都有可用项的行数，取有序块对，允许 $D=E$。于是
$$
                 \sum_D j_D\le Jm,\qquad
                      \sum_{D,E} j_{DE}\le Jm^2.                  \tag{3}
$$
对 $(u,D)$ 定义 $d(u,D)$ 为含 $u$ 且在 $D$ 有可用项的行数，$d(u,D,E)$ 同理。$u$ 自身可为原表中的任一项。

考虑四元组 $(u,i,v,z)$，其中 $u\in S_i$，$v,z$ 是本行的可用项，块分别为 $D,E$。存在门槛
$$
    A=m^{1/2+o(1)},\qquad B=m^{3/2+o(1)},\qquad C=m^{1/4+o(1)}
$$
使得除 $o(Jm^3)$ 份四元组外，均有
$$
       d(u,D),d(u,E)\le A,\qquad j_{DE}\le B,\qquad
                              d(u,D,E)\le C.                       \tag{4}
$$
下面各门槛中的次幂余量可以具体选择。取 $q=m^{o(1)}$ 趋向无穷，支配 $\log(2m),c,J/m^3,m^3/J,N/m^3$，以及块数、最大块大小、最大 $j_D$ 分别除以 $m^2,m,m^2$ 的比。令
$$
                 A=m^{1/2}q^{20},\quad B=m^{3/2}q^{30},
                                  \quad C=m^{1/4}q^{40}.
$$

* 固定 $D$，以 $j_D$ 条行在原表上用 [397 式 (3)](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main)。违反第一项的四元组，按 $D$ 求和，至多为
$$
            O\left(cm\sum_D(j_D+j_D^2\log(2J)/A^2)\right)
                          =o(Jm^3).
$$
因为每条行在 $D$ 中只有 $c$ 个以内的可用项，另一个位置至多有 $m$ 种。$E$ 同理。

* 固定 $D$，取所有 $j_{DE}>B$ 的 $E$，至多有 $m j_D/B$ 个。其并集标号数 $U$ 至多为 $m^{5/2}q^{-28}$。这 $U$ 个标号与 $j_D$ 条行的关联数由 397 式 (2) 至多为
$$
               j_D+O\big(U\log(2J)+(U j_D)^{2/3}
                                      (\log(2J))^{1/3}\big).
$$
每份关联选 $v,u$ 至多 $cm$ 种。再对至多 $m^2 q$ 个 $D$ 求和，仍为 $o(Jm^3)$。这一步使用了标号数可大于行数的版本。

* 对余下各块对，违反最后一项的四元组至多为
$$
  O\left(c^2\sum_{j_{DE}\le B}
          (j_{DE}+j_{DE}^2\log(2J)/C^2)\right)=o(Jm^3),
$$
由 (3) 和 $B/C^2=m q^{-50}$。故 (4) 成立。

<a id="sample"></a>

## 3　按清单而非单行计算成功率

取 $\beta\to0$ 足够慢，$\beta\ge1/\log(2m)$，使 $K\le\beta m$、不可用出现数为 $o(\beta I)$、违反 (4) 的四元组数为 $o(\beta^2 Jm^3)$。取 $k=\lceil\beta m\rceil$。略去不可用项超过 $k/8$ 的行，略去每行最前最后各 $2k$ 个目标，亦略去违反 (4) 的候选有超过 $k^2/16$ 个的目标 $(i,u)$，共略去 $o(I)$ 次出现。

对所余每个目标，使用 398 引理 1 的两份候选，大小至少 $k/2,k$。去掉不可用项及违反 (4) 的点对，尚有至少 $k^2/8$ 个有序点对。由第 $K$ 近横距不超过第 $k$ 近横距，用任一这样的点对作线均得 (2)。

固定一份清单。收集各行上述有序点对，按行和有序点对身份分别计数，得 $M_0\ge m^{3-o(1)}$ 份候选。对任一指定首块或末块，至多有 $cm A$ 份候选，因为 $u$ 固定。对任一指定有序块对，至多有 $c^2 C$ 份。

可设 $0<\xi<1/4$。对第一、第二位置分别独立以概率 $\pi=m^{-11/8+\xi/2}$ 抽各块。即使两个位置指定同一块，也用两次独立抽样。记命中候选数为 $X$，则 $\mathbb E X=M_0\pi^2$。不在相同位置共用块的两候选相互独立，仅一处相同的联合概率为 $\pi^3$，两处相同为 $\pi^2$，故
$$
          \frac{\operatorname{Var} X}{(\mathbb E X)^2}
              \le\frac{2cm A}{M_0\pi}
                         +\frac{c^2 C}{M_0\pi^2}
              \le m^{-1/8-\xi/2+o(1)}+m^{-\xi+o(1)}=o(1).
$$
独立重复 $O(\log m)$ 次，取所有入选块的并。以概率趋于一所有预定清单都成功，期望块数至多 $m^{5/8+\xi/2+o(1)}$，故有满足 (1) 的选择。$\square$

<a id="english"></a>

## English proof

Use the blocks and estimates of [400](400_recovery_inside_cells_near_the_incidence_exponent.md#main). Write $I=Jm$. Call the $I-o(I)$ estimated occurrences available. A block meets at most $m^{2+o(1)}$ rows in at most $c=m^{o(1)}$ available occurrences each. The estimates have accuracy $(M,W_{iu})$ for polynomial $M$ and the $K$-th full-row neighbor distance, $K=o(m)$.

**Theorem.** One can mark $I-o(I)$ targets. Given any polynomial number of lists, each specifying a label $u$ and at least $m^{1-o(1)}$ different rows $i$ with marked $(i,u)$, one may select at most $m^{5/8+\xi}$ blocks for any fixed $\xi>0$. Each list then has a row on which estimates of two labels in selected blocks give a line satisfying (2). The evaluation abscissa is not needed to construct the line.

Write $j_D,j_{DE}$ for the numbers of rows available in block $D$ or in both blocks $D,E$ respectively. They satisfy (3), with pairs ordered and repetitions allowed. Add the requirement that $u$ be on the row to define $d(u,D),d(u,D,E)$, whether or not the occurrence at $u$ is available. Consider quadruples $(u,i,v,z)$ with $u\in S_i$ and available $v,z$ in the same row in blocks $D,E$. All but $o(Jm^3)$ quadruples satisfy (4), with the choices of $q,A,B,C$ in Section 2. Here $q=m^{o(1)}$ dominates the listed normalized size bounds.

Indeed, for fixed $D$ apply [397, (3)](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) to the $j_D$ rows on the original labels. The total cost of $d(u,D)>A$ is at most a constant times $cm\sum_D(j_D+j_D^2\log(2J)/A^2)=o(Jm^3)$. The other position is symmetric. For fixed $D$ there are at most $mj_D/B$ blocks $E$ with $j_{DE}>B$. Their union has size $U\le m^{5/2}q^{-28}$. Its incidence count with the $j_D$ rows is bounded by (2) of 397, even when $U>j_D$. Multiplying by $cm$ choices of $v,u$ and summing over at most $m^2q$ first blocks gives $o(Jm^3)$. Finally apply (3) of 397 to each remaining pair, with threshold $C$. The total is bounded by a constant times $c^2\sum_{j_{DE}\le B}(j_{DE}+j_{DE}^2\log(2J)/C^2)=o(Jm^3)$ by (3) and $B/C^2=mq^{-50}$.

Choose $\beta\to0$ sufficiently slowly as in Section 3, and $k=\lceil\beta m\rceil$. Discard rows missing more than $k/8$ available estimates, targets among the first or last $2k$ labels, and targets with more than $k^2/16$ violating pairs. This loses $o(I)$ targets. The two candidate sets of 398, Lemma 1, have sizes at least $k/2,k$. At least $k^2/8$ available ordered pairs satisfying (4) remain per target and each gives (2), since $k\ge K$.

On a given list there are $M_0\ge m^{3-o(1)}$ choices counting row and ordered pair. A fixed block in one position accounts for at most $cmA$ choices and a fixed ordered block pair for at most $c^2 C$. Sample blocks independently in the two positions with probability $\pi=m^{-11/8+\xi/2}$, reducing $\xi$ below $1/4$ if necessary. The number of successes has expectation $M_0\pi^2$. Only coincidences in the same position contribute to the variance, giving the relative variance at the end of Section 3, which tends to zero. Take the union over $O(\log m)$ repetitions. All specified lists succeed with probability tending to one, while the expected number of blocks is $m^{5/8+\xi/2+o(1)}$. This proves (1). $\square$
