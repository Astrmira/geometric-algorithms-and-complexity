# 748　沿行三点内插至多有三个极小奇异方向

2026-12-19 · [English proof](#english) · [传播和斜率](746_polynomial_values_on_expanding_tables_of_approximate_lines.md#main) · [多项式分割](747_a_polynomial_wall_for_three_coordinates_on_a_dense_table.md#main) · [原来的常数界](579_spectral_multiplicity_at_a_horizontal_quantile_and_growth_at_the_same_scale.md#main) · [弱网应用](751_a_single_positive_singular_direction_carries_all_late_errors.md#main)

<a id="main"></a>

## 1　第三个方向之外有谱隙

采用 746 的横向跨度和 $n,w,A$ 及 747 的两种双侧密度界，分别用 $\alpha_0,\beta_0$ 和 $\alpha,\beta$。假设行内横坐标互异，且
$$
                            3\alpha+2\beta>3 .
$$
每行可只列出相对于本行最左、最右项的竖直内插误差，亦可列出全部三点误差。记此线性矩阵为 $M$，奇异值按 $M^\top M$ 的 $N$ 个特征值开方，含零。

**定理 1。** 存在仅依赖四个指数的常数 $C$，在 $\rho$ 和密度加性余项充分小、$n$ 充分大时，至多三个奇异值小于
$$
                 A^{-C}=(2n/w)^{-C(1+\log\log(4n))}.                 \tag{1}
$$
其中 $1,x$ 总给出两个精确零方向。因而只可能另有一个方向。这里行内的横向参数是唯一给定的坐标，定理不需要预先给出纵坐标。

若结论不成立，取 $\rho\to0,n\to\infty$ 且密度加性余项趋于零的反例使第四小奇异值可忽略。取小奇异子空间中与 $1,x$ 正交的两个标准正交向量 $f,g$。按标号置
$$
                      Z_u=(x_u,f_u,g_u).
$$
其行内端点弦为 $L_i(z)$，方向为 $v_i=(1,s_i,t_i)$，两斜率绝对值至多 $2/w$。各 $Z_u$ 到 $L_i(x_u)$ 的误差可忽略。不存在系数无穷范数一的仿射多项式在全体 $Z_u$ 上取可忽略值。事实上对 $f,g$ 分别作内积先去掉后两个系数，再用相距至少 $w$ 的两个横坐标去掉其余系数。

<a id="normal"></a>

## 2　从三个方向读出切平面上的二次型

由 747，取一个系数无穷范数一、次数有固定上界的多项式 $P$，在全表上取可忽略值。允许先取子序列，选能做到这一点的最低次数 $D$，故 $D\ge2$。所有 $P\circ L_i$ 的系数都可忽略。记 $G=\nabla P,\ H=\nabla^2P$。以下 $A^{O(1)}$ 的指数可以依赖 $D$。用同一个可忽略的正数 $e$ 控制端点弦逼近误差和上述单变量系数，置 $h=e^{1/100}$。

除 $o(N)$ 个标号外，$\|G(Z_u)\|\ge h$。否则在子序列上有固定正比例的标号梯度可忽略。$P$ 的非常数系数中至少一项有只依赖 $D$ 的正常数下界，否则常数项无法抵消。故某个偏导归一化后由 746 引理 1 在全表取可忽略值，违反次数极小。由于 $f$ 到 $\operatorname{span}(1,x)$ 的无穷范数距离至少为 $1/\sqrt N$，746 引理 2 保证再去掉 $o(N)$ 个标号后，每个标号处都可选三条关联行，其 $s_i$ 两两相距至少 $h$。例如用长度 $2h$ 和比例 $1/4$ 贪心选取。称剩下的标号为好点。被去掉的标号合计只占 $o(I)$ 次关联。

以下在好点处计算 $G,H$。沿行先求导，再由 $L_i(x_u)$ 移回 $Z_u$，对全部关联行有
$$
                 |G\cdot v_i|+|v_i^\top H v_i|\le A^{O(1)}e.          \tag{2}
$$
用其中两条分开的行解出 $G_1,G_2$，得
$\|G\|\le A^{O(1)}(|G_3|+e)/h$，故 $|G_3|\ge A^{-O(1)}h^2$。写
$$
        a=(1,0,-G_1/G_3),\qquad b=(0,1,-G_2/G_3).
$$
每个 $v_i$ 与 $a+s_i b$ 相差至多 $A^{O(1)}e h^{-2}$。二次式 $(a+s b)^\top H(a+s b)$ 在三个选中斜率上的绝对值至多 $A^{O(1)}e h^{-2}$，因为这些位置的 $a+s_i b$ 与 $v_i$ 同为 $A^{O(1)}$ 有界。三点插值给出
$$
              |a^\top H a|+|a^\top H b|+|b^\top H b|
                                \le A^{O(1)}e h^{-4}.
$$
所以对所有关联行，$a^\top H v_i,b^\top H v_i$ 也有此界，代回时用 $\|a\|+\|b\|\le A^{O(1)}h^{-2}$。这两项正是 $H v_i-(H v_i)_3G/G_3$ 的头两个坐标。于是
$$
                   \|G\wedge(Hv_i)\|\le A^{O(1)} e h^{-4}.          \tag{3}
$$

<a id="wronskian"></a>

## 3　穿过可能有奇点的部分

对次数至多 $D$ 的两个实单变量多项式 $p,q$，有
$$
   \sup_{s,t\in[0,1]}|p(s)q(t)-q(s)p(t)|
            \le C_D\|pq'-qp'\|_{\rm coeff}.                       \tag{4}
$$
右侧用系数无穷范数。若线性相关则两侧都为零。否则把系数向量换为它们张成的平面的一组标准正交基，两侧同乘变换行列式的绝对值。在所有这样的基上，左侧有界，右侧的范数有正常数下界，由紧致性及朗斯基行列式为零会使 $p/q$ 恒定即得。这一步无需沿区间对某个梯度分量作除法。

仅保留至少一半项是好点的行及其好点关联，损失 $o(I)$。在每条保留行上置 $G_i(z)=G(L_i(z))$。由 (3) 移回端点弦，$G_i\wedge G_i'$ 的每个坐标在全部好点横坐标处都至多 $A^{O(1)}e h^{-4}$。按 746 的分隔节点法插值，固定次数下系数也满足此界。逐对用 (4)，再移回真实点，同一保留行上的任意两好点满足
$$
                 \|G(Z_u)\wedge G(Z_v)\|\le A^{O(1)}e h^{-4}.
$$
两法向量长度至少为 $h$，其单位方向在忽略正负号后至多相差 $A^{O(1)}e h^{-6}$，仍可忽略。

<a id="plane"></a>

## 4　得出一个共同平面

按 746 引理 3，有一个分量覆盖 $1-o(1)$ 比例的标号。沿简单路传递，分量内的好点单位法向量在允许变号后都与一个固定单位向量 $\nu$ 相差可忽略。由 (2) 及 $\|G\|\ge h$，该分量每行都有 $|\nu\cdot v_i|$ 可忽略。故 $\nu\cdot Z_u$ 在分量上与一个常数相差可忽略，再用 746 引理 1 扩至全表。这与第 1 节的仿射独立矛盾。$\square$

几何动机见 [Guth–Katz 对平坦点的讨论](https://arxiv.org/pdf/1011.4105#page=26)。此处用梯度外积及 (4) 处理小残差，允许中间位置梯度消失。式 (1) 不约束第三小奇异值与零的距离，也没有直接排除 [580 的必要条件](580_a_common_bounded_dimensional_spectral_obstruction_for_arbitrary_planar_inputs.md#main)。

<a id="english"></a>

## English proof

Assume both density bounds of 747 and the horizontal spread of 746, with distinct abscissae on each row and $3\alpha+2\beta>3$. For each row take the vertical interpolation errors relative to the chord between its extreme abscissae, optionally including all triple errors. Let $M$ be the resulting linear matrix, counting singular values via the $N$ eigenvalues of $M^\top M$. For sufficiently small $\rho$ and additive density error and large $n$, at most three singular values are below $A^{-C}$ for some $C=C(\alpha_0,\beta_0,\alpha,\beta)$, with $A=(2n/w)^{1+\log\log(4n)}$. Two zero directions are $1,x$.

Suppose otherwise. Pass to a sequence with $\rho\to0,n\to\infty$ and vanishing additive error on which the fourth smallest singular value is negligible in the sense of 746. In the small right singular subspace take two orthonormal vectors $f,g$ perpendicular to $1,x$. Put $Z_u=(x_u,f_u,g_u)$. On each row $i$, the endpoint chord $L_i$ has derivative $v_i=(1,s_i,t_i)$ with slopes bounded by $2/w$. All errors $Z_u-L_i(x_u)$ are negligible. No affine polynomial of coefficient sup norm one can have negligible values at all $Z_u$. Taking inner products with $f,g$ first makes the last two coefficients negligible. Two abscissae at distance at least $w$ then suffice for the other two.

By 747, after allowing subsequences take the smallest fixed degree $D$ for which a polynomial $P$ of coefficient sup norm one has negligible values on all labels. Thus $D\ge2$. All coefficients of all $P\circ L_i$ are negligible by 746. Put $G=\nabla P,H=\nabla^2 P$. Bound those coefficients and the chord errors by a common negligible positive $e$ and put $h=e^{1/100}$. Constants in $A^{O(1)}$ may depend on $D$.

All but $o(N)$ labels have $\|G(Z_u)\|\ge h$. Otherwise on a subsequence some normalized partial derivative has negligible values on a positive fraction, hence everywhere by 746, contradicting minimality. Such a derivative exists since at least one nonconstant coefficient has size bounded below in terms of $D$ by boundedness of the arguments and smallness of the evaluations. Also $f$ has sup distance at least $1/\sqrt N$ from $\operatorname{span}(1,x)$. By Lemma 2 of 746 with interval length $2h$ and fraction $1/4$, outside another $o(N)$ labels one can greedily choose three incident rows with $s_i$ mutually separated by at least $h$. Call the remaining labels good. The discarded labels account for $o(I)$ edges.

At a good label evaluate $G,H$ at $Z_u$. Differentiate on the chord and transfer back to $Z_u$. For every incident row,
$$
                 |G\cdot v_i|+|v_i^\top H v_i|\le A^{O(1)}e .
$$
Solving for $G_1,G_2$ with two separated slopes gives $\|G\|\le A^{O(1)}(|G_3|+e)/h$, hence $|G_3|\ge A^{-O(1)}h^2$. For
$$
                 a=(1,0,-G_1/G_3),\qquad b=(0,1,-G_2/G_3)
$$
each $v_i$ differs from $a+s_i b$ by at most $A^{O(1)}e h^{-2}$. Thus $(a+s b)^\top H(a+s b)$ has magnitude at most $A^{O(1)}e h^{-2}$ at the three chosen slopes, where the vectors $a+s_i b$ are bounded by $A^{O(1)}$. Interpolation bounds all three coefficients by $A^{O(1)}e h^{-4}$. The same bound applies to $a^\top H v_i,b^\top H v_i$ for every incident row, using $\|a\|+\|b\|\le A^{O(1)}h^{-2}$. These are the first two coordinates of $H v_i-(H v_i)_3 G/G_3$. Consequently $\|G\wedge (H v_i)\|\le A^{O(1)}e h^{-4}$.

For polynomials $p,q$ of degree at most $D$ we use
$$
        \sup_{s,t\in[0,1]} |p(s)q(t)-q(s)p(t)|
                          \le C_D \|pq'-qp'\|_{\rm coeff}
$$
with the coefficient sup norm. For dependent polynomials both sides vanish. Otherwise pass to an orthonormal basis of the plane of their coefficient vectors. Both sides scale by the same absolute determinant. On this compact set of bases the left side is bounded, and the Wronskian norm is bounded away from zero since a zero Wronskian would give a constant quotient.

Keep only rows with at least half their labels good and only their good incidences, losing $o(I)$ edges. Along any retained row let $G_i(z)=G(L_i(z))$. The bound for the wedge transfers to $G_i\wedge G_i'$ at all good abscissae. Using separated nodes as in 746 bounds its coefficients by $A^{O(1)}e h^{-4}$. Apply the Wronskian estimate to each coordinate pair and transfer back. At two good labels on the same row the wedge of their gradients has norm at most $A^{O(1)}e h^{-4}$. After normalization the two directions differ up to sign by at most $A^{O(1)}e h^{-6}$, still negligible. This argument tolerates gradient zeros between the samples.

By Lemma 3 of 746 a component contains a $1-o(1)$ fraction of the labels. Along simple paths all unit normals agree up to sign and negligible errors with a common unit vector $\nu$. The first derivative estimate and $\|G\|\ge h$ show that $|\nu\cdot v_i|$ is negligible for every row in that component. Hence $\nu\cdot Z_u$ differs negligibly from a constant on the component, and then everywhere by propagation. This contradicts the initial affine independence. $\square$

For the flat point argument motivating this proof, see [Guth–Katz](https://arxiv.org/pdf/1011.4105#page=26). The result leaves the third smallest singular value uncontrolled.
