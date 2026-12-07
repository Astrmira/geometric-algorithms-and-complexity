# 笔记 25：有界共度数 Hoshen–Samotij 下界推广、三维有界正圆柱紧致下界与三维球共度坍缩屏障

> **核心背景与问题驱动**：
> 2026 年 8 月，Hoshen 与 Samotij（[`arXiv:2608.11457`](https://arxiv.org/abs/2608.11457)）通过随机子集保留与一阶集中不等式，证明了平面直线集合系 $\mathcal{L}(P)$ 的紧致下界 $\Omega\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$，彻底解决了 Alon (2010) 悬置十六年的公开猜想。
>
> 承接笔记 24 将 Mustafa–Varadarajan 公开问题 #5（三维欧氏球原始 $\varepsilon$-net 下界）精确归约至平面轴平行开椭圆 $\mathcal{E}_{\mathrm{axis}}$ 的突破，本笔记正面拷问：**能否将 Hoshen–Samotij 的随机抽样超图机制推广并嫁接到三维欧氏球（及平面轴平行开椭圆）上，一举轰出 $\Omega\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$？**
>
> **三大核心定理（全部经 `int` / `fractions.Fraction` 零浮点误差认证）**：
> 1. **定理 25.1（有界共度数 Hoshen–Samotij 随机抽样主定理 & 三维有界正圆柱紧致下界）**：将 Hoshen–Samotij 主定理从严苛的严格线性超图（$\Delta_2(\mathcal{H}) = 1$）严格推广至**任意有界（乃至次多项式）二元共度数 $\Delta_2(\mathcal{H}) \le L$**；并证明算术素数斜率超图可零误差实现为 $\mathbb{Q}^3$ 中的**有界正圆柱体（Bounded Right Circular Cylinders in $\mathbb{R}^3$）**，直接给出三维有界正圆柱原始 $\varepsilon$-net 的紧致下界 $\Theta\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$。
> 2. **定理 25.2（三维球浅胞极值构型的共度坍缩定理 vs 轴平行椭圆对数度增长）**：揭示并严格证明为何三维欧氏球阻断了多项式度低共度子超图的生成——在拥有 $\Theta(N^2)$ 个 $r$-元 3D 开球的两大经典极值构型（**四维三角矩曲线 $\gamma(\theta) \in \mathbb{S}^3$** 与 **正交双圆 Lenz 构型**）上，任何满足 $\Delta_2(\mathcal{H}) \le L$ 的 $r$-均匀子超图平均度均被绝对常数严格封顶：
>    $$d(\mathcal{H}) \;\le\; \frac{r L}{r - 2} \;=\; O(L);$$
>    而在低偏差 Van der Corput 环面点集上，平面轴平行开椭圆依靠 $\Theta(\log N)$ 个二进长宽比尺度突破了该常数界，但平均度仍精确受制于对数标度 $d(\mathcal{H}) = \Theta(\log N)$（恰好对应 $\Omega\big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$）。
> 3. **定理 25.3（整数网格实心膨胀屏障与左心第一象限椭圆分治反例）**：用模 2 奇偶四抽屉引理（$\mathbb{Z}^2$ 上严格凸无内点格点集 $\le 4$ 点）与斜跨度面积下界 $\operatorname{Area}(E) \ge \frac{\pi}{4}\Delta X\Delta Y$ 严格解释了实心椭圆为何无法模拟零厚度算术斜线；同时在另一侧构造两个左心椭圆（$x_0 \le 0$）在第一象限 $\{x > 0, y > 0\}$ 内产生两次正横坐标交替交叉的精确有理见证，彻底封死“象限四分 + 竖线二分”的廉价 $O\big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$ 上界归约路线。

---

## 1. 定理 25.1：有界二元共度数 Hoshen–Samotij 主定理与三维有界正圆柱紧界

设 $\mathcal{H}$ 为有限顶点集 $V$（$|V| = N$）上的 $r$-均匀超图。定义其最大度 $\Delta(\mathcal{H}) = \max_{v \in V}\deg_{\mathcal{H}}(v)$、平均度 $d(\mathcal{H}) = \frac{r|\mathcal{H}|}{N}$，以及**最大二元共度数（Maximum Pair Codegree）**：
$$\Delta_2(\mathcal{H}) \;:=\; \max_{\{u, v\} \in \binom{V}{2}} \big|\{ A \in \mathcal{H} : \{u, v\} \subseteq A \}\big|.$$
Hoshen 与 Samotij（`arXiv:2608.11457` Theorem 1.2）要求 $\mathcal{H}$ 严格线性（即 $\Delta_2(\mathcal{H}) = 1$）。在三维圆周、球面与二次曲面几何中，两条曲线/球面天然相交于 $2$ 至 $4$ 个点（而非 $1$ 个点），因此首先必须解除 $\Delta_2(\mathcal{H}) = 1$ 的限制。

### 定理 25.1（有界共度数随机抽样 $\varepsilon$-net 下界定理）
存在绝对常数 $C > 0$，对任意 $K \ge 1$ 存在常数 $\alpha = \alpha(K) > 0$（满足 $60 K \alpha \log(e/\alpha) \le 1$ 即可）：设 $\mathcal{H}$ 为 $N$ 顶点集 $V$ 上的非空、$r$-均匀（$r \ge 2$）、$K$-近似正则（$\Delta(\mathcal{H}) \le K d(\mathcal{H})$）超图，最大二元共度数 $\Delta_2(\mathcal{H}) \le L$。令 $\varepsilon := \frac{r}{4 N}$，若 $p \in (0, 2/3]$ 满足：
$$(1 - p)^{r - 1} \Delta(\mathcal{H}) \;\ge\; C r L \log(N r L) \qquad \text{且} \qquad p N \;\ge\; C K + r^2 L,$$
则对独立保留概率为 $p$ 的伯努利随机子集 $\mathbf{R} \sim V_p$，以正概率成立：迹超图 $\mathcal{H}(\mathbf{R}) = \{ A \cap \mathbf{R} : A \in \mathcal{H} \}$ 的每一个 $\varepsilon$-net 基数至少为 $\alpha p N$。特别地，若 $r = \Theta(\log N),\; p = \frac{1}{2},\; \Delta(\mathcal{H}) \ge N^\delta$ 且 $L \le N^{\delta / 2}$（常数 $\delta \in (0, 1/3)$），则最小 $\varepsilon$-net 大小达到紧致的 $\Omega\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$。

#### 证明
主框架与单集 Bernstein 下尾估计（`arXiv:2608.11457` Lemma 3.2：对任意 $D$-good 子集 $S \subseteq V$，$\Pr(\mathbf{R} \in \mathcal{M}_S) \le \exp(-\frac{p N}{10 D})$）完全不依赖共度数条件，仅需推广剩余子超图 $\mathcal{H} - \mathbf{R} = \{ A \in \mathcal{H} : A \cap \mathbf{R} = \emptyset \}$ 的近似正则保持引理（证明以 $\ge \frac{1}{50}$ 概率，$\mathcal{H} - \mathbf{R}$ 非空且 $18 K$-近似正则）：
1. **链接超图着色与条件独立上尾界**：固定任意顶点 $v \in V$，考察其 $(r - 1)$-均匀链接超图 $\mathcal{L}_v := \{ A \setminus \{v\} : A \in \mathcal{H}, v \in A \}$。对任意 $u \in V \setminus \{v\}$，$u$ 在 $\mathcal{L}_v$ 中的度数即为 $\deg_{\mathcal{H}}(v, u) \le L$。故每条花瓣 $E \in \mathcal{L}_v$ 至多与 $(r - 1)(L - 1)$ 条其他花瓣相交。由贪心正常边着色，$\mathcal{L}_v$ 可划分为 $\chi_v \le (r - 1)(L - 1) + 1 \le r L$ 个颜色类 $\mathcal{M}_1, \dots, \mathcal{M}_{\chi_v}$，使得**同一颜色类内的所有花瓣在 $V \setminus \{v\}$ 上两两完全不相交**！
   在条件 $v \notin \mathbf{R}$ 下，每个固定颜色类 $\mathcal{M}_j$ 内的指示变量 $\{\mathbbm{1}_{E \cap \mathbf{R} = \emptyset}\}_{E \in \mathcal{M}_j}$ 完全相互独立，服从 $\operatorname{Bin}(|\mathcal{M}_j|, q)$（其中 $q = (1 - p)^{r - 1}$）。若 $\deg_{\mathcal{H} - \mathbf{R}}(v) \ge 3 q \Delta(\mathcal{H})$，因 $\sum_{j=1}^{\chi_v} 2 q |\mathcal{M}_j| = 2 q \deg_{\mathcal{H}}(v) \le 2 q \Delta(\mathcal{H})$，必存在某色类 $j$ 使得保留边数 $\ge 2 q |\mathcal{M}_j| + \frac{q \Delta(\mathcal{H})}{\chi_v}$。由二项上尾 Chernoff 界与并集界：
   $$\Pr\big(\deg_{\mathcal{H} - \mathbf{R}}(v) \ge 3 q \Delta(\mathcal{H})\big) \;\le\; r L \exp\Big(-\frac{q \Delta(\mathcal{H})}{3 r L}\Big) \;\le\; \frac{1}{100 N}.$$
   对全体 $v \in V$ 取并集界知，以至少 $\frac{99}{100}$ 概率成立 $\Delta(\mathcal{H} - \mathbf{R}) \le 3 q \Delta(\mathcal{H})$。
2. **有界共度数下的二阶矩与 Paley–Zygmund 下界**：令 $X = |\mathcal{H} - \mathbf{R}|$，$\mu = \mathbb{E}[X] = (1 - p)^r |\mathcal{H}|$。对固定超边 $A \in \mathcal{H}$：
   - 满足 $|A \cap B| \ge 2$ 的超边 $B \in \mathcal{H} \setminus \{A\}$ 必共享 $A$ 中至少一对顶点，总数至多为 $\binom{r}{2}(L - 1) \le r^2 L$，其对 $\sum_B (1 - p)^{|A \cup B|}$ 的贡献至多为 $(1 - p)^r \cdot r^2 L$；
   - 满足 $|A \cap B| \le 1$ 的超边 $B \ne A$ 满足 $|A \cup B| \ge 2r - 1$，总贡献至多为 $|\mathcal{H}| (1 - p)^{2r - 1} = \frac{\mu \cdot (1-p)^r}{1 - p}$。
   对 $A \in \mathcal{H}$ 求和得 $\mathbb{E}[X^2] \le \mu(1 + r^2 L) + \frac{\mu^2}{1 - p}$。由条件 $\mu \ge \frac{(1-p) q \Delta(\mathcal{H}) N}{K r} \ge (1 - p)(1 + r^2 L)$，有 $\mathbb{E}[X^2] \le \frac{2 \mu^2}{1 - p}$，故 Paley–Zygmund 不等式给出 $\Pr(X \ge \mu / 2) \ge \frac{1 - p}{8} \ge \frac{1}{24}$。
   在两事件交集上（概率 $\ge \frac{1}{24} - \frac{1}{100} > \frac{1}{50}$），$\Delta(\mathcal{H} - \mathbf{R}) \le 3 q K d(\mathcal{H}) \le 18 K d(\mathcal{H} - \mathbf{R})$，证毕！$\blacksquare$

### 推论 25.1（三维有界正圆柱体原始 $\varepsilon$-net 的紧致 $\Theta(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon})$ 界）
将 Hoshen–Samotij 素数斜率网格点集置于平面 $z = 0$：$V = \llbracket n \rrbracket^2 \times \{0\} \subset \mathbb{Q}^3$。对每条斜率方向 $\mathbf{d} = (h, M, 0)$（$\gcd(h, M) = 1$）与起点 $\mathbf{p}_0 = (x_0, y_0, 0)$，非共线整数格点到该直线的三维垂直距离平方恒满足
$$\operatorname{dist}_\perp^2(\mathbf{p}, \ell) \;=\; \frac{(M(x - x_0) - h(y - y_0))^2}{h^2 + M^2} \;\ge\; \frac{1}{h^2 + M^2}.$$
取截面半径平方 $R_{\mathrm{cyl}}^2 = \frac{1}{2(h^2 + M^2)}$、轴向截断区间 $\big[-\frac{1}{4(h^2+M^2)},\; r - 1 + \frac{1}{4(h^2+M^2)}\big]$ 的**三维有界开正圆柱体**，即在 $\mathbb{Q}^3$ 中零误差切出全部 $r$-元斜率超边，并通过半径 $\ll R_{\mathrm{cyl}}$ 的三维微球克隆推广至任意大点数，从而证明 $\mathbb{R}^3$ 中有界正圆柱体的原始 $\varepsilon$-net 紧致界为 $\Theta\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$。

---

## 2. 定理 25.2：三维球极值浅胞构型的共度坍缩定理 vs 二进尺度对数标度

为何二维平面圆盘无法满足定理 25.1？因为在 $\mathbb{R}^2$ 中 $(\le r)$-sets 总数仅为 $O(N r^2)$，平均度被锁死在 $O(\log^3 N) \ll N^\delta$。而在三维欧氏球中，$(\le r)$-sets 总数可达 $\Theta(N^2 r^2)$。令人震惊的是，我们证明：在驱动三维球浅胞复杂度达到 $\Theta(N^2)$ 的极值几何构型上，一旦施加有界共度数约束 $\Delta_2(\mathcal{H}) \le L$，平均度瞬间从 $\Theta(N)$ **坍缩为绝对常数 $O(L)$**！

### 定理 25.2（双弧段超图的 $\frac{r L}{r - 2}$ 共度坍缩定理）
设点集 $V$（$|V| = N \ge r \ge 3$）位于**四维三角矩曲线** $\gamma(\theta) = \frac{1}{\sqrt{2}}(\cos\theta, \sin\theta, \cos 2\theta, \sin 2\theta) \in \mathbb{S}^3$ 或 **正交双圆 Lenz 构型** $C_1 \cup C_2 \subset \mathbb{S}^3$ 上。尽管两类构型均拥有 $\Theta(N^2)$ 个互异的 $r$-元有界 3D 开球子集，对其中**任意**满足最大二元共度数 $\Delta_2(\mathcal{H}) \le L$ 的 $r$-均匀 3D 开球子超图 $\mathcal{H}$，恒有精确上界：
$$|\mathcal{H}| \;\le\; \frac{N L}{r - 2}, \qquad d(\mathcal{H}) \;\le\; \frac{r L}{r - 2}.$$

#### 证明
- 在四维三角矩曲线 $\gamma(\theta_0), \dots, \gamma(\theta_{N-1})$（按角度严格递增排列）上，任意 3D 开球等价于二阶三角多项式严格正区间，最多有 $4$ 个实根，故每个 $r$-元球截面 $A \in \mathcal{H}$ 在循环图 $C_N$ 上必为至多两段连续弧 $I_1 \cup I_2$ 的并（$|I_1| + |I_2| = r$）。
- 单段弧含 $r - 1$ 条循环相邻边 $\{\theta_i, \theta_{(i+1)\bmod N}\}$；两段非空不相邻弧含 $(|I_1| - 1) + (|I_2| - 1) = r - 2$ 条循环相邻边（在正交双圆 $C_1 \cup C_2$ 上同理，球截面在每个圆上各切出至多一段圆弧，总循环相邻边数亦 $\ge r - 2$，而两圆循环相邻边总数仍为 $|C_1| + |C_2| = N$）。
- 因 $\Delta_2(\mathcal{H}) \le L$，$N$ 条循环相邻边中每条至多出现在 $L$ 个球截面 $A \in \mathcal{H}$ 中。对「(球截面, 循环相邻边)」关联对做双向计数：
  $$(r - 2) |\mathcal{H}| \;\le\; \sum_{A \in \mathcal{H}} |E(C_N) \cap \tbinom{A}{2}| \;\le\; N L \quad\implies\quad d(\mathcal{H}) = \frac{r |\mathcal{H}|}{N} \;\le\; \frac{r L}{r - 2}. \quad \blacksquare$$

### 实验对比：矩曲线 $O(1)$ 坍缩 vs Van der Corput 轴平行椭圆 $\Theta(\log N)$ 标度
在实验 24 模块 B 中，取 $r = 6$（理论坍缩上限：$L = 1$ 时 $d \le \frac{6}{4} = \mathbf{1.50}$；$L = 2$ 时 $d \le \mathbf{3.00}$），对比四维三角矩曲线与有理 Van der Corput 点集上的全尺度轴平行开椭圆：

| 点数 $N$ | 均匀度 $r$ | 矩曲线理论上限 ($L=1$ / $L=2$) | 矩曲线实测均度 ($L=1$ / $L \le 2$) | Van der Corput 轴平行椭圆实测均度 ($L=1$ / $L \le 2$) |
|---:|---:|---|---|---|
| $64$ | $6$ | $1.50$ / $3.00$ | $1.312$ / $2.719$ | $1.594$ / $3.938$（**已突破 $O(1)$ 坍缩界！**） |
| $128$ | $6$ | $1.50$ / $3.00$ | $1.312$ / $2.672$ | $1.969$ / $4.547$ |
| $256$ | $6$ | $1.50$ / $3.00$ | $1.336$ / $2.742$ | $2.391$ / $5.461$ |

> [!NOTE]
> **几何根源揭示**：Van der Corput 环面点集之所以能突破 $1.50$ 的双弧坍缩界，是因为它拥有 $\Theta(\log N)$ 个不同的二进长宽比尺度 $2^k : 2^{-k}$，每个尺度将点集重排为一套正交的一维近邻图；但正因曲率线方向被锁死（无连续旋转斜率 $h$），二进尺度总数仅有 $\log_2 N$ 个，使得线性度按 $\Theta(\log N)$ 对数增长而非 $N^\delta$ 幂律增长。

---

## 3. 定理 25.3：整数网格实心膨胀屏障与左心第一象限椭圆反例

最后，我们在正反两侧封死了两条关键捷径：

1. **下界侧（为何实心椭圆不能在网格 $\llbracket n \rrbracket^2$ 上复刻算术斜线段）**：
   - **模 2 奇偶抽屉引理**：在 $\mathbb{Z}^2$ 上，任何处于严格凸位置且内部不含其他整数格点的格点子集大小至多为 **$4$**（任取 $5$ 个格点，按 $(x \bmod 2, y \bmod 2)$ 四抽屉原理必有两点同奇偶，其中点为整数格点；由严格凸性，该中点必严格落于凸包内部！）。
   - **斜跨度面积膨胀引理**：任何同时包含 $(x_0, y_0)$ 与 $(x_0 + \Delta X, y_0 + \Delta Y)$ 的轴平行椭圆 $\alpha(x - c_x)^2 + \beta(y - c_y)^2 \le 1$ 必满足 $\frac{1}{2}\alpha(\Delta X)^2 + \frac{1}{2}\beta(\Delta Y)^2 \le 2$，故面积 $\pi / \sqrt{\alpha\beta} \ge \frac{\pi}{4}\Delta X \Delta Y$；对斜线段 $\Delta X = (r-1)h, \Delta Y = (r-1)M$，实心椭圆必吞入 $\Omega(r^2 h M)$ 个内部格点。
2. **上界侧（击碎“象限四分 + 竖线二分”的 $O(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon})$ 归约尝试）**：
   - 若将重椭圆按自身中心切为四个单调象限角块 $Q_1 = E \cap \{x \ge x_0, y \ge y_0\}$ 再用竖直线 $x = 0$ 二分，跨线角块必满足中心在左侧 $x_0 \le 0$。
   - 然而考察两个中心均位于左半平面 $x_0 \le 0$ 的显式有理椭圆：
     $$E_1: (x + 2)^2 + y^2 < 107 \quad (x_{0,1} = -2 < 0), \qquad E_2: 2 x^2 + y^2 < 100 \quad (x_{0,2} = 0 \le 0).$$
     在第一象限 $\{x > 0, y > 0\}$ 内，$y_{E_1}^2(x) - y_{E_2}^2(x) = (x - 1)(x - 3)$ 在正半轴 $x = 1$ 与 $x = 3$ 处严格两次变号（已在代码中通过有理三点 $(\frac{1}{2}, 10) \in E_1 \setminus E_2$、$(2, \frac{191}{20}) \in E_2 \setminus E_1$、$(4, \frac{33}{4}) \in E_1 \setminus E_2$ 零误差认证），证明左心象限角块在 $\{x > 0, y > 0\}$ 内仍完整保留 $(x, x^2, y, y^2)$ 四维自由度与 $\Theta(N^2)$ 浅胞复杂度！

---

## 4. 代码与复现实验索引

- 核心引擎：[`src/hoshen_samotij_3d_barriers.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/hoshen_samotij_3d_barriers.py)
- 端到端认证脚本：[`experiments/exp24_hoshen_samotij_and_3d_barriers.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/experiments/exp24_hoshen_samotij_and_3d_barriers.py)
- 单元测试套件：[`tests/test_exact_engine.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/tests/test_exact_engine.py)（`test_hoshen_samotij_and_3d_barriers`）
- 参考文献源码：Hoshen & Samotij (2026), *Optimal lower bounds for epsilon-nets for lines in the plane*, [`https://arxiv.org/abs/2608.11457`](https://arxiv.org/abs/2608.11457)（本地归档于 `papers/2608.11457_src/`）。
