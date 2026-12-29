# 2025　双端结式中横移与斜率的乘积可以在同一点很大

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [消元](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate) · [相对邻域](2015_a_preselected_affine_frame_from_widths_of_relative_neighborhoods.md#main) · [斜率判据](2017_a_projected_slope_at_one_endpoint_for_nonlinear_weak_net_tests.md#slope) · [有限核验](../experiments/handbook_20261223/codimension_two_single_log_and_dimension_twenty_six.py) · [English proof](#english)

<a id="main"></a>

## 1　先指定究竟控制哪些量

设 $U,T>0$ 是投影 $a$ 的两个坐标，$0<T\le U$。另取一个正坐标 $V$，记 $s=U+V+T,\ c=V+3T$。给 $G>0$，$h=GT/U$，$0<\delta<1/10$。考虑物理测试
$$
             P_1=T(y_1-s-z)+Uz,\qquad P_2=y_2-2y_1-c.
$$
代入 $y=Y+Bz,\ B=(b_1,b_2)^\top$。记 $A=U+(b_1-1)T,\ b=b_2-2b_1$。两式分别变为 $T(Y_1-s)+Az$ 和 $Y_2-2Y_1-c+bz$。消去 $z$ 得
$$
                F=A(Y_2-2Y_1-c)-bT(Y_1-s).                         \tag{1}
$$
$A$ 中 $U$ 的系数恒为一。以下 $b_1=1$。

取任意 $\beta\in[1,2]$，在参考点取 $b_2=2+\beta$，$L_1a=s,\ L_2a=2s+c$。物理标号取
$$
              z=-h,\qquad y_1=s+G-h,\qquad y_2=2y_1+c+\delta h .
$$
在 $Y_0=La$ 与 $Y_1=y-Bz$ 两端，$F$ 的值分别为 $0$ 与 $\delta Uh$。端点差为 $(G,2G+H)$，$H=(\beta+\delta)h$。两端斜率都是 $\rho=2+\beta T/U$。物理二阶及以上偏导全为零。

取相对半径 $0<\eta<1/2$。本篇的测试表只含 $L,B$ 各坐标、两端值和在 $(1,2),(0,1)$ 及物理坐标方向上的全部 Taylor 系数。可同时对任意有限组上述标号使用同一矩阵。下文的 $K$ 专指此表的 [2015](2015_a_preselected_affine_frame_from_widths_of_relative_neighborhoods.md#main) 连通相对邻域。没有假定进一步选出的锥生成元系数也满足这些比较。

<a id="family"></a>

## 2　共同扰动保持两端值

取 $|u|,|t|\le\eta/20$，置
$$
       b_2'=2+\beta+u,\quad L'_1a=s+tU,\qquad
                  L'_2a=2L'_1a+c+t(\beta+u)T .
$$
零端的两项恰抵消。标号端有 $Y'_1-s=G$（此处下标表示第一分量），$Y'_2-2Y'_1-c=(\beta+u+\delta)h$，故终点值仍为 $\delta Uh$。两个方向导数为 $-(\beta+u)T,U$，物理水平偏导为 $-2U-(\beta+u)T$。这些量和矩阵系数均符合相对比较。整个矩形连续经过参考点，故落在 $K$ 内。

令 $\Lambda=[L\ B],\ v=(a,z)^\top$，写 $\Delta\Lambda=\Lambda'-\Lambda$。直接计算得
$$
 \begin{split}
       \Delta\Lambda_1 v&=tU,\qquad \rho'-\rho=uT/U,\\
       (\Delta\Lambda_2-\rho\,\Delta\Lambda_1)v
                       &=u(tT-h),\\
       (\rho'-\rho)\Delta\Lambda_1 v&=utT .                          \tag{2}
 \end{split}
$$
取 $u=t=\eta/20$，让 $U/G\to\infty$。末两式的模除以 $H$ 均趋于无穷。因而仅凭双端小残差，不能推出 $|ut|\lesssim\delta G/U$。若只改变 $L_1$ 而漏掉 $L_2$ 的同步改变，则不再保持零端等式。

第 [2017 篇式 (7)](2017_a_projected_slope_at_one_endpoint_for_nonlinear_weak_net_tests.md#slope) 的第一项对本测试表为 $\gtrsim\eta^2 U/G$，第二项为 $\gtrsim\eta U/G$。后者用 $u$ 轴在零点处的单位切向量，它满足全部对数微分界。若固定 $a,G,\delta$ 和一个含 $N$ 个候选的表 $\sigma_j(a)$，则使该篇式 (1) 在**本表的 $K$** 上成立的 $\beta\in[1,2]$ 总长度至多 $C N\epsilon G/(\eta U)$。这是逐个候选解 $|2+\beta T/U-\sigma_j|\le\epsilon H/M_x$ 得到的，因 $M_x\ge\eta U/20$。

**适用范围。** 若加入恰好等于真实斜率的方向测试，其参考值为零，整个 $u$ 轴的非零部分即被排除。第 2017 篇允许先加表再估横向范围。此例也有直接的读数 $G=y_1-z-s$。它只否定从上述指定的双端条件直接推出同一点乘积有界的推理。

<a id="slide"></a>

## 3　无自由变量时的抛物线

另取
$$
       F=U^2(Y_2-2Y_1-c)-UT(Y_1-s)-T(Y_1-s)^2 .
$$
参考零端 $(s,2s+c)$ 的真实斜率为 $2+T/U$。取 $L'_1a=s+tU,\ L'_2a=2L'_1a+c+(t+t^2)T$，则零端值保持零，沿真实法向的位移正好是 $t^2 T$。固定终点在 $Y_1=s+G,\ Y_2=2Y_1+c+(G/U+(G/U)^2)T+\delta h$。终点值恒为 $\delta U^2 h$。沿 $(1,2)$ 的零端一阶偏导由 $-UT$ 变为 $-(1+2t)UT$，垂直偏导与全部二阶偏导均不变。对 $|t|\le\eta/20$ 仍满足第 1 节所列的比较。水平二阶项按 $G^2/(U^2h)$ 归一为 $2G/U$，而法向位移除以 $h$ 为 $t^2U/G$。这一计算同样没有加入真实切向测试。$\square$

---

<a id="english"></a>

# A large product of horizontal motion and slope variation at a single parameter

Substitute $y=Y+Bz$ in the two physical tests of Section 1. The coefficient of $z$ in the first is $A=U+(b_1-1)T$ and in the second it is $b=b_2-2b_1$. Elimination gives (1). At $b_1=1$, $b_2=2+\beta$, $1\le\beta\le2$, take the specified data with $h=GT/U$. The endpoint values are $0,\delta Uh$, the displacement is $(G,2G+H)$ with $H=(\beta+\delta)h$, and the slope at both ends is $2+\beta T/U$.

Consider only the relative comparisons for the entries of $L,B$ and the endpoint Taylor tables in physical coordinates and in directions $(1,2),(0,1)$. In the two-parameter family of Section 2 the two terms at the initial endpoint cancel. At the terminal point the first coordinate minus $s$ is $G$ and the second minus twice the first and $c$ is $(\beta+u+\delta)h$. Thus both endpoint values stay fixed. The directional derivatives are $-(\beta+u)T,U$, the physical horizontal derivative is $-2U-(\beta+u)T$, and higher derivatives vanish. For $|u|,|t|\le\eta/20$ all comparisons hold, and this connected rectangle contains the reference point.

Equation (2) now follows by subtracting the two matrices. At $u=t=\eta/20$ both the normal displacement and the product of slope change with horizontal motion, divided by $H$, diverge as $U/G\to\infty$. In particular small endpoint residuals alone do not give a bound $|ut|\lesssim\delta G/U$. The two tests of [2017, formula (7)](2017_a_projected_slope_at_one_endpoint_for_nonlinear_weak_net_tests.md#slope) for this list are bounded below by constants times $\eta^2 U/G$ and $\eta U/G$, respectively, using the unit tangent along $u$ for the second. At fixed $a,G,\delta$ a list of $N$ projected slopes covers at most $C N\epsilon G/(\eta U)$ length in $\beta$ for the criterion using this original neighborhood, since $M_x\ge\eta U/20$.

Additional cone coefficients or tests may shrink the neighborhood. The true tangent test has value zero at the reference point and removes all nonzero $u$ in the family. Also $G=y_1-z-s$ is directly available here. This example only concerns the stated inference from the given tests.

For the cubic in Section 3 the initial endpoint moves by $tU$ horizontally and $(2U+T)t+Tt^2$ vertically. Substitution preserves its zero value and gives normal displacement $Tt^2$ for the true initial slope $2+T/U$. The other endpoint is fixed with value $\delta U^2h$. The only varying directional derivative in the sheared table changes from $-UT$ to $-(1+2t)UT$. The normalized second derivative is $2G/U$ while the normalized normal displacement is $t^2U/G$. This example again omits the true tangent test. $\square$
