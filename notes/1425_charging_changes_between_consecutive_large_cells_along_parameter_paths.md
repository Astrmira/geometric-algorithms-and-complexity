# 1425　沿参数树分段，合计相邻高值小块之间的分割费用

2026-12-24 UTC · 手册第 2 问 · [树分割](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md#main) · [区间容量](1421_interval_capacities_and_paths_of_alternative_labels.md#main) · [English proof](#english)

<a id="main"></a>

## 1　两棵树各自的作用

参数树存放带权记录，允许在结点内按序号分割。另有一棵按序号分块的树。固定后者的一个连续块 $B$，分成 $K\ge2$ 个连续小块。以 $U_B$ 记落在 $B$ 中的原始权重。允许参数森林，结点的孩子可依次二元合并。若在添入的中间结点放记号，最终把它移到对应的原结点，任一原子树中已经得到的分开证据仍然有效。

本文只需要如下区间值规则。叶从原始权重出发，二元合并时区间值相加。局部操作只减小或保持各区间值。所有值均非负，按包含保序，并上界本子树内未分开选权。记下分界后，把每个区间的值换成两段值的最大者。单点可将值截至 $q/4$，其余区间不必因此改变。也可用 1421 更精细的截断。

固定 $0<m\le A\le q/16$。关注本结点 $V(B)\ge3q/4$ 的时刻。要在每个这样的时刻选一批高值小块，使
$$
 \begin{aligned}
       V(C)&\ge V(B)-4A &&\text{若 } C\text{ 为高值},\\
       V(C)&\le V(B)-2A &&\text{若 } C\text{ 非高值}.
 \end{aligned}                                                       \tag{1}
$$
另取一个非负数 $b$，使 $b\le V(B)-A/2$，非高值块都满足 $V(C)\le b-A/2$。按序把高值小块列出。取首块以前连首块、相邻两块之间连两端、末块以后连末块为区间 $G$。若只有一个高值小块，仍有首尾两个区间。称 $G$ 所含的一个或两个高值小块为端块，记去掉端块的部分为 $G^\circ$，可以为空。

<a id="charge"></a>

## 2　按变化量结算

**引理。** 可确定满足 (1) 的名单，使在整个参数森林上，以下操作的总次数为
$$
                       O\left({U_B\over m}+{K U_B\over A}\right).   \tag{2}
$$
令 $F_G=\max(\{b\}\cup\{V(C):C\text{ 为端块}\})$。操作的前提为
$$
     V(G)>F_G+m,\qquad V(G^\circ)\le F_G.
                                                                        \tag{3}
$$
在 $G$ 内把端块与其余部分切开，至多两个记号就令 $V(G)$ 降至不超过 $F_G$。操作之间允许任意其他上述合法分割和截断。

**证明。** 在参数树内只看 $B$ 的子树原始权至少为 $q/2$ 的结点。极小这样的子树彼此不交，至多 $2U_B/q$ 个。把有两个这样的孩子的合并另起一条向上的链，连同极小结点起始的链，链总数为 $O(U_B/q)$。不在这些链上的状态都不可能满足关注条件。

沿链向上，除链首外，每次合并只添一个 $B$ 原始权小于 $q/2$ 的旁支。所有链上这些旁支彼此不交，原始权之和至多 $U_B$。另一方面，在**整个**参数树中，把每次非合并操作引起的 $V(B)$ 的下降量相加，至多 $U_B$，因为合并正好相加。全部小块 $V(C)$ 的下降量之和也至多 $U_B$。

把每条链的状态依次列出，包括局部操作。用 $V(B)$ 与全部 $V(C)$ 的累计绝对变化量分段，每当距上次段首的累计变化量达到 $A$，就在变化后的新状态另起一段。链首从叶权或两个孩子的合并值开始，在局部操作前取初态。上面的两种下降合计至多 $2U_B$，沿链加入旁支所带来的两种增加也合计至多 $2U_B$。故共有 $O(U_B/q+U_B/A)$ 段，大跳跃不需要插入中间状态。

记段首状态为 $V_0$。取 $V_0(C)\ge V_0(B)-3A$ 的所有小块为高值，取 $b=\max(0,V_0(B)-3A/2)$，段内保持。每个差值的变化绝对值不超过 $A$，故满足 (1)。在关注的状态 $V_0(B)\ge3q/4-A$，所以 $b$ 为正，$b\le V(B)-A/2$，非高值块的值至多为 $V_0(B)-2A=b-A/2$。

在一段中对每个 $G$ 观察
$$
                e_G=\max(0,V(G)-F_G).
$$
第一次按 (3) 分割免费计一次，之后每次都需 $e_G$ 自上次归零后重新增加超过 $m$。每段只有 $K+1$ 个以内的区间。所有段内，因旁支增加的 $V(G)$ 合计至多 $2U_B$，因为每个位置至多属于两个这样的区间。段内 $b$ 不变，$F_G$ 的下降总和也至多 $2U_B$，由小块总下降量和端块的至多两次使用可知。其余变化不能使 $e_G$ 增加。把同一次双分割视为一个操作，若归零后立刻换段，仍只计前一段内的一次。由此得 (2)。$\square$

这个结算允许在一个大分支合并时重新指定全部相邻关系。它没有假定合并前后的相邻高值块仍相邻，也没有让同一旁支以原始权在多条链上重复付费。

<a id="english"></a>

## English proof

Fix an interval $B$ of labels, split into $K$ consecutive cells, with original weight $U_B$. In the parameter forest add interval values at binary mergers and otherwise only decrease them, always maintaining nonnegative inclusion-monotone upper bounds for unseparated selections. A cut replaces every interval value by the maximum on the two parts. Binary refinements are harmless since marks at inserted nodes can be moved to the original merging node.

Let $0<m\le A\le q/16$. At states with $V(B)\ge3q/4$ choose high cells with value at least $V(B)-4A$, leaving other cells of value at most $V(B)-2A$. Include a floor $b$ at most $V(B)-A/2$ and at least $A/2$ above every nonhigh cell value. Form the intervals between consecutive high cells, including both end cells, and the initial and final intervals including the respective first and last high cell. Write $G^\circ$ for the part remaining after deleting these end cells. Let $F_G$ be the maximum of $b$ and the end values. Whenever $V(G)>F_G+m$ and $V(G^\circ)\le F_G$, isolate the ends in $G$ by at most two cuts. This resets the positive part of $V(G)-F_G$ to zero. We can choose the lists so there are at most $O(U_B/m+K U_B/A)$ such operations throughout the parameter forest.

Indeed retain the nodes of original subtree weight in $B$ at least $q/2$. There are at most $2U_B/q$ minimal ones. Start upward paths there and at mergers with two retained children. This gives $O(U_B/q)$ paths. At noninitial mergers the added side subtrees are disjoint over all paths and their total original weight in $B$ is at most $U_B$. Globally the drops in $V(B)$ outside mergers total at most $U_B$ by addition at mergers, and the same holds for the combined drops of all cell values.

Along each path start a new phase just after the cumulative absolute variation of the block value and all cell values since the last start reaches $A$. There are $O(U_B/q+U_B/A)$ phases since side additions contribute at most $2U_B$ to the variation and drops at most $2U_B$. In a phase keep the cells within $3A$ of the block value at the start. Use the initial block value minus $3A/2$, clipped below by zero, as the fixed floor $b$. At all states in question the initial block value is at least $3q/4-A$, giving the required margins.

For each of at most $K+1$ intervals in a phase allow one free operation. Between consecutive operations on the same interval, its excess must grow from zero to more than $m$. Over all phases the increases due to side additions total at most $2U_B$ by overlap at most two. Decreases of the maxima $F_G$ likewise contribute at most $2U_B$ since each cell is used at most twice. The bound follows, allowing all other cuts and truncations in between.
