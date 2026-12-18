# 607　给未抽到的二元差异逐点定价

2026-12-18 · [English proof](#english) · [单包含图](https://www.sciencedirect.com/science/article/pii/S0890540184710972) · [Lee，推论 4.3](https://arxiv.org/pdf/1608.01612#page=15) · [两张通道的连接](605_pricing_a_stopped_wall_at_the_earlier_affine_core.md#join)

<a id="main"></a>

## 1　只在小直径区域内要求能写成差

给固定有限图 $G=(V,E)$，有限坐标集 $J$。给每条边 $vw$ 一个向量 $c_{vw}\in\{0,1\}^J$，以 $|c|$ 表示一的个数。对每个坐标独立以概率 $\theta\in(0,1]$ 观察，得 $R$。以下资料在抽样前确定。

* 有 $V$ 的随机分块，每条边两端同块的概率至少 $\epsilon>0$。
* 对分布中每个可能的块 $B$，有一张二元表 $(x_v^B)_{v\in B}$，其行作为 $J$ 上的集合的 VC 维至多 $d$。对块内每条边，
$$
                 c_{vw}=x_v^B\mathbin{\oplus} x_w^B.            \tag{1}
$$

同一顶点在不同块内的读数可以不同。允许一条边在若干分块中完全不用。

**定理 1。** 存在只用 $R$ 和固定资料确定的非负价格 $b_R(v)$，使
$$
 \begin{split}
 \mathbb E\,\exp(c_\epsilon b_R(v))&\le C_\epsilon\qquad(v\in V),\\
 c_{vw}|_R=0&\Longrightarrow\quad
       \theta |c_{vw}|\le C(1+d)\max\{b_R(v),b_R(w)\}.           \tag{2}
 \end{split}
$$
第二行对给定 $R$ 的**所有**边同时成立。若只在部分块内对部分边要求 (1)，而每条边被覆盖且满足等式的概率至少 $\epsilon$，结论仍成立。

按价格从小到大处理顶点，每点可看完 $R$ 后选至多 $l$ 条连向在先顶点且观察差为空的边。每个固定 $a>0$ 都有
$$
         \mathbb E\sum_{\text{选中边}}(1+\theta |c_{vw}|)^a
                 =O_{\epsilon,a}\big(l(1+d)^a |V|\big).         \tag{3}
$$
一个早顶点可被任意多次使用。也可看完 $R$ 后任取匹配。没有用全局候选对数乘尾概率。

<a id="unit"></a>

## 2　每个固定行的一次预测

以下是 [Haussler、Littlestone、Warmuth](https://www.sciencedirect.com/science/article/pii/S0890540184710972) 单包含图方法的独立坐标版本。先只用一份固定表。对任意列集 $A$，把不同受限行作顶点，恰差一位时连边。任一行族 $\mathcal F$ 的这种边数至多 $d|\mathcal F|$。

为完整起见，按坐标数归纳。去掉末列，把末位零和一两组的投影取并、交得 $P,I$。同层原边数之和至多两个新图的边数之和，跨层边恰有 $|I|$ 条。$P$ 的 VC 维至多 $d$，$I$ 非空时至多 $d-1$，因为被 $I$ 打散的列可加上末列。故上界为
$$
                  d|P|+(d-1)|I|+|I|=d|\mathcal F|.
$$
无坐标或 $d=0$ 时直接成立。对每个诱导子图都成立，逐个去掉度至多 $2d$ 的点，边由先删指向后删，得到出度至多 $2d$ 的定向。所有列集的定向事先固定。

设每列独立以概率 $q$ 入样得 $Y$。用 $x|_Y$ 预测整行 $\widehat x$。已见位照抄，对未见 $j$，在 $A=Y\cup\{j\}$ 中若两种补全都允许，选相应有向边指向的补全，唯一时直接选。对每个固定真实行 $x$，
$$
                  \mathbb E|\widehat x\oplus x|
                     \le 2d(1-q)/q.                            \tag{4}
$$
事实上，在每个出错项中把 $j$ 加入样本，概率比为 $(1-q)/q$。给定新样本 $A$，出错的 $j$ 对应 $x|_A$ 的不同出边。$q=1$ 可直接处理。

<a id="batches"></a>

## 3　对每个尺度另作多数表决

给整数 $k\ge1$，在一块内取 $k$ 份独立样本，单份概率 $q=1-(1-\theta)^{1/k}\ge\theta/k$。其并有 $R$ 的分布。对每一份用上节的方法，逐位多数，平票固定。对任意一个预定的 $x$，每份错误多于 $32(1+d)k/\theta$ 的概率至多 $1/16$。若不良份数少于 $k/4$，多数出错的每一列至少有 $k/4$ 份良表在该列出错，故多数总误差至多 $128(1+d)k/\theta$。由独立性和二项尾，不满足此界的概率至多 $e^{-c_0 k}$。这里的指数尾使用多份表决。单次定向只用了 (4)。

固定观察集 $R$，按上述联合分布条件于并恰为 $R$，并独立取一次随机分块。令 $u_k(v,R)$ 为 $v$ 在所属块中多数误差超过 $128(1+d)k/\theta$ 的条件概率。定义
$$
       b_R(v)=1+\max\big(\{0\}\cup
                \{k\ge1:u_k(v,R)\ge\epsilon/3\}\big).
$$
阈值超过 $|J|$ 时不会出错。由全期望与 Markov 不等式，
$$
               \Pr\{b_R(v)>t\}\le
                 (3/\epsilon)\sum_{k\ge t}e^{-c_0 k}
                 \quad(t\ge1\text{ 为整数}).
$$

若 $vw$ 在 $R$ 上差为空，取 $k=\max(b_R(v),b_R(w))$。有正条件概率同时覆盖这条边且两行预测都好。此时各份样本都是 $R$ 的子集，两个输入受限行完全一致，故多数预测相同。两行距离至多 $256(1+d)k/\theta$。这证明 (2)，按后顶点付费即有 (3)。$\square$

<a id="string"></a>

## 4　怎样得到小直径的分块

若 $G$ 是平面内有限条弧的交图，且只有有限次横截和端点接触，可在所有接触处分段，将它表示为同一平面图上连通子图的交图。平面图不含 $K_5$ 子式。由 [Lee，推论 4.3](https://arxiv.org/pdf/1608.01612#page=15) 及[随机分隔集的定义](https://arxiv.org/pdf/1608.01612#page=11)，取全一顶点权，有绝对常数 $\Delta$ 和随机删点集，每点被删概率至多 $1/8$，删后每个分支在**原图距离**下的直径至多 $\Delta$。确实取固定半径 $2$，再取足够大的常数 $\Delta$。取这些分支和被删点的单点块，每条边同块的概率至少 $3/4$。关键是短路允许经过本块以外的点。于是只要每个原图直径至多 $\Delta$ 的子集都能给出 (1)，就能用 (2)。

此处的平面性要求在承载这些弧的空间上。若只画向平面的投影，多计的交点会改变原图短路，必须另外说明这些路仍能使用。

<a id="english"></a>

## English proof

Let $G=(V,E)$ be finite and associate a binary vector $c_{vw}$ on a finite coordinate set $J$ to each edge. Fix a random partition of $V$. In every possible block $B$ fix a table of binary rows $x_v^B$, $v\in B$, of VC dimension at most $d$ as sets of coordinates. For each edge assume that with probability at least $\epsilon>0$ both endpoints belong to a common block and $c_{vw}=x_v^B\oplus x_w^B$. Tables need not agree between blocks. All these data precede the observation of independent coordinates at rate $\theta>0$, giving $R$.

There are prices $b_R(v)$ with $\mathbb E\exp(c_\epsilon b_R(v))\le C_\epsilon$ for every vertex such that, simultaneously,
$$
      c_{vw}|_R=0\quad\Longrightarrow\quad
        \theta |c_{vw}|\le256(1+d)\max\{b_R(v),b_R(w)\}.
$$
Here $|c|$ counts ones. In nondecreasing price order let each vertex choose at most $l$ earlier neighbors with no observed difference, using all the data. Summing $(1+\theta |c_{vw}|)^a$ over these choices has expectation $O_{\epsilon,a}(l(1+d)^a |V|)$ for fixed $a>0$, by charging the later endpoint. There is no restriction on how often one earlier neighbor can be used. An arbitrary matching of such edges is also covered.

For one fixed table use the [one-inclusion method of Haussler, Littlestone and Warmuth](https://www.sciencedirect.com/science/article/pii/S0890540184710972). On the distinct rows of any column restriction join rows differing in exactly one bit. This graph has at most $d|\mathcal F|$ edges on any row subfamily $\mathcal F$. Indeed, deleting the last bit leaves two projected families with union $P$ and intersection $I$. Within-layer edges are bounded by the sum for $P,I$, with $|I|$ edges between layers. The dimensions are at most $d,d-1$ respectively when $I$ is nonempty, by adjoining the last bit to any set shattered in $I$. Induction gives $d|P|+(d-1)|I|+|I|=d|\mathcal F|$. The zero-dimensional and empty-coordinate cases are immediate. Orient by successively removing a vertex of degree at most $2d$, directing its remaining edges outward. Fix an orientation on each restriction.

Observe coordinates $Y$ at rate $q>0$. Copy the observed bits. For $j\notin Y$ use the graph on $Y\cup\{j\}$. If both completions are possible, predict the head of their directed edge, otherwise use the unique completion. For every fixed target row $x$,
$$
               \mathbb E|\widehat x\oplus x|\le 2d(1-q)/q.
$$
Insert the missed coordinate into the sample for each error. The probability ratio is $(1-q)/q$. Given the enlarged sample the error coordinates give distinct outgoing edges of the restricted target.

For each integer $k\ge1$ use $k$ independent samples of rate $q=1-(1-\theta)^{1/k}\ge\theta/k$ with union distributed as $R$. Take coordinatewise majority with fixed tie breaking. Each individual predictor makes more than $32(1+d)k/\theta$ errors with probability at most $1/16$. Unless at least $k/4$ predictors are bad, every majority error costs at least $k/4$ errors of the good predictors. Thus majority error exceeds $128(1+d)k/\theta$ with probability at most $e^{-c_0 k}$ by the binomial tail. Only the first-moment estimate was used for one predictor.

Condition on the union being $R$ and independently choose the partition. Let $u_k(v,R)$ be the conditional probability that the majority for $v$ in its block exceeds that last threshold. Take
$$
       b_R(v)=1+\max(\{0\}\cup\{k\ge1:u_k(v,R)\ge\epsilon/3\}).
$$
Only finitely many $k$ can qualify. For integral $t\ge1$ the chance of $b_R(v)>t$ is at most $(3/\epsilon)\sum_{k\ge t} e^{-c_0 k}$. For any edge with zero observed difference use $k$ equal to the larger endpoint price. With positive conditional probability the edge is covered and both predictions are good. They are identical since all subsamples are contained in $R$. The triangle inequality proves the simultaneous assertion.

For an intersection graph of arcs on a disk with finitely many crossings and contacts, subdivision at the contacts gives a representation by connected regions of a planar graph. By [Lee, Corollary 4.3](https://arxiv.org/pdf/1608.01612#page=15) and the [random separator definition](https://arxiv.org/pdf/1608.01612#page=11), use the excluded $K_5$ minor, unit weights, radius two and a sufficiently large constant $\Delta$. Each vertex is deleted with probability at most $1/8$. Each surviving component has diameter at most $\Delta$ in the original graph. Use these components and singleton deleted vertices. Every edge is retained with probability at least $3/4$. Hence tables on subsets of bounded original diameter suffice. Short paths may leave the block. If arcs are only projected to the plane, extra crossings can invalidate this use of short paths.
