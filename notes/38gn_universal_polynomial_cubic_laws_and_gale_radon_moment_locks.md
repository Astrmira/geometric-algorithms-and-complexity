# 三次族的任意次多项式系数律、反演对偶子族与四维矩曲线 Gale–Radon 锁

在 [38gl](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md) §4.1 中，半正定二次矩支撑准则解决了 \(-b_E=g(a_E)\) 为凹函数（即 \(b_E\) 为凸函数）的三次下方域子族，并指出反向严格凸抛物碗 \(-b_E=+a_E^2\) 因允许两根同时滑向 \(-\infty\) 而无法通过在连续平面上直接添加竖直截断边界化为 `ABAB`-free。另一方面，在椭圆侧 [38cb](38cb_shape_secants_and_curvature_cuts.md) 与 [38cc](38cc_peak_curvature_and_crossing_chords.md) 仅在局部模板窗与单个导数倍数带上处理了凸二次形状律。

本文彻底攻克全平面三次下方域 \(\mathcal P_3=\{(x,y)\in\mathbb R^2:y<a x^3+b x^2+c x+d\}\) 上的任意次多项式系数律及镜像对偶结构，建立三组严格结果：

1. **任意 \(D\) 次多项式二次项律 \(-b_E=P(a_E)\) 的无条件 \(O_D(1/\varepsilon)\) 原始强网大定理（§1）**：
   * 证明对任意整数 \(D\ge 0\) 与**任意**实一元多项式 \(P\in\mathbb R[a]_{\le D}\)（一次项 \(c_E\) 与常数项 \(d_E\) 完全自由），三维参数族
     \[
       \mathcal P_3(P)\ :=\ \Bigl\{\bigl\{(x,y)\in\mathbb R^2:y<a x^3-P(a)x^2+c x+d\bigr\}:a,c,d\in\mathbb R\Bigr\}
     \]
     在全平面任意有限点集上拥有大小 \(\le C_D/\varepsilon\) 的原始强 \(\varepsilon\)-网，其中 \(C_D\) **仅依赖次数 \(D\)**（与 \(P\) 的系数大小、根间距及点集尺度完全无关；\(D\le 2\) 时为绝对常数 \(C_2/\varepsilon\)，一次性解决全体严格凸二次抛物碗 \(-b_E=\alpha a_E^2+\beta a_E+\gamma\)）。
   * 核心机制：改在 [38t](38t_regular_incidence_obstruction.md) 抽取的无四圈双侧近正则核上对真标记按切点染色并作 \(1/d\)-整迹随机抽样（彻底消除连续截断的伪第四交替），并对曲率比无界发散的高次严格凸分支引入**复根实部 Voronoi 环带真实比值剖分**与**三色非对称双切点着色法**。
2. **有理反演对偶多项式律 \(-c_E=P(d_E)\) 与共斜率竖直线子族的线性强网（§2）**：通过左右开半平面的保迹有理反演 \((x,y)\mapsto(\pm 1/x,y/|x|^3)\)，证明常数项与一次项满足任意 \(D\) 次多项式律 \(-c_E=P(d_E)\)（首项 \(a_E\) 与二次项 \(b_E\) 完全自由）的三维三次族同样拥有 \(O_D(1/\varepsilon)\) 原始强网；并证明在至多 \(K\) 条预定竖直线之一上具有固定斜率 \(f_E'(x_\ell)=\sigma_\ell\)（涵盖全体缺一次项三项三次族 \(\{y<a x^3+b x^2+d\}\)）的子族拥有绝对常数倍 \(O(K/\varepsilon)\) 原始强网。
3. **四维三次矩曲线的五点显式 Gale–Radon 交替凸组合锁与波谷超越集不交定理（§3）**：针对 [38gm 定理 1.2](38gm_three_crossing_dual_tightness_median_curvature_and_hermite_barriers.md) 化归出的一维三次上 \(k\)-层包络支配问题，在四维矩曲线 \(\gamma(x)=(x^3,x^2,x,1)\) 上建立任意五点 \(x_1<x_2<x_3<x_4<x_5\) 的显式有理重权凸组合恒等式，导出奇数三峰受控候选池在两处偶数波谷的严格超越集不交定理。

全部定理均由 [`experiments/ellipse_evidence/verify_polynomial_cubic_laws_and_gale_radon.py`](../experiments/ellipse_evidence/verify_polynomial_cubic_laws_and_gale_radon.py) 以 `fractions.Fraction` 与 `int` 零浮点误差核验通过。

---

## 1. 任意 \(D\) 次多项式二次项律 \(-b_E=P(a_E)\) 的无条件 \(O_D(1/\varepsilon)\) 原始强网

### 1.1 受控曲率比 \(M_2/m_2<4\) 严格凸律的整迹抽样二染色引理

先建立无需倍增分档的局部严格凸基石（直接涵盖一切严格凸二次多项式 \(g(a)=\alpha a^2+\beta a+\gamma,\ \alpha>0\)，其 \(M_2/m_2=1<4\)）。

**引理 1.1（曲率比 \(<4\) 严格凸二次项律的绝对常数线性强网）。** *设 \(I\subseteq\mathbb R\) 为区间，\(g\in C^2(I)\) 满足 \(0<m_2\le g''(a)\le M_2\) 且 \(D_0:=M_2/m_2<4\)。记 \(R:=\sqrt{D_0}<2\)。则三次下方域族*
\[
  \mathcal P_3(g)\ :=\ \Bigl\{\bigl\{(x,y)\in\mathbb R^2:y<a x^3-g(a)x^2+c x+d\bigr\}:a\in I,\ c,d\in\mathbb R\Bigr\}
\]
*在全平面任意有限点集上拥有大小 \(\le C(R)/\varepsilon\) 的原始强 \(\varepsilon\)-网，其中 \(C(R)\) 仅依赖 \(R<2\)（对一切严格凸二次多项式取 \(R=1\)，得绝对常数 \(C(1)/\varepsilon\)）。*

**证明。** 注意 \(\mathcal P_3(g)\) 对降低自由常数项 \(d\mapsto d-\eta\) 封闭，且在有限严格迹上可通过固定 \(a\) 微扰 \((c,d)\) 逐点缩小及任意克隆列迹。反设 \(\mathcal P_3(g)\) 在固定 \(R<2\) 下不存在统一线性原始强网。由 [38r §1](38r_thinning_low_overlap_ellipse_families.md) 与 [38t §§1–3](38t_regular_incidence_obstruction.md)（应用于该固定 \(R\) 下的全部反例序列），对任意大的整数 \(d\)，存在某个满足同界 \(0<m_2\le g''\le R^2 m_2\) 的 \(g\)、有限平面点集 \(S\)（\(|S|=n\)）及子族 \(\mathcal F=\{E_1,\dots,E_m\}\subseteq\mathcal P_3(g)\)，使得原表 \((S,\mathcal F)\) 无四圈，且两侧每个顶点度数均落在 \([d,B_0 d]\) 内（\(B_0\) 为绝对常数，特别地 \(n\le B_0 m\)）。略降各列常数项 \(d_i\) 使假处均严格 \(y_p>f_i(x_p)\)，并对各点横标作无穷小扰动使 \(x_p\) 两两互异且整张关联表不变。

对每枚列 \(E_i\)（对应 \(f_i(x)=a_i x^3-g(a_i)x^2+c_i x+d_i\)），定义其**拐点衍生切口**
\[
  c_i^*\ :=\ \frac{1}{3}g'(a_i).
\]
将原表 \((S,\mathcal F)\) 的每个真关联旗 \((p,E_i)\) 按 \(x_p\ge c_i^*\)（右色）与 \(x_p<c_i^*\)（左色）染为两色之一；必有一色包含至少 \(\frac{1}{2}I(S,\mathcal F)\ge\frac{1}{2}m d\) 枚真旗。以右色占优为例（左色对全平面施反射 \((x,y)\mapsto(-x,y)\)，将 \((a_i,c_i^*,x_p)\) 变为 \((-a_i,-c_i^*,-x_p)\) 且 \(\tilde g(-a)=g(a)\) 保持同一二阶导界，完全归入右色！）。

以概率 \(1/d\) 独立随机抽取点子集 \(S_{\mathrm{samp}}\subseteq S\)。称列 \(E_i\) **成功**，若它在**整张原表**上满足 \(|E_i\cap S_{\mathrm{samp}}|=2\)，且这两名抽中成员 \(u_i,v_i\)（\(x_{u_i}<x_{v_i}\)）均为 \(E_i\) 的右色成员（即 \(x_{u_i}\ge c_i^*\) 且 \(x_{v_i}>c_i^*\)）。若列 \(E_i\) 拥有 \(t_i\) 名右色真成员与 \(D_i'\in[d,B_0 d]\) 名总真成员，其成功概率为 \(\binom{t_i}{2}d^{-2}(1-1/d)^{D_i'-2}\)；由 \(\sum_{i=1}^m t_i\ge\frac{1}{2}md\) 及 Jensen 不等式，成功列数期望满足 \(\mathbb E[M_{\mathrm{succ}}]\ge c_1(B_0)\,m\)（当 \(d\ge 8\)）。将 \(S_{\mathrm{samp}}\) 的点按横坐标递增排在严格凸多边形周界上，每枚成功列连接其唯二成员 \((u_i,v_i)\)。因原表无四圈，不同成功列不重边，得简单图 \(G_{\mathrm{chord}}\)。

**断言：\(G_{\mathrm{chord}}\) 中不存在任何两条无公共端点的横交弦。**
反设两条成功列 \(E_i,E_j\) 的弦无公共端点且交错，不妨按外左端点顺序记四个互异抽中点横标为 \(x_1<x_2<x_3<x_4\)，其中 \(E_i\cap S_{\mathrm{samp}}=\{p_1,p_3\}\)，\(E_j\cap S_{\mathrm{samp}}=\{p_2,p_4\}\)。因 \(p_1,p_3\in S_{\mathrm{samp}}\setminus E_j\) 且 \(p_2,p_4\in S_{\mathrm{samp}}\setminus E_i\)，这四点在**原连续三次函数**上均为真正的严格私有成员（无任何竖直截断伪假点！）：
\[
  (f_i-f_j)(x_1)>0,\qquad (f_i-f_j)(x_2)<0,\qquad (f_i-f_j)(x_3)>0,\qquad (f_i-f_j)(x_4)<0.
\]
故三次差 \(f_i(x)-f_j(x)\) 在三个开区间内各有一实根：\(r_1\in(x_1,x_2),\ r_2\in(x_2,x_3),\ r_3\in(x_3,x_4)\)。特别地 \(a_i\ne a_j\)（否则 \(b_i=-g(a_i)=-g(a_j)=b_j\)，一次差至多一根）。由韦达定理及 [38cb §2](38cb_shape_secants_and_curvature_cuts.md) 的二阶导重心比界，存在正权 \(w_i,w_j>0\)（\(w_i+w_j=1\)）满足 \(R^{-1}\le w_i/w_j\le R<2\)，使得
\[
  r_1+r_2+r_3\ =\ \frac{g(a_i)-g(a_j)}{a_i-a_j}\ =\ w_i g'(a_i)+w_j g'(a_j)\ =\ 3w_i c_i^*+3w_j c_j^*,
\]
即六项加权和恒等为零：
\[
  w_i\sum_{\nu=1}^3(r_\nu-c_i^*)+w_j\sum_{\nu=1}^3(r_\nu-c_j^*)\ =\ 0.             \tag{1}
\]
另一方面，因 \(p_1\) 为 \(E_i\) 右色点、\(p_2\) 为 \(E_j\) 右色点，有 \(x_1\ge c_i^*\) 且 \(x_2\ge c_j^*\)，从而 \(r_1>x_1\ge c_i^*\)，\(r_2>x_2\ge\max(c_i^*,c_j^*)\)，\(r_3>x_3>\max(c_i^*,c_j^*)\)。在 (1) 左端的六项中，前五项 \(w_i(r_1-c_i^*),w_i(r_2-c_i^*),w_i(r_3-c_i^*),w_j(r_2-c_j^*),w_j(r_3-c_j^*)\) 全严格为正，**至多仅有 \(w_j(r_1-c_j^*)\) 一项可能为负**！若 \(r_1-c_j^*\ge 0\) 已直接矛盾；若 \(r_1<c_j^*\)，则 \(c_i^*\le x_1<r_1<c_j^*\le x_2<r_2<r_3\)，故
\[
  r_2-c_i^*\ >\ c_j^*-c_i^*\ >\ c_j^*-r_1\ =\ |r_1-c_j^*|,\qquad
  r_3-c_i^*\ >\ |r_1-c_j^*|.
\]
因 \(w_j/w_i\le R<2\)（即 \(2w_i>w_j\)），两正项 \(w_i(r_2-c_i^*)+w_i(r_3-c_i^*)>2w_i|r_1-c_j^*|\ge \frac{2}{R}w_j|r_1-c_j^*|>w_j|r_1-c_j^*|\) 已严格压过唯一负项，(1) 左端严格为正，矛盾！

故 \(G_{\mathrm{chord}}\) 为外平面图，边数至多 \(2|S_{\mathrm{samp}}|
\)。取期望得 \(c_1(B_0)m\le\mathbb E[M_{\mathrm{succ}}]\le 2\mathbb E[|S_{\mathrm{samp}}|]=\frac{2n}{d}\le\frac{2B_0 m}{d}\)，取 \(d>\frac{2B_0}{c_1(B_0)}\) 即矛盾。证毕。

### 1.2 任意高次多项式 \(P\in\mathbb R[a]_{\le D}\) 的环带剖分与三色非对称双切点定理

当 \(D\ge 3\)（如四次严格凸碗 \(P(a)=a^4\)）时，\(P''(a)\) 在退化根附近趋于零、在无穷远趋于无穷，全局曲率比无界。下面的定理证明：通过复根实部 Voronoi 环带剖分、保网仿射规范化与三色非对称双切点着色，总颜色数仍被仅依赖 \(D\) 的常数控制。

**定理 1.2（任意 \(D\) 次多项式二次项律的无条件 \(O_D(1/\varepsilon)\) 原始强网）。** *对任意非负整数 \(D\) 与任意实多项式 \(P\in\mathbb R[a]_{\le D}\)，三次下方域族 \(\mathcal P_3(P)\) 在全平面任意有限点集上拥有大小 \(\le C_D/\varepsilon\) 的原始强 \(\varepsilon\)-网，其中常数 \(C_D\) 仅依赖 \(D\)（对 \(D\le 2\) 为绝对常数）。*

**证明。** 当 \(D\le 1\) 或 \(P''\equiv 0\) 时 \(P\) 为仿射函数，由 [38gl 推论 4.2(1)](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md) 得绝对常数线性强网。下设 \(D\ge 2\) 且 \(P''(a)=A_0\prod_{\ell=1}^{d_2}(a-\zeta_\ell)\)（\(A_0\ne 0,\ 0\le d_2\le D-2\)，\(\zeta_\ell\in\mathbb C\) 计重数）。由于原始强网关于有限个子族的并集直接可加，只需将实参数轴 \(a\in\mathbb R\) 划分为 \(O_D(1)\) 个单点与开区间，并在每个子族上分别建立 \(O_D(1/\varepsilon)\) 强网：

1. **实根切分与凹分支**：用 \(P''\) 的至多 \(D-2\) 个不同实根将 \(\mathbb R\) 分为至多 \(D-2\) 个单点（固定 \(a\) 即抛物线族，\(O(1/\varepsilon)\)）与至多 \(D-1\) 个 \(P''\) 严格定号的开区间。凡 \(P''<0\) 的开区间上 \(P\) 严格凹，由 [38gl 推论 4.2(1)](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md) 有绝对常数 \(O(1/\varepsilon)\) 强网。
2. **复根实部 Voronoi 环带剖分**：在任一 \(P''>0\) 的开区间 \(J\) 上，取站点集 \(\Sigma=\{\operatorname{Re}\zeta_\ell:1\le\ell\le d_2\}\)（若 \(d_2=0\) 则 \(P''\equiv A_0>0\) 恒定，直接调用引理 1.1 结束）。按最近站点 \(a_0\in\Sigma\) 将 \(J\) 划分为至多 \(d_2\) 个 Voronoi 段，在 \(a_0\) 处分左右半段，再用有限正半径集 \(\{|\zeta_\ell-a_0|>0:1\le\ell\le d_2\}\) 切开，合计得到 \(O(D^3)\) 个单调环带开区间（分界单点单独计入）。固定任一环带 \(J_0\)；若 \(J_0\) 在最近站点 \(a_0\) 左侧，作全平面反射 \((x,y)\mapsto(-x,y)\)（将 \(a\) 变为 \(-a\) 而保持 \(-P(a)x^2\) 与 \(P''>0\) 不变），故不妨设 \(J_0\subseteq(a_0,+\infty)\)，记 \(u=a-a_0>0\)，\(u_{\min}=\inf_{a\in J_0}(a-a_0)\ge 0\)。对一切 \(a_0+u\in J_0\) 与每个 \(\ell\)，因 \(a_0\) 为最近实部站点，有 \(|a_0+u-\zeta_\ell|\ge|a_0+u-\operatorname{Re}\zeta_\ell|\ge u\)，且三角不等式给出 \(\frac{1}{2}\max(u,|\zeta_\ell-a_0|)\le|a_0+u-\zeta_\ell|\le 2\max(u,|\zeta_\ell-a_0|)\)。因 \(J_0\) 内部不跨任何临界半径 \(|\zeta_\ell-a_0|\)，存在整数 \(\nu\in\{0,1,\dots,d_2\}\) 与常数 \(K_0>0\) 使对一切 \(a_0+u\in J_0\)：
   \[
     2^{-D}K_0\,u^\nu\ \le\ P''(a_0+u)\ \le\ 2^D K_0\,u^\nu.                         \tag{2}
   \]
   同时，对任意满足 \(u_1\le u_2\le(1+\delta)u_1\)（\(0<\delta\le\frac{1}{4D}\)）的同带两点，由 \(|a_0+u_1-\zeta_\ell|\ge u_1\) 与 \(u_2-u_1\le\delta u_1\) 直接对每个因子用三角不等式得 \(1-\delta\le\frac{|a_0+u_2-\zeta_\ell|}{|a_0+u_1-\zeta_\ell|}\le 1+\delta\)，连乘 \(d_2\le D\) 项得真实比值界
   \[
     \frac{\sup_{u\in[u_1,u_2]}P''(a_0+u)}{\inf_{u\in[u_1,u_2]}P''(a_0+u)}
     \ \le\ \left(\frac{1+\delta}{1-\delta}\right)^D\ \le\ e^{3D\delta}\ \le\ e^{3/4}\ <\ 4. \tag{3}
   \]
3. **近端有界倍率段**：若 \(u_{\min}>0\)，将 \(J_0\) 在 \(u=4u_{\min}\) 处切为近端 \(J_0^{\mathrm{near}}=J_0\cap(u_{\min},4u_{\min})\) 与远端 \(J_0^{\mathrm{far}}=J_0\cap[4u_{\min},+\infty)\)。将 \(J_0^{\mathrm{near}}\) 按公比 \(1+\frac{1}{4D}\) 切成 \(\le\lceil\log_{1+1/(4D)}4\rceil=O(D)\) 个窄子段，每段由 (3) 满足曲率比 \(<4\)，逐段应用引理 1.1 即得 \(O(D/\varepsilon)\) 强网。
4. **远端大跨度段的三色非对称双切点证明**：在 \(J_0^{\mathrm{far}}\) 上令基点 \(a_*=a_0+u_{\min}\)，新参数 \(w=a-a_*=u-u_{\min}\ge 3u_{\min}\)（当 \(u_{\min}=0\) 时 \(w=u>0\)），故恒有 \(w\le u=w+u_{\min}\le\frac{4}{3}w\)。施与列无关的全局点集保迹变换
   \[
     \tilde x\ =\ x-\frac{1}{3}P'(a_*),\qquad
     \tilde y\ =\ y-a_* x^3+P(a_*)\tilde x^2,
   \]
   不改变点与列的原始关联矩阵（一次项与常数项并入自由参数 \(\tilde c,\tilde d\)），而新二次项律变为 \(\widetilde P(w):=P(a_*+w)-P(a_*)-P'(a_*)w\)，满足 \(\widetilde P(0)=\widetilde P'(0)=0\) 且由 (2) 对一切 \(w\in W_{\mathrm{far}}\) 有 \(2^{-D}K_0 w^\nu\le\widetilde P''(w)\le 2^D(4/3)^\nu K_0 w^\nu\le 4^D K_0 w^\nu\)。对一切 \(w\in W_{\mathrm{far}}\)，从 \(0\) 积分（若 \(u_{\min}>0\) 则仅在右半段 \([w/2,w]\subseteq[3u_{\min}/2,+\infty)\) 取 \(P''(a_*+t)\ge 2^{-D}K_0 t^\nu\) 作下界，在全段 \([0,w]\) 取 \(P''(a_*+t)\le 2^D K_0(u_{\min}+t)^\nu\le 4^D K_0 w^\nu\) 作上界）得 \(c_D^{(1)}K_0 w^{\nu+1}\le\widetilde P'(w)\le C_D^{(1)}K_0 w^{\nu+1}\)。进而对任意 \(w_i<w_j\)（均为 \(W_{\mathrm{far}}\) 元素）：若 \(w_j<2w_i\)，凸性给 \(\widetilde P'(w_i)\le\frac{\widetilde P(w_j)-\widetilde P(w_i)}{w_j-w_i}\le\widetilde P'(w_j)\)，两端均与 \(K_0 w_j^{\nu+1}\) 同阶；若 \(w_j\ge 2w_i\)，则在 \([w_j/2,w_j]\) 上积分 \(\widetilde P'\) 给 \(\widetilde P(w_j)-\widetilde P(w_i)\ge c_D^{(2)}K_0 w_j^{\nu+2}\)，而上界 \(\le w_j\widetilde P'(w_j)\le C_D^{(1)}K_0 w_j^{\nu+2}\)。合并两种情形，存在仅依赖 \(D\) 的正常数 \(0<c_D^*<C_D^*\)，使**对一切 \(w_i<w_j\)**，三交实根之和 \(S_{ij}=r_1+r_2+r_3=\frac{\widetilde P(w_j)-\widetilde P(w_i)}{w_j-w_i}\) 满足**单端双侧根和锁**：
   \[
     c_D^*\,K_0\,w_j^{\nu+1}\ <\ r_1+r_2+r_3\ <\ C_D^*\,K_0\,w_j^{\nu+1}.              \tag{4}
   \]

   现在沿用引理 1.1 的反证框架：在 \(\mathcal P_3(\widetilde P|_{W_{\mathrm{far}}})\) 的无四圈双侧度 \(\in[d,B_0 d]\) 核上，为每列 \(E_i\)（参数 \(w_i>0\)）设置**双切点**与中心切点：
   \[
     c_i^-\ :=\ \frac{1}{3}c_D^* K_0 w_i^{\nu+1},\qquad
     c_i^*\ :=\ \frac{1}{3}\widetilde P'(w_i),\qquad
     c_i^+\ :=\ C_D^* K_0 w_i^{\nu+1}.
   \]
   取步长公比 \(\gamma_D=1+\frac{1}{4D}\)，跨度比上限 \(\Lambda_D=(3C_D^*/c_D^*)^{1/(\nu+1)}\)，周期模数 \(M_D=\lceil\log_{\gamma_D}\Lambda_D\rceil+2=O_D(1)\)。将每个原真标记 \((q,E_i)\) 染为以下 \(2+2M_D=O_D(1)\) 种颜色之一：
   * **远右色**：\(\tilde x_q\ge c_i^+\)；
   * **远左色**：\(\tilde x_q<c_i^-\)；
   * **中带细分子色 \((b,\sigma)\in\{0,\dots,M_D-1\}\times\{0,1\}\)**：\(\tilde x_q\in[c_i^-,c_i^+)\)，其中 \(b=\lfloor\log_{\gamma_D}w_i\rfloor\bmod M_D\)，\(\sigma=\mathbf 1_{\tilde x_q\ge c_i^*}\)。

   取占至少 \(\frac{1}{2+2M_D}md\) 枚真旗的主导色，执行 \(1/d\)-整迹随机抽样。对任意两条无公共端点的成功弦 \(E_i,E_j\)（\(0<w_i<w_j\)），若它们交错则产生原函数严格四点交替及三实根 \(r_1<r_2<r_3\)：
   * 若为**远右色**：两弦左端均 \(\ge\) 各自 \(c^+\)，故 \(r_1>\min(\tilde x_{u_i},\tilde x_{u_j})\ge c_i^+>0\)，且 \(r_3>r_2>\max(\tilde x_{u_i},\tilde x_{u_j})\ge c_j^+\)，得 \(r_1+r_2+r_3>2c_j^+=2C_D^* K_0 w_j^{\nu+1}\)，违反 (4) 上界！
   * 若为**远左色**：两弦右端均 \(<\) 各自 \(c^-\)，故 \(r_1<r_2<\min(\tilde x_{v_i},\tilde x_{v_j})<c_i^-<c_j^-\)，且 \(r_3<\max(\tilde x_{v_i},\tilde x_{v_j})<c_j^-\)，得 \(r_1+r_2+r_3<3c_j^-=c_D^* K_0 w_j^{\nu+1}\)，违反 (4) 下界！
   * 若为**同一中带子色 \((b,\sigma)\) And 异档**（\(\lfloor\log_{\gamma_D}w_i\rfloor<\lfloor\log_{\gamma_D}w_j\rfloor\)）：同余 \(b\) 迫使 \(w_j/w_i\ge\gamma_D^{M_D-1}>\Lambda_D\)，即 \(c_j^-\ge c_i^+\)，两弦所在的水平载体区间 \([c_i^-,c_i^+)\) 与 \([c_j^-,c_j^+)\) **完全不交**，不可能交错！
   * 若为**同一中带子色 \((b,\sigma)\) And 同档**（\(1<w_j/w_i<\gamma_D=1+\frac{1}{4D}\)）：因 \(w_1\ge 3u_{\min}\implies u_2\le(1+\frac{1}{4D})u_1\)，由 (3) 知闭区间 \([w_i,w_j]\) 上 \(\widetilde P''\) 的最大最小比严格 \(<4\)，且两弦同在各自 \(c^*\) 的 \(\sigma\) 侧，由引理 1.1 的六项重心不等式同样不可能交错！

   因此每一种颜色的成功弦图均为外平面图，成功列数期望 \(\Omega_D(m)\le 2n/d=O(m/d)\)，大 \(d\) 下矛盾！合并全部 \(O(D^3)\) 个环带与凹段即得 \(O_D(1/\varepsilon)\) 原始强网。证毕。

---

## 2. 有理反演对偶多项式律与指定竖直斜率子族的线性强网

**定理 2.1（常数项–一次项任意 \(D\) 次多项式律与指定竖直斜率子族）。**
1. **（常数项–一次项多项式律）** *对任意整数 \(D\ge 0\) 与任意实多项式 \(P\in\mathbb R[d]_{\le D}\)，三维自由参数三次下方域族*
   \[
     \widetilde{\mathcal P}_3(P)\ :=\ \Bigl\{\bigl\{(x,y)\in\mathbb R^2:y<a x^3+b x^2-P(d)x+d\bigr\}:a,b,d\in\mathbb R\Bigr\}
   \]
   *在全平面任意有限点集上拥有大小 \(\le C_D'/\varepsilon\) 的原始强 \(\varepsilon\)-网（\(C_D'\) 仅依赖 \(D\)）。*
2. **（至多 \(K\) 条竖直线上指定一阶导数的三次族）** *设给定 \((x_1,\sigma_1),\dots,(x_K,\sigma_K)\in\mathbb R^2\)。若三次下方域族 \(\mathcal F\subseteq\mathcal P_3\) 中每条边界多项式 \(f_E\) 至少满足其中一个导数条件 \(f_E'(x_\ell)=\sigma_\ell\)（当 \(K=1,x_1=0,\sigma_1=0\) 时即为全体缺一次项三项三次族 \(\{y<a x^3+b x^2+d:a,b,d\in\mathbb R\}\)），则 \(\mathcal F\) 在全平面任意有限点集上拥有大小 \(\le C_0 K/\varepsilon\) 的原始强 \(\varepsilon\)-网（\(C_0\) 为绝对常数）。*

**证明。** 对 (1)，将输入点集划分为 \(S_+=S\cap\{x>0\}\)、\(S_-=S\cap\{x<0\}\) 与 \(S_0=S\cap\{x=0\}\)，分别按门槛 \(\varepsilon|S|\)（即在占比 \(\ge\varepsilon/3\) 的非空部分按局部相对门槛 \(\varepsilon|S|/|S_\bullet|\)）取原始网后求并：
* 在 \(S_0\)（\(x=0\)）上，\(y<d\) 为向下半射线，取 \(S_0\) 中纵标最小的一点即命中全部非空迹；
* 在 \(S_+\)（\(x>0\)）上，两边同除以 \(x^3>0\)，作双射 \(\phi_+(x,y)=(1/x,y/x^3)=(\tilde x,\tilde y)\)，则 \(y<a x^3+b x^2-P(d)x+d\) 精确等价于 \(\tilde y<d\tilde x^3-P(d)\tilde x^2+b\tilde x+a\)，落入定理 1.2 的 \(\mathcal P_3(P)\)；
* 在 \(S_-\)（\(x<0\)）上，两边同除以 \((-x)^3>0\)，作双射 \(\phi_-(x,y)=(-1/x,y/(-x)^3)=(\tilde x,\tilde y)\)，原不等式精确等价于 \(\tilde y<d\tilde x^3+P(d)\tilde x^2+b\tilde x-a=d\tilde x^3-(-P(d))\tilde x^2+b\tilde x+(-a)\)，落入定理 1.2 的 \(\mathcal P_3(-P)\)（\(-P\) 次数仍 \(\le D\)）。合并三部分即得 \(O_D(1/\varepsilon)\) 强网。

对 (2)，拆为 \(K\) 个单条件子族分别取网后求并。固定 \((x_\ell,\sigma_\ell)\)，对点集划分 \(S\cap\{x<x_\ell\}\)、\(S\cap\{x>x_\ell\}\) 与竖直线 \(S\cap\{x=x_\ell\}\)（单线取最低点即可）。对子族中任意两条不同三次多项式 \(f_1,f_2\)，差函数 \(\Delta=f_1-f_2\) 满足 \(\Delta'(x_\ell)=\sigma_\ell-\sigma_\ell=0\)。因 \(\Delta'(x)\) 是次数 \(\le 2\) 的多项式且已在 \(x=x_\ell\) 处有一根，故 \(\Delta'\) 在开左半轴 \((-\infty,x_\ell)\) 内**至多有一个实根**，在开右半轴 \((x_\ell,+\infty)\) 内**亦至多有一个实根**！由 Rolle 定理，\(\Delta\) 在 \((-\infty,x_\ell)\) 与 \((x_\ell,+\infty)\) 上各自至多有两个实根，即限制在左右开半平面上的下方域族各自严格 `ABAB`-free（两交伪半平面），由伪圆盘线性强网定理（Pyrga–Ray 2008）各得绝对常数 \(O(1/\varepsilon)\) 强网。证毕。

---

## 3. 四维三次矩曲线的五点 Gale–Radon 恒等式与一维上 \(k\)-层波谷锁

回到 [38gm 定理 1.2](38gm_three_crossing_dual_tightness_median_curvature_and_hermite_barriers.md) 的一维连续三次上 \(k\)-层包络支配问题：每条三次多项式 \(f_i(x)=a_i x^3+b_i x^2+c_i x+d_i\) 对应 \(\mathbb R^4\) 中一点 \(P_i=(a_i,b_i,c_i,d_i)\)，求值泛函对应四维有理正规三次矩曲线 \(\gamma(x)=(x^3,x^2,x,1)\in\mathbb R^4\)。下面的显式交替凸组合恒等式刻画了任意五处采样点之间的精确耦合。

**定理 3.1（四维三次矩曲线的五点显式 Gale–Radon 凸组合与波谷超越集不交定理）。**
1. *对任意严格递增实五元组 \(x_1<x_2<x_3<x_4<x_5\)，定义正拉格朗日余权 \(\omega_r:=\prod_{s\in\{1,\dots,5\}\setminus\{r\}}|x_r-x_s|^{-1}>0\)（\(1\le r\le 5\)）。则恒有奇偶权和相等*
   \[
     \omega_1+\omega_3+\omega_5\ =\ \omega_2+\omega_4\ =:\ \Omega>0,
   \]
   *且归一化正凸权 \(\alpha_r=\omega_r/\Omega\)（\(r=1,3,5\)，\(\alpha_1+\alpha_3+\alpha_5=1\)）与 \(\beta_r=\omega_r/\Omega\)（\(r=2,4\)，\(\beta_2+\beta_4=1\)）使四维矩曲线满足 \(\alpha_1\gamma(x_1)+\alpha_3\gamma(x_3)+\alpha_5\gamma(x_5)=\beta_2\gamma(x_2)+\beta_4\gamma(x_4)\)，即对**一切** \(f\in\mathbb R[x]_{\le 3}\) 同时成立*
   \[
     \alpha_1 f(x_1)+\alpha_3 f(x_3)+\alpha_5 f(x_5)
     \ =\ \beta_2 f(x_2)+\beta_4 f(x_4).                                               \tag{5}
   \]
2. **（奇数三峰压制下的双偶数波谷超越集不交性）** *设 \(\mathcal F=\{f_1,\dots,f_m\}\subset\mathbb R[x]_{\le 3}\)，参考三次多项式 \(g\in\mathbb R[x]_{\le 3}\) 在三处奇数点 \(x_1<x_3<x_5\) 分别至少达到上 \(t_1,t_3,t_5\)-层（即 \(|\mathcal B_r|<t_r\)，其中 \(\mathcal B_r=\{f\in\mathcal F:f(x_r)>g(x_r)\}\)，\(r=1,3,5\)）。记三峰例外并集 \(\mathcal B_{\mathrm{odd}}=\mathcal B_1\cup\mathcal B_3\cup\mathcal B_5\)（\(|\mathcal B_{\mathrm{odd}}|\le t_1+t_3+t_5-3\)）。则在任意内插偶数点 \(x_2\in(x_1,x_3)\) 与 \(x_4\in(x_3,x_5)\) 处，非例外池 \(\mathcal F\setminus\mathcal B_{\mathrm{odd}}\) 中严格超越 \(g\) 的两个波谷超越集*
   \[
     \mathcal A_2'\ :=\ \{f\in\mathcal F\setminus\mathcal B_{\mathrm{odd}}:f(x_2)>g(x_2)\},\qquad
     \mathcal A_4'\ :=\ \{f\in\mathcal F\setminus\mathcal B_{\mathrm{odd}}:f(x_4)>g(x_4)\}
   \]
   ***恒满足 \(\mathcal A_2'\cap\mathcal A_4'=\varnothing\)**，从而两波谷总超越数满足*
   \[
     |\{f\in\mathcal F:f(x_2)>g(x_2)\}|+|\{f\in\mathcal F:f(x_4)>g(x_4)\}|
     \ \le\ m+(t_1+t_3+t_5-3).                                                        \tag{6}
   \]

**证明。** 对 (1)，任意 \(f\in\mathbb R[x]_{\le 3}\) 在五互异节点 \(x_1<\cdots<x_5\) 上的四阶差商恒为零：
\[
  0\ =\ f[x_1,x_2,x_3,x_4,x_5]\ =\ \sum_{r=1}^5\frac{f(x_r)}{\prod_{s\ne r}(x_r-x_s)}
   \ =\ \sum_{r=1}^5(-1)^{5-r}\omega_r f(x_r).
\]
移项即得 \(\omega_1 f(x_1)+\omega_3 f(x_3)+\omega_5 f(x_5)=\omega_2 f(x_2)+\omega_4 f(x_4)\)。代入常函数 \(f\equiv 1\) 立得 \(\omega_1+\omega_3+\omega_5=\omega_2+\omega_4=\Omega>0\)，两边同除以 \(\Omega\) 即得凸组合恒等式 (5)。

对 (2)，任取 \(f\in\mathcal F\setminus\mathcal B_{\mathrm{odd}}\)，按定义有 \(f(x_1)\le g(x_1),\ f(x_3)\le g(x_3),\ f(x_5)\le g(x_5)\)。对差多项式 \(f-g\in\mathbb R[x]_{\le 3}\) 应用 (5) 及 \(\alpha_r>0\) 得
\[
  \beta_2\bigl(f(x_2)-g(x_2)\bigr)+\beta_4\bigl(f(x_4)-g(x_4)\bigr)
  \ =\ \sum_{r\in\{1,3,5\}}\alpha_r\bigl(f(x_r)-g(x_r)\bigr)\ \le\ 0.
\]
因 \(\beta_2,\beta_4>0\)，不可能同时有 \(f(x_2)>g(x_2)\) 与 \(f(x_4)>g(x_4)\)，故 \(\mathcal A_2'\cap\mathcal A_4'=\varnothing\)。进而 \(|\mathcal A_2'|+|\mathcal A_4'|=|\mathcal A_2'\cup\mathcal A_4'|\le|\mathcal F\setminus\mathcal B_{\mathrm{odd}}|=m-|\mathcal B_{\mathrm{odd}}|\)；两边各加上至多 \(|\mathcal B_{\mathrm{odd}}|\) 条属于 \(\mathcal B_{\mathrm{odd}}\) 的曲线，总和至多 \((m-|\mathcal B_{\mathrm{odd}}|)+2|\mathcal B_{\mathrm{odd}}|=m+|\mathcal B_{\mathrm{odd}}|\le m+(t_1+t_3+t_5-3)\)，即得 (6)。证毕。
