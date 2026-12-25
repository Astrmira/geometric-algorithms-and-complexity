# 1512　只细分没有有效方程的区间，同行共用一张未处理层号表

2026-12-25 UTC · 手册第 2 问 · [单步计数](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md#main) · [区间求值](438_rank_thresholds_and_shared_histories_on_long_rows.md#fibres) · [参数导数](439_simultaneous_slope_and_curvature_from_one_equation.md#branch) · [English proof](#english)

<a id="main"></a>
## 1　希望同行共用什么

用 [1511](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md#main) 的有序仿射提升和记号，$q>h+1$。把层号补零到二的幂，放在二叉树的叶子上，含根共有 $H=1+\lceil\log_2 L\rceil$ 层。令 $A\ge1$，改取
$$
                  h=\lceil\log_2(2AN)\rceil,\qquad d=h+1.
$$
$T_i^j,p_i^j$ 仍由 $d_j=j+1,\lambda_j=2^{j-1}$ 定义。

**引理。** 可先删去总权重至多 $5/A$ 的标号，再从每条行删去至多
$$
                  h d+2(h+A h)H d+3H d+3d+B                          \tag{1}
$$
次关联。对每个保留的标号 $u$ 可给出两份各长至多 $(1+A)h$ 的层号表。

* 曲率表外，若有第 $i$ 层保留行，则在 $Y_{i-1}(u)$ 有一个二次型，在这些当前方向上非零，在所有保留的后续方向上为零。
* 斜率表外，所有后续保留行在 $z_i$ 上的斜率是其前缀方向的同一个线性函数。
* 一条第 $\ell$ 层的行上，**斜率表中小于 $\ell$ 的部分**在所有保留标号上合计至多 $(1+A)h$ 个不同层号。这里不要求曲率表有同样的性质。

只按 [1511](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md) 计数，每个标号本身就有短表，但不同标号的例外时刻可能错开。第三条允许再用一种代价更高的检验。

## 2　计入重数的无效区间

先去掉 $\mu(u)<1/(AN)$ 的标号，代价至多 $1/A$。历史 $j_i(u)$ 如前，按 [1511 第 3 节](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md) 每行删至多 $hd$ 项使同行历史在本层之前一致。

对每个树区间 $D=[a,b]$ 和每个 $j\ge1$（只取到 $h$），在独立变量 $c_a,\ldots,c_b$ 的实有理函数域上，记
$$
 Y=Y_{a-1},\quad Z_D=\sum_{i=a}^b c_i z_i,\qquad
                  P(Y)+Z_D Q(Y)=0\quad\text{于 }T_b^j,               \tag{2}
$$
其中 $\deg P\le d_j,\ \deg Q\le d_{j-1}$。对 $T_b^j\setminus T_{a-1}^{j-1}$ 内的标号，若所有这类关系都给出 $Q(Y(u))=0$ 则称为无效，记此集合为 $F_D^j$。如 [438 式 (3)](438_rank_thresholds_and_shared_histories_on_long_rows.md#fibres)，从左端的求值线性读出 $Q|_{F_D^j}$，得到
$$
                 \lambda_{j-1}\mu(F_D^j)\le p_b^j-p_{a-1}^j.
$$
同深度区间互不相交，故
$$
                  \sum_{D,j}\mu(F_D^j)\le2hH,\qquad
                 \sum_{|D|=1,j}\mu(F_D^j)\le2h .                      \tag{3}
$$
再去掉在全部区间计入超过 $AhH$ 次，或在叶子上计入超过 $Ah$ 次的标号，代价合计至多 $4/A$。

曲率表取跳变和非跳变时的无效单叶。应用 [1511 第 3 节](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md) 的一次关系，在每行另删至多 $3d+B$ 项即得曲率结论，包括对后续行的零值。这里没有使用下面的分段函数。

## 3　每个标号的一次分段

对每个标号先取极大的无跳变树区间，即 $j_{a-1}=\cdots=j_b=j$。在这样的区间中，标号属于定义无效性的差集。若有效则停止。若无效且非叶则二分后继续。若无效且为叶则单列此步。斜率表取这些最后单列的步及跳变。

对每个区间及 $j$ 在 (2) 中选择一条关系，在所有有效标号处同时有 $Q\ne0$。在有效停止的区间，用
$$
                    g_i(Y)=\partial_{c_i}(-P(Y)/Q(Y)),\quad i\in D .
$$
先求导再取一般实参数，保住所有要求的非零性。在每个有效标号处有 $g_i(Y(u))=z_i(u)$。每个 $g_i$ 的分子、分母次数至多 $2d$。

固定第 $\ell$ 层的一条行。若一个停止区间含 $\ell$，对应的 $j$ 必为共同的 $j_{\ell-1}$。在本行仿射前缀上，若其中某个 $i<\ell$ 的 $g_i$ 与真正的仿射函数不恒同，则这一区间的全部有效停止项均在一个次数至多 $2d+1$ 的非零多项式的根上。删去这些项。含 $\ell$ 的区间至多 $H$ 个，合计至多 $3Hd$ 项。若停止区间全在 $\ell$ 之前，$T_b^j$ 含原整行，(2) 是沿行的多项式恒等式。求参数导数即可复原这些斜率，无须删项。由此得到前两项结论。

<a id="common"></a>
## 4　逐行控制各不相同的停止位置

只在 $[1,\ell-1]$ 中处理共同历史。取完全在此前缀内的极大无跳变树区间，至多 $2hH$ 个。除根外，每个区间的父节点含一个跳变或者含 $\ell$，每一深度这样的父节点至多 $h$ 个。

在这些区间下另作一遍**同行共同**的细分。每次对当前区间，检查本行在全局删标号和历史同步之后那份固定的标号集，在此区间均有同一 $j$。若无标号可直接停止。因 $Q$ 限制在本行上是次数至多 $d$ 的多项式，无效标号至多 $d$ 个，或全部无效。

1. 若至多 $d$ 个，删去这些关联并停止此支。对余下项，它自己的分段若未在祖先处停止，也必在此停止。
2. 若多于 $d$ 个，则全部无效。若是叶子，记下这个层号，否则继续二分。

每次第二种情况都向固定集的每一个标号计一次无效。因此内部二分次数至多 $AhH$，记下的叶子至多 $Ah$ 个。访问的节点合计至多 $2hH+2AhH$ 个，给出 (1) 中尚未计入的项。任何标号自己的未处理单叶均在此前缀内的某个极大无跳变区间下方，且未在共同停止时被删掉就一定会被记下。加上公共跳变，第三条成立。

<a id="english"></a>
# A shared list of unresolved layers by splitting failed intervals

## 1. What needs to be shared

Use the ordered affine lifts and notation of Note 1511. Place the layers at the leaves of a complete binary tree padded with zero coordinates, with $H=1+\lceil\log_2 L\rceil$ levels including the root. For $A\ge1$ put
$$
                  h=\lceil\log_2(2AN)\rceil,\qquad d=h+1.
$$
Suppose $q>d$. Define $T_i^j,p_i^j$ with $d_j=j+1,\lambda_j=2^{j-1}$ as before.

**Lemma.** We may discard labels of mass at most $5/A$ and then at most
$$
                  h d+2(h+A h)H d+3H d+3d+B                          \tag{1}
$$
incidences per row. For each retained label $u$ there are two lists of layer indices, each of length at most $(1+A)h$, with these properties.

* Outside the curvature list, if a retained row of layer $i$ occurs, a quadratic form at $Y_{i-1}(u)$ is nonzero on all current directions and zero on all later retained directions.
* Outside the slope list, the slopes of $z_i$ on all later retained rows are given by one linear function of their prefix directions.
* On a row of layer $\ell$ the union over its retained labels of the slope lists restricted to indices below $\ell$ has size at most $(1+A)h$.

The third assertion allows a more expensive test on the remaining steps. Merely bounding failures per label would allow different labels on a row to fail at unrelated times.

## 2. Counting failed intervals with multiplicity

Discard labels of mass below $1/(AN)$ at cost at most $1/A$. Synchronize histories $j_i(u)$ before the current layer of each row, at cost at most $hd$ per row by Note 1511, Section 3.

For each tree interval $D=[a,b]$ and $1\le j\le h$ use the field of real rational functions in indeterminates $c_a,\ldots,c_b$. Write
$$
 Y=Y_{a-1},\quad Z_D=\sum_{i=a}^b c_i z_i,\qquad
                  P(Y)+Z_D Q(Y)=0\quad\text{on }T_b^j,               \tag{2}
$$
with $\deg P\le d_j,\ \deg Q\le d_{j-1}$. A label in $T_b^j\setminus T_{a-1}^{j-1}$ fails if every such relation has $Q(Y(u))=0$. Call this set $F_D^j$. Reading off $Q|_{F_D^j}$ linearly from the evaluation of the left side gives $\lambda_{j-1}\mu(F_D^j)\le p_b^j-p_{a-1}^j$ as in Note 438, equation (3). Intervals at each depth are disjoint, so
$$
                  \sum_{D,j}\mu(F_D^j)\le2hH,\qquad
                 \sum_{|D|=1,j}\mu(F_D^j)\le2h .                      \tag{3}
$$
Discard labels counted more than $AhH$ times overall or more than $Ah$ times at leaves, at total additional cost at most $4/A$.

The curvature list consists of jumps and failing nonjump leaves. The linear relations of Note 1511, Section 3, give the first conclusion at cost at most $3d+B$ per row, including the vanishing on later directions. This uses only singleton steps.

## 3. A partition for each label

Start with the maximal tree intervals without a jump, i.e. $j_{a-1}=\cdots=j_b=j$. The label belongs to the difference defining failure. Stop on success. On failure at a nonleaf, split into the two children and continue. At a failing leaf set the step aside. The slope list consists of the steps set aside and the jumps.

Choose one relation (2) for each interval and index, keeping $Q$ nonzero at all successful labels simultaneously. On each successful stopping interval use
$$
                  g_i(Y)=\partial_{c_i}(-P(Y)/Q(Y)),\quad i\in D .
$$
Differentiate before taking generic real parameters preserving all required nonvanishings. We have $g_i(Y(u))=z_i(u)$ at each successful label. These rational functions have numerator and denominator of degree at most $2d$.

Fix a row of layer $\ell$. For a stopping interval containing $\ell$ the index must be the common $j_{\ell-1}$. Along the affine prefix of this row, if any $g_i$ with $i<\ell$ in the interval fails to agree identically with the required affine function, all successful stopping entries lie on the zeros of a single nonzero polynomial of degree at most $2d+1$. Remove them. There are at most $H$ intervals containing $\ell$, costing at most $3Hd$ entries. For a stopping interval strictly before $\ell$, the whole original row belongs to $T_b^j$ by synchronization. Equation (2) holds identically along the row. Differentiation in the parameters recovers the slopes without loss. This proves the first two assertions.

## 4. Synchronizing unresolved steps

Take the maximal jump-free tree intervals wholly contained in the common prefix $[1,\ell-1]$. There are at most $2hH$. Except at the root their parents contain a jump or $\ell$, giving at most $h$ such parents per depth.

Perform a separate common refinement below these intervals. Work throughout with the fixed row entries left after global label removal and history synchronization. If empty, stop. They all have the same index $j$ on each interval under consideration. Since $Q$ restricts to a univariate polynomial of degree at most $d$, either at most $d$ entries fail or all do.

1. If at most $d$ fail, remove those incidences and stop this branch. For each remaining entry, its own partition must stop here if it did not already stop at an ancestor.
2. If more than $d$ fail, all do. Record the step at a leaf and split otherwise.

Each occurrence of the second case charges a failure to every label in the fixed set. There are at most $AhH$ internal splits and at most $Ah$ recorded leaves. The total number of nodes visited is at most $2hH+2AhH$, giving the remaining term of (1). Any unresolved leaf for a label before $\ell$ lies below one of the maximal jump-free intervals of the prefix. It must be recorded unless the incidence was removed at a common stop. Adding the common jumps proves the third assertion.
