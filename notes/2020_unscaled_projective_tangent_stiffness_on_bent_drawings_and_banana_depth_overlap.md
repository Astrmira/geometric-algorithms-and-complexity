# 2020　双侧仿射残差的低奇异空间与凹链深度积分

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [矩形条件](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md#main) · [单点传播](2018_unscaled_one_point_spectral_gap_and_all_prime_ultrametric_shells.md#main) · [深度](1821_the_total_depth_of_rows_through_a_prescribed_site.md#main) · [有限核验](../experiments/handbook_20261223/bent_stiffness_banana_depth_and_schedule_uniqueness.py) · [English proof](#english)

<a id="main"></a>

## 1　双侧交替传播

在一个二部关联图上，点、行各有 $m^{3+o(1)}$ 个，所有度数均为 $m^{1+o(1)}$，任意 $u$ 个点与 $v$ 条行之间有至多
$$
                 m^{o(1)}((uv)^{2/3}+u+v)                          \tag{1}
$$
条旗。这里明确使用 [1551](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md#main) 的矩形条件。所有坐标 $x_p,y_p,s_i,b_i$ 一致有界，同行横坐标及同点斜率各自至少 $1/m$ 分离。令 $r_{pi}=y_p-s_i x_p-b_i$。在线性映射
$$
     d y_p-s_i d x_p-x_p d s_i-d b_i
$$
中将每个点块和行块分别右乘其局部 Gram 矩阵的逆平方根，所得算子记作 $D$。

**命题。** 两侧逐旗杠杆都至多 $m^{-1+o(1)}$。$D$ 在 $m^{-20}$ 以下（含端点）的右奇异子空间维数至多 $m^{o(1)}$。该界容许维数增长，并未给出第九个奇异值的下界。

**证明。** 在任一顶点度数 $d$ 的有序邻域内取仿射值，记最大绝对值 $H$。去掉绝对值小于 $c(d/m)H$ 的一段后，至少还剩一半项，其中 $c>0$ 只依赖坐标界。确实，若斜率小到总振荡不足 $H/2$，则所有项都够大。否则斜率绝对值至少是 $H$ 的固定倍数，坏区间长至多 $O(cd/m)$，由间距得断言。这给出最大平方除以平方和至多 $m^{-1+o(1)}$，正是杠杆界。并不要求两侧外三分之一都有很多点。

对该子空间单位向量，将两侧项记作逐旗仿射值，和在每旗至多 $m^{-20}$，两项的平方和合计一。两侧最大绝对值 $H_0\ge m^{-2-o(1)}$。设 $u$ 个同侧顶点的局部最大值至少 $H$。由上段，有 $\ge u m^{1-o(1)}$ 条旗迫使对侧顶点的局部最大值至少 $m^{-o(1)}H$，对任意固定次数迭代残差均可吸收。设对侧这些顶点有 $v$ 个。由 (1)，
$$
 v\ \ge\ m^{-o(1)}\min\{um,m^{3/2}u^{1/2}\}.
$$
从 $u=1$ 开始，规模指数按 $a\mapsto\min(a+1,(3+a)/2)$ 上升至任意接近三。再应用一次局部下界，得 $H_0\le m^{-2+o(1)}$。故在该子空间上每个逐旗单侧泛函的范数平方至多 $m^{-4+o(1)}$。两侧各局部映射都是等距，求和即得维数界。$\square$

按 $(d x,d y,d s,d b)$ 顺序，八个标准射影变化在归一化以前给出下表。这里只写各旗对应坐标，向量回到归一化变量时须乘各自 Gram 平方根。

| 变化 | 逐旗残差 |
|---|---|
| $(1,0,0,-s),(0,1,0,1),(0,x,1,0),(x,0,-s,0)$ | $0$ |
| $(0,y,s,b)$ | $r$ |
| $(y,0,-s^2,-sb)$ | $-sr$ |
| $(x^2,xy,b,0)$ | $xr$ |
| $(xy,y^2,sb,b^2)$ | $(y+b)r$ |

逐项代入可验。残差公式本身也不保证八个向量线性无关或条件数有界。

<a id="depth"></a>

## 2　按弦长加权可只损失两次行长因子

记 $d_T(z)$ 为包含 $z$ 的闭半平面中最少的 $T$ 点数，$n=|T|$。含 $z$ 的闭三角形数满足
$$
 N_T(z)\le {n\choose3}-{n-d_T(z)\choose3}\le n^2 d_T(z)/2 .
$$
取达到最小值的闭半平面，其开补集中的三元组全部不含 $z$。这也适用于 $z$ 是顶点或落在边界的情形。

对有限非空严格凹链族 $T_i$，长度 $n_i\ge16$，相邻横距至少 $1/m$，令 $E=\bigcup_i\operatorname{conv}(T_i)$。在每行取序号 $k=\lfloor n_i/4\rfloor,\ l=n_i+1-k$ 的两点，以 $H_i$ 表示这段折线高于该弦的最大竖距。写 $L_{abc}$ 为中点 $b$ 高于端点 $a,c$ 连线的竖距。则
$$
 |E|\sup_z\sum_i d_{T_i}(z)
 \ \ge\ \sum_i n_i^{-2}\sum_{a<b<c}(x_c-x_a)L_{abc}
 \ \ge\ c_0\sum_i n_i^2H_i/m .                                 \tag{2}
$$
特别在 $n_i\ge m/A$ 时，末项至少为 $c_0 m A^{-2}\sum_i H_i$。

**证明。** 逐点三角形界积分后，每个三角形贡献面积，即第一项和式内乘积的一半。对第二个界，取 $a\le k,\ c\ge l$，及 $3n_i/8\le b\le5n_i/8$。由凹性，外弦在内区间不高于内弦。将内弦上的最高偏差点分别连到内区间两端得
$$
 (x_c-x_a)L_{abc}\ge H_i\min(x_b-x_k,x_l-x_b)\ge c_1 H_i n_i/m .
$$
这样的三元组有 $\Omega(n_i^3)$ 个，求和即得。无需纵向残差或行序假设。$\square$

---

<a id="english"></a>

# Low singular spaces for two affine blocks and integrated depth of concave chains

Assume both vertex classes have size $m^{3+o(1)}$, all degrees $m^{1+o(1)}$, and the rectangle bound (1) for every pair of subsets of sizes $u,v$. Suppose all coordinates are bounded, with abscissae within rows and slopes within stars separated by at least $1/m$. Whiten the point and row blocks of the displayed linearization separately by their local inverse Gram square roots. Then the individual leverages are at most $m^{-1+o(1)}$ and the right singular space at threshold $m^{-20}$ has dimension $m^{o(1)}$.

For affine values on a neighborhood of size $d$, with maximum absolute value $H$, at least half have size $\ge c(d/m)H$. Indeed if total oscillation is below $H/2$ this is immediate. Otherwise the slope is at least a constant times $H$ in modulus and the bad interval has length $O(cd/m)$. Separation proves the assertion for sufficiently small $c$. This proves the leverage estimate. For a unit vector in the stated subspace, the two flag arrays together have squared norm one by local isometry. Their sum has every entry at most $m^{-20}$ in modulus. The largest individual value $H_0$ is at least $m^{-2-o(1)}$. From $u$ vertices on one side with local maximum at least $H$, at least $um^{1-o(1)}$ flags lead to vertices with local maximum at least $m^{-o(1)}H$ on the other side. The residual is negligible through any fixed number of steps starting at $H_0$. By (1) this reaches at least $m^{-o(1)}\min(um,m^{3/2}\sqrt u)$ vertices. Starting at one, the size exponent approaches three. Applying the local estimate again gives $H_0\le m^{-2+o(1)}$. Summing squared norms of single-side flag functionals on the subspace gives its dimension and proves the claim.

The table above lists eight projective variations in the order $(d x,d y,d s,d b)$ and their unnormalized residuals, obtained by substitution with $r=y-sx-b$. To express the inputs in the whitened variables, multiply by the local Gram square roots. Neither independence of the eight inputs nor a ninth singular value bound follows.

For a set of $n$ points, the open complement of a minimizing closed half-plane contains $n-d_T(z)$ points. No triple there contains $z$, proving the displayed triangle estimate, including boundary cases. Integrate over the union $E$ of the convex hulls of the strictly concave chains. The area of triangle $abc$ is $(x_c-x_a)L_{abc}/2$. This gives the first inequality of (2). For each chain with $n\ge16$ choose $k=\lfloor n/4\rfloor$, $l=n+1-k$. Write $H$ for the maximum height of the chain above the chord from $k$ to $l$ on this interval. Take $a\le k,c\ge l$ and $3n/8\le b\le5n/8$. The outer chord lies below the inner chord there. Interpolating from a maximum of the height to the inner endpoints yields $(x_c-x_a)L_{abc}\ge H\min(x_b-x_k,x_l-x_b)\gtrsim Hn/m$ using the spacing $1/m$. There are $\Omega(n^3)$ such triples. Summing proves (2), and $n_i\ge m/A$ yields the factor $m/A^2$.
