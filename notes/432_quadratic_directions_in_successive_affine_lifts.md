# 432　逐次加入坐标时，长行在哪一层首次弯曲

2026-12-18 · [English proof](#english) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [推广到许多层](433_long_rows_in_ordered_affine_lifts.md#main) · [近共线的情形](435_exponential_amplification_in_planar_weak_net_obstructions.md#main)

<a id="main"></a>

## 1　逐层检验

在 $N$ 个标号上给实函数 $x,z_1,\ldots,z_k$。每层 $i$ 给出若干行，一行是标号的集合。行内 $x$ 互异。对第 $i$ 层每行要求

* $z_1,\ldots,z_{i-1}$ 在本行上分别是 $x$ 的仿射函数；
* 本行在 $(x,z_i)$ 平面上每条直线至多含 $B$ 项。

只考虑长度至少二的行。行内的仿射函数随行而变，且不限制 $z_j$ 在更早层 $i<j$ 的行为。取一个标号子集 $W$，每个标号在每层指定一条经过它的行。不要求各层的行都是匹配。记各层实际被指定的不同行数之和为 $M$，同一行在不同层分别计数。

**定理 1。** 取正整数 $h,t$，若
$$
 k\ge h+\binom{h+1}{2},\qquad \binom{t+h}{h}>N,
$$
则
$$
             \boxed{|W|\le \binom{k}{h}\, M(7t^2+2Bt).}             \tag{1}
$$
特别地，当所有行长至少 $q$ 且各层内的行不交时，$M\le kN/q$。若 $N\le q^C$，$B\le q^{1-\delta}$，$C,\delta>0$ 固定，则取充分大的固定 $h$、相应的最小 $k$ 和 $t=\lceil hN^{1/h}\rceil$，可得 $|W|=o(N)$。增大 $t$ 一以保证严格的不等式也可以。

方法来自[交点问题的消失多项式证明](https://math.mit.edu/~lguth/Namboodiri/namboodiri1.pdf#page=2)。在这里，不同层上的直线只在不同的投影里存在。除一阶导数以外，还要用二阶导数来判断这些投影在下一层的变化。

<a id="directions"></a>

## 2　在每个标号处只看方向

固定 $u\in W$。在处理第 $i$ 层之前，记第 $j$ 层指定行在 $(x,z_1,\ldots,z_{i-1})$ 上的方向为 $v_j\in\mathbb R^i$，$j\ge i$，其首坐标为一。对 $j>i$，加入 $z_i$ 后仍是直线，写其方向为 $\widetilde v_j=(v_j,a_j)$。每步用的是当前投影。把满足以下任一条件的指标 $i$ 记入 $D(u)$。

1. $\operatorname{span}\{\widetilde v_j:j>i\}$ 含最后一条坐标轴。
2. $v_iv_i^\top\in\operatorname{span}\{v_jv_j^\top:j>i\}$。

**引理 2。** $|D(u)|\ge h$。

**证明。** 跟踪剩余方向的线性秩和对称平方的秩，初始都是一。每次先去掉当前方向，再加一个坐标。若条件 1 不成立，则新坐标是其余方向线性张成空间上的线性函数，两个秩都不因加入坐标而增加。若两项都不成立，平方秩还因删除而至少下降一。

若条件 1 成立，加入一个坐标使线性秩至多增一。若此前已经有 $b$ 次满足条件 1，旧的线性秩至多 $1+b$。平方秩至多增加 $2+b$，因为从 $d+1$ 维投影到 $d$ 维时，对称平方映射的核维数是 $d+1$。把 $d$ 取为余下方向向下投影的线性秩即可。

若总共 $s=|D(u)|$，则
$$
             k-s\le 1+\sum_{b=0}^{s-1}(2+b)=\binom{s+2}{2}.
$$
故 $s\le h-1$ 不可能。$\square$

<a id="curve"></a>

## 3　一行上有多少次例外

给总次数至多 $t$ 的非零二元实多项式 $R(X,Z)$。在它的实零集内选一批点，横坐标两两不同，每条直线至多含 $B$ 个选点。除至多
$$
                         6t^2+Bt                             \tag{2}
$$
个点外，在每个选点附近，零集是一条光滑图 $Z=g(X)$，$g''\ne0$，而且
$$
                   R(X,Z)=(Z-g(X))^b U(X,Z),\quad U\ne0
$$
在该点附近成立，$b$ 是正整数。这里允许 $R$ 有重因子。

**证明。** 忽略重数，对不可约实因子 $G$ 求和。一次因子按 $B$ 个点计。其余因子若没有实点可略过。删掉属于两个不同因子的点，由[平面 Bézout 界](https://math.mit.edu/classes/18.721/ag-oct8-2020.pdf#page=35)，共至多 $t^2$ 个。次数 $d\ge2$ 的非线性因子，若只含 $X$ 则无实根。其余删掉 $G=G_Z=0$ 的至多 $d(d-1)$ 个点。此处及下文实系数多项式无公因子也保证在复数上无公因子，因为非实公因子可以与共轭合并。

在其余点上用隐函数定理。二阶导数为零等价于
$$
                G_{XX}G_Z^2-2G_{XZ}G_XG_Z+G_{ZZ}G_X^2=0.
$$
若有实图弧，上式不可能被 $G$ 整除，否则沿开弧二阶导数恒零，$G$ 含一次因子。故最多再删 $d(3d-4)$ 个点。加总即得 (2)，局部分解由 $G_Z\ne0$ 得到。$\square$

<a id="cancel"></a>

## 4　依次消去最高坐标

固定 $h$ 元指标集 $A$，取 $U=\{u\in W:A\subseteq D(u)\}$。若非空，由单项式计数，有非零的总次数至多 $t$ 的多项式 $P$，只用 $z_i$ 坐标中 $i\in A$ 的变量，在 $U$ 上消失。这里不要求各点的坐标向量互异。我们保持一个逐渐缩小的标号集，当前多项式在它上面恒为零。

若 $P$ 非常数，令 $i$ 是其中仍出现的最大坐标号。每次求导前，反复检查各层的指定行。若某行只剩至多 $t$ 个当前标号，就去掉这些标号。每条行至多发生一次非空删除。整个过程至多因此去掉 $Mt$ 项。因各层均已预先指定，其他行上的损失也在所保留的集合中重算。

在当前集合上，把 $P$ 对 $z_i$ 求一次偏导，并删除偏导不为零的点。重复直至去掉变量 $z_i$。这一轮结束时所得多项式是原首项系数乘非零阶乘。在这一轮中，设 $Q$ 是某次求导前的多项式，$u$ 是此次因 $Q_{z_i}\ne0$ 被删除的点。把 $Q$ 看成 $x,z_1,\ldots,z_i$ 的函数，允许忽略一些变量。对每个 $j>i$，指定行在这份投影中是直线，上面有超过 $t$ 个不同点使 $Q$ 消失，故整线消失。在 $u$ 处
$$
 \nabla Q\cdot\widetilde v_j=0,\qquad
           \widetilde v_j^\top(\nabla^2 Q)\widetilde v_j=0.        \tag{3}
$$
第一式排除条件 1。又因 $i\in D(u)$，条件 2 成立。记
$$
        a(v)=-\frac{\nabla_{\!<i} Q\cdot v}{Q_{z_i}},
$$
其中 $<i$ 包括 $x$。于是 $\widetilde v_j=(v_j,a(v_j))$。由第二式及条件 2，同一二次型在 $(v_i,a(v_i))$ 上也取值零。

固定第 $i$ 层的这条指定行，将本轮开始的 $P$ 限制在该行的前缀直线上，保留 $z_i$ 自由，得到 $R(X,Z)$。如果恒零，沿该行的所有 $z_i$ 偏导都为零。否则，$Q$ 限制后是 $R$ 对 $Z$ 的某阶偏导。它在当前点为零、下一阶偏导非零。只要该点不是 (2) 中的例外，所用阶数必为 $b-1$，局部隐图正是第 3 节的 $g$。由一阶微分有 $g'=a(v_i)$，二阶微分及上述二次型消失给出 $Q_{z_i} g''=0$，矛盾。

所以这一轮的**全部偏导合起来**，每条第 $i$ 层指定行至多删除 $6t^2+Bt$ 项。每个层号只作一轮，全部指定行合计至多 $M(6t^2+Bt)$ 项。最后非零常数无法在任何标号上消失，故 $|U|\le M(7t^2+2Bt)$。由引理 2，所有 $A$ 对应的 $U$ 覆盖 $W$，即得 (1)。$\square$

这个论证允许指定行彼此相交。同层内不交的假设只在把 $M$ 换成 $kN/q$ 时使用。

<a id="english"></a>

## English proof

### 1. Statement

Let $x,z_1,\ldots,z_k$ be real functions on $N$ labels. At each level $i$ take rows of at least two labels with distinct abscissae $x$ within a row. On every level-$i$ row the functions $z_j$ for $j<i$ are affine in $x$, each with its own coefficients. No line in the $(x,z_i)$ plane contains more than $B$ labels of the row. Later functions are unrestricted there.

For every label in a set $W$ designate one incident row at each level. Let $M$ count distinct designated rows, separately at each level. For positive integers $h,t$ with
$$
               k\ge h+\binom{h+1}{2},\qquad \binom{t+h}{h}>N,
$$
we claim
$$
                 |W|\le\binom{k}{h}M(7t^2+2Bt).                  \tag{1}
$$
In particular $M\le kN/q$ for disjoint rows within each level of length at least $q$. For $N\le q^C$ and $B\le q^{1-\delta}$, fixed $C,\delta>0$, sufficiently large constant $h$, the smallest allowed $k$, and $t=1+\lceil h N^{1/h}\rceil$ give $|W|=o(N)$.

The starting point is the [vanishing polynomial argument for joints](https://math.mit.edu/~lguth/Namboodiri/namboodiri1.pdf#page=2). Here different rows survive as lines in different projections.

### 2. Two ranks at a label

Fix $u\in W$. Just before step $i$ write $v_j$ for the direction of its designated row at $j\ge i$ in coordinates $(x,z_1,\ldots,z_{i-1})$, normalized to have first entry one. For $j>i$ the direction after adjoining $z_i$ is $\widetilde v_j=(v_j,a_j)$. Put $i$ in $D(u)$ if either

1. the span of the $\widetilde v_j$ for $j>i$ contains the last coordinate axis, or
2. $v_iv_i^\top$ belongs to the span of $v_jv_j^\top$ for $j>i$.

We have $|D(u)|\ge h$. Track the ranks of the remaining directions and their symmetric squares. Both start at one. At each step delete the current direction and adjoin one coordinate to the rest. When condition 1 fails this coordinate is a linear function on the remaining span, so adjoining it changes neither rank. When both conditions fail the square rank drops by at least one. With $b$ previous occurrences of condition 1, the linear rank is at most $1+b$. An occurrence increases linear rank by at most one and square rank by at most $2+b$, since the symmetric square of a projection from dimension $d+1$ to $d$ has kernel dimension $d+1$. Thus $s=|D(u)|$ satisfies
$$
                k-s\le 1+\sum_{b=0}^{s-1}(2+b)=\binom{s+2}{2},
$$
which excludes $s<h$.

### 3. Inflections on a row

Let $R(X,Z)$ be a nonzero polynomial of degree at most $t$. Take real zeros with distinct $X$ and at most $B$ selected points per line. Except at most $6t^2+Bt$ points, locally
$$
                R(X,Z)=(Z-g(X))^b U(X,Z),
                 \qquad U\ne0,\quad b\ge1,\quad g''\ne0
$$
at the selected point. To see this, use distinct real irreducible factors. Lines cost at most $Bt$. Pairwise intersections cost at most $t^2$ by the [plane Bézout bound](https://math.mit.edu/classes/18.721/ag-oct8-2020.pdf#page=35). A nonlinear irreducible factor $G$ of degree $d$ depending only on $X$ has no real zero. Otherwise remove at most $d(d-1)$ zeros where $G_Z=0$. At the remaining points the local graph has zero second derivative exactly when
$$
              G_{XX}G_Z^2-2G_{XZ}G_XG_Z+G_{ZZ}G_X^2=0.
$$
If a real graph arc exists, this polynomial cannot be divisible by $G$, since that would give a line segment and hence a linear factor. Remove at most $d(3d-4)$ more points. Coprimality over the reals implies coprimality over the complex numbers by conjugation. Sum over factors. The local factorization follows from the implicit function theorem, retaining the original multiplicity.

### 4. Successive differentiation

Fix an $h$-set $A$ and start with $U=\{u\in W:A\subseteq D(u)\}$. Unless it is empty, monomial counting gives a nonzero polynomial $P$ of degree at most $t$ in the coordinates indexed by $A$ vanishing on $U$.

At each round take the largest index $i$ present and differentiate repeatedly in $z_i$ until that variable disappears. Before each derivative, repeatedly discard all remaining labels on any designated row with at most $t$ remaining labels. Over the entire process this costs at most $Mt$. After each derivative discard labels where the derivative is nonzero. Thus the current polynomial always vanishes on the surviving labels.

Suppose $u$ is discarded because $Q_{z_i}\ne0$ for the current polynomial $Q$. Use all prefix coordinates through $z_i$, ignoring unused variables. For each $j>i$ the designated row projects to a line with more than $t$ distinct zeros of $Q$, so at $u$
$$
        \nabla Q\cdot\widetilde v_j=0,\qquad
           \widetilde v_j^\top(\nabla^2 Q)\widetilde v_j=0 .
$$
The first equality rules out condition 1, so condition 2 holds. Write $a(v)=-\nabla_{<i}Q\cdot v/Q_{z_i}$, including $x$ in the prefix. Then $a_j=a(v_j)$. The quadratic form obtained by substituting $(v,a(v))$ into the Hessian vanishes at all $v_j$ for $j>i$ and therefore also at $v_i$.

For one level-$i$ row, restrict the polynomial at the start of this round to its prefix line, leaving $Z=z_i$ free. If this gives zero identically then no derivative deletes any point on this row. Otherwise call the restriction $R(X,Z)$. At a deletion its relevant $Z$-derivative vanishes and the next does not. Off the exceptional set of Section 3 this derivative must be of order $b-1$, giving the same local graph. The first derivative of that graph is $a(v_i)$. Differentiating twice along the graph and using the vanishing quadratic form gives $Q_{z_i}g''=0$, a contradiction.

All derivatives in this round together therefore cost at most $6t^2+Bt$ per designated row at this level. Each level occurs in at most one round. The final nonzero constant leaves no survivors. This bounds $|U|$ by $M(7t^2+2Bt)$, and the sets $U$ cover $W$ by Section 2. This proves (1).
