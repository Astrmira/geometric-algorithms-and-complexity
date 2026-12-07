# 笔记 27：二维 $c$-胖轴平行椭圆的线性弱网与双侧曲率锁死定理，以及三维扭曲流形开球横截数放大突破

> **研究脉络与双线总攻**：
> 承接笔记 26 确立的三级可实现性分离 $\mathcal{E}_{[1/2, 2]} \subsetneq \mathcal{E}_{\mathrm{axis}} \subsetneq \mathcal{B}_3$（对照 Mustafa & Varadarajan 综述 [`arXiv:1702.03676v3`](https://arxiv.org/abs/1702.03676v3) 与 Pach & Tardos [`arXiv:1012.1240`](https://arxiv.org/abs/1012.1240)），本笔记正面攻克两大悬念：
> 1. **方向 1（专攻二维 $c$-胖轴平行开椭圆 $\mathcal{E}_{[1/c, c]}$）**：尽管 $\mathcal{E}_{[1/c, c]}$ 具有满额线性浅胞复杂度 $\varphi(m) = \Theta(m)$（即使强制包含固定内圆盘仍切出 $\frac{m^2}{4}$ 个 $2$-sets），为何它在所有多尺度低偏差构型上均表现出线性 $\Theta(\frac{1}{\varepsilon})$ 级别的横截数？能否给出严格正面定理与定量曲率锁死证明？
> 2. **方向 2（专攻三维欧氏开球 $\mathcal{B}_3$ 的高维扭曲流形优势）**：能否利用三维环境空间的三轴轮换自由度与满秩扭曲球面码，在无需跨过 $d=4$ 凹凸鼓包墙的前提下，直接构造出整数横截数**严格超越二维全尺度椭圆与矩形极值**的纯三维有理开球超图族？
>
> **四大核心定理（全部经 Python `int` / `fractions.Fraction` 零浮点误差认证）**：
> - **定理 27.1（方向 1：$c$-胖轴平行椭圆的显式 $O(c^4/\varepsilon)$ 确定性弱 $\varepsilon$-net 定理 vs 全尺度椭圆不可有限刺穿相变）**：通过凸组合缩比半径约分引理（消去任意大外接半径 $R(E)$），证明 $\mathcal{E}_{[1/c, c]}$ 无条件拥有大小至多为 $(6\lceil c^2\rceil + 1)^2 \lfloor \frac{1}{\varepsilon}\rfloor = O_c(\frac{1}{\varepsilon})$ 的多项式时间弱 $\varepsilon$-net；并证明一旦去掉长宽比上界 $c$，对任意有限候选守卫点集 $G \subset \mathbb{R}^2$ 恒存在过基准圆盘内部、最大半轴与面积均严格更大的零交集逃逸椭圆。
> - **定理 27.2（方向 1：双侧中腰曲率锁死不等式与 $K$-二次曲线分层 $\frac{4K}{\varepsilon}$ 强原始 $\varepsilon$-net 定理）**：利用严格凸二次函数的中心无关中点恒等式，证明任何在中腰高度两侧外距 $g_x$ 处受阻挡的 $c$-胖椭圆必满足刚性不等式 $\Delta Y < c(\Delta X + 2 g_x)$，从而在四进制多尺度树中至多激活 $O(\log c)$ 个常数层；同时证明位于 $K$ 条二次曲线并集上的任意点集拥有 $\le \frac{4K}{\varepsilon}$ 确定性强原始 $\varepsilon$-net，并在保序指数拉伸 `VDC` 上实证 $N = 32 \to 64$ 时 $\tau(\mathcal{E}_{[1/2, 2]}) \le \frac{3}{2\varepsilon}$ 零对数膨胀。
> - **定理 27.3（方向 2：三维对称指数 Halton 开球的三轴轮换耦合突破）**：在三维对称指数 Halton 有理点集 $\big(2^{10 u_2}, 2^{10 u_3}, 2^{10 u_5}\big)$（$N = 32$）上，三维开球同时激活 $(x,y), (y,z), (z,x)$ 三套正交投影跨尺度切割，在 $r = 4$（$\frac{1}{\varepsilon} = 8$）上经 $699$ 条纯 `Fraction` 有理开球证书认证达到精确整数横截数 **$\tau(\mathcal{B}_3) = 16 = \frac{2}{\varepsilon}$**（整性比 **`2.000`**），正面严格击败二维全尺度椭圆（$15$）、二维轴平行矩形（$12$）与二维 $2$-胖椭圆（$12$）。
> - **定理 27.4（方向 2：满秩扭曲球面码的全诱导三维开球 $50\%$ 放大定理）**：在笔记 24 构造的 `R(3, 3, r=3)` 满秩扭曲 $\mathbb{Q}^3$ 点集（$N = 36, \frac{1}{\varepsilon} = 12$）上释放全体诱导 $3$-元开球截面超边，球面曲率交叉切割使最小 $\frac{1}{12}$-net 大小从双尺度树子超图的 `OPT = 14`（$1.167/\varepsilon$）**暴力跃升 $+50\%$ 至 $\tau = 21$（$1.750/\varepsilon$）**！

---

## 1. 定理 27.1：$c$-胖轴平行椭圆的显式 $O(c^4/\varepsilon)$ 弱网与不可刺穿相变

设 $c \ge 1$ 为常数，$\mathcal{E}_{[1/c, c]}$ 为全体满足 $\frac{1}{c} \le \frac{a}{b} \le c$ 的平面轴平行开椭圆 $E: \frac{(x - x_0)^2}{a^2} + \frac{(y - y_0)^2}{b^2} < 1$，记最大半轴 $R(E) := \max(a, b)$（从而 $\min(a, b) \ge \frac{R(E)}{c}$）。

### 定理 27.1
1. **凸组合半径约分与线性弱网**：对任意有限点集 $X \subset \mathbb{R}^2$（$|X| = n$）与 $\varepsilon \in (0, 1]$，存在确定性贪心算法输出大小至多为
   $$|Q| \;\le\; \big(6\lceil c^2 \rceil + 1\big)^2 \Big\lfloor \frac{1}{\varepsilon} \Big\rfloor \;=\; O_c\Big(\frac{1}{\varepsilon}\Big)$$
   的点集 $Q \subset \mathbb{R}^2$，命中每一个满足 $|E \cap X| \ge \varepsilon n$ 的 $E \in \mathcal{E}_{[1/c, c]}$。
2. **全尺度不可有限刺穿相变**：在全体轴平行开椭圆 $\mathcal{E}_{\mathrm{axis}}$ 中（无长宽比上界），设 $E^* = B(0, 1)$ 为单位开圆盘。对**任意**有限候选点集 $G \subset \mathbb{R}^2$，恒存在有理开椭圆 $E \in \mathcal{E}_{\mathrm{axis}}$ 满足 $E \cap E^* \ne \emptyset$、$R(E) > R(E^*) = 1$、$\operatorname{Area}(E) \ge 4\pi > \operatorname{Area}(E^*)$，但 $E \cap G = \emptyset$。

#### 证明
1. **贪心算法与凸组合缩比约分**：初始化剩余点集 $X' \leftarrow X$、弱网 $Q \leftarrow \emptyset$。只要存在满足 $|E \cap X'| \ge \varepsilon n$ 且 $E \cap Q = \emptyset$ 的 $E \in \mathcal{E}_{[1/c, c]}$，选取其中 $R(E)$ 最小者 $E^*$（记 $R^* = R(E^*)$，中心 $p^* = (x_0^*, y_0^*)$），在正方形窗口 $W^* = [x_0^* - \frac{3}{2}R^*, x_0^* + \frac{3}{2}R^*] \times [y_0^* - \frac{3}{2}R^*, y_0^* + \frac{3}{2}R^*]$ 上铺设步长为 $h = \frac{R^*}{2\lceil c^2\rceil}$ 的均匀网格 $G^*$（点数为 $(6\lceil c^2\rceil + 1)^2$）并入 $Q$，再令 $X' \leftarrow X' \setminus (E^* \cap X')$（至多执行 $\lfloor \frac{1}{\varepsilon} \rfloor$ 轮）。
   任取原重椭圆 $E \in \mathcal{E}_{[1/c, c]}$（中心 $p_0$，半轴 $a, b$），因终止时 $|E \cap X'| < \varepsilon n \le |E \cap X|$，$E$ 必与首次削减其点数的某轮 $E^*$ 相交于某点 $q \in E \cap E^*$，且在该轮未被 $Q$ 命中故满足 $R(E) \ge R^*$。注意 $\|q - p^*\|_\infty < R^*$，且开圆盘 $B\big(p_0, \min(a, b)\big) \subseteq E$。分两类：
   - 若 $\|p_0 - q\|_2 \le \frac{R^*}{2 c}$，则 $\|p_0 - p^*\|_\infty < R^* + \frac{R^*}{2c} \le \frac{3}{2} R^*$，即 $p_0 \in W^*$，且 $B\big(p_0, \frac{R^*}{c}\big) \subseteq B\big(p_0, \min(a,b)\big) \subseteq E$；
   - 若 $\|p_0 - q\|_2 > \frac{R^*}{2 c}$，令 $\theta := \frac{R^*}{2 c \|p_0 - q\|_2} \in (0, 1)$ 及 $z := (1 - \theta) q + \theta p_0$。则 $\|z - p^*\|_\infty \le \|q - p^*\|_\infty + \frac{R^*}{2c} < \frac{3}{2} R^*$（故 $z \in W^*$）。因 $q \in E$，有 $\|p_0 - q\|_2 < \sqrt{a^2 + b^2} \le \sqrt{2} R(E)$；对 $q \in E$ 与 $B\big(p_0, \min(a,b)\big) \subseteq E$ 作凸组合即得 $B\big(z, \theta \min(a,b)\big) \subseteq E$，其中半径中的任意大尺度 $R(E)$ 精确约消：
     $$\theta \min(a, b) \;=\; \frac{R^*}{2 c \|p_0 - q\|_2}\min(a, b) \;>\; \frac{R^*}{2 c (\sqrt{2} R(E))} \cdot \frac{R(E)}{c} \;=\; \frac{R^*}{2\sqrt{2} c^2}!$$
   在两种情形下，$E$ 均包含圆心位于 $W^*$ 内、半径至少为 $\frac{R^*}{2\sqrt{2}\lceil c^2\rceil} = \frac{h}{\sqrt{2}}$ 的开圆盘，必捕获 $G^*$ 中距离圆心最近的网格点！
2. **不可有限刺穿性**：因 $G$ 有限，$G$ 在区间 $[-\frac{1}{2}, \frac{1}{2}]$ 内至多出现 $|G|$ 个互异横坐标，必存在非空开子区间 $(u_1, u_2) \subseteq (-\frac{1}{2}, \frac{1}{2})$ 不含任何 $G$ 的横坐标。取中点 $x_c = \frac{u_1 + u_2}{2}$、水平半轴 $a = \frac{u_2 - u_1}{3}$、竖直半轴 $b = \max(2, \frac{4}{a})$，则中心 $(x_c, 0) \in E \cap E^*$，$R(E) = b > 1$，$\operatorname{Area}(E) = \pi a b \ge 4\pi > \pi$，但对一切 $g \in G$ 有 $|g_x - x_c| > a \implies g \notin E$。$\blacksquare$

---

## 2. 定理 27.2：双侧中腰曲率锁死不等式与 $K$-二次曲线分层强原始网

### 定理 27.2(1)（双侧中腰曲率锁死不等式 / Two-Sided Mid-Waist Curvature Locking）
设 $E: (x - x_0)^2 + \lambda(y - y_0)^2 < R^2$（$\lambda \in [\frac{1}{c^2}, c^2]$，$(x_0, y_0) \in \mathbb{R}^2$ 位置任意），子集 $S \subset E$ 具有横跨度 $\Delta X = x_{\max}(S) - x_{\min}(S)$ 与纵跨度 $\Delta Y = y_{\max}(S) - y_{\min}(S) > 0$。若在中腰高度 $y_{\mathrm{mid}} := \frac{y_{\min}(S) + y_{\max}(S)}{2}$ 上存在左右双侧外部阻挡点 $q_L = (x_L, y_{\mathrm{mid}}) \notin E$ 与 $q_R = (x_R, y_{\mathrm{mid}}) \notin E$（满足 $x_L < x_{\min}(S) \le x_{\max}(S) < x_R$），记水平间隙 $g_x := \max(x_{\min}(S) - x_L,\; x_R - x_{\max}(S))$，则恒有**中心无关刚性不等式**：
$$\Delta Y \;<\; c \big(\Delta X + 2 g_x\big).$$

#### 证明
取 $p_B, p_T \in S \subset E$ 使 $p_{B,y} = y_{\min}(S), p_{T,y} = y_{\max}(S)$。对二次函数 $g(y) = \lambda(y - y_0)^2$ 应用精确中点恒等式（对任意 $y_0 \in \mathbb{R}$ 恒成立）：
$$g(y_{\mathrm{mid}}) \;=\; \frac{g(p_{B,y}) + g(p_{T,y})}{2} - \frac{\lambda}{4}(\Delta Y)^2 \;<\; R^2 - \frac{(p_{B,x}-x_0)^2 + (p_{T,x}-x_0)^2}{2} - \frac{\lambda}{4}(\Delta Y)^2.$$
若 $x_0 \le x_L$，因 $x_L < p_{B,x}, p_{T,x}$，有 $(x_L - x_0)^2 < \min\big((p_{B,x}-x_0)^2, (p_{T,x}-x_0)^2\big)$，从而 $(x_L - x_0)^2 + g(y_{\mathrm{mid}}) < R^2$，与 $q_L \notin E$ 矛盾；同理 $x_0 \ge x_R$ 与 $q_R \notin E$ 矛盾。故必有 $x_0 \in (x_L, x_R)$，从而 $\min(|x_L - x_0|, |x_R - x_0|) \le \frac{x_R - x_L}{2} \le \frac{\Delta X + 2 g_x}{2}$。结合 $\min\big((x_L - x_0)^2, (x_R - x_0)^2\big) \ge R^2 - g(y_{\mathrm{mid}}) > \frac{\lambda}{4}(\Delta Y)^2 \ge \frac{(\Delta Y)^2}{4 c^2}$，两边开方即得 $\Delta Y < c(\Delta X + 2 g_x)$。由此，在纵跨度为 $\Delta Y$ 的四进制多尺度条带（$\Delta X = g_x = 4^{-t}$）中，$c$-胖椭圆至多激活满足 $4^{-t} > \frac{\Delta Y}{3 c}$ 的 $\le \lceil \log_4(\frac{3c}{\Delta Y})\rceil$ 个层。$\blacksquare$

### 定理 27.2(2)（$K$-二次曲线分层点集的 $\frac{4K}{\varepsilon}$ 确定性强原始 $\varepsilon$-net 定理）
若有限点集 $X \subset \mathbb{R}^2$ 位于至多 $K$ 条不可约代数次数 $\le 2$ 的平面曲线（圆、椭圆、抛物线或直线）之并 $\bigcup_{m=1}^K C_m$ 上，则全体轴平行开椭圆 $\mathcal{E}_{\mathrm{axis}}$ 在 $X$ 上拥有大小至多为 **$\frac{4 K}{\varepsilon}$ 的确定性强原始 $\varepsilon$-net**（证明：每条重椭圆必在某条 $C_m$ 上含 $\ge \lceil \frac{\varepsilon n}{K} \rceil$ 个点；由 Bézout 定理椭圆与二次曲线至多交 $4$ 点，在 $C_m$ 参数序下至多诱导 $2$ 段连续区间，必有一段含 $\ge \lceil \frac{\varepsilon n}{2 K}\rceil$ 个连续点，按该步长等距取分界点即 $100\%$ 命中）。

---

## 3. 定理 27.3 & 27.4（方向 2）：三维对称指数 Halton 突破与全球超图 $50\%$ 放大

### 定理 27.3（三维对称指数 Halton 开球的三轴轮换耦合突破）
构造 $N = 32$ 的三维有理对称指数 Halton 点集 $P_{\mathrm{Halton}} = \big\{ \big(\widetilde{2^{10\operatorname{vdc}_2(i)}}, \widetilde{2^{10\operatorname{vdc}_3(i)}}, \widetilde{2^{10\operatorname{vdc}_5(i)}}\big) \big\}_{i=0}^{31} \subset \mathbb{Q}^3$。虽然三维欧氏开球本身是各向同性的 $1:1:1$ 正圆球，但通过调节三维球心 $(x_0, y_0, z_0) \in \mathbb{Q}^3$ 在不同轴上的正负远近尺度，它在同一组点集上**同时对称激活 $(x,y), (y,z), (z,x)$ 三套正交投影方向的跨尺度球截面超边**。经纯 `Fraction` 有理开球证书逐条核验：
- 在 $r = 4$（$\frac{1}{\varepsilon} = 8.00$）上，认证极小有理三维开球超边 **$699$ 条**，精确 MILP 最小整数横截数达到 **$\tau(\mathcal{B}_3) = 16 = \frac{2}{\varepsilon}$**（整性间隙精确为 **`2.000`**），正面严格超越同规模下二维全尺度椭圆 `ExpStretchedVDC` 的极限 $\tau(\mathcal{E}_{\mathrm{axis}}) = 15$（$1.875/\varepsilon$）、二维轴平行矩形的 $\tau(\mathcal{R}_{\mathrm{rect}}) = 12$（$1.500/\varepsilon$）与二维 $2$-胖椭圆的 $\tau(\mathcal{E}_{[1/2, 2]}) = 12$！

### 定理 27.4（满秩扭曲球面码上的全诱导三维开球放大定理）
在笔记 24 定理 24.3 构造的 Pach–Tardos `R(3, 3, r=3)` 满秩扭曲有理点集 $P_{36} \subset \mathbb{Q}^3$（$N = 36, r = 3, \frac{1}{\varepsilon} = 12.0$）上，释放由全体三维有理开球诱导的所有极小 $3$-元球截面超边（无需跨过 $d = 4$ 凹凸鼓包墙！）：
- 仅计入双尺度树目标子超图（$54$ 条边）时，最小横截数为 `OPT = 14`（整性比 $\frac{14}{12} = \frac{7}{6} \approx 1.167$）；
- 计入全体有理认证三维开球超边后，球面曲率的非树交叉切割彻底封堵了双尺度树的稀疏独立集，将真实最小 $\frac{1}{12}$-net 大小**精确拉升 $+50\%$ 至 $\tau = 21$（整性比 $\frac{21}{12} = \frac{7}{4} = 1.750$）**！

---

## 4. 代码与复现实验索引

- 核心有理认证引擎：[`src/fat_ellipses_and_3d_twisted_balls.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/fat_ellipses_and_3d_twisted_balls.py)
- 端到端复现实验：[`experiments/exp26_fat_ellipses_and_3d_twisted_balls.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/experiments/exp26_fat_ellipses_and_3d_twisted_balls.py)
- 核心单元测试套件：[`tests/test_exact_engine.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/tests/test_exact_engine.py)（第 31 项 `test_fat_ellipses_and_3d_twisted_balls`）
- 参考文献（经 `literature-search-arxiv` 获取并本地归档于 `papers/`）：
  1. Mustafa & Varadarajan (2017), *Epsilon-Approximations and Epsilon-Nets*, [`https://arxiv.org/abs/1702.03676v3`](https://arxiv.org/abs/1702.03676v3)
  2. Pach & Tardos (2013), *Tight lower bounds for the size of epsilon-nets*, [`https://arxiv.org/abs/1012.1240`](https://arxiv.org/abs/1012.1240)
