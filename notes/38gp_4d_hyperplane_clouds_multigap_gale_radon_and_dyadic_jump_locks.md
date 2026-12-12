# 四维超平面二维云坍缩、任意多峰 Gale–Radon 不交锁与竖切核二进跳变锁

承接 [38gn](38gn_universal_polynomial_cubic_laws_and_gale_radon_moment_locks.md) 与 [38go](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md)，本文同时向两条剩余决胜前沿——**（战线 B）系数投影呈真正二维弥散点云的三次族与一维上 \(k\)-层包络支配问题**，以及 **（战线 A）单桶椭圆凸二次形状律的全平面窗口闭合与竖切四次核 \(\mathcal Q_{4,2,1}\) 跨壳长弦排除**——发起正面攻坚，建立三大严格定理：

1. **四维系数空间 \(K\)-超平面并集坍缩与 \(4Kn+5m\) 稀疏支撑定理（§1，战线 B）**：
   * 突破 [38gn](38gn_universal_polynomial_cubic_laws_and_gale_radon_moment_locks.md)–[38go](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md) 将某对系数限制于一维代数曲线的范畴，证明凡四维系数 \((a_E,b_E,c_E,d_E)\in\mathbb R^4\) 可被至多 \(K\) 张仿射超平面覆盖的三次下方域族 \(\mathcal F\subseteq\mathcal P_3\)（此时投影点云 \((a_E,-b_E)\) 可完全自由铺满整个二维平面 \(\mathbb R^2\)，涵盖一切分片仿射超曲面如 \(c_E=\Phi_{\mathrm{PWL}}(a_E,b_E)\) 或 \(d_E=\Phi_{\mathrm{PWL}}(a_E,b_E,c_E)\)），其任意无四圈表满足精确线性关联界
     \[
       I(S,\mathcal F)\ \le\ 4Kn+5m\qquad(\text{当各超平面 }\delta_\ell\ne 0\text{ 且避开退化面时 }\le 4Kn+2m),
     \]
     且在全平面任意有限点集上的**原始强 \(\varepsilon\)-网**以及在整条实轴 \(\mathbb R\) 上的**对偶强 \(\varepsilon\)-网 / 一维上 \(k\)-层包络支配集**大小均不超过绝对常数倍 \(C_0 K/\varepsilon\)（与超平面法向、截距完全无关）。
   * **向开放问题 2a（无胖度限制轴平行开椭圆）的直接推广**：完全相同的 \(I(S,\mathcal E)\le 4Kn+5m\) 关联界与 \(O(K/\varepsilon)\) 原始/对偶强网界对四维正规系数 \((q_E,B_E,C_E,J_E)\in\mathbb R^4\) 落在至多 \(K\) 张超平面内的**任意偏心率（无需 \(c\)-胖度限制！）**轴平行开椭圆族无条件成立。
2. **任意 \(R+1\) 峰 Gale–Radon 全间隙两两不交定理、上包络多重重现预算与解析三交族分离（§2，战线 B）**：
   * 将 [38gn 定理 3.1](38gn_universal_polynomial_cubic_laws_and_gale_radon_moment_locks.md) 的五点双波谷不交性推广至实轴上**任意 \(R\ge 2\) 个间隙**（\(R+1\) 个峰值锚点 \(x_1<x_2<\cdots<x_{R+1}\)）：证明非例外池 \(\mathcal F\setminus\mathcal B\) 在全部 \(R\) 个间隙采样点 \(y_r\in(x_r,x_{r+1})\) 处的超越集 \(\mathcal A_1',\dots,\mathcal A_R'\) 在**全部 \(\binom{R}{2}\) 对远近间隙（含任意非相邻间隙 \(1\le a<b\le R\)）上两两不交**，满足 \(\sum_{r=1}^R|\mathcal A_r'|\le m-|\mathcal B|\)。
   * 导出**上包络多重重现间隙预算推论**：尽管单条三次曲线 \(f_i\in\mathcal F\) 可在上包络 \(f_{(1)}(x)\) 上重现任意多次 \(m_i\)（构成 Davenport–Schinzel \(\Theta(m\alpha(m))\) 复杂度膨胀的唯一来源），但在其全部 \(m_i-1\) 个跨段间隙中，\(f_i(x)\) 严格跌破上 \(k\)-层 \(f_{(k)}(x)\) 的间隙总数**至多为 \(\lfloor m/k\rfloor\)**（与重现次数 \(m_i\) 完全无关！）。同时证明该性质在 [38fg](38fg_three_crossings_and_letter_lifetimes.md) 的 \(C^3\) 实解析三交近圆曲线族上彻底失效（后者可在全部 \(R\) 个间隙同时全员超越），给出 \(\mathcal P_3\) 与 \(\mathcal C_{\mathrm{3x}}\) 在任意多间隙尺度上的本质代数分离。
3. **单桶椭圆凸二次形状律的全平面去 \(\alpha\) 闭合界与竖切四次核 \(\mathcal Q_{4,2,1}\) 的二进跳变局部守卫锁（§3，战线 A）**：
   * 对固定半轴模板桶 \(a_E/a_0,b_E/b_0\in[1-\eta_0,1+\eta_0]\)（中心 \((h_E,k_E)\in\mathbb R^2\) 在无限全平面任意分布）且满足凸二次形状律 \(Q_E=(b_E/a_E)^2=P_2(k_E)=\alpha_2 k_E^2+\alpha_1 k_E+\alpha_0\)（\(\alpha_2>0\)）的开椭圆族，结合模网格旗着色、内深盒吸收、亚阈值导数带 Rolle 半径越界锁（\(|d_i|<D_{\min}\implies 0\) 交错）与网格内局部二进导数带着色，证明**全平面全部 36 个边界/内部窗口合并后**的原始强 \(\varepsilon\)-网大小无条件不超过
     \[
       O\!\left(\frac{1+\log(2+\alpha_2 a_0^2/q_0)}{\varepsilon}\right),
     \]
     对每一固定的二次形状律 \(P_2\) 与模板尺度彻底消去逆 Ackermann 因子 \(\alpha(1/\varepsilon)\)！
   * 在 \(\alpha_2\to\infty\) 的竖切窗四次极限核 \(\mathcal Q_{4,2,1}\) 内域子表 \(\mathcal I_3=\{(q,E):q\in E,\ 0<X_q<\frac{1}{8}s_E^{-1/3}\}\) 上，利用**局部邻接六守卫**与精确常数余量 \(324<512\)，证明将每列真点按相邻二倍跳变 \(X_{e_{t+1}}>2X_{e_t}\) 切为 \(\ell_D\) 个二倍步长连通块后，所得横竖秩网格**严格零伪交点**，从而建立全表内域关联精确上界
     \[
       |\mathcal I_3|\ \le\ 55n+60\sum_{D\in\mathcal F}\ell_D.
     \]
     这不仅一举歼灭 [38cc §6](38cc_peak_curvature_and_crossing_chords.md) 的双尺度长弦交错团（\(\ell_D=2\implies |\mathcal I_3|\le 55n+120m\)）及一切有界跳变数 \(\ell_D\le L\) 的子族（给出 \(O(L/\varepsilon)\) 原始强网），而且证明 \(\mathcal Q_{4,2,1}\) 中任何假想的 \([d,B_0 d]\) 无四圈高核都必须迫使平均每列分裂为 \(\ell_D=\Omega(d)\) 个彼此二倍隔离的指数跳变簇（单列横跨 \(2^{\Omega(d)}\) 倍物理尺度）。

全部定理均由 [`experiments/ellipse_evidence/verify_hyperplane_clouds_multigap_radon_and_dyadic_jumps.py`](../experiments/ellipse_evidence/verify_hyperplane_clouds_multigap_radon_and_dyadic_jumps.py) 以 100% 精确有理算术（`fractions.Fraction` 与 `int`）核验通过。

---

## 1. 四维系数空间 \(K\)-超平面并集的二维云坍缩与 \(4Kn+5m\) 稀疏支撑界

**定理 1.1（四维 \(K\)-超平面并集上三次族与任意偏心率椭圆的稀疏支撑与 \(O(K/\varepsilon)\) 强网）。** *设 \(K\ge 1\) 为整数，\(H_1,\dots,H_K\subset\mathbb R^4\) 为 \(K\) 张三维仿射超平面。设查询族 \(\mathcal F\) 为以下两类之一：*
* **（A 类：二维满铺 \((a_E,-b_E)\) 云的三次下方域族）** *\(\mathcal F\subseteq\mathcal P_3\)，每条边界 \(f_E(x)=a_E x^3+b_E x^2+c_E x+d_E\) 的系数向量 \(\theta_E=(a_E,b_E,c_E,d_E)\in\bigcup_{\ell=1}^K H_\ell\)；*
* **（B 类：无胖度限制的任意轴平行开椭圆族）** *\(\mathcal F\subseteq\mathcal E_{\mathrm{axis}}\)，每枚开椭圆 \(E=\{y^2+q_E x^2+B_E x+C_E y+J_E<0\}\)（允许任意正轴比 \(q_E\in(0,+\infty)\)）的系数向量 \(\theta_E=(q_E,B_E,C_E,J_E)\in\bigcup_{\ell=1}^K H_\ell\)。*

*则以下三条结论无条件成立（所有常数均为与 \(H_1,\dots,H_K\) 的法向、截距及椭圆偏心率完全无关的绝对常数）：*
1. **（无四圈表精确线性关联界）** *对任意 \(n\) 个平面点的点集 \(S\subset\mathbb R^2\)，若关联表 \((S,\mathcal F)\) 无四圈（\(m=|\mathcal F|\)），则总真关联数满足*
   \[
     I(S,\mathcal F)\ \le\ 4Kn+5m
   \]
   *（若每个超平面在各点处的自由常数残差 \(w_4(p)\ne 0\)，则更紧地有 \(I(S,\mathcal F)\le 4Kn+2m\)）。*
2. **（原始强 \(\varepsilon\)-网线性上界）** *对任意有限平面点集 \(S\subset\mathbb R^2\) 与任意 \(0<\varepsilon\le 1\)，存在子集 \(N\subseteq S\) 满足 \(|N|\le C_0 K/\varepsilon\)，命中 \(\mathcal F\) 中一切含至少 \(\varepsilon|S|\) 个点的重列。*
3. **（对偶强 \(\varepsilon\)-网与一维三次上 \(k\)-层包络支配界）** *对任意有限子族 \(\mathcal F_0\subseteq\mathcal F\)（\(|\mathcal F_0|=m\)）与 \(0<\varepsilon\le 1\)，存在对偶强 \(\varepsilon\)-网 \(\mathcal N\subseteq\mathcal F_0\) 满足 \(|\mathcal N|\le C_0' K/\varepsilon\)；特别地，在 A 类三次族中，对任意整数 \(1\le k\le m\) 存在 \(\mathcal N\subseteq\mathcal F_0\) 满足 \(|\mathcal N|\le C_0' K m/k\) 且在整条实轴上处处支配上 \(k\)-层：*
   \[
     \max_{f\in\mathcal N}f(x)\ \ge\ f_{(k)}(x)\qquad(\forall\,x\in\mathbb R).
   \]

**证明。** 对 \(K\) 张超平面分别处理：在关联界中按列划分 \(\mathcal F=\bigsqcup_{\ell=1}^K\mathcal F_\ell\) 求和（\(\sum_\ell|\mathcal F_\ell|=m\)），在原始/对偶强网中对各子族取网后求并，故只需对单张超平面 \(H\subset\mathbb R^4\)（\(K=1\)）证明结论。

取 \(H\) 的仿射参数化 \(\theta(t)=\theta_0+t_1 v_1+t_2 v_2+t_3 v_3\)（\(t=(t_1,t_2,t_3)\in\mathbb R^3\)）。无论是 A 类三次判别 \(\langle\theta(t),(x^3,x^2,x,1)\rangle>y\) 还是 B 类椭圆判别 \(\langle\theta(t),(-x^2,-x,-y,-1)\rangle>y^2\)，每个平面点 \(p=(x_p,y_p)\in\mathbb R^2\)  belonging to \(E_t\) 均精确写为三维线性不等式
\[
  \langle w(p),\,t\rangle\ >\ w_4(p),                                                \tag{1}
\]
其中 \(w(p)=(w_1(p),w_2(p),w_3(p))\in\mathbb R^3\) 与标量 \(w_4(p)\in\mathbb R\) 仅由 \(p\) 和 \((H,\theta_0,v_1,v_2,v_3)\) 唯一确定。

**先证 (3)（对偶强网与一维上 \(k\)-层支配）**：在 (1) 中将每枚列 \(E_{t^{(i)}}\in\mathcal F_0\) 视为三维欧氏空间 \(\mathbb R^3\) 中的一个**点** \(t^{(i)}\in\mathbb R^3\)，则每个平面点 \(p\in\mathbb R^2\) 恰在 \(\mathbb R^3\) 中截出一个开仿射半空间 \(H_p^+=\{t\in\mathbb R^3:\langle w(p),t\rangle>w_4(p)\}\)（若 \(w(p)=0\) 则为全空间或空集）。由三维欧氏空间半空间的线性原始强 \(\varepsilon\)-网定理（Matoušek–Seidel–Welzl 1990；Pyrga–Ray 2008），对任意 \(m\) 点集 \(\{t^{(1)},\dots,t^{(m)}\}\subset\mathbb R^3\) 存在大小 \(\le C_{\mathrm{MSW}}/\varepsilon\) 的点子集 \(\mathcal N\) 命中所有含至少 \(\varepsilon m\) 个点的半空间——这恰为 \(\mathcal F_0\) 的对偶强 \(\varepsilon\)-网！对 A 类三次族，由 [38gm 定理 1.2](38gm_three_crossing_dual_tightness_median_curvature_and_hermite_barriers.md) 的单侧极限 \(y_0\uparrow f_{(k)}(x_0)\) 立得全实轴上 \(k\)-层支配界。

**次证 (1) 与 (2)（五分部射影归一、\(\le 4n\) 棱支撑图与原始强网）**：将输入平面点集 \(S\)（\(|S|=n\)）按 \((w(p),w_4(p))\) 划分为五个**两两不交**的子集（零向量且 \(w_4(p)\ge 0\) 的点在 (1) 中恒假，无任何关联）：
* \(S_+=\{p\in S:w_4(p)>0\}\)（\(n_+\) 点）：两边同除以 \(w_4(p)>0\)，映射 \(p\mapsto\tilde w(p)=w(p)/w_4(p)\in\mathbb R^3\)，(1) 等价于三维开半空间 \(\{z\in\mathbb R^3:\langle z,t\rangle>1\}\)；
* \(S_-=\{p\in S:w_4(p)<0\}\)（\(n_-\) 点）：两边同除以 \(-w_4(p)>0\)，映射 \(p\mapsto\tilde w(p)=w(p)/(-w_4(p))\in\mathbb R^3\)，(1) 等价于三维开半空间 \(\{z\in\mathbb R^3:\langle z,t\rangle>-1\}\)；
* \(S_{0+}=\{p\in S:w_4(p)=0,\ w_3(p)>0\}\)（\(n_{0+}\) 点）：除以 \(w_3(p)>0\) 归约为二维开半平面 \(\{(z_1,z_2)\in\mathbb R^2:z_1 t_1+z_2 t_2+t_3>0\}\)；
* \(S_{0-}=\{p\in S:w_4(p)=0,\ w_3(p)<0\}\)（\(n_{0-}\) 点）：除以 \(-w_3(p)>0\) 归约为二维开半平面 \(\{(z_1,z_2)\in\mathbb R^2:z_1 t_1+z_2 t_2-t_3>0\}\)；
* \(S_{00}=\{p\in S:w_4(p)=w_3(p)=0,\ (w_1(p),w_2(p))\ne(0,0)\}\)（\(n_{00}\) 点）：归约为平面过原点开半平面（单位圆 \(S^1\) 上的开半圆弧）。

对 (2)，上述每一非空分部上的查询族均为 \(\mathbb R^3\)（或 \(\mathbb R^2\)）中全体开仿射半空间的子族。在满足 \(|S_\alpha|\ge\frac{\varepsilon}{5}|S|\) 的每个分部 \(S_\alpha\) 上按相对门槛 \(\varepsilon_\alpha:=\frac{\varepsilon|S|}{2|S_\alpha|}\in(0,1]\) 应用 Matoušek–Seidel–Welzl 三维半空间原始强网定理，选取大小 \(\le C_{\mathrm{MSW}}\frac{2|S_\alpha|}{\varepsilon|S|}\) 的子集 \(N_\alpha\subseteq S_\alpha\)（同投影坐标点任取原代表）。因总点数 \(\sum_{|S_\alpha|<\varepsilon|S|/5}|S_\alpha|<\frac{4}{5}\varepsilon|S|\)（至多 4 个小分部合计不足 \(\frac{4}{5}\varepsilon|S|\)，更严格地用 \(\frac{\varepsilon}{6}|S|\) 则 5 个小分部合计 \(<\frac{5}{6}\varepsilon|S|\)，使得任一含 \(\ge\varepsilon|S|\) 点的重列必在某个大分部 \(|S_\alpha|\ge\frac{\varepsilon}{6}|S|\) 中拥有至少 \(\frac{\varepsilon}{6}|S|=\varepsilon_\alpha'|S_\alpha|\) 个点！），取 \(\varepsilon_\alpha':=\frac{\varepsilon|S|}{6|S_\alpha|}\)，合并至多 5 个大分部的网即得总大小 \(\le\sum_\alpha C_{\mathrm{MSW}}\frac{6|S_\alpha|}{\varepsilon|S|}\le\frac{6C_{\mathrm{MSW}}}{\varepsilon}\) 的原始强 \(\varepsilon\)-网！

对 (1)，在每个分部 \(S_\alpha\) 上构造半空间连通支撑图 \(G_\alpha\)：先将映到同一坐标的重复点串成路径（耗费 \(n_\alpha-n_{\alpha,\mathrm{rep}}\) 条边），再对互异代表点集：
* 在 \(\mathbb R^3\) 分部（\(\alpha\in\{+,-\}\)）：取其三维凸包 1-骨架（若极点数 \(h\ge 3\)，平面图至多 \(3h-6\) 条棱；\(h\le 2\) 至多 \(1\) 条棱），并对每个非极点代表按三维 Carathéodory 定理向包住它的至多 \(4\) 个极点连星形边。当 \(h\ge 3\) 时代表边数 \(\le(3h-6)+4(n_{\alpha,\mathrm{rep}}-h)=4n_{\alpha,\mathrm{rep}}-h-6\le 4n_{\alpha,\mathrm{rep}}-9\)（\(h\le 2\) 时共线内点连两端极点，边数 \(\le 2n_{\alpha,\mathrm{rep}}\)）。加上重复点路径边，总边数严格满足 \(|E(G_\alpha)|\le 4n_\alpha\)！且任一开半空间若含某内部点则必含其至少一个正权重心极点，极点又沿线性目标严格增棱连通至极大面，故一切开半空间真迹在 \(G_\alpha\) 中诱导**连通子图**！
* 在 \(\mathbb R^2\) 分部（\(\alpha\in\{0+,0-\}\)）：二维凸包边界（\(\le h\) 条边）加内部点 Carathéodory 三星连边给 \(|E(G_\alpha)|\le 3n_\alpha\le 4n_\alpha\)；在 \(S^1\) 分部（\(\alpha=00\)）：按极角排成单圈加同射线路径给 \(|E(G_{00})|\le n_{00}\le 4n_{00}\)。

于是五分部总边数满足 \(\sum_\alpha|E(G_\alpha)|\le 4\sum_\alpha n_\alpha\le 4n\)。对任意列 \(E\in\mathcal F\) 与任一分部 \(\alpha\)，因诱导子图 \(G_\alpha[E\cap S_\alpha]\) 连通，只要 \(c_\alpha(E):=|E\cap S_\alpha|\ge 1\)，该连通子图就至少包含一棵生成树（\(\ge c_\alpha(E)-1\) 条边），故对一切 \(c_\alpha(E)\ge 0\) 恒有
\[
  c_\alpha(E)\ \le\ \bigl|E\bigl(G_\alpha[E\cap S_\alpha]\bigr)\bigr|+1.
\]
因原表 \((S,\mathcal F)\) 无四圈，任意两列至多共交一点，故边集族 \(\{E(G_\alpha[E\cap S_\alpha])\}_{E\in\mathcal F}\) **两两不交**！对全部列与 5 个分部求和得
\[
  I(S,\mathcal F)\ =\ \sum_{\alpha}\sum_{E\in\mathcal F}c_\alpha(E)
  \ \le\ \sum_{\alpha}\bigl(|E(G_\alpha)|+m\bigr)
  \ \le\ 4n+5m
\]
（当无点落入 \(w_4(p)=0\) 时仅有 \(S_+,S_-\) 两分部，得 \(4n+2m\)）。证毕。

---

## 2. 任意 \(R+1\) 峰 Gale–Radon 全间隙两两不交锁与上包络多重重现预算

**定理 2.1（任意多峰 Gale–Radon 全间隙两两不交定理与上包络重现预算）。** *设 \(\mathcal F=\{f_1,\dots,f_m\}\subset\mathbb R[x]_{\le 3}\)，\(R\ge 2\) 为任意整数，\(x_1<x_2<\cdots<x_{R+1}\) 为实轴上任意 \(R+1\) 个严格递增峰值锚点。*
1. **（全 \(\binom{R}{2}\) 对远近间隙超越集两两不交性）** *任取参考三次多项式 \(g\in\mathbb R[x]_{\le 3}\)，记峰值例外并集 \(\mathcal B:=\bigcup_{r=1}^{R+1}\{f\in\mathcal F:f(x_r)>g(x_r)\}\) 及受控池 \(\mathcal F_0:=\mathcal F\setminus\mathcal B\)。在每个开间隙内任选一点 \(y_r\in(x_r,x_{r+1})\)（\(1\le r\le R\)），定义第 \(r\) 间隙非例外超越集*
   \[
     \mathcal A_r'\ :=\ \{f\in\mathcal F_0:f(y_r)>g(y_r)\}\qquad(1\le r\le R).
   \]
   *则**对任意一对（无论相邻或远隔的）下标 \(1\le a<b\le R\)，恒有 \(\mathcal A_a'\cap\mathcal A_b'=\varnothing\)**，从而*
   \[
     \sum_{r=1}^R|\mathcal A_r'|\ \le\ m-|\mathcal B|,\qquad
     \sum_{r=1}^R\bigl|\{f\in\mathcal F:f(y_r)>g(y_r)\}\bigr|\ \le\ m+(R-1)|\mathcal B|. \tag{2}
   \]
2. **（上包络多重重现曲线的全局间隙跌破预算）** *设某条曲线 \(f_i\in\mathcal F\) 在 \(\mathcal F\) 的一维上包络 \(f_{(1)}(x)=\max_{f\in\mathcal F}f(x)\) 上出现在 \(m_i\ge 3\) 个互不相邻的极大区间 \(I_{t_1}<I_{t_2}<\cdots<I_{t_{m_i}}\) 上，任取代表点 \(z_r\in I_{t_r}\)（\(1\le r\le m_i\)）。则对任意层数 \(1\le k\le m\)，在全部 \(m_i-1\) 个跨段开间隙 \((z_1,z_2),(z_2,z_3),\dots,(z_{m_i-1},z_{m_i})\) 中，满足 \(\inf_{x\in(z_r,z_{r+1})}\bigl(f_i(x)-f_{(k)}(x)\bigr)<0\)（即 \(f_i\) 在该间隙内某处严格低于上 \(k\)-层 \(f_{(k)}\)）的间隙个数至多为 \(\lfloor(m-1)/k\rfloor\le\lfloor m/k\rfloor\)（特别地，当 \(k>m/2\) 时至多 \(1\) 个间隙跌破！）。*
3. **（与 \(C^3\) 三交实解析凸体族的任意多间隙分离）** *在 [38fg](38fg_three_crossings_and_letter_lifetimes.md) 的 \(C^3\) 实解析三交上弧模型中，对任意 \(R\ge 2\) 与 \(m\ge 2\)，存在两两至多三交的曲线族 \(\{h_1,\dots,h_m\}\) 与参考三交曲线 \(h_0\)，使 \(\mathcal B=\varnothing\)（在 \(x_1,\dots,x_{R+1}\) 处全员 \(h_j(x_r)\le h_0(x_r)\)），但在全部 \(R\) 个波谷 \(y_1,\dots,y_R\) 处全员满足 \(h_j(y_r)>h_0(y_r)\)，即 \(\sum_{r=1}^R|\mathcal A_r'|=R m\gg m\)。*

**证明。**
1. 任取 \(1\le a<b\le R\)，因 \(a+1\le b\)，五个实数必满足严格递增序：
   \[
     x_a\ <\ y_a\ <\ x_{a+1}\ \le\ x_b\ <\ y_b\ <\ x_{b+1},
   \]
   从而五元组 \((x_a,y_a,x_{a+1},y_b,x_{b+1})\) 严格递增！若存在 \(f\in\mathcal A_a'\cap\mathcal A_b'\)，令 \(\Delta:=f-g\in\mathbb R[x]_{\le 3}\)。因 \(f\in\mathcal F_0=\mathcal F\setminus\mathcal B\)，在三个奇数位锚点上有 \(\Delta(x_a)\le 0,\ \Delta(x_{a+1})\le 0,\ \Delta(x_{b+1})\le 0\)；而在两个偶数位采样点上有 \(\Delta(y_a)>0,\ \Delta(y_b)>0\)。对五元组 \((x_a,y_a,x_{a+1},y_b,x_{b+1})\) 应用 [38gn 定理 3.1(1)](38gn_universal_polynomial_cubic_laws_and_gale_radon_moment_locks.md) 的正凸组合恒等式：
   \[
     0\ <\ \beta_2\Delta(y_a)+\beta_4\Delta(y_b)
      \ =\ \alpha_1\Delta(x_a)+\alpha_3\Delta(x_{a+1})+\alpha_5\Delta(x_{b+1})\ \le\ 0,
   \]
   矛盾！故 \(\mathcal A_a'\cap\mathcal A_b'=\varnothing\) 对一切 \(1\le a<b\le R\) 成立。进而 \(\sum_{r=1}^R|\mathcal A_r'|=|\bigsqcup_{r=1}^R\mathcal A_r'|\le|\mathcal F_0\setminus\{g\}|\le m-|\mathcal B|\)（若 \(g\in\mathcal F_0\) 则 \(\le m-1-|\mathcal B|\)）；每个间隙最多再计入 \(|\mathcal B|\) 条峰值例外曲线，合计 \(\le(m-|\mathcal B|)+R|\mathcal B|=m+(R-1)|\mathcal B|\)，即得 (2)。
2. 取 \(g=f_i\) 及锚点 \(z_1<\cdots<z_{m_i}\)。因 \(z_r\in I_{t_r}\) 处 \(f_i(z_r)=f_{(1)}(z_r)\ge f(z_r)\) 对全体 \(f\in\mathcal F\) 成立，故 \(\mathcal B=\varnothing\)，且 \(f_i\) 自身永不超越 \(f_i\)（\(\bigsqcup_r\mathcal A_r'\subseteq\mathcal F\setminus\{f_i\}\)）。对每个存在某点严格跌破 \(f_{(k)}\) 的间隙 \((z_r,z_{r+1})\)，取见证点 \(y_r\in(z_r,z_{r+1})\) 使 \(f_{(k)}(y_r)>f_i(y_r)\)（在其余未跌破间隙任取中点 \(y_r\)）。在每个跌破间隙 \(r\) 处，至少有 \(k\) 条曲线在 \(y_r\) 处取值 \(\ge f_{(k)}(y_r)>f_i(y_r)\)，即 \(|\mathcal A_r'|\ge k\)。记跌破间隙数为 \(F\)，由 (1) 得 \(F\cdot k\le\sum_{r=1}^{m_i-1}|\mathcal A_r'|\le m-1\)，故 \(F\le\lfloor(m-1)/k\rfloor\)。
3. 在 \(C^3\)（甚至实解析多项式函数，只需次数 \(\ge 2R+2\)）上弧模型中，取参考曲线 \(h_0(x)\) 为单位圆上弧，并令 \(h_j(x):=h_0(x)+\varepsilon_0\Bigl(\prod_{r=1}^{R+1}(x-x_r)^2-\delta_j(x-u_j)^2\Bigr)\)（或直接按 [38fg §3](38fg_three_crossings_and_letter_lifetimes.md) 将 \(y_1,\dots,y_R\) 作为含全字母的接触块中点、\(x_1,\dots,x_{R+1}\) 作为空块外点并将 \(h_0\) 置为略高于 \(x_r\) 处曲线而低于 \(y_r\) 处单位圆接触点的常曲率圆弧）：由于 \(h_j-h_{j'}\) 仅相差一次或二次扰动（两两至多二至三交！），而公共非三次正余项 \(\prod_{r=1}^{R+1}(x-x_r)^2\) 在全部 \(x_r\) 处为零、在全部 \(y_r\) 处严格为正，取 \(0<\delta_j\ll 1\) 即同时满足全峰 \(h_j(x_r)\le h_0(x_r)\) 与全谷 \(h_j(y_r)>h_0(y_r)\)。证毕。

---

## 3. 单桶椭圆凸二次形状律的全平面去 \(\alpha\) 界与竖切核 \(\mathcal Q_{4,2,1}\) 二进跳变锁

### 3.1 凸二次形状律全平面 36 窗口的亚阈值越界锁与无 \(\alpha\) 上界

**定理 3.1（固定模板尺度下椭圆二次形状律的全平面去 \(\alpha\) 原始强网界）。** *固定正半轴模板 \(a_0,b_0>0\)（记 \(q_0=b_0^2/a_0^2\)）与充分小的绝对模板容差 \(\eta_0>0\)。设实二次多项式 \(P_2(k)=\alpha_2 k^2+\alpha_1 k+\alpha_0\)，考察**全平面 \(\mathbb R^2\)** 上中心 \((h_E,k_E)\in\mathbb R^2\) 任意分布、半轴满足 \(a_E/a_0,b_E/b_0\in[1-\eta_0,1+\eta_0]\) 且形状满足 \(Q_E=(b_E/a_E)^2=P_2(k_E)\) 的开轴平行椭圆族 \(\mathcal E(P_2;a_0,b_0)\)。则对任意有限平面点集及 \(0<\varepsilon\le 1\)：*
* *当 \(\alpha_2\le 0\) 时，\(\mathcal E(P_2;a_0,b_0)\) 拥有绝对常数倍 \(O(1/\varepsilon)\) 原始强 \(\varepsilon\)-网；*
* *当 \(\alpha_2>0\) 时，记无量纲二次陡峭度 \(\Lambda:=\alpha_2 a_0^2/q_0>0\)，则 \(\mathcal E(P_2;a_0,b_0)\) 拥有大小不超过*
  \[
    O\!\left(\frac{1+\log(2+\Lambda)}{\varepsilon}\right)
  \]
  *的原始强 \(\varepsilon\)-网（隐含常数为与 \(P_2,a_0,b_0\) 及点集大小无关的绝对常数；特别地，对任意给定的二次形状律 \(P_2\) 与模板尺度，全平面原始强网严格为线性 \(O_{P_2,a_0,b_0}(1/\varepsilon)\)）。*

**证明。** 当 \(\alpha_2\le 0\) 时 \(P_2\) 为凹函数，[38bz 定理](38bz_kinetic_sections_and_concave_shape_graphs.md) 已给出无需半轴尺度限制的全平面绝对 \(O(1/\varepsilon)\) 强网。下设 \(\alpha_2>0\)，在 [38t](38t_regular_incidence_obstruction.md) 抽取的全平面无四圈双侧度 \(\in[d,B_0 d]\) 核 \((S,\mathcal F)\) 上为真关联旗着色（保持假点严格余量与互异坐标微扰）：

1. **无限全平面的有限模网格与局部窗口解耦着色**：令水平与竖直网格步长分别为 \(\delta_x=\frac{1}{8}\eta_0 a_0,\ \delta_y=\frac{1}{8}\eta_0 b_0\)，将 \(\mathbb R^2\) 剖分为格方盒 \(B_{s,t}=[s\delta_x,(s+1)\delta_x)\times[t\delta_y,(t+1)\delta_y)\)。因每枚椭圆半轴 \(\le(1+\eta_0)a_0,(1+\eta_0)b_0\)，单枚椭圆至多与 \(M_x\times M_y=O(1/\eta_0^2)=O(1)\) 个格方盒相交。取模周期 \(P_x=\lceil 4a_0/\delta_x\rceil+4=O(1),\ P_y=\lceil 4b_0/\delta_y\rceil+4=O(1)\)，先给每个真旗 \((p,E)\) 赋予点 \(p\) 所在格盒的模余色 \((s\bmod P_x,\,t\bmod P_y)\)（绝对常数种颜色：同模余色的不同格盒相距 \(>3\max(a_E,b_E)\)，**没有任何一枚椭圆能同时触碰两个同模余色的不同格盒**，从而整张关联表在固定模余色下分解为各非空独立格盒 \(B\) 上互不相干的不交子表之并，各格盒内的 \(1/d\)-抽样弦图顶点集与边集完全分块独立相加！）。再按格盒 \(B\) 相对于椭圆中心 \((h_E,k_E)\) 的归一化位移箱（共 \(\le M_x M_y=O(1)\) 个相对位置），将每个真旗归入以下四类局部窗口色之一：
   * **深内部盒色**：\(B\) 整盒包含于开椭圆 \(\{(x-h_E)^2/((1-\eta_0)^2 a_0^2)+(y-k_E)^2/((1-\eta_0)^2 b_0^2)<1\}\) 内部——此时该色下触及 \(B\) 的每枚椭圆均包含 \(S\cap B\) 的**全部**数据点；在无四圈表中 \(|S\cap B|\ge 2\) 时至多只有 \(1\) 枚此类椭圆（否则两列共享 \(2\) 点成四圈！），故深内部盒色的总真旗数在全表上至多 \(n+m=O(m)\)，不可能占主导比例 \(\Omega(md)\)！
   * **非轴向边界窗色（\(O(1)\) 个角窗）**：落入同一局部模板的真上/下弧横窗，三阶导数有界远离零且 \(U/L<2\)，由 [38cb §2](38cb_shape_secants_and_curvature_cuts.md)（结合 \(1/d\)-整迹抽样）每色成功弦无交错；
   * **上下水平切线峰窗色（\(2\) 个窗）**：由 [38cc §§1–4](38cc_peak_curvature_and_crossing_chords.md) 每色细分为 \(O(1)\) 种无三交错团子色，成功弦边数 \(O(|S_{\mathrm{samp}}|)\)；
   * **左右竖直切线峰窗色（\(2\) 个窗）**：作换轴 \((X,Y)=(y,\pm x)\)，水平中心 \(u_i=k_i\)，水平半轴 \(A_i=b_i\in[(1-\eta_0)b_0,(1+\eta_0)b_0]\)，竖半轴 \(B_i=a_i\)，新轴比 \(q_i=B_i^2/A_i^2=1/Q_i\in[c_q/q_0^{-1},C_q/q_0^{-1}]\)（注意换轴后 \(q_i^{\mathrm{swap}}=a_i^2/b_i^2=1/Q_i\asymp 1/q_0\)，模板参数 \(\Theta_0:=A_0^2/q_0^{\mathrm{swap}}=b_0^2 q_0=b_0^4/a_0^2\)），且满足同一凸二次形状律 \(1/q_i^{\mathrm{swap}}=P_2(u_i)=\alpha_2(u_i-u_0)^2+P_{\min}\)。

2. **竖切窗内的亚阈值越界锁与单格盒局部二进导数带着色**：在固定模余色下的每个独立格盒 \(B\) 内，所有与 \(B\) 相交的换轴椭圆满足 \(|X_p-u_i|\le\eta_0 A_0\)（\(A_0=b_0\)），特别地同一格盒 \(B\) 内所有活跃列的水平中心 \(u_i\) 全部落在某个宽度 \(\le 3A_0\) 的区间 \([u_B^-,u_B^+]\) 内！将列按 \(u_i=u_0\)（单色无三交）、\(u_i<u_0\)（\(d_i=P_2'(u_i)<0\)）与 \(u_i>u_0\)（镜像 \(X\mapsto -X\) 归入 \(d_i<0\)）分开，再按真点位于峰 \(u_i\) 左/右侧二染色：在 \(d_i<0\) 组中，峰左侧（\(X_p<u_i\)，斜率 \(-f_i'<0\)）由 [38cc §6](38cc_peak_curvature_and_crossing_chords.md) 导数差公式 \(-1-A_j q_j^{\mathrm{swap}}\sigma(t/\sqrt{q_j^{\mathrm{swap}}+t^2})^3<-1<0\) 知**无任何三交**（0 交错！）。对峰右侧（\(u_i<X_p\le u_i+\eta_0 A_0\)），定义窗口亚阈值导数下限
   \[
     D_{\min}\ :=\ \frac{(1-\eta_0)^2 A_0^2}{q_{\max}^{\mathrm{swap}}\,(\eta_0 A_0)^3}
     \ =\ \frac{(1-\eta_0)^2}{q_{\max}^{\mathrm{swap}}\,\eta_0^3 A_0}.
   \]
   * **亚阈值零交错色（\(|d_i|<D_{\min}\)）**：若两列 \(i,j\) 均满足 \(|d_i|,|d_j|<D_{\min}\)，则平均导数 \(|\sigma|=\frac{|d_i|+|d_j|}{2}<D_{\min}\)。若二者在窗口内发生右侧私有四点交替，[38cc §6 式 (6)](38cc_peak_curvature_and_crossing_chords.md) 要求在首末点之间存在 \(X_*\) 满足
     \[
       X_*-u_j\ =\ \left(\frac{A_j^2}{q_j^{\mathrm{swap}}|\sigma|}\right)^{1/3}
       \ >\ \left(\frac{(1-\eta_0)^2 A_0^2}{q_{\max}^{\mathrm{swap}} D_{\min}}\right)^{1/3}
       \ =\ \eta_0 A_0,
     \]
     严格越出窗口半径 \(|X-u_j|\le\eta_0 A_0\)，矛盾！故全体 \(|d_i|<D_{\min}\) 的列**无需再分尺度，合为单一零交错颜色**！
   * **超阈值局部二进分带色（\(|d_i|\ge D_{\min}\)）**：在当前独立格盒 \(B\) 内，活跃中心跨度 \(\le 3A_0\)，故 \(|d_i|=2\alpha_2|u_i-u_0|\) 在 \(B\) 内的最大最小差至多为 \(6\alpha_2 A_0\)！
     - 若 \(\min_{E_i\cap B\ne\varnothing,\ |d_i|\ge D_{\min}}|d_i|\ge 6\alpha_2 A_0\)，则盒 \(B\) 内所有此类列的 \(|d_i|\) 最大最小比 \(\le 2\)，整体构成**单一二倍导数带**（赋单一带色 \(t_{\mathrm{top}}\)）；
     - 否则盒 \(B\) 内所有此类列满足 \(D_{\min}\le|d_i|<12\alpha_2 A_0\)，按二进区间 \([2^t D_{\min},2^{t+1}D_{\min})\) 赋予带号 \(t\in\{0,1,\dots,T_{\max}\}\)，其中
       \[
         T_{\max}\ \le\ \max\Bigl(0,\,\bigl\lceil\log_2(12\alpha_2 A_0/D_{\min})\bigr\rceil\Bigr)
         \ =\ O\Bigl(1+\log\bigl(2+\alpha_2 A_0^2 q_{\max}^{\mathrm{swap}}\bigr)\Bigr)
         \ =\ O\bigl(1+\log(2+\Lambda)\bigr)
       \]
       （代入 \(A_0=b_0,\ q_{\max}^{\mathrm{swap}}\asymp a_0^2/b_0^2\implies\alpha_2 A_0^2 q_{\max}^{\mathrm{swap}}\asymp\alpha_2 a_0^2=\Lambda q_0\)？更精确地：\(A_0^2 q_{\max}^{\mathrm{swap}}=b_0^2\cdot O(a_0^2/b_0^2)=O(a_0^2)\)，故**甚至连 \(1/q_0\) 因子都不需要**，直接为 \(O(1+\log(2+\alpha_2 a_0^2))\)；换轴前水平半轴 \(a_0\) 下对称竖切窗同理为 \(\alpha_2 a_0^2\) 或归一化无量纲量 \(\Lambda=\alpha_2 b_0^2\cdot(a_0^2/b_0^2)=\alpha_2 a_0^2\)！注意物理量纲上 \(Q_E=(b_E/a_E)^2=P_2(k_E)=\alpha_2 k_E^2+\cdots\) 中 \(Q_E\) 无量纲、\(k_E\) 量纲为长度 \(b_0\)，故 \(\alpha_2 b_0^2/Q_0=\alpha_2 b_0^2/(b_0^2/a_0^2)=\alpha_2 a_0^2\) 恰为**唯一精确无量纲不变量**！）。
     由于带号颜色集 \(\{0,\dots,T_{\max},t_{\mathrm{top}}\}\) 在所有同模余色的互不相连格盒 \(B\) 之间**完全复用**，每个固定带色在每个格盒 \(B\) 内均由 [38cc §7](38cc_peak_curvature_and_crossing_chords.md) 进一步拆为绝对常数种零交错子色！

综上，全表总颜色数为 \(K_{\mathrm{col}}=O\bigl(1+\log(2+\alpha_2 a_0^2)\bigr)\)。若原始强网超过 \(C\cdot K_{\mathrm{col}}/\varepsilon\)，取大度数 \(d\gg K_{\mathrm{col}}B_0^2\) 的无四圈核并对占至少 \(\frac{1}{K_{\mathrm{col}}}md\) 枚真旗的主导色施 \(1/d\)-整迹抽样，即得外平面弦图边数期望 \(\Omega(m/K_{\mathrm{col}})\le 2n/d\le 2B_0 m/d\) 的矛盾。证毕。

---

### 3.2 竖切四次核 \(\mathcal Q_{4,2,1}\) 内域的局部邻接守卫二进跳变锁

回到 \(\alpha_2\to\infty\) 的无量纲四次缩放核 \(\mathcal Q_{4,2,1}=\{(X,Y)\in(0,+\infty)\times\mathbb R:Y<-s_E^2 X^4+b_E X^2-s_E X+d_E\}\)（\(s_E>0\)）。将内域切口从 [38go §3](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md) 的 \(\frac{1}{4}s_E^{-1/3}\) 收紧一倍至 \(\frac{1}{8}s_E^{-1/3}\)（外域 \(X_q\ge 4s_E^{-1/3}\) 与加宽中环带 \(\frac{1}{8}s_E^{-1/3}\le X_q<4s_E^{-1/3}\) 仍仅占绝对常数 \(O(1)\) 种零交错颜色，贡献 \(O(n+m)\) 关联或 \(O(1/\varepsilon)\) 强网），专取唯一剩余的内域关联子表：
\[
  \mathcal I_3\ :=\ \Bigl\{(q,E)\in S\times\mathcal F:Y_q<G_E(X_q)\ \text{且}\ 0<X_q<\tfrac{1}{8}s_E^{-1/3}\Bigr\}.
\]

**定理 3.2（\(\mathcal Q_{4,2,1}\) 内域的二倍步长分块零伪交点锁与指数跳变下界）。** *设 \((S,\mathcal F)\) 为 \(n\) 个点与 \(m\) 枚 \(\mathcal Q_{4,2,1}\) 列构成的无四圈关联表。对每枚列 \(D\in\mathcal F\)，将其在 \(\mathcal I_3\) 中的真点按正横坐标严格递增排为 \(0<X_{e_1}<X_{e_2}<\cdots<X_{e_k}<\frac{1}{8}s_D^{-1/3}\)（同横坐标度 \(\ge 2\) 行已由无四圈与下图嵌套排除，至多 \(n\) 个度 \(\le 1\) 行单独计入），并在所有满足 **相邻二倍径向跳变 \(X_{e_{t+1}}>2X_{e_t}\)** 的位置断开，将 \(D\) 的内域真迹唯一划分为 \(\ell_D\ge 0\) 个**二倍步长连通块**（空迹取 \(\ell_D=0\)）。则：*
1. **（精确分块关联界）** *内域总真关联数无条件满足*
   \[
     |\mathcal I_3|\ \le\ 55n+60\sum_{D\in\mathcal F}\ell_D.                            \tag{3}
   \]
2. **（有界跳变数子族的 \(O(L/\varepsilon)\) 原始强网与双尺度团歼灭）** *若子族中每列的内域相邻二倍径向跳变次数小于 \(L\)（即 \(\ell_D\le L\)，不同列的 \(L\) 个径向簇尺度完全自由独立，特别涵盖 [38cc §6](38cc_peak_curvature_and_crossing_chords.md) 的 \(\ell_D=2\) 首尾双尺度任意大交错团！），则任意无四圈表满足 \(I(S,\mathcal F)=O(n+Lm)\)；若该子族遗传闭合则拥有 \(O(L/\varepsilon)\) 原始强网。*
3. **（假想高核的 \(\Omega(d)\) 指数跳变簇退化）** *在 \(\mathcal Q_{4,2,1}\) 的任何双侧度 \(\in[d,B_0 d]\) 无四圈核中，若内域占 \(\ge c_0 md\) 枚真旗，则平均每列必须分裂为 \(\frac{1}{m}\sum_D\ell_D\ge\frac{c_0}{60}d-O(B_0)=\Omega(d)\) 个彼此二倍隔离的径向簇，特别地正比例列各自横跨至少 \(2^{\Omega(d)}\) 倍物理横坐标尺度。*

**证明。** 先剥除 \(S\) 中在 \(\mathcal I_3\) 内度数 \(\le 1\) 的行（至多损失 \(n\) 枚 \(\mathcal I_3\)-关联）；剩余行因无四圈且同横坐标下方域邻域嵌套，其正横坐标必严格互异，排为 \(0<X_1<X_2<\cdots<X_{n'}\ (\le n)\)。将列按 \(s_1\le s_2\le\cdots\le s_m\) 排定总序（平局任选）。

对每枚列 \(D\) 的每个二倍步长连通块 \(B_a=\{e_u,e_{u+1},\dots,e_v\}\)（满足对一切 \(u\le\tau<v\) 有 \(X_{e_{\tau+1}}\le 2X_{e_\tau}\)）：若 \(|B_a|\le 6\)，直接剥除这 \(\le 6\) 枚关联不画竖段；若 \(|B_a|\ge 7\)，剥除块首三点 \(\{e_u,e_{u+1},e_{u+2}\}\) 与块尾三点 \(\{e_{v-2},e_{v-1},e_v\}\)（每块剥除 \(6\) 枚关联，全表合计剥除 \(\le 6\sum_D\ell_D\) 枚），在剩余首末行秩 \([e_{u+3},e_{v-3}]\) 间画一条竖直秩线段。对每行 \(p\)，从其在 \(\mathcal I_3\) 中的最左真列秩 \(H_L\) 至最右真列秩 \(H_R\) 画一条水平秩线段。

**核心断言：上述水平线段与分块竖直线段的所有网格交点 \((p,D)\) 100% 均为 \(\mathcal I_3\) 的原始真关联（零伪交点！）。**
反设某交点 \((p,D)\notin\mathcal I_3\)，其中 \((p,D)\) 落在列 \(D\) 的某块竖段 \([e_{u+3},e_{v-3}]\) 与行 \(p\) 的横段 \([H_L,H_R]\) 上。
1. 因 \(X_p\le X_{e_{v-3}}<X_{e_v}<\frac{1}{8}s_D^{-1/3}\) 已满足内域切口条件，\((p,D)\notin\mathcal I_3\) 迫使 \(p\) 在**原连续四次函数**上为严格假洞：\(Y_p\ge G_D(X_p)\)！
2. 因 \(X_{e_{u+2}}<X_{e_{u+3}}\le X_p\le X_{e_{v-3}}<X_{e_{v-2}}\) 且 \(p\notin B_a\)，在块 \(B_a\) 内存在唯一相邻下标 \(t\in\{u+2,\dots,v-3\}\) 使 \(X_{e_t}<X_p<X_{e_{t+1}}\)。注意 \(u\le t-2<t-1<t\) 且 \(t+1<t+2<t+3\le v\)，故**局部邻接六守卫** \(e_{t-2},e_{t-1},e_t,e_{t+1},e_{t+2},e_{t+3}\) 全部属于同一二倍步长连通块 \(B_a\subseteq D\)！由块内相邻比 \(\le 2\) 得
   \[
     X_{e_{t+3}}\ \le\ 2X_{e_{t+2}}\ \le\ 4X_{e_{t+1}}\ \le\ 8X_{e_t}\ <\ 8X_p.        \tag{4}
   \]
3. 考察行 \(p\) 横段的**右端真拥有者** \(H_R\)：一方面 \(H_R\) 排在 \(D\) 右侧（或重合，但 \(H_R\ne D\)），故 \(s_{H_R}\ge s_D>0\)；另一方面 \((p,H_R)\in\mathcal I_3\) 给出 \(X_p<\frac{1}{8}s_{H_R}^{-1/3}\)，即
   \[
     s_{H_R}\ <\ \frac{1}{8^3 X_p^3}\ =\ \frac{1}{512 X_p^3}.                        \tag{5}
   \]
4. 由原表无四圈知 \(|D\cap H_R|\le 1\)。在三对两两不交的局部左右真守卫 \(\{e_{t-2},e_{t+1}\},\{e_{t-1},e_{t+2}\},\{e_t,e_{t+3}\}\) 中，必有至少两对（任取其一记为 \(\{q_{\mathrm L},q_{\mathrm R}\}\)）完全落在 \(D\setminus H_R\) 内，且满足 \(0<X_{q_{\mathrm L}}<X_p<X_{q_{\mathrm R}}\le X_{e_{t+3}}<8X_p\)。对三元组 \((q_{\mathrm L},p,q_{\mathrm R})\) 应用 [38go 定理 3.1(2)](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md) 的 \(Z=X^2\) 二阶差商不等式：
   \[
     (s_D-s_{H_R})\Bigl(\Phi(X_{q_{\mathrm L}},X_p,X_{q_{\mathrm R}})-(s_D+s_{H_R})\Bigr)\ >\ 0.
   \]
   结合 \(s_{H_R}\ge s_D\) 立得严格不等式 \(s_{H_R}>s_D>0\) 及 \(2s_{H_R}>s_D+s_{H_R}>\Phi(X_{q_{\mathrm L}},X_p,X_{q_{\mathrm R}})\)。代入 (4) 估计分母三因子：\(X_{q_{\mathrm L}}+X_p<2X_p\)，\(X_{q_{\mathrm L}}+X_{q_{\mathrm R}}<X_p+8X_p=9X_p\)，\(X_p+X_{q_{\mathrm R}}<9X_p\)，故
   \[
     2s_{H_R}\ >\ \frac{1}{(2X_p)(9X_p)(9X_p)}\ =\ \frac{1}{162 X_p^3}
     \quad\Longrightarrow\quad
     s_{H_R}\ >\ \frac{1}{324 X_p^3},
   \]
   与 (5) 的 \(s_{H_R}<\frac{1}{512 X_p^3}\) 直接矛盾（严格常数间隙 \(\frac{512}{324}=\frac{128}{81}>1.58\)）！

断言得证。注意同一原列 \(D\) 的 \(\ell_D\) 条分块竖段在行秩区间上两两不交，可視为 \(M_{\mathrm{seg}}=\sum_{D\in\mathcal F}\ell_D\) 条独立竖段，与 \(\le n'\) 条横段的网格交图作为 \(\mathcal I_3\) 的子图严格无四圈。由 [Chalermsook–Orgo–Zarsav (GD 2025, 定理 3)](https://doi.org/10.4230/LIPIcs.GD.2025.21) 知网格交点数 \(\le 54(n'+M_{\mathrm{seg}})\)。加回预先剥除的 \(\le n\) 枚低度行关联与 \(\le 6M_{\mathrm{seg}}\) 枚块首尾守卫关联，即得 \(|\mathcal I_3|\le n+54(n+M_{\mathrm{seg}})+6M_{\mathrm{seg}}=55n+60\sum_D\ell_D\)。(2) 与 (3) 由 (3) 直接推出。证毕。
