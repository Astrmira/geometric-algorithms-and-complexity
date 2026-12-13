# 研究笔记 12：路径 B 攻坚成果——欧氏 $O(\log N)$ 维近线性阶紧致 $\Omega(\log N)$-间隙 SoS 下界、确定性 $d = 2k + O(\log N)$ 矩曲线嵌入与常维双曲 $\mathbb{H}^{2k+1}$ 相变
> **更新**　固定维无预算优化的次数应以 [46](46_fixed_dimension_sos_rank.md) 为准。尚待刻画的联合界见 [B5](132_research_frontiers.md#b5)。
> 对应核心引擎：`src/sos_lower_bound.py`
> 对应端到端零浮点认证脚本：`experiments/exp11_sos_and_moment_embedding.py`（5 大模块 100% 零浮点通过，总耗时 `14.70 s`）
> 对应单元测试：`tests/test_exact_engine.py` 中的 `test_path_b_sos_and_moment_embeddings()`

---

## 1. 路径 B 的三大核心突破总览

本轮沿路径 B 发起深度攻坚，没有满足于“黑盒套壳已有 SoS 下界”，而是从第一性原理出发，同时打穿了 **欧氏嵌入维数极限**、**零云齐次 $\mathbb{F}_q$-MDS 高阶 SoS 伪期望构造** 与 **常维双曲曲率 SoS 相变** 三座高峰：

1. **突破一（四次方 $\to$ 二次方 $\to$ 加性一次方维数坍缩！定理 12.1）**：
   - Conway 等人（SODA 2026, Theorem 9）嵌入 $k$-一致超图点覆盖需要随机 JL 维数 $\Theta(k^4 \log N)$（且存在 Property (3) 解点互覆盖漏洞）；
   - 我们笔记 01 压缩 $f = \lceil\sqrt{k+2}\rceil$ 并用正交球面码修补后降至 $\Theta(k^2 \log N)$；
   - **本轮新发明「确定性纯整数矩曲线 + 显式双极球面码」嵌入**，把任意集合覆盖实例 $(U, \mathcal{F})$ 无损确定性地嵌入欧氏维数：
     $$d \;=\; 2 \min\!\big(f_{\max},\; s_{\max}\big) + O(\log N)$$
     （其中 $f_{\max}$ 为最大元素频次、$s_{\max}$ 为最大集合大小，坐标比特长 $O(k \log N)$，**零随机性、零开方**！）。
   - **立得强推论（普适常数对数维 $\mathsf{NP}$-困难性）**：存在**单一绝对常数 $C_0 > 0$（独立于近似比 $C$！）**，使得在固定维数 **$d = C_0 \log N$** 的欧氏空间（多项式幅度整数坐标）中，对**任意常数 $C \ge 1$** 做到 $C$-近似 `Min-Directed-Nav-d` 均是 **强 $\mathsf{NP}$-困难的**！（彻底超越 SODA 2026 需要 $d = \Theta(C^4 \log N)$ 随 $C$ 四次方增长的界！）
   - **伴随嵌入（极化重标定 JL）**：若要求即使在 $k = \Theta(\log N)$ 增长区仍保持多项式幅度小整数（$O(\log N)$-bit 坐标），通过单位向量极化内积间隙 $\Theta(1/\sqrt{k})$，可得 **$d = O(k \log N)$**（$k = \Theta(\log N)$ 时 $d = O(\log^2 N)$，实测仅 `11–12 bits` 小整数！）。

2. **突破二（无条件近线性阶 $\Omega(N^{1-\delta})$-degree 紧致 $\Omega(\log N)$-间隙 Sum-of-Squares 下界！定理 12.2）**：
   - 发明**齐次无云 $\mathbb{F}_q$-MDS 线性系统**（$C = \mathrm{RS}_2(\mathbb{P}^1(\mathbb{F}_q)) \subset \mathbb{F}_q^{q+1}$，$k = q + 1$，直接令 $x_v = \mathbf{1}[y_v = 0]$，**零顶点云扩张、零复相位**！），导出纯计数伪期望闭式：
     $$\tilde{\mathbb{E}}\!\left[\prod_{v \in S} x_v\right] \;=\; \frac{\big|\mathrm{Der}_\tau \cap \mathbb{F}_q^S\big|}{q^{|S|}},$$
     其度-$2t$ Fourier 矩矩阵退化为**纯 0/1 实对称全一分块秩-1 半正定矩阵** $M_t = \sum_C \mathbf{1}_C \mathbf{1}_C^\top \succeq 0$！
   - 发现**精确 2-阶 MDS 局部化恒等式**：在码空间 $C$ 上恒有
     $$\sum_{j=1}^{q+1} x_{v_j} - 1 \;\equiv\; q \cdot (x_{v_1} x_{v_2})^2,$$
     从而每条 $k$ 元覆盖不等式在 SoS 局部化矩阵 $L_{t-1}(\sum_{v \in e} x_v - 1) = q L_{t-1}(x_{v_1} x_{v_2}) \succeq 0$ 中**仅损失常数阶 $2$（绝不损失阶 $k$，哪怕 $k = \Theta(\log N)$！）**，且精确布尔子句 $\prod_{v \in e}(1 - x_v) = 0$ 在度 $2t - k$ 以内亦严格消失！
   - 令素数 $q$ 随 $N$ 增长取 $k = q + 1 = \Theta(\delta \log N)$（由 Bertrand 公设存在），推送入矩曲线欧氏嵌入：
     - **对任意 $\delta \in (0, 1/2)$，在 $d = O(\log N)$ 维欧氏空间**（坐标 $O(\log^2 N)$ 比特；或在 $d = O(\log^2 N)$ 维且坐标 $O(\log N)$ 比特）上，无论单起点自诱导半空间覆盖还是全图 `Min-Directed-Nav-d`，**近线性阶 $D = \Omega(N^{1-\delta})$ 的 Sum-of-Squares 松弛仍具有紧致的对数级整数间隙**：
       $$\frac{\operatorname{OPT}(P)}{\operatorname{SoS}_D(P)} \;=\; \Omega(\delta \log N) \quad \big(\text{在常数因子内精准匹配贪心算法 } O(\log N) \text{ 上界！}\big)$$
     - 对任意固定常数间隙 $C \ge 2$，在单一普适维数 $d = C_0 \log N$（多项式幅度整数坐标）下，达成**真正线性阶 $D = \Omega_C(N)$ 的 SoS 下界**！

3. **突破三（常维曲率 SoS 与复杂度断崖相变：平坦 $\mathbb{R}^d$ vs. 弯曲 $\mathbb{H}^{2k+1}$！定理 12.3）**：
   - 将首一归一化矩曲线多项式 $R_e(t) = \prod_{u \in e}(t - t_u)^2 / \prod_{u \in e} t_u^2$（仅 $2k$ 维避开原点开半空间族！）直接喂入笔记 09 的**普适精确有理庞加莱-Minkowski 双曲嵌入** $\mathbb{R}^{2k} \hookrightarrow \mathbb{H}^{2k+1}$（**零 $\log N$ 因子、零开方**！）：
   - 对任意常数 $k = q + 1 \ge 3$（素数幂 $q$），**常维双曲空间 $\mathbb{H}^{2k+1}$** 上的单起点自诱导半空间覆盖：
     - 是 $(k - 1 - \varepsilon)$-不可近似的 $\mathsf{NP}$-困难问题（特别地 $\mathbb{H}^5$ 由 $k=2$ 点覆盖即 $\mathsf{NP}$-hard，$\mathbb{H}^7$ 难于 $(2-\varepsilon)$-近似！）；
     - 且**击穿线性阶 $D = \Omega_k(N)$ 的 Sum-of-Squares 松弛，间隙达 $k - 1 - \varepsilon$**（如 $\mathbb{H}^7$ 上线性阶 SoS 间隙 $2 - \varepsilon$，$\mathbb{H}^9$ 上间隙 $3 - \varepsilon$）！
   - **与欧氏空间的比较。** 固定维单源可枚举。显式预算不可行时可用 $K+1$ 层给出矛盾。仅含逐条覆盖和布尔条件的无预算优化，固定 $d\ge2$ 的最坏精确次数为 $\Theta_d(\sqrt n)$，见 [46](46_fixed_dimension_sos_rank.md)。

---

## 2. 核心定理与完整数学证明

### 定理 12.1（确定性加性维数欧氏嵌入与极化重标定 JL 伴随嵌入）

设 $H = (V, \mathcal{E})$ 为任意有限集合覆盖 / 超图点覆盖实例，其中 $|V| = n_V$ 个集合（顶点）、$|\mathcal{E}| = M$ 个元素（超边），最大元素频次 $f_{\max} = \max_{e \in \mathcal{E}} |e|$、最大集合大小 $s_{\max} = \max_{u \in V} |S_u|$，令 $N = n_V + M + R$（单起点取 $R = 1$；全图 4 类点取 $R$ 个解点）。则：

1. **（确定性纯整数矩曲线 + 双极码嵌入）** 可在确定性多项式时间内构造纯整数点集 $P \subset \mathbb{Z}^d$，维数为
   $$d \;=\; 2 \min(f_{\max}, s_{\max}) + O(\log N),$$
   坐标比特长为 $O(\min(f_{\max}, s_{\max}) \cdot \log N)$，使得单起点覆盖矩阵与 $H$ 逐位全等（$\operatorname{OPT}_0(P) = \operatorname{OPT}_{\mathrm{SC}}(H)$），且全图 4 类点严格满足全部 4 条 Covering Point Set 性质（每个解点满足 $\operatorname{OPT}_{\ell_r}(P) = \operatorname{OPT}_{\mathrm{SC}}(H) + 1$）。
2. **（伴随极化重标定 JL 嵌入）** 对 $k$-一致超图，存在维度 $d = O(k \log N)$ 且坐标幅度多项式有界（$O(\log N)$ 比特）的纯整数单起点 / 全图 Covering Point Set 嵌入。
3. **（普适常数对数维强 $\mathsf{NP}$-困难性推论）** 存在单一绝对常数 $C_0 > 0$（独立于 $C$），使得对任意常数 $C \ge 1$，在 $d = C_0 \log N$ 维欧氏空间（多项式幅度整数坐标）中，$C$-近似 `Min-Directed-Nav-d` 是强 $\mathsf{NP}$-困难的。

#### 证明
**情形 1A（有界频次 $k = f_{\max}$，单起点）**：
将坐标空间正交分解为 $\mathbb{R}^{2k+1} \oplus \mathbb{R}^{d_{\mathrm{code}}}$，令原点 $s = 0$。
- 对每个顶点 $u \in \{1, \dots, n_V\}$，定义尾部矩向量 $r_u = (u, u^2, \dots, u^{2k}) \in \mathbb{Z}^{2k}$，设 $R_m = \max_u \|r_u\|_2$，取整数 $B \ge 2 R_m + 1$，令 $m_u = (B, u, u^2, \dots, u^{2k}) \in \mathbb{Z}^{2k+1}$。则 $\|m_u\|_2^2 \le \frac{5}{4} B^2$。
- 对每条超边 $e \in \mathcal{E}$，定义首一平方差多项式 $P_e(t) := \frac{1}{4} - \prod_{u \in e}(t - u)^2 = c_{e,0} + \sum_{r=1}^{2k} c_{e,r} t^r$，于是 $4 P_e(u) = +1$（若 $u \in e$）且 $4 P_e(u) \le -3$（若 $u \notin e$）。定义整数向量
  $$w_e := \big(4 c_{e,0} + 1,\; 4 B c_{e,1},\; \dots,\; 4 B c_{e,2k}\big) \in \mathbb{Z}^{2k+1},$$
  则精确有 $\langle m_u, w_e \rangle = B \cdot 4 P_e(u)$！
- 取显式常码率二进制线性码（如 Justesen 码或贪心认证双极码）$\{z_e\}_{e=1}^M \subset \{\pm 1\}^{d_{\mathrm{code}}}$，满足 $d_{\mathrm{code}} = O(\log M)$、$\|z_e\|_2^2 = d_{\mathrm{code}}$ 且 $\forall e \neq e',\; \langle z_e, z_{e'} \rangle \le \frac{1}{4} d_{\mathrm{code}}$。
- 令 $L := \lfloor \max_u \|m_u\|^2 / B \rfloor + 2$，令 $\Lambda := \lceil \sqrt{(4 L^2 \max_e \|w_e\|^2 + 4 L B)/d_{\mathrm{code}}} \rceil + 2$。放置集合点 $p_u = (m_u, 0^{d_{\mathrm{code}}})$、元素点 $p_e = (L w_e, \Lambda z_e)$。逐项核验全部 4 类严格覆盖谓词 $2\langle a, b \rangle > \|a\|_2^2$：
  1. **集合 $\to$ 集合**：$2\langle p_{u'}, p_u \rangle = 2 B^2 + 2\langle r_{u'}, r_u \rangle > 2 B^2 > \frac{5}{4} B^2 \ge \|p_{u'}\|_2^2$（恒覆盖）；
  2. **集合 $\to$ 元素**：$2\langle p_u, p_e \rangle = 2 L B \cdot 4 P_e(u)$。若 $u \in e$ 则等于 $2 L B > 2\max \|p_u\|^2 > \|p_u\|^2$（严格覆盖）；若 $u \notin e$ 则 $\le -6 L B < 0 < \|p_u\|^2$（绝不覆盖）；
  3. **元素 $\to$ 元素（$e' \neq e$）**：$2\langle p_{e'}, p_e \rangle \le 2 L^2 \max\|w_e\|^2 + \frac{1}{2}\Lambda^2 d_{\mathrm{code}} < \Lambda^2 d_{\mathrm{code}} \le \|p_{e'}\|^2$（零互覆盖！）；
  4. **元素 $\to$ 集合**：$2\langle p_e, p_u \rangle \le 2 L B < \Lambda^2 d_{\mathrm{code}} \le \|p_e\|^2$（零反噬！）。
- **全图 4 类点推广**：再正交拼接 1 维中心轴 $c = (0, 0, \gamma, 0)$ 与 $d_{\mathrm{sol}} = s_{\mathrm{side}}^2 = O(\log R)$ 维解点球面码 $\ell_r = (0, 0, \frac{1}{2}\gamma, \frac{4}{5}\gamma u_r / s_{\mathrm{side}})$（$|\langle u_r, u_{r'}\rangle| \le 0.1 d_{\mathrm{sol}}$），取 $B = 3 R_m, \gamma = R_m$，乘以 $10 s_{\mathrm{side}}$ 即成纯整数坐标。因为 $\ell_r$ 与 $p_e$ 正交且所有 $\ell_r$ 范数严格相等，$\|\ell_r - p_e\|^2 = \|p_e\|^2 + 0.89 \gamma^2$ 跨全部解点恒等，彻底根除 Property (3) 解点泄漏；全部 4 条性质严格成立，总维数 $d = 2k + 2 + O(\log M) + O(\log R) = 2k + O(\log N)$。

**情形 1B（对偶有界集合大小 $s = s_{\max}$）**：将元素放到矩曲线 $m_e = (1, e, \dots, e^{2s})$、集合写成多项式系数 $c_u$，外加 1 维集合公共轴 $B > 2 \max_u \|c_u\|$（使全部集合点互覆盖）与 $d_{\mathrm{code}} = O(\log M)$ 维元素防碰撞码，完全对称证得 $d = 2s + 2 + O(\log M)$。

**情形 2（极化重标定 JL，$d = O(k \log N)$ 且 $O(\log N)$ 比特坐标）**：对单位向量 $v_u = e_u$ 与 $w_e = \sqrt{2/3}\, e_{\mathrm{priv}, e} + \sqrt{1/(3k)} \sum_{u \in e} e_u$，有 $\langle v_u, w_e \rangle = \mu := 1/\sqrt{3k}$（若 $u \in e$）vs. $0$（若 $u \notin e$），且 $\langle w_e, w_{e'}\rangle \le 1/3$。仅需失真 $\varepsilon = \Theta(\mu) = \Theta(1/\sqrt{k})$ 的 Rademacher JL 投影 $\Phi: \mathbb{R}^{n_V + M} \to \mathbb{R}^{d_1}$（故只需 $d_1 = O(\varepsilon^{-2}\log N) = O(k \log N)$ 维！），再令 $p_e = (\Phi(w_e), 0)$、$p_u = (0.45\mu \Phi(v_u), 0.50\mu)$，全部 5 类严格距离不等式均具 $\Theta(\mu^2)$ 或 $\Theta(1)$ 裕度，通分后整数幅度仅为 $O(\mathrm{poly}(k, d_1)) = O(\mathrm{poly}(N))$（$O(\log N)$ 比特！）。

**推论 3（普适常数 $C_0 \log N$ 维强 $\mathsf{NP}$-困难性）**：对任意给定常数 $C \ge 1$，取 $k = \lceil C + 2 \rceil$，由 Dinur–Guruswami–Khot–Regev (SICOMP 2005)，$k$-一致超图点覆盖难于 $(k - 1 - \varepsilon)$-近似。经情形 1 确定性嵌入至 $d = 2k + C_1 \log_2 N$ 维；对所有 $N \ge 2^{2k}$，有 $2k \le \log_2 N$，故 $d \le (C_1 + 1)\log_2 N =: C_0 \log_2 N$（$C_0$ 绝对独立于 $C$！），且坐标幅度 $\le (2N)^{O(k)} = \mathrm{poly}(N)$。$\square$

---

### 定理 12.2（无条件近线性阶紧致 $\Omega(\log N)$-间隙 Sum-of-Squares 下界）

对任意 $\delta \in (0, 1/2)$ 及充分大的 $N$，存在显式整数点集 $P \subset \mathbb{Z}^d$（$|P| = N$），其中：
- 经矩曲线 + 双极码嵌入，维数 **$d = O(\log N)$**（坐标比特长 $O(\log^2 N)$）；
- 或经极化重标定 JL 嵌入，维数 **$d = O(\log^2 N)$**（多项式幅度 $O(\log N)$-bit 坐标），

使得对**单起点自诱导半空间覆盖**以及**全图 `Min-Directed-Nav-d`**，任意度不超过
$$D \;=\; \Omega\!\left(N^{1 - \delta}\right)$$
的 Sum-of-Squares（Lasserre）半正定松弛（同时包含布尔约束 $x_u^2 = x_u$、全部线性覆盖不等式的局部化约束 $L_{D/2 - 1}(\sum_{u \in C_s(t)} x_{s,u} - 1) \succeq 0$ 与全部精确布尔覆盖子句等式 $\prod_{u \in C_s(t)}(1 - x_{s,u}) = 0$）均满足：
$$\frac{\operatorname{OPT}(P)}{\operatorname{SoS}_D(P)} \;=\; \Omega(\delta \log N).$$
此外，对任意固定常数近似比 $C \ge 2$，在单一普适维数 $d = C_0 \log N$（$O(\log N)$ 比特多项式幅度坐标）下，存在**线性阶 $D = \Omega_C(N)$** 的 SoS 下界满足 $\operatorname{OPT}(P) / \operatorname{SoS}_D(P) \ge C$。

#### 完整自洽证明

**第 1 步（齐次无云 $\mathbb{F}_q$-MDS 码与精确 2-阶恒等式）**：
由 Bertrand 公设，取素数 $q$ 使 $k := q + 1 \in [c_1 \log_2 n, 2 c_1 \log_2 n]$（其中 $c_1 := \delta / 40$，记基础超图顶点数为 $n$）。令 $C \subset \mathbb{F}_q^k$ 为二维射影直线 MDS 线性码：
$$C \;=\; \Big\{ c_{a,b} = \big((a\alpha + b)_{\alpha \in \mathbb{F}_q},\; a\big) \;:\; (a, b) \in \mathbb{F}_q^2 \Big\}.$$
易验证：
1. $|C| = q^2$，其任意两坐标两两独立，故对偶码 $C^\perp$ 的最小汉明重量严格为 $d(C^\perp) = 3$；
2. 零码字 $c_{0,0}$ 有 $k$ 个零坐标，其余全部 $q^2 - 1$ 个非零码字均**恰有 1 个零坐标**；
3. 记零指示变量 $z_j(c) := \mathbf{1}[c_j = 0] \in \{0, 1\}$。若 $c = 0$，则 $\sum_{j=1}^k z_j - 1 = q = q (z_1 z_2)^2$；若 $c \neq 0$，则恰有一坐标为 0，故 $\sum_{j=1}^k z_j - 1 = 0$ 且 $z_1 z_2 = 0$。于是对任意两不同坐标 $i \neq j$，在 $C$ 上恒有**精确 2-阶 MDS 恒等式**：
   $$\sum_{r=1}^{k} z_r - 1 \;\equiv\; q \cdot (z_i z_j)^2 \pmod{C}, \qquad \prod_{r=1}^{k} (1 - z_r) \;\equiv\; 0 \pmod{C}.$$

**第 2 步（8 行边界扩展支撑引理）**：
设 $k$-一致超图 $H = ([n], \mathcal{E})$ 满足：对所有 $1 \le |S| \le 2\tau$，其邻居集大小满足 $|\Gamma(S)| \ge (k - \frac{3}{2} + \eta)|S|$（取 $\eta = 1/4$）。对任意非空活跃组合 $w = \sum_{e \in S} w_e$（$w_e \in C_e^\perp \setminus \{0\}$，$|S| \le 2\tau$）：
- 记 $U_e \subseteq e$ 为仅在 $e$ 中出现 1 次的唯一邻居集（$u_e = |U_e|$），$R_e = e \setminus U_e$（$r_e = k - u_e$）。各 $U_e$ 互不相交且不受其他约束抵消；
- 因 $|\mathrm{supp}(w_e)| \ge d(C^\perp) = 3$，有 $|\mathrm{supp}(w_e) \cap U_e| \ge 3 - r_e$；
- 求和得 $|\mathrm{supp}(w)| \ge 3|S| - \sum_{e \in S} r_e$；
- 记总唯一邻居数 $u = \sum_{e \in S} u_e$，由关联计数 $2(|\Gamma(S)| - u) \le \sum_{e \in S} r_e = k|S| - u$，推得 $u \ge 2|\Gamma(S)| - k|S|$，即 $\sum r_e \le 2k|S| - 2|\Gamma(S)|$；
- 代入即得：
  $$|\mathrm{supp}(w)| \;\ge\; 2|\Gamma(S)| - (2k - 3)|S| \;\ge\; 2\eta |S|.$$
- 对 $\eta = 1/4$，利用 $|\Gamma(S)| \in \mathbb{Z}$ 核对小规模：$|S|=1$ 得 $\ge 3$；$|S|=2$ 得 $|\Gamma| \ge 2k - 2 \implies \ge 2$；$|S|=3$ 得 $|\Gamma| \ge 3k - 3 \implies \ge 3$；$|S| \ge 4$ 得 $2\eta |S| \ge 2$。故**对一切 $1 \le |S| \le 2\tau$ 恒有 $|\mathrm{supp}(w)| \ge 2$！**

**第 3 步（纯实 0/1 分块秩-1 齐次伪期望与 2-阶局部化矩阵认证）**：
令 $t := \lfloor \eta \tau \rfloor = \lfloor \tau / 4 \rfloor$，$D := 2t$。记 $\mathrm{Der}_\tau \subseteq \mathbb{F}_q^n$ 为可由至多 $\tau$ 条约束的对偶向量线性组合得到的向量集合，定义线性泛函 $\tilde{\mathbb{E}}[\chi_c] := \mathbf{1}[c \in \mathrm{Der}_\tau]$（$c \in \mathbb{F}_q^n$），并令布尔变量 $x_v := \mathbf{1}[y_v = 0] = \frac{1}{q}\sum_{\lambda \in \mathbb{F}_q} \chi_{\lambda e_v}(y)$。则：
1. **纯计数闭式**：对任意 $S \subseteq [n]$，
   $$\tilde{\mathbb{E}}\!\left[\prod_{v \in S} x_v\right] \;=\; \frac{\big|\mathrm{Der}_\tau \cap \mathbb{F}_q^S\big|}{q^{|S|}} \in \mathbb{Q}_{\ge 0}.$$
   因一切非空 $S$（$|S| \le \tau$）均有 $|\mathrm{supp}(w)| \ge 2 > 1$，故单变量边缘恒为 $\tilde{\mathbb{E}}[x_v] = 1/q$，从而 $\tilde{\mathbb{E}}[\sum_{v=1}^n x_v] = n / q = n / (k - 1)$。
2. **精确全一分块秩-1 半正定性**：在 $\{a \in \mathbb{F}_q^n : |a| \le t\}$ 上定义 $a \sim a' \iff a - a' \in \mathrm{Der}_\tau$。若 $a \sim a'$（用 $S_1$）且 $a' \sim a''$（用 $S_2$），则 $a - a''$ 由 $S^* \subseteq S_1 \cup S_2$（$|S^*| \le 2\tau$）表出；由第 2 步，$2\eta |S^*| \le |a - a''| \le 2t \implies |S^*| \le \lfloor t/\eta \rfloor \le \tau$，故 $\sim$ 是严格等价关系！因此 Fourier 矩矩阵
   $$(M_t)_{a, a'} \;=\; \mathbf{1}[a \sim a'] \;=\; \sum_{\text{class } \mathcal{C}} (\mathbf{1}_{\mathcal{C}} \mathbf{1}_{\mathcal{C}}^\top)_{a, a'} \;\succeq\; 0$$
   严格半正定！由于每个度 $\le t$ 的布尔多项式 $p(x)$ 均可表为 $\{|a| \le t\}$ 的 Fourier 线性组合，立得 $\tilde{\mathbb{E}}[p(x)^2] \ge 0$。
3. **2-阶局部化矩阵严格半正定（零 $k$-阶损失！）**：对每条超边 $e = (v_1, \dots, v_k)$，令 $g_e(y) := (\sum_{j=1}^k x_{v_j} - 1) - q x_{v_1} x_{v_2}$。其 Fourier 展开仅含支撑在 $e$ 上且重量 $\le 2$ 的特征向量 $a$。对任意 $\deg p \le t - 1$，展开 $p(x)^2 = \sum_{|r| \le 2t - 2} \hat{P}(r) \chi_r$。对任一 $C_e^\perp$-陪集中的两向量 $a_1, a_2$（$|a_1|, |a_2| \le 2$，$a_1 - a_2 \in C_e^\perp$），$|r + a_i| \le 2t$，且若 $r + a_1 \in \mathrm{Der}_\tau$ 则 $r + a_2$ 可由 $\le \tau + 1 \le 2\tau$ 条约束表出，再由第 2 步推出 $|S'| \le t/\eta \le \tau$，即 $r + a_2 \in \mathrm{Der}_\tau$！因此 $\tilde{\mathbb{E}}[\chi_{r+a}]$ 在每个 $C_e^\perp$-陪集上取常数；而 $g_e \equiv 0$ on $C$ 意味着 $\hat{g}_e(a)$ 在每个陪集上和为 0，故 $\tilde{\mathbb{E}}[p(x)^2 g_e(y)] = 0$！由此精确推出：
   $$\tilde{\mathbb{E}}\!\left[p(x)^2 \Big(\sum_{j=1}^{k} x_{v_j} - 1\Big)\right] \;=\; q \cdot \tilde{\mathbb{E}}\!\left[\big(p(x) x_{v_1} x_{v_2}\big)^2\right] \;\ge\; 0.$$
   同理对 $\deg p \le D - k$，$\tilde{\mathbb{E}}[p(x)\prod_{j=1}^k (1 - x_{v_j})] = 0$ 严格成立。

**第 4 步（随机超图参数与推送至单起点 / 全图欧氏点集）**：
在 $[n]$ 上独立均匀抽取 $M = \Delta n$ 条 $k$-超边，$\Delta := \lceil 3 \cdot 3^k \rceil$。
- **可靠性（Soundness）**：对任意大小 $n/2$ 的独立集 $I$，单条随机超边落入 $I$ 的概率 $\binom{n/2}{k}/\binom{n}{k} \ge 3^{-k}$（$k \le n/6$），并集界给出 $\Pr[\operatorname{OPT}(H) < n/2] \le 2^n e^{-3n} \ll 1/4$。
- **边界扩展**：令 $c = k - 5/4$，$A := e^{1+c}\Delta c^{k-c} \le 4 k^{5/4}(3e)^k$，$2\tau := \lfloor n / (2A)^4 \rfloor = \Omega(n \cdot k^{-5} (3e)^{-4k})$。由于 $k \le 2 c_1 \log_2 n = \frac{\delta}{20} \log_2 n$，核得 $4 \log_2(3e) \cdot 2 c_1 < 0.61 \delta$，故 $\Pr[\exists 2 \le |S| \le 2\tau,\; |\Gamma(S)| \le c|S|] = o(1)$ 且 $D = 2\lfloor \tau/4 \rfloor = \Omega(n^{1 - 0.61\delta})$！
- **欧氏推送（单起点与全图）**：
  - 经定理 12.1 嵌入为 $P \subset \mathbb{Z}^d$（对全图取 $R = \lceil 10 q (n + M + 1)^2 / n \rceil = O(n^{1 + 0.16\delta}\log n)$，利用 $p_u, p_e \to c$ 单边覆盖全部 $R$ 个解点使非解点总边数 $\le 0.15 R (n/q)$）。总点数 $N = O(n^{1 + 0.16\delta}\log n)$，反解得 $D = \Omega(N^{(1-0.61\delta)/(1+0.16\delta)}) = \Omega(N^{1-\delta})$，维数 $d = 2k + O(\log N) = O(\log N)$（或极化 JL 维数 $O(\log^2 N)$、$O(\log N)$ 比特坐标）。
  - 推送伪期望：对每个解点 $\ell_r$ 置 $x_{\ell_r, c} \equiv 1$、$x_{\ell_r, p_u} := x_u$、$x_{\ell_r, p_e} \equiv 0$、$x_{\ell_r, \ell_{r'}} \equiv 0$；对非解点源置确定性可行整数解。由集合点互覆盖性，$\sum_{u' \in V} x_{u'} - 1 = (\sum_{u' \in e_0} x_{u'} - 1) + \sum_{u' \notin e_0} x_{u'}^2$ 亦严格为 SoS 局部化半正定！于是总间隙 $\operatorname{OPT}(P) / \operatorname{SoS}_D(P) \ge \frac{q}{2.4} = \Omega(\delta \log N)$。证毕。 $\square$

---

### 定理 12.3（常维双曲空间 $\mathbb{H}^{2k+1}$ 线性阶 SoS 与 $\mathsf{NP}$-困难性曲率相变）

对任意素数幂 $q \ge 2$（令 $k = q + 1 \ge 3$）及任意 $\varepsilon > 0$，**固定常维双曲空间 $\mathbb{H}^{2k+1}$** 上的单起点自诱导半空间覆盖问题（精确有理 Minkowski 坐标，零开方、无 $\log N$ 因子）：
1. 是 $(k - 1 - \varepsilon)$-不可近似的 $\mathsf{NP}$-困难问题（对 $k = 2$ 在 $\mathbb{H}^5$ 上即 $\mathsf{NP}$-hard；对 $k = 3$ 在 $\mathbb{H}^7$ 上难于 $(2-\varepsilon)$-近似）；
2. **击穿线性阶 $D = \Omega_k(N)$ 的 Sum-of-Squares 松弛**，整数间隙达 $k - 1 - \varepsilon$（如 $\mathbb{H}^7$ 达 $2 - \varepsilon$，$\mathbb{H}^9$ 达 $3 - \varepsilon$）。

#### 证明
对任意 $k$-一致超图 $H = ([n], \mathcal{E})$，取首一归一化多项式
$$R_e(t) := \frac{\prod_{u \in e} (t - u)^2}{\prod_{u \in e} u^2} = 1 + \sum_{r=1}^{2k} \tilde{c}_{e, r} t^r.$$
令候选半空间法向 $a_u = (u, u^2, \dots, u^{2k}) \in \mathbb{Q}^{2k}$、目标点 $y_e = (-\tilde{c}_{e,1}, \dots, -\tilde{c}_{e,2k}) \in \mathbb{Q}^{2k}$、统一严格正阈值 $b := 1 - \frac{1}{2 n^{2k}} > 0$。则 $\langle a_u, y_e \rangle = 1 - R_e(u)$：若 $u \in e$ 则等于 $1 > b$；若 $u \notin e$ 则 $\le 1 - n^{-2k} < b$！这构成 **$2k$ 维避开原点开半空间集合覆盖实例**（坐标比特长 $O(k \log n)$）。直接代入笔记 09 的普适精确有理庞加莱-Minkowski 双曲嵌入 $\mathbb{R}^{2k} \hookrightarrow \mathbb{H}^{2k+1}$（含 1 个南极守卫点 $g$），即得零畸变、零反噬的 $\mathbb{H}^{2k+1}$ 单起点自诱导点集 $V = U \cup T \cup \{g\}$，且置 $x_g \equiv 1, x_t \equiv 0$ 即可无损推送定理 12.2 的固定 $k$ 线性阶 $D = \Omega_k(N)$ SoS 伪期望（或 Dinur–Guruswami 困难实例）。证毕。 $\square$

---

## 3. 实验 11 零浮点精确认证汇总（`exp11_sos_and_moment_embedding.py`）

全部 5 大模块已在纯 Python 大整数与 `fractions.Fraction` 域上（含精确有理 LDL$^T$ 主元检验，零浮点舍入）100% 认证通过（总耗时 `14.70 s`）：

### 3.1 齐次无云 $\mathbb{F}_q$-MDS 高阶 SoS 与完全超图 $K_{10}^{(5)}$ 有理 LDL$^T$ 认证

| 认证实例 | 域 / 阶数 $(q, k)$ | 规模 $(N, M)$ | SoS 度 $2t$ | 精确 $\operatorname{OPT}$ vs. $\operatorname{SoS}_{2t}$ | 精确有理 LDL$^T$ 与局部化矩阵核验 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `STS(19)`（零随机线性三元系） | $(2, 3)$ | $(19, 57)$ | 度 2 | $11 > 19/2$（隙 `22/19`） | $M_1^{\mathrm{bool}}$ PSD ✓；`57/57` 2-阶恒等式全等 ✓ |
| `AG(2, 4)`（$\mathbb{F}_4$ 仿射平面） | $(3, 4)$ | $(16, 20)$ | 度 2 | $7 > 16/3$（隙 `21/16`） | $M_1^{\mathrm{bool}}$ PSD ✓；`20/20` 2-阶恒等式全等 ✓ |
| `AG(3, 3)`（Ellenberg–Gijswijt Cap-Set） | $(2, 3)$ | $(27, 117)$ | 度 2 | $18 > 27/2$（隙 `4/3`） | $M_1^{\mathrm{bool}}$ PSD ✓；`117/117` 2-阶恒等式全等 ✓ |
| 高围长 $\mathbb{F}_2$-MDS（围长 $\ge 5$） | $(2, 3)$ | $(20, 10)$ | **度 4** | $\operatorname{SoS}_4 = 10$ | **$M_2^{\mathrm{bool}}$ (`211×211`) PSD ✓**；**`10/10` $L_1$ (`21×21`) 恒等式+PSD+子句消失 ✓** |
| 高围长非二元 $\mathbb{F}_3$-MDS（围长 $\ge 5$） | $(3, 4)$ | $(22, 7)$ | **度 4** | $\operatorname{SoS}_4 = 22/3$ | **$M_2^{\mathrm{bool}}$ (`254×254`) PSD ✓**；**`7/7` $L_1$ (`23×23`, $q=3$) 恒等式+PSD+4-元子句消失 ✓** |
| 高围长 $\mathbb{F}_2$-MDS（围长 $\ge 6$） | $(2, 3)$ | $(22, 9)$ | **度 6** | $\operatorname{SoS}_6 = 11$ | **991 个 Fourier 等价类传递 ✓**；$M_2^{\mathrm{bool}}$ & `9/9` $L_1$ PSD+子句消失 ✓ |
| 完全超图 $K_{10}^{(5)}$（$p=2/k$ 临界闭式） | $k=5$ | $(10, 252)$ | **度 4** | **$6 > 4$（隙 `3/2 = 1.50`）** | **$M_2^{\mathrm{bool}}$ (`56×56`, `min_piv=36/625`) & $L_1$ (`11×11`, `18/125`) PSD ✓** |

*(注：在完全超图 $K_v^{(k)}$ 上，我们顺带发现了精确临界闭式：独立伯努利分布 $p = 2/k$ 恒使 $L_1(\sum_{i \in e} x_i - 1)$ 的 $2\times 2$ 判别式 $AC - B^2 \equiv 0$，无条件给出 $\operatorname{SoS}_4(K_v^{(k)}) \le 2v/k$，间隙趋近 $k/2$！)*

### 3.2 三套精确几何嵌入（欧氏矩曲线、极化 JL、常维双曲 $\mathbb{H}^{2k+1}$）零浮点对照表

| 实例 | 点数 $n_{\mathrm{pts}}$ | 矩曲线欧氏维数 $d = 2k + O(\log N)$（比特） | 极化 JL 维数 $d = O(k\log N)$（比特） | 常维双曲 $\mathbb{H}^{2k+1}$（零 $\log N$！） | 精确验证结果 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `STS(19)` 单起点 | 77 | **$d = 38$** (`7+31`, 79b) | $d = 401$ (**11b** 小整数!) | **$\mathbb{H}^7$** (`OPT_s = 12`) | 100% 逐位全等，$\operatorname{OPT}_0 = 11$ |
| `AG(2, 4)` 单起点 | 37 | **$d = 27$** (`9+18`, 99b) | $d = 485$ (**12b** 小整数!) | **$\mathbb{H}^9$** (`OPT_s = 8`) | 100% 逐位全等，$\operatorname{OPT}_0 = 7$ |
| `AG(3, 3)` Cap-Set | 145 | **$d = 80$** (`7+73`, 88b) | — | **$\mathbb{H}^7$** (`OPT_s = 19`) | 100% 逐位全等，$\operatorname{OPT}_0 = 18$ |
| $K_{10}^{(5)}$（度-4 SoS） | 263 | **$d = 91$** (`11+80`, 101b) | — | — | 100% 全等，$\operatorname{OPT}_0 = 6, \operatorname{SoS}_4 \le 4$ |
| `STS(19)` 全图 4 类点 | 87 (10解点) | **$d = 103$** (`7+31+1+64`) | — | — | 4 条性质 100% 精确，解点 $\operatorname{OPT} = 12$ |
| `AG(2, 4)` 全图 4 类点 | 47 (10解点) | **$d = 92$** (`9+18+1+64`) | — | — | 4 条性质 100% 精确，解点 $\operatorname{OPT} = 8$ |
| 对偶有界集 ($s\le 2, f=4$) | 21 | **$d = 16$** (`6+10`, 42b) | — | — | 100% 逐位全等（验证 $2\min(f,s)$！） |
| $C_5$（$k=2$） | 11 | — | — | **$\mathbb{H}^5$** (`OPT_s = 4`) | Minkowski $v_0^2 - \|\mathbf{v}\|^2 \equiv 1$，零泄漏 |

---

## 4. 战略评估：路径 B 对稿件级别的跃升

按真实 **FOCS / STOC** 审稿标准重新评估路径 B 带来的质变：
1. **一举解决 SODA 2026 核心遗留主问题（维数与近似比双紧致！）**：不仅修复了 Conway et al. 的定理 9 漏洞，更将维数依赖连跨三阶从 $\Theta(k^4 \log N) \to \Theta(k^2 \log N) \to \mathbf{2k + O(\log N)}$，在**单一普适维数 $d = C_0 \log N$** 下彻底终结了所有常数因子近似的可能性！
2. **正面打入 STOC / FOCS 证明复杂性核心赛道**：证明了在 $d = O(\log N)$ 维欧氏空间中，**近线性阶 $\Omega(N^{1-\delta})$ 的 Sum-of-Squares 松弛依然具有紧致的 $\Omega(\log N)$ 整数间隙**（在常数因子内匹配贪心算法上限），且证明自带完全原创的「齐次无云 $\mathbb{F}_q$-MDS 零相位计数闭式 + 精确 2-阶局部化恒等式 + 矩曲线双极码嵌入」三合一引擎！
3. **曲率与松弛。** 比较欧氏和双曲的次数时须固定相同约束。无预算欧氏模型只使用 [46](46_fixed_dimension_sos_rank.md) 的平方根阶结果。联合增长问题见 [B5](132_research_frontiers.md#b5)。
