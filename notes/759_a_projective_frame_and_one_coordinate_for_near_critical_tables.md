# 759　固定一个射影标架后，至多再固定一个标量坐标

2026-12-19 · [English proof](#english) · [一阶分类](757_at_most_one_direction_beyond_infinitesimal_projectivities.md#main) · [五段的选取](758_retaining_two_spread_parameters_and_the_five_time_intervals.md#main) · [从常数个点出发的方程组](599_a_well_conditioned_square_system_with_exact_incidences_and_late_triples.md#square) · [读出晚期面积](760_one_scalar_in_a_regular_projective_incidence_system_for_late_determinants.md#main)

<a id="main"></a>

## 1　方程里的常数

在 758 的归一化早期表上，仍记标号数和行数为 $N,J$，$n=N+J$，使用该篇的 $A,Q,\tau$。把点和直线都表示为三维齐次向量，每个向量指定一个分量为一，其余两个作为坐标。

**定理 1。** 可选四个标号，按顺序将其向量固定为
$$
                     e_1,\quad e_2,\quad e_3,\quad (1,1,1)^\top .
$$
其余 $d=2n-8$ 个标量中再固定一个点坐标 $z_j=\theta$。存在 $d-1$ 条选自早期表的关联，使用每条关联的方程
$$
                              l_i^\top p_u=0                         \tag{1}
$$
及这一个坐标方程得到正则方子系统。在实际坐标经下述变换后，方子系统有一个距离至多 $A^{O(1)}\tau$ 的精确实解。该解和雅可比逆的无穷范数至多 $A^{O(1)}$。没有入选的关联误差至多 $A^{O(1)}\tau$。

除 $\theta$ 外，系统系数全是绝对值至多三的整数。这里数的是实数系数，仍要指定离散关联、坐标图和所取解支。

<a id="frame"></a>

## 2　用最大面积三角形选三个标号

记原向量为 $P_u=(x_u,y_u,1)^\top,\ L_i=(-s_i,1,-b_i)^\top$。取 $C=(P_1,P_2,P_3)$ 使 $|\det C|$ 在三标号中最大，重编号不影响关联。记 $\beta_u=C^{-1}P_u$，取第四个标号使 $\min_j|\beta_{4j}|$ 最大。用 $\gamma_j=\beta_{4j}$。有
$$
            |\det C|\ge A^{-O(1)},\quad
            |\gamma_j|\ge A^{-O(1)},\quad
            1/3\le\max_j|\beta_{uj}|\le1 .                           \tag{2}
$$
下文的幂界可统一取固定指数。若不成立，可先取违反每个固定指数的对角子序列，再用 754 的域。

具体地，若最大面积可忽略，取一对横距至少 $\omega$ 的标号，则过它们的直线给出全表的非零仿射关系，与 755 引理 1 矛盾。于是 $C^{-1}$ 有固定幂界。各重心坐标是非零仿射式，在对应的基点值为一。由 755 引理 1，它们的乘积不能在全表可忽略，故所选第四点有要求的下界。最后一对估计来自 $\sum_j\beta_{uj}=1$ 及最大行列式换列。

取
$$
       G=\operatorname{diag}(1/\gamma_1,1/\gamma_2,1/\gamma_3)C^{-1}.
$$
$G,G^{-1}$ 的范数至多 $A^{O(1)}$。对每点取 $j(u)$ 使 $|\beta_{u,j(u)}|$ 最大，分量并列时任选一个。对每条直线取 $G^{-\top}L_i$ 中绝对值最大的分量 $d_i$，保留其正负号。用以下坐标
$$
        p_u^0=\frac{\gamma_{j(u)}}{\beta_{u,j(u)}}G P_u,\qquad
        l_i^0=G^{-\top}L_i/d_i .                                   \tag{3}
$$
所有归一化除数及其逆都有固定幂界。点上用的是变换前的重心坐标来选分量。这使同一分量类的归一化乘子绝对值之比至多三，下一篇会用到。四个标架点正好取到规定值。

<a id="pin"></a>

## 3　限制在标架不动的子空间

在原仿射坐标中先固定四个标号的两坐标。限制后的微分矩阵至多有一个奇异值低于 $A^{-C_1}$，$C_1$ 为某固定常数。否则沿子序列有两个正交单位向量，标架速度为零，微分残差均可忽略。由 757 的分类，它们在 $K$ 上有非平凡组合是射影运动。四个点在 $K$ 中构成标架，任何在其上点速度为零的射影运动都为零。事实上在 (3) 的标架里，生成矩阵先由三个坐标点强制为对角，再由第四点强制为标量。故该组合的点和行速度全部可忽略，由正交性矛盾。

在 (3) 的新坐标图里同样成立。固定 $G$，逐点逐线的坐标变换及逆变换的微分都有范数 $A^{O(1)}$，这是 (2)–(3) 的除数上下界给出的，逆变换以原来为一的分量重新归一化。关联残差变为原残差乘两个归一化乘子之积。微分后多出原残差乘该乘积的微分，范数至多 $A^{O(1)}\tau$。因此新坐标上若有二维子空间的单位向量残差一致可忽略，拉回后单位化仍然如此，违反上段的谱界。这里变换时不随速度重新选择 $G$ 或分量。

取新矩阵最小奇异值的一个单位右向量 $v$。若最小奇异值已有固定负幂下界，可任选一个非标架点坐标固定。否则可选一个点坐标 $j$ 使 $|v_j|\ge A^{-O(1)}$。确实在原坐标上，给定点速度和关联残差，用同行相隔至少 $\omega$ 的两个位置即能解出自身的两项行速度，损失 $O(1/\omega)$。换回 (3) 得到
$$
   \|v\|_\infty\le A^{O(1)}
      \big(\|\mathcal J'v\|_\infty+
                 \max_{\text{点坐标 }j}|v_j|+\tau\|v\|_\infty\big).
$$
这里 $\mathcal J'$ 是 (1) 在实际新坐标处的微分。吸收末项，按右侧两项中较大的一个分情形即可。将任意速度分到 $v$ 与其正交补上，对正交补用第二奇异值下界，沿 $v$ 用该坐标值，得到
$$
           \|h\|_\infty\le A^{O(1)}
                     \big(\|\mathcal J'h\|_\infty+|h_j|\big).        \tag{4}
$$

<a id="exact"></a>

## 4　选原始关联，保持方程是整数二次式

限制 $h_j=0$。在 $\mathcal J'$ 去掉第 $j$ 列的矩阵中选绝对行列式最大的 $d-1$ 行方阵。由 (4) 及最大子式换行，其逆无穷范数至多 $A^{O(1)}$。令 $\theta$ 等于实际坐标 $z_j$，加上这一坐标方程，全部雅可比逆仍有相同形式的界，因为补回的一列范数有固定幂上界。

在实际点的残差至多 $A^{O(1)}\tau$。二次余项逐行至多 $3\|h\|_\infty^2$，半径 $r$ 的球内 Lipschitz 常数至多 $6r$。以当前雅可比逆作固定迭代，按 [599 §2](599_a_well_conditioned_square_system_with_exact_incidences_and_late_triples.md#square) 在半径为逆范数乘残差上界两倍的球内得到精确解。因为 $A^{O(1)}\tau$ 可忽略，逆矩阵扰动级数也收敛，得到全部界。$\square$

<a id="english"></a>

## English proof

Use 758 with $n=N+J$ and its early table. Represent each point and line by a homogeneous three-vector, with a specified entry one. Four point vectors can be fixed to $e_1,e_2,e_3,(1,1,1)^\top$. Among the remaining $d=2n-8$ coordinates fix one point coordinate $z_j=\theta$. Together with $d-1$ selected early incidence equations $l_i^\top p_u=0$ this gives a regular square system with an exact real solution within $A^{O(1)}\tau$ of the transformed data. The solution and inverse Jacobian have sup norms bounded by $A^{O(1)}$. Residuals at unselected incidences are at most $A^{O(1)}\tau$. All coefficients except $\theta$ are integers of absolute value at most three. The incidence choices, charts and solution branch remain discrete data.

Put $P_u=(x_u,y_u,1)^\top,L_i=(-s_i,1,-b_i)^\top$. Choose $C=(P_1,P_2,P_3)$ of maximum absolute determinant, reindexing labels, and write $\beta_u=C^{-1}P_u$. Choose the fourth point maximizing $\min_j|\beta_{4j}|$ and put $\gamma_j=\beta_{4j}$. We have (2). Indeed, if a fixed inverse power bound fails, pass to a diagonal subsequence and use 754. A negligible maximum determinant would give an affine relation on all labels by taking two with abscissae at distance at least $\omega$, contradicting 755. Thus $C^{-1}$ has a fixed power bound. Each barycentric coordinate is a nonzero affine form, taking value one at its own basis point. Their product cannot be negligible everywhere by 755. Finally the coordinates sum to one and each is bounded by one by maximality of the determinant.

Set $G=\operatorname{diag}(1/\gamma_j)C^{-1}$. Choose $j(u)$ maximizing $|\beta_{uj}|$ and take $d_i$ to be an entry of maximum magnitude of $G^{-\top}L_i$, with its sign. Use (3). All normalization factors and reciprocals have fixed power bounds and the frame has the prescribed values. Choosing the point index by the original barycentric coordinates keeps absolute ratios of scale factors within each index class at most three.

First freeze the four points in the original affine coordinates. The restricted derivative has at most one singular value below $A^{-C_1}$ for some fixed $C_1$. Otherwise on a subsequence there are two orthonormal vectors with negligible residuals and zero frame motions. By 757 some nontrivial combination over $K$ is projective. A projective motion fixing a frame is zero. In the new frame the first three points force its generator to be diagonal and the fourth forces it to be scalar. All components of the combination are thus negligible, contradicting orthonormality.

The same bound up to fixed powers holds in the new charts. Keep $G$ and all indices fixed. The derivatives of both coordinate changes have norms $A^{O(1)}$ by (2) and (3), renormalizing at the original unit entry for the inverse. Each transformed incidence residual is the old residual times two scale factors. Differentiation adds the old residual times the derivative of their product, bounded in norm by $A^{O(1)}\tau$. A two-dimensional space of negligible residuals on unit vectors would therefore pull back to such a space after normalization.

Let $v$ be a unit right singular vector for the least singular value in the new charts. With $\mathcal J'$ the transformed derivative, we have
$$
  \|v\|_\infty\le A^{O(1)}
     \big(\|\mathcal J'v\|_\infty+
        \max_{j\text{ a point coordinate}}|v_j|+\tau\|v\|_\infty\big).
$$
Indeed in the old chart, two points of each row separated by at least $\omega$ recover line velocities from the point velocities and residuals with loss $O(1/\omega)$. Transfer to the new charts and absorb the last term. Either the least singular value already has a fixed inverse power bound and any free point coordinate works, or some point coordinate satisfies $|v_j|\ge A^{-O(1)}$. Splitting into $v$ and its orthogonal complement and using the second singular value yields (4).

Restrict to $h_j=0$ and choose a largest absolute square minor using the other $d-1$ columns. Row replacement and (4) bound the inverse by $A^{O(1)}$. Append the coordinate equation with $\theta$ equal to the actual chart coordinate. The full Jacobian inverse has the same type of bound since the restored column is bounded. At the transformed data the residual is at most $A^{O(1)}\tau$. The quadratic remainder has norm at most $3\|h\|_\infty^2$ and Lipschitz constant at most $6r$ on a ball of radius $r$. Iteration with the fixed inverse Jacobian as in 599 §2 gives an exact solution within twice the inverse bound times the residual bound. The perturbation series for the inverse converges as $A^{O(1)}\tau$ is negligible. $\square$
