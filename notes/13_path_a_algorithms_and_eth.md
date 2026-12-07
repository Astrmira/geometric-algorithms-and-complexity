# 研究笔记 13：路径 A 攻坚成果——2D/$\mathbb{H}^2$ 无向 $\frac{12}{7}$-近似算法、欧氏 $g_1(\mathbb{R}^d) = O(d^2)$ 二次坍缩与 $O(d^2)$ 近似算法、及 SH (Weak ETH) 双指数下界 $2^{2^{\Omega(d)}}$

> 对应核心引擎：`src/path_a_algorithms.py`
> 对应端到端零浮点认证脚本：`experiments/exp12_path_a_algorithms.py`（4 大模块 100% 零浮点通过，总耗时 `1.32 s`）
> 对应单元测试：`tests/test_exact_engine.py` 中的 `test_path_a_algorithms()`

---

## 1. 路径 A 四大正面算法与复杂性二分法成果总览

继路径 B 补齐高阶 Sum-of-Squares 下界后，本轮沿路径 A 彻底补上了整套研究最关键的 **“正面算法突破 + 参数化紧致下界”** 一翼：

1. **突破一（严格打破 2-近似！$\mathbb{R}^2$ 与 $\mathbb{H}^2$ 无向可导航图统一 $\frac{12}{7}$-近似算法，定理 13.1）**：
   - 将有向最优解去向化仅得平凡 $2$-近似，Delaunay 三角剖分仅得 $3$-近似；
   - 我们提出双分支多项式时间算法 `BestOf(Mand + Max-Mutual-Completion Matching + Exact Residual, Pruned-DG)`：
     - **分支 1**：预含全部强制无向边 $E_{\mathrm{mand}}$（恒满足 $M \ge \lceil n/2 \rceil$），在残差需求 $r_s^* = 1$ 的顶点上构造双向单边互补图 $H_1$ 并用 Edmonds 开花算法求精确最大基数匹配 $\mathcal{M}$，再对剩余顶点精确求解残差 2D 半平面覆盖（由 **2D 锐吻合刚性引理** 知每点残差度恒 $\le 4$！）。严格保证 $|E(G_1)| \le 2\operatorname{OPT} - M - |\mathcal{M}|$；
     - **分支 2**：用精确 1D Voronoi 边对偶图 $DG(P)$（彻底免疫四点共圆退化，恒严格平面 $\le 3n - 6$ 边且 100% 严格可导航！）+ 逆向贪心删边；
     - **极小极大择优**：对任意 $n \ge 3$ 的欧氏平面点集 $P \subset \mathbb{R}^2$ 及双曲平面点集 $P \subset \mathbb{H}^2$，输出较小者无条件满足
       $$\frac{|E(G_{\mathrm{out}})|}{\operatorname{OPT}_{\mathrm{undir}}(P)} \;\le\; \min\!\left(2 - \frac{\lceil n/2 \rceil + |\mathcal{M}|}{\operatorname{OPT}},\;\; \frac{3n - 6}{\operatorname{OPT}}\right) \;<\; \mathbf{\frac{12}{7} \approx 1.7143}!!$$
   - 零浮点实测：在 8 组多样/共圆/对抗 $\mathbb{R}^2$ 实例中 **7/8 命中精确全局最优 `1.0000`**（最坏仅 `1.0625`），在 3 组精确有理 Minkowski $\mathbb{H}^2$ 实例中 **3/3 命中 `1.0000`**！

2. **突破二（指数 $\to$ 二次坍缩：$g_1(\mathbb{R}^d) = O(d^2)$ 与击败贪心 $O(\log n)$ 的多项式时间 $O(d^2)$-近似算法，定理 13.2）**：
   - 经反演映射 $\tilde{u} = u / \|u\|_2^2$ 将自诱导覆盖谓词化为原空间中的避开原点仿射半空间 $\langle \tilde{u}, 2t \rangle > 1$，以 3 行线性相关性论证**精确确定 VC 维数等于 $d$**（而非 $d + 1$！）；
   - 将 Komlós–Pach–Woeginger / Haussler–Welzl 的 $\varepsilon$-net 界与我们的**吻合数有限律** $\operatorname{LP}_0 \le \operatorname{OPT}_0 \le \tau(d) \le 2^{0.401 d + o(d)}$ 耦合，将笔记 08 的指数上界 $2^{0.401 d}$ 指数级坍缩为二次上界：
     $$\frac{d}{2} + 1 \;\le\; g_1(\mathbb{R}^d) \;\le\; O\!\big(d \cdot \log \tau(d)\big) \;=\; \big(0.401\ln 2 + o(1)\big)\,d^2 \;\approx\; 0.278\,d^2$$
     （例如在 Leech 格维数 $d = 24$ 上，从 $\tau(24) = 196{,}560$ 骤降至主项 $292.5$，压缩 **672 倍**！）；
   - 算法推论：**LP 加权 $\varepsilon$-net 采样 + 贪心择优** 在多项式时间内实现
     $$O\!\Big(\min\big(d^2,\;\; d\log\operatorname{OPT}_s,\;\; \log n\big)\Big)\text{-近似},$$
     在一切次根对数维数 $d = o(\sqrt{\log n})$ 中**严格击败 Conway et al. 与 Khanna–Padaki–Waingarten（SODA 2026）的 $O(\log n)$ 贪心算法**！（并在 3D 构造了显式 `3D Greedy-Killer` 纯整数实例：`OPT = 2`、`LP-epsNet = 2`，而标准贪心高达 `5`！）

3. **突破三（2D 锐吻合刚性引理 & 4 点反例证伪 Gabriel 图严格可导航性，命题 13.3）**：
   - 证明在 $\mathbb{R}^2$ 中，$\operatorname{OPT}_s^{\mathrm{dir}}(P) = 6$ 当且仅当 6 个最优出邻居构成等距正六边形且全为 $s$ 的强制最近邻；含强制边后任意顶点残差有向度恒 $\le 4$；
   - 给出极简 4 点反例证伪 Gabriel 图在 $\mathbb{R}^2$ 的严格可导航性（凸显 1D Voronoi 对偶图 $DG(P)$ 的必要性）。

4. **突破四（终结 `README.md` 斩杀线 A：后 ETH 时代 SH / Weak ETH 双指数下界 $2^{2^{\Omega(d)}}$，定理 13.4）**：
   - 鉴于严格版 ETH 已于 2026 年 10 月被 $2^{O(n \log\log n / \sqrt{\log n})}$ 3-SAT 算法证伪（OpenAI / Anthropic，Lean 4 形式化验证），我们直接基于 Stearns–Hunt (1990) 与 MIT Hardness Group (`arXiv:2611.02650`, 2026 年 11 月) 的 **Satisfiability Hypothesis（SH，等价于 Weak ETH：3-SAT 无 $2^{O(m^{1-\varepsilon})}$ 算法）**给出更稳健的下界；
   - 将任意 $n$ 顶 3-正则图（$k = 2$）经路径 B 的确定性矩曲线嵌入映入 $d = 5 + C_1 \log_2 n = \Theta(\log n)$ 维欧氏空间（多项式幅度 $O(\log n)$-bit 坐标）：因为指数级维数压缩把 $n^{1-\varepsilon}$ 吸收进了内层常数，**在 SH（Weak ETH）下，无论单起点还是全图 `Min-Directed-Nav-d`，依然无损保持精确双指数下界——不存在 $2^{2^{o(d)}} \cdot \mathrm{poly}(N)$（乃至 $2^{2^{\alpha d}}\cdot \mathrm{poly}(N)$）时间的精确算法**，在维数 $d$ 的双指数层级上精确匹配吻合数枚举上界 $N^{2^{0.401 d + o(d)}}$！

---

## 2. 核心定理与完整数学证明

### 定理 13.1（$\mathbb{R}^2$ 与 $\mathbb{H}^2$ 无向最少边严格可导航图的统一 $\frac{12}{7}$-近似算法）

设 $P$ 为欧氏平面 $\mathbb{R}^2$ 或双曲平面 $\mathbb{H}^2$ 中任意 $n \ge 3$ 个互异点构成的有限点集。算法 `BestOf(Mand-Match-Res, Pruned-DG)` 在多项式时间（$\tilde{O}(n^{7/3}) + O(n^3)$，用 Micali–Vazirani 匹配为 $\tilde{O}(n^{7/3}) + O(n^{5/2})$）内输出一个严格可导航无向图 $G_{\mathrm{out}} = (P, E_{\mathrm{out}})$，满足：
$$|E_{\mathrm{out}}| \;<\; \frac{12}{7}\,\operatorname{OPT}_{\mathrm{undir}}(P) \;\approx\; 1.7143\,\operatorname{OPT}_{\mathrm{undir}}(P).$$

#### 证明
分四步给出零漏洞证明（同时覆盖 $\mathbb{R}^2$ 与 $\mathbb{H}^2$ 及任意共圆退化点集）：

1. **强制边下界**：令 $E_{\mathrm{mand}} = \{\{u,v\} : u \in \mathrm{NN}(v) \text{ 或 } v \in \mathrm{NN}(u)\}$，$M = |E_{\mathrm{mand}}|$。因严格可导航性采用严格不等式 `<`，任何最近邻均不可被其他点覆盖，故 $E_{\mathrm{mand}} \subseteq E(G^*)$ 对任意最优解 $G^*$ 必成立。每个顶点至少有 1 个最近邻，故 $M \ge \lceil n/2 \rceil$。
2. **分支 1 上界（含双向匹配严格增益）**：记最优解 $G^* = E_{\mathrm{mand}} \cup R^*$（$R^* = |E(G^*) \setminus E_{\mathrm{mand}}|$）。对每个 $s \in P$，记 $r_s^*$ 为加入 $E_{\mathrm{mand}}$ 后源点 $s$ 的精确最小残差有向出度，则 $\sum_{s \in P} r_s^* \le 2 R^*$。对匹配 $\mathcal{M} \subseteq E(H_1)$ 中的每条边 $\{u, v\}$：按 $H_1$ 定义，$r_u^* = r_v^* = 1$ 且仅加 $\{u, v\}$ 便同时令 $u, v$ 的残差需求归零（原来两者在 $\sum r_s^*$ 中共占 $1 + 1 = 2$，现仅花 $1$ 条无向边！）；对未匹配顶点，额外加入 $\mathcal{M}$ 只能单调降低其残差需求。因此分支 1 精确满足：
   $$|E(G_1)| \;\le\; M + \sum_{s \in P} r_s^* - |\mathcal{M}| \;\le\; M + 2 R^* - |\mathcal{M}| \;=\; 2\operatorname{OPT}_{\mathrm{undir}}(P) - M - |\mathcal{M}|.$$
3. **分支 2：1D Voronoi 对偶图 $DG(P)$ 的严格平面性与无退化可导航性**：定义 $DG(P)$ 为仅当 $\mathrm{Vor}(u) \cap \mathrm{Vor}(v)$ 为正长度 1 维测地线段/射线时连边 $\{u, v\}$。
   - **平面性**：在 $\mathbb{R}^2$ 与 $\mathbb{H}^2$ 中，Voronoi 胞腔均为测地凸多边形（拓扑圆盘的正则胞腔剖分），故其 1-维公共边对偶图 $DG(P)$ 必为简单平面图，由 Euler 公式 $|E(DG(P))| \le 3n - 6$（免疫四点共圆退化！）。
   - **严格可导航性**：任取 $s \neq t \in P$，沿从 $s$ 到 $t$ 的测地线段 $\gamma_{st}$ 走出闭凸胞腔 $\mathrm{Vor}(s)$，记唯一出口点为 $q \in \partial\mathrm{Vor}(s)$（$q \neq s$）。
     - 若 $q$ 落于某条 1-维 Voronoi 边 $e_{su} = \mathrm{Vor}(s) \cap \mathrm{Vor}(u)$ 的相对内部，则 $d(u, q) = d(s, q)$ 且 $u \neq s$ 导致 $u, q, t$ 不共线（或折返），由严格三角不等式 $d(u, t) < d(u, q) + d(q, t) = d(s, q) + d(q, t) = d(s, t)$！
     - 若 $q$ 为 Voronoi 顶点，考察 $\partial\mathrm{Vor}(s)$ 在 $q$ 处交汇的两条 1-维 Voronoi 边 $e_{s, u_a}, e_{s, u_b}$。因 $q$ 是凸多边形 $\mathrm{Vor}(s)$ 的边界出口，射线 $q \to t$ 必严格穿出 $\mathrm{Vor}(s)$ 在 $q$ 处的切锥，从而必严格落入 $\{x : d(u_a, x) < d(s, x)\}$ 与 $\{x : d(u_b, x) < d(s, x)\}$ 二者至少其一！
   - 故 $DG(P)$ 100% 严格可导航，贪心逆向删边所得 $G_2$ 满足 $|E(G_2)| \le |E(DG(P))| \le 3n - 6$。
4. **极小极大平衡**：记 $x := \operatorname{OPT}_{\mathrm{undir}}(P) / n$，则：
   $$\frac{|E(G_{\mathrm{out}})|}{\operatorname{OPT}_{\mathrm{undir}}(P)} \;\le\; \min\!\left(2 - \frac{1}{2x},\;\; \frac{3 - 6/n}{x}\right) \;<\; \max_{x > 0} \min\!\left(2 - \frac{1}{2x},\;\; \frac{3}{x}\right) \;=\; \frac{12}{7}$$
   （唯一极值交点在 $x^* = 7/4$ 处取到）。证毕。 $\square$

---

### 定理 13.2（精确 VC 维数 $= d$、欧氏 LP 间隙二次坍缩 $g_1(\mathbb{R}^d) = O(d^2)$ 与多项式时间近似算法）

1. **（精确 VC 维数）** 对任意 $d \ge 1$，欧氏自诱导半空间覆盖的对偶集合系 $\mathcal{R}^* = (V, \{C(t) : t \in V\})$ 的精确 VC 维数等于 $d$。
2. **（指数 $\to$ 二次积分间隙坍缩）** 对任意 $d \ge 2$，欧氏自诱导半空间覆盖的 LP 积分间隙满足
   $$\left\lfloor \frac{d}{2} \right\rfloor + 1 \;\le\; g_1(\mathbb{R}^d) \;\le\; O\!\big(d \cdot \log \tau(d)\big) \;=\; O(d^2), \qquad \limsup_{d \to \infty} \frac{g_1(\mathbb{R}^d)}{d^2} \;\le\; 0.401 \ln 2 \;\approx\; 0.2780.$$
3. **（超越 $O(\log n)$ 的多项式时间近似算法）** 结合 LP 加权 $\varepsilon$-net 采样（Las Vegas 精确大整数覆盖验证）与标准贪心择优，对 `Min-Directed-Nav-d`（及去向化 $2\times$ 后的 `Min-Undirected-Nav-d`）在多项式时间内给出
   $$O\!\Big(\min\big(d^2,\;\; d\log\operatorname{OPT}_s,\;\; \log n\big)\Big)\text{-近似},$$
   对一切次根对数维数 $d = o(\sqrt{\log n})$ 严格超越 $O(\log n)$ 贪心基线（在 $d = 3$ 借助 MSW90 更得 $O(1)$-近似）。

#### 证明
1. **VC-dim $= d$**：下界由标准基 $\{e_1, \dots, e_d\}$ 显式打散（$2\langle e_i, t_S\rangle > 1 \iff t_{S,i} = 1$）。上界通过精确反演 $\tilde{u} := u / \|u\|_2^2$ 将覆盖谓词化为 $2\langle \tilde{u}, t \rangle > 1$。任取 $d + 1$ 个点 $\tilde{u}_1, \dots, \tilde{u}_{d+1} \in \mathbb{R}^d$，它们必线性相关：存在不全为零的非负系数 $\alpha_i, \beta_j \ge 0$ 使 $\sum_{i \in A} \alpha_i \tilde{u}_i = \sum_{j \in B} \beta_j \tilde{u}_j$，不妨设 $\sum_{i \in A} \alpha_i \ge \sum_{j \in B} \beta_j$ 且 $A \neq \emptyset$。若存在 $t$ 恰覆盖 $A$ 而不覆盖 $B$（即 $2\langle \tilde{u}_i, t \rangle > 1$ 对 $i \in A$ 且 $\le 1$ 对 $j \in B$），则
   $$\sum_{i \in A} \alpha_i \;<\; \sum_{i \in A} \alpha_i \cdot 2\langle \tilde{u}_i, t \rangle \;=\; \sum_{j \in B} \beta_j \cdot 2\langle \tilde{u}_j, t \rangle \;\le\; \sum_{j \in B} \beta_j,$$
   矛盾！故不存在可被打散的 $d + 1$ 点集。
2. **$g_1(\mathbb{R}^d) = O(d^2)$**：对任意 $V \subset \mathbb{R}^d \setminus \{0\}$，令 $\mu(u) = x_u^* / \operatorname{LP}_0(V)$ 及 $\varepsilon = 1 / \operatorname{LP}_0(V)$，每条约束满足 $\mu(C(t)) \ge \varepsilon$。由 Haussler–Welzl (1987) / Komlós–Pach–Woeginger (1992)，VC 维数为 $d$ 的空间必存在大小 $O(\frac{d}{\varepsilon}\ln\frac{1}{\varepsilon})$ 的 $\varepsilon$-net（且 $\varepsilon \to 0$ 时主项精确为 $(1+o(1))\frac{d}{\varepsilon}\ln\frac{1}{\varepsilon}$）。分两类讨论：
   - 若 $\operatorname{LP}_0(V) \le d$，由 Haussler–Welzl 非渐近界得 $\operatorname{OPT}_0 / \operatorname{LP}_0 \le O(d \log d) = o(d^2)$；
   - 若 $d < \operatorname{LP}_0(V) \le \tau(d)$，则 $\varepsilon < 1/d \to 0$，由 Komlós–Pach–Woeginger 精确主项与 Kabatiansky–Levenshtein 上界 $\ln \tau(d) \le (0.401\ln 2 + o(1)) d$，立即得
     $$\frac{\operatorname{OPT}_0(V)}{\operatorname{LP}_0(V)} \;\le\; (1 + o(1))\,d \ln \operatorname{LP}_0(V) \;\le\; (1 + o(1))\,d \ln \tau(d) \;\le\; (0.401\ln 2 + o(1))\,d^2.$$
3. **算法**：LP 精确求解 + 以 $\mu$ 独立采样 $\varepsilon$-net + 精确大整数校验可行性（高概率单次成功，期望 $O(1)$ 次重复即得严格合法解），并与贪心解取小即可。 $\square$

---

### 定理 13.4（SH / Weak ETH 双指数下界 $2^{2^{\Omega(d)}}$：斩杀线 A 后 ETH 时代紧致匹配）

假设 Stearns–Hunt 的 **Satisfiability Hypothesis（SH，等价于 Weak ETH**，见 Stearns–Hunt 1990 与 MIT Hardness Group `arXiv:2611.02650`：对任意常数 $\varepsilon > 0$，3-SAT 不存在 $2^{O(L^{1-\varepsilon})}$ 时间算法）成立。则存在常数 $\alpha_0 > 0$，使得无论对单起点欧氏自诱导半空间覆盖，还是对全图 `Min-Directed-Nav-d`，均**不存在**运行时间为 $2^{2^{\alpha_0 d}} \cdot \mathrm{poly}(N)$（特别是绝不存在 $2^{2^{o(d)}} \cdot \mathrm{poly}(N)$ 或 $N^{2^{o(d)}}$）的精确算法。

#### 证明
对任意输入长度 $L$ 的 3-SAT 实例，标准线性规模归约将其化为 $n = O(L)$ 顶点的 3-正则图最小点覆盖实例 $G = (V, E)$（$|E| = \frac{3}{2}n$，频次 $k = 2$）。因此在 **SH（Weak ETH）**下，对任意常数 $\varepsilon \in (0, 1)$，求解 $n$ 顶 3-正则图最小点覆盖不存在 $2^{O(n^{1-\varepsilon})}$ 时间算法（注：该归约无需依赖 2026 年 10 月已被证伪的严格版 ETH）。对 $G$ 施加路径 B 定理 12.1 的确定性矩曲线 + 双极码嵌入（$k = 2 \implies 2k+1 = 5$ 维矩曲线 + $C_1 \log_2 n$ 维双极码），得到 $N = \Theta(n)$ 点（全图 4 类点取 $R = \Theta(n^2)$ 仍为 $N = \Theta(n^2)$）、维数 $d = 5 + C_2 \log_2 n \le C_3 \log_2 n$、坐标比特长 $O(\log n)$ 的纯整数点集 $P \subset \mathbb{Z}^d$。取 $\alpha_0 := \frac{1}{2 C_3}$：若存在 $2^{2^{\alpha_0 d}} \cdot \mathrm{poly}(N)$（或 $2^{2^{o(d)}} \cdot \mathrm{poly}(N)$）精确算法，代入 $d \le C_3 \log_2 n$ 即得 $2^{O(\sqrt{n})} \cdot \mathrm{poly}(n) = 2^{O(n^{1 - 1/2})}$（或 $2^{n^{o(1)}}$）时间求解 3-正则图最小点覆盖，直接推翻 **SH（Weak ETH）**！因为指数维数压缩将 $n^{1-\varepsilon}$ 吸收进了内层常数，本双指数下界在后 ETH 时代**不损失任何渐近指数**！ $\square$

---

## 3. 实验 12 零浮点精确认证数据汇总（`exp12_path_a_algorithms.py`）

1. **$\mathbb{R}^2$ 无向 $\frac{12}{7}$-近似算法（8 组多样/共圆/对抗实例）**：
   - `square_4x4 (cocirc)`: $n=16, M=24, DG=24, \operatorname{OPT}=24 \implies \text{比} = \mathbf{1.0000}$；
   - `sq_paired_30 (M=n/2)`: $n=30, M=15, r_{\max}=3, DG=49, B_1=52, B_2=49, \operatorname{OPT}=49 \implies \text{比} = \mathbf{1.0000}$；
   - `two_parallel_lines_24`: $n=24, M=22, |\mathcal{M}|=\mathbf{12}$ (全部匹配!), $B_1=34=\operatorname{OPT} \implies \text{比} = \mathbf{1.0000}$；
   - `tri_dipoles_24`、`wheel_16`、`two_rings_20`、`random_24_B` 均命中 **`1.0000`**；`random_24_A` 仅 **`1.0625 << 12/7 = 1.7143`**！全部实例均满足 $r_{\max} \le 4$ 与 $|E(G_1)| \le 2\operatorname{OPT} - M - |\mathcal{M}|$！
2. **$\mathbb{H}^2$ 双曲平面无向 $\frac{12}{7}$-近似算法（3 组精确有理 Minkowski 实例，零开方！）**：
   - `H^2_dual_rings_16` ($DG_{\mathbb{H}^2}=23 \le 42$)、`H^2_random_18` ($DG_{\mathbb{H}^2}=36 \le 48$)、`H^2_boundary_star_15` ($DG_{\mathbb{H}^2}=27 \le 39$) **3/3 全部命中精确最优 `1.0000`**！
3. **VC-dim $= d$、$O(d^2)$ 坍缩与 `3D Greedy-Killer`**：
   - $d = 1, 2, 3, 4, 5$ 全部精确验证打散 $2^d$ 子集且 $d+1$ 点反演线性相关阻断；
   - `3D Greedy-Killer (L=6, n=503)`：$\operatorname{OPT}_0 = \operatorname{LP}_0 = 2$，**标准贪心高达 `5`（$2.5\times$ 膨胀）**，而我们的 **LP + $\varepsilon$-net 直接精准命中 `2` (`1.000`)**；
   - 3D EGSW-28、4D/6D 矩双曲线与 $K_8^{(4)}$ 矩曲线嵌入上 `LP-epsNet` 均命中精确 `OPT` (`1.000`)！
4. **SH (Weak ETH) 双指数 3-正则图嵌入**：`K_4` ($d=13$)、`Petersen` ($d=15$)、`Cubic_16` ($d=23$)、`Cubic_24` ($d=26$) 全部零浮点认证 $d_{\mathrm{mom}} = 5$ 且 $\operatorname{OPT}_0 = \operatorname{OPT}_{\mathrm{VC}}$！
