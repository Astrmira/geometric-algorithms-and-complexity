# 407　单张面的费用只看实际相交团

2026-12-17 · [English proof](#english) · [交替团](406_local_clique_costs_for_third_order_sequences.md#main) · [支配骨架](183_dominating_segments_and_single_face_complexity.md#result)

<a id="main"></a>

## 1　面边界的局部费用

平面一般位置的有限线段族 $S$，$s=|S|$。在真实相交图中以 $\omega_u$ 表含线段 $u$ 的团的最大大小。不同线段两两相交即可，不要求共点。令 $\omega=\max_u\omega_u$，空族取零。沿任一面 $F$ 的全部边界计有向边，桥可计两次。用 $c(F;B)$ 表示只算落在 $B\subset S$ 上的部分，$c(F)=c(F;S)$。

**定理 1。** 以 $\omega_u(B)$ 表示 $B$ 的诱导图中相应的局部团数，则
$$
 \boxed{\displaystyle
 c(F;B)=O\left(|S\setminus B|+\sum_{u\in B}\mathcal A(\omega_u(B))\right).} \tag{1}
$$
特别地，取 $B=S$ 给出单张面的总费用。若交图连通，允许像 [183 引理 2](183_dominating_segments_and_single_face_complexity.md#blocks) 那样在交点截断，并且自由端点至多 $a$ 个，则
$$
              c(F)=O_i\big(s+(1+a)L_i(2+\min\{1+a,\omega\})\big) .          \tag{2}
$$
在 (2) 中用截断后保留接触点的闭段算团。

**证明。** 对每个交图分支单独取含参考点 $q\in F$ 的面。最终边界在各分支上只会取到这些边，重数按有向边算。同一分支在球面上有一条相应的边界游走。用 [183 §2](183_dominating_segments_and_single_face_complexity.md#blocks) 引用的[有向标号一致性及切开方法](https://ti.inf.ethz.ch/ew/lehre/CG09/materials/v19.pdf#page=4)，每段有至多四个符号。一般位置下无相邻重复，且无五次交替。

还需认证四次交替。若两个不同原段不交，可取互不相交的细管。将平面图略加粗，沿相应的简单边界圈读标号。每对属于同一原段的出现可在加粗图内，沿该段的带连接。除了各自选定的端点，连接路在边界圈的同一侧。四个端点若交错，两条路就必须相交，与两管不交矛盾。故可将每段的至多四个副本连成团，再按真实相交把两段之间的副本全部相连。这个图中一个副本所在的团至多是其原段局部团数的四倍，在任何按原段取的子族中也成立。

在各分支按 $B$ 的副本用 [406 式 (5)](406_local_clique_costs_for_third_order_sequences.md#weighted)。由 $\mathcal A(4t)=O(\mathcal A(t))$，逐分支相加得 (1)。有截断时直行合并只省去 $O(s)$ 项，延长截短端的方法不产生新邻接。转角给 $O(1+a)$ 个连续无重复块，见 183 引理 2。以 [406 式 (2)](406_local_clique_costs_for_third_order_sequences.md#main) 代替一般分块界，得到 (2)。$\square$

<a id="dominate"></a>

## 2　用实际相交团控制支配骨架的费用

取任意标记段集 $D$，$k=|D|$，$U$ 为不在 $D$ 中也不与 $D$ 相交的段。$I(U)$ 表示 $U$ 内的实际相交对数。则
$$
\begin{split}
 c(F)=O_i\bigg(&s+k L_i(2+\min\{k,\omega\})\\
     &+\min\bigg\{I(U),\,\sum_{u\in U}\mathcal A(\omega_u(U))\bigg\}\bigg).
                                                                    \tag{3}
\end{split}
$$

**证明。** 取 $S\setminus U$，逐分支应用 [183 §5](183_dominating_segments_and_single_face_complexity.md#proof)。每个分支的至多 $3k'$ 条骨架段构成连通并，其中 $k'$ 是分支内的标记数。骨架加全部中段仍连通，自由端点至多 $6k'$。原段至多各有一个中段，没有新相交。对骨架及骨架加中段均用 (2)。从骨架向上、向下的尾段分别按 [183 引理 3](183_dominating_segments_and_single_face_complexity.md#tails) 只付线性加骨架单面费用。按 [183 §4](183_dominating_segments_and_single_face_complexity.md#overlay) 合并固定份数，逐分支相加。$U$ 单独用 (1) 或整个排列，仍只合并两份。常数倍的函数自变量调整由 183 §1 给出。$\square$

(1) 还可用于一部分高次数段。若它们相互之间只参加小团，即使在外部有许多邻居，在原面上对应的总次数仍然是线性的。

<a id="english"></a>

## English proof

In the intersection graph of $s$ actual segments in general position, write $\omega$ for the clique number and $\omega_u(B)$ for the largest clique containing $u$ in the induced graph on $B$. Pairwise intersections may occur at different points. Count oriented edges of any single face $F$, allowing two uses of a bridge.

**Local charge.** The number of uses supported by $B$ is
$$
         O\left(|S\setminus B|+\sum_{u\in B}\mathcal A(\omega_u(B))\right).
$$
Take the face of the same reference point in each connected component separately. Every final use occurs in the corresponding component face. For a connected union on the sphere, use the [consistency and splitting argument](https://ti.inf.ethz.ch/ew/lehre/CG09/materials/v19.pdf#page=4) as in [183, §2](183_dominating_segments_and_single_face_complexity.md#blocks). There are at most four symbols per segment, with no adjacent repetitions in general position and no alternation of length five.

Two disjoint underlying segments have disjoint thin tubes. Thicken the graph slightly and read the corresponding simple boundary circle. Join two chosen ports of one segment through the thickened graph inside its tube, using only the ports on the circle itself. Both connecting paths for a pair of segments lie on the same side of the circle. Interlaced ports would force an intersection. Thus the graph joining copies within a segment and joining all copies of intersecting segments contains the four-term alternation graph. Its local clique sizes are at most four times the corresponding original sizes, also on induced subfamilies of whole segments. Apply [406, (5)](406_local_clique_costs_for_third_order_sequences.md#weighted) and sum, using $\mathcal A(4t)=O(\mathcal A(t))$.

For a connected arrangement with $a$ free endpoints, allowing truncation at crossings as in 183, Lemma 2, the cost is
$$
          O_i(s+(1+a)L_i(2+\min\{1+a,\omega\})).
$$
Merging straight continuations loses only $O(s)$ edges, and slightly extending the truncated endpoints preserves the contact graph. The turning argument there gives $O(1+a)$ blocks of distinct symbols. Apply [406, (2)](406_local_clique_costs_for_third_order_sequences.md#main).

**Domination.** Take $k$ marked segments and let $U$ consist of unmarked segments missing all marks. On each component of the rest use the connected skeleton of [183, §5](183_dominating_segments_and_single_face_complexity.md#proof). With $k'$ marks in this component, there are at most $3k'$ skeleton segments. Adding the middle portions leaves at most $6k'$ free endpoints with no new adjacencies, one middle portion at most per original. Use the blocked bound on both this family and the skeleton alone. The upward and downward tails each cost only a linear term plus the skeleton face by [183, Lemma 3](183_dominating_segments_and_single_face_complexity.md#tails). Combine these constant many families by [183, §4](183_dominating_segments_and_single_face_complexity.md#overlay) and sum over components. This gives $O_i(s+k L_i(2+\min\{k,\omega\}))$. Merge once more with $U$ using either its full arrangement or its local charge. This adds at most the smaller of $I(U)$ and $\sum_{u\in U}\mathcal A(\omega_u(U))$ up to constants and linear terms, as asserted in (3).
