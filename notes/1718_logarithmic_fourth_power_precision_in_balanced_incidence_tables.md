# 1718　保持横轴顺序，把近极值关联表的精度压到对数四次方位

2026-12-26 UTC · 手册第 2 问 · [两档概率](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md#english) · [射影平衡](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#chart) · [排除原子](1414_balanced_approximate_incidence_tables_have_uniform_limits_and_separated_realizations.md#atoms) · [小球估计](1717_four_changes_of_side_and_a_fourth_root_bound_on_projective_ball_mass.md#main) · [分量端点对](1712_extreme_pairs_in_cells_with_large_local_incidence_multiplicities.md#main) · [核验](../experiments/handbook_20261223/projective_mass_iteration.py) · [English proof](#english)

<a id="main"></a>

## 1　定量结论

设实点 $(x,y)$、实直线 $(s,q)$ 上的简单二分图在两侧各有 $m^{3+o(1)}$ 个标号，最大度至多 $m^{1+o(1)}$，有 $m^{4+o(1)}$ 条旗。任取 $U,V$ 个两侧标号，其间的旗数至多
$$
                    m^{o(1)}((UV)^{2/3}+U+V).
$$
设 $B\ge\exp((\log m)^4)$，参数模至多 $B$，旗上 $|y-sx-q|\le\tau=B^{-\omega(1)}$。同行横距、同束斜率差至少 $1/B$。记 $v=\exp(-(\log m)^4)$，此处用自然对数。

**定理。** 有绝对常数 $C,\delta>0$。可保留 $m^{4-o(1)}$ 条旗并作一次共同的仿射变换
$$
               X=\alpha x+\beta,\qquad Y=\gamma y+\zeta x+\eta,
                           \qquad \alpha,\gamma>0,                  \tag{1}
$$
它及其逆的系数模至多 $B^C$。变换后点坐标及直线参数模至多一，残差至多 $B^C\tau$。令 $w=v^C$。在每侧的活跃标号上同时有

* 任意半径 $w$ 的最大范数球内少于 $m^{1/4}$ 个标号。
* 任意宽 $w$ 的欧氏直带内至多有 $m^{3-\delta}$ 个标号。

若任意同侧两标号的共同邻居至多 $m^{o(1)}$ 个，还可使同行横距、同束斜率差均大于 $w$。可同时要求两侧各度均为 $m^{1+o(1)}$。即使原图极扁，最后一项只需 $O((\log m)^4)$ 位。变换本身的系数仍可能很大。

## 2　两份边律的不同用途

取 [1551 第 2 节](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md#english) 中的全边律 $\lambda$ 和删尾后归一的 $\lambda_0$。该节在 $s\downarrow3/2$ 充分慢时同时给出

1. 两者总变差 $o(1)$。$\lambda_0$ 的单旗、单标号质量至多 $m^{-4+o(1)},m^{-3+o(1)}$，且有常数一、误差 $o(1)$ 的 $3/2$ 双线性界。
2. 用 $\lambda$ 自己的边缘 $\mu,\nu$。当两集合质量均不小于 $m^{-\theta}$ 时，$\lambda(A,D)\le K(\mu(A)\nu(D))^{1/s}$，其中 $\theta>0,K$ 绝对。这是该节式 (6)。

故对 $\lambda$ 可用 1717 式 (1)，取 $e=m^{-\theta}$。确实 $1/s$ 最终大于其中的 $p$，任一集合较小时用边缘质量即可。这里不把总变差 $o(1)$ 当作负幂误差。

用 $\lambda_0$ 作 [1412 引理 2](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#chart) 的平衡，取原小窗 $1/(2B)$。所得矩阵 $A$ 与逆的范数至多 $B^{O(1)}$，单位点、线代表 $P,L$ 的内积误差仍为 $B^{-\omega(1)}$。由 [1414 第 2、3 节](1414_balanced_approximate_incidence_tables_have_uniform_limits_and_separated_realizations.md#atoms)，两边缘各弱趋于旋转均匀律。这两节只用 1412 引理 1 的三条结论，均由上述 $\lambda_0$ 满足。于是同一图中的 $\lambda$ 也有此弱极限。取足够小的固定半径，所有球质量均低于 1717 的启动常数，可用有限个二倍球覆盖中心来验证。

由 1717 在半径 $v$ 处，有绝对 $\delta_0>0$ 使 $M(v)\le m^{-\delta_0}$。还可取绝对 $0<d<1/10$，使任意单位 $h$ 的带
$$
          |h^\top P|\le v^2\quad\text{或}\quad |h^\top L|\le v^2
$$
的对应质量至多 $m^{-d}$。事实上应用该篇第 3 节的扇区估计。取中心 $h$，排除对侧半径 $v$ 的球，带上角宽取 $v/10$ 到 $v/5$，扇区直径小于 $v$。球外每个标号至多接触常数个扇区。把全部扇区按质量阈值 $h_*=2m^{-\delta_0}$ 合并，式 (5) 给带质量至多
$$
        2m^{-\delta_0}+C_K h_*^{(2p-1)/p}+4m^{-\theta}/h_* .
$$
先将 $\delta_0$ 减小至不超过 $\theta/2$ 即可。

## 3　按原横轴选择正交基

取 $A^{-1}$ 的第三、第一、第二行依次正交化，单位向量依次作第三、第一、第二轴，符号取正对角。于是原仿射坐标 $x,y$ 是 $P_1/P_3,P_2/P_3$ 的三角仿射函数，对角元为正。取
$$
 X=v^2 P_1/P_3,\quad Y=v^4 P_2/P_3,\quad
 S=-v^2 L_1/L_2,\quad Q=-v^4 L_3/L_2 .
$$
这给出 (1) 及对应的直线变换。正交化对角元介于 $1/\|A\|$ 和 $\|A^{-1}\|$ 之间，故正逆系数均有要求的界。

舍去 $|P_3|\le v^2$ 或 $|L_2|\le v^2$ 的标号，再舍去各自 $\lambda$ 边缘质量小于 $m^{-3-d/4}$ 的标号。共损失 $o(1)$ 的 $\lambda$ 质量，因而剩余旗仍有 $1-o(1)$ 的 $\lambda_0$ 质量，即至少 $m^{4-o(1)}$ 条。坐标和参数模均至多一。残差乘 $\gamma$，同一行的横距和同一束的斜率差分别乘 $\alpha,\gamma/\alpha$。两种细间距仍至少 $B^{-O(1)}$。

在点坐标平面，任意宽 $v^9$ 的直带落在上节的一个射影带内。将直带写成 $|aX+bY+c|\le v^9$，$a^2+b^2=1$。齐次化后的法向模至少 $v^4$，归一后厚度至多 $v^5$。线参数平面也一样。由最低标号质量，每带内标号数至多 $m^{3-3d/4}$。

## 4　从直带到细间距

记 $\epsilon=d/16$。按宽 $v^9$ 将横轴分格。在每行标出本行有至少 $m^{1-\epsilon}/3$ 项的格中该行的全部旗。第 $j$ 格有 $n_j$ 个点，有 $l_j$ 行标出此格。则
$$
  \sum n_j\le m^{3+o(1)},\quad
  \max n_j\le m^{3-3d/4},\quad \sum l_j\le m^{3+\epsilon+o(1)} .
$$
由初始关联界，混合项去掉 $m^{o(1)}$ 后合计至多
$$
        \sum(n_jl_j)^{2/3}\le(\sum n_j^2)^{1/3}(\sum l_j)^{2/3}
                           \le m^{4-d/4+2\epsilon/3+o(1)} .
$$
线性项更小。斜率同理。删除全部标记后，两种长度 $v^9$ 的闭窗口内各至多 $m^{1-\epsilon}$ 项。

应用 [1712 定理 1](1712_extreme_pairs_in_cells_with_large_local_incidence_multiplicities.md#main)，取 $\kappa=1/4$，粗窗口 $v^9$，细间距取足够小的 $B^{-C_1}$。该篇半径 $r=(v^9/m^{100})^{K_1}$ 为 $v$ 的有界次幂，故 $B^{O(1)}\tau\le B^{-C_1}r$。删除大邻域旗，有共同邻居数条件时再删近距对，取 $w\le r^2$ 即得结论。最后反复删除两侧低于总旗数除以原总标号数两倍的顶点，至多再损失一半。$\square$

<a id="english"></a>

# Fourth-power logarithmic precision in balanced incidence tables

Consider a simple bipartite graph of labeled points $(x,y)$ and lines $(s,q)$, with $m^{3+o(1)}$ labels on each side, maximum degree at most $m^{1+o(1)}$ and $m^{4+o(1)}$ edges. Each rectangle on $U,V$ labels has at most $m^{o(1)}((UV)^{2/3}+U+V)$ edges. Let $v=\exp(-(\log m)^4)$, $B\ge1/v$, with natural logarithms. All parameters are bounded by $B$ in modulus. The edge residual $|y-sx-q|$ is at most $\tau=B^{-\omega(1)}$. Abscissas in each row and slopes in each pencil have gaps at least $1/B$.

**Theorem.** For absolute $C,\delta>0$ one can retain $m^{4-o(1)}$ edges and make one affine change
$$
             X=\alpha x+\beta,\quad Y=\gamma y+\zeta x+\eta,
                                 \qquad\alpha,\gamma>0,
$$
with coefficients in both directions bounded by $B^C$. The new point coordinates and line parameters are bounded by one in modulus, with residual at most $B^C\tau$. On each active side every sup-norm ball of radius $w=v^C$ contains fewer than $m^{1/4}$ labels, and every Euclidean strip of width $w$ at most $m^{3-\delta}$. If same-side codegrees are at most $m^{o(1)}$, the new gaps within rows and pencils can both be taken greater than $w$. All active degrees can be $m^{1+o(1)}$.

**Proof.** Use the full law $\lambda$ and normalized restriction $\lambda_0$ from [1551, Section 2](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md#english), with $s\downarrow3/2$ sufficiently slowly. Their total variation distance tends to zero. The law $\lambda_0$ has edge and vertex masses at most $m^{-4+o(1)},m^{-3+o(1)}$ and the constant-one bilinear $3/2$ bound with uniform $o(1)$ error on bounded tests. On its own marginals $\mu,\nu$, the full law satisfies $\lambda(U,V)\le K(\mu(U)\nu(V))^{1/s}$ if both masses exceed $m^{-\theta}$, for absolute $\theta>0,K$ by equation (6) there. Thus $\lambda$ satisfies [1717, equation (1)](1717_four_changes_of_side_and_a_fourth_root_bound_on_projective_ball_mass.md#english) with $e=m^{-\theta}$, using $1/s>333333/500000$ eventually and the marginal bound on smaller sets.

Balance $\lambda_0$ by [1412, Lemma 2](1412_critical_weights_and_conditioned_balancing_for_inexact_incidence_tables.md#chart) with initial window $1/(2B)$. The point matrix $A$ and its inverse have norms $B^{O(1)}$. For the new unit representatives $P,L$ the residual is still $B^{-\omega(1)}$. By [1414, Sections 2 and 3](1414_balanced_approximate_incidence_tables_have_uniform_limits_and_separated_realizations.md#atoms) both marginals converge weakly to rotation-invariant probability. Those arguments only require the properties of $\lambda_0$ just listed. By total variation this weak limit holds for $\lambda$ as well. A sufficiently small fixed radius satisfies the starting condition of 1717, by covering the centers with a finite net.

Applying 1717 to $\lambda$ gives $M(v)\le m^{-\delta_0}$ for an absolute $\delta_0>0$, which we decrease to at most $\theta/2$. Every strip $|h^\top P|\le v^2$ or $|h^\top L|\le v^2$ with $h$ unit then has marginal mass at most $m^{-d}$ for an absolute $0<d<1/10$. Indeed use the sector argument in 1717 around $h$, excluding the opposite ball of radius $v$. Sectors of angular width between $v/10$ and $v/5$ have diameter less than $v$. Each outside label meets at most a constant number. Merge the sectors with threshold $h_*=2m^{-\delta_0}$. The bound for their total mass is
$$
                2m^{-\delta_0}+C_K h_*^{(2p-1)/p}+4m^{-\theta}/h_*.
$$

Orthonormalize rows three, one and two of $A^{-1}$ in that order and use the resulting axes as axes three, one and two, with positive diagonal. In these coordinates the original $x,y$ are a triangular affine function of $P_1/P_3,P_2/P_3$ with positive diagonal. Take
$$
 X=v^2 P_1/P_3,\qquad Y=v^4 P_2/P_3,\qquad
 S=-v^2 L_1/L_2,\qquad Q=-v^4 L_3/L_2 .
$$
The diagonal entries from orthogonalization lie between $1/\|A\|$ and $\|A^{-1}\|$. This proves the coefficient bounds.

Remove labels with $|P_3|\le v^2$ or $|L_2|\le v^2$ and those of marginal mass below $m^{-3-d/4}$ under $\lambda$. The losses are $o(1)$ for both laws, leaving $m^{4-o(1)}$ edges by the edge cap for $\lambda_0$. The new parameters are bounded by one. The residual scales by $\gamma$, the abscissa and slope gaps by $\alpha,\gamma/\alpha$, respectively. Both gaps remain at least $B^{-O(1)}$. Every strip $|aX+bY+c|\le v^9$ with $a^2+b^2=1$ pulls back to a projective strip of thickness at most $v^5$, since its homogeneous normal has length at least $v^4$. The same holds on the line side. By the marginal cutoff these strips contain at most $m^{3-3d/4}$ remaining labels.

With $\epsilon=d/16$, partition the abscissa axis into cells of width $v^9$. In each row mark all edges in each cell containing at least $m^{1-\epsilon}/3$ of its entries. For a cell let $n_j$ count points and $l_j$ count marking rows. We have $\sum n_j\le m^{3+o(1)}$, $\max n_j\le m^{3-3d/4}$ and $\sum l_j\le m^{3+\epsilon+o(1)}$. The mixed term in the incidence bound is controlled by
$$
       \sum(n_jl_j)^{2/3}\le(\sum n_j^2)^{1/3}(\sum l_j)^{2/3}
                          \le m^{4-d/4+2\epsilon/3+o(1)} .
$$
The linear terms are smaller. Repeat on slopes. After removing the marked edges the two local multiplicities at width $v^9$ are at most $m^{1-\epsilon}$.

Apply [1712, Theorem 1](1712_extreme_pairs_in_cells_with_large_local_incidence_multiplicities.md#main) with $\kappa=1/4$, coarse window $v^9$ and fine gap $B^{-C_1}$ for a sufficiently large absolute $C_1$. Its radius $r=(v^9/m^{100})^{K_1}$ is a bounded power of $v$, so $B^{O(1)}\tau\le B^{-C_1}r$. Remove edges incident to large neighborhoods and, under the codegree condition, the close pairs. Take $w\le r^2$. Iteratively discarding vertices of degree below half the ratio of remaining edge count at this stage to initial vertex count costs at most half the edges. $\square$
