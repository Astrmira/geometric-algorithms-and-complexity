# 笔记 28：二维 $c$-胖椭圆的对偶子对数相变与空心壳层对抗反超，以及三维主宰轴三扇区耦合与二元康托尔 $12$ 倍常数提升定理

> **核心研究目标（双线深水区收官）**：
> 承接笔记 27 的两道核心前哨问题（对照 Mustafa & Varadarajan 综述 [`arXiv:1702.03676v3`](https://arxiv.org/abs/1702.03676v3) 与 Pach & Tardos [`arXiv:1012.1240`](https://arxiv.org/abs/1012.1240)），本笔记给出正反彻底闭环的**四大主定理**（全部经 Python `int` / `fractions.Fraction` 零浮点误差认证）：
> 1. **定理 28.1（方向 1：全尺度椭圆对偶 $\Theta(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon})$ 紧界 vs $c$-胖椭圆对偶 $O_c(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon})$ 相变定理）**：构造三十二进制（base-$32$）真空护城河编码 $\{0,1,2,3\} \mapsto \{2, 8, 14, 20\}$，消除外接椭圆 $\sqrt{2}$ 四角鼓肚干扰，在 $\mathbb{Q}^2$ 中将 Pach–Tardos $\Sigma^*(4, d)$ 零误差同构实现为全尺度轴平行开椭圆对偶超图（实测 `d=3, r=2` 时 $4096$ 个见证点 $100\%$ 吻合，对偶 $\operatorname{OPT} = 43 \ge 40$）；反之，一旦施加有界长宽比约束 $c$，由 Efrat 胖凸体并集复杂度界 $\kappa(m) = O_c(\lambda_6(m)\log^2 m \log\log m)$，对偶 $\varepsilon$-net 无条件坍缩至 $O_c\big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$。
> 2. **定理 28.2（方向 1：准均匀核吸附 $O(c^4/\varepsilon)$ 强原始网转化 vs 空心壳层对抗反超定理）**：
>    - 在局部微格非空的准均匀/内缩核厚点集上，将定理 27.1 的贪心弱网吸附至每个非空微格内的真实数据点，给出大小 $\le (12\lceil c^2\rceil)^2 \lfloor \frac{1}{\varepsilon}\rfloor = O_c(\frac{1}{\varepsilon})$ 的确定性强原始 $\varepsilon$-net；
>    - 在一般点集上，先构造严格凸位置 $16$ 边形有理顶点被单圆盘切出 $8$ 段不连通弧的显式见证（证伪天真单层洋葱凸剥离 $2$-弧假设）；进而通过多尺度空心壳层对抗搜索构造并有理化 $N = 32$ 极值点集，经纯 `Fraction` 核验证明 $\tau(\mathcal{E}_{[1/2, 2]})$ 在 $r=3$ 达 **$17 > 16$**（$\tau\varepsilon = 1.594$）、在 $r=4$ 达 **$13 > 12$**（$\tau\varepsilon = 1.625$），不仅推翻 $\tau\varepsilon \le \frac{3}{2}$ 的表观假猜想，更在有限规模上正面反超二维轴平行矩形在 `VDC` 极值点集上的横截数！
> 3. **定理 28.3（方向 2：$\mathbb{S}^3$ 五维线性秩屏障与三维 $(2,3,5)$-Halton 的“主宰轴三扇区自动切换”定理）**：
>    - 严格证明三维球提升函数空间 $\mathcal{V}_{\mathrm{ball}, 3} = \operatorname{span}\{1, x, y, z, x^2+y^2+z^2\}$ 维数为 $5$，而全局独立解耦两套二维全椭圆需要维数 $7$；
>    - 揭示三维对称指数 $(2,3,5)$-Halton 点集突破该线性秩壁垒的非线性机理：单个二次范数项 $B^{2 u_1} + B^{2 u_2} + B^{2 u_3}$ 在互素基底均匀填充的三个严格主扇区 $\Omega_k = \{ u_k \ge \max_{j \ne k} u_j + 2 \}$（$k=1,2,3$）内**分片自动切换身份为 $B^{2 u_k}$**，闭式零误差同时实现三套轮换方向的四边锚定盒（实测 $N=36$ 实现 `(52, 51, 62)` 个四边盒，且全诱导三维球横截数 `21` 严格放大单轴四边盒最大横截数 `16`）。
> 4. **定理 28.4（方向 2：大基数二元康托尔零损耗全同构定理——渐近下界前导常数提升 $12$ 倍）**：利用基数 $B_{\mathrm{cantor}} = 4 n + 2$ 下的二元康托尔映射 $x_i = \sum_{s=1}^T (B_{\mathrm{cantor}} - 1) d_i^{(s)} B_{\mathrm{cantor}}^{-s}$（$d_i^{(s)} \in \{0, 1\}$ 保持公平二进制硬币与 $2^{t-1}$ 桶数，零概率损耗、无需裁剪短窗口！），将全部二进条带矩形 $100\%$ 零误差一一同构映射为平面有理轴平行开椭圆及 Clifford $\mathbb{Q}^3$ 有界三维开球（实测 `125/125` 全同构），将二维全椭圆与三维欧氏球的渐近原始 $\varepsilon$-net 下界精确常数提升至与 Pach–Tardos 平直矩形完全相等的 $\big(\frac{1}{10} - o(1)\big)\frac{1}{\varepsilon}\log_2\log_2\frac{1}{\varepsilon}$！

---

## 1. 定理 28.1：对偶集系的长宽比子对数相变定理

### 定理 28.1
1. **全尺度轴平行开椭圆对偶紧下界**：对偶范围空间 $(\mathcal{E}_{\mathrm{axis}}, (\mathbb{R}^2)^*)$ 的最小对偶 $\varepsilon$-net 大小满足紧界 $\Theta\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$。
   - **三十二进制护城河同构证明**：在 Pach–Tardos 四元字母表 $[4] = \{0, 1, 2, 3\}$ 的双尺度树 $\mathcal{R}(4, d)$ 中，定义单射数字映射 $\phi: (0, 1, 2, 3) \mapsto (2, 8, 14, 20)$ 并置于基数 $M = 32$ 下：$\widehat{w} := \sum_{s=1}^{|w|} \phi(w_s) 32^{-s}$。对每个树节点 $(k, u, v)$（$u_{|u|} = v_{|v|}$），构造中心在 $\big(\widehat{u} + \frac{11}{31} 32^{-k},\; \widehat{v} + \frac{11}{31} 32^{k-d}\big)$、半轴为 $A = 32^{-k},\; B = 32^{k-d}$ 的有理轴平行开椭圆 $E^k_{u, v}$。对任意字对 $(w_x, w_y) \in [4]^d \times [4]^d$，取平面见证点 $p(w_x, w_y) = (\widehat{w_x} + \frac{11}{31} 32^{-d},\; \widehat{w_y} + \frac{11}{31} 32^{-d})$：
     - 若 $w_x$ 以 $u$ 为前缀且 $w_y$ 以 $v$ 为前缀，因尾缀值落入 $[\frac{2}{31} 32^{-k}, \frac{20}{31} 32^{-k}]$，见证点偏离中心至多 $\frac{9}{31} 32^{-k} < \frac{A}{3}$（纵轴同理 $< \frac{B}{3}$），故椭圆值 $< \frac{1}{9} + \frac{1}{9} = \frac{2}{9} < 1$（严格覆盖）；
     - 若前缀失配，在首个分歧位 $s \le k$ 处坐标差至少为 $\big(6 - \frac{18}{31}\big) 32^{-s} > 5 \cdot 32^{-k} = 5 A$，故椭圆值 $> 25 > 1$（严格排斥）。
     因此 $\{E^k_{u, v}\}$ 在见证点集上 $100\%$ 零误差复现 $\Sigma^*(4, d)$，直接继承 Pach–Tardos 定理 1 的 $\frac{1}{12\varepsilon}\log_2\frac{1}{\varepsilon}$ 下界。
2. **$c$-胖轴平行椭圆对偶子对数坍缩**：对任意固定常数 $c \ge 1$，任意 $m$ 个 $c$-胖轴平行椭圆均为平面 $\alpha(c)$-胖凸体且两两边界至多交 $4$ 点。由 Efrat (2005) 胖凸体并集复杂度定理，其并集边界复杂度为 $\kappa(m) = O_c\big(\lambda_6(m)\log^2 m \log\log m\big)$，故对偶浅胞复杂度满足 $\varphi_{\mathrm{dual}}(m) = \frac{\kappa(m)}{m} = O_c\big(2^{O(\alpha(m)^2)}\log^2 m \log\log m\big)$。代入 Varadarajan–CGKS 定理（Mustafa & Varadarajan Theorem 47.4.4），其对偶 $\varepsilon$-net 大小无条件坍缩至
   $$O_c\Big(\frac{1}{\varepsilon}\log\varphi_{\mathrm{dual}}\big(\frac{1}{\varepsilon}\big)\Big) \;=\; O_c\Big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\Big). \quad \blacksquare$$

---

## 2. 定理 28.2：局部核吸附强网转化与一般点集空心壳层对抗反超

1. **贪心弱网向强原始网的局部核吸附转化**：在定理 27.1 的每轮窗口 $W^* = [x_0^* - \frac{3}{2}R^*, x_0^* + \frac{3}{2}R^*]^2$ 中，因任意相交且 $R(E) \ge R^*$ 的 $c$-胖椭圆均包含半径为 $\rho_0 = \frac{R^*}{2\sqrt{2} c^2}$ 的内圆盘 $B(z_E, \rho_0) \subseteq E$，将 $W^*$ 划分为边长 $\frac{R^*}{4 c^2} < \sqrt{2}\rho_0$ 的 $(12 c^2)^2$ 个微格。只要包含 $z_E$ 的微格内非空（例如准均匀点集或满足内缩核非空的厚重椭圆），从每个非空微格任选 $1$ 个真实数据点 $p \in X$ 即构成大小 $\le (12\lceil c^2\rceil)^2 \lfloor \frac{1}{\varepsilon}\rfloor = O_c(\frac{1}{\varepsilon})$ 的强原始 $\varepsilon$-net（实测 $N=100$ 准均匀抖动点集上 `64` 点 `100%` 命中全部 `123` 条重椭圆）。
2. **严格凸位置多弧见证与空心壳层对抗反超**：
   - 在严格逆时针凸位置的 $16$ 个有理顶点（奇顶点半径 $1$、偶顶点半径 $\frac{995}{1000} > \cos\frac{\pi}{8}$）上，开圆盘 $x^2 + y^2 < (\frac{998}{1000})^2$ 精确切出 $8$ 段不连通单点弧，证明单层洋葱凸壳剥离在未限制代数次数时不能保证有界弧段数；
   - 在无均匀假设的一般平面点集 $N = 32$ 上，通过多尺度对抗进化构造空心壳层有理点集 $P_{\mathrm{adv}} \subset \mathbb{Q}^2$，经纯 `Fraction` $2$-胖椭圆参数逐条核验：
     - $r = 3$（$\frac{1}{\varepsilon} = 10.67$）：有理认证极小 $2$-胖椭圆超边 `157` 条，精确 MILP 横截数 **$\tau(\mathcal{E}_{[1/2, 2]}) = 17$**（$\tau\varepsilon = \mathbf{1.594} > 1.500$），正面反超二维轴平行矩形在 `VDC` 上的 `16`；
     - $r = 4$（$\frac{1}{\varepsilon} = 8.00$）：有理认证极小 $2$-胖椭圆超边 `203` 条，精确 MILP 横截数 **$\tau(\mathcal{E}_{[1/2, 2]}) = 13$**（$\tau\varepsilon = \mathbf{1.625} > 1.500$），正面反超二维轴平行矩形在 `VDC` 上的 `12`！

---

## 3. 定理 28.3：五维线性秩屏障与主宰轴三扇区自动切换耦合定理

1. **五维线性张成秩屏障**：在 $\mathbb{Q}^3$ 上，$\dim\operatorname{span}\{1, x, y, z, x^2+y^2+z^2\} = 5$，而独立控制两套共享纵轴的全尺度椭圆 $\{ \alpha_1(u_1 - c_1)^2 + \gamma_1(u_3 - c_3)^2 < \rho_1^2 \}$ 与 $\{ \alpha_2(u_2 - c_2)^2 + \gamma_2(u_3 - c_3)^2 < \rho_2^2 \}$ 要求包含 $7$ 个线性独立函数 $\{1, u_1, u_1^2, u_2, u_2^2, u_3, u_3^2\}$（精确有理高斯消元验证秩 $5 < 7$），故不存在全局线性解耦嵌入。
2. **主宰轴三扇区非线性自动切换**：在对称指数点集 $P_i = (B^{r_{x,i}}, B^{r_{y,i}}, B^{r_{z,i}}) \in \mathbb{Q}^3$（$B = 64$，秩由互素基 $(2, 3, 5)$-Halton 序列导出，在 $N=36$ 上三主扇区分布均衡为 `(11, 11, 14)`）上，对任一轴 $k \in \{x, y, z\}$ 及严格优势区间 $w_a \le r_k \le w_a + 1$、副轴上界 $b_a, b_b \le w_a - 1$，取主轴球心 $c_k = \frac{B^{w_a} + B^{w_a+1}}{2}$、副轴负向远场球心 $c_{oa} = -\frac{B^{2 w_a + 1}}{32 B^{b_a}},\; c_{ob} = -\frac{B^{2 w_a + 1}}{32 B^{b_b}}$，即以 $100\%$ 闭式零误差在同一套点集上切出全部三个轮换方向的四边锚定盒（实测三方向分别精确实现 `(52, 51, 62)` 个四边盒），并使全诱导三维开球横截数从单轴四边盒最大 $\tau = 16$ 严格放大至 **$\tau = 21$**！

---

## 4. 定理 28.4：大基数二元康托尔嵌入与渐近下界常数 $12$ 倍提升

### 定理 28.4
设 $n > 2$，$r = \lceil \frac{1}{5}\log_2\log_2 n \rceil$，$\varepsilon = \frac{r}{n}$，$T = \lfloor \log_2(n/r) \rfloor - 1$，康托尔基数 $B_{\mathrm{cantor}} := 4 n + 2$。对独立公平二元随机比特 $d_i^{(s)} \in \{0, 1\}$（$1 \le i \le n, 1 \le s \le T$），定义有理平面点集
$$x_i \;:=\; \sum_{s=1}^{T} (B_{\mathrm{cantor}} - 1) d_i^{(s)} B_{\mathrm{cantor}}^{-s} \;\in\; \mathbb{Q}, \qquad y_i \;:=\; i.$$
则对每一阶段 $t \in \{1, \dots, T\}$、任意二进前缀桶 $H_x^{(t)}$（对应起点 $x_{\mathrm{base}}$）及任意纵区间 $[a, b] \subseteq [1, n]$，有理轴平行开椭圆
$$E(t, x_{\mathrm{base}}, a, b): \quad \frac{\big(x - (x_{\mathrm{base}} + \frac{1}{2} B_{\mathrm{cantor}}^{-t})\big)^2}{(2 n B_{\mathrm{cantor}}^{-t})^2} + \frac{\big(y - \frac{a + b}{2}\big)^2}{\big(\frac{b - a + 1}{2}\big)^2} \;<\; 1$$
在点集上**$100\%$ 零误差等价于**二进条带矩形 $\{ i \in H_x^{(t)} : d_i^{(t)} = 0 \;\wedge\; a \le y_i \le b \}$，并经固定纬度有理 Clifford 环面零误差提升为 $\mathbb{Q}^3$ 有界三维开球。由此，二维轴平行开椭圆 $\mathcal{E}_{\mathrm{axis}}$ 与三维欧氏开球 $\mathcal{B}_3$ 的最小原始 $\varepsilon$-net 大小均无条件满足
$$\tau(\varepsilon) \;\ge\; \Big(\frac{1}{10} - o(1)\Big) \frac{1}{\varepsilon} \log_2 \log_2 \frac{1}{\varepsilon}.$$

#### 证明
- **桶内好点**（$i \in H_x^{(t)}, d_i^{(t)} = 0, a \le y_i \le b$）：尾和 $\le \sum_{s>t} (B_{\mathrm{cantor}}-1) B_{\mathrm{cantor}}^{-s} = B_{\mathrm{cantor}}^{-t}$，故 $|x_i - x_0| \le \frac{1}{2} B_{\mathrm{cantor}}^{-t}$；又 $|y_i - y_0| \le \frac{b-a}{2}$ 且 $b - a \le n - 1$，椭圆左端至多为 $\frac{1}{16 n^2} + (\frac{n-1}{n})^2 = 1 - \frac{2}{n} + \frac{17}{16 n^2} < 1$。
- **同桶坏点**（$d_k^{(t)} = 1$）与**桶外点**（某位 $s < t$ 不同）：$|x_k - x_0| \ge (B_{\mathrm{cantor}} - \frac{3}{2}) B_{\mathrm{cantor}}^{-t} > 4 n B_{\mathrm{cantor}}^{-t} = 2 A \implies$ 第一项 $> 4 > 1$。
- **桶内纵越界点**（$y_k \le a - 1$ 或 $y_k \ge b + 1$）：$|y_k - y_0| \ge \frac{b - a}{2} + 1 > \frac{b - a + 1}{2} = B \implies$ 第二项 $> 1$。
因为二元前缀桶划分与失败概率 $2^{-|G_{x,j}|} > 2^{-4r}$ 与 Pach–Tardos Lemma 3.1 完全逐比特全等，直接导出 $\big(\frac{1}{10} - o(1)\big)\frac{1}{\varepsilon}\log_2\log_2\frac{1}{\varepsilon}$ 下界（实测 $N=24, T=4$ 共 `125/125` 条二进条带矩形在 2D 有理椭圆与 $\mathbb{Q}^3$ 三维开球上零误差全同构）。$\blacksquare$

---

## 5. 代码与复现实验索引

- 核心有理认证引擎：[`src/cantor_halton_and_fat_duality.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/cantor_halton_and_fat_duality.py)
- 端到端复现实验：[`experiments/exp27_cantor_halton_and_fat_duality.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/experiments/exp27_cantor_halton_and_fat_duality.py)
- 核心单元测试套件：[`tests/test_exact_engine.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/tests/test_exact_engine.py)（第 32 项 `test_cantor_halton_and_fat_duality`）
- 参考文献（经 `literature-search-arxiv` 获取并本地归档于 `papers/`）：
  1. Mustafa & Varadarajan (2017), *Epsilon-Approximations and Epsilon-Nets*, [`https://arxiv.org/abs/1702.03676v3`](https://arxiv.org/abs/1702.03676v3)
  2. Pach & Tardos (2013), *Tight lower bounds for the size of epsilon-nets*, [`https://arxiv.org/abs/1012.1240`](https://arxiv.org/abs/1012.1240)
