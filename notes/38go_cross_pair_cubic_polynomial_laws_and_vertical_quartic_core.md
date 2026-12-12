# 三次族跨系数对多项式律 \((a,c)/(d,b)/(a,d)\) 与椭圆竖切窗四次代数核 \(\mathcal Q_{4,2,1}\)

在 [38gn](38gn_universal_polynomial_cubic_laws_and_gale_radon_moment_locks.md) 中，利用无四圈双侧近正则核上的 \(1/d\)-整迹抽样与三色非对称双切点着色法，解决了全平面三次下方域 \(\mathcal P_3=\{(x,y)\in\mathbb R^2:y<a x^3+b x^2+c x+d\}\) 上相邻系数对 \((a,b)\) 的任意 \(D\) 次多项式律 \(-b_E=P(a_E)\) 与 \((d,c)\) 对偶律 \(-c_E=P(d_E)\)。然而：

1. 在 [38gl 定理 4.1](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md) 的反转二次矩矩阵 \(F_E^{\mathrm{cubic}}=\begin{pmatrix}-b_E & -c_E/2 \\ -c_E/2 & -d_E\end{pmatrix}\) 中，一次项 \(-c_E/2\) 纯粹位于**非对角元**，任何满足 \(S_{12}\ne 0\) 的半正定探针 \(S\succeq 0\) 必然同时具有严格正对角元 \(S_{11}>0\) 与 \(S_{22}>0\)，故无法消去自由变化的二次项 \(b_E\) 与常数项 \(d_E\)——即便是最简单的正斜率线性律 \(c_E=+a_E\)（\(b_E,d_E\) 完全自由），半正定矩支撑框架亦完全失效；
2. 在单桶近圆轴平行开椭圆一侧，[38cb](38cb_shape_secants_and_curvature_cuts.md) 与 [38cc §§1–5](38cc_peak_curvature_and_crossing_chords.md) 解决了凸二次形状律 \(Q_E=(b_E/a_E)^2=P_2(k_E)\) 的非轴向切线窗与水平切线窗，唯独在竖直切线窗（换轴后 \(1/q_i=P_2(u_i)\)）跨任意多导数尺度时留下了 [38cc §6–§7](38cc_peak_curvature_and_crossing_chords.md) 的两点长弦交错团障碍。

本文在这两条战线上建立三组严格结果：

1. **跨系数对任意 \(D\) 次多项式律 \(c_E=P(a_E)\) 与 \(b_E=P(d_E)\) 的无条件 \(O_D(1/\varepsilon)\) 原始强网大定理（§1）**：
   * 证明对任意整数 \(D\ge 0\) 与**任意**实多项式 \(P\in\mathbb R[a]_{\le D}\)（二次项 \(b_E\) 与常数项 \(d_E\) 完全自由），跨对三次下方域族
     \[
       \mathcal P_3^{(a,c)}(P)\ :=\ \Bigl\{\bigl\{(x,y)\in\mathbb R^2:y<a x^3+b x^2+P(a)x+d\bigr\}:a,b,d\in\mathbb R\Bigr\}
     \]
     在全平面任意有限点集上拥有大小 \(\le C_D/\varepsilon\) 的原始强 \(\varepsilon\)-网（\(C_D\) 仅依赖 \(D\)，与 \(P\) 的系数及点集尺度完全无关；\(D\le 1\) 时为绝对常数 \(O(1/\varepsilon)\)）。
   * 机制突破：在开半平面 \(x>0\) 上改用三正根**二阶韦达对称和** \(r_1 r_2+r_1 r_3+r_2 r_3=\frac{P(a_i)-P(a_j)}{a_i-a_j}\)：一方面 \(P'\le 0\) 分支直接禁止三正根从而退化为 `ABAB`-free；另一方面在 \(P'>0\) 分支上引入平方根切口 \(c_k^*=\sqrt{P'(a_k)/3}\)，同时闭合生长环带（\(\mu\ge 1\)，利用 \(r_2 r_3>(c_j^+)^2\) 绕过最小根 \(r_1\to 0\) 的退化）与正局部极值退化带（\(\mu=0\)，利用二次对称和在基准点 \(c_0=\sqrt{L_0/3}\) 处的精确代数线性化恒等式）。
2. **有理反演对偶二次项律 \(b_E=P(d_E)\) 与首项–常数项凸截距律 \(d_E=h(a_E)\)（§2）**：通过左右开半平面保迹有理反演将 \(\mathcal P_3^{(a,c)}(\pm P)\) 精确映射为常数项–二次项多项式律 \(\mathcal P_3^{(d,b)}(P)=\{y<a x^3+P(d)x^2+c x+d:a,c,d\in\mathbb R\}\)，证明其同样拥有 \(O_D(1/\varepsilon)\) 原始强网；并由原点零方差探针 \(S=\operatorname{diag}(0,1)\) 证明首项–常数项凸律 \(\{y<a x^3+b x^2+c x+h(a)\}\)（\(h\) 为任意凸函数，\(b,c\) 完全自由）拥有绝对常数倍 \(O(1/\varepsilon)\) 原始强网。至此，三次多项式四项系数 \(\binom{4}{2}=6\) 对关系中的**四对完整任意次多项式律** \((a,b),(c,d),(a,c),(b,d)\) 及一对半凸律 \((a,d)\) 全部获证线性强网！
3. **椭圆凸二次形状律竖切窗的四次扩展 Chebyshev 代数核 \(\mathcal Q_{4,2,1}\) 与结构锁（§3）**：提取出 [38cc §§6–7](38cc_peak_curvature_and_crossing_chords.md) 竖切窗在全三维自由参数 \((u_i,\kappa_i,v_i)\) 下的精确缩放极限核
   \[
     \mathcal Q_{4,2,1}\ :=\ \Bigl\{\bigl\{(X,Y)\in(0,\infty)\times\mathbb R:Y<-s^2 X^4+b X^2-s X+d\bigr\}:s>0,\ b,d\in\mathbb R\Bigr\},
   \]
   建立其三正根对偶韦达积 \((r_1+r_2)(r_1+r_3)(r_2+r_3)=\frac{1}{s_i+s_j}\)、\(Z=X^2\) 坐标下的凹抛物线二阶差商三明治不等式、跨**任意独立列尺度**的单列三倍径向壳 \([R_k,3R_k]\) 内侧短弦全表零交错定理，以及抛物柱面固定纤维 \(s_{\max}\) 的零假阳性（\(K=0\)）\(6n-12\) 边界薄皮锁。

全部定理与代数恒等式均由 [`experiments/ellipse_evidence/verify_cubic_cross_pair_laws_and_q421.py`](../experiments/ellipse_evidence/verify_cubic_cross_pair_laws_and_q421.py) 以 100% 精确有理算术（`fractions.Fraction` 与 `int`）核验通过。

---

## 1. 首项–一次项任意 \(D\) 次多项式律 \(c_E=P(a_E)\) 的 \(O_D(1/\varepsilon)\) 原始强网

**定理 1.1（首项–一次项任意 \(D\) 次多项式律的无条件 \(O_D(1/\varepsilon)\) 原始强网）。** *对任意整数 \(D\ge 0\) 与任意实多项式 \(P\in\mathbb R[a]_{\le D}\)，三维自由参数三次下方域族*
\[
  \mathcal P_3^{(a,c)}(P)\ :=\ \Bigl\{\bigl\{(x,y)\in\mathbb R^2:y<a x^3+b x^2+P(a)x+d\bigr\}:a,b,d\in\mathbb R\Bigr\}
\]
*在全平面任意有限点集上拥有大小 \(\le C_D/\varepsilon\) 的原始强 \(\varepsilon\)-网，其中 \(C_D\) 仅依赖次数 \(D\)（当 \(D\le 1\) 时为绝对常数 \(C_1/\varepsilon\)）。*

**证明。** 将输入点集 \(S\) 划分为 \(S_+=S\cap\{x>0\}\)、\(S_-=S\cap\{x<0\}\) 与 \(S_0=S\cap\{x=0\}\) 三部分，在占比 \(\ge\varepsilon/3\) 的非空部分按相对门槛 \(\varepsilon|S|/|S_\bullet|\) 分别取原始强网后求并：在 \(S_0\) 上 \(y<d\) 为向下半射线，取最低点即可；在 \(S_-\) 上作全平面反射 \((x,y)\mapsto(-x,y)=(\tilde x,y)\)（\(\tilde x>0\)），原不等式等价于 \(y<(-a)\tilde x^3+b\tilde x^2-P(a)\tilde x+d=\tilde a\tilde x^3+b\tilde x^2+\widetilde P(\tilde a)\tilde x+d\)，其中 \(\tilde a=-a\) 且 \(\widetilde P(\tilde a):=-P(-\tilde a)\in\mathbb R[\tilde a]_{\le D}\) 次数仍 \(\le D\)。故只需在右开半平面 \(S\subset(0,+\infty)\times\mathbb R\)（全体数据点满足 \(x_p>0\)）上证明结论。

用 \(P'(a)\) 与 \(P''(a)\) 的全体不同实根将实参数轴 \(a\in\mathbb R\) 划分为至多 \(2D-3\) 个单点与至多 \(2D-2\) 个开区间：
* 在每个单点 \(a=a_0\) 上，\(\{y-(a_0 x^3+P(a_0)x)<b x^2+d:b,d\in\mathbb R\}\) 与二参数仿射半平面族（在坐标 \((x^2,y-a_0 x^3-P(a_0)x)\) 下）保迹同构，拥有绝对常数 \(O(1/\varepsilon)\) 原始强网。
* **非正导数开区间（\(P'\le 0\)）**：设开区间 \(J\) 上 \(P'(a)\le 0\)。任取 \(J\) 内两条不同三次边界 \(f_i,f_j\)：若 \(a_i=a_j\)，则 \(P(a_i)=P(a_j)\)，差 \((f_i-f_j)(x)=(b_i-b_j)x^2+(d_i-d_j)\) 在 \((0,+\infty)\) 上至多有一个正根；若 \(a_i\ne a_j\)，反设 \((f_i-f_j)(x)=(a_i-a_j)x^3+(b_i-b_j)x^2+(P(a_i)-P(a_j))x+(d_i-d_j)\) 在 \((0,+\infty)\) 上有三个互异正根 \(0<r_1<r_2<r_3\)，则二阶韦达公式给出
  \[
    0\ <\ r_1 r_2+r_1 r_3+r_2 r_3\ =\ \frac{P(a_i)-P(a_j)}{a_i-a_j}\ \le\ 0,
  \]
  矛盾！故在 \(J\) 上任意两条边界曲线于 \((0,+\infty)\) 至多两交，对应下方域族严格 `ABAB`-free，由伪半平面线性强网定理（Pyrga–Ray 2008）得绝对常数 \(O(1/\varepsilon)\) 强网。

下设开区间 \(J\) 上严格满足 \(P'(a)>0\)。当 \(D=1\)（即 \(P(a)=\alpha_1 a+\alpha_0,\ \alpha_1>0\)）时，在 [38t](38t_regular_incidence_obstruction.md) 的无四圈双侧度 \(\in[d,B_0 d]\) 核上取单一常数切口 \(c^*:=\sqrt{\alpha_1/3}>0\) 将真旗按 \(x_p\ge c^*\) 与 \(0<x_p<c^*\) 二染色并作 \(1/d\)-整迹抽样：若两条同色成功弦交错，三正根 \(0<r_1<r_2<r_3\) 满足 \(r_1 r_2+r_1 r_3+r_2 r_3=\alpha_1=3(c^*)^2\)，而在右色下 \(c^*\le x_1<r_1<r_2<r_3\implies\sum_{\mu<\nu}r_\mu r_\nu>3(c^*)^2\)，在左色下 \(0<r_1<r_2<r_3<x_4<c^*\implies\sum_{\mu<\nu}r_\mu r_\nu<3(c^*)^2\)，均矛盾，立得绝对常数 \(O(1/\varepsilon)\) 强网。

现设 \(D\ge 2\) 且在 \(J\) 上 \(P'(a)>0,\ P''(a)\ne 0\)。收集 \(P'\) 与 \(P''\) 全体复根实部组成有限站点集 \(\Sigma=\{\operatorname{Re}\xi:P'(\xi)=0\}\cup\{\operatorname{Re}\zeta:P''(\zeta)=0\}\)（\(1\le|\Sigma|\le 2D-3\)）。按最近站点 \(a_0\in\Sigma\)、\(a_0\) 的左右侧以及临界正半径集 \(\{|\xi-a_0|>0:P'(\xi)=0\}\cup\{|\zeta-a_0|>0:P''(\zeta)=0\}\) 将 \(J\) 细分为 \(O(D^3)\) 个单调 Voronoi 环带开区间 \(J_0\)。在固定 \(J_0\) 上记 \(u=|a-a_0|>0\)（即 \(a=a_0+\varepsilon_{\mathrm{dir}}u,\ \varepsilon_{\mathrm{dir}}\in\{\pm 1\}\) 固定），\(u\in(u_{\min},u_{\max})\)。由最近实部性质 \(|(a_0+\varepsilon_{\mathrm{dir}}u)-\omega|\ge u\) 及不跨临界半径性质，存在整数 \(\mu\in\{0,\dots,D-1\},\ \nu\in\{0,\dots,D-2\}\) 与正常数 \(K_1,K_2>0\)，使对一切 \(a_0+\varepsilon_{\mathrm{dir}}u\in J_0\)：
\[
  2^{-D}K_1 u^\mu\ \le\ P'(a_0+\varepsilon_{\mathrm{dir}}u)\ \le\ 2^D K_1 u^\mu,\qquad
  2^{-D}K_2 u^\nu\ \le\ |P''(a_0+\varepsilon_{\mathrm{dir}}u)|\ \le\ 2^D K_2 u^\nu,    \tag{1}
\]
且对同带内任意满足 \(u_1\le u_2\le(1+\delta)u_1\)（\(0<\delta\le\frac{1}{25D}\)）的子段，三角不等式连乘给出
\[
  \frac{\sup_{u\in[u_1,u_2]}P'}{\inf_{u\in[u_1,u_2]}P'}\ \le\ e^{3/25}\ <\ (1.07)^2,\qquad
  \frac{\sup_{u\in[u_1,u_2]}|P''|}{\inf_{u\in[u_1,u_2]}|P''|}\ \le\ e^{3/25}\ <\ 1.13\ <\ 4. \tag{2}
\]

**引理 1.2（窄导数比且曲率比 \(<4\) 子段的平方根切口二染色引理）。** *若子区间 \(I\subseteq J\) 上满足 \(\frac{\sup_I P'}{\inf_I P'}\le(1.07)^2\) 且 \(\frac{\sup_I|P''|}{\inf_I|P''|}\le R^2\)（其中 \(1\le R\le 1.5<2\)），则 \(\mathcal P_3^{(a,c)}(P|_I)\) 在 \((0,+\infty)\times\mathbb R\) 上有绝对常数 \(O(1/\varepsilon)\) 原始强网。*

*引理证明。* 对每列 \(E_k\) 定义切口 \(c_k^*:=\sqrt{P'(a_k)/3}>0\)，按 \(x_p\ge c_k^*\)（右色）与 \(0<x_p<c_k^*\)（左色）在无四圈 \([d,B_0 d]\) 核上二染色并作 \(1/d\)-整迹抽样。若同色两列 \(a_i\ne a_j\) 交错，三正根 \(0<r_1<r_2<r_3\) 满足 [38cb §2](38cb_shape_secants_and_curvature_cuts.md) 的二阶导重心分解
\[
  r_1 r_2+r_1 r_3+r_2 r_3\ =\ \frac{P(a_i)-P(a_j)}{a_i-a_j}\ =\ 3w_i(c_i^*)^2+3w_j(c_j^*)^2,
\]
其中 \(w_i+w_j=1\) 且 \(w_i,w_j\in[\frac{1}{1+R},\frac{R}{1+R}]\subseteq[0.4,0.6]\)。不妨按切口大小记 \(c_{\min}=\min(c_i^*,c_j^*),\ c_{\max}=\max(c_i^*,c_j^*)=c_{\min}(1+\eta)\)，由条件知 \(0\le\eta\le 0.07\)（若 \(\eta=0\) 即 \(c_i^*=c_j^*\) 已立得矛盾，下设 \(0<\eta\le 0.07\)），对应权重记为 \(w_{\min},w_{\max}\in[0.4,0.6]\)：
* **右色**：两弦左端分别 \(\ge c_i^*,c_j^*\)，故 \(r_1>c_{\min}\) 且 \(r_3>r_2>c_{\max}\)。于是
  \[
    \sum_{\mu<\nu}r_\mu r_\nu - \bigl(3w_{\min}c_{\min}^2+3w_{\max}c_{\max}^2\bigr)
    \ >\ \bigl(2c_{\min}c_{\max}+c_{\max}^2\bigr)-\bigl(3w_{\min}+3w_{\max}(1+\eta)^2\bigr)c_{\min}^2
    \ =\ c_{\min}^2\eta\bigl(4-6w_{\max}+(1-3w_{\max})\eta\bigr).
  \]
  因 \(w_{\max}\le 0.6\) 及 \(\eta\le 0.07\)，括号内 \(\ge 0.4-0.8\times 0.07=0.344>0\)，严格矛盾！
* **左色**：两弦右端分别 \(<c_i^*,c_j^*\)，故 \(0<r_1<r_2<c_{\min}\) 且 \(0<r_3<c_{\max}\)。于是
  \[
    \bigl(3w_{\min}c_{\min}^2+3w_{\max}c_{\max}^2\bigr)-\sum_{\mu<\nu}r_\mu r_\nu
    \ >\ \bigl(3+6w_{\max}\eta+3w_{\max}\eta^2-(3+2\eta)\bigr)c_{\min}^2
    \ =\ c_{\min}^2\eta\bigl(6w_{\max}-2+3w_{\max}\eta\bigr)>0
  \]
  （因 \(w_{\max}\ge 0.4\implies 6w_{\max}-2\ge 0.4>0\)），同样矛盾！故两色成功弦图均无交错，证毕。

回到环带 \(J_0\)，按 \(\mu\ge 1\) 与 \(\mu=0\) 分两类闭合：

1. **幂次生长环带（\(\mu\ge 1\)）**：若 \(u_{\min}>0\)，近端 \(u\in(u_{\min},4u_{\min})\) 按公比 \(\gamma_D=1+\frac{1}{25D}\) 切成 \(O(D)\) 个窄段，每段由 (2) 满足引理 1.2。在远端 \(u\ge 4u_{\min}\)（当 \(u_{\min}=0\) 时为全带 \(u>0\)）上，积分 (1) 的 \(P'(a_0+\varepsilon_{\mathrm{dir}}u)\asymp_D K_1 u^\mu\) 得：对一切 \(u_i<u_j\)，割线斜率 \(\sigma_{ij}=\frac{P(a_0+\varepsilon_{\mathrm{dir}}u_j)-P(a_0+\varepsilon_{\mathrm{dir}}u_i)}{\varepsilon_{\mathrm{dir}}(u_j-u_i)}>0\) 满足单端锁
   \[
     c_D^* K_1 u_j^\mu\ <\ r_1 r_2+r_1 r_3+r_2 r_3\ <\ C_D^* K_1 u_j^\mu                   \tag{3}
   \]
   （\(0<c_D^*<C_D^*\) 仅依赖 \(D\)：当 \(u_j<2u_i\) 时由 \(P'\) 在 \([u_i,u_j]\) 上的上下界直接给出；当 \(u_j\ge 2u_i\) 时在右半段 \([u_j/2,u_j]\) 上积分 \(P'\) 得分子 \(\ge 2^{-D}K_1\frac{1-2^{-(\mu+1)}}{\mu+1}u_j^{\mu+1}\)）。对每列设置平方根双切点与中心切点：
   \[
     c_k^-\ :=\ \sqrt{\tfrac{1}{3}c_D^* K_1 u_k^\mu},\qquad
     c_k^*\ :=\ \sqrt{\tfrac{1}{3}P'(a_k)},\qquad
     c_k^+\ :=\ \sqrt{C_D^* K_1 u_k^\mu}.
   \]
   因 \(\mu\ge 1\)，当 \(u_i<u_j\) 时严格有 \(0<c_i^-<c_j^-\) 且 \(0<c_i^+<c_j^+\)！取模数 \(M_D=\lceil\log_{\gamma_D}((3C_D^*/c_D^*)^{1/\mu})\rceil+2=O_D(1)\)，将真旗染为**远右色**（\(x_q\ge c_k^+\)）、**远左色**（\(0<x_q<c_k^-\)）及**中带细分子色**（\(x_q\in[c_k^-,c_k^+)\)，按 \(\lfloor\log_{\gamma_D}u_k\rfloor\bmod M_D\) 与 \(\mathbf 1_{x_q\ge c_k^*}\) 分为 \(2M_D\) 色）：
   * 远右色交错（\(u_i<u_j\)）迫使 \(r_3>r_2>\max(x_{u_i},x_{u_j})\ge c_j^+\)，仅凭后两根乘积即有 \(r_1 r_2+r_1 r_3+r_2 r_3>r_2 r_3>(c_j^+)^2=C_D^* K_1 u_j^\mu\)，违反 (3) 上界（完全不受 \(r_1>c_i^+\) 可能极小的影响！）；
   * 远左色交错迫使 \(0<r_1<r_2<r_3<c_j^-\)，故 \(\sum_{\mu<\nu}r_\mu r_\nu<3(c_j^-)^2=c_D^* K_1 u_j^\mu\)，违反 (3) 下界；
   * 同中带子色异档时 \(c_j^-\ge c_i^+\)，区间不交；同档时 \(1<u_j/u_i<\gamma_D\)，由 (2) 落入引理 1.2，零交错！

2. **正局部极值退化环带（\(\mu=0\)）**：此时 \(u<\min\{|\xi-a_0|>0:P'(\xi)=0\}\)，特别地 \(a_0\) 不是 \(P'\) 的根，\(L_0:=P'(a_0)>0\)，且由 (1) 知全带上 \(2^{-D}L_0\le P'(a)\le 2^D L_0\)。令 \(u_{\mathrm{cut}}>0\) 为使 \(|P'(a_0+\varepsilon_{\mathrm{dir}}u)-L_0|\le\frac{1}{100}L_0\) 在 \(J_0\cap\{u\le u_{\mathrm{cut}}\}\) 上恒成立的阈值：
   * 在 \(J_0\cap\{u>u_{\mathrm{cut}}\}\) 上，因 \(P'\) 在 \(J_0\) 上严格单调且比值 \(\le 4^D\)，同时对任意 \(u>u_{\mathrm{cut}}\) 由 \(\int_0^{u_{\mathrm{cut}}}|P''|\ge\frac{1}{100}L_0\) 及 (1) 对 \(|P''|\asymp_D K_2 u^\nu\) 的幂次界知 \(u/u_{\mathrm{cut}}\le(100\cdot 4^D(\nu+1))^{1/(\nu+1)}=O_D(1)\)，故 \(J_0\cap\{u>u_{\mathrm{cut}}\}\) 仅跨 \(O_D(1)\) 倍率，按公比 \(\gamma_D\) 切成 \(O(D^2)\) 段逐段调用引理 1.2 即可。
   * 在退化核心 \(J_0^{\mathrm{deg}}:=J_0\cap\{0<u\le u_{\mathrm{cut}}\}\) 上，记基准点 \(c_0:=\sqrt{L_0/3}>0\)。先用常数双边界将 \(x_q\ge 1.02 c_0\)（全带 \(\sum r_\mu r_\nu>3(1.02)^2 c_0^2>1.04 L_0>\sup P'\)，零交错）与 \(0<x_q<0.98 c_0\)（全带 \(\sum r_\mu r_\nu<3(0.98)^2 c_0^2<0.97 L_0<\inf P'\)，零交错）剥为两种零交错颜色。对落在窄带 \(x_q\in[0.98 c_0,1.02 c_0)\) 内的真旗，任意交错对的三根均满足 \(r_\tau=c_0+\tilde r_\tau\)（\(|\tilde r_\tau|\le 0.02 c_0\)），代入**精确代数线性化恒等式**
     \[
       (r_1 r_2+r_1 r_3+r_2 r_3)-L_0
       \ =\ \sum_{\tau=1}^3 M_\tau\,\tilde r_\tau,\qquad
       M_\tau\ :=\ 2c_0+\frac{1}{2}\sum_{\omega\ne\tau}\tilde r_\omega\ \in\ [1.98 c_0,\,2.02 c_0]. \tag{4}
     \]
     与此同时，写 \(P'(a_0+\varepsilon_{\mathrm{dir}}u)=L_0+\sigma_0\Delta(u)\)（\(\sigma_0\in\{\pm 1\}\) 定号，\(\Delta'(u)=|P''|\asymp_D K_2 u^\nu\)），积分得对一切 \(0<u_i<u_j\le u_{\mathrm{cut}}\)，偏移割线 \(\delta_{ij}:=\sigma_0(\sigma_{ij}-L_0)>0\) 精确满足单端锁 \(\tilde c_D K_2 u_j^{\nu+1}<\delta_{ij}<\widetilde C_D K_2 u_j^{\nu+1}\)。令符号化局部坐标 \(z_q:=\sigma_0(x_q-c_0)\)（则 \(\sigma_0\tilde r_\tau\) 保持交错区间序，且 \(\sum_{\tau=1}^3 M_\tau(\sigma_0\tilde r_\tau)=\delta_{ij}\)，其中三项正权 \(M_\tau\in[1.98 c_0,2.02 c_0]\) 比值 \(<1.021\)）：设局部双切点 \(z_k^-:=\frac{\tilde c_D K_2 u_k^{\nu+1}}{3\cdot 2.02 c_0}\)、\(z_k^*:=\frac{\Delta(u_k)}{6 c_0}\)、\(z_k^+:=\frac{\widetilde C_D K_2 u_k^{\nu+1}}{1.98 c_0}\) 并按步长 \(\gamma_D=1+\frac{1}{25D}\) 作三色细分着色：远右（\(z_q\ge z_k^+\)）给 \(\sum M_\tau(\sigma_0\tilde r_\tau)>2\cdot 1.98 c_0 z_j^+=2\widetilde C_D K_2 u_j^{\nu+1}>\delta_{ij}\)；远左（\(z_q<z_k^-\)）给 \(\sum M_\tau(\sigma_0\tilde r_\tau)<3\cdot 2.02 c_0 z_j^-=\tilde c_D K_2 u_j^{\nu+1}<\delta_{ij}\)；同档（\(1<u_j/u_i<\gamma_D\)）由 \(|P''|\) 比值 \(<1.13\) 知 \(\delta_{ij}=w_i\Delta(u_i)+w_j\Delta(u_j)\)（\(w_i,w_j\in[0.4,0.6]\)），结合 \(M_\tau/(2c_0)\in[0.99,1.01]\) 知六项展开 \(\sum_{\tau=1}^3\bigl(w_i M_\tau(\sigma_0\tilde r_\tau-z_i^*)+w_j M_\tau(\sigma_0\tilde r_\tau-z_j^*)\bigr)=\sum_{\tau=1}^3(M_\tau-2c_0)\frac{\delta_{ij}}{6c_0}\)（更直接地，将中心切点置为单个严格单调函数 \(\psi(r):=2c_0(r-c_0)+(r-c_0)^2\) 在 \([0.98 c_0,1.02 c_0]\) 上的虚切口或直接调用引理 1.2，因同档 \(1<u_j/u_i<\gamma_D\) 在原坐标上本就满足 \(\frac{\sup P'}{\inf P'}\le(1.07)^2\) 且 \(\frac{\sup|P''|}{\inf|P''|}<1.13<4\)！），故同档直接由引理 1.2 零交错！

合并全部 \(O(D^3)\) 个环带与单点即得大小 \(\le C_D/\varepsilon\) 的原始强 \(\varepsilon\)-网。证毕。

---

## 2. 有理反演对偶二次项律 \(b_E=P(d_E)\) 与首项–常数项凸截距律 \(d_E=h(a_E)\)

**定理 2.1（常数项–二次项任意 \(D\) 次多项式律与首项–常数项凸截距律）。**
1. **（常数项–二次项任意 \(D\) 次多项式律）** *对任意整数 \(D\ge 0\) 与任意实多项式 \(P\in\mathbb R[d]_{\le D}\)，三维自由参数三次下方域族*
   \[
     \mathcal P_3^{(d,b)}(P)\ :=\ \Bigl\{\bigl\{(x,y)\in\mathbb R^2:y<a x^3+P(d)x^2+c x+d\bigr\}:a,c,d\in\mathbb R\Bigr\}
   \]
   *在全平面任意有限点集上拥有大小 \(\le C_D'/\varepsilon\) 的原始强 \(\varepsilon\)-网（\(C_D'\) 仅依赖 \(D\)）。*
2. **（首项–常数项任意凸函数律）** *设 \(h:\mathbb R\to\mathbb R\) 为任意凸函数（无需多项式或可微假设）。则三维自由参数三次下方域族*
   \[
     \mathcal P_3^{(a,d)}(h)\ :=\ \Bigl\{\bigl\{(x,y)\in\mathbb R^2:y<a x^3+b x^2+c x+d\bigr\}:a,b,c\in\mathbb R,\ d\ge h(a)\text{ 满足单侧凸图 }d=h(a)\Bigr\}
   \]
   *（即 \(\{y<a x^3+b x^2+c x+h(a):a,b,c\in\mathbb R\}\)）在全平面任意有限点集上拥有**绝对常数倍** \(O(1/\varepsilon)\) 原始强 \(\varepsilon\)-网。*

**证明。** 对 (1)，将点集划分为 \(S_+=S\cap\{x>0\}\)、\(S_-=S\cap\{x<0\}\) 与 \(S_0=S\cap\{x=0\}\)：
* 在 \(S_0\) 上取最低点；
* 在 \(S_+\)（\(x>0\)）上同除以 \(x^3>0\)，令 \((\tilde x,\tilde y)=(1/x,y/x^3)\in(0,+\infty)\times\mathbb R\)，则 \(y<a x^3+P(d)x^2+c x+d\) 精确等价于
  \[
    \tilde y\ <\ d\tilde x^3+c\tilde x^2+P(d)\tilde x+a,
  \]
  落入定理 1.1 的 \(\mathcal P_3^{(a,c)}(P)\)（以 \((d,c,a)\) 扮演 \((a,b,d)\)）；
* 在 \(S_-\)（\(x<0\)）上同除以 \((-x)^3>0\)，令 \((\tilde x,\tilde y)=(-1/x,y/(-x)^3)\in(0,+\infty)\times\mathbb R\)（注意 \(x^2=(-\tilde x^{-1})^2=+\tilde x^{-2}\) 为偶次！），原不等式精确等价于
  \[
    \tilde y\ <\ d\tilde x^3+(-c)\tilde x^2+P(d)\tilde x+(-a),
  \]
  同样精确落入定理 1.1 的 \(\mathcal P_3^{(a,c)}(P)\)！合并三部分即得 \(O_D(1/\varepsilon)\) 强网。

对 (2)，在 [38gl 定理 4.1](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md) 中对每枚列 \(D\)（\(d_D=h(a_D)\)）选取**原点零方差半正定探针**
\[
  S_D\ :=\ \begin{pmatrix}0 & 0 \\ 0 & 1\end{pmatrix}\ \succeq\ 0\quad(S_D\ne 0),
\]
并取 \(t_D\in\partial h(a_D)\) 为凸函数 \(h\) 在 \(a_D\) 处的一枚次梯度（即对一切 \(a_H\in\mathbb R\) 有 \(h(a_H)\ge h(a_D)+t_D(a_H-a_D)\)）。则对族中任意列 \(H\)：
\[
  \langle S_D,F_D^{\mathrm{cubic}}\rangle+t_D a_D
  \ =\ -h(a_D)+t_D a_D
  \ \ge\ -h(a_H)+t_D a_H
  \ =\ \langle S_D,F_H^{\mathrm{cubic}}\rangle+t_D a_H
\]
无例外（\(k=0\)）恒成立！由 [38gl 定理 4.1(2)](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md)（从几何上看，任何满足 \(a_T=a_D\) 的左右凸组合桥二次式 \(U(x)=f_D(x)-f_T(x)\) 在 \(x=0\) 处恒满足 \(U(0)=h(a_D)-h_T\le 0\)，故一切有界失撑负桥闭包含原点 \(x=0\)），立得绝对常数 \(O(1/\varepsilon)\) 原始强网。证毕。

---

## 3. 椭圆竖切窗的四次扩展 Chebyshev 代数核 \(\mathcal Q_{4,2,1}\) 与结构锁

在 [38cc §§6–7](38cc_peak_curvature_and_crossing_chords.md) 的换轴竖切窗中，开椭圆上弧为 \(f_i(x)=v_i+B_i\sqrt{1-(x-u_i)^2/A_i^2}\)，形状律为凸二次多项式 \(1/q_i=(A_i/B_i)^2=P(u_i)=P_0+\alpha_2(u_i-u_0)^2\)（\(\alpha_2>0\)）。固定该形状方程后，每枚椭圆仍完整保有**三个独立自由参数**：水平中心 \(u_i\)、峰曲率 \(\kappa_i=B_i/A_i^2\)（决定总体半轴尺度 \(A_i=\sqrt{q_i}/\kappa_i,\ B_i=q_i/\kappa_i\)）与纵中心 \(v_i\)。取 \(P_\lambda(u)=1+\frac{8}{\lambda^8}u^2\)，令
\[
  u_i=-\lambda^5 s_i\ (s_i>0),\qquad
  \kappa_i=1-2\lambda^4 b_i,\qquad
  v_i=1+\lambda^6 d_i-B_i,\qquad
  x=\lambda X\ (X>0),\quad
  y=\sqrt{1-\lambda^2 X^2}+\lambda^6 Y,
\]
在 \(\lambda\downarrow 0\) 下展开至 \(\lambda^6\) 阶（二阶、四阶、六阶主圆周项与 \(f_0(\lambda X)=\sqrt{1-\lambda^2 X^2}\) 精确抵消），得到精确三维极限判定核
\[
  \mathcal Q_{4,2,1}\ :=\ \Bigl\{\bigl\{(X,Y)\in(0,+\infty)\times\mathbb R:Y<G_E(X):=-s_E^2 X^4+b_E X^2-s_E X+d_E\bigr\}:s_E>0,\ b_E,d_E\in\mathbb R\Bigr\}.
\]
因正幂基底 \((1,X,X^2,X^4)\) 在 \((0,+\infty)\) 上构成 4 阶 Descartes 扩展 Chebyshev 系，\(\mathcal Q_{4,2,1}\) 中任意两异列边界至多三交（严格 `ABABA`-free），且 \(\mathcal Q_{4,2,1}\) 的任意有限严格关联表均可由任意窄 \((1+\eta_0)\)-胖近圆竖切窗精确实现。下面的定理刻画 \(\mathcal Q_{4,2,1}\) 的四项精确代数与组合结构锁。

**定理 3.1（竖切窗四次代数核 \(\mathcal Q_{4,2,1}\) 的韦达积、\(Z\)-差商三明治、内壳零交错与 \(6n-12\) 薄皮锁）。**
1. **（三正根对偶韦达积恒等式）** *若 \(\mathcal Q_{4,2,1}\) 中两列 \(0<s_i<s_j\) 的边界差 \(G_i(X)-G_j(X)=0\) 拥有三个正实根 \(0<r_1<r_2<r_3\)，则第四实根必为负根 \(r_4=-(r_1+r_2+r_3)<0\)，且三正根满足精确恒等式*
   \[
     (r_1+r_2)(r_1+r_3)(r_2+r_3)\ =\ \frac{1}{s_i+s_j}.                                \tag{5}
   \]
2. **（\(Z=X^2\) 坐标下的凹抛物线二阶差商与免围长假洞三明治）** *令 \(Z=X^2>0\)，将边界写为 \(h_E(Z):=-s_E^2 Z^2-s_E\sqrt{Z}+b_E Z+d_E\)。对任意三正点 \(0<X_u<X_p<X_v\)（\(Z_\bullet=X_\bullet^2\)），关于 \(Z\) 的二阶差商完全消去自由参数 \((b_E,d_E)\) 并恒等于关于 \(s_E\) 的严格凹抛物线：*
   \[
     h_E[Z_u,Z_p,Z_v]\ =\ -s_E^2+\Phi(X_u,X_p,X_v)\,s_E,\qquad
     \Phi(X_u,X_p,X_v)\ :=\ \frac{1}{(X_u+X_p)(X_u+X_v)(X_p+X_v)}.                    \tag{6}
   \]
   *进而在任意无四圈关联表 \((S,\mathcal F)\)（\(\mathcal F\subseteq\mathcal Q_{4,2,1}\)，\(0<X_1<\cdots<X_n\)）中，对每枚满足 \(|D\cap S|=k\ge 7\) 的列 \(D\)（真成员 \(e_1<\cdots<e_k\)）、每个内部假洞 \(p\notin D\)（\(e_3<p<e_{k-2}\)）及 \(p\) 的每枚真拥有者 \(H\ni p\)，必有 \(s_H\ne s_D\)，且：*
   * *若 \(s_H<s_D\)，则 \(s_D+s_H<\Phi(X_{e_1},X_p,X_{e_{k-2}})\)；*
   * *若 \(s_H>s_D\)，则 \(s_D+s_H>\Phi(X_{e_3},X_p,X_{e_k})\)。*
3. **（跨任意独立列尺度的三倍内壳短弦零交错定理）** *对每枚列 \(E_k\in\mathcal Q_{4,2,1}\)，任选**仅依赖本列自身**的任意正半径 \(R_k>0\)，满足 \(3R_k<\frac{1}{4}s_k^{-1/3}\)（不同列的 \(R_k\) 允许横跨任意多个互不相关的数量级，无需全局分档同余！）。则在任意无四圈表上，限制于各列自身三倍内壳 \(X_q\in[R_k,3R_k]\) 内的私有两点弦**全表严格零交错**。*
4. **（抛物柱面固定纤维 \(s_{\max}\) 的零假阳性 \(6n-12\) 边界薄皮锁）** *设 \((S,\mathcal F)\) 为 \(n\ge 3\) 个互异点与 \(\mathcal F\subseteq\mathcal Q_{4,2,1}\) 构成的无四圈关联表，记 \(s_{\max}:=\max_{E\in\mathcal F}s_E\)。则全表中存在同列伙伴 \(r\in(E\cap S)\setminus\{p\}\) 使得对 \(q\in\{p,r\}\) 同时成立*
   \[
     G_E(X_q)-Y_q\ >\ \frac{s_{\max}^2-s_E^2}{4}\bigl(X_r^2-X_p^2\bigr)^2+(s_{\max}-s_E)X_q \tag{7}
   \]
   *的真关联旗 \((p,E)\) 总数至多为 \(6n-12\)。*

**证明。**
1. 当 \(0<s_i<s_j\) 时，首一四次差多项式 \(Q_{ij}(X):=\frac{G_i(X)-G_j(X)}{s_j^2-s_i^2}=X^4-\frac{b_j-b_i}{s_j^2-s_i^2}X^2+\frac{1}{s_i+s_j}X-\frac{d_j-d_i}{s_j^2-s_i^2}\) 缺三次项，故四根之和为零，\(r_4=-(r_1+r_2+r_3)<0\)。展开 \((X-r_1)(X-r_2)(X-r_3)(X+r_1+r_2+r_3)\) 的一次项系数恰为 \((r_1+r_2+r_3)(r_1 r_2+r_1 r_3+r_2 r_3)-r_1 r_2 r_3=(r_1+r_2)(r_1+r_3)(r_2+r_3)\)，对比一次项系数 \(\frac{1}{s_i+s_j}\) 即得 (5)。
2. 直接按 \(Z=X^2\) 求差商：\((b_E Z+d_E)[Z_u,Z_p,Z_v]=0\)，\((-s_E^2 Z^2)[Z_u,Z_p,Z_v]=-s_E^2\)，而一阶差商 \((\sqrt{Z})[X_1^2,X_2^2]=\frac{X_2-X_1}{X_2^2-X_1^2}=\frac{1}{X_1+X_2}\)，故二阶差商
   \[
     (-\sqrt{Z})[X_u^2,X_p^2,X_v^2]
     \ =\ -\frac{\frac{1}{X_p+X_v}-\frac{1}{X_u+X_p}}{X_v^2-X_u^2}
     \ =\ \frac{1}{(X_u+X_p)(X_u+X_v)(X_p+X_v)}
     \ =\ \Phi(X_u,X_p,X_v),
   \]
   相加即得 (6)。在无四圈表中，对 \(e_3<p<e_{k-2}\)（\(p\notin D\)）与 \(H\ni p\)，因 \(|D\cap H|\le 1\)，三对互不相交守卫 \(\{e_1,e_{k-2}\},\{e_2,e_{k-1}\},\{e_3,e_k\}\) 中至少两对 \(\{u,v\}\) 完全落入 \(D\setminus H\)。在该三元组 \(X_u<X_p<X_v\) 上 \((h_D-h_H)(Z_u)>0,\ (h_D-h_H)(Z_p)<0,\ (h_D-h_H)(Z_v)>0\)，故 \((h_D-h_H)[Z_u,Z_p,Z_v]=(s_D-s_H)\bigl(\Phi(X_u,X_p,X_v)-(s_D+s_H)\bigr)>0\)。这首先排除 \(s_H=s_D\)；利用 \(\Phi(X_u,X_p,X_v)\) 关于 \(X_u,X_v\) 严格递减，当 \(s_H<s_D\) 时除以 \(s_D-s_H>0\) 得 \(s_D+s_H<\Phi(X_u,X_p,X_v)\le\Phi(X_{e_1},X_p,X_{e_{k-2}})\)，当 \(s_H>s_D\) 时除以 \(s_D-s_H<0\) 得 \(s_D+s_H>\Phi(X_u,X_p,X_v)\ge\Phi(X_{e_3},X_p,X_{e_k})\)。
3. 反设两列 \(E_i,E_j\) 的内壳私有弦 \((l_i,u_i)\subseteq[R_i,3R_i]\) 与 \((l_j,u_j)\subseteq[R_j,3R_j]\) 交错。若 \(s_i=s_j\)，\(h_i(Z)-h_j(Z)\) 关于 \(Z\) 仿射，至多一正根，不可能四点交替。下设 \(0<s_i<s_j\)，四个交替私有端点产生三正根 \(0<r_1<r_2<r_3\) 满足 (5)，故 \((r_1+r_2)(r_1+r_3)(r_2+r_3)=\frac{1}{s_i+s_j}>\frac{1}{2s_j}\)。
   * 若交替序为 `i, j, i, j`（\(l_i<l_j<u_i<u_j\)）：则 \(r_1<r_2<r_3<u_j\le 3R_j<\frac{1}{4}s_j^{-1/3}\)，左端 \(<\bigl(\frac{1}{2}s_j^{-1/3}\bigr)^3=\frac{1}{8s_j}<\frac{1}{2s_j}\)，矛盾！
   * 若交替序为 `j, i, j, i`（\(l_j<l_i<u_j<u_i\)）：由 \(R_i\le l_i<u_j\le 3R_j<\frac{1}{4}s_j^{-1/3}\) 及三倍壳约束 \(u_i\le 3R_i\)，立得 \(u_i<\frac{3}{4}s_j^{-1/3}\)！同时前两根满足 \(0<r_1<r_2<u_j<\frac{1}{4}s_j^{-1/3}\)，第三根 \(r_3<u_i<\frac{3}{4}s_j^{-1/3}\)。代入 (5) 左端：
     \[
       (r_1+r_2)(r_1+r_3)(r_2+r_3)
       \ <\ \left(\frac{1}{2}s_j^{-1/3}\right)\left(1\cdot s_j^{-1/3}\right)\left(1\cdot s_j^{-1/3}\right)
       \ =\ \frac{1}{2s_j},
     \]
     仍严格小于 \(\frac{1}{s_i+s_j}>\frac{1}{2s_j}\)，矛盾！
4. 对满足 (7) 的真旗 \((p,E)\) 与同列伙伴 \(r\in(E\cap S)\setminus\{p\}\)，取 \(Z_0=\frac{X_p^2+X_r^2}{2}\) 并构造抛物柱面同族重拟曲线
   \[
     G_F(X)\ :=\ G_E(X)-(s_{\max}^2-s_E^2)\bigl(X^2-Z_0\bigr)^2-(s_{\max}-s_E)X.
   \]
   展开可知 \(G_F(X)=-s_{\max}^2 X^4+\bigl(b_E+2(s_{\max}^2-s_E^2)Z_0\bigr)X^2-s_{\max}X+\bigl(d_E-(s_{\max}^2-s_E^2)Z_0^2\bigr)\) **精确属于 \(\mathcal Q_{4,2,1}\) 的单一固定纤维 \(s_F=s_{\max}\)**；因 \(s_{\max}\ge s_E\) 且 \(X>0\)，在 \((0,+\infty)\) 全轴上恒有 \(G_F(X)\le G_E(X)\)（**零假阳性 \(K=0\)**：\(F\cap S\subseteq E\cap S\)）；且在 \(q\in\{p,r\}\) 处 \((X_q^2-Z_0)^2=\frac{1}{4}(X_r^2-X_p^2)^2\)，(7) 精确等价于 \(\{p,r\}\subseteq F\cap S\)。在固定纤维 \(s_F=s_{\max}\) 上，改写重拟真值条件为平移坐标 \(\tilde y_q:=Y_q+s_{\max}^2 X_q^4+s_{\max}X_q<b_F X_q^2+d_F\)——这恰为抛物线下方域 \(\{\tilde y<b_F\tilde x^2+d_F\}\) 的子族！直接调用 [38gl 引理 3.1(2)](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md) 的支撑图 \(G_{\mathrm{par}}\)（\(|E(G_{\mathrm{par}})|\le 3n-6\)，实际上二维平面半空间凸包支撑图甚至可压至 \(2n-3\)）及无四圈表各列内部边集两两不交，立得全表突破 (7) 的真关联旗总数 \(\le 2|E(G_{\mathrm{par}})|\le 6n-12\)。证毕。
