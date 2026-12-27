# 1842　尖锐配对的二次型方差，及临界谱上接近一次幂的误差项

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [临界谱](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#space) · [权重](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#main) · [高阶矩](1634_a_logarithmic_quantile_correction_for_the_singular_value_count.md#main) · [应用](1843_mixed_quadratic_and_cubic_expansions_for_a_fourth_order_tensor.md#main) · [有限核验](../experiments/handbook_20261223/quadratic_variance_and_mixed_slots.py) · [English proof](#english)

<a id="main"></a>

## 1　一个可取等的矩阵不等式

设两端联合记录满足 [1831 式 (1)](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#main) 的尖锐 $3/2$ 不等式。设 $f,g$ 分别为两端读出的 $d$ 维实列向量，中心化、协方差均为 $I$，有四阶矩，且
$$
                   \mathbb E[g\mid\text{左}]=f/2,\qquad
                   \mathbb E[f\mid\text{右}]=g/2 .                  \tag{1}
$$
这是正配对记法。用负谱时把右侧先变号。对任意半正定实矩阵 $A$，记 $a=\operatorname{tr}A$，
$$
      F=f^\top A f,\quad G=g^\top A g,\quad
      R=f^\top A g,\quad J=(f-g)^\top A(f-g),\quad
                D=\tfrac12(\operatorname{Var} F+\operatorname{Var}G).
$$

**定理 1。** 有
$$
            \boxed{\quad 5D+4\,\mathbb E(J-a)^2
                              \le 18\operatorname{tr} A^2 .\quad}    \tag{2}
$$
这里 $\mathbb E J=a$。若 $f,g$ 为联合高斯、交叉协方差 $I/2$，则取等。它们满足尖锐不等式可用高斯超收缩，也可只用下文第 2 节的初等验证。

**定理 2。** 在 [1834 第 2 节](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#space) 的标量谱窗 $E$ 中取任一正交标准基，按原边缘平均内积。记这些基向量的两端为 $f,-g$，即先翻转右端的符号。取 [1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#main) 的**原**全边概率。写
$$
             \rho=\delta+F_0/\log m=o(1),
$$
其中 $F_0$ 是该篇记作 $F$ 的对数损失，$\delta$ 是谱窗宽。对每个固定 $0<\epsilon<1$，一致地有
$$
        5D+4\,\mathbb E(J-a)^2
              \le(18+C_\epsilon\rho^{\epsilon/2})\operatorname{tr} A^2
                           +C_\epsilon\rho^{1-\epsilon}a^2 .
                                                                         \tag{3}
$$
任意维数的子空间也适用。特别地，在精确的极限空间上，二次型的方差受系数的 Hilbert–Schmidt 范数平方控制。有限图上仍须支付按迹平方计算的误差。只用四阶附近再多两阶的 Taylor 估计会给出 $\sqrt\rho$，下文用高阶时各项在高斯处同时抵消来改进。

<a id="variation"></a>

## 2　四阶变分

取 $u$ 为固定实向量，$v=|u|^2,\ X=u^\top f,\ Y=u^\top g$。先作标量变分，置
$$
              m_4=(\mathbb E X^4+\mathbb E Y^4)/2,
                         \qquad c=\mathbb E X^2Y^2 .
$$
在两端分别用 $1+tX+t^2 X^2/2$ 和 $1+tY+t^2Y^2/2$。二者恒正。取正负 $t$ 的平均。右侧两范数之积减去左侧的二阶系数为 $v/2-\mathbb E XY=0$，四阶系数为
$$
                             (m_4+9v^2-8c)/32 .                     \tag{4}
$$
具体可将二次项改成 $(X^2-v)/2,(Y^2-v)/2$。用这一写法，单个范数的二次项为 $v/4$，四次项为 $(\mathbb E X^4-v^2)/64$，左侧四次项为 $(c-v^2)/4$，合并即得 (4)。两种输入的四阶差相同，因为两端同时加常数 $t^2v/2$ 造成的四次变化在两边恰好相同。四阶余项可由四阶绝对矩作支配收敛，函数本身的 $3/2$ 次幂在无穷处只有三次增长。故 $8c\le m_4+9v^2$。

在 (4) 中令 $u$ 按中心高斯 $N(0,A)$ 取值。二次配对公式给出
$$
          8\mathbb E(FG+2R^2)
                 \le 3(D+a^2)+9(a^2+2\operatorname{tr}A^2).        \tag{5}
$$
令 $C=\operatorname{Cov}(F,G)$ 及 $V_R=\mathbb E(R-a/2)^2$。由 (1)，
$$
         \mathbb E(R-a/2)(F+G-2a)=D,\qquad
         \mathbb E(J-a)^2=2C+4V_R-2D .
$$
代入 (5) 恰为 (2)。

高斯模型可以从独立的符号对取归一和得到。对一对等概率符号 $\sigma,\tau$，$\mathbb E\sigma\tau=1/2$。任一非负测试可写成常数乘 $1+s\sigma$，$|s|\le1$。有
$$
             \|1+s\sigma\|_{3/2}^2\ge1+s^2/2 .
$$
确实，二项展开中 $((1+s)^{3/2}+(1-s)^{3/2})/2$ 的偶次项全非负，前两项给出 $1+3s^2/8\ge(1+s^2/2)^{3/4}$。用 Cauchy 即得双线性估计。逐对条件化得独立乘积的版本。每个分量分配不同的许多独立符号对，取标准化和，用中心极限定理先传递连续有界测试，再作测度逼近。高斯时 $f,g,f-g$ 各有标准高斯分布，三个二次型的方差都是 $2\operatorname{tr}A^2$，故 (2) 取等。$\square$

<a id="finite"></a>

## 3　有限图上的输入界

归一到 $a=1$，零矩阵情形直接去掉。由去常数后左右奇异向量的配对，各端的基向量也分别正交标准。对每个单位 $u$，$\|X\|_p+\|Y\|_p\le C_p$ 对固定有限 $p$ 一致，由 [1634](1634_a_logarithmic_quantile_correction_for_the_singular_value_count.md#main) 及 [1834](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#space) 给出。并且
$$
      \|\mathbb E[Y\mid\text{左}]-X/2\|_2+
           \|\mathbb E[X\mid\text{右}]-Y/2\|_2\le C\rho .           \tag{6}
$$
确实，去常数的保留算子的对应奇异值在 $1/2+O(\rho)$ 内。还原删去的边使左侧条件平均的二阶误差至多 $(\mathbb E1_{\rm 删}|Y|^2)^{1/2}$，由四阶矩和删边质量至多为 $O(e^{-20F_0})$。恢复常数项的损失满足同样的界。故在第 2 节把 (5) 换成 (3) 时，由还原边及近似条件期望造成的误差为 $O(\rho)$。例如 $\mathbb E(R-1/2)(F+G-2)=D+O(\rho)$，在 $A$ 的特征基中逐项使用 (6) 与六阶矩，权重之和为一。

令 $s=3/2+O(F_0/\log m)$ 为 1633 的指数。对任一固定次数多项式 $P$，系数在固定有界集内且在实轴上非负，则
$$
            \mathbb E P(X)P(Y)
              \le\|P(X)\|_s\|P(Y)\|_s+O_P(\rho^{10}) .             \tag{7}
$$
这里 $|u|\le1$。用 [1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#english) 的两档权重估计，在多项式值 $m^{\gamma/10}$ 截断，$\gamma$ 为该篇的固定小幂。$s$ 范数项的系数为 $1+O(e^{-75F_0})$，另一项为 $O(m^{-\gamma/(2r)})$ 乘截断上限，$r=7/4$。去截断及还原全边概率均可用固定高阶矩和 Hölder。因 $F_0\ge 1+\log(2+\log m)$，余项足够小。
## 4　用高斯处的全部抵消控制高阶余项

固定正整数 $l\ge3$。在 (7) 中用指数函数的 $2l$ 阶 Taylor 多项式 $P_{2l}(t\cdot)$。它在非负轴上显然为正，在负轴上由 Taylor 余项符号大于指数函数。两侧按 $t$ 展开到 $2l$ 阶，单个系数都可用形式指数级数来算。取正负 $t$ 的平均时，余项一致为 $O_l(t^{2l+2})$。验证时可先在 $|tX|\le1$ 用通常 Taylor 界，在补集用多项式增长及固定高阶矩，再对范数的外层幂在一附近展开。把 $s$ 换成 $3/2$ 的损失为 $O_l(\rho t^2)$，因一次矩为零，所有固定阶系数对 $s$ 有有界导数。

令 $c_j(u)$ 为下述形式级数的 $j$ 次系数，
$$
         (\mathbb E e^{3tX/2})^{2/3}(\mathbb E e^{3tY/2})^{2/3}
                             -\mathbb E e^{t(X+Y)}.                 \tag{8}
$$
无需任何指数矩。对 $u\sim N(0,A)$ 记 $\bar c_j=\mathbb E_u c_j(u)$。可对 (7) 用单位向量 $u/|u|$ 和参数 $t|u|$，然后积分。$|u|$ 的所有固定矩一致有界，因为 $a=1$。参数超过固定小常数的部分直接用各齐次系数的固定矩和 Markov 界，任意固定高次都够。由此得
$$
     \sum_{j=1}^{l} t^{2j}\bar c_{2j}
                      \ge -C_l(\rho^{10}+\rho t^2+t^{2l+2}).        \tag{9}
$$
(6) 给出 $\bar c_2=O(\rho)$。四阶系数用 $\mathbb E X^3Y=\mathbb E X^4/2+O(\rho)$ 和对偶式（先取单位 $u$），仍为 (4) 加 $O(\rho)$。所以
$$
        32\bar c_4=18\operatorname{tr}A^2-5D-4\mathbb E(J-1)^2
                                                     +O(\rho).      \tag{10}
$$

写 $W=\operatorname{tr}A^2+D+\mathbb E(J-1)^2$。对每个 $j\ge3$ 和 $0<\eta<1$，
$$
                   |\bar c_{2j}|\le C_{j,\eta}(W^{1-\eta}+\rho).
                                                                    \tag{11}
$$
为证此式，在 (8) 右端乘积的系数中，每项把各个边缘矩写成独立抽样的积分。对高斯 $u$ 积分后，每一项都成为这些独立向量相对 $A$ 的 Gram 矩阵元的固定次数多项式。每个对角元与一之差为中心变量，其二阶矩至多 $2D$。每个非对角元均值为零，二阶矩为 $\operatorname{tr}A^2$。二者的任意固定高阶矩有一致上界，在 $A$ 的特征基中用三角不等式即可。(8) 的末项在同样积分后仅用 $F+G+2R=2F+2G-J$ 的矩。它减去三后均值为 $O(\rho)$，二阶矩为 $O(W)$，高阶矩也一致有界。

将各多项式在参考值处展开。一次误差取期望后至多 $O_j(\rho)$。含至少两个误差因子的项，由两份二阶矩与高阶矩插值再用 Hölder，界为 $O_{j,\eta}(W^{1-\eta})$。常数项恰好抵消。事实上第一部分把 Gram 矩阵换成单位阵，相当于用独立标准高斯变量计算每个标量边缘矩。所得形式级数为 $\exp(3t^2/2)$，末项在参考值三也给出同一式。这就证明 (11)。

最后取 $t^2=\rho^\epsilon,\ l\ge 1+1/\epsilon,\ \eta=\epsilon/2$。将 (9) 除以 $t^4$，用 (10)、(11)，得到
$$
          5D+4\mathbb E(J-1)^2
            \le18\operatorname{tr} A^2+C_\epsilon
                 (\rho^{1-\epsilon}+\rho^\epsilon W^{1-\epsilon/2}). \tag{12}
$$
由 Young 不等式 $\rho^\epsilon W^{1-\epsilon/2}\le C_\epsilon(\rho^{\epsilon/2}W+\rho)$，将 $D$ 及 $\mathbb E(J-1)^2$ 对应的小倍数移到左边，放回 $a$ 的尺度，就得到 (3)。这里保留了 $\operatorname{tr}A^2$ 前趋零的附加系数。$\square$

**直接推论。** 对一般实对称 $A$ 用正负部分和二阶范数的三角不等式，右端常数至多放大一倍，误差中的迹改为核范数。在 (1) 精确成立且有尖锐不等式时，对于任意中心化、二阶范数一的单端读数 $b$ 都有
$$
                  \|\mathbb E b f f^\top\|_{\rm HS}^2\le72/5 .     \tag{13}
$$
确实与 $A$ 配对，用 Cauchy 和 (2) 即可。有限图的对应上界为 $O_\epsilon(1+\rho^{1-\epsilon}d)$。因此虽然每个固定维的极限都有常数界，仍不能扔掉有限图上随维数增加的误差。

---
<a id="english"></a>

# Quadratic variance at sharp pairing and a nearly linear error in the critical spectral window

## 1　Statement

Let the full joint records satisfy the sharp $3/2$ inequality of [Note 1831, (1)](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#english). Let $f,g$ be centered real column vectors of dimension $d$ on the two sides with identity covariances, finite fourth moments and
$$
                 \mathbb E[g\mid\text{left}]=f/2,\qquad
                 \mathbb E[f\mid\text{right}]=g/2 .                 \tag{1}
$$
For the negative spectral space first change the sign on the right. For a positive semidefinite real matrix $A$ put $a=\operatorname{tr}A$ and
$$
       F=f^\top A f,\quad G=g^\top A g,\quad
       R=f^\top A g,\quad J=(f-g)^\top A(f-g),\quad
                  D=\tfrac12(\operatorname{Var} F+\operatorname{Var}G).
$$

**Theorem 1.** We have
$$
              \boxed{\quad 5D+4\,\mathbb E(J-a)^2
                               \le18\operatorname{tr} A^2 .\quad}    \tag{2}
$$
Here $\mathbb E J=a$. Equality holds for jointly Gaussian $f,g$ with cross covariance $I/2$.

**Theorem 2.** In the scalar spectral window $E$ of [Note 1834, Section 2](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#english) take any orthonormal basis for the average inner product under the original marginals. Write its sides as $f,-g$, reversing the sign of the right coordinates for our notation. Use the **original** full edge law of [Note 1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#english). Put
$$
                       \rho=\delta+F_0/\log m=o(1),
$$
where $F_0$ denotes the logarithmic loss called $F$ there, and $\delta$ is the window width. For every fixed $0<\epsilon<1$ we have uniformly
$$
       5D+4\,\mathbb E(J-a)^2
          \le(18+C_\epsilon\rho^{\epsilon/2})\operatorname{tr} A^2
                             +C_\epsilon\rho^{1-\epsilon}a^2 .       \tag{3}
$$
This includes all subspaces. In the exact limit the squared Hilbert–Schmidt norm alone controls quadratic variance. On the finite graphs the error involves the squared trace. A Taylor expansion with only two further orders beyond the fourth would give $\sqrt\rho$. We use simultaneous cancellation at all higher orders in the Gaussian case.

## 2　Fourth variation

For fixed $u$ put $v=|u|^2,\ X=u^\top f,\ Y=u^\top g$ and
$$
               m_4=(\mathbb E X^4+\mathbb E Y^4)/2,\qquad
                                   c=\mathbb E X^2Y^2 .
$$
Use $1+tX+t^2 X^2/2$ and $1+tY+t^2 Y^2/2$ as positive tests. Average over the two signs of $t$. In the product of norms minus the joint expectation the second coefficient is $v/2-\mathbb E XY=0$ and the fourth coefficient is
$$
                               (m_4+9v^2-8c)/32 .                   \tag{4}
$$
One may use the centered quadratic terms $(X^2-v)/2,(Y^2-v)/2$ for this calculation. The single norm has second coefficient $v/4$ and fourth coefficient $(\mathbb E X^4-v^2)/64$, with the corresponding formula on the right. The joint expectation has fourth coefficient $(c-v^2)/4$, giving (4). Adding the constant $t^2v/2$ to both tests changes the fourth coefficients on the two sides equally. Fourth absolute moments allow dominated convergence in the remainder, since the $3/2$ powers have only cubic growth at infinity. Thus $8c\le m_4+9v^2$.

Integrate in $u\sim N(0,A)$. Gaussian pairing gives
$$
           8\mathbb E(FG+2R^2)
                  \le3(D+a^2)+9(a^2+2\operatorname{tr}A^2).         \tag{5}
$$
Write $C=\operatorname{Cov}(F,G)$ and $V_R=\mathbb E(R-a/2)^2$. From (1),
$$
          \mathbb E(R-a/2)(F+G-2a)=D,\qquad
                    \mathbb E(J-a)^2=2C+4V_R-2D .
$$
Substitution into (5) gives (2).

For the Gaussian example take normalized sums of independent pairs of unbiased signs $\sigma,\tau$ with $\mathbb E\sigma\tau=1/2$. Each nonnegative test of a sign is a constant times $1+s\sigma$ with $|s|\le1$. We have
$$
               \|1+s\sigma\|_{3/2}^2\ge1+s^2/2 .
$$
Indeed the binomial expansion of $((1+s)^{3/2}+(1-s)^{3/2})/2$ has nonnegative even coefficients, and $1+3s^2/8\ge(1+s^2/2)^{3/4}$. Cauchy gives the bilinear inequality, and conditioning one pair at a time gives the product version. Use disjoint blocks of pairs for the coordinates and pass to the Gaussian limit by the central limit theorem on bounded continuous tests, then by approximation. Each of $f,g,f-g$ is standard Gaussian. The three quadratic variances all equal $2\operatorname{tr}A^2$, giving equality. $\square$

## 3　Finite graph estimates

Normalize $a=1$, omitting the trivial zero case. The centered singular vector pairing makes the bases separately orthonormal on each side. For unit $u$ the bounds $\|X\|_p+\|Y\|_p\le C_p$ hold for every fixed finite $p$ by [Note 1634](1634_a_logarithmic_quantile_correction_for_the_singular_value_count.md#english) and [Note 1834](1834_exact_maximum_orbits_of_one_cubic_for_separated_complex_drawings.md#english). Moreover
$$
      \|\mathbb E[Y\mid\text{left}]-X/2\|_2+
          \|\mathbb E[X\mid\text{right}]-Y/2\|_2\le C\rho .         \tag{6}
$$
Indeed the relevant centered singular values of the retained operator are $1/2+O(\rho)$. Restoring deleted edges costs second norm at most $(\mathbb E1_{\rm deleted}|Y|^2)^{1/2}$ in the left conditional mean, which is $O(e^{-20F_0})$ by fourth moments and the deleted mass bound. The constant term costs as little. Thus the use of the conditional means after (5) now costs $O(\rho)$. For example $\mathbb E(R-1/2)(F+G-2)=D+O(\rho)$ by (6) and sixth moments in an eigenbasis of $A$, with weights summing to one.

Let $s=3/2+O(F_0/\log m)$ be the exponent of Note 1633. For polynomials $P$ nonnegative on the real line, of fixed degree and bounded coefficients, and $|u|\le1$,
$$
           \mathbb E P(X)P(Y)
                  \le\|P(X)\|_s\|P(Y)\|_s+O_P(\rho^{10}).            \tag{7}
$$
Use the mixed weight bound of [Note 1633, (4)](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#english) after truncation of the values at $m^{\gamma/10}$, with $\gamma$ the small fixed power there. The $s$ norm term has factor $1+O(e^{-75F_0})$, and the other term is $O(m^{-\gamma/(2r)})$ times the truncation bound, $r=7/4$. Remove truncation and restore the full edge law by fixed high moments and Hölder. The errors suffice since $F_0\ge1+\log(2+\log m)$.

## 4　Higher terms cancel at the Gaussian reference

Fix an integer $l\ge3$. In (7) use the Taylor polynomial of the exponential through degree $2l$ applied to $t$ times the argument. It is positive on the nonnegative axis and exceeds the exponential on the negative axis by the sign of the remainder. Expand through order $2l$ in $t$, computing the coefficients with formal exponentials. After averaging over signs the remainder is uniformly $O_l(t^{2l+2})$. Use Taylor bounds on $|tX|\le1$, polynomial growth and fixed high moments elsewhere, then expand the outer norm powers near one. Replacing $s$ by $3/2$ in the coefficients costs $O_l(\rho t^2)$ since first moments vanish and the fixed coefficients have bounded derivatives in $s$.

Let $c_j(u)$ denote coefficient $j$ of the formal series
$$
           (\mathbb E e^{3tX/2})^{2/3}(\mathbb E e^{3tY/2})^{2/3}
                             -\mathbb E e^{t(X+Y)}.                 \tag{8}
$$
No exponential moments are required. For $u\sim N(0,A)$ put $\bar c_j=\mathbb E_u c_j(u)$. Apply (7) with $u/|u|$ and parameter $t|u|$, then integrate. All fixed moments of $|u|$ are uniformly bounded since $a=1$. Where the parameter exceeds a fixed small constant use the fixed moments of the homogeneous coefficients and Markov's inequality to any required fixed order. We obtain
$$
        \sum_{j=1}^{l}t^{2j}\bar c_{2j}
                   \ge-C_l(\rho^{10}+\rho t^2+t^{2l+2}).            \tag{9}
$$
By (6), $\bar c_2=O(\rho)$. Use $\mathbb E X^3Y=\mathbb E X^4/2+O(\rho)$ and its dual for unit $u$ to recover (4) up to $O(\rho)$. Thus
$$
        32\bar c_4=18\operatorname{tr} A^2-5D-4\mathbb E(J-1)^2
                                                      +O(\rho).     \tag{10}
$$

Put $W=\operatorname{tr} A^2+D+\mathbb E(J-1)^2$. For every $j\ge3$ and $0<\eta<1$ we have
$$
                     |\bar c_{2j}|\le C_{j,\eta}(W^{1-\eta}+\rho).
                                                                    \tag{11}
$$
In each term of the product in (8) realize all marginal moments by independent draws. Integration over the Gaussian $u$ gives a fixed polynomial in the Gram entries of these independent vectors for the form $A$. Each diagonal entry minus one is centered with second moment at most $2D$. Each off-diagonal entry has mean zero and second moment $\operatorname{tr} A^2$. Both have all fixed high moments bounded uniformly by the triangle inequality in an eigenbasis of $A$. The last term of (8) after integration uses only the moments of $F+G+2R=2F+2G-J$. After subtracting three this variable has mean $O(\rho)$, second moment $O(W)$ and uniformly bounded high moments.

Expand at the reference entries. Linear errors have expectation $O_j(\rho)$. Terms with at least two error factors cost $O_{j,\eta}(W^{1-\eta})$ by interpolating two second moments with high moments and using Hölder. Constant terms cancel exactly. Replacing the Gram matrix by the identity in the product amounts to using standard Gaussian marginal moments, giving the series $\exp(3t^2/2)$. The last term at reference value three gives the same series. This proves (11).

Finally take $t^2=\rho^\epsilon,\ l\ge1+1/\epsilon,\ \eta=\epsilon/2$. Divide (9) by $t^4$ and use (10), (11) to get
$$
          5D+4\mathbb E(J-1)^2
            \le18\operatorname{tr}A^2+C_\epsilon
                 (\rho^{1-\epsilon}+\rho^\epsilon W^{1-\epsilon/2}). \tag{12}
$$
Young's inequality gives $\rho^\epsilon W^{1-\epsilon/2}\le C_\epsilon(\rho^{\epsilon/2}W+\rho)$. Absorb the small multiples of $D$ and $\mathbb E(J-1)^2$ on the left and restore the scale $a$. This proves (3), with the vanishing extra coefficient of $\operatorname{tr}A^2$ retained. $\square$

**Consequence.** For arbitrary real symmetric $A$ use its positive and negative parts and the triangle inequality in second norm, losing at most a factor two in the constants and replacing the trace in the error by the nuclear norm. In the exact sharp case every centered left reading $b$ of second norm one satisfies
$$
                  \|\mathbb E b f f^\top\|_{\rm HS}^2\le72/5 .       \tag{13}
$$
Pair against $A$ and use Cauchy and (2). The finite graph version gives $O_\epsilon(1+\rho^{1-\epsilon}d)$. The constant bound in every fixed-dimensional limit still leaves a dimension-dependent error on the graphs.
