# 299　三种位置的固定深度恢复

2026-12-17 · [English proof](#english) · [二叉树抽样](285_sampling_blocks_by_binary_interpolation_trees.md#lemma) · [双点恢复](286_bounded_round_recovery_in_sparse_tables.md#main) · [误差传递](300_two_horizontal_scales_for_stable_interpolation.md#main)

<a id="main"></a>

## 1　允许哪两种证明

设有 $N=rm$ 个标号，至多 $J$ 行，每行有至多 $m$ 个不同的标号。行 $L$ 附有三个两两不交的指定子集 $L_1,L_2,L_3$，称为三个位置。标号 $u$ 在不同的行可以处于不同的位置。把 $(u,i)$ 看成一个带位置的标号。已知 $(u,i)$ 只用于要求第 $i$ 个位置的地方。

选一行为种子，支付一次。允许以下两种方式给出一行的证明。

* **按位置恢复。** 种子行立即激活。每个激活行 $L$ 给出全部 $(u,i)$，$u\in L_i$。一行在两个不同位置各有一个已知的带位置标号，下一轮就激活。每轮只使用轮初已有的标号。
* **短路证明。** 行图中，两不同行有至少两个公共标号就连边。目标行与某个种子在图中相距至多一个规定的常数，即为有证明。这种证明本身不提供带位置标号，不能用于激活别的行。

第二项在应用中只给普通精度。第一项要在三个位置上传递指定的不同精度。若直接把短路可达的行也拿去做下一次插值，误差可能失控。

**定理 1。** 固定
$$
       \sqrt2-1<a<1/2,\qquad p=1+a,\qquad D=J/r .
$$
设 $r\to\infty$，$r^{a-o(1)}\le m,D\le r^{O(1)}$，每个位置有至少 $m r^{-o(1)}$ 个标号。对每个 $\lambda=r^{-o(1)}\le1$ 和每个标号集 $W$，假定
$$
   \#\{L:|L\cap W|\ge\lambda m\}
         \le J r^{o(1)} (|W|/N)^p .
 \tag{1}
$$
右侧的次幂损失对 $W$ 一致，可依赖所选 $\lambda$。不要求所有行数达到 $J$。

则存在常数 $\nu>0$、正整数 $H,T$，选取至多 $r^{a-\nu}$ 个种子行后，除 $o(J)$ 行外，每行都有长度至多 $H$ 的短路证明或至多 $T$ 轮的按位置证明。常数允许依赖 $a$ 及多项式增长的固定指数。若位置下界及 (1) 对若干表一致，同一选择的常数和例外比例也一致。

证明中两个设计很重要。其一，把短路证明完全放在分块之前处理。其二，分块按带位置的标号进行，一行在最后一个位置遇到块时才分配。每个叶位可事先只指定一个块。

<a id="clean"></a>

## 2　先处理重复相交

选 $0<\kappa<a$，例如 $\kappa=a/2$。在余行的行图上，只要某行的半径 $H$ 球至少有 $Jr^{-\kappa}$ 行，就将它选为种子并删去这个球。共用至多 $r^\kappa$ 个种子。删去的行都有短路证明。余图每个这样的球都小于门槛。

记 $\sigma>0$ 为充分小的常数，$d=\lfloor D r^{-4\sigma}\rfloor$。对余下任意子族 $\mathcal F$，称行 $L\in\mathcal F$ 可用，若每个位置 $i$ 都有至少 $m r^{-\sigma}$ 个标号 $u$ 满足
$$
            \#\{L'\in\mathcal F:u\in L'_i,\ L'\cap L=\{u\}\}\ge d .
 \tag{2}
$$

**引理 2。** $H$ 足够大、$\sigma$ 足够小时，每个 $\mathcal F$ 中不可用的行都少于 $Jr^{-\sigma}$。

**证明。** 否则至少 $Jr^{-\sigma}/3$ 行在同一位置 $i$ 失败。只在这些行的第 $i$ 个位置上反复删除当前度数小于 $2d$ 的标号及其关联，某行损失至少 $m r^{-\sigma}$ 个标号即移出。每个标号只删一次，移出的行至多
$$
               \frac{2dN}{m r^{-\sigma}}\le 2Jr^{-3\sigma}.
$$
还有行留下。在每个留下的原行中，去掉删除的标号及原先满足 (2) 的标号后，仍有至少 $\lambda m$ 个标号，$\lambda=r^{-o(1)}$ 可统一取为位置比例下界的一半。每个这样的标号通过第 $i$ 个位置至少连到 $d$ 个留下的行，与原行有至少两个公共标号。这里允许把原行本身算入一步可达。

从任一留下的行出发，记至多 $j$ 步可达的留下行数为 $M_j$，取这些行中上述标号的并 $W_j$。由 (1) 及每个标号的选择数，
$$
           |W_j|\ge N(M_j/J)^{1/p}r^{-o(1)},\qquad
           \frac{M_{j+1}}J\ge r^{-4\sigma-o(1)}(M_j/J)^{1/p}.
$$
又 $M_1\ge d$。先取 $H$ 使 $p^{1-H}<\kappa/3$，再取 $\sigma$ 使 $4\sigma\sum_{j=0}^{H-1}p^{-j}<\kappa/3$。于是 $M_H>Jr^{-\kappa}$，矛盾。$\square$

<a id="blocks"></a>

## 3　按最后遇到块的位置分配行

选固定下降序列
$$
                1>b_0>b_1>\cdots>b_s=0
$$
和常数 $\xi>0$，使 $1-b_0<a-10\xi$，且对每对相邻的 $c=b_{i-1},b=b_i$ 有
$$
              pc-2a<-10\xi,\qquad
              1-b+pc-2a<a-10\xi .
 \tag{3}
$$
确实，在 $b=c=1-a$ 时，第一式左边、第二式左边减 $a$ 均为 $1-2a-a^2<0$。当 $c=b$ 同时下降两者不增加。把 $b_0$ 选得稍大于 $1-a$，再取足够细的固定分割即可。

令 $m_*$ 为三个位置长度在所有余行中的最小值，若没有余行则已完成。设 $z_s=1,t_s=0$，倒推
$$
                 z_{i-1}=2z_i,\qquad t_{i-1}=t_i+1.
$$
在所有余行上做按位置恢复。用 $C_j(A)$ 表示从种子行集 $A$ 经过 $j$ 轮后得到的全部带位置标号。

最初没有带位置标号被分块。依次执行第 $0,\ldots,s$ 层。在第 $i$ 层，只要某个 $|A|\le z_i$ 的 $C_{t_i}(A)$ 含至少 $m_*r^{b_i}$ 个尚未分块的带位置标号，就把它在未分块部分的**全部**带位置标号构成一个块，记下种子集 $A$。分块只影响后面还能取哪些标号，推导始终使用整张余表。到第 $i$ 层结束，所有已经得到的块至多
$$
                        3N/(m_*r^{b_i})=r^{1-b_i+o(1)} .
 \tag{4}
$$

把一行分给第一次三个位置都已经接触到块的层。一个位置只需有一个属于该位置的标号被分块。末层每行本身能用一个种子给出所有位置，故没有未分配的行。第零层的所有块都支付种子，一轮之后这一层的行就已激活，费用由 (3) 前的选择足够小。

固定第 $i\ge1$ 层，记其行族为 $\mathcal A$。每行在本层开始时有一整个位置尚未分块。因此由上层停止条件，对任意至多 $z_{i-1}$ 个种子，经至多 $t_{i-1}$ 轮能激活的 $\mathcal A$ 中的行数至多
$$
                     h=Jr^{-p(1-c)+o(1)}=D r^{pc-a+o(1)}.
 \tag{5}
$$
事实上，取闭包中在本层开始时尚未分块的带位置标号，忘掉位置后得到 $W$，则 $|W|<m_* r^c$。每个所计行在 $W$ 中至少有 $m_*$ 项，用 (1) 即得。可把上界上取整且至少取一，不改变指数上界，因为 $D\ge r^{a-o(1)}$。

<a id="tree"></a>

## 4　叶位不需要很多种选择

取充分大的固定整数 $t$，$l=2^t$。令 $\mathcal F_1=\mathcal A$，$\mathcal F_{j+1}$ 为 $\mathcal F_j$ 中对它自身可用的行。由引理 2，转到 $\mathcal F_t$ 时共损失 $o(J)$ 行。取在 $\mathcal F_t$ 中度数至少 $d$ 的带位置标号为目标。低度带位置标号总共至多贡献 $3Nd$ 次关联。故再去掉至多 $3Nd/m_*=o(J)$ 行，其余行在每个位置都有目标。只要恢复全部目标，再做一轮即可。

给定目标 $(u,i_0)$，构造深度 $t$ 的满二叉证明树，根的输入为该目标。若内部结点的输入在第 $c_0$ 个位置，它的两个孩子分别给出其余两个位置的标号，按位置编号排序。根预定 $d$ 个候选行。高度 $j>1$ 的结点行在 $\mathcal F_j$ 中，为两个孩子各选一个符合 (2) 的标号，再分别从预定的 $d$ 个 $\mathcal F_{j-1}$ 行中选一个。高度为一时，对每行的每个所需位置预定**一个**至本层结束已经接触的块及一个交叠标号，两个叶位直接填这些块。所选块可以来自更早的层。

这样证明数至少为
$$
                         d^{\,l-1}(m r^{-\sigma})^{\,l-2}.
 \tag{6}
$$
内部结点之间共有 $l-2$ 条边。相邻行的交只有连接标号，叶位的标号由父行和所需位置预定。已知根的目标，整棵树每条边的位置编号都已确定。因此上式没有隐含的重复编号。

**邻居的层数。** 对每个 $1\le j\le i$，把 (5) 写成
$$
                       h_j=D r^{p b_{j-1}-a+o(1)} .
 \tag{7}
$$
它也限制 $\mathcal A$ 中由 $z_{j-1}$ 个种子在 $t_{j-1}$ 轮激活的行，因为本层开始前未分块的整个位置在第 $j$ 层开始前也未分块。

给定内部结点的任意两个邻居，根另有固定邻居 $(u,i_0)$。邻行用自身一个种子即可，固定目标也可支付一条含它的行。若两个给定邻居都不是块，候选行数至多 $h_i$。若给定邻居中有块，且所给的块都在正层，令 $j$ 是这些块的**最早**层数。每个给定邻居能用至多 $z_j$ 个种子在 $t_j$ 轮内提供。两个邻居给出两个不同位置，联用它们的种子，至多 $t_j+1$ 轮能激活所有候选行，故候选数至多 $h_j$。这个估计同时考虑所有可能的交叠标号。第零层的叶块已经支付，后面不对它的取值加限制。

<a id="sample"></a>

## 5　依叶块的层数抽样

对正层 $1\le j\le i$ 写
$$
       g_j=r^{p b_{j-1}-2a+\xi},\qquad \pi_j=r^{3\xi}g_j.
$$
由 (3) 有 $0<g_i\le\cdots\le g_1$ 且 $\pi_1<1$。将 $\sigma$ 取得足够小，使对充分大的 $r$ 有 $h_j/(md)\le g_j$。每个叶位各自独立抽样，第 $j$ 层的每个块独立地以概率 $\pi_j$ 选取。第零层固定选取。实际支付时只需取各次选择的并。

固定目标，在其 (6) 所计证明中均匀选一个。指定 $k\ge1$ 个叶位及各自一个正层块，层数为 $j_1,\ldots,j_k$。则同时符合的概率至多
$$
                         r^{2\xi k}\prod_{b=1}^k g_{j_b}.
 \tag{8}
$$

**计数。** 如 [285 第 3 节](285_sampling_blocks_by_binary_interpolation_trees.md#count)，称下方叶位均被指定的结点为满结点。先自下而上填写满的内部结点，然后自上而下填写其余内部结点。行已填好后边标号由唯一交或预定选择确定。在已知相邻两行前无需选定边标号，若要选未知孩子行则先在父行给至多 $m$ 个输入选择。

以根花 $d$、非根内部结点连同输入花 $md$、叶位免费为基准。基准除以 (6) 至多为 $r^{\sigma(l-2)}$。每个满的内部结点及每个有满孩子的非满内部结点可用 (7) 代价代替，因为已有两个给定邻居。对非根，代价比至多 $g_i$，若直接用了指定叶块则改用最早的相应 $g_j$。一个被指定叶位只会在它的父结点产生这项替换，两个叶位同时用到时分给较早的一个。

若 $k<l$，极大满子树共有 $c'$ 棵，其中可有单叶，合计 $k-c'$ 个满的内部结点。它们有 $c'$ 个不同的非满父结点。若根不在其中，共 $k$ 个非根代价比，可以一一分给 $k$ 个指定叶位。确实，先做涉及特定叶块的分配，再用 $g_i\le g_{j_b}$ 任意分配其余各项。若根在其中，根直接保留原价，此时 $k\ge l/2$，损失至多一个 $g_i^{-1}$ 因子。若 $k=l$，内部结点共 $l-1$ 个，根按 (7) 的代价比还要乘 $m$，总损失至多 $m/g_i$。因此总的额外因子至多
$$
       r^{\sigma(l-2)}
             \begin{cases}1,&k<l/2,\\ m/g_i,&k\ge l/2.\end{cases}
$$
先把 $t$ 取大，使 $m/g_i\le r^{\xi l/2}$，再取 $\sigma$ 使 $\sigma l<\xi$ 并满足前面的约束，即得 (8)。

**不同概率的二阶矩。** 每个证明贡献其全部叶位选中的指示量，除以该证明的选中概率。令 $Z$ 为这些量的算术平均，$\mathbb E Z=1$。取两个独立均匀证明，二阶矩等于在同一叶位用到同一正层块时乘上相应的 $\pi_j^{-1}$，再取期望。固定第一个证明，对这些乘积按 $\pi_j^{-1}=1+(\pi_j^{-1}-1)$ 展开。第二个证明在指定叶位与它相同的概率由 (8) 控制。因此
$$
        \mathbb E Z^2\le 1+\sum_{k=1}^l\binom lk r^{-\xi k}=1+o(1).
$$
于是一个目标以概率 $1-o(1)$ 被恢复。独立重复 $O(\log(2N))$ 次可用并界同时处理全部目标。由 (4)，所有重复的期望种子数除第零层外至多
$$
 O\left(\sum_{j=1}^i
          r^{\,1-b_j+p b_{j-1}-2a+4\xi+o(1)}\right).
$$
由 (3) 有固定幂次余量。用 Markov 不等式可同时满足成功和成本界。叶块至多需要 $t_0$ 轮，证明树另用 $t$ 轮，最后激活行再一轮。对固定层数取并，再计入短路及第零层种子，总数仍至多 $r^{a-\nu}$，$T=t_0+t+1$ 足够。定理得证。$\square$

<a id="english"></a>

## Bounded-depth recovery with three roles

There are $N=rm$ labels and at most $J$ rows of at most $m$ distinct labels each. Each row $L$ has three disjoint subsets $L_1,L_2,L_3$. A token $(u,i)$ means that label $u$ is available in role $i$ only. Select seed rows at unit cost. We allow two types of proof.

* In the activation process a seed is active at time zero. An active row supplies all $(u,i)$ for $u\in L_i$. A row with one available token in each of two distinct roles becomes active in the next round.
* Join two distinct rows in a graph if they share at least two labels. A path of bounded length to a seed is a second type of proof. This type alone supplies no tokens.

**Theorem.** Fix $\sqrt2-1<a<1/2$, put $p=1+a$ and $D=J/r$. Assume $r\to\infty$, $r^{a-o(1)}\le m,D\le r^{O(1)}$ and each role has at least $m r^{-o(1)}$ labels in each row. For each $\lambda=r^{-o(1)}\le1$ assume, uniformly over label sets $W$,
$$
          \#\{L:|L\cap W|\ge\lambda m\}
                 \le J r^{o(1)}(|W|/N)^p.
$$
The loss may depend on the choice of $\lambda$. For constants $\nu>0$ and $H,T$ one can choose at most $r^{a-\nu}$ seed rows so that all but $o(J)$ rows are within graph distance $H$ of a seed or active within $T$ rounds. The constants depend only on $a$ and the fixed polynomial growth exponents. All estimates are uniform for families satisfying uniform hypotheses.

**Repeated intersections.** Fix $\kappa=a/2$. While a ball of radius $H$ in the remaining graph contains at least $Jr^{-\kappa}$ rows, select its center and delete the ball. This costs at most $r^\kappa$. In what follows work on the remaining rows only.

Let $d=\lfloor Dr^{-4\sigma}\rfloor$ for a sufficiently small fixed $\sigma>0$. In a subfamily $\mathcal F$, call a row $L$ usable if in every role $i$ at least $m r^{-\sigma}$ labels $u$ each admit $d$ choices of $L'\in\mathcal F$ with $u\in L'_i$ and $L'\cap L=\{u\}$. For sufficiently large $H$ and small $\sigma$, fewer than $Jr^{-\sigma}$ rows in any $\mathcal F$ are unusable.

Otherwise at least $Jr^{-\sigma}/3$ rows fail in one fixed role $i$. Within these rows in this role repeatedly delete labels of current degree below $2d$ and remove any row losing at least $m r^{-\sigma}$ labels. At most $2dN/(mr^{-\sigma})\le2Jr^{-3\sigma}$ rows are lost. Each surviving row has at least $\lambda m$ labels, for a common $\lambda=r^{-o(1)}$, that survive and originally lacked the required $d$ single-intersection choices. Each leads to at least $d$ surviving rows at distance at most one, including possibly the starting row.

Let $M_j$ count surviving rows reachable in at most $j$ steps from a fixed survivor. The union of those labels over the reachable rows has size at least $N(M_j/J)^{1/p}r^{-o(1)}$ by the hypothesis. Counting incidences with the next rows gives
$$
      M_1\ge d,\qquad M_{j+1}/J\ge r^{-4\sigma-o(1)}(M_j/J)^{1/p}.
$$
Choose $H$ with $p^{1-H}<\kappa/3$ and then $\sigma$ with $4\sigma\sum_{j=0}^{H-1}p^{-j}<\kappa/3$. This contradicts the ball bound.

**Blocks.** Fix $1>b_0>\cdots>b_s=0$ and $\xi>0$ so that $1-b_0<a-10\xi$ and for each adjacent pair $c=b_{i-1}, b=b_i$,
$$
                 pc-2a<-10\xi,\qquad 1-b+pc-2a<a-10\xi.
$$
At $c=b=1-a$ the two margins before introducing $\xi$ are governed by $1-2a-a^2<0$. Both inequalities only improve along the diagonal as $b$ decreases. Start just above $1-a$ and take a sufficiently fine fixed subdivision.

Let $m_*$ be the minimum role size, assuming rows remain. Set $z_s=1,t_s=0$ and $z_{i-1}=2z_i,t_{i-1}=t_i+1$. At stage $i=0,\ldots,s$, while at most $z_i$ seeds in $t_i$ rounds can supply at least $m_*r^{b_i}$ as yet unassigned tokens, take all their unassigned tokens as one block and record the seeds. Activation always uses the full remaining table. The total number of blocks up to stage $i$ is at most $3N/(m_*r^{b_i})=r^{1-b_i+o(1)}$.

Assign each row at the first stage by the end of which every role meets a block. All rows are assigned since at the final stage a single seed provides the whole row. Pay for all stage-zero blocks, giving the stage-zero rows after one further round.

Fix $i\ge1$ and let $\mathcal A$ consist of the rows assigned at stage $i$. At the start of stage $i$ an entire role in each such row was still unassigned. For any $1\le j\le i$, at most $z_{j-1}$ seeds in $t_{j-1}$ rounds can activate at most
$$
                        h_j=D r^{p b_{j-1}-a+o(1)}
$$
rows of $\mathcal A$. Indeed, among the tokens supplied take those unassigned at the start of stage $j$ and forget their roles. The resulting set has size below $m_* r^{b_{j-1}}$ by the stopping condition. It contains at least $m_*$ labels of each counted row. Apply the hypothesis with $\lambda=m_*/m$.

**Proof trees.** Take a large fixed $t$ and $l=2^t$. Starting with $\mathcal F_1=\mathcal A$, let $\mathcal F_{j+1}$ be the rows usable in $\mathcal F_j$. We lose $o(J)$ rows up to $\mathcal F_t$. Target all tokens of degree at least $d$ in $\mathcal F_t$. Tokens of smaller degree account for at most $3Nd$ incidences. Except for at most $3Nd/m_*=o(J)$ more rows, every role has a target.

For one target take a complete binary tree of depth $t$ with that input at the root. Every internal row receives a token in one role and requests one token in each other role, in increasing role order. Prescribe $d$ root choices. At height $j>1$ the row is in $\mathcal F_j$. For each child choose an eligible label of the requested role and one of its $d$ prescribed single-intersection rows in $\mathcal F_{j-1}$. At height one fix just one block and one contact for each requested role of the row, using any stage up to $i$. The number of proofs is at least
$$
                           d^{l-1}(m r^{-\sigma})^{l-2}.
$$
Indeed there are $l-2$ edges between internal rows. Their labels are determined by the endpoint rows, and the leaf contacts are fixed given the parent row and role.

Given two neighbors of an internal node, count possible rows at that node. The root has the target as an additional fixed neighbor. A neighboring row costs one seed, as does a row supplying the target. If neither given neighbor is a block, there are at most $h_i$ candidates. When one or both given neighbors are blocks of positive stage, use $h_j$ for the **earliest** such stage $j$. Each neighbor then needs at most $z_j$ seeds and $t_j$ rounds. The two neighbors together supply different roles to every candidate, activating them all with at most $2z_j$ seeds in $t_j+1$ rounds. We never need to prescribe a stage-zero leaf.

**Sampling with different probabilities.** Put $g_j=r^{p b_{j-1}-2a+\xi}$ and $\pi_j=r^{3\xi}g_j$ for $1\le j\le i$. Then $g_i\le\cdots\le g_1$, $\pi_1<1$ and $h_j/(md)\le g_j$ for sufficiently small $\sigma$. Independently at each leaf position, take each stage-$j$ block independently with probability $\pi_j$. Stage-zero blocks are always available.

For a uniform proof of a given target, the probability of matching specified positive-stage blocks at $k\ge1$ prescribed positions of stages $j_1,\ldots,j_k$ is at most
$$
                            r^{2\xi k}\prod_{b=1}^k g_{j_b}.
$$
Here is the count, extending [285, Section 3](285_sampling_blocks_by_binary_interpolation_trees.md#count). A node is full if all leaves below it were prescribed. Fill full internal nodes upwards, then all others downwards. Use a baseline of $d$ choices at the root, $md$ at every other internal node including its input, and one at a leaf. The baseline exceeds the lower bound on proof count by a factor $r^{\sigma(l-2)}$. Every full internal node and every nonfull node with a full child has two given neighbors. The relative cost at a nonroot such node is at most $g_i$ unless using a prescribed leaf directly, in which case use $g_j$ for the earliest prescribed child block. A prescribed leaf can cause this replacement at its own parent only.

If $k<l$, the $c'$ maximal full subtrees include $k-c'$ internal nodes and have $c'$ different nonfull parents. Thus there are $k$ discounts unless one of those parents is the root. Assign the discounts involving prescribed leaves to their corresponding earliest children first, then the others arbitrarily since $g_i\le g_{j_b}$. If the root is involved, keep its baseline cost and lose at most $1/g_i$, with $k\ge l/2$. If $k=l$, there are $l-1$ internal nodes and the relative root cost has an extra factor $m$, for a total loss at most $m/g_i$. First take $t$ large so $m/g_i\le r^{\xi l/2}$, then $\sigma$ small so $\sigma l<\xi$. This proves the probability bound.

Average the indicator that all leaves have been selected over all proofs, dividing each indicator by its own success probability. This random variable has mean one. Its second moment is the expected product for two independent uniform proofs of $\pi_j^{-1}$ over positions sharing the same positive-stage block. Fix the first proof, expand each factor as $1+(\pi_j^{-1}-1)$ and apply the matching bound to the second proof. The result is at most $1+\sum_{k=1}^l\binom lk r^{-\xi k}=1+o(1)$. Repeat independently $O(\log(2N))$ times for simultaneous success over all targets. Expected seed cost, excluding stage zero, is at most a constant times
$$
              \sum_{j=1}^i r^{1-b_j+p b_{j-1}-2a+4\xi+o(1)}.
$$
The exponent inequalities give a fixed power saving. Markov's inequality allows the cost bound and success simultaneously. Use the union over the fixed number of stages, including the seeds for graph paths and stage zero. The blocks require at most $t_0$ rounds, the tree $t$ and activation of the target rows one more. This proves the theorem. $\square$
