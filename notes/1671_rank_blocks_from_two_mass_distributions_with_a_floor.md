# 1671　截断两组质量后只需对数个横距档

2026-12-26 UTC · 手册第 2 问 · [两条路径的质量下降](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) · [秩块关联计数](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) · [English proof](#english)

<a id="main"></a>
## 1　同一点上能跨过多少秩块

固定 $0<\xi<1/2$。有 $J$ 个带标号的仿射函数 $s_i x+b_i$。任选整数 $2\le r\le J$，对斜率和截距各自排序，等量分成 $r$ 块，大小相差至多一，并列任意固定破开。以下 $\log$ 为自然对数，$[x]=\lfloor\log_2 x\rfloor$。

**定理 1。** 每行可只按这张参数表和 $r$ 预选 $O_\xi(\log r)$ 个整数 $X_i$。给定任意点 $(x,y)$，$x>0$，取一组行，满足

* $d_i=(y-b_i)/x-s_i>0$ 且 $[x]\notin X_i$；
* $|s_i-s_j|>128\max(d_i,d_j)$ 对不同行成立；
* 在两种排序中所占的块分别互异。

则行数为 $O_\xi(r^\xi)$。这里不要求 $J$ 是 $r$ 的多项式。

**证明。** 取斜率、截距上的均匀标号概率 $\mu,\nu$。对质量写 $[a]_r=\max(a,1/r)$。对任一这样的分布 $\sigma$、其支撑点 $z$ 和整数 $v\ge1$ 写
$$
 A_{\sigma,z,v}(j)=\log
 {[\sigma([z-2^{j+2},z+2^{j+2}])]_r\over
  [\sigma([z-2^{j-v-1},z+2^{j-v-1}])]_r}.
$$
按 $j$ 求和至多 $(v+3)\log r$。用
$$
 E_i(k)=4\sum_{a\ge1}2^{-a}\sum_{j\in\mathbb Z}
 A_{\mu,s_i,a+1}(j)\, A_{\nu,b_i,a+2}(j+k+1)
$$
并列出 $E_i(k)>\kappa\log r$ 的全部 $k$。对 $k$ 的总和为 $O(\log^2 r)$，故长度合格。$\kappa>0$ 稍后选取。

固定点和所取各行。把 $\nu$ 推至 $w=(y-b)/x$ 轴，记 $\nu'$。在同一随机平移的二进树中考察 $s_i$ 与 $w_i=s_i+d_i$，选取共同的有限层段，含每个 $[16d_i,32d_i)$ 中的一个二次幂长度。顶层长度大于全部端点跨度的十六倍，平移在顶层周期内均匀。在长度从 $2^{j+1}$ 降至 $2^j$ 时，分别沿两个点的路径，计算父子质量各自下截至 $1/r$ 后的对数比。两个对数比的乘积沿路求和，期望至多 $E_i([x])$。事实上，若两点到新格边界的较小距离在 $[2^{j-a-1},2^{j-a})$，概率至多 $4\cdot2^{-a}$。父格落在对应外区间内，子格包含内区间，第二坐标还原时距离乘以 $x$。下截保持这些比较。

顶层同格的失败概率至多 $1/16$，每行在所取长度处两端同格的失败概率至多 $1/16$，下降乘积之和超过 $8\kappa\log r$ 的概率至多 $1/8$。故有一次平移保留至少四分之三的行。每行以所取格为终点，各终点构成反链，因相交的二进格嵌套，而斜率相距大于较大长度。两个点到终点的路径相同。

## 2　下截不能直接代入树不等式

对每个二叉分支的真实条件概率 $p_b,q_b$，由[笔记 1434 引理 4](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) 的二叉估计，对每个 $0<\alpha<1$ 有 $C_\alpha$ 使
$$
 \sum_{b=0}^1(p_bq_b)^\alpha
        \exp(-C_\alpha\log(1/p_b)\log(1/q_b))\le1,
$$
零项按零计。可直接验证。取 $e=\min(1/8,\alpha/2)$。若一边两概率都至少 $1-e$，记另一边较大概率为 $v$。首项至多 $1-\alpha v$，另项至多 $v^2$，只要 $C_\alpha\log(1/e)\ge2$。否则两边各有一个概率不超过 $1-e$。若某概率大于 $1-\eta$ 且 $\eta^\alpha<\alpha e$，两项分别至多 $1-\alpha e,\eta^\alpha$。剩下的情形使 $2\exp(-C_\alpha\log^2(1/(1-\eta)))\le1$ 即可。

因此取上述路径中任意反链，只要各格两种质量都至少 $1/r$，其大小至多
$$
                            r^{2\alpha+8 C_\alpha\kappa}.             \tag{1}
$$
确实到达该格前都没有下截，沿树乘开，每格贡献至少 $r^{-2\alpha-8 C_\alpha\kappa}$，总和至多一。顶格即使不是满质量，归一化也只会增大相应的末端质量比。

取 $\alpha=\xi/16$，$\kappa$ 足够小使 (1) 的指数至多 $\xi/4$，令 $\theta=1-\xi/4$。只考虑通往保留终点的路径。两种质量都至少 $r^{-\theta}$ 的格组成一棵子树，若顶格已不满足，直接用下述秩块计数。子树的叶数由 (1) 控制。子树内的原终点也至多这么多。

* 首次离开子树的格若仍有两种质量至少 $1/r$，这些格是反链，用 (1)。其中一种质量小于 $r^{-\theta}$。该坐标的原标号连续，至多 $Jr^{-\theta}$ 个，因块长至少 $J/(2r)$，碰到至多 $2+2r^{1-\theta}$ 块。故每格至多这么多保留行。顶格不满足时同样只用一次这个计数。
* 若出界子格的一种质量小于 $1/r$，该格至多四行。该坐标在这一步的下截对数比至少 $(1-\theta)\log r$。另一个对数比至多 $8\kappa/(1-\theta)$。因此在该子格有兄弟继续留在子树的情形下，兄弟在后一坐标的真实条件概率至多 $1-c_\xi$，其中 $c_\xi=\exp(-8\kappa/(1-\theta))$。这是因为后一个出界质量若也小于 $1/r$，对足够大 $r$ 两下截对数比之积便超限。沿子树一条根叶路径，每个坐标至多发生 $O_\xi(\log r)$ 次这种损失。没有兄弟继续的情形每片叶至多两次。

总数为 $O_\xi(r^{\xi/4}(1+r^{1-\theta}+\log r))=O_\xi(r^\xi)$。有界的 $r$ 直接用所占块数。$\square$

## 3　关联计数

设 $N$ 个点及 $J$ 行满足[笔记 1662 引理 1](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) 的割线假设，且每个点处 $d_i>0$ 并有上述斜率分离。全部 $[x_p]\notin X_i$ 的出现次数至多
$$
 C_\xi\left((NJ)^{2/3}r^{-(1-2\xi)/3}+Nr^\xi+J\right).            \tag{2}
$$
在每点把这类行的两个秩块连边。由定理 1，极大匹配的端点给出 $O_\xi(r^\xi)$ 块覆盖。每次出现分到其中一块。分到各块的不同点数总和至多 $O_\xi(Nr^\xi)$，块大小至多 $2J/r$，对 $2r$ 块求和并用 Hölder 即得 (2)。若 $r>J$，允许每行自成一块，(2) 及列表长度仍成立。可用参数 $J$ 的结论把每点的遗漏数直接界为 $O_\xi(J^\xi)$，$J\le1$ 则是平凡的。$r=1$ 时用空表和原关联界。

<a id="english"></a>

# Logarithmic lists from two mass distributions with a floor

Fix $0<\xi<1/2$. Given $J$ labelled affine functions $s_i x+b_i$ and $2\le r\le J$, split each of the slope and intercept orders into $r$ consecutive rank blocks of sizes differing by at most one. Break ties consistently. Write $[x]=\lfloor\log_2 x\rfloor$ and otherwise take natural logarithms.

**Theorem 1.** From these data alone assign to each row a set $X_i$ of $O_\xi(\log r)$ integers. At any point $(x,y)$ with $x>0$ consider rows satisfying all the following conditions.

* $d_i=(y-b_i)/x-s_i>0$ and $[x]\notin X_i$.
* $|s_i-s_j|>128\max(d_i,d_j)$ for distinct rows.
* The rows are in distinct blocks in each order.

There are at most $O_\xi(r^\xi)$ such rows, with no restriction on $J$ in terms of $r$.

**Proof.** Let $\mu,\nu$ be the probabilities on slopes and intercepts under a uniform label. Write $[a]_r=\max(a,1/r)$. For either probability $\sigma$, a support point $z$ and an integer $v\ge1$ put
$$
 A_{\sigma,z,v}(j)=\log
 {[\sigma([z-2^{j+2},z+2^{j+2}])]_r\over
  [\sigma([z-2^{j-v-1},z+2^{j-v-1}])]_r}.
$$
This sums to at most $(v+3)\log r$ over $j$. Use
$$
 E_i(k)=4\sum_{a\ge1}2^{-a}\sum_{j\in\mathbb Z}
 A_{\mu,s_i,a+1}(j)\, A_{\nu,b_i,a+2}(j+k+1)
$$
and list the $k$ with $E_i(k)>\kappa\log r$. The sum over $k$ is $O(\log^2 r)$, giving the required length. We choose $\kappa>0$ below.

Fix the point and the rows. Push $\nu$ forward by $b\mapsto(y-b)/x$ to obtain $\nu'$. For the two coordinates $s_i,w_i=s_i+d_i$ use one shifted dyadic tree, including a length in $[16d_i,32d_i)$ for each $i$. Take a finite range of levels with largest length exceeding sixteen times the span of the endpoints. Shift uniformly over the largest period. At each step to length $2^j$ use the logs of the parent to child mass ratios, with each mass separately floored at $1/r$, along the respective paths. The expected sum of the products of the two logs is at most $E_i([x])$. Indeed if the smaller distance to a child boundary is in $[2^{j-a-1},2^{j-a})$, an event of probability at most $4\cdot2^{-a}$, the parents fit inside the corresponding outer intervals and the children contain the inner ones. Distances for the second coordinate are multiplied by $x$ in returning to the intercepts.

The probability of no common root is at most $1/16$. Each pair of endpoints has probability at most $1/16$ of separating by its prescribed length and at most $1/8$ of a sum above $8\kappa\log r$. For some shift we retain at least three quarters of the rows. Stop each path at its prescribed cell. The two paths for a row agree through this cell. The terminal cells form an antichain by the slope separation.

Use the binary inequality of [Note 1434, Lemma 4](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) on the actual conditional probabilities $p_b,q_b$. For $0<\alpha<1$ there is $C_\alpha$ with
$$
 \sum_{b=0}^1(p_bq_b)^\alpha
        \exp(-C_\alpha\log(1/p_b)\log(1/q_b))\le1
$$
where terms with a zero probability vanish. Indeed take $e=\min(1/8,\alpha/2)$. If one child has both probabilities at least $1-e$, let $v$ be the larger on the other child. The terms are at most $1-\alpha v$ and $v^2$ for $C_\alpha\log(1/e)\ge2$. Otherwise each child has some probability at most $1-e$. If any probability is above $1-\eta$ with $\eta^\alpha<\alpha e$, the terms are at most $1-\alpha e$ and $\eta^\alpha$. For the remaining case take $2\exp(-C_\alpha\log^2(1/(1-\eta)))\le1$.

Thus any antichain on the retained paths with both masses in each cell at least $1/r$ has size at most
$$
                             r^{2\alpha+8 C_\alpha\kappa}.             \tag{1}
$$
On each path up to this cell all masses were above or at the floor. Multiplication gives a contribution at least $r^{-2\alpha-8 C_\alpha\kappa}$ per cell, summing to at most one. A root of mass less than one can only increase the final mass ratio.

Take $\alpha=\xi/16$ and $\kappa$ small enough that the exponent in (1) is at most $\xi/4$. Set $\theta=1-\xi/4$. Keep the subtree of cells on the retained paths with both masses at least $r^{-\theta}$. Its leaves satisfy (1), as do all original stops within it. If even the root fails, use the rank count below once.

* First exits from this subtree with both masses at least $1/r$ form an antichain subject to (1). One mass is below $r^{-\theta}$, so in that order the cell covers fewer than $Jr^{-\theta}$ consecutive labels. Since each block has at least $J/(2r)$ labels, this allows at most $2+2r^{1-\theta}$ of the retained rows.
* At a first exit with one mass below $1/r$ there are at most four rows. The corresponding log drop with the floor is at least $(1-\theta)\log r$. Hence the other drop is at most $8\kappa/(1-\theta)$. For large $r$ the second mass cannot be below $1/r$, since otherwise the product alone would exceed the budget. Thus if a sibling continues in the subtree, that sibling has conditional probability at most $1-\exp(-8\kappa/(1-\theta))$ for the second measure. Along any root to leaf path in the subtree there are only $O_\xi(\log r)$ such losses for each measure. Exits without a continuing sibling cost at most two per leaf.

This gives $O_\xi(r^{\xi/4}(1+r^{1-\theta}+\log r))=O_\xi(r^\xi)$ rows. Bounded $r$ follows from the block count. $\square$

**Incidence consequence.** Suppose the $N$ sites and $J$ rows satisfy the secant hypotheses of [Note 1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#english) with $d_i>0$ and the stated slope separation at each site. The number of flags with $[x_p]\notin X_i$ is at most
$$
 C_\xi\left((NJ)^{2/3}r^{-(1-2\xi)/3}+Nr^\xi+J\right).            \tag{2}
$$
At each site join the two blocks for each missed row. The endpoints of a maximal matching give a cover by $O_\xi(r^\xi)$ blocks by Theorem 1. Assign each miss to one such block. Assigned site counts sum to $O_\xi(Nr^\xi)$ and block sizes are at most $2J/r$. Sum the incidence estimate over $2r$ blocks and apply Hölder. For $r>J$ use singletons and the theorem at $J$, giving $O_\xi(J^\xi)$ misses per site directly. This also covers $J\le1$ by inspection. For $r=1$ take empty lists and use the original incidence bound.
