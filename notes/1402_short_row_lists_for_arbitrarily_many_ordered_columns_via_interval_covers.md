# 1402　列数任意大的同向列序列，行表仍可保持定长

2026-12-24 UTC · 手册第 2 问 · [不对称的行列预算](1396_a_finite_matrix_condition_for_half_the_homogeneous_dimension_without_height_bounds.md#condition) · [有序行的差分](1398_finite_row_lists_from_positive_successive_differences_and_ordered_minors.md#diff) · [English proof](#english)

<a id="main"></a>

## 1　为什么要单独处理列

设 $A_{ij}=a_i\cdot x_j$，有 $M\ge2$ 行、任意有限列，$a_i,x_j\in\mathbb R^r$。允许逐列作非零倍伸缩和重排后，任意按升序取出的 $r$ 列行列式严格同号。若列数少于 $r$，直接逐项读数。比例相同的列可以合并，零列略去。

**定理。** 对每个固定整数 $h\ge1$，可以在因子 $r$ 内按 1396 的乘积方式读出全部非零项，每行至多 $C_r h$ 个数，每列至多 $C_r h M^{1/h}$ 个数。上界不依赖列数。

直接转置 1398 会把较长的表放在行上，且长度依赖列数。这里先把所有行的变号位置合在一起，再用下述区间分解。

<a id="interval"></a>

## 2　区间分解

有一列 $P\ge1$ 个连续小段，令 $B=\max(2,\lceil P^{1/h}\rceil)$。存在一族由整段组成的区间，使任一小段只出现于 $O(hB)$ 个区间，而任一整段组成的区间可以不交分成至多 $2h+1$ 个族中区间。

取深度至多 $h$ 的等分树，每个节点分成至多 $B$ 个相邻子节点，分到单段为止。在每个节点的子节点表上另建平衡二叉树。对其每个节点存由该表对应范围构成的所有整子节点前缀、后缀，也存单段。一个子节点参与的总数不超过其二叉祖先表长之和的两倍，逐层按上取整折半，故为 $O(B)$。

要分解一个区间，沿左右边界下降。在同一父节点内连续的完整子节点范围，可从两个端子节点的二叉最低共同祖先处分成左侧后缀和右侧前缀，只有一个子节点时直接用它。分开边界后，每侧每层只需一个前缀或后缀，完整叶段也作为完整子节点处理。整根为单段时直接使用。由此得证。

<a id="diff"></a>

## 3　按行变号的总数计费

按 1398 第 2 节对列向量操作，锚点列另在每行直接存其非零绝对值，列存 $1$。短表同样处理。对余下的列有严格正的归一差分权，各行给出 $h_0,\ldots,h_{r-1}$，其中 $h_0$ 为去掉统一逐列因子后的取值。第 $j$ 层差分在第 $i$ 个位置使用第 $i$ 至 $i+j$ 列。

每行每层忽略零后，若相邻两个非零值变号，就在较早位置之后切一次。共至多 $r(r-1)/2$ 次。切出的区间内部所用的每层差分均弱同号，任何子区间也如此。这一行在每个这样的区间都满足 1398 第 3 节的端值展开。

合并所有行的切口，将整张列序列分为 $P\le1+M r(r-1)/2$ 个小段。用第 2 节的区间族。每行分别把自己的每段弱同号区间分解，行上为每个分块存实际用到的至多 $r$ 个非零端值绝对值。于是每行费用 $O_r(h)$。每列对包含它的每个族中区间、每种端点方向选择，存该列展开中的非零系数并乘回列归一化因子。其费用为 $O_r(hB)$。任一非零项在对应分块内有至多 $r$ 个非负贡献，最大者即可。$\square$

若行集可分成 $J$ 份，各自允许对全体列作不同的同向排序或有不同的低秩表示，行表长度不增，列长可以用各份上界之和。这也允许给不同行选不同的列子集，只要求要读出的所有非零项都在对应子集中。对一个行若需并用数份子集，则行长相应相加。任意点集能否取得足够小的总费用仍需其他论证。

<a id="english"></a>

## English proof

Suppose $A_{ij}=a_i\cdot x_j$ in dimension $r$ with $M\ge2$ rows and arbitrarily many finite columns. Suppose all increasing full determinants of the columns have one strict sign after individual nonzero rescalings and reordering. For every integer $h\ge1$ we obtain row lists of length $O_r(h)$ and column lists of length $O_r(hM^{1/h})$, with accuracy factor $r$ independent of the number of columns.

Use the normalized positive differences of 1398 on the columns, handling the bounded number of anchors directly in each row. Short tables are immediate. In every row, whenever consecutive nonzero differences at one level have opposite signs, cut after the earlier starting index. There are at most $r(r-1)/2$ cuts per row. Every interval between its cuts, and every subinterval thereof, has a single weak sign at each internal difference level. Collect all cuts over the rows, making at most $P=1+Mr(r-1)/2$ pieces.

For $B=\max(2,\lceil P^{1/h}\rceil)$ split the ordered pieces into at most $B$ equal parts up to rounding, recursively to singletons. The depth is at most $h$. At each node use a balanced binary tree on its children. Store all prefixes and suffixes of each binary subtree, taking whole children. Include singletons. Each piece belongs to $O(B)$ such intervals at each level since the sizes of the binary ancestors sum to $O(B)$. A contiguous run of whole children can be expressed with at most two intervals by splitting at the lowest common binary ancestor of its endpoints. Thus any interval of pieces is a disjoint union of at most $2h+1$ stored intervals. After its boundaries have separated, each remaining boundary costs just one prefix or suffix per level.

In each row decompose its own sign intervals this way. For every resulting block store in that row the at most $r$ positive absolute endpoint values used by the expansion in 1398. In each column store the coefficients for all choices of ends on every stored interval containing it, restoring the column factor. The bounds follow since the expansion is a sum of at most $r$ nonnegative terms and its largest term suffices. $\square$
