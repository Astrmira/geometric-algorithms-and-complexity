# 研究笔记 18：无门槛纯二元系统 $\Phi_{\mathrm{pure}}(\Phi)$ 的 $h \ge 2$ 精确无损刚性、无标签线性时间反编译与带号 Kikuchi 间隙反驳

> **对应核心引擎**：[`src/pure_binary_system.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/pure_binary_system.py)
> **对应零浮点与盲反编译实验**：[`experiments/exp17_pure_binary_anatomy.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/experiments/exp17_pure_binary_anatomy.py)
> **对应单元测试**：[`tests/test_exact_engine.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/tests/test_exact_engine.py) 中的 `test_pure_binary_system_anatomy()`

---

## 0. 问题背景与严格结论边界

在笔记 17 定理 17.5（[`notes/17_noisy_parity_and_kikuchi_dichotomy.md`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/notes/17_noisy_parity_and_kikuchi_dichotomy.md#L141-L160)）中，我们无条件证明了定理 16.6 最坏情形超图族 $H_{\mathrm{lin}}(\tilde{\Phi})$ 满足普适精确 $2r$-加性与二状态坍缩：
$$D(\Phi, r) \;=\; D(\Phi, 0) + 2 r \;=\; 2 r \;+\; 2\,\Phi_{\mathrm{pure}}(\Phi),$$
其中**无门槛纯二元系统** $\Phi_{\mathrm{pure}}(\Phi)$ 完全剥离了全部私有顶点、矛盾坏块与全局汉明重量门槛，定义为拷贝布尔空间 $\mathbb{F}_2^{3M_0}$ 上的混合 `3-XOR + 2-XOR` 最小违约能量：
$$\Phi_{\mathrm{pure}}(\Phi) \;:=\; \min_{u \in \mathbb{F}_2^{3M_0}} \left(\, 2 \sum_{e=(p_a,p_b,p_c) \in [M_0]} \mathbf{1}\big[u_{p_a} \oplus u_{p_b} \oplus u_{p_c} \ne b_e\big] \;+\; \sum_{i=1}^{N_0} |\delta_{E_i}(u)| \,\right). \tag{18.1}$$

本笔记围绕 $\Phi_{\mathrm{pure}}(\Phi)$ 严格确立以下三项核心定理：

| 编号 | 严格成立的数学结论与可计算算法 | 明确划定的边界 |
| :--- | :--- | :--- |
| **定理 18.1（翻倍收紧界与 $h \ge 2$ 精确无损刚性）** | ① 将此前四状态多数舍入下界无条件**提高整整 2 倍**：对任意边扩展下界 $h > 0$，恒有 $\min(2, h)\, u^*(\Phi) \le \Phi_{\mathrm{pure}}(\Phi) \le 2\, u^*(\Phi)$（即 $\min(4, 2h)\, u^*(\Phi) \le D(\Phi, r) - 2r \le 4\, u^*(\Phi)$）；<br>② **锐利刚性阈值 $h^* = 2$**：当各非平凡拷贝连接图满足边扩展率 $h(E_i) \ge 2$（如 $K_3, K_4$ 或赋予整数边重 $w = \lceil 2/h \rceil$）时，上下界闭合为**零损精确等式** $\Phi_{\mathrm{pure}}(\Phi) \equiv 2\, u^*(\Phi)$（$D(\Phi, r) \equiv 2r + 4\,u^*(\Phi)$）；而当 $h < 2$ 时存在实例严格发生拷贝分裂折价 $\Phi_{\mathrm{pure}} < 2 u^*$。 | $u^*(\Phi)$ 本身为源 3-LIN 最少违约数（$\mathsf{NP}$-hard），该等式刻画的是精确归约保真度而非直接多项式求解器。 |
| **定理 18.2（无标签超图 $O(n+m)$ 盲态精确反编译与源矛盾打包下界）** | 仅输入彻底打乱顶点编号、边序与行内顺序的无标签超图 $H_{\mathrm{lin}}$，可在 **$O(n + m)$ 线性时间**内无需任何秘密标签，100% 唯一分离 $r$ 个矛盾坏块、定向全部拷贝极性并反编译还原源 3-LIN 系统 $\tilde{\Phi}$（同构保 $u^*(\tilde{\Phi}) = u^*(\Phi)$）。结合零浮点 Cholesky–Gershgorin 扩展率认证与源空间奇偶矛盾打包有理对偶证书，在 $M_0 = 400$（$12,507$ 点）对抗 NO 实例上将认证下界从旧版 `21` 大幅推升至 **`372`**！ | 反编译算法专用于具有定理 16.6 局部块拓扑的归约超图；在一般高围长无短矛盾环 3-LIN 上，源奇偶环分数打包仍受限于最小偶距离 $L_0$。 |
| **定理 18.3（带号 Kikuchi 间隙反驳 vs 稀疏克隆提升 $\operatorname{SoS}_D = 0$ 壁垒）** | ① **随机左端超线性区间判别（见下方勘误补注）**：在反编译所得随机 3-LIN 系统上构造偶对碰撞算子 $S_{\mathrm{diam}}(\tilde{\Phi})$，依赖随机超图在 $M_0 \ge C N_0^{3/2} \log N_0$ 下的变量对二度碰撞（**对零钻石线性超图如射影 Steiner 系 $\operatorname{PG}(k-1,2)$ 不适用，已由笔记 19 的 Pasch 打包 LP 与阶-2 Cauchy–Schwarz Kikuchi 算子 $K_{\mathrm{CS}}$ 彻底修复**）；<br>② **稀疏高围长克隆提升引理（Clone-Lifting Lemma）**：将原空间任意零违约度-$D$ SoS 伪期望 $\tilde{\mathbb{E}}_0$ 按 $u_p \mapsto x_{i(p)}$ 克隆至拷贝空间，连接割伪代价恒为 $0$；结合源 $u^*(\Phi) > 0$ 与非退化扩展 $h(E_i) \ge h_0 > 0$，在高围长稀疏 3-LIN NO 实例上 $\operatorname{SoS}_{\Omega(M_0)}(\Phi_{\mathrm{pure}}(\Phi)) = 0$ 而整数最优 $\Phi_{\mathrm{pure}}(\Phi) \ge \min(2, h_0) u^*(\Phi) = \Omega(M_0)$。 | 完整锁定定理 16.6 归约链的最终奇点：在稀疏高围长 $M_0 = O(N_0)$ 下区分 $\Phi_{\mathrm{pure}}$ 承诺间隙，在多项式时间内双向等价于攻破稀疏 Gap-3-LIN($\mathbb{F}_2$)。 |

> [!WARNING]
> **独立复核勘误与笔记 19 承接说明（对照 [`check_notes_17_18.py`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/experiments/parity_weight/check_notes_17_18.py)）**：
> 1. **最坏情形左端零钻石反例**：下方式 (18.5) 的偶对算子 $S_{\mathrm{diam}}$ 仅统计共享**两个**变量的方程对（$|e_1 \cap e_2| = 2$）。在射影 Steiner 三元系 $\operatorname{PG}(k-1, 2)$（$N_0 = 2^k - 1,\; M_0 = N_0(N_0-1)/6 = \Theta(N_0^2)$）等线性 3-超图上，任意两变量至多共现于 1 条方程，故无论右端完全可满足还是高违约随机右端均有 $S_{\mathrm{diam}} \equiv 0$。对最坏情形稠密左端的严格多项式时间判别与 $u^*$ 认证已在 [`notes/19_pasch_certificates_and_zero_diamond_steiner.md`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/notes/19_pasch_certificates_and_zero_diamond_steiner.md) 中通过 **Pasch 四元组打包 LP（无条件常因子上边缘扩张）** 与**真阶-2 Cauchy–Schwarz Kikuchi 算子 $K_{\mathrm{CS}}$** 彻底解决。
> 2. **有限样本随机右端承诺标签门槛**：下方模块 3 实验取 $(N_0, M_0) = (50, 1200)$（比值 $M_0/N_0 = 24$）仅展示经验谱分离（`11.97` vs `1.99`）；按 Chernoff 并集界，随机右端高概率满足 $u^* \ge (1/2 - \delta)M_0$ 要求 $M_0 / N_0 > \ln 2 / D_{\mathrm{KL}}(1/2-\delta \,\|\, 1/2)$（当 $\delta = 0.05$ 时需 $M_0 / N_0 > 138.2$，故 $M_0 = 24 N_0$ 时存在违反 $475 < 540$ 条方程的赋值）。笔记 19 已补充严格满足并集界门槛及小规模精确穷举 $u^* \ge 0.45 M_0$ 的零歧义样本核验。
> 3. **克隆提升引理积分间隙前提**：式 (18.6) 代数算子本身对任意拷贝图 $\{E_i\}$ 保持伪期望合法且连接割伪代价为 $0$；要导出严格积分间隙，须同时具备源零违约伪期望、$u^*(\Phi) > 0$ 以及非零拷贝边扩展下界 $h(E_i) \ge h_0 > 0$（若允许拷贝图无边 $h=0$，整数最优值亦退化为 $0$）。

---

## 1. 定理 18.1：紧致双向归约界与 $h \ge 2$ 精确无损刚性定理

在未证得纯互补最优性（定理 17.5）之前，四状态多数舍入因需防范混合块（代价 $2$）与非互补连接边（代价 $1$），仅能给出 $\min(2, h) u^*(\Phi) \le D(\Phi, r) - 2r \le 4 u^*(\Phi)$（即使 $h \ge 2$ 仍存在 2 倍缺口）。借助定理 17.5，我们在纯二元空间上将该下界无条件收紧 2 倍，并在 $h \ge 2$ 处彻底消去松弛误差：

> **定理 18.1（$\Phi_{\mathrm{pure}}(\Phi)$ 的紧致双向界与 $h^* = 2$ 精确刚性相变）**
> 设每个出现 $D_i \ge 2$ 次的原变量拷贝连接图 $E_i$ 满足边扩展下界 $|\delta_{E_i}(S)| \ge h\,|S|$（$\forall\, 1 \le |S| \le \lfloor D_i/2 \rfloor$）。则：
> $$\min(2,\; h)\, u^*(\Phi) \;\le\; \Phi_{\mathrm{pure}}(\Phi) \;\le\; 2\, u^*(\Phi) \quad \Longleftrightarrow \quad \min(4,\; 2h)\, u^*(\Phi) \;\le\; D(\Phi, r) - 2 r \;\le\; 4\, u^*(\Phi). \tag{18.2}$$
> 特别地，若对一切 $D_i \ge 2$ 均有 **$h(E_i) \ge 2$**（例如 $D_i \in \{3, 4\}$ 时的完全图 $K_3, K_4$，或给边扩展率为 $h_0 > 0$ 的常度扩展图赋予整数重数权 $w = \lceil 2/h_0 \rceil$），则对**一切** 3-LIN 实例 $\Phi$ 与一切 $r \ge 0$ 恒成立**精确无损等式**：
> $$\Phi_{\mathrm{pure}}(\Phi) \;=\; 2\, u^*(\Phi), \qquad D(\Phi, r) \;=\; 2 r + 4\, u^*(\Phi). \tag{18.3}$$

#### 证明
- **上界**：取源最优赋值 $x^* \in \mathbb{F}_2^{N_0}$（违反 $u^*(\Phi)$ 条原方程），令每个原变量的所有拷贝一致取 $u_p := x^*_{i(p)}$，则 $|\delta_{E_i}(u)| = 0$，总能量恰为 $2 u^*(\Phi)$。
- **下界与 $h \ge 2$ 刚性**：任取 $u \in \mathbb{F}_2^{3M_0}$。对每个原变量 $i$，令 $x_i \in \mathbb{F}_2$ 为 $u|_{V_i}$ 的多数派（平局任取），记少数派拷贝集为 $S_i \subseteq V_i$（$|S_i| \le \lfloor D_i/2 \rfloor$）。由边扩展定义，$|\delta_{E_i}(u)| = |\delta_{E_i}(S_i)| \ge h |S_i|$。将全部少数派拷贝改写为多数派 $x_i$ 时，因每个拷贝仅参与唯一 1 条原方程，新增违反的原方程数至多为 $\sum_{i=1}^{N_0} |S_i|$。故：
  $$u^*(\Phi) \;\le\; \mathrm{unsat}_\Phi(x) \;\le\; \mathrm{unsat}_{\mathrm{copy}}(u) + \sum_{i=1}^{N_0} |S_i| \;\le\; \frac{1}{2}\big(2\,\mathrm{unsat}_{\mathrm{copy}}(u)\big) + \frac{1}{h}\sum_{i=1}^{N_0}|\delta_{E_i}(u)| \;\le\; \max\!\left(\frac{1}{2},\; \frac{1}{h}\right)\Phi_{\mathrm{pure}}(u).$$
  移项即得 $\Phi_{\mathrm{pure}}(\Phi) \ge \min(2, h) u^*(\Phi)$；当 $h \ge 2$ 时 $\min(2, h) = 2$，结合上界即证精确等式 (18.3)。$\blacksquare$

---

## 2. 定理 18.2：无标签打乱超图 $H_{\mathrm{lin}}$ 的 $O(n+m)$ 精确反编译与输入可计算认证下界

> **定理 18.2（双向多项式时间等价：无标签超图线性时间反编译定理）**
> 给定任意打乱全部顶点编号、超边顺序与边内顶点顺序的无标签简单 3-超图 $H = H_{\mathrm{lin}}(\tilde{\Phi})$，算法 [`blind_decompile_unlabelled_hypergraph`](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/src/pure_binary_system.py#L221-L348) 仅读取 $(n, \mathcal{E})$，在 **$O(n + m)$ 确定性线性时间**内即可：
> 1. 精确识别全部私有度-1 顶点并分离出纯文字 3-超图 $H_3$ 与二元连接边集 $G_2$；
> 2. 通过 $H_3$ 的 6-点连通块边数（8 边 vs 4 边）精确计数矛盾坏块数 $r$，并由 4-边方程块的局部补图完美匹配唯一重构全部 $3 M_0$ 个无序拷贝对；
> 3. 沿跨方程块二元连接图的 BFS 生成树唯一传播对内极性（因原构造每条连接边交叉耦合 $(p_0, q_1)$ 与 $(p_1, q_0)$），重构出与源实例 $\Phi$ 在**原变量置换及单变量极性翻转 $x_i \mapsto 1 \oplus x_i$ 下严格同构**的 3-LIN 系统 $\tilde{\Phi}$（故恒有 $u^*(\tilde{\Phi}) = u^*(\Phi)$）及全部扩展图 $\{E_i\}$。

**直接算法推论**：将反编译所得 $\{E_i\}$ 送入零浮点 Cholesky–Gershgorin Cheeger 认证器得有理下界 $h_{\mathrm{cert}}$，同时在源方程组 $\tilde{\Phi}$（规模较超图缩小约 30 倍！）上运行奇偶矛盾环有理打包对偶认证器得 $u_{\mathrm{lb}} \le u^*(\Phi)$，利用 $D(\Phi, r)$ 的偶整性立得**纯输入可计算的零浮点下界证书**：
$$D(\Phi, r) \;\ge\; 2 \left\lceil \frac{2 r + \min(4,\; 2 h_{\mathrm{cert}})\, u_{\mathrm{lb}}}{2} \right\rceil. \tag{18.4}$$

---

## 3. 定理 18.3：带号钻石 Kikuchi 间隙反驳 vs 稀疏高围长克隆提升 $\operatorname{SoS}_D = 0$ 壁垒

> **定理 18.3（$\Phi_{\mathrm{pure}}(\Phi)$ 的密度相变：随机左端偶对谱反驳与稀疏克隆 SoS 无穷间隙）**
> 1. **（随机左端超线性密度偶对算子反驳）** 在无标签超图反编译出的带号 3-LIN 系统 $\tilde{\Phi} = \{(a_e, b_e, c_e; \tilde{b}_e)\}_{e=1}^{M_0}$ 上，定义 $N_0 \times N_0$ 对称实算子（$u \ne v$）：
>    $$S_{\mathrm{diam}}(\tilde{\Phi})_{u, v} \;:=\; \sum_{\{a, b\} :\, \{u,a,b\},\,\{v,a,b\} \in \tilde{\Phi}} (-1)^{\tilde{b}_{uab} + \tilde{b}_{vab}}. \tag{18.5}$$
>    当左端超图由均匀随机三元组生成且 $M_0 \ge C(1-2\varepsilon)^{-4} N_0^{3/2} \log N_0$ 时，在 Håstad YES 实例（$u^*(\Phi) \le \varepsilon M_0$）上满足方程对同向叠加产生秩-1 正尖峰 $\lambda_{\max}(S_{\mathrm{diam}}) = \Omega((1 - 2\varepsilon)^2 M_0^2 / N_0^2)$，在随机右端上谱范数坍缩至 $O(M_0 / N_0^{3/2})$。（注：若最坏情形左端为零钻石线性超图如 $\operatorname{PG}(k-1,2)$，则 $S_{\mathrm{diam}} \equiv 0$，须改用笔记 19 的 Pasch 打包 LP 或真阶-2 Kikuchi 算子 $K_{\mathrm{CS}}$。）
> 2. **（克隆提升引理 Clone-Lifting Lemma —— 锁死稀疏高围长近线性阶 SoS）** 设 $\Phi$ 为原变量空间 $\mathbb{F}_2^{N_0}$ 上的任意 3-LIN 实例，若存在合法度-$D$ SoS 伪期望 $\tilde{\mathbb{E}}_0$ 使每条原方程违约伪期望为 $0$（由 Grigoriev 2001 / Schoenebeck 2008，在稀疏高围长随机 NO 实例 $M_0 = \Delta N_0$ 上对 $D = \Omega(M_0)$ 成立，而真实 $u^*(\Phi) = \Omega(M_0)$）。在拷贝空间 $\mathbb{F}_2^{3M_0}$ 上定义克隆伪期望：
>    $$\tilde{\mathbb{E}}_{\mathrm{clone}}\big[P(\{u_p\}_{p=1}^{3M_0})\big] \;:=\; \tilde{\mathbb{E}}_0\big[P(\{x_{i(p)}\}_{p=1}^{3M_0})\big]. \tag{18.6}$$
>    则对**任意**拷贝连接图族 $\{E_i\}$，$\tilde{\mathbb{E}}_{\mathrm{clone}}$ 仍是合法的度-$D$ SoS 伪期望且连接边割伪代价恒为 $0$；特别地，当各出现 $\ge 2$ 次变量的拷贝连接图满足边扩展下界 $h(E_i) \ge h_0 > 0$ 时，由定理 18.1 真实整数最优 $\Phi_{\mathrm{pure}}(\Phi) \ge \min(2, h_0) u^*(\Phi) = \Omega(M_0)$，而 $\operatorname{SoS}_{\Omega(M_0)}(\Phi_{\mathrm{pure}}(\Phi)) = 0$（积分间隙 $= \infty$）。

---

## 4. 零浮点与大规模盲反编译实证总表（`exp17_pure_binary_anatomy.py`）

1. **模块 1（定理 18.1 精确刚性相变核验）**：
   - **亚临界分裂**（4 变量 8 方程 NO，$D_i = 6$，精确子集穷举 $h(E_6) = 1 < 2$）：源最优 $u^* = 4$，实测精确 $\Phi_{\mathrm{pure}} = \mathbf{5}$，严格落在收紧区间 $[4, 8)$ 内（旧四状态界仅给 $\ge 2$）；
   - **临界与超临界零损刚性**（4 变量 4 方程四面体全部 16 种右端 $h(K_3) = 2$、6 变量 8 方程正八面体 8 组随机右端 $h(K_4) = 2$、以及上述 $D_i = 6$ 实例加权 $w = 2$ 补偿至 $w h \ge 2$）：全部 **25 / 25** 组测试 100% 精确满足 $\Phi_{\mathrm{pure}}^{(w)}(\Phi) \equiv 2\, u^*(\Phi)$ ✓。

2. **模块 2（定理 18.2 打乱无标签超图盲反编译 + 对抗 NO 家族认证下界跃升）**：

| 方程数 $M_0$（坏块 $r=3$） | 打乱无标签输入规模 $(n, m)$ | 盲还原 $(r,\; u_{\mathrm{lb}})$ | **新定理 18.2 零浮点认证 $D(\Phi, 3)$ 下界** | 对比第 16 篇纯超图谱认证基线 ($r=1$) | 总耗时 |
| :---: | :---: | :---: | :---: | :---: | ---: |
| `12` | `(303, 285)` | `r = 3, u_lb = 6` (`0.5 M_0`) | **`>= 24`** | — | `3.4 ms` |
| `32` | `(927, 869)` | `r = 3, u_lb = 16` (`0.5 M_0`) | **`>= 48`** | — | `10.0 ms` |
| `80` | `(2355, 2201)` | `r = 3, u_lb = 40` (`0.5 M_0`) | **`>= 80`** | 旧基线 `4+2=6`（**跃升 13×**） | `55.7 ms` |
| `200` | `(6615, 6221)` | `r = 3, u_lb = 100` (`0.5 M_0`) | **`>= 190`** | 旧基线 `6+2=8`（**跃升 23×**） | `632.7 ms` |
| `400` | `(12507, 11713)` | `r = 3, u_lb = 200` (`0.5 M_0`) | **`>= 372`** | 旧基线 `21+2=23`（**跃升 16×**） | `7.61 s` |

3. **模块 3（定理 18.3 无标签 Håstad 间隙反驳与克隆提升零浮点核验）**：
   - 在 **$n = 36,851$ 顶点、$m = 34,461$ 超边**的彻底打乱无标签超图（对应 $N_0 = 50, M_0 = 1,200, r = 5$）上，盲反编译 + 带号钻石 Kikuchi 算子直接给出：5% 噪声 YES 归一化谱统计量 **`11.97`**（$\lambda_{\max} = 172.39$）vs 随机 NO **`1.99`**（$\lambda_{\max} = 28.65$），**6.02 倍信噪跃升**干净区分 Håstad 承诺间隙 ✓；
   - 在 $K_{3,3}$ Tseitin 不可满足实例（$u^* = 1,\; \Phi_{\mathrm{pure}} = 1,\; \Phi_{\mathrm{pure}}^{(2)} = 2$）与 22 维拷贝自旋矩空间上，精确 `Fraction` 核验克隆矩矩阵显式半正定分解、扩展割伪代价 $= 0$ 且方程违约 $= 0$ ✓。
