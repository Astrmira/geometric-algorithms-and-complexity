# 1831　固定实际点线以后，额外资料仍服从尖锐的条件不等式

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [实旗标与集中核](1409_the_sharp_flag_inequality_identifies_the_whole_real_incidence_law.md#localize) · [多份坐标的联合分布](1411_simultaneous_real_flag_coordinates_are_identical_or_jointly_independent.md#main) · [方向的条件律](1415_on_most_rows_the_directions_in_distinct_realizations_are_jointly_uniform.md#main) · [有限表](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>

以下均在标准 Borel 概率空间上。设一对记录 $U,V$ 对一切有界非负可测函数满足
$$
       \mathbb E f(U)g(V)\le\|f(U)\|_{3/2}\|g(V)\|_{3/2}.              \tag{1}
$$
点记录给出 $P=P(U)$，线记录给出 $L=L(V)$。它们取值于实射影平面及其对偶平面，$L$ 用法向表示。假定 $(P,L)$ 的律为均匀旗标律 $\lambda_0$，即 $P$ 均匀，给定 $P$ 后 $L$ 在 $P^\perp$ 中均匀。也允许同时给出固定 $k$ 份，底律为 $\lambda_0^{\otimes k}$。记 $P,L$ 为整个元组。

**定理 1。** 记 $\mu_p,\nu_l$ 为分别给定 $P=p,L=l$ 后各自一侧的条件律。对几乎每个底旗标 $(p,l)$，给定它的联合条件律 $\pi_{p,l}$ 具有边缘 $\mu_p,\nu_l$，且
$$
 \int fg\,d\pi_{p,l}\le
       \left(\int f^{3/2}\,d\mu_p\right)^{2/3}
       \left(\int g^{3/2}\,d\nu_l\right)^{2/3} .                    \tag{2}
$$
反之，这一条件与给定的均匀底律推出 (1)。

**证明。** 先看一份。取 $A=\operatorname{diag}(\epsilon,1,\epsilon^{-1})$，在单位代表上令
$$
      F(p)=|Ap|^{-2},\qquad G(l)=|A^{-\top}l|^{-2}.
$$
[1409 式 (2)](1409_the_sharp_flag_inequality_identifies_the_whole_real_incidence_law.md#main) 给出概率核 $FG\lambda_0$，两边缘相对于均匀概率的密度为 $F^{3/2},G^{3/2}$。它们同时集中到 $([e_1],[e_3])$ 及相应边缘点。多份时逐份相乘。把核逐份独立旋转，在 (1) 用 $F(P)f(U),G(L)g(V)$，则左边是对条件均值 $\mathbb E[fg\mid P,L]$ 作联合核平均，右边的两项在取 $2/3$ 次幂前分别是对 $\mathbb E[f^{3/2}\mid P]$ 和 $\mathbb E[g^{3/2}\mid L]$ 作边缘核平均。

这三种平均在旋转变量的 Haar 概率下均 $L^1$ 收敛到相应中心值。连续函数有一致收敛，一般函数用连续逼近，因为旋转平均把各核变回各自的均匀概率。取子列使三个极限几乎处处成立。先对两端可数生成代数上的非负有理简单函数同时取极限，再用单调类及有界逼近，得到 (2)。取一端函数为一，另一端为 $1+t1_D$，对 $t=0$ 两向求导，得边缘相等。只需先用可数生成代数检验这些边缘。反之，对 (2) 积分，在底律使用 [1409](1409_the_sharp_flag_inequality_identifies_the_whole_real_incidence_law.md#main) 的均匀不等式，多份时依次作用于每个独立因子即可。$\square$

特别地，对两端任意平方可积读数 $A(U,l),D(V,p)$，令 $\bar A,\bar D$ 为给定底旗标后的均值。由 (2) 在常数一附近作二阶变分，对中心化的一对函数得协方差至多两方差之和的 $1/4$。先用有界函数再截断。因此
$$
 \mathbb E|A-D|^2\ge
 \mathbb E|\bar A-\bar D|^2+
 \tfrac12\left(\mathbb E|A-\bar A|^2+\mathbb E|D-\bar D|^2\right).    \tag{3}
$$
在每个条件空间中可以单独选函数。故即使两端各自读取对端的**底坐标**，完全相同的读数仍只能来自底旗标。这里没有主张两份额外记录条件独立。

<a id="section"></a>

## 2　沿行和沿束都是多项式时的全部公共读数

每个方向取一个可测单位代表。给非负整数 $a,b$。给定 $U$ 时，$A$ 为 $l\in P^\perp$ 的 $b$ 次齐次式，给定 $V$ 时，$D$ 为 $p\in L^\perp$ 的 $a$ 次齐次式。固定代表使奇次数也有定义。改变点代表符号时，点侧的整个系数表也要乘相应的 $a$ 次符号，线侧同理。假定读数平方可积。

**定理 2。** 若 $A=D$ 几乎处处，则存在一份在两组三维变量中双齐次、次数为 $(a,b)$ 的公共多项式 $H(P,L)$ 给出两边的全部限制，系数只取决于联合律及给定读数。公共读数空间的维数为
$$
                        D_{a,b}=(a+1)(b+1)(a+b+2)/2.                 \tag{4}
$$
多份独立底旗标，次数逐份给定为 $(a_j,b_j)$ 时，公共空间为这些空间的张量积，维数为各 $D_{a_j,b_j}$ 的乘积。

**证明。** 由 (3) 读数等于同一底函数。由定理 1 的边缘断言，取条件均值时点侧系数只按 $\mu_p$ 平均，线侧同理。因此仍有沿两种纤维的次数限制。系数可以取为相应平面上的对称张量，范数受该平面均匀单位方向上的均方根乘固定常数控制，由有限维范数等价与旋转不变性得出。

在满测度仿射图用
$$
          p=(x,y,1),\quad l=(-s,1,-q),\quad q=y-sx .
$$
把读数按齐次次数改到这两种代表。均匀旗标律在 $(x,y,s)$ 上有光滑正密度。得到局部可积函数 $F(x,y,s)$，给定 $x,y$ 时为 $s$ 的至多 $b$ 次式，给定 $s,q$ 时为 $x$ 的至多 $a$ 次式。这些陈述按几乎处处理解。前一表示中的系数局部可积，可在固定有界 $s$ 区间上通过矩积分读出。后一表示给出分布恒等式
$$
                  (\partial_x+s\partial_y)^{a+1} F=0.              \tag{5}
$$

只在 $x,y$ 上作光滑卷积。任取 $n>a$，所得函数关于位移 $(h,k)$ 的 $n$ 次齐次 Taylor 项在 $\mathbb R[s,h,k]$ 中被 $(k-sh)^{n-a}$ 整除。事实上由 (5)，在基 $(1,s),(0,1)$ 中含至少 $a+1$ 个第一方向的导数都为零，而基坐标是 $h,k-sh$。除式作为 $s$ 的多项式次数为 $n-a$。所以 $n>a+b$ 的项为零。于是卷积后是 $(x,y)$ 的至多 $a+b$ 次式。令卷积尺度趋零，有限维多项式空间在分布中闭合，得到同一结论与整除关系。

在原点按 $(x,y)$ 的次数 $n$ 分解。$0\le n\le a$ 的项为任意 $n$ 次齐次式，系数为 $s$ 的至多 $b$ 次式。$n=a+j,\ 1\le j\le b$ 的项为
$$
              (y-sx)^j\sum_{u=0}^a x^u y^{a-u} c_{ju}(s),
                          \qquad \deg c_{ju}\le b-j.               \tag{6}
$$
这些项分别都能用 $q=y-sx$ 写成点侧次数至多 $a$、线侧次数至多 $b$ 的多项式，再用 $p_3,l_2$ 补齐次数。反过来它们都满足两向次数限制。独立计数为
$$
        (b+1)\sum_{n=0}^a(n+1)+(a+1)\sum_{j=1}^b(b+1-j)=D_{a,b}.
$$
多份时由 Fubini，几乎处处固定其他旗标，单份函数属于所述有限维空间。各份的正交投影可交换，乘积正是到张量积的投影。$\square$

在一份图中，$(1,1)$ 给出八维，$(2,1)$ 给出十五维，$(2,2)$ 给出二十七维。等式是按真实旗标的纤维成立的。有限表上如何把很小的误差传给所有位置，另见 [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md#main)。

---

<a id="english"></a>

# A sharp inequality conditional on a real projective flag

Let $U,V$ be records in standard Borel spaces. Suppose that all bounded nonnegative tests satisfy
$$
                     \mathbb E fg\le \|f(U)\|_{3/2}\|g(V)\|_{3/2},       \tag{7}
$$
where $f=f(U),g=g(V)$. The first record determines a projective point $P$, the second a projective line $L$ represented by its normal. Suppose their joint law is the uniform flag law $\lambda_0$, with uniform point and uniform conditional direction in its orthogonal plane. We also allow any fixed number of copies with base law $\lambda_0^{\otimes k}$, writing $P,L$ for the tuples.

## 1. Conditional inequality

**Theorem.** For almost every base flag $(p,l)$ the conditional joint law given this flag has marginals $\mu_p,\nu_l$, the respective laws given just $P=p$ and just $L=l$. It satisfies (7) with these marginals. Conversely these conditions imply (7).

*Proof.* For a single copy set $A=\operatorname{diag}(\epsilon,1,\epsilon^{-1})$. On unit representatives put $F(p)=|Ap|^{-2}, G(l)=|A^{-\top}l|^{-2}$. By [Note 1409, Section 2](1409_the_sharp_flag_inequality_identifies_the_whole_real_incidence_law.md#english), $FG\lambda_0$ is a probability kernel with marginal densities $F^{3/2},G^{3/2}$ relative to the uniform laws. It concentrates at $([e_1],[e_3])$ as $\epsilon\downarrow0$. For several copies take products. Rotate each pair independently, and apply (7) to $F(P)f(U),G(L)g(V)$. The left side averages $\mathbb E[fg\mid P,L]$ with the joint kernel. Before taking powers $2/3$, the two right factors average $\mathbb E[f^{3/2}\mid P]$ and $\mathbb E[g^{3/2}\mid L]$ with the marginal kernels.

For each of the three averages, convergence to the value at the rotated center holds in $L^1$ of the Haar rotation variables. For continuous functions it is uniform. Continuous approximation suffices since rotation averaging recovers the uniform measures. Take a subsequence giving simultaneous almost sure convergence, first for rational nonnegative simple tests on countable generating algebras. This gives the conditional inequality with $\mu_p,\nu_l$ on the right. Taking one function equal to one and differentiating in both directions at zero for the other function $1+t1_D$ gives the asserted marginals. The countable algebras suffice for these equalities. Bounded approximation and the monotone class theorem extend the inequality to all the stated tests. For the converse, integrate the conditional inequality and use the sharp uniform inequality of [Note 1409](1409_the_sharp_flag_inequality_identifies_the_whole_real_incidence_law.md#english) on the base, successively on the independent factors if necessary. $\square$

Let $A_0=A_0(U,L)$ and $D_0=D_0(V,P)$ be square integrable. Denote their means given the entire base flag by bars. The second variation of (7) at constant one bounds the covariance of two centered functions by a quarter of the sum of their variances. Use bounded functions first and then truncate. On the conditional spaces this gives
$$
 \mathbb E|A_0-D_0|^2\ge\mathbb E|\bar A_0-\bar D_0|^2
 +\tfrac12\left(\mathbb E|A_0-\bar A_0|^2+\mathbb E|D_0-\bar D_0|^2\right).
$$
Thus any simultaneous reading comes from the base flag alone, even when each side can also read the base coordinates on the other side. The extra records need not be conditionally independent.

## 2. All polynomial readings

Choose measurable unit representatives. At a first record allow a homogeneous polynomial of degree $b$ in $l\in P^\perp$ and at a second record one of degree $a$ in $p\in L^\perp$, for nonnegative integers $a,b$. When a point representative changes sign the first coefficient table changes by $(-1)^a$, and dually for a line.

**Theorem.** Two such square integrable readings agreeing almost surely are restrictions of a single bihomogeneous polynomial of bidegree $(a,b)$ on two triples of variables. The dimension of the space of readings is
$$
                         (a+1)(b+1)(a+b+2)/2 .
$$
For a fixed number of independent base flags with a prescribed pair of degrees per copy, the answer is the tensor product of the individual spaces.

*Proof.* The preceding inequality gives a common base function. By the marginal assertion its coefficients on the first side can be averaged just under $\mu_p$, and similarly for the second. In the symmetric tensor representation on each plane, the coefficient norm is bounded by a constant times the root mean square over its uniform directions. This follows from finite dimensionality and rotational invariance. The averaged coefficients therefore exist.

Use the affine chart $p=(x,y,1), l=(-s,1,-q), q=y-sx$ and change representatives by homogeneity. The base law has smooth positive density in $(x,y,s)$. The resulting locally integrable $F(x,y,s)$ is polynomial of degree at most $b$ in $s$ at fixed $(x,y)$ and of degree at most $a$ in $x$ at fixed $(s,q)$, almost everywhere. The coefficients in the former assertion are locally integrable by taking moments over a fixed bounded interval of $s$. The latter assertion gives
$$
                         (\partial_x+s\partial_y)^{a+1}F=0
$$
in distributions. Smooth in $x,y$ alone. For $n>a$ the homogeneous Taylor term in an increment $(h,k)$ of degree $n$ is divisible by $(k-sh)^{n-a}$ in $\mathbb R[s,h,k]$. Indeed in the basis $(1,s),(0,1)$ derivatives involving the first direction at least $a+1$ times vanish, and the coordinates are $h,k-sh$. The divisor has degree $n-a$ in $s$. All terms with $n>a+b$ therefore vanish. The smoothed function is a polynomial of degree at most $a+b$ in the first two coordinates. Passing to the distributional limit preserves these finite-dimensional polynomial conditions.

At the origin, the terms of degrees $0\le n\le a$ in $x,y$ are arbitrary homogeneous forms with coefficients of degree at most $b$ in $s$. For $n=a+j$, $1\le j\le b$, the terms have the form
$$
                  (y-sx)^j\sum_{u=0}^a x^u y^{a-u} c_{ju}(s),
                       \qquad \deg c_{ju}\le b-j .
$$
Replacing $y-sx$ by $q$ and homogenizing with $p_3,l_2$ gives the desired bidegrees. All indicated terms meet both restrictions. Their independent dimensions sum to
$$
             (b+1)\sum_{n=0}^a(n+1)+(a+1)\sum_{j=1}^b(b+1-j),
$$
as claimed. For several copies Fubini puts almost all one-coordinate slices in the corresponding spaces. The separate orthogonal projections commute and their product projects onto the tensor product. $\square$
