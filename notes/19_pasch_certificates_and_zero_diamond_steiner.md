# 研究笔记 19：零钻石射影 Steiner 系的 Pasch 证书打包、无条件上边缘扩张、真阶-2 Kikuchi 算子与稀疏对偶距离天花板

> **对应核心引擎**：[`src/pasch_certificates.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/pasch_certificates.py)
> **对应零浮点与无标签认证实验**：[`experiments/exp18_pasch_and_zero_diamond.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/experiments/exp18_pasch_and_zero_diamond.py)
> **对应独立复核基准**：[`experiments/parity_weight/check_notes_17_18.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/experiments/parity_weight/check_notes_17_18.py)
> **对应单元测试**：[`tests/test_exact_engine.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/tests/test_exact_engine.py) 中的 `test_pasch_certificates_and_zero_diamond()`（全库 **23 / 23** 组测试 100% 通过）

---

## 0. 问题缘起与核心结论边界

在 [`check_notes_17_18.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/experiments/parity_weight/check_notes_17_18.py) 的独立复核中，定理 17.5（$D(\Phi, r) = 2r + 2\Phi_{\mathrm{pure}}(\Phi)$）与定理 18.1–18.2（$h \ge 2$ 时 $D(\Phi, r) = 2r + 4 u^*(\Phi)$ 及无标签超图 $O(n+m)$ 盲反编译）均获完全确认；同时复核精准揪出了定理 18.3(1) 偶对算子 $S_{\mathrm{diam}}$ 的**决定性最坏情形反例**：
- 在**射影 Steiner 三元系** $\operatorname{PG}(k-1, 2)$（$N = 2^k - 1$ 个非零二进向量作变量，全体 $M = \frac{N(N-1)}{6} = \Theta(N^2)$ 个三元组 $\{a, b, a \oplus b\}$ 作方程）上，任意两变量恰好共现于唯一 $1$ 条方程（**严格零钻石 / 线性 3-超图**），导致仅统计二度变量碰撞的 $S_{\mathrm{diam}} \equiv \mathbf{0}$ 恒为零矩阵，无法区分全可满足实例与违反 $> 45\% M$ 的随机右端实例。
- 复核同时提出了明确的下一步主攻路线：沿定理 18.2 的无标签反编译通道，在零钻石实例上直接研究**四条方程异或左端全消去的 Pasch 构型证书**何时累积到线性下界，随后回到稀疏困难族定位精确壁垒。

本笔记完整跑通这一路线，严格给出四条零水分、零浮点认证的核心定理：

| 定理编号 | 严格成立的数学结论与多项式时间算法 | 精确适用边界 |
| :--- | :--- | :--- |
| **定理 19.1（权重 $\le 4$ 奇偶证书完备分类与 $\operatorname{PG}(k-1,2)$ 代数解剖）** | ① 任意 3-一致超图的非零偶校验 $y \in \ker(B_0^T)\setminus\{0\}$ 必具偶数权重；权重 $4$ 仅有 **`4-Wheel`**（5 变量，4 处二度碰撞）、**`Paired-Diamond`**（6 变量，2 处二度碰撞）与 **`Pasch`**（6 变量，**0 处二度碰撞**）三种同构型；故在一切零钻石超图中 Pasch 是唯一极小四元证书。<br>② 在 $\operatorname{PG}(k-1,2)$ 上，$\operatorname{rank}_{\mathbb{F}_2}(B_0) = N - k$，$P_k = M\frac{N-3}{4}$ 个 Pasch 四元组 100% 张成整个 $\ker(B_0^T)$，且满足精确整数算子恒等式 $A_{\mathrm{Pasch}}^T A_{\mathrm{Pasch}} = (N - 9)I_M + 2 B_{\mathbb{R}} B_{\mathbb{R}}^T$。 | 分类对一切简单 3-一致超图普适成立；算子谱闭式专属于 Steiner $(2, 3, N)$ 设计。 |
| **定理 19.2（$\operatorname{PG}(k-1,2)$ 上 Pasch 打包的精确恢复、随机紧致饱和与全域无条件常因子扩张）** | 记 $u_{\mathrm{Pasch}}(\Phi)$ 为违反 Pasch 覆盖/打包 LP 最优值：<br>① **低噪零损精确性**：当 $u^*(\Phi) \le \frac{N-3}{6}$ 时，$u_{\mathrm{Pasch}}(\Phi) \equiv u^*(\Phi)$；<br>② **随机 NO 满格饱和**：对均匀随机右端，独立 Fano 花瓣分解保证高概率 $u_{\mathrm{Pasch}}(\Phi) = (\frac{1}{4} - o(1))M$（紧贴四元证书普遍天花板 $\frac{M}{4}$）；<br>③ **最坏情形无条件常因子上边缘扩张**：对**一切** $k \ge 3$ 与**一切对抗右端** $b \in \mathbb{F}_2^M$，存在与 $k, N$ 无关的显式常数 $c_0 > 0$ 使 $c_0 u^*(\Phi) \le \frac{|\mathcal{P}_{\mathrm{odd}}(b)|}{N-3} \le u_{\mathrm{Pasch}}(\Phi) \le u^*(\Phi)$，且确定性多项式时间子空间旗 + 单点翻转算法直接输出显式赋值见证。 | 彻底终结 $\operatorname{PG}(k-1,2)$ 零钻石实例的认证与常数近似问题；常因子上边缘扩张依赖射影空间的子空间旗传递与 Fano 花瓣稠密性。 |
| **定理 19.3（真阶-2 Cauchy–Schwarz Kikuchi 算子 $K_{\mathrm{CS}}$ 与并集界校准）** | 在 $\binom{[N_0]}{2} \times \binom{[N_0]}{2}$ 上收缩单点樱桃 $\{w,u_1,v_1\}, \{w,u_2,v_2\}$ 得 $K_{\mathrm{CS}}$：在 $\operatorname{PG}(k-1,2)$ 的**一切**可满足右端 $b \in \operatorname{im}(B_0)$ 上具有精确规范不变最大特征值 $\lambda_{\max}(K_{\mathrm{CS}}) \equiv N_0 - 3$，而随机右端坍缩至 $O(\sqrt{N_0 \log N_0})$；同时补齐严格越过并集界门槛 $M_0 / N_0 > \ln 2 / D_{\mathrm{KL}}(0.45 \| 0.5) \approx 138.2$ 的零歧义样本认证。 | 解决一切 $M_0 \gg N_0^{3/2}\log N_0$（含零钻石线性超图）的谱反驳盲区；仍受限于稀疏区间 $M_0 = O(N_0)$ 的 $n^{3/2}$ 阈值。 |
| **定理 19.4（重返稀疏困难族：全空间所有长度奇偶证书打包的对偶距离天花板）** | 设源超图对偶距离为 $d^\perp(B_0) = \min_{y \in \ker(B_0^T)\setminus\{0\}} |y|$，最小违反奇偶证书重为 $L_{\mathrm{odd}}(\Phi)$。则哪怕同时打包**全空间指数多个所有长度**的违反奇偶证书，其覆盖 LP 最优值仍满足 $u_{\mathrm{cycle\text{-}all}}(\Phi) \le \frac{M_0}{L_{\mathrm{odd}}(\Phi)} \le \frac{M_0}{d^\perp(B_0)}$。在稀疏随机/消去 3-LIN（$M_0 = \Delta N_0,\; d^\perp(B_0) = \Omega(M_0)$）上，$u_{\mathrm{cycle\text{-}all}}(\Phi) = O(1)$ 而 $u^*(\Phi) = \Omega(M_0)$。 | 精确锁定纯奇偶证书打包路线的充要边界：任何仅依赖奇偶矛盾线性打包的下界认证器，在具有线性对偶距离的稀疏 3-LIN 上必然坍缩至常数 $O(1)$。 |

---

## 1. 定理 19.1：权重 $\le 4$ 奇偶证书完备分类与 $\operatorname{PG}(k-1, 2)$ 的精确代数解剖

### 1.1 3-一致超图极小奇偶校验的完备分类

设 $H_0 = ([N_0], \mathcal{E}_0)$ 为任意 3-一致超图（允许重边），关联矩阵为 $B_0 \in \mathbb{F}_2^{M_0 \times N_0}$。对任意非零对偶校验向量 $y \in \ker(B_0^T) \setminus \{0\}$，因为每个活跃变量在支撑子超图 $\mathcal{E}_y$ 中出现偶数次，总关联度 $\sum_{e \in \operatorname{supp}(y)} 3 = 3|y|$ 必为偶数，故 **$|y|$ 必为偶数**（$|y| \in \{2, 4, 6, \dots\}$）：
- **$|y| = 2$**：两条具有完全相同变量三元组的重边；
- **$|y| = 4$**：4 条互异三元边总度数为 $12$，每个活跃变量度数为 $2$ 或 $4$。对活跃变量数穷举分类（[`classify_weight4_parity_checks_exact`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/pasch_certificates.py#L63-L109) 已对 6 元集上全部 $\binom{20}{4} = 4{,}845$ 个四元组做 100% 穷举验证）：
  1. **5 个活跃变量**（度序列 $(4, 2, 2, 2, 2)$）：唯一同构于 **`4-Wheel`** $\{w,a,b\}, \{w,b,c\}, \{w,c,d\}, \{w,d,a\}$，含 **4 处**二度变量碰撞；
  2. **6 个活跃变量**（度序列 $(2, 2, 2, 2, 2, 2)$）：将 4 条方程视为顶点、6 个变量视为边，对偶为 4 点 3-正则无自环多重图，仅有两类：
     - 含两对平行边（即 **2 处**二度变量碰撞）：**`Paired-Diamond`** $\{a,b,u\}, \{a,b,v\}, \{c,d,u\}, \{c,d,v\}$；
     - 简单完全图 $K_4$（**0 处**二度变量碰撞）：**`Pasch` 四元组** $\{a,b,c\}, \{a,d,e\}, \{b,d,f\}, \{c,e,f\}$。

因此，在**任何零钻石（线性）3-超图**中，权重 $2$、`4-Wheel` 与 `Paired-Diamond` 恒为零，**Pasch 四元组是唯一存在的权重 $\le 4$ 奇偶证书**，且可通过单点樱桃的四元对称差哈希在 $O(\sum_w d_w^2)$ 确定性时间内 100% 完整提取（[`enumerate_all_weight2_and_weight4_checks`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/pasch_certificates.py#L126-L207)）。

### 1.2 射影 Steiner 三元系 $\operatorname{PG}(k-1, 2)$ 的精确 Fano 分解与算子谱

在 $V = \mathbb{F}_2^k \setminus \{0\}$（$N = 2^k - 1,\; M = \frac{N(N-1)}{6}$）上：
1. **核与 Pasch 完备生成性（上同调消没 $H^1 = 0$）**：齐次方程 $x_a \oplus x_b \oplus x_{a \oplus b} = 0$（$\forall\, a \ne b$，约定 $x_0 = 0$）等价于 $x \in (\mathbb{F}_2^k)^*$ 为线性泛函，故 $\dim_{\mathbb{F}_2}(\ker B_0) = k$，$\operatorname{rank}_{\mathbb{F}_2}(B_0) = N - k$。任一 Pasch 四元组中两两直线恰交于 $1$ 点，故张成唯一三维子空间（Fano 平面 $\Pi \cong \operatorname{PG}(2, 2)$，7 点 7 线），并唯一对应删去某点 $p \in \Pi \setminus \{0\}$ 及其 3 条关联线后余下的 4 条线 $C(\Pi, p)$。因此：
   $$P_k \;=\; |\mathcal{P}_k| \;=\; M \cdot \frac{N - 3}{4}, \qquad d_{\mathrm{Pasch}}(L) \;=\; N - 3 \quad (\forall\, L \in \mathcal{T}_k).$$
   沿任意基底归纳即证：若 $b \in \mathbb{F}_2^M$ 在全体 Pasch 四元组上异或均为 $0$，则 $b \in \operatorname{im}(B_0)$，即 $\mathcal{P}_k$ **完整张成对偶码 $\ker(B_0^T)$**。
2. **精确整数算子恒等式**：记 $A_{\mathrm{Pasch}} \in \{0,1\}^{P_k \times M}$ 为 Pasch-直线关联矩阵，$B_{\mathbb{R}} \in \{0,1\}^{M \times N}$ 为实点线关联矩阵。因两条互异直线无交点时共属于 $0$ 个 Pasch，交于 $1$ 点时张成唯一 Fano 平面并共属于 $7 - 5 = 2$ 个 Pasch，而 $B_{\mathbb{R}} B_{\mathbb{R}}^T = 3 I_M + J_{\mathrm{int}}$，立得逐项精确整数等式：
   $$A_{\mathrm{Pasch}}^T A_{\mathrm{Pasch}} \;=\; (N - 9)\, I_M \;+\; 2\, B_{\mathbb{R}} B_{\mathbb{R}}^T, \tag{19.1}$$
   其特征值精确为 $4(N-3)$（重数 $1$）、$2(N-6)$（重数 $N-1$）与 $N-9$（重数 $M-N$）。

---

## 2. 定理 19.2：$\operatorname{PG}(k-1, 2)$ 上 Pasch 打包的精确恢复、随机饱和与无条件常因子上边缘扩张

对 $\Phi = (\operatorname{PG}(k-1, 2), b)$，记 $\mathcal{P}_{\mathrm{odd}}(b) := \{C \in \mathcal{P}_k : \bigoplus_{e \in C} b_e = 1\}$，Pasch 覆盖/打包 LP 为：
$$u_{\mathrm{Pasch}}(\Phi) \;:=\; \min_{u \in [0,1]^M} \left\{ \sum_{e=1}^M u_e : \sum_{e \in C} u_e \ge 1 \;\forall\, C \in \mathcal{P}_{\mathrm{odd}}(b) \right\} \;=\; \max_{y \ge 0} \left\{ \sum_{C \in \mathcal{P}_{\mathrm{odd}}(b)} y_C : \sum_{C \ni e} y_C \le 1 \;\forall\, e \right\} \;\le\; u^*(\Phi).$$

> **定理 19.2（零钻石射影 Steiner 系的三重区间精确刻画）**
> 1. **（低噪零损精确区间）** 只要 $u^*(\Phi) \le \frac{N - 3}{6}$，必有精确等式 **$u_{\mathrm{Pasch}}(\Phi) = u^*(\Phi)$**（积分间隙恒为 $1$）。
> 2. **（随机右端满格饱和）** 当 $b \sim \operatorname{Bern}(1/2)^{\otimes M}$ 时，以高概率 $1 - N^{-\omega(1)}$ 成立：
>    $$\left(\frac{1}{4} - O\!\left(\sqrt{\frac{\log N}{N}}\right)\right) M \;\le\; \frac{|\mathcal{P}_{\mathrm{odd}}(b)|}{\max_L D_{\mathrm{odd}}(L)} \;\le\; u_{\mathrm{Pasch}}(\Phi) \;\le\; \frac{M}{4},$$
>    紧致达到一切四元证书打包的普遍理论上界 $\frac{M}{4}$（因 $u_e \equiv \frac{1}{4}$ 恒原可行）。
> 3. **（最坏情形全域无条件常因子上边缘扩张与构造性解码）** 存在绝对常数 $c_0 > 0$（独立于 $k, N$），使对**一切** $k \ge 3$ 与**一切对抗右端** $b \in \mathbb{F}_2^M$ 恒有：
>    $$c_0\, u^*(\Phi) \;\le\; \frac{|\mathcal{P}_{\mathrm{odd}}(b)|}{N - 3} \;\le\; u_{\mathrm{Pasch}}(\Phi) \;\le\; u^*(\Phi), \tag{19.2}$$
>    且确定性多项式时间算法 [`decode_pg_steiner_flag_1flip`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/pasch_certificates.py#L431-L624) 在 $O(k N M)$ 时间内输出显式赋值 $\hat{x} \in \mathbb{F}_2^N$ 满足 $\mathrm{unsat}(\hat{x}) = O(u_{\mathrm{Pasch}}(\Phi))$。

### 证明核心要点

1. **低噪零损精确性**：取最优错误集 $e = b \oplus B_0 x^*$（$|e| = u^* \le \frac{N-3}{6}$）。包含任一固定直线 $L$ 的 $K = \frac{N-3}{4}$ 个 Fano 子平面 $\Pi_1, \dots, \Pi_K$ 在 $L$ 之外**两两直线完全不相交**（花瓣分解）！故对每条 $L \in \operatorname{supp}(e)$，至少有 $K - (|e| - 1) > \frac{N - 3 - 4|e|}{4}$ 个花瓣满足 $\Pi_j \cap \operatorname{supp}(e) = \{L\}$，每个净花瓣提供 $4$ 个仅含 $L$ 一条错线的违反 Pasch。对此类净违反 Pasch 赋统一有理对偶权 $y = \frac{1}{N - 3 - 4|e|}$：每条 $L \in \operatorname{supp}(e)$ 选满 $N - 3 - 4|e|$ 个使负载恰为 $1$；任一 $L' \notin \operatorname{supp}(e)$ 与每个 $L \in \operatorname{supp}(e)$ 至多共处 $1$ 个 Fano 平面（贡献至多 $2$ 个此类 Pasch），故负载 $\le \frac{2|e|}{N - 3 - 4|e|} \le 1 \iff |e| \le \frac{N-3}{6}$，总对偶权恰为 $|e| = u^*$。
2. **随机 NO 花瓣独立集中**：固定任意直线 $L$，条件于 $b_L$，各花瓣 $\Pi_j \setminus \{L\}$（$6$ 条独立随机边）互不重叠。在单个 Fano 平面 $\Pi_j$ 中，$\operatorname{im}(B_{\Pi_j})$ 是 $[7, 4, 3]$ 完备 Hamming 码，包含 $L$ 的违反 Pasch 数 $Z_j \in \{0, 2, 4\}$ 精确服从独立分布 $\mathbb{P}(0)=\frac{1}{8},\, \mathbb{P}(2)=\frac{3}{4},\, \mathbb{P}(4)=\frac{1}{8}$（均值 $\mathbb{E}[Z_j] = 2$）。由 $K = \frac{N-3}{4}$ 个独立有界变量的 Hoeffding 不等式并对 $M < N^2$ 条直线取并集界，$\max_L D_{\mathrm{odd}}(L) = (1 + o(1))\frac{N-3}{2}$ 而 $|\mathcal{P}_{\mathrm{odd}}(b)| = (1 - o(1))\frac{M(N-3)}{8}$，相除即证 $(\frac{1}{4} - o(1))M$。
3. **全域无条件常因子自举（消除 $\log N$ 损失）**：
   - **局部最优稀疏引理**：设任意赋值 $X$ 经贪心单点翻转达到局部最优，记残差集 $e = B_0 X \oplus b$，则每点星度满足 $d_v = |e \cap S_v| \le \frac{N-1}{4}$。对每条 $L = \{x,y,z\} \in \operatorname{supp}(e)$ 及每个花瓣 $\Pi_j \supset L$：若 $Z_j = 0$，则 $e|_{\Pi_j} \in \operatorname{im}(B_{\Pi_j})$ 且 $e_L = 1$，由 $[7,4,3]$ 码最小距离 $3$ 知 $|e \cap (\Pi_j \setminus \{L\})| \ge 2$；否则偶整数 $Z_j \ge 2$。故恒有 $Z_j + |e \cap (\Pi_j \setminus \{L\})| \ge 2$。对 $j = 1, \dots, K$ 与 $L \in \operatorname{supp}(e)$ 求和得：
     $$3\,|\mathcal{P}_{\mathrm{odd}}(b)| \;\ge\; \frac{N - 3}{2}\,|e| + 3\,|e| - \sum_{v \in V} d_v^2.$$
     另一方面，由 Steiner 系两点唯一决定直线，任意 $t$-点集 $T$ 满足 $\Sigma_T := \sum_{v \in T} d_v \le |e| + t(t-1)$。当 $|e| \le \frac{1}{600}M$（$N \ge 63$）时，令 $T = \{v : d_v > \frac{N}{12}\}$，则 $t \le \frac{14|e|}{N}$ 且 $\Sigma_T \le \frac{19}{18}|e|$，从而
     $$\sum_{v \in V} d_v^2 \;\le\; \frac{N}{4}\Sigma_T + \frac{N}{12}(3|e| - \Sigma_T) \;=\; \frac{N}{4}|e| + \frac{N}{6}\Sigma_T \;\le\; \frac{23}{54} N |e|,$$
     代入前式立得 $|\mathcal{P}_{\mathrm{odd}}(b)| \ge \frac{2}{81}(N - 3)|e|$（绝对常数比，彻底消去维数依赖！）。
   - **子空间旗自举闭合**：令 $\rho = |\mathcal{P}_{\mathrm{odd}}(b)| / P_k$。若 $\rho \ge \rho_0 := \frac{1}{9766}$，因 $B_0 \mathbf{1}_V = \mathbf{1}_M$ 恒保证 $u^*(\Phi) \le \frac{M}{2}$，直接有 $u_{\mathrm{Pasch}}(\Phi) \ge \frac{M}{4}\rho_0 \ge \frac{\rho_0}{2} u^*(\Phi)$。若 $\rho < \rho_0$，由于每个三维 Fano 子平面落在同数量超平面内，自顶向下存在确定性子空间旗 $H_6 \subset H_7 \subset \dots \subset H_k$ 使每层 $\rho(H_j) \le \rho < \frac{1}{9766}$。在 $j=6$（$P_6 = 9765$）上有 $|\mathcal{P}_{\mathrm{odd}}(b|_{H_6})| = 0 \implies |E_6| = 0$；归纳由 $H_{j-1}$ 择优选取横截点 $r_j \in H_j \setminus H_{j-1}$ 扩张得 $|E_{j,\mathrm{raw}}| \le 4|E_{j-1}| + \frac{3}{2}\rho M_j < 12\rho M_j < \frac{1}{600}M_j$，再经单点贪心翻转保单调落入 $|E_j| \le \frac{1}{600}M_j$ 并重新触发局部最优引理 $|E_j| \le \frac{81}{8}\rho M_j$，层层无放大直达 $j = k$！$\blacksquare$

---

## 3. 定理 19.3：真阶-2 Cauchy–Schwarz Kikuchi 算子 $K_{\mathrm{CS}}$ 与有限样本并集界校准

为从谱方法正面攻破零钻石盲区，我们在全体无序变量对空间 $\binom{[N_0]}{2}$（维数 $\binom{N_0}{2}$）上定义**真阶-2 Cauchy–Schwarz Kikuchi 算子** $K_{\mathrm{CS}}(\tilde{\Phi})$：遍历每个共享**单个**顶点 $w$ 的樱桃对 $e_1 = \{w, u_1, v_1\},\, e_2 = \{w, u_2, v_2\}$（$\{u_1,v_1\} \cap \{u_2,v_2\} = \emptyset$），以带号权 $(-1)^{\tilde{b}_{e_1} + \tilde{b}_{e_2}}$ 同时累加到两对交叉完美匹配 $(\{u_1,u_2\}, \{v_1,v_2\})$ 与 $(\{u_1,v_2\}, \{v_1,u_2\})$。

> **定理 19.3（$K_{\mathrm{CS}}$ 的规范不变性与零钻石精确分离）**
> 1. **（精确规范相似性）** 对任意赋值 $x \in \mathbb{F}_2^{N_0}$，定义对角正交阵 $(D_x)_{\{u,v\},\{u,v\}} := (-1)^{x_u + x_v}$，则对每项樱桃权有 $(-1)^{(x_w+x_{u_1}+x_{v_1}) + (x_w+x_{u_2}+x_{v_2})} = (-1)^{x_{u_1}+x_{u_2}}(-1)^{x_{v_1}+x_{v_2}}$（中心自旋 $x_w$ 精确相消！），故 $K_{\mathrm{CS}}(b \oplus B_0 x) = D_x K_{\mathrm{CS}}(b) D_x$，特征谱在 $\operatorname{im}(B_0)$ 平移下 **100% 严格不变**。
> 2. **（零钻石闭式尖峰 vs 随机坍缩）** 在射影 Steiner 三元系 $\operatorname{PG}(k-1, 2)$ 上（此时 $S_{\mathrm{diam}} \equiv 0$）：
>    - 对**一切**可满足右端 $b \in \operatorname{im}(B_0)$，$K_{\mathrm{CS}}(0)$ 为非负对称矩阵，固定任意对 $\{u, v\}$，取遍 $w \in V \setminus \{u, v, u \oplus v\}$（恰 $N_0 - 3$ 个顶点）唯一确定樱桃 $\{w, u, w \oplus u\}, \{w, v, w \oplus v\}$ 贡献 $+1$，故每行行和恒为 $N_0 - 3$，从而严格成立 **$\lambda_{\max}(K_{\mathrm{CS}}(b)) \equiv N_0 - 3$**；
>    - 对随机右端 $b \sim \operatorname{Bern}(1/2)^{\otimes M_0}$，星内独立随机符号使 $\|K_{\mathrm{CS}}(b)\|_{\mathrm{op}} = O(\sqrt{N_0 \log N_0}) \ll N_0 - 3$。
> 3. **（有限样本 Håstad 并集界门槛校准）** 随机右端满足 $\mathbb{P}[\exists\,x : \mathrm{unsat}(x) < (\frac{1}{2}-\delta)M_0] \le 2^{N_0}\exp(-M_0 D_{\mathrm{KL}}(\frac{1}{2}-\delta \,\|\, \frac{1}{2})) \ll 1$ 要求 $M_0 / N_0 > \ln 2 / D_{\mathrm{KL}}(\frac{1}{2}-\delta \,\|\, \frac{1}{2})$（对 $\delta = 0.05$ 即 $M_0 > 138.2 N_0$）。

---

## 4. 定理 19.4：重返稀疏困难族 —— 全长度奇偶证书打包的对偶距离天花板

当我们带着上述奇偶矛盾打包框架重返稀疏困难族 $M_0 = \Delta N_0$（$\Delta = O(1)$）时，能够走多远？下面给出**不依赖截断阶数 $\ell$、哪怕允许打包指数多个任意长度奇偶证书**的精确结构封顶定理：

> **定理 19.4（全空间奇偶证书打包 LP 的对偶距离天花板）**
> 设 $\Phi = (H_0, b)$ 为任意不可满足 3-LIN 实例，记全体违反奇偶校验集合为 $\mathcal{C}_{\mathrm{all}}^{\mathrm{odd}}(\Phi) := \{ C \subseteq [M_0] : \mathbf{1}_C \in \ker(B_0^T),\; \bigoplus_{e \in C} b_e = 1 \}$，最小违反奇偶证书重为 $L_{\mathrm{odd}}(\Phi) := \min_{C \in \mathcal{C}_{\mathrm{all}}^{\mathrm{odd}}(\Phi)} |C| \ge d^\perp(B_0) := \min_{y \in \ker(B_0^T)\setminus\{0\}} |y|$。考察包含全部（至多 $2^{M_0 - \operatorname{rank}(B_0) - 1}$ 条）奇偶不等式的全空间覆盖/打包 LP：
> $$u_{\mathrm{cycle\text{-}all}}(\Phi) \;:=\; \min_{u \in [0, 1]^{M_0}} \left\{ \sum_{e=1}^{M_0} u_e \;:\; \sum_{e \in C} u_e \ge 1 \;\;\forall\, C \in \mathcal{C}_{\mathrm{all}}^{\mathrm{odd}}(\Phi) \right\}.$$
> 则：
> 1. 置统一分数向量 $u_e \equiv \frac{1}{L_{\mathrm{odd}}(\Phi)}$，对一切 $C \in \mathcal{C}_{\mathrm{all}}^{\mathrm{odd}}(\Phi)$ 均有 $\sum_{e \in C} u_e = \frac{|C|}{L_{\mathrm{odd}}(\Phi)} \ge 1$，故无条件成立：
>    $$u_{\mathcal{C}_{\le \ell}}(\Phi) \;\le\; u_{\mathrm{cycle\text{-}all}}(\Phi) \;\le\; \frac{M_0}{L_{\mathrm{odd}}(\Phi)} \;\le\; \frac{M_0}{d^\perp(B_0)} \qquad (\text{且对一切 } \ell < L_{\mathrm{odd}}(\Phi) \text{ 有 } u_{\mathcal{C}_{\le \ell}}(\Phi) \equiv 0). \tag{19.3}$$
> 2. 与 2-一致图（Moore 界迫使偶圈围长 $\le 2\log_{d-1} N_0$）截然不同：在 $M_0 = \Delta N_0$ 的稀疏随机/消去 3-一致超图中，大小为 $2t$ 的偶子超图至多占用 $3t$ 个活跃顶点，一阶矩 $\binom{N_0}{3t} O(\Delta / N_0^2)^{2t} = O(\Delta^2 t / N_0)^t$ 在 $t \le c N_0 / \Delta^2$ 区间指数衰减，经 $O(1)$ 边消去后具有**线性对偶距离 $d^\perp(B_0) \ge \alpha(\Delta) M_0$**，迫使全空间奇偶打包下界坍缩至常数：
>    $$u_{\mathrm{cycle\text{-}all}}(\Phi) \;\le\; \frac{1}{\alpha(\Delta)} \;=\; O(1) \qquad \big(\text{而真实 } u^*(\Phi) = (\tfrac{1}{2} - o_\Delta(1))M_0 = \Omega(M_0)\big).$$

---

## 5. 实验 18 端到端零浮点认证与数值验证总表（`exp18_pasch_and_zero_diamond.py`）

运行 `uv run python experiments/exp18_pasch_and_zero_diamond.py`（总耗时 `32.90 s`）全部一次性通过：

### 5.1 零钻石 $\operatorname{PG}(k-1, 2)$ 代数解剖与真阶-2 Kikuchi $K_{\mathrm{CS}}$ 实证表

| 实例族 $\operatorname{PG}(k-1,2)$ | $(N,\; M,\; P_k)$ | $\operatorname{rank}_{\mathbb{F}_2}(B_0)$ / Pasch 张成秩 | 算子恒等式 (19.1) | 旧 $S_{\mathrm{diam}}$ | $K_{\mathrm{CS}}$ 可满足 ($b \in \operatorname{im} B_0$) | $K_{\mathrm{CS}}$ (5% 噪 YES vs 随机 NO) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `PG(2, 2)` ($k=3$) | `(7, 7, 7)` | `4` / `3 == dim ker B_0^T` | **精确成立** | `0.00` | **`4.00 === N - 3`** | `4.00` vs `4.00` |
| `PG(3, 2)` ($k=4$) | `(15, 35, 105)` | `11` / `24 == dim ker B_0^T` | **精确成立** | `0.00` | **`12.00 === N - 3`** | `12.00` vs `8.00` |
| `PG(4, 2)` ($k=5$) | `(31, 155, 1085)` | `26` / `129 == dim ker B_0^T` | **精确成立** | `0.00` | **`28.00 === N - 3`** | **`25.59`** vs **`12.08`** |
| `PG(5, 2)` ($k=6$) | `(63, 651, 9765)` | `57` / `594 == dim ker B_0^T` | **精确成立** | `0.00` | **`60.00 === N - 3`** | **`51.07`** vs **`18.46`** |

### 5.2 无标签零钻石超图盲反编译 + 零浮点 Pasch 认证 + 稀疏天花板核验汇总

1. **低噪零损精确恢复（$\operatorname{PG}(5, 2)$，$N=63, M=651$，定理阈值 $\frac{N-3}{6} = 10$）**：
   - 注入 $w \in \{1, 5, 10\}$ 条错误时，零浮点有理对偶 Pasch 证书输出 **`1, 5, 10`**，确定性子空间旗 + 单点翻转解码器输出显式赋值违约数 **`1, 5, 10`**，两端 100% 零间隙闭合 ✓。
2. **打乱无标签零钻石超图 $H_{\mathrm{lin}}(\operatorname{PG}(5, 2), b_{\mathrm{NO}}, r=4)$（$n = 18{,}495$ 顶点，$m = 17{,}201$ 超边）**：
   - 旧偶对算子 $S_{\mathrm{diam}} = (0.0, 0.0)$ 完全盲区；
   - 新定理 19.2 盲反编译 + 零浮点有理 Pasch 证书输出 **`u_Pasch_cert = 162.7500 = 651 / 4 = 0.2500 * M`**（一字不差命中四元证书普遍理论天花板！），认证超图残差线性下界 **`D(H_lin, 4) >= 414`**，同时旗解码器输出具体见证赋值（违约 `226 / 651`）✓。
3. **严格越过并集界门槛（$M_0 > 138.2 N_0$）的零歧义 Håstad $(0.05, 0.45)$-间隙核验**：
   - 简单超图 $(N_0 = 40, M_0 = 6400 = 160 N_0)$：Chernoff 并集界保证违约概率 $\le 1.32\%$，归一化谱 `YES = 87.16` vs `NO = 1.87` ✓；
   - $2^{10}$ 穷举认证真值样本 $(N_0 = 10, M_0 = 1450 = 145 N_0)$：穷举确认真值 `u*(YES) = 72 <= 72` vs **`u*(NO) = 663 >= 653 = ceil(0.45 * M_0)`**（零标签误差），$K_{\mathrm{CS}}$ 特征值 `39912.9` vs `512.9` ✓。
4. **重返稀疏高偶围长困难族（$N_0 = 18, M_0 = 32$，穷举全部 $2^{14} - 1 = 16{,}383$ 个非零偶子超图）**：
   - 精确对偶距离 $d^\perp(B_0) = 8$，$L_{\mathrm{odd}}(\Phi) = 8$；
   - 权重 $\le 4$ 证书（含全部 Pasch）下界精确归零 $u_{\mathcal{C}_{\le 4}} = 0$；
   - 全空间指数级所有长度奇偶证书打包绝对有理天花板 $u_{\mathrm{cycle\text{-}all}}(\Phi) \le \frac{32}{8} = \mathbf{4} < \mathbf{5} = u^*(\Phi)$ ✓。
