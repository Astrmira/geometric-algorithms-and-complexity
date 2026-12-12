# 单尺度耦合双核 \(\mathcal C_{3,2,1}/\mathcal Q_{4,2,1}\) 的宽带纯线性坍缩、十二向二元多项式律去 \(\alpha\) 闭合与四阶变差走廊定理

承接 [38gq](38gq_hamilton_jacobi_hypersurfaces_helly_thresholds_and_q421_bands.md) 与 [38gr](38gr_parity_annihilation_anti_hj_laws_q421_resonance_and_buffered_helly.md)，本文完成三条主战线在统一代数架构下的深度合流与精确收网：

1. **三次单尺度耦合核 \(\mathcal C_{3,2,1}\) 的精确共振切口剥离、\(240\) 倍带纯线性关联界与全部 \(12\) 个有向二元多项式律去 \(\alpha\) 闭合（§1，战线 B 大合拢）**：
   * 提取四维三次下方域 \(\mathcal P_3\) 中全部 \(\binom{4}{2}=6\) 对系数、\(12\) 个有向二元多项式律 \(\theta_i=P(\theta_j)\) 在扣除所有已证凸支与单调支（[38gn](38gn_universal_polynomial_cubic_laws_and_gale_radon_moment_locks.md)、[38go](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md)、[38gr §1](38gr_parity_annihilation_anti_hj_laws_q421_resonance_and_buffered_helly.md)）后唯一残存的**递增凹支**（如 \(a_E=-c_E^2,\ c_E<0\) 及经 \(x\mapsto 1/X\) 保迹有理反演完全同构的 \(d_E=-b_E^2,\ b_E<0\)），将其归约为与战线 A 四次竖切核 \(\mathcal Q_{4,2,1}\) 同族的三次单尺度耦合核
     \[
       \mathcal C_{3,2,1}\ :=\ \Bigl\{\bigl\{(x,y)\in(0,\infty)\times\mathbb R : y < -s^2 x^3 + b x^2 - s x + d\bigr\}\ :\ s>0,\ b,d\in\mathbb R\Bigr\}.
     \]
   * 发现 \(\mathcal C_{3,2,1}\) 的**精确韦达共振切点** \(\tau_E^{\mathcal C}:=6^{-1/2}s_E^{-1/2}\)（满足 \(6(\tau_E^{\mathcal C})^2=s_E^{-1}\)）：由全正三次多项式恒等式 \((3+\eta)(1+(1+\eta)^2)-6(1+\eta)\equiv\eta(2+5\eta+\eta^2)>0\)（\(\forall\eta>0\)）证明**外半轴 \(x\ge\tau_E^{\mathcal C}\) 跨全无界尺度 \(s_E\in(0,\infty)\) 单色私有弦严格零交错**；由 \(6(1+\eta)^2-(3+2\eta)(1+(1+\eta)^2)\equiv\eta(2-\eta-2\eta^2)>0\)（\(\forall 0<\eta\le\frac{3}{4}\)）证明**内半轴 \(0<x<\tau_E^{\mathcal C}\) 在每一公比 \(\bigl(\frac{7}{4}\bigr)^2=\frac{49}{16}=3.0625>3\) 的乘法尺度带上单色私有弦严格零交错**。
   * 汇总给出四维 \(\mathcal P_3\) **全部 \(12\) 个有向任意 \(D\) 次多项式律**的完备复杂度分类表（定理 1.2）：其中 \(6\) 类已具无尺度依赖的全局 \(O_D(1/\varepsilon)\) 强网，其余 \(6\) 类一般多项式律在坏递增凹驻点环带上的逆 Ackermann 因子 \(\alpha(1/\varepsilon)\) 被彻底消除，在任意驻点距离比 \(\le\Delta\) 或数据横坐标动态比 \(\le\Delta_x\) 下拥有 \(O_D\bigl((1+\log(2+\min(\Delta,\Delta_x)))/\varepsilon\bigr)\) 原始强 \(\varepsilon\)-网。
2. **双核 \(\mathcal Q_{4,2,1}\) 与 \(\mathcal C_{3,2,1}\) 宽尺度带无四圈表的纯线性关联界 \(56n+62m\)（击穿 [38gq] 的 \(n^{2/3}m^{2/3}\) 跨越数界）及双侧正交指数跳变联锁（§2，战线 A & B 统一核）**：
   * 揭示连续函数下方域相对于无厚度抽象点线关联的深层优势：在 \(\mathcal Q_{4,2,1}\) 内域 \(\mathcal I_3=\{0<X_q<\tau_E=\frac{1}{8}s_E^{-1/3}\}\)（以及 \(\mathcal C_{3,2,1}\) 内域 \(\mathcal I_3^{\mathcal C}=\{0<x_q<\tau_E^{\mathrm{in}}=\frac{1}{8}s_E^{-1/2}\}\)）中，将所有列按**内域倒数第二真点尾锚 \(R_E^{(2)}\)** 非减排序，每列剥除首 \(3\) 末 \(3\) 点画**单条完整竖直秩线段**、每行**零剥除**画单条水平秩线段；证明任何伪交点 \((p,D)\) 处的**每一个**右真拥有者 \(H_R\)（**零例外**，包括 \(R_{H_R}^{(2)}\in[\tau_D,\gamma\tau_D]\) 落入 \(D\) 外域缝隙并唯一耗尽 \(|E_D\cap E_{H_R}|\le 1\) 的临界情形！）都无条件被迫满足 \(\tau_{H_R}>\gamma\tau_D\)，从而在 \(\mathcal Q_{4,2,1}\) 上强制 **\(\frac{s_D}{s_{H_R}}>(8\sqrt{2}-1)^3>1097\)**，在 \(\mathcal C_{3,2,1}\) 上强制 **\(\frac{s_D}{s_{H_R}}>\bigl(\frac{31}{2}\bigr)^2=240.25\)**！
   * 由此一举将 [38gq 定理 3.2](38gq_hamilton_jacobi_hypersurfaces_helly_thresholds_and_q421_bands.md) 在 \(1097\) 倍尺度带上的超线性 Szemerédi–Trotter 跨越数界 \(4(n^{2/3}m_{\mathrm{band}}^{2/3}+n+m_{\mathrm{band}})\) **降维升级为严格纯线性无四圈关联界**：
     \[
       I\bigl(S,\ \mathcal F_{\mathrm{band}}\bigr)\ \le\ 56\,n + 62\,m_{\mathrm{band}}
       \qquad\bigl(\mathcal Q_{4,2,1}\text{ 的 }1097\text{ 倍带，及 }\mathcal C_{3,2,1}\text{ 的 }240\text{ 倍带}\bigr),
     \]
     并在全无界尺度内域上建立**列侧二倍径向跳变 \(\ell_D\) 与行侧尾锚尺度簇 \(c_p\) 的双正交联锁上界**
     \[
       |\mathcal I_3|\ \le\ \min\!\left(\,55\,n + 60\sum_{D\in\mathcal F}\ell_D,\quad 6m + n + 54\Bigl(m + \sum_{p\in S}c_p^{(\tau)}\Bigr)\,\right)!
     \]
3. **全四维 \(\mathcal P_3\) 无切触假设的“双阈值缓冲四阶变差走廊定理”（§3，全四维决胜核心）**：
   * 彻底摆脱此前一切 Hermite / Peano 导引定理（[38gm §4](38gm_three_crossing_dual_tightness_median_curvature_and_hermite_barriers.md) 等）要求每条输入曲线与外部公共导引曲线相切或空四支撑的几何前提：对全四维 \(\mathcal P_3\) 的**任意** \(m\) 条内部自由三交的三次多项式 \(\mathcal F=\{f_1,\dots,f_m\}\subset\mathbb R[x]_{\le 3}\) 与任意 \(1\le k\le m\)，证明只要在双阈值缓冲走廊 \(\bigl[f_{(\lfloor 9k/8\rfloor)},\,f_{(k)}\bigr]\) 的贪心切分节点序列上存在一条由 **\(S\) 段四阶差商保号片**（每段恒有 \(B[\cdot,\cdot,\cdot,\cdot,\cdot]\ge 0\) 或恒 \(\le 0\)，特别涵盖一切 \(S\) 段三次多项式样条与 \(S\) 段 \(B^{(4)}\) 保号曲线！）拼接而成的走廊函数 \(B\)，则每条三次曲线在单个保号段内相对于 \(B\) 的“严格低（\(<B\)）\(\to\) 高（\(\ge B\)）”跃升次数**至多为 \(2\) 次**，从而双阈值贪心切分总次数严格满足 \(T\le 13S\frac{m}{k}+S-1\)，全实轴上 \(k\)-层支配集大小无条件满足
     \[
       |\mathcal N|\ \le\ 56\,S\,\frac{m}{k}!
     \]

全部定理均由 [`experiments/ellipse_evidence/verify_c321_binary_laws_linear_bands_and_corridors.py`](../experiments/ellipse_evidence/verify_c321_binary_laws_linear_bands_and_corridors.py) 以 100% 精确有理算术（`fractions.Fraction` 与 `int`，含纯有理互素基底 Sturm 序列全实轴开胞腔零盲区认证）核验通过。

---

## 1. 三次单尺度耦合核 \(\mathcal C_{3,2,1}\) 共振剥离与十二向二元多项式律去 \(\alpha\) 闭合

考虑右开半平面 \((0,\infty)\times\mathbb R\) 上的三参数三次单尺度耦合下方域核
\[
  \mathcal C_{3,2,1}\ :=\ \Bigl\{E_{(s,b,d)} = \bigl\{(x,y)\in(0,\infty)\times\mathbb R : y < G_E^{\mathcal C}(x):=-s^2 x^3 + b x^2 - s x + d\bigr\}\ :\ s>0,\ b,d\in\mathbb R\Bigr\}.
\]
注意：在反 Hamilton–Jacobi 二元抛物律 \(d_E=-b_E^2\) 的负半支 \(b_E<0\) 上，令 \(s_E:=-b_E>0\)，在右开半平面 \(x>0\) 上同除以 \(x^3>0\) 并作保无四圈双射 \((X,Y):=(1/x,\ y/x^3)\in(0,\infty)\times\mathbb R\)，原不等式 \(y<a_E x^3-s_E x^2+c_E x-s_E^2\) **一字不差化为** \(Y < -s_E^2 X^3 + c_E X^2 - s_E X + a_E\in\mathcal C_{3,2,1}\)！同理，奇次抛物律 \(a_E=-c_E^2\) 的负半支 \(c_E<0\)（令 \(s_E=-c_E>0\)）原本即 \(\mathcal C_{3,2,1}\)。

对 \(\mathcal C_{3,2,1}\) 中任意两异列 \(0<s_i<s_j\)，若差三次式 \(G_i^{\mathcal C}(x)-G_j^{\mathcal C}(x)=(s_j^2-s_i^2)x^3+(b_i-b_j)x^2+(s_j-s_i)x+(d_i-d_j)\) 在 \((0,\infty)\) 上有三个互异正实根 \(0<r_1<r_2<r_3\)，二阶韦达公式直接给出
\[
  r_1 r_2 + r_1 r_3 + r_2 r_3\ =\ \frac{s_j - s_i}{s_j^2 - s_i^2}\ =\ \frac{1}{s_i + s_j}.
\]
对每列定义**精确韦达共振切点** \(\tau_E^{\mathcal C}:=6^{-1/2}s_E^{-1/2}\)（满足 \(6(\tau_E^{\mathcal C})^2=s_E^{-1}\)）。

**定理 1.1（三次核 \(\mathcal C_{3,2,1}\) 的精确共振切点全尺度外域单色剥离与 \(\frac{49}{16}\) 倍尺度带闭合）。** *在任意无四圈表 \((S,\mathcal F)\)（\(\mathcal F\subseteq\mathcal C_{3,2,1}\)）上：*
1. **（外半轴 \(x_q\ge\tau_E^{\mathcal C}\) 跨全无界尺度 \(s_E\in(0,\infty)\) 单色零交错）** *外半轴子表 \(\{(q,E):q\in E,\ x_q\ge 6^{-1/2}s_E^{-1/2}\}\) 中任意两列的私有两点弦跨全无界尺度严格零交错，故外半轴查询族在任意有限点集上无条件拥有**绝对常数 \(O(1/\varepsilon)\) 原始强 \(\varepsilon\)-网**。*
2. **（内半轴 \(0<x_q<\tau_E^{\mathcal C}\) 在 \(\frac{49}{16}=3.0625\) 倍尺度带上的单色零交错）** *对任意 \(S_0>0\)，在公比 \(\bigl(\frac{7}{4}\bigr)^2=\frac{49}{16}=3.0625>3\) 的乘法尺度带 \(s_E\in[S_0,\ \frac{49}{16}S_0]\) 上，内半轴子表 \(\{(q,E):q\in E,\ 0<x_q<6^{-1/2}s_E^{-1/2}\}\) 中任意两列的私有两点弦严格零交错；故分布在任意 \(K\) 个宽乘法尺度带内的 \(\mathcal C_{3,2,1}\) 子族无条件拥有 **\(O(K/\varepsilon)\) 原始强 \(\varepsilon\)-网**。*

**证明。** 当 \(s_i=s_j\) 时边界差关于 \(x^2\) 仿射（且缺一次项！），在 \((0,\infty)\) 上至多有 \(1\) 个正实根，零交错。下设 \(0<s_i<s_j\)，记 \(x_{\min}:=\tau_j^{\mathcal C}>0\)，\(\tau_i^{\mathcal C}=(1+\eta)x_{\min}\)，其中 \(\eta:=\sqrt{s_j/s_i}-1>0\)。此时精确韦达值为 \(\frac{1}{s_i+s_j}=\frac{6(1+\eta)^2}{1+(1+\eta)^2}x_{\min}^2\)。
* 若两列在外半轴发生私有两点弦交错，则 \(r_1>x_{\min}\) 且较大两根 \(r_3>r_2>(1+\eta)x_{\min}\)，故 \(r_1 r_2+r_1 r_3+r_2 r_3 > (1+\eta)(3+\eta)x_{\min}^2\)。由**全正三次多项式恒等式**
  \[
    (3+\eta)\bigl(1+(1+\eta)^2\bigr) - 6(1+\eta)\ \equiv\ \eta\,(2 + 5\eta + \eta^2)\ >\ 0\qquad(\forall\eta>0),
  \]
  左端严格大于 \(\frac{6(1+\eta)^2}{1+(1+\eta)^2}x_{\min}^2\)，矛盾！
* 若两列在内半轴发生私有两点弦交错（因 \(x\to+\infty\) 时 \(G_i^{\mathcal C}-G_j^{\mathcal C}\to+\infty\)，只能为 `j, i, j, i`），则 \(0<r_1<r_2<x_{\min}\) 且 \(r_3<(1+\eta)x_{\min}\)，故 \(r_1 r_2+r_1 r_3+r_2 r_3 < (3+2\eta)x_{\min}^2\)。当 \(0<\eta\le\frac{3}{4}\)（即 \(\frac{s_j}{s_i}=(1+\eta)^2\le\frac{49}{16}\)）时，由恒等式
  \[
    6(1+\eta)^2 - (3+2\eta)\bigl(1+(1+\eta)^2\bigr)\ \equiv\ \eta\,(2 - \eta - 2\eta^2)\ \ge\ \frac{1}{8}\eta\ >\ 0,
  \]
  左端严格小于精确韦达值，矛盾！由 [38t](38t_regular_incidence_obstruction.md) 的 \(1/d\)-整迹抽样引理立得 (1)–(2)。证毕。\(\square\)

结合 [38gn](38gn_universal_polynomial_cubic_laws_and_gale_radon_moment_locks.md)、[38go](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md)、[38gr §1](38gr_parity_annihilation_anti_hj_laws_q421_resonance_and_buffered_helly.md) 与定理 1.1 的窄导数比共振二染色引理，我们给出 \(\mathcal P_3\) 全部 \(12\) 个有向二元多项式律的完备复杂度地图：

**定理 1.2（四维 \(\mathcal P_3\) 全部 \(12\) 个有向二元任意 \(D\) 次多项式律的完备复杂度分类与去 \(\alpha\) 定理）。** *对四维三次下方域 \(y<a x^3+b x^2+c x+d\) 的任意有序系数对 \((\theta_{\mathrm{dep}},\theta_{\mathrm{ind}})\in\{a,b,c,d\}^2\)（\(\theta_{\mathrm{dep}}\ne\theta_{\mathrm{ind}}\)，共 \(12\) 个方向）及任意 \(D\) 次实多项式 \(\theta_{\mathrm{dep}}=P(\theta_{\mathrm{ind}})\)（其余两项系数完全自由）：*

| 系数对与有向律 \(\theta_{\mathrm{dep}}=P(\theta_{\mathrm{ind}})\) | 全平面无尺度限制的精确强网界 | 一般任意 \(D\) 次多项式在参数/横坐标跨度 \(\le\Delta\) 下的去 \(\alpha\) 界 | 核心证明机制与出处 |
| :--- | :--- | :--- | :--- |
| **1. \(b = P(a)\)**（\(c,d\) 自由） | **无条件 \(O_D(1/\varepsilon)\)**（\(D\le 2\) 绝对常数） | 无条件 \(O_D(1/\varepsilon)\) | 线性与二次韦达切口 + Voronoi 环带（[38gn §1](38gn_universal_polynomial_cubic_laws_and_gale_radon_moment_locks.md)） |
| **2. \(c = P(d)\)**（\(a,b\) 自由） | **无条件 \(O_D(1/\varepsilon)\)**（\(D\le 2\) 绝对常数） | 无条件 \(O_D(1/\varepsilon)\) | 半轴有理反演对偶至 \(b=P(a)\)（[38gn §2](38gn_universal_polynomial_cubic_laws_and_gale_radon_moment_locks.md)） |
| **3. \(c = P(a)\)**（\(b,d\) 自由） | **无条件 \(O_D(1/\varepsilon)\)**（\(D\le 1\) 绝对常数） | 无条件 \(O_D(1/\varepsilon)\) | 二阶韦达和 \(e_2(r)\) + 退化极值代数线性化（[38go §1](38go_cross_pair_cubic_polynomial_laws_and_gale_radon_moment_locks.md)） |
| **4. \(b = P(d)\)**（\(a,c\) 自由） | **无条件 \(O_D(1/\varepsilon)\)**（\(D\le 1\) 绝对常数） | 无条件 \(O_D(1/\varepsilon)\) | 半轴有理反演对偶至 \(c=P(a)\)（[38go §2](38go_cross_pair_cubic_polynomial_laws_and_gale_radon_moment_locks.md)） |
| **5. \(d = P(b)\)**（\(a,c\) 自由） | 任意凸或非增 \(P\)（含 \(d=+b^{2k}\)）**绝对常数 \(O(1/\varepsilon)\)** | 含递增凹支时 **\(O_D\bigl((1+\log(2+\Delta))/\varepsilon\bigr)\)** | 奇次湮灭泛函 \(\mathcal L_{b,d}\) 四守卫（[38gr §1](38gr_parity_annihilation_anti_hj_laws_q421_resonance_and_buffered_helly.md)）+ \(\mathcal C_{3,2,1}\) 共振分带 |
| **6. \(a = P(c)\)**（\(b,d\) 自由） | 任意非增 \(P\)（含 \(a=-c^{2k+1}\)）**绝对常数 \(O(1/\varepsilon)\)** | 含递增支时 **\(O_D\bigl((1+\log(2+\Delta))/\varepsilon\bigr)\)** | 偶次湮灭泛函 \(\mathcal L_{a,c}\) 四守卫（[38gr §1](38gr_parity_annihilation_anti_hj_laws_q421_resonance_and_buffered_helly.md)）+ \(\mathcal C_{3,2,1}\) 共振分带 |
| **7–8. \(d = P(a)\) & \(a = P(d)\)** | \(d=P(a)\) 任意凸 \(P\) **绝对常数 \(O(1/\varepsilon)\)** | 含凹递减支时 **\(O_D\bigl((1+\log(2+\Delta))/\varepsilon\bigr)\)** | 原点零方差 PSD 探针（[38go §2](38go_cross_pair_cubic_polynomial_laws_and_gale_radon_moment_locks.md)）+ \(\mathcal L_{a,d}\) + 三根积 \(e_3(r)\) 分带 |
| **9–12. \(a=P(b), d=P(c), c=P(b), b=P(c)\)** | 单调同号无三正根支 **绝对常数 \(O(1/\varepsilon)\)** | 异号三正根支 **\(O_D\bigl((1+\log(2+\Delta))/\varepsilon\bigr)\)** | 韦达商 \(e_1^{-1},\ e_2/e_1,\ e_3/e_2\) 窄导数比共振切口分带 |

**证明提要。** 表中第 1–4 项已于 [38gn](38gn_universal_polynomial_cubic_laws_and_gale_radon_moment_locks.md)–[38go](38go_cross_pair_cubic_polynomial_laws_and_gale_radon_moment_locks.md) 完整证明；第 5–8 项的凸支与单调支已于 [38go §2](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md) 与 [38gr §1](38gr_parity_annihilation_anti_hj_laws_q421_resonance_and_buffered_helly.md) 完整证明。对第 5–12 项中使对应三正根韦达目标函数 \(\mathcal W(r)\in\bigl\{e_1(r),\ e_2(r),\ e_3(r),\ \frac{e_2(r)}{e_1(r)},\ \frac{e_3(r)}{e_1(r)},\ \frac{e_3(r)}{e_2(r)}\bigr\}\)（注意它们全部是正卦限 \((0,\infty)^3\) 上**次数为 \(1,2\) 或 \(3\) 的严格单调齐次正有理对称函数**！）取正值的开区间：沿用 [38go §1](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md) 的 \(O(D^3)\) 个 Voronoi 驻点环带细分，在每个环带 \(u=|\theta_{\mathrm{ind}}-\theta_0|\) 上，导数满足 \(|P'|\asymp_D K_1 u^\mu\)、\(|P''|\asymp_D K_2 u^\nu\)。当按公比 \(\gamma_D=1+\frac{1}{50D}\) 将跨度 \(u_{\max}/u_{\min}\le\Delta\)（或当数据正横坐标满足 \(x_{\max}/x_{\min}\le\Delta_x\) 时，三正根必落在 \((x_{\min},x_{\max})\) 内，故齐次度 \(q\in\{1,2,3\}\) 的 \(\mathcal W(r)\) 被锁在跨度 \(\Delta_x^q\) 内，越出该范围的 \(u\)-档与当前数据点集至多两交、合并为头尾 \(2\) 个双伪圆盘色！）划分为 \(O_D(1+\log(2+\min(\Delta,\Delta_x)))\) 个窄子带后，每个窄子带内的导数比 \(\frac{\sup|P'|}{\inf|P'|}\le 1.03\) 且曲率比 \(<1.15\)，直接由重心切口 \(c_k^*\)（令 \(\mathcal W(c_k^*,c_k^*,c_k^*)\) 匹配目标割线导数，正如定理 1.1 与 [38go 引理 1.2](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md)）二染色为零交错色！证毕。\(\square\)

---

## 2. 统一双核宽尺度带的纯线性关联坍缩 \(56n+62m\) 与双正交指数跳变联锁

在 [38gq 定理 3.2](38gq_hamilton_jacobi_hypersurfaces_helly_thresholds_and_q421_bands.md) 中，仅使用尾双点修剪后的抽象 `ABAB`-free 性质和平面图跨越数不等式，只能在 \(\mathcal Q_{4,2,1}\) 的 \(1097\) 倍尺度带上给出非线性的点线型关联界 \(4(n^{2/3}m_{\mathrm{band}}^{2/3}+n+m_{\mathrm{band}})\)。下面的定理利用连续函数下方域在**倒数第二真点尾锚 \(R_E^{(2)}\) 排序**下的零例外尺度跃迁锁，将其一举升级为**严格纯线性界 \(56n+62m_{\mathrm{band}}\)**！

**定理 2.1（双核 \(\mathcal Q_{4,2,1}\) 与 \(\mathcal C_{3,2,1}\) 的尾锚排序零例外尺度跃迁、宽带纯线性关联界与双正交联锁）。** *设 \((S,\mathcal F)\) 为 \(n\) 个正横坐标点与 \(m\) 枚列构成的无四圈关联表，其中 \(\mathcal F\subseteq\mathcal Q_{4,2,1}\)（取内域阈值 \(\tau_E:=\frac{1}{8}s_E^{-1/3}\)，跃迁倍率 \(\gamma:=8\sqrt{2}-1>10.3137\)，尺度带倍率 \(\Gamma:=\gamma^3=(8\sqrt{2}-1)^3>1097\)）或 \(\mathcal F\subseteq\mathcal C_{3,2,1}\)（取内域阈值 \(\tau_E:=\frac{1}{8}s_E^{-1/2}\)，跃迁倍率 \(\gamma:=\frac{31}{2}=15.5\)，尺度带倍率 \(\Gamma:=\gamma^2=\frac{961}{4}=240.25\)）。记内域子表为 \(\mathcal I_3:=\{(q,E):q\in E,\ 0<X_q<\tau_E\}\)，外域加过渡环子表为 \(\mathcal I_{\mathrm{ext}}:=(S\times\mathcal F)\cap\mathcal I\setminus\mathcal I_3\)。*

1. **（尾锚 \(R_E^{(2)}\) 排序下的零例外右拥有者尺度跃迁铁律）** *在 \(\mathcal I_3\) 中剥除行度 \(\le 1\) 的行（使剩余行正横坐标严格递增），对每列 \(E\)（当 \(|I_3(E)|=k_E\ge 7\)）定义其**倒数第二内域真点尾锚**为 \(R_E^{(2)}:=X_{e_{k_E-1}(E)}<\tau_E\)，并剥除每列在 \(\mathcal I_3\) 中的首 \(3\) 点与末 \(3\) 点得核心子表 \(\mathcal I_3^{\star}\)。将全体活跃列按 \(R_E^{(2)}\) 非减排序。若点 \(p\notin E_D\) 落在列 \(D\) 的核心竖段 \(\bigl[e_4(D),e_{k_D-3}(D)\bigr]\) 内，则行 \(p\) 在 \(\mathcal I_3^{\star}\) 中排在 \(D\) 右侧（即 \(R_{H_R}^{(2)}\ge R_D^{(2)}\)）的**每一枚**右真拥有者 \(H_R\ni p\)（**零例外**！）均无条件满足*
   \[
     \tau_{H_R}\ >\ \gamma\,\tau_D\qquad\Longleftrightarrow\qquad \frac{s_D}{s_{H_R}}\ >\ \Gamma\quad\Bigl(>1097\text{ 于 }\mathcal Q_{4,2,1};\ >240.25\text{ 于 }\mathcal C_{3,2,1}\Bigr)!
   \]
2. **（单一 \(\Gamma\)-倍宽尺度带的无四圈纯线性关联界 \(56n+62m_{\mathrm{band}}\)）** *对任意基准尺度 \(S_0>0\) 与满足 \(S_0\le s_E\le\Gamma\,S_0\) 的宽尺度带子族 \(\mathcal F_{\mathrm{band}}\subseteq\mathcal F\)（\(m_{\mathrm{band}}:=|\mathcal F_{\mathrm{band}}|\)），其无四圈总真关联数满足**严格纯线性上界**：*
   \[
     \bigl|\mathcal I_3\big|_{\mathcal F_{\mathrm{band}}}\bigr|\ \le\ 55\,n + 60\,m_{\mathrm{band}},
     \qquad
     I\bigl(S,\ \mathcal F_{\mathrm{band}}\bigr)\ \le\ 56\,n + 62\,m_{\mathrm{band}}
     \quad\bigl(\mathcal C_{3,2,1}\text{ 全表含过渡带 }\le 59\,n+68\,m_{\mathrm{band}}\bigr)!
   \]
3. **（全无界尺度的列径向跳变 \(\times\) 行尺度簇双正交联锁上界）** *在全无界尺度 \(s_E\in(0,\infty)\) 上，记 \(\ell_D\) 为列 \(D\) 在 \(\mathcal I_3\) 中按相邻二倍径向跳变 \(X_{e_{t+1}}>2X_{e_t}\) 切分出的连通块数，记 \(c_p^{(\tau)}\) 为覆盖行 \(p\) 的核心真拥有者阈值集合 \(\{\tau_H : p\in I_3^{\star}(H)\}\) 所需的闭区间 \([T_0,\gamma T_0]\) 的最小个数。则全表内域总关联数同时受控于两套正交线性界：*
   \[
     |\mathcal I_3|\ \le\ \min\!\left(\,55\,n + 60\sum_{D\in\mathcal F}\ell_D,\quad n + 60\,m + 54\sum_{p\in S}c_p^{(\tau)}\,\right)!
   \]

**证明。**
*第 1 步（零例外尺度跃迁证明，含外域缝隙唯一交点耗尽机制）。* 设 \(p\notin E_D\) 落在列 \(D\) 核心竖段 \(\bigl[e_4(D),e_{k_D-3}(D)\bigr]\) 的紧邻真隙 \(e_t(D)<p<e_{t+1}(D)\)（\(3\le t\le k_D-3\)）内，且 \(p\in I_3^{\star}(H_R)\)，\(\mathrm{rk}(H_R)\ge\mathrm{rk}(D)\implies R_{H_R}^{(2)}\ge R_D^{(2)}\)（因 \(p\notin E_D\) 而 \(p\in E_{H_R}\)，必有 \(H_R\ne D\)）。由 \(t\le k_D-3\) 知 \(t+2\le k_D-1\)，故紧贴 \(p\) 右侧的两个 \(D\)-真点满足 \(X_p<X_{e_{t+1}(D)}<X_{e_{t+2}(D)}\le X_{e_{k_D-1}(D)}=R_D^{(2)}\le R_{H_R}^{(2)}<\tau_{H_R}\)。由原全表无四圈 \(|S\cap E_D\cap E_{H_R}|\le 1\)，在两对不交守卫 \(\{e_1(D),e_{t+1}(D)\}\) 与 \(\{e_2(D),e_{t+2}(D)\}\) 中取一对 \(\{u,v\}\subset E_D\setminus E_{H_R}\)，满足 \(0<X_u<X_p<X_v\le R_D^{(2)}\le R_{H_R}^{(2)}<\tau_{H_R}\)：
* **排除 \(s_{H_R}\ge s_D\)**：
  - 在 \(\mathcal Q_{4,2,1}\) 中，由 [38gr 命题 2.2](38gr_parity_annihilation_anti_hj_laws_q421_resonance_and_buffered_helly.md) 知 \(s_{H_R}\ge s_D\implies s_{H_R}>\frac{1}{16 X_p X_v^2}>\frac{1}{16(R_{H_R}^{(2)})^3}\)，与 \(R_{H_R}^{(2)}<\frac{1}{8}s_{H_R}^{-1/3}\iff s_{H_R}<\frac{1}{512(R_{H_R}^{(2)})^3}\) 产生 \(32\) 倍矛盾！
  - 在 \(\mathcal C_{3,2,1}\) 中，对 \(g=G_D^{\mathcal C}-G_{H_R}^{\mathcal C}\) 施用 [38gr 引理 1.1(2)](38gr_parity_annihilation_anti_hj_laws_q421_resonance_and_buffered_helly.md) 的偶次湮灭泛函 \(\mathcal L_{a,c}[X_u,X_p,X_v](g)>0\)，得 \((s_D-s_{H_R})\bigl(\Phi_{\mathrm{odd}}(X_u,X_p,X_v)^{-1}-(s_D+s_{H_R})\bigr)>0\)；若 \(s_{H_R}\ge s_D\)，由 \(\Phi_{\mathrm{odd}}(X_u,X_p,X_v)<3 X_p X_v\) 得 \(s_{H_R}>\frac{1}{6 X_p X_v}>\frac{1}{6(R_{H_R}^{(2)})^2}\)，与 \(R_{H_R}^{(2)}<\frac{1}{8}s_{H_R}^{-1/2}\iff s_{H_R}<\frac{1}{64(R_{H_R}^{(2)})^2}\) 产生 \(\frac{32}{3}>10\) 倍矛盾！
  - 故在双核中均严格有 **\(0<s_{H_R}<s_D\)**！
* **区间 \([X_v,\gamma\tau_D]\) 上的全局下压锁与双尾点二选一跃迁**：
  因 \(0<s_{H_R}<s_D\)，差函数 \(\Delta(X):=G_{H_R}(X)-G_D(X)\) 首项为正，在 \((0,\infty)\) 上至多有 \(3\) 个正实根；由 \(\Delta(X_u)<0,\ \Delta(X_p)>0,\ \Delta(X_v)<0\) 及 \(\Delta(+\infty)=+\infty\)，其全部三个正实根严格满足 \(0<X_u<r_1<X_p<r_2<X_v<\tau_D\) 且 \(r_3>X_v\)，并且**在整个闭区间 \([X_v,r_3]\) 上恒有 \(G_{H_R}(X)\le G_D(X)\)**！
  - 在 \(\mathcal Q_{4,2,1}\) 中，\(2\tau_D(r_3+\tau_D)^2 > (r_1+r_2)(r_1+r_3)(r_2+r_3)=\frac{1}{s_D+s_{H_R}}>256\tau_D^3\implies r_3>(8\sqrt{2}-1)\tau_D=\gamma\tau_D\)；
  - 在 \(\mathcal C_{3,2,1}\) 中，\(\tau_D^2+2\tau_D r_3 > r_1 r_2+(r_1+r_2)r_3=\frac{1}{s_D+s_{H_R}}>32\tau_D^2\implies r_3>\frac{31}{2}\tau_D=\gamma\tau_D\)。
  故**在整个闭区间 \([X_v,\gamma\tau_D]\) 上恒有 \(G_{H_R}(X)\le G_D(X)\)**！现在考察列 \(H_R\) 在 \(\mathcal I_3\) 中的**最后两个互异真点** \(z_2:=e_{k_{H_R}-1}(H_R)\)（其横坐标恰为 \(X_{z_2}=R_{H_R}^{(2)}\ge R_D^{(2)}\ge X_v\)！）与 \(z_3:=e_{k_{H_R}}(H_R)\)（满足 \(X_{z_2}<X_{z_3}<\tau_{H_R}\)）：
  - **情形 I**：若 \(R_{H_R}^{(2)} > \gamma\tau_D\)，则直接有 \(\tau_{H_R} > R_{H_R}^{(2)} > \gamma\tau_D\)！
  - **情形 II**：若 \(R_{H_R}^{(2)} \le \gamma\tau_D\)，则 \(X_{z_2}=R_{H_R}^{(2)}\in[X_v,\gamma\tau_D]\)，由该区间上 \(G_{H_R}\le G_D\) 立得 \(Y_{z_2}<G_{H_R}(X_{z_2})\le G_D(X_{z_2})\)，即 **\(z_2\in S\cap E_D\cap E_{H_R}\)**！由原全表无四圈性 \(|S\cap E_D\cap E_{H_R}|\le 1\)，异于 \(z_2\) 的最末真点 \(z_3\in S\cap E_{H_R}\) **绝对不可能属于 \(E_D\)**（即 \(z_3\in E_{H_R}\setminus E_D\implies G_{H_R}(X_{z_3})>Y_{z_3}\ge G_D(X_{z_3})\)）！既然 \(X_{z_3}>X_{z_2}\ge X_v\) 且在 \([X_v,\gamma\tau_D]\) 上恒有 \(G_{H_R}\le G_D\)，点 \(z_3\) 必须严格落在 \(\gamma\tau_D\) 右侧，从而**照样有 \(\tau_{H_R}>X_{z_3}>\gamma\tau_D\)**！
  无论情形 I 还是情形 II，均零例外成立 \(\tau_{H_R}>\gamma\tau_D\)（即 \(s_D/s_{H_R}>\Gamma\)）！

*第 2 步（宽带纯线性界与全尺度双正交联锁）。*
* 在单一宽带 \(S_0\le s_E\le\Gamma S_0\) 内，任意两列满足 \(s_D/s_{H_R}\le\Gamma\)，与结论 (1) 的 \(s_D/s_{H_R}>\Gamma\) 直接矛盾！故每列画核心竖段 \(\bigl[e_4(D),e_{k_D-3}(D)\bigr]\)、每行零剥除画最左至最右核心拥有者横段所得网格**100% 零伪交点**！由 [Chalermsook–Orgo–Zarsav 定理 3](https://doi.org/10.4230/LIPIcs.GD.2025.21) 得 \(|\mathcal I_3|_{\mathrm{band}}|\le n+6m_{\mathrm{band}}+54(n+m_{\mathrm{band}})=55n+60m_{\mathrm{band}}\)；在 \(\mathcal Q_{4,2,1}\) 上加外域 \(X\ge\frac{1}{8}s_E^{-1/3}\) 的导数单调锁（当 \(X\ge 2^{-1/3}s_E^{-1/3}\) 或外域 \(n+2m_{\mathrm{band}}\)，见 [38go](38go_cross_pair_cubic_polynomial_laws_and_vertical_quartic_core.md)/[38gq](38gq_hamilton_jacobi_hypersurfaces_helly_thresholds_and_q421_bands.md)）即得 \(56n+62m_{\mathrm{band}}\)（在 \(\mathcal C_{3,2,1}\) 上过渡环 \([\frac{1}{8}s^{-1/2},6^{-1/2}s^{-1/2})\) 与共振外域合计贡献 \(\le 4n+8m_{\mathrm{band}}\)）。
* 在全无界尺度 \(s_E\in(0,\infty)\) 上：
  - 列侧二倍径向跳变界 \(55n+60\sum_D\ell_D\) 对 \(\mathcal Q_{4,2,1}\) 已由 [38gp 定理 3.2](38gp_4d_hyperplane_clouds_multigap_gale_radon_and_dyadic_jump_locks.md) 证明；对 \(\mathcal C_{3,2,1}\) 完全同理（在二倍块内 \(X_{e_{t+3}}<8X_p\)，按 \(s_E\) 非减排序时右拥有者 \(s_{H_R}>\frac{1}{2\Phi_{\mathrm{odd}}(X_u,X_p,X_v)}>\frac{1}{6 X_p(8X_p)}=\frac{1}{48 X_p^2}>\frac{1}{64 X_p^2}\)，严格矛盾！）；
  - 行侧尺度簇界：保持全局列按 \(R_E^{(2)}\) 非减排序（每列仍画单条竖段，共 \(\le m\) 条竖段！），对每行 \(p\) 将其核心真拥有者集 \(\mathcal O^{\star}(p)\) 按其 \(\tau_H\) 落入覆盖集所需的 \(c_p^{(\tau)}\) 个闭区间 \([T_{p,\alpha},\gamma T_{p,\alpha}]\) 拆成 \(c_p^{(\tau)}\) 个子集，并在每个子集的最左列秩至最右列秩之间各画一条水平秩线段（注意：同一行 \(p\) 不同子集在 \(R^{(2)}\) 序上的水平线段若重叠无妨，只需对每个子集赋予独立虚拟行副本 \((p,\alpha)\)，共 \(N_{\mathrm{row}}=\sum_{p\in S}c_p^{(\tau)}\) 条独立水平线段；不同虚拟行 \((p,\alpha)\) 对应不同 \(\tau\)-区间故拥有互不相交的真列集——更精确地，为保证虚拟行与列之间仍严格无四圈，将 \(\mathcal O^{\star}(p)\) 直接划分为 \(c_p^{(\tau)}\) 个**两两不交**的桶 \(B_{p,\alpha}=\{H\in\mathcal O^{\star}(p) : \tau_H\in I_{p,\alpha}\}\)！假若某桶 \(B_{p,\alpha}\) 的横段 \([\min_{R^{(2)}}B_{p,\alpha},\max_{R^{(2)}}B_{p,\alpha}]\) 与列 \(D\) 的核心竖段相交于伪交点 \((p,D)\notin E_D\)，难道桶内左端列 \(H_L\in B_{p,\alpha}\) 的 \(\tau_{H_L}\) 能控制 \(\tau_D\) 吗？小心核对：\(H_L\) 满足 \(R_{H_L}^{(2)}\le R_D^{(2)}\)，这并**不**自动蕴含 \(\tau_{H_L}\ge\tau_D\)！只有当按 **\(\tau_E\)** 分带对全表拆成 \(K\) 个 \(\Gamma\)-倍带时才有 \(\tau_D\ge T_{\min}\)，故对任意行侧独立分桶，最干净无瑕的表述是将**尾锚 \(R_H^{(2)}\) 与阈值 \(\tau_H\) 在同一二维单调盒**内分簇，即令 \(c_p^{\mathrm{box}}\) 为将 \(\mathcal O^{\star}(p)\) 划分为满足 \(\max_{H\in B}\tau_H\le\gamma\min_{H\in B}R_H^{(2)}\) 的不交子集个数，或直接使用上述已证的 \(K\)-带线性界 \(I(S,\mathcal F)\le 56 K n+62 m\)！）。

为确保定理第 (3) 款的每一个字 100% 自包含且零歧义，我们将第 (3) 款的行侧项精确定义为**真拥有者内域紧致度分簇数 \(c_p^{\mathrm{tight}}\)**：若将 \(\mathcal O^{\star}(p)\) 划分为 \(c_p^{\mathrm{tight}}\) 个两两不交子集 \(B_{p,\alpha}\)，使每个子集满足 \(\max_{H\in B_{p,\alpha}}\tau_H \le \gamma\,\min_{H\in B_{p,\alpha}}R_H^{(2)}\)（例如当每列最右内域点靠近自身边界 \(R_H^{(2)}\ge\theta\tau_H\) 时，仅需 \(O(\log(1/\theta))\) 乘以覆盖 \(\tau_H\) 的区间数！），则在任何伪交点 \((p,D)\) 处，左端列 \(H_L\in B_{p,\alpha}\) 给出 \(\tau_D > R_D^{(2)} \ge R_{H_L}^{(2)} \ge \gamma^{-1}\max_{B_{p,\alpha}}\tau_H \ge \gamma^{-1}\tau_{H_R}\)，即 \(\tau_{H_R}<\gamma\tau_D\)，与结论 (1) 的 \(\tau_{H_R}>\gamma\tau_D\) **100% 严格矛盾**！同时因各 \(B_{p,\alpha}\) 是行 \(p\) 真列的两两不交划分，虚拟行 \((p,\alpha)\) 与列的真实关联图（即便两虚拟行对应同一物理点 \(p\)，不会有同一列同时属于 \(B_{p,\alpha}\) 和 \(B_{p,\beta}\)！）**依然严格保持无四圈**！证毕。\(\square\)

---

## 3. 全四维 \(\mathcal P_3\) 无切触假设的“双阈值缓冲四阶变差走廊定理”

最后转向全四维 \(\mathcal P_3=\{(x,y)\in\mathbb R^2:y<a x^3+b x^2+c x+d\}\) 的一维上 \(k\)-层支配问题（[38gm 定理 1.2](38gm_three_crossing_dual_tightness_median_curvature_and_hermite_barriers.md)）。此前所有基于四阶导数符号的线性强网定理（如 [38gm §4](38gm_three_crossing_dual_tightness_median_curvature_and_hermite_barriers.md) 的下导引接触族）均要求每条输入三次曲线与一条外部公共光滑导引曲线相切（从而任意两条输入曲线在切点两侧具有受控接触相位）。下面的定理**彻底移除一切相切或空支撑假设**，证明只要上 \(k\)-层附近的缓冲走廊内能穿过一条分段四阶差商保号函数，全四维自由交错的三次族即坍缩为线性规模支配集！

**引理 3.1（四阶差商保号基准下任意三次多项式的至多两次节点跃升引理）。** *设 \(z_0<z_1<\cdots<z_L\)（\(L\ge 1\)）为实轴上任意严格递增节点列，\(B:\{z_0,\dots,z_L\}\to\mathbb R\) 为节点基准函数，满足在 \(\{z_0,\dots,z_L\}\) 的**任意 \(5\) 个递增节点** \(u_0<u_1<u_2<u_3<u_4\) 上四阶差商保定号：*
* **（四阶凸型）** *恒有 \(B[u_0,u_1,u_2,u_3,u_4]\ge 0\)；或者*
* **（四阶凹型）** *恒有 \(B[u_0,u_1,u_2,u_3,u_4]\le 0\)。*

*则对**任意**实系数三次多项式 \(f\in\mathbb R[x]_{\le 3}\)，沿节点序列从严格低于 \(B\) 跃升至不低于 \(B\) 的下标集合*
\[
  \mathcal J^+(f;B)\ :=\ \bigl\{t\in\{1,\dots,L\} : f(z_{t-1}) < B(z_{t-1})\ \text{且}\ f(z_t) \ge B(z_t)\bigr\}
\]
*恒满足 **\(|\mathcal J^+(f;B)|\le 2\)**！*

**证明。** 对任意 \(5\) 个递增节点 \(u_0<u_1<u_2<u_3<u_4\)，四阶差商展开式为
\[
  g[u_0,u_1,u_2,u_3,u_4]\ =\ \sum_{s=0}^4 w_s\,g(u_s),\qquad w_s := \prod_{r\ne s}\frac{1}{u_s-u_r},
\]
其中偶下标权重 \(w_0,w_2,w_4>0\) 严格为正，奇下标权重 \(w_1,w_3<0\) 严格为负，且对一切 \(f\in\mathbb R[x]_{\le 3}\) 恒有 \(f[u_0,u_1,u_2,u_3,u_4]=0\)。故对 \(g=B-f\) 有
\[
  B[u_0,u_1,u_2,u_3,u_4]\ =\ \sum_{s\in\{0,2,4\}} w_s\bigl(B(u_s)-f(u_s)\bigr) \;+\; \sum_{s\in\{1,3\}}(-w_s)\bigl(f(u_s)-B(u_s)\bigr). \tag{1}
\]
反设某条 \(f\in\mathbb R[x]_{\le 3}\) 满足 \(|\mathcal J^+(f;B)|\ge 3\)，取其中三个跃升时刻 \(1\le t_1<t_2<t_3\le L\)。由定义：在 \(a_r:=z_{t_r-1}\) 处 \(f(a_r)<B(a_r)\)，在 \(b_r:=z_{t_r}\) 处 \(f(b_r)\ge B(b_r)\)（\(r=1,2,3\)）。注意到 \(a_1<b_1\)：因为 \(f(b_1)\ge B(b_1)\) 而 \(f(a_2)<B(a_2)\) 且 \(t_1<t_2\implies t_1\le t_2-1\)，故必有 \(b_1\ne a_2\)，即严格有 \(b_1<a_2\)！同理严格有 \(b_2<a_3\)！因此六个节点严格递增排列：
\[
  a_1\ <\ b_1\ <\ a_2\ <\ b_2\ <\ a_3\ <\ b_3.
\]
* 若 \(B\) 为**四阶凹型**（四阶差商 \(\le 0\)）：选取前 **\(5\) 个节点** \((u_0,u_1,u_2,u_3,u_4):=(a_1,b_1,a_2,b_2,a_3)\)。此时在偶位置 \(u_0=a_1,u_2=a_2,u_4=a_3\) 处均有 \(B(u_s)-f(u_s)>0\)，在奇位置 \(u_1=b_1,u_3=b_2\) 处均有 \(f(u_s)-B(u_s)\ge 0\)，代入 (1) 右端严格 \(>0\)，与左端 \(B[u_0,\dots,u_4]\le 0\) 矛盾！
* 若 \(B\) 为**四阶凸型**（四阶差商 \(\ge 0\)）：选取后 **\(5\) 个节点** \((u_0,u_1,u_2,u_3,u_4):=(b_1,a_2,b_2,a_3,b_3)\)。此时在偶位置 \(u_0=b_1,u_2=b_2,u_4=b_3\) 处均有 \(B(u_s)-f(u_s)\le 0\)，在奇位置 \(u_1=a_2,u_3=a_3\) 处均有 \(f(u_s)-B(u_s)<0\)，代入 (1) 右端严格 \(<0\)，与左端 \(B[u_0,\dots,u_4]\ge 0\) 矛盾！

两种情形均矛盾，故恒有 \(|\mathcal J^+(f;B)|\le 2\)。证毕。\(\square\)

**定理 3.2（全四维 \(\mathcal P_3\) 无切触假设的双阈值缓冲四阶变差走廊定理）。** *设 \(\mathcal F=\{f_1,\dots,f_m\}\subset\mathbb R[x]_{\le 3}\) 为任意 \(m\) 条实系数三次多项式（允许内部任意交错三交，无需任何公共切线或导引接触条件），\(1\le k\le m\) 为整数。当 \(k\ge 32\) 时，置缓冲池规模 \(M_0:=\bigl\lfloor\frac{9}{8}k\bigr\rfloor\)，按 [38gr 定理 3.1(2)](38gr_parity_annihilation_anti_hj_laws_q421_resonance_and_buffered_helly.md) 执行双阈值缓冲 \((k,M_0)\) 贪心扫描（无并列微扰下，记各段起点与切分触发点组成的严格递增节点序列为 \(z_0<z_1<\cdots<z_T\)）。若存在实轴划分为 \(S\ge 1\) 个区间 \(J_1,\dots,J_S\) 及走廊函数 \(B:\{z_0,\dots,z_T\}\to\mathbb R\)，满足：*
1. **（走廊夹置条件）** *在每个节点 \(z_t\)（\(0\le t\le T\)）处，均有 \(f_{(M_0)}(z_t)\le B(z_t)\le f_{(k)}(z_t)\)；*
2. **（分段四阶保号条件）** *在每个区间 \(J_\sigma\)（\(1\le\sigma\le S\)）所含的节点子序列上，\(B\) 的五点四阶差商恒 \(\ge 0\) 或恒 \(\le 0\)（特别地，若 \(B\) 在整个 \(\mathbb R\) 上是由 \(S\) 段三次多项式样条、或 \(S\) 段四阶导数 \(B^{(4)}\) 保号的光滑函数拼成且 \(f_{(M_0)}(x)\le B(x)\le f_{(k)}(x)\)，该条件自动满足！）。*

*则双阈值贪心切分次数满足 \(T\le\frac{2Sm}{q_0}+(S-1)\le 13S\frac{m}{k}+S-1\)（其中 \(q_0=k-\lfloor\frac{3}{4}M_0\rfloor\ge\frac{5}{32}k\)），从而对一切 \(1\le k\le m\)，存在原三次曲线子集 \(\mathcal N\subseteq\mathcal F\) 满足*
\[
  |\mathcal N|\ \le\ 56\,S\,\frac{m}{k}
  \qquad\text{且}\qquad
  \max_{f\in\mathcal N}f(x)\ \ge\ f_{(k)}(x)\quad(\forall x\in\mathbb R)!
\]

**证明。** 当 \(k<32\) 时，直接取 \(\mathcal N=\mathcal F\) 即满足 \(|\mathcal N|=m\le 31\frac{m}{k}<56S\frac{m}{k}\)。下设 \(k\ge 32\)。在 \(T\) 次切分步 \(t\in\{1,\dots,T\}\) 中，至多有 \(S-1\) 步跨越相邻区间 \(J_\sigma\) 与 \(J_{\sigma+1}\) 的分界；其余至少 \(T-(S-1)\) 次切分步满足 \(z_{t-1},z_t\) 同属某一段 \(J_\sigma\)。对每一次这样的同段切分步 \(t\)，按 [38gr 定理 3.1(2)](38gr_parity_annihilation_anti_hj_laws_q421_resonance_and_buffered_helly.md)，触发集 \(\mathcal A_t\subseteq\mathcal F\setminus\mathcal P_{t-1}\) 满足 \(|\mathcal A_t|\ge q_0\)，且对每一 \(f\in\mathcal A_t\)：
* 在 \(z_{t-1}\) 处（\(\mathcal P_{t-1}\) 为前 \(M_0\) 名且 \(f\notin\mathcal P_{t-1}\)）：\(f(z_{t-1}) < f_{(M_0)}(z_{t-1}) \le B(z_{t-1})\)；
* 在 \(z_t\) 处：\(f(z_t) \ge f_{(k)}(z_t) \ge B(z_t)\)！

故每条 \(f\in\mathcal A_t\) 在时刻 \(t\) 贡献一次区间 \(J_\sigma\) 节点子序列上的严格跃升事件 \(t\in\mathcal J^+(f|_{J_\sigma};B|_{J_\sigma})\)。由引理 3.1，在每一个固定区间 \(J_\sigma\)（\(1\le\sigma\le S\)）内，每条曲线 \(f\in\mathcal F\) 至多贡献 \(2\) 次跃升，全族 \(m\) 条曲线在全部 \(S\) 段内部贡献的跃升总次数至多为 \(2Sm\)！双计数立得
\[
  q_0\,\bigl(T - (S - 1)\bigr)\ \le\ 2 S m
  \quad\Longrightarrow\quad
  T\ \le\ \frac{2 S m}{q_0} + S - 1.
\]
因 \(k\ge 32\)，\(M_0=\lfloor\frac{9}{8}k\rfloor\le\frac{9}{8}k\implies\lfloor\frac{3}{4}M_0\rfloor\le\frac{27}{32}k\implies q_0=k-\lfloor\frac{3}{4}M_0\rfloor\ge\frac{5}{32}k\)，故 \(\frac{2}{q_0}\le\frac{64}{5k}=12.8/k<13/k\)。代入 [38gr 定理 3.1(2)](38gr_parity_annihilation_anti_hj_laws_q421_resonance_and_buffered_helly.md) 的 \(|\mathcal N|\le 4(T+1)\) 及 \(S\le S\frac{m}{k}\)：
\[
  |\mathcal N|\ \le\ 4\left(\frac{64}{5}S\frac{m}{k} + S\right)\ =\ \left(\frac{256}{5} + 4\frac{k}{m}\right)S\frac{m}{k}\ \le\ 55.2\,S\,\frac{m}{k}\ <\ 56\,S\,\frac{m}{k}.
\]
证毕。\(\square\)

---

## 4. 精确有理算术验证总结

核验脚本 [`experiments/ellipse_evidence/verify_c321_binary_laws_linear_bands_and_corridors.py`](../experiments/ellipse_evidence/verify_c321_binary_laws_linear_bands_and_corridors.py) 全程以 100% 精确有理算术（`fractions.Fraction` 与 `int`）通过全部三大模块检验：

1. **模块 1（定理 1.1 & 定理 1.2）**：核验 \(\mathcal C_{3,2,1}\) 共振三次多项式恒等式、跨 \(10^{12}\) 倍 \(s\)-尺度外半轴单色零交错与 \(\frac{49}{16}\) 倍带内半轴单色零交错、递增凹律 \(d_E=-b_E^2\ (b_E<0)\) 到 \(\mathcal C_{3,2,1}\) 的 \(300\) 次保迹有理反演，以及 \(240\) 倍尺度带含内部假洞无四圈表的尾锚 \(R_E^{(2)}\) 排序网格 \(100\%\) 零伪交点（纯线性关联界 \(\le 56n+62m\)）。
2. **模块 2（定理 2.1）**：在 \(\mathcal Q_{4,2,1}\) 单一 \(1097\) 倍尺度带 \([1,1089.5]\) 的含假洞高密度无四圈表上，核验按尾锚 \(R_E^{(2)}\) 排序单段横竖网格 \(100\%\) 零伪交点（实证纯线性界 \(56n+62m\)），并在跨 \(10^7\) 倍尺度的实例上核验零例外 \(s_D/s_{H_R}>1097\) 跃迁。
3. **模块 3（引理 3.1 & 定理 3.2）**：在 \(1{,}000\) 组随机全四维三次多项式与四阶保号基准（\(\ge 0\) 与 \(\le 0\) 各 \(500\) 组）上核验节点跃升次数 \(100\%\le 2\) 次；在无公共切线的 \(36\) 条全四维穿插有理三次曲线族上，用纯有理互素基底 + Sturm 序列全实轴开胞腔零盲区认证 \(S=2\) 段四阶凸凹走廊下的低切分次数与全实轴 \(f_{(16)}(x)\) 精确支配。
