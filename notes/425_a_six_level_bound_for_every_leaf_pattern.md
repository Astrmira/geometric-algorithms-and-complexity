# 425　六层二叉树的所有非空指定都有统一余量

2026-12-18 · [English proof](#english) · [概率递推](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#message) · [整行分块](426_activating_line_blocks_by_alternating_incidence_steps.md#main) · [有理数复算](../experiments/verify_incidence_tree_messages.py)

<a id="main"></a>

## 1　只须七种非空状态

取
$$
          a=\frac5{19},\qquad p=1+a=\frac{24}{19}.
$$
使用 [423 式 (1)、(5)](423_weighted_transitions_across_a_geometric_incidence_table.md#main) 的 $T,F$ 和 424 的 $c,z$。树高从叶子零层算起，入根转移另计，根的高度为六。

**引理 1。** 对任意实数 $v\ge0$，任意指定 $64$ 个叶位中 $k\ge1$ 个的掩码，
$$
               \boxed{c_{\rm root}+k(a-v)>1/100.}                     \tag{1}
$$
尤其 424 式 (5) 可用 $\delta=1/50000$。

先设 $0\le v\le p$，记
$$
 q=T(T(v)),\qquad f=v-q,\qquad
 d=\max\{(1-p^{-2})q,\,v-1+a\}.
$$
因 $T(p)=1$、$T(1)=1-a$，故 $q\le1-a$，$f\ge v-1+a$。在 $[0,1-a]$ 上有 $T(x)=x/p$。以 $z_0=q$，$z_1=q-d$，$z_{j+1}=z_j/p^2$（$j\ge1$）定义序列。这里 $d\le q$，因为 $f\le2a<1-a$。

对每个非空掩码，把结点的类型定义为到最近一个满后代的边数，可以是自身。满结点的转移节省为 $f$，余量为 $z_0$。非满而有满孩子时，两个孩子的最大余量是 $q$，本次节省 $d$，留下 $z_1$。其余非空结点若类型为 $j+1\ge2$，两孩子的最大余量为 $z_j$，节省 $z_j-z_{j+1}$，故其余量为 $z_{j+1}$。这里使用了序列非增，空掩码的余量取零。

<a id="six"></a>

## 2　端点有理数表

在高度 $h$ 和类型 $j$ 上，把本子树的 $c+k(a-v)$ 取最小记为 $C_{h,j}$。加一项 $C_{h,\infty}=0$ 代表空掩码。置 $M_{h,j}=\min_{i\ge j}C_{h,i}$，含空项。由两个孩子独立指定，精确递推为
$$
 \begin{aligned}
 C_{0,0}&=a-q,\\
 C_{h,0}&=2 C_{h-1,0}+f,\\
 C_{h,1}&=C_{h-1,0}+M_{h-1,1}+d,\\
 C_{h,j+1}&=C_{h-1,j}+M_{h-1,j}+z_j-z_{j+1}
                                  &&(1\le j<h).
 \end{aligned}                                                       \tag{2}
$$
$T$ 的拐点为 $108/133$ 和 $1$。因此 $q$ 只需再在 $143/133$ 分段，这是 $T(v)=108/133$ 的解。$d$ 的两项相交于 $v=423837/447697$，代入即得，差严格单调。表中相邻两行之间，$q,f,d,z_j$ 都是仿射的。每个 $C_{h,j}$ 是凹函数，因为求和及逐点取小均保凹。只要在端点检查取值。

表中为用 (2) 计算的 $\lfloor 1000 C_{6,j}\rfloor$。只在最后向下取整。

| $v$ | $0$ 型 | $1$ 型 | $2$ 型 | $3$ 型 | $4$ 型 | $5$ 型 | $6$ 型 |
|---|---:|---:|---:|---:|---:|---:|---:|
| $0$ | 16842 | 8421 | 4210 | 2105 | 1052 | 526 | 263 |
| $108/133$ | 3366 | 1721 | 923 | 539 | 302 | 161 | 176 |
| $423837/447697$ | 5080 | 2556 | 1294 | 639 | 256 | 28 | 81 |
| $1$ | 5758 | 2934 | 1509 | 812 | 456 | 235 | 175 |
| $143/133$ | 2936 | 1590 | 861 | 511 | 316 | 197 | 192 |
| $24/19$ | 2842 | 1684 | 920 | 548 | 369 | 283 | 242 |

最小值出现在第五型。只看全部指定的第零型会漏掉这笔损失。

<a id="tail"></a>

## 3　更小的块

若 $v\ge p$，则 $G=v-1+a\ge2a$。每个指定叶子至少省 $G$。把指定叶子分成极大满子树，设共 $b$ 棵。满的内部结点共有 $k-b$ 个。若根不满，这 $b$ 棵的父结点互异且不满，否则两只满孩子会使父结点也满。故至少 $k$ 个内部结点各省 $G$，有
$$
                   c_{\rm root}+k(a-v)\ge k(4a-1).
$$
若根满则 $k=64$，有 $63$ 个满的内部结点，下界为 $64(4a-1)-2a$，只需在 $v=p$ 处计算。这两个值均大于 $1/100$。合并表格即得 (1)。$\square$

[复算程序](../experiments/verify_incidence_tree_messages.py)另按 424 的原始规则遍历所有子类型对并累计叶位掩码数，检查总数为 $2^{64}-1$。这一项使用合并计数。在四层另逐份枚举 $2^{16}$ 个掩码。连续参数及六层一般证明使用上面的分段和递推。

<a id="english"></a>

## English proof

Take $a=5/19$, $p=1+a$. In the recurrence of Note 424, a height-six tree includes the transition into its root. For every $v\ge0$ and nonempty mask on $k$ of its 64 leaves we prove
$$
                     c_{\rm root}+k(a-v)>1/100.
$$
In particular $\delta=1/50000$ works in Note 424, equation (5).

For $v\le p$ put $q=T(T(v))$, $f=v-q$, $d=\max((1-p^{-2})q,v-1+a)$. Since $T(p)=1$ and $T(1)=1-a$, we have $q\le1-a$ and $f\ge v-1+a$. Throughout $[0,1-a]$, $T(x)=x/p$. Set $z_0=q$, $z_1=q-d$, $z_{j+1}=z_j/p^2$ for $j\ge1$. These are nonincreasing and nonnegative since $f\le2a<1-a$.

The type of a nonempty restriction to a node is its distance to the closest full descendant, allowing the node itself. Type zero returns saving $f$ on its edge and residual $q$. Type one has a full child, hence maximum child residual $q$, saving $d$, and residual $z_1$. Type $j+1\ge2$ has maximum child residual $z_j$ and saves $z_j-z_{j+1}$ by (2) of Note 424. Empty subtrees have zero residual.

Let $C_{h,j}$ be the minimum of $c+k(a-v)$ at height $h$ and type $j$, taking the extra empty type $\infty$ at zero. Write $M_{h,j}=\min_{i\ge j}C_{h,i}$ including that empty type. For two full children add both costs and $f$. For exactly one, add its cost, the cheapest nonfull cost and $d$. Otherwise one child must have the smaller finite type $j$ and the other may have any type at least $j$. This gives exactly (2) above with $C_{0,0}=a-q$.

The two bends of $T$ are $108/133$ and $1$. Composition introduces $143/133$, and the maximum defining $d$ introduces $423837/447697$ by solving its affine equality. The difference of the two terms is strictly monotone. Between consecutive entries in the first column of the table, all input functions are affine. The recurrence preserves concavity there under sums and minima. The table gives the floors of $1000 C_{6,j}$ from (2) with rounding only at the end. Every entry exceeds ten, so the bound follows throughout the interval.

For $v\ge p$, each specified leaf, full internal node and nonfull parent of a full child saves at least $G=v-1+a$. If the root is nonfull and there are $b$ maximal full subtrees, they supply $k-b$ full internal nodes and $b$ distinct nonfull parents. Thus the margin is at least $k(4a-1)$, evaluating at $v=p$. For a full root there are 64 leaves and 63 internal nodes, giving at least $64(4a-1)-2a$. Both exceed $1/100$. The count in the accompanying script also combines types with multiplicities, covering all $2^{64}-1$ nonempty masks. The recurrence and piecewise concavity prove the continuous statement.
