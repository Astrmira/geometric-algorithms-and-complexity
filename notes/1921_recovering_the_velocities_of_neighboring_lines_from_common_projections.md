# 1921　同时改变两侧的坐标，少数投影足以复原邻行的速度

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [斜率系数](1820_moving_both_coordinates_and_the_cost_of_varying_slope_jets.md#main) · [允许各行分别停止](1922_recovering_all_prefix_slopes_with_a_different_stopping_time_on_each_row.md#main) · [有限核验](../experiments/handbook_20261223/projected_velocities_and_slopes_on_stopped_rows.py) · [English proof](#english)

<a id="main"></a>

## 1　任意多份运动，用同一次投影

设 $\mathbb F$ 为任意域。简单二部图有点集 $P$ 和行集 $J$，$N=|P|+|J|\ge1$。给点和行分别标量 $x_p,s_i$。固定一行，邻点的 $x_p$ 互异。固定一点，邻行的 $s_i$ 互异。在每条边上要求
$$
               V_p-s_i U_p=B_i+x_p W_i,\qquad
               U_p,V_p,W_i,B_i\in\mathbb F^w .                       \tag{1}
$$
例如对 $y_p=s_i x_p+b_i$ 同时作任意多份一阶运动，分别用 $U,V,W,B$ 收集横、纵、斜率和截距的速度。下文连原始的 $y_p,b_i$ 都不需要。

取正整数 $d,D$，使
$$
                  \binom{D+d+2}{d+2}>N(D+1).                         \tag{2}
$$
可用 $D=\lceil 4(d+2)^2 N^{1/(d+1)}\rceil$，用 $D^{d+2}/(d+2)!$ 下估左边即可。令 $L$ 为 $d\times w$ 的独立变量矩阵。

**定理。** 至多去掉 $ND$ 条边，可给每个点一次性选定 $\mathbb F(L)$ 上的多项式 $q_p,c_{pb},a_{pbj}$，各为一元且次数至多 $D$，使在余边上 $q_p(s_i)\ne0$，且
$$
         W_{i,b}=\frac{c_{pb}(s_i)+\sum_{j=1}^d a_{pbj}(s_i)(LW_i)_j}
                             {q_p(s_i)}
                    \qquad(1\le b\le w).                             \tag{3}
$$
若 $\mathbb F$ 无限，可以同时把 $L$ 取在原域。定义 $R_p(k)$ 为总次数不超过 $k$ 的多项式在 $p$ 的全部邻行向量 $(s_i,W_i)$ 上的求值秩，空集记零。则原图上同时对每个 $k\ge0$ 有
$$
      \boxed{\quad \sum_p R_p(k)
         \le ND+|P|\,[k(D+1)+1]\binom{k+d}{d} .\quad}                \tag{4}
$$
交换两侧后，对 $(x_p,U_p)$ 有相同估计。特别地，$k=N^{o(1)}$ 时两项秩和均至多 $N^{1+o(1)}$，与运动的份数 $w$ 无关。

<a id="project"></a>

## 2　把每个点和每条行都画成直线

在坐标 $(s,x,z_1,\ldots,z_d)$ 中画
$$
       \mathcal L_p=(s,x_p,LV_p-s LU_p),\qquad
       \mathcal M_i=(s_i,x,LB_i+x LW_i).
$$
由 (1)，一条边给两条直线的一个交点。允许不同标号给同一条直线。删去当前度数至多 $D$ 的行时，把其余边都算作例外。对点也允许如下删除。若在当前邻行上有
$$
            Q_0(s_i)+\sum_{j=1}^d Q_j(s_i)(LW_i)_j=0,               \tag{5}
$$
其中 $Q_j\in\mathbb F(L)[s]$ 次数至多 $D$ 且不全为零，就删去这个点。

确实，若只有 $Q_0$ 非零，至多有 $D$ 条余边。否则固定 $Q_a\ne0$，$a\ge1$。把 (5) 当作投影变量的有理函数恒等式，对 $L_{ab}$ 求导，得
$$
    Q_a(s_i)W_{i,b}
       =-(\partial_{L_{ab}}Q_0)(s_i)-
             \sum_j(\partial_{L_{ab}}Q_j)(s_i)(LW_i)_j .              \tag{6}
$$
这对所有 $b$ 共用一个分母。只需把 $Q_a(s_i)=0$ 的至多 $D$ 条边计作例外。每个顶点只在删除时付一次费用。

## 3　为什么一定可以继续删除

假定停止后仍有边。由 (2)，有次数至多 $D$ 的非零多项式 $G$ 在所有余下的 $\mathcal L_p$ 上恒为零，每条直线至多给 $D+1$ 个线性约束。取总次数最小者。每条余下的 $\mathcal M_i$ 与这些直线有超过 $D$ 个不同横坐标的交点，故在其上 $G$ 也恒零。

对 $\mathcal M_i$ 沿 $x$ 求导，再在边的交点取值，得到 (5)，其中 $Q_0,Q_j$ 分别是 $\partial_x G,\partial_{z_j}G$ 沿 $\mathcal L_p$ 的限制。不能删点，故这些限制全为零。在 $\mathcal L_p$ 上沿 $s$ 求导可知 $\partial_sG$ 也在每条这样的直线上恒零。由最小性，所有形式偏导均为零多项式。

零特征下已经矛盾。特征为素数 $\pi$ 时，在代数闭包里 $G$ 是某个更低次多项式的 $\pi$ 次幂。此多项式在余下的 $\mathcal L_p$ 上恒零，线性约束的矩阵秩在扩域下不变，故原系数域上也有更低次的非零解，仍矛盾。这证明 (3)。

乘以 $q_p(s_i)^k$ 后，所求值的列都由关于 $s_i$ 次数至多 $k(D+1)$、关于 $LW_i$ 总次数至多 $k$ 的单项式张成。加回删去的边得 (4)。无限域上只需避开有限多个分母和非零值的零集。对偶时用 $(V'_i,U'_i,B'_p,W'_p)=(B_i,-W_i,V_p,-U_p)$。最后可取 $d=\lceil\sqrt{\log(2N)/\log(k+2)}\rceil$，并用 $\binom{k+d}d\le(k+1)^d$。$\square$

**适用范围。** (1) 容许两侧的一阶运动都很复杂，但每条边须在所有坐标上满足同一等式。允许逐行截断时需要另一种办法，见 [1922](1922_recovering_all_prefix_slopes_with_a_different_stopping_time_on_each_row.md#main)。

---

<a id="english"></a>

# 1921　Recovering the velocities of neighboring lines from a few common projections

Let $P,J$ be the two sides of a simple bipartite graph, $N=|P|+|J|\ge1$. Work over an arbitrary field $\mathbb F$. Give the two sides scalars $x_p,s_i$ that are distinct within each neighborhood on the opposite side. Suppose the edges satisfy
$$
        V_p-s_i U_p=B_i+x_p W_i,\qquad U_p,V_p,B_i,W_i\in\mathbb F^w .
$$
These are the first variations of $y_p=s_ix_p+b_i$ in any number of directions. We do not need the underlying $y_p,b_i$.

**Theorem.** Take $d,D\ge1$ with $\binom{D+d+2}{d+2}>N(D+1)$, for instance $D=\lceil4(d+2)^2N^{1/(d+1)}\rceil$. Let $L$ be a $d\times w$ matrix of indeterminates. Outside at most $ND$ edges there are formulas over $\mathbb F(L)$
$$
      W_{i,b}=\frac{c_{pb}(s_i)+\sum_{j=1}^d a_{pbj}(s_i)(LW_i)_j}
                              {q_p(s_i)}
                           \qquad(1\le b\le w),
$$
with univariate polynomials of degree at most $D$ and nonzero denominators. Over an infinite field one may specialize all the formulas at once. Let $R_p(k)$ denote the rank of evaluations of polynomials of total degree at most $k$ on all neighboring $(s_i,W_i)$. On the original graph, simultaneously for all $k\ge0$,
$$
            \sum_p R_p(k)\le ND+|P|\,[k(D+1)+1]\binom{k+d}{d}.
$$
The dual estimate holds for $(x_p,U_p)$. In particular both sums are at most $N^{1+o(1)}$ if $k=N^{o(1)}$.

**Proof.** In affine $(d+2)$-space draw two families of lines
$$
       \mathcal L_p=(s,x_p,LV_p-sLU_p),\qquad
       \mathcal M_i=(s_i,x,LB_i+xLW_i).
$$
Each edge gives an intersection. Remove a vertex $i$ of current degree at most $D$, charging all its remaining edges as exceptions. Also remove any $p$ admitting a nontrivial relation on its current neighbors
$$
        Q_0(s_i)+\sum_{j=1}^d Q_j(s_i)(LW_i)_j=0,
         \qquad Q_j\in\mathbb F(L)[s],\quad\deg Q_j\le D .
$$
If only $Q_0$ is nonzero, there are at most $D$ remaining edges. Otherwise fix $Q_a\ne0$ with $a\ge1$. Differentiate this rational identity in the indeterminate $L_{ab}$ to get
$$
        Q_a(s_i)W_{i,b}=-(\partial_{L_{ab}}Q_0)(s_i)
                -\sum_j(\partial_{L_{ab}}Q_j)(s_i)(LW_i)_j .
$$
The same denominator works for every $b$. Charge the at most $D$ roots on the star as exceptions. Each vertex pays only once.

If an edge remains when this procedure stops, choose a nonzero polynomial $G$ of least degree vanishing identically on the remaining $\mathcal L_p$. Its degree is at most $D$ since each line imposes at most $D+1$ linear constraints at that degree. Every remaining $\mathcal M_i$ contains more than $D$ intersections at distinct $x$, so $G$ vanishes identically there too.

Differentiate along $\mathcal M_i$ and evaluate at the intersection. This gives the relation above with $Q_0,Q_j$ the restrictions of $\partial_xG,\partial_{z_j}G$ to $\mathcal L_p$, writing $z$ for the last $d$ coordinates. Since $p$ cannot be removed, all these restrictions are identically zero. Differentiating along $\mathcal L_p$ gives the same conclusion for $\partial_sG$. Minimality forces every partial derivative to be the zero polynomial. This is impossible in characteristic zero. In prime characteristic $\pi$, over the algebraic closure $G$ is a $\pi$-th power. Its root vanishes on the same lines. The rank of the linear system defining this lower degree vanishing space is unchanged by field extension, again contradicting minimality.

Multiplying each evaluation row by $q_p(s_i)^k$ leaves polynomials of degree at most $k(D+1)$ in $s_i$ and total degree at most $k$ in $LW_i$. Count monomials and restore the exceptions. Specialization over an infinite field requires avoiding only finitely many zeros. For the dual use $(V'_i,U'_i,B'_p,W'_p)=(B_i,-W_i,V_p,-U_p)$. For the asymptotic claim take $d=\lceil\sqrt{\log(2N)/\log(k+2)}\rceil$ and use $\binom{k+d}d\le(k+1)^d$. $\square$

For different stopping times on different rows see [1922](1922_recovering_all_prefix_slopes_with_a_different_stopping_time_on_each_row.md#english).
