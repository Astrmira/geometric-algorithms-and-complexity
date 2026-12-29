# 1883　交替放大两侧的度数，一轮连线或求交就升一层

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [共同切分](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) · [平衡链](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) · [次幂小块](1882_superpolynomial_realization_degree_from_orders_in_one_subpower_block.md#main) · [多项式读数](1884_division_free_determinants_of_subpower_seeds_with_many_doubling_values.md#main) · [有限核验](../experiments/handbook_20261223/alternating_degrees_and_arithmetic_matrices.py) · [English proof](#english)

<a id="main"></a>

## 1　从小块的一侧出发

有双向割线区间表示的简单二部图，两侧各至多 $M^3$ 个标号，至少 $\Delta M^4$ 面旗。设 $M\to\infty,\ 0<\Delta\le1$，取
$$
  t=\log T\longrightarrow\infty,\qquad L=\log M,\qquad
            \log(1/\Delta)=o(t),\qquad g=L/t\longrightarrow\infty .
$$
一次更新加入在已知标号中有至少两个邻居的标号。定义
$$
           \lambda_*=(1+\sqrt3)/2,\qquad
              \nu=\log 2/\log\lambda_*=2.222299689\ldots .
$$

**定理。** 可选一块 $H$，两侧各至多 $C T^3$ 个顶点且最小度至少 $c\Delta T$，故各侧有 $T^{3+o(1)}$ 个标号，旗数 $T^{4+o(1)}$。从块内点侧任意至少 $T^{5/2}$ 个标号出发，至多
$$
                   (1+o(1))\log g/\log\lambda_*                    \tag{1}
$$
轮便得到母图中 $M^{3+o(1)}$ 个点。展开为二叉树，每个输出最多有 $g^{\nu+o(1)}$ 片叶。也可指定由线侧起步。

[1653](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) 的链每次按相同倍率同时放大两侧的对数尺度，使用两轮更新。本篇每次只让一种度数增长，下一层交换两侧。保留的点数只须达到母图的完整主幂。

<a id="cuts"></a>

## 2　交错的长方形

先固定 $1<\lambda<\lambda_*$，充分接近 $\lambda_*$。第零层的两个对数参数为 $t,t$。记 $a_j=t\lambda^j$，至最大 $j=J$ 使 $a_J<L$。若 $j$ 为奇数，第 $j$ 层取
$$
           (A,B)=(a_{j-1},a_j),
$$
偶数正层反过来取 $(a_j,a_{j-1})$。再按同一交替规则添一层 $a_J,L$（即将 $a_{J+1}$ 截为 $L$），最后添根 $(L,L)$。将图添孤立标号至两侧相等，若需取整则用 $\lceil M^3\rceil$ 的立方根调整 $M$。在 [1652 定理 1](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) 用参数 $(e^A,e^B,K_j)$，$K_j=K_0+10j$，$K_0$ 为充分大的绝对常数。第 $j$ 层按该层及全部更高层的块名分组，得到嵌套块。

写 $s=\min(A,B)$。任取充分小固定 $\delta>0$。在每个非空块中可以同时要求
$$
  \begin{aligned}
      \#P&\le e^{2A+B+\delta s},&\qquad\min\deg_P&\ge e^{B-\delta s},\\
      \#Q&\le e^{A+2B+\delta s},&\qquad\min\deg_Q&\ge e^{A-\delta s}.   \tag{2}
  \end{aligned}
$$
此处 $P$ 为点，$Q$ 为线。事实上切分损失至多原旗数的 $1/4$，因为误差项为 $O(M^4/T)$ 及常数乘 $\sum e^{-K_j/2}$ 倍原旗数。单块上界由单层给出，$O(K_j)\le e^{\delta s}$。由 1652 式 (2)，第 $j$ 层点副本总数为 $O((j+1)M^4 e^{-B})$，线副本同理把 $B$ 换成 $A$。每个参数除最后添的层外至多连续两层相同，其后至少按 $\lambda$ 增长对数。反复在全图同步删去低于 (2) 的副本的当前旗，根亦同。损失为
$$
                    O\left(M^4\left(e^{-\delta L}+
                           \sum_{j=0}^{J+1} (j+1)e^{-\delta s_j}\right)\right)
                                   =o(\Delta M^4).
$$
再在底层剥到 $c\Delta T$，代价至多 $O(c\Delta M^4)$。在任一余旗上取全链。底层原单块上界为 $C T^3$。最小度和 [割线关联界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main) 给出其余规模。

<a id="step"></a>

## 3　一次更新的余量

取充分小的 $\mu>0$ 使
$$
              (1+\mu)/2+\lambda-\lambda^2-\mu\lambda>0,
                        \qquad 1+\lambda+\mu<5/2 .                 \tag{3}
$$
这是 $\lambda_*^2=\lambda_*+1/2$ 的用途。再取 $\delta$ 比 $\mu$ 和首个余量都充分小。

进入奇数层时 $(A,B)=(a_{j-1},a_j)$。若有至少 $\exp(A+B+\mu A)$ 个已知点，记实际已知数为 $x$，至少有两个已知邻居的线数为 $y$。由 (2) 及关联界，
$$
             x e^{B-\delta A}-e^{A+2B+\delta A}
                              \le C((xy)^{2/3}+x+y).
$$
左侧减项至多为首项的 $e^{-(\mu-2\delta)A}$ 倍。右边线性项也可吸收，因为 $y\le e^{A+2B+\delta A}$。故
$$
   \log y\ge\tfrac12\log x+\tfrac32 B-\tfrac32\delta A-O(1)
         \ge B+\lambda B+\mu B .                                    \tag{4}
$$
末步正是 (3)。这够进入下一偶数层，那里完全交换两侧。第一层由 $T^{5/2}$ 的初值启动。最后进入截断层时，(4) 给出的对数至少为 $a_J+L+\mu a_J$。在截断层再用 (4) 的第一个不等式（取较大参数为 $L$），更新后已知数的对数至少为 $2L+((1+\mu)/2-3\delta/2)a_J-O(1)\ge 2L+\mu a_J$。这里 $a_J\ge L/\lambda$。

在根处，若一侧已有 $M^{3-z}$ 个标号，$z\le1-\mu/\lambda$，同样的计算给另一侧至少 $M^{3-z/2-2\delta}$ 个。反复 $O_\delta(1)$ 轮可让点侧至少有 $M^{3-6\delta}$ 个标号。非根层数为 $\log g/\log\lambda+O(1)$。让 $\lambda\uparrow\lambda_*$、$\mu,\delta\downarrow0$ 充分慢，由对角选取使各步估计都成立且附加轮数为 $o(\log g)$，得 (1)。每次二输入，已知列可重用，展开后叶数至多二的轮数次幂。$\square$

上述选择对同时删度后**每条余旗所在的链**都成立。若预先要让保留比例趋于一，可让 $K_0$ 缓慢增大、底层的 $c$ 缓慢减小，此时底层规模上界写为 $T^{3+o(1)}$。

---

<a id="english"></a>

# Alternating the two degree scales to move up one level per join or intersection

## 1. Starting from one side of a small block

Let a simple bipartite graph with two secant orders have at most $M^3$ labels on either side and at least $\Delta M^4$ flags. Suppose $M\to\infty,\ 0<\Delta\le1$, and take
$$
      t=\log T\longrightarrow\infty,\qquad L=\log M,\qquad
          \log(1/\Delta)=o(t),\qquad g=L/t\longrightarrow\infty .
$$
In one round add labels with at least two known neighbors. Put
$$
              \lambda_*=(1+\sqrt3)/2,\qquad
                       \nu=\log 2/\log\lambda_*=2.222299689\ldots .
$$

**Theorem.** There is a block $H$ with at most $C T^3$ vertices per side and minimum degree at least $c\Delta T$, hence $T^{3+o(1)}$ labels on either side and $T^{4+o(1)}$ flags. From any $T^{5/2}$ or more of its point labels, at most
$$
                    (1+o(1))\log g/\log\lambda_*                   \tag{1}
$$
rounds yield $M^{3+o(1)}$ points of the parent graph. In binary tree form each output uses at most $g^{\nu+o(1)}$ leaves. One may start with the line side instead.

The chain of [Note 1653](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#english) grows both logarithmic scales by the same factor with two rounds per step. Here only one degree scale grows at a time, and the next step interchanges the sides. We only need the full exponent for the number of points reached in the parent.

## 2. Alternating rectangles

First fix $1<\lambda<\lambda_*$ sufficiently close to $\lambda_*$. Use the pair $t,t$ at level zero and put $a_j=t\lambda^j$ up to the largest $J$ with $a_J<L$. For odd $j$ use
$$
                     (A,B)=(a_{j-1},a_j),
$$
and reverse the pair at positive even levels. Append one more alternating level with $a_J,L$ by clipping $a_{J+1}$ to $L$, then the root $(L,L)$. Pad the graph with isolates to equal sides, replacing $M$ by the cube root of $\lceil M^3\rceil$ as needed. In [Note 1652, Theorem 1](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#english) take parameters $(e^A,e^B,K_j)$, $K_j=K_0+10j$ with a sufficiently large absolute $K_0$. At level $j$ group by the tuple of names at that and all higher levels to get nested blocks.

Write $s=\min(A,B)$. For any sufficiently small fixed $\delta>0$ require simultaneously in every nonempty block
$$
  \begin{aligned}
      \#P&\le e^{2A+B+\delta s},&\qquad\min\deg_P&\ge e^{B-\delta s},\\
      \#Q&\le e^{A+2B+\delta s},&\qquad\min\deg_Q&\ge e^{A-\delta s}.   \tag{2}
  \end{aligned}
$$
Here $P$ denotes points and $Q$ lines. The cut loses at most a quarter of the original flags since the error is $O(M^4/T)$ plus a constant times $\sum e^{-K_j/2}$ times the initial count. The single-level bounds give the size estimates, since $O(K_j)\le e^{\delta s}$. By (2) of Note 1652 there are $O((j+1)M^4 e^{-B})$ point copies at level $j$, and likewise with $A$ for lines. Up to the appended levels each parameter repeats at most twice before its logarithm grows by at least $\lambda$. Iteratively remove current flags of copies below (2) on all levels simultaneously, including the root. This costs
$$
                 O\left(M^4\left(e^{-\delta L}+
                       \sum_{j=0}^{J+1}(j+1)e^{-\delta s_j}\right)\right)
                                 =o(\Delta M^4).
$$
At the bottom prune further to $c\Delta T$ for an extra $O(c\Delta M^4)$ flags. Follow any surviving flag up the chain. The original single-block bound at the bottom is $C T^3$. Minimum degree and the [secant incidence bound](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#english) give the other sizes.

## 3. Slack in a single round

Take $\mu>0$ sufficiently small that
$$
             (1+\mu)/2+\lambda-\lambda^2-\mu\lambda>0,\qquad
                         1+\lambda+\mu<5/2 .                        \tag{3}
$$
This uses $\lambda_*^2=\lambda_*+1/2$. Take $\delta$ much smaller than both $\mu$ and the first slack.

Enter an odd level with $(A,B)=(a_{j-1},a_j)$. Given $x\ge\exp(A+B+\mu A)$ known points, let $y$ be the number of lines with at least two known neighbors. By (2) and the incidence estimate
$$
               x e^{B-\delta A}-e^{A+2B+\delta A}
                                \le C((xy)^{2/3}+x+y).
$$
The subtracted term costs at most $e^{-(\mu-2\delta)A}$ times the first term. Absorb the linear terms as well since $y\le e^{A+2B+\delta A}$. Thus
$$
   \log y\ge\tfrac12\log x+\tfrac32 B-\tfrac32\delta A-O(1)
                    \ge B+\lambda B+\mu B .                         \tag{4}
$$
The last step is (3). This suffices to enter the next even level with the sides interchanged. The $T^{5/2}$ initial labels start the process. Upon entering the clipped level (4) gives logarithm at least $a_J+L+\mu a_J$. Use the first inequality of (4) again there with larger parameter $L$. The new logarithm is at least $2L+((1+\mu)/2-3\delta/2)a_J-O(1)\ge2L+\mu a_J$, where $a_J\ge L/\lambda$.

At the root, from $M^{3-z}$ labels on one side with $z\le1-\mu/\lambda$, the same calculation gives at least $M^{3-z/2-2\delta}$ on the other. In $O_\delta(1)$ rounds the point side reaches at least $M^{3-6\delta}$. There are $\log g/\log\lambda+O(1)$ nonroot levels. Let $\lambda\uparrow\lambda_*$ and $\mu,\delta\downarrow0$ sufficiently slowly by diagonal selection so all estimates hold and the extra rounds cost $o(\log g)$. This proves (1). Each step has two inputs, allowing reuse, so expanded trees have at most two to the power of the round count in leaves. $\square$

The selection works for the chain of **every surviving flag** after simultaneous pruning. A retained fraction tending to one is possible by letting $K_0$ grow and $c$ decrease sufficiently slowly, with bottom sizes bounded by $T^{3+o(1)}$.
