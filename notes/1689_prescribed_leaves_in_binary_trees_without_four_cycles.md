# 1689　无四圈图上指定一批二叉树叶的代价

2026-12-26 UTC · 手册第 2 问 · [生成](1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md#main) · [有限核验](../experiments/handbook_20261223/prescribed_leaves_and_scale_costs.py) · [English proof](#english)

<a id="main"></a>

每轮同时加入至少有两个已知邻居的顶点。这里单独处理几何切分的最底层。图只要求没有四圈，允许六圈及不等度。相关问题见 Coja-Oghlan、Feige、Krivelevich、Reichman 的 [Contagious Sets in Expanders，定理 6 及其前面的猜想](https://arxiv.org/pdf/1306.2465#page=6)。以下论证独立，保留了两个对数因子。

**定理。** 简单无四圈图有 $n$ 个顶点、最小度至少 $d\ge2$。有至多
$$
                 C n\,\frac{\log^2(2d)}{d^2}
$$
个种子，在 $O(\log(2d)(1+\log\log(4d)))$ 轮内生成全图。若容许多付一个 $\log(2d)$ 因子，则只用 $O(1+\log\log(4d))$ 轮。

## 1　每个指定叶平均消耗接近两次选择

可设 $d$ 充分大。固定任一根，取有 $M=2^k$ 个叶的有序满二叉树，各叶深度均为 $k$，其中 $\log_2 d\le M<2\log_2 d$。将树单射嵌入图中，根取固定顶点。按父先子后顺序，每个新位置从其父的尚未用过的邻居中均匀取一个，总有至少 $d/2$ 种选择。其余图边不受限。

对任意 $l\ge1$ 个指定叶位置、任意给定的像，有
$$
    \Pr(\text{这些像全都符合})\le
             (2/d)^{2l-2l/M}\le (16/d^2)^l .                       \tag{1}
$$

取叶全被指定的极大完整子树，允许单叶。若这样的子树含 $a$ 个叶，它的 $2a-1$ 个位置的像全部唯一确定或要求不可行。的确，两个子位置的像不同，由无四圈，它们至多有一个公共邻居。先为每棵这样的子树计入内部 $2a-2$ 条边上的指定选择。

若整树被指定，已有 $2M-2$ 次。否则，将这些子树各缩成一个指定位置。它们的父位置两两不同，否则一对兄弟本可合并。每个指定位置自身的进入边再计一次。其父若不为原根，也能在进入其父的边上再计一次。暴露父位置时，祖父已知，而指定位置的像由最初要求给定。二者如相同则单射不可能，如不同则公共邻居至多一个。这些父位置不在任何完整子树中，故没有重复收费。唯一可能的缺口是原根恰有一个子位置来自完整子树，此时 $l\ge M/2$，少计的一次不超过 $2l/M$。于是至少 $2l-2l/M$ 个步骤的可行选择至多一个。对每步条件于全部先前取值即得 (1)，没有假设不同树枝独立。

## 2　二阶矩及逐批补入

独立以概率 $p=64M^2/d^2$ 选图顶点，记所得集合为 $S$。对固定根，令 $X(S)$ 为上述随机嵌入中全体叶在 $S$ 内的概率。由单射，$\mathbb E X=p^M$。取两份独立嵌入，叶像集分别为 $F,F'$。固定第一份，按第二份落入 $F$ 的位置展开，并用 (1)，得
$$
\begin{aligned}
 \frac{\mathbb E X^2}{(\mathbb E X)^2}
    &=\mathbb E\, p^{-|F\cap F'|}\\
    &\le\sum_{l=0}^M {M\choose l} M^l
                         (16/(pd^2))^l\le e^{1/4}.
\end{aligned}
$$
这里每个指定位置最多试 $M$ 个像。由柯西不等式，$X>0$ 的概率超过一半，此时从 $S$ 出发 $k$ 轮足以生成该根。

现在每批只从尚未知的顶点中按 $p$ 抽取，再走 $k$ 轮。条件于此前的全部选择，把已知顶点也独立补抽后，所得整图样本包含在本批可用集内。因此每个仍未知顶点的失败率仍至多一半。作 $\lceil 2\log_2 d\rceil$ 批后，将余点全取。种子期望至多 $2pn+n/d^2$。事先固定这一过程的一次实现，把所有所取顶点移至第零轮，生成只会加快。若每批直接在全图独立抽样，合并各批并将各批单独从零开始走 $k$ 轮都未生成的顶点也作为种子，得到第二个轮数界。$\square$

<a id="english"></a>

## Prescribing leaves of a binary tree in a graph without four-cycles

**Theorem.** In a simple graph with no four-cycle and minimum degree at least $d\ge2$, some $O(n\log^2(2d)/d^2)$ initial vertices generate every vertex by the two-neighbor rule in $O(\log(2d)(1+\log\log(4d)))$ simultaneous rounds. An extra factor $\log(2d)$ in size permits $O(1+\log\log(4d))$ rounds. For context see [Contagious Sets in Expanders, Theorem 6 and the preceding conjecture](https://arxiv.org/pdf/1306.2465#page=6).

**Proof.** Assume $d$ sufficiently large. Fix any root and embed a perfect ordered binary tree with $M=2^k\in[\log_2 d,2\log_2 d)$ leaves and this root. In parent-first order choose each image uniformly among unused neighbors of its parent. At least $d/2$ choices remain at each step.

Prescribe the images of any $l$ specified leaves. Each maximal complete subtree with all leaves prescribed, including a singleton, has all images forced if feasible. Two distinct images have at most one common neighbor. Charge the $2a-2$ internal edges of such a subtree with $a$ leaves. This suffices for a prescription of all leaves. Otherwise contract all these subtrees. Their roots have distinct parents by maximality. Charge the edge entering each such root, and also the edge entering its parent whenever the parent is not the original root. Indeed, the grandparent has already been exposed and the prescribed subtree root has a predetermined image. Injectivity requires these images to differ, forcing the intervening parent. All charged positions are distinct. The only possible missing charge would occur at depth one, requiring $l\ge M/2$. Conditional on every earlier choice, at most one option can succeed at each of at least $2l-2l/M$ charged positions. The probability is at most $(2/d)^{2l-2l/M}\le(16/d^2)^l$.

Sample vertices independently with probability $p=64M^2/d^2$. Let $X$ be the conditional probability, given this sample, that all leaves of a random embedding are sampled. Its mean is $p^M$. For two independent leaf image sets $F,F'$, the second moment divided by the squared mean is $\mathbb E p^{-|F\cap F'|}$. Fix $F$ and expand over subsets of leaf positions of the second embedding landing in $F$. Each of $l$ positions has at most $M$ images to try. By the prescription bound the ratio is at most $(1+16M/(pd^2))^M\le e^{1/4}$. Thus with probability greater than one half the root is generated in $k$ rounds.

In each batch sample only the currently unknown vertices at rate $p$ and run $k$ rounds. The available set contains a fresh sample of the whole graph under the natural coupling. The expected number unknown at least halves at each batch. After $\lceil2\log_2 d\rceil$ batches add all remaining vertices. The expected cost is at most $2pn+n/d^2$. Move the seeds of one such realization to time zero. For the faster version use independent whole-graph samples in parallel and add any vertices missed by all of them. $\square$
