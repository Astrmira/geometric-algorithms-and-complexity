# 三交凸体对偶强网紧界、椭圆中位数曲率三明治与共同正四阶导引分离定理

承接 [38gk](38gk_exposed_quadratic_moments_and_strong_nets.md) 与 [38gl](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md)，本文围绕开放问题 2b 建立四项严格结果：

1. **实解析三交近圆凸体对偶强网的 \(\Theta\bigl(\varepsilon^{-1}\log(2+\alpha(1/\varepsilon))\bigr)\) 紧界与一维三次上 \(k\)-层充要化归（§1）**：
   * 结合 [38fg §3](38fg_three_crossings_and_letter_lifetimes.md)、[38x §2](38x_duality_of_linear_strong_nets.md) 与 [38gl 定理 2.1](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md)，精确闭合 \(C^3\)-近圆实解析三交凸体族 \(\mathcal C_{\mathrm{3x}}\) 的对偶强 \(\varepsilon\)-网复杂度：
     \[
       \tau_{\mathrm{dual}}\bigl(\mathcal C_{\mathrm{3x}};\varepsilon\bigr)
       \ =\ \Theta\!\left(\frac{1}{\varepsilon}\log\bigl(2+\alpha(1/\varepsilon)\bigr)\right),
     \]
     揭示其与原始强网下界 \(\Omega\bigl(\varepsilon^{-1}\alpha(1/\varepsilon)\bigr)\) 之间的指数级原始–对偶鸿沟，并证明 [38gl 定理 2.1](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md) 的 \(\log\alpha(1/\varepsilon)\) 因子在一般实解析三交近圆凸体上不可消除；
   * 证明三次多项式下方域族 \(\mathcal P_3\) 在任意有限平面点集上有 \(O(1/\varepsilon)\) 原始强网，**当且仅当**任意有限族 \(f_1,\dots,f_m\in\mathbb R[x]_{\le 3}\) 的逐点第 \(k\) 大函数（上 \(k\)-层）\(f_{(k)}(x)\) 在整条实轴 \(\mathbb R\) 上可由族内 \(O(m/k)\) 条三次多项式的上包络处处支配。
2. **全平面轴平行开椭圆的三守卫中位数曲率弦斜率三明治（§2）**：对任意无四圈开轴平行椭圆表（无需限制轴比桶或围长），二阶差商同时消去 \(y^2,B_E x,J_E\) 三项；利用三对两两不交的首尾真守卫取离散二阶差商中位数 \(\kappa_*(p,D)\)，证明对每个内部假洞 \((p,D)\) 与每名真拥有者 \(H\ni p\) 恒有 \((q_H-q_D)+(C_H-C_D)\kappa_*(p,D)>0\)。由此导出免分段带 \(k\) 例外关联界 \(I\le 54(n+m)+6m+2kn\)、凹/凸数据弧上的单调（无需凹！）形状–高度坍缩定律，以及有界曲率紧弧（如 [38av](38av_compact_semiconvex_data_and_query_arcs.md)）上的临界斜率锥锁。
3. **无假设单侧下导引接触族的绝对常数 \(O(1/\varepsilon)\) 强网与正测度 Peano 核双侧因式分解（§3）**：无需 [38dr](38dr_algebraic_support_guides.md)–[38dw](38dw_exponential_supports_in_a_distorted_clock.md) 中的代数、o-极小、幂律或倍增假设，证明凡位于任意函数 \(g\) 上方且各在至少一处接触 \(g\) 的三次下方域族（涵盖一切 \(g^{(4)}\le 0\) 双端 Hermite 下方域与 \(f^{(4)}\ge 0\) 双端 Hermite 上方域）均拥有与导引无关的绝对常数 \(O(1/\varepsilon)\) 原始强网；同时对任意正 Borel 测度 \(\mu=f^{(4)}\ge 0\) 给出双端 Hermite 余项核的 \([\frac{1}{3},\frac{1}{2}]\) 双侧精确因式分解。
4. **共同正四阶导引双端 Hermite 模型与完整 \(\mathcal P_3\) 的两级精确分离（§4）**：证明 `AG(2,3)`（\(9\times 9\) 双侧 3-正则无四圈核）的全部 \(2{,}430\) 种去重 `ABABA`-free 行序 \(100\%\) 含跨度套含障碍，故在任意严格递增横标与任意正四阶导函数 \(f^{(4)}>0\) 下均不可由首末双端 Hermite 模型实现；而 Nivasch \(Z_2(7)\) 真 3-core（\(99\times 120\)）虽零跨度套含，却在等距横标上被单个外推压制三元组 `(49, 12, 92)` 的 \(16\) 个非正有理 Bernstein 控制点精确封杀（同一组等距横标已被自由 \(\mathcal P_3\) 精确实现）。

全部定理与有理分离证书均由 [`experiments/ellipse_evidence/verify_ellipse_curvature_sandwiches_and_hermite_barriers.py`](../experiments/ellipse_evidence/verify_ellipse_curvature_sandwiches_and_hermite_barriers.py) 以 `fractions.Fraction` 与 `int` 零浮点误差复核通过。

---

## 1. 三交近圆凸体对偶强网的紧致复杂度与一维三次上 \(k\)-层充要化归

### 1.1 实解析三交近圆凸体的原始–对偶指数鸿沟

在 [38fg](38fg_three_crossings_and_letter_lifetimes.md) 中，任意接近单位圆的 \(C^3\) 实解析严格凸域族 \(\mathcal C_{\mathrm{3x}}\) 在共同紧上弧窗 \(I_0\) 内每对边界至多三交，在补弧上恢复初始排列至多再添一交，故整周每对边界至多四交。

**定理 1.1（\(\mathcal C_{\mathrm{3x}}\) 对偶强 \(\varepsilon\)-网的精确渐近界）。** *对 [38fg](38fg_three_crossings_and_letter_lifetimes.md) 构造的 \(C^3\)-近圆实解析严格凸开域族 \(\mathcal C_{\mathrm{3x}}\)，其对偶强 \(\varepsilon\)-网的最坏大小（在所有有限子族 \(\mathcal F\subseteq\mathcal C_{\mathrm{3x}}\) 上取上确界）满足*
\[
  \tau_{\mathrm{dual}}\bigl(\mathcal C_{\mathrm{3x}};\varepsilon\bigr)
  \ =\ \Theta\!\left(\frac{1}{\varepsilon}\log\bigl(2+\alpha(1/\varepsilon)\bigr)\right).
\]

**证明。** **上界**：取 \(\mathcal C_{\mathrm{3x}}\) 的任意 \(m'\) 枚近圆凸域，将每条边界在四象限极值处切成四段单调弧；共同上弧窗至多三交、整周至多四交保证同象限任意两段边界至多三交（外侧其余三象限仅含一次全局置换恢复，至多两交），与 [38e §§1–2](38e_quadrant_union_bound.md) 相同的 Davenport–Schinzel \(s=3\) 包络计数给出遗传并集边界顶点数 \(\mathcal U(m')=O\bigl(m'(1+\alpha(m'))\bigr)\)。代入 [38gl 定理 2.1](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md) 的 Clarkson–Shor 与准均匀采样证明即得 \(O\bigl(\varepsilon^{-1}\log(2+\alpha(1/\varepsilon))\bigr)\)。

**下界**：对任意充分大的正整数 \(j\)，在 [38fg §3](38fg_three_crossings_and_letter_lifetimes.md)（第 39 行）中取 Nivasch 阶 \(3\) 词 \(Z_j(r)\)（其中 \(r=2j-1\)）的普通块长度 \(r\) 切分表。标准 Nivasch 递归 \(S(d,m)=S(d,m-1)\,S(d-1,S(d,m-1))\) 的特殊块与总列数在对角线 \(m=2j-1\) 处满足 \(\max(|S_0|,|\mathcal F_0|)\le M_0:=A_j(2j)\)，故由逆 Ackermann 函数定义知 \(j\ge c_1\alpha(M_0)\)（\(c_1>0\) 为绝对常数）。按 [38fg §3](38fg_three_crossings_and_letter_lifetimes.md) 剥除度数小于 \(r/12\) 的顶点后，所得非空诱导子图 \((S_1,\mathcal F_1)\) 无四圈，两侧规模均不超过 \(M_0\)，且两侧每个顶点度数均落在 \([h,B_0 h]\) 内，其中 \(h=\lceil r/12\rceil=\Theta(j)\ge c_2\alpha(M_0)\)，而 \(B_0=24\) 为与 \(j\) 无关的绝对常数。

将此有限无四圈矩阵的两侧交换（以曲线族 \(\mathcal F_1\) 作行侧底集，点集 \(S_1\) 作对偶刺穿列侧），直接应用 [38x §2](38x_duality_of_linear_strong_nets.md)：令 \(t=\lfloor\log_2(h)/(20B_0)\rfloor\)，第一次以 \(t/h\) 抽样保留 \(N\le|\mathcal F_1|\le M_0\) 条曲线（同时有 \(N\ge 1+\frac{h}{2}(\frac{t}{2}-1)\)，故 \(N\to\infty\)），第二次半抽给出曲线子族 \(\mathcal R\subseteq\mathcal F_1\)（\(|\mathcal R|\le N\le M_0\)）与对偶门槛 \(\varepsilon:=\frac{t}{8N}\)，使得命中 \(\mathcal R\) 上全部深度 \(\ge \frac{t}{8}=\varepsilon|\mathcal R|\) 的点（均取自 \(S_1\subset\mathbb R^2\)）至少需要 \(\gamma_{B_0}N'\ge\frac{c_3 t}{\varepsilon}\) 条来自 \(\mathcal R\) 的曲线。注意
\[
  \frac{1}{\varepsilon}\ =\ \frac{8N}{t}\ \le\ 8M_0
  \quad\Longrightarrow\quad
  \alpha\!\left(\frac{1}{\varepsilon}\right)\ \le\ \alpha(8M_0)\ \le\ \alpha(M_0)+1\ \le\ C_2 h,
\]
且 \(\varepsilon=O(1/h)\to 0\)。故 \(\tau_{\mathrm{dual}}(\mathcal R;\varepsilon)\ge\frac{c_3}{\varepsilon}\log h=\Omega\bigl(\varepsilon^{-1}\log(2+\alpha(1/\varepsilon))\bigr)\)。证毕。

### 1.2 三次下方域 \(\mathcal P_3\) 线性原始强网的一维连续上 \(k\)-层充要化归

给定有限三次多项式族 \(\mathcal F=\{f_1,\dots,f_m\}\subset\mathbb R[x]_{\le 3}\) 及整数 \(1\le k\le m\)，记 \(f_{(1)}(x)\ge f_{(2)}(x)\ge\cdots\ge f_{(m)}(x)\) 为各点函数值从大到小的重排，称分段三次连续函数 \(f_{(k)}:\mathbb R\to\mathbb R\) 为 \(\mathcal F\) 的**上 \(k\)-层（upper \(k\)-level）**。

**定理 1.2（\(\mathcal P_3\) 线性强网的一维上 \(k\)-层充要化归）。** *以下三条陈述相互等价：*
1. *存在绝对常数 \(C_1>0\)，使三次开下方域族 \(\mathcal P_3=\{(x,y)\in\mathbb R^2:y<a x^3+b x^2+c x+d\}\) 在任意有限平面点集上及任意 \(0<\varepsilon\le 1\) 均存在大小 \(\le C_1/\varepsilon\) 的原始强 \(\varepsilon\)-网。*
2. *存在绝对常数 \(C_2>0\)，使 \(\mathcal P_3\) 的对偶系统在任意有限子族 \(\mathcal F\) 及任意 \(0<\varepsilon\le 1\) 上均存在大小 \(\le C_2/\varepsilon\) 的对偶强 \(\varepsilon\)-网。*
3. *存在绝对常数 \(C_3>0\)，使对任意有限族 \(\mathcal F=\{f_1,\dots,f_m\}\subset\mathbb R[x]_{\le 3}\) 与任意整数 \(1\le k\le m\)，均存在子族 \(\mathcal N\subseteq\mathcal F\) 满足 \(|\mathcal N|\le C_3\,m/k\) 且在整条实轴上处处成立*
   \[
     \max_{f\in\mathcal N}f(x)\ \ge\ f_{(k)}(x)\qquad(\forall\,x\in\mathbb R).       \tag{1}
   \]

**证明。** \((1)\Leftrightarrow(2)\)：\(\mathcal P_3\) 在原始侧（四维单项式提升 \((x^3,x^2,x,1,y)\) 上的线性半空间）与对偶侧（系数空间 \(\mathbb R^4\) 上的线性半空间）均具有有限 VC 维 \(4\)；对任意有限点集与有限三次族，略降各 \(d_e\) 可使内外余量全严格，且可在系数或点的任意小开邻域内用互异三次多项式或互异横坐标点精确克隆有限权（[38r 引言](38r_thinning_low_overlap_ellipse_families.md)）。故 [38t §§1–3](38t_regular_incidence_obstruction.md) 与 [38x §§1–3](38x_duality_of_linear_strong_nets.md) 的双向无四圈近正则诱导核抽取与抽样下界在 \(\mathcal P_3\) 上逐字成立。

\((2)\Leftrightarrow(3)\)：设 \(\mathcal F=\{f_1,\dots,f_m\}\) 对应开下方域族 \(\mathcal E=\{E_1,\dots,E_m\}\)，\(E_i=\{(x,y):y<f_i(x)\}\)。平面点 \(p=(x_0,y_0)\) 恰被至少 \(k\) 枚 \(E_i\) 覆盖，当且仅当 \(|\{i:f_i(x_0)>y_0\}|\ge k\)，即 \(y_0<f_{(k)}(x_0)\)。
* 若 \(\mathcal N\subseteq\mathcal F\) 满足 (1)，则对任意 \(0<\varepsilon\le 1\)，令 \(k=\lceil\varepsilon m\rceil\)；凡满足 \(|\mathcal E_p|\ge\varepsilon m\)（即 \(|\mathcal E_p|\ge k\)）的平面点 \(p=(x_0,y_0)\) 必有 \(y_0<f_{(k)}(x_0)\le\max_{f\in\mathcal N}f(x_0)\)，故 \(\mathcal N\) 命中 \(\mathcal E_p\)，且 \(|\mathcal N|\le C_3 m/\lceil\varepsilon m\rceil\le C_3/\varepsilon\)。
* 反之，对给定 \(1\le k\le m\)，取 \(\varepsilon=k/m\) 的对偶强 \(\varepsilon\)-网 \(\mathcal N\subseteq\mathcal F\)（\(|\mathcal N|\le C_2 m/k\)）。对任意固定实数 \(x_0\in\mathbb R\) 及一切满足 \(y_0<f_{(k)}(x_0)\) 的实数 \(y_0\)，点 \((x_0,y_0)\) 被至少 \(k=\varepsilon m\) 枚开下方域覆盖，故 \(y_0<\max_{f\in\mathcal N}f(x_0)\)。令 \(y_0\uparrow f_{(k)}(x_0)\) 取单侧极限即得 \(\max_{f\in\mathcal N}f(x_0)\ge f_{(k)}(x_0)\) 对全体 \(x_0\in\mathbb R\) 成立。证毕。

**注记（有理 Sturm 全实轴连续统核验）。** 对有限有理三次族 \(\mathcal F\subset\mathbb Q[x]_{\le 3}\)，全部两两差多项式 \(f_u-f_v\) 的不同实根可经无平方互素基分解与有理 Sturm 序列严格隔离至互不相交的闭区间 \([l_1,r_1]<\cdots<[l_R,r_R]\)；在隔离区间外的每个连通分量上全局高低全序恒定，在单根点处由左右开区间的连续极限自动闭合。在 `AG(2,3)` 精确有理三次实现族（\(m=9\)，含 \(105\) 个不同实交点、\(106\) 个全实轴胞腔）与 Nivasch \(Z_2(7)\) 超抛物线 3-core 实现族（\(m=120\)，多达 \(498\) 个上 \(k\)-层胞腔）上，精确最小支配集始终满足 \(\varepsilon|\mathcal N^*|\le\frac{4}{3}\)。

---

## 2. 全平面轴平行开椭圆的三守卫中位数曲率弦斜率三明治

本节无需限制轴比桶或围长，在任意平面点集与任意轴平行开椭圆的无四圈关联表上建立精确离散曲率弦斜率锁。对横坐标满足 \(x_u<x_p<x_v\) 的平面三点 \(u=(x_u,y_u),p=(x_p,y_p),v=(x_v,y_v)\)，记纵坐标二阶差商（即过三点唯一抛物线的 \(x^2\) 系数）为
\[
  y[x_u,x_p,x_v]
  \ :=\ \frac{y_u}{(x_u-x_p)(x_u-x_v)}
       +\frac{y_p}{(x_p-x_u)(x_p-x_v)}
       +\frac{y_v}{(x_v-x_u)(x_v-x_p)}.
\]

**定理 2.1（轴平行椭圆的三守卫中位数曲率弦斜率三明治）。** *设 \(S=\{(x_1,y_1),\dots,(x_n,y_n)\}\subset\mathbb R^2\) 满足 \(x_1<\cdots<x_n\)，\(\mathcal E\) 为一族开轴平行椭圆 \(E=\{Q_E(x,y)=y^2+C_E y+q_E x^2+B_E x+J_E<0\}\)（\(q_E>0\) 任意），使关联表 \((S,\mathcal E)\) 无四圈。对每枚满足 \(|D\cap S|=k\ge 7\) 的列 \(D\)（真成员下标 \(e_1<e_2<\cdots<e_k\)）及任意内部假洞 \(e_3<p<e_{k-2}\)（\(p\notin D\)），定义仅依赖 \((p,D)\) 的三守卫中位数离散曲率*
\[
  \kappa_*(p,D)
  \ :=\ \operatorname{median}\Bigl(\,y[x_{e_1},x_p,x_{e_{k-2}}],\;y[x_{e_2},x_p,x_{e_{k-1}}],\;y[x_{e_3},x_p,x_{e_k}]\,\Bigr).
\]
*则对 \(p\) 的**每一枚**真拥有者 \(H\in\mathcal E\)（\(p\in H\)），恒有严格不等式*
\[
  (q_H-q_D)+(C_H-C_D)\,\kappa_*(p,D)\ >\ 0.                                         \tag{2}
\]
*特别地，在形状–纵中心平面 \(\Psi_{\mathrm{ell}}(E)=(C_E,q_E)\in\mathbb R^2\) 上，凡满足 \(C_{H_L}<C_D<C_{H_R}\) 的左右真拥有者 \(H_L,H_R\ni p\) 必构成严格双侧弦斜率三明治*
\[
  \operatorname{slope}\bigl(\Psi_{\mathrm{ell}}(H_L),\Psi_{\mathrm{ell}}(D)\bigr)
  \ <\ -\kappa_*(p,D)
  \ <\ \operatorname{slope}\bigl(\Psi_{\mathrm{ell}}(D),\Psi_{\mathrm{ell}}(H_R)\bigr), \tag{3}
\]
*且若 \(C_H=C_D\) 则必有 \(q_H>q_D\)。*

**证明。** 对任意横标满足 \(x_u<x_p<x_v\) 且 \(u,v\in D\setminus H,\ p\in H\setminus D\) 的三点，开椭圆边界条件（假处允许 \(Q\ge 0\) 取等）给出：在 \(u,v\) 处 \(Q_D<0\le Q_H\implies (Q_H-Q_D)(u)>0,\ (Q_H-Q_D)(v)>0\)；在 \(p\) 处 \(Q_H<0\le Q_D\implies (Q_H-Q_D)(p)<0\)。将线性二阶差商算子 \(\mathcal D_2[u,p,v](g):=g[x_u,x_p,x_v]\) 作用于 \(g=Q_H-Q_D\)：三项分母符号依次为 \((+),(-),(+)\)，与分子严格同号，故 \(\mathcal D_2[u,p,v](Q_H-Q_D)>0\)。另一方面，在差式
\[
  (Q_H-Q_D)(x,y)\ =\ (q_H-q_D)x^2+(B_H-B_D)x+(C_H-C_D)y+(J_H-J_D)
\]
中，\(y^2\) 已精确抵消，且恒有 \(\mathcal D_2[u,p,v](1)=0,\ \mathcal D_2[u,p,v](x)=0,\ \mathcal D_2[u,p,v](x^2)=1\)。故精确成立
\[
  \mathcal D_2[u,p,v](Q_H-Q_D)\ =\ (q_H-q_D)+(C_H-C_D)\,y[x_u,x_p,x_v]\ >\ 0.      \tag{4}
\]
现在固定内部假洞 \(e_3<p<e_{k-2}\)（\(p\notin D\)）与任一真拥有者 \(H\ni p\)（\(H\ne D\)）。考察三对两两不交的左右真守卫对：
\[
  P_1=(e_1,e_{k-2}),\qquad P_2=(e_2,e_{k-1}),\qquad P_3=(e_3,e_k),
\]
对应三个离散曲率 \(\kappa_r:=y[x_{u_r},x_p,x_{v_r}]\)（\(r=1,2,3\)）。因 \((S,\mathcal E)\) 无四圈，\(|D\cap H|\le 1\)，故 \(H\) 至多命中 \(P_1,P_2,P_3\) 中的一对；其余至少两对 \(P_\alpha,P_\beta\)（\(\alpha\ne\beta\)）均满足 \(u_\alpha,v_\alpha,u_\beta,v_\beta\in D\setminus H\)，从而 \(\kappa_\alpha\) 与 \(\kappa_\beta\) 均严格满足 (4)。将 \(\{\kappa_1,\kappa_2,\kappa_3\}\) 从小到大排为 \(\kappa_{(1)}\le\kappa_{(2)}\le\kappa_{(3)}\)，任意两个不同元素的闭区间必包含中位数 \(\kappa_*(p,D)=\kappa_{(2)}\)！因 \(\kappa\mapsto(q_H-q_D)+(C_H-C_D)\kappa\) 为仿射函数，在闭区间两端严格为正蕴含在内部点 \(\kappa_*(p,D)\) 处严格为正，即得 (2)。将 (2) 在 \(C_{H_L}<C_D\) 时除以 \(C_D-C_{H_L}>0\)，在 \(C_D<C_{H_R}\) 时除以 \(C_{H_R}-C_D>0\)，即得 (3)。证毕。

**推论 2.2（免分段斜率例外关联界、凹弧单调坍缩与紧弧斜率锥锁）。** *设 \((S,\mathcal E)\) 为任意 \(n\) 点与 \(m\) 枚开轴平行椭圆的无四圈关联表（允许同横坐标并列与相同 \(C_E\)）。*
1. **（免分段 \(k\)-例外关联界）** *若对每枚 \(D\in\mathcal E\) 存在实数 \(\sigma_D\in\mathbb R\)，使严格满足 \(q_H-q_D>\sigma_D(C_H-C_D)\) 的其他列 \(H\) 至多 \(k\) 枚，则总真关联数满足 \(I(S,\mathcal E)\le 54(n+m)+6m+2kn\)。*
2. **（凹/凸数据弧上的单调形状–高度坍缩定律）** *若 \(S\) 落在凹函数图 \(y=h(x)\)（即对横标递增三点恒有 \(y[x_u,x_p,x_v]\le 0\)，如上半圆弧）上，且 \(\mathcal E\) 可划分为 \(K\) 个子族，每个子族中形状 \(q_E\) 随圆心纵坐标 \(y_c(E)=-C_E/2\) 单调非降（等价于 \(q_E\) 随 \(C_E\) 单调非增，**无需 \(q_E\) 关于 \(C_E\) 为凹函数**，水平中心与尺寸任意自由！），则 \(I(S,\mathcal E)\le 60K(n+m)\)。对称地，在凸函数图（\(y[x_u,x_p,x_v]\ge 0\)）上，\(q_E\) 随 \(C_E\) 单调非降的 \(K\) 链划分同样满足 \(I(S,\mathcal E)\le 60K(n+m)\)。*
3. **（有界曲率紧数据弧的临界斜率锥锁）** *若 \(S\) 落在 \(C^2\) 曲线 \(y=h(x)\) 上且在区间内满足 \(m_2\le -\frac{1}{2}h''(x)\le M_2\)（例如 [38av](38av_compact_semiconvex_data_and_query_arcs.md) 归约到的总转角任意小的紧半凸/半凹弧），则横标序下任何内部假洞 \((p,D)\) 相对于一切 \(C_{H_L}<C_D\) 的左真列必有 \(\operatorname{slope}(\Psi_{\mathrm{ell}}(H_L),\Psi_{\mathrm{ell}}(D))<M_2\)，相对于一切 \(C_{H_R}>C_D\) 的右真列必有 \(\operatorname{slope}(\Psi_{\mathrm{ell}}(D),\Psi_{\mathrm{ell}}(H_R))>m_2\)。*

**证明。** 对 (1)，先将全体 \(J_E\) 同加足够小正数使原假处严格 \(Q_E>0\)，再对各点横坐标作保全部真假与上超名单的无穷小水平微扰使 \(x_1<\cdots<x_n\) 严格递增。按 \(C_E\) 定列全序（平局按 \(q_E\) 递增打破：若 \(C_H=C_D\) 且 \(q_H>q_D\) 则 \(H\) 已计入严格超过 \(D\) 的至多 \(k\) 个例外！）。每列剥除首尾各 \(3\) 名真点（至多 \(6m\) 枚关联）画竖秩段，每行剥除最左、最右各 \(k\) 名真列（至多 \(2kn\) 枚关联）画横秩段。若网格交点 \((p,D)\) 原为假，左右两侧各至少有 \(k+1\) 枚原真拥有者，各取一枚非例外者 \(H_L,H_R\)（满足 \(q_H-q_D\le\sigma_D(C_H-C_D)\) 且 \(C_{H_L}<C_D<C_{H_R}\)），则 \(\operatorname{slope}(\Psi(H_L),\Psi(D))\ge\sigma_D\ge\operatorname{slope}(\Psi(D),\Psi(H_R))\)，与 (3) 直接矛盾！故一切交点皆为原真关联，由 [Chalermsook–Orgo–Zarsav 定理 3](https://doi.org/10.4230/LIPIcs.GD.2025.21) 得 \(I\le 54(n+m)+6m+2kn\)。对 (2)，凹弧上 \(-\kappa_*(p,D)\ge 0\)，单调非增链中任意右弦斜率 \(\le 0\)，故取 \(\sigma_D=0,\ k=0\)（平局 \(C_H=C_D\) 按 \(q\) 递减排则右邻 \(q_{H_R}\le q_D\)，亦违反 \(q_{H_R}>q_D\)），每链至多 \(54(n+m)+6m\le 60(n+m)\) 枚关联。对 (3)，由二阶差商均值定理 \(y[x_u,x_p,x_v]=\frac{1}{2}h''(\xi)\in[-M_2,-m_2]\)，代入 (3) 即得。证毕。

---

## 3. 无假设单侧接触导引的绝对常数 \(O(1/\varepsilon)\) 强网与 Peano 核因式分解

在 [38dr](38dr_algebraic_support_guides.md)、[38ds](38ds_definable_support_guides.md)、[38dt](38dt_drifting_power_bounds_for_cubic_supports.md)、[38du](38du_exponentially_growing_fourth_derivative.md)、[38dw](38dw_exponential_supports_in_a_distorted_clock.md) 中，针对正四阶导导引 \(f^{(4)}>0\) 的双端 Hermite（或空四支撑）**下方域** \(\{y<P_{a,b}^f(x)\}\) 建立了隐常数依赖导引复杂度或倍增参数的线性强网。下面首先指出：在镜像侧（即负四阶导导引 \(g^{(4)}\le 0\) 的双端 Hermite **下方域**，等价于任意正四阶导导引 \(f^{(4)}\ge 0\) 的双端 Hermite **上方域** \(\{y>P_{a,b}^f(x)\}\)），**无需对导引附加任何正则性、可定义性或倍增假设**，[38gl 定理 4.1](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md) 直接给出与导引完全无关的绝对常数 \(O(1/\varepsilon)\) 原始强网。

**定理 3.1（任意下包络导引单点接触三次族的无条件绝对常数 \(O(1/\varepsilon)\) 强网）。** *设 \(I\subseteq\mathbb R\) 为任意集合，\(g:I\to\mathbb R\) 为**任意**实值函数（无需连续、可微或可定义）。设三次多项式族 \(\mathcal F\subset\mathbb R[x]_{\le 3}\) 满足：对所有 \(P\in\mathcal F\) 与所有 \(x\in I\) 均有 \(P(x)\ge g(x)\)，且每条 \(P\in\mathcal F\) 各自存在至少一个接触点 \(u_P\in I\) 使 \(P(u_P)=g(u_P)\)。则下方域族 \(\{\{(x,y):y<P(x)\}:P\in\mathcal F\}\) 在**全平面 \(\mathbb R^2\)** 任意有限点集上拥有大小 \(\le C_0/\varepsilon\) 的原始强 \(\varepsilon\)-网，其中 \(C_0>0\) 为**与 \(I\) 和 \(g\) 完全无关的绝对常数**。*
*特别地：对实轴上**任意** \(C^4\) 函数 \(f\)（满足 \(f^{(4)}(x)\ge 0,\ \forall x\in\mathbb R\)），双端 Hermite 相切**上方域**族 \(\{\{(x,y):y>P_{a,b}^f(x)\}:a<b\}\)（以及对任意 \(g^{(4)}\le 0\) 的双端 Hermite **下方域**族）无条件拥有绝对常数 \(O(1/\varepsilon)\) 原始强 \(\varepsilon\)-网。*

**证明。** 对每枚 \(D\in\mathcal F\) 取其接触点 \(u_D\in I\)，选非零秩一半正定矩阵 \(S_D=\begin{pmatrix}u_D^2 & u_D \\ u_D & 1\end{pmatrix}\succeq 0\) 与倾斜系数 \(t_D=-u_D^3\)。对任意 \(H\in\mathcal F\)，写成 \(H(x)=a_H x^3+b_H x^2+c_H x+d_H\)，直接计算迹内积得
\[
  \langle S_D,F_H^{\mathrm{cubic}}\rangle+t_D a_H
  \ =\ (-b_H u_D^2-c_H u_D-d_H)-a_H u_D^3
  \ =\ -H(u_D).
\]
由假设 \(H(u_D)\ge g(u_D)=D(u_D)\)，故对全体 \(H\in\mathcal F\) 零例外（\(k=0\)）恒有
\[
  \langle S_D,F_D^{\mathrm{cubic}}\rangle+t_D a_D\ =\ -g(u_D)\ \ge\ -H(u_D)\ =\ \langle S_D,F_H^{\mathrm{cubic}}\rangle+t_D a_H.
\]
调用 [38gl 定理 4.1(2)](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md) 即得全平面任意点集上的绝对常数 \(O(1/\varepsilon)\) 原始强网。当 \(g\in C^4(\mathbb R)\) 满足 \(g^{(4)}\le 0\) 时，双端 Hermite 余项在整条实轴上满足 \(g(x)-P_{a,b}^g(x)\le 0\)（即 \(P_{a,b}^g(x)\ge g(x),\ \forall x\in\mathbb R\)）且 \(P_{a,b}^g(a)=g(a)\)，取 \(I=\mathbb R,\ u_{P_{a,b}^g}=a\) 即得下方域结论；再作保强网的全平面反射 \((x,y)\mapsto(x,-y)\) 与 \(g=-f\) 即得任意 \(f^{(4)}\ge 0\) 的上方域结论。证毕。

对更具挑战性的正四阶导**下方域**侧 \(\{y<P_{a,b}^f(x)\}\)（其中广义四阶导 \(f^{(4)}=\mu\) 为任意非负 Borel 测度），下面给出不依赖任何测度倍增假设的精确 Peano 核双侧因式分解定理。

**定理 3.2（任意正测度双端 Hermite Peano 核的 \([\frac{1}{3},\frac{1}{2}]\) 双侧因式分解与中点解耦）。** *设 \(f(x)=p_3(x)+\frac{1}{6}\int_{\mathbb R}(x-t)_+^3\,d\mu(t)\)，其中 \(p_3\in\mathbb R[x]_{\le 3}\)，\(\mu\) 为 \(\mathbb R\) 上任意非负有限 Borel 测度。对任意 \(a<x<b\)，双端 Hermite 亏损精确表为*
\[
  f(x)-P_{a,b}^f(x)
  \ =\ \int_{(a,x]}K_L(a,b;x,t)\,d\mu(t)+\int_{(x,b)}K_R(a,b;x,t)\,d\mu(t),
\]
*其中对一切 \(a<t\le x<b\) 与一切 \(a<x<t<b\)，核函数具有闭式正项分解：*
\[
\begin{aligned}
  K_L(a,b;x,t)&\ =\ \frac{(b-x)^2(t-a)^2}{6(b-a)^3}\Bigl[3(x-t)(x-a)+(b-x)\bigl(2(x-a)+(x-t)\bigr)\Bigr],\\
  K_R(a,b;x,t)&\ =\ \frac{(x- a)^2(b-t)^2}{6(b-a)^3}\Bigl[3(t-x)(b-x)+(x-a)\bigl(2(b-x)+(t-x)\bigr)\Bigr],
\end{aligned}
\]
*且无条件满足绝对常数 \([\frac{1}{3},\frac{1}{2}]\) 夹逼：*
\[
  \frac{1}{3}\Phi_L(a,b;x,t)\ \le\ K_L(a,b;x,t)\ \le\ \frac{1}{2}\Phi_L(a,b;x,t),\qquad
  \frac{1}{3}\Phi_R(a,b;x,t)\ \le\ K_R(a,b;x,t)\ \le\ \frac{1}{2}\Phi_R(a,b;x,t),
\]
*这里 \(\Phi_L(a,b;x,t):=\frac{(b-x)^2(b-t)(x-a)(t-a)^2}{(b-a)^3}\)，\(\Phi_R(a,b;x,t):=\frac{(x-a)^2(t-a)(b-x)(b-t)^2}{(b-a)^3}\)。进而，在左半区间 \(a<x\le m_{ab}:=\frac{a+b}{2}\) 上，前两段对右端点 \(b\) 的有理分母耦合完全消去，有与 \(\mu\) 无关的绝对常数等价：*
\[
  f(x)-P_{a,b}^f(x)
  \ \asymp\ (x-a)\int_{(a,x]}(t-a)^2\,d\mu(t)
           +(x-a)^2\!\left[\int_{(x,m_{ab}]}(t-a)\,d\mu(t)
           +\frac{1}{b-a}\int_{(m_{ab},b)}(b-t)^2\,d\mu(t)\right].
\]

**证明。** 双端 Hermite 插值算子消去 \(p_3\) 及一切满足 \(t\le a\)（在 \([a,b]\) 上为纯三次式 \(\frac{1}{6}(u-t)^3\)）或 \(t\ge b\)（在 \([a,b]\) 上恒零）的原子 \(h_t(u)=\frac{1}{6}(u-t)_+^3\)。对 \(x<t<b\)，\(h_t(a)=h_t'(a)=h_t(x)=0\)，\(h_t(b)=\frac{1}{6}(b-t)^3,\ h_t'(b)=\frac{1}{2}(b-t)^2\)；代入 Hermite 右端基 \(z^2(3-2z)\) 与 \(z^2(z-1)(b-a)\)（\(z=\frac{x-a}{b-a}\)），令 \(u=x-a>0,\ \xi=t-x>0,\ \eta=b-t>0\)，通分展开分子括号即得 \(3\xi(\xi+\eta)+u(3\xi+2\eta)\)，它恒介于 \(2(u+\xi)(\xi+\eta)=2(t-a)(b-x)\) 与 \(3(u+\xi)(\xi+\eta)=3(t-a)(b-x)\) 之间，除以 \(6\) 即得 \(K_R\) 的闭式与 \([\frac{1}{3},\frac{1}{2}]\) 夹逼；空间反射 \(u\mapsto -u\) 对称给出 \(K_L\)。当 \(a<x\le m_{ab}\) 时，对 \(t\in(a,x]\) 有 \(\frac{1}{2}(b-a)\le b-x\le b-t\le b-a\)；对 \(t\in(x,m_{ab}]\) 有 \(\frac{1}{2}(b-a)\le b-t\le b-x\le b-a\)；对 \(t\in(m_{ab},b)\) 有 \(\frac{1}{2}(b-a)\le t-a,b-x\le b-a\)，逐段代入即得解耦等价式。证毕。

---

## 4. 共同正四阶导引双端 Hermite 模型与完整 \(\mathcal P_3\) 的两级精确分离

[38dk §10, §12](38dk_four_gap_games_and_time_warp.md) 证明了任意 \(m\) 的 \(Z_2(m)\) 普通切块表及 \(Z_4(m)\) 首侧切块表均可由共同正四阶导引 \(f^{(4)}>0\) 的首末双端 Hermite 三次模型实现。一个核心结构问题是：**共同正四阶导引的首末双端 Hermite 模型 \(\bigcup_{f^{(4)}>0}\mathcal H(f)\) 是否足以实现 \(\mathcal P_3\)（及单桶近圆开椭圆）所能实现的全部无四圈高核关联表？** 下面的定理从“全单调时钟拓扑分离”与“固定时钟定量分离”两个层级给出彻底否定回答。

**定理 4.1（共同正四阶导引首末双端 Hermite 模型与 \(\mathcal P_3\) 的精确分离）。**
1. **（跨度套含障碍引理）** *设二部表 \((S,\mathcal C)\) 在行序 \(0,1,\dots,n-1\) 下，记每列 \(e\) 的首末真行号为 \(a_e\le b_e\)。若存在行 \(i\)、真列 \(e\in S_i\) 与假列 \(g\notin S_i\) 满足套含关系 \(a_e\le a_g\le i\le b_g\le b_e\) 且 \((a_e,b_e)\ne(a_g,b_g)\)，则对**任意**严格递增实横标 \(x_0<x_1<\cdots<x_{n-1}\) 与**任意**满足 \(f^{(4)}>0\) 的 \(C^4\) 导引 \(f\)，首末双端 Hermite 插值必满足 \(P_e^f(x_i)<P_g^f(x_i)\)，从而绝不能实现 \((S,\mathcal C)\)。*
2. **（`AG(2,3)` 在一切行重排与一切单调时钟下的不可实现性）** *三阶仿射平面三平行族构成的双侧 \(3\)-正则无四圈图 `AG(2,3)`（\(9\) 行 \(\times 9\) 列，\(27\) 边）可由 \(\mathcal P_3\) 在等距整数横标 \(x_i=i\) 上精确有理实现（[38gl §5](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md)）；但穷举其全部 \(9!/2=181{,}440\) 种正反去重行排列，所有 `ABABA`-free 行排列（共 \(2{,}430\) 种）**\(100\%\) 存在 (1) 中的跨度套含障碍三元组**。故不论如何重排行序、不论选取何种严格递增横标与何种 \(f^{(4)}>0\)，共同正四阶导引首末双端 Hermite 模型均不可能实现 `AG(2,3)`。*
3. **（Nivasch \(Z_2(7)\) 超抛物线 3-Core 在零套含下的等距单三元组 Bernstein 分离）** *未切分 Nivasch \(Z_2(7)\) 真 3-core（\(99\) 行 \(\times 120\) 列，\(360\) 边）不存在任何跨度套含障碍三元组（套含数为 \(0\)），且在等距有理横标 \(x_i=-1+\frac{2i}{98}\) 上已被 \(\mathcal P_3\) 精确有理实现（[38gl §5](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md)）。然而在同一组等距横标上，仅取第 \(i=49\) 行的真列 \(e=12\)（真行 \([20,49,85]\)）与假列 \(g=92\)（真行 \([50,54,60]\)），比较泛函 \(\Lambda(f):=P_{12}^f(x_{49})-P_{92}^f(x_{49})\) 的 Peano 核 \(K(t)=\Lambda((x-t)_+^3)\) 在区间 \([x_{20},x_{85}]\) 外部恒零，在四个子区间 \([x_{20},x_{49}],[x_{49},x_{50}],[x_{50},x_{60}],[x_{60},x_{85}]\) 上的 \(16\) 个精确有理三次 Bernstein 控制系数全部 \(\le 0\)（其中 \(12\) 个严格为负）。故对一切满足 \(f^{(4)}\ge 0\) 的 \(C^4\) 导引恒有 \(P_{12}^f(x_{49})\le P_{92}^f(x_{49})\)，排除了该等距横标上的一切共同非负四阶导双端 Hermite 实现。*

**证明。** 对 (1)，若 \(i=a_g\) 或 \(i=b_g\)，因 \((a_e,b_e)\ne(a_g,b_g)\) 且 \(a_e\le a_g\le b_g\le b_e\)，必有 \(a_e<x_i<b_e\)，故正四阶导 Hermite 余项给出 \(P_e^f(x_i)<f(x_i)=P_g^f(x_i)\)。若 \(a_e\le a_g<i<b_g\le b_e\)，由 [38dk §7](38dk_four_gap_games_and_time_warp.md) 的端点导数公式 \(\partial_a P_{a,b}^f(x_i)=C_a(x_i-a)(x_i-b)^2>0\)（对 \(a<x_i<b\)）及 \(\partial_b P_{a,b}^f(x_i)=C_b(x_i-b)(x_i-a)^2<0\)，将 \(a\) 从 \(x_{a_g}\) 单调左移至 \(x_{a_e}\) 并保持 \(b=x_{b_g}\)，再将 \(b\) 从 \(x_{b_g}\) 单调右移至 \(x_{b_e}\)，两步中至少一步非退化，使函数值严格下降：\(P_e^f(x_i)<P_g^f(x_i)\)。这与 \(P_e^f(x_i)>y_i\ge P_g^f(x_i)\) 矛盾。

对 (2) 与 (3)，`AG(2,3)` 全部 \(181{,}440\) 种去重排列的精确整数穷举（例如在已实现自由三次迹的排列 `(0,1,3,2,6,5,7,4,8)` 中，行 \(i=7\) 的真列 \(3\) 真行为 \([0,7,8]\)、假列 \(2\) 真行为 \([3,5,8]\)，满足 \(0<3<7<8=8\)）以及 \(Z_2(7)\) 真 3-core 单三元组 \((49,12,92)\) 的 \(16\) 个精确有理 Bernstein 控制系数均由 [`verify_ellipse_curvature_sandwiches_and_hermite_barriers.py`](../experiments/ellipse_evidence/verify_ellipse_curvature_sandwiches_and_hermite_barriers.py) 逐项精确复核：因在每段闭区间上 \(K(t)=\sum_{r=0}^3 B_r\binom{3}{r}u^r(1-u)^{3-r}\le 0\)，由带积分余项 Taylor 展开 \(\Lambda(f)=\frac{1}{6}\int_{x_{20}}^{x_{85}}K(t)f^{(4)}(t)\,dt\le 0\)，与严格实现要求的 \(\Lambda(f)>0\) 矛盾。证毕。
