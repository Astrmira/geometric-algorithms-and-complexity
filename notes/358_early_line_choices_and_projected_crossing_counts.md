# 358　从有序窄带到少量直线的交点横坐标

2026-12-17 · [English proof](#english) · [分层计数](359_a_balanced_decomposition_of_ordered_affine_bands.md#main) · [平面弱网的逆定理](360_a_deterministic_inverse_theorem_for_planar_weak_nets.md#main)

<a id="main"></a>

## 1　只观察一个坐标

令 $X=(x_u)_{u=1}^n$ 是 $[0,1]$ 中的标号表，可有重合。给定 $0<\delta\le1$ 和整数 $s\ge1$，定义
$$
 \Xi_X(s,\delta)=
 \max_{\ell_1,\ldots,\ell_s}
 \#\{u:|x_u-x_{ij}|\le\delta\text{ 对某对 }i<j\}.
$$
最大值取遍 $s$ 个实仿射函数。只用斜率不同的两条图线，$x_{ij}$ 是它们交点的横坐标，交点可在 $[0,1]$ 外。每个标号只数一次。令
$$
  \mathcal W_X(M,\delta)=
  n+\sum_{\substack{d=2^j,\ j\ge1\\d\le M}}
       d\,\Xi_X\big(\min(M,\lceil4M/d\rceil),\delta\big).          \tag{1}
$$
这里用 $X$ 的全部标号。下面的直线也可以直接是给定窄带的中心线。

## 2　给同一标号选几条代表线

另给任意纵坐标 $y_u$。设 $M\ge1$，第 $i$ 行是一批不同的标号 $S_i$，中心线为 $\ell_i(x)=a_i x+b_i$。参数 $0<H_1\le\cdots\le H_M$，并且
$$
            |y_u-\ell_i(x_u)|\le H_i/100 \qquad (u\in S_i).        \tag{2}
$$
没有对行内斜率、横距比或中心线的斜率作限制。记 $\|f\|=\max_{[0,1]}|f|$。

**引理 1。** 可以给每次出现 $(i,u)$ 指定一个代表行 $c(i,u)$，使
$$
 \begin{gathered}
    c(i,u)\le i,\qquad u\in S_{c(i,u)},\\
    \|\ell_i-\ell_{c(i,u)}\|\le 2H_i/\delta,\\
    W:=\#\{(u,c(i,u)): u\in S_i,\ 1\le i\le M\}
           \le C\mathcal W_X(M,\delta).                             \tag{3}
 \end{gathered}
$$
若 $\Xi_X(s,\delta)\le A s+b$ 对 $2\le s\le M$ 成立，则
$$
               W=O(n+AM\log(2M)+bM).                               \tag{4}
$$

**证明。** 每个标号单独按行序处理。若有先前已选的代表行 $j$ 满足 $|a_j-a_i|\le H_i/\delta$，就选其中最早者作本次代表。否则把 $i$ 添加为该标号的新代表并自用。因为在 $x_u$ 处两线相差至多 $2H_i/100$，代表线在整个单位区间上满足 (3)。同一标号的两个不同代表 $j<i$ 满足
$$
  |x_u-x_{ij}|=\frac{|\ell_i(x_u)-\ell_j(x_u)|}{|a_i-a_j|}
                              \le\delta/50 .                        \tag{5}
$$
所以对任意行子族，有两个代表在其中的标号数至多为相应的 $\Xi_X$。

记 $d_u$ 为标号 $u$ 的代表个数。固定 (1) 中一个 $d$，无放回均匀抽取 $s=\min(M,\lceil4M/d\rceil)$ 行。若 $d_u\ge d$，将其任意 $d$ 个代表等分成两组。抽样全取时均命中，否则漏掉任一指定组的概率至多
$$
               (1-d/(2M))^s\le e^{-2}.
$$
故抽到至少两个代表的概率至少 $1-2e^{-2}$。由 (5) 及期望线性性，
$$
          (1-2e^{-2})\#\{u:d_u\ge d\}\le\Xi_X(s,\delta).
$$
现在按 $d\le d_u<2d$ 求和，另给至多一次的标号计 $n$，得到 (3)。代入线性上界并用 $\sum_d d\le2M$ 得 (4)。$\square$

也可以把 (1) 中的最大值限在原来的 $M$ 条线及其子族上。此时 (3) 仍成立。反向使用时，这保留了直线的几何来源。

<a id="english"></a>

## English proof

Let $X=(x_u)_{u=1}^n$ be a labelled list in $[0,1]$, allowing repetitions. For $0<\delta\le1$, let $\Xi_X(s,\delta)$ be the maximum number of distinct labels within horizontal distance $\delta$ of the abscissa of some crossing of $s$ affine graphs. Count each label once. Only pairs with different slopes are used, and their crossing may lie outside the unit interval. Define $\mathcal W_X$ by (1).

With arbitrary ordinates, consider rows $S_i$ of distinct labels in bands (2) about affine functions $\ell_i(x)=a_i x+b_i$, with nondecreasing positive $H_i$. Process the occurrences of each label in row order. If an earlier representative $j$ for it has $|a_j-a_i|\le H_i/\delta$, assign the earliest such representative to this occurrence. Otherwise add $i$ as a new representative for this label and assign it to itself. At the common abscissa the two values differ by at most $2H_i/100$, so the uniform difference on $[0,1]$ is at most $2H_i/\delta$. Two distinct representatives of the same label satisfy (5) by the opposite slope inequality. In any subfamily the number of labels represented at least twice is thus bounded by the corresponding crossing count.

Write $d_u$ for the number of representatives chosen for label $u$. At a dyadic threshold $d\ge2$ in (1), take a uniform sample of $s=\min(M,\lceil4M/d\rceil)$ rows without replacement. Split $d$ representatives of any label with $d_u\ge d$ into two equal groups. When sampling all rows we hit both. Otherwise the chance of missing a given group is at most $(1-d/(2M))^s\le e^{-2}$. Linearity of expectation bounds the number of labels with $d_u\ge d$ by $\Xi_X(s,\delta)/(1-2e^{-2})$. Summing over the classes $d\le d_u<2d$ and paying $n$ for labels with at most one representative gives (3). Under $\Xi_X(s,\delta)\le As+b$, this yields (4) since $\sum_d d\le2M$. In this proof one can restrict every maximum to subfamilies of the original $M$ graphs. $\square$
