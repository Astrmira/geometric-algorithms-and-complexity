# 1834　每份分离的复画法都给出同一个低维三次型的一条精确极大轨道

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [临界谱窗](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#main) · [复画法比较](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#main) · [先前的精度条件](1563_a_commutator_test_for_drawings_and_an_inverse_power_precision_criterion.md#main) · [有限核验](../experiments/handbook_20261223/critical_cubic_orbits.py) · [English proof](#english)

<a id="main"></a>

## 1　从趋零误差到精确的二次方程

取 [1635 定理 1](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#main) 的二部图，$L=\log m$，对数损失 $1+\log(2+L)\le F=o(L)$。即两侧大小在 $m^3e^{\pm F}$ 之间，至少 $m^4 e^{-F}$ 条边，最大度至多 $m e^F$，任意 $u,v$ 个两侧顶点间边数至多 $e^F((uv)^{2/3}+u+v)$。两侧比例 $s,t$ 间的边比例至多 $(st)^{11/20}$。用带标号的单射复射影点线画法，要求指定边关联，允许额外关联。也允许 1635 的近似画法及其中的比较精度。

**定理。** 有一个只依赖图和参数的实 Hilbert 空间 $\mathcal V$ 和其上的对称三线性型 $\mathcal T$，满足
$$
    d=\dim\mathcal V\le C L^2\exp\big(C(F/L)\log L\big),\qquad
      \mathcal T(U,V,W)=\langle T(U,V),W\rangle .                    \tag{1}
$$
三线性型是固定项数的三个线性读数乘积的积分之和，各读数从 $\mathcal V$ 到每个固定 $L^p$ 的范数有界。群 $\mathrm{SU}(3)$ 正交作用，保持三线性型。令
$$
                    \Phi(W)=\tfrac13\mathcal T(W,W,W),\qquad
                           \|W\|^2=2/3 .
$$
每个不等价的精确画法可对应一条极大轨道。对近似画法可取 1635 所需的一份覆盖代表族，使其中每份对应一条极大轨道。不同代表的轨道距离有固定正下界。每条所取轨道上有

* **精确方程** $T(W,W)=\gamma W$，$\gamma$ 与 $1/3$ 之差可预先要求小于任意给定的固定正数。同一轨道的 $\gamma$ 不变。
* 球面 Hessian 的核恰为八维轨道切空间，余下球面方向上的全部特征值至多 $-c$，$c>0$ 一致。每条轨道有固定半径的邻域，在其中它是球面上唯一的临界轨道。
* 轨道中有一个 $W$，与原画法平衡后点投影、线法向投影各减去 $I/3$ 得到的矩阵场对，在两边缘均方根距离下任意给定地接近。

式 (1) 的常数可依赖最后要求的两项固定精度。若要求两项误差均为 $o(1)$，可同时取 $d\le L^{2+o(1)}$。实画法可改用实对称矩阵和 $\mathrm{SO}(3)$，轨道维数为三。这里只在球面上取极大，允许其他临界值更高。定理从实际已有的谱逼近精度出发，得到的是新方程的精确解。

<a id="space"></a>

## 2　公共空间和极限中的符号

用 [1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#main) 的原边缘 $\mu,\nu$ 与受限边算子。去常数后记算子为 $D$，记
$$
 \mathcal A=\begin{pmatrix}0&D\\ D^*&0\end{pmatrix}.
$$
用两边 $L^2$ 内积的**平均**。取 $\mathcal A$ 的特征值至多 $-1/2+\delta$ 的空间 $E$，逐实分量配上无迹 Hermite 矩阵空间，得到 $\mathcal V$。注意此处两端投影都取正号。对一对任意矩阵表达式，用 $\operatorname{av}$ 表示左、右各自取期望再平均。定义
$$
   \mathcal T(U,V,W)=\operatorname{av}\operatorname{Re}\operatorname{tr}(UVW).
$$
Hermite 输入使它对称，$T$ 等于对称矩阵积在 $\mathcal V$ 的正交投影。群逐标号同时酉共轭。

[1634](1634_a_logarithmic_quantile_correction_for_the_singular_value_count.md#main) 的矩界适用于此处的中心化奇异空间。取 $D$ 的奇异向量时，原证明中的逆向递推只多去掉常数。具体地，每个单位向量在一端写成 $P_\mu T_*g/\theta$ 或对偶式，$\|g\|_2\le1$，$\theta=1/2-\delta$，$g$ 已中心化。去常数只在分位数上界多加 $1/\theta$，固定矩的递推多一个有界因子。因此同一维数界适用，亦见 [1635 第 2 节](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english)。据此
$$
       d\le C L^2\exp(C(F/L+\delta)\log L).                          \tag{2}
$$
以下先让 $\delta\to0$，$F/L=o(\delta)$。以 1635 的受限概率作平衡，点和线法向的投影记作 $P,Q$，令
$$
                        Z=(P-I/3,Q-I/3).
$$
$\|Z\|^2=2/3$。由 [1635 式 (2)](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english) 把右端变号，有
$$
                  \operatorname{dist}(Z,\mathcal V)^2
                               \le C F/(\delta L) .                  \tag{3}
$$
同篇比较半径给出分离或覆盖，且平衡后两侧的极限均无原子。受限边概率和原概率的全变差趋零。以上也适用于只取实画法的情形，平衡用实变换，比较用实矩阵运动。

在任意收敛子列同时带上固定多个有界范数的 $\mathcal V$ 向量。固定高阶矩界保证涉及的二、三、四阶矩收敛。极限中 $P,Q$ 仍为秩一投影，
$$
                    \mathbb E P=\mathbb E Q=I/3,\qquad PQ=0
                      \quad\text{几乎处处}.
$$
全记录上有尖锐的 $3/2$ 双线性不等式。任意中心化实函数有
$$
          |\mathbb E fg|\le(\mathbb E f^2+\mathbb E g^2)/4.           \tag{4}
$$
达到负等号时称为负配对，正等号时称为正配对。负配对有 $\mathbb E[g\mid\text{左}]=-f/2$ 及对偶式，由对 (4) 作任意有界的加法变分得到。正配对同理。因而各自构成线性空间，相应的左右二阶混合矩相等。$E$ 中单位有界的读数在极限中都是负配对，这是由谱窗和 [1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#main) 的算子界得到的。由 (3)，$Z$ 也逐分量满足此条件。

若三对均为正配对，左、右三阶混合矩之和为零。确实，对单对 $f,g$ 在尖锐不等式中代入 $|1+tf|,|1+tg|$，左端可下估为 $\mathbb E(1+tf)(1+tg)$。二阶项相等，比较正负 $t$ 的三阶项即得单对结论，再极化。三阶 Taylor 余项除以 $|t|^3$ 受三次绝对矩控制，本篇各处均有足够矩。于是三对均为负配对时，左右三阶混合矩**相等**。对复矩阵逐实分量使用，允许共轭和取迹。

<a id="gap"></a>

## 3　法向二阶导数有统一负上界

把 $Z$ 投影到 $\mathcal V$，再按原半径归一，记作 $Z_0$。其距离 $Z$ 为 $o(1)$。因为
$$
      (P-I/3)^2=(P-I/3)/3+2I/9
$$
及右端的对应式，$Z_0$ 上球面梯度为 $o(1)$，径向乘子为 $1/3+o(1)$。这里及以下在三次积分中替换一项只用其二阶误差和另两项的四阶矩。对无迹反 Hermite 矩阵 $C$，轨道切向为 $[C,Z_0]$。从 $C$ 到切向的最小奇异值有统一正下界。否则极限中一个非零的此类矩阵几乎处处与 $P$ 可交换。其方向必在有限多个正交特征空间内。维数三且非标量，必有一维特征空间，均值 $I/3$ 迫使该方向有正质量，矛盾。

在球面上，单位切向 $H=(H_1,H_2)$ 的二阶导数为
$$
               2\operatorname{av}\operatorname{tr}
                       ((P,Q)H^2)-1+o(1).                           \tag{5}
$$
设在正交于轨道的方向上没有所称负上界。取其中使 (5) 的主项最大的 $H$，把所有记录一同取极限。以下用 $H,K$ 表示这对极限矩阵，记
$$
 \begin{aligned}
   a&=\mathbb E\operatorname{tr}(PH^2)=\mathbb E\operatorname{tr}(QK^2)
                                                               \ge 1/2,\\
   D_0&=\mathbb E PH=\mathbb E QK,\qquad p=\operatorname{tr}(PH),
                        \quad q=\operatorname{tr}(QK).
 \end{aligned}                                                       \tag{6}
$$
二、三阶配对律保证两端相等，且 $\mathbb E\|H\|_{\rm F}^2=\mathbb E\|K\|_{\rm F}^2=1$。垂直于半径给出 $\operatorname{tr}D_0=0$，垂直于全部轨道方向给出 $D_0=D_0^*$。

极限中的主特征方程给出
$$
        (PH+HP-2aH,\ QK+KQ-2aK)\ \perp\ \mathcal V                 \tag{7}
$$
的极限意义，即对任意有界范数的有限表测试取极限。说明这一点。在半径和轨道的正交补中，式 (7) 由最大值变分得到。对于半径，使用 $P^2=P$ 和 $\mathbb E p=0$ 即得。对于轨道，使用
$$
       P[C,P]+[C,P]P=[C,P]
$$
及切向正交性。投影到这些固定维方向的系数有界，因其标架有一致下界。因而可以用整个空间来测 (7)。

**第一项检验。** 置 $\phi=\operatorname{tr}(PD_0)$，$\psi=\operatorname{tr}(QD_0)$，$u=\|D_0\|_{\rm F}^2$。用
$$
              PD_0+D_0P-\tfrac23 D_0-\tfrac23\phi I
$$
及右端的对应式测试 (7)。它是 $Z$ 的固定线性像，有限表可用 $Z_0$ 代入。令 $v=\mathbb E p\phi=\mathbb E q\psi$。用 $PHP=pP$ 展开，得到
$$
      (2-4a)u+2v-\tfrac43 u-\tfrac43 v=0,
                     \qquad v=(6a-1)u .                            \tag{8}
$$

**第二项检验。** 置
$$
                    A=(2P-I)H,\qquad B=(2Q-I)K .
$$
左右均方范数均为一，均值都为 $2D_0$。由 $PQ=0$ 以及 $H,K$ 的负配对，
$$
                \mathbb E\operatorname{Re}\operatorname{tr}(A^*B)
                                   =2a-1/2 .                        \tag{9}
$$
考察去均值后的矩阵对。其距 (4) 正等号的亏损为
$$
                   \tfrac12(1-4u)-(2a-\tfrac12-4u)
                                   =1-2a+2u .                       \tag{10}
$$
亏损至少为投到任一个负配对方向的平方范数。确实，以两侧平均内积计，负配对方向的亏损恰为其范数平方，双线性交叉项因条件期望关系而消失，余量亏损非负。

若 $u>0$，取负配对 $(\phi I,\psi I)$。其范数平方至多 $u$，因为 $\phi^2\le\operatorname{tr}(PD_0^2)$ 及均值条件。与中心化的 $(A,B)$ 的内积为 $2v$。由 (8)–(10)，
$$
                 2u\ge 1-2a+2u\ge 4v^2/u\ge16u ,
$$
矛盾。故 $u=0$，且正亏损非负迫使 $a=1/2$。

**最后的等号。** 此时 $(A,B)$ 是正配对。取三对正配对
$$
             (A,B),\qquad(P-I/3,I/3-Q),\qquad (H,-K).
$$
三阶变分给出
$$
 0=\mathbb E\operatorname{Re}\operatorname{tr}\big(A^*(P-I/3)H\big)
     +\mathbb E\operatorname{Re}\operatorname{tr}\big(B^*(Q-I/3)K\big)
   =2(1+a)/3 .
$$
最后用 $(2P-I)(P-I/3)=(P+I)/3$。矛盾，故 (5) 在整个法向球面空间有统一负上界。此证明无须把复旗标的极限律分类。

<a id="critical"></a>

## 4　取到精确临界轨道

在 $Z_0$ 处球面法向切空间的小球上用图
$$
                  h\longmapsto
       \sqrt{1-\|h\|^2/\|Z_0\|^2}\, Z_0+h .
$$
三阶导数按算子范数有界，与维数无关。故在固定的小球内限制函数 Hessian 仍严格负定。中心梯度为 $o(1)$，最大值在内点且唯一，位移为 $o(1)$。该点的轨道切向与局部切片的切向仍互补，因原来的最小奇异值一致有界。群不变性使轨道上导数为零，所以取得的 $W$ 是整个球面的精确临界点，亦即 $T(W,W)=\gamma W$。由连续性 $\gamma=1/3+o(1)$。在临界点处群方向属于 Hessian 核，法向负上界由连续性保持。

固定小半径内没有另一临界轨道。可在 $W$ 处重取同类切片，对邻近轨道先在紧群中选距 $W$ 最近的代表。对群作变分知该代表垂直于 $W$ 的轨道切向，故落在此切片中，唯一性即证。原画法的固定比较半径也保证不同覆盖代表给出相隔固定距离的轨道。

以上沿 $\delta\to0,\ (F/L)/\delta\to0$ 的任意序列成立。对固定精度取 $\delta=C_1 F/L$，$C_1$ 足够大，同样结论由反证取对角序列得到。否则可令 $C_1\to\infty$，逐个选择足够迟的反例使 $\delta\to0$。统一的负上界和半径由第 3 节的反证及固定矩界给出。代入 (2) 得 (1)。$\square$

**计数还差哪一步。** 需要上界的是同一个低维三次型的分离极大轨道数。新方程的二次项带有一次正交投影。它在球面上精确成立，原画法的逐标号定长与交换子方程在这个新点未必成立。因此不能据此直接使用 [1562](1562_removing_the_large_components_of_the_fourth_moment_operator.md#main) 的 $6/13$ 指数。也没有从近似画法得出原关联方程有精确根。

---

<a id="english"></a>
# Separated complex drawings give exact orbits of local maxima of a single low-dimensional cubic

## 1. The statement

Use the graph hypotheses of [Note 1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english). Put $L=\log m$ and $1+\log(2+L)\le F=o(L)$. The two class sizes belong to $m^3e^{\pm F}$, the graph has at least $m^4 e^{-F}$ edges and maximum degree at most $m e^F$, and any $u,v$ vertices on the two sides span at most $e^F((uv)^{2/3}+u+v)$ edges. Vertex fractions $s,t$ span at most $(st)^{11/20}$ of the edges. We consider injectively labelled complex projective drawings with incidences on all specified edges, allowing extra incidences. We also allow the approximate drawings and the comparison precision there.

**Theorem.** There is a real Hilbert space $\mathcal V$ with a symmetric trilinear form $\mathcal T$, determined by the graph and parameters, such that
$$
    d=\dim\mathcal V\le C L^2\exp\big(C(F/L)\log L\big),\qquad
      \mathcal T(U,V,W)=\langle T(U,V),W\rangle .                    \tag{1}
$$
The form is a bounded sum of integrals of products of three linear readings, each bounded from $\mathcal V$ to every fixed $L^p$. The group $\mathrm{SU}(3)$ acts orthogonally and preserves the form. Consider
$$
                    \Phi(W)=\tfrac13\mathcal T(W,W,W),\qquad
                              \|W\|^2=2/3 .
$$
Inequivalent exact drawings can be assigned orbits of local maxima. For approximate drawings one may take a covering family of representatives as required in Note 1635 and assign such an orbit to each. The assigned orbits have a fixed positive separation. On each of them the following hold.

* There is an **exact equation** $T(W,W)=\gamma W$, where $\gamma$ is constant on the orbit and can be required to differ from $1/3$ by less than any given fixed positive amount.
* The kernel of the spherical Hessian consists precisely of the eight orbit directions. All other spherical eigenvalues are at most $-c$ for a uniform $c>0$. A fixed-radius neighborhood of this orbit contains no other critical orbit.
* Some $W$ on the orbit is arbitrarily close at prescribed fixed accuracy, in root mean square on the two marginal spaces, to the two fields of balanced point and normal projections each centered at $I/3$.

The constant in (1) can depend on the two fixed accuracies. For errors tending to zero one can take $d\le L^{2+o(1)}$. For real drawings one may use symmetric real matrices and $\mathrm{SO}(3)$, with orbit dimension three. The passage from the available spectral accuracy to exact solutions changes the equations being solved.

## 2. A common space and the signs in the limit

Use the original marginals $\mu,\nu$ and the restricted edge operator of [Note 1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#english). Denote the compression off constants by $D$ and put
$$
                \mathcal A=\begin{pmatrix}0&D\\ D^*&0\end{pmatrix}.
$$
Use the **average** of the two marginal $L^2$ inner products. Take the eigenspace $E$ of $\mathcal A$ for values at most $-1/2+\delta$, tensored with the real space of traceless Hermitian matrices, to obtain $\mathcal V$. The projections enter with the same sign. Write $\operatorname{av}$ for averaging the two marginal expectations. Set
$$
    \mathcal T(U,V,W)=\operatorname{av}\operatorname{Re}\operatorname{tr}(UVW).
$$
This is symmetric on Hermitian inputs. The map $T$ is the orthogonal projection of the symmetrized matrix product to $\mathcal V$. Use simultaneous unitary conjugation at all labels.

The moments in [Note 1634](1634_a_logarithmic_quantile_correction_for_the_singular_value_count.md#english) apply to the centered singular spaces. In its inverse recursion a unit function has the form $P_\mu T_*g/\theta$ or the dual form, with $\|g\|_2\le1$, $\theta=1/2-\delta$, and $g$ already centered. Removing the constant adds at most $1/\theta$ to the quantile bound and costs only a bounded factor in fixed moment iteration. The dimension bound there thus applies as well. See also [Note 1635, Section 2](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english). Hence
$$
           d\le C L^2\exp(C(F/L+\delta)\log L).                     \tag{2}
$$
First take $\delta\to0$ with $F/L=o(\delta)$. Balance using the restricted probability of Note 1635 and let $P,Q$ be the point and normal projections. For
$$
                         Z=(P-I/3,Q-I/3)
$$
we have $\|Z\|^2=2/3$. Reversing the second sign in [Note 1635, (2)](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english) gives
$$
                    \operatorname{dist}(Z,\mathcal V)^2
                                  \le C F/(\delta L).                \tag{3}
$$
Use the comparison radius there for separation or covering. Both limiting marginals of the balanced directions are diffuse. The restricted and original probabilities have vanishing total variation distance. For real drawings one can balance over the reals and use real matrix motions in the comparison.

Take a joint limit including any fixed number of bounded-norm vectors of $\mathcal V$. Higher fixed moments give convergence of all the moments of orders two through four used below. In the limit $P,Q$ remain rank-one projections,
$$
                     \mathbb E P=\mathbb E Q=I/3,\qquad PQ=0
                       \quad\text{almost surely}.
$$
The full records satisfy the sharp $3/2$ bilinear inequality. For centered real functions this implies
$$
              |\mathbb E fg|\le(\mathbb E f^2+\mathbb E g^2)/4.       \tag{4}
$$
Call equality with negative sign a negative pair and with positive sign a positive pair. A negative pair satisfies $\mathbb E[g\mid\text{left}]=-f/2$ and the dual relation by additive variations in (4) against arbitrary bounded functions. Positive pairs have the opposite signs. Each class is linear and corresponding mixed second moments agree on the two sides. Bounded-norm readings in $E$ give negative pairs in the limit by the spectral window and the operator estimate in [Note 1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#english). By (3) this holds componentwise for $Z$.

For three positive pairs, the left and right mixed third moments sum to zero. Indeed, for a single pair insert $|1+tf|,|1+tg|$ in the sharp inequality and bound the left side below by $\mathbb E(1+tf)(1+tg)$. The quadratic orders agree. Comparing cubic terms for the two signs of $t$ gives the single-pair identity, then polarize. The remainder after second order divided by $|t|^3$ is dominated by a constant times the absolute cubes. The required moments are finite here. For three negative pairs the corresponding mixed third moments therefore **agree**. Apply the rules to real components, allowing complex conjugation and traces.

## 3. Strict negativity on the normal directions in the sphere

Project $Z$ to $\mathcal V$ and rescale to the original radius to obtain $Z_0$, at distance $o(1)$ from $Z$. By
$$
        (P-I/3)^2=(P-I/3)/3+2I/9
$$
and the counterpart on the right, the spherical gradient at $Z_0$ is $o(1)$ and the radial multiplier is $1/3+o(1)$. Substituting one factor in a cubic integral uses its second-norm error and the fourth norms of the other two factors. The orbit tangents are $[C,Z_0]$ for traceless skew-Hermitian $C$. This map on $C$ has least singular value bounded below. Otherwise a nonzero limiting matrix of this type commutes with $P$ almost surely. The directions would belong to its finitely many orthogonal eigenspaces. A nonscalar normal matrix in dimension three has a one-dimensional eigenspace, to which the mean $I/3$ assigns positive mass, a contradiction.

On a unit spherical tangent $H=(H_1,H_2)$ the second derivative is
$$
                  2\operatorname{av}\operatorname{tr}
                            ((P,Q)H^2)-1+o(1).                       \tag{5}
$$
Suppose there is no uniform strictly negative upper bound perpendicular to the orbit. Choose $H$ maximizing the main term of (5) on that unit sphere and take a joint limit. Denote the limiting matrices by $H,K$ and put
$$
 \begin{aligned}
   a&=\mathbb E\operatorname{tr}(PH^2)=\mathbb E\operatorname{tr}(QK^2)
                                                              \ge 1/2,\\
   D_0&=\mathbb E PH=\mathbb E QK,\qquad p=\operatorname{tr}(PH),
                        \quad q=\operatorname{tr}(QK).
 \end{aligned}                                                       \tag{6}
$$
The second and third moment rules give the equalities and $\mathbb E\|H\|_{\rm F}^2=\mathbb E\|K\|_{\rm F}^2=1$. Orthogonality to the radius gives $\operatorname{tr} D_0=0$ and orthogonality to the orbit gives $D_0=D_0^*$.

The maximizing eigenvector equation gives
$$
         (PH+HP-2aH,\ QK+KQ-2aK)\ \perp\ \mathcal V                 \tag{7}
$$
in the sense of limits against bounded-norm finite tests. Indeed, this first holds in the orthogonal complement of the radius and orbit by maximization. For the radius use $P^2=P$ and $\mathbb E p=0$. For the orbit use
$$
             P[C,P]+[C,P]P=[C,P]
$$
and tangent orthogonality. Projection to these fixed-dimensional directions uses bounded coefficients by the uniform lower bound on the frame. Thus (7) can be tested on the whole space.

**First test.** Put $\phi=\operatorname{tr}(PD_0)$, $\psi=\operatorname{tr}(QD_0)$ and $u=\|D_0\|_{\rm F}^2$. Test (7) against
$$
                  PD_0+D_0P-\tfrac23 D_0-\tfrac23\phi I
$$
and the corresponding right expression. This is a fixed linear image of $Z$, so use $Z_0$ in the finite test. Set $v=\mathbb E p\phi=\mathbb E q\psi$. Using $PHP=pP$ gives
$$
       (2-4a)u+2v-\tfrac43 u-\tfrac43 v=0,
                        \qquad v=(6a-1)u .                         \tag{8}
$$

**Second test.** Put
$$
                      A=(2P-I)H,\qquad B=(2Q-I)K .
$$
Both have second norm one and mean $2D_0$. Using $PQ=0$ and the negative pairing of $H,K$ gives
$$
              \mathbb E\operatorname{Re}\operatorname{tr}(A^*B)
                                   =2a-1/2 .                        \tag{9}
$$
After centering, the deficit from positive equality in (4) is
$$
                   \tfrac12(1-4u)-(2a-\tfrac12-4u)
                                   =1-2a+2u .                       \tag{10}
$$
The deficit dominates the squared norm of the projection onto any negative pair. In the averaged inner product such a direction has deficit equal to its squared norm, the cross terms vanish by the conditional expectation relations, and the rest has nonnegative deficit.

If $u>0$, take the negative pair $(\phi I,\psi I)$. Its squared norm is at most $u$ since $\phi^2\le\operatorname{tr}(PD_0^2)$ and the mean is isotropic. Its inner product against the centered $(A,B)$ is $2v$. By (8)–(10),
$$
                  2u\ge 1-2a+2u\ge 4v^2/u\ge16u ,
$$
a contradiction. Thus $u=0$, and nonnegativity of the deficit forces $a=1/2$.

**The remaining equality.** Now $(A,B)$ is a positive pair. Use the three positive pairs
$$
              (A,B),\qquad(P-I/3,I/3-Q),\qquad (H,-K).
$$
The third variation gives
$$
 0=\mathbb E\operatorname{Re}\operatorname{tr}\big(A^*(P-I/3)H\big)
     +\mathbb E\operatorname{Re}\operatorname{tr}\big(B^*(Q-I/3)K\big)
   =2(1+a)/3 .
$$
Here $(2P-I)(P-I/3)=(P+I)/3$. This contradiction proves uniform negativity in (5) on the entire normal space in the sphere, without a classification of complex flag laws.

## 4. Exact critical orbits

On a small ball in the normal tangent space at $Z_0$ use the chart
$$
                     h\longmapsto
       \sqrt{1-\|h\|^2/\|Z_0\|^2}\, Z_0+h .
$$
Third derivatives in operator norm are bounded independently of dimension. On a fixed small ball the Hessian of the restriction thus remains strictly negative definite. The gradient at the center is $o(1)$, so the maximum lies in the interior, is unique and has displacement $o(1)$. The tangent to the orbit and the tangent to this local slice remain complementary there by the uniform lower bound on the original frame. Invariance gives zero derivative along the orbit. Hence this $W$ is a critical point on the whole sphere, that is, $T(W,W)=\gamma W$. Continuity gives $\gamma=1/3+o(1)$. At the critical point the group tangents belong to the Hessian kernel and the strict negative upper bound persists on the normal directions.

No other critical orbit meets a fixed small neighborhood. Take a new slice at $W$ and on any nearby orbit choose a closest representative by compactness of the group. Varying the group shows this representative is perpendicular to the orbit tangents at $W$. It therefore belongs to the slice, where uniqueness applies. The fixed comparison radius of the original drawings gives fixed separation for the orbits of distinct covering representatives.

This holds on every sequence with $\delta\to0$ and $(F/L)/\delta\to0$. For fixed accuracy take $\delta=C_1 F/L$ with $C_1$ sufficiently large. The assertion follows by a diagonal contradiction, taking $C_1\to\infty$ and choosing counterexamples late enough that $\delta\to0$. The uniform gap and radius are supplied by Section 3 and the fixed moment bounds. Substitution in (2) gives (1). $\square$

**Remaining counting problem.** The unknown is the number of separated orbits of local maxima for the same low-dimensional cubic. Its quadratic equation includes an orthogonal projection in the quadratic term. The original pointwise length and commutator identities need not hold at the new critical point. This leaves a gap to the $6/13$ exponent in [Note 1562](1562_removing_the_large_components_of_the_fourth_moment_operator.md#english). The argument also gives no exact root of the original incidence equations for an approximate drawing.
