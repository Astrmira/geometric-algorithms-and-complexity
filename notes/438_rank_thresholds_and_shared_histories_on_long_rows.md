# 438　逐层求值的秩如何让同一行上的标号共用分段

2026-12-18 · [English proof](#english) · [有序提升](433_long_rows_in_ordered_affine_lifts.md#main) · [同时求导](439_simultaneous_slope_and_curvature_from_one_equation.md#main) · [平均重数](440_sharp_leading_term_for_ordered_affine_lifts.md#main)

<a id="main"></a>

## 1　用秩的增量代替枚举层号

取 [433](433_long_rows_in_ordered_affine_lifts.md#main) 的 $N$ 个标号、$L$ 层及实坐标 $x,z_1,\ldots,z_L$。第 $\ell$ 层的每一行上，$x$ 互异且所有 $z_i$，$i<\ell$，分别是 $x$ 的仿射函数。暂不限制 $z_\ell$。记 $M$ 为行数，$I>0$ 为总关联数，$q$ 为最短行长。给每个标号 $u$ 权重 $\mu(u)=\deg(u)/I$。每一个横坐标值的总权重至多 $M/I\le1/q$。

记 $r_i^d(S)$ 为总次数至多 $d$ 的多项式在
$$
                    Y_i=(x,z_1,\ldots,z_i)
$$
上的求值空间限制到标号集 $S$ 后的维数，$Y_0=x$。给定整数 $1\le t\le q$、$h\ge1$、实数 $V>1$。对 $0\le j\le h$ 取
$$
 d_j=(j+1)t,\qquad \lambda_j=t V^j/2.
$$
在使 $r_i^{d_j}(S)-\lambda_j\mu(S)$ 最小的集合中，以 $T_i^j$ 表示按包含关系最大的一个。

**引理 1。** 所定义的最大集合存在。固定 $j$ 时 $T_i^j$ 随 $i$ 递减。总有 $T_i^0=\varnothing$。若 $\mu(u)\ge1/\lambda_h$，则所有 $T_i^h$ 都含 $u$。

**证明。** 求值矩阵的行秩是次模函数，减去权重项仍次模，所以极小化集对并封闭。对 $i'<i$ 和任意 $A,B$，
$$
 r_i^d(A)-r_i^d(A\cap B)
       \ \ge\ r_{i'}^d(A\cup B)-r_{i'}^d(B).
$$
确实，删去新列不增加商空间的维数，再由次模性即可。代 $A=T_i^j,B=T_{i'}^j$，权重项两侧相消。极小性迫使 $A\cup B$ 也是旧时刻的极小化集，故 $A\subseteq B$。

非空 $S$ 占 $s$ 个不同的 $x$ 值时，秩至少是 $\min(s,t+1)$，而 $\lambda_0\mu(S)\le(t/2)\min(1,s/q)$，严格更小。最后，添入一个标号使秩至多增一，得到关于 $T_i^h$ 的结论。$\square$

<a id="history"></a>

## 2　哪些时刻需要另计

对 $\mu(u)\ge1/\lambda_h$ 的标号定义
$$
                   j_i(u)=\min\{j:u\in T_i^j\}.
$$
由引理 1，它是取值于 $1,\ldots,h$ 的非递减序列。此处没有假设集合对 $j$ 嵌套。称 $j_i>j_{i-1}$ 为一次跳变。

固定第 $\ell$ 层的一条行。在这条行上至多去掉 $h d_h$ 个标号后，余下有定义的序列在 $0,\ldots,\ell-1$ 上逐项相同。事实上，对每个 $j\ge1$ 及 $i<\ell$，只要 $T_i^j$ 含该行超过 $d_j$ 个标号，就含整行。沿投影直线作一元插值，其余求值行在这些行的线性张成中，添入不增加秩。第一次交集不超过 $d_j$ 时去掉这份交集，后面只会更小。对 $j$ 求和即可。

把 $1,\ldots,L$ 放在补齐的二叉树叶子上，树高计根共 $H=1+\lceil\log_2 L\rceil$ 层。补位沿用最后的秩和集合，坐标取零。对每个标号取所有极大的不含跳变的树区间 $[a,b]$，即 $j_{a-1}=\cdots=j_b$。它们恰好分割非跳变步。

在上述行上，余下序列所用的、满足 $a\le\ell$ 的不同区间合计至多 $2hH$ 个，且每个区间的值 $j_{a-1}$ 唯一。除根外，极大区间的父节点要么含公共历史中的一个跳变，要么含 $\ell$。每一深度至多有 $h$ 个这样的父节点。这一计数允许同行标号在时刻 $\ell$ 以后各走各的路径。

<a id="fibres"></a>

## 3　几乎每个所用区间都有一条有效方程

固定树区间 $[a,b]$ 和 $1\le j\le h$。写 $Y=Y_{a-1}$，引入独立变量 $c_a,\ldots,c_b$，令
$$
                       Z=\sum_{i=a}^b c_i z_i .
$$
在实有理函数域 $\mathbb R(c)$ 上考虑所有在 $T=T_b^j$ 消失的方程
$$
        P(Y,Z)=P_0(Y)+\sum_{k=1}^t Z^k P_k(Y),\qquad
        \deg P_0\le d_j,\quad \deg P_k\le d_{j-1}\ (k>0).       \tag{1}
$$
这里消失是代入每个标号自己的 $Y,Z$ 后恒为零。令 $F$ 为 $T\setminus T_{a-1}^{j-1}$ 中对所有这些方程都有 $P(Y(u),W)\equiv0$ 的标号，$W$ 为新的自由变量。

**引理 2。** 在全树所有区间和 $j$ 上，所定义的 $F$ 的并的权重至多
$$
                              hH V/t .                             \tag{2}
$$
只用单叶区间时上界为 $hV/t$。

**证明。** 每个方程的所有系数 $P_k$ 均在 $F$ 消失。故从式 (1) 左侧的求值向量可以线性读出各 $P_k|_F$，$k>0$。这些读数可任意独立指定在相应的求值空间中，且不含 $Z$ 的求值向量全在读数的核中。扩域不改变实矩阵的秩，总次数至多 $d_j$，因此
$$
 r_b^{d_j}(T)-r_{a-1}^{d_j}(T)
             \ge t\,r_{a-1}^{d_{j-1}}(F)
             \ge t\lambda_{j-1}\mu(F).                             \tag{3}
$$
第二步把 $F$ 添到 $T_{a-1}^{j-1}$，用极小性及秩的次可加性。

记第 1 节的极小值为 $p_i^j$。它从至少 $-\lambda_j$ 单调增加到至多零。因为 $T$ 是终点的极小化集，(3) 左侧至多是 $p_b^j-p_{a-1}^j$。固定 $j$ 及深度，区间不交，右端增量之和至多 $\lambda_j$。除以 $t\lambda_{j-1}$ 后求和即得 (2)。$\square$

这说明即使每个标号使用自己的分段，也只需支付各深度的总秩增量。若标号在某一区间取常值 $j$，它自动属于 $T_b^j\setminus T_{a-1}^{j-1}$。除 (2) 中的标号外，总有 (1) 中的方程在固定其 $Y$ 后仍是非零多项式。下一篇处理这些方程的重根。

<a id="english"></a>

## English proof

### 1. Rank thresholds

Use the $N$ labels and $L$ layers of [433](433_long_rows_in_ordered_affine_lifts.md#english). Each row at layer $\ell$ has distinct abscissae $x$ and is affine in every coordinate $z_i$ with $i<\ell$. Write $I>0$ for total incidence count, $M$ for row count, $q$ for minimum row size and $\mu(u)=\deg(u)/I$. The mass of any abscissa is at most $M/I\le1/q$.

Write $r_i^d(S)$ for the dimension on $S$ of the space of evaluations of polynomials of total degree at most $d$ in $Y_i=(x,z_1,\ldots,z_i)$, with $Y_0=x$. Fix integers $1\le t\le q$, $h\ge1$ and a real $V>1$. For $0\le j\le h$ put
$$
 d_j=(j+1)t,\qquad \lambda_j=tV^j/2.
$$
Let $T_i^j$ be the largest minimizer of $r_i^{d_j}(S)-\lambda_j\mu(S)$ under inclusion, with minimum value $p_i^j$.

**Lemma 1.** The largest minimizer exists and decreases under inclusion as $i$ increases. Also $T_i^0=\varnothing$ and every label of mass at least $1/\lambda_h$ belongs to $T_i^h$.

**Proof.** Row rank is submodular, so minimizers are closed under union. For $i'<i$,
$$
 r_i^d(A)-r_i^d(A\cap B)
       \ge r_{i'}^d(A\cup B)-r_{i'}^d(B).
$$
Deleting columns cannot increase the dimension of the quotient on the left. Then apply submodularity. For $A=T_i^j$ and $B=T_{i'}^j$ the weight differences cancel. Minimality forces $A\cup B$ to minimize the earlier objective, so $A\subseteq B$. A nonempty set on $s$ abscissae has rank at least $\min(s,t+1)$ while $\lambda_0\mu(S)\le(t/2)\min(1,s/q)$ is strictly smaller. Adding one label increases rank by at most one, which proves the last assertion. $\square$

### 2. Shared histories

For a label of mass at least $1/\lambda_h$, let $j_i(u)$ be the first $j$ with $u\in T_i^j$. This is a nondecreasing sequence in $1,\ldots,h$, without any nesting assumption in $j$. Call a strict increase at step $i$ a jump.

On a row of layer $\ell$, deleting at most $h d_h$ incidences makes all defined histories agree up to and including time $\ell-1$. Indeed, if $i<\ell$ and $T_i^j$ contains more than $d_j$ entries of the row, it contains the whole row. By univariate interpolation, adding the rest costs no rank. At the first time the intersection has size at most $d_j$, delete that intersection. All subsequent intersections are contained therein. Sum over $j\ge1$.

Place the steps at the leaves of a complete binary tree with $H=1+\lceil\log_2 L\rceil$ levels, padding by zero coordinates. Partition the nonjump steps of each label into maximal tree intervals $[a,b]$ on which $j_{a-1}=\cdots=j_b$. Across the retained entries of the row, at most $2hH$ distinct such intervals start at $a\le\ell$. Each has a unique value $j_{a-1}$. Unless the interval is the root, its parent must contain a jump of the shared history or the step $\ell$. At most $h$ parents at each depth qualify, even though the histories may diverge at $\ell$.

### 3. Equations on the chosen intervals

For a tree interval $[a,b]$ and $1\le j\le h$, write $Y=Y_{a-1}$, take indeterminates $c_a,\ldots,c_b$ and put $Z=\sum_{i=a}^b c_i z_i$. Over $\mathbb R(c)$ consider all relations on $T=T_b^j$ of the form
$$
        P(Y,Z)=P_0(Y)+\sum_{k=1}^t Z^k P_k(Y),\qquad
        \deg P_0\le d_j,\quad \deg P_k\le d_{j-1}\ (k>0).           \tag{1}
$$
Let $F$ consist of those $u\in T\setminus T_{a-1}^{j-1}$ at which every relation satisfies $P(Y(u),W)\equiv0$ in a free variable $W$.

**Lemma 2.** The union of $F$ over all tree intervals and $j$ has mass at most $hHV/t$. For leaf intervals alone the bound is $hV/t$.

**Proof.** Every relation has each coefficient vanishing on $F$. From the evaluation on $T$ of an expression as in (1) one can thus read off all $P_k|_F$ for $k>0$. These readings can be specified independently in their evaluation spaces. The kernel contains all evaluations independent of $Z$. The total degree is at most $d_j$, and field extension preserves real matrix rank. Hence
$$
 r_b^{d_j}(T)-r_{a-1}^{d_j}(T)
       \ge t\,r_{a-1}^{d_{j-1}}(F)\ge t\lambda_{j-1}\mu(F).
$$
For the last inequality add $F$ to the earlier minimizer $T_{a-1}^{j-1}$ and use subadditivity. The left side is at most $p_b^j-p_{a-1}^j$, since $T$ minimizes at the right endpoint. The minimum is nondecreasing in $[-\lambda_j,0]$. Intervals at one depth are disjoint, so the sum of the increments is at most $\lambda_j$. Divide by $t\lambda_{j-1}$ and sum. $\square$

A label taking the constant value $j$ on the interval including its starting time belongs to $T_b^j\setminus T_{a-1}^{j-1}$. Outside the exceptional union it admits a relation that remains a nonzero polynomial in $W$ when its earlier coordinates are fixed.
