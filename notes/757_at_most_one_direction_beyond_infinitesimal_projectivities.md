# 757　同时改变点和线时，射影方向之外至多还有一个极小方向

2026-12-19 · [English proof](#english) · [四个独立值](754_a_field_of_incidence_values_with_at_most_four_independent_coordinates.md#degree) · [射影变化](755_algebraic_first_variations_are_projective.md#main) · [两种导数](756_a_nonprojective_variation_cannot_concentrate_on_a_hypersurface.md#slope) · [早先的常数界](598_a_constant_number_of_point_pins_for_both_moving_coordinates.md#main) · [弱网中的选表](758_retaining_two_spread_parameters_and_the_five_time_intervals.md#main)

<a id="main"></a>

## 1　九个方向的上界

采用 754 的两种双侧密度和横向、斜率跨度条件，有 $1/2<p_0<1,\ 5/8<p<1$。设 $|y_u|,|b_i|\le A^{C_0}$，$C_0$ 固定。定义实矩阵
$$
       (\mathcal J v)_{ui}=Y_u-s_i X_u-a_i x_u-c_i,\qquad
       v=((X_u,Y_u)_u,(a_i,c_i)_i),\qquad
       A=(2n/\omega)^{1+\log\log(4n)} .
$$
它有 $2n$ 列，奇异值按 $\mathcal J^\top\mathcal J$ 的特征值开方，从小到大排列。

**定理 1。** 有只依赖 $p_0,p,C_0$ 的常数 $C$。当 $n$ 足够大、跨度的比例参数 $\rho$ 和密度的加性余项足够小时，若
$$
             |y_u-s_i x_u-b_i|\le A^{-C}\quad ((u,i)\in E),
$$
则
$$
                           \boxed{\sigma_{10}(\mathcal J)\ge A^{-C}.}     \tag{1}
$$
沿原关联残差可忽略的序列，前八个奇异值都可忽略。这八个方向来自射影群。第九个可能也很小。

更精确地，在 754 的域中，任意两个一阶变化 $f,g$ 若 $f$ 不属于 755 的射影空间，则存在 $\lambda\in K$ 使 $g-\lambda f$ 属于这个空间。以下证明这条分类，它也给出 (1)。

<a id="identity"></a>

## 2　抛开额外变量的数值，只比较二次式的系数

由 755，$x,y,s,f$ 在 $K$ 上代数独立。由 754 定理 3，$g$ 代数于 $F=K(x,y,s,f)$。记 $L=F(g)$。754 引理 2 说明，不论选哪一个允许的关联超滤，这个带给定生成元的域都有相同的多项式关系。因此可以把 $L$ 视为在每一个 $K'$ 中都有指定嵌入的同一个域。

将 $D=\partial_x+s\partial_y,\ E_s=\partial_s,\ H=\partial_f$ 从 $F$ 延拓至 $L$。这里 $D,E_s$ 都固定独立变量 $f$。记 $f$ 对应的点和行变化为 $X,Y,a,c$。在**每一个** $K'$ 中有
$$
 \begin{aligned}
    D^2g+2a\,DHg+a^2H^2g&=0,\\
    E_s^2 g-2X E_s H g+X^2 H^2g&=0 .                              \tag{2}
 \end{aligned}
$$

为验证第一式，清分母取 $g$ 的极小关系 $P(x,y,s,f,g)=0$。沿一行的参数平移给出
$$
                P(x+t,y+st,s,f+a t,g+a' t)=0
$$
在 $K'[t]$ 中成立，$a'$ 是 $g$ 对应的行变化的斜率部分。理由与 755 相同，$P$ 的次数固定，全部行代入系数均可忽略。另取形式变量 $z$，令 $(D+zH)z=0$，在 $L[z]$ 中对极小关系求两次导数，随后才代 $z=a$。由一次项得 $a'=Dg+aHg$，由二次项及 $P_g\ne0$ 得第一式。用沿束平移及 $z=-X$ 同理得第二式。这里没有对 $a$ 或 $X$ 假定任何微分法则。

把第一行左侧改写为 $P_1(z)\in L[z]$，把第二行改写为 $P_2(z)$，各自代入 $a,X$。若其中某个多项式非零，它整除一个非零的 $F[z]$ 多项式。事实上在有限维 $F$ 空间 $L$ 上取乘法矩阵，行列式给出范数多项式，非零性可在 $L(z)$ 中看出，整除性由伴随矩阵乘回或特征多项式得出。在任何 $K'$ 中代入该根都使对应的 $F[z]$ 多项式为零。由 756 定理 1 可选择使它非零的 $K'$，矛盾。**这里只需对给定多项式选一次超滤。**

<a id="constant"></a>

## 3　比例为什么不能随位置改变

故 (2) 在 $L$ 中逐系数为零。置 $h=Hg$，则
$$
                        Hh=Dh=E_s h=0.
$$
由 $[E_s,D]=\partial_y$，再得 $\partial_y h=\partial_x h=0$。这个交换子等式在基域上直接算出，在代数扩张上由导子延拓唯一性保持。755 的常数判据给 $h=\lambda\in K$。于是 $H(g-\lambda f)=0$，该元素代数于 $K(x,y,s)$。它来自两份原变化的标量线性组合，仍满足 755 式 (2)，因此就是一份射影变化。等式在域里成立后，按 754 引理 2 及 755 末段，点和行的全部分量也一致成立到可忽略误差。若每个 $f$ 都代数于 $K(x,y,s)$，由 755 直接得到八维上界。

<a id="real"></a>

## 4　回到实矩阵

若 (1) 不成立，沿对角序列取 $\rho$ 和加性余项趋零、$n\to\infty$、原关联误差与第十奇异值都可忽略的反例。取前十个标准正交右奇异向量。每个都给一个满足 755 式 (2) 的 $f$。在 $K$ 上线性无关，因为任何关系都使相应点、行分量的组合一致可忽略，和各原向量作内积即可，$2n$ 项不会破坏误差界。这与上面的九维上界矛盾。

反过来，将 755 式 (3) 的八个系数依次取单位向量，并取对应行变化，得到一个实 $2n\times8$ 矩阵 $P$。其像经 $\mathcal J$ 后各项可忽略，由代入和原关联误差得到。$P$ 的最小奇异值沿该序列至少为 $A^{-O(1)}$，否则取子序列和归一化系数组合使全部分量可忽略，违反 755 的独立性。故在这八维子空间所有单位向量上 $\mathcal J$ 的像都可忽略，由极小极大原理即得。$\square$

本定理约束局部一阶变化。没有证明第九个方向存在、能积分成非射影实变形，或必须消失。

<a id="english"></a>

## English proof

Assume the two density bounds of 754 with $p_0>1/2,p>5/8$ and both parameter spread conditions. Let $|y_u|,|b_i|\le A^{C_0}$. Set
$$
        (\mathcal J v)_{ui}=Y_u-s_i X_u-a_i x_u-c_i,\qquad
        A=(2n/\omega)^{1+\log\log(4n)} .
$$
Take singular values via the $2n$ eigenvalues of $\mathcal J^\top\mathcal J$ in increasing order. For some $C$ depending only on $p_0,p,C_0$, when $n$ is sufficiently large and $\rho$ and the additive density error sufficiently small, incidence residuals bounded by $A^{-C}$ imply $\sigma_{10}(\mathcal J)\ge A^{-C}$. On sequences with negligible incidence residuals the first eight singular values are negligible.

We first classify first variations in the fields of 754. Let $f,g$ be two such values and suppose $f$ is nonprojective. Then $x,y,s,f$ are algebraically independent by 755 and $g$ is algebraic over $F=K(x,y,s,f)$ by 754. Put $L=F(g)$. By Lemma 2 of 754 all allowed incidence ultrafilters give the same polynomial relations between these generators. Thus we have specified embeddings of the same field $L$ into every allowed $K'$.

Extend $D=\partial_x+s\partial_y,E_s=\partial_s,H=\partial_f$ to $L$, so $D,E_s$ both fix the independent variable $f$. Write $X,Y,a,c$ for the motion giving $f$. In every $K'$ one has
$$
        D^2g+2a\,DHg+a^2 H^2g=0,\qquad
        E_s^2g-2X E_s H g+X^2 H^2g=0.
$$
Indeed, clear denominators in a minimal relation $P(x,y,s,f,g)=0$. Translating on a row gives $P(x+t,y+st,s,f+a t,g+a' t)=0$ in $K'[t]$ by the coefficient argument of 755, where $a'$ is the slope variation giving $g$. Take a formal variable $z$ constant for $D+zH$. Differentiate the relation twice over $L[z]$ and only then substitute $z=a$. The first derivative gives $a'=Dg+aHg$. Comparing second derivatives and using $P_g\ne0$ gives the first identity. Translating on pencils and substituting $z=-X$ gives the second one. This avoids imposing any differentiation rule on $a$ or $X$.

Regard the two expressions as polynomials over $L$ in the displayed arguments $a,X$ respectively. If either is nonzero it divides a nonzero polynomial over $F$, for example its norm. Indeed take the determinant of multiplication on the free $F[z]$-module $L[z]$. Nonvanishing follows over $L(z)$ and divisibility by the adjugate applied to one. The resulting polynomial over $F$ would vanish at the specified argument in every $K'$. The finite-list conclusion of 756 allows a choice of $K'$ where it is nonzero. This is impossible.

All coefficients therefore vanish. For $h=Hg$ we get $Hh=Dh=E_s h=0$. The commutator $[E_s,D]=\partial_y$ extends uniquely from the base field, yielding $\partial_y h=\partial_x h=0$. The constant criterion in 755 gives $h=\lambda\in K$. Hence $H(g-\lambda f)=0$ and $g-\lambda f$ is algebraic over $K(x,y,s)$. It is a first variation and so is projective by 755. The identity is uniform on all point and row components by 754 and coefficient comparison on the two sides. If every variation is algebraic over the base field we have the eight-dimensional bound directly.

Failure of the claimed tenth singular value bound gives a diagonal sequence of tables with $\rho$ and the additive error tending to zero, $n\to\infty$, and negligible incidence errors and tenth singular value. The first ten orthonormal right singular vectors give ten independent variations over $K$. Indeed a relation would make all components of the combination uniformly negligible and taking inner products with the original vectors would make every coefficient negligible. This contradicts the dimension bound of nine.

Conversely take the real $2n$ by eight matrix $P$ formed from the unit parameter choices in (3) of 755 and the corresponding row motions. With negligible incidence errors, $\mathcal JP$ has negligible entries by substitution. The smallest singular value of $P$ is at least $A^{-O(1)}$ along the sequence. Otherwise a subsequence and normalized coefficient combinations would contradict independence in 755. Thus $\mathcal J$ has negligible norm on this eight-dimensional subspace, giving the claim by min-max. $\square$

This concerns first variations. It leaves open whether a ninth direction exists or integrates to a nonprojective deformation.
