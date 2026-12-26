# 1672　多横距尺度下的方向配权界

2026-12-26 UTC · 手册第 2 问 · [截断质量](1671_rank_blocks_from_two_mass_distributions_with_a_floor.md#main) · [留一抽样](1668_an_angular_packing_bound_without_a_preliminary_triangle_net.md#main) · [English proof](#english)

<a id="main"></a>
## 1　两种独立的充分条件

取 $n$ 个横坐标互异的标号。各行 $i$ 有基线 $b_i(x)=s_i x+c_i$，选 $t$ 个标号 $T_i$，在 $0<x_p\le1/2$ 有 $h_i(p)=y_p-b_i(x_p)>0$。用 $Q_i$ 表示包含这些点和基线在 $[0,1]$ 上整段的凸集。令 $D=n/t$。行权 $\lambda_i\ge0$ 之和为 $W$。在每点处，每个实数被各行区间
$$
                C_{ip}=[s_i-1000h_i(p)/x_p,s_i+1000h_i(p)/x_p]
$$
覆盖的总行权至多一。删掉零权行。

固定 $0<\xi<1/2$，$r\ge1$ 为整数。设 $r=1$，或每行每个二进横距档的点数至多 $t/(C_\xi\log(2r))$，其中 $C_\xi$ 足够大。

**定理 1。** 有如下两条估计，常数只依赖 $\xi$。

1. 若 $u_0\le u\le t$ 且每个 $Q_i$ 内任意闭三角形至多含 $t/(128u)$ 个输入标号，则
$$
                 W\lesssim_\xi D^2 r^{-1+2\xi}/u +D r^\xi.           \tag{1}
$$
这里 $u_0$ 是足够大的绝对常数。
2. 令 $z_{ip}=(x_p,y_p-h_i(p)/2)$。对行内两点到基线的竖段取凸包 $A$，允许以基线在零和一处的端点代替，允许重复。若所有这些 $A$ 上
$$
             \sum_j\lambda_j\#\{p\in T_j:z_{jp}\in A\}\le Kt
$$
且 $K\ge1$，则
$$
            W\lesssim_\xi D^{3/2}\sqrt K\,r^{-1/2+\xi}+D(K+r^\xi).    \tag{2}
$$

**证明。** 各行独立按 $c\lambda_i$ 入样，$c$ 是小绝对常数。行权至多一。各点另按 $\pi=u/t$ 独立入样。在第二种情形，取 $d=W/D$，$u=d/(2048K)$。若 $u<u_0$，(2) 已成立。每个出现过的点处取高度最大的行，其向下竖段包含该点的所有平移，故 $d\le Kt$，抽样合法。

只看入样行的斜率和截距，为它们取[笔记 1671](1671_rank_blocks_from_two_mass_distributions_with_a_floor.md#main) 的列表。**此时还没有使用点样本。** 条件于行样本，删去每行列表内的点，损失的期望至多本行入样点期望的八分之一。$r=1$ 不删点。以下各项损失均按最初样本计算。

两区间相交必有一个端点属于另一个区间。由覆盖约束，若在每个入样点把发生冲突的双方都删去，总期望损失至多 $4c^2Wu$。对每行的点样本 $V_i$ 加上基线两端取凸包，只保留上链顶点。

在第一种情形，凸包可分成至多 $|V_i|+1$ 个三角形，若样本空则基线段上无本行的点。入样非顶点在去掉自身后仍在凸包内，后一个事件与自身入样独立。故条件于本行入样，损失期望至多
$$
 \pi\,\mathbb E\#\{T_i\cap\operatorname{conv}(V_i\cup\{\text{基线两端}\})\}
          \le(u+1)/128.
$$
在第二种情形，用[笔记 1668](1668_an_angular_packing_bound_without_a_preliminary_triangle_net.md#main) 的前缀。对每个 $(i,p)$ 记该点原行中高度不大于 $h_i(p)$ 的行权之和为 $L_i(p)$。删去 $L_i(p)<d/8$ 的出现，总行点权损失至多 $nd/8=Wt/8$，相同高度整组计算。在样本凸包中的其余行内点各贡献至少 $d/8$ 的平移权。用上链下方至多 $|V_i|+1$ 个梯形，留一法给出的每行期望损失至多
$$
              8K\pi t(u+1)/d=(u+1)/256 .
$$

剩下的出现次数期望至少 $cWu/2$。每条保留割线延长至两端时仍在基线以上或其上，故斜率属于两端的区间。各点处保留区间两两不交，斜率分离满足笔记 1671 的要求。使用该文 (2) 时，仍用原先入样的**所有行**分块，允许空行。点数与行数独立，均值为 $Du,cW$，凹性给出
$$
       cWu/2\le C_\xi\big((cDuW)^{2/3}r^{-(1-2\xi)/3}
                           +Du r^\xi+cW\big).                       \tag{3}
$$
线性项 $cW$ 的常数在秩块求和中来自两次计算行数，独立于 $\xi$。因此 $u_0$ 可取绝对常数。吸收后得到 (1)，或代入第二种情形的 $u$ 得到 (2)。$\square$

两式都允许随 $r$ 增大以很低的代价压低首项。例取 $\xi=1/8$、$r=B^{32}$。第一式的首项缩小 $B^{24}$ 倍，第二式缩小 $B^{12}$ 倍。两者只要求每档至多 $t/(C\log(2B))$ 个点，允许再为横距档的选取付出 $B$ 的多项式代价。

<a id="english"></a>

# Angular packing for rows spread over many horizontal scales

Take $n$ labels of distinct abscissae. Each row has a baseline $b_i(x)=s_i x+c_i$ and $t$ labels $T_i$ at $0<x_p\le1/2$ with $h_i(p)=y_p-b_i(x_p)>0$. Let $Q_i$ be convex, containing these labels and the entire baseline on $[0,1]$. Put $D=n/t$. Positive row weights sum to $W$. At every label each real number is covered with total row weight at most one by the intervals
$$
                C_{ip}=[s_i-1000h_i(p)/x_p,s_i+1000h_i(p)/x_p].
$$

Fix $0<\xi<1/2$ and an integer $r\ge1$. Assume $r=1$ or every row has at most $t/(C_\xi\log(2r))$ labels in each dyadic abscissa bin, with $C_\xi$ sufficiently large.

**Theorem 1.** The following estimates hold separately.

1. If $u_0\le u\le t$ and every closed triangle in every $Q_i$ contains at most $t/(128u)$ input labels, then
$$
                 W\lesssim_\xi D^2 r^{-1+2\xi}/u +D r^\xi.           \tag{1}
$$
Here $u_0$ is a sufficiently large absolute constant.
2. Shift the labels to $z_{ip}=(x_p,y_p-h_i(p)/2)$. Take hulls $A$ of two vertical segments from entries down to the baseline, allowing either baseline endpoint at zero or one in place of an entry and allowing repetitions. If
$$
             \sum_j\lambda_j\#\{p\in T_j:z_{jp}\in A\}\le Kt
$$
for all such $A$ and $K\ge1$, then
$$
            W\lesssim_\xi D^{3/2}\sqrt K\,r^{-1/2+\xi}+D(K+r^\xi).    \tag{2}
$$

**Proof.** Sample rows independently with probabilities $c\lambda_i$ for a small absolute constant $c$. The load bounds give $\lambda_i\le1$. Independently sample sites at rate $\pi=u/t$. In the second case put $d=W/D$, $u=d/(2048K)$, assuming $u\ge u_0$ since otherwise (2) holds. At each used site the vertical segment of its largest height contains all shifts there, giving $d\le Kt$.

Use only the sampled rows to choose lists from [Note 1671](1671_rank_blocks_from_two_mass_distributions_with_a_floor.md#english) before inspecting the site sample. Conditional on the sampled rows, deleting each row's listed flags costs at most an eighth of its expected count. Take empty lists for $r=1$. Bound all further losses using the original sample.

For every interval conflict at a sampled site delete both flags. An endpoint of one interval lies in the other, so the load bound gives expected total loss at most $4c^2Wu$. Keep only upper vertices of the hull of each row sample $V_i$ with the two baseline endpoints.

In the first case this hull splits into at most $|V_i|+1$ triangles. An empty sample leaves a segment with no row entries. A sampled nonvertex remains in the hull on omitting itself. Membership in this smaller hull is independent of that site's selection. Thus conditional on row selection the expected loss is at most
$$
 \pi\,\mathbb E\#\{T_i\cap\operatorname{conv}(V_i\cup\{\text{baseline ends}\})\}
          \le(u+1)/128 .
$$
In the second case use the prefixes of [Note 1668](1668_an_angular_packing_bound_without_a_preliminary_triangle_net.md#english). At $(i,p)$ let $L_i(p)$ be the total original weight at $p$ with heights at most $h_i(p)$. Remove flags with $L_i(p)<d/8$, losing at most $nd/8=Wt/8$ in original flag weight by whole tie groups. Each remaining label of this row in the sample hull contributes at least $d/8$ in shift weight there. The upper chain gives at most $|V_i|+1$ trapezoids. Leaving one out bounds the expected loss per selected row by
$$
              8K\pi t(u+1)/d=(u+1)/256 .
$$

At least $cWu/2$ flags remain in expectation. Every remaining secant extends above or onto both baseline ends, so its slope belongs to both endpoint intervals. At each site the intervals are disjoint, with the separation required in Note 1671. In applying (2) there, use all originally sampled rows for the rank blocks, allowing empty rows. Site and row counts are independent of each other with means $Du,cW$. By concavity,
$$
       cWu/2\le C_\xi\big((cDuW)^{2/3}r^{-(1-2\xi)/3}
                           +Du r^\xi+cW\big).                       \tag{3}
$$
The coefficient of $cW$ can be absolute since the block sum counts each row only twice. Absorb this term for $u\ge u_0$. This gives (1), or (2) on substituting the second choice of $u$. $\square$

For $\xi=1/8$ and $r=B^{32}$ the first terms decrease by $B^{24}$ and $B^{12}$ respectively, requiring only the cap $t/(C\log(2B))$. This pays for a polynomial in $B$ when choosing horizontal bins.
