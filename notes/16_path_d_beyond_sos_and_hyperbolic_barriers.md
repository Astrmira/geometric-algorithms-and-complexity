# 研究笔记 16（路径 D / 原路线 3）：非局部同调割天花板、迭代 $\mathcal{C}(\mathrm{SoS}_D+\mathrm{AIP}_D)$ 崩溃、双曲谱界与覆盖代数缺陷的严格边界

> **对应核心引擎**：[`src/path_d_beyond_sos.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/path_d_beyond_sos.py)
> **对应零浮点端到端认证实验**：[`experiments/exp15_path_d_beyond_sos.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/experiments/exp15_path_d_beyond_sos.py)
> **对应单元测试**：[`tests/test_exact_engine.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/tests/test_exact_engine.py) 中的 `test_path_d_beyond_sos()`
>
> **严正勘误与论断收窄说明**：
> 本笔记初稿曾在第 3 节与第 5 节过度外推，将单个覆盖的代数缺陷 $\varepsilon_{\mathrm{alg}}(C) = 0$ vs $> 0$ 解释为“最坏情形优化难度的统一分界线”，并将有限样本实验外推为向稀疏 LPN / Goldreich PRG / Feige 假设乃至 $\mathsf{P}$ vs $\mathsf{NP}$ 的等价桥梁。经严格反例审计（见下节 **命题 16.4：9 点 30 边 10-正则连通简单 3-超图反例 $H_9$**），**我们正式撤回全部过度外推总论**，仅保留 100% 严格成立的定理、代数恒等式、条件恢复命题、反例与如实有限实验记录，并将带噪种植检测明确界定为独立于最坏情形 $\mathsf{P}$ vs $\mathsf{NP}$ 归约的开放问题。

---

## 0. 严格成立的结果清单与明确划定的论断边界

本笔记围绕高围长 $k$-一致超图点覆盖（及欧氏/双曲自诱导半空间覆盖）上的非局部方法，严格确立以下五项独立且边界清晰的结果：

| 编号 | 严格成立的数学结论 / 实证范围 | 明确不宣称的越界推论 |
| :--- | :--- | :--- |
| **定理 16.1** | 在边界扩展且高围长的 $k$-一致超图（$k \ge 3$）上，全体模 $2 \le p \le P$ 全局 Chvátal–Gomory 1-秩同调割的联合抬升无条件被锁死在 $\frac{n}{k} + O_{k,\Delta}(P)$（**$+O(1)$ 常数天花板**，与 $k=2$ 的 $\Omega(n)$ 形成锐利相变）。 | 仅针对 1-秩模 $p$ 割闭包，不排除高秩割或谱松弛。 |
| **定理 16.2** | ① 对任意 $k_{\min} \ge 2$ 超图，全图 $n$-阶精确 Möbius 测度证得 $\operatorname{AIP}_n(H) = 0$；<br>② 全支撑混合伪分布 $\tilde{\mathbb{E}}_{\mathrm{super}}$ + 3-覆盖整数平移见证 $c^{(U,A,K)}$ 证得无限轮迭代 $\mathcal{C}(\mathrm{SoS}_{\Omega(N^{1-\delta})} + \mathrm{AIP}_{\Omega(N^{1-\delta})})$ 零消去，且无损前推至 $d = O(\log N)$ 欧氏与常维 $\mathbb{H}^{2k+1}$。 | 证明的是该特定迭代凸+仿射松弛层级的下界，而非全部多项式时间算法的下界。 |
| **定理 16.3** | ① $(k, d)$-正则超图 2-阴影谱界 $\frac{\operatorname{VC}(H)}{n} \ge \frac{d}{d(k-1)+\lambda}$，在双曲普遍覆叠 $T_{k,d}$ 的 Ramanujan 超图（$d \ge k$）上精确分解为完美平方 $\frac{d}{(\sqrt{(d-1)(k-1)}+1)^2}$；<br>② **逐覆盖** MDS-刚性稳定不等式 $\varepsilon_{\mathrm{alg}}(C) \le \frac{k(k-1)}{k-2}\alpha\delta + \frac{k\alpha(1-\alpha)}{k-2}\frac{\lambda}{d}$；<br>③ **零缺陷代数恒等式与条件还原**：若某覆盖 $C$ 满足 $\varepsilon_{\mathrm{alg}}(C)=0$，则 $\mathbf{1}_{V\setminus C} \in \ker_{\mathbb{F}_q}(B_H)$；**当且仅当额外满足 $\dim_{\mathbb{F}_q}\ker_{\mathbb{F}_q}(B_H) = 1$ 且 $C \ne V$ 时**，有限域消元可唯一还原 $C$。 | 不宣称“一切种植实例必有 $\dim\ker=1$”；不宣称 $\varepsilon_{\mathrm{alg}}(C) > 0$ 必然阻止核方法解出最优值。 |
| **命题 16.4（反例）** | 构造并 $2^9=512$ 穷举认证 9 点 30 边 10-正则连通简单 3-超图 $H_9$：同一张图上存在两个全局最优覆盖 $C_1$（$\varepsilon_{\mathrm{alg}}=0$）与 $C_2$（$\varepsilon_{\mathrm{alg}}=3/5$），且 $\dim\ker_{\mathbb{F}_2}(B_{H_9}) = 1$ 直接恢复 $C_1$ 解出 $\operatorname{OPT}=5$。 | **直接证伪**“只要某最优/秘密覆盖具正缺陷，核方法就无法求最优值”以及“$\varepsilon_{\mathrm{alg}}$ 刻画图的最坏情形难度分界”的误判。 |
| **命题 16.5（代数矩 + 有限观测）** | 显式分布 $\mu_p$（$p = \frac{1}{2}+\delta > \frac{1}{2}$）在 $\{0,1\}^3 \setminus \{000\}$ 上精确满足 2-wise 独立性与正权重-2 比例 $3(1-p)(2p-1) > 0$；在有限样本 $n=120, m=480$ 上如实观测到 $\dim\ker_{\mathbb{F}_2}=0$ 与非回溯谱比 $\approx 1.01\text{–}1.02$。 | **不宣称**已证明分布渐近不可区分；**不宣称**存在到稀疏 LPN / Goldreich PRG / Feige 假设或第 15 篇 $\mathbb{H}^3$ 网格归约的保持难度归约。 |
| **定理 16.6（线性规模、固定正比例全候选不可避噪最坏情形间隙！）** | **从反例 $H_9$ 正面凹紧并升维至固定正比例！** ① 证明对一切素数 $q$（$k=q+1$）与一切二元向量 $z \in \{0,1\}^n$ 恒成立通用主引理 $\tau(H) \le n - |z| + \|Bz \bmod q\|_0$，将图级不变量 $\mathcal{D}_K^{(q)}(H) := \min_{|z|\ge n-K} \|Bz \bmod q\|_0$ 直接锁死在最小点覆盖预算 $\tau(H)$ 上；<br>② 经 Håstad Gap-3-LIN($\mathbb{F}_2$) + **显式折叠 Gabber–Galil 常度扩展图**（$\Delta \le 16, h \ge \frac{8-5\sqrt{2}}{16} > 0.058$）+ **私有度-1 顶点消去** + 矛盾坏块，构造**线性规模（$n = \Theta(M_0), m = \Theta(M_0)$）确定性最坏情形 $\mathsf{NP}$-hard 简单 3-超图族**（并无损推入 $d = O(\log N)$ 欧氏与常维 $\mathbb{H}^7$），对任意常数因子 $C \ge 1$ 严格实现**固定正比例**四链 $0 < \Omega(\varepsilon) \le \frac{\mathcal{D}_{K_0}^{(2)}(H_{\mathrm{YES}})}{m} \le O(\varepsilon) < C\cdot O(\varepsilon) < \Omega(1) \le \frac{\mathcal{D}_{K_0}^{(2)}(H_{\mathrm{NO}})}{m}$ —— YES 侧全员不可避噪（彻底免疫 $H_9$ 反例），NO 侧全员常数比例高残差！ | 属于最坏情形线性规模 $\mathsf{NP}$-hard 归约族，严格区分于平均情形随机种植分布（开放问题 16.1），仍不宣称平均情形与最坏情形等价。 |

---

## 1. 定理 16.1：全局模 $p$ 同调割的“$+O(1)$ 常数天花板”无条件定理

### 1.1 定理陈述

> **定理 16.1（全局模 $p$ Chvátal–Gomory 1-秩割的 $+O(1)$ 天花板与 $k=2$ vs $k\ge 3$ 相变）**
> 设 $H = ([n], \mathcal{E})$ 为任意 $k$-一致超图（$k \ge 3$），满足边界扩展：存在 $\eta \in (0, \frac{1}{2})$ 与 $\tau \ge 1$，使对所有 $1 \le |S| \le 2\tau$ 均有 $|\Gamma(S)| \ge (k - \frac{3}{2} + \eta)|S|$。对任意给定整数模 $p \ge 2$，若 $H$ 的 Berge 围长满足 $g(H) > \frac{k p}{k - 3 + 2\eta}$，则均匀分数向量
> $$x_v \;\equiv\; \frac{1}{k} + \frac{p - 1}{2 k \tau} \qquad (\forall\, v \in [n])$$
> **同时满足全体 $p^{|\mathcal{E}|}$ 条模 $p$ 全局 Chvátal–Gomory 割**：
> $$\sum_{v \in [n]} \left\lceil \frac{d_z(v)}{p} \right\rceil x_v \;\ge\; \left\lceil \frac{\sum_{e \in \mathcal{E}} z_e}{p} \right\rceil \qquad \forall\, z \in \{0, 1, \dots, p - 1\}^{\mathcal{E}}.$$
> 特别地，记 $\mathcal{P}_{\mathrm{mod}\le P}^{(1)}(H)$ 为同时加入全部模 $2 \le p \le P$ 全局同调割后的 1-秩闭包，在随机/边界扩展高围长线性密度超图（$\tau = \Omega_{k,\Delta}(n)$，删去 $o(n)$ 条短圈即可达 $g(H) = \Omega(\log n)$）上：
> $$\min_{x \in \mathcal{P}_{\mathrm{mod}\le P}^{(1)}(H)} \sum_{v=1}^n x_v \;\le\; \frac{n}{k} + \frac{(P - 1)\, n}{2 k \tau} \;=\; \frac{n}{k} + O_{k,\Delta}(P),$$
> 尽管真实最优值高达 $\operatorname{OPT}(H) \ge (1 - o_\Delta(1)) n$。

### 1.2 完整 6 行自洽证明

任取非零向量 $z \in \{0, 1, \dots, p - 1\}^{\mathcal{E}}$，记 $S := \operatorname{supp}(z)$，$L := \sum_{e \in S} z_e \ge |S|$，$d_z(v) := \sum_{e \ni v} z_e$（显然 $\sum_{v} d_z(v) = k L$）。定义小数余项 $\operatorname{frac}_p(a) := \lceil a/p \rceil - a/p \in \{0, \frac{1}{p}, \dots, \frac{p-1}{p}\}$。将 $x_v \equiv \frac{1}{k} + \delta$（其中 $\delta := \frac{p - 1}{2 k \tau}$）代入左端减右端：
$$\mathrm{LHS}(x) - \mathrm{RHS} \;=\; \left(\frac{1}{k} + \delta\right)\left(\frac{k L}{p} + \sum_{v \in [n]} \operatorname{frac}_p(d_z(v))\right) - \left(\frac{L}{p} + \operatorname{frac}_p(L)\right)$$
$$\ge\; \frac{k \delta L}{p} \;+\; \frac{1}{k} \sum_{v \in [n]} \operatorname{frac}_p(d_z(v)) \;-\; \frac{p - 1}{p}. \tag{16.1}$$
按支撑大小 $|S|$ 分三种互斥情形：
1. **超大链（$|S| > 2\tau$）**：因 $L \ge |S| > 2\tau$，直接由第一项得 $\frac{k\delta L}{p} > \frac{k \cdot \frac{p-1}{2k\tau} \cdot 2\tau}{p} = \frac{p-1}{p}$，故 $\mathrm{LHS}(x) - \mathrm{RHS} > 0$。
2. **中链（$\frac{kp}{k - 3 + 2\eta} \le |S| \le 2\tau$）**：记 $U(S) := \{v : \deg_S(v) = 1\}$ 为 $S$ 的唯一邻点集。由边界扩展关联计数 $2(|\Gamma(S)| - |U(S)|) \le k|S| - |U(S)|$，得
   $$|U(S)| \;\ge\; 2|\Gamma(S)| - k|S| \;\ge\; (k - 3 + 2\eta)|S|.$$
   对每个 $v \in U(S)$，其唯一关联边 $e$ 满足 $z_e \in \{1, \dots, p-1\}$，故 $d_z(v) = z_e \not\equiv 0 \pmod p$，于是 $\operatorname{frac}_p(d_z(v)) \ge \frac{1}{p}$。代入式 (16.1) 第二项：
   $$\frac{1}{k} \sum_{v \in U(S)} \operatorname{frac}_p(d_z(v)) \;\ge\; \frac{k - 3 + 2\eta}{k p} |S| \;\ge\; 1 \;>\; \frac{p - 1}{p},$$
   故甚至在 $\delta = 0$ 时即已严格满足。
3. **短链（$|S| < \frac{kp}{k - 3 + 2\eta} < g(H)$）**：因 $|S| < g(H)$，子超图 $S$ 是 Berge-无环超图，因而平衡（Berge 1972; Fulkerson–Hoffman–Oppenheim 1974），其 LP 多面体严格整性，任何支集在 $S$ 上的有效割均不可能切掉 $x_v \ge \frac{1}{k}$。

三种情形穷尽所有 $z$，证毕。$\blacksquare$

---

## 2. 定理 16.2：全图 $n$-阶 Möbius $\mathbb{Z}$-仿射崩溃与同步击穿迭代 $\mathcal{C}(\mathrm{SoS}_{\Omega(N^{1-\delta})} + \mathrm{AIP}_{\Omega(N^{1-\delta})})$

### 2.1 定理陈述与完整自洽证明

在路径 B（[`notes/12_path_b_sos_and_moment_embedding.md`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/notes/12_path_b_sos_and_moment_embedding.md)）中，裸版 $\mathbb{F}_q$-MDS 伪分布 $\tilde{\mathbb{E}}_{\mathrm{MDS}}^{(D)}$ 仅支撑于线性码 $C_e$，因此会被联立的仿射整数规划 $\mathrm{AIP}$ 直接通过支撑检查排斥。以下定理构造全支撑混合伪分布与显式 3-覆盖整数平移见证，证明即使将近线性阶 SoS 与全局 $\mathbb{Z}$-仿射规划 / 上同调一致性无限轮迭代耦合形成 $\mathcal{C}(\mathrm{SoS}_D + \mathrm{AIP}_D)$（Ciardo–Živný STOC 2023; Chan–Ng STOC/ECCC 2025），在 $k$-超图点覆盖、$d = O(\log N)$ 欧氏与常维双曲 $\mathbb{H}^{2k+1}$ 自诱导半空间覆盖上仍然全部失效。

> **定理 16.2（全局 $\mathrm{AIP}_n$ 无穷间隙与迭代 $\mathcal{C}(\mathrm{SoS}_D + \mathrm{AIP}_D)$ 同步崩溃定理）**
> 1. **（全图 $n$-阶精确 Möbius $\mathbb{Z}$-仿射崩溃）** 对任意最小边长 $k_{\min} = \min_{e \in \mathcal{E}} |e| \ge 2$ 的超图 $H = ([n], \mathcal{E})$，定义整数测度
>    $$c_A \;:=\; \sum_{S \subseteq A} (-1)^{|A| - |S|}\,\mathbf{1}\big[S \in \mathrm{VC}(H)\big] \;\in\; \mathbb{Z} \qquad (\forall\, A \subseteq [n]).$$
>    则 $c$ 严格满足：① $\operatorname{supp}(c) \subseteq \mathrm{VC}(H)$；② $\sum_{A} c_A = 1$；③ 对任意子集 $U \subseteq [n]$，$c$ 向 $U$ 的边缘严格等于 $c_{H[U]}$；④ 全体大小 $< k_{\min}$ 的边缘恒为 $0$，从而 **$\operatorname{AIP}_n(H) = \sum_{A} c_A |A| = 0$**。
> 2. **（无限轮迭代协同层级 $\mathcal{C}(\mathrm{SoS}_D + \mathrm{AIP}_D)$ 同步零消去）** 设 $H$ 为定理 12.2 中的边界扩展 $k$-一致超图（$k = q + 1$，$D = \Omega(N^{1-\delta})$）。令 $\mathcal{D}_{\mathrm{all}}^{(D)}$ 为遍历全部 $|U| \le D$ 与 $A \in \mathrm{VC}(H[U])$ 的真实全局点覆盖 $V_{U, A} := A \cup ([n] \setminus U)$ 上的均匀分布，定义**全支撑混合伪分布**：
>    $$\tilde{\mathbb{E}}_{\mathrm{super}} \;:=\; \left(1 - \frac{1}{n}\right)\tilde{\mathbb{E}}_{\mathrm{MDS}}^{(D)} \;+\; \frac{1}{n}\,\mathcal{D}_{\mathrm{all}}^{(D)}.$$
>    则 $\tilde{\mathbb{E}}_{\mathrm{super}}$ 是合法度-$D$ SoS 伪分布，目标值 $\le \frac{n}{k-1} + 1$，且对一切 $|U| \le D$ 有 $\operatorname{supp}(\tilde{\mathbb{E}}_{\mathrm{super}}|_U) = \mathrm{VC}(H[U])$。配合 3-覆盖整数仿射平移见证（任取 $w \notin U$ 与任意整数目标 $K \in \mathbb{Z}$）：
>    $$c^{(U, A, K)} \;:=\; \delta_{V_{U, A}} \;-\; \big(|V_{U, A}| - K\big)\big(\delta_{[n]} - \delta_{[n] \setminus \{w\}}\big),$$
>    无限轮迭代闭包 $\mathcal{C}(\mathrm{SoS}_D + \mathrm{AIP}_D)$ 在任意轮次消除零个局部赋值。
> 3. **（欧氏与常维双曲无损几何推送）** 经定理 12.1 确定性矩曲线 + 双极码嵌入与定理 12.3 常维双曲嵌入，上述崩溃无损前推至 $d = O(\log N)$ 欧氏 `Min-Directed-Nav-d`（紧致 $\Omega(\log N)$ 间隙）及常维双曲 $\mathbb{H}^{2k+1}$（线性阶间隙 $k - 1 - \varepsilon$）。

#### 证明
- **第 1 部分**：在商环 $\mathbb{Z}[X_1, \dots, X_n] / \langle X_v^2 - X_v \rangle$ 中令 $P_H(X) := \prod_{e \in \mathcal{E}}(1 - \prod_{v \in e}(1 - X_v)) = \sum_{A \subseteq [n]} c_A \prod_{v \in A} X_v$。因 $P_H(\mathbf{1}_S) = \mathbf{1}[S \in \mathrm{VC}(H)]$，由布尔格 Möbius 反演得 $c_A = \sum_{S \subseteq A}(-1)^{|A|-|S|}\mathbf{1}[S \in \mathrm{VC}(H)]$。若 $A \notin \mathrm{VC}(H)$ 则其全部子集皆非点覆盖，故 $c_A = 0$；取 $X = \mathbf{1}_{[n]}$ 得 $\sum_A c_A = 1$；边缘化至 $U$ 对应令 $X_w = 1$（$w \notin U$），直接得 $P_H(X_U, \mathbf{1}_{[n]\setminus U}) \equiv P_{H[U]}(X_U)$；当 $|U| < k_{\min}$ 时 $P_{H[U]} \equiv 1$，故全部低阶边缘与总目标 $\sum_A c_A |A|$ 均为 $0$。
- **第 2 部分**：每个 $V_{U, A} = A \cup ([n]\setminus U)$ 均覆盖全部边 $e \subseteq U$（被 $A$ 覆盖）与 $e \not\subseteq U$（被 $[n]\setminus U$ 覆盖），故 $\mathcal{D}_{\mathrm{all}}^{(D)}$ 为真实全局整数解凸组合，自动满足任意阶 SoS；从而 $\tilde{\mathbb{E}}_{\mathrm{super}}$ 满足度-$D$ SoS、目标 $\le (1 - \frac{1}{n})\frac{n}{q} + 1 \le \frac{n}{k-1} + 1$ 且全局部支撑等于 $\mathrm{VC}(H[U])$。同理 $[n]$ 与 $[n]\setminus\{w\}$（$k \ge 2$）皆为真实全局覆盖，$c^{(U,A,K)}$ 仅用 3 个真实覆盖即实现总权 $1$、目标 $K$ 且对 $(U, A)$ 赋非零整数权（若 $A = U$ 且 $K = n - 1$ 改用 $[n]\setminus\{w, w'\}$），故迭代固定点消除零个局部赋值。
- **第 3 部分**：在欧氏与双曲几何嵌入中置元素点变量 $x_{p_e} \equiv 0$（双曲附置南极守卫点 $x_g \equiv 1$），因集合点互覆盖，任一全局超图覆盖均对应精确几何覆盖可行解，故前推 100% 无损。$\blacksquare$

---

## 3. 定理 16.3：双曲普遍覆叠 Ramanujan 完美平方界、逐覆盖 MDS 刚性与条件核还原

### 3.1 定理陈述

> **定理 16.3（2-阴影谱界、双曲普遍覆叠完美平方公式、逐覆盖 MDS 刚性与零缺陷条件还原）**
> 设 $H = ([n], \mathcal{E})$ 为任意 $d$-正则 $k$-一致超图（$k \ge 2, k m = d n$），记 2-阴影邻接矩阵 $A_W := B_H^\top B_H - d I$（$B_H \in \{0, 1\}^{m \times n}$ 为无序关联矩阵），并记 $\lambda := -\lambda_{\min}(A_W|_{\mathbf{1}^\perp}) > 0$。则：
> 1. **（精确 2-阴影谱界与双曲普遍覆叠 Ramanujan 完美平方公式）**
>    $$\frac{\operatorname{VC}(H)}{n} \;\ge\; \frac{d}{d(k - 1) + \lambda}. \tag{16.2}$$
>    在 $(k, d)$-双正则 Ramanujan 超图上（其普遍覆叠是双曲半正则树 $T_{k, d}$，体谱区间为 $[(\sqrt{d-1} - \sqrt{k-1})^2, (\sqrt{d-1} + \sqrt{k-1})^2]$），当 $d \ge k$ 时 $\lambda = 2\sqrt{(d-1)(k-1)} - (k - 2)$，式 (16.2) 分母精确分解为完全平方：
>    $$\frac{\operatorname{VC}(H)}{n} \;\ge\; \frac{d}{\Big(\sqrt{(d - 1)(k - 1)} + 1\Big)^2} \qquad (d \ge k), \tag{16.3}$$
>    在过定阈值 $d > k$（$m > n$）处打开严格正的双曲体谱隙 $(\sqrt{d-1}-\sqrt{k-1})^2 > 0$，线性突破定理 16.1 的 $\frac{1}{k} + O(1/n)$ 天花板并随 $d \to \infty$ 趋近 $\frac{1}{k - 1}$。
> 2. **（逐覆盖定量 MDS-刚性稳定不等式）** 对**给定**合法点覆盖 $C \subseteq [n]$，记 $|C| = (\frac{1}{k-1} + \delta) n$、$\alpha = 1 - |C|/n$，定义该覆盖的**模 $(k-1)$ 代数缺陷**
>    $$\varepsilon_{\mathrm{alg}}(C) \;:=\; \frac{1}{m}\sum_{e \in \mathcal{E}} \mathbf{1}\big[|e \cap C| \notin \{1, k\}\big].$$
>    对一切 $k \ge 3$ 恒有精确不等式：
>    $$\varepsilon_{\mathrm{alg}}(C) \;\le\; \frac{k(k - 1)}{k - 2}\,\alpha\,\delta \;+\; \frac{k\,\alpha(1 - \alpha)}{k - 2}\cdot\frac{\lambda}{d}. \tag{16.4}$$
>    特别地，当 $k = 3$ 时还有精确 3-张量恒等式 $\alpha Q_2(y) + Q_3(y) = -\alpha^3 m$（其中 $y_v = \mathbf{1}[v \notin C] - \alpha$）。
> 3. **（零缺陷代数恒等式与条件唯一还原）** 设 $q := k - 1$ 为素数。若超图 $H$ 存在某个点覆盖 $C \subseteq [n]$ 满足 $\varepsilon_{\mathrm{alg}}(C) = 0$（例如每条边来自 $\mathbb{F}_q$-MDS 码 $\mathrm{RS}_2(\mathbb{P}^1(\mathbb{F}_q))$ 的任意顶点重排），则其补集独立集的指示向量 $\mathbf{1}_{V \setminus C}$ 必然落入无序关联矩阵的 $\mathbb{F}_q$-齐次核：
>    $$B_H\,\mathbf{1}_{V \setminus C} \;\equiv\; \mathbf{0} \pmod q \quad \Longleftrightarrow \quad \mathbf{1}_{V \setminus C} \in \ker_{\mathbb{F}_q}(B_H).$$
>    **进一步，若该实例额外满足 $C \ne V$ 且 $\dim_{\mathbb{F}_q}\ker_{\mathbb{F}_q}(B_H) = 1$**，则无需任何边序或码本知识，仅凭 $O(n^3)$ 有限域 RREF 高斯消元取任一非零核向量 $w \in \ker_{\mathbb{F}_q}(B_H)$ 的零位集合 $\{v : w_v = 0\}$，即可唯一精确还原该覆盖 $C$。（注：$\dim_{\mathbb{F}_q}\ker_{\mathbb{F}_q}(B_H) = 1$ 是必要的附加秩条件，并非所有满足 $\varepsilon_{\mathrm{alg}}(C)=0$ 的实例都自动具备。）

### 3.2 核心证明

- **第 1、2 部分**：设 $I := [n] \setminus C$（$|I| = \alpha n$），$z_v := \mathbf{1}[v \in I]$，$y_v := z_v - \alpha \perp \mathbf{1}$（$\|y\|_2^2 = n\alpha(1-\alpha)$）。记 $m_j$（$0 \le j \le k-1$，$m_k = 0$）为恰含 $j$ 个 $I$-顶点的超边数，则 $\sum_j m_j = m$ 且 $\sum_j j m_j = d|I| = k\alpha m$。展开 2-阴影二次型 $Q_2(y) = \frac{1}{2}y^\top A_W y = \sum_{j=0}^{k-1}\binom{j}{2} m_j - \binom{k}{2}\alpha^2 m$。利用弦差恒等式 $\frac{k-2}{2}j - \binom{j}{2} = \frac{j(k-1-j)}{2}$（在 $j \in \{0, k-1\}$ 为 $0$，在 $1 \le j \le k-2$ 恒 $\ge \frac{k-2}{2}$），精确得
  $$-\frac{1}{2}\lambda\, n \alpha(1-\alpha) \;\le\; \frac{1}{2}y^\top A_W y \;=\; \frac{k(k-1)}{2}\alpha\delta\, m - \sum_{j=1}^{k-2}\frac{j(k-1-j)}{2} m_j \;\le\; \frac{k(k-1)}{2}\alpha\delta\, m - \frac{k-2}{2}\varepsilon_{\mathrm{alg}}(C)\, m.$$
  舍去非负项 $\varepsilon_{\mathrm{alg}}(C)$ 并代入 $km = dn$ 即得式 (16.2)；代入 Ramanujan 体谱下界 $\lambda = 2\sqrt{(d-1)(k-1)} - (k-2)$ 即得完全平方分解 $d(k-1)+\lambda = (\sqrt{(d-1)(k-1)}+1)^2$ 与式 (16.3)；保留 $\varepsilon_{\mathrm{alg}}(C)$ 项移项即得式 (16.4)。对 $k=3$，展开 $Q_3(y) = m_3 - \alpha m_2 + 2\alpha^3 m$（$m_3 = 0$）并与 $Q_2(y) = m_2 - 3\alpha^2 m$ 消去 $m_2$ 得 $\alpha Q_2(y) + Q_3(y) = -\alpha^3 m$。
- **第 3 部分**：$\varepsilon_{\mathrm{alg}}(C) = 0$ 等价于对一切 $e \in \mathcal{E}$ 有 $|e \cap C| \in \{1, q+1\}$，即 $|e \cap (V\setminus C)| \in \{q, 0\}$，故 $(B_H \mathbf{1}_{V\setminus C})_e \equiv 0 \pmod q$（与边内顶点顺序完全无关）。当 $C \ne V$ 时 $\mathbf{1}_{V\setminus C} \ne \mathbf{0}$；若额外有 $\dim_{\mathbb{F}_q}\ker_{\mathbb{F}_q}(B_H) = 1$，则任一非零核向量 $w$ 必为非零标量倍 $w = \gamma\,\mathbf{1}_{V\setminus C}$（$\gamma \in \mathbb{F}_q^\times$），其零位集合严格等于 $C$。$\blacksquare$

---

## 4. 命题 16.4（反例）与命题 16.5（$\mu_p$ 矩恒等式及有限观测边界）

### 4.1 命题 16.4：同一张图上的双最优解反例 $H_9$（否定“$\varepsilon_{\mathrm{alg}}$ 划分图的最坏情形难度”）

> **命题 16.4（9 点 30 边 10-正则连通简单 3-超图反例 $H_9$）**
> 存在一个 $9$ 个顶点、$30$ 条边的连通、简单、精确 $10$-正则 $3$-一致超图 $H_9 = (V, \mathcal{E})$，其全局最小点覆盖大小严格为 $\operatorname{OPT}(H_9) = 5$，且在同一张图 $H_9$ 上同时存在两个全局最优覆盖 $C_1, C_2$：
> 1. $C_1$ 满足 $|C_1| = 5$ 且 **$\varepsilon_{\mathrm{alg}}(C_1) = 0$**；
> 2. $C_2$ 满足 $|C_2| = 5$ 且 **$\varepsilon_{\mathrm{alg}}(C_2) = \frac{18}{30} = \frac{3}{5} > 0$**；
> 3. 关联矩阵 $B_{H_9}$ 在 $\mathbb{F}_2$ 上的齐次核恰好为一维（$\dim_{\mathbb{F}_2}\ker_{\mathbb{F}_2}(B_{H_9}) = 1$），由 $\mathbf{1}_{V \setminus C_1}$ 张成。因此**即使将具有高正缺陷 $\varepsilon_{\mathrm{alg}}(C_2) = 3/5$ 的 $C_2$ 指定为目标/秘密覆盖，核方法仍能通过唯一核向量找到 $C_1$ 并精确求出全局最优值 $\operatorname{OPT}(H_9) = 5$！**

#### 构造与精确证明（手算 + $2^9 = 512$ 穷举零浮点双重验证）
取顶点集 $V = A \sqcup Q$，其中 $A = \{0, 1, 2, 3, 4\}$（5 点），$Q = \{5, 6, 7, 8\}$ 排成四环 $C_4$（边集 $E(C_4) = \{\{5,6\},\{6,7\},\{7,8\},\{8,5\}\}$）。定义 30 条 3-超边：
- **第 1 类（10 条）**：$A$ 中全部 $\binom{5}{3} = 10$ 个三元组；
- **第 2 类（20 条）**：$E(C_4)$ 中每条边与 $A$ 中每个顶点配对构成的三元组 $\{u, v, a\}$（$4 \times 5 = 20$ 条）。

逐项核验：
1. **连通、简单、10-正则**：$A$ 中每点在 $\binom{4}{2} + 4 = 10$ 条边中；$Q$ 中每点在 $2 \times 5 = 10$ 条边中；无重边、无孤立点、全连通。
2. **精确最优值 $\operatorname{OPT}(H_9) = 5$**：为覆盖第 1 类 $\binom{A}{3}$，任何点覆盖 $C$ 必含 $A$ 中至少 3 点。若 $|C \cap A| \in \{3, 4\}$，则至少漏掉 $A$ 中 1 点 $a_0 \notin C$，此时 $C$ 必须覆盖 $a_0$ 所诱导的 4 条第 2 类边 $\{u, v, a_0\}$，即 $C \cap Q$ 必须是 $C_4$ 的点覆盖，至少需 $|C \cap Q| \ge 2$，故总大小 $\ge 3 + 2 = 5$；若 $|C \cap A| = 5$，总大小 $\ge 5$。两类覆盖均恰达 5：
   - **$C_1 := A$**：第 1 类边全含 3 点，第 2 类边全含 1 点 $\implies \varepsilon_{\mathrm{alg}}(C_1) = 0$。
   - **$C_2 := \{0, 1, 2, 5, 7\}$**（$A$ 中 3 点 + $C_4$ 一对对角点）：第 1 类边中恰有 $\binom{3}{2}\cdot 2 = 6$ 条交为 2；第 2 类边中 $C_4$ 每条边恰含 1 个对角点，再配上 $A \cap C_2$ 的 3 点产生 $4 \times 3 = 12$ 条交为 2 的边。总计 $6 + 12 = 18$ 条缺陷边 $\implies \varepsilon_{\mathrm{alg}}(C_2) = \frac{18}{30} = \frac{3}{5}$。
3. **$\dim_{\mathbb{F}_2}\ker_{\mathbb{F}_2}(B_{H_9}) = 1$**：设 $w \in \ker_{\mathbb{F}_2}(B_{H_9})$。对 $A$ 中任意四点 $\{a, b, c, d\}$，由 $w_a + w_b + w_c = 0$ 与 $w_b + w_c + w_d = 0$ 得 $w_a = w_d$，故 $w$ 在 $A$ 上取常数 $c_A$，代入 $3 c_A \equiv 0 \pmod 2 \implies c_A = 0$；再代入第 2 类边得 $w_u + w_v = 0$ 对 $C_4$ 全部边成立，故 $w_5 = w_6 = w_7 = w_8$。因此 $\ker_{\mathbb{F}_2}(B_{H_9}) = \operatorname{span}_{\mathbb{F}_2}\{\mathbf{1}_Q\}$ 严格一维，其零位集合唯一还原 $C_1 = A$！$\blacksquare$

> **核心教训**：$\varepsilon_{\mathrm{alg}}(C)$ 描述的是**某个特定覆盖 $C$ 的代数性质**，哪怕限定 $C$ 为全局最优解，它也不能单独作为输入图 $H$ 的最坏情形优化难度不变量。该反例彻底否定了“只要正缺陷，核方法就无法求最优值”的逐实例解释。

### 4.2 命题 16.5：非线性 2-wise 独立分布 $\mu_p$ 的精确矩恒等式与有限样本实证边界

> **命题 16.5（$\mu_p$ 精确 2-wise 独立性）**
> 对任意 $p \in (\frac{1}{2}, 1)$，定义 $\{0, 1\}^3$ 上的概率分布 $\mu_p$：
> $$\mu_p(000) = 0,\quad \mu_p(\text{wt } 1) = (1 - p)^2,\quad \mu_p(\text{wt } 2) = (1 - p)(2p - 1) > 0,\quad \mu_p(111) = 3p^2 - 3p + 1.$$
> 则 $\mu_p$ 合法非负、支集完全避开 $(0,0,0)$、权重-2 边总概率为 $3(1-p)(2p-1) > 0$，且严格满足 1-元与 2-元独立性：对任意不同坐标 $i \ne j$，有 $\Pr_{\mu_p}[z_i = 1] = p$ 及 $\Pr_{\mu_p}[z_i = z_j = 1] = p^2$。

（直接展开检验：$3(1-p)^2 + 3(1-p)(2p-1) + (3p^2-3p+1) = 1$；单坐标和 $(1-p)^2 + 2(1-p)(2p-1) + (3p^2-3p+1) = p$；双坐标和 $(1-p)(2p-1) + (3p^2-3p+1) = p^2$。$\blacksquare$）

**严格范围界定**：
- 在下方模块 3E 的有限样本实验（$n=120, m=480$）中，按 $\mu_{0.52}$ 与 $\mu_{0.55}$ 采样的种植实例上，确实观测到 $\dim\ker_{\mathbb{F}_2}(B_H) = 0$ 且二部非回溯 Hashimoto 谱比 $|\mu_3|/\sqrt{|\mu_1|} \approx 1.011\text{–}1.015$（与纯随机样本 $1.029$ 接近）；
- **但必须诚实声明**：上述有限样本观测**并未证明**种植 $\mu_p$ 分布与纯随机 3-超图分布渐近不可区分，**也未建立**任何到稀疏 LPN、Goldreich PRG 或 Feige 随机 $k$-CSP 假设的归约，**更未建立**与第 15 篇最坏情形 $\mathbb{H}^3$ 网格归约（[`notes/15_route1_low_dim_dichotomy.md`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/notes/15_route1_low_dim_dichotomy.md)）之间的保持难度归约（第 15 篇的归约完全独立于本篇的种植模型）。参照已有文献的严谨范式（如 Feldman–Perkins–Vempala, `arXiv:1311.4821` 将种植 $k$-CSP 检测下界严格限定于统计查询 SQ 等具体模型），该检测问题的渐近计算复杂度仍是完全独立的开放研究问题。

### 4.3 定理 16.6（正面凹紧 + 线性规模固定正比例升级！）：通用主引理、Gabber–Galil 扩展图与全候选不可避噪最坏情形 $\mathsf{NP}$-hard 间隙族

反例 $H_9$（命题 16.4）否定了“单个覆盖有正缺陷 $\implies$ 该图对核方法困难”。一旦将研究对象从“单个覆盖 $C$”收紧为**对所有达标重向量同时取极小的图级不变量**，并借助**显式折叠 Gabber–Galil 常度扩展图**与**私有度-1 辅助顶点消去**消除二次公共块，我们不仅能建立直接接回最小点覆盖预算 $\tau(H)$ 的严格最坏情形 $\mathsf{NP}$-hard 间隙定理，更可将超图压缩至**线性规模 $m = \Theta(n)$**，使 YES 与 NO 两侧的不可避噪残差同时达到**全图总边数 $m$ 的固定正比例**！

> **引理 16.6.1（全候选通用主引理）**
> 对任意素数 $q \ge 2$、任意 $(q + 1)$-一致超图 $H = ([n], \mathcal{E})$（无序关联矩阵 $B \in \mathbb{F}_q^{m \times n}$，最小点覆盖数 $\tau(H)$）以及**任意**二元向量 $z \in \{0, 1\}^n$，恒有：
> $$\tau(H) \;\le\; n - |z| + \|B z \bmod q\|_0. \tag{16.6}$$
> 特别地，定义图级门槛-$K$ 最小模 $q$ 残差不变量
> $$\mathcal{D}_K^{(q)}(H) \;:=\; \min_{\substack{z \in \{0, 1\}^n \\ |z| \ge n - K}} \|B z \bmod q\|_0,$$
> 则无条件恒有 $\mathcal{D}_K^{(q)}(H) \ge \tau(H) - K$（当 $\tau(H) > K + t$ 时，**每一个**重向量 $|z| \ge n - K$ 均必有 $\|B z \bmod q\|_0 > t$！）。

**证明（3 行）**：取顶点集 $C_0 := \{v \in [n] : z_v = 0\}$，大小为 $n - |z|$。对每一条被 $C_0$ 漏掉的超边 $e \in \mathcal{E}$，其全部 $q + 1$ 个顶点均满足 $z_v = 1$，故 $(B z)_e = q + 1 \equiv 1 \not\equiv 0 \pmod q$，即每条漏边必贡献 $B z \bmod q$ 的一个非零坐标。给每条漏边补取 $1$ 个顶点即得合法点覆盖，故 $\tau(H) \le n - |z| + \|B z \bmod q\|_0$。$\blacksquare$

> **引理 16.6.2（显式折叠 Gabber–Galil 常度简单扩展图与私有度-1 顶点消去引理）**
> 1. **（全规模一致常度扩展图）** 对任意整数 $D \ge 2$，若 $2 \le D \le 4$ 取完全图 $E_D := K_D$（$\Delta \le 3, h \ge 1$）；若 $D \ge 5$，取 $s := \lceil \sqrt{D} \rceil \ge 3$，在 $\mathbb{Z}_s^2$ 上构造 8-正则 Margulis–Gabber–Galil 切变多重图 $G_s$（边由 $(x, y) \mapsto (x \pm 2y, y), (x \pm (2y+1), y), (x, y \pm 2x), (x, y \pm (2x+1)) \pmod s$ 给出），并通过折叠映射 $\pi(v) = v$（$v < D$）、$\pi(v) = v - D$（$D \le v < s^2$）去自环与重边得简单图 $E_D$（代码见 [`build_gabber_galil_expander`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/path_d_beyond_sos.py#L1005-L1042)）。则对**一切 $D \ge 5$** 均成立与 $D$ 无关的一致常数界：
>    $$\Delta(E_D) \;\le\; 16, \qquad h(E_D) \;:=\; \min_{1 \le |U| \le \lfloor D/2 \rfloor} \frac{|E_{E_D}(U, [D]\setminus U)|}{|U|} \;\ge\; \frac{8 - 5\sqrt{2}}{16} \;>\; 0.05805.$$
> 2. **（私有度-1 顶点消去）** 若超图 $H$ 中某辅助顶点 $w$ 仅出现在唯一超边 $\{u, v, w\}$ 中（$\deg_H(w) = 1$），则将任意点覆盖 $C$ 中的 $w$ 替换为 $u$ 不破坏覆盖合法性且不增加 $|C|$；从而 $H$ 必存在最小点覆盖 $C^*$ **完全不含任何私有度-1 顶点**。

**证明**：对 $D \ge 5$，$s = \lceil \sqrt{D} \rceil \ge 3$ 满足 $D \ge (s - 1)^2 + 1$，而 $2(s - 3)(2s - 3) \ge 0 \implies D \le s^2 \le \frac{9}{5}D < 2D$，故每个 $u \in [D]$ 至多有 $2$ 个原像，$|\pi^{-1}(u)| \in \{1, 2\}$，立得 $\Delta(E_D) \le 2 \times 8 = 16$。对任意不同原像 $v_1 \ne v_2$，至多只有保 $y$ 或保 $x$ 一组 4 个算子能映射 $v_1 \mapsto v_2$，且因 $s \ge 3$，同号两算子 $2y$ 与 $2y+1$ 互异，故 $v_1, v_2$ 间在 $G_s$ 中至多 $2$ 条平行边；从而 $E_D$ 中每条简单边至多吸收 $2 \times 2 \times 2 = 8$ 条 $G_s$ 跨割重边。由 Jimbo–Maruoka (1987) / Gabber–Galil (1981)，$G_s$ 非归一化拉普拉斯代数连通度 $\lambda_2(L(G_s)) \ge 8 - 5\sqrt{2}$。对任意 $1 \le |U| \le D/2$，令 $\widetilde{U} = \pi^{-1}(U)$，则 $|\widetilde{U}| \ge |U|$ 且 $s^2 - |\widetilde{U}| = |\pi^{-1}([D]\setminus U)| \ge D - |U| \ge |U|$，故 $\frac{|\widetilde{U}|(s^2 - |\widetilde{U}|)}{s^2} \ge \frac{1}{2}\min(|\widetilde{U}|, s^2 - |\widetilde{U}|) \ge \frac{1}{2}|U|$，进而 $|E_{E_D}(U, [D]\setminus U)| \ge \frac{1}{8}|E_{G_s}(\widetilde{U}, \overline{\widetilde{U}})| \ge \frac{\lambda_2(L(G_s))}{16}|U| \ge \frac{8 - 5\sqrt{2}}{16}|U|$。第 2 部分显然。$\blacksquare$

> **定理 16.6（线性规模、固定正比例、全候选不可避噪的最坏情形 $\mathsf{NP}$-hard 任意常数因子间隙族）**
> 对任意常数间隙因子 $C \ge 1$，存在确定性多项式时间归约（由 Håstad Gap-3-LIN($\mathbb{F}_2$) 出发），将任意 $M_0$ 方程 3-LIN($\mathbb{F}_2$) 实例 $\Phi$ 映为一个**100% 简单、线性规模**的 $3$-一致超图 $H_{\mathrm{lin}}(\tilde{\Phi})$（顶点数 $n = \Theta(M_0)$、超边数 $m = \Theta(M_0)$，精确满足 $7 M_0 \le m \le 61 M_0$），并显式给出两个用途清晰的预算：
> - **残差重量门槛** $K_0 := \tilde{N}_1 = 3(M_0 + r)$（用来定义 $\mathcal{D}_{K_0}^{(2)}(H_{\mathrm{lin}})$）；
> - **点覆盖判定预算** $K_{\mathrm{VC}} := K_0 + r + \lfloor \varepsilon M_0 \rfloor$（严格高于 $\tau(H_{\mathrm{YES}})$ 且线性低于 $\tau(H_{\mathrm{NO}})$，直接接回最小点覆盖预算判定！）；
>
> 以及常数比例参数 $0 < s_{\min}/m \le s/m < C \cdot (s/m) < t/m$（其中 $s_{\min}/m = \Omega(\varepsilon), s/m = O(\varepsilon), t/m = \Omega(1)$ 均独立于 $n, m$），满足：
> 1. **YES 情形（$\operatorname{unsat}(\Phi) \le \varepsilon M_0$）**：$\tau(H_{\mathrm{lin}}) \in [K_0 + s_{\min},\; K_{\mathrm{VC}}]$，**每一个**满足 $|z| \ge n - K_0$ 的候选向量均不可避噪地满足 $\|B z \bmod 2\|_0 / m \ge s_{\min}/m = \Omega(\varepsilon) > 0$（彻底封死 $H_9$ 式零噪旁路！），且存在显式重见证 $z^*$（$|z^*| = n - K_0$）满足 $\|B z^* \bmod 2\|_0 / m \le s / m = O(\varepsilon)$；
> 2. **NO 情形（$\operatorname{unsat}(\Phi) \ge (\frac{1}{2} - \varepsilon) M_0$）**：$\tau(H_{\mathrm{lin}}) \ge K_0 + t > K_{\mathrm{VC}}$，从而由引理 16.6.1，**每一个**满足 $|z| \ge n - K_0$ 的二元向量均必满足 $\|B z \bmod 2\|_0 / m \ge t / m = \Omega(1) > C \cdot (s / m)$！
>
> 综合得**最坏情形 $\mathsf{NP}$-hard 固定正比例严格四链**：
> $$0 \;<\; \underbrace{\frac{s_{\min}}{m}}_{\Omega(\varepsilon)} \;\le\; \frac{\mathcal{D}_{K_0}^{(2)}(H_{\mathrm{YES}})}{m} \;\le\; \underbrace{\frac{s}{m}}_{O(\varepsilon)} \;<\; C \cdot \frac{s}{m} \;<\; \underbrace{\frac{t}{m}}_{\Omega(1)} \;\le\; \frac{\mathcal{D}_{K_0}^{(2)}(H_{\mathrm{NO}})}{m}. \tag{16.7}$$
> **推论 16.6.3（几何无损前推）**：经定理 12.1 确定性矩曲线 + 双极码嵌入（$k = 3 \implies d = 7 + O(\log N)$）与定理 12.3 常维双曲嵌入，上述线性规模固定正比例不可避噪间隙族无损前推至 **$d = O(\log N)$ 欧氏 `Min-Directed-Nav-d`** 与 **常维双曲 `Min-Directed-Nav-H^7`**！

#### 完整自洽证明
给定 Håstad Gap-3-LIN($\mathbb{F}_2$) 实例 $\Phi$（$M_0$ 条方程 $x_a + x_b + x_c \equiv b_e \pmod 2$，取 $\varepsilon > 0$ 足够小使后文 $t > C s$）：
1. **构造 100% 简单线性规模 3-超图 $H_{\mathrm{lin}}(\tilde{\Phi})$**（代码见 [`build_unavoidable_noise_3lin_hypergraph`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/path_d_beyond_sos.py#L1083-L1149)）：
   - 为每条方程 $e \in [M_0]$ 的三个变量分别分配**互异的新拷贝对** $(p_a, p_b, p_c)$（共 $N_1 = 3 M_0$ 对，每拷贝恰现身于 $1$ 条方程！）；另追加 $r := \lfloor \frac{\varepsilon}{2} M_0 \rfloor$ 个互不相交的 **3-变量矛盾坏块**（共 $3r$ 对，总对数 $\tilde{N}_1 := N_1 + 3r$）。每对 $p \in [\tilde{N}_1]$ 对应两文字顶点 $\{v_{p, 0}, v_{p, 1}\}$。令残差门槛 $K_0 := \tilde{N}_1$。
   - **方程超边（$4 M_0$ 条，彼此顶点不交）**：对每条方程 $(p_a, p_b, p_c; b_e)$，放入全部 $4$ 条满足 $r_a + r_b + r_c \equiv b_e \pmod 2$ 的三元组 $\{v_{p_a, r_a}, v_{p_b, r_b}, v_{p_c, r_c}\}$。
   - **矛盾坏块超边（$8 r$ 条）**：对每个坏块 $(p_a, p_b, p_c)$，放入全部 $8$ 条三元组 $\{v_{p_a, r_a}, v_{p_b, r_b}, v_{p_c, r_c}\}$。
   - **对一致性超边（$\tilde{N}_1$ 条，配私有度-1 顶点）**：对每对 $p \in [\tilde{N}_1]$ 引入专属私有度-1 顶点 $w_p$，放入单条三元组 $\{v_{p, 0}, v_{p, 1}, w_p\}$。
   - **拷贝等式扩展器超边（$2 M_{\mathrm{exp}}$ 条，配私有度-1 顶点）**：对每个出现 $D_i \ge 2$ 次的原变量 $x_i$，在其 $D_i$ 个拷贝上构作引理 16.6.2 的显式折叠 Gabber–Galil 扩展图 $E_i$（$\Delta_0 \le 16, h_0 \ge \frac{8-5\sqrt{2}}{16} > 0.058$）；对每条无向边 $e = (p_1, p_2) \in E_i$ 引入两个专属私有度-1 顶点 $w_{e, 1}, w_{e, 2}$，放入两条超边 $\{v_{p_1, 0}, v_{p_2, 1}, w_{e, 1}\}$ 与 $\{v_{p_1, 1}, v_{p_2, 0}, w_{e, 2}\}$。
   - **线性规模检验**：记 $M_{\mathrm{exp}} := \sum_i |E(E_i)| \le \frac{\Delta_0}{2}\sum_i D_i \le 24 M_0$，则总点数与总边数精确满足：
     $$n \;=\; 3\tilde{N}_1 + 2 M_{\mathrm{exp}} \;\le\; 57 M_0 + 9 r \;=\; \Theta(M_0), \qquad m \;=\; 7 M_0 + 11 r + 2 M_{\mathrm{exp}} \;\in\; [7 M_0,\; 55 M_0 + 11 r] \;=\; \Theta(M_0),$$
     且四类超边互不重叠、无重边、100% 简单。
2. **YES 侧上下界（$r \le \mathcal{D}_{K_0}^{(2)}(H_{\mathrm{YES}}) \le 4(r + \varepsilon M_0)$）**：
   - **下界 $\tau(H_{\mathrm{YES}}) \ge K_0 + r$**：由引理 16.6.2 第 2 部分，存在最小点覆盖 $C^*$ **不含任何私有度-1 顶点**。从而对一致性超边 $\{v_{p,0}, v_{p,1}, w_p\}$ 直接迫使每对 $p \in [\tilde{N}_1]$ 至少有 $1$ 个文字顶点入 $C^*$（即 $S_2 = \emptyset$）；每个矛盾坏块含全部 $8$ 条三元组，必迫使至少 $1$ 对双点全入 $C^*$（额外 $+1$），故 $\tau(H_{\mathrm{YES}}) = |C^*| \ge \tilde{N}_1 + r = K_0 + r$。由引理 16.6.1，对**一切** $|z| \ge n - K_0$ 均有 $\|B z \bmod 2\|_0 \ge \tau(H_{\mathrm{YES}}) - K_0 \ge r =: s_{\min} = \Omega(\varepsilon m) > 0$！
   - **上界**：设 $x^* \in \mathbb{F}_2^{N_0}$ 仅违背 $u \le \varepsilon M_0$ 条方程。置显式重见证 $z^*$：对文字顶点置 $z^*(v_{p, 0}) = x_i^*, z^*(v_{p, 1}) = 1 - x_i^*$（坏块置 $z^*(v_{p,0})=0, z^*(v_{p,1})=1$），且对**全部私有度-1 顶点置 $z^*(w) \equiv 1$**。显然 $|z^*| = \tilde{N}_1 + (\tilde{N}_1 + 2 M_{\mathrm{exp}}) = n - \tilde{N}_1 = n - K_0$；全部对一致性超边与拷贝等式扩展器超边模 2 和恒为 $1 + 1 \equiv 0$（零残差！）；全部满足方程 4 条边模 2 和全为 $0$；仅 $u$ 条违背方程与 $r$ 个坏块各贡献 $4$ 条非零边，故 $\|B z^* \bmod 2\|_0 = 4(r + u) \le 4(r + \varepsilon M_0) \le 6\varepsilon M_0 =: s = O(\varepsilon m)$！同时对 $u$ 条违背方程与 $r$ 个坏块各补 $1$ 个文字顶点，得 $\tau(H_{\mathrm{YES}}) \le K_0 + r + u \le K_0 + r + \lfloor \varepsilon M_0 \rfloor = K_{\mathrm{VC}}$。
3. **NO 侧下界（$\mathcal{D}_{K_0}^{(2)}(H_{\mathrm{NO}}) \ge t = \Omega(m) > C s$）**：
   由引理 16.6.2 第 2 部分，取不含任何私有度-1 顶点的最小点覆盖 $C^*$，故 $S_2 = \emptyset$。对每个原变量 $x_i$，令 $x_i \in \{0, 1\}$ 为单选拷贝 $S_1 \cap V(E_i)$ 上赋值的多数派，记少数派拷贝集为 $B_i$（$|B_i| \le \lfloor D_i/2 \rfloor$）、双入覆盖拷贝集为 $S_{0, i}$。因无私有顶点入 $C^*$，拷贝等式超边禁止 $E_i$ 中任何边连接多数派与少数派，故离开 $B_i$ 的至少 $h_0 |B_i|$ 条边必全部落入 $S_{0, i}$；结合 $\Delta(E_i) \le \Delta_0$，推得 $|B_i| \le \frac{\Delta_0}{h_0}|S_{0, i}|$。在 NO 情形下，多数派赋值 $x$ 至少违背 $(\frac{1}{2} - \varepsilon) M_0$ 条方程，每条违背方程必撞到至少 $1$ 个属于 $\bigcup_i (S_{0, i} \cup B_i)$ 的拷贝；各拷贝互不共享方程，累加得 $(1 + \frac{\Delta_0}{h_0}) |S_0(\Phi)| \ge (\frac{1}{2} - \varepsilon) M_0$。加上坏块强制的 $+r$，得
   $$\tau(H_{\mathrm{NO}}) \;\ge\; K_0 + r + \frac{\frac{1}{2} - \varepsilon}{1 + \Delta_0 / h_0}\, M_0 \;=:\; K_0 + t \;>\; K_{\mathrm{VC}}.$$
   由引理 16.6.1，**每一个** $|z| \ge n - K_0$ 的向量均满足 $\|B z \bmod 2\|_0 \ge t = \Omega(M_0) = \Omega(m)$！取 $\varepsilon$ 足够小使 $\frac{1/2 - \varepsilon}{1 + \Delta_0/h_0} > 6 C \varepsilon$，两侧同除 $m$ 即严密得固定正比例四链 (16.7)！$\blacksquare$

---

## 5. 零浮点端到端实证总表（`exp15_path_d_beyond_sos.py`）

> **零浮点谱认证方法**：模块 3A 采用**精确大整数 Cholesky + Gershgorin 残差认证器**（[`certify_psd_exact_cholesky_gershgorin`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/path_d_beyond_sos.py#L118-L163)），对 $M - \varepsilon I$ 做近似 Cholesky 并以 $Q = 10^6$ 取整得 $R_{\mathrm{int}} \in \mathbb{Z}^{n\times n}$，在 Python 任意精度整数环精确检验残差矩阵 $E = Q^2 M_{\mathrm{int}} - S R_{\mathrm{int}}^\top R_{\mathrm{int}}$ 逐行严格对角占优（实测最小整数余量均 $> 8\times 10^{11} > 0$），零浮点无条件认证 $M \succeq 0$。

### 5.1 表 16.1（定理 16.1）：全局 $\mathbb{F}_2/\mathbb{F}_3$ 同调割 $+O(1)$ 天花板认证

| 超图实例 | 模 $p$ | RREF 全局割数（链长范围） | 理论均匀解 $x_v$ | 理论总抬升上限 | 全割 100% 满足 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| 简单 $(3, 4)$-正则 ($n=36, m=48$) | 2 | 36 条（长 5–25） | `3/8` | `+1.50` | ✓ |
| 简单 $(3, 4)$-正则 ($n=36, m=48$) | 3 | 55 条（长 16–29） | `5/12` | `+3.00` | ✓ |
| 简单 $(4, 5)$-正则 ($n=40, m=50$) | 2 | 35 条（长 13–31） | `11/40` | `+1.00` | ✓ |
| 简单 $(4, 5)$-正则 ($n=40, m=50$) | 3 | 40 条（长 17–31） | `3/10` | `+2.00` | ✓ |
| 高围长 $g\ge 4$ 3-超图 ($n=30, m=36$) | 2 | 30 条（长 9–19） | `3/8` | `+1.25` | ✓ |
| 高围长 $g\ge 3$ 4-超图 ($n=36, m=44$) | 2 | 24 条（长 13–23） | `11/40` | `+0.90` | ✓ |

### 5.2 表 16.2（定理 16.2）：全图 Möbius 崩溃 & 全支撑 Hybrid 度-4 SoS+AIP 精确有理 LDL$^T$ 与几何推送

- **Möbius $\mathbb{Z}$-仿射全图 $n$-阶认证**：3-超图 7-点（有效覆盖 72, 非零项 41, $\operatorname{AIP}_7 = 0$）、3-超图 10-点（有效覆盖 447, 非零项 264, $\operatorname{AIP}_{10} = 0$）、4-超图 9-点（有效覆盖 379, 非零项 222, $\operatorname{AIP}_9 = 0$），全 $< k_{\min}$ 边缘严格为 $0$，3-覆盖平移见证 100% PASS。
- **全支撑混合度-4 SoS $\tilde{\mathbb{E}}_{\mathrm{super}}$（精确有理 LDL$^T$）**：

| 高围长实例 | 混合矩矩阵 $M_2^{\mathrm{super}}$（LDL$^T$） | 全部边局部化 $L_1^{\mathrm{super}}$ | 覆盖元组正支撑 | 混合目标 vs $n/q + 1$ | 无损几何推送认证 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $g \ge 5\ \mathbb{F}_2$-MDS ($k=3, n=20, m=10$) | `211×211`（秩 206）✓ | 10/10 条 `21×21` ✓ | **7/7**（最小 `1/1400`, `P(000)=0`） | `10.4357 < 11.0000` | 欧氏 `d=17` & 双曲 **$\mathbb{H}^7$** ✓ |
| $g \ge 5\ \mathbb{F}_3$-MDS ($k=4, n=22, m=7$) | `254×254`（秩 249）✓ | 7/7 条 `23×23` ✓ | **15/15**（最小 `1/2310`, `P(0000)=0`） | `7.9152 < 8.3333` | 欧氏 `d=17` & 双曲 **$\mathbb{H}^9$** ✓ |

### 5.3 表 16.3（定理 16.3 & 命题 16.4/16.5）：零浮点谱认证、反例 $H_9$ 与有限样本观测

| 简单 $(k, d)$-正则超图 ($n=180$) | 零浮点认证 $\lambda$（Gershgorin 余量 $> 8\times 10^{11}$） | 零浮点谱下界 $\operatorname{VC}/n$ | **Ramanujan 完美平方界** | 对比 LP ($1/k$) $\to$ 极限 ($1/(k-1)$) |
| :--- | ---: | ---: | ---: | :---: |
| $(3, 3)$ ($m=180$, 临界点 $d=k$) | `3.002` | `0.3333` | `0.3333` | `0.3333`（未过定） |
| $(3, 4)$ ($m=240$, 刚过定 $d>k$) | `3.909` | **`0.3359`** | `0.3362` | **突破 `1/3`** |
| $(3, 6)$ ($m=360$) | `5.348` | **`0.3459`** | `0.3463` | 线性跃升 |
| $(3, 9)$ ($m=540$) | `7.035` | **`0.3595`** | `0.3600` | 线性跃升 |
| $(3, 15)$ ($m=900$) | `9.474` | **`0.3800`** | `0.3790` | 逐覆盖 MDS-刚性 3/3 通过 |
| $(3, 24)$ ($m=1440$) | `12.369` | **`0.3976`** | `0.3963` | 逼近 `0.5000` |
| $(4, 4)$ ($m=180$, 临界点 $d=k$) | `4.002` | `0.2500` | `0.2500` | `0.2500`（未过定） |
| $(4, 8)$ ($m=360$) | `7.063` | **`0.2575`** | `0.2567` | **突破 `1/4`** |
| $(4, 12)$ ($m=540$) | `9.572` | **`0.2633`** | `0.2638` | 线性跃升 |
| $(4, 20)$ ($m=900$) | `13.091` | **`0.2736`** | `0.2736` | 逼近 `0.3333` |

- **条件核还原实测（模块 3C）**：在 4 组高密度（$m = 4n$）抹除边序的 Planted $\mathbb{F}_q$-MDS 样本（$q=2,3,5,7 \implies k=3,4,6,8$，$n=80\text{–}110$）上，实测均满足 $\dim\ker_{\mathbb{F}_q}(B_H) = 1$ 并 100% 唯一还原秘密覆盖（`|C| = 42, 26, 15, 12`）；同密度纯随机样本实测 $\dim\ker_{\mathbb{F}_q} = 0$。
- **反例 $H_9$ 穷举认证（模块 3D，命题 16.4）**：$n=9, m=30$，精确 $10$-正则、连通、简单；全部 $2^9 = 512$ 子集穷举得 $\operatorname{OPT}(H_9) = 5$，同图最优覆盖 $\varepsilon_{\mathrm{alg}}(C_1) = 0$ 与 $\varepsilon_{\mathrm{alg}}(C_2) = 3/5$ 并存，且 $\dim\ker_{\mathbb{F}_2}(B_{H_9}) = 1$ 直接还原 $C_1$ 解出最优值 `5`。
- **有限样本观测（模块 3E，$n=120, m=480$，仅如实报告，不作渐近外推）**：
  - 纯随机 3-超图样本：`NB |mu_3|/sqrt(|mu_1|) = 1.029`，`dim ker_F2 = 0`；
  - Planted 3-XOR 样本（$p=0.50, \varepsilon_{\mathrm{alg}}=0$）：`NB ratio = 1.020`，`dim ker_F2 = 1`；
  - Planted $\mu_{0.52}$ / $\mu_{0.55}$ 样本（$\varepsilon_{\mathrm{alg}} > 0$）：`NB ratio = 1.011 / 1.015`，`dim ker_F2 = 0`。

### 5.4 表 16.4（定理 16.6）：线性规模固定正比例不可避噪间隙族与对抗 NO 家族零浮点实证（模块 4）

#### （A）4 变量 8 方程 3-LIN($\mathbb{F}_2$) 线性规模对照（Gabber–Galil 扩展图 + 私有度-1 顶点）
取连通 4 变量 8 方程对照（YES `min_unsat = 0`，NO `min_unsat = 4 = 50%`）加 $r = 1$ 矛盾坏块，所得 100% 简单线性规模 3-超图严格达到 **$n = 153,\; m = 139$**（边点比 $m/n = 0.908$，较旧版二次公共块 $m = 2377$ 压缩 **17.1 倍**！），残差门槛 $K_0 = 27$，点覆盖判定预算 $K_{\mathrm{VC}} = 28$：

| 实例侧 | 点数 $n$ / 边数 $m$ | 门槛 $K_0$ | 精确 $\tau(H)$ | 主引理下界 $\tau - K_0$ | 显式见证 $\|B z^*\|_0$ | 精确 $\mathcal{D}_{K_0}^{(2)}(H)$（占总边数 $m$ 比例） | 固定正比例严格四链验证 |
| :--- | :---: | ---: | ---: | ---: | ---: | :---: | :---: |
| **YES** ($r=1, u=0$) | `153 / 139` | 27 | **28** ($\le K_{\mathrm{VC}}$) | **$s_{\min} = 1$** (`0.72%`) | **$s = 4$** (`2.88%`) | **2**（**`1.44%`**） | $0 < \frac{1}{139} \le \frac{2}{139} \le \frac{4}{139}$ ✓ |
| **NO** ($r=1, u=4$) | `153 / 139` | 27 | **32** ($> K_{\mathrm{VC}}$) | **$t = 5$** (`3.60%`) | `20` (`14.39%`) | **12**（**`8.63%`**，6× 间隙！） | **$\frac{4}{139} < \frac{5}{139} \le \frac{12}{139}$ ✓** |

（注：全变量 MILP 与按引理 16.6.2 消去私有度-1 顶点的 MILP 精确相等，均为 $\tau_{\mathrm{YES}} = 28, \tau_{\mathrm{NO}} = 32$。）

#### （B）审稿人对抗 NO 家族（同一三元方程前一半 `rhs=0`、后一半 `rhs=1`）线性增长零浮点认证
针对此前距离 1,2 环形图的漏洞（任意 $M_0$ 仅需在两段交界处额外多选常数 `4` 点即可覆盖），切换为显式折叠 Gabber–Galil 扩展图后，小规模精确 MILP 与大规模零浮点 Cholesky–Gershgorin Cheeger 认证均验证 NO 侧覆盖增量 $\tau - (K_0 + r)$ 呈严格线性增长：

| 方程数 $M_0$ | 认证方式 | 点数 $n$ / 边数 $m$（$m/n$） | 扩展图最大度 $\Delta$ / 零浮点认证 $\lambda_2$ | 精确或无条件认证 $\tau - (K_0 + r)$ | 对比旧环形图常数漏洞 (`4`) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| `12` | 全变量 + 消去精确 MILP | `285 / 263` (`0.92`) | $\Delta = 5$ | **精确 `6`**（$0.500\,M_0$） | 击碎常数 4 ✓ |
| `24` | 精确 MILP | `633 / 587` (`0.93`) | $\Delta = 10$ | **精确 `10`**（$0.417\,M_0$） | 线性增长 ✓ |
| `32` | 精确 MILP | `909 / 847` (`0.93`) | $\Delta = 10$ | **精确 `14`**（$0.438\,M_0$） | 线性增长 ✓ |
| `80` | 零浮点 Cholesky–Gershgorin | 线性规模 | $\Delta = 10,\;\lambda_2 \ge 1.807$ | **无条件 $\ge 4$** | 代数连通度恒稳 $> 1.8$ ✓ |
| `200` | 零浮点 Cholesky–Gershgorin | 线性规模 | $\Delta = 15,\;\lambda_2 \ge 1.838$ | **无条件 $\ge 6$** | 严格超越 4 ✓ |
| `400` | 零浮点 Cholesky–Gershgorin | 线性规模 | $\Delta = 8,\;\lambda_2 \ge 1.824$ | **无条件 $\ge 21$** | 无条件碾压常数 4 ✓ |

同时在 $q = 2$（40 组随机二元向量）与 $q = 3$（8 顶 4-一致超图全部 $2^8 = 256$ 二元向量穷举）上 100% 零浮点校验通用主引理 $\tau(H) \le n - |z| + \|B z \bmod q\|_0$！

---

## 6. 严谨收口：真正值得延续的独立开放问题

撤回过度外推的 $\mathsf{P}$ vs $\mathsf{NP}$ 宏大总论后，本笔记真正留下的干净、独立且具高学术价值的下一程开放问题是：

> **开放问题 16.1（带正代数缺陷的无序超图种植覆盖检测）**
> 固定常数 $p = \frac{1}{2} + \delta \in (\frac{1}{2}, 1)$ 与线性边密度 $\Delta = m/n$，设 $H_{\mathrm{planted}}$ 按命题 16.5 的 2-wise 独立覆盖分布 $\mu_p$ 采样（仅向算法暴露无序超边集合，隐去秘密覆盖 $C$），$H_{\mathrm{rand}}$ 为同密度纯随机 3-一致超图。
> 1. 在明确限定的计算模型下（例如统计查询 SQ、低次多项式方法 Low-Degree Method、度-$D$ SoS、或联立有限域代数检验），区分 $H_{\mathrm{planted}}$ 与 $H_{\mathrm{rand}}$ 的精确阈值与复杂性下界是什么？ [笔记 17](17_noisy_parity_and_kikuchi_dichotomy.md) 在独立伯努利边模型中给出低次似然界，并在已知基准概率且 $\bar m/n^{3/2}\to\infty$ 时证明 Pasch 强检测。固定线性密度的整图恢复在该模型下信息论上不可能。线性密度的一般多项式时间检测仍开放，较高密度的钻石谱恢复目前有实验支持。
> 2. 该平均情形种植检测问题与最坏情形超图最小点覆盖（或第 15 篇的 $\mathbb{H}^3$ 网格实例族）之间，是否存在任何保持难度的归约桥梁？（目前该桥尚未建成。）
