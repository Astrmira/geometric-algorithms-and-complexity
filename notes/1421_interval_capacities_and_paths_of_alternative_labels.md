# 1421　树分割的区间容量与可替代序号路径

2026-12-24 UTC · 手册第 2 问 · [树分割](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md#main) · [English proof](#english)

<a id="main"></a>

## 1　逐结点容量

沿 1420 的树从下往上计算。每一结点存一个非负区间函数 $V$，空区间取零。在叶上先用各序号权重之和。合并时逐区间相加，再截断单个序号的负担。具体地令 $a=q/4$，只把单点区间的费用降到与 $a$ 的较小者，其他区间费用不动，所得费用记为 $c$。再取
$$
          \widetilde V(I)=\min_{\mathcal P}
                    \sum_{J\in\mathcal P}c(J),                     \tag{1}
$$
其中 $\mathcal P$ 遍历将 $I$ 切成连续块的所有划分。在叶上也作这个操作。在当前结点记下分界 $t$ 后，把每个区间值换成
$$
            V^t(I)=\max\{V(I\cap[1,t]),V(I\cap[t+1,s])\}.           \tag{2}
$$
全过程中未被本子树分开的选权，在任意 $I$ 内都至多为相应值。合并、截断和分割分别来自可加性、逐序号上限和未被分开的条件。因而只要每个结点交给父亲前满足 $V([1,s])<q$，便完成任务。无需声称这个上界就是最优未分开选权。

## 2　一个区间上的离散不等式

**引理。** 区间值按包含保序，且对相交或相邻的区间 $I,J$ 有
$$
                  V(I)+V(J)\ge V(I\cup J)+V(I\cap J).             \tag{3}
$$
这些性质对初始权和加法成立。截断保序可把任一划分裁到小区间。把 (1) 看作端点间的最短路，边 $i\to j$ 费用 $c((i,j])$。若 $u<v<x<y$，则 $u\to x$ 与 $v\to y$ 均非单点边，故可换成 $u\to y$ 与 $v\to x$ 而总费用不增。对两个交错区间的最短路，若经过公共顶点就在此互换后段。否则取第二条路从起点开始第一次越过第一条路某顶点的边，其起点严格位于第一条路一条边内部。交换这两条交错边并重新连接得到并与交的两条路，证明 (3)。相邻情形直接拼接。

操作 (2) 也保序。若并区间不跨分界，直接用原式。否则设并区间在左半取到最大值，靠左的原区间 $I$ 比 $J$ 起点早。若 $I$ 自身跨界或恰到界，则它承担整个并的值，$J$ 承担交的值。若 $I$ 止于界前，把 $J$ 裁到左半再用原式即可。右半情形对称。

<a id="paths"></a>

## 3　路径解释

任一上述区间函数都是一批带权递增路径的命中权。每条路径是一列严格递增的序号，在区间内出现一次或多次均只计一次。设点 $i$ 的通过量为 $w_i=V([i,i])$，对 $i<j$ 设边 $i\to j$ 的流量为
$$
     c_{ij}=V([i,j-1])+V([i+1,j])-V([i,j])-V([i+1,j-1]).
$$
由 (3) 这些量非负。望远镜求和给出点 $i$ 出流为 $w_i-(V([i,s])-V([i+1,s]))\le w_i$，入流同理。补上路径的起止量，沿有向无环图拆流。区间命中权为区间点流之和减去区间内边流之和，正好还原 $V$。

于是分界 $t$ 在区间 $I$ 上节省的量
$$
                     D_t(I)=V(I)-V^t(I)                            \tag{4}
$$
正是只在左段出现的路径权与只在右段出现的路径权的较小者。路径依赖当前状态，未假设它们在树的不同结点间保持不变。

## 4　用区间值付费

给区间赋固定非负系数 $\lambda_I$，令 $L_0=\max_i\sum_{I\ni i}\lambda_I$。若每次 $V([1,s])\ge q$ 时都可取到 $\sum_I\lambda_I D_t(I)\ge d q$，则 $B(s)\le L_0/d$。势函数 $\sum_I\lambda_I V(I)$ 在合并时相加，截断时不增，每次记号下降至少 $dq$。取平衡二分树全部结点区间、系数均为一，沿值较大的孩子下降到叶，(4) 在本结点中分时的损失沿路之和至少 $3q/4$，故可取 $d=3/(4\lceil\log_2s\rceil)$。这重给出平方对数费用 $O(\log^2(2s))$。当 $s=1$ 时无需记号。

<a id="english"></a>

## English proof

Use an interval profile $V$ at each node of Note 1420. Start with the label weights at leaves and add profiles of children. At each node, including leaves, cap singleton costs at $a=q/4$, keeping all longer interval costs. Replace each interval value by the minimum summed cost of a partition into consecutive intervals. A mark at $t$ then replaces each value by the maximum on the two parts cut off by $t$. These operations preserve upper bounds on the weight of every unseparated selection respecting the label cap. Process each node until its full interval value is below $q$.

Profiles are increasing under inclusion and satisfy
$$
                 V(I)+V(J)\ge V(I\cup J)+V(I\cap J)
$$
for overlapping or adjacent intervals, with empty value zero. These properties are clear for addition. For capped partitions, clip any partition to a smaller interval for monotonicity. View partitions as shortest paths with an edge $u\to v$ buying $(u,v]$. In two paths with alternating endpoints, exchange tails at a common vertex if present. Otherwise the first edge of the second path jumping over a vertex of the first crosses an edge of that path strictly. Replace the two crossing edges by the union and intersection edges and reconnect. Neither old edge was a singleton, so the inequality before capping shows that the total cannot increase. Concatenation handles adjacency.

The mark operation preserves monotonicity. If the union crosses the cut and its new value comes from the left side, take the interval starting earlier. If it reaches the cut its new value pays for the union and the other interval pays for the intersection. Otherwise clip the later interval to the left side and use the original inequality. The right case is symmetric.

There is a path representation. Give vertex $i$ throughput $w_i=V([i,i])$, and edge $i\to j$ for $i<j$ the nonnegative flow
$$
       V([i,j-1])+V([i+1,j])-V([i,j])-V([i+1,j-1]).
$$
The total outflow is $w_i-V([i,s])+V([i+1,s])\le w_i$ by telescoping, and similarly for inflow. Add starts and ends and decompose into increasing paths. The weight of paths meeting an interval is its vertex sum less its internal edge sum, equal to its profile value. The drop at a mark is the smaller weight of paths meeting only the left or only the right part of the interval.

For fixed nonnegative interval coefficients with point loads at most $L_0$, a guaranteed drop $dq$ in the weighted sum of profile values whenever the full value is at least $q$ gives $B(s)\le L_0/d$. The potential adds under mergers and never increases under capping. Unit coefficients on a balanced binary interval tree have load at most $1+\lceil\log_2s\rceil$. Descend each time to a child of larger value. The drops at the respective splits on their own intervals sum to at least $3q/4$, since the final singleton has value at most $q/4$. This proves the squared logarithmic bound for $s\ge2$.
