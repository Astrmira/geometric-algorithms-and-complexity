# 433　有序仿射提升中，长行的平均重数有常数上界

2026-12-18 · [English proof](#english) · [逐层方向和多项式](432_quadratic_directions_in_successive_affine_lifts.md#main) · [早期层的线性推论](434_affine_dependencies_on_sparse_earlier_layers.md#main)

<a id="main"></a>

## 1　可以有任意多层

有 $N$ 个标号，每个标号有一个实数 $x$。行内横坐标互异。各行分入依次排列的 $L$ 层，第 $i$ 层有实函数 $z_i$，定义在全部标号上。我们要求每行 $S$ 满足以下条件。

* 若 $S$ 在第 $i$ 层，所有 $z_j$，$j<i$，在 $S$ 上都分别是 $x$ 的仿射函数。
* 此行的 $(x,z_i)$ 像中，每条直线至多含 $B$ 项。

称之为有序仿射提升。较大的层号在较小层号所给的坐标中仍是一条直线。将顺序倒过来，也就是逐层加入新行，每行能通过某一高度函数与所有在先的仿射限制分开。

记 $M$ 为总行数，$I$ 为总关联数。记
$$
       d_i(u)=\#\{S\text{ 在第 }i\text{ 层}:u\in S\},
                \qquad D_*=\sum_u\max_i d_i(u).
$$

**定理 1。** 固定 $C\ge1$ 和 $0<\delta<1$。若 $N,L\le q^C$，每行长至少 $q\ge2$，且 $B\le q^{1-\delta}$，则
$$
                       \boxed{ I=O_{C,\delta}(D_*).}               \tag{1}
$$
层内行两两不交时有 $I=O_{C,\delta}(N)$。常数独立于 $L$。只要 $B<q$，非空层数还自动不超过 $N$，因为 $z_i$ 不在先前各坐标的线性张成中。这个线性无关性本身只控制层数。

<a id="copy"></a>

## 2　将一个区间分成若干子区间

先看 [432 定理 1](432_quadratic_directions_in_successive_affine_lifts.md#main) 的一个变体。给 $b\ge k=h+\binom{h+1}{2}$ 层，每个标号可以指定**各自的** $k$ 层，每层各指定一条行。允许同一标号有多个副本，副本共用所有坐标。要求每行至多指定给每个原标号的一个副本。若 $\binom{t+h}h>N$，则副本总数至多
$$
                         \binom bh M(7t^2+2Bt).                    \tag{2}
$$

确实，在每个副本上只用它的 $k$ 层算 432 第 2 节的两个秩。每份都有至少 $h$ 个记入的指标。固定其中 $h$ 个公共指标 $A$，多项式仍只有 $N$ 份以内的不同取值条件。对每条行，只用指定给它的副本作为这条行的当前表项。求导时对每个副本只需检查它自己指定的后继行。在这些行上，$A$ 中用到的前缀坐标仍全部仿射。副本额外指定的坐标在求导时系数为零，故 432 式 (3) 及二次型论证原样适用。即使同行上各副本额外指定的坐标不同，限制到该行的多项式 $R$ 也一样，因为只用了 $A$。每行内横坐标互异，因此稀疏删除和例外点的数量界不变。对 $\binom bh$ 种 $A$ 相加即得 (2)。

现在将一个连续层区间分成至多 $b$ 个有序的子区间。每个子区间用其中各函数的一份共同线性组合代替。可保持该子区间内各行的共线项上界 $B$。对每个本层不共线的行内三元组，要求组合后的有向面积不为零，排除一个真超平面即可。子区间之间的仿射条件仍成立。

给定 $u$，把各子区间中含 $u$ 的行数从大到小排成 $c_1(u),\ldots,c_b(u)$，补零。取 $c_k(u)$ 个副本，在前 $k$ 个子区间分别给它们指定不同的行。设该节点有 $M'$ 行，则由 (2)
$$
     \sum_u\sum_{j\ge k}c_j(u)
      \le b\sum_u c_k(u)
      \le b\binom bh M'(7t^2+2Bt).                                 \tag{3}
$$

<a id="tree"></a>

## 3　各标号分别保留最大的几个分支

按原次序把层放进深度 $d=\lceil\log_b L\rceil$ 的完全 $b$ 叉树的叶子，可以补空。在每个节点给每个标号只保留含它的行数最多的 $k-1$ 个子节点。一个标号沿全部保留路径最多到达 $(k-1)^d$ 片叶子。其余每次关联可按第一次离开所保留路径的节点计入 (3)。每一深度的 $M'$ 之和至多 $M$，所以
$$
        I\le (k-1)^d D_*+d\, b\binom bh M(7t^2+2Bt).              \tag{4}
$$

取整数 $h>8C/\delta$，$t=1+\lceil h N^{1/h}\rceil$，
$$
                       b=\lfloor q^{\delta/(4(h+1))}\rfloor .
$$
$q$ 充分大时 $b\ge k$，$d=O_{C,\delta}(1)$，且 $t=O_{C,\delta}(q^{\delta/8})$。于是 (4) 的第二项为 $o(Mq)$，可以吸收。$q$ 有界时直接用 $I\le LD_*$。这证明 (1)。$\square$

特别地，给任意有序的 $q$ 元行，每行各占一层。若 $N\le q^C$ 且有上述提升，则行数为 $O_{C,\delta}(N/q)$。即使每行只要求在自己的层里看不到长度超过 $q^{1-\delta}$ 的共线子集，也有这个界。若把精确仿射条件放宽为很薄的带，432 中的多项式未必沿整线消失。下一步先把这个差别写成线性组合代价。

<a id="english"></a>

## English proof

### 1. Ordered lifts

Give $N$ labels real abscissae $x$, distinct within each row. Divide rows into $L$ ordered levels. Level $i$ has a function $z_i$ on the labels. On each row at $i$, all $z_j$ with $j<i$ are affine in $x$ and at most $B$ points are collinear in the $(x,z_i)$ plane. Write $M$ for the row count, $I$ for the number of incidences, and
$$
                D_*=\sum_u \max_i \#\{S\text{ at }i:u\in S\}.
$$
For fixed $C\ge1$ and $0<\delta<1$, suppose $N,L\le q^C$, row lengths are at least $q\ge2$, and $B\le q^{1-\delta}$. Then
$$
                         I=O_{C,\delta}(D_*).                     \tag{1}
$$
For disjoint rows at each level this is $O_{C,\delta}(N)$. Empty levels may be discarded. If $B<q$, the functions at the nonempty levels are linearly independent by testing on a row at the last relevant level, so their number is at most $N$.

### 2. Copies and consecutive groups

Use $b\ge k=h+\binom{h+1}{2}$ levels. Each label can have several copies sharing all coordinates. Each copy chooses its own $k$ levels and one incident row at each of them. A row is designated for at most one copy of each original label. For $\binom{t+h}h>N$, the number of copies is at most
$$
                        \binom bh M(7t^2+2Bt).                    \tag{2}
$$

Indeed apply the two ranks of [432](432_quadratic_directions_in_successive_affine_lifts.md#directions) just to the $k$ levels chosen at each copy. It has at least $h$ indices in its resulting set $D$. Group by common $h$-sets $A$ in $D$. Vanishing in the common coordinates imposes at most $N$ conditions. Count only the copies assigned to a row as members of that row. In the derivative argument a copy only needs its own later rows, and omitted variables of the polynomial have zero derivatives. Even when extra chosen levels vary among copies, the polynomial restricted to one row is the same for all of them, as it uses only $A$. Row abscissae remain distinct. The deletion bounds are unchanged, giving (2) after summation.

Partition a consecutive interval of levels into at most $b$ consecutive groups. In each group take one generic linear combination of its functions. Each noncollinear triple in its own row and level stays noncollinear by avoiding one proper hyperplane. The affine conditions hold between groups. For a label $u$ sort the counts of incident rows in the groups in decreasing order $c_1(u),\ldots,c_b(u)$, padding by zeros. Take $c_k(u)$ copies and in each of the $k$ largest groups give them distinct incident rows. If the original interval has $M'$ rows, (2) gives
$$
        \sum_u\sum_{j\ge k} c_j(u)
            \le b\binom bh M'(7t^2+2Bt).                          \tag{3}
$$

### 3. Retaining branches separately for each label

Place the levels in order at the leaves of a complete $b$-ary tree of depth $d=\lceil\log_b L\rceil$, with empty leaves if needed. At every node, for each label retain its $k-1$ largest children. Each label reaches at most $(k-1)^d$ leaves. Charge every other incidence at the first discarded child on its path using (3). Row counts sum to at most $M$ at each depth, whence
$$
             I\le (k-1)^d D_*+d\, b\binom bh M(7t^2+2Bt).
$$
Choose $h>8C/\delta$ integral, $t=1+\lceil hN^{1/h}\rceil$ and $b=\lfloor q^{\delta/(4(h+1))}\rfloor$. For large $q$, $b\ge k$, $d=O_{C,\delta}(1)$ and $t=O_{C,\delta}(q^{\delta/8})$. The second term is $o(Mq)$ and can be absorbed. For bounded $q$ use $I\le LD_*$. This proves (1). The argument requires exact affine restrictions on the later rows.
