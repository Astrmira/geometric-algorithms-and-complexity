# 1410　保持所有射影均匀分布的条件期望

2026-12-24 UTC · 手册第 2 问 · [关联测度](1409_the_sharp_flag_inequality_identifies_the_whole_real_incidence_law.md#main) · [English proof](#english)

<a id="main"></a>

## 1　实射影平面上的一个算子判据

让 $X,X'$ 分别有实射影平面上的均匀分布 $\sigma$，联合分布任意。用单位向量表示方向，令
$$
           M f(x')=\mathbb E[f(X)\mid X'=x'].
$$
反向算子记为 $M^*$。设两算子都把下列族映入自身
$$
           P_S(x)=(\det S)^{1/2}(x^\top Sx)^{-3/2},\qquad S>0 .       \tag{1}
$$
$S$ 取实对称正定阵，每次输出矩阵允许依赖于输入。

**定理。** 要么 $X$ 与 $X'$ 独立，要么有同一个正交矩阵 $O$ 使 $X'=[OX]$ 几乎处处。只需分别在单位阵附近检验假设。

## 2　最高次项的乘法法则

记 $V_k$ 为球面上次数至多 $2k$ 的偶多项式限制空间，可唯一写为 $2k$ 次齐次式的限制，用 $x^\top x$ 补次。记 $q_H=x^\top Hx$，$H$ 为任意实对称阵。假设给出
$$
           M(1+tq_H)^{-3/2}=(1+q_{J(t)})^{-3/2}                     \tag{2}
$$
对充分小实 $t$ 成立，正标量已吸入矩阵。$J(0)=0$ 且 $J$ 解析。事实上左边在 $L^\infty$ 中解析且靠近一，取 $-2/3$ 次幂减一后始终属于有限维闭空间 $V_1$，其六个系数因而解析。

比较一次项得到 $M q_H=q_{A H}$，$A$ 是对称阵上的线性映射，$A I=I$，且保持迹。比较 $k$ 次项得到
$$
                    M(q_H^k)-q_{AH}^k\in V_{k-1}.                    \tag{3}
$$
因为使用 $J$ 中二阶或更高的系数时至多剩下 $k-1$ 个二次型，二项式展开的第 $k$ 个系数非零。极化表明 $M$ 保持每个 $V_k$，反向也一样。因此它保持每个正交差空间 $W_k=V_k\ominus V_{k-1}$，$W_0=V_0$。

<a id="null"></a>

## 3　只需四次项就能确定二次型的作用方向

以迹配对取 $A$ 的转置 $B$，按复线性延拓。对任意 $z\in\mathbb C^3$ 满足 $z^\top z=0$，以四次齐次代表在 $z$ 求值。因低次项补次后含 $z^\top z$，由 (3) 的 $k=2$ 极化得到
$$
           M(q_H q_K)(z)=\operatorname{tr}(H B(zz^\top))
                              \operatorname{tr}(K B(zz^\top)).
$$
取产生 $x_i x_j$ 的二次型。由于 $x_i x_j x_l x_r$ 在四个指标的所有置换下不变，矩阵 $B(zz^\top)$ 所有二阶子式均为零。它还是无迹的，因为 $AI=I$。

下面给出所需线性分类。在五维无迹对称阵空间中，非零 $zz^\top$ 的射影像为一条四次有理正规曲线。确实可写
$$
               z=(s^2-t^2,\ \mathrm i(s^2+t^2),\ 2st)^\top ,
$$
其两两乘积张成全部二元四次式。$B$ 将该曲线映到自身，允许部分取零，因为非零无迹对称秩一阵仍是这样的外积。

若不恒为零，五个四次坐标约去最大公因子，给出射影直线至该曲线的映射。像不可能是单点，否则该点为实共轭不变的无迹秩一方向，而实对称无迹秩一阵不存在。用上面参数读回，得到由两个无公因子的同次二元式定义的非常值映射。具体地，在四次单项式坐标下取相邻两项之比并约分。若读回映射次数为 $d$，其四次单项式仍无公因子，故 $4d\le4$。所以 $d=1$ 且原五项没有公共非常数因子。

该一次代换在二元二次式基上由某个可逆 $3$ 阶阵 $R$ 实现。它保持 $z^\top z=0$ 的二次曲线，故 $R^\top R$ 为非零标量阵，由二次式在上述参数下的唯一线性关系可见。缩放到正交。由于 $B$ 实，其在二次曲线上的作用与共轭交换。故 $R$ 和 $\bar R$ 射影作用相同，四个不同的曲线点已是标架。选一个非零矩阵元归一为一，便得到实矩阵，再按正数缩放到正交。对两种给出同一射影像的无公因子四次坐标，比例只能是常数。曲线张成全空间，故在无迹阵上
$$
                        B(H)=c R H R^\top,\qquad c\in\mathbb R .
$$
恒零情形对应 $c=0$。改变一次正交坐标后，$A$ 在无迹阵上就是乘 $c$。由 (3) 在 $V_k/V_{k-1}$ 及正交差空间上的结论，
$$
                             M|_{W_k}=c^k I\qquad(k\ge1).           \tag{4}
$$
这里 $q_{AH}-c q_H$ 在球面上是常数。

<a id="third"></a>

## 4　三阶展开排除中间的所有系数

取 $u=x_3^2$。均匀球面上 $\mathbb E u^j=1/(2j+1)$。由 (4) 得
$$
 \begin{aligned}
 M u &= c u+(1-c)/3,\\
 M u^2 &= c^2u^2+\tfrac67 c(1-c)u+\text{常数},\\
 M u^3 &= c^3u^3+\tfrac{15}{11}c^2(1-c)u^2+\text{一次以下}.
 \end{aligned}                                                        \tag{5}
$$
例如正交多项式 $35u^2-30u+3$ 和 $231u^3-315u^2+105u-5$ 分别落在 $W_2,W_3$ 中。检验正交性只需先绕第三轴平均低次式，再代入上面的矩。

将 (2) 用于 $q_H=u$。写右边括号为 $1+tJ_1+t^2 J_2+t^3 J_3+\cdots$，每个 $J_i$ 都是球面二次型。左边各阶系数绕第三轴不变，故这些 $J_i$ 均为 $u$ 的仿射函数。二项式系数依次为 $-3/2,15/8,-35/16$。有
$$
 J_1=M u,\qquad J_2=\tfrac54(J_1^2-M u^2)
                    =-\tfrac5{21}c(1-c)u+\text{常数}.
$$
再比较 $t^3u^2$ 得
$$
 -\tfrac{35}{16}\tfrac{15}{11}\,c^2(1-c)
       =\left(-\tfrac{25}{28}-\tfrac{35}{16}\right)c^2(1-c).
$$
两系数差为 $15/154$，所以 $c=0$ 或 $1$。第一种情形 $M$ 只取均值，第二种为恒等。偶多项式在射影平面连续函数中稠密，独立性或射影方向几乎处处相等随即成立。恢复正交坐标即得定理。$\square$

<a id="english"></a>

## English proof

Let $X,X'$ be uniform real projective directions in dimension three. Assume both conditional expectations preserve the family $P_S$ in (1) for $S$ near the identity. Then the directions are independent or related almost surely by an orthogonal transformation.

Use the restrictions $V_k$ of even polynomials of degree at most $2k$, homogenizing with $x^\top x$. Absorb scalars in the matrix of the output in (2). Its entries depend analytically on $t$ because raising the left hand side to the power $-2/3$ is analytic near one in the bounded function norm and gives a quadratic form. First order defines a unital trace preserving linear map $A$ on symmetric matrices. At order $k$ the leading term gives (3). Polarization and the reverse operator imply invariance of every orthogonal difference space $W_k$.

Let $B$ be the trace transpose of $A$. Evaluate the fourth degree identity on a complex null vector $z$. Polarizing it shows that the four-index tensor formed by squaring $B(zz^\top)$ is invariant under every permutation of its indices. Thus this symmetric traceless matrix has rank at most one. The projective locus of these matrices is a rational normal quartic, as seen by the parametrization in Section 3. Its span is the entire traceless space. A real linear map carrying this curve into itself or zero either vanishes there or induces a nonconstant map of the parameter line. A constant projective image would give a real traceless symmetric rank-one matrix. After cancellation of common factors, a map of degree $d$ on parameters gives coprime coordinates of degree $4d$. Thus $d=1$. The linear substitution acts on the three quadratic coordinates by a projective matrix preserving the null conic. It is real up to scalar since its action commutes with conjugation and four distinct conic points form a frame. It rescales the quadratic form and can be normalized to be real orthogonal. The two coprime quartic lists differ by a scalar. This proves the classification of $B$ and hence of $A$.

Rotate once. The action on traceless forms is multiplication by $c$ and (3) gives (4). For $u=x_3^2$, the moments $1/(2j+1)$ give (5) by orthogonalization. In (2) all coefficients inside the power on the right are affine in $u$ by rotational symmetry. The first two are $J_1=Mu$ and $J_2=(5/4)(J_1^2-Mu^2)$. Comparing the coefficient of $t^3u^2$ gives $(15/154)c^2(1-c)=0$. Thus the conditional operator is averaging or the identity on every even polynomial. Density proves the assertion.
