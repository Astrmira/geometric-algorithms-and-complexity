# 1841　临界谱空间上按方向剔除四阶矩，全部复画法的条件计数指数降到 $3/8$

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [谱空间](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#space) · [复极限分类](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main) · [停止权重](1840_weighting_the_stopping_terms_in_the_ordered_expansion_of_quadratic_identities.md#main) · [实画法的原判据](1563_a_commutator_test_for_drawings_and_an_inverse_power_precision_criterion.md#main) · [English proof](#english)

<a id="main"></a>

## 1　精度与计数分开

取 [1834 第 2 节](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#space) 的图、权重与临界负谱空间 $E$。这是一个**标量**实空间。设 $V$ 为三阶无迹 Hermite 矩阵的实 Hilbert 空间，以 $\operatorname{tr}(AB)$ 为内积。记 $d=\max\{2,\dim E\}$，$\mathcal V=E\otimes V$。两端平方范数取平均，记平均积分为 $\operatorname{av}$。用 [1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#main) 的保留边概率归一化及其边缘。此举相对原边缘只使 $E$ 上的内积改变 $o(1)$ 算子范数，由统一六阶矩和删去的总质量即知。原边缘下的任意逼近误差转到这里，至多乘 $1+o(1)$。

取一份 [1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#main) 的分离复画法表。精确时每个复线性射影类取一份，近似时取该篇相互分离的覆盖代表。平衡后的点、线法向投影为 $X,Y$，置
$$
              Z=\sqrt{3/2}\,(X-I/3,Y-I/3),\qquad\|Z\|=1 .
$$

**定理。** 对任意 $\beta>3/8$，有固定 $C$ 使所有满足
$$
          \operatorname{dist}(Z,\mathcal V)\le d^{-C},
                  \qquad \mathbb E\operatorname{tr}(XY)\le d^{-2C}  \tag{1}
$$
的表项数量至多 $\exp(O(d^\beta\log(2d)))$。允许只在子表上有 (1)。

取谱窗宽 $\delta\to0,\ F/\log m=o(\delta)$，则 $d\le(\log m)^{2+o(1)}$。若所有精确画法满足任意固定逆对数幂的投影精度，则画法数及每份标架归一坐标域的次数都至多
$$
                         \exp\big((\log m)^{3/4+o(1)}\big).
$$
对单一数域只需其全部嵌入满足条件。当前无条件投影误差界是 $O(\sqrt{F/(\delta\log m)})$，尚不具备上述精度。关联误差一项在精确画法中为零，在原定近似容差内也已足够小。

新步骤用到了临界谱的条件矩。一般的有界六阶矩逼近空间只可使用 [1840](1840_weighting_the_stopping_terms_in_the_ordered_expansion_of_quadratic_identities.md#main) 的 $3/7$ 推论及相应的导数检验。下面不要求在去掉大分量时只损失很小一部分整个 $Z$ 的范数。

<a id="discard"></a>

## 2　投影到少数方向的代价

下文考虑 $d\to\infty$。固定维的情形取足够大的 $C$，用投影后的固定分离性作球装填即可。

由 [1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main)，任何一份坐标的联合极限都是实均匀旗标的酉像或复均匀旗标。各份间有固定的模酉变换分离，因而同一极限里每个酉、反酉组至多两份。可将有限表分成两张子表，使每张内部不同项在任一极限都独立。确实，将模反酉变换的均方根距离小于模酉分离常数的三分之一的项连边。它们只能组成匹配，因为两个反酉对应合成酉对应。把匹配两端分到不同子表即可。由 [1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#main)，任一子表内不同项的任意有界线性读数，减均值后协方差一致趋零。此处线性读数指在固定矩阵空间里取分量。

在两张子表上都使用同一空间 $P E$，其维数为 $O(d^\alpha)$，$\alpha=3/4$，正交投影 $P$ 的选择稍后给出。固定 $V$ 的正交基 $A_1,\ldots,A_8$，将 $Z$ 在 $\mathcal V$ 的正交投影归一为 $x$，写 $x_j=\operatorname{tr}(x A_j)\in E$。定义
$$
 b_j=(I-P)x_j,\qquad
 S_j=\operatorname{av} b_j x\in V,\qquad
 \mathcal L_x K=\big(\operatorname{tr}(S_j K),[S_j,K]\big)_{1\le j\le8}.
                                                                    \tag{2}
$$
$x$ 与 $Z$ 的均方根距离为 $O(d^{-C})$。对单位列 $p$ 置 $A(p)=pp^*-I/3$，$f_p=\operatorname{tr}(x A(p))$。

取足够小的固定 $c_0>0$，使对两种均匀型，$p$ 在本型内时 $\operatorname{av}(\operatorname{tr}(Z A(p)))^3>2c_0$。这是因为两侧原始平方内积在实型的一至三阶矩为 $1/3,1/5,1/7$，复型为 $1/3,1/6,1/10$，减去 $1/3$ 后三阶矩均为正。实型的 $p$ 也随同作酉换基。

剔除存在某个复单位列 $p$ 满足
$$
          \operatorname{av} f_p^3\ge c_0,\qquad
                  \|(I-P)f_p\|\le\eta                              \tag{3}
$$
的项，$\eta$ 为足够小的正常数。**剔除项至多 $\exp(O(d^{\alpha/2}))$ 个。** 每项选一个这样的 $p$，令 $v=Pf_p$。这些向量在 $P E$ 的单位球内，且 $\operatorname{av}v^3\ge c_0-O(\eta)$，用二阶误差和有界四阶矩即可。任意 $r$ 个不同项的 $f_p$ 的均值向量范数至多 $(1/r+o(1))^{1/2}$，由两两极限独立及均值为零得出，投影后仍成立。将 [1632 的分组定理](1632_sharp_square_root_entropy_for_partitions_controlling_cubic_moments.md#main) 用于这些 $v$，测试为 $\operatorname{av}uvw$，其加权范数由统一三阶矩控制。取分组精度足够小，任何足够大的组都会因均值小而有中心三阶矩至少 $c_0/2$，矛盾。故每组大小有常数界。这一步把一次低维投影收费从维数降到了维数的平方根。

## 3　余下方向的交换子与长度同时有下界

对其余项，$\mathcal L_x$ 的最小奇异值有一致正下界。否则取极限并设单位 $K\in V$ 使所有 $S_j$ 都垂直于它且与它可交换。记 $S$ 为这些极限矩阵张成的子空间。因为
$$
                 \operatorname{tr}(S_j A_i)
                    =\langle (I-P)x_j,(I-P)x_i\rangle ,
$$
对任意 $A\perp S$，都有 $\|(I-P)\operatorname{tr}(xA)\|\to0$。

若底型为复型，先把 $K$ 对角化。若它有重特征值，则自身是某个 $A(p)$ 的非零倍数。若特征值互异，$S$ 中的矩阵都对角，取三坐标等模的 $p$ 即有 $A(p)\perp S$。两种情况都得到本型的 $p$，与未满足 (3) 矛盾。

若底型为实型，先作固定酉换基使之为标准实型。$S$ 只含实对称矩阵，因为 $x$ 的虚部分量在极限中均方为零。若 $K$ 的实部非零，就对其实部重复刚才的证明，可取实 $p$。否则 $K$ 是非零实反对称矩阵乘 $\mathrm i$。实对称矩阵与之可交换时，在相应旋转轴上为标量，在垂直平面也是标量且无交叉块。故 $S$ 包含于轴向 $A(e)$ 张成的直线，$e$ 为实单位轴向。取实 $p$ 满足 $|p^\top e|^2=1/3$ 即可。这里每次找到的 $p$ 都是极限中的固定方向，沿原子列用同一方向，三阶矩由六阶矩界收敛。也与 (3) 矛盾。

<a id="linear"></a>

## 4　把矩阵下界传给标号场

对 $\mathcal V$ 中的 $w=(H,K)$ 取两项二次式
$$
        B(w,w)=\big(\operatorname{tr}(H^2)-\|w\|^2,\ [H,K]\big).    \tag{4}
$$
第一项在点端求值，第二项在边上求值，取实 Hilbert 空间及 Frobenius 范数。极化得对称双线性映射。对 $Z$ 第一项恒为零，第二项的平方范数由 $O(\mathbb E\operatorname{tr}(XY))$ 控制。由 $L^2,L^6$ 插值得 $\|B(x,x)\|=O(d^{-C/4})$。定义线性检验 $D_x^0$，每个输出分量按与 $h\in E$ 的配对给出，下标表示标量场的两端，
$$
        D_x^0(u,M)[h]=
           \left(\mathbb E b_{j,1}h_1u,\
                     \mathbb E b_{j,1}h_2 M\right)_{j=1}^8 .         \tag{5}
$$
第二组逐实矩阵分量取 Riesz 代表，先在边上积分。两个算子均有一致范数界，由四阶矩和对偶性即得。

令 $E_0=E\ominus\operatorname{span}\{x_1,\ldots,x_8\}$。对 $h,k\in E_0$ 的任意单位向量及 $A\in V$，把检验 (5) 的输出对 $h$ 配对，有
$$
  D_x^0 B(x,k A)[h]
     =\big(\operatorname{tr}(S_j A),\tfrac38[S_j,A]\big)_{j=1}^8
                            \langle h,k\rangle+o(1)\|A\| .         \tag{6}
$$
这里 $kA$ 是两端逐点乘同一矩阵。误差对单位 $h,k$ 一致。核对系数如下。

在联合极限中 $h,k,b_j$ 都是 [1834 第 2 节](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#space) 的负配对。由 [1835 第 2 节](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#negative)，$h,k$ 对底旗标的投影为零，因为它们垂直于全部一次分量。给定底旗标，两项的同端混合二阶矩均为 $\langle h,k\rangle$，异端为 $-\langle h,k\rangle/2$。$b_j$ 分成底一次项与条件中心余项，余项和 $h,k$ 的条件三阶混合矩是常数，异端情况只须将单独在一端的那个变量按负配对的条件期望换到另一端，乘 $-1/2$。故再乘任一中心底分量取期望时余项消失。对底一次项有
$$
       \mathbb E b_{j,1} Z_1=S_j,\qquad
                       \mathbb E b_{j,1} Z_2=-S_j/2 .
$$
第一式用负配对左右二阶矩相等，第二式用负配对条件期望。第一组检验立即给出 (6) 的长度项，标量内积项为零。第二组为
$$
  \tfrac12\mathbb E b_{j,1}h_2
           \big([Z_1,k_2 A]+[k_1 A,Z_2]\big)
       =\tfrac12\left(1-\tfrac14\right)[S_j,A]\langle h,k\rangle .
$$
上述等式在极限中计算。任意反例序列可带上所选单位向量一起取极限，六阶矩保证四阶乘积一致可积，故得 (6) 的一致性。

由第 3 节和 (6)，在 $E_0\otimes V$ 上 $D_x^0B(x,\cdot)$ 有一致下界。确实把各输出标量场投到 $E_0$，所得算子与矩阵 (6) 的主项张量乘 $I_{E_0}$ 只差 $o(1)$ 算子范数，因为矩阵块数固定。限制到 $x^\perp$ 后，至多 $64$ 个奇异值可低于固定正常数。
<a id="fourth"></a>

## 5　四阶矩与局部方程

在 (5) 后接 $D_x^0B(x,\cdot)|_{x^\perp}$ 的截断左逆 $J_x$。只保留奇异值至少为上节固定阈值的方向，其张成为 $U$，在其余方向置零。于是 $\|J_x\|=O(1)$，在 $x^\perp$ 上 $J_x D_x^0 B(x,\cdot)=P_U$。对表内 $y=tx+z$ 展开 $B(y,y)$ 得
$$
          t P_U z=-\tfrac12 J_x D_x^0 B(z,z)+O(d^{-C/4}).            \tag{7}
$$

现指定公共投影 $P$。在 [1562 第 2 节](1562_removing_the_large_components_of_the_fourth_moment_operator.md#english) 的四阶矩估计中，对 (5) 与 (4) 合成后的每种四线性项，设其第一个标量输入为 $b\in E$，其余三个分别来自测试场、两个原场。每项是四个 $L^6$ 有界线性读数的乘积积分，允许在边上读取不同端。设 $\mathcal T$ 把 $b$ 送到这些三线性系数张量的直和，则
$$
                \|\mathcal T^*\mathcal T\|_{\rm HS}^2=O(d^3).
$$
这个估计可以在知道 $x$ 以前使用。每项的 Gram 算子夹在第一个读数算子与其伴随之间，中间核为其余三个读数的基底核之积。每个基底核的六阶范数为 $O(\sqrt d)$，故中间核的二阶范数为 $O(d^{3/2})$。取 $P$ 为特征值超过 $d^{3/2-\alpha/2}$ 的子空间，维数至多 $O(d^\alpha)$。于是每个 $b_j$ 产生的三线性张量系数平方和至多 $O(d^{3/2-\alpha/2})$。涉及 $\|w\|^2$ 的标量型逐项只有 $O(d)$，无需纳入 $\mathcal T$。

因此 (7) 中双线性式的系数平方和为 $O(d^{3/2-\alpha/2})$。接有界左逆与限制到子空间都只损失常数因子。加权条件 [1840 式 (1)](1840_weighting_the_stopping_terms_in_the_ordered_expansion_of_quadratic_identities.md#main) 同样成立。把 $b_j$ 吸收到测试场的线性读数中，以 Hölder 从两份六阶矩得到三阶矩，再用 [1560 式 (1)](1560_choosing_the_next_tensor_slot_by_a_positive_matrix.md#english)。标量型用 1562 第 5 节。注意取左逆时剔除的是**测试场**中的方向，(4) 中的方程仍在原来的 $x,y$ 上检验。

将 (7) 代入 [1840 定理 1](1840_weighting_the_stopping_terms_in_the_ordered_expansion_of_quadratic_identities.md#main)，此时
$$
                  a=\tfrac12-\alpha/6=3/8,\qquad \alpha/2=3/8.
$$
两张子表上都有一致分离，取 (1) 的 $C$ 够大以抵消插值损失。把第 2 节的剔除量加回即得结论。坐标域次数用不同嵌入给出不同标架归一画法，见 [1839 第 5 节](1839_one_short_list_of_cross_ratios_generates_each_coordinate_field.md#main)。$\square$

**适用范围。** 条件矩只在 (6) 中要求 $o(1)$ 精度，足以保证截断左逆一致有界。真正使用逆幂精度的是 (7) 的右端误差。用 [1834](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#main) 的精确三次型极大点替换 $x$，尚不能把 (4) 的误差置零。

---
<a id="english"></a>

# Removing selected fourth moment directions on the critical spectrum gives a conditional exponent $3/8$ for complex drawings

## 1　Precision and count

Take the graph, weights and scalar real negative spectral space $E$ of [Note 1834, Section 2](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#english). Let $V$ be the real Hilbert space of traceless Hermitian three by three matrices with inner product $\operatorname{tr}(AB)$. Put $d=\max\{2,\dim E\}$ and $\mathcal V=E\otimes V$. Average the two marginal squared norms, writing $\operatorname{av}$ for the average integral. Use the normalized retained edge law of [Note 1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#english) and its marginals. The inner product on $E$ changes by $o(1)$ in operator norm from that of the original marginals by the sixth moment bound and the deleted mass. An approximation error under the original marginals increases by a factor at most $1+o(1)$.

Take a separated list as in [Note 1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english), one drawing per complex projective class in the exact case, or the separated representatives of its cover in the approximate case. For the balanced point and normal projections $X,Y$ put
$$
              Z=\sqrt{3/2}\,(X-I/3,Y-I/3),\qquad\|Z\|=1 .
$$

**Theorem.** For every $\beta>3/8$ there is a fixed $C$ such that the number of entries satisfying
$$
          \operatorname{dist}(Z,\mathcal V)\le d^{-C},
                  \qquad \mathbb E\operatorname{tr}(XY)\le d^{-2C}  \tag{1}
$$
is at most $\exp(O(d^\beta\log(2d)))$. The bounds in (1) may hold on just a sublist.

For window width $\delta\to0,\ F/\log m=o(\delta)$ we have $d\le(\log m)^{2+o(1)}$. If every exact drawing has projection error below every fixed inverse power of $\log m$, the number of drawings and the degree of each frame-normalized coordinate field are at most
$$
                        \exp\big((\log m)^{3/4+o(1)}\big).
$$
For one field it suffices to assume the precision for all its embeddings. The current unconditional projection bound $O(\sqrt{F/(\delta\log m)})$ falls short. The incidence term vanishes for exact drawings and is already small enough for the prescribed approximate tolerance.

The improvement uses the conditional moments of the critical spectrum. For a general approximation space with bounded sixth norms the $3/7$ corollary in [Note 1840](1840_weighting_the_stopping_terms_in_the_ordered_expansion_of_quadratic_identities.md#english) requires an appropriate derivative bound. Here we allow a large part of the norm of $Z$ to be removed in constructing the tests.

## 2　Cost of concentration on a few directions

Take $d\to\infty$. For bounded $d$ choose $C$ sufficiently large and pack the projections at fixed separation. By [Note 1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#english) each joint limit of a drawing is a unitary image of real uniform flags or is complex uniform. There is fixed separation modulo unitaries, so each unitary or antiunitary class in a joint limit has at most two entries. Split the finite list into two sublists with independence in every limit within each one. Indeed join pairs at root mean square distance modulo antiunitaries less than a third of the unitary separation. Such pairs form a matching since two antiunitaries compose to a unitary. Place their ends in opposite sublists. By [Note 1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english), within a sublist the covariances of bounded linear readings of the matrices at distinct entries tend uniformly to zero.

On both sublists use the same orthogonal projection $P$ on $E$ of rank $O(d^\alpha)$ with $\alpha=3/4$, specified in Section 5. Fix an orthonormal basis $A_1,\ldots,A_8$ of $V$. Normalize the projection of $Z$ to $\mathcal V$ to obtain $x$ and put $x_j=\operatorname{tr}(x A_j)\in E$. Set
$$
 b_j=(I-P)x_j,\qquad
 S_j=\operatorname{av} b_j x\in V,\qquad
 \mathcal L_x K=\big(\operatorname{tr}(S_j K),[S_j,K]\big)_{1\le j\le8}.
                                                                    \tag{2}
$$
We have $\|x-Z\|=O(d^{-C})$. For unit $p$ put $A(p)=pp^*-I/3$ and $f_p=\operatorname{tr}(x A(p))$.

Fix $c_0>0$ small enough that $\operatorname{av}(\operatorname{tr}(Z A(p)))^3>2c_0$ in both uniform models when $p$ is in the corresponding form. The first three moments of the squared inner product before centering are $1/3,1/5,1/7$ in the real case and $1/3,1/6,1/10$ in the complex case. Both centered third moments are positive. In the real case transform $p$ by the same unitary as the model.

Discard an entry if some complex unit $p$ satisfies
$$
                \operatorname{av}f_p^3\ge c_0,\qquad
                       \|(I-P)f_p\|\le\eta                           \tag{3}
$$
for a sufficiently small fixed $\eta>0$. **At most $\exp(O(d^{\alpha/2}))$ entries are discarded.** For each such entry select a witness and put $v=Pf_p$. These are in the unit ball of $PE$ with $\operatorname{av}v^3\ge c_0-O(\eta)$ by the second norm error and bounded fourth moments. The norm of the mean of any $r$ of the corresponding $f_p$ from distinct entries of a sublist is at most $(1/r+o(1))^{1/2}$ by pairwise independence and centering in the limit. This persists under projection. Use the [partition theorem of Note 1632](1632_sharp_square_root_entropy_for_partitions_controlling_cubic_moments.md#english) on the $v$, testing with $\operatorname{av}uvw$ whose weighted norm is bounded by the third norm assumption. Take sufficiently small partition tolerance. A sufficiently large class has small mean and thus centered cubic moment at least $c_0/2$, a contradiction. Each class has bounded size. This charges the square root of the dimension for the projection.

## 3　A joint lower bound from length and commutation

For the remaining entries the smallest singular value of $\mathcal L_x$ is bounded below. Otherwise take a limit with a unit $K\in V$ commuting with and orthogonal to all limiting $S_j$. Write $S$ for the span of those limits. Since
$$
                  \operatorname{tr}(S_j A_i)
                       =\langle (I-P)x_j,(I-P)x_i\rangle ,
$$
every $A\perp S$ satisfies $\|(I-P)\operatorname{tr}(xA)\|\to0$.

For complex type diagonalize $K$. With a repeated eigenvalue it is a nonzero multiple of some $A(p)$. With simple spectrum all matrices in $S$ are diagonal and any $p$ with equal coordinate moduli gives $A(p)\perp S$. Both contradict the failure of (3).

For real type first make a fixed unitary change to the standard real form. The span $S$ contains only real symmetric matrices since the imaginary entries of $x$ tend to zero in second norm. If the real part of $K$ is nonzero apply the same argument to it with a real $p$. Otherwise $K$ is $\mathrm i$ times a nonzero real skew matrix. A commuting real symmetric matrix is scalar on the rotation axis and scalar on its orthogonal plane with no cross terms. Thus $S$ lies in the span of $A(e)$ for the real unit axis $e$. Choose real $p$ with $|p^\top e|^2=1/3$. In each case the direction found in the limit is fixed along the subsequence. Third moments converge by the sixth moment bound, contradicting the failure of (3).

## 4　From matrices to fields

For $w=(H,K)\in\mathcal V$ take
$$
        B(w,w)=\big(\operatorname{tr}(H^2)-\|w\|^2,\ [H,K]\big).    \tag{4}
$$
Read the first component at point labels and the second on edges, using real Hilbert spaces and Frobenius norms. Polarize to get a symmetric bilinear map. For $Z$ the first component vanishes and the squared norm of the second is $O(\mathbb E\operatorname{tr}(XY))$. Interpolating $L^2,L^6$ gives $\|B(x,x)\|=O(d^{-C/4})$. Define a linear test $D_x^0$ by pairing each output component against $h\in E$, subscripts indicating sides,
$$
        D_x^0(u,M)[h]=
           \left(\mathbb E b_{j,1}h_1u,\
                     \mathbb E b_{j,1}h_2 M\right)_{j=1}^8 .         \tag{5}
$$
For the second group integrate on the edges and take Riesz representatives in each real matrix coordinate. Both maps are uniformly bounded by fourth moments and duality.

Write $E_0=E\ominus\operatorname{span}\{x_1,\ldots,x_8\}$. For unit vectors $h,k\in E_0$ and $A\in V$ we claim
$$
  D_x^0 B(x,k A)[h]
     =\big(\operatorname{tr}(S_j A),\tfrac38[S_j,A]\big)_{j=1}^8
                            \langle h,k\rangle+o(1)\|A\| .         \tag{6}
$$
The notation $k A$ means multiplying both scalar fields by the same matrix.

In a joint limit $h,k,b_j$ are negative pairs in the sense of [Note 1834, Section 2](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#english). By [Note 1835, Section 2](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english) the projections of $h,k$ onto the base flags vanish by orthogonality to all first harmonics. Given the base flags their same-side mixed second moment on either side equals $\langle h,k\rangle$ and the opposite-side moment is $-\langle h,k\rangle/2$. Decompose $b_j$ into a base first harmonic and a conditionally centered residual. The mixed third moments of this residual with $h,k$ are constant conditionally, including terms using both sides. In the latter case transfer the variable alone on its side to the other side using conditional negative pairing with factor $-1/2$. Thus the residual contributes zero after multiplication by a centered base coordinate and integration. For the base part we have
$$
       \mathbb E b_{j,1} Z_1=S_j,\qquad
                       \mathbb E b_{j,1} Z_2=-S_j/2 .
$$
The first identity uses equality of second mixed moments across the two sides, the second uses the conditional mean. The first test now gives the length term of (6), the scalar inner product term being zero. The second gives
$$
   \tfrac12\mathbb E b_{j,1}h_2
           \big([Z_1,k_2 A]+[k_1 A,Z_2]\big)
       =\tfrac12\left(1-\tfrac14\right)[S_j,A]\langle h,k\rangle .
$$
These computations are in the limit. Any sequence violating uniformity allows us to take the selected unit vectors along to a joint limit. Sixth moments give uniform integrability for products of four readings, proving (6) uniformly.

Section 3 and (6) give a uniform lower bound for $D_x^0 B(x,\cdot)$ on $E_0\otimes V$. Indeed after projecting each output field to $E_0$ we have the leading matrix in (6) tensored with $I_{E_0}$ up to $o(1)$ in operator norm, since there are only finitely many matrix blocks. On restriction to $x^\perp$ at most $64$ singular values are below a fixed positive threshold.

## 5　Fourth moment components and local identities

Follow (5) by the truncated left inverse $J_x$ of $D_x^0 B(x,\cdot)|_{x^\perp}$. Keep the directions with singular values at least the fixed threshold, spanning $U$, and set the inverse to zero elsewhere. Thus $\|J_x\|=O(1)$ and $J_xD_x^0 B(x,\cdot)=P_U$ on $x^\perp$. For $y=tx+z$ on the list expand $B(y,y)$ to obtain
$$
             t P_U z=-\tfrac12 J_xD_x^0 B(z,z)+O(d^{-C/4}).          \tag{7}
$$

To specify the common $P$ apply the fourth moment estimate of [Note 1562, Section 2](1562_removing_the_large_components_of_the_fourth_moment_operator.md#english) to each four-linear term of (5) composed with (4). Its first scalar input is $b\in E$ and the others come from the test field and two input fields. Each term is the integral of a product of four bounded linear readings into $L^6$, allowing opposite sides on an edge. If $\mathcal T$ sends $b$ to the direct sum of these trilinear coefficient tensors, then
$$
                     \|\mathcal T^*\mathcal T\|_{\rm HS}^2=O(d^3).
$$
This estimate precedes the choice of $x$. The Gram operator for each term is the product of the adjoint of its first reading map, an integral operator and the first reading map. The middle kernel is the product of the three other basis kernels. Each has sixth norm $O(\sqrt d)$, giving second norm $O(d^{3/2})$ for the product. Take $P$ on eigenvalues above $d^{3/2-\alpha/2}$. Its rank is $O(d^\alpha)$ and the squared coefficient sum from each $b_j$ is at most $O(d^{3/2-\alpha/2})$. Scalar terms involving $\|w\|^2$ cost $O(d)$ each and are omitted in forming $\mathcal T$.

Thus the bilinear expression in (7) has squared coefficient sum $O(d^{3/2-\alpha/2})$, since a bounded left inverse and restrictions cost at most constant factors. The weighted inequality [Note 1840, (1)](1840_weighting_the_stopping_terms_in_the_ordered_expansion_of_quadratic_identities.md#english) holds as well. Absorb $b_j$ in the linear reading of the test field, using Hölder on two sixth norms to obtain a third norm, then apply [Note 1560, (1)](1560_choosing_the_next_tensor_slot_by_a_positive_matrix.md#english). Scalar forms are covered by Section 5 of Note 1562. The directions removed for the left inverse affect the **tests**. The equations (4) are still evaluated at the original $x,y$.

Apply [Note 1840, Theorem 1](1840_weighting_the_stopping_terms_in_the_ordered_expansion_of_quadratic_identities.md#english) to (7), with
$$
                    a=\tfrac12-\alpha/6=3/8,\qquad\alpha/2=3/8 .
$$
Both sublists have uniform separation. Choose $C$ in (1) large enough for the interpolation loss. Restore the entries discarded in Section 2. The field bound follows since distinct embeddings give distinct normalized drawings by [Note 1839, Section 5](1839_one_short_list_of_cross_ratios_generates_each_coordinate_field.md#english). $\square$

The conditional moment step (6) only needs $o(1)$ precision for boundedness of the inverse. The inverse power precision is used for the error in (7). The exact cubic maxima of [Note 1834](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#english) do not yet yield zero error in (4).
