# 1415　给定整条行之后，多份实坐标的方向仍然联合均匀

2026-12-24 UTC · 手册第 2 问 · [联合独立](1411_simultaneous_real_flag_coordinates_are_identical_or_jointly_independent.md#joint) · [有限表](1414_balanced_approximate_incidence_tables_have_uniform_limits_and_separated_realizations.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许用这一侧的全部资料作条件

先在 1411 的概率模型中取 $k$ 个互不等同的平衡实坐标。记全部点侧资料为 $\mathcal A$，全部线侧资料为 $\mathcal B$。$X_i,Y_i$ 为单位代表模正负。

**定理。** 给定 $\mathcal B$，联合条件点律为各 $Y_i^\perp$ 内射影圆周均匀律的乘积。给定 $\mathcal A$ 也有对偶结论。这里给定的资料可以比列出的方向多。

**证明。** 取任意正定矩阵 $S_i$。1411 给出的联合独立表明
$$
                 F=\prod_i F_{S_i}(X_i),\qquad G=\prod_i G_{S_i}(Y_i)
$$
各有 $3/2$ 范数一，且 $\mathbb E FG=1$。在全资料的锐不等式中对 $G$ 作任意有界线侧方向的双向变分，得到
$$
                   \mathbb E[F\mid\mathcal B]=G^{1/2}.                \tag{1}
$$
右端恰为所称乘积条件律对 $F$ 的积分。二次型倒数张成的线性空间在连续偶函数中稠密，因为在单位阵附近去除行列式因子后，沿任一对称矩阵方向的 Taylor 系数给出对应二次型的任意次幂。由极化得到全部偶次单项式。各变量分别逼近和乘积上的稠密性即证。只需可数稠密测试。$\square$

<a id="rows"></a>

## 2　允许每行自己选坐标轴和自己的测试函数

采用 [1414 定理](1414_balanced_approximate_incidence_tables_have_uniform_limits_and_separated_realizations.md#main) 的异组平衡代表，有限表上的行标号记为 $j$，其线法向为 $y_{ij}$。每行每份坐标自己选正交标架，使 $y_{ij}$ 变为第三轴。将邻点投影到 $y_{ij}^\perp$、归一化，记其在所选两轴中的方向为 $\theta_{ij}\in\mathbb R/\pi\mathbb Z$。投影改动至多为单位内积残差，充分迟时有定义。$U_k$ 记为 $k$ 个这种方向的均匀乘积概率。有限表一行上的条件律为 $Q_j$，行权为 $\nu_j$。

**推论 1。** 对控制有界 Lipschitz 测试的距离，
$$
             \sum_j\nu_j d_{\rm BL}(Q_j,U_k)\longrightarrow0.        \tag{2}
$$
其中 $d_{\rm BL}$ 是对上界和 Lipschitz 常数均不超过一的实测试的积分差绝对值取上确界。线束对偶成立。还可以将 $d_{\rm BL}$ 换成任意方向区间乘积的概率差绝对值上确界，区间可以跨过起点。

**证明。** 每行取使差非负且达到上确界的测试。测试族在一致范数下紧。将每行全套标架和该测试并入线侧资料，连同所有方向取任何联合弱极限。各坐标给出真实关联，方向读取在关联处连续。由第 1 节，在这些条件下的极限方向律仍为 $U_k$，故差的期望为零。对区间乘积用固定细网格作内外逼近，有限多个网格边界对 $U_k$ 为零测，或以统一斜率的连续函数从两侧逼近。$\square$

## 3　行内多项式的统一小值估计

对固定 $k,d$，让每行各自选一个实多齐次式 $P_j$，第 $i$ 对二元变量的次数在 $0$ 与 $d$ 之间。系数最大绝对值归一为一。用单位代表代入取绝对值，正负号无关。则对任意 $\delta_m\to0$，
$$
       \sum_j \nu_j Q_j\{|P_j|\le\delta_m\}=o(1).                    \tag{3}
$$
次数及归一系数处在紧空间中，并入线侧记录即可。在任一极限中，条件于该记录，非零式在均匀乘积方向上为零的概率为零，因为在各自第一坐标非零的图中代入 $(1,t_i)$ 后是非零多元多项式。对绝对值不超过固定正数的闭集取上极限，再令该数趋零，得 (3)。

同理给定每行后独立有放回读 $h$ 个邻点，联合律按 (2) 在均值下趋于 $U_k^{\otimes h}$。对所有 $kh$ 对变量多齐次的非零式也有 (3)。这个多次读取结论针对**带权平均**，还没有给出原始计数的固定幂次亏损。

<a id="english"></a>

## English proof

For inequivalent balanced real coordinates of Note 1411 the conditional joint point distribution given the entire line record is the product of uniform directions on the corresponding lines. Indeed products of the positive extremizers are still equality pairs by joint independence. Differentiating in every bounded line-side direction gives (1). Removing the determinant normalization and differentiating the reciprocal quadratic forms at identity yields all powers of quadratic forms. Polarization and polynomial approximation prove density of the span of product tests. This identifies the conditional law. Duality gives the other assertion.

For finite tables choose orthonormal axes on each line of each balanced chart separately. Read directions by orthogonal projection onto the line and normalization. The projection is well defined eventually and is continuous at every limiting incidence. Choose on each row a bounded Lipschitz test attaining the distance from uniform with positive sign. Record the axes and test as extra line data. The test family is compact in the uniform topology. In any weak limit the first assertion makes the expected discrepancy zero, proving (2). Products of arcs follow by uniform inner and outer approximation on a fixed mesh.

Record also a normalized multihomogeneous form in the binary direction variables on each row, of any fixed bounded multidegree. After taking a subsequence the limiting form is nonzero at every record, and its zero set has product uniform measure zero by dehomogenizing. Upper semicontinuity on closed sublevel sets followed by decreasing the threshold to zero proves (3). The same conclusion holds for a fixed number of independent conditional draws by telescoping product measures in (2). These estimates refer to the weighted law.
