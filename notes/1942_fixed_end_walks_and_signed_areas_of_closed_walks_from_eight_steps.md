# 1942　固定两个端点的长路与八步起的闭路，面积逐次避开短方程

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [六阶矩](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md#main) · [逐点删选](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) · [多项式权](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#basis) · [两端势](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#main) · [有限核验](../experiments/handbook_20261223/contact_derivatives_and_closed_walk_sums.py) · [English proof](#english)

<a id="main"></a>

## 1　先指定两个端点

假设一般平面弱网主幂为 $3/2$。用 [1941](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#main) 的早段、$d\ge2$、$f$ 与 $L,D,H$。固定整数 $l\ge7$。任意指定起止标号 $v,w$，允许相同。对每条 $l$ 步游走 $P$，按点到行计正、行到点计负，记多项式边权 $f$ 的交错和为 $S_f(P)$。重复经过一条边时每次都计。给这对端点至多 $m^{1/100}$ 组参数，每组至多 $b_0$ 个任意实数。权和表可以随端点对改变。

**定理。** 固定 $d,l,b_0,d_0$。存在 $C,\sigma>0$，对充分大的 $m$ 及 $B=D^C(H+\log(2m))\le L$，下列两项各自的游走数至多
$$
                              m^{l-3-\sigma} .                       \tag{1}
$$
两项均允许每次选不同组与不同式子。

* 有 [1941](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#main) 的单值公式，局部量词至多 $d_0$，能将 $S_f(P)$ 读到误差 $e^{-B}$。
* 有符合 $D,H$ 预算的带参数整式，代入某组参数后得非零一元式 $Q$，且
$$
                   |Q(S_f(P))|\le e^{-B}\|Q\|_\infty.               \tag{2}
$$

**面积。** 对任意固定偶数 $l\ge8$，取 $w=v$，$f=xb$。闭游走依次经过的点构成多边形，按自交有向面积计。即使把 $S_f$ 换成这个多边形精确的两倍有向面积，两个结论仍成立。把所有起点合计，例外至多 $m^{l-\sigma'}$，而全部 $l$ 步闭游走有 $m^{l+o(1)}$ 条。特别地，对固定整式次数及多项式大小的整数系数，只须检验到某个固定负幂误差。结论容许回退和重复标号，故也把自动抵消的退化游走计入例外上界。允许回退时，八步是这种结论的最小偶数起点。固定起点任选三步再沿原路返回，有 $m^{3+o(1)}$ 条六步闭游走，对任意边权和都为零，已与 $l-3$ 同幂。无回退六步的情形仍待处理。

<a id="split"></a>

## 2　取出中间一条边

记 $A$ 为无权无向邻接矩阵。固定任一端点 $v$，记 $n_t^v(z)=(A^t)_{vz}$。由 [1900 式 (1)](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) 及最大度，对任何固定 $t\ge3$ 有
$$
           \sum_z n_t^v(z)^2\le m^{2t-3+o(1)} .                    \tag{3}
$$
确实，$t=3$ 即该处的逐点性质，以下每步用 $\|A\|_{\rm op}\le m^{1+o(1)}$。特别地，任一对端点之间长 $l\ge6$ 的全部游走数至多 $m^{l-3+o(1)}$，从中间断开用 Cauchy 即得。

沿反例子列取 $C\to\infty,\sigma\downarrow0$。若是 (2)，按 [1896 第 2 节](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) 选一个邻近复根的实部。因为 $S_f$ 有界，可将其读到 $e^{-B'}$，其中 $B'=B/(3D)$，预算按 [1901 第 2 节](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#budget) 放宽为次数 $D^{O(1)}$、对数范数 $(H+\log(2m))D^{O(1)}$，量词数有固定界。在第一项也可使用 $B'$。

设有 $m^{l-3-o(1)}$ 条成功游走。写 $l=t+1+r$，$t,r\ge3$，从两端分别走 $t,r$ 步，余一条中间边 $z z'$。只留
$$
                 n_t^v(z)\le K m^{t-3},\qquad
                 n_r^w(z')\le K m^{r-3},\qquad K=m^{o(1)}.          \tag{4}
$$
可选 $K$ 充分大使成功游走仍有同一主幂。确实，对固定 $\epsilon>0$ 先取 $K=m^\epsilon$。由 (3)，违反第一项的 $t$ 步前缀总数至多 $m^{t-\epsilon+o(1)}$。即使另一段只有三步，以下估计仍适用。

将 $a_z=n_t^v(z)/m^{t-3}$ 限于违反第一项的位置，令 $b_{z'}=n_r^w(z')/m^{r-3}$。两者二范数平方至多 $m^{3+o(1)}$，且 $\sum a_z\le m^{3-\epsilon+o(1)}$。要在 $\sum_{zz'}a_z b_{z'}$ 中省幂，不能只用最大度。沿边使用遗传关联界及最大度上界，见第 3 节。由此损失至多 $m^{l-3-c(\epsilon)+o(1)}$，另一项对称。最后令 $\epsilon$ 充分慢地趋零即得 (4)。

<a id="choose"></a>

## 3　高重数位置的交叉项

对 $a,b$ 各按非零值分二进档，共 $O_l(\log^2 m)$ 对。取一对，位置数 $s,u$，其中 $s\le m^{3-2\epsilon+o(1)}$，$u\le m^{3+o(1)}$。两档上界的乘积至多 $m^{3+o(1)}/\sqrt{su}$。由遗传关联界与最大度，两档间的边数除以 $\sqrt{su}$ 至多
$$
   m^{o(1)}\left((su)^{1/6}+\min\{2\sqrt R,m/\sqrt R\}\right),
                     \qquad R=\max(s/u,u/s).
$$
第一项至多 $m^{1-\epsilon/3+o(1)}$，第二项至多 $\sqrt{2m}$。故上述和至多 $m^{4-\min(\epsilon/3,1/2)+o(1)}$，乘回 $m^{t+r-6}$ 就是所需损失界。这也解释了去回退重数时使用的额外条件。

## 4　独立选路，得到两端标号上的势

对每个可用 $z$，从 $v$ 到 $z$ 的所有 $t$ 步游走中独立均匀选一条，和记为 $A_z$。对每个可用 $z'$ 独立选一条从 $w$ 到 $z'$ 的 $r$ 步游走，和记为 $B_{z'}$。左右标号在不同侧。固定一条中间边，每对前后缀给唯一一条游走。由 (4)，能选中成功游走的中间边数的期望至少
$$
                 \frac{m^{l-3-o(1)}}{K^2m^{t+r-6}}=m^{4-o(1)} .
$$
固定达到此数量的选择。中间边正向时，整路和为 $A_p+f(x_p,s_i,b_i)-B_i$，故在 [1941 式 (1)](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#main) 中取 $u_p=-A_p,\ v_i=-B_i$，逐边补偿取整路读数的负值即可。中间边反向时，整路和为 $A_i-f(x_p,s_i,b_i)-B_p$，取 $u_p=-B_p,\ v_i=-A_i$，补偿直接取整路读数。反例列的 $B'$ 足够用于 1941，矛盾。

对闭路，替换为两倍精确有向面积只多 $O_l(\tau)$ 的误差，先对要检验的量读根，再加这个误差即可。闭游走总数上界已由 (3) 得到。下界由 $\operatorname{tr} A^l\ge\|A\|_{\rm op}^l$ 及平均度 $m^{1+o(1)}$ 得到，这里 $l$ 为偶数。$\square$

---

<a id="english"></a>

# Long walks with both ends fixed and the areas of closed walks from eight steps on

Assume exponent $3/2$ for general planar weak nets. Use the early graph, $d\ge2$, $f$ and $L,D,H$ of [1941](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#english). Fix $l\ge7$. Prescribe endpoints $v,w$, possibly equal. Let $S_f(P)$ be the alternating sum on an $l$-step walk $P$, counting each step from point to row positively and the reverse negatively, with repetitions. Give this endpoint pair at most $m^{1/100}$ groups of up to $b_0$ arbitrary real parameters. Both the weight and table may vary with the endpoint pair.

**Theorem.** For fixed $d,l,b_0,d_0$ there exist $C,\sigma>0$ such that for sufficiently large $m$ and $B=D^C(H+\log(2m))\le L$, each of the following holds on at most $m^{l-3-\sigma}$ walks. The group and formula may change at every walk.

* A single-valued formula as in [1941](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#english) with up to $d_0$ local quantifiers reads $S_f(P)$ to error $e^{-B}$.
* An integer polynomial within the $D,H$ budgets specializes at some group to a nonzero univariate $Q$ with
$$
                    |Q(S_f(P))|\le e^{-B}\|Q\|_\infty.
$$

For fixed even $l\ge8$, take $w=v$ and $f=xb$. Both conclusions hold with $S_f$ replaced by twice the exact oriented area of the polygon of successive point labels, allowing self-intersections. Over all starting labels the exception count is at most $m^{l-\sigma'}$, among $m^{l+o(1)}$ closed walks. With fixed polynomial degrees and polynomially bounded integer coefficients a fixed inverse power of accuracy suffices. Reversals and repeated labels are allowed, so automatically cancelling walks are included in the bound. With reversals, eight is the least possible starting even length. From any fixed start the $m^{3+o(1)}$ choices of a three-step walk followed by its reverse have zero sum for every weight, attaining exponent $l-3$ at six steps. The nonbacktracking six-step case remains open.

**Splitting at a central edge.** Write $A$ for the unweighted undirected adjacency matrix and $n_t^v(z)=(A^t)_{vz}$. By [1900, equation (1)](1900_three_rounds_from_any_superquadratic_set_of_known_labels_reach_the_full_exponent.md#paths) and the maximum degree, for fixed $t\ge3$,
$$
                 \sum_z n_t^v(z)^2\le m^{2t-3+o(1)} .              \tag{3}
$$
Indeed start with the vertexwise statement at $t=3$ and use $\|A\|_{\rm op}\le m^{1+o(1)}$. In particular the total number of walks between any endpoints at length $l\ge6$ is at most $m^{l-3+o(1)}$ by splitting and Cauchy.

Along counterexamples take $C\to\infty,\sigma\downarrow0$. For the second assertion use [1896, Section 2](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) to select the real part of a nearby complex root. Since $S_f$ is bounded, this reads it to error $e^{-B'}$ with $B'=B/(3D)$ and the enlarged budgets of [1901, Section 2](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#budget), of degree $D^{O(1)}$, logarithmic norm $(H+\log(2m))D^{O(1)}$ and bounded quantifier count. Use $B'$ also in the first assertion.

Suppose $m^{l-3-o(1)}$ walks succeed. Write $l=t+1+r$ with $t,r\ge3$. From the endpoints take $t$ and $r$ steps, leaving a central edge $zz'$. Retain only
$$
        n_t^v(z)\le K m^{t-3},\qquad n_r^w(z')\le K m^{r-3},
                              \qquad K=m^{o(1)}.                     \tag{4}
$$
One can take $K$ large enough to keep the full counting exponent of successes.

To prove this first take $K=m^\epsilon$ with fixed small $\epsilon>0$. Set $a_z=n_t^v(z)/m^{t-3}$ on violations of the first bound and zero elsewhere. Put $b_{z'}=n_r^w(z')/m^{r-3}$. Each squared norm is at most $m^{3+o(1)}$, with $\sum a_z\le m^{3-\epsilon+o(1)}$. To bound $\sum_{zz'} a_z b_{z'}$ use dyadic classes of positive values on both sides, giving $O_l(\log^2m)$ pairs. A pair has sizes $s\le m^{3-2\epsilon+o(1)}$ and $u\le m^{3+o(1)}$ with product of upper values at most $m^{3+o(1)}/\sqrt{su}$. By the hereditary incidence and degree bounds its edge count divided by $\sqrt{su}$ is at most
$$
    m^{o(1)}\left((su)^{1/6}+\min\{2\sqrt R,m/\sqrt R\}\right),
                   \qquad R=\max(s/u,u/s).
$$
The two terms are at most $m^{1-\epsilon/3+o(1)}$ and $\sqrt{2m}$. The sum is at most $m^{4-\min(\epsilon/3,1/2)+o(1)}$. Multiply back by $m^{t+r-6}$ to get a power saving in lost walks. Treat the second bound symmetrically and let $\epsilon$ decrease sufficiently slowly. This proves (4) even for a wing of just three steps.

**Independent choices.** For each available $z$ independently choose a uniform $t$-step walk from $v$ to $z$ with sum $A_z$. Independently choose for each available $z'$ a uniform $r$-step walk from $w$ to $z'$ with sum $B_{z'}$. The two sets of labels lie on opposite sides. With the central edge fixed each pair of choices gives one walk. By (4) the expected number of edges giving successful walks is at least
$$
                   \frac{m^{l-3-o(1)}}{K^2m^{t+r-6}}=m^{4-o(1)}.
$$
Fix such choices. For a forward central edge the sum is $A_p+f(x_p,s_i,b_i)-B_i$. In [1941, equation (1)](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#main) use $u_p=-A_p,\ v_i=-B_i$ and the negative of the walk reading. For a reverse edge the sum is $A_i-f(x_p,s_i,b_i)-B_p$. Use $u_p=-B_p,\ v_i=-A_i$ and the reading itself. The threshold $B'$ suffices for 1941 along this sequence, a contradiction.

For closed walks replacing the sum by twice the actual oriented area costs only $O_l(\tau)$. Read the tested quantity first, then add this error. Equation (3) gives the upper bound on all closed walks. For even $l$ the lower bound follows from $\operatorname{tr} A^l\ge\|A\|_{\rm op}^l$ and average degree $m^{1+o(1)}$. $\square$
