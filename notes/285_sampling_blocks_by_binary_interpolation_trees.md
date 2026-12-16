# 285　用二叉插值树从少量标号块恢复行

2026-12-17 · [English proof](#english) · [稀疏表的恢复定理](286_bounded_round_recovery_in_sparse_tables.md) · [平面弱网](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

## 1　哪些标号能从已知值推回

考虑有限标号集，每个标号有一种颜色。给定一张表，每行是一批不同标号，允许重复行，行号区分各次出现。一次操作把含有两个已知异色标号的行变成全行已知。一轮中各行并行操作，只用轮初已知的标号。应用中颜色是横坐标，一行中的高度近似满足同一个仿射关系。因此知道两个不同横坐标处的高度，就能近似算出该行的其他高度。此处只论标号，不涉及误差。

有一族可选的标号块。选入一块便得到其中全部标号。给定目标标号 $u$，希望从少量块推回 $u$。如果每次推导都需要两项，可以把推导排成一棵二叉树。不同推导可以大量复用一批块。下文的二阶矩估计允许这种复用。

<a id="lemma"></a>

## 2　抽样引理

固定正整数 $t$，取深度 $t$ 的有序满二叉树，$l=2^t$ 个叶位，内部结点数为 $l-1$。一个证明由下列对象组成。

* 每个内部结点填一行，根行含 $u$。每个叶位填一个可选块。
* 每条边填一个同时属于两端的标号。根的输入是 $u$，其他内部结点的输入是连向父结点的边标号。每个内部结点的输入和通向两个孩子的边标号三色互异。
* 一组给定的行与块填法还要记录边标号。证明以整棵填好的树区分，不允许仅靠另加编号重复计数。

得到全部叶块后，从下向上做 $t$ 轮操作就能恢复 $u$。

**引理 1。** 设 $r\to\infty$，参数 $d,m,h\ge1$ 至多为 $r$ 的固定次幂，写
$$
                      q=\frac{h}{d m^2}\le1 .
$$
对 $u$ 有一个证明族，满足以下条件。所有 $r^{o(1)}$ 因子一致，深度固定。

1. 证明数至少为 $(d m^2)^{l-1}r^{-o(1)}$。每行至多 $m$ 个标号。根行至多 $d\,r^{o(1)}$ 种。给定父行和输入标号，孩子行至多 $d\,r^{o(1)}$ 种。
2. 每个标号属于至多 $r^{o(1)}$ 个可选块。已知一条边的两端后，其标号至多有 $r^{o(1)}$ 种。此条件只对可在证明中相邻的对象要求。
3. 给定一个内部结点的任意两个邻居，该结点行至多 $h\,r^{o(1)}$ 种。根另有一个固定邻居 $\{u\}$。

每个叶位独立选块，每块在该位独立以概率
$$
                      p=\min\{1,\,r^\delta q^{1-1/l}\}             \tag{1}
$$
选入，$\delta>0$ 任意固定。则以概率 $1-o(1)$ 有一个证明的各叶块都在相应位置被选入。同一块在不同位置的选择相互独立，实际使用时只需支付一次。

这里给定邻居时，给的是邻行或邻块的身份，不需要事先给出连接标号。允许在证明族中预先限制每个输入可选的行。

<a id="count"></a>

## 3　固定一些叶位会损失多少证明

在证明族中均匀抽一个证明。指定 $j\ge1$ 个叶位和这几处的块。我们证明同时相符的概率至多
$$
                         r^{o(1)} q^{(1-1/l)j}.                     \tag{2}
$$

把子树的叶位都已指定的结点称作满结点，其余称作部分结点。先从叶向根填满结点，再按从根向叶的顺序填部分结点。一条边的标号留到两端都知道时才定，此时至多花 $r^{o(1)}$ 种选择。若为选下一行需要先定输入，先在父行中付至多 $m$ 个选择，之后不重复计算。

若 $j=l$，每个内部结点都有两个已定孩子，至多花 $h\,r^{o(1)}$。除以证明数即得 $r^{o(1)}q^{l-1}$。

设 $j<l$。包含指定叶位的极大满子树共有 $c$ 棵，单叶也算。它们合计有 $j-c$ 个内部结点。它们的 $c$ 个父结点互异，否则有两个满孩子的父结点也是满的。令 $e$ 表示根是否为这 $c$ 个父结点之一，取值为零或一。

逐项与不限制时的计数因子比较。不限制时根花 $d$，每个非根内部结点连同输入花 $md$，每个叶位连同输入花 $m$，忽略 $r^{o(1)}$。叶位用到了条件 2 对每个标号所属块数的限制。以下应用中的块两两不交。这些因子之积是 $(dm^2)^{l-1}$。

* 指定的 $j$ 个叶位共省去 $m^j$。
* 每个满的非叶结点将 $md$ 换成 $h$。输入由父行确定后再填。
* 每个有满孩子的非根部分结点，给定父行和满孩子也将 $md$ 换成 $h$。根若有满孩子，可把 $d$ 换成 $\min(d,h)$。其余部分结点照原价计算。

于是概率至多为
$$
 r^{o(1)}m^{-j}\left(\frac{h}{md}\right)^{j-e}
                  \min(1,h/d)^e .
$$
若 $e=0$ 即为 $r^{o(1)}q^j$。若 $e=1$，根有一个满孩子，故 $j\ge l/2$。又
$$
           \min(1,h/d)/m\le\sqrt q .
$$
这时上界至多 $r^{o(1)}q^{j-1/2}$。两种都给出 (2)。

## 4　二阶矩与同时恢复

若 $p=1$ 则直接成立。否则记符合选择的证明数为 $Z$。取两个独立均匀证明，设 $J$ 是它们叶块相同的位置集合。独立选块给出
$$
 \frac{\mathbb E Z^2}{(\mathbb E Z)^2}
  =\mathbb E p^{-|J|}
  =\sum_{I\subseteq[l]} (p^{-1}-1)^{|I|}\Pr(I\subseteq J)
  \le 1+\sum_{j=1}^l\binom lj r^{o(1)-\delta j}=1+o(1).
$$
最后一步先固定第一个证明，对第二个用 (2)。由方差界得到引理。$\square$

若有 $s\le r^{O(1)}$ 个目标满足同样的条件，独立重复 $O(\log(2s))$ 次，以并界和 Markov 不等式，可同时恢复它们，用块数至多
$$
                    O_t(1+M p\log(2s)),
$$
其中 $M$ 是可选块总数。取并时不要求不同目标的证明相互独立。

<a id="english"></a>

## Sampling blocks by binary interpolation trees

One round of recovery fills every row that already contains two known labels of different colors. All decisions use the set known at the start of the round. In the application a color is an abscissa and a row carries approximate affine data. Here we study only the combinatorial rule.

**Sampling lemma.** Fix $t\ge1$ and put $l=2^t$. A proof for $u$ fills an ordered complete binary tree of depth $t$ with rows at its internal nodes and selectable blocks at its leaves. Each edge carries a label shared by its ends. The input to the root is $u$ in the root row. Every other internal node receives its incoming edge label. At each internal node the input and the two outgoing labels have three distinct colors. Knowing all the leaf blocks recovers $u$ in $t$ rounds.

Let $r\to\infty$ and let $1\le d,m,h\le r^{O(1)}$ with $q=h/(dm^2)\le1$. Assume a family of distinct filled proofs with the following uniform bounds.

1. There are at least $(dm^2)^{l-1}r^{-o(1)}$ proofs. Each row has size at most $m$. There are at most $d\,r^{o(1)}$ root choices and at most $d\,r^{o(1)}$ choices for a child row given its parent row and input.
2. Each label belongs to at most $r^{o(1)}$ selectable blocks. For any two given objects occurring as neighbors, there are at most $r^{o(1)}$ choices for their edge label.
3. Given any two neighbors of an internal node, at most $h\,r^{o(1)}$ rows can fill it. The root has the extra fixed neighbor $\{u\}$. Giving the neighbors specifies their identities alone.

At each leaf position sample each block independently with probability $p=\min(1,r^\delta q^{1-1/l})$ for any fixed $\delta>0$. Make these choices independently across positions as well. With probability $1-o(1)$ some proof has every leaf block sampled in its position.

**Proof.** For any prescribed $j\ge1$ positions and specified blocks there, the fraction of matching proofs is at most
$$
                         r^{o(1)}q^{(1-1/l)j}.                      \tag{3}
$$
Call a node full if all its descendant leaves are prescribed, including a prescribed leaf itself. Fill full nodes from the bottom up, then the remaining nodes from the top down. Whenever possible defer choosing the connecting label until both ends are fixed, at subpolynomial cost. For $j=l$ there are at most $h^{l-1}r^{o(1)}$ fillings by the two-neighbor condition, as required.

For $j<l$ let $c$ be the number of maximal full subtrees, single leaves included. They have $j-c$ internal nodes in all. Their $c$ parents are distinct, since two full siblings would have a full parent. Let $e$ indicate whether the root is among these parents.

The unrestricted top-down factors, suppressing $r^{o(1)}$, are $d$ at the root, $md$ at every other internal node including the input choice, and $m$ per leaf including its input. Their product is $(dm^2)^{l-1}$. Prescribing the leaves saves $m^j$. Each full internal node costs $h$ in place of $md$. Each nonroot parent of a maximal full subtree also costs $h$ in place of $md$ by using its already specified parent and full child. The root, if such a parent, costs $\min(d,h)$ in place of $d$. Thus the fraction is at most
$$
       r^{o(1)}m^{-j}(h/(md))^{j-e}\min(1,h/d)^e .
$$
For $e=0$ this is $r^{o(1)}q^j$. For $e=1$ we have $j\ge l/2$ and $\min(1,h/d)/m\le\sqrt q$, giving at most $r^{o(1)}q^{j-1/2}$. Both imply (3).

Assume $p<1$. Let $Z$ count proofs surviving the samples. For two independent uniform proofs let $J$ be the set of matching leaf positions. By independence of the samples,
$$
 \frac{\mathbb E Z^2}{(\mathbb E Z)^2}
   =\mathbb E p^{-|J|}
   =\sum_{I\subseteq[l]}(p^{-1}-1)^{|I|}\Pr(I\subseteq J)
   \le1+\sum_{j=1}^l\binom lj r^{o(1)-\delta j}=1+o(1).
$$
Here we condition on the first proof and apply (3) to the second. This proves the assertion. For $s\le r^{O(1)}$ targets with uniform estimates, repeat independently $O(\log(2s))$ times. A union bound and Markov's inequality give simultaneous recovery using $O_t(1+Mp\log(2s))$ blocks out of $M$. Each block need only be paid for once. $\square$
