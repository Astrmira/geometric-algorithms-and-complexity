# 笔记 23：分裂割闭包（Split Closure）与析取切割在扩展耦合模型 \(Q_{\mathrm{eq}}(x, z)\) 上的超常数轮数壁垒
> **后续加强**　[134](134_linear_split_rank.md) 的共同取整将原始联合空间里固定比例目标的分裂轮数下界提高至线性。以下保留平方根版本和有界支撑版本。[当前待研究 B5](132_research_frontiers.md#b5) 包括随规模趋零的残差比例。
> **本文范围**　[21](21_extended_cg_rounds_and_quotient_lifts.md) 处理 Chvátal–Gomory（CG）取整。本篇考察完整分裂闭包和错误位支撑受限的分裂，保留与不保留全体奇依赖割时分别讨论。
> 1. **纯局部耦合奇偶模型 \(Q_{\mathrm{local}}(x, z)\) 的线性 \(\Omega(m)\) 轮分裂壁垒（定理 23.1）**：若第 0 轮仅包含多项式规模的 \(8m\) 条精确奇偶凸包面 \(\operatorname{Parity}_4(b_e)\)（不含显式指数条 \(\mathcal{C}_{\mathrm{odd}}\)），则在任意简单线性 3-一致超图（含全部射影 Steiner 系 \(\operatorname{PG}(k-1,2)\)）上 \(\big(\tfrac{1}{2}\mathbf{1}_n, \mathbf{0}_m\big) \in \operatorname{SC}^{(2)}(Q_{\mathrm{local}}^{(0)}(\Phi))\)；在满足 \((s_{\max}, 1.9)\)-顶点扩张的 3-XOR 实例上，对一切 \(0 \le r \le \lfloor s_{\max}/10 \rfloor = \Omega(m)\)，仍有 \(\big(\tfrac{1}{2}\mathbf{1}_n, \mathbf{0}_m\big) \in \operatorname{SC}^{(r)}(Q_{\mathrm{local}}^{(0)}(\Phi))\)。
> 2. **完全耦合模型 \(Q_{\mathrm{eq}}(x, z)\) 的偏置陪集分裂保护主定理（定理 23.2）**：当第 0 轮同时白送全部 \(8m\) 条精确奇偶凸包面与**全部指数条奇偶矛盾覆盖约束 \(\mathcal{C}_{\mathrm{odd}}(\Phi)\)** 时，分裂闭包与 CG 闭包出现本质差异——由于分裂凸组合 \((1 - \lambda)w^{(-)} + \lambda w^{(+)} = w^*\) 必须在**所有自由坐标**（包括 \(\pi_{z, e} = 0\) 的坐标！）上精确复原分数分量 \(w^*_e\)，笔记 21 中“把无关坐标一刀切置为 \(1\)”的 CG 见证不再直接适用。我们通过构造**四元组保护族** \(\mathcal{M}_r(J, \sigma, Z, O)\) 与**偏置右端陪集均匀抽样（Biased-Coset Sampling）**克服了这一障碍，严格证明：即便允许**任意无界整数系数的全耦合分裂** \((\pi_x, \pi_z, \pi_0) \in \mathbb{Z}^n \times \mathbb{Z}^m \times \mathbb{Z}\)，在稀疏扩张难例上认证任何固定正比例误差 \(\varepsilon_0 m\) 仍至少需要
>    \[
>    R_{\mathrm{SC}} \;=\; \Omega\big(\sqrt{s_{\max}}\big) \;=\; \Omega\big(\sqrt{m}\big) \quad \text{轮完整分裂闭包！}
>    \]
> 3. **有界支撑分裂及坐标析取（推论 23.3）。** 固定 $\|\pi_z\|_0\le K_0$ 时可用常数步长保护更宽的盒子，线性轮数内目标仍可为常数。取 $K_0\ge1$ 包含所有坐标方向。
> 4. **有限基准。** 原分离程序对方向和对偶乘子均有限制。对称七维覆盖及十点耦合实例的无界方向结论改用 [134 的书面分类及独立证书](134_linear_split_rank.md#L87)。

---

## 1. 分裂割闭包的严格位置与为什么 CG 纤维盒证明在此遭遇新障碍？

对多面体 \(K \subseteq [0, 1]^d\) 及任意整数对 \((\pi, \pi_0) \in \mathbb{Z}^d \times \mathbb{Z}\)，定义避开开带 \(\{w : \pi_0 < \pi^\top w < \pi_0 + 1\}\) 的双支凸包与第 1 轮完整**分裂闭包（Split Closure，Cook, Kannan, Schrijver 1990）**：
\[
K(\pi, \pi_0) := \operatorname{conv}\Big( \big(K \cap \{\pi^\top w \le \pi_0\}\big) \;\cup\; \big(K \cap \{\pi^\top w \ge \pi_0 + 1\}\big) \Big), \qquad \operatorname{SC}(K) := \bigcap_{(\pi, \pi_0) \in \mathbb{Z}^d \times \mathbb{Z}} K(\pi, \pi_0),
\]
并递归定义 \(\operatorname{SC}^{(0)}(K) := K,\; \operatorname{SC}^{(r+1)}(K) := \operatorname{SC}(\operatorname{SC}^{(r)}(K))\)。

**与已知割平面层级的精确包含关系**：
- 当一个闭支为空时，另一个闭支对应沿同一方向取整的有效截断。所有非平凡 CG 取整割均可用这种分裂得到。单位坐标分裂产生坐标析取，故对 \(K\subseteq[0,1]^d\) 有
  \[
  K_I \;\subseteq\; \operatorname{SC}(K) \;\subseteq\; \operatorname{CG}(K) \cap N_0(K),
  \]
  其中 $K_I$ 是整数包，$N_0$ 是各坐标析取凸包之交。逐坐标的凸分解没有提供共同的对称矩阵，故这里不以此推出标准 Lovász–Schrijver $N$ 的包含关系。
- 在 \(\mathbb{R}^2\) 中即存在 CG 秩任意大、但分裂秩仅为 **\(1\)** 的经典多面体（Cook, Kannan, Schrijver 1990）。

**为什么笔记 21 的纤维盒证明不能原样照搬到 \(\operatorname{SC}(Q_{\mathrm{eq}})\)？**
在 CG 闭包中，要保护目标点 \(w^* = (\tfrac{1}{2}\mathbf{1}_n, \beta\mathbf{1}_m)\) 不被方向 \((c_x, c_z)\) 切掉，当正支撑 \(|\operatorname{supp}(c_{z,+})| \le L - 1\) 时，只需找**单侧**可行点 \((x', \zeta)\) 使 \(c^\top w' \le \lfloor c^\top w^* \rfloor\)——由于在 \(c_{z, e} = 0\) 的坐标上内积对 \(z'_e\) 完全不敏感，笔记 21 可以把全部 \(m - |\operatorname{supp}(c_{z,+})|\) 个无关坐标统统置为整数 \(1\)！
但在分裂闭包中，点 \(w^* \in K(\pi, \pi_0)\) 当且仅当存在概率分布（由凸性可压为两点 \((1-\lambda)w^{(-)} + \lambda w^{(+)} = w^*\)）使得支撑点全部落在 \(\{\pi^\top w \le \pi_0\} \cup \{\pi^\top w \ge \pi_0 + 1\}\)，**且其凸组合必须在全部 \(n + m\) 个坐标（包括 \(\pi_{z, e} = 0\) 的无关坐标！）上精确等于 \(w^*\)**！若在 \(w^{(-)}\) 中将外部坐标置为 \(1 > \beta\)，为拉回均值 \(\beta\)，\(w^{(+)}\) 就必须在外部坐标上压低甚至跌穿覆盖底线。

---

## 2. 纯局部奇偶模型 \(Q_{\mathrm{local}}(x, z)\) 的线性分裂轮数壁垒

当第 0 轮不含显式 \(\mathcal{C}_{\mathrm{odd}}\) 覆盖不等式（即标准多项式规模扩展线性规划 \(Q_{\mathrm{local}}^{(0)}(\Phi)\)）时，自由错误坐标恒定在 \(z = \mathbf{0}_m\)，上述外部均值拉扯完全消失：

### 定理 23.1（纯局部耦合模型 \(Q_{\mathrm{local}}(x, z)\) 的分裂闭包轮数下界）
1. 在任意简单线性 3-一致超图（含全部射影 Steiner 系 \(\operatorname{PG}(k-1, 2)\)）及任意右端 \(b \in \{0, 1\}^m\) 上：
   \[
   \Big(\frac{1}{2}\mathbf{1}_n,\; \mathbf{0}_m\Big) \;\in\; \operatorname{SC}^{(2)}\big(Q_{\mathrm{local}}^{(0)}(\Phi)\big).
   \]
2. 在满足 \((s_{\max}, 1.9)\)-顶点扩张的 3-一致超图及任意右端 \(b \in \{0, 1\}^m\) 上，对一切整数 \(0 \le r \le \lfloor s_{\max}/10 \rfloor\)：
   \[
   \Big(\frac{1}{2}\mathbf{1}_n,\; \mathbf{0}_m\Big) \;\in\; \operatorname{SC}^{(r)}\big(Q_{\mathrm{local}}^{(0)}(\Phi)\big), \qquad \min_{(x, z) \in \operatorname{SC}^{(r)}(Q_{\mathrm{local}}^{(0)}(\Phi))} \sum_{e=1}^m z_e \;=\; 0.
   \]

**证明**：直接取下述定理 23.2 中 \(Z = [m],\; O = \emptyset,\; F_{\mathrm{free}} = \emptyset\) 的退化特例（此时自由支撑恒为空，无需步长 \(T\) 折损，完整保留笔记 21 定理 21.2 的全部 \(\lfloor s_{\max}/10 \rfloor\) 轮预算）：对第 \(k\) 阶局部一致 \(1.7\)-闭集保护态 \(w = (x^{(J, \sigma)}, \mathbf{0}_m)\) 及任意分裂 \((\pi_x, \pi_z, \pi_0)\)，若外部奇系数集 \(U = \{v \notin J : \pi_{x,v} \equiv 1 \pmod 2\}\) 基数为偶，则 \(\pi^\top w = \pi_x^\top x^{(J,\sigma)} \in \mathbb{Z}\) 已不在开带 \((\pi_0, \pi_0 + 1)\) 内；若 \(|U|\) 为奇，选取预序极小奇强连通分量代表元 \(i^*\) 作单步闭包 \(J' = \operatorname{cl}_{1.7}(J \cup \{i^*\})\)，在一致扩张仿射子空间 \(\mathcal{V} \subseteq \{0, 1\}^{J' \setminus J}\) 上取均匀分布：
- 由引理 21.3(2b)（\(|\partial_2 F \setminus J| \ge 2\)），\(\mathcal{V}\) 非空且每个新变量边缘严格为 \(\operatorname{Bernoulli}(1/2)\)，故 \(\mathbb{E}_{\tau \sim \operatorname{Unif}(\mathcal{V})}[(x^{(J', \sigma \cup \tau)}, \mathbf{0}_m)] = (x^{(J, \sigma)}, \mathbf{0}_m)\)；
- 因 \(|U|\) 为奇且 \(|U \cap (J' \setminus J)|\) 为奇，剩余外部奇系数个数 \(|U \setminus J'| = |U| - |U \cap (J' \setminus J)|\) **必为偶数**！从而对**每一个**样本 \(\tau \in \mathcal{V}\)，半整数部分 \(\tfrac{1}{2}\sum_{v \notin J'} \pi_{x, v} \in \mathbb{Z}\) 与整数部分 \(\sum_{v \in J'} \pi_{x, v}(\sigma \cup \tau)_v \in \mathbb{Z}\) 之和**以概率 \(1\) 精确落在整数格 \(\mathbb{Z}\) 上**，100% 落在闭半空间并集 \(\{\pi^\top w' \le \pi_0\} \cup \{\pi^\top w' \ge \pi_0 + 1\}\) 内！线性超图两轮情形同理。\(\square\)

---

## 3. 完全耦合模型 \(Q_{\mathrm{eq}}(x, z)\) 的偏置陪集分裂保护主定理

现在回到第 0 轮同时包含全部 \(8m\) 条精确奇偶凸包面与**全部指数条奇偶矛盾覆盖不等式 \(\mathcal{C}_{\mathrm{odd}}(\Phi)\)** 的完全耦合模型 \(Q_{\mathrm{eq}}^{(0)}(\Phi)\)。

### 定理 23.2（偏置陪集分裂保护定理：无界联合分裂下的 \(\Omega(\sqrt{m})\) 轮壁垒）
设不可满足 3-XOR 实例 \(\Phi = (B_0, b)\) 的底层 3-一致超图满足 \((s_{\max}, 1.9)\)-顶点扩张。固定任意目标误差比例 \(\varepsilon_0 \in (0, \tfrac{1}{4}]\)，当 \(s_{\max} \ge 64 / \varepsilon_0\) 时，令
\[
T := \left\lceil \sqrt{ \frac{2 s_{\max}}{\varepsilon_0} } \right\rceil, \qquad R_{\mathrm{SC}} := \left\lfloor \frac{1}{4} \sqrt{ \frac{\varepsilon_0 s_{\max}}{2} } \right\rfloor \;=\; \Theta\big(\sqrt{s_{\max}}\big), \qquad \alpha_r := \frac{2}{s_{\max}} + \frac{r}{T} \quad (0 \le r \le R_{\mathrm{SC}}).
\]
则在第 \(R_{\mathrm{SC}}\) 轮**全空间联合分裂闭包** \(\operatorname{SC}^{(R_{\mathrm{SC}})}\big(Q_{\mathrm{eq}}^{(0)}(\Phi)\big)\) 中，精确成立：
\[
\boxed{ \Big\{ \frac{1}{2}\mathbf{1}_n \Big\} \times \big[ \alpha_{R_{\mathrm{SC}}},\; 1 - \alpha_{R_{\mathrm{SC}}} \big]^m \;\subseteq\; \operatorname{SC}^{(R_{\mathrm{SC}})}\big(Q_{\mathrm{eq}}^{(0)}(\Phi)\big), \qquad \min_{(x, z) \in \operatorname{SC}^{(R_{\mathrm{SC}})}(Q_{\mathrm{eq}}^{(0)}(\Phi))} \sum_{e=1}^m z_e \;\le\; \alpha_{R_{\mathrm{SC}}} m \;<\; \frac{\varepsilon_0}{4} m \;<\; \varepsilon_0 m. }
\]
特别地，在密度 \(m = \Delta n\)（\(\Delta \ge 10\)）的稀疏随机难例上，即便第 0 轮放入全体 \(\mathcal{C}_{\mathrm{odd}}(\Phi)\) 且每轮同时对一切无界整数分裂 \((\pi_x, \pi_z, \pi_0) \in \mathbb{Z}^{n+m+1}\) 取闭包，认证 \(\sum_{e=1}^m z_e \ge \varepsilon_0 m\) 仍严格需要 **\(r > R_{\mathrm{SC}} = \Omega(\sqrt{m})\) 轮**。

**证明**：
对每个消耗步数 \(0 \le k \le R_{\mathrm{SC}}\)（对应剩余分裂轮数 \(r = R_{\mathrm{SC}} - k\)），定义**第 \(k\) 阶四元组分裂保护态** \((J, \sigma, Z, O)\)：
- \(J \subseteq [n]\) 为由至多 \(k\) 次单点 \(1.7\)-闭包剥离生成的 \(1.7\)-闭集（由定理 21.2 的扩张界知 \(|E(J)| < 5k\)），\(\sigma \in \{0, 1\}^J\) 为 \(J\) 上的**任意**布尔赋值（无需满足零噪一致性，在 \(e = (a,b,c) \in E(J)\) 上直接诱导出布尔残差位 \(\zeta_e(\sigma) := \sigma_a \oplus \sigma_b \oplus \sigma_c \oplus b_e \in \{0, 1\}\)）；
- \(Z, O \subseteq [m] \setminus E(J)\) 为互不相交的“强制置 \(0\) 集”与“强制置 \(1\) 集”，其中 \(|Z| \le k(T - 1)\)（\(O\) 的大小无需上界！）；
- 记自由坐标集 \(F_{\mathrm{free}} := [m] \setminus (E(J) \cup Z \cup O)\)，定义对应的乘积纤维盒为：
  \[
  \mathcal{M}_r(J, \sigma, Z, O) \;:=\; \big\{ x^{(J, \sigma)} \big\} \times \prod_{e \in E(J)} \big\{\zeta_e(\sigma)\big\} \times \{0\}^Z \times \{1\}^O \times \big[\alpha_r,\; 1 - \alpha_r\big]^{F_{\mathrm{free}}}.
  \]
注意对一切 \(0 \le r \le R_{\mathrm{SC}}\)，有 \(\alpha_r \le \tfrac{2}{s_{\max}} + \tfrac{R_{\mathrm{SC}}}{T} \le \tfrac{\varepsilon_0}{32} + \tfrac{\varepsilon_0}{8} < \tfrac{\varepsilon_0}{4} \le \tfrac{1}{16}\)，故区间 \([\alpha_r, 1 - \alpha_r]\) 非空且正规。我们将对 \(r = R_{\mathrm{SC}} - k\) 从 \(0\) 到 \(R_{\mathrm{SC}}\) 归纳证明 \(\mathcal{M}_r(J, \sigma, Z, O) \subseteq \operatorname{SC}^{(r)}(Q_{\mathrm{eq}}^{(0)}(\Phi))\)；取 \(k = 0\)（\(J = Z = O = \emptyset\)）即得主结论。

1. **奠基（\(r = 0,\; k = R_{\mathrm{SC}}\)）**：任取 \((x, z) \in \mathcal{M}_0(J, \sigma, Z, O)\)。
   - 对 \(e \in E(J)\)，\((x_a, x_b, x_c, z_e) = (\sigma_a, \sigma_b, \sigma_c, \zeta_e(\sigma)) \in \operatorname{Parity}_4(b_e)\)；对 \(e \notin E(J)\)，因 \(J\) 为 \(1.7\)-闭集，\(|e \setminus J| \ge 2\)，由二半自由度引理（引理 21.1(2)）知对一切 \(z_e \in [0, 1]\) 均有 \((x_a, x_b, x_c, z_e) \in \operatorname{Parity}_4(b_e)\)。
   - 对任意 \(C \in \mathcal{C}_{\mathrm{odd}}(\Phi)\)，由引理 21.3(1) 知 \(|C| \ge s_{\max} + 1\)。而 \(z_e < \alpha_0\) 仅可能发生在 \(E(J) \cup Z\) 上，其总规模满足
     \[
     |E(J)| + |Z| \;<\; 5 R_{\mathrm{SC}} + R_{\mathrm{SC}}(T - 1) \;=\; R_{\mathrm{SC}}(T + 4) \;\le\; \frac{1}{4}\sqrt{\frac{\varepsilon_0 s_{\max}}{2}}\Big(\sqrt{\frac{2s_{\max}}{\varepsilon_0}} + 5\Big) \;\le\; \frac{s_{\max}}{2}.
     \]
     在其余严格多于 \(s_{\max}/2\) 个坐标（含 \(O\) 与 \(F_{\mathrm{free}}\)）上均有 \(z_e \ge \alpha_0 = 2 / s_{\max}\)，故 \(\sum_{e \in C} z_e > (s_{\max}/2) \cdot (2/s_{\max}) = 1\)。因此 \(\mathcal{M}_0(J, \sigma, Z, O) \subseteq Q_{\mathrm{eq}}^{(0)}(\Phi)\)。

2. **归纳步（从 \(k+1\) 阶推 \(k\) 阶，即 \(r \to r + 1\)，其中 \(0 \le k < R_{\mathrm{SC}}\)）**：
   任取 \(w^* = (x^{(J, \sigma)}, z^*) \in \mathcal{M}_{r+1}(J, \sigma, Z, O)\) 及任意联合整数分裂 \((\pi_x, \pi_z, \pi_0) \in \mathbb{Z}^n \times \mathbb{Z}^m \times \mathbb{Z}\)，不妨设 \(\pi_0 < \pi_x^\top x^{(J, \sigma)} + \pi_z^\top z^* < \pi_0 + 1\)（否则 \(w^*\) 本身已在某一闭支内）。按自由坐标上的 \(\ell_1\) 权重 \(L_{\mathrm{free}} := \sum_{e \in F_{\mathrm{free}}} |\pi_{z, e}|\) 分两种情形：

   - **情形 A（\(L_{\mathrm{free}} \ge T\)）**：保持 \((J, \sigma, Z, O)\) 不变！因对一切 \(e \in F_{\mathrm{free}}\) 有 \(z^*_e \in [\alpha_{r+1}, 1 - \alpha_{r+1}] = [\alpha_r + \tfrac{1}{T},\; 1 - \alpha_r - \tfrac{1}{T}]\)，定义 \(z^{(\mp)}_e := z^*_e \mp \tfrac{1}{T}\operatorname{sgn}(\pi_{z, e})\)（\(e \in F_{\mathrm{free}}\)），其余坐标保持等于 \(z^*\)。则 \(w^{(-)} = (x^{(J,\sigma)}, z^{(-)})\) 与 \(w^{(+)} = (x^{(J,\sigma)}, z^{(+)})\) 均属于 \(\mathcal{M}_r(J, \sigma, Z, O) \subseteq \operatorname{SC}^{(r)}(Q_{\mathrm{eq}}^{(0)}(\Phi))\)，满足 \(\tfrac{1}{2}w^{(-)} + \tfrac{1}{2}w^{(+)} = w^*\)，且分裂值分别偏移 \(\mp L_{\mathrm{free}}/T\)（绝对值 \(\ge 1\)），故 \(\pi^\top w^{(-)} \le \pi_0\) 且 \(\pi^\top w^{(+)} \ge \pi_0 + 1\)！

   - **情形 B（\(L_{\mathrm{free}} \le T - 1\)）**：记自由非零支撑 \(S_z := \{e \in F_{\mathrm{free}} : \pi_{z, e} \ne 0\}\)，则 \(|S_z| \le L_{\mathrm{free}} \le T - 1\)。考察外部奇系数顶点集 \(U := \{v \in [n] \setminus J : \pi_{x, v} \equiv 1 \pmod 2\}\)：
     - 若 \(|U|\) 为偶数：置 \(J' := J,\; S_{i^*} := \emptyset,\; \Delta E := \emptyset\)；
     - 若 \(|U|\) 为奇数：完全照搬定理 21.2 在 \(1.7\)-闭包预序上选取**极小奇强连通分量**代表元 \(i^* \in [n] \setminus J\)，令 \(J' := \operatorname{cl}_{1.7}(J \cup \{i^*\}),\; S_{i^*} := J' \setminus J,\; \Delta E := E(J') \setminus E(J)\)。此时 \(|U \cap S_{i^*}|\) 为奇数，故剩余外部奇系数个数 \(|U \setminus J'| = |U| - |U \cap S_{i^*}|\) **恒为偶数**！且 \(|E(J')| < 5(k+1) \le s_{\max}/2\)。

     现在在随机变量对 \((\eta, \tau)\) 上构造**偏置陪集抽样分布**：
     1. 对每条 \(e \in \Delta E \cap Z\) 确定性置 \(\eta_e := 0\)；对 \(e \in \Delta E \cap O\) 确定性置 \(\eta_e := 1\)；
     2. 对每条 \(e \in (\Delta E \cap F_{\mathrm{free}}) \cup (S_z \setminus \Delta E)\)，**相互独立地**抽取布尔变量 \(\eta_e \sim \operatorname{Bernoulli}(z^*_e)\)（因 \(z^*_e \in (0, 1)\)，精确有 \(\mathbb{E}[\eta_e] = z^*_e\)）；
     3. 给定 \(\eta|_{\Delta E} \in \{0, 1\}^{\Delta E}\)，令 \(\mathcal{V}(\eta|_{\Delta E}) := \big\{ \tau \in \{0, 1\}^{S_{i^*}} : \forall e=(a,b,c)\in\Delta E,\; (\sigma\cup\tau)_a \oplus (\sigma\cup\tau)_b \oplus (\sigma\cup\tau)_c \oplus b_e = \eta_e \big\}\)。由引理 21.3(2b)，\(\Delta E\) 关于 \(S_{i^*}\) 的关联矩阵任何非空行子集模 2 边界大小 \(\ge 2\)，故该矩阵**行满秩**且行空间**不含任何单位坐标向量**！这意味着对**每一个** \(\eta|_{\Delta E}\)，仿射解空间 \(\mathcal{V}(\eta|_{\Delta E})\) 非空（大小恒为 \(2^{|S_{i^*}| - |\Delta E|}\)），且在其均匀分布 \(\tau \sim \operatorname{Unif}(\mathcal{V}(\eta|_{\Delta E}))\) 下，每个新变量 \(u \in S_{i^*}\) 的条件边缘分布精确等于 \(\operatorname{Bernoulli}(1/2)\)！
     4. 定义样本点 \(W(\eta, \tau) := \big(x^{(J', \sigma \cup \tau)},\; z'(\eta)\big)\)，其中 \(z'(\eta)\) 在 \(\Delta E \cup S_z\) 上取 \(\eta_e \in \{0, 1\}\)，在其余一切坐标上保持等于 \(z^*\)。

     逐条核验 \(W(\eta, \tau)\) 的三条决定性性质：
     - **合法落入第 \(k+1\) 阶保护态**：在 \(J'\) 外新增的零位仅来自 \(S_z \setminus \Delta E\) 中 \(\eta_e = 0\) 的坐标，个数 \(\le |S_z| \le T - 1\)，故 \(|Z'| \le |Z| + (T - 1) \le (k+1)(T - 1)\)；新增的 \(1\) 位并入 \(O'\) 不占预算；其余自由坐标满足 \(z^*_e \in [\alpha_{r+1}, 1 - \alpha_{r+1}] \subseteq [\alpha_r, 1 - \alpha_r]\)。故每个样本点 \(W(\eta, \tau)\) 均属于 \(\mathcal{M}_r(J', \sigma \cup \tau, Z', O') \subseteq \operatorname{SC}^{(r)}(Q_{\mathrm{eq}}^{(0)}(\Phi))\)！
     - **期望精确复原 \(w^*\)**：对 \(u \in S_{i^*}\) 有 \(\mathbb{E}[\tau_u] = \tfrac{1}{2} = x^*_u\)；对 \(e \in (\Delta E \cap F_{\mathrm{free}}) \cup (S_z \setminus \Delta E)\) 有 \(\mathbb{E}[\eta_e] = z^*_e\)；其余坐标恒定。故 \(\mathbb{E}[W(\eta, \tau)] \equiv w^*\)！
     - **分裂内积以概率 \(1\) 落在整数格 \(\mathbb{Z}\) 上**：在每一个样本点 \(W(\eta, \tau)\) 上，\(J'\) 内 \(x'_v \in \{0, 1\}\) 为整数，\(J'\) 外奇系数顶点数 \(|U \setminus J'|\) 为偶数故 \(\tfrac{1}{2}\sum_{v \notin J'} \pi_{x, v} \in \mathbb{Z}\) 为整数；而一切满足 \(\pi_{z, e} \ne 0\) 的方程 \(e\) 均属于 \(E(J) \cup Z \cup O \cup S_z\)，其上 \(z'(\eta)_e \in \{0, 1\}\) 全为整数！因此 \(\pi_x^\top x' + \pi_z^\top z' \in \mathbb{Z}\)，**没有任何一个样本点落入开带 \((\pi_0, \pi_0 + 1)\)**，从而 \(w^* \in K(\pi, \pi_0)\)。\(\square\)

### 推论 23.3　有界错误位支撑分裂与坐标析取 $N_0$ 的线性轮数下界
若每轮仅允许错误位支撑不超过固定常数 $K_0\ge1$，即 $\|\pi_z\|_0\le K_0$，而赋值侧允许任意整数系数，则这一类分裂包含全部坐标析取。在定理 23.2 的证明中无需进入情形 A。固定 $T=K_0+1$，$\alpha_r=2/s_{\max}$，对一切
\[
0 \;\le\; r \;\le\; \left\lfloor \frac{s_{\max}}{2(K_0 + 5)} \right\rfloor \;=\; \Omega(m)
\]
均有 \(\big\{\tfrac{1}{2}\mathbf{1}_n\big\} \times [2/s_{\max}, 1 - 2/s_{\max}]^m \subseteq \operatorname{SC}_{\|\pi_z\|_0 \le K_0}^{(r)}\big(Q_{\mathrm{eq}}^{(0)}(\Phi)\big)\)，从而认证任何非常数下界（乃至 \(> 2m/s_{\max} = O(1)\)！）均严格需要 **\(\Omega(m)\) 轮**。

> **原问题的去向。** 对满足所述线性扩张、变量数 $O(m)$ 且整数最优值有固定正比例下界的实例，[134](134_linear_split_rank.md) 已给出任意系数、任意支撑分裂的线性轮数证明。尚待确定的是误差比例趋零时的轮数，以及能否在完整分裂下保留上述更宽的盒子。

---

## 4. 可复现实验核验清单（实验 22）

全部源码位于 [`src/split_closure_bounds.py`](../src/split_closure_bounds.py) 与 [`experiments/exp22_split_closure_bounds.py`](../experiments/exp22_split_closure_bounds.py)，单元测试集成于 [`tests/test_exact_engine.py`](../tests/test_exact_engine.py)：
- **七维 $U_4$。** 对角线首轮阈值为 $2/5$。$3/8$ 被五坐标和的取整割排除，$2/5$ 的任意方向分解见 [134](134_linear_split_rank.md#L96)。
- **十点联合模型。** $1/6$ 可用一个坐标分裂排除。$1/5$ 的首轮存活、$53/254$ 的整数包阈值以及 $1/4,1/3$ 的插值见 [134](134_linear_split_rank.md#L101) 与[核验程序](../experiments/verify_note23.py)。原有界搜索结果只作实验记录。
- **Heawood 6-笼对偶扩张超图偏置陪集分解**：60 组涵盖大范数对称微扰、小范数偶耦合与极小奇 SCC 偏置陪集抽样的联合分裂测试全部通过纯 `Fraction` 概率归一、全坐标期望恒等、100% 避开开带 \((\pi_0, \pi_0+1)\) 及局部奇偶面核验。
