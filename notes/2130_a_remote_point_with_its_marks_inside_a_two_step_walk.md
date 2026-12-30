# 2130　两步路上，知道另一端落在哪个小格，仍不能约束这头的全部标记

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) · [2052](2052_fresh_parameters_on_each_ordered_piece_of_a_critical_table.md) · [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md) · [有限核验](../experiments/handbook_20261223/overlapping_covectors_and_halving_on_a_path.py)

<a id="main"></a>

假设平面弱网上极限主幂为 $3/2$。早图用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md)，短预算和满幂用 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1)。给每个可用点 $p$ 固定有界向量 $U_p$，维数任意固定，要求 $(P,U_p)$ 按点避开短方程，$P=(x_p,y_p)$。把 $q$ 依真实坐标分入边长 $\asymp B/m$ 的正方格 $A$，$B=m^a$，$0<a\le1$ 固定。

**结论。** 在两步路 $p,i,q$ 上，按 $m^5$ 计，可以给每个 $A$ 任意固定维参数。代入本格参数后，
$$
                Y_{ip}=(s_i,b_i,x_p,U_p)
$$
仍避开短方程。等价地，可检验 $(P,U_p,s_i)$。对每一固定预算和合格门槛，甚至可以每格给 $m^\sigma$ 组固定维参数，$\sigma>0$ 足够小，每条路另选一组。

<a id="s1"></a>

## 1　给定格后仍有许多可能的起点

先检验 $(P,U_p)$。对每个 $A$，由假设，坏点至多 $m^{3-\nu}$，$\nu>0$ 对参数一致。取 $0<\epsilon<\nu$，丢掉 $|x_p-x_q|<m^{-\epsilon}$ 的路，按同行横距至多损失 $O(m^{5-\epsilon+o(1)})$ 条。

固定 $p,A$，取格中心 $(x_0,y_0)$。有
$$
           |y_0-y_p-s_i(x_0-x_p)|\lesssim B/m .
$$
若 $|x_0-x_p|\ge m^{-\epsilon}/2$，斜率范围长度 $O(Bm^\epsilon/m)$。否则只要还有路，必有 $B/m\gtrsim m^{-\epsilon}$，用全部有界斜率也满足同一上界。由同点斜率间距，只有 $O(Bm^\epsilon)$ 种 $i$，每种在 $A$ 内至多 $O(B)$ 个 $q$。故坏路至多
$$
                 O((m/B)^2m^{3-\nu}B^2m^\epsilon).
$$

<a id="s2"></a>

## 2　斜率不能由起点和格参数读出

把待检验的归一化多项式按 $s_i$ 展开。由第 1 节可排除所有系数在 $(P,U_p)$ 处均小于一层较宽合格门槛的情形。若仍有满幂小值，按 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 在满幂路上可由 $(P,U_p)$ 和 $A$ 的参数短读 $s_i$ 至可忽略误差。

逐点按斜率切成宽 $B/m$ 的段，段总数至多 $m^{4+o(1)}/B$。一个点的一段所见的 $q$ 都在一条固定长、宽 $O(B/m)$ 的带内，故只见 $O(m/B)$ 个格。逐段选成功路最多的一个格。这个格对一面 $(p,i)$ 至多给 $O(B)$ 条路。于是至少
$$
                 m^{5-o(1)}\big/\big(O(m/B)O(B)\big)
                         =m^{4-o(1)}
$$
面旗可以逐段用固定一组参数读斜率，把 $U_p$ 也并入。与 [2052](2052_fresh_parameters_on_each_ordered_piece_of_a_critical_table.md#main) 取 $\lambda=a/2$ 矛盾。

两种坐标写法由 $b_i=y_p-s_i x_p+O(\tau)$ 及其逆互换，代参后多项式系数的双向代价至多 $\exp(D^{O(1)})$。若有多组参数，按组号分别用单组上界，取 $\sigma$ 小于其幂节省即可。$\square$

<a id="s3"></a>

## 3　步子更长时的一种用法

在 $p$ 这头可以再带一份记录，每点至多 $m^{b+o(1)}$ 份，标记按记录给，假设 $(P,U)$ 按 $m^{3+b}$ 避开短方程。结论按 $m^{5+b}$ 成立。第 1 节按记录计坏点。第 2 节逐点选命中路最多的一份记录，只损失因子 $m^{b+o(1)}$，随后照旧。对偶也成立。这里给每个格的参数不需要与格内标号独立。
