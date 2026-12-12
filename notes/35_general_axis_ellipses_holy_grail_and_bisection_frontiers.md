# 笔记 35：一般轴平行开椭圆 $\mathcal{E}_{\mathrm{axis}}$ 的双向决战——中心二分偏斜 Zarankiewicz 主定理、带迹重门槛的范围交界、双层护卫圆弧抛物屏障与首个突破阈值 $2$ 的平面圣杯（开放问题 2a）

> **阶段定位（继笔记 34 完成开放问题 2b 无条件消除 $\log\log(1/\varepsilon)$ 尾项与双向对决之后，正面猛攻《离散与计算几何手册》第 5 问二维降维孪生母题——开放问题 2a）**：
> - [核验程序](../src/axis_ellipses_general_op2a.py)使用 SciPy 的浮点线性规划寻找候选，并用整数或有理数验证相应见证。§4.1 的连续族上界另有仅需标准库的有理证书核验。
> - **Lean 4（`v4.36.0`）零自定义公理形式化模块**：
>   - [lean/analysis/EpsNetsAnalysis/AxisEllipsesGrailCert.lean](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/lean/analysis/EpsNetsAnalysis/AxisEllipsesGrailCert.lean)（`1035` 行，100% 纯内核 `by decide`，零 `native_decide`、零 `sorry`，仅依赖 `[propext]`）；
>   - [一般椭圆定理](../lean/analysis/EpsNetsAnalysis/AxisEllipsesGeneral.lean)及[点对共度推论](../lean/analysis/EpsNetsAnalysis/VertexPairCodegree.lean)的公理依赖列于 [Axioms.lean](../lean/analysis/checks/Axioms.lean)。

---

## 1. 决战总览：开放问题 2a 的双向火力碰撞与四大结构突破

针对平面无胖度限制一般轴平行开椭圆族
$$\mathcal{E}_{\mathrm{axis}} \;=\; \left\{\,\left\{(x,y)\in\mathbb{R}^2 : \frac{(x-c_x)^2}{a^2}+\frac{(y-c_y)^2}{b^2} < 1\right\} \;:\; (c_x,c_y)\in\mathbb{R}^2,\ a,b\in(0,\infty)\,\right\}$$
（其纵横比 $a/b \in (0,\infty)$ 完全无界，通过 Clifford 环面立体投影或共同鞍面提升精确嵌入三维有界开球 $\mathcal{E}_{\mathrm{axis}} \hookrightarrow \mathcal{B}_3$），此前已知渐近原始强 $\varepsilon$-网界横亘在
$$(1 - o(1))\frac{1}{\varepsilon}\ln\ln\frac{1}{\varepsilon} \;\le\; F_{\mathcal{E}_{\mathrm{axis}}}(\varepsilon) \;\le\; O\!\left(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\right)$$
之间，且在具体有限整数点集上甚至尚未构造出任何归一化横截比 $\tau\varepsilon > 2$ 的平面 $\mathcal{E}_{\mathrm{axis}}$ 见证（固定胖度 $\mathcal{E}_{[1,2]}$ 在笔记 34 所列搜索样本中的最大观察值为 $\tau\varepsilon=1.5$）。

本笔记将**上界路线 A（中心二分分解与自适应低浅胞腔代理剥离）**与**下界路线 B（分形双层护卫圆弧树与高均匀度低共度概率抽样）**置于同一套精确代数与整数几何显微镜下正面碰撞，一举拿下 **4 大方向共 10 条形式化定理**：

| 维度 | 核心数学突破 | 对应 Lean 4 定理 | 战略意义 |
|---|---|---|---|
| **第一支柱** | 外心椭圆的禁止交替性质给出中心二分偏斜关联界。两范围公共点有界且迹重达到 §2.3 门槛时可控制代表数。 | 中心二分定理与推论 35.2a | 输入的是点对共度时，须额外计入抽取损失。 |
| **第二支柱**<br>*(低浅胞腔代理剥离屏障)* | 免微积分**闵可夫斯基 Gram 外接圆二阶差商精确平方恒等式** $4a^2 = (1+s_{12}^2)(1+s_{23}^2)(1+s_{13}^2)$ 严格证明抛物线与第一象限开圆弧至多 $3$ 交点；在任意规模 $m$ 的**双层交错护卫圆弧**上，避开护卫点的开矩形至多捕获 **$1$** 个内点，避开护卫点的截断二次抛物顶盖至多捕获 **$2$** 个内点，而单颗单位圆盘捕获全部 $m$ 个内点 | `parabola_first_quadrant_unit_arc_at_most_three_intersections`<br>`double_layer_guarded_arc_parabolic_cap_at_most_two` | 证明传统 Aronov–Ezra–Sharir 矩形代理与四向抛物半空间代理在 $\mathcal{E}_{\mathrm{axis}}$ 上遭遇 **Chebyshev 三次余项硬墙** $\delta \ll \frac{|f'''|}{24}h^3$，任何重椭圆代理必须升级至局部三次曲率阶！ |
| **第三支柱**<br>*(跨尺度分形圆弧树崩塌根源)* | 纵横比相对拉伸 $\ge B$ 倍的两颗轴平行椭圆，其公共割线归一化中点必然坍缩进正北/正南极点邻域 $|\bar{u}_1/\bar{v}_1| \le \kappa/B$；在极点 $|u|\le \eta$ 邻域内，$\sqrt{1-u^2}$ 被两条**纯偶次无奇三次项**抛物线以宽度 $\le \frac{\eta^4}{2(2-\eta^2)} = O(B^{-4})$ 紧密夹逼 | `cross_scale_chord_polar_collapse_and_quartic_parabolic_sandwich` | 从代数根源揭示为何单层护卫圆弧的 $\Theta(h^3)$ 奇三次曲率优势无法跨纵横比桶分形堆叠成深度 $\Theta(\log(1/\varepsilon))$ 的单对数错排树，同时伴随微团簇整团连带命中坍缩！ |
| **第四支柱**<br>*(二维平面 $\mathcal{E}_{\mathrm{axis}}$ 首个破 $2$ 圣杯与无限平移族)* | 在指数拉伸 3-进制 Van der Corput 29 点整数集 `PTS_Z2_N29_R4` $\subset \mathbb{Z}^2$（$r=4, \varepsilon=4/29$）上发现并纯内核认证 `595`/`596` 条 4-元开椭圆、$\tau(\mathcal{E}_{\mathrm{axis}}) = 15$（同点集矩形仅 $\tau(\mathcal{R}_2) = 12$）、28 边满载对偶分数匹配 $\tau_{\mathrm{LP}} = 29/4 = 7.25$，达成 $\tau/\tau_{\mathrm{LP}} = \tau\varepsilon = \mathbf{60/29 \approx 2.068966 > 2}$，并沿 X 轴以步长 $3\times 10^9$ 平移至任意 $29t$ 点集 | `n29r4_elli_cert_ok`<br>`planar_axis_ellipses_holy_grail_dual_lp`<br>`planar_axis_ellipses_infinite_translates_60_29` | **二维平面 $\mathcal{E}_{\mathrm{axis}}$ 首个归一化强网代价与 LP 整性间隙双双突破阈值 $2$ 的形式化定理**，直接证明无界跨尺度纵横比耦合严格冲破固定胖度椭圆的平坦常数天花板！ |

---

## 2. 第一支柱：无胖度半平面外心椭圆 $(AB)^3$-free、零复制中心二分偏斜 $K_{t,2}$-free 与迹重门槛

### 2.1 为何 Aronov–Ezra–Sharir 二分树在椭圆上不能直接套用，却能「按椭圆中心零复制二分」？
在平面轴平行矩形 $\mathcal{R}_2$ 的 Aronov–Ezra–Sharir (2010) 经典构造中，穿过竖直分割线 $x = x_{\mathrm{cut}}$ 的矩形被截断为左半矩形与右半矩形（一维区间投影）。而对任意纵横比轴平行椭圆 $E = \{(x,y) : ((x-c_x)/a)^2 + ((y-c_y)/b)^2 < 1\}$：
- 穿过 $x = x_{\mathrm{cut}}$ 的椭圆在右半平面 $\{x > x_{\mathrm{cut}}\}$ 内留下的不再是矩形，而是**半椭圆帽**；
- 但每颗椭圆拥有**唯一中心横坐标 $c_x$**！若按点集横坐标中位数 $x_{\mathrm{cut}}$ 将点集精确三分为 $P_L = P \cap \{x < x_{\mathrm{cut}}\}$、$P_0 = P \cap \{x = x_{\mathrm{cut}}\}$、$P_R = P \cap \{x > x_{\mathrm{cut}}\}$（满足 $|P_L|, |P_R| \le \lfloor |P|/2 \rfloor$），同时按椭圆中心将范围族**不交二分**为
  $$\mathcal{F}_{\le} = \{E \in \mathcal{F} : c_x(E) \le x_{\mathrm{cut}}\},\qquad \mathcal{F}_{>} = \{E \in \mathcal{F} : c_x(E) > x_{\mathrm{cut}}\},$$
  则**每颗椭圆仅落入左或右唯一一棵递归子树（零范围复制 $|\mathcal{F}_{\le}| + |\mathcal{F}_{>}| = |\mathcal{F}|$）**，而跨界关联仅发生在「左心椭圆 $\mathcal{F}_{\le}$ 与右半平面点 $P_R$」以及对称的「右心椭圆 $\mathcal{F}_{>}$ 与左半平面点 $P_L$」之间！

### 2.2 定理 35.1（无胖度半平面外心椭圆纵坐标严格 $(AB)^3$-free 定理）
> **定理 35.1**（Lean 4：`halfplane_outer_center_ellipses_no_six_y_alternation`）：
> 设 $x_{\mathrm{cut}} \in \mathbb{R}$，设 $E_1, E_2 \in \mathcal{E}_{\mathrm{axis}}$ 的中心均位于左闭半平面 $c_x(E_1) \le x_{\mathrm{cut}},\ c_x(E_2) \le x_{\mathrm{cut}}$（**无需任何胖度假设，$a_i/b_i \in (0,\infty)$ 完全任意！**）。则右开半平面 $\{x > x_{\mathrm{cut}}\}$ 内**不存在**按纵坐标非递减排列的 $6$ 个点 $p_0, p_1, \dots, p_5$（$y_0 \le y_1 \le \dots \le y_5$）在 $E_1 \setminus E_2$ 与 $E_2 \setminus E_1$ 之间发生长度 $6$ 的交替。

**纯代数拓扑证明精要（零三角函数、零反三角函数）**：
1. 对每颗左心椭圆 $E_i$，其在闭右半平面 $[x_{\mathrm{cut}}, \infty) \times \mathbb{R}$ 内的非空闭包截痕参数化为右边界弧段 $\gamma_i(y) = (x_i(y), y)$，其中
   $$x_i(y) \;=\; c_{x,i} + a_i\sqrt{1 - \left(\frac{y - c_{y,i}}{b_i}\right)^2} \;\ge\; c_{x,i}.$$
2. 对任意右半平面点 $p = (x, y)$（$x > x_{\mathrm{cut}} \ge c_{x,i}$），由于 $x - c_{x,i} > 0$，开椭圆包含关系精确等价于水平截线先序：
   $$p \in E_i \iff |y - c_{y,i}| < b_i \;\land\; x < x_i(y).$$
3. 若存在 $y_0 \le \dots \le y_5$ 使奇数位落入 $E_2 \setminus E_1$、偶数位落入 $E_1 \setminus E_2$，则相邻同纵坐标不可能同时满足反向严格不等式，故必有严格递增 $y_0 < y_1 < y_2 < y_3 < y_4 < y_5$，且 6 个点全部严格落在两条右边界弧的共同有效纵坐标开区间 $(y_{\min}, y_{\max}) = (\max(c_{y,1}-b_1, c_{y,2}-b_2),\, \min(c_{y,1}+b_1, c_{y,2}+b_2))$ 内。
4. 在这 6 个纵坐标上，连续差函数 $g(y) = x_1(y) - x_2(y)$ 的符号严格正负交替 $(+, -, +, -, +, -)$！由中值定理，在 5 个不相交开区间 $(y_k, y_{k+1})$（$k=0,\dots,4$）内存在 **5 个严格递增实根** $\eta_0 < \eta_1 < \eta_2 < \eta_3 < \eta_4$，使得 $x_1(\eta_k) = x_2(\eta_k) > x_{\mathrm{cut}}$（注意在端点的线性插值保证 $\eta_k$ 处对应交点横坐标 $\ge \min(x(p_k), x(p_{k+1})) > x_{\mathrm{cut}}$，从而 5 个交点两两互异且全部落在 $\partial E_1 \cap \partial E_2$ 上！）。
5. 然而 $E_1 \ne E_2$（因 $p_0 \in E_1 \setminus E_2$），由笔记 34 已形式化的两互异轴平行椭圆 Bézout 四交点上限（`axis_ellipses_boundary_at_most_four_intersections`），$\partial E_1 \cap \partial E_2$ 至多包含 **4 个点**，与 5 个互异交点矛盾！$\blacksquare$

*(实证印证：在 `PTS_Z2_N29_R4` 的全部 `12,403` 对同侧外心椭圆对上穷举核验，实际观测到的最大纵坐标差集交替长度仅为 `2 <= 5`！)*

### 2.3 定理 35.2（零复制中心二分偏斜 $K_{t,2}$-free 主定理与两种共度的定量联系）
结合 Keszegh–Pálvölgyi Horner 逆字典序重排引理（将纵坐标 $(AB)^3$-free 转化为禁散列 $X_5$）与笔记 34 的列 $t$-稀疏化阶 $(3s+2)=14$ Davenport–Schinzel 归约定理（`thinned_alternation_free_kt2_ds_bound`），单步跨界关联满足 $I(P_R, \mathcal{F}_{\le}) \le |P_R| + t(\psi_{14}+1)|\mathcal{F}_{\le}|$（左跨界 $I(P_L, \mathcal{F}_{>})$ 与中位竖直线一维凸区间截痕 $I(P_0, \mathcal{F})$ 同理）。沿深度 $D$ 中位数二分树汇总 5 项恒等分解
$$I(P,\mathcal{F}) = I(P_L,\mathcal{F}_{\le}) + I(P_R,\mathcal{F}_{>}) + I(P_R,\mathcal{F}_{\le}) + I(P_L,\mathcal{F}_{>}) + I(P_0,\mathcal{F}),$$
立即在 Lean 4 中无条件证出：

> **定理 35.2**（Lean 4：`general_axis_ellipses_bisection_kt2_bound` & `general_axis_ellipses_universal_codegree_collapse`）：
> 1. **中心二分偏斜 $K_{t,2}$-free Zarankiewicz 界**：对 $\mathbb{R}^2$ 中**任意**有限点集 $P$、**任意**无胖度轴平行开椭圆有限族 $\mathcal{F} \subset \mathcal{E}_{\mathrm{axis}}$ 与 $t \ge 1$，若 $(P,\mathcal{F})$ 为 $K_{t,2}$-free，设 $\psi$ 为规模 $\le |\mathcal{F}|$ 上的阶 $14$ DS 线性比包络因子（即 $\psi = O(2^{O(\alpha(|\mathcal{F}|)^6)})$），则对一切满足 $|P| \le t \cdot 2^D$ 的深度 $D \in \mathbb{N}$，
>    $$\sum_{E \in \mathcal{F}} |P \cap E| \;\le\; D\,|P| \;+\; \big(2D(\psi + 1) + 1\big)\,t\,|\mathcal{F}|.$$
> 2. **范围交与迹重。** 设 $N=|P|>0$，每两条不同范围在 $P$ 上至多共 $J$ 点，每条至少含 $r$ 点。若 $N\le(J+1)2^D$，且 $r\ge 2(J+1)(2D(\psi+1)+1)$，将第一项结论取 $t=J+1$，移项即得 $r|\mathcal F|\le 2DN$。这里 $r|\mathcal F|$ 是关联数的下界。事实上，将已得的 $|\mathcal F|$ 上界代回第 1 项，并用 $(2D(\psi+1)+1)(J+1)\le r/2$，即得真实关联数也至多为 $2DN$。恰 $r$ 均匀时，$r|\mathcal F|/N$ 正是平均点度。

**推论 35.2a（点对共度）。** 笔记 29 所用的 $\Delta_2$ 是一对不同点共同属于的范围数的最大值。条件 $\Delta_2\le L$ 与“每两范围至多共 $L$ 点”在 $L>1$ 时一般不同。例如只有两颗椭圆时，点对共度至多为 2，但两椭圆的交可含任意多个样本点。

设每条范围恰含 $r$ 点，$L\ge1$ 且 $\Delta_2\le L$。以范围为顶点，两迹至少共两点时连边。每条范围的每个点对至多再属于 $L-1$ 条范围，故冲突图最大度至多 $(L-1)\binom r2$。任取极大独立集 $\mathcal S$ 即得
\[
 |\mathcal F|\le \bigl(1+(L-1)\tbinom r2\bigr)|\mathcal S|.
\]
$\mathcal S$ 内两迹至多共一点。沿用全族的阶 14 DS 包络 $\psi$，若 $N\le2\cdot 2^D$ 且 $r\ge4(2D(\psi+1)+1)$，将上一项取 $J=1$ 后得到
\[
 \frac{r|\mathcal F|}{N}\le 2D\bigl(1+(L-1)\tbinom r2\bigr).
\]
两步分别由 [VertexPairCodegree.lean](../lean/analysis/EpsNetsAnalysis/VertexPairCodegree.lean) 中的两个定理验证。若 $L=1$ 则没有抽取损失。若 $L$ 固定、$r$ 为多对数且达到门槛，所得平均度仍为多对数，排除该区间的多项式平均度。仅知 $r=\Theta(\log N)$ 不能保证门槛，因为 $\psi$ 也是全族规模的函数。这里不假定抽取保留近似正则性，也不据此否定笔记 29 在全部尺度上的构造。

---

## 3. 第二与第三支柱：双层护卫圆弧的低浅胞腔代理屏障与跨尺度极点 $O(B^{-4})$ 抛物退化

既然中心二分给出了 $O(\log(1/\varepsilon)\cdot 2^{O(\alpha)})$ 的跨界因子，那么能否像 Aronov–Ezra–Sharir 对矩形那样，在二分树每一层用「少量低浅胞腔复杂度代理形状（矩形或抛物半空间）」在 $O(1/\varepsilon)$ 个网点内一举剥离所有跨界重椭圆，从而把 $\mathcal{E}_{\mathrm{axis}}$ 的原始强网上界直接打穿 $O(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon})$ 降至 $O(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon})$？

第二支柱与第三支柱给出了正反两面严丝合缝的精确解答：

### 3.1 定理 35.3（免微积分闵可夫斯基外接圆差商恒等式与双层护卫圆弧抛物顶盖屏障）
1. **闵可夫斯基 Gram 外接圆二阶差商恒等式**（Lean 4：`parabola_first_quadrant_unit_arc_at_most_three_intersections`）：
   设第一象限开单位圆弧 $\{(u,v) : u > 0,\ v > 0,\ u^2 + v^2 = 1\}$ 上有任意三个互异点 $(u_1,v_1), (u_2,v_2), (u_3,v_3)$（$0 < u_1 < u_2 < u_3 < 1$）。记三对割线斜率 $s_{ij} = \frac{v_j - v_i}{u_j - u_i} < 0$ 与插值抛物线首项系数（二阶差商）$a = \frac{s_{23} - s_{12}}{u_3 - u_1}$。无需任何微积分或中值定理，直接由外接圆半径等于 $1$ 的纯多项式恒等式即有：
   $$4\,a^2 \;=\; (1 + s_{12}^2)(1 + s_{23}^2)(1 + s_{13}^2),$$
   且圆弧割线斜率严格递减 $s_{12} > s_{13} > s_{23}$（故恒有 $a < 0$）！若某条二次抛物线 $y = ax^2 + bx + c$ 与第一象限开单位圆弧有 $4$ 个交点 $0 < u_1 < u_2 < u_3 < u_4 < 1$，对三元组 $(u_1,u_2,u_3)$ 与 $(u_2,u_3,u_4)$ 分别应用上述恒等式即得
   $$(1 + s_{12}^2)(1 + s_{23}^2)(1 + s_{13}^2) = 4a^2 = (1 + s_{23}^2)(1 + s_{34}^2)(1 + s_{24}^2),$$
   但由 $0 > s_{12} > s_{13} > s_{23} > s_{24} > s_{34}$ 知 $s_{12}^2 < s_{34}^2$ 且 $s_{13}^2 < s_{24}^2$，左端严格小于右端，矛盾！故**任何二次抛物线与第一象限开单位圆弧至多有 $3$ 个交点**。
2. **双层交错护卫圆弧的两内点抛物顶盖捕获屏障**（Lean 4：`double_layer_guarded_arc_parabolic_cap_at_most_two`）：
   在第一象限单位圆弧上交错放置 $m$ 个内圈点 $P_{\mathrm{in}} = \{(u_k, \sqrt{1-u_k^2})\}_{k=0}^{m-1}$（全部严格落在以原点为中心、半径 $1+\eta$ 的单颗重开圆盘/椭圆内！）与 $m-1$ 个外圈径向护卫点 $P_{\mathrm{guard}} = \{((1+\delta_i)g_i, (1+\delta_i)\sqrt{1-g_i^2})\}_{i=0}^{m-2}$（$u_i < g_i < u_{i+1}$）：
   - 任何避开全体护卫点 $P_{\mathrm{guard}}$ 的轴平行开矩形 $R = (x_1,x_2)\times(y_1,y_2)$ **至多捕获 $1$ 个内圈点**（捕获 $u_{k_1}, u_{k_2}$ 则必吞入 $g_{k_1}$）；
   - 当径向间隙满足二次 Chebyshev 余项壁垒（使得护卫点位于过相邻内圈点的抛物线下方，对偶表现为全部 $\binom{5}{3}\times 4 = 40$ 组四向抛物半空间的精确有理 Farkas 不可行证书）时，任何避开全体护卫点的截断二次抛物顶盖 $C_{a,b,c} = \{(x,y) : x > 0,\ y > 0,\ y < ax^2+bx+c\}$ **至多捕获 $2$ 个内圈点**（若捕获 $3$ 个内圈点 $u_{k_1} < u_{k_2} < u_{k_3}$，下移常数项 $c' = c - \varepsilon$ 使护卫点严格位于抛物线上方、内圈点严格位于抛物线下方，由介值定理在 $4$ 段区间 $[u_{k_1}, g_{i_1}], [g_{i_1}, u_{k_2}], [u_{k_2}, g_{i_2}], [g_{i_2}, u_{k_3}]$ 上产生 $4$ 个圆弧交点，违反三交点上限！）。

### 3.2 定理 35.4（跨尺度弦斜率极点坍缩与 $O(B^{-4})$ 四次夹逼抛物退化定理）
既然单层双层护卫圆弧凭借圆弧的三次导数 $\frac{|f'''|}{24}h^3$ 击穿了矩形与二次抛物顶盖，能否将它跨 $K$ 个纵横比尺度分形嵌套成单对数错排树？**定理 35.4 揭示了大自然阻止分形堆叠的精确代数机制**：

> **定理 35.4**（Lean 4：`cross_scale_chord_polar_collapse_and_quartic_parabolic_sandwich`）：
> 1. **跨纵横比极点坍缩**：设两颗轴平行椭圆 $E_0, E_1 \in \mathcal{E}_{\mathrm{axis}}$ 同时穿过两点 $p \ne q$（$p_x \ne q_x$），记各自归一化弦中点坐标 $\bar{u}_i = \frac{(p_x - c_{x,i}) + (q_x - c_{x,i})}{2a_i}$、$\bar{v}_i = \frac{(p_y - c_{y,i}) + (q_y - c_{y,i})}{2b_i} \ne 0$。由弦斜率守恒
>    $$\frac{q_y - p_y}{q_x - p_x} \;=\; -\frac{b_0}{a_0}\cdot\frac{\bar{u}_0}{\bar{v}_0} \;=\; -\frac{b_1}{a_1}\cdot\frac{\bar{u}_1}{\bar{v}_1},$$
>    一旦 $E_1$ 相对 $E_0$ 的高宽纵横比拉伸至少 $B > 0$ 倍（$\frac{b_1}{a_1} \ge B\frac{b_0}{a_0}$）且 $|\bar{u}_0/\bar{v}_0| \le \kappa$，则 $E_1$ 处的公共弦必然**以 $1/B$ 速率坍缩进正北/正南极点邻域**：
>    $$\left|\frac{\bar{u}_1}{\bar{v}_1}\right| \;\le\; \frac{\kappa}{B}!$$
> 2. **极点邻域纯二次无奇三次项 $O(B^{-4})$ 抛物夹逼**：在极点邻域 $|u| \le \eta$（$0 \le \eta \le 1$，对应 $\eta = O(1/B)$）上，圆弧顶盖 $\sqrt{1-u^2}$ 围绕极点 $u=0$ 的奇三次导数恒为零（$f'''(0) = 0$！），从而严格被两条**纯二次偶抛物线**上下夹逼：
>    $$1 - \frac{u^2}{2} - \frac{\eta^2}{2(2-\eta^2)}u^2 \;\le\; \sqrt{1 - u^2} \;\le\; 1 - \frac{u^2}{2},$$
>    夹逼带最大宽度仅为 $\dfrac{\eta^4}{2(2-\eta^2)} = O(B^{-4})$！

再加上 $K=2, N=25$ 双层微团簇实验中观测到的**微团簇整团连带命中效应**（底层每个 $5$-点微团簇必须放 $\ge 1$ 个网点，而上层跨团簇宏椭圆在穿过内层微团簇时不可避免地吞入整个微盒，产生 `3` 次自动连带命中！），双层护卫圆弧无法像 Pach–Tardos 矩形错排树那样跨尺度无损分形叠加。

---

## 4. 第四支柱：二维平面 $\mathcal{E}_{\mathrm{axis}}$ 首个突破阈值 $2$ 的 29 点整数圣杯与 $\frac{60}{29}$ 无限平移定理

在指数拉伸的 Van der Corput 整数点集上，允许跨尺度选择纵横比，得到以下轴平行椭圆的有限证书。

### 4.1 圣杯构型 `PTS_Z2_N29_R4` 精确参数档案
- **显式 29 点二维整数坐标**（$P_{29,4} \subset \mathbb{Z}^2$，全部横纵坐标为正整数且严格位于隔离板条 $|x| < M_{\mathrm{box}} = 10^9$ 内，最大坐标仅 $10,682,674$）：
  ```text
  [(50, 28766), (77, 1200), (120, 689942), (186, 245), (289, 140948),
   (447, 5872), (694, 3378010), (1076, 111), (1667, 63593), (2583, 2653),
   (4006, 1526078), (6201, 541), (9609, 311564), (14892, 12990), (23094, 7474330),
   (35801, 74), (55488, 42770), (86049, 1784), (133456, 1025132), (206800, 364),
   (320313, 209603), (496561, 8741), (769233, 5028632), (1193266, 164), (1847243, 94725),
   (2868339, 3944), (4445732, 2269978), (6890344, 806), (10682674, 463794)]
  ```
- **阈值与精确几何迹统计**（$N = 29,\ r = 4,\ \varepsilon = 4/29$）：
  - Python 精确有理分片认证出 **`596` 条**（Lean 内核 BST 收录 **`595` 条**全部满足水平板条隔离 $|x| < 10^9$ 的）精确 $4$-元重轴平行开椭圆见证 $(A_2 x^2 + A_1 x + B_2 y^2 + B_1 y + C_0 < 0)$；
  - 对上述见证族求横截数即可推出连续开椭圆族的下界 $\tau\ge15$，无需假定这份见证表穷尽了所有重迹。[紧凑证书生成程序](../experiments/ellipse_evidence/export_compact_n29r4_cert.py)保留了生成搜索树和筛选 595 条见证的流程，[原始导出记录](../experiments/ellipse_evidence/observations/task-7148.txt)给出 7,319 个树节点和 156 位的最大整数位宽。
  - **连续族的上界。** [15 点网及 1,001 份有理 Farkas 证书](../experiments/ellipse_evidence/certificates/upper29.json)使用与主程序相同的点序。若一颗开轴平行椭圆避开这 15 点却包含至少四个样本点，它必包含其余 14 点的某个四元组。对每个四元组，证书取椭圆系数线性约束的非负组合，至少一个严格不等式获正权重，而五个系数全部抵消，矛盾。[独立核验器](../experiments/ellipse_evidence/certificates/verify.py)覆盖 $\binom{14}{4}=1001$ 种选择。这给出 $\tau\le15$，结合前述下界得到等号。同一点集的轴平行矩形横截数为 12。
- **28 边满载整数 LP 对偶分数匹配与整性间隙**（Lean 4：`planar_axis_ellipses_holy_grail_dual_lp`）：
  - 在 `28` 条精确 $4$-元支撑椭圆上赋予严格正整数权重（总缩放因子 `wScale = 23100`），使得**全部 29 个顶点的对偶负载恒等于 $23100$**（即 $A y = \mathbf{1}$ 精确满载等式！），总权重满足 $4 \sum_{e} w_e = 29 \times 23100$，从而分数横截最优值精确等于均匀下界：
    $$\tau_{\mathrm{LP}}\big(P_{29,4},\, 4\big) \;=\; \frac{29}{4} \;=\; 7.25.$$
  - **精确整性间隙与归一化强网常数双双破 $2$**：
    $$\frac{\tau}{\tau_{\mathrm{LP}}} \;=\; \tau\cdot\varepsilon \;=\; \frac{15}{29/4} \;=\; \mathbf{\frac{60}{29}} \;\approx\; \mathbf{2.0689655\dots \;>\; 2}!$$

### 4.2 定理 35.5（任意大点数水平隔离无限平移族达成 $\tau\varepsilon \ge \frac{60}{29} > 2$）
> **定理 35.5**（Lean 4：`planar_axis_ellipses_infinite_translates_60_29`）：
> 对任意正整数 $t \ge 1$，将 $P_{29,4}$ 沿 X 轴以步长 $3 \times 10^9$ 平移 $t$ 份得到平面整数格点集
> $$P_t \;=\; \bigcup_{j=0}^{t-1} \big\{\,(x + 3\cdot 10^9 j,\, y) : (x,y) \in P_{29,4}\,\big\} \;\subset\; \mathbb{Z}^2 \;\subset\; \mathbb{R}^2 \qquad (|P_t| = 29t).$$
> 由于 `n29r4_elli_bst` 中每一颗见证开椭圆的连续实实现 $E \in \mathcal{E}_{\mathrm{axis}}(\mathbb{R})$ 均严格满足水平投影限制 $\pi_x(E) \subset (-10^9, 10^9)$（由判别式边界不等式 $\Delta < B_2(2 A_2 M_{\mathrm{box}} \pm A_1)^2$ 纯代数保证），不同平移副本上的见证椭圆在 $\mathbb{R}^2$ 中两两严格不交且绝不跨块误伤任何其他副本点！因此在任意小尺度 $\varepsilon_t = \frac{4}{29t}$ 下，任何关于连续实平面轴平行开椭圆族 `ContinuousAxisEllipse2.contains` 的强 $\varepsilon_t$-网 $N \subseteq P_t$ 必然满足：
> $$|N| \;\ge\; 15\,t,\qquad \varepsilon_t\,|N| \;\ge\; \frac{60}{29} \;>\; 2!$$

---

## 5. 对「开放问题 2a 真阶究竟偏向双对数还是单对数」的全景裁决与下一步决胜口

综合本笔记四大支柱的严格定理，开放问题 2a（从而顺带映射至三维有界球 $\mathcal{B}_3$ 的轴平行提升分支）的迷雾已被彻底廓清为一张极高分辨率的几何地图：

1. §2.3 给出范围交有界时的度数界，以及点对共度有界时带抽取损失的推论。尚无覆盖全部临界迹重的排除定理。
2. **所有试图直接套用矩形一维投影代理或固定四向二次抛物代理来证明 $O(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon})$ 上界的朴素路线已被定理 35.3 证伪封死**：单层双层护卫圆弧用 Chebyshev 三次余项打穿了矩形（$\le 1$ 点）与抛物顶盖（$\le 2$ 点）。
3. **跨尺度分形圆弧树下界受制于定理 35.4 的极点 $O(1/B)$ 坍缩与 $O(B^{-4})$ 纯偶次抛物退化**：奇三次曲率在纵横比拉伸 $B$ 倍后迅速退化回偶二次抛物带，解释了为何跨桶堆叠难以维持单对数增长，并指向一个极具希望的**上界决胜猜想**：
   - **下一阶段头号上界突破口（自适应极点三次/有理圆弧局部代理剥离）**：在定理 35.2 的中心二分树每一层跨界对 $(P_R, \mathcal{F}_{\le})$ 上，不再使用矩形或二次抛物线作代理，而是利用定理 35.1 的右边界弧单调先序与定理 35.4 的极点坍缩，直接构造**阶 $14$ 下包络线诱导的分段三次/单侧椭圆弧浅切割代理族**！若能将每层跨界剥离预算压至 $O(\frac{1}{\varepsilon})$ 并按 Aronov–Ezra–Sharir 二分块大小几何级数递减分摊，便有望一举冲破 $O(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon})$ 天花板！
   - **下一阶段有限极值攀升口**：以二维首个破 $2$ 圣杯 `PTS_Z2_N29_R4`（$\tau\varepsilon = 60/29 \approx 2.069$）为种子，在 $r \in \{5, 6, 8\}$、$N \in [45, 95]$ 的指数拉伸 Van der Corput 构型上测绘 $\mathcal{E}_{\mathrm{axis}}$ 与 $\mathcal{B}_3$（$\tau\varepsilon = 54/25 = 2.16$）的增长斜率差。

---

## 6. 代码与 Lean 4 形式化核验清单

1. **整数与有理见证核验程序**：
   ```powershell
   python src/axis_ellipses_general_op2a.py
   ```
   - `[1]` 29 点二维圣杯 `PTS_Z2_N29_R4`（`596` 条 4-椭圆，`2809` 节点的 B&B 在所列椭圆见证族上给出横截数 15，连续族的上界另由 §4.1 证书给出；同点集矩形横截数为 12，`28` 边满载对偶匹配 `wScale = 23100`，$\tau_{\mathrm{LP}}=29/4$，$\tau\varepsilon = 60/29 > 2$，水平隔离 $|x| < 10^9$）：**PASS**
   - `[2]` 免微积分闵可夫斯基外接圆差商恒等式与双层护卫圆弧 `10/10` 矩形阻断 + `40/40` 四向抛物 Farkas 有理不可行证书：**PASS**
   - `[3]` 跨尺度弦斜率极点 $|\bar{u}_1/\bar{v}_1| \le \kappa/B$ 坍缩、$O(B^{-4})$ 二次抛物夹逼与 $K=2, N=25$ 微团簇 `3` 次自动连带命中：**PASS**
   - `[4]` 无胖度半平面外心椭圆 `12,403` 对 $(AB)^3$-free（最大交替 `2 <= 5`）、中心二分 5 项精确恒等分解与 $C_4$-free 平均度 $92/29 \approx 3.172$：**PASS**
2. **Lean 4 全工程编译与零自定义公理审计**：
   ```powershell
   powershell -ExecutionPolicy Bypass -File lean/check.ps1
   ```
   - `AxisEllipsesGrailCert.n29r4_elli_cert_ok`：纯内核 `by decide` 通过，公理仅 `[propext]`；
   - `AxisEllipsesGeneral` 全部 9 条公开定理：零 `sorry`、零警告，公理仅 `[propext, Classical.choice, Quot.sound]`。
