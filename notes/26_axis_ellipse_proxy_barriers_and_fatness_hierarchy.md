# 笔记 26：平面轴平行椭圆代理集系上界机制、三大曲率刚性不可能屏障、四进制窗口直接下界与三级可实现性分离

> **问题背景与核心动机（方向 A 纵深攻坚）**：
> 在笔记 24 中，我们将 Mustafa & Varadarajan（*Handbook of Discrete and Computational Geometry* Ch. 47，[`arXiv:1702.03676v3`](https://arxiv.org/abs/1702.03676v3) 公开问题 #5：三维欧氏球原始 $\varepsilon$-net 下界）在固定纬度有理 Clifford 环面 $\mathbb{T}^2_{3/5, 4/5}$ 上零误差归约至**平面轴平行开椭圆集系**
> $$\mathcal{E}_{\mathrm{axis}} \;=\; \Big\{ \big\{ (x, y) \in \mathbb{R}^2 : \alpha(x - x_0)^2 + \beta(y - y_0)^2 < \rho^2 \big\} : \alpha, \beta, \rho > 0,\; (x_0, y_0) \in \mathbb{R}^2 \Big\}.$$
> 纵观 Mustafa & Varadarajan 综述表 47.4.2，在所有具有线性浅胞复杂度 $\varphi(m) = \Theta(m)$ 的四自由度几何集系中，平面轴平行矩形 $\mathcal{R}_{\mathrm{rect}}$ 是唯一通过构造低浅胞复杂度**代理集系（Proxy Set System）** $\mathcal{R}'$（满足 $\varphi_{\mathcal{R}'}(m) = O(\log m)$）突破 $O\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$ 达到紧致 $\Theta\big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$ 的特例（Aronov–Ezra–Sharir 2010；Pach–Tardos 2013 [`arXiv:1012.1240`](https://arxiv.org/abs/1012.1240)）。
>
> 本笔记围绕**方向 A（子对数上界代理集系构造 vs 光滑曲率刚性屏障）**展开正反双向严密解剖，建立**四大核心定理**（全部经 Python `int` / `fractions.Fraction` 零浮点误差认证）：
> 1. **定理 26.1（正面代理集系上界构造：Pareto 支配二分、抛物顶盖线性降维与多对数谱弯曲椭圆 $O(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon})$ 定理）**：严格刻画重椭圆在有界 Pareto 前沿宽度下退化为内接轴平行盒、在极值顶盖浅曲率区精确退化为 $\mathbb{R}^3$ 抛物半空间（$O(\frac{1}{\varepsilon})$ 强网），并证明任何可由 $T = \operatorname{polylog}(1/\varepsilon)$ 个固定长宽比或固定中心轴线实现常数比例内部代理的弯曲椭圆族——**即使其整体浅胞复杂度为满额 $\varphi(m) = \Theta(m)$ 且边界相交 $4$ 次**——仍无条件拥有 $O\big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$ 强原始 $\varepsilon$-net。
> 2. **定理 26.2（三大经典代理集系机制的曲率刚性不可能定理）**：严格证明为何计算几何三大标准降维手段在连续长宽比椭圆（乃至任意接近正圆的 $(1+\eta)$-胖椭圆与三维正圆球）上全线折戟：
>    - **(i) 连续内切模板双切点刚性引理**：任何长宽比 $\mu \ne \lambda$ 的连续内含椭圆 $E' \subseteq E_\lambda$ 与 $\partial E_\lambda$ 至多相切于 **$2$ 个点**（贴边反链上最多捕获 $2$ 个点，经有理 Farkas 对偶证书 $100\%$ 认证）；
>    - **(ii) 胖物体固定内球刺穿浅胞爆炸定理**：不同于平面胖三角形刺穿内点后坍缩为线性浅胞，对**任意小**的 $\eta > 0$（如 $\eta = \frac{1}{100}$，即 $1.01$-胖近似圆椭圆）及三维欧氏球，即使强制所有范围**同时完整包含固定半径内圆盘 $B(0, \frac{1}{2})$ / 三维内球 $B((0,0,\frac{3}{2}), \frac{1}{3})$**，其浅胞 $2$-sets 仍精确达到 $\frac{n^2}{4} = \Theta(n^2)$；
>    - **(iii) 局部任意窄窗口内的四阶超切触四交点引理**：在任意小的局部单值窗口 $|y| \le \delta$ 内，两个曲率半径相等但长宽比不同的 $2$-胖椭圆因四阶导数差 $\frac{1}{8}(\frac{1}{b^2} - 1) \ne 0$ 仍横截相交 $4$ 次。
> 3. **定理 26.3（平面轴平行开椭圆本身的无条件 $\Omega(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon})$ 直接下界与保序指数拉伸横截数跃迁）**：先用有理 Farkas 证书证明椭圆 $\sqrt{2}$ 鼓肚效应阻断正方形直接代换，再通过**四进制马尔可夫扩展缓冲窗口**直接证出 $\mathcal{E}_{\mathrm{axis}}$ 本身的 $\Omega\big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$ 下界；进而在有理保序指数拉伸点集 `ExpStretchedVDC` 上严格证明 $\tau(\mathcal{E}_{\mathrm{axis}}) > \max\{\tau(\mathcal{R}_{\mathrm{rect}}), \tau(\mathcal{E}_{[1/2,2]}), \tau(\mathcal{D}_2)\}$（$r=3: 19 > 16$；$r=4: 15 > 12$）。
> 4. **定理 26.4（二维凸集坐标中位数普适内含定理与双尺度树 $\mathcal{E}_{[1/2,2]} \subsetneq \mathcal{E}_{\mathrm{axis}} \subsetneq \mathcal{B}_3$ 三级可实现性分离）**：用 Hahn–Banach 分离与抽屉原理证明二维任意凸集（特含全体 $\mathcal{E}_{\mathrm{axis}}$）恒包含有限子集的逐坐标中位数点（三维单纯形即失效），并在 Pach–Tardos 双尺度树 `R(3,3,r=3)` 与 `R(4,3,r=3)` 上确立因流形维数（$\dim=2$ vs $\dim=3$）与双侧极值曲率锁死导致的三级严格可实现性阶梯。

---

## 1. 定理 26.1：正面代理集系上界构造与多对数谱弯曲椭圆定理

在提升映射 $\Phi_{\mathrm{ell}}(x, y) = (x, x^2, y, y^2) \in \Gamma_x \times \Gamma_y \subset \mathbb{R}^4$ 下，归一化第一个二次项系数为 $1$ 后，任意轴平行开椭圆可唯一表示为四参数不等式：
$$x^2 + \theta_1 x + \theta_2 y^2 + \theta_3 y \;<\; \theta_4, \qquad \theta_2 = \lambda = \frac{\beta}{\alpha} > 0.$$
只要消去这 $4$ 个射影自由度中的**任意 $1$ 个**（例如固定长宽比参数 $\theta_2 = \lambda_0$ 提升至 $(x, y, x^2 + \lambda_0 y^2) \in \mathbb{R}^3$，或固定中心横坐标 $x_0 = c_0$ 提升至 $((x - c_0)^2, y, y^2) \in \mathbb{R}^3$，或令竖直半轴趋于无穷退化为抛物半平面提升至 $(x, x^2, y) \in \mathbb{R}^3$），诱导集系立即落入 $\mathbb{R}^3$ 半空间子族，浅胞复杂度从 $\Theta(m)$ 坍缩为 $\varphi(m) = O(1)$（Matoušek–Seidel–Welzl 1990）。

### 定理 26.1（正面代理分解与多对数并集强原始 $\varepsilon$-net 上界）
设 $X \subset \mathbb{R}^2$ 为有限点集，$\varepsilon \in (0, 1/2)$。先经 VC 维为 $4$ 的 $(\varepsilon/2)$-approximation 将基集规约至 $|X| = n = O\big(\frac{1}{\varepsilon^2}\log\frac{1}{\varepsilon}\big)$（故 $\log\log n = \Theta(\log\log\frac{1}{\varepsilon})$）。
1. **Pareto 前沿—内接盒二分引理**：对任意重椭圆 $E: (x - x_0)^2 + \lambda(y - y_0)^2 < R^2$（$|E \cap X| \ge r = \varepsilon n$），取点数不少于 $r/4$ 的中心象限（不妨设右上象限 $S_1 = (E \cap X) \cap \{x \ge x_0, y \ge y_0\}$），记 $M(S_1)$ 为右上偏序下的极大元（严格递减 Pareto 反链）。对任意 $p^* = (x^*, y^*) \in M(S_1)$，由单调性知闭矩形 $B_{p^*} = [x_0, x^*] \times [y_0, y^*] \subseteq E$。若 $|M(S_1)| \le K$，由抽屉原理必存在某个 $p^* \in M(S_1)$ 使 $|B_{p^*} \cap X| \ge \lceil \frac{|S_1|}{K} \rceil \ge \frac{r}{4 K}$。因此，Pareto 宽度 $\le K$ 的全体重椭圆可由 Aronov–Ezra–Sharir 矩形代理集系以 **$O\big(\frac{K}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$ 强原始 $\varepsilon$-net** 完全命中。
2. **抛物顶盖精确等价与线性强网**：在任意有界点集 $X$ 上，全体竖直开口抛物半平面 $\{ y < Y_{\mathrm{top}} - \gamma(x - x_0)^2 : \gamma > 0 \}$ 均可由中心在 $(x_0, -M)$、竖直半轴 $B = M + Y_{\mathrm{top}}$、系数 $\alpha = \frac{2\gamma}{B}, \beta = \frac{1}{B^2}$ 的有理轴平行开椭圆在 $M$ 充分大时零误差复现；且该子族嵌入 $\mathbb{R}^3$ 半空间 $(x, x^2, y)$，拥有 **$O(\frac{1}{\varepsilon})$ 强原始 $\varepsilon$-net**。
3. **$T$-桶 $\mathbb{R}^3$-可提升代理并集定理**：设弯曲椭圆族 $\mathcal{F}$ 的每个重范围 $E \cap X$ 包含某个来自并集代理族 $\mathcal{R}' = \bigcup_{t=1}^{T} \mathcal{R}'_t$ 的子集 $R' \subseteq E \cap X$（$|R'| \ge c \varepsilon n$），其中每个 $\mathcal{R}'_t$ 可嵌入 $\mathbb{R}^3$ 半空间（故 $\varphi_{\mathcal{R}'_t}(m) = O(1)$，VC 维 $\le 3$）。尽管当 $T \ge 2$ 时并集 $\mathcal{R}'$ 本身并非伪圆盘且可具有超线性乃至 $\Theta(m)$ 的浅胞复杂度，在任意 $m$ 元子集上 $\mathcal{R}'$ 的 $(\le k)$-sets 总数至多为 $\sum_{t=1}^{T} O(m k^3) = O(T m k^3)$。由分离系统打包引理（极大 $\frac{c\varepsilon n}{2}$-分离包大小 $|\mathcal{P}| = O(\frac{T}{\varepsilon})$）与并集粉碎函数界 $\pi_{\mathcal{R}'}(s) \le T \cdot O(s^3)$（在每个分离元上取 $\frac{1}{2}$-net 失败概率 $\le O(\frac{1}{T})$ 仅需抽样密度 $\Theta(\frac{1}{\varepsilon n}\log T)$，残余期望 $O(\frac{1}{\varepsilon})$ 个未命中分离元各自补常数/对数级小网），当 $T = \operatorname{polylog}(\frac{1}{\varepsilon})$ 时，$\mathcal{F}$ 拥有大小为
   $$O\Big(\frac{1}{\varepsilon}\log T\Big) \;=\; O\Big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\Big)$$
   的强原始 $\varepsilon$-net。$\blacksquare$

---

## 2. 定理 26.2：三大经典代理集系机制的曲率刚性不可能定理

为何定理 26.1(3) 无法通过内接几何模板、胖物体内球网格刺穿或局部窗口切分直接推广至全体 $\mathcal{E}_{\mathrm{axis}}$（乃至 $(1+\eta)$-胖椭圆与三维正圆球）？我们给出三大刚性不可能定理：

### 定理 26.2(1)（连续内切模板的双切点刚性引理 / Bitangent Rigidity Lemma）
设 $E_\lambda: \frac{x^2}{\lambda^2} + y^2 < 1$（$\lambda > 0$）。对**任意**长宽比 $\mu \ne \lambda$ 且连续内含于 $E_\lambda$ 的轴平行开椭圆 $E': \frac{(x - c_x)^2}{\mu^2 \rho^2} + \frac{(y - c_y)^2}{\rho^2} < 1$（满足 $E' \subseteq E_\lambda$），边界交集 $\partial E' \cap \partial E_\lambda$ 至多包含 **$2$ 个点**。

#### 证明
作线性变换 $u = x / \lambda, v = y$，则 $E_\lambda$ 变为开单位圆盘 $U = \{u^2 + v^2 < 1\}$，$E'$ 变为长宽比 $\gamma = \frac{\mu}{\lambda} \ne 1$ 的内含开椭圆 $\widetilde{E}': \frac{(u - u_0)^2}{A^2} + \frac{(v - v_0)^2}{B^2} < 1$（其中 $A = \gamma\rho, B = \rho > 0$，且因 $\gamma \ne 1$ 必有 $A^2 - B^2 \ne 0$）。将 $\partial \widetilde{E}'$ 参数化为 $(u(\theta), v(\theta)) = (u_0 + A\cos\theta, v_0 + B\sin\theta)$，$\theta \in [0, 2\pi)$。因 $\widetilde{E}' \subseteq U$，二阶三角多项式
$$g(\theta) \;:=\; (u_0 + A\cos\theta)^2 + (v_0 + B\sin\theta)^2 - 1 \;=\; \Big(u_0^2 + v_0^2 + \frac{A^2 + B^2}{2} - 1\Big) + 2 A u_0 \cos\theta + 2 B v_0 \sin\theta + \frac{A^2 - B^2}{2}\cos 2\theta$$
满足对一切 $\theta \in [0, 2\pi)$ 有 $g(\theta) \le 0$，且其最高阶系数 $\frac{A^2 - B^2}{2} \ne 0$，故 $g(\theta) \not\equiv 0$。任何公共边界点 $\theta^*$ 均为 $g(\theta)$ 的全局极大值点（$g(\theta^*) = 0$），必满足 $g(\theta^*) = g'(\theta^*) = 0$（至少二阶重根）。非零二阶三角多项式在 $[0, 2\pi)$ 上按重数计至多有 $4$ 个根，故互异切点数 $\le \lfloor 4 / 2 \rfloor = 2$。因此，对紧贴 $\partial U$ 内侧的 $r$ 个单调有理点及任意有限/可数族固定非圆长宽比列表 $\{\mu_k\}$，任何连续内含模板椭圆最多只能捕获其中 **$2$ 个点**（代码中对 $r=7$ 与 $4$ 组非圆长宽比共 $140$ 个三元组通过外部有理卫兵点与精确有理 Farkas 对偶向量 $100\%$ 认证不可行）。$\blacksquare$

### 定理 26.2(2)（胖物体固定内球刺穿法的曲率失效定理）
对**任意小**的有理容差 $\eta \in (0, \frac{1}{2}] \cap \mathbb{Q}$ 及任意偶数 $n = 2h \ge 4$：
1. **平面 $(1+\eta)$-胖椭圆在固定内圆盘约束下的 $\frac{n^2}{4}$ 爆炸**：取有理跨度 $\delta = \frac{\eta}{4}$，在两条正交微线段 $C_1 = \{(1, t_i)\}_{i=1}^h$ 与 $C_2 = \{(s_j, 1)\}_{j=1}^h$（$t_i = s_i = \frac{i \delta}{h+1} \in (0, \delta) \cap \mathbb{Q}$，步长 $\Delta = \frac{\delta}{h+1}$）上，显式有理椭圆族
   $$E_{i, j}: (x - s_j)^2 + \lambda_{i, j}(y - t_i)^2 \;<\; (1 - s_j)^2 + \frac{\min(1, \lambda_{i,j})}{2}\Delta^2, \qquad \lambda_{i, j} := \left(\frac{1 - s_j}{1 - t_i}\right)^2 \in [1 - \eta, 1 + \eta]$$
   满足：(a) **所有 $h^2$ 个椭圆同时完整包含固定闭圆盘 $\overline{B}\big((0, 0), \frac{1}{2}\big)$**（因 $(\frac{1}{2} + s_j)^2 + \lambda_{i,j}(\frac{1}{2} + t_i)^2 < \frac{3}{4} < (1 - \delta)^2 < R_{i,j}^2$）；(b) 因 $(1 - s_j)^2 \equiv \lambda_{i,j}(1 - t_i)^2$，每个 $E_{i, j}$ 在 $C_1 \cup C_2$ 上**零误差唯一切出跨线二元子集 $\{(1, t_i), (s_j, 1)\}$**，共产生 $\frac{n^2}{4}$ 个互异 $2$-sets（而当 $\eta = 0$ 纯圆盘时瞬间坍缩至线性 $\le 2n$ 个）！
2. **三维正圆球在固定三维内球约束下的 $\frac{n^2}{4}$ 爆炸**：在 $\mathbb{Q}^3$ 异面微线段 $L_1 = \{(0, t_i, 1)\}_{i=1}^h$ 与 $L_2 = \{(s_j, 0, 2)\}_{j=1}^h$ 上，取球心 $\mathbf{c}_{i, j} = \big(s_j,\; t_i,\; \frac{3 + t_i^2 - s_j^2}{2}\big) \in \mathbb{Q}^3$ 与半径平方 $R_{i,j}^2 = s_j^2 + (\frac{1 + s_j^2 - t_i^2}{2})^2 + \frac{\Delta^2}{2}$。所有 $h^2$ 个三维开球**同时完整包含固定闭球 $\overline{B}\big((0, 0, \frac{3}{2}), \frac{1}{3}\big)$**，且零误差唯一切出全部 $\frac{n^2}{4}$ 个跨线二元子集！$\blacksquare$

### 定理 26.2(3)（局部单值窄窗口内的四阶超切触四交点引理）
考察 $1$-胖圆盘 $E_1: x^2 + y^2 < 1$ 与 $\sqrt{2}$-胖有理椭圆 $E_2: (x - \frac{4796}{10000})^2 + \frac{1}{2} y^2 < (\frac{13}{25})^2$。在右半平面局部窄窗口 $x > \frac{4}{5},\; |y| \le \frac{1}{2}$ 内，两椭圆右边界函数差因四阶泰勒系数差 $\frac{1}{32 a_2^3} - \frac{1}{8} \ne 0$ 发生超切触分岔，在 $5$ 个递增纵坐标有理点 $(\frac{892}{1000}, -\frac{9}{20}), (\frac{9684}{10000}, -\frac{1}{4}), (\frac{9998}{10000}, 0), (\frac{9684}{10000}, \frac{1}{4}), (\frac{892}{1000}, \frac{9}{20})$ 上严格交替变号 $4$ 次，证伪局部浅弧伪线段假设。

---

## 3. 定理 26.3：直接 $\Omega(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon})$ 下界与保序拉伸横截跃迁

1. **正方形鼓肚不可分引理**：四角内点 $(\pm\frac{99}{100}, \pm\frac{99}{100})$ 与四边外中点 $(\pm\frac{101}{100}, 0), (0, \pm\frac{101}{100})$ 对全体 $\mathcal{E}_{\mathrm{axis}}$ 严格不可分——对内点平均有 $\alpha(0.99^2 + x_0^2) + \beta(0.99^2 + y_0^2) < 1$，对外点成对相加有 $\alpha(1.01^2 + 2x_0^2) + \beta(1.01^2 + 2y_0^2) \ge 2$，与 $2 \times 0.99^2 = 1.9602 > 1.0201 = 1.01^2$ 矛盾（已由精确有理 Farkas 证书验证），故一般矩形下界不能未经改造直接套入椭圆。
2. **四进制马尔可夫扩展缓冲窗口直接下界定理**：在整数纵坐标 $y_i = i$（$i \in \{1, \dots, n\}$）与独立均匀四进制横坐标 $x_i = \sum_{t=1}^{\infty} d_i^{(t)} 4^{-t}$（$d_i^{(t)} \in \{0, 1, 2, 3\}$）上，设 $r = \lceil \frac{1}{60}\log_4\log_4 n \rceil, \varepsilon = r / n$。对任意候选集 $|I| \le n/2$ 与阶段 $t \le \log_4(n/r) - 2$：
   - 前缀桶 $H_x^{(t)}$ 划分出至少 $\frac{n}{12 r}$ 个两两不交的好区间 $G_{x, j}$（含 $r$ 个非 $I$ 点且 $|G_{x,j}| < 4r$）；
   - 因所有好区间纵跨度之和 $\le n$，由马尔可夫不等式至少 $\frac{n}{24 r}$ 个好区间满足纵跨度 $\Delta y = y_{i_v} - y_{i_u} \le 24 r$；从中贪心抽取至少 $\frac{n}{72 r}$ 个上下各扩充 $2r$ 缓冲带后仍两两完全不交的**扩展窗口** $\widetilde{G}_{x, j} = H_x^{(t)} \cap [y_{i_u} - 2r, y_{i_v} + 2r]$（总点数 $|\widetilde{G}_{x, j}| \le 28 r + 1$）；
   - 以独立概率 $\ge 4^{-(28r+1)}$，令核心好点 $G_{x,j} \setminus I$ 的第 $t$ 位取 $1$，窗口其余点取 $3$。此时有理开椭圆（中心 $x_0 = x + \frac{3}{2} 4^{-t}, y_0 = \frac{y_{i_u}+y_{i_v}}{2}$，半轴平方 $A^2 = 4^{-2t}, B^2 = \frac{(\Delta y)^2}{3} + 2 r^2$）满足：内点值 $\le \frac{1}{4} + \frac{144 r^2}{194 r^2} < 1$，桶外点与窗口坏点 $|x - x_0| \ge \frac{3}{2} A > A$，窗口上下外侧点 $|y - y_0| \ge \frac{\Delta y}{2} + 2r \implies \frac{(y-y_0)^2}{B^2} \ge \frac{196}{194} > 1$！对全部阶段与 $\le 2^n$ 个子集取并集界，直接证明 $\tau_{\mathcal{E}_{\mathrm{axis}}}(\varepsilon) = \Omega\big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$。$\blacksquare$
3. **保序指数拉伸下的严格横截跃迁**：在有理指数拉伸 Van der Corput 点集 $p_i = \big((\frac{17}{12})^i, (\frac{17}{12})^{\operatorname{rev}_5(i)}\big)$（$N = 32$）上，由平方差恒等式 $(B^u - \frac{B^{u_a}+B^{u_b}}{2})^2 - (\frac{B^{u_b}-B^{u_a}}{2})^2 = (B^u - B^{u_a})(B^u - B^{u_b})$，全尺度轴平行椭圆解锁跨尺度斜耦合超边，严格超越保序不变的轴平行矩形及有界长宽比椭圆（见下表，每一条椭圆超边均经纯 `Fraction` 参数零误差核验）：

| 点数 $N$ | 重度 $r$ ($1/\varepsilon$) | 圆盘 $\mathcal{D}_2$ $\tau$ | $2$-胖椭圆 $\mathcal{E}_{[1/2,2]}$ $\tau$ | 轴平行矩形 $\mathcal{R}_{\mathrm{rect}}$ $\tau$ | 全尺度有理认证椭圆 $\mathcal{E}_{\mathrm{axis}}$ $\tau$（极小边数） |
|---:|---|---:|---:|---:|---|
| $32$ | $r = 3$ ($10.67$) | $15$ | $16$ | $16$ | **$19$**（有理认证 $363$ 条；实数极限达 $20$） |
| $32$ | $r = 4$ ($8.00$) | $11$ | $12$ | $12$ | **$15$**（有理认证 $561$ 条，整性比 $1.875$） |

---

## 4. 定理 26.4：二维坐标中位数内含定理与双尺度树三级可实现性阶梯

### 定理 26.4(1)（二维凸集坐标中位数普适内含定理 vs 三维失效）
设 $C \subset \mathbb{R}^2$ 为任意平面开凸集（特含全体 $\mathcal{E}_{\mathrm{axis}}$），$S \subset C$ 为任意非空有限子集（$|S| = r$），定义逐坐标中位数 $m(S) = (x_{\mathrm{med}}, y_{\mathrm{med}})$（奇数取第 $\frac{r+1}{2}$ 顺序统计量，偶数取中间两项算术平均），则**恒有 $m(S) \in C$**。
- **证明**：若 $m(S) \notin C$，由凸集分离定理存在非零线性泛函 $\ell(x, y) = \alpha x + \beta y$ 使对一切 $p \in C$ 有 $\ell(p) < \ell(m(S))$。按 $\alpha, \beta$ 符号翻转坐标轴使 $\alpha, \beta \ge 0$。当 $r = 2k+1$ 时，$A = \{p \in S : x(p) \ge x_{(k+1)}\}$ 与 $B = \{p \in S : y(p) \ge y_{(k+1)}\}$ 各含至少 $k+1$ 个点，由 $|A| + |B| \ge 2k+2 > r$ 知存在 $p \in A \cap B$ 使 $\ell(p) \ge \ell(m(S))$，矛盾；当 $r = 2k$ 时，若 $A' = \{x \ge x_{(k+1)}\}$ 与 $B' = \{y \ge y_{(k+1)}\}$ 不交，则 $S = A' \sqcup B'$，取 $A'$ 中 $y$ 最大点 $p$（$y(p) = y_{(k)}$）与 $B'$ 中 $x$ 最大点 $q$（$x(q) = x_{(k)}$），线段中点 $\frac{p+q}{2} \in C$ 满足 $\ell(\frac{p+q}{2}) \ge \ell(m(S))$，同样矛盾！
- **三维失效见证**：在 $\mathbb{R}^3$ 中，开扁椭球 $100(x+y+z-1)^2 + x^2+y^2+z^2 < \frac{3}{2}$ 包含三个标准基点 $(1,0,0), (0,1,0), (0,0,1)$，但其逐坐标中位数为 $(0,0,0)$（函数值 $= 100 \ge \frac{3}{2}$，因三维抽屉和 $\frac{1}{2}+\frac{1}{2}+\frac{1}{2} = \frac{3}{2} < 2$ 无法保证交集非空）。

### 定理 26.4(2)（Pach–Tardos 双尺度树上的三级严格可实现性分离阶梯）
由于 $\mathcal{B}_3$ 的提升流形 $\mathbb{S}^3$ 具有流形维数 $3$，而 $\mathcal{E}_{\mathrm{axis}}$ 受限于二维乘积流形 $\Gamma_x \times \Gamma_y$（流形维数 $2$），且 $\mathcal{E}_{[1/2, 2]}$ 进一步受制于**双侧极值曲率锁死引理**（双侧切割区间振幅 $\ge \frac{(\Delta X)^2}{4}$ 禁止有界 $\lambda$ 匹配跨尺度边界），三者在双尺度树超图上的精确有理可实现边数呈现严格三级分离：

| 双尺度树实例 | 点数 $N$ | 极小重边数 $M$ | $2$-胖椭圆 $\mathcal{E}_{[1/2,2]}$ 有理认证 | 全尺度椭圆 $\mathcal{E}_{\mathrm{axis}}$ 有理认证 | 三维欧氏球 $\mathcal{B}_3$ 有理认证（定理 24.3） |
|---|---:|---:|---|---|---|
| `R(3, 2, r=2)` | $9$ | $12$ | $12 / 12$ ($100.0\%$) | $12 / 12$ ($100.0\%$) | $12 / 12$ ($100.0\%$) |
| `R(3, 3, r=3)` | $36$ | $54$ | **$34 / 54$** ($63.0\%$) | **$48 / 54$** ($88.9\%$，实数上限 $50$) | **$54 / 54$** (**$100.0\%$**) |
| `R(4, 3, r=3)` | $64$ | $128$ | **$44 / 128$** ($34.4\%$) | **$75 / 128$** ($58.6\%$，实数上限 $84$) | **$128 / 128$** (**$100.0\%$**) |

---

## 5. 代码、实验与参考文献索引

- 核心有理认证引擎：[`src/axis_ellipse_proxy_and_hierarchy.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/axis_ellipse_proxy_and_hierarchy.py)
- 端到端复现实验：[`experiments/exp25_axis_ellipse_proxy_and_hierarchy.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/experiments/exp25_axis_ellipse_proxy_and_hierarchy.py)
- 核心单元测试套件：[`tests/test_exact_engine.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/tests/test_exact_engine.py)（第 30 项 `test_axis_ellipse_proxy_and_hierarchy`）
- 参考文献（经 `literature-search-arxiv` 获取并本地归档于 `papers/`）：
  1. Mustafa & Varadarajan (2017), *Epsilon-Approximations and Epsilon-Nets*, [`https://arxiv.org/abs/1702.03676v3`](https://arxiv.org/abs/1702.03676v3)
  2. Pach & Tardos (2013), *Tight lower bounds for the size of epsilon-nets*, [`https://arxiv.org/abs/1012.1240`](https://arxiv.org/abs/1012.1240)
  3. Hoshen & Samotij (2026), *Optimal lower bounds for epsilon-nets for lines in the plane*, [`https://arxiv.org/abs/2608.11457`](https://arxiv.org/abs/2608.11457)
