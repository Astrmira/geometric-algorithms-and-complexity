# 1998　先估切线方向，再估截距，两个误差用同一变化体

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [对数微分](1984_a_finite_list_from_a_small_logarithmic_differential.md#main) · [二阶变化](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main) · [锚点选择](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#main) · [有限核验](../experiments/handbook_20261223/curvature_products_and_anchor_budgets.py) · [English proof](#english)

<a id="main"></a>

## 1　把曲线测试换成关于末两维的仿射测试

沿用 [1995](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main) 至 [1997](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#main) 的数据。$L_1,L_2$ 是 $L$ 的两行，$a$ 是工作标号的投影齐次列。给出 $\theta$ 及所选 $q$ 个锚点上的实际数值
$$
                              v_i=L_1a_i\quad(i\in T).              \tag{1}
$$
它们共用 $\dim\theta+q$ 个实参数。$\mathcal K_*=\mathcal K\cap\{X:X_1a_i=0,\ i\in T\}$。给定任意小的固定 $\epsilon>0$，可把 $\delta>0$ 预先选得充分小。

**定理。** 对每个工作标号，至少有下列一种估计。右边的容差和尺度都不进入左边近似值的公式。

1. 能选到 $d_1$ 使 $|L_1a-d_1|\le g/4$。
2. 能选到 $\sigma,d_2$ 使
$$
              |\sigma|\asymp h/g,\qquad
                 |(L_2-\sigma L_1)a-d_2|\le \epsilon h .          \tag{2}
$$

所有备选值都来自有限张关于 $a,\theta,(v_i)$ 的预选半代数表。每个公式的复杂度和输出数上界独立于投影分辨率、全维树深度和 $\epsilon,\delta$。可用的公式总份数允许依赖前两者。对各锚点另有同类的有限值
$$
                         |L_2 a_i-v'_i|\lesssim\delta h_i .         \tag{3}
$$
这里仅须 $v_i$ 及该锚点的多项式和 $\theta$。已知的投影代表、坐标、测试下标和其他离散选择都只从此前预选的有限资料中取。

<a id="support"></a>

## 2　一条支撑函数推论

在 [1995 式 (2)](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main) 定义的体上，加上由实际成立的等式 $G_i=0$ 给出的约束 $dG_i(X)=0$。设所得体为 $\mathcal B$。给定一个有理函数 $Z$，其分母在实际处非零。由 [1984](1984_a_finite_list_from_a_small_logarithmic_differential.md#main) 可从 $\Phi_\nu,G_i,Z$ 的公式及外部参数给出值表，能选到 $\widehat Z$ 使
$$
            |Z-\widehat Z|\lesssim\max_{X\in\mathcal B}|dZ(X)|.    \tag{4}
$$
确实在线性空间 $\cap\ker dG_i$ 上，由 $X\mapsto(d\Phi_\nu(X)/w_\nu)_\nu$ 的像对 $\ell_\infty$ 范数作保范延拓。于是 $dZ=\sum\lambda_\nu d\Phi_\nu+\sum\mu_i dG_i$ 且 $\sum|\lambda_\nu| w_\nu$ 不超过右侧最大值。使用 $|\Phi_\nu|\lesssim w_\nu,\ G_i=0$ 即得。有理式可给分母加倒数变量，附等式 $u\,\mathrm{den}-1=0$。等式微分唯一确定新增变量的变化，所以原微分恒等式可在加变量后补上等式微分的线性组合，代价为零。各权重均不进入值表。这条推论也适用于未必有界的体，只需右侧上确界有限。

<a id="slope"></a>

## 3　控制斜率误差和剩余变化的乘积

取 $G_i=L_1a_i-v_i$，体为 $\mathcal K_*$。记
$$
                      M=\max_{X\in\mathcal K_*}|X_1a| .
$$
若 $M\le c g$，$c>0$ 足够小，在 (4) 取 $Z=L_1 a$ 即给第一种估计。以下 $M>cg$。$M$ 仅用于证明，无须预知是哪种情形。

把工作标号所选 $F(a,La;\theta)$ 给出的 $\rho=-F_1/F_2$ 当作 $L$ 的有理函数。对 $X\in\mathcal K_*$，置 $(A,B)^\top=Xa$。直接微分得
$$
         d\rho(X)=-\kappa A-\frac{F_{12}+\rho F_{22}}{F_2}
                                                    (B-\rho A).
$$
由 [1995 式 (3)](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main) 及 Hessian 界，在取得 $M$ 的变化上有
$$
     |F_{12}+\rho F_{22}|M\le
         |F_{12}A+F_{22}B|+|F_{22}|\,|B-\rho A|
                                  \lesssim b/h .
$$
因此对全部变化，由 [1997 式 (3)](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#main) 得
$$
       M\max_{\mathcal K_*}|d\rho|
                 \lesssim|\kappa|M^2+\delta h
                 \lesssim(\gamma^2+\delta)h .                       \tag{5}
$$
用 (4) 选到 $\sigma$，使 $M|\rho-\sigma|\lesssim(\gamma^2+\delta)h$。因 $M>cg$ 及 $|\rho|\asymp h/g$，$\delta$ 充分小时 $|\sigma|$ 在 $|\rho|$ 的一半和两倍之间。

**在第二次应用 (4) 中把已选的 $\sigma$ 固定。** 令 $Z=(L_2-\sigma L_1)a$。对同一体的各个变化，
$$
      |dZ(X)|\le |B-\rho A|+|\rho-\sigma| M
                                   \lesssim(\gamma^2+\delta)h .
$$
由 (4) 和 $\gamma^2=\sqrt\delta$ 即得 (2)。两次值表相继代入，只需对有界复杂度的有限图作一次合成。在 (4) 的每一次使用中，自变量都是 $L$ 和必要的倒数变量，其余仅取预选数据及本篇第 1 节列出的外部参数。无需把 $M$ 或构造 $\mathcal K$ 所用的主元行长作为参数。

最后，固定 $v_i$ 后，锚点的 $F(a_i,(v_i,Y_2);\theta)$ 在 $Y_2=L_2 a_i$ 处有模至多 $\delta b_i$，一阶导数模至少 $b_i/(Ch_i)$。取一元输出为 $Y_2$，直接用 [1984 式 (1)](1984_a_finite_list_from_a_small_logarithmic_differential.md#main)，即得 (3)。$\square$

---

<a id="english"></a>

## Estimate slope and intercept with the same variation body

Use Notes 1995 to 1997 and supply the $q$ actual values $v_i=L_1a_i$, $i\in T$, in addition to $\theta$. Set $\mathcal K_*=\mathcal K\cap\{X:X_1a_i=0,\ i\in T\}$. For any fixed $\epsilon>0$, take $\delta$ sufficiently small.

**Theorem.** At each working label one can either estimate $L_1a$ to absolute error $g/4$ or estimate $\sigma,d_2$ satisfying (2). Each anchor admits an estimate (3). All estimates are from preselected finite semialgebraic value tables in $a,\theta,(v_i)$ with previously preselected data. The complexity and number of outputs of each formula are independent of resolution, tree depth and both tolerances. The number of formulas may depend on the preceding finite constructions.

**Proof.** For a body given by Note 1995, equation (2), intersected with $dG_i(X)=0$ for equalities $G_i=0$ valid at the actual point, write $\mathcal B$ for the intersection. For any rational function $Z$ defined at that point, Note 1984 yields a table using the formulas of $\Phi_\nu,G_i,Z$ and the external parameters alone such that some entry satisfies (4). Indeed extend the functional $dZ$ on the image of $\cap\ker dG_i$ under $(d\Phi_\nu/w_\nu)_\nu$ with the maximum norm. This gives $dZ=\sum\lambda_\nu d\Phi_\nu+\sum\mu_i dG_i$ with $\sum |\lambda_\nu|w_\nu$ bounded by the supremum in (4). Use $|\Phi_\nu|\lesssim w_\nu$ and $G_i=0$. Rational functions are covered by adding reciprocal variables with equations $u\,\mathrm{den}-1=0$. Their differentials determine the added variations uniquely, so lifting the differential identity requires only multiples of these exact differentials at zero cost. No weight enters the table.

Apply this with $G_i=L_1a_i-v_i$ and put $M=\max_{X\in\mathcal K_*}|X_1a|$. If $M\le c g$ for sufficiently small fixed $c>0$, apply (4) to $L_1a$ for the first estimate. Otherwise differentiate $\rho=-F_1/F_2$ with respect to $L$. Writing $(A,B)^\top=Xa$ gives
$$
         d\rho(X)=-\kappa A-\frac{F_{12}+\rho F_{22}}{F_2}(B-\rho A).
$$
At a maximizer of $|A|$ the bounds in Note 1995 yield
$$
     |F_{12}+\rho F_{22}|M
          \le |F_{12}A+F_{22}B|+|F_{22}|\,|B-\rho A|\lesssim b/h .
$$
Thus $M\max_{\mathcal K_*}|d\rho|\lesssim|\kappa|M^2+\delta h\lesssim(\gamma^2+\delta)h$ by Note 1997. Choose $\sigma$ by (4) so that $M|\rho-\sigma|\lesssim(\gamma^2+\delta)h$. Since $M>cg$, for small enough $\delta$ we have $|\rho|/2\le|\sigma|\le2|\rho|$.

Hold this $\sigma$ fixed in a second application of (4), to $Z=(L_2-\sigma L_1)a$. On the same body $|dZ(X)|\le |B-\rho A|+|\rho-\sigma|M\lesssim(\gamma^2+\delta)h$. As $\gamma^2=\sqrt\delta$ this gives (2). Composition of the two finite semialgebraic tables has bounded complexity. Neither $M$ nor the lengths of the pivot rows are required as parameters.

Finally the univariate function $F(a_i,(v_i,Y_2);\theta)$ has value of modulus at most $\delta b_i$ and derivative of modulus at least $b_i/(Ch_i)$ at $Y_2=L_2a_i$. Apply Note 1984 to output $Y_2$ to obtain (3). $\square$
