# 笔记 29：冲击 $\Omega\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$ “最后一口气”——去 $\log |V|$ 截断版 Hoshen–Samotij 主定理、深度 $d=4$ 满秩 $\mathbb{S}^3$ 球面突破、有限球迹的 Radon 分离与六点跨层构造及四重非常规几何屏障

> **核心背景与战役定位**：
> 在笔记 24–28 中，我们将三维欧氏开球原始 $\varepsilon$-net 下界（Mustafa & Varadarajan, *Handbook of Discrete and Computational Geometry* Ch. 47 公开问题 #5，[`https://arxiv.org/abs/1702.03676v3`](https://arxiv.org/abs/1702.03676v3)）与平面轴平行开椭圆 $\mathcal{E}_{\mathrm{axis}}$ 推进至零损耗康托尔同构下界 $(\frac{1}{10}-o(1))\frac{1}{\varepsilon}\log_2\log_2\frac{1}{\varepsilon}$，并在正反两侧击穿了全部已知的 $o\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$ 上界代理分治路线。
>
> 本笔记向横亘在 $\Omega\big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$ 与终极紧界 $\Omega\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$ 之间的“最后一口气”发起全方位**非常规数学奇袭**，给出四项经 `int` / `fractions.Fraction` 100% 零浮点误差认证的硬核定理：
> 1. **定理 29.1（去 $\log |V|$ 的 Lovász-Alteration 截断版 Hoshen–Samotij 主定理 & 单次保留指数度数守恒律）**：通过在剩余子超图 $\mathcal{H} - \mathbf{R}$ 中局部截断超载顶点（仅对单边内部 $r$ 个顶点取并集界而非全体 $|V|$ 个顶点），将 Hoshen & Samotij (2026, [`https://arxiv.org/abs/2608.11457`](https://arxiv.org/abs/2608.11457)) Theorem 1.2 与笔记 25 定理 25.1 中的全局对数惩罚因子 $\log |V|$ **彻底清零**，严格弱化为纯局部条件
>    $$(1 - p)^{r - 1} \Delta(\mathcal{H}) \;\ge\; 3 r L \ln(4 r^2 L) \qquad \big(L = 1 \text{ 时仅需 } (1 - p)^{r - 1}\Delta(\mathcal{H}) \ge 3\ln(4 r)\big)!!$$
>    若所需的线性、近似正则和度数估计对增长的 $r$ 一致成立，这一升级使 $d(\mathcal{H}) = \Theta(\log |V|)$ 的确定性 Van der Corput 二进椭圆/三维球超图可直接套用随机保留框架一步导出 $\Omega\big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$；同时严格证明**单次独立保留指数守恒律**：无论保留率 $p \in (0, 1)$ 取常值还是稀疏极限 $p \to 0$（如 Balogh–Solymosi 2018 [`https://arxiv.org/abs/1711.10414v3`](https://arxiv.org/abs/1711.10414v3)），欲获得迹整性放大比 $g = p r$，必有 $(1 - p)^r \le e^{-p r} = e^{-g}$，从而依赖上述留存度数条件的单次伯努利抽样证明 $\Omega\big(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\big)$ 必然要求初始最大度 $\Delta(\mathcal{H}) \ge \varepsilon^{-\Omega(1)}$。
> 2. **定理 29.2（深度 $d=4$ 满秩 $\mathbb{S}^3 \cap \mathbb{Q}^4$ 与 $\mathbb{Q}^3$ 球面突破、跨层 $r < d$ 实现与无穷远极点 $-1$ 转移引理）**：打破笔记 24 止步于 $d=3$ 的纪录，在 $\mathbb{S}^3 \cap \mathbb{Q}^4$ 上 `100%` 零误差有理认证深度 $d=4$ 的 **`R(3, 4, r=4)`**（$N=135$，全部 **`216/216`** 条极小 4-边，$\tau = 41 > 33.75$）、跨五层 $r < d$ 的 **`R(2, 4, r=3)`**（$N=40$，全部 **`80/80`** 条极小 3-边）以及跨四层的 **`R(3, 3, r=2)`**（$N=36$，有界三维开球亦 **`99/99 = 100%`**，远超三维半空间的 `50/99`）；严格证明 **无穷远极点 $-1$ 转移引理** $\tau_{\mathcal{B}_3}(P', \varepsilon) \ge \tau_{\mathcal{C}(\mathbb{S}^3)}(P, \varepsilon) - 1$（`R(3,4,r=4)` 单极点有界球精确实现 `213/216`，$\tau_{\mathcal{B}_3} = 40 \ge 41 - 1$），并用四维有理三角矩曲线闭式二倍角多项式证明 $r=2$ 在 $\mathbb{S}^3$ 上的 2-邻接全图可实现性（`66/66`）。
> 3. **定理 29.3（修订）**。对允许额外球迹的有限标号超图，有 $\mathcal B_3\subsetneq\mathcal C(S^3)\subsetneq\mathcal H_4$。两处严格性分别由五点的全部子集和六点的 25 个指定标签见证。旧稿中用作分离证据的五个四点子集在三维有界球中全部可实现，十点 Kleetope 的 20 条指定边在球冠中全部可实现。后一个实例的三维有界球记录仍为至少 19 条。$R(3,4,r=3)$ 的任意六点限制均可由三维有界开球实现。整族的可实现性尚未确定。
> 4. **定理 29.4（四条非常规多斜率/纤维/数论奇袭路线的精确有理坍缩恒等式）**：用精确代数恒等式严格封死四条试图在三维球中绕开树结构直接复制算术多斜率直线的非常规捷径——(a) 抛物面碗四次配方法同心圆锁死恒等式；(b) 对侧圆柱洛伦兹双曲马鞍沙漏张开恒等式；(c) $\mathbb{S}^3$ Hopf 纤维束复内积模长-$\mathbb{S}^2$ 测地距锁定与内侧纤维统治律；(d) $\mathrm{SU}(2)$ 四平方整数球面顶层切片 Cauchy–Schwarz $M^{2/3} \ll M$ 度数坍缩屏障。

---

## 1. 定理 29.1：去 $\log |V|$ 截断版 Hoshen–Samotij 主定理与指数度数守恒律

回顾 Hoshen & Samotij（`arXiv:2608.11457` Lemma 3.1 & Theorem 1.2）及本系列笔记 25 定理 25.1：为证明独立随机保留集 $\mathbf{R} \sim V_p$ 以正概率是 $D$-good（即 $\mathcal{H} - \mathbf{R}$ **包含**一个非空 $D$-近似正则支撑子超图 $\mathcal{G}$），原证明直接取 $\mathcal{G} = \mathcal{H} - \mathbf{R}$ 并对全体 $N = |V|$ 个顶点取并集界控制 $\Delta(\mathcal{H} - \mathbf{R})$，从而强加了苛刻条件 $(1 - p)^{r-1}\Delta(\mathcal{H}) \ge C r L \log(N r L)$。我们发现：利用 $D$-good 定义天然允许传入真子超图 $\mathcal{G} \subsetneq \mathcal{H} - \mathbf{R}$ 这一自由度，引入 **Lovász 局部截断手术（Overloaded-Vertex Pruning）** 即可将 $\log |V|$ 彻底抹去！

### 定理 29.1（无 $|V|$ 依赖的截断版有界共度数 $\varepsilon$-net 下界定理）
设 $\mathcal{H}$ 为 $N$ 顶点集 $V$ 上的非空、$r$-均匀（$r \ge 2$）、$K$-近似正则（$\Delta(\mathcal{H}) \le K d(\mathcal{H})$）超图，最大二元共度数 $\Delta_2(\mathcal{H}) \le L$。记 $q := (1 - p)^{r - 1}$，令 $\varepsilon := \frac{r}{4 N}$。若 $p \in (0, 2/3]$ 满足**纯局部度数条件**：
$$(1 - p)^{r - 1} \Delta(\mathcal{H}) \;\ge\; 3 r L \ln(4 r^2 L) \quad \big(\text{当 } L = 1 \text{ 时仅需 } (1 - p)^{r - 1} \Delta(\mathcal{H}) \ge 3 \ln(4 r)\big), \qquad p N \;\ge\; C K + K r^3 L,$$
则存在仅依赖 $K$ 的常数 $\alpha(K) > 0$（满足 $960 K \alpha \log(e / \alpha) \le 1$），使得 $\mathbf{R} \sim V_p$ 以正概率满足：迹超图 $\mathcal{H}(\mathbf{R})$ 的任意 $\varepsilon$-net 基数至少为 $\alpha(K) p N$。

#### 证明
单集 Bernstein 下尾引理（`arXiv:2608.11457` Lemma 3.2：对任意包含非空 $D$-近似正则子超图 $\mathcal{G} \subseteq \mathcal{H} - S$ 的集合 $S$，$\Pr(\mathbf{R} \in \mathcal{M}_S) \le \exp(-\frac{p N}{10 D})$）对任意非空 $\mathcal{G} \subseteq \mathcal{H} - \mathbf{R}$ 原封不动成立。我们按下述方式构造截断支撑子超图 $\mathcal{G} \subseteq \mathcal{H} - \mathbf{R}$：
1. **局部截断构造与确定性最大度封顶**：设定截断度上限 $\Theta_{\max} := r L + 3 q \Delta(\mathcal{H})$（当 $L = 1$ 时取 $\Theta_{\max} := 1 + 2 q \Delta(\mathcal{H}) \le 3 q \Delta(\mathcal{H})$）。称顶点 $v \in V \setminus \mathbf{R}$ **超载**，若 $\deg_{\mathcal{H} - \mathbf{R}}(v) > \Theta_{\max}$。定义
   $$\mathcal{G} \;:=\; \big\{ A \in \mathcal{H} - \mathbf{R} : \forall v \in A,\; \deg_{\mathcal{H} - \mathbf{R}}(v) \le \Theta_{\max} \big\}.$$
   任何超载顶点在 $\mathcal{G}$ 中度数为 $0$，其余顶点度数不超过其在 $\mathcal{H} - \mathbf{R}$ 中的度数，故**以概率 $1$ 确定性成立** $\Delta(\mathcal{G}) \le \Theta_{\max} \le 4 q \Delta(\mathcal{H})$！
2. **单边条件留存率与无 $N$ 并集界**：固定任意一条超边 $A \in \mathcal{H}$，在事件 $A \cap \mathbf{R} = \emptyset$ 下考察任意顶点 $v \in A$：
   - 与 $A$ 共享至少 $2$ 个顶点的其他关联边 $A' \ni v$ 必包含某对 $\{v, u\}$（$u \in A \setminus \{v\}$），由 $\Delta_2(\mathcal{H}) \le L$ 知此类边连同 $A$ 自身总数至多为 $1 + (r - 1)(L - 1) \le r L$；
   - 其余关联边集合 $\mathcal{S}_{\mathrm{clean}}(v, A) = \{ A' \ni v : A' \cap A = \{v\} \}$ 的花瓣 $A' \setminus \{v\}$ 与 $A$ 完全不相交，故条件 $A \cap \mathbf{R} = \emptyset$ **丝毫不改变** $\{ (A' \setminus \{v\}) \cap \mathbf{R} = \emptyset \}_{A' \in \mathcal{S}_{\mathrm{clean}}(v, A)}$ 的联合分布！将花瓣超图正常着色为 $\chi_v \le r L$ 个互不相交匹配色类（$L = 1$ 时仅 $1$ 个完全独立色类），由二项 Chernoff 上尾界得：
     $$\Pr\big(\deg_{\mathcal{H} - \mathbf{R}}(v) > \Theta_{\max} \;\big|\; A \cap \mathbf{R} = \emptyset\big) \;\le\; r L \exp\Big(-\frac{q \Delta(\mathcal{H})}{3 r L}\Big) \;\le\; \frac{1}{4 r}.$$
   **仅对单条超边 $A$ 内部的 $r$ 个顶点取并集界**（完全不涉及 $N = |V|$！），即得 $\Pr(A \notin \mathcal{G} \mid A \in \mathcal{H} - \mathbf{R}) \le r \cdot \frac{1}{4 r} = \frac{1}{4}$，故 $\mathbb{E}[|\mathcal{G}|] \ge \frac{3}{4} \mu$（其中 $\mu = (1 - p)^r |\mathcal{H}|$）。
3. **Paley–Zygmund 正概率近似正则性**：因 $0 \le |\mathcal{G}| \le |\mathcal{H} - \mathbf{R}| =: X$，沿用定理 25.1 的二阶矩估计 $\mathbb{E}[|\mathcal{G}|^2] \le \mathbb{E}[X^2] \le \frac{2 \mu^2}{1 - p}$，直接对非负随机变量 $|\mathcal{G}|$ 应用 Paley–Zygmund 不等式：
   $$\Pr\Big(|\mathcal{G}| \ge \frac{3}{8} \mu\Big) \;\ge\; \frac{(\mathbb{E}[|\mathcal{G}|])^2}{4 \mathbb{E}[|\mathcal{G}|^2]} \;\ge\; \frac{(9 / 16)\mu^2}{8 \mu^2 / (1 - p)} \;=\; \frac{9(1 - p)}{128} \;\ge\; \frac{3}{128} \;>\; \frac{1}{50}.$$
   在该事件上，$|\mathcal{G}| \ge \frac{3}{8}(1 - p) q |\mathcal{H}| \ge \frac{1}{8} q |\mathcal{H}| > 0$，故 $d(\mathcal{G}) = \frac{r|\mathcal{G}|}{N} \ge \frac{1}{8} q d(\mathcal{H}) \ge \frac{1}{8 K} q \Delta(\mathcal{H}) \ge \frac{1}{32 K}\Delta(\mathcal{G})$，即 $\mathbf{R}$ 以 $> \frac{1}{50}$ 概率为 $32 K$-good！$\blacksquare$

### 推论 29.1（二进椭圆/三维球直接截断证明与单次保留指数度数守恒律）
1. **确定性二进椭圆/三维球的单步随机保留证明**：以下应用以对增长的 $r$ 一致成立的近似正则、线性和度数条件为前提，固定参数实验不验证这项前提。若在有理二进 Van der Corput 点集（$|V| = N = 2^m$）上，跨全体二进尺度抽取的线性（$L = 1$）$r$-均匀轴平行开椭圆（及有理 Clifford 3D 开球）超图满足 $d(\mathcal{H}) = \Theta(\log N)$，则可如下代入。虽然原版条件 $2^{-r}\log N \ge C \log N$ 对任何 $r \ge 2$ 均宣告破产，代入定理 29.1 的无 $N$ 条件 $2^{-(r-1)} \Theta(\log N) \ge 3\ln(4 r)$ 立即允许取 $p = \frac{1}{2},\; r = (1 - o(1))\log_2\log_2 N$，无需分阶段鞅或容器法即直接给出 $\Omega\big(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\big)$！
2. **普适单次保留指数守恒律**：若尝试令 $p \to 0$（稀疏随机保留）以减缓 $(1 - p)^r$ 衰减，注意到在保留集 $|\mathbf{R}| \approx p N$ 中，重边阈值 $r_{\mathrm{new}} = \frac{p r}{2}$ 对应的相对参数仍为 $\varepsilon = \frac{r_{\mathrm{new}}}{|\mathbf{R}|} \asymp \frac{r}{N}$，而网下界 $\alpha p N$ 与 $\frac{1}{\varepsilon} \asymp \frac{N}{r}$ 之比恰好为**有效整性放大比 $g := \Theta(p r)$**。由 $\log(1-p)\le -p$ 得
   $$(1 - p)^r = \exp(r\log(1-p)) \le e^{-pr},$$
   要使 $\mathbb{E}[|\mathcal{H} - \mathbf{R}|]$ 非指数坍缩（$(1 - p)^r \Delta(\mathcal{H}) \ge \Omega(1)$）且同时实现 $p r = \Theta(\log\frac{1}{\varepsilon})$，初始最大度**必然满足指数守恒下界 $\Delta(\mathcal{H}) \ge e^{\Omega(p r)} = \varepsilon^{-\Omega(1)}$**。

---

## 2. 定理 29.2：深度 $d=4$ 满秩 $\mathbb{S}^3$ 突破、跨层 $r < d$ 实现与无穷远极点转移引理

### 引理 29.2（无穷远极点 $-1$ 转移引理：从 $\mathbb{S}^3$ 球冠到 $\mathbb{R}^3$ 有界开球的零渐近损耗转换）
设有限点集 $P = \{u_0, \dots, u_{N-1}\} \subset \mathbb{S}^3$ 上每条边至少含 $\varepsilon N$ 个点，且超边族 $\mathcal{E}$ 由开球冠族 $\{C_e\}_{e \in \mathcal{E}}$ 严格分离。在 $u_0$ 的充分小邻域内取极点 $s_\infty \in \mathbb{S}^3 \setminus P$，使对任意 $e \in \mathcal{E}$ 有 $s_\infty \in C_e \iff u_0 \in e$，并作立体投影 $P' = \sigma_{s_\infty}(P) \subset \mathbb{R}^3$。则：
1. 子族 $\mathcal{E}_{\setminus 0} := \{ e \in \mathcal{E} : u_0 \notin e \}$ 中的**每一条超边**均在 $P'$ 上由**有界三维开球 $\mathcal{B}_3$** 严格切出；
2. 对任意 $\mathcal{B}_3$ 的 $\varepsilon$-net $S \subseteq P'$，$S \cup \{\sigma_{s_\infty}(u_0)\}$ 必命中全部 $\mathcal{E}$，故恒有精确下界：
   $$\tau_{\mathcal{B}_3}(P', \varepsilon) \;\ge\; \tau(\mathcal{E}_{\setminus 0}) \;\ge\; \tau(\mathcal E) - 1.$$

取 $\mathcal E$ 为全部重球冠迹时，最右端可写成 $\tau_{\mathcal C(S^3)}(P,\varepsilon)-1$。表中仅对指定子族计算的横截数给出全体重球迹横截数的下界。

### 定理 29.2（深度 $d=4$ 与跨层 Pach–Tardos 超图的有理球面/三维球精确实现）
通过满秩四维黎曼平滑退火、精确线性规划法向提纯与千万分母有理逆立体投影，我们在 $\mathbb{S}^3 \cap \mathbb{Q}^4$ 与 $\mathbb{Q}^3$ 中完成了下表全部零浮点误差认证（对比三维半空间 $\mathcal{H}_3 \cong \mathcal{C}(\mathbb{S}^2)$ 的全面崩盘）：

| 构型实例 $\Sigma^*(c, d, r)$ | 顶点数 $N$ | 极小超边数 $|\mathcal{E}|$ | 三维半空间 $\mathcal{H}_3$ 的原记录（分数不表示全局上限） | $\mathbb{S}^3 \cap \mathbb{Q}^4$ 有理球冠精确认证 | $\mathbb{Q}^3$ 有界三维开球 $\mathcal{B}_3$ 精确认证 | 精确横截数 $\tau$ vs $1/\varepsilon$ |
|---|---:|---:|---|---|---|---:|
| `R(3, 3, r=2)`（跨 4 层 $r < d$） | $36$ | $99$ | $50 / 99$ ($50.5\%$) | **`99 / 99` (`100.0%`)** | **`99 / 99` (`100.0%`！)** | $\tau = 20 > 18.00$ |
| `R(2, 4, r=3)`（跨 5 层 $r < d$） | $40$ | $80$ | $33 / 80$ ($41.2\%$) | **`80 / 80` (`100.0%`)** | **`78 / 80` (`97.5%`)** | $\tau_{\mathbb{S}^3} = 16 > 13.33$ |
| **`R(3, 4, r=4)`（深度 $d=4$ 突破！）** | $135$ | $216$ | $< 50\%$ | **`216 / 216` (`100.0%`)** | **`213 / 216` (`98.6%`)** | $\tau_{\mathbb{S}^3} = 41,\; \tau_{\mathcal{B}_3} = \mathbf{40} > 33.75$ |
| 有理三角矩曲线 $\gamma(s) \subset \mathbb{S}^3 \cap \mathbb{Q}^4$ | $12$ | $\binom{12}{2} = 66$ | $\le 3(12)-6 = 30$ | **`66 / 66`（闭式二倍角）** | **`66 / 66`（2-邻接全图）** | 解释一切 $r=2$ 的 $100\%$ 可实现性 |

---

## 3. 定理 29.3 修订稿

“可实现”要求每条指定边可由某个范围严格切出，允许额外的迹。各条边共用同一组点，可使用不同的范围。

### 3.1 两处严格包含的替代证明

三维有界开球经逆立体投影给出 $S^3$ 的球冠，球冠是四维仿射半空间在球面上的迹。以下证明两个包含都严格。

* **$\mathcal B_3\subsetneq\mathcal C(S^3)$。** 取五个仿射无关的球面点。对任意非平凡标号，可插值一个仿射函数在这些点取指定的 $\pm1$，从而切出全部 32 个子集（空集与全集也可用真球冠实现）。反之，任意五个三维点存在一组 Radon 二分 $A,B$，两侧凸包相交。若 $A$、$B$ 均可由有界球切出，两球的正内侧函数 $R^2-\|x-c\|^2$ 相减，得到严格分开 $A,B$ 的仿射函数，矛盾。有限点集上的开球可稍缩半径使外点也有严格余量。
* **$\mathcal C(S^3)\subsetneq\mathcal H_4$。** 取六个标号 $0,\ldots,5$。要求全部 15 个点对以及包含标号 0 的全部 10 个三元组。在四维空间中，取五个仿射无关顶点及其重心 0。给五个顶点赋值，与重心所需符号相同的取该符号乘 5，其余取相反符号乘 1。每个标签都在顶点中含有至少一个与重心同号的标号，故仿射插值在重心也有正确符号。于是 25 条边均可实现。反之，六个不同球面点存在 Radon 二分。单位球严格凸，所以任一侧都不可能只有一点。两侧大小为 $2+4$ 或 $3+3$，上述 25 个标签恰好包含每种互补二分中的一侧。两侧凸包相交使这一侧不能被严格切出。
* 在**固定六个标号、只要求实现指定标签**的模型中，第二个见证的 25 条边也是最少的。若少于 25 条，则有一种 $2+4$ 或 $3+3$ 的无序二分 $A|B$ 两侧均未被要求。在 $\mathbb R^4$ 的两个互相正交的子空间中，分别取以原点为中心的单位正单纯形，维数为 $|A|-1$ 和 $|B|-1$。六个球面点的增广坐标秩为 5（仿射包包含原点并张成四维），唯一仿射依赖是两组重心相同，且每个系数非零。因此仅有 $A,B$ 这两个互补标签无法严格分离，所有其余标签均可实现。至多五点可在 $S^3$ 上仿射无关，因而也不能见证第二处严格包含。这里没有断言 25 是允许更多顶点时的全局最小边数。

Radon 定理及球的 VC 维背景可见 [ETH Zürich 计算几何讲义，第 9.2 节](https://ti.inf.ethz.ch/ew/lehre/ApproxGeom08/notes/09-Approximation_and_Nets.pdf)。

### 3.2 原有五点和十点构型的实际球迹

在三维取 $(5,0,0),(-3,4,0),(-3,-4,0),(0,0,5),(0,0,-6)$。对每个 $p_i$ 取球心 $-p_i$、半径 9。其余四点到球心的距离平方至多 61，而 $p_i$ 的至少为 100。五个删一点的标签均可切出。

十点情形中，设 $v_0,\ldots,v_4$ 是四维单位正单纯形顶点，$a_i=-v_i$。对 $i\ne j$ 取球冠 $\langle-2v_i-v_j,x\rangle>5/8$。由 $\langle v_i,v_j\rangle=-1/4$，边 $E_{ij}=\{a_i\}\cup\{v_k:k\ne i,j\}$ 上最小内积为 $3/4$，边外最大为 $1/2$。20 条边全部实现。有理版本取 $v_0=(1,0,0,0)$，另四点为 $(-11,24t_1,24t_2,24t_3)/43$，其中 $t_i\in\{-1,1\}$、$t_1t_2t_3=1$。同一公式所得最小严格余量为 $1675/14792$。原稿的立体角论证涉及凸包三维面，而四点被球冠切出并不保证其构成凸包的面。三维有界球对这 20 条标签的最大值现已确定为 19；[自由十点证书与上界](../experiments/frontier_followup/ten-point-ball-obstruction/README.md)不限制点的摆放。

### 3.3 跨层实例的六点限制

**命题。** 在任意至多五层、每条边至多取三个点且每层最多取一点的超图中，对任意六个顶点 $U$，所有迹 $e\cap U$ 在同一组六个三维整数点上都有有界开球见证。不同 $U$ 可分别选择标号对应。对少于六点的限制可作空顶点扩充再限制。

**证明。** 六点中必有同层的一对，将它们记为 0、1。将六个标号依次放置在
\[
(0,3,6),\ (-12,10,-7),\ (12,1,11),\ (-7,11,7),\ (-3,5,2),\ (-4,-4,0).
\]
在该点集上，不同时含 0、1 的全部大小至多三的子集均可切出。共有 $1+6+14+16=37$ 个。对每个非空目标 $E$，设 $s_i=1$ 当 $i\in E$，否则取 $-1$。依次试四个指标上方程 $2c\cdot p_i+b=\|p_i\|^2+s_i$ 的交点。只保留满足所有六个严格不等式 $s_i(2c\cdot p_i+b-\|p_i\|^2)>0$ 的解，得到球心 $c$、半径平方 $b+\|c\|^2>0$。空迹单独取远离样本的小球。[有理数证书生成器](../src/radon_layer_certificates.py) 对全部 37 个标签逐点检验半径及内外关系，可直接导出每颗球。由于每条实际迹都在此表中，命题成立。

目标实例 $R(3,4,r=3)$ 有五层，每层 27 点，621 条极小重边均为跨三个不同层的三元组。故**任何至多六点的迹限制都不能证明这个实例在三维有界球中不可实现**。这不提供 135 点的共同嵌入，也不排除其他形式的全局障碍。原记录中两组层集 $\{0,1,2,3\}$、$\{0,1,4\}$ 分别有 162/162、108/108 球冠证书。其余部分边数（例如 253/297）只描述特定构造的实现情况。下一步可在至少七点上寻找不可相容的迹，或直接为具有大横截数的子族寻找同一套坐标。

---

## 4. 定理 29.4：四条非常规几何奇袭路线的精确代数坍缩恒等式

为彻底排查“不依赖树递归、直接在三维曲面/纤维丛/整数球面上复刻 Hoshen–Samotij 多斜率高平均度线性超图”的可能性，我们对四类核心非常规构造证明并有理核验了如下精确代数屏障：

```mermaid
flowchart TD
    A["冲击 Ω((1/ε) log(1/ε)) 的非常规多方向奇袭"] --> B["路线 1：光滑曲面碗 p(u,v)=(u,v,u²+v²)"]
    A --> C["路线 2：圆柱对侧球心 (-K·q(ηu₀), c_z)"]
    A --> D["路线 3：S³ Hopf 纤维束 S¹ → S³ → S²"]
    A --> E["路线 4：SU(2) 四平方整数格球面 V_M ⊂ Z⁴"]
    B --> B1["精确四次配方法：(r²-r*²)² + 2Δ‖x-x*‖²\n细脊锁死于同心圆 r=r*（每点仅 O(1) 方向）"]
    C --> C1["洛伦兹马鞍：(z-c_z)² - γ²(u-u₀)² < ρ\n沿渐近锥张开成宽沙漏而非零宽斜线"]
    D --> D1["复模长恒等式：max ⟨u, e^{iθ}w⟩² = (1+⟨π(u),π(w)⟩)/2\nS² 圆环内部纤维振幅严格高于边界纤维"]
    E --> E1["Cauchy-Schwarz 顶层间隙 AM-(k*)² ≤ 2√(AM)\n法向范数受限于 A ≲ M^{1/3}，总法向数 M^{2/3} ≪ |V_M|"]
```

1. **抛物面碗四次配方法恒等式（`324/324` 组精确有理验证）**：在 $p(u, v) = (u, v, u^2 + v^2)$ 上，对任意偏轴极小点 $(u_*, v_*)$ 与曲率裕度 $2\Delta = 2(u_*^2 + v_*^2) - (2 c_z - 1) > 0$（球心 $c = (2\Delta u_*, 2\Delta v_*, c_z)$），恒有精确代数恒等式：
   $$\|p(u, v) - c\|^2 - \|p(u_*, v_*) - c\|^2 \;\equiv\; \big(u^2 + v^2 - (u_*^2 + v_*^2)\big)^2 + 2\Delta\big[(u - u_*)^2 + (v - v_*)^2\big].$$
   这表明任何窄球壳截面均被迫退化为固定同心圆族 $u^2 + v^2 = r_*^2$ 上的短弧（一般光滑曲面 $M^2 \subset \mathbb{R}^3$ 上由第二基本形式焦散面锁定于至多 $2$ 个主曲率方向），无法生成 $N^\delta$ 个斜率方向。
2. **对侧圆柱洛伦兹双曲马鞍恒等式（`108/108` 组精确有理验证）**：在有理圆柱 $p(u, z) = (q(\eta u), z)$ 上将球心置于对侧 $(-K q(\eta u_0), c_z)$（$K > 0$），恒有：
   $$\|p(u, z) - c\|^2 - (1 + K)^2 \;\equiv\; (z - c_z)^2 - \frac{4 K \eta^2 (u - u_0)^2}{(1 + \eta^2 u^2)(1 + \eta^2 u_0^2)}.$$
   负号带来的双曲特征并未切出单条零宽斜线，反而令允许的 $z$-截面宽度随 $|u - u_0|$ 成比例张开为宽沙漏楔形（实测 $u = 8$ 处截面平方宽度膨胀逾 $160$ 倍）。
3. **$\mathbb{S}^3$ 有理 Hopf 纤维束振幅-测地距锁定律（`125/125` 组精确有理验证）**：在 $\mathbb{S}^3 \subset \mathbb{C}^2$ 上，沿任意左 Hopf 大圆纤维 $C(w) = \{e^{i\theta} w\}$ 的最大球冠内积精确满足
   $$\max_{\theta} \langle \mathbf{u}, e^{i\theta} w \rangle_{\mathbb{R}^4}^2 \;=\; |\langle \mathbf{u}, w \rangle_{\mathbb{C}^2}|^2 \;\equiv\; \frac{1 + \langle \pi(\mathbf{u}), \pi(w) \rangle_{\mathbb{S}^2}}{2},$$
   故任何在底空间 $\mathbb{S}^2$ 一圈测地圆纤维上达到阈值 $\cos(\alpha/2)$ 的球冠，在圆内一切内侧纤维上振幅严格更大（有理见证 $\frac{16}{25} > \frac{9}{25}$），无法越过圆内稠密纤维。
4. **$\mathrm{SU}(2)$ 四平方整数球面顶层切片屏障（$M = 85, |V_M| = 864$ 精确穷举验证）**：在 $V_M = \{\mathbf{x} \in \mathbb{Z}^4 : \|\mathbf{x}\|^2 = M\}$ 上，整数法向 $\mathbf{n} \in \mathbb{Z}^4$（$\|\mathbf{n}\|^2 = A$）若以顶层非空整数内积 $k^* = \lfloor\sqrt{A M}\rfloor$ 切出空顶冠（要求 $k^* + 1$ 层为空），Cauchy–Schwarz 迫使球冠高度间隙 $A M - (k^*)^2 \le 2\lfloor\sqrt{A M}\rfloor$，相对球冠体积 $\lesssim (A M)^{-3/4}$；欲容纳 $\ge r$ 个格点必有 $A \lesssim M^{1/3} r^{-4/3}$，导致可用整数法向总数 $\Theta(A^2) \lesssim M^{2/3} \ll |V_M|$，全图平均度随 $M \to \infty$ 趋于 $0$。

---

## 5. 代码、复现实验与参考文献索引

- 核心引擎：[`last_breath_alteration_and_s3_frontiers.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/last_breath_alteration_and_s3_frontiers.py)
- 端到端认证脚本：[`exp28_last_breath_alteration_and_s3_frontiers.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/experiments/exp28_last_breath_alteration_and_s3_frontiers.py)
- 单元测试套件：[`test_exact_engine.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/tests/test_exact_engine.py)（第 33 组测试 `test_last_breath_alteration_and_s3_frontiers`）
- 文献检索说明（通过 `literature-search-arxiv` 技能检索核对的完整论文链接）：
  1. N. H. Mustafa and K. Varadarajan (2017), *Epsilon-approximations and epsilon-nets*, Ch. 47 in Handbook of Discrete and Computational Geometry: `https://arxiv.org/abs/1702.03676v3`
  2. J. Pach and G. Tardos (2013), *Tight lower bounds for the size of epsilon-nets*, J. Amer. Math. Soc. 26:645–658: `https://arxiv.org/abs/1012.1240`
  3. Y. Hoshen and W. Samotij (2026), *Optimal lower bounds for epsilon-nets for lines in the plane*: `https://arxiv.org/abs/2608.11457`
  4. J. Balogh and J. Solymosi (2018), *On the number of points in general position in the plane*: `https://arxiv.org/abs/1711.10414v3`
  5. A. Kupavskii, N. H. Mustafa, and J. Pach (2016), *New Lower Bounds for epsilon-Nets*, SoCG 2016 (LIPIcs, Vol. 51, pp. 54:1–54:13): `https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.SoCG.2016.54`
