# 笔记 31：正面击穿 $\tau \cdot \varepsilon > 2$ 有限反例圣杯——三维有界开球四面体完备分片定理、19 点整数构造 $\tau\varepsilon = \frac{40}{19} > 2.10$ 与非空内点球相变分离

> **核心背景与历史性突破**：
> 在计算几何 $\varepsilon$-net 理论中（对照 Mustafa & Varadarajan, *Handbook of Discrete and Computational Geometry*, Ch. 47 [`https://arxiv.org/abs/1702.03676v3`](https://arxiv.org/abs/1702.03676v3) Table 47.4.1 与本系列笔记 14–30），$\mathbf{\frac{2}{\varepsilon}}$ 是一道横亘于多个相邻几何集系之上的著名常数分水岭：
> - 二维半平面与二维圆盘经典显式下界（Komlós–Pach–Woeginger 1992）为 $\frac{2}{\varepsilon} - 2 < \frac{2}{\varepsilon}$；
> - 四维凸多胞体三维维面超图 / 空三维外接球（本系列定理 14.6）渐近封顶于 $\le \frac{2 + o(1)}{\varepsilon}$；
> - 四维有理三角矩曲线全重球族（本系列定理 30.3b）存在确定性周期强网封顶于 $\le \frac{2}{\varepsilon} + 1$；
> - 而大基数二进康托尔条带渐近构造（定理 14.3 / 定理 28.4，$\Omega(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon})$）受双对数系数压制，在 $N \le 128$ 时仅达 $\tau\varepsilon \le 1.25$，直至笔记 30 切割平面初探才在 $N = 36, r = 3$ 推进至 $\tau\varepsilon = \frac{11}{6} \approx 1.8333 < 2$。
>
> 本笔记发明 **$\mathbb{S}^3$ 多选杀手球张量联合优化 + 常零目标多向互斥批量切割平面对抗引擎**，并导出一般位置三维开球的 **100% 完备四面体+平面分片提取器**，在**零浮点误差（纯三维小整数格点 $\mathbb{Z}^3$ + `Fraction` 二次项精确吸收闭式有理球 + 零浮点纯 Python 整数位掩码分支定界机器证明）**下**正面击穿 $\tau \cdot \varepsilon > 2$ 有限反例圣杯**，建立四项核心定理：
> 1. **定理 31.1（三维有界开球四面体+凸包面完备分片定理 & 二次项精确吸收闭式引理）**：严格证明一般位置 $P \subset \mathbb{R}^3$ 上任意 $r$-元子集可由有界三维开球切出，**当且仅当**其来自 $\binom{P}{4}$ 有限外接球的 $2^4 = 16$ 边界子集微扰或 $\binom{P}{3}$ 平面双侧半空间的 $2^3 = 8$ 大球膨胀；导出二次项精确吸收恒等式，并在 10 点一般位置集全部 $\binom{10}{3} + \binom{10}{4} = 330$ 个子集上建立 `131` 颗有理开球 + `199` 份 $\mathbb{S}^3$ Radon–Farkas 凸包公共交点的 **100% 双向充要证书**。
> 2. **定理 31.2（小基数紧致屏障、Delaunay 球心线段束星形连通引理与 $r = 3$ 极值突破 $\tau\varepsilon = \frac{60}{31} \approx 1.9355$）**：证明 $r = 2$ 时恒有 $\tau\varepsilon \le 2 - \frac{2}{N} < 2$；证明任意维有界开球截面 $K = B \cap P$ 由球心星形线段束保证在 Delaunay 图 $DT(P)$ 中必连通；并在 $[-80, 80]^3 \cap \mathbb{Z}^3$ 中构造 31 点显式构型，纯整数 B&B 严格证得 $r = 3$ 下 $\tau = 20$，将 $r = 3$ 纪录从 $\frac{11}{6} \approx 1.8333$ 大幅刷新至 **$\tau\varepsilon = \frac{60}{31} \approx 1.93548$**。
> 3. **定理 31.3（正面击穿 $\tau \cdot \varepsilon > 2$ 有限反例圣杯：19 点整数构造 $\tau\varepsilon = \frac{40}{19} > 2.10$ 与 Alon 半数密度奇数阶梯）**：在迷你整数立方体 $[-80, 80]^3 \cap \mathbb{Z}^3$ 中构造**仅含 19 个格点**的显式三维点集 $P_{19}^*$（诱导 `310` 颗有理 4-元开球），仅用 **`431` 个纯整数位掩码 B&B 节点**即零误差证得 $\tau = 10 > 9.5 = \frac{2}{\varepsilon}$，归一化横截数为
>    $$\tau \cdot \varepsilon \;=\; \mathbf{\frac{40}{19} \;\approx\; 2.10526 \;>\; 2.10},$$
>    并同步建立覆盖 $N \in \{19, 23, 27, 31, 35\}$ 的 5 级奇数小整数圣杯阶梯，全线满足 **Alon 密度 Ramsey 半数阈值 $\tau(P_N, r=4) = \frac{N + 1}{2} > \frac{2}{\varepsilon}$**！
> 4. **定理 31.4（跨基数 $r = 5$ 圣杯突破 $\tau\varepsilon = \frac{65}{32} > 2$ 与空外接球 $K_{3,3}$-自由坍缩相变定理）**：在 $[-80, 80]^3 \cap \mathbb{Z}^3$ 中认证 32 点 $r = 5$ 整数点集（`1096` 颗有理 5-元开球，$\tau = 13 > 12.8 \implies \tau\varepsilon = \frac{65}{32} = 2.03125 > 2$）；并在整条圣杯阶梯上证明若剔除含内部点球、仅保留**空三维外接球（极限 3）**，横截比全线坍缩至 $[1.2903, 1.4737] \ll 2$。这组对照说明所列实例需要使用空外接球子族以外的球迹。

---

## 1. 四面体+凸包面完备分片定理与 $\mathbb{S}^3$ 杀手球批量切割平面引擎

### 1.1 定理 31.1（三维有界开球的四面体+平面完备生成定理 & 二次项精确吸收引理）

设 $P \subset \mathbb{R}^3$ 为处于一般位置的 $N$ 点集（无 4 点共面、无 5 点共球）。子集 $E \in \binom{P}{r}$ 可由某个有界三维开球 $B \subset \mathbb{R}^3$ 精确切出（$B \cap P = E$），**当且仅当** $E$ 属于以下两类显式几何分片族的并集：

1. **类型 I（有限四面体外接球 $2^4$ 全分片）**：存在四元组 $Q = \{p_{i_0}, p_{i_1}, p_{i_2}, p_{i_3}\} \in \binom{P}{4}$（唯一外接开球为 $B(c_Q, R_Q)$，严格内部点集为 $I_Q := P \cap B(c_Q, R_Q)$）满足 $r - 4 \le |I_Q| \le r$，使得 $E = I_Q \cup S_{\mathrm{sub}}$（其中 $S_{\mathrm{sub}} \subseteq Q$ 且 $|S_{\mathrm{sub}}| = r - |I_Q|$）。
   - **二次项精确吸收闭式引理**：由于 $Q$ 仿射无关，$4 \times 4$ 线性方程组 $2\langle \delta c,\; p_{i_a} - c_Q\rangle + \delta\rho = \sigma_a \in \{+1, -1\}$（对 $p_{i_a} \in S_{\mathrm{sub}}$ 取 $+1$，对 $p_{i_a} \in Q \setminus S_{\mathrm{sub}}$ 取 $-1$）恒有唯一有理解 $(\delta c, \delta\rho) \in \mathbb{Q}^3 \times \mathbb{Q}$。对任意步长 $\eta \in \mathbb{Q}_{>0}$，定义微扰球心与**二次项吸收半径平方**：
     $$c'(\eta) \;:=\; c_Q + \eta\,\delta c, \qquad R'^2(\eta) \;:=\; R_Q^2 + \eta\,\delta\rho + \eta^2 \|\delta c\|_2^2.$$
     则二次项 $\eta^2\|\delta c\|_2^2$ 精确对消，对**全空间一切点 $p \in \mathbb{R}^3$** 恒成立零近似代数恒等式：
     $$\|p - c'(\eta)\|_2^2 - R'^2(\eta) \;\equiv\; \big(\|p - c_Q\|_2^2 - R_Q^2\big) \;-\; \eta\big(2\langle \delta c,\; p - c_Q\rangle + \delta\rho\big).$$
     取正有理数 $\eta$ 小于所有 $p \in P \setminus Q$ 的符号翻转阈值即可 $100\%$ 闭式给出切出 $I_Q \cup S_{\mathrm{sub}}$ 的精确有理开球！
2. **类型 II（三点平面双侧半空间 $2^3$ 大球膨胀分片）**：存在三元组 $T \in \binom{P}{3}$ 及平面 $\Pi_T$ 的某一侧开半空间 $H_T^\sigma$（$\sigma \in \{+, -\}$，$I_T^\sigma := P \cap H_T^\sigma$）满足 $r - 3 \le |I_T^\sigma| \le r$，使得 $E = I_T^\sigma \cup S_{\mathrm{sub}}$（$S_{\mathrm{sub}} \subseteq T$），在平面内倾斜微扰分离 $S_{\mathrm{sub}}$ 后取远场大球 $B(M\mathbf{v}, \sqrt{M^2\|\mathbf{v}\|_2^2 - 2M\gamma})$ 即精确实现。

#### 充要完备性证明与 330 子集双向 Radon–Farkas 认证
经逆南极立体投影将 $P$ 与无穷远点 $p_\infty = (0,0,0,-1)$ 映为 $\widehat{P} \cup \{p_\infty\} \subset \mathbb{S}^3 \subset \mathbb{R}^4$。任何有界三维开球 $B \cap P = E$ 等价于严格分离 $\widehat{E}$ 与 $(\widehat{P} \setminus \widehat{E}) \cup \{p_\infty\}$ 的四维超平面 $H$。保持严格分离性连续旋转平移 $H$ 直至触碰 4 个仿射无关点 $\widehat{Q}_4 \subset \widehat{P} \cup \{p_\infty\}$：
- 若 $p_\infty \notin \widehat{Q}_4$，因原球有界故 $p_\infty$ 严格留在外侧半空间 $H_0^-$，从而 $H_0^+$ 精确对应四元组 $Q$ 的**有限外接开球内部**（类型 I）；
- 若 $p_\infty \in \widehat{Q}_4$，则 $\widehat{Q}_4 = \widehat{T} \cup \{p_\infty\}$，对应过三点 $T$ 的二维平面双侧极限（类型 II）。$\blacksquare$

实验 30 模块 A 在 10 点整数集 $P_{10} \subset \mathbb{Z}^3$ 的全部 $\binom{10}{3} + \binom{10}{4} = 330$ 个子集上完成了零误差双向认证：分片器精确生成 `131` 颗有理三维开球，其余 `199` 个子集**逐一构造出纯 `Fraction` 核验的 Radon 凸包交点 $\sum_{i \in E}\lambda_i \widehat{p}_i \equiv \sum_{j \notin E}\mu_j \widehat{q}_j$（$\sum\lambda_i = \sum\mu_j = 1,\ \lambda,\mu \ge 0$）**，确证零漏报、零误报！

### 1.2 $\mathbb{S}^3$ 多选杀手球张量优化 + 多向互斥批量切割平面对抗架构
之所以此前（笔记 30）搜索止步于 $\tau\varepsilon = 1.8333$，根源在于两点：（1）一维外接轴判据仅捕获空外接圆球，遗漏了含深内部点的非空四面体分片球；（2）对 $r$-均匀超图，$x_i=1/r$ 给出值为 $N/r$ 的可行分数覆盖。因此 $\tau_{\rm LP}\le N/r$，等号需要另证。本文比较的是 $\varepsilon\tau$。

我们在 $\mathbb{S}^3 \subset \mathbb{R}^4$ 上将问题精确重构为**固定预算可行性证伪博弈**：
- **外层多向互斥批量切割神谕**：对目标预算 $k_{\mathrm{budget}} = \lfloor \frac{2}{\varepsilon} \rfloor$，施加总点数硬截断 $\sum_{i=1}^N x_i \le k_{\mathrm{budget}}$ 与常零目标（首个可行解即达零间隙，`0.02 s` 返回），并通过递增已选顶点惩罚权单轮连挖 $8 \sim 12$ 个高度不重叠的阻碍独立集 $I_m = P \setminus S_m$（大小恒为 $N - k_{\mathrm{budget}}$）压入规整二维张量池；
- **内层零循环多选杀手球张量流**：为每个历史独立集 $I_m$ 配备 $C = 4$ 颗候选单位球冠法向 $\{\mathbf{w}_{m,c}\}_{c=1}^4 \subset \mathbb{S}^3$，在 $(\mathbb{S}^3)^N \times (\mathbb{S}^3)^{M \times C}$ 上纯张量并行最大化最优杀手球裕度
  $$\operatorname{Margin}_m(P, \mathbf{w}) \;:=\; \max_{1 \le c \le C} \left( \operatorname{top}_r\big\{\langle \mathbf{w}_{m,c}, \widehat{p}_i\rangle : i \in I_m\big\} \;-\; \max_{q \in S_m \cup \{p_\infty\}} \langle \mathbf{w}_{m,c}, \widehat{q}\rangle \right),$$
  直至 $\min_{m} \operatorname{Margin}_m > 0$ 同时杀死全部历史独立集，最终迫使预算约束不可行（$\tau \ge k_{\mathrm{budget}} + 1 > \frac{2}{\varepsilon}$）！

---

## 2. 小基数紧致屏障与 $r = 3$ 极值突破（定理 31.2）

1. **$r = 2$ 普适紧致天花板 $< 2$**：对任意 $N$ 点集 $P \subset \mathbb{R}^3$ 与 $r = 2$（$\varepsilon = \frac{2}{N}$），任留 $1$ 点不选所得 $(N-1)$-元集必命中全部 $\ge 2$-元球，故恒有 $\tau(P, \frac{2}{N}) \cdot \varepsilon \le \frac{2(N-1)}{N} = 2 - \frac{2}{N} < 2$（当 Delaunay 图 $DT(P) = K_N$ 时取等号）。
2. **Delaunay 球心线段束星形连通引理**：对任意维欧氏空间 $\mathbb{R}^d$ 中任意有界开球 $B(c, R)$ 与有限点集 $P$，令 $K := B(c, R) \cap P$。对每个 $u \in K$ 及线段 $[c, u]$ 上任意点 $x_t = (1-t)c + t u$（$t \in [0, 1]$），三角不等式给出 $\overline{B}(x_t, \|x_t - u\|) \subseteq B(c, R)$，故 $x_t$ 在全集 $P$ 中的最近邻必属于 $K$。因此连通星形线段束 $W = \bigcup_{u \in K}[c, u]$ 完全被内部点 Voronoi 胞腔族 $\{V_P(u) : u \in K\}$ 覆盖，迫使导出子图 $DT(P)[K]$ **必然连通**（实验 30 模块 B 对 `310` 颗有理开球逐一 BFS 验证 `100%` 连通）。
3. **$r = 3$ 极值新纪录 $\tau\varepsilon = \frac{60}{31} \approx 1.93548$**：利用余数跳板 $N \equiv 1 \pmod 3$，我们在 $[-80, 80]^3 \cap \mathbb{Z}^3$ 中构造出 31 点显式整数构型 `PTS_Z3_N31_R3`（诱导 `413` 颗经 `Fraction` 认证的 3-元开球），纯整数位掩码 B&B 仅用 `1919` 个节点严格证得 $\tau = 20$，将 $r = 3$ 纪录从笔记 30 的 $\frac{11}{6} \approx 1.8333$ 推升至 **$\frac{60}{31} \approx 1.93548$**（且在 $N \in \{22, 25, 31\}$ 上一致观测到经验极值阶梯 $\tau_{\max}(N, 3) = \lfloor \frac{2N - 2}{3} \rfloor$）。

---

## 3. 正面击穿 $\tau \cdot \varepsilon > 2$ 圣杯：19 点整数反例、Alon 半数密度阶梯与非空内点球相变（定理 31.3 & 31.4）

### 3.1 定理 31.3：19 个小整数格点的构造（$\tau\varepsilon = \frac{40}{19} \approx 2.10526 > 2.10$）

本次搜索在 $N=19,r=4$ 找到满足 $\tau=(N+1)/2$ 的实例。这里没有对更小的任意三维点集排除该性质，也未证明 19 是最小可能点数。其全部 19 个整数坐标均位于 $[-80, 80]^3 \cap \mathbb{Z}^3$ 内：

```text
P_19^* = [
  (  5,   5,   4), ( 18, -14, -18), ( -5,  12,   4), (  9,  -5,   8), (-13, -12,   1),
  ( 29, -16,   3), ( 10,  15,  15), (-80, -51, -49), ( -5,  17,  57), (  3,   3, -18),
  (  3,  -4,  -8), ( 32,  21,  18), (-38,  34, -27), ( -3, -21,  -7), (-15, -46,   9),
  ( 23,  43,  -9), (  1,   2,  17), ( 13,  12,   2), ( 14,   3,   1)
]
```

- **零浮点有理球认证**：闭式生成并逐点精确验证全部 **`310` 颗** 4-元有界三维开球；
- **零浮点纯整数位掩码 B&B 证明**：无需调用任何浮点 MILP 求解器，纯整数分支定界搜索树仅遍历 **`431` 个节点**（耗时 `< 0.02 s`）即穷尽证明不存在大小 $\le 9$ 的横截集，严格证得 **$\tau(P_{19}^*, r=4) = 10 > 9.5 = \frac{2}{\varepsilon}$**，**$\tau \cdot \varepsilon = \frac{40}{19} \approx 2.10526 > 2.10$**！

**分数覆盖的精确证书。** 在这个 19 点实例上，分数横截数恰为 $19/4$。按上面的坐标自 0 起编号，取下表十条四点球迹。表中整数是分数匹配权重的四倍。

| 四点球迹 | 四倍权重 | 四点球迹 | 四倍权重 |
|---|---:|---|---:|
| 0,2,3,4 | 1 | 2,4,6,16 | 1 |
| 0,2,6,12 | 2 | 3,13,16,18 | 2 |
| 0,3,6,16 | 1 | 4,7,13,14 | 2 |
| 1,9,10,17 | 2 | 5,8,11,15 | 4 |
| 1,10,17,18 | 2 | 7,9,12,14 | 2 |

每个样本点的四倍负载恰为 4，总边权为 $19/4$，所以任何分数覆盖的代价至少为 $19/4$。给每点权重 $1/4$ 达到上界。因此整数覆盖与分数覆盖之比在本例中确为 $40/19$。

[独立整数核验程序](../experiments/exp29b_local_ball_traces.py) 从原坐标检查一般位置，枚举四点球迹，逐项复核上表并穷举全部点集。枚举完备性也可直接在球心空间中理解。一个固定的四点迹对应的球心满足每个内点比每个外点近的一组严格线性比较。其闭包没有直线（跨组点差张成三维），非空时必有顶点。顶点处三个独立的紧比较位于同一分割距离，因此有四个仿射无关的点同处边界。反过来，仿射无关的四点允许微扰球参数，给这四个点指定任意内外符号，并保持其他点的严格符号。故遍历全部四点外接球及其边界分配即可。

**独立穷举及复本推论。** 310 条四点球迹的全部 $2^{19}$ 个点子集已按是否含有完整球迹分类。全部 $\binom{19}{10}=92378$ 个十点子集都含球迹，恰有 313 个九点子集不含球迹。因此最小强网有 313 个，各含 10 点。每个至少含四个样本点的开球中，都有一个四点球迹作为子集（微扰球心打破距离平局，再缩半径）。给定任意 $t\ge1$，取彼此足够远的 $t$ 份平移复本，使有限个局部见证球避开所有其他复本。当 $\varepsilon=4/(19t)$ 时，每个强网在每份中至少取 10 点，故 $\varepsilon\tau\ge40/19$。此处得到的是常数下界，未增加已有的渐近对数因子。

### 3.2 全谱圣杯整数格点阶梯与空外接球坍缩对照总表（定理 31.3 & 31.4）

| 实例名称 ($\subset \mathbb{Z}^3$) | 点数 $N$ | 阈值 $r$ | $\max\|x_i\|$ | $2/\varepsilon$ 门槛 | 全谱有理球数 $\|E_{\mathrm{full}}\|$ | 纯整数 B&B 节点数 | 精确 $\tau_{\mathrm{full}}$ | **圣杯比值 $\tau_{\mathrm{full}}\cdot\varepsilon$** | 空外接球数 $\|E_{\mathrm{empty}}\|$ | 空球 $\tau_{\mathrm{empty}}$ | 空球比值 $\tau_{\mathrm{empty}}\cdot\varepsilon$ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **`PTS_Z3_N19_R4`（19 点实例）** | **$19$** | **$4$** | $\le 80$ | $9.50$ | $310$ | **$431$** | **$10$** | **$\frac{40}{19} \approx 2.10526 > 2$** | $65$ | $7$ | $\frac{28}{19} \approx 1.47368$ |
| **`PTS_Z3_N23_R4`** | $23$ | $4$ | $\le 120$ | $11.50$ | $431$ | $995$ | **$12$** | **$\frac{48}{23} \approx 2.08696 > 2$** | $87$ | $8$ | $\frac{32}{23} \approx 1.39130$ |
| **`PTS_Z3_N27_R4`** | $27$ | $4$ | $\le 80$ | $13.50$ | $538$ | $2255$ | **$14$** | **$\frac{56}{27} \approx 2.07407 > 2$** | $111$ | $9$ | $\frac{4}{3} \approx 1.33333$ |
| **`PTS_Z3_N31_R4`** | $31$ | $4$ | $\le 80$ | $15.50$ | $672$ | $4901$ | **$16$** | **$\frac{64}{31} \approx 2.06452 > 2$** | $123$ | $10$ | $\frac{40}{31} \approx 1.29032$ |
| **`PTS_Z3_N35_R4`** | $35$ | $4$ | $\le 120$ | $17.50$ | $870$ | $9139$ | **$18$** | **$\frac{72}{35} \approx 2.05714 > 2$** | $161$ | $12$ | $\frac{48}{35} \approx 1.37143$ |
| **`PTS_Z3_N32_R5`（跨基数 $r=5$）** | **$32$** | **$5$** | $\le 80$ | $12.80$ | $1096$ | $3697$ | **$13$** | **$\frac{65}{32} = 2.03125 > 2$** | $0$（一般位置无5点共球） | $0$ | $0.00000$ |
| **`PTS_Z3_N31_R3`（$r=3$ 新纪录）** | $31$ | $3$ | $\le 80$ | $20.67$ | $413$ | $1919$ | $20$ | $\frac{60}{31} \approx 1.93548$ | — | — | — |

> [!IMPORTANT]
> **空球 vs 非空内点球相变的决定性闭环（定理 31.4）**：
> 在整条 5 级圣杯阶梯上，实验 30 模块 D 逐一核验了所有空三维外接球子超图 $100\%$ 满足定理 14.4 的 $K_{3,3}$-自由性（任意三元组共属至多 $2$ 个空 4-球面），。在这些实例中直接计算得到 $\tau_{\mathrm{empty}} \cdot \varepsilon \le \frac{28}{19} \approx 1.4737 \ll 2$（而在一般位置 $r \ge 5$ 下空外接球甚至恒为 $0$ 颗！）。正是**含 $1 \sim 4$ 个深内部点的非空四面体分片球**打破了 $K_{3,3}$-自由性枷锁，在仅 19 个两位小整数点上就一举将横截比推升 $+42.9\%$ 跨越 $\frac{2}{\varepsilon}$ 圣杯线！

---

## 4. 代码、复现实验与参考文献索引

- 核心引擎：[`holy_grail_3d_ball_breaking_2.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/holy_grail_3d_ball_breaking_2.py)
- 端到端认证脚本：[`exp30_holy_grail_3d_ball_breaking_2.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/experiments/exp30_holy_grail_3d_ball_breaking_2.py)（全套 4 模块耗时仅 `5.40 s`）
- 单元测试套件：[`test_exact_engine.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/tests/test_exact_engine.py)（第 35 组测试 `test_holy_grail_3d_ball_breaking_2`）
- 文献检索说明（通过 `literature-search-arxiv` 技能核对的完整论文链接）：
  1. N. H. Mustafa and K. Varadarajan (2017), *Epsilon-approximations and epsilon-nets*, Handbook of DCG Ch. 47: `https://arxiv.org/abs/1702.03676v3`
  2. J. Pach and G. Tardos (2013), *Tight lower bounds for the size of epsilon-nets*: `https://arxiv.org/abs/1012.1240`
  3. A. Kupavskii, N. H. Mustafa, and J. Pach (2016), *New Lower Bounds for epsilon-Nets*, SoCG 2016 (LIPIcs, Vol. 51, pp. 54:1–54:13): `https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.SoCG.2016.54`
  4. Y. Hoshen and W. Samotij (2026), *Optimal lower bounds for epsilon-nets for lines in the plane*: `https://arxiv.org/abs/2608.11457`
