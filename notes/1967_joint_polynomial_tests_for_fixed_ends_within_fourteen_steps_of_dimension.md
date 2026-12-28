# 1967　任意指定起止标号时，多项式权的联合检验只需维数再加十四步

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [旧的分段](1947_joint_polynomial_tests_for_all_readings_of_a_long_closed_walk.md#main) · [读数检验](1961_recovering_all_free_coordinates_of_long_walks_with_fixed_ends.md#main) · [开链导数](1966_maximum_differential_rank_on_open_chains_and_a_six_step_margin.md#main) · [有限核验](../experiments/handbook_20261223/open_chain_ranks_dual_boundaries_and_variable_weights.py) · [English proof](#english)

<a id="main"></a>

## 1　固定端点不留例外

假设一般平面弱网主幂为 $3/2$。在 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图上取固定 $d\ge2$ 和基 $\mathcal B_d$，$r=r_d$。对长 $l$ 的游走记 $V_d$ 为这 $r$ 个基权从点到行正计、反向负计的交错和向量。允许回退和重复。

**定理。** 固定非负整数 $b_0$，固定
$$
                           l\ge2\lfloor r/2\rfloor+14 .
$$
存在 $C,\sigma>0$，使当 $m$ 充分大且
$$
       2\le D\le m^\sigma,\quad H\ge1,\quad B=D^C(H+\log(2m))\le L
$$
时，任意指定起止标号，各对独立给至多 $m^\sigma$ 组实参数，每组至多 $b_0$ 个数。每条游走可以单独选择一组和一个总次数至多 $D$、系数绝对值和至多 $e^H$ 的整式。代入后
$$
             P\ne0,\qquad |P(V_d)|\le e^{-B}\|P\|_\infty             \tag{1}
$$
的该对端点间游走至多 $m^{l-3-\sigma}$ 条。包括起止相同，也包括相容的奇数长度。对于 $r=1$ 仍用 [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#main) 的七步界。三次权的五项在本定理中只需十八步，[1947](1947_joint_polynomial_tests_for_all_readings_of_a_long_closed_walk.md#main) 的分段论证用三十五步。闭路在全图计数时用 [1960](1960_shortest_even_lengths_for_joint_polynomial_weights_through_degree_twelve.md#main) 和 [1966](1966_maximum_differential_rank_on_open_chains_and_a_six_step_margin.md#main)，那里有更短的门槛。

<a id="middle"></a>

## 2　先证明中间一段有一致的开像

记 $n=\lfloor r/2\rfloor+4$，中间一段长 $l_0=2n$，两端先取点 $A,B_0$。用 [1961](1961_recovering_all_free_coordinates_of_long_walks_with_fixed_ends.md#main) 的 $l_0-2$ 项 $Z$ 重建这一段，七步处按 [1959 第 3 节](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#coordinates) 选 $u=x_1,v=s_6$。以 $\Phi_{A,B_0}(Z)$ 记重建后的交错和。这是次数有固定界的有理映射。

固定任意实平面点 $A,B_0$，允许重合。先把中间的 $n-1$ 个点任意变动，相邻点连线。只对其中第 $2$ 至 $n-2$ 个求导，导数块就是 [1966](1966_maximum_differential_rank_on_open_chains_and_a_six_step_margin.md#main) 的开链，内部点共 $n-3=\lfloor r/2\rfloor+1$ 个。两端的外加边不涉及这些点。因此一般位置就有满行秩。可以同时要求相邻横坐标不同且相邻斜率不同，因这些要求对内部点均是非空开稠密条件。取相应的 $Z$ 再按原图重建，精确回到所取链。由链式法则，$\Phi_{A,B_0}$ 在某个无零分母处满行秩。

当两端为行时，用 [1966 第 2 节](1966_maximum_differential_rank_on_open_chains_and_a_six_step_margin.md#increment) 的对偶权及对偶图。对偶端点变为点，权空间模点函数与行函数仍独立，开链论证完全相同。实际近似旗换图只引起 $O_{d,l}(\tau)$ 的误差。1961 在对偶图同样适用，因两侧的有根检验、星间距与三步重数假设对称。

**为何能一致控制消元后的系数。** 设两端在固定闭盒中。上述每对端点都可以在一个有界开盒内取到满秩点，公共分母 $Q$ 在该点不为零。固定一个非零子式，把其余变量固定。由含参数的逆函数定理，端点稍变时仍可取一个固定半径的像球，原像在有界盒内且 $|Q|$ 有正下界。取有限子覆盖，得到对全部端点一致的盒界、像球半径、球心上界和分母下界。这也允许给像加任意有界常向量 $c$。

对任一代参后的非零多项式 $P$，次数至多 $D$，在该像球内逐坐标插值，即得
$$
       \big\| Q^D P(\Phi_{A,B_0}+c)\big\|_\infty
                  \ge \exp(-D^{O_{d,l}(1)})\|P\|_\infty .          \tag{2}
$$
确实，球内某点的多项式值模至少为右端量级，回到原像乘 $Q^D$ 后用有界盒上的系数上界反推即可。此处端点是任意实参数，不能直接对代参后的系数变换矩阵使用整数行列式下界。

<a id="remove"></a>

## 3　用两端各至少三步去掉例外标号

沿反例子列取 $C\to\infty,\sigma\downarrow0$。先取任意一对中段端点，给定一个有界 $c$。由 1961 的第一项在两侧排除合计至多 $m^{3-\delta}$ 个中段端点后，对每个合格端点对，满足 (1) 的中段（将向量改为中段读数加 $c$）至多 $m^{l_0-3-\delta}$ 条，$\delta>0$ 固定。具体地，把端点坐标和 $c$ 放进公共组，清分母后仍为短预算。重建所需的零分母情况用 1961 中的两个一次式计，余下分母由间距至少为 $1/m$，重建误差 $m^{O_l(1)}\tau$。由 (2) 归一后精度仍合格，降低一次门槛即可。排除集不依赖 $c$ 及公共参数。

令 $l=t+l_0+w$，其中 $t=3,w\ge3$。固定原始两端。前后缀的中段端点同侧。各前后缀固定后，其交错和之和就是一个有界平移 $c$。从任一原始端点出发走 $t$ 步，抵达例外集的路数按 [1942 式 (3)](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#split) 及 Cauchy 至多
$$
                  (m^{3-\delta}m^{2t-3+o(1)})^{1/2}
                     =m^{t-\delta/2+o(1)} .
$$
倒走 $w$ 步同理。遇到例外集时中段任取也至多 $m^{l_0-3+o(1)}$ 条。其余前后缀共至多 $m^{t+w+o(1)}$ 对，各有中段幂次节省。总数严格低于 $l-3$ 的主幂，与反例矛盾。$\square$

---

<a id="english"></a>

# Joint polynomial tests for arbitrary fixed endpoints within fourteen steps of the dimension

Assume exponent $3/2$ for general planar weak nets. Use the fixed graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english), fixed $d\ge2$, the basis $\mathcal B_d$ and $r=r_d$. Write $V_d$ for the vector of alternating sums with point-to-row orientation positive. Repeats and backtracking are allowed.

**Theorem.** Fix $b_0\ge0$ and $l\ge2\lfloor r/2\rfloor+14$. There exist $C,\sigma>0$ such that for sufficiently large $m$ and $2\le D\le m^\sigma,H\ge1,B=D^C(H+\log(2m))\le L$, for every pair of prescribed endpoints at most $m^{l-3-\sigma}$ walks joining them satisfy $P\ne0,\ |P(V_d)|\le e^{-B}\|P\|_\infty$. Each pair may have its own list of at most $m^\sigma$ groups of at most $b_0$ reals. Choose a group and integer polynomial of total degree at most $D$ and coefficient sum at most $e^H$ per walk. Test after substitution. This includes equal ends and compatible odd lengths. For $r=1$ retain the seven-step result of [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#english). The five cubic readings now require eighteen steps in place of thirty-five in [1947](1947_joint_polynomial_tests_for_all_readings_of_a_long_closed_walk.md#english). For counts over all closed walks the shorter bounds of [1960](1960_shortest_even_lengths_for_joint_polynomial_weights_through_degree_twelve.md#english) and [1966](1966_maximum_differential_rank_on_open_chains_and_a_six_step_margin.md#english) apply.

**Uniform open image.** Put $n=\lfloor r/2\rfloor+4$ and $l_0=2n$. First take point endpoints $A,B_0$ for this middle segment. Reconstruct from the $l_0-2$ entries $Z$ in [1961](1961_recovering_all_free_coordinates_of_long_walks_with_fixed_ends.md#english), using $u=x_1,v=s_6$ on the final seven steps. Let $\Phi_{A,B_0}(Z)$ be the reconstructed sums.

Fix any two real endpoint positions, even coincident. Allow the $n-1$ interior points to vary and join consecutive points. Differentiating in just interior points numbered $2$ through $n-2$ gives the open chain of 1966 with $n-3=\lfloor r/2\rfloor+1$ internal points. The extra end edges miss these variables. Generic rank is full. Consecutive abscissae and slopes can simultaneously be required distinct by open density. Reading the resulting $Z$ and reconstructing returns the original chain. Thus by the chain rule $\Phi_{A,B_0}$ has full row rank somewhere off its poles. For row endpoints use the dual weights and graph of 1966. The quotient dimension is unchanged, switching charts costs $O_{d,l}(\tau)$ on actual flags, and 1961 applies symmetrically by the two rooted tests, separations and three-step bounds.

Take the endpoints in a fixed closed box. For each pair fix a nonsingular minor at such an input and hold the remaining variables constant. The inverse function theorem with parameters gives a ball of fixed radius in the image for nearby pairs, with bounded preimages and the common denominator $Q$ bounded away from zero. A finite subcover gives uniform bounds for the preimages, image centers, radii and denominators. Bounded translations $c$ are allowed. Interpolating $P$ in the image ball, pulling a point of large value back and using the coefficient bound on the preimage box gives
$$
           \|Q^D P(\Phi_{A,B_0}+c)\|_\infty
                    \ge\exp(-D^{O_{d,l}(1)})\|P\|_\infty .
$$
An integer determinant lower bound would not directly apply after specializing arbitrary real endpoints.

**Removing excluded endpoints.** Along counterexamples $C\to\infty,\sigma\downarrow0$, apply part 1 of 1961 to this middle segment. Exclude at most $m^{3-\delta}$ intermediate endpoints, giving at most $m^{l_0-3-\delta}$ successful middle segments per remaining pair for any fixed bounded translation, for fixed $\delta>0$. Append the endpoint data and translation to each group. Clearing denominators preserves short budgets. The two linear zero-denominator tests are covered by 1961. Otherwise separation gives denominators of modulus at least $1/m$ and reconstruction error $m^{O_l(1)}\tau$, so the displayed estimate permits a relaxed admissible threshold. The exclusions are independent of translations and parameter lists.

Write $l=t+l_0+w$ with $t=3,w\ge3$. Fix the original endpoints. The two middle endpoints are on the same side. For each prefix and suffix the sum of their readings is a bounded translation. From the original start, by [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#english) and Cauchy, at most $(m^{3-\delta}m^{2t-3+o(1)})^{1/2}=m^{t-\delta/2+o(1)}$ prefixes reach excluded labels, and similarly for reverse suffixes. In these cases the middle has at most $m^{l_0-3+o(1)}$ unrestricted choices. For all remaining prefix-suffix pairs, at most $m^{t+w+o(1)}$ in number, the middle saves a fixed power. This contradicts full exponent $l-3$. $\square$
