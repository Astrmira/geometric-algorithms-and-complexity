# 1399　二秩矩阵每行只许存 $K$ 个数时，最坏列长恰为 $M^{1/K}$ 阶

2026-12-24 UTC · 手册第 2 问 · [有限矩阵条件](1396_a_finite_matrix_condition_for_half_the_homogeneous_dimension_without_height_bounds.md#condition) · [有序行的上界](1398_finite_row_lists_from_positive_successive_differences_and_ordered_minors.md#main) · [English proof](#english)

<a id="main"></a>

## 1　行表对列长的代价

给定正整数 $K$ 和固定误差因子 $C>1$。对任意 $M$ 行、任意有限列的秩至多二的实矩阵，每行 $i$ 存至多 $K$ 个正数，每列 $j$ 存至多 $L$ 个正数。对每个非零项 $A_{ij}$，要求可从对应的行、列各取一个数，使乘积在 $[|A_{ij}|/C,C|A_{ij}|]$ 内。记能保证成功的最小 $L$ 为 $L_2(M,K,C)$。

**定理。** 有
$$
            L_2(M,K,C)=\Theta_{K,C}(M^{1/K}).                       \tag{1}
$$
上界的行表只依赖行向量，不必预知查询。下界只用同一数轴上的差，且允许看过全部矩阵后再选表。这里的下界限制的是读数方法，不能当作凸集弱网下界。

<a id="upper"></a>

## 2　每层只用行表的一个位置

矩阵分解后略去零行，取统一线性坐标使各行首项非零。逐行除以首项得到 $(1,t_i)$，正数表最后乘回首项绝对值。每列只须处理常值或 $|t_i-y|$ 乘一公因子。比例相同的行共用归一化表。

取 $B=\lceil M^{1/K}\rceil$。将互异的 $t_i$ 排序，每次尽量均分到至多 $B$ 个连续子表，至多分裂 $K-1$ 层，余下各表大小至多 $B$。每行先存 $1$。每次进入一个子表 $[a,b]$（端点指最小值、最大值），再存
$$
                         \min(t_i-a,b-t_i)
$$
的正值。故行表至多 $K$ 项。

给定 $y$，每层只在闭区间包含 $y$ 的那个子表中继续，若无则停止。对其余子表，设 $z$ 是较靠近 $y$ 的端点。列上存 $|y-z|$ 与 $b-a$ 的非零值。由
$$
                    |t_i-y|=|y-z|+|t_i-z|
$$
可知，若 $z$ 也是较靠近 $t_i$ 的端点，第二项由行表和列上的 $1$ 读出。否则 $b-a$ 夹在第二项和它的两倍之间。两项取较大的近似值即可在因子 $2$ 内读出原值。最后余下的至多 $B$ 行由列上直接存距离。包括 $1$ 后每列至多 $1+2(K-1)B+B$ 项。给每个列值乘上覆盖 $[1/2,2]$ 的定长等比表，可把因子降到任意预定的 $C>1$。常数列只用行上的 $1$。

<a id="lower"></a>

## 3　同时阻止一整层与旧值重合

设 $B=\lfloor M^{1/K}\rfloor\ge2$。用深度 $K$ 的完全 $B$ 叉有根树，把每条边按层依次编号 $m=0,1,\ldots$，同一节点的出边从左到右递增。令 $E=1+\log_2 C$，取整数 $T> 2BE+4$。给边 $e$ 赋 $H_e=T\,2^{m(e)}$。叶子 $i$ 的行坐标取
$$
                t_i=1+\sum_{e\text{ 在通往 }i\text{ 的路上}}2^{-H_e}.
$$
另用重复行补足 $M$。取一列 $y=0$，再为每个内部节点 $p$ 取一列 $y_p$，等于其最右子树中某个叶子的坐标。矩阵为 $t_i-y$。

第一列在每行的绝对值介于 $1$ 与 $2$ 之间。在 $p$ 的非最右出边 $e$ 下方，$|t_i-y_p|$ 在 $2^{-H_e}$ 的因子 $2$ 内。共同前缀消失，除 $e$ 外的尾项总绝对值至多 $\sum_{m>m(e)}2^{-T2^m}<2^{-H_e}/2$。

把各表取二进对数，列 $p$ 的表记为 $V_p$。为读这一列，行对数表必须命中集合
$$
                 \bigcup_{v\in V_p}[-H_e-v-E,-H_e-v+E].            \tag{2}
$$
第一列也有同样要求，取 $H=0$。沿树从根向下，假设已经有若干两两不交的旧集合，包含第一列，共至多 $K$ 个。它们的区间中心构成一份表 $W$，至多 $KL$ 项。

对每条使 (2) 与某个旧集合相交的候选边 $e$，选一对 $v\in V_p,w\in W$，使 $|H_e+v+w|\le2E$。在两份表间连一条边，标记为 $e$。该二分多重图没有环。否则交替求和抵消所有中心与列值，得到若干个互异 $H_e$ 的交替和，绝对值至多 $2BE<T$。但互异二幂的带符号和非零，乘 $T$ 后绝对值至少 $T$。这也排除两条平行边。

因此冲突出边至多 $(K+1)L-1$ 条。若 $B>(K+1)L$，则 $B-1$ 条候选中必有一条使新集合与所有旧集合不交。选它并下降。最后某一行须以 $K$ 个数命中 $K+1$ 个不交集合，矛盾。故 $L\ge B/(K+1)$。小规模由 $L\ge1$ 补齐。$\square$

<a id="english"></a>

# The sharp list size tradeoff for real matrices of rank two

Fix $K\ge1$ and $C>1$. Every row gets at most $K$ positive numbers and every column gets at most $L$. For each nonzero entry one product from its two lists must approximate its magnitude within a factor $C$. Let $L_2(M,K,C)$ be the minimum sufficient $L$ for all real matrices with $M$ rows, any finite number of columns and rank at most two.

**Theorem.** We have $L_2(M,K,C)=\Theta_{K,C}(M^{1/K})$. In the upper bound the rows can be prepared before the columns are specified. The lower bound holds for differences on the line even with simultaneous preparation. This concerns the matrix condition, with no lower bound claimed for geometric nets.

## 1. Upper bound

In a generic basis normalize the nonzero rows to $(1,t_i)$, restoring absolute row factors at the end. It suffices to read constants and $|t_i-y|$ up to column factors. Merge equal parameters. Split their sorted list into $B=\lceil M^{1/K}\rceil$ consecutive pieces as equally as possible, omitting empty pieces, and repeat to depth $K-1$. Then each remaining piece has at most $B$ entries. Give each row the number one. In each of its pieces after a split, with endpoints $a,b$, store the smaller distance to an endpoint if positive. This uses at most $K$ numbers.

At each split continue only in the unique piece, if any, whose closed span contains $y$. For every other piece with nearer endpoint $z$ to $y$, put the nonzero values among $|y-z|, b-a$ in the column list. Include one in the column. In
$$
                    |t_i-y|=|y-z|+|t_i-z|
$$
the second term when positive is either stored in the row or between $(b-a)/2$ and $b-a$. The larger of the available estimates for these terms is within a factor two of the sum. Store the remaining at most $B$ distances directly. This costs at most $1+2(K-1)B+B$ numbers. Multiplying each column entry by a fixed geometric mesh of $[1/2,2]$ permits any factor $C>1$.

## 2. Lower bound

Take $B=\lfloor M^{1/K}\rfloor\ge2$ and a complete $B$-ary tree of depth $K$. Number the edges from zero in order of depth, respecting sibling order. Put $E=1+\log_2 C$, choose an integer $T>2BE+4$ and put $H_e=T2^{m(e)}$ for edge number $m(e)$. Give leaf $i$ the coordinate $t_i=1+\sum_e 2^{-H_e}$ over its path edges. Pad by repeated rows. Take the differences $t_i-y$ for a column at zero and one column per internal node $p$ at a leaf coordinate in its last child. The first column has entries in $[1,2]$. For any nonlast child edge $e$ of $p$ the absolute differences below it in column $p$ are within factor two of $2^{-H_e}$. After the common prefix cancels, the total absolute tail is at most $\sum_{m>m(e)}2^{-T2^m}<2^{-H_e}/2$.

Pass to base-two logarithms of the lists. Below $e$ each row must hit the union of closed radius-$E$ intervals about $-H_e-v$ for $v$ in the log list of column $p$. Start with the analogous requirement at the zero column with exponent zero. At any node reached by descent there are at most $K$ previous requirements. Their centers form a list $W$ of size at most $KL$.

For each nonlast child whose requirement meets any old one, choose a witnessing pair $v,w$ with $w\in W$ and $|H_e+v+w|\le 2E$. Join that pair in a bipartite multigraph with edge label $e$. A cycle would cancel the vertex terms by alternating summation. The signed sum of distinct $H_e$ would have absolute value at most $2BE<T$, impossible since the largest power of two exceeds the sum of its predecessors. This also excludes parallel edges.

Thus at most $(K+1)L-1$ children conflict. If $B>(K+1)L$, one can descend at each step through a nonlast child whose requirement is disjoint from all previous ones. The resulting leaf needs $K+1$ row entries, a contradiction. This proves $L\ge B/(K+1)$ and completes the proof. $\square$
