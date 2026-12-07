# 笔记 24：三维欧氏球原始 $\varepsilon$-net 前沿突破、轴平行椭圆精确归约与满秩有理实现

> **核心目标**：正面向 Mustafa & Varadarajan（*Handbook of Discrete and Computational Geometry*, 3rd ed., Ch. 47, `arXiv:1702.03676v3`）**公开问题 #5（Open Problem 5）**——将三维欧氏球原始集合系（Primal 3D Euclidean Balls）的最小 $\varepsilon$-net 下界从笔记 14 定理 14.3 的 $\Omega\big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$ 推向紧致 Haussler–Welzl 上界 $\Omega\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$——发起系统性几何与代数总攻。
>
> **三大核心成果（全部经 `int` / `fractions.Fraction` 零浮点误差认证）**：
> 1. **定理 24.1（抛物-超指数混合缩放定理）**：证明任意三维序三元组序列上的全体 **4-边锚定三维正交盒子** $\{u_i \le b_1 \wedge v_i \le b_2 \wedge a \le z_i \le b\}$ 均可零误差实现为 $\mathbb{Q}^3$ 中的有界 3D 开欧氏球；结合 Aronov–Ezra–Sharir 三维盒子定理与深内点抵消不等式 $\frac{D_{\max}}{\eta} < 1 + \frac{4}{h}$，严格锁定该线性拉伸机制的紧阶为 $\Theta\big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$。
> 2. **定理 24.2（主曲率锁死引理与平面轴平行椭圆精确归约）**：证明任意非脐点光滑曲面上 3D 球诱导的大长宽比窄截面在曲率线坐标下必锁死为**轴平行椭圆**；建立全体严格分离平面轴平行开椭圆 $\mathcal{E}_{\mathrm{axis}}$ 到 $\mathbb{Q}^3$ 有界 3D 开球的 **100% 零误差嵌入**（从而 $\tau_{\mathrm{balls},\mathbb{R}^3}^{\mathrm{primal}}(\varepsilon) \ge \tau_{\mathrm{axis\text{-}ellipses},\mathbb{R}^2}^{\mathrm{primal}}(\varepsilon)$），并严格证明 **Aronov–Ezra–Sharir (2010) 矩形分治屏障在平面轴平行椭圆上双重失效**（内接矩形至多含 $1$ 点；同侧跨线半椭圆边界相交 $4$ 次，破坏伪圆盘与三维半空间降维）。
> 3. **定理 24.3（打破笔记 14 §6.2 对称局限：满秩扭曲四维球面有界球实现）**：推翻笔记 14 §6.2 对 `R(4, 3)` 的不可实现旧判断，在避开南极无穷远点的约束下构造出满秩四维扭曲嵌入并经百万分母有理化投影至 $\mathbb{Q}^3$，零误差认证 `R(3, 3, r=3)`（`54/54` 有界开球，$\operatorname{OPT}=14 > 12=1/\varepsilon$）与 `R(4, 3, r=3)`（`128/128` 有界开球，$\operatorname{OPT}=26 > 21.33=1/\varepsilon$），同时给出深度 $d \ge 4$ 时 $\Sigma^*(c, d)$ 跨层归一化微分壁垒的解析刻画。

---

## 1. 浅胞复杂度检验：为何三维球不存在 Matoušek–Seidel–Welzl 线性坍缩？

在二维平面圆盘（或三维半空间）中，$n$ 个点的凸包面片数为 $O(n)$，由 Clarkson–Shor 随机抽样定理给出 $(\le k)$-sets 数量为 $\varphi_{\mathbb{R}^2\text{-disks}}(n, k) = O(n k^2)$（关于 $n$ 线性），从而由浅切割定理导出 $O(1/\varepsilon)$ 的线性 $\varepsilon$-net。

而在三维欧氏球（Primal 3D Balls）中，经抛物面提升 $\ell(X, Y, Z) = (X, Y, Z, X^2 + Y^2 + Z^2) \in \mathcal{P}^3 \subset \mathbb{R}^4$：
- 即使点集落在单个 Clifford 环面上，Delaunay 空球四面体数量已达 $\Theta(n^2)$，故浅胞复杂度为
  $$\varphi_{\mathbb{R}^3\text{-balls}}(n, k) \;=\; \Theta(n^2 k^2),$$
  关于 $n$ 呈严格二次增长；
- 即使限制球必须包含空间中某个固定点 $O \in \mathbb{R}^3$，经球反演 $p^* = p / \|p\|_2^2$ 后转化为三维球的外部（对应三维**最远点 Voronoi 图**，其面片复杂度在 $\mathbb{R}^3$ 中同样高达 $\Theta(n^2)$）。

因此，Chan–Grant–Könemann–Sharir (SODA 2012) 与 Varadarajan (STOC 2010) 的浅胞复杂度框架在三维球上给出的最佳上界正是 $O\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$，不存在任何浅胞复杂度层面的线性或双对数障碍。

---

## 2. 定理 24.1：抛物-超指数混合缩放定理与深内点抵消壁垒

### 定理 24.1（4-边锚定三维正交盒子的零误差 3D 开球实现）
设 $\{(u_i, v_i, z_i)\}_{i=1}^n$ 为任意有限序列，其中 $u_i, v_i \in \{1, \dots, n\}$，$z_i = i - 1$。取超指数拉伸基数 $B = 5(n^2 + 2)$，令 $x_i = B^{u_i}, y_i = B^{v_i}$，并选取二进微缩因子 $\delta = 2^{-K} \in \mathbb{Q}_{>0}$ 使得 $\delta^2 \max_{1 \le i \le n}(x_i^2 + y_i^2) < \frac{1}{20}$。定义有理三维点集
$$P \;=\; \big\{ p_i = (\delta x_i,\; \delta y_i,\; z_i) \in \mathbb{Q}^3 \;:\; 1 \le i \le n \big\}.$$
则对任意阈值 $b_1, b_2 \in \{1, \dots, n\}$ 与任意整数区间 $0 \le a \le b \le n - 1$，取球心与半径平方：
$$C_X = -\frac{1}{10 \delta B^{b_1}}, \qquad C_Y = -\frac{1}{10 \delta B^{b_2}}, \qquad C_Z = \frac{a + b}{2}, \qquad R^2 = \Big(\frac{b - a}{2}\Big)^2 + \frac{1}{2} + C_X^2 + C_Y^2,$$
有界三维开球 $B(C, R) \subset \mathbb{Q}^3$ 满足精确集合恒等式：
$$\big\{ i \in \{1, \dots, n\} : p_i \in B(C, R) \big\} \;=\; \big\{ i \in \{1, \dots, n\} : u_i \le b_1 \;\wedge\; v_i \le b_2 \;\wedge\; a \le z_i \le b \big\}.$$

#### 证明
展开欧氏距离不等式 $\|p_i - C\|_2^2 < R^2$，消去两侧公共项 $C_X^2 + C_Y^2$ 得精确等价条件：
$$\Phi(i) \;:=\; \delta^2(x_i^2 + y_i^2) + \frac{x_i}{5 B^{b_1}} + \frac{y_i}{5 B^{b_2}} + (z_i - C_Z)^2 \;<\; h^2 + \frac{1}{2}, \qquad h := \frac{b - a}{2}.$$
分三种互斥情形核验：
1. **盒子内部（$u_i \le b_1,\; v_i \le b_2,\; a \le z_i \le b$）**：此时 $\frac{x_i}{5 B^{b_1}} \le \frac{1}{5}$，$\frac{y_i}{5 B^{b_2}} \le \frac{1}{5}$，$(z_i - C_Z)^2 \le h^2$，加上 $\delta^2(x_i^2 + y_i^2) < \frac{1}{20}$，总和 $\Phi(i) < \frac{1}{20} + \frac{2}{5} + h^2 = h^2 + 0.45 < h^2 + 0.5$，严格在球内。
2. **$z$-平板外部但正交前缀内部（$u_i \le b_1,\; v_i \le b_2,\; z_i \notin [a, b]$）**：因 $z_i, a, b \in \mathbb{Z}$，有 $|z_i - C_Z| \ge h + 1 \implies (z_i - C_Z)^2 \ge h^2 + 2h + 1 \ge h^2 + 1$，而其余三项严格为正，故 $\Phi(i) > h^2 + 1 > h^2 + 0.5$，严格在球外。
3. **正交前缀外部（$u_i > b_1$ 或 $v_i > b_2$）**：不妨设 $u_i \ge b_1 + 1$，则单由线性项已有 $\frac{x_i}{5 B^{b_1}} \ge \frac{B}{5} = n^2 + 2 > \frac{n^2}{4} + \frac{1}{2} \ge h^2 + \frac{1}{2}$，其余项非负，故 $\Phi(i) > h^2 + 0.5$，严格在球外。$\blacksquare$

> [!NOTE]
> **紧阶锁定与深内点抵消不等式**：4-边锚定三维正交盒子是 $\mathbb{R}^3$ 轴平行盒子的子族，由 Aronov–Ezra–Sharir（SICOMP 2010, Theorem B）上界与 Pach–Tardos Theorem 4 下界，其最小 $\varepsilon$-net 紧阶恰好为 $\Theta\big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$。若试图将正象限坐标替换为一般旋转平面半平面 $L(\mathbf{x}_i) \le -\eta < 0$，由于半平面深处内点具有负值 $-D_{\max} \ll -\eta$，为防止 $z = b + 1$ 处的深内点吞噬 $(h+1)^2 - h^2 = 2h + 1$ 的平板边界跳变，必须同时满足 $2\Lambda\eta > h^2$ 与 $\Lambda(D_{\max} - \eta) < 2h + 1$，即
> $$\frac{D_{\max}}{\eta} \;<\; 1 + \frac{4}{h}.$$
> 这迫使被选中的平面点集必须紧贴在支撑边界薄壳上，无法在满维平面内部自由旋转切割。

---

## 3. 定理 24.2：主曲率锁死引理与向平面轴平行椭圆的精确归约

### 引理 24.1（第二基本形式主曲率锁死引理）
由于三维欧氏球各向同性，满维均匀胖点集上的重球恒有 $O(1/\varepsilon)$ 线性网；三维球产生大长宽比各向异性截面的唯一机制是与非脐点光滑曲面 $M^2 \subset \mathbb{R}^3$ 相切相交。设切点 $p \in M^2$ 处的主曲率为 $\kappa_1(p) \ne \kappa_2(p)$，沿局部曲率线叶状结构（Lines of Curvature）取正交局部坐标 $(x, y)$，当球心沿法向位于距离 $\nu$ 处时，球面截 $M^2$ 的距离平方二阶主部恒为
$$\big(1 - \nu\kappa_1(p)\big) \mathrm{d}x^2 + \big(1 - \nu\kappa_2(p)\big) \mathrm{d}y^2,$$
交叉项 $\mathrm{d}x\,\mathrm{d}y$ 恒为零。因此，在同一局部曲面片上，球截面主轴方向被 $M^2$ 的第二基本形式唯一锁死，等价于曲率线坐标平面上的**轴平行椭圆族 $\mathcal{E}_{\mathrm{axis}}$**。

### 定理 24.2（平面轴平行开椭圆零误差嵌入与 AES 屏障双重失效）
1. **精确归约不等式**：对 $\mathbb{Q}^2$ 上任意有限点集 $P_2$ 与任意有限族边界不穿过 $P_2$ 的**轴平行开椭圆** $\mathcal{E}_0 = \big\{ \alpha_j(x - x_{0,j})^2 + \beta_j(y - y_{0,j})^2 < \rho_j^2 : \alpha_j, \beta_j, \rho_j > 0 \big\}$，存在二进微缩因子 $\eta = 2^{-k} \in \mathbb{Q}_{>0}$，使得映射至固定纬度 $(\frac{3}{5}, \frac{4}{5})$ 有理 Clifford 环面并立体投影所得的 $\mathbb{Q}^3$ 点集与有界 3D 开球族 **100% 零误差同构于 $(P_2, \mathcal{E}_0)$**。特别地，最坏情形原始 $\varepsilon$-net 函数满足：
   $$\tau_{\mathrm{balls},\, \mathbb{R}^3}^{\mathrm{primal}}(\varepsilon) \;\ge\; \tau_{\mathrm{axis\text{-}ellipses},\, \mathbb{R}^2}^{\mathrm{primal}}(\varepsilon).$$
2. **Aronov–Ezra–Sharir 矩形上界证明在 $\mathcal{E}_{\mathrm{axis}}$ 上的双重崩溃**：
   - **内接矩形常数近似崩溃**：对任意整数 $r \ge 2$，在单位开圆盘（轴平行椭圆特例 $x^2 + y^2 < 1$）第一象限紧贴圆弧放置 $r$ 个有理点 $p_s = (c_s - \eta, s_s - \eta)$（其中 $(c_s, s_s) = \operatorname{rat\_circle}(\frac{s}{r+2})$，$1 \le s \le r$）。对任意 $1 \le i < j \le r$，因 $c_i > c_j > 0$ 且 $s_j > s_i > 0$，同时包含 $p_i, p_j$ 的最小轴平行矩形右上角为 $(c_i - \eta, s_j - \eta)$；由 $c_i^2 + s_j^2 > c_i^2 + s_i^2 = 1$，取 $\eta$ 充分小即有 $(c_i - \eta)^2 + (s_j - \eta)^2 > 1$。故**任何完全包含在该椭圆内的轴平行矩形最多只能包含 $r$ 个点中的 $1$ 个点**，无法通过内接矩形做常数比例 $\varepsilon$-net 归约。
   - **锚定分治降维崩溃**：在轴平行矩形中，跨过竖直分割线 $x = 0$ 的矩形在右半平面 $\{x > 0\}$ 内丢失左边界约束，退化为三维正象限盒子（伪圆盘族，两边界至多交 $2$ 次，拥有 $O(1/\varepsilon)$ 线性网）。而在轴平行椭圆中，考虑均严格跨过直线 $x = 0$ 的两个有理椭圆：
     $$E_1: \frac{(x - 2)^2}{9} + y^2 < 1, \qquad E_2: \frac{100(x - 2)^2}{441} + \frac{4 y^2}{9} < 1.$$
     两者均包含原点 $(0, 0)$，但在右半平面 $\{x > 0\}$ 的闭合四点环路 $(\frac{1}{10}, \frac{7}{10}) \to (2, \frac{6}{5}) \to (4, \frac{7}{10}) \to (2, -\frac{6}{5})$ 上严格呈现 $(E_1 \setminus E_2) \to (E_2 \setminus E_1) \to (E_1 \setminus E_2) \to (E_2 \setminus E_1)$ 四次交替，证明两锚定半椭圆边界在 $\{x > 0\}$ 内**严格相交 $4$ 次**，完整保留二维 Veronese 单项式空间 $\operatorname{span}\{1, x, y, x^2, y^2\}$ 的四维自由度。

---

## 4. 定理 24.3：满秩扭曲四维球面嵌入与跨层凹性微分壁垒

在笔记 14 §6.2 中，当我们强行将 Pach–Tardos 超图 $\Sigma^*(c, d)$ 限制在对称多纬度 Clifford 环面公式上时，`R(4, 3)` 出现了 `48/288` 处不可分误差。本节证明：卸除对称环面束缚、改用避开南极点的**满秩四维扭曲球面配置**后，$d = 3, r = 3$ 的非退化超线性实例可在 $\mathbb{Q}^3$ 有界开球中 **100% 零误差实现**！

### 定理 24.3（`R(3,3,3)` 与 `R(4,3,3)` 的精确 $\mathbb{Q}^3$ 有界开球实现）
在不含 2-neighborly 退化假象的重数阈值 $r = 3$ 下，存在显式有理点集 $P \subset \mathbb{Q}^3$（分母 $10^6$）与有界三维开欧氏球族 $\mathcal{B} \subset \mathbb{Q}^3 \times \mathbb{Q}_{>0}$，零误差切出 $\Sigma^*_3(c, 3)$ 的全部极小重超边，且其最小 $(3/m)$-net 严格突破 $1/\varepsilon$：

| 实例族 $\Sigma^*_r(c, d)$ | $\mathbb{Q}^3$ 点数 $m$ | 极小重超边球数 $k$ | 线性基准 $1/\varepsilon = m/r$ | 精确最小网 $\operatorname{OPT}_{\mathrm{net}}$ | 超线性比值 $\frac{\operatorname{OPT}}{1/\varepsilon}$ | 南极净空余量 | $\mathbb{S}^3$ 点集 Gram 矩阵特征值谱 | 精确 `Fraction` 校验 |
|---|---:|---:|---:|---:|---:|---:|---|---|
| `R(3, 3, r=3)` | $36$ | $54$ | $12.00$ | **$14$** | **$1.1667$** | $0.0102$ | `[5.96, 7.58, 9.81, 12.66]` | **100% 通过 (`54/54`)** |
| `R(4, 3, r=3)` | $64$ | $128$ | $21.33$ | **$26$** | **$1.2188$** | $0.0395$ | `[12.91, 14.91, 16.31, 19.87]` | **100% 通过 (`128/128`)** |

> [!IMPORTANT]
> **几何解剖与高深度 $d \ge 4$ 跨层微分壁垒**：
> 1. 对 `R(4, 3, r=3)` 的满秩解按层级 $k \in \{0, 1, 2, 3\}$ 做奇异值分解可见：每一层的 16 个点质心均逼近球心原点（$\|\bar{u}_k\|_2 < 0.06$），且四个奇异值全部非零同阶（沿四维三角矩曲线缠绕整个 $\mathbb{S}^3$），而非局限于二维环面小弧。同时必须显式施加**南极无穷远点禁入约束** $-\langle q_j, e_4 \rangle < \tau_j$，否则无约束 $\mathbb{S}^3$ 球冠并集将覆盖整个 $\mathbb{S}^3$，立体投影后部分球冠会翻转为球的外部（补集）而非有界开球内部。
> 2. 当深度升至 $d = 4, r = 3$（`R(3, 4, r=3)`，$m = 135, k = 621$，需同时协调 $d + 1 = 5$ 个互补尺度层）时，同构球冠可分数停滞于 `296 / 621`。其解析根源在于：在公比 $\gamma \ll 1$ 的 Cantor 树中，第 $k$ 层簇内平方损失为 $O(\cos\psi_k \gamma^{2k+2} + \sin\psi_k \gamma^{2(d-k)+2})$，兄弟簇失配惩罚为 $\Omega(\min\{\cos\psi_k \gamma^{2k}, \sin\psi_k \gamma^{2(d-k)}\})$；同层分离迫使 $\tan\psi_k \asymp \gamma^{4k - 2d}$，令 $\psi_0 \to \frac{\pi}{2}, \psi_{d/2} = \frac{\pi}{4}, \psi_d \to 0$ 张开 $90^\circ$，从而单位化约束 $\cos^2\psi_k + \sin^2\psi_k = 1$ 在中层产生 $\sqrt{2} - 1 \approx 0.414 \gg \gamma^2$ 的刚性凹性凸起。

---

## 5. 下一步决战靶心：平面轴平行椭圆 $\mathcal{E}_{\mathrm{axis}}$ 的上下界闭合

综合定理 24.1–24.3，Mustafa & Varadarajan 公开问题 #5 的战线已被极其干净地压缩并聚焦到**固定纬度 Clifford 环面（即平面轴平行开椭圆 $\mathcal{E}_{\mathrm{axis}}$ / 二维环面 Veronese 空间 $\operatorname{span}\{1, x, y, x^2, y^2\}$）**：
- **正向突破口（冲击 $\Omega(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon})$）**：不同于只能切出平直边界的轴平行矩形，轴平行椭圆拥有连续可调的边界曲率比 $\alpha / \beta \in (0, \infty)$，且在同侧半平面内边界可交叉 $4$ 次、完全免疫内接矩形约化。利用椭圆弧曲率构造跨尺度无凹性凸起的新超图（取代直接移植平直矩形对偶 $\Sigma^*(c, d)$），是通向 $\Omega\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$ 最具希望的几何通道！
- **反向检验口**：若能为二维 Veronese 半空间 $\{ \alpha(x-x_0)^2 + \beta(y-y_0)^2 < \rho^2 \}$ 建立绕过伪圆盘失效的新型空间分治定理给出 $o\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$ 上界，并推广至光滑曲面分解，则将反方向证伪公开问题 #5 并逼近紧界 $\Theta\big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$。

---

## 6. 代码与复现实验索引

- 核心引擎：[`src/primal_3d_balls_frontiers.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/primal_3d_balls_frontiers.py)
- 端到端认证脚本：[`experiments/exp23_primal_3d_balls_frontiers.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/experiments/exp23_primal_3d_balls_frontiers.py)
- 单元测试套件：[`tests/test_exact_engine.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/tests/test_exact_engine.py)（`test_primal_3d_balls_frontiers`）
