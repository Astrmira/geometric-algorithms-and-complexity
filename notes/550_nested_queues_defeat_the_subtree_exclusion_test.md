# 550　逐批复制子树可以绕过整段路径上的排斥

2026-12-18 · [English proof](#english) · [子树排斥](548_every_discarded_edge_leaves_a_sequence_of_separated_merges.md#lock) · [分批费用](549_the_permutation_4231_and_choosing_the_ends_of_the_merged_paths.md#scope)

<a id="main"></a>

## 1　单独检验树上条件

取有根有序树。每条记录 $e$ 从一片叶子 $u_e$ 出发，在到根的路上选 $k$ 个不同的标记顶点 $x_1(e),\ldots,x_k(e)$，按从下往上排列。可有多条记录从同一叶子出发。用 $D(x)$ 表示以 $x$ 为根的子树，$x_0(e)=u_e$。要求对任何 $e\ne f$ 都有
$$
 u_f\in D(x_{i-1}(e))\quad\Longrightarrow\quad
 \{x_j(f):1\le j\le k\}\cap [x_i(e),x_k(e)]_{\rm tree}=\varnothing .
                                                                    \tag{1}
$$
这正是 548 定理 2 的抽象条件。可以把标记点换成从一个分支接到新点的边。具体地，在该点上方接一条无分叉的边，在其内部置标记，下端接原有的孩子，上端继承原来向根的连接。这样 (1) 对应的前一子树包含同样的叶子。

**定理 1。** 给定 $k,D\ge1$ 和 $B\ge2$，存在满足 (1) 的有限树，有 $N$ 片叶子、$DN$ 条记录。每片叶子发出 $D$ 条，整条记录依次完成再开始下一条。每个内部结点至少同时承担 $B$ 个标记，故树的总结点数至多
$$
                         N+kDN/B.                                  \tag{2}
$$
第一项标记的排斥范围还可扩大到同一来源**前一条记录末标记的整棵子树**。把 $B$ 取成至少 $kD$，每个标记点即使另用两个点表示，记录数与结点数之比仍可无界。

<a id="build"></a>

## 2　一次处理每棵输入树上的一列请求

先证辅助命题。每棵输入树有一个按序排列的清单，共 $q$ 项，每一项指定树内的一片叶子，叶子可重复。每项还需在原树根上方依次放 $h$ 个标记，$h\ge1$。允许复制输入树连同清单有限多次。要把全部副本合成一棵树，每个新点至少放 $B$ 个标记，并达到以下要求。

* 每个原副本的清单按项完成，在一项的所有标记放完以前，同一副本的其他项不能放标记。
* 对新标记满足 (1)，各项的首个新标记用该项输入树的**整个副本**作为前一子树。

先按 $h$、再按 $q$ 归纳。空清单不加点。对非空清单，已将前 $q-1$ 项处理完，得到由 $a$ 个原副本组成的一棵树。若 $a<B$，取这棵树的 $B$ 个独立副本，否则用一棵。给它们添共同父亲 $x$，设所含原副本数为 $p\ge B$。对每个原副本的第 $q$ 项，在 $x$ 放首标记。各自前一子树仍是分离的原副本。

若 $h=1$ 就完成了。若 $h>1$，当前有 $p$ 份后续任务，按原副本从左至右排成**一张新清单**，每项还要 $h-1$ 个标记。以整棵 $x$ 树为新输入，应用较小 $h$ 的命题，允许再复制。这样每棵 $x$ 树内的各份后续任务逐一完成。第一个后续标记用 $D(x)$ 作前一子树，正是所需排斥。原副本前 $q-1$ 项的标记全在 $x$ 下方，新增标记都在它们的终点以上。旧清单、同一步不同副本、以后各项之间均保持 (1)。这证明了辅助命题。

从单个叶子出发做 $D$ 轮。每轮将已有整棵树作输入，遍历其叶子，每片叶子给一个新请求，取 $h=k$。新一轮的第一个标记排斥同一整棵旧树，所以覆盖了定理中的加强条件。复制不会改变每片叶子的累计请求数。全树标记总数为 $kDN$，每个新顶点至少承担 $B$ 项，给出 (2)。$\square$

<a id="order"></a>

## 3　还可保留两字母的共同在场次序

把记录看成互异字母。在后序时间轴上，每个字母从其叶子即将被访问时开始，到其末标记处理完就结束。同一叶子发出的字母按轮次先后开始，叶子处把它们按开始顺序的逆序读一遍。内部点也按开始顺序的逆序读它承载的标记。同时到达末标记的字母按开始顺序结束。所有开始与结束都可在相应读出之前或之后按指定次序分开。

若 $e$ 先于 $f$ 开始，在两者都在场期间只会先读 $f$ 再读 $e$。一旦读到 $e$，在 $e$ 结束前不再读 $f$。同一叶子的情形由轮次及叶子读序即得。若叶子不同，$f$ 在右。$f$ 开始后若还读到 $e$，第一次这样的读出必在两片叶子的公共祖先 $x$。在造出 $x$ 的那步，每个原副本只有一项在 $x$ 被读到。若 $f$ 也在此读出，它先于 $e$，而两者以后的任务按副本从左到右先做完 $e$。若 $f$ 不在此读出，在 $x$ 子树内的投影上，当前整批后续任务做完前不会处理任何其他项。以后复制和添父亲都不改变这个次序。若 $e$ 已在 $x$ 到达末项，也直接成立。还可看出，当右边的字母先结束时，左边的字母在右边字母的整个在场期间都没有见证。因而压缩相邻同字母后没有五项交替。

这里允许每条记录单独用一个字母，没有控制它们合并成原弦后的列数，也没有给出欧氏坐标。下一篇给出真实弦不能实现上述树的一项定量原因。

<a id="english"></a>

## English proof

In an ordered rooted tree let a record $e$ start at a leaf $u_e$ and take $k$ distinct marks $x_1(e),\ldots,x_k(e)$ going up towards the root. Write $D(x)$ for a subtree and $x_0(e)=u_e$. The abstract exclusion of 548 says that for $e\ne f$,
$$
 u_f\in D(x_{i-1}(e))\quad\Longrightarrow\quad
 \{x_j(f):1\le j\le k\}\cap [x_i(e),x_k(e)]_{\rm tree}=\varnothing .
                                                                    \tag{1}
$$
One may put a unary edge immediately above each marked node and move the mark to its interior, with the same leaves in each preceding subtree.

**Theorem 1.** For $k,D\ge1$ and $B\ge2$ there is a finite example on $N$ leaves carrying $DN$ records. Each leaf sends $D$ successive records, each finished before the next begins marking. Every internal vertex receives at least $B$ marks. The total number of vertices is at most $N+kDN/B$. At the first mark the excluded subtree may even include the whole subtree of the previous terminal mark from the same leaf. Taking $B\ge kD$ makes the ratio of records to vertices unbounded as $D$ increases, even with the unary subdivisions.

For the construction, equip an input tree with an ordered list of $q$ requests from specified leaves, repetitions allowed. Each request needs $h\ge1$ further marks above that tree. We may make finitely many copies of the entire input with its list. We claim we can join the copies, with at least $B$ marks at each new vertex, so that each copy finishes its list one request at a time and (1) holds for the new marks. The preceding subtree of a first new mark is the entire original copy.

Induct first on $h$, then on $q$. An empty list needs no work. For $q>0$ process the first $q-1$ requests, producing a tree on $a$ original copies. If $a<B$ take $B$ copies of this tree, otherwise use one. Add a common parent $x$, now above $p\ge B$ original copies. Put the first mark of request $q$ of every original copy at $x$. Their preceding subtrees are disjoint. For $h=1$ this suffices. For $h>1$ form a single new list of the $p$ unfinished requests, in left to right order of the original copies. Use the whole tree at $x$ as input to the claim with $h-1$ further marks, allowing more copying. In each copy of this tree the tails are now finished serially. The first tail mark has exactly the required preceding subtree $D(x)$. The earlier requests ended below $x$ and all later marks are above their terminals, so all exclusions persist.

Begin with one leaf and perform $D$ rounds. Each uses the whole previous tree as input with one new request per leaf and $h=k$. This gives the stronger first exclusion and the prescribed number per leaf. Counting $kDN$ marks proves the size bound.

The construction also permits the pairwise order in 522 when each record has its own letter. In postorder a letter starts just before its leaf is visited, and ends just after its terminal mark. Letters of a common leaf start in round order. Read them once at the leaf in reverse start order. At each internal node read its marked letters in reverse start order, then close any ending letters in start order. Ties can be separated on either side of the readings.

For letters $e,f$ starting in that order, only $f$ followed by $e$ can occur during their common lifetime. For a common leaf this follows from the rounds. Otherwise the leaf of $f$ is to the right. The first reading of $e$ after $f$ starts, if any, is at a common ancestor $x$. At the step creating $x$ only one request per original copy was read there. If $f$ was also read, it came first, and the tails in that subtree finish in copy order with $e$ first. If $f$ was absent, no other request of that subtree is processed until those tails finish. Subsequent replication and attachment preserve this order. If $e$ ends at $x$ the assertion holds immediately. In particular if $f$ ends first then $e$ has no witness during its lifetime. The compressed word avoids a five-term alternation.

The letters are separate records. This does not bound the number of original chord labels after identification, or realize any coordinates. The next note gives a geometric obstruction.
