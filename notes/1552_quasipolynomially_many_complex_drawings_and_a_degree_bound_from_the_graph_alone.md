# 1552　近极值点线图只有准多项式多份复实现，坐标域次数也受同一界控制

2026-12-25 UTC · 手册第 2 问 · [谱的计数](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md#main) · [复数比较](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#main) · [早先的实实现数](1308_subpower_logarithmic_counts_of_real_projective_realizations_and_approximate_models.md) · [平面临界表](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#english) · [English proof](#english)

<a id="main"></a>
## 1　同一张带标号图上的所有复实现

二部图两侧各有 $m^{3+o(1)}$ 个顶点，边数 $m^{4+o(1)}$，最大度至多 $m^{1+o(1)}$，任意 $u$ 行 $v$ 列内边数至多 $m^{o(1)}((uv)^{2/3}+u+v)$。特别可取实平面点线近极值构型，先按 [高次数修剪](1307_a_common_critical_subgraph_for_all_projective_realizations.md) 去掉极高次顶点。

**定理 1。** 只按图选一个诱导子图，保留两侧和边数的幂次。其两侧各自单射的复射影点线实现，按整体射影变换取等价类，至多有
$$
                          \exp\big((\log m)^{2+o(1)}\big)            \tag{1}
$$
份。保持标号，允许额外关联。每一份实现用四个标号点归一化射影标架后，其全体坐标生成的数域次数至多为同一个上界。不同实现的域可以不同。

**定理 2。** 更一般地，在 [带误差的坐标条件](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#main) 下，对共同参数 $B,\omega,g,\tau$ 的全部复实现，可从中选出至多 (1) 份。每份实现都能经一次矩阵和逆矩阵范数至多 $B^{C_0}$ 的共同变换，与一份入选实现在每个标号上相差至多 $B^{C_0 L}\tau$。这里 $L=1+\log\log(4m)$。

## 2　如何从图读出这些实现

先按 [临界子图](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main) 取图，再用 [定理 1](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md#main) 的两份边概率。平衡复坐标以后，把每个点、每条线写为秩一 Hermite 投影。减去 $I/3$，再把线端取负。这些矩阵分量在由图确定的算子下是特征值 $1/2$ 的近似特征向量。谱计数说明它们都在同一个 $(\log m)^{2+o(1)}$ 维实空间的 $o(1)$ 邻域内。

比较定理给出与 $m$ 无关的常数距离门槛。于是对该空间中的一个定半径球作定精度覆盖就得到 (1)。要计算数域次数，在同一张图上把每个域嵌入对应的复实现同时放入计数即可。先用四点确定标架，再用所有复数域自同构可知每个坐标都代数。

**用于平面弱网时的边界。** 这个结论适用于带误差的早期图。覆盖所用的中心可以是近似实现。只有精确实现才在此得到数域次数控制。本篇没有把任意近似实现改成精确实现，也没有给出所需的多项式高度界。因此还不能从 (1) 排除平面 $3/2$ 次幂的反设。

<a id="english"></a>
# Quasipolynomially many complex drawings of a near-extremal incidence graph

**Abstract.** For balanced incidence graphs with subpower losses we count labelled projective drawings over the complex numbers. After selecting a common induced subgraph, the logarithm of their number is at most $(\log m)^{2+o(1)}$, where $m$ is the degree scale. The same bound holds for the logarithm of the field degree of each normalized drawing. For drawings with errors we obtain a cover at the propagated error scale. The centers need not be exact.

## 1. Statements

Let the two classes of a bipartite graph have $m^{3+o(1)}$ vertices each. Assume there are $m^{4+o(1)}$ edges, maximum degree at most $m^{1+o(1)}$, and at most
$$
                   m^{o(1)}((uv)^{2/3}+u+v)
$$
edges between any $u$ and $v$ vertices on the respective sides. For prescribed real point-line incidences at this scale, the rectangle estimate is the Szemerédi–Trotter bound. One can [trim large degrees first](1307_a_common_critical_subgraph_for_all_projective_realizations.md).

**Theorem 1.** There is an induced subgraph chosen by the graph alone, retaining the exponents of both side sizes and of the edge count, with at most
$$
                          \exp((\log m)^{2+o(1)})                    \tag{1}
$$
labelled complex projective point-line realizations up to projectivity. Each side is injective, and extra incidences are allowed. In each realization, after normalizing a projective frame of labelled points, all the coordinates together generate a number field of degree at most (1).

This concerns the field of one drawing. A single field containing the coordinates of all drawings is not asserted. The [earlier real counting bound](1308_subpower_logarithmic_counts_of_real_projective_realizations_and_approximate_models.md) was $\exp(m^{o(1)})$. At fixed positive incidence density much stronger arithmetic information is available for real drawings, including the [common field theorem](1323_cross_ratios_and_common_fields_in_extremal_point_line_arrangements.md#english).

**Theorem 2.** On the same subgraph consider complex affine point and line coordinates $(x,z),(s,q)$ of moduli at most $B$, with $|z-sx-q|\le\tau$ on edges. In any complex disk of radius $\omega\in(0,1]$, the number of neighbor abscissae at a line or neighbor slopes at a point is at most $g=m^{o(1)}$. Use common parameters
$$
     B\ge2(N+J)/\omega,\qquad L=1+\log\log(4m),\qquad
            \tau\le B^{-L h_m},\qquad h_m\to\infty,
$$
where $N,J$ are the two new side sizes. Every family of such drawings has a subfamily of size at most (1) such that each drawing can be sent to a member to error at most $B^{C_0 L}\tau$ at every label by one projectivity with matrix and inverse norms at most $B^{C_0}$. Here $C_0$ is absolute. Distance is the sine of the angle between complex directions, using Hermitian normals on the line side.

## 2. A common spectral subspace

Use the [critical graph selection](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main). On the resulting induced graph, vertex fractions $a,b$ carry at most $(ab)^{11/20}$ of the edges. It still satisfies the graph hypotheses. Take the two edge probabilities $\lambda,\lambda_0$ of the [spectral dimension theorem](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md#main). Balance every drawing using $\lambda_0$ and the [complex comparison theorem](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#main). Write $X,Y$ for the Hermitian rank-one projections of the point and the line normal. Put
$$
                    F=X-I/3,\qquad G=I/3-Y .
$$
By the conditional mean identities,
$$
          \|\mathbb E_{\lambda_0}[G\mid\text{point}]-F/2\|_2+
          \|\mathbb E_{\lambda_0}[F\mid\text{line}]-G/2\|_2=o(1).
$$
The same estimates hold with $\lambda$ and its marginals. Indeed the first $L^1$ error is the supremum of the edge averages of $\langle H,G-F/2\rangle$ over point matrix functions of Frobenius length at most one. Changing the law changes this supremum by $o(1)$ by total variation. The integrands are bounded, so the conditional error also tends to zero in $L^2$. Apply the same argument on the other side. This step uses bounded coordinates in the projection model.

Let $T$ take conditional expectation from lines to points under $\lambda$. On the direct sum of the marginal real $L^2$ spaces use the self-adjoint operator
$$
                       \mathcal A=\begin{pmatrix}0&T\\T^*&0\end{pmatrix}.
$$
Apply it separately in each of nine real Hermitian matrix coordinates. The vectors $Z=(F,G)$ have squared norm $4/3$ and satisfy $\|(\mathcal A-I/2)Z\|=o(1)$ uniformly. Take $\eta_m\downarrow0$ sufficiently slowly that the last error is $o(\eta_m)$. Every such $Z$ lies at distance $o(1)$ from the spectral space for $[1/2-\eta_m,1/2+\eta_m]$. Its dimension including all matrix entries is at most nine times the count of singular values of $T$ at least $1/2-\eta_m$, hence at most $(\log m)^{2+o(1)}$.

In the sum space the distance between two vectors $Z$ is $\sqrt2$ times the root mean square projective distance computed with $\lambda$ and the convention of the comparison theorem. Its square differs by $o(1)$ from the corresponding squared norm with $\lambda_0$. If the comparison radius is $\delta>0$, cover the ball of radius two in the spectral space by balls of radius $\delta/8$. The volume bound gives at most $(1+32/\delta)^{(\log m)^{2+o(1)}}$ balls. For each occupied ball choose one drawing whose orthogonal projection lies in it. Drawings assigned to the same ball have balanced distance below $\delta$ for $\lambda_0$. The comparison theorem gives the claimed bounds on all labels, proving Theorem 2.

## 3. Complex conjugates and field degree

Take any finite collection of exact drawings, passing to generic affine charts in each so all points are finite with distinct abscissae and all lines are finite with distinct slopes. This uses only finitely many open conditions on a projectivity for each drawing. Set $\tau=0$, $g=1$ and take a sufficiently small common $\omega$ and a sufficiently large common $B$. The proof has no dependence on their numerical sizes. Thus Theorem 2 bounds the number of inequivalent drawings by (1), even without specifying a collection in advance. More formally, for every fixed $\epsilon>0$, failure of the bound $\exp((\log m)^{2+\epsilon})$ along a subsequence would already give finite violating collections at those indices.

There is a projective frame among the points of each realization. Indeed every vertex has degree at least $11/20$ of its side average by the critical rectangle bound on deleting it. Choose two lines and on each choose two prescribed points avoiding the intersection. They form a frame. Normalize it to the three coordinate points and $(1:1:1)$, and on each point and line normalize one nonzero homogeneous entry to one. Here use ordinary covectors on lines, without conjugation.

Every automorphism of $\mathbb C$ over $\mathbb Q$ gives another exact complex drawing. Distinct resulting lists of normalized coordinates give inequivalent drawings since the labelled frame is fixed. A transcendental coordinate would have infinitely many images, by extending it to a transcendence basis and extending isomorphisms to algebraic closures. Thus the coordinates are algebraic. All embeddings of their joint field into $\mathbb C$ give distinct lists, so its degree is bounded by (1). This proves Theorem 1. $\square$

In the [planar weak-net obstruction](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#english) one obtains small errors. Theorem 2 does not give exact centers or heights of algebraic approximations. These distinctions matter for transferring an arithmetic restriction to general weak nets.
