# 1835　任意复坐标在均匀旗标上的投影二分，及实复混合的联合独立

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [条件尖锐不等式](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#main) · [全实情形](1411_simultaneous_real_flag_coordinates_are_identical_or_jointly_independent.md#main) · [复画法的三次型](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#main) · [模型核验](../experiments/handbook_20261223/critical_cubic_orbits.py) · [English proof](#english)

<a id="main"></a>

## 1　结论

设点记录和线记录满足 [1831 式 (1)](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#main) 的尖锐 $3/2$ 不等式。方向用三维空间中的秩一正交投影表示。坐标 $(P,Q)$ 指点侧给出 $P$、线侧给出法向 $Q$，$PQ=0$。称两端均值为 $I/3$ 的坐标平衡。称按正交群或酉群不变概率取正交方向对得到的坐标分别为实均匀或复均匀。固定酉换基后取实均匀也算实型。

**定理 1。** 给定一份实或复均匀坐标 $(P,Q)$，以及任一平衡复坐标 $(R,S)$，恰有以下两种可能。

1. 存在固定酉或反酉算子，同时把 $(P,Q)$ 的两个方向送到 $(R,S)$，几乎处处成立。
2. 几乎处处给定 $(P,Q)$，$(R,S)$ 仍为平衡的关联坐标，完整条件记录仍满足尖锐不等式。$R$ 的条件矩至三次都等于其无条件矩，$S$ 同理。这里包括关于矩阵实分量的全部混合矩。

若 $(R,S)$ 本身也是实或复均匀，第二种情况可加强为**两对旗标独立**。

**定理 2。** 给定任意固定多份实或复均匀坐标，把由固定酉或反酉对应的归为一组。每组选一份，则所选旗标联合独立。给定它们的全部底旗标后，任何不属于已有组的平衡复坐标仍满足定理 1 第 2 项。还可同时保留这些复坐标之间各自一侧的混合矩至三次。

这里不假定一般的复极限都均匀。即使只有一份现实平面表的实均匀坐标，其对所有其他复画法的三阶条件矩结论也适用。

<a id="negative"></a>

## 2　临界特征空间在条件化时的分解

令 $e$ 为底域的实维数，实取一，复取二。记单位代表为 $p,q$。对绝对行列式为一的可逆矩阵 $A$，置
$$
                F(P)=|Ap|^{-2e},\qquad G(Q)=|A^{-*}q|^{-2e}.
$$
对于均匀旗标，$FG$ 倍底律为概率，两端密度分别为 $F^{3/2},G^{3/2}$。直接用实维 $3e$ 的高斯积分和极坐标即得第一个边缘密度的积分为一。在 $p^\perp$ 中积分 $G$ 得到压缩矩阵 $(A^* A)^{-1}|_{p^\perp}$ 的行列式的 $-e/2$ 次方，即 $|Ap|^{-e}$，因为相应余子式为 $p^*A^*Ap$。对偶同理。取 $A=\operatorname{diag}(\epsilon,1,\epsilon^{-1})$ 时，两边缘分别集中到第一和第三轴。确实边缘可由均匀方向经 $A^{-1}$ 和 $A^*$ 后归一得到。

因此 [1831 定理 1](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#main) 的旋转、$L^1$ 逼近和可数测试证明逐字适用于酉群及实复混合乘积。若已知底旗标是独立乘积，给定全部底旗标，完整记录的边缘分别只依赖点元组 $\mathbf P$ 和线元组 $\mathbf Q$，且条件上有同一尖锐不等式。

先看底律。单份从一端到另一端的条件平均算子是自伴的。对
$$
               f_{v,k}(P)=(v^*Pv)^k
$$
给出
$$
   \mathbb E[f_{v,k}(P)\mid Q]=c_k\big(|v|^2-v^*Qv\big)^k,\qquad
      c_k=\begin{cases}\binom{2k}k/4^k & (e=1),\\
                         1/(k+1)& (e=2).
           \end{cases}                                               \tag{1}
$$
这是二维单位方向第一个分量的 $2k$ 次绝对矩。实情形积分余弦偶次幂，复情形两个独立指数变量给出的比例 $X/(X+Y)$ 均匀。至多 $k$ 次的这些函数张成投影分量的至多 $k$ 次多项式。可按 $v$ 的坐标展开取系数，复情形用 $v,\bar v$ 的双齐次单项式，它们线性无关。故第 $k$ 层对前层的正交差空间上的特征值为 $(-1)^k c_k$。多项式稠密。绝对值 $1/2$ 只在一次层上出现。在独立乘积上只来自一份坐标的一次层。

沿用 [1834 第 2 节](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#space) 的正负配对术语。若 $(f,g)$ 是全记录上的负配对，把它写成
$$
 \big(\mathbb E[f\mid\mathbf P],\mathbb E[g\mid\mathbf Q]\big)
                       + (f_0,g_0).
$$
给定旗标后，第二对的两个条件均值均为零。由二阶不等式的非负亏损，第一对为底律上的负配对，第二对在几乎每个条件律上也是负配对。由 (1) 第一对必为
$$
            \left(\sum_j\operatorname{tr}(A_j P_j),
                  \sum_j\operatorname{tr}(A_j Q_j)\right)            \tag{2}
$$
且 $A_j$ 无迹。两侧的条件二阶矩相等，一份为 $\mathbf P$ 的函数，另一份为 $\mathbf Q$ 的函数，故都是常数。确实公共函数的任何水平集由尖锐不等式都只有零或一的概率。条件三阶矩同理由 [1834 第 2 节](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#space) 的三阶变分得到常数，前提是三阶绝对矩有限。对任意有限批这样的余项极化，条件混合矩也是常数。

## 3　一个均匀因子与一个未知复因子

平衡的复坐标 $(R,S)$ 去掉 $I/3$ 后各实分量都是负配对。将二阶不等式按正交分量相加，左端的内积期望为 $-1/3$，两平方范数均为 $2/3$，恰好达到负等号。

先只取一份底坐标。由 (2)
$$
        M=\mathbb E[R\mid P]=I/3+\mathcal L(P-I/3)
$$
是迹一半正定矩阵，法向一侧用同一实线性映射 $\mathcal L$。又由条件二阶矩及 $R^2=R$，
$$
                  M-M^2=\mathbb E[(R-M)^2\mid P]=C                  \tag{3}
$$
是常矩阵。

若 $M$ 不是常量，必有 $C=0$。事实上 $M$ 与 $C$ 可交换。若 $C$ 有三个不同特征值，各特征线上 $M$ 至多有两个取值，由连续性和底空间连通性得常量。若有一个二维重特征空间，要在其中变动，$M$ 在该平面上就必须有两个不同根，和为一。这样在余下直线上为零，与 $\mathbb E M=I/3$ 矛盾。若 $C$ 为标量，设二根为 $\lambda,1-\lambda$，$0\le\lambda\le1/2$。若只用一个根则为常矩阵。两根都用时，迹一只允许 $\lambda=0$。上述恒等式和半正定性可按连续性从满测度延至全部底方向。

因此非常值时 $R=M$ 几乎处处。法向同理。得到一个保迹、保单位的实线性映射，把底域的秩一投影都送到复秩一投影。下证它给出定理 1 第 1 项。三个坐标投影的像之和为单位阵，先用酉变换把它们固定。支撑在任意两坐标平面内的投影的像仍在该平面中，因为可用其平面内的正交补把和补成两轴投影之和。更一般地，映射保持任意两正交投影的正交性，故由谱分解保持 Hermite 矩阵平方。极化即保持对称积。分别与三个坐标投影作对称积，知每个非对角位置 $ij$ 单独按实线性等距 $z\mapsto f_{ij}(z)$ 作用。对称积还给出
$$
                    f_{13}(zw)=f_{12}(z)f_{23}(w).
$$
在各轴上调相令三份 $f_{ij}(1)=1$，于是三份映射相同，只能为恒等或复共轭。此论证也包括实源的情形。

常值时 $M=I/3$，第 2 节的余项矩结论即为定理 1 第 2 项。对于独立的多份底坐标，先分别检查单份。若均不对应，各单份投影都是零，因 (2) 正是各单份的和，总投影也为零。于是同样的条件矩结论对全部底旗标成立。

<a id="independent"></a>

## 4　第二份均匀时的全部条件分布

设已有独立均匀底旗标，另有一份实或复均匀坐标 $(R,S)$，不与任何一份底坐标对应。反过来以它为底，上节还给出每个 $P_j$ 给定 $R$ 的条件均值为 $I/3$，每个 $Q_j$ 给定 $S$ 同理。

在 $(R,S)$ 上取第 2 节的正函数 $F,G$，设
$$
          f(\mathbf P)=\big(\mathbb E[F^{3/2}\mid\mathbf P]\big)^{2/3},
          \qquad g(\mathbf Q)=\big(\mathbb E[G^{3/2}\mid\mathbf Q]\big)^{2/3}.
$$
先在底旗标的条件律，再在底律上用尖锐不等式，
$$
                       1=\mathbb E FG\le\mathbb E fg\le1.            \tag{4}
$$
令 $A^*A$ 沿行列式为一的正定解析路径从单位阵出发。$f,g$ 在零附近按 $L^\infty$ 解析，起值为一，$3/2$ 范数都是一。若有非常数项，取二者的最低非零阶。设这一阶系数分别为 $b,c$，可以有一方为零。两者均值为零，(4) 的等号在两倍该阶给出
$$
                    \mathbb E bc=(\mathbb E b^2+\mathbb E c^2)/4 .
$$
这是因为归一条件决定的二倍阶均值分别为 $-\mathbb E b^2/4,-\mathbb E c^2/4$。故 $b,c$ 都属于一次层之和。然而同阶的 $f^{3/2}$ 系数为 $3b/2$，它是 $R$ 的函数给定 $\mathbf P$ 的条件均值。由反向均值结论，它正交于所有这些一次层。$c$ 同理，矛盾。

因此 $f,g$ 恒为一。取 $A^*A$ 正比于 $I+t vv^*$，展开并去掉标量因子，得到 $(v^*Rv)^k$ 给定 $\mathbf P$ 的全部矩等于原矩。由 (1) 后的稠密性，条件边缘均匀，另一端同理。

最后，给定底旗标的条件律仍有尖锐不等式。因此 (4) 的条件步骤也取等，几乎处处有 $\mathbb E[FG\mid\mathbf P,\mathbf Q]=1$。取可数稠密的正定矩阵再用连续性，可同时对全部参数成立。在这个条件概率空间内，对 $F$ 作有界双向变分即知 $\mathbb E[G\mid R]=F^{1/2}$，与均匀旗标相同。此处只在 $R,S$ 两个变量的条件联合律中作变分。所有 $G$ 的线性张成稠密，同样可在单位阵附近展开验证。故整个条件旗标律均匀。这就把独立乘积增加一份，归纳得到定理 2。$\square$

## 5　对三次型的含义

若临界谱的极限中有上面的均匀坐标，则负配对空间按 (2) 分成各个一次层与公共正交补。三次矩没有任何跨块项。两个余项乘一次层时用条件二阶矩恒定，一个余项时用条件均值为零，三个一次层时用独立性。这个断言对任意固定数目的测试成立。

在与底域相同的矩阵空间上，仅看一份均匀因子的一次层，[1834 式 (5)](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#gap) 的算子可以独立算出。取无迹自伴矩阵的正交基 $B_i$，$w_i=\operatorname{tr}(B_i^2)$，令 $D_i$ 为与 $B_i$ 作对称积后去迹的算子。按球面的二、三阶投影矩，乘以一个一次层函数再投回一次层给出 $D_i$ 的倍数，实取 $4/7$，复取 $2/5$。例如用高斯向量除以长度求单位方向矩，对三个无迹矩阵，实情形三个二次型的乘积均值为 $8\operatorname{Re}\operatorname{tr}(ABC)/(3\cdot5\cdot7)$，二者为 $2\operatorname{tr}(AB)/(3\cdot5)$。复情形分别为 $2\operatorname{Re}\operatorname{tr}(ABC)/(3\cdot4\cdot5)$ 与 $\operatorname{tr}(AB)/(3\cdot4)$。这些系数也可在 $A=B=C$ 为对角矩阵时用独立高斯矩计算，再极化。

故所算矩阵为 $2\kappa\sum_i D_i\otimes D_i/w_i-I/3$。去掉径向的 $1/3$ 后，实模型的特征值及重数为 $0(3),-1/7(9),-10/21(5),-5/7(7)$。复均匀模型为 $0(8),-1/5(27),-8/15(8),-3/5(20)$。[有理消元](../experiments/handbook_20261223/critical_cubic_orbits.py)逐个计算这些核的维数。公共余项上的二阶导数为 $-1/3$ 倍单位阵。对实型底坐标而用复矩阵值域时，第二个张量位置改用八维矩阵空间，新增的谱为 $0(5),-2/3(3),-3/7(7)$。

---

<a id="english"></a>
# A projection dichotomy for arbitrary complex coordinates over uniform flags and joint independence of mixed real and complex factors

## 1. Results

Suppose the point and line records satisfy the sharp $3/2$ inequality of [Note 1831, (1)](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#english). Represent directions by rank-one orthogonal projections in dimension three. A coordinate $(P,Q)$ has $P$ on the point side and the normal $Q$ on the line side, with $PQ=0$. Call it balanced if both means are $I/3$. The orthogonally or unitarily invariant laws on pairs of perpendicular directions are called real or complex uniform, respectively. A fixed unitary image of the real law counts as real type.

**Theorem 1.** Given a real or complex uniform coordinate $(P,Q)$ and any balanced complex coordinate $(R,S)$, exactly one alternative holds.

1. A fixed unitary or antiunitary map takes the directions of $(P,Q)$ to those of $(R,S)$ almost surely.
2. Given almost any $(P,Q)$, the pair $(R,S)$ is still a balanced incident coordinate and the full conditional records satisfy the sharp inequality. The conditional moments of $R$ through order three equal its unconditional moments, and likewise for $S$. These include all mixed moments in the real components of the matrices.

If $(R,S)$ is itself real or complex uniform, the second conclusion strengthens to **independence of the two flags**.

**Theorem 2.** For any fixed number of real or complex uniform coordinates, group together those related by fixed unitary or antiunitary maps. Choose one from each group. Their flags are jointly independent. Given all these flags any balanced complex coordinate outside the groups still satisfies the second conclusion of Theorem 1. One may also keep all mixed moments through order three among such additional coordinates separately on either side.

There is no assumption that general complex limits are uniform. Even a single real uniform coordinate from an actual plane table gives the conditional moment conclusion for the other complex drawings.

## 2. Decomposing the critical eigenspace under conditioning

Let $e=1$ or $2$ be the real dimension of the scalar field. Write $p,q$ for unit representatives. For a matrix $A$ of absolute determinant one put
$$
                    F(P)=|Ap|^{-2e},\qquad G(Q)=|A^{-*}q|^{-2e}.
$$
On a uniform flag the weight $FG$ gives a probability with marginal densities $F^{3/2},G^{3/2}$. Gaussian integration in real dimension $3e$ and polar coordinates give integral one for the first density. On $p^\perp$ the average of $G$ is the determinant of the compression of $(A^*A)^{-1}$ to $p^\perp$ raised to power $-e/2$. This is $|Ap|^{-e}$ by the cofactor formula. The dual argument gives the other marginal. For $A=\operatorname{diag}(\epsilon,1,\epsilon^{-1})$ the marginals concentrate at the first and third axes, respectively. Indeed they can be sampled by normalizing the images of uniform directions under $A^{-1}$ and $A^*$.

Thus the rotation, $L^1$ approximation and countable tests of [Note 1831, Theorem 1](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#english) apply also to unitary groups and mixed real and complex products. Given independent base flags, conditioning on all of them leaves the sharp inequality valid, with the two full marginal laws depending only on the point tuple $\mathbf P$ and the normal tuple $\mathbf Q$, respectively.

Consider the base law. In one factor the conditional averaging operator between the sides is self-adjoint. On $f_{v,k}(P)=(v^*Pv)^k$ it gives
$$
      \mathbb E[f_{v,k}(P)\mid Q]=c_k\big(|v|^2-v^*Qv\big)^k,\qquad
      c_k=\begin{cases}\binom{2k}k/4^k & (e=1),\\
                          1/(k+1)& (e=2).
           \end{cases}                                               \tag{1}
$$
These are absolute moments of order $2k$ of a component on the unit sphere in two coordinates. Integrate an even power of the cosine in the real case. In the complex case the proportion $X/(X+Y)$ from two independent standard exponentials is uniform. The functions of degrees through $k$ span all polynomials of degree at most $k$ in the projection entries. Expand in the coordinates of $v$, using the linearly independent bihomogeneous monomials in $v,\bar v$ in the complex case. The eigenvalue on the orthogonal difference of level $k$ from the previous level is therefore $(-1)^k c_k$. Polynomials are dense. Absolute value $1/2$ occurs only in level one. On an independent product it can only come from level one in one factor.

Use the terminology of positive and negative pairs from [Note 1834, Section 2](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#english). Decompose a negative pair on the full records as
$$
   (f,g)=\big(\mathbb E[f\mid\mathbf P],\mathbb E[g\mid\mathbf Q]\big)
                       +(f_0,g_0).
$$
Conditionally on the flags both residual means are zero. By nonnegativity of the second variation deficits, the first pair is negative on the base law and the second pair is negative on almost every conditional law. By (1) the first pair has the form
$$
             \left(\sum_j\operatorname{tr}(A_j P_j),
                   \sum_j\operatorname{tr}(A_j Q_j)\right)           \tag{2}
$$
with traceless $A_j$. The two conditional second moments of the residuals agree. One is a function of $\mathbf P$, the other of $\mathbf Q$, hence both are constant. In fact any level set of a common reading has probability zero or one by the sharp inequality. The conditional third moments are constant by the third variation of [Note 1834](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#english) if the absolute third moments are finite. Polarizing gives constant mixed conditional moments for any finite list of these residual pairs.

## 3. A single uniform factor and an unknown complex factor

Subtract $I/3$ from both members of the balanced coordinate $(R,S)$. Its real components are negative pairs. Indeed, summing the second variation inequalities over orthonormal components gives equality, since the expected inner product is $-1/3$ and both squared norms are $2/3$.

First use a single base coordinate. By (2)
$$
          M=\mathbb E[R\mid P]=I/3+\mathcal L(P-I/3)
$$
is positive semidefinite of trace one, with the same real linear map $\mathcal L$ for the normal. Since $R^2=R$, the conditional second moment result gives a constant matrix
$$
                   M-M^2=\mathbb E[(R-M)^2\mid P]=C .              \tag{3}
$$
If $M$ varies then $C=0$. To see this, $M$ commutes with $C$. If $C$ has three distinct eigenvalues, $M$ has at most two choices on each eigenline and is constant by continuity and connectedness. If an eigenspace has dimension two, variation within it requires using two different roots there, summing to one. Then $M$ is zero on the remaining line, contradicting $\mathbb E M=I/3$. If $C$ is scalar, write the two roots as $\lambda,1-\lambda$ with $0\le\lambda\le1/2$. Using just one root gives a constant. Using both, trace one requires $\lambda=0$. The identities and positivity extend from full measure to all directions by continuity.

In the nonconstant case $R=M$ almost surely and likewise for the normal. We obtain a unital trace-preserving real linear map taking rank-one projections over the base field to complex rank-one projections. The three coordinate projections have images summing to the identity. Fix them by a unitary change. The image of a projection supported on two axes is still supported there, by adding its perpendicular complement in that plane. More generally orthogonal projections remain orthogonal. By the spectral decomposition this preserves squares of self-adjoint matrices and thus the symmetrized product. Taking this product with each coordinate projection separately shows that each off-diagonal entry $ij$ transforms by a real linear isometry $z\mapsto f_{ij}(z)$. Products further give
$$
                     f_{13}(zw)=f_{12}(z)f_{23}(w).
$$
Adjust phases on the axes to make all three $f_{ij}(1)=1$. Then the maps are the same and must be the identity or complex conjugation. This covers real sources too.

If $M$ is constant it equals $I/3$, and the residual moment assertion in Section 2 gives the second alternative of Theorem 1. For several independent base flags check each individually. In the absence of any correspondence all the single-factor projections vanish. Formula (2) is just their sum, so the projection on all the base flags vanishes as well and the conditional moment statement holds on the product.

## 4. The entire conditional law for a further uniform flag

Start with independent uniform base flags. Suppose another real or complex uniform coordinate $(R,S)$ corresponds to none of the base factors. Taking it as the base instead, the previous section gives $\mathbb E[P_j\mid R]=I/3$ and $\mathbb E[Q_j\mid S]=I/3$.

Take $F,G$ of Section 2 on $(R,S)$ and put
$$
           f(\mathbf P)=\big(\mathbb E[F^{3/2}\mid\mathbf P]\big)^{2/3},
           \qquad g(\mathbf Q)=\big(\mathbb E[G^{3/2}\mid\mathbf Q]\big)^{2/3}.
$$
Use the sharp inequality on the conditional law and then on the base law to get
$$
                         1=\mathbb E FG\le\mathbb E fg\le1.          \tag{4}
$$
Let $A^*A$ vary on a determinant-one positive definite analytic path starting at the identity. The functions $f,g$ are analytic in $L^\infty$ near zero, start at one and have $3/2$ norms one. If either varies, take the first nonzero order of the two expansions beyond the constant. Denote the coefficients by $b,c$, allowing one to vanish. Both have mean zero. Equality in (4) at twice this order gives
$$
                     \mathbb E bc=(\mathbb E b^2+\mathbb E c^2)/4 ,
$$
since normalization fixes the two means at twice the order to be $-\mathbb E b^2/4,-\mathbb E c^2/4$. Hence $b,c$ lie in the sum of the first levels. But $3b/2$, the corresponding coefficient of $f^{3/2}$, is the conditional expectation of a function of $R$ given $\mathbf P$. By the reversed mean identities it is orthogonal to all first levels. The same holds for $c$, a contradiction.

Thus $f,g$ are identically one. Taking $A^*A$ proportional to $I+t vv^*$ and expanding after removing the scalar factor, we obtain all moments of $v^*Rv$ given $\mathbf P$ unchanged. By the density after (1) this makes the conditional marginal uniform, and similarly on the other side.

Finally the conditional inequality in (4) has equality as well. Almost surely $\mathbb E[FG\mid\mathbf P,\mathbf Q]=1$. Use a countable dense set and continuity to take all positive definite parameters at once. In this conditional probability space vary $F$ in both directions against bounded functions of $R$. This gives $\mathbb E[G\mid R]=F^{1/2}$ just as on a uniform flag. The span of the $G$ is dense by the same expansion at the identity. Hence the full conditional flag is uniform. This adds a factor to the independent product and proves Theorem 2 by induction. $\square$

## 5. Consequence for the cubic

In a critical spectral limit with these uniform factors the space of negative pairs splits by (2) into the individual first levels and a common orthogonal complement. There are no mixed terms of the third moment across this decomposition. For two residuals and one first-level reading use the constant conditional second moment, for one residual the zero conditional mean, and for three first-level readings independence. This assertion holds for any fixed number of tests.

For matrix values over the base field one can compute the operator in [Note 1834, (5)](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#english) independently on the first level of a uniform factor. Let $B_i$ be an orthogonal basis of traceless self-adjoint matrices, $w_i=\operatorname{tr}(B_i^2)$ and $D_i$ the symmetrized product with $B_i$ followed by removal of the trace. By the second and third projection moments on the sphere, multiplying by the corresponding first-level function and projecting back gives $\kappa D_i$, with $\kappa=4/7$ in the real case and $2/5$ in the complex case. For instance, normalizing a Gaussian vector gives, for three traceless matrices, real third moments $8\operatorname{Re}\operatorname{tr}(ABC)/(3\cdot5\cdot7)$ and second moments $2\operatorname{tr}(AB)/(3\cdot5)$. The complex counterparts are $2\operatorname{Re}\operatorname{tr}(ABC)/(3\cdot4\cdot5)$ and $\operatorname{tr}(AB)/(3\cdot4)$. One can calculate first on equal diagonal arguments from independent Gaussian moments and then polarize.

The matrix is thus $2\kappa\sum_i D_i\otimes D_i/w_i-I/3$. Removing the radial $1/3$ leaves eigenvalues and multiplicities $0(3),-1/7(9),-10/21(5),-5/7(7)$ in the real model and $0(8),-1/5(27),-8/15(8),-3/5(20)$ in the complex uniform model. [Rational elimination](../experiments/handbook_20261223/critical_cubic_orbits.py) computes the nullities individually. The second derivative on the common residual space is $-1/3$ times the identity. For a real base and complex matrix values use the eight-dimensional space in the second tensor position. This adds $0(5),-2/3(3),-3/7(7)$ to the real spectrum.
