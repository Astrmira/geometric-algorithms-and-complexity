# 1966　多项式交错和在开链上的最大导数秩，及闭路长度的六步余量

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [三角形的两列](1965_rank_at_one_vertex_of_a_triangle_as_the_neighbor_varies.md#main) · [连续平移](1960_shortest_even_lengths_for_joint_polynomial_weights_through_degree_twelve.md#slide) · [固定两端](1967_joint_polynomial_tests_for_fixed_ends_within_fourteen_steps_of_dimension.md#main) · [有限核验](../experiments/handbook_20261223/open_chain_ranks_dual_boundaries_and_variable_weights.py) · [English proof](#english)

<a id="main"></a>

## 1　从两个方向找第一次秩亏

取 [1965](1965_rank_at_one_vertex_of_a_triangle_as_the_neighbor_varies.md#main) 的多项式空间 $V$ 和向量 $K$，设 $r=\dim V\ge1$。对开链 $P_0,\ldots,P_{t+1}$，在相邻横坐标不同的开集上，只对 $P_1,\ldots,P_t$ 求导。第 $i$ 个两列块为
$$
           H_i=D_{P_i}\big(K(P_{i-1},P_i)+K(P_i,P_{i+1})\big).
$$
记全部 $2t$ 列的最大联合秩为 $k_t(V)$，$k_0=0$。这里端点参加最大化，只在求导时固定。

**定理。** 不用弱网假设。对任意这样的空间，
$$
     \boxed{\quad k_t(V)=\min(2t,r)\quad\text{若 }2t\ne r,\qquad
           r-1\le k_t(V)\le r\quad\text{若 }2t=r .\quad}            \tag{1}
$$
特别地，$t=\lfloor r/2\rfloor+1$ 个内部点足以达到满行秩。

**对弱网的推论。** 对 [1960](1960_shortest_even_lengths_for_joint_polynomial_weights_through_degree_twelve.md#main) 的全部基权取 $r=r_d$。在同一主幂 $3/2$ 假设、全图闭游走计数、允许逐路换多项式的预算下，
$$
                      l\ \text{偶},\qquad
                  l\ge 2\lfloor r_d/2\rfloor+6                    \tag{2}
$$
就足够。右端在偶数维时是维数加六，奇数维时是维数加五，离最小可能偶数长度至多六步。二至十二次仍用 1960 的更精确门槛。这里 $d$ 和 $l$ 均固定，**没有**把次数随 $m$ 增长的情形代入。推论按 (1) 取开链，将首尾相连，内部块不变，再用 [1960 第 2 节](1960_shortest_even_lengths_for_joint_polynomial_weights_through_degree_twelve.md#rank) 的细分和有理代换。

<a id="increment"></a>

## 2　增量只能下降

在一般位置各连续窗口同时有其最大秩，因这里只要求有限多个非零子式不消失。长度按两列块的个数计。前后两个长 $t$ 的窗口并成 $t+1$，相交于 $t-1$ 个块，由列空间的维数公式
$$
                      k_{t+1}+k_{t-1}\le2k_t.                      \tag{3}
$$
若 $k_t<r$，则 $k_{t+1}>k_t$。确实，[1960 第 4 节](1960_shortest_even_lengths_for_joint_polynomial_weights_through_degree_twelve.md#slide) 的平移证明对 $V$ 原样成立。若增长为零，逐格平移会使变量完全不交的两个一般窗口有相同的列空间。于是列空间固定，它的非零消去元让所有三角形交错和为零。$t=0$ 时同样由三角形判据排除 $k_1=0$。

另用对偶坐标 $(\hat x,\hat y,\hat s,\hat b)=(s,-b,x,-y)$，对偶权为
$$
             \hat f(\hat x,\hat s,\hat b)
                   =-f(\hat s,\hat x,-\hat b-\hat x\hat s).
$$
这在点函数加行函数的商空间中是对合，故 $\widehat V$ 仍有维数 $r$ 且满足 1965 的条件。式 (3) 和严格增长在两侧都适用。

<a id="drop"></a>

## 3　如果过早少一列，末点只能沿末边动

假如在 $V$ 或 $\widehat V$ 中存在 $2j<r$ 但 $k_j<2j$ 的情形，取两侧中最早的 $j$，把该侧叫作 $V$。由第 2 节
$$
                 k_{j-1}=2j-2,\quad k_j=2j-1,\quad k_{j+1}\le2j .
$$
固定一般前缀 $P_0,\ldots,P_j$，令 $a=P_{j-1},z=P_j$。取使前 $j-1$ 个两列块均为零的权组成的子空间 $W\subset V$。有 $\dim W=r-2j+2\ge3$。下一点 $p=P_{j+1}$ 仍可变。在 $W$ 上最后块
$$
                          D_z\big(K(a,z)+K(z,p)\big)
$$
对一般 $p$ 秩为一。这正是 [1965 第 2 节](1965_rank_at_one_vertex_of_a_triangle_as_the_neighbor_varies.md#alternative) 的两列，固定顶点为 $a$，求导点为 $z$。第三项 $K(p,a)$ 与 $z$ 无关。

若这些列在 $W^*$ 中随 $p$ 始终落在同一条固定直线上，取该线在 $W$ 中的消去空间 $W'$。它与 $p$ 无关，维数至少二，且正是前 $j$ 块对一般 $p$ 的共同核（对权而言）。再加一点 $q$。由 $k_{j+1}-k_j\le1$，在 $W'$ 上
$$
                            D_p\big(K(z,p)+K(p,q)\big)
$$
对一般 $p,q$ 秩至多一。这与 [1965 定理](1965_rank_at_one_vertex_of_a_triangle_as_the_neighbor_varies.md#main) 矛盾，因为这里 $z$ 已固定而 $p,q$ 自由。故只剩另一种可能。记 $s_j$ 为 $P_jP_{j+1}$ 的斜率，$H_j(1,s_j)^{\mathsf T}$ 在 $W$ 上为零，即这个列组合已在前面列的张成空间中。

全矩阵有 $2j$ 列、秩 $2j-1$。取其唯一到倍数的非零核向量，按点写成速度 $\dot P_1,\ldots,\dot P_j$。末速度非零且平行于末边。对反向链重复上段，首速度非零且平行于首边。两种论证可以在同一一般链上使用，因为逆序只改变总和的符号及列序，核只有一维。这也包括 $j=1$，此时一般位置首尾两边不平行，已经矛盾。

<a id="dual"></a>

## 4　转到少一个内部顶点的对偶链

置 $\dot P_0=\dot P_{j+1}=0$，记 $L_i$ 为通过 $P_i,P_{i+1}$ 的直线。上节两端的平行性使 $\dot L_0=\dot L_j=0$。把 $L_i$ 当作对偶点。对于每个 $f$ 都有精确恒等式
$$
  \sum_{i=0}^{j}K_f(P_i,P_{i+1})
   = f(P_0,L_0)-f(P_{j+1},L_j)
                    +\sum_{i=1}^{j}K_{\hat f}(L_{i-1},L_i).       \tag{4}
$$
其中 $f(P,L)=f(x_P,s_L,b_L)$。逐个内部点将入边负项与出边正项合并即得 (4)。两项边界值的一阶变化都为零。故对偶内部点速度 $\dot L_1,\ldots,\dot L_{j-1}$ 属于对偶开链的核。它们不全为零，因为在一般位置每个内部点都是两条相邻线的横截交点。

对偶链也可要求达到其最大秩。任给相邻斜率不同的一般直线序列，可把相邻交点作为原内部点，在首尾两直线上另取外端点。这给出从点链到对偶链的有理映射的稠密像，故前面所有一般条件成立时仍可同时达到对偶最大秩。于是 $k_{j-1}(\widehat V)<2(j-1)$，违反 $j$ 在两侧的最小性。

这证明所有 $2t<r$ 时均满列秩。其余情形用第 2 节严格增长至满秩即可。$\square$

---

<a id="english"></a>

# Maximum differential rank on open chains and a six-step margin for closed walks

Use the polynomial space $V$ and vector $K$ of [1965](1965_rank_at_one_vertex_of_a_triangle_as_the_neighbor_varies.md#english), $r=\dim V\ge1$. On a chain $P_0,\ldots,P_{t+1}$ with consecutive abscissae distinct, differentiate only in the $t$ interior points. Let $k_t(V)$ be the maximum joint rank of the two-column blocks
$$
             H_i=D_{P_i}\big(K(P_{i-1},P_i)+K(P_i,P_{i+1})\big),
$$
with $k_0=0$. Endpoints participate in maximization and are fixed only for differentiation.

**Theorem.** Without any weak-net hypothesis, $k_t(V)=\min(2t,r)$ if $2t\ne r$, and $r-1\le k_t(V)\le r$ if $2t=r$. Thus $t=\lfloor r/2\rfloor+1$ suffices for full row rank.

**Consequence.** Under the exponent $3/2$ assumption and the all-walk counting and per-walk polynomial budgets of [1960](1960_shortest_even_lengths_for_joint_polynomial_weights_through_degree_twelve.md#english), for the full basis of degree $d$ it suffices that $l$ is even and $l\ge2\lfloor r_d/2\rfloor+6$. This is within six steps of the dimension lower bound rounded to even length. The sharper certificates through degree twelve still apply. Both $d$ and $l$ are fixed. Close the full-rank open chain, leaving interior blocks unchanged, then use subdivision and the rational substitution in 1960.

**Proof.** Generic chains realize maximal ranks in finitely many consecutive windows simultaneously. Two overlapping windows of $t$ blocks give $k_{t+1}+k_{t-1}\le2k_t$ by the dimension formula. Ranks strictly increase while below $r$. Indeed the sliding argument in 1960 applies to any such $V$. A plateau makes the spans on disjoint generic windows equal, hence constant, and a nonzero annihilator has zero sum on every triangle. The triangle criterion likewise rules out $k_1=0$.

In dual coordinates $(\hat x,\hat y,\hat s,\hat b)=(s,-b,x,-y)$ take
$$
            \hat f(\hat x,\hat s,\hat b)=-f(\hat s,\hat x,-\hat b-\hat x\hat s).
$$
This is an involution modulo point-plus-row functions. The dual space has dimension $r$ and the same hypotheses.

If either space has $k_j<2j$ with $2j<r$, take the earliest such $j$ across both spaces, naming that side $V$. Then $k_{j-1}=2j-2,k_j=2j-1,k_{j+1}\le2j$. Fix a generic prefix $P_0,\ldots,P_j$, putting $a=P_{j-1},z=P_j$. Let $W\subset V$ annihilate the first $j-1$ blocks. Its dimension is $r-2j+2\ge3$. For generic next point $p$, the final block $D_z(K(a,z)+K(z,p))$ restricted to $W$ has rank one. Apply the local alternative in [1965](1965_rank_at_one_vertex_of_a_triangle_as_the_neighbor_varies.md#english), with fixed vertex $a$ and moving center $z$.

If these columns lie on a fixed line in $W^*$ as $p$ varies, its annihilator $W'$ in $W$ is independent of $p$, has dimension at least two and is exactly the common annihilator of the first $j$ blocks for generic $p$. Append $q$. Since $k_{j+1}-k_j\le1$, the block $D_p(K(z,p)+K(p,q))$ on $W'$ has rank at most one for generic $p,q$. This contradicts the theorem of 1965 with fixed $z$. Hence the direction $(1,s_j)$ of the final edge annihilates the last block on $W$, so this column combination lies in the span of the preceding columns.

The full matrix has a one-dimensional right kernel. Regard its nonzero vector as velocities of the interior points. Its last velocity is nonzero and parallel to the last edge. Reversing the chain gives the corresponding assertion for the first velocity, for the same kernel since reversal only negates the sum and permutes the blocks. For $j=1$ the two directions are generically different, a contradiction already.

Set the two external velocities to zero. For the consecutive lines $L_i=P_iP_{i+1}$ we then have $\dot L_0=\dot L_j=0$. Treating lines as dual points gives the exact identity
$$
   \sum_{i=0}^{j}K_f(P_i,P_{i+1})
    = f(P_0,L_0)-f(P_{j+1},L_j)+\sum_{i=1}^{j}K_{\hat f}(L_{i-1},L_i)
$$
by grouping terms at each internal point. Both boundary terms have zero derivative. Thus the interior dual velocities belong to the kernel for the dual chain. They cannot all vanish since the primal interior points are transverse intersections of adjacent lines.

We may simultaneously require maximal rank on the dual chain. Indeed generic lines of pairwise consecutive distinct slopes can be realized by taking their intersections and choosing external points on the first and last lines. Hence the rational map to dual chains has dense image. It follows that $k_{j-1}(\widehat V)<2(j-1)$, contradicting minimality across both spaces. This proves full column rank when $2t<r$. Strict growth up to full rank proves the remaining cases. $\square$
