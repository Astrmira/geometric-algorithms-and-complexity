# 1874　曲线求值的对角缩放与三维超曲面上的三条独立切线

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [逐行求值](1313_rank_of_joint_polynomial_evaluations_on_projectively_matched_rows.md#scale) · [四维应用](1875_low_degree_relations_varying_from_line_to_line_force_one_plane_projectivity.md#main) · [有限核验](../experiments/handbook_20261223/complex_curves_jets_and_nested_cuts.py) · [English proof](#english)

<a id="main"></a>

## 1　同一批点上的局部限制

以下在 $\mathbb C^4$ 中工作。有一批互异的标号点。给若干条不可约平面曲线 $C$，各自附有一组在其上的指定点 $S_C$，记次数为 $d_C$。各曲线所在的仿射二平面可以不同。假设任意两个不同的指定点至多同时出现在一个 $S_C$ 里。设整数 $r\ge1$ 且
$$
               |S_C|\ge 100 r d_C,\qquad
                        \min_p\#\{C:p\in S_C\}\ge k>0 .             \tag{1}
$$
令 $\mathcal V_r$ 为四元总次数至多 $r$ 的多项式在这些点上的求值空间。

**引理 1。** 有
$$
                   \dim\mathcal V_r\le \frac{4r}{k^2}\sum_C d_C.     \tag{2}
$$

**证明。** 令 $h_C=r d_C+1$。局部求值空间的维数 $b_C$ 至多 $h_C$。事实上，在 $S_C$ 中任取 $h_C$ 个坐标，限制映射均为单射，因为在这些点为零的多项式由平面 Bézout 必在 $C$ 上恒为零。允许 $b_C<h_C$，此时不要求任取 $b_C$ 个坐标都够用。

取局部求值空间的满列秩基矩阵 $A_C$。均匀抽 $h_C$ 个坐标，再在其中确定地选出使 $A_C$ 相应子式可逆的 $b_C$ 个坐标。设最终入选概率为 $\theta_{Cp}$，则
$$
                  0\le\theta_{Cp}\le h_C/|S_C|\le1/50 .
$$
用 $D=\operatorname{diag}(e^{z_p/2})$，记局部限制为 $D_C$。函数
$$
  \Phi(z)=\sum_C \left(\log\det(A_C^* D_C^2 A_C)
                                -\sum_{p\in S_C}\theta_{Cp}z_p\right)
$$
有下界。按 Cauchy–Binet，行列式是各可逆子式模平方乘相应指数之和，取上述抽样下各单项对数的期望即可。设 $P_C$ 为投影到 $D_C\operatorname{col}(A_C)$ 的正交投影，按零扩张。求导得 $\partial_p\Phi=\sum_C((P_C)_{pp}-\theta_{Cp})$，组外取零。在 $\Phi+\zeta\sqrt{1+\|z\|^2}$ 的极小点有 $\|\nabla\Phi\|\le\zeta$。

现在 $B=\sum_C(I_{S_C}-P_C)$ 消去 $D\mathcal V_r$，对角元均至少 $49k/50-\zeta$。非对角部分的 Frobenius 范数平方至多 $\sum_C b_C\le2r\sum_C d_C$，因为不同组的非对角支撑不交。在 $D\mathcal V_r$ 的一组标准正交基上求和，非对角部分每次输出的范数至少 $49k/50-\zeta$。令 $\zeta\downarrow0$ 得 (2)。$\square$

<a id="joints"></a>

## 2　用切向微分反复提高消失阶

关于多重消失与独立切向量的方法背景，可参见 [Tidor、Yu 与 Zhao 的代数簇关节点论文](https://arxiv.org/abs/2008.01610)。这里要在另一条给定方程的光滑部分上估计求值秩，直接给出论证。

设 $H$ 是次数 $1\le f\le r$ 的不可约四元多项式，所有 $C$ 都在三维超曲面 $X=Z(H)$ 上。每个指定点都是 $X$ 及其指定曲线的光滑点。

**引理 2。** 若点集非空，在每个指定点都有三条指定曲线，其切线张成 $T_p X$，且满足 (1) 的长度条件，则
$$
         \dim\mathcal V_r\ \ge\
             \binom{r+4}{4}-\binom{r-f+4}{4}\ \ge\ f r^3/24 .         \tag{3}
$$

**证明。** 设 $\deg G\le r$ 且 $G$ 在所有指定点为零。证明 $H\mid G$。若不整除，则在每个指定点 $G|_X$ 都是非零解析芽。为看清这一步，选一坐标使 $H$ 对其偏导不为零。在局部图上若 $G$ 恒为零，则 $H,G$ 对这坐标的结式在另外三元的一开集上为零，与互素矛盾。

若当前每点的消失阶至少为整数 $t\ge1$，置
$$
                  s=\lfloor 2t/3\rfloor+1 .
$$
用所有切向微分算子 $D_{ij}=H_i\partial_j-H_j\partial_i$，其中 $H_i=\partial_i H$。任意 $j$ 次这样的连续微分施于 $G$ 得到次数至多 $r+jf$ 的多项式，在各指定点限制到 $X$ 的消失阶至少 $t-j$。对 $0\le j<s$，若它在曲线 $C$ 上不恒为零，则由 Bézout 计重数应有
$$
            (t-j)|S_C|\le (r+jf)d_C ,
$$
与 (1)、$j\le 2t/3,\ f\le r$ 矛盾。于是所有这些微分结果沿每条曲线恒为零，包括零次的 $G$。

在指定点附近，取 $H_i\ne0$，其余三坐标作局部坐标。$D_{ij}/H_i$ 就是相应坐标偏微分。由乘积法则，所有小于 $s$ 阶的局部偏微分都沿各指定曲线消失。设某点的最低非零齐次项为 $Q$。将偏微分限制到光滑曲线，以其局部参数取首项，得 $Q$ 的所有小于 $s$ 阶的偏导在相应切向量上为零。用三条独立切向量作坐标轴。对 $Q$ 的每个单项式 $x^\alpha y^\beta z^\gamma$ 有
$$
             \beta+\gamma,\ \gamma+\alpha,\ \alpha+\beta\ge s .
$$
因而 $\deg Q\ge\lceil3s/2\rceil>t$。同一论证在每点适用。从 $t=1$ 起反复做，违背非零解析芽消失阶有限。故 $H\mid G$，取多项式空间模去 $H$ 的倍数即得首个界。第二个界由 $f$ 项相邻差的平均值不小于前 $r$ 项总平均值，或直接展开可得。$\square$

**用途。** 若一组曲线同时满足 (1)、$\sum d_C\le J f$，且 $r^2>96J/k^2$，则 (2) 和 (3) 矛盾。因此至少有一个指定点的全部指定切线落在一个二平面内。这里次数 $f$ 在两界中同时出现，恰好消掉。[1875](1875_low_degree_relations_varying_from_line_to_line_force_one_plane_projectivity.md#main) 用删点法把这个存在性变成许多整束的射影对应。

---

<a id="english"></a>

# Diagonal scaling for curve evaluations and three independent tangents on a threefold

## 1. Local restrictions on the same set of points

Work in $\mathbb C^4$ with distinct labeled points. For each of several irreducible plane curves $C$ of degree $d_C$ prescribe a set $S_C$ of the points lying on it. The ambient affine two-planes may vary. Each pair of distinct labels belongs to at most one $S_C$. For an integer $r\ge1$ suppose
$$
            |S_C|\ge100r d_C,\qquad
                 \min_p\#\{C:p\in S_C\}\ge k>0.                     \tag{1}
$$
Write $\mathcal V_r$ for the evaluation space on these points of polynomials of total degree at most $r$ in four variables.

**Lemma 1.**
$$
                 \dim\mathcal V_r\le \frac{4r}{k^2}\sum_C d_C.       \tag{2}
$$

**Proof.** Put $h_C=r d_C+1$. The local evaluation space has dimension $b_C\le h_C$. Restriction to any $h_C$ coordinates of $S_C$ is injective by plane Bézout. When $b_C<h_C$, some sets of $b_C$ coordinates may fail to suffice.

Let $A_C$ be a full column rank basis matrix of the local space. Choose $h_C$ coordinates uniformly and then deterministically select $b_C$ among them giving an invertible minor of $A_C$. The final inclusion probabilities satisfy $0\le\theta_{Cp}\le h_C/|S_C|\le1/50$. With $D=\operatorname{diag}(e^{z_p/2})$ and $D_C$ its restriction, the function
$$
 \Phi(z)=\sum_C\left(\log\det(A_C^*D_C^2 A_C)
                                -\sum_{p\in S_C}\theta_{Cp} z_p\right)
$$
is bounded below. In Cauchy–Binet take the expected logarithm of the selected summand, a squared nonzero minor times the exponential of the associated sum. Let $P_C$ be the orthogonal projection onto $D_C\operatorname{col}(A_C)$ extended by zero. Then $\partial_p\Phi=\sum_C((P_C)_{pp}-\theta_{Cp})$ with zeros off the sets. At a minimizer of $\Phi+\zeta\sqrt{1+\|z\|^2}$ we have $\|\nabla\Phi\|\le\zeta$.

Now $B=\sum_C(I_{S_C}-P_C)$ kills $D\mathcal V_r$, with diagonal entries at least $49k/50-\zeta$. Its off-diagonal part has squared Frobenius norm at most $\sum_C b_C\le2r\sum_C d_C$ by disjoint off-diagonal supports. On each element of an orthonormal basis of $D\mathcal V_r$ the off-diagonal part produces a vector of norm at least $49k/50-\zeta$. Sum the squares and let $\zeta\downarrow0$. This proves (2). $\square$

## 2. Raising the order of vanishing by tangent differentiation

For background on multiplicities and independent tangents see [Tidor, Yu and Zhao on joints of varieties](https://arxiv.org/abs/2008.01610). We give the rank argument on the smooth locus of a prescribed hypersurface directly.

Let $H$ be an irreducible polynomial in four variables of degree $1\le f\le r$. Suppose every $C$ lies on the threefold $X=Z(H)$ and the prescribed points are smooth on $X$ and on each of their prescribed curves.

**Lemma 2.** Suppose the point set is nonempty, at each point three prescribed curves have tangents spanning $T_pX$, and the length condition of (1) holds. Then
$$
           \dim\mathcal V_r\ge
               \binom{r+4}{4}-\binom{r-f+4}{4}\ge f r^3/24 .          \tag{3}
$$

**Proof.** Let $\deg G\le r$ and $G$ vanish at all prescribed points. We prove $H\mid G$. Otherwise $G|_X$ is a nonzero analytic germ at each of them. Indeed choose a coordinate in which $H$ has nonzero derivative there. If $G$ vanished on the local graph, the resultant in that coordinate would vanish on an open set in the three other variables, contradicting coprimality.

Suppose all current orders of vanishing are at least the integer $t\ge1$. Set $s=\lfloor 2t/3\rfloor+1$. Use the tangent differential operators $D_{ij}=H_i\partial_j-H_j\partial_i$, where $H_i=\partial_iH$. Any word of length $j$ applied to $G$ has degree at most $r+jf$ and order at least $t-j$ on $X$ at every prescribed point. For $0\le j<s$, a nonzero restriction to $C$ would give, by Bézout with multiplicity,
$$
                   (t-j)|S_C|\le(r+jf)d_C .
$$
This contradicts (1) since $j\le2t/3$ and $f\le r$. Thus every such derivative, including $G$ itself, vanishes identically on every curve.

Near a prescribed point take $H_i\ne0$ and use the remaining coordinates as local parameters. There $D_{ij}/H_i$ acts as coordinate differentiation. By the product rule, all local partial derivatives of order less than $s$ vanish along each prescribed curve. Let $Q$ be the lowest nonzero homogeneous term at a point. Restricting these derivatives to a smooth curve and taking the leading coefficient in a local parameter shows that the derivatives of $Q$ of orders below $s$ vanish at the tangent vector. Make three independent tangent vectors the coordinate axes. Each monomial $x^\alpha y^\beta z^\gamma$ of $Q$ satisfies
$$
                \beta+\gamma,\ \gamma+\alpha,\ \alpha+\beta\ge s .
$$
Thus $\deg Q\ge\lceil3s/2\rceil>t$ at every point. Starting with $t=1$ and iterating contradicts finite order for a nonzero analytic germ. This proves divisibility. Quotienting by the multiples of $H$ gives the first bound. For the second, average the last $f$ consecutive binomial differences and compare with the average over all $r$. $\square$

**Consequence.** If (1) holds, $\sum d_C\le J f$ and $r^2>96J/k^2$, then (2) contradicts (3). At some point all prescribed tangents must lie in a two-plane. The factor $f$ cancels between the two estimates. [Note 1875](1875_low_degree_relations_varying_from_line_to_line_force_one_plane_projectivity.md#english) uses deletion to obtain projective correspondences on many pencils.
