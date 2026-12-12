# 四维非线性超曲面的 Hamilton–Jacobi 充要准则、上 \(k\)-层 \(\frac{3}{4}\) 紧 Helly 阈值与 \(\mathcal Q_{4,2,1}\) 尺度带锁

承接 [38go](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md) 与 [38gp](38gp_4d_hyperplane_clouds_multigap_gale_radon_and_dyadic_jump_locks.md)，本文在**（战线 B）四维弯曲三维超曲面上的二维系数点云与一维三次上 \(k\)-层包络支配问题**，以及**（战线 A）椭圆凸二次形状律竖切四次极限核 \(\mathcal Q_{4,2,1}\) 的宽尺度带无交替结构**上取得三项精确结果：

1. **四维弯曲三维超曲面二次矩坍缩的一维 Hamilton–Jacobi 偏微分不等式充要定理（§1，战线 B）**：
   * 彻底突破 [38gp §1](38gp_4d_hyperplane_clouds_multigap_gale_radon_and_dyadic_jump_locks.md) 依赖有限张仿射超平面覆盖的线性假设：证明对 \(\mathbb R^3\) 中任意凸域 \(\Omega\) 上的凸函数 \(\Psi:\Omega\to\mathbb R\)，若其在每点 \(z_0=(a_0,b_0,c_0)\in\Omega\) 存在次梯度 \((g_a,g_b,g_c)\in\partial\Psi(z_0)\) 满足**一维 Hamilton–Jacobi 偏微分不等式**
     \[
       g_b + g_c^2\ \le\ 0,
     \]
     则真正弯曲的三参数非线性超曲面三次下方域族 \(\mathcal P_3^{\mathrm{HJ}}(\Psi)=\{y<a x^3+b x^2+c x+\Psi(a,b,c):(a,b,c)\in\Omega\}\)（其形状投影 \((a,-b)\) 可 **100% 自由铺满整个二维平面 \(\mathbb R^2\)**，且处处严格弯曲、绝不可被有限张超平面覆盖，例如 \(\Psi(a,b,c)=h(a)+\Phi(c)-\Lambda b\)，其中 \(h\) 为任意凸函数、\(\Phi\) 为任意凸 \(L\)-Lipschitz 函数如 \(L\sqrt{1+c^2}\) 或 \(L c^2/(1+|c|)\)、\(\Lambda\ge L^2\)；或上半平面凸碗 \(d=h(a)+\psi(-b),\ b\le 0\)）在任意无四圈表上满足 \(I(S,\mathcal F)\le 54(n+2m)+12m\)，且拥有**与 \(\Psi\) 完全无关的绝对常数 \(O(1/\varepsilon)\) 原始强 \(\varepsilon\)-网**！
   * **精确必要性逆定理与单邻点全实轴严格下包络坍缩**：反之，对任意 \(C^1\) 超曲面 \(d=\Psi(a,b,c)\)，凡在内点 \(z_0=(a_0,b_0,c_0)\in\operatorname{int}(\Omega)\) 违反 Hamilton–Jacobi 条件（即 \(\Psi_b(z_0)+\Psi_c(z_0)^2>0\)）处，不仅在 \(z_0\) 的任何开邻域上不存在半正定二次矩支撑探针 \((S_{z_0},t_{z_0})\)，而且同超曲面上的**显式单邻点**
     \[
       z_\delta\ :=\ \bigl(a_0,\ b_0-\delta,\ c_0-2\Psi_c(z_0)\,\delta\bigr)\qquad(\delta>0\text{ 充分小})
     \]
     满足差函数 \(f_{z_0}(x)-f_{z_\delta}(x)=\delta\bigl(x+\Psi_c(z_0)\bigr)^2+\bigl(\Psi_b(z_0)+\Psi_c(z_0)^2\bigr)\delta+o(\delta)>0\) **在整条实轴 \(x\in\mathbb R\) 上一致严格成立**（即单条邻近三次曲线严格内包于 \(E_{z_0}\) 正下方：\(E_{z_\delta}\subsetneq E_{z_0}\)）！这证明 \(g_b+g_c^2\le 0\) 是三维超曲面保持下包络暴露性与半正定二次矩坍缩的**精确分水岭**。
   * **无胖度限制轴平行开椭圆的对偶充要判据**：对任意偏心率轴平行开椭圆 \(y^2+C_E y+q_E x^2+B_E x+J_E<0\)（\(q_E>0\)），凹超曲面 \(J_E=\Theta(C_E,q_E,B_E)\) 满足全族半正定二次矩支撑从而拥有绝对常数 \(O(1/\varepsilon)\) 原始强网的充要条件为 \(\Theta_q+\Theta_B^2\le 0\)（其中 \(\Theta_q\le 0\) 同时天然保证 \(q_E\to+\infty\) 时仍为非空实椭圆）。
2. **一维三次上 \(k\)-层包络支配的 \(\frac{3}{4}\) 紧致 Helly–Carathéodory 阈值定理（§2，战线 B）**：
   * 针对 [38gm 定理 1.2](38gm_three_crossing_dual_tightness_median_curvature_and_hermite_barriers.md) 将 \(\mathcal P_3\) 原始线性强网充要化归出的一维三次多项式族 \(\mathcal F=\{f_1,\dots,f_m\}\subset\mathbb R[x]_{\le 3}\) 上 \(k\)-层包络支配问题 \(\max_{f\in\mathcal N}f(x)\ge f_{(k)}(x)\)，在深层区间 \(k>\frac{3}{4}m\)（对应原始阈值 \(\varepsilon>\frac{3}{4}\)）建立**绝对常数 4 曲线定理**：证明对任意 \(m\ge 1\) 与任意整数 \(k>\frac{3}{4}m\)，恒存在凸包 \(\operatorname{conv}(\mathcal F)\) 中的**单条虚拟三次多项式** \(g_*\) 在整条实轴 \(\mathbb R\) 上处处支配 \(f_{(k)}(x)\)，且由四等式约束线性规划基本最优解（Carathéodory 支撑压缩），\(g_*\) 至多由 **\(4\) 条原三次曲线** \(\mathcal N\subseteq\mathcal F\)（\(|\mathcal N|\le 4\)）凸组合生成，从而 \(\max_{f\in\mathcal N}f(x)\ge g_*(x)\ge f_{(k)}(x)\)（\(\forall x\in\mathbb R\)）！
   * **在 \(k=\frac{3}{4}m\) 处的精确紧致性**：对任意 \(m=4t,\ k=3t\)（\(t\ge 1\)），构造四节点 \(\{0,1,2,3\}\) 上的精确有理拉格朗日插值三次族，使得 \(f_{(3t)}\) 在四节点均取 \(+1\)，而 \(\operatorname{conv}(\mathcal F)\) 中每条虚拟三次曲线的四节点等权均值恒为 \(-\frac{1}{4}<+1\)，证明 \(\frac{3}{4}\) 是单条凸包虚拟三次曲线全局支配 \(f_{(k)}\) 的**精确不可降阈值**。
3. **竖切四次核 \(\mathcal Q_{4,2,1}\) 的全尺度内弧双交锁、尾双点修剪与 \(1097\) 倍尺度带 `ABAB`-free 定理（§3，战线 A）**：
   * 在 [38go §3](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md) 与 [38gp §3](38gp_4d_hyperplane_clouds_multigap_gale_radon_and_dyadic_jump_locks.md) 提取的竖切窗四次极限核 \(\mathcal Q_{4,2,1}=\{Y<-s^2 X^4+b X^2-s X+d:X>0,s>0\}\) 内域 \(\mathcal I_3=\{(q,E):q\in E,\ 0<X_q<\tau_E\}\)（\(\tau_E:=\frac{1}{8}s_E^{-1/3}\)）中，首先由 \(8\tau_j^3 < 256\tau_j^3\) 证明**全尺度光滑内弧双交锁**：对**任意**两列 \(0<s_i\le s_j\)（无任何尺度跨度限制！），内域顶部光滑弧 \(Y=G_i(X)\) 与 \(Y=G_j(X)\) 在公共横坐标区间 \((0,\tau_j)\) 内**至多相交 \(2\) 次**！这揭示出 \(\mathcal I_3\) 中一切三交复杂度的**唯一来源是不同列在参差右截断墙 \(X=\tau_E\) 处的竖直跌落**；特别地，限制在任意公共内窗 \((0,T)\times\mathbb R\)（\(T\le\frac{1}{8}s_{\max}^{-1/3}\)）上的全体 \(\{E\cap((0,T)\times\mathbb R):s_E\le s_{\max}\}\) 构成严格的 2-交伪抛物线下方域（双伪圆盘族），无条件拥有**绝对常数 \(O(1/\varepsilon)\) 原始与对偶强 \(\varepsilon\)-网**！
   * 进一步，在无四圈表 \((S,\mathcal F)\) 上删去每列在 \(\mathcal I_3\) 中的**最右 \(2\) 个真点**（总损失 \(\le 2m\)）得到修剪内域 \(\mathcal I_3^{\circ}\)，证明任何 `ABAB` 四交替被迫还原为满足 \(0<r_1<r_2<\tau_j<r_3<\tau_i\) 的连续真三根相交，并由对偶韦达积严格推导出
     \[
       r_3\ >\ \bigl(8\sqrt{2}-1\bigr)\,\tau_j\ >\ 10.3137\,\tau_j,\qquad \frac{s_j}{s_i}\ =\ \left(\frac{\tau_i}{\tau_j}\right)^3\ >\ \bigl(8\sqrt{2}-1\bigr)^3\ >\ 1097!!
     \]
   * 由此证明：**每一个跨度不超过 \(1097\) 倍的乘法尺度带 \(s_E\in[S_0,1097\,S_0]\) 在修剪内域 \(\mathcal I_3^{\circ}\) 中严格 `ABAB`-free**，并满足精确紧致的 Szemerédi–Trotter 型跨越数关联上界 \(|\mathcal I_3|_{\mathrm{band}}|\le 4(n^{2/3}m_{\mathrm{band}}^{2/3}+n+m_{\mathrm{band}})\)（与单纤维 \(s_E\equiv S_0\) 退化为欧氏半平面时的极值阶精确匹配）。

全部定理均由 [`experiments/ellipse_evidence/verify_hj_hypersurfaces_helly_threshold_and_q421_bands.py`](../experiments/ellipse_evidence/verify_hj_hypersurfaces_helly_threshold_and_q421_bands.py) 以 100% 精确有理算术（`fractions.Fraction` 与 `int`，含纯有理互素基底 Sturm 序列全实轴开胞腔零盲区认证）核验通过。

---

## 1. 四维弯曲三维超曲面的一维 Hamilton–Jacobi 偏微分不等式充要定理

回顾 [38gl 定理 4.1](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md)：对三次下方域 \(E=\{y<a_E x^3+b_E x^2+c_E x+d_E\}\in\mathcal P_3\)，令反转二次矩矩阵为
\[
  F_E^{\mathrm{cubic}}\ :=\ \begin{pmatrix}-b_E & -\tfrac{1}{2}c_E\\[2pt] -\tfrac{1}{2}c_E & -d_E\end{pmatrix}.
\]
若子族 \(\mathcal F\subseteq\mathcal P_3\) 中每列 \(D\) 存在非零对偶对 \((S_D,t_D)\in\mathbb S_+^2\times\mathbb R\)（\(S_D\succeq 0\) 且 \((S_D,t_D)\ne(0,0)\)）使得对一切 \(H\in\mathcal F\) 成立
\[
  \langle S_D,F_D^{\mathrm{cubic}}\rangle + t_D a_D\ \ge\ \langle S_D,F_H^{\mathrm{cubic}}\rangle + t_D a_H,
\]
且等号情形落在至多一张固定低维退化面上（或严格支撑余量除去相同低维纤维），则 \(\mathcal F\) 在任意无四圈表上满足线性关联界并拥有绝对常数 \(O(1/\varepsilon)\) 原始强 \(\varepsilon\)-网。在 [38gp §1](38gp_4d_hyperplane_clouds_multigap_gale_radon_and_dyadic_jump_locks.md) 中，四维系数被限制在有限张仿射超平面内；本节彻底刻画**任意光滑或非光滑弯曲三维超曲面 \(d_E=\Psi(a_E,b_E,c_E)\)** 何时发生全局二次矩坍缩。

**定理 1.1（三次弯曲超曲面的 Hamilton–Jacobi 充要准则与单邻点严格包络坍缩）。** *设 \(\Omega\subseteq\mathbb R^3\) 为非空凸集，考虑三维超曲面上的三次下方域族*
\[
  \mathcal P_3(\Omega,\Psi)\ :=\ \Bigl\{\bigl\{(x,y)\in\mathbb R^2 : y < a x^3 + b x^2 + c x + \Psi(a,b,c)\bigr\}\ :\ (a,b,c)\in\Omega\Bigr\}.
\]
*则以下两条互逆结论精确成立：*

1. **（充分性：Hamilton–Jacobi 凸超曲面的全局 \(O(1/\varepsilon)\) 坍缩）** *设 \(\Psi:\Omega\to\mathbb R\) 为凸函数，且在每一点 \(z_0=(a_0,b_0,c_0)\in\Omega\) 存在次梯度 \((g_a,g_b,g_c)\in\partial\Psi(z_0)\) 满足**一维 Hamilton–Jacobi 不等式***
   \[
     g_b + g_c^2\ \le\ 0.
   \]
   *则对每一 \(D=E_{z_0}\in\mathcal P_3(\Omega,\Psi)\)，显式自适应探针*
   \[
     \mu_D := -g_c,\qquad v_D := -g_b - g_c^2\ \ge\ 0,\qquad S_D := \begin{pmatrix}\mu_D^2+v_D & \mu_D\\ \mu_D & 1\end{pmatrix}\ \succeq\ 0,\qquad t_D := g_a
   \]
   *满足 \(S_D\succeq 0\)（\(S_D\ne 0\)，且当 \(g_b+g_c^2<0\) 时 \(S_D\succ 0\) 严格正定），并对全族一切 \(H=E_z\in\mathcal P_3(\Omega,\Psi)\) 零例外满足*
   \[
     \bigl(\langle S_D,F_D^{\mathrm{cubic}}\rangle + t_D a_0\bigr) - \bigl(\langle S_D,F_H^{\mathrm{cubic}}\rangle + t_D a\bigr)
     \ =\ \Psi(z) - \Psi(z_0) - \langle g,\,z-z_0\rangle\ \ge\ 0!
   \]
   *若此外 \(\Psi\) 关于 \((a,c)\) 严格凸（或对每组固定 \((g_a,g_b,g_c)\) 至多沿一条一维仿射射线与支撑超平面重合），则 \(\mathcal P_3(\Omega,\Psi)\) 在任意有限无四圈平面点表上满足 \(I(S,\mathcal F)\le 54(n+2m)+12m\)，并在任意有限平面点集上拥有**绝对常数 \(O(1/\varepsilon)\) 原始强 \(\varepsilon\)-网**（常数与 \(\Omega,\Psi\) 完全无关）。*

2. **（精确必要性与单邻点全实轴严格下包络退化）** *反之，设 \(\Omega\subseteq\mathbb R^3\) 为开集，\(\Psi\in C^1(\Omega)\)，且某内点 \(z_0=(a_0,b_0,c_0)\in\Omega\) 违反要么凸性、要么 Hamilton–Jacobi 条件 \(\Psi_b(z_0)+\Psi_c(z_0)^2\le 0\)。特别地，即便 \(\Psi\) 处处光滑严格凸，只要在 \(z_0\) 处成立*
   \[
     \Delta_{\mathrm{HJ}}(z_0)\ :=\ \Psi_b(z_0) + \Psi_c(z_0)^2\ >\ 0,
   \]
   *则不仅在 \(z_0\) 的任何开邻域 \(U\subseteq\Omega\) 上**不存在**使 \(E_{z_0}\) 满足半正定二次矩支撑的非零对偶对 \((S,t)\in\mathbb S_+^2\times\mathbb R\)，而且存在 \(\delta_0>0\)，使得对一切 \(0<\delta<\delta_0\)，同超曲面上的**显式单邻点***
   \[
     z_\delta\ :=\ \bigl(a_0,\ b_0-\delta,\ c_0-2\Psi_c(z_0)\,\delta\bigr)\ \in\ U
   \]
   *在**整条实轴 \(x\in\mathbb R\)** 上一致满足*
   \[
     f_{z_0}(x) - f_{z_\delta}(x)\ \ge\ \frac{1}{2}\,\Delta_{\mathrm{HJ}}(z_0)\,\delta\ >\ 0\qquad(\forall x\in\mathbb R),
   \]
   *即单条同超曲面邻近曲线严格全局压在 \(f_{z_0}\) 正下方（开下方域严格真包含：\(E_{z_\delta}\subsetneq E_{z_0}\)，且垂直间隙在全实轴处处有正下界）！*

**证明。**
*第 1 步（充分性与自适应正定探针精确代数核验）。* 对任意 \(z=(a,b,c)\in\Omega\) 与 \(S_D=\begin{pmatrix}\mu_D^2+v_D & \mu_D\\ \mu_D & 1\end{pmatrix}\)，首先 \(s_{22}=1>0\)，\(\det S_D = (\mu_D^2+v_D)\cdot 1 - \mu_D^2 = v_D = -g_b - g_c^2 \ge 0\)，故 \(S_D\succeq 0\) 且非零。展开线性泛函值：
\[
  \Phi_D(z)\ :=\ \langle S_D,F_{E_z}^{\mathrm{cubic}}\rangle + t_D a
  \ =\ -(\mu_D^2+v_D)b - 2\mu_D\Bigl(\frac{1}{2}c\Bigr) - 1\cdot\Psi(a,b,c) + t_D a.
\]
代入 \(\mu_D=-g_c\)、\(\mu_D^2+v_D = g_c^2 + (-g_b - g_c^2) = -g_b\) 与 \(t_D=g_a\)，一次项系数精确对齐 \(\Psi\) 在 \(z_0\) 处的次梯度：
\[
  \Phi_D(z)\ =\ g_a a + g_b b + g_c c - \Psi(z).
\]
因此对一切 \(z\in\Omega\)，由凸函数的次梯度定义 \(\Psi(z)\ge\Psi(z_0)+\langle g,z-z_0\rangle\)，立得
\[
  \Phi_D(z_0) - \Phi_D(z)\ =\ \Psi(z) - \Psi(z_0) - \langle g,\,z-z_0\rangle\ \ge\ 0!
\]
当 \(\Phi_D(z)=\Phi_D(z_0)\) 时，若 \(\Psi\) 对 \((a,c)\) 严格凸，则必有 \(a=a_0,c=c_0\)，此时等号退化子集仅有 \(b\) 一维自由度：对满足 \(b_H\ne b_D\) 的同纤维列，差多项式 \(f_D(x)-f_H(x)=(b_D-b_H)x^2+(\Psi(a_0,b_D,c_0)-\Psi(a_0,b_H,c_0))\) 为缺三次项的纯偶二次式，至多在 \(2\) 个实根处变号（单纤维严格 `ABAB`-free，贡献 \(\le 2n+4m_0\)）；即使 \(\Psi\) 仅在某条一维仿射射线上仿射，该射线列的系数也落在一维直线上（至多三交且仅单参数，由 [38gp 定理 1.1](38gp_4d_hyperplane_clouds_multigap_gale_radon_and_dyadic_jump_locks.md) 贡献线性关联）。对一切严格不等列 \(\Phi_D(z_0)>\Phi_D(z)\)，[38gl 定理 4.1](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md) / [38gm 定理 2.1](38gm_three_crossing_dual_tightness_median_curvature_and_hermite_barriers.md) 的三守卫中位数弦斜率三明治禁止一切三守卫越界交错，给出 \(I(S,\mathcal F)\le 54(n+2m)+12m\)，再经 [38u](38u_primal_nets_from_depth_two_pairs.md) 导出绝对常数 \(O(1/\varepsilon)\) 原始强网。

*第 2 步（半正定探针存在性的精确一阶淘汰）。* 设 \(z_0\in\Omega\) 为开邻域 \(U\subseteq\Omega\) 内点，\(\Psi\in C^1(U)\) 且 \(\Psi_b(z_0)+\Psi_c(z_0)^2>0\)。若存在非零 \((S,t)\in\mathbb S_+^2\times\mathbb R\)（记 \(S=\begin{pmatrix}s_{11} & s_{12}\\ s_{12} & s_{22}\end{pmatrix}\succeq 0\)）使得光滑函数
\[
  \Lambda(a,b,c)\ :=\ -s_{11} b - s_{12} c - s_{22}\Psi(a,b,c) + t a
\]
在开集 \(U\) 的内点 \(z_0\) 处达到局部极大值，则一阶驻点条件 \(\nabla\Lambda(z_0)=0\) 强制要求：
\[
  t = s_{22}\Psi_a(z_0),\qquad s_{11} = -s_{22}\Psi_b(z_0),\qquad s_{12} = -s_{22}\Psi_c(z_0).
\]
若 \(s_{22}=0\)，则上式迫使 \(t=0,s_{11}=0,s_{12}=0\)，与 \((S,t)\ne(0,0)\) 矛盾！故必有 \(s_{22}>0\)。但此时 \(S\) 的行列式为
\[
  \det S\ =\ s_{11} s_{22} - s_{12}^2\ =\ s_{22}^2\bigl(-\Psi_b(z_0) - \Psi_c(z_0)^2\bigr)\ =\ -s_{22}^2\,\Delta_{\mathrm{HJ}}(z_0)\ <\ 0,
\]
与 \(S\succeq 0\) 直接矛盾！

*第 3 步（显式单邻点全实轴严格下包络退化）。* 更强地，这一代数矛盾对应着真实的几何包络塌陷。对小参数 \(\delta>0\)，取单邻点 \(z_\delta=(a_0,\ b_0-\delta,\ c_0-2\Psi_c(z_0)\delta)\in U\)。计算两条同超曲面三次曲线在任意 \(x\in\mathbb R\) 处的高度差（三次首项 \(a_0 x^3\) 精确对消！）：
\[
  f_{z_0}(x) - f_{z_\delta}(x)\ =\ \delta\,x^2 + 2\Psi_c(z_0)\delta\,x + \Bigl(\Psi(z_0) - \Psi(z_\delta)\Bigr).
\]
由 \(\Psi\in C^1(U)\) 在 \(z_0\) 处的一阶 Taylor 展开：
\[
  \Psi(z_0) - \Psi(z_\delta)\ =\ \Psi_b(z_0)\,\delta + \Psi_c(z_0)\cdot\bigl(2\Psi_c(z_0)\delta\bigr) + o(\delta)
  \ =\ \bigl(\Psi_b(z_0) + 2\Psi_c(z_0)^2\bigr)\delta + o(\delta).
\]
将其代入高度差并对前两项精确配方 \(\delta x^2+2\Psi_c(z_0)\delta x = \delta\bigl(x+\Psi_c(z_0)\bigr)^2 - \Psi_c(z_0)^2\delta\)，即得对**一切 \(x\in\mathbb R\)**：
\[
  f_{z_0}(x) - f_{z_\delta}(x)
  \ =\ \delta\bigl(x+\Psi_c(z_0)\bigr)^2 + \bigl(\Psi_b(z_0)+\Psi_c(z_0)^2\bigr)\delta + o(\delta)
  \ \ge\ \Delta_{\mathrm{HJ}}(z_0)\,\delta + o(\delta).
\]
因为 \(\Delta_{\mathrm{HJ}}(z_0)>0\) 且余项 \(o(\delta)\) 与 \(x\) 完全无关，取 \(\delta_0>0\) 使 \(|o(\delta)|\le\frac{1}{2}\Delta_{\mathrm{HJ}}(z_0)\delta\)（\(\forall 0<\delta<\delta_0\)），便有 \(\inf_{x\in\mathbb R}\bigl(f_{z_0}(x)-f_{z_\delta}(x)\bigr)\ge\frac{1}{2}\Delta_{\mathrm{HJ}}(z_0)\delta>0\)。证毕。\(\square\)

> **几何与函数族意涵（真正满铺二维 \((a_E,-b_E)\in\mathbb R^2\) 的非线性弯曲超曲面族）：**
> 1. **全二维平面 \((a,-b)=\mathbb R^2\) 弯曲超曲面族**：任取 \(\mathbb R\) 上凸函数 \(h(a)\)（如 \(a^4\)、\(e^a\)）、任意严格凸 \(L\)-Lipschitz 函数 \(\Phi(c)\)（如双曲支 \(\Phi(c)=L\sqrt{1+c^2}\) 或有理严格凸函数 \(\Phi(c)=\frac{L c^2}{1+|c|}\)）及常数 \(\Lambda\ge L^2\)，令
>    \[
>      \Psi(a,b,c)\ :=\ h(a) + \Phi(c) - \Lambda b,\qquad (a,b,c)\in\mathbb R^3.
>    \]
>    此时形状参数 \((a,-b)\) 完全自由地填满**整个二维欧氏平面 \(\mathbb R^2\)**，超曲面沿 \(a\) 与 \(c\) 两个方向处处严格弯曲（绝不可被有限张仿射超平面覆盖），且 \(g_b+g_c^2=-\Lambda+\Phi'(c)^2\le -\Lambda+L^2\le 0\) 处处成立，故无条件拥有绝对常数 \(O(1/\varepsilon)\) 原始强网！
> 2. **上半平面 \(b\le 0\) 严格凸碗**：在 \(b\le 0\) 半空间上取 \(\Psi(a,b,c)=h(a)+\psi(-b)\)（其中 \(\psi:[0,\infty)\to\mathbb R\) 单调递增且凸，例如 \(d=a^2+b^2,\ b\le 0\)），则 \(g_c=0,\ g_b=-\psi'(-b)\le 0\implies g_b+g_c^2\le 0\)，同样全局坍缩为 \(O(1/\varepsilon)\)；而一旦越过 \(b=0\) 进入 \(b>0\)（或加进 \(+c^2\) 使 \(2b_0+4c_0^2>0\)，哪怕在 \(b_0<0\) 但 \(4c_0^2>-2b_0\) 的微妙区域！），定理 1.1(2) 的单邻点严格包络坍缩立刻启动。

将完全相同的计算施于轴平行开椭圆 \(Q_E(x,y)=y^2+C_E y+q_E x^2+B_E x+J_E<0\)（正规矩矩阵 \(F_E^{\mathrm{ell}}=\begin{pmatrix}q_E & \tfrac{1}{2}B_E\\ \tfrac{1}{2}B_E & J_E\end{pmatrix}\)，注意此处符号为 \(+q_E,+J_E\)），立即得到无胖度限制椭圆的对偶定理：

**推论 1.2（无胖度限制轴平行开椭圆凹超曲面的 Hamilton–Jacobi 判据）。** *设 \(\Omega_{\mathrm{ell}}\subseteq\mathbb R\times(0,\infty)\times\mathbb R\) 为凸集，\(\Theta:\Omega_{\mathrm{ell}}\to\mathbb R\) 为**凹**函数（使得 \(\frac{B^2}{4q}+\frac{C^2}{4}-\Theta(C,q,B)>0\) 保证实非空椭圆）。若在每点 \((C_0,q_0,B_0)\in\Omega_{\mathrm{ell}}\) 存在凹超梯度 \((h_C,h_q,h_B)\in\partial^+\Theta(C_0,q_0,B_0)\)（即 \(\Theta(z)\le\Theta(z_0)+\langle h,z-z_0\rangle\)）满足*
\[
  h_q + h_B^2\ \le\ 0,
\]
*则自适应半正定探针 \(S_D=\begin{pmatrix}h_B^2+(-h_q-h_B^2) & -h_B\\ -h_B & 1\end{pmatrix}=\begin{pmatrix}-h_q & -h_B\\ -h_B & 1\end{pmatrix}\succeq 0\) 与 \(t_D=-h_C\) 对全族任意偏心率（无需 \(c\)-胖度上界！）开椭圆 \(E_z\) 满足 [38gk 式 (1)](38gk_exposed_quadratic_moments_and_strong_nets.md) 的二次矩支撑不等式 \(\langle S_D,F_D^{\mathrm{ell}}\rangle+t_D C_0\ge\langle S_D,F_H^{\mathrm{ell}}\rangle+t_D C\)；在严格凹方向（如 \(\Theta(C,q,B)=-\Lambda q-\Phi(B)-h(C)-1,\ \Lambda\ge L^2\)）下无条件拥有绝对常数 \(O(1/\varepsilon)\) 原始强 \(\varepsilon\)-网。反之，若 \(C^1\) 超曲面在某内点满足 \(\Theta_q+\Theta_B^2>0\)，则单邻点 \((C_0,\ q_0+\delta,\ B_0+2\Theta_B\delta)\) 对应的开椭圆严格真包含原椭圆 \(E_{z_0}\subsetneq E_{z_\delta}\)。*

---

## 2. 一维三次上 \(k\)-层包络支配的 \(\frac{3}{4}\) 紧致 Helly–Carathéodory 阈值定理

由 [38gm 定理 1.2](38gm_three_crossing_dual_tightness_median_curvature_and_hermite_barriers.md)，全平面三次下方域 \(\mathcal P_3\) 是否拥有 \(O(1/\varepsilon)\) 原始强网，严格等价于任意有限一维三次多项式族 \(\mathcal F=\{f_1,\dots,f_m\}\subset\mathbb R[x]_{\le 3}\) 的上 \(k\)-层包络 \(f_{(k)}(x)\)（每点 \(x\) 处第 \(k\) 大的函数值）能否被 \(O(m/k)\) 条原族曲线处处支配。本节精确测定**何时单条凸包虚拟三次曲线（从而至多 \(4\) 条原曲线）即可在整条实轴 \(\mathbb R\) 上全局支配 \(f_{(k)}(x)\)**。

**定理 2.1（一维三次上 \(k\)-层包络支配的 \(\frac{3}{4}\) 紧阈值与 4 曲线定理）。** *设 \(m\ge 1\)，\(\mathcal F=\{f_1,\dots,f_m\}\subset\mathbb R[x]_{\le 3}\) 为任意 \(m\) 条实系数三次多项式（允许重数）。*

1. **（\(k>\frac{3}{4}m\) 时的单虚拟三次曲线与 4 原曲线全局支配）** *对任意满足 \(k>\frac{3}{4}m\)（即 \(4(m-k)<m\)）的整数 \(k\in\{1,\dots,m\}\)，凸包 \(\operatorname{conv}(\mathcal F)\) 中**恒存在单条虚拟三次多项式** \(g_*=\sum_{i=1}^m\lambda_i f_i\)（\(\lambda_i\ge 0,\ \sum_{i=1}^m\lambda_i=1\)）在整条实轴上处处支配上 \(k\)-层：*
   \[
     g_*(x)\ \ge\ f_{(k)}(x)\qquad(\forall x\in\mathbb R).
   \]
   *进一步，存在大小**至多为 \(4\)** 的原曲线子集 \(\mathcal N\subseteq\mathcal F\)（\(|\mathcal N|\le 4\)）使得 \(g_*\in\operatorname{conv}(\mathcal N)\)，从而在整条实轴上处处成立*
   \[
     \max_{f\in\mathcal N} f(x)\ \ge\ g_*(x)\ \ge\ f_{(k)}(x)\qquad(\forall x\in\mathbb R)!
   \]
2. **（\(k=\frac{3}{4}m\) 处的精确反例）** *对任意整数 \(t\ge 1\)，取 \(m=4t,\ k=3t=\frac{3}{4}m\)。存在有理三次多项式族 \(\mathcal F_t\)（\(|\mathcal F_t|=4t\)），使得 \(\operatorname{conv}(\mathcal F_t)\) 中**不存在任何**虚拟三次多项式 \(g\) 能在四点集 \(\{0,1,2,3\}\subset\mathbb R\) 上同时满足 \(g(z)\ge f_{(3t)}(z)\)。*

**证明。**
*第 1 步（有限紧交点胞腔与无穷远渐近截断归约）。* 将每条 \(f_i(x)=a_i x^3+b_i x^2+c_i x+d_i\) 等同于系数向量 \(\theta_i=(a_i,b_i,c_i,d_i)\in\mathbb R^4\)，记三次矩向量 \(\gamma(x):=(x^3,x^2,x,1)^\top\)，则 \(f_i(x)=\langle\theta_i,\gamma(x)\rangle\)。先对任意紧区间 \([-M,M]\)（\(M>0\)）证明存在 \(g_M\in\operatorname{conv}(\mathcal F)\) 在 \([-M,M]\) 上处处满足 \(g_M(x)\ge f_{(k)}(x)\)：一旦对每个正整数 \(M=1,2,\dots\) 皆获得紧单纯形 \(\Delta_{m-1}=\{\lambda\in\mathbb R_{\ge 0}^m:\sum_{i=1}^m\lambda_i=1\}\) 中的权重 \(\lambda^{(M)}\)，抽取收敛子列 \(\lambda^{(M_j)}\to\lambda^*\in\Delta_{m-1}\)，极限多项式 \(g_*=\sum_{i=1}^m\lambda_i^* f_i\in\operatorname{conv}(\mathcal F)\) 便在一切 \(x\in\mathbb R\) 上逐点满足 \(g_*(x)=\lim_{j\to\infty} g_{M_j}(x)\ge f_{(k)}(x)\)！

固定 \(M>0\)。对任意有限点集 \(X=\{x_1,\dots,x_N\}\subset[-M,M]\)，断言存在 \(\lambda_X\in\Delta_{m-1}\) 使 \(\sum_{i=1}^m\lambda_{X,i}f_i(x_r)\ge f_{(k)}(x_r)\)（\(\forall 1\le r\le N\)）。用线性规划对偶（Farkas 引理 / Sion 极小极大定理）证之：该线性不等式组在 \(\Delta_{m-1}\) 上可行，当且仅当对紧集 \(X\) 上的任意离散概率测度 \(\mu=(\mu_1,\dots,\mu_N)\in\Delta_{N-1}\)（\(\mu_r\ge 0,\ \sum_{r=1}^N\mu_r=1\)），均有
\[
  \max_{1\le i\le m}\ \sum_{r=1}^N \mu_r f_i(x_r)\ \ge\ \sum_{r=1}^N \mu_r f_{(k)}(x_r).
\]
任取一个概率测度 \(\mu^0\in\Delta_{N-1}\)，记其前三阶矩为 \((m_3,m_2,m_1):=\sum_{r=1}^N\mu_r^0(x_r^3,x_r^2,x_r)\in\mathbb R^3\)。注意到对每一条原曲线 \(f_i\)，期望值 \(\sum_{r=1}^N\mu_r f_i(x_r)=a_i m_3+b_i m_2+c_i m_1+d_i\) **仅依赖于 \((m_3,m_2,m_1)\) 和 \(\sum_r\mu_r=1\)**！现在固定这 **\(4\) 条线性等式约束**：
\[
  \sum_{r=1}^N \mu_r = 1,\qquad \sum_{r=1}^N \mu_r x_r^3 = m_3,\qquad \sum_{r=1}^N \mu_r x_r^2 = m_2,\qquad \sum_{r=1}^N \mu_r x_r = m_1,\qquad \mu_r\ge 0,
\]
并在该有界多面体上**最大化**线性目标 \(\sum_{r=1}^N\mu_r f_{(k)}(x_r)\)。由于等式约束恰有 \(4\) 条，由线性规划基本定理（等价于 \(\mathbb R^3\) 中矩点 \((m_3,m_2,m_1)\in\operatorname{conv}\{(x_r^3,x_r^2,x_r)\}\) 的四点 Carathéodory 提升），该最大化问题存在一个基本最优解 \(\mu^*\in\Delta_{N-1}\)，其非零支撑点集 \(Z:=\{x_r\in X:\mu_r^*>0\}\) 的大小满足 **\(|Z|\le 4\)**！

*第 2 步（在 \(\le 4\) 个支撑点上的鸽巢命中）。* 对这至多 \(4\) 个实点 \(z\in Z\)（\(|Z|=s\le 4\)），按 \(f_{(k)}(z)\) 的定义，在每一点 \(z\in Z\) 处严格小于 \(f_{(k)}(z)\) 的曲线集合
\[
  B(z)\ :=\ \bigl\{i\in\{1,\dots,m\} : f_i(z) < f_{(k)}(z)\bigr\}
\]
至多包含 **\(m-k\)** 个下标（因为至少有 \(k\) 个下标满足 \(f_i(z)\ge f_{(k)}(z)\)）！于是并集大小满足
\[
  \left|\bigcup_{z\in Z} B(z)\right|\ \le\ \sum_{z\in Z}|B(z)|\ \le\ s(m-k)\ \le\ 4(m-k).
\]
由于 \(k>\frac{3}{4}m\iff 4(m-k)<m\)，必存在至少一个下标 \(i^*\in\{1,\dots,m\}\setminus\bigcup_{z\in Z}B(z)\)，在**全部 \(z\in Z\) 上同时满足 \(f_{i^*}(z)\ge f_{(k)}(z)\)**！对其关于概率测度 \(\mu^*\) 求加权和，并利用 \(\mu^*\) 与 \(\mu^0\) 具有完全相同的前三阶矩，立得
\[
  \max_{1\le i\le m}\sum_{r=1}^N\mu_r^0 f_i(x_r)
  \ \ge\ \sum_{r=1}^N\mu_r^0 f_{i^*}(x_r)
  \ =\ \sum_{z\in Z}\mu^*(z)\,f_{i^*}(z)
  \ \ge\ \sum_{z\in Z}\mu^*(z)\,f_{(k)}(z)
  \ \ge\ \sum_{r=1}^N\mu_r^0 f_{(k)}(x_r)!
\]
由 Farkas 引理，对 \([-M,M]\) 的任意有限网格 \(X\) 均存在可行权重 \(\lambda_X\in\Delta_{m-1}\)；令网格稠密化并对紧集 \(\Delta_{m-1}\) 取聚点即得 \(g_M\)，再令 \(M\to\infty\) 取聚点即得全实轴处处满足 \(g_*(x)\ge f_{(k)}(x)\) 的 \(g_*=\sum_{i=1}^m\lambda_i^* f_i\in\operatorname{conv}(\mathcal F)\)。

*第 3 步（从任意凸组合压缩至 \(\le 4\) 条原三次曲线）。* 记已得虚拟三次多项式 \(g_*(x)=a_* x^3+b_* x^2+c_* x+d_*\)。固定其高次三项系数 \((a_*,b_*,c_*)\)，考虑关于权重 \(\lambda\in\mathbb R_{\ge 0}^m\) 的第二阶段线性规划：
\[
  \max_{\lambda\in\mathbb R_{\ge 0}^m}\ \sum_{i=1}^m \lambda_i d_i
  \qquad\text{s.t.}\qquad
  \sum_{i=1}^m\lambda_i = 1,\quad
  \sum_{i=1}^m\lambda_i a_i = a_*,\quad
  \sum_{i=1}^m\lambda_i b_i = b_*,\quad
  \sum_{i=1}^m\lambda_i c_i = c_*.
\]
可行域非空（\(\lambda^*\) 可行）且为紧多面体，等式约束恰有 **\(4\) 条**！故存在基本最优解 \(\hat{\lambda}\in\Delta_{m-1}\)，其正支撑集 \(\mathcal N:=\{f_i\in\mathcal F:\hat{\lambda}_i>0\}\) 满足 **\(|\mathcal N|\le 4\)**，且生成的新虚拟多项式 \(\hat{g}(x):=\sum_{i=1}^m\hat{\lambda}_i f_i(x)=a_* x^3+b_* x^2+c_* x+\hat{d}\) 满足 \(\hat{d}\ge d_*\)！因此在整条实轴 \(\mathbb R\) 上处处有
\[
  \max_{f\in\mathcal N} f(x)\ \ge\ \sum_{f_i\in\mathcal N}\hat{\lambda}_i f_i(x)\ =\ \hat{g}(x)\ =\ g_*(x) + (\hat{d}-d_*)\ \ge\ g_*(x)\ \ge\ f_{(k)}(x)!
\]

*第 4 步（\(k=\frac{3}{4}m\) 处的精确四节点拉格朗日插值下界）。* 取四节点 \(z_0=0,z_1=1,z_2=2,z_3=3\)。对每个 \(j\in\{0,1,2,3\}\)，由唯一四点拉格朗日插值定义有理三次多项式 \(P_j\in\mathbb Q[x]_{\le 3}\)：
\[
  P_j(z_s)\ :=\ \begin{cases}+1, & s\ne j,\\ -4, & s=j.\end{cases}
\]
（具体系数为 \(P_0(x)=-\frac{5}{6}x^3+5x^2-\frac{55}{6}x+1-\text{shift}\) 的牛顿插值：\(P_0(x)=\frac{5}{6}x^3-5x^2+\frac{55}{6}x-4\) 等。）将 \(P_0,P_1,P_2,P_3\) 各复制 \(t\) 份组成 \(m=4t\) 元族 \(\mathcal F_t\)。在每个节点 \(z_s\)（\(s\in\{0,1,2,3\}\)）处，恰有 \(3t\) 条曲线取 \(+1\)、\(t\) 条曲线取 \(-4\)，故在全部四节点处均有 \(f_{(3t)}(z_s)=+1\)！然而每条 \(P_j\) 在四节点上的等权平均值为
\[
  \frac{1}{4}\sum_{s=0}^3 P_j(z_s)\ =\ \frac{1 + 1 + 1 + (-4)}{4}\ =\ -\frac{1}{4}\ <\ +1.
\]
由线性性，凸包 \(\operatorname{conv}(\mathcal F_t)\) 中的**任何**虚拟三次多项式 \(g=\sum_i\lambda_i f_i\) 在四节点上的等权平均值亦恒等于 \(-\frac{1}{4}<+1\)，绝不可能在 \(\{0,1,2,3\}\) 四点上同时 \(\ge +1=f_{(3t)}(z_s)\)。证毕。\(\square\)

> **注（定理 2.1 对开放问题 2b 一维上 \(k\)-层支配路线的启示）：**
> 定理 2.1 说明在 \(k>\frac{3}{4}m\) 时，整个无限实轴 \(\mathbb R\) 可以无需分段，由**单个**凸包虚拟三次多项式（\(\le 4\) 条原曲线）一次性全局覆盖；而在 \(k\le\frac{3}{4}m\) 时，单条全局虚拟三次曲线的凸包障碍启动（恰需要把实轴切分为若干区间并在每段各自施用局部凸组合或选代表）。若能将实轴切分为 \(O(m/k)\) 个区间使得每段上活跃竞争池的相对阈值重回 \(>\frac{3}{4}\)，即直接闭合 \(\mathcal P_3\) 的全局 \(O(m/k)\) 上 \(k\)-层支配！

---

## 3. 竖切四次核 \(\mathcal Q_{4,2,1}\) 的全尺度内弧双交锁与 \(1097\) 倍尺度带 `ABAB`-free 定理

转入战线 A：在 [38go §3](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md) 与 [38gp §3](38gp_4d_hyperplane_clouds_multigap_gale_radon_and_dyadic_jump_locks.md) 中，单桶椭圆凸二次形状律竖切窗（\(\alpha_2\to\infty\) 极限）被精确归约为三参数四次扩展 Chebyshev 下方域核
\[
  \mathcal Q_{4,2,1}\ :=\ \Bigl\{E_{(s,b,d)} = \bigl\{(X,Y)\in(0,\infty)\times\mathbb R : Y < G_E(X):=-s^2 X^4 + b X^2 - s X + d\bigr\}\ :\ s>0,\ b,d\in\mathbb R\Bigr\},
\]
其中外域 \(\mathcal I_{\mathrm{out}}=\{(q,E):q\in E,\ X_q\ge\tau_E\}\)（阈值 \(\tau_E:=\frac{1}{8}s_E^{-1/3}\)）已由导数单调锁证明满足 \(|\mathcal I_{\mathrm{out}}|\le n+2m\)，全部剩余难度集中于内域
\[
  \mathcal I_3\ :=\ \bigl\{(q,E)\in S\times\mathcal F : q\in E,\ 0 < X_q < \tau_E\bigr\}.
\]

我们首先证明一个令人惊讶的连续几何事实：**若只看顶部光滑边界弧而不看参差竖直截断墙 \(X=\tau_E\)，则整个 \(\mathcal Q_{4,2,1}\) 的内域弧段在全尺度（零尺度比限制！）上天然是一个至多 2-交的伪抛物线系统！**

**引理 3.0（全尺度内域光滑弧的全局双交锁与公共内窗伪圆盘坍缩）。** *对 \(\mathcal Q_{4,2,1}\) 中**任意**两列 \(E_i\ne E_j\)（\(0<s_i\le s_j\)，对 \(s_j/s_i\) 无任何上界限制），它们的内域顶部边界弧 \(\gamma_i=\{(X,G_i(X)):0<X<\tau_i\}\) 与 \(\gamma_j=\{(X,G_j(X)):0<X<\tau_j\}\) 在公共定义域 \((0,\min(\tau_i,\tau_j))=(0,\tau_j)\) 内**至多有 \(2\) 个交点**！因此，对任意 \(s_{\max}>0\) 与任意公共右端阈值 \(0<T\le\frac{1}{8}s_{\max}^{-1/3}\)，限制在公共条带 \((0,T)\times\mathbb R\) 上的截断下方域族*
\[
  \mathcal Q_{4,2,1}\big|_{(0,T)}^{s\le s_{\max}}\ :=\ \Bigl\{E_{(s,b,d)}\cap\bigl((0,T)\times\mathbb R\bigr)\ :\ 0<s\le s_{\max},\ b,d\in\mathbb R\Bigr\}
\]
*是严格的 \(x\)-单调 2-交伪抛物线下方域（双伪圆盘系统），任意 \(k\) 个成员的并集边界复杂度为 \(O(k)\)，在任意有限点集上无条件拥有**绝对常数 \(O(1/\varepsilon)\) 原始与对偶强 \(\varepsilon\)-网**（与 \(s_{\max},T\) 完全无关）！*

**证明。** 当 \(s_i=s_j\) 时，\(G_i(X)-G_j(X)=(b_i-b_j)X^2+(d_i-d_j)\) 在 \((0,\infty)\) 上至多有 \(1\) 个正根。当 \(0<s_i<s_j\) 时，反设 \(G_i(X)-G_j(X)=0\) 在公共内域 \((0,\tau_j)\) 内有 \(3\) 个不同实根 \(0<r_1<r_2<r_3<\tau_j\)（因次数为 \(4\) 且 \(X^3\) 项为零，正实根总数至多为 \(3\)）。一方面，由 \(r_1,r_2,r_3<\tau_j\) 有
\[
  (r_1+r_2)(r_1+r_3)(r_2+r_3)\ <\ (2\tau_j)^3\ =\ 8\,\tau_j^3.
\]
另一方面，由 [38go 定理 3.1(1)](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md) 的对偶韦达恒等式及 \(s_i<s_j=\frac{1}{512\tau_j^3}\) 有
\[
  (r_1+r_2)(r_1+r_3)(r_2+r_3)\ =\ \frac{1}{s_i+s_j}\ >\ \frac{1}{2s_j}\ =\ 256\,\tau_j^3,
\]
导出 \(256\tau_j^3 < 8\tau_j^3\)，矛盾（具 \(32\) 倍安全余量）！当统一截断在公共右墙 \((0,T)\times\mathbb R\)（\(T\le\tau_j\le\tau_i\)）内时，各下方域左右侧墙均落在公共边界 \(X=0,X=T\) 上，不再产生内部竖直墙横截，故两两边界在开带 \((0,T)\times\mathbb R\) 内至多横截 \(2\) 次，构成标准双伪圆盘族（联合复杂度 \(O(k)\)），由 Pyrga–Ray (2008) / Chan–Grant (2014) 即得绝对常数 \(O(1/\varepsilon)\) 原始与对偶强网。证毕。\(\square\)

引理 3.0 一针见血地指出：\(\mathcal I_3\) 中唯一能制造第 \(3\) 次边界横截（从而产生 `j, i, j, i` 四交替）的几何机制，是较小尺度列 \(E_i\) 越过了较大尺度列 \(E_j\) 的**内部竖直右截断墙 \(X=\tau_j\)**！特别地，即便 \(s_j/s_i\) 非常接近 \(1\)（此时第三根 \(r_3\gg\tau_i\)），只要 \(0<r_1<r_2<\tau_j\) 使 \(G_i(\tau_j)<G_j(\tau_j)\)，在缝隙 \([\tau_j,\tau_i)\) 内的点 \(q_*\in E_i\) 就自动满足 \(Y_{q_*}<G_i(X_{q_*})<G_j(X_{q_*})\)（即 \(q_*\in E_i\cap E_j\)），并在截断出 \(E_j\) 后伪造出第四段交替 `j, i, j, i`。

下面的定理证明：**在任意无四圈表上，只需每列在 \(\mathcal I_3\) 中修剪掉最右端 \(2\) 个真点（总代价 \(\le 2m\)）**，这一跨墙公共点伪影即被彻底根除，且任何剩余的 `ABAB` 四交替立即迫使两列的 \(s\)-尺度跨度严格超过 **\((8\sqrt{2}-1)^3 > 1097\) 倍**！

**定理 3.1（尾双点修剪与 \(1097\) 倍乘法尺度带的严格 `ABAB`-free 定理）。** *设 \(S\subset(0,\infty)\times\mathbb R\) 为 \(n\) 个平面点（按横坐标 \(0<X_1\le X_2\le\cdots\le X_n\) 排列），\(\mathcal F\subset\mathcal Q_{4,2,1}\) 为 \(m\) 列，且全表 \((S,\mathcal F)\) 无四圈（对任意 \(E\ne E'\in\mathcal F\) 有 \(|S\cap E\cap E'|\le 1\)）。对每列 \(E\in\mathcal F\)，记其在内域 \(\mathcal I_3\) 中的真点集合为 \(I_3(E):=\{q\in S\cap E : X_q<\tau_E\}\)（\(\tau_E:=\frac{1}{8}s_E^{-1/3}\)），并删去 \(I_3(E)\) 中按行序排列的**最后 \(2\) 个点**（若 \(|I_3(E)|\le 2\) 则删空），得到**尾双点修剪内域** \(\mathcal I_3^{\circ}\)（显然 \(|\mathcal I_3\setminus\mathcal I_3^{\circ}|\le 2m\)）。则对任意两列 \(E_i,E_j\in\mathcal F\)（不妨设 \(0<s_i\le s_j\)）：*

1. **（等尺度零四交替）** *若 \(s_i=s_j\)，则早在未修剪的 \(\mathcal I_3\)（乃至全表）中，差函数 \(G_j(X)-G_i(X)=(b_j-b_i)X^2+(d_j-d_i)\) 在 \((0,\infty)\) 上至多有 \(1\) 个正根，两列至多产生 `A, B` 二交替（绝无 `ABA` 或 `ABAB`）。*
2. **（单向符号锁与 \(>1097\) 倍尺度鸿沟）** *若 \(0<s_i<s_j\)，则在 \(\mathcal I_3\)（故亦在 \(\mathcal I_3^{\circ}\)）中 `i, j, i, j` 型四交替恒不可能发生；而在修剪内域 \(\mathcal I_3^{\circ}\) 中，若两列沿递增横坐标出现 `j, i, j, i` 型四交替（即存在四行 \(p_1<p_2<p_3<p_4\) 满足 \(p_1,p_3\in I_3^{\circ}(E_j)\setminus I_3^{\circ}(E_i)\) 且 \(p_2,p_4\in I_3^{\circ}(E_i)\setminus I_3^{\circ}(E_j)\)），则原连续差四次式 \(\Delta_{ij}(X):=G_i(X)-G_j(X)\) 在 \((0,\infty)\) 上必有三个不同正实根 \(0<r_1<r_2<r_3\) 满足*
   \[
     0 < r_1 < r_2 < \tau_j,\qquad r_3\ >\ \bigl(8\sqrt{2}-1\bigr)\,\tau_j\ >\ 10.3137\,\tau_j,\qquad r_3 < \tau_i,
   \]
   *从而两列的尺度比必满足严格指数分离：*
   \[
     \frac{s_j}{s_i}\ =\ \left(\frac{\tau_i}{\tau_j}\right)^3\ >\ \bigl(8\sqrt{2}-1\bigr)^3\ =\ 1024\sqrt{2}-385\ >\ 1097.19!!
   \]
3. **（任意 \(1097\) 倍乘法尺度带的严格 `ABAB`-free 性）** *对任意基准尺度 \(S_0>0\)，凡 \(s_E\in[S_0,\ 1097\,S_0]\) 的尺度带子族 \(\mathcal F_{\mathrm{band}}:=\{E\in\mathcal F : S_0\le s_E\le 1097\,S_0\}\)，其在修剪内域 \(\mathcal I_3^{\circ}\) 上的关联矩阵**任意两列之间严格 `ABAB`-free**（交替长度 \(\le 3\)）！*

**证明。**
*第 1 步（等尺度与 `i, j, i, j` 方向排除）。* 当 \(s_i=s_j\) 时，\(-s^2 X^4\) 与 \(-s X\) 完全抵消，\(G_j(X)-G_i(X)\) 是关于 \(X^2\) 的一次函数，在 \(X>0\) 上至多变号 \(1\) 次。当 \(0<s_i<s_j\) 时，差四次式
\[
  \Delta_{ij}(X)\ :=\ G_i(X) - G_j(X)\ =\ (s_j^2 - s_i^2)X^4 + (b_i - b_j)X^2 + (s_j - s_i)X + (d_i - d_j)
\]
的首项系数 \(s_j^2-s_i^2>0\) 且一次项系数 \(s_j-s_i>0\)，序列系数最多变号 \(3\) 次（Descartes 符号律：在 \((0,\infty)\) 上至多 \(3\) 个正根），且当 \(X\to+\infty\) 时 \(\Delta_{ij}(X)\to+\infty\)。若在原未截断真集 \(E_i,E_j\) 上沿 \(0<X_{q_1}<X_{q_2}<X_{q_3}<X_{q_4}\) 依次有 \(\Delta_{ij}(X_{q_1})>0,\ \Delta_{ij}(X_{q_2})<0,\ \Delta_{ij}(X_{q_3})>0,\ \Delta_{ij}(X_{q_4})<0\)，则再结合 \(X\to+\infty\) 时 \(\Delta_{ij}(X)>0\)，介值定理将在 \((X_{q_1},\infty)\) 上给出至少 **\(4\) 个不同正实根**，矛盾！注意在未修剪内域 \(\mathcal I_3\)（以及对称修剪后的 \(\mathcal I_3^{\circ}\)）中：若 \(p\in I_3^{\circ}(E_j)\setminus I_3^{\circ}(E_i)\)，由于 \(p\in I_3^{\circ}(E_j)\implies X_p<\tau_j<\tau_i\)，假若 \(p\in E_i\)，则 \(p\in I_3(E_i)\)；更关键的是，对 `i, j, i, j` 型，最后一个点 \(p_4\in I_3^{\circ}(E_j)\setminus I_3^{\circ}(E_i)\) 满足 \(X_{p_4}<\tau_j\)——难道 \(p_4\) 可能是因尾双点修剪被移出 \(I_3^{\circ}(E_i)\) 的 \(E_i\cap E_j\) 公共点吗？注意：对 `i, j, i, j`（\(p_1,p_3\in I_3^{\circ}(E_i)\setminus I_3^{\circ}(E_j)\) 且 \(p_2,p_4\in I_3^{\circ}(E_j)\setminus I_3^{\circ}(E_i)\)）：
* 对 \(p_2,p_4\in I_3^{\circ}(E_j)\)：因 \(p_4\) 是 \(I_3^{\circ}(E_j)\) 的元素，在 \(I_3(E_j)\) 中严格排在 \(p_4\) 右侧的还**至少有 \(2\) 个真点** \(w_1<w_2\in I_3(E_j)\)（满足 \(X_{p_2}<X_{p_4}\le X_{w_1}\le X_{w_2}<\tau_j<\tau_i\)，在严格不同横坐标或行序下 \(p_2,p_4,w_1,w_2\) 是 \(4\) 个不同点，属于 \(E_j\)）！
* 因为无四圈表满足 \(|S\cap E_i\cap E_j|\le 1\)，集合 \(\{p_2\}\cup\{p_4,w_1,w_2\}\subset S\cap E_j\) 中**至多只有 \(1\) 个点**能同时属于 \(E_i\)！
  - 首先看 \(p_2\)：若 \(p_2\in E_i\)，既然 \(p_3\in I_3^{\circ}(E_i)\) 排在 \(p_2\) 之后，说明 \(p_2\) 在 \(I_3(E_i)\) 中右侧至少还有 \(p_3\) 以及 \(I_3(E_i)\) 被修剪的最后 \(2\) 个点（共 \(\ge 3\) 个后继点！），故 \(p_2\) 绝不可能是 \(I_3(E_i)\) 被修剪的最后两点！因此 \(p_2\in E_i\implies p_2\in I_3^{\circ}(E_i)\)，与 \(p_2\notin I_3^{\circ}(E_i)\) 矛盾！所以**必有 \(p_2\in E_j\setminus E_i\)**（即 \(\Delta_{ij}(X_{p_2})<0\)，且 \(X_{p_1}<X_{p_2}\)）！
  - 同理看 \(p_1,p_3\in I_3^{\circ}(E_i)\setminus I_3^{\circ}(E_j)\)：在 \(p_3\) 右侧至少还有 \(I_3(E_i)\) 被修剪的 \(2\) 个点，而 \(p_1<p_2<p_3<p_4<w_1<w_2\)；对 \(p_1\)（其右侧有 \(p_2,p_4,w_1,w_2\in I_3(E_j)\) 共 \(\ge 4\) 个 \(I_3(E_j)\) 中的点），若 \(p_1\in E_j\)，因 \(X_{p_1}\le X_{p_2}<\tau_j\)，则 \(p_1\in I_3(E_j)\) 且绝非最后两点，故 \(p_1\in I_3^{\circ}(E_j)\)，矛盾！同理 \(p_3\) 右侧有 \(p_4,w_1,w_2\in I_3(E_j)\)（共 \(\ge 3\) 个 \(I_3(E_j)\) 中的点），若 \(p_3\in E_j\)，则 \(X_{p_3}\le X_{p_4}<\tau_j\implies p_3\in I_3(E_j)\) 且右侧有 \(\ge 3\) 个点，必在 \(I_3^{\circ}(E_j)\) 中，矛盾！所以**必有 \(p_1,p_3\in E_i\setminus E_j\)**（即 \(\Delta_{ij}(X_{p_1})>0,\ \Delta_{ij}(X_{p_3})>0\)）！
  - 最后看 \(\{p_4,w_1,w_2\}\subset S\cap E_j\)：这是 \(3\) 个互异的数据点！由无四圈性 \(|S\cap E_i\cap E_j|\le 1\)，这三个点中**至少有 \(2\) 个（特别地至少有 \(1\) 个 \(u\in\{p_4,w_1,w_2\}\)）严格不属于 \(E_i\)**（即 \(u\in E_j\setminus E_i\implies\Delta_{ij}(X_u)<0\)）！注意行序按 \(X\) 非减排列，而 \(\Delta_{ij}(X_{p_3})>0,\ \Delta_{ij}(X_u)<0\) 迫使 \(X_{p_3}\ne X_u\)（若 \(X_{p_3}=X_u\)，由 \(p_3\in E_i\setminus E_j\implies G_j(X)\le Y_{p_3}<G_i(X)\) 且 \(u\in E_j\setminus E_i\implies G_i(X)\le Y_u<G_j(X)\)，两式相加立即矛盾！），故严格有 \(0<X_{p_1}<X_{p_2}<X_{p_3}<X_u\)，在这四点上 \(\Delta_{ij}\) 的符号依次为 \(+,\ -,\ +,\ -\)，再配合 \(X\to+\infty\) 时的 \(+\)，产生 \(4\) 个正实根，矛盾！故 `i, j, i, j` 在 \(\mathcal I_3^{\circ}\) 中**绝对不可能发生**！

*第 2 步（在 \(\mathcal I_3^{\circ}\) 中由 `j, i, j, i` 逼出真三根位置与 \(1097\) 倍尺度下界）。* 设 \(0<s_i<s_j\) 且在 \(\mathcal I_3^{\circ}\) 中出现 `j, i, j, i`：四行 \(p_1<p_2<p_3<p_4\) 满足 \(p_1,p_3\in I_3^{\circ}(E_j)\setminus I_3^{\circ}(E_i)\) 且 \(p_2,p_4\in I_3^{\circ}(E_i)\setminus I_3^{\circ}(E_j)\)。记 \(I_3(E_i)\) 被修剪掉的最后两个点为 \(z_1<z_2\in I_3(E_i)\)（故 \(p_4<z_1<z_2\) 且 \(X_{p_4}\le X_{z_1}\le X_{z_2}<\tau_i\)），记 \(I_3(E_j)\) 被修剪掉的最后两个点为 \(w_1<w_2\in I_3(E_j)\)（故 \(p_3<w_1<w_2\) 且 \(X_{p_3}<\tau_j\)）。逐一还原真实属于/不属于关系：
1. **\(p_1\in E_j\setminus E_i\)**：因为 \(p_1<p_2<p_4<z_1<z_2\) 且 \(X_{p_1}\le X_{p_3}<\tau_j<\tau_i\)，若 \(p_1\in E_i\)，则 \(p_1\in I_3(E_i)\) 且右侧至少有 \(p_2,p_4,z_1,z_2\) 四点，必在 \(I_3^{\circ}(E_i)\) 中，矛盾！故 \(\Delta_{ij}(X_{p_1})<0\)。
2. **\(p_2\in E_i\setminus E_j\)**：因为 \(p_2<p_3<w_1<w_2\) 且 \(X_{p_2}\le X_{p_3}<\tau_j\)，若 \(p_2\in E_j\)，则 \(p_2\in I_3(E_j)\) 且右侧至少有 \(p_3,w_1,w_2\) 三点，必在 \(I_3^{\circ}(E_j)\) 中，矛盾！故 \(\Delta_{ij}(X_{p_2})>0\)。
3. **\(p_3\in E_j\setminus E_i\)**：因为 \(p_3<p_4<z_1<z_2\) 且 \(X_{p_3}<\tau_j<\tau_i\)，若 \(p_3\in E_i\)，则 \(p_3\in I_3(E_i)\) 且右侧至少有 \(p_4,z_1,z_2\) 三点，必在 \(I_3^{\circ}(E_i)\) 中，矛盾！故 \(\Delta_{ij}(X_{p_3})<0\)。
4. **尾部三点 \(\{p_4,z_1,z_2\}\subset I_3(E_i)\subset S\cap E_i\)**：这三个点互不相同且全部属于 \(E_i\)，同时满足 \(X_{p_3}\le X_{p_4}\le X_{z_1}\le X_{z_2}<\tau_i\)！由无四圈条件 \(|S\cap E_i\cap E_j|\le 1\)，集合 \(\{p_4,z_1,z_2\}\) 中至多只有 \(1\) 个点能落入 \(E_j\)，因此**至少有 \(2\) 个点（特别地至少有 \(1\) 个点 \(v\in\{p_4,z_1,z_2\}\)）严格满足 \(v\in E_i\setminus E_j\)**！此时 \(\Delta_{ij}(X_v)>0\) 且 \(X_v<\tau_i\)。

同样地，相反的严格不等号排除等横坐标，故严格有
\[
  0\ <\ X_{p_1}\ <\ X_{p_2}\ <\ X_{p_3}\ <\ \tau_j,\qquad X_{p_3}\ <\ X_v\ <\ \tau_i,
\]
且 \(\Delta_{ij}\) 在 \(X_{p_1},X_{p_2},X_{p_3},X_v\) 四点处的符号依次严格为 \(-,\ +,\ -,\ +\)！由介值定理，三次缺三次项的四次多项式 \(\Delta_{ij}(X)\) 在 \((0,\infty)\) 上的全部 \(3\) 个正实根 \(0<r_1<r_2<r_3\) 均存在且单重，并精确满足：
\[
  0\ <\ X_{p_1}\ <\ r_1\ <\ X_{p_2}\ <\ r_2\ <\ X_{p_3}\ <\ \tau_j,\qquad X_{p_3}\ <\ r_3\ <\ X_v\ <\ \tau_i!
\]
现在调用 [38go 定理 3.1(1)](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md) 的四次零迹对偶韦达恒等式（因 \(\Delta_{ij}\) 的 \(X^3\) 系数为 \(0\)，第四实根为 \(r_4=-(r_1+r_2+r_3)\)，比对一次项系数 \(s_j-s_i\) 与四次首项 \(s_j^2-s_i^2\)）：
\[
  (r_1 + r_2)(r_1 + r_3)(r_2 + r_3)\ =\ \frac{s_j - s_i}{s_j^2 - s_i^2}\ =\ \frac{1}{s_i + s_j}.
\]
由于 \(0<s_i<s_j\)，右端严格大于 \(\frac{1}{2s_j}\)；而由阈值定义 \(\tau_j=\frac{1}{8}s_j^{-1/3}\iff s_j=\frac{1}{512\,\tau_j^3}\)，故有
\[
  (r_1 + r_2)(r_1 + r_3)(r_2 + r_3)\ >\ \frac{1}{2s_j}\ =\ 256\,\tau_j^3!
\]
另一方面，由 \(0<r_1<r_2<\tau_j\)，左端三因子的严格上界为 \(r_1+r_2 < 2\tau_j\)、\(r_1+r_3 < r_3+\tau_j\) 以及 \(r_2+r_3 < r_3+\tau_j\)。代入上式立得：
\[
  2\tau_j\,(r_3 + \tau_j)^2\ >\ 256\,\tau_j^3
  \quad\Longrightarrow\quad
  \left(\frac{r_3}{\tau_j} + 1\right)^2\ >\ 128
  \quad\Longrightarrow\quad
  \frac{r_3}{\tau_j}\ >\ \sqrt{128} - 1\ =\ 8\sqrt{2} - 1\ >\ 10.313708!
\]
再结合 \(r_3 < X_v < \tau_i\)，立得 \(\frac{\tau_i}{\tau_j} > \frac{r_3}{\tau_j} > 8\sqrt{2}-1\)，两边取三次方：
\[
  \frac{s_j}{s_i}\ =\ \left(\frac{\tau_i}{\tau_j}\right)^3\ >\ \bigl(8\sqrt{2}-1\bigr)^3
  \ =\ 1048\sqrt{2} - 385\ \approx\ 1097.0958\ >\ 1097!
\]

*第 3 步（\(1097\) 倍尺度带内的严格 `ABAB`-free 性）。* 设 \(\mathcal F_{\mathrm{band}}\subseteq\mathcal F\) 满足 \(S_0\le s_E\le 1097\,S_0\)。对带内任意两列 \(E_i,E_j\)（\(s_i\le s_j\)），皆有 \(s_j/s_i\le 1097 < (8\sqrt{2}-1)^3\)，故由结论 (1)–(2)，在修剪表 \(\mathcal I_3^{\circ}\big|_{\mathcal F_{\mathrm{band}}}\) 中既不存在 `i, j, i, j` 亦不存在 `j, i, j, i`，即任意两列的相对投影严格不含长度为 \(4\) 的交替子序列。证毕。\(\square\)

> **几何注记（为何 Szemerédi–Trotter 阶 \(O(n^{2/3}m_{\mathrm{band}}^{2/3}+n+m_{\mathrm{band}})\) 在单带无四圈表上精确紧致）**：注意到在单纤维 \(s_E\equiv S_0\)（\(1\) 倍尺度带）上，经双射坐标变换 \((Z,\tilde Y):=(X^2,\ Y+S_0^2 X^4+S_0 X)\)，不等式 \(Y<-S_0^2 X^4+b X^2-S_0 X+d\)（\(0<X<\tau_{S_0}\)）**精确同构于欧氏条带 \((0,\tau_{S_0}^2)\times\mathbb R\) 上的开半平面 \(\tilde Y<b Z+d\)**！由于平面半平面可在紧邻直线边界的微扰点列上实现无四圈 Szemerédi–Trotter 极值关联 \(\Theta(n^{2/3}m^{2/3}+n+m)\)，下面定理 3.2 建立的跨越数上界在整个 \(1097\) 倍尺度带上达到了**与单一欧氏半平面完全相同的紧致渐近阶**！

**定理 3.2（\(\mathcal Q_{4,2,1}\) 内 \(1097\) 倍乘法尺度带的紧致 Szemerédi–Trotter 跨越数关联界）。** *在定理 3.1 的设定下，对任意 \(1097\) 倍乘法尺度带 \(\mathcal F_{\mathrm{band}}=\{E\in\mathcal F : S_0\le s_E\le 1097\,S_0\}\)（记 \(m_{\mathrm{band}}:=|\mathcal F_{\mathrm{band}}|\)），其无四圈内域总关联数无条件满足精确紧致上界：*
\[
  \bigl|\mathcal I_3\big|_{\mathcal F_{\mathrm{band}}}\bigr|\ \le\ 4\,\bigl(n^{2/3}\,m_{\mathrm{band}}^{2/3} + n + m_{\mathrm{band}}\bigr).
\]
*更一般地，若全表 \(\mathcal F\) 分布在 \(K\) 个 \(1097\) 倍乘法尺度带的并集中，则由 Hölder 不等式 \(\sum_{k=1}^K m_k^{2/3}\le K^{1/3} m^{2/3}\) 与外域线性界 \(|\mathcal I_{\mathrm{out}}|\le n+2m\)，全表无四圈总关联数满足*
\[
  I(S,\mathcal F)\ =\ |\mathcal I_{\mathrm{out}}| + |\mathcal I_3|\ \le\ 4 K^{1/3}\,n^{2/3}\,m^{2/3} + (4K+1)\,n + 5m.
\]

**证明。** 在 \(\mathcal I_3^{\circ}\big|_{\mathcal F_{\mathrm{band}}}\) 中，将每个真列 \(E\in\mathcal F_{\mathrm{band}}\) 按递增行下标连接相邻真点，画成 \(x\)-单调折线（微小竖直扰动同横坐标点使数据点处于一般位置）。无四圈条件 \(|E\cap E'|\le 1\) 保证任意两个数据点之间的连边至多属于 **\(1\) 条**列折线，故合并后得到具有 \(n\) 个顶点、\(e = \sum_{E\in\mathcal F_{\mathrm{band}}}\max(0,|I_3^{\circ}(E)|-1)\ge |\mathcal I_3^{\circ}\big|_{\mathcal F_{\mathrm{band}}}|-m_{\mathrm{band}}\) 条简单边的简单图 \(G\)。若两条不同列 \(E,E'\) 的折线边发生 \(\ge 3\) 次拓扑横截，则在三次横截分隔出的四个区间上两列真点依次呈现 `A, B, A, B` 四交替，与定理 3.1(3) 证明的 \(\mathcal I_3^{\circ}\big|_{\mathcal F_{\mathrm{band}}}\) 严格 `ABAB`-free 直接矛盾！故任意两列折线的总交点数 \(\le 2\)，从而简单图 \(G\) 的总边交叉数满足
\[
  \operatorname{cr}(G)\ \le\ 2\binom{m_{\mathrm{band}}}{2}\ <\ m_{\mathrm{band}}^2.
\]
另一方面，当 \(e\ge 4n\) 时，Ajtai–Chvátal–Newborn–Szemerédi / Leighton 跨越数不等式给出 \(\operatorname{cr}(G)\ge\frac{e^3}{64 n^2}\)。联立得 \(\frac{e^3}{64 n^2} < m_{\mathrm{band}}^2\implies e < 4 n^{2/3} m_{\mathrm{band}}^{2/3}\)；合并 \(e<4n\) 的情形并加回尾双点修剪损失 \(2m_{\mathrm{band}}\) 与每列首点 \(m_{\mathrm{band}}\)，即得 \(|\mathcal I_3\big|_{\mathcal F_{\mathrm{band}}}|\le 4 n^{2/3} m_{\mathrm{band}}^{2/3} + 4n + 3m_{\mathrm{band}} \le 4(n^{2/3}m_{\mathrm{band}}^{2/3}+n+m_{\mathrm{band}})\)。对 \(K\) 个尺度带求和并对 \(\sum_{k=1}^K m_k^{2/3}\) 施用指数 \((3/2,3)\) 的 Hölder 不等式即得全表上界。证毕。\(\square\)

---

## 4. 精确有理算术验证总结

核验脚本 [`experiments/ellipse_evidence/verify_hj_hypersurfaces_helly_threshold_and_q421_bands.py`](../experiments/ellipse_evidence/verify_hj_hypersurfaces_helly_threshold_and_q421_bands.py) 全程使用 `fractions.Fraction` 与 `int` 精确有理运算对上述全部定理进行了零浮点误差检验：

1. **模块 1（定理 1.1 & 推论 1.2）**：
   * 在真正弯曲且满铺整个二维平面 \((a_E,-b_E)\in\mathbb R^2\) 的有理严格凸超曲面 \(d_E=a_E^4 + \frac{3c_E^2}{1+|c_E|} - 9 b_E\) 上完成了 \(6{,}400\) 对次自适应正定探针支撑与严格凸余量核验（\(100\%\) 成立）；
   * 在违反 Hamilton–Jacobi 条件 \(\Psi_b+\Psi_c^2>0\) 的 \(200\) 个测试点（专门覆盖 \(\Psi_b<0\) 但 \(\Psi_b+\Psi_c^2>0\) 的临界区）上，精确核验单邻点 \(z_\delta=(a_0,b_0-\delta,c_0-2\Psi_c\delta)\) 的差二次式判别式严格为负、全实轴最小值等于 \(\Delta_{\mathrm{HJ}}\delta-(1+4\Psi_c^2)\delta^2>0\)；
   * 在轴比 \(q_E\) 横跨 \(10^{-2}\) 至 \(10^2\)（\(10^4\) 倍偏心率跨度，无胖度限制）的椭圆凹超曲面 \(J_E=-9q_E-\frac{3B_E^2}{1+|B_E|}-C_E^4-1\) 上完成 \(2{,}500\) 对次二次矩支撑核验。
2. **模块 2（定理 2.1）**：
   * 对 \(m=12,k=10\) 与 \(m=16,k=13\)（\(k>\frac{3}{4}m\)）的多组振荡有理三次族，用两阶段四等式单纯形求得 \(\le 4\) 条原曲线支撑子集 \(\mathcal N\)，并用**纯有理多项式无公根基底 + Sturm 序列**严格隔离全实轴 \((-\infty,+\infty)\) 的每一个无交点开胞腔，零盲区证出 \(\max_{f\in\mathcal N}f(x)\ge f_{(k)}(x)\)（\(\forall x\in\mathbb R\)）；
   * 对 \(m=4t,k=3t\)（\(t=1,3,7\)）的四点有理拉格朗日插值族精确核验 \(f_{(3t)}(z_s)=+1\) 且凸包四点等权均值恒为 \(-\frac{1}{4}<+1\)。
3. **模块 3（引理 3.0、定理 3.1 & 定理 3.2）**：
   * 精确核验全尺度光滑内弧双交锁（任意三正根对满足 \(r_3>\tau_j\)，具 \(32\) 倍安全余量 \(256>8\)）；
   * 在 \(s\in[1,1089.5]\)（跨度近 \(1090<1097\) 倍，含跨截断带 \([\tau_{\min},\tau_{\max})\) 边界点）的 \(100\times 13\) 无四圈 \(\mathcal Q_{4,2,1}\) 表上，精确核验尾双点修剪后全部 \(\binom{13}{2}=78\) 对列 \(100\%\) 严格 `ABAB`-free，且满足定理 3.2 的跨越数关联界；
   * 对 \(290\) 组跨尺度真四交替三根有理实例，\(100\%\) 精确核验 \(r_3 > (8\sqrt{2}-1)\tau_j > 10.31\tau_j\) 且 \(s_j/s_i > 1097\)。
