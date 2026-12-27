# 1837　复射影平面的尖锐旗标不等式及无原子极限的完整分类

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [实分类](1409_the_sharp_flag_inequality_identifies_the_whole_real_incidence_law.md#main) · [复矩形界](1836_a_rectangle_bound_on_complex_flags_forces_full_density_or_real_forms.md#main) · [联合独立](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#main) · [分离画法](1838_rowwise_polynomial_tests_for_complex_drawings_including_conjugates.md#main) · [有限核验](../experiments/handbook_20261223/complex_flags_and_radial_constants.py) · [English proof](#english)

<a id="main"></a>

## 1　平衡后只有两型

设 $p,q$ 是 $\mathbb C^3$ 中的单位向量，分别表示点及直线的 Hermite 法向，各自模去单位相位。令 $P=pp^*,Q=qq^*$。概率律 $\lambda$ 满足 $p^*q=0$，两边缘 $\mu,\nu$ 都无原子。对全体有界非负可测函数要求
$$
               \int f(P)g(Q)\,d\lambda
                   \le\|f\|_{L^{3/2}(\mu)}\|g\|_{L^{3/2}(\nu)}.        \tag{1}
$$

**定理。** 全部这样的概率律恰为以下两份概率的共同射影像。即取可逆复矩阵 $A$，点乘 $A$，法向乘 $A^{-*}$，两端各自归一。

1. 实均匀旗标。先取实球面均匀方向，再在其垂直实平面内取均匀方向。
2. 复均匀旗标。先取复单位球面均匀方向，再在其垂直复平面内取均匀方向。

若 $\int P\,d\mu=I/3$，矩阵可取酉矩阵。特别地，由 [1835 定理 2](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#main)，同一对完整记录中的任意固定多份平衡无原子坐标，按固定酉或反酉变换分组后，每组选一份就联合独立。每组可以有自己的域类型。

<a id="integral"></a>

## 2　复均匀律的最佳常数

记复均匀旗标律为 $\lambda_0$，两端的均匀概率为 $\sigma$。先证其满足 (1) 并确定全部非零非负取等对。用仿射图 $z=(x,y)\in\mathbb C^2$ 和直线 $y=sx+b$，$s,b\in\mathbb C$。积分一律用实 Lebesgue 测度，$W=1+|s|^2+|b|^2$。两边缘和给定线后的点律分别为
$$
   \frac{2\,dz}{\pi^2(1+|z|^2)^3},\qquad
   \frac{2\,ds\,db}{\pi^2 W^3},\qquad
   \frac{W\,dx}{\pi(1+|x|^2+|sx+b|^2)^2}.
$$
前两式用独立复高斯分量之比得到。末式在正交基中是复射影直线的通常面积密度，换到基 $(1,s,0),(0,b,1)$ 时出现 Gram 行列式 $W$。

写 $h(z)=f([z:1])/(1+|z|^2)^2$，这里及下文允许直接在方向上写函数。取
$$
                   Rh(s,b)=\int_{\mathbb C}h(x,sx+b)\,dx .
$$
条件平均为 $W Rh/\pi$。由对偶性，所需估计等价于
$$
               \int_{\mathbb C^2}(Rh)^3\,ds\,db
                 \le 2\pi\left(\int_{\mathbb C^2} h^{3/2}\,dz\right)^2.
                                                                         \tag{2}
$$

展开左端，在三次横坐标中取 $x,x',x''$，用 $x''=t x+(1-t)x'$。由 $(s,b)$ 换成两点纵坐标的实雅可比绝对值是 $|x-x'|^2$，恰与 $t$ 换到 $x''$ 的因子抵消。可略去 $x=x'$。故左端等于
$$
    \int_{\mathbb C}\iint_{\mathbb C^2\times\mathbb C^2}
            h(z)h(w)h(tz+(1-t)w)\,dz\,dw\,dt .                     \tag{3}
$$
对固定 $t\ne0,1$，两个复数乘法都是实四维相似变换。先把 $tz,(1-t)w$ 作为变量，再用 Riesz 重排不等式，得把三个 $h$ 同时换成球对称递减重排后 (3) 不减。下文还用 [Burchard 关于集合的取等定理，第 1 定理](https://www.math.utoronto.ca/almut/preprints/riesz.pdf#page=3)（[期刊版](https://annals.math.princeton.edu/articles/13260)）。非有界输入可用分层积分，全部被积函数非负。

## 3　径向估计及其取等

设 $h(z)=H(|z|^2)$，$U(t)=\int_t^\infty H(v)\,dv$。配方后
$$
        Rh(s,b)=\frac{\pi}{1+|s|^2}U\left(\frac{|b|^2}{1+|s|^2}\right).
$$
故 (2) 左端为 $\pi^5\int_0^\infty U^3$，右端为 $2\pi^5(\int_0^\infty t H(t)^{3/2}\,dt)^2$。下面给出所用的一维尖锐估计
$$
                  \int_0^\infty U^3
                      \le 2\left(\int_0^\infty t H^{3/2}\right)^2      \tag{4}
$$
的推导。它是 Bliss 不等式的一个特例。

置 $u(r)=U(r^3)$。两项 $\int r^2u^3$ 和 $\int r^2|u'|^{3/2}$ 分别是 $\int U^3$ 的 $1/3$ 倍和 $\int tH^{3/2}$ 的 $\sqrt3$ 倍。先取非零输入使第一项有限且 (4) 右端有限，归一第一项到一。令 $v(s)=c/(1+s^3)$ 也满足 $\int s^2v^3=1$。按从小到大的分位数，把 $r^2u^3dr$ 送到 $s^2v^3ds$，传送函数为 $T$。在 $u>0,\ r>0$ 的区间内部有
$$
                   v(T)^3T^2T'=u^3r^2 .
$$
这里累积分布在内点导数为正，$u$ 局部绝对连续。由算术几何平均、分部积分及 Hölder，
$$
 \begin{aligned}
     \int v^2s^2\,ds
       &=\int u^2 r^2\big((T/r)^2T'\big)^{1/3}\,dr\\
       &\le \frac23\int u(-u')T r^2\,dr\\
       &\le \frac23\left(\int |u'|^{3/2} r^2\,dr\right)^{2/3}
                   \left(\int v^3s^5\,ds\right)^{1/3}.               \tag{5}
 \end{aligned}
$$
具体地，在 $T<M$ 处先将第一行被积量上估为 $u^2(r^2 T)'/3$，再把导数内 $T$ 换为 $\min(T,M)$ 后在全轴积分。若支撑有有限右端，越过端点后就用 $M$。边界项为零，因为单调性和可积性给出两端 $r^3u^3\to0$。最后让 $M\to\infty$。由此取等也要求几乎处处 $T'=T/r$。末项的 $s$ 积分有限。

$u=v$ 时各处取等。此时 $U$ 正比于 $(1+t)^{-1}$，$H$ 正比于 $(1+t)^{-2}$，两份未放大积分都是 $1/2$，给出 (4) 的常数。一般输入先用 $H$ 的有界紧支撑递增截断，再用单调收敛，故右端有限时 $\int U^3$ 有限，上述取等论证也适用。取等时 $T$ 必为伸缩，$u$ 的正支撑不能有有限右端，换回得全部非零取等型 $H(t)=c_1(c_2+t)^{-2}$，$c_1,c_2>0$。

<a id="equality"></a>

## 4　重排等号给出 Hermite 二次型

若 (2) 取等且 $h\ne0$，则重排为上节所求函数。令 $E_a=\{h>a\}$。在正的非平凡层值区间内，体积和对应球半径连续，$E_a$ 也按对称差测度连续。对几乎每个 $t$，(3) 中重排取等。固定这样一个非实 $t$，要求 $\arg t$ 与 $\pi$ 之比为无理数。对几乎每个层值三元组，集合
$$
                            tE_a,\quad(1-t)E_b,\quad E_c
$$
在集合重排中取等。由分层积分中亏损非负可知此事。集合泛函对有限测度且体积局部有界的集合按对称差测度连续，逐项改一个集合即可验证。因此对区间内的**每个**三元组都取等。

先令 $a=b=c$。因为 $|t|,|1-t|,1$ 满足严格三角不等式，Burchard 定理说明三集合在忽略零集后都是同一中心椭球的正伸缩和平移，第三个中心为前两个之和。故归一化形状在乘 $t/|t|$ 后保持，由稠密性在所有复相位下保持。这迫使实二次型与乘 $\mathrm i$ 可交换，即椭球由正定 Hermite 型给出。再固定 $b=c$，令 $a$ 在其附近变化，仍有严格三角不等式。形状相同，中心关系为 $t z_a+(1-t)z_b=z_b$，故中心也相同。由区间连通性，对所有层都用同一形状和中心。恢复函数得
$$
                   h(z)=c\big(1+(z-z_0)^*H_0(z-z_0)\big)^{-2}
                            \quad(H_0>0)
$$
几乎处处成立。反之归一化后在单位代表上恰为
$$
                      f(p)=|A p|^{-4},\qquad
                      g(q)=|A^{-*}q|^{-4},\qquad |\det A|=1 .       \tag{6}
$$
第一式由齐次化得到，第二式由对偶 Hölder 取等唯一决定。由 [1835 第 2 节](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#negative) 两函数各有 $3/2$ 范数一，乘积积分为一，故确实取等。

## 5　从密度到旗标律

由 [1836](1836_a_rectangle_bound_on_complex_flags_forces_full_density_or_real_forms.md#main)，(1) 只允许一份全维绝对连续律，或一份支承于某个实型的律。后者换到实坐标用 [1409](1409_the_sharp_flag_inequality_identifies_the_whole_real_incidence_law.md#main) 即得所列形式。对前者写
$$
            d\lambda=r\,d\lambda_0,\quad d\mu=u\,d\sigma,\quad
                           d\nu=v\,d\sigma .
$$
取 (6) 中 $A=\operatorname{diag}(\epsilon,1,\epsilon^{-1})$。如 [1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#negative)，权重 $fg\lambda_0$ 及其边缘同时集中到一面旗标和两个端点。用共同酉变换旋转这三个核，在 (1) 中使用相应的两函数。旋转参数取 Haar 概率时，三个核对 $r,u,v$ 的积分均在 $L^1$ 中收敛到旋转中心的相应函数值。对连续函数是一致收敛，普通 $L^1$ 函数用连续逼近和旋转平均还原均匀律得到。沿共同子列有
$$
                r(P,Q)\le u(P)^{2/3}v(Q)^{2/3}
                         \quad\lambda_0\text{ 几乎处处}.
$$
积分，左端为一，右端由刚证的 (1) 对均匀律的版本至多为一。故等号成立，且 $u^{2/3},v^{2/3}$ 是 (6) 的一对。$fg\lambda_0$ 是用 $A^{-1}$ 在点端、$A^*$ 在法向端共同变换后的均匀律。确实，点端密度为 $f^{3/2}$，给定点后在其垂直平面上的密度为 $g/f^{1/2}$，后式由第 2 节的二维换基或 [1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#negative) 的压缩行列式得到。反向两型射影像都满足 (1)，因为不等式在两侧可逆换元下保持。

最后若矩阵 $B$ 把其中一份均匀律的点变成平衡点，写 $S=B^*B$。在实型也允许 $S$ 有虚部。取 $S$ 的最大特征值 $s$ 和单位特征向量 $e$。对原均匀方向 $p$，
$$
           \frac{s|e^*p|^2}{p^*S p}\ \ge\ |e^*p|^2 .
$$
两边期望均为 $1/3$，左端由测试方向 $Be/\sqrt s$ 得到。若 $S$ 非标量，两型的均匀方向都几乎必既不垂直于 $e$ 又不在最大特征空间，导致严格不等式。因此 $B$ 为酉矩阵的标量倍数。$\square$

本篇分类是极限结论。不能据此把一个有限复画法直接置于某个精确实型，也不能从固定份数的独立性推断全部复嵌入的数量。

---

<a id="english"></a>
# The sharp flag inequality on the complex projective plane and classification of all diffuse limits

## 1. Two types after balancing

Unit vectors $p,q\in\mathbb C^3$ represent the point and the Hermitian line normal, each modulo phase. Put $P=pp^*,Q=qq^*$. A probability $\lambda$ is supported on $p^*q=0$ with diffuse marginals $\mu,\nu$. Require for all bounded nonnegative measurable functions
$$
                 \int f(P)g(Q)\,d\lambda
                  \le\|f\|_{L^{3/2}(\mu)}\|g\|_{L^{3/2}(\nu)}.        \tag{1}
$$

**Theorem.** All such laws are precisely the common projective images of the following two probabilities. Use any invertible complex $A$ on points and $A^{-*}$ on normals, renormalizing the two unit vectors.

1. The real uniform flag. Take a uniform real unit direction and a uniform direction in its real perpendicular plane.
2. The complex uniform flag. Take a uniform complex unit direction and a uniform direction in its complex perpendicular plane.

If $\int P\,d\mu=I/3$, the matrix may be taken unitary. In particular by [Note 1835, Theorem 2](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english), for any fixed number of balanced diffuse coordinates on common full records, grouping by fixed unitary or antiunitary maps and taking one representative per group gives jointly independent flags. The types can vary among the groups.

## 2. Best constant for the complex uniform law

Denote the complex uniform law by $\lambda_0$ and the uniform marginal on either side by $\sigma$. We first prove (1) for this law and classify its nonzero nonnegative equality pairs. Use the chart $z=(x,y)\in\mathbb C^2$ with lines $y=sx+b$, $s,b\in\mathbb C$. All coordinate integrals use real Lebesgue measure. Put $W=1+|s|^2+|b|^2$. The two marginal laws and the conditional point law given the line are
$$
   \frac{2\,dz}{\pi^2(1+|z|^2)^3},\qquad
   \frac{2\,ds\,db}{\pi^2 W^3},\qquad
   \frac{W\,dx}{\pi(1+|x|^2+|sx+b|^2)^2}.
$$
The first two follow from ratios of independent complex Gaussian entries. For the third start with the usual projective line density in an orthonormal basis. The basis $(1,s,0),(0,b,1)$ gives the Gram determinant $W$.

Write $h(z)=f([z:1])/(1+|z|^2)^2$, allowing functions directly on directions, and put
$$
                         Rh(s,b)=\int_{\mathbb C}h(x,sx+b)\,dx .
$$
The conditional average is $W Rh/\pi$. By duality the desired estimate becomes
$$
                \int_{\mathbb C^2}(Rh)^3\,ds\,db
                  \le 2\pi\left(\int_{\mathbb C^2} h^{3/2}\,dz\right)^2.
                                                                         \tag{2}
$$

Expand the left side with three abscissae $x,x',x''$, using $x''=t x+(1-t)x'$. The absolute real Jacobian from $(s,b)$ to the first two ordinates is $|x-x'|^2$, cancelling exactly the factor from $t$ to $x''$. Discard the null set $x=x'$. The left side is
$$
      \int_{\mathbb C}\iint_{\mathbb C^2\times\mathbb C^2}
            h(z)h(w)h(tz+(1-t)w)\,dz\,dw\,dt .                     \tag{3}
$$
For fixed $t\ne0,1$ both complex multiplications are real similarities in dimension four. Change variables to $tz,(1-t)w$ and apply the Riesz rearrangement inequality. Replacing all three copies of $h$ by its spherical decreasing rearrangement cannot decrease (3). We also use [Burchard's equality theorem for sets, Theorem 1](https://www.math.utoronto.ca/almut/preprints/riesz.pdf#page=3) ([journal version](https://annals.math.princeton.edu/articles/13260)). Use layer integrals for unbounded inputs, with all integrands nonnegative.

## 3. The radial estimate and equality

Suppose $h(z)=H(|z|^2)$ and set $U(t)=\int_t^\infty H(v)\,dv$. Completing the square gives
$$
            Rh(s,b)=\frac{\pi}{1+|s|^2}U\left(\frac{|b|^2}{1+|s|^2}\right).
$$
The two sides of (2) become $\pi^5\int_0^\infty U^3$ and $2\pi^5(\int_0^\infty t H(t)^{3/2}\,dt)^2$. We give the argument for the needed sharp one-dimensional estimate, a special case of the Bliss inequality,
$$
                   \int_0^\infty U^3
                       \le 2\left(\int_0^\infty t H^{3/2}\right)^2 .    \tag{4}
$$

Put $u(r)=U(r^3)$. Then $\int r^2u^3$ and $\int r^2|u'|^{3/2}$ equal $\frac13\int U^3$ and $\sqrt3\int tH^{3/2}$, respectively. First take nonzero inputs with both finite and normalize the first integral to one. Let $v(s)=c/(1+s^3)$ also have $\int s^2v^3=1$. Transport $r^2u^3dr$ monotonically to $s^2v^3ds$ by matching quantiles, with transport function $T$. On the interior where $u>0,\ r>0$ we have
$$
                      v(T)^3T^2T'=u^3r^2 .
$$
The distribution functions have positive derivatives there and $u$ is locally absolutely continuous. By the arithmetic-geometric mean inequality, integration by parts and Hölder,
$$
 \begin{aligned}
     \int v^2s^2\,ds
       &=\int u^2 r^2\big((T/r)^2T'\big)^{1/3}\,dr\\
       &\le \frac23\int u(-u')T r^2\,dr\\
       &\le \frac23\left(\int |u'|^{3/2} r^2\,dr\right)^{2/3}
                   \left(\int v^3s^5\,ds\right)^{1/3}.               \tag{5}
 \end{aligned}
$$
Specifically, on $T<M$ bound the first integrand by $u^2(r^2T)'/3$, then integrate on the whole axis with $\min(T,M)$ in the derivative, using $M$ past a finite support endpoint. Boundary terms vanish since monotonicity and integrability give $r^3u^3\to0$ at both ends. Let $M\to\infty$. Equality requires $T'=T/r$ almost everywhere. The last integral in $s$ is finite.

All steps have equality for $u=v$. This corresponds to $U$ proportional to $(1+t)^{-1}$ and $H$ proportional to $(1+t)^{-2}$. The two unscaled integrals in (4) both equal $1/2$ for these functions of unit numerator, giving the claimed constant. For general inputs apply the result to increasing bounded compactly supported truncations of $H$ and use monotone convergence. The left side is therefore finite when the right side is finite, so the same equality argument applies. For equality the transport is a dilation, the positive support of $u$ cannot have a finite right endpoint, and all nonzero solutions are $H(t)=c_1(c_2+t)^{-2}$ with $c_1,c_2>0$.

## 4. Equality in rearrangement gives a Hermitian form

For a nonzero equality case in (2) the rearrangement has the radial form just found. Put $E_a=\{h>a\}$. For positive nontrivial levels the volumes and corresponding ball radii are continuous. The sets $E_a$ also vary continuously in symmetric difference measure. For almost every $t$ the rearrangement step in (3) has equality. Fix such a nonreal $t$ with $\arg t$ an irrational multiple of $\pi$. For almost every triple of levels the sets
$$
                          tE_a,\quad(1-t)E_b,\quad E_c
$$
give equality in set rearrangement, by the nonnegative deficits in layer integration. The set functional is continuous in symmetric difference measure at finite volumes with locally bounded volumes, by changing one set at a time. Hence equality holds for **every** triple of levels in the interval.

First set $a=b=c$. Since $|t|,|1-t|,1$ satisfy the strict triangle inequalities, Burchard's theorem gives, up to null sets, translates of positive dilates of a common centered ellipsoid with the third center the sum of the first two. Its normalized shape is invariant under $t/|t|$ and thus under all phases by density. Its real quadratic form therefore commutes with multiplication by $\mathrm i$ and the ellipsoid comes from a positive definite Hermitian form. Now fix $b=c$ and let $a$ vary nearby. The strict triangle inequalities persist. The shapes agree and the relation $t z_a+(1-t)z_b=z_b$ gives the same center as well. Connectedness gives one shape and center for all levels. Recovering the function gives
$$
                   h(z)=c\big(1+(z-z_0)^*H_0(z-z_0)\big)^{-2},
                              \qquad H_0>0
$$
almost everywhere. Homogenizing and normalizing gives on unit representatives exactly
$$
                      f(p)=|A p|^{-4},\qquad
                      g(q)=|A^{-*}q|^{-4},\qquad |\det A|=1 .       \tag{6}
$$
The second member is determined by equality in dual Hölder. [Note 1835, Section 2](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english) gives both $3/2$ norms one and product integral one, so these pairs indeed give equality.

## 5. From a density to the flag law

By [Note 1836](1836_a_rectangle_bound_on_complex_flags_forces_full_density_or_real_forms.md#english), (1) permits a full-dimensional absolutely continuous law or a law on a single real form. For the latter take real coordinates and apply [Note 1409](1409_the_sharp_flag_inequality_identifies_the_whole_real_incidence_law.md#english). In the first case write
$$
             d\lambda=r\,d\lambda_0,\qquad d\mu=u\,d\sigma,\qquad
                              d\nu=v\,d\sigma .
$$
Take $A=\operatorname{diag}(\epsilon,1,\epsilon^{-1})$ in (6). By [Note 1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english) the weighted law $fg\lambda_0$ and its marginals concentrate simultaneously at a flag and its endpoints. Rotate the kernels by a common unitary and apply (1) to the corresponding function pair. With Haar probability on the rotations the integrals of $r,u,v$ against the kernels converge in $L^1$ to the respective values at the rotated centers. This holds uniformly on continuous functions. For general $L^1$ use continuous approximation and the fact that rotation averages restore the uniform laws. A common subsequence gives
$$
                  r(P,Q)\le u(P)^{2/3}v(Q)^{2/3}
                               \quad\lambda_0\text{ almost surely}.
$$
Upon integration the left side is one and the right side at most one by the uniform version of (1) just proved. Hence equality holds and $u^{2/3},v^{2/3}$ are a pair in (6). The measure $fg\lambda_0$ is the image of the uniform law by $A^{-1}$ on points and $A^*$ on normals. Indeed the point density is $f^{3/2}$ and the conditional density on the perpendicular plane is $g/f^{1/2}$ by change of basis in dimension two or the compressed determinant in [Note 1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english). Conversely both families of projective images satisfy (1), which is preserved by invertible changes on the two sides.

Finally suppose $B$ sends either uniform point law to a balanced point law. Let $S=B^*B$, allowing imaginary entries also for the real type. Take a largest eigenvalue $s$ with unit eigenvector $e$. On a uniform source direction $p$,
$$
              \frac{s|e^*p|^2}{p^*S p}\ \ge\ |e^*p|^2 .
$$
Both expectations are $1/3$, using the test direction $Be/\sqrt s$ on the left. If $S$ were nonscalar, either uniform source would almost surely lie neither perpendicular to $e$ nor in the top eigenspace, giving strict inequality. Thus $B$ is a scalar times a unitary. $\square$

This is a classification of limits. It does not place a finite complex drawing exactly inside a real form, nor does independence for fixed lists count all complex embeddings.
