# 笔记 21：扩展耦合模型 \(Q_{\mathrm{eq}}(x, z)\) 的线性 Chvátal–Gomory 轮数壁垒、纤维盒桥接定理与双正则端口谱

> **核心结论速览**：针对同行在 [`pasch_lift/cg_rounds.md`](../experiments/parity_weight/pasch_lift/cg_rounds.md) 第 3 节提出的核心检验目标——**“把布尔赋值 \(x_i\) 与每条方程的 8 顶点精确奇偶凸包 \(\operatorname{Parity}_4(b_e)\) 放回奇偶矛盾覆盖模型后，在 \(L(\Phi)=\Omega(m)\) 的稀疏难例族上，扩展耦合模型 \(Q_{\mathrm{eq}}(\Phi)\) 是否仍需线性轮数 Chvátal–Gomory（CG）取整？”**——本篇给出**完全肯定的严格证明**：
> 1. **第 0 轮投影恒等式与纯局部两轮零坍缩（命题 21.1）**：对一切 3-XOR 实例 \(\Phi\)，\(\operatorname{Proj}_z(Q_{\mathrm{eq}}^{(0)}(\Phi)) \equiv P^{(0)}(\Phi)\)；且若不在第 0 轮显式放入奇偶矛盾证书 \(\mathcal{C}_{\mathrm{odd}}\)、仅保留多项式规模的 \(8m\) 条局部奇偶面 \(Q_{\mathrm{local}}^{(0)}(\Phi)\)，则在**一切**线性 3-一致超图（含全部射影 Steiner 系 \(\operatorname{PG}(k-1,2)\)）上，前 **2 轮完整 CG 闭包**的目标值恒等于 \(0\)（\(\big(\tfrac{1}{2}\mathbf{1}_n, \mathbf{0}_m\big) \in Q_{\mathrm{local}}^{(2)}(\Phi)\)）。
> 2. **纤维盒桥接定理（定理 21.1）**：尽管全局映射 \((x, z) \mapsto (\mathbf{1}_n - x, \mathbf{1}_m - z)\) 使纯覆盖模型的整数可行点 \(z = \mathbf{1}_m\) 在 \(Q_{\mathrm{eq}}\) 中失效，我们通过**整数误差纤维函子引理**证明：只要全半向量 \(\tfrac{1}{2}\mathbf{1}_n\) 在所有零位不超过 \(L(\Phi)-1\) 的平移无噪多面体 \(P_{\mathrm{zero}}^{(R)}(B_0, b \oplus \zeta)\) 中存活 \(R\) 轮，**完整纤维盒** \(\big\{\tfrac{1}{2}\mathbf{1}_n\big\} \times \big[\tfrac{r+1}{L(\Phi)}, 1\big]^m\) 就精确保持在耦合闭包 \(Q_{\mathrm{eq}}^{(r)}(\Phi)\) 内（\(0 \le r \le \min(R, L(\Phi)-1)\)），从而 \(\min_{Q_{\mathrm{eq}}^{(r)}(\Phi)} \sum_{e=1}^m z_e \le \tfrac{r+1}{L(\Phi)} m\)。
> 3. **稀疏扩张图 \(\Omega(m)\) 轮耦合 CG 壁垒（定理 21.2）**：给出不依赖外部黑盒的自包含证明（同时与 Buresh-Oppenheim 等人 2006 定理 4.3 对齐）：在满足 \((s_{\max}, 1.9)\)-顶点扩张的 3-一致超图上，\(1.7\)-闭集族关于交运算严格封闭，外部非空小集恒满足 \(|\partial_2 F \setminus J| \ge 2\)，且预序 DAG 的**极小奇强连通分量（Minimal Odd SCC）**保证对**任意**右端 \(\tilde{b} \in \{0, 1\}^m\)（无论可满足与否）单步闭包即可吸收半整数缺口。故在 \(m = \Delta n\) 的稀疏难例上，即便第 0 轮同时放入全部 \(8m\) 条精确奇偶凸包面与全部指数条奇偶矛盾覆盖约束 \(\mathcal{C}_{\mathrm{odd}}(\Phi)\)，要认证任何固定正比例下界 \(\varepsilon_0 m\) 仍**严格需要 \(r = \Omega(m)\) 轮 Chvátal–Gomory 切割**。
> 4. **局部度反编译审计与 \((3,3)\)-双正则穿孔端口谱（命题 21.3）**：正面回应同行 [`check_notes_19_20.py`](../experiments/parity_weight/check_notes_19_20.py) 中利用顶点度差异（内点度 \(2\) vs 连接点度 \(\ge 3\)）恢复源图的审计结果，证明全图严格 \(3\)-正则 3-一致端口装置的**端口数模 \(3\) 守恒律** \(p \equiv 0 \pmod 3\)，并精确给出穿孔辛广义四边形 \(W(2)\setminus\{e^*\}\) 的纯奇偶三端口恒等式与 \(\operatorname{Pappus}\) \(\mathbb{Z}_5\) 提升的奇偶破缺谱。

---

## 1. 背景与核心障碍：为何纯覆盖盒子证明不能直接搬到耦合模型 \(Q_{\mathrm{eq}}(\Phi)\)？

给定 \(n\) 个布尔变量、\(m\) 条三元异或方程 \(x_i \oplus x_j \oplus x_k = b_e\)（\(e = (i, j, k) \in [m]\)）组成的不可满足系统 \(\Phi = (B_0, b)\)，记全体违反奇偶校验子集为
\[
\mathcal{C}_{\mathrm{odd}}(\Phi) := \Big\{ C \subseteq [m] \;:\; \bigoplus_{e \in C} B_{0, e} = \mathbf{0}_n,\; \bigoplus_{e \in C} b_e = 1 \Big\}, \qquad L(\Phi) := \min_{C \in \mathcal{C}_{\mathrm{odd}}(\Phi)} |C|.
\]

在同行最新建立的两组漂亮结果中（[`pasch_lift/README.md`](../experiments/parity_weight/pasch_lift/README.md) 与 [`pasch_lift/cg_rounds.md`](../experiments/parity_weight/pasch_lift/cg_rounds.md)）：
- **连通商提升族上的单轮闭合**：在射影 Steiner 系 \(\operatorname{PG}(3+t, 2)\) 上对 15 点基例（\(\operatorname{PaschLP} = 35/4,\, u^* = 9\)）反复做核为 \(\{0, h\}\) 的商空间提升，保持真阶-2 Kikuchi 最大特征值 \(\lambda_{\max}(K_{\mathrm{CS}}) = N - 3\) 与可满足实例完全相等，同时 \(\operatorname{PaschLP} = 35 \cdot 4^{t-1}\) 与 \(u^* = 9 \cdot 4^t\) 精确四倍放大；进而在 \(16^t\) 个线性截面上做 **1 轮 CG 取整**即可在整个无限族上把 `35 -> 36`、`140 -> 144`、`560 -> 576` 的整数间隙彻底抹平。
- **纯错误覆盖模型 \(P^{(0)}(\Phi)\) 的线性轮数下界**：在仅含错误变量 \(z \in [0,1]^m\) 的覆盖多面体
  \[
  P^{(0)}(\Phi) := \Big\{ z \in [0, 1]^m \;:\; \sum_{e \in C} z_e \ge 1,\;\forall C \in \mathcal{C}_{\mathrm{odd}}(\Phi) \Big\}
  \]
  上，同行证明了对 \(0 \le r \le L(\Phi)-1\) 有 \([(r+1)/L(\Phi), 1]^m \subseteq P^{(r)}(\Phi)\)。其归纳关键在于：当整数割方向 \(c_z \in \mathbb{Z}^m\) 的正系数之和 \(s = \sum_{c_{z,e}>0} c_{z,e} < L(\Phi)\) 时，令正支撑取 \(0\)、**其余全部 \(m - |\operatorname{supp}(c_{z,+})|\) 个坐标取 \(1\)**，所得 \(0/1\) 向量 \(\zeta \in \{0,1\}^m\) 是 \(P^{(0)}\) 的**真整数点**，故无条件留在一切 \(P^{(r)}\) 中。

现在考察同行第 3 节定义的**扩展耦合 \((x, z)\) 模型**：对每条方程 \(e = (i, j, k)\)，记 4 元奇偶凸包为
\[
\operatorname{Parity}_4(b_e) := \operatorname{conv}\big\{ (u_1, u_2, u_3, u_4) \in \{0, 1\}^4 : u_1 \oplus u_2 \oplus u_3 \oplus u_4 = b_e \big\},
\]
其由 \(0 \le u_q \le 1\) 与排除 8 个反奇偶角点的 8 条面不等式精确刻画；定义第 0 轮耦合多面体为
\[
Q_{\mathrm{eq}}^{(0)}(\Phi) := \Big\{ (x, z) \in [0, 1]^{n+m} \;:\; (x_i, x_j, x_k, z_e) \in \operatorname{Parity}_4(b_e)\;\forall e \in [m],\quad \sum_{e \in C} z_e \ge 1\;\forall C \in \mathcal{C}_{\mathrm{odd}}(\Phi) \Big\},
\]
并记 \(Q_{\mathrm{eq}}^{(r+1)}(\Phi) := \operatorname{CG}\big(Q_{\mathrm{eq}}^{(r)}(\Phi)\big)\) 为其在 \(\mathbb{R}^{n+m}\)（投影前可同时对 \(x\) 与 \(z\) 施加任意整数系数线性不等式！）上的完整第 \(r+1\) 轮 Chvátal–Gomory 闭包。

**纯覆盖证明在此失效的两处本质障碍**：
1. **全局高重错误向量不是真整数解**：由于 \(3 + 1 = 4\) 为偶数，对合 \((x, z) \mapsto (\mathbf{1}_n - x, \mathbf{1}_m - z)\) 保持全部 \(\operatorname{Parity}_4(b_e)\)？不：在三元异或 \(x_i \oplus x_j \oplus x_k \oplus z_e = b_e\) 下，翻转全部 \(x\) 与全部 \(z\) 翻转了 4 个比特，奇偶不变！然而对真布尔赋值 \(x \in \{0,1\}^n\)，使 \(z = \mathbf{1}_m\) 要求 \(B_0 x = b \oplus \mathbf{1}_m\)，在 \(m > n\) 的过定系统上几乎处处**无整数解**（事实上 \(\max_{(x,z) \in Q_{\mathrm{eq}} \cap \{0,1\}^{n+m}} \sum_e z_e = m - u^*(B_0, b \oplus \mathbf{1}_m) < m\)）。因此当 \(s < L(\Phi)\) 时，向量 \(\zeta\)（至多 \(L-1\) 个 \(0\)、其余全为 \(1\)）**无法提升为 \(Q_{\mathrm{eq}}\) 的真整数点**！
2. **赋值与错误位的半整数奇偶耦合**：一般 CG 割具有形式 \(c_x^\top x + c_z^\top z \ge \lceil M_r \rceil\)（\((c_x, c_z) \in \mathbb{Z}^n \times \mathbb{Z}^m\)）。当 \(x = \tfrac{1}{2}\mathbf{1}_n\) 且 \(\sum_{i=1}^n c_{x, i}\) 为**奇数**时，\(c_x^\top(\tfrac{1}{2}\mathbf{1}_n) \in \mathbb{Z} + \tfrac{1}{2}\) 自带 \(\tfrac{1}{2}\) 的分数余量；若同时 \(s = 0\) 或 \(\alpha_{r+1} s < \tfrac{1}{2}\)，单靠固定 \(x = \tfrac{1}{2}\mathbf{1}_n\) 甚至连取整后的 \(\tfrac{1}{2}\) 缺口都无法填平！

下面我们证明：**局部多面体平移函子性 + 半整数无噪 CG 保护**恰好把上述两处障碍严丝合缝地同时消解。

---

## 2. 第 0 轮投影恒等式与纯局部奇偶多面体的两轮零坍缩

先澄清第 0 轮及不带 \(\mathcal{C}_{\mathrm{odd}}\) 时的基准行为。

### 引理 21.1（二半与三半自由度有理分解）
对任意 \(b_e \in \{0, 1\}\) 与任意 \(z_e \in [0, 1]\)：
1. **三半分解**：\(\big(\tfrac{1}{2}, \tfrac{1}{2}, \tfrac{1}{2}, z_e\big) \in \operatorname{Parity}_4(b_e)\)；
2. **二半分解**：对任意固定坐标位置 \(q \in \{1, 2, 3\}\) 及布尔值 \(\sigma \in \{0, 1\}\)，将其余两个变量置为 \(\tfrac{1}{2}\) 所得的四元组（如 \(\big(\sigma, \tfrac{1}{2}, \tfrac{1}{2}, z_e\big)\)）对**一切** \(z_e \in [0, 1]\)（含 \(z_e = 0\) 与 \(z_e = 1\)）恒属于 \(\operatorname{Parity}_4(b_e)\)。

**证明**：对任意 \(\sigma \in \{0, 1\}\) 与任意布尔端点 \(\zeta \in \{0, 1\}\)，在 \(\{0, 1\}^2\) 中满足 \(u_2 \oplus u_3 = b_e \oplus \sigma \oplus \zeta\) 的二元组恰有两个互为按位取反的解 \((0, \tau)\) 与 \((1, 1 - \tau)\)（其中 \(\tau = b_e \oplus \sigma \oplus \zeta\)），二者等权平均即得 \(\big(\sigma, \tfrac{1}{2}, \tfrac{1}{2}, \zeta\big) \in \operatorname{Parity}_4(b_e)\)。再对 \(\zeta = 0\)（权重 \(1 - z_e\)）与 \(\zeta = 1\)（权重 \(z_e\)）作凸组合即证 (2)；再对 \(\sigma \in \{0, 1\}\) 等权平均即证 (1)。\(\square\)

### 命题 21.1（第 0 轮投影恒等式与纯局部奇偶多面体两轮零界）
1. 对**任意** 3-XOR 实例 \(\Phi = (B_0, b)\)，\(Q_{\mathrm{eq}}^{(0)}(\Phi)\) 向 \(z\)-空间的投影与纯覆盖多面体恒等：
   \[
   \operatorname{Proj}_z\big( Q_{\mathrm{eq}}^{(0)}(\Phi) \big) \;\equiv\; P^{(0)}(\Phi).
   \]
2. 记**纯局部奇偶多面体** \(Q_{\mathrm{local}}^{(0)}(\Phi) := \big\{ (x, z) \in [0,1]^{n+m} : (x_i, x_j, x_k, z_e) \in \operatorname{Parity}_4(b_e)\;\forall e \big\}\)（即不在第 0 轮显式加入 \(\mathcal{C}_{\mathrm{odd}}(\Phi)\)）。则在**任意简单线性 3-一致超图**（任意两条方程至多共享 1 个变量，即 Berge 围长 \(\ge 3\)，特别涵盖全部射影 Steiner 系 \(\operatorname{PG}(k-1, 2)\)）及**任意**右端 \(b \in \{0, 1\}^m\) 上，两轮完整 CG 闭包恒满足：
   \[
   \Big(\frac{1}{2}\mathbf{1}_n,\; \mathbf{0}_m\Big) \;\in\; Q_{\mathrm{local}}^{(2)}(\Phi), \qquad \min_{(x, z) \in Q_{\mathrm{local}}^{(2)}(\Phi)} \sum_{e=1}^m z_e \;=\; 0.
   \]

**证明**：
(1) 由定义 \(\operatorname{Proj}_z(Q_{\mathrm{eq}}^{(0)}(\Phi)) \subseteq P^{(0)}(\Phi)\)；反之对任意 \(z \in P^{(0)}(\Phi)\)，由引理 21.1(1) 知 \(\big(\tfrac{1}{2}\mathbf{1}_n, z\big) \in Q_{\mathrm{eq}}^{(0)}(\Phi)\)，故反向包含成立。

(2) 固定 \(z = \mathbf{0}_m\)。对任意单点赋值 \(J_1 = \{i_1\}, \sigma_1 \in \{0, 1\}\)，每条三元方程至多含 \(i_1\) 一个确定点、其余至少两点为 \(\tfrac{1}{2}\)，由引理 21.1(2) 知 \(\big(x^{(J_1, \sigma_1)}, \mathbf{0}_m\big) \in Q_{\mathrm{local}}^{(0)}(\Phi)\)。进而因超图线性，经过 \(i_1\) 的所有方程在 \([n] \setminus \{i_1\}\) 上诱导**两两顶点不交的配对集** \(G_2\)。对任意整数方向 \((c_x, c_z) \in \mathbb{Z}^{n+m}\)，评估在 \(z = \mathbf{0}_m\) 上仅依赖 \(c_x\)：
- 从第 0 轮到第 1 轮：对任意单点 \((J_1 = \{i_1\}, \sigma_1)\) 与任意子方向 \(c'_x \in \mathbb{Z}^n\)，若 \(c'_x{}^\top x^{(J_1, \sigma_1)} \notin \mathbb{Z}\)，则外部奇系数集合 \(U = \{u \ne i_1 : c'_{x, u} \equiv 1 \pmod 2\}\) 基数为**奇数**。若 \(G_2\) 中存在某配对 \(\{u_1, u_2\}\)（对应方程 \(\{i_1, u_1, u_2\}\)）恰含 \(U\) 中 1 个顶点，则在满足 \(\sigma_2(u_1) \oplus \sigma_2(u_2) = b_e \oplus \sigma_1(i_1)\) 的两种扩张中，\(c'_{x, u_1}\sigma_2(u_1) + c'_{x, u_2}\sigma_2(u_2)\) 为整数且均值等于非整数 \(\tfrac{1}{2}(c'_{x, u_1} + c'_{x, u_2})\)，必有一支 \(\le \text{均值} - \tfrac{1}{2}\)；由于超图线性，其余任意方程与 \(J_2 = \{i_1, u_1, u_2\}\) 至多交于 1 点，故 \(\big(x^{(J_2, \sigma_2)}, \mathbf{0}_m\big) \in Q_{\mathrm{local}}^{(0)}(\Phi)\)。若 \(G_2\) 每条配对边均含 \(0\) 或 \(2\) 个 \(U\) 中顶点，因 \(|U|\) 为奇，必存在不在任何过 \(i_1\) 方程中的 \(u_{\mathrm{free}} \in U\)，取 \(J_2 = \{i_1, u_{\mathrm{free}}\}\)（无全含方程，其余方程至多交于 1 点）并反转 \(c'_{x, u_{\mathrm{free}}}\) 符号同样下降 \(\ge \tfrac{1}{2}\)。故一切 \(\big(x^{(J_1, \sigma_1)}, \mathbf{0}_m\big)\)（以及 \(\big(\tfrac{1}{2}\mathbf{1}_n, \mathbf{0}_m\big)\)）均属于 \(Q_{\mathrm{local}}^{(1)}(\Phi)\)。
- 从第 1 轮到第 2 轮：对 \(\big(\tfrac{1}{2}\mathbf{1}_n, \mathbf{0}_m\big)\) 与任意 \((c_x, c_z)\)，若 \(\sum_i c_{x,i}\) 为偶则目标值已是整数；若为奇，任取 \(c_{x, i_1}\) 为奇的 \(i_1\) 并选 \(\sigma_1(i_1) \in \{0,1\}\) 逆 \(c_{x, i_1}\) 符号，即由第 1 轮中的 \(\big(x^{(\{i_1\}, \sigma_1)}, \mathbf{0}_m\big) \in Q_{\mathrm{local}}^{(1)}(\Phi)\) 给出 \(\le \lfloor \tfrac{1}{2}\sum_i c_{x,i} \rfloor\)。故 \(\big(\tfrac{1}{2}\mathbf{1}_n, \mathbf{0}_m\big) \in Q_{\mathrm{local}}^{(2)}(\Phi)\)。\(\square\)

> **结构启示**：在射影 Steiner 系 \(\operatorname{PG}(3+t, 2)\) 上，纯局部奇偶多面体 \(Q_{\mathrm{local}}\) 经过两轮 CG 后目标值仍恒为 \(0\)（因为长度为 4 的 Pasch 矛盾涉及 6 个变量，至少需要 \(\ge 3\) 轮消元才能从局部三元面生成）；一旦把长度为 4 的 Pasch 约束放入第 0 轮，仅需 1 轮截面 CG 即可精确到达 \(u^* = 9 \cdot 4^t\)。那么当最短矛盾长度变成 \(L(\Phi) = \Omega(m)\) 时，把全部 \(\mathcal{C}_{\mathrm{odd}}(\Phi)\) 和全部 \((x, z)\) 奇偶面**同时**放进第 0 轮能否在次线性轮数内突围？下面的定理 21.1 与 21.2 证明：**不能**。

---

## 3. 纤维盒桥接定理（Fiber-Box Bridge Theorem）

对任意右端向量 \(\tilde{b} \in \{0, 1\}^m\)，记对应的**无噪三元奇偶多面体**为
\[
P_{\mathrm{zero}}^{(0)}(B_0, \tilde{b}) := \Big\{ x \in [0, 1]^n \;:\; (x_i, x_j, x_k) \in \operatorname{Parity}_3(\tilde{b}_e),\;\forall e = (i, j, k) \in [m] \Big\},
\]
并记 \(P_{\mathrm{zero}}^{(t+1)}(B_0, \tilde{b}) := \operatorname{CG}\big(P_{\mathrm{zero}}^{(t)}(B_0, \tilde{b})\big)\)（\(\mathbb{R}^n\) 中的第 \(t+1\) 轮完整 CG 闭包）。

### 引理 21.2（整数误差纤维函子性）
设 \(\zeta \in \{0, 1\}^m\) 为任意满足**零位个数不超过 \(L(\Phi) - 1\)**（即 \(|\{e \in [m] : \zeta_e = 0\}| \le L(\Phi) - 1\)）的布尔误差向量，定义仿射嵌入 \(\Psi_\zeta : [0, 1]^n \to [0, 1]^{n+m}\)，\(\Psi_\zeta(x) := (x, \zeta)\)。则对**一切整数轮次 \(t \ge 0\)**，精确成立：
\[
\Psi_\zeta\Big( P_{\mathrm{zero}}^{(t)}\big(B_0,\; b \oplus \zeta\big) \Big) \;\subseteq\; Q_{\mathrm{eq}}^{(t)}(\Phi).
\]

**证明**：对 \(t \ge 0\) 施归纳法。
- **奠基（\(t = 0\)）**：任取 \(x \in P_{\mathrm{zero}}^{(0)}(B_0, b \oplus \zeta)\)。对每条方程 \(e = (i, j, k)\)，因 \(\zeta_e \in \{0, 1\}\) 为布尔常数，映射 \((u_1, u_2, u_3) \mapsto (u_1, u_2, u_3, \zeta_e)\) 将 \(\{u \in \{0,1\}^3 : u_1 \oplus u_2 \oplus u_3 = b_e \oplus \zeta_e\}\) 双射映入 \(\operatorname{Parity}_4(b_e)\) 的布尔顶点子集，故凸组合保持 \((x_i, x_j, x_k, \zeta_e) \in \operatorname{Parity}_4(b_e)\)。同时，对任意 \(C \in \mathcal{C}_{\mathrm{odd}}(\Phi)\)，因 \(|C| \ge L(\Phi) > |\{e : \zeta_e = 0\}|\)，\(C\) 中至少有一条方程满足 \(\zeta_e = 1\)，故 \(\sum_{e \in C} \zeta_e \ge 1\)。因此 \((x, \zeta) \in Q_{\mathrm{eq}}^{(0)}(\Phi)\)。
- **归纳步（\(t \to t + 1\)）**：假设命题对 \(t\) 成立。任取 \(x \in P_{\mathrm{zero}}^{(t+1)}(B_0, b \oplus \zeta)\) 及任意整数方向 \((c_x, c_z) \in \mathbb{Z}^n \times \mathbb{Z}^m\)。记
  \[
  \beta := \min_{(x', z') \in Q_{\mathrm{eq}}^{(t)}(\Phi)} \big( c_x^\top x' + c_z^\top z' \big).
  \]
  *(若 \(P_{\mathrm{zero}}^{(t)}(B_0, b \oplus \zeta) = \emptyset\) 则 \(P_{\mathrm{zero}}^{(t+1)} = \emptyset\)，包含关系平凡成立；以下设其非空，从而 \(Q_{\mathrm{eq}}^{(t)}(\Phi)\) 亦非空。)*
  由归纳假设，对一切 \(x' \in P_{\mathrm{zero}}^{(t)}(B_0, b \oplus \zeta)\) 均有 \((x', \zeta) \in Q_{\mathrm{eq}}^{(t)}(\Phi)\)，故
  \[
  c_x^\top x' + c_z^\top \zeta \ge \beta \quad \Longleftrightarrow \quad c_x^\top x' \ge \beta - c_z^\top \zeta, \qquad \forall x' \in P_{\mathrm{zero}}^{(t)}(B_0, b \oplus \zeta).
  \]
  由 \(P_{\mathrm{zero}}^{(t+1)}(B_0, b \oplus \zeta) = \operatorname{CG}\big(P_{\mathrm{zero}}^{(t)}(B_0, b \oplus \zeta)\big)\) 的定义，对 \(c_x \in \mathbb{Z}^n\) 取整得：
  \[
  c_x^\top x \;\ge\; \big\lceil \beta - c_z^\top \zeta \big\rceil.
  \]
  关键注意到 \(c_z \in \mathbb{Z}^m\) 且 \(\zeta \in \{0, 1\}^m \subseteq \mathbb{Z}^m\)，故内积 **\(c_z^\top \zeta \in \mathbb{Z}\) 是精确整数**！利用 \(\lceil \beta - k \rceil = \lceil \beta \rceil - k\)（\(k \in \mathbb{Z}\)），移项即得
  \[
  c_x^\top x + c_z^\top \zeta \;\ge\; \lceil \beta \rceil.
  \]
  由 \((c_x, c_z)\) 的任意性知 \((x, \zeta) \in Q_{\mathrm{eq}}^{(t+1)}(\Phi)\)。\(\square\)

### 定理 21.1（耦合 \((x, z)\) 模型的纤维盒桥接定理）
设 \(\Phi = (B_0, b)\) 为不可满足 3-XOR 实例，最短违反奇偶证书长度为 \(L = L(\Phi) \ge 1\)。若整数 \(R \ge 0\) 满足：对**一切**零位个数不超过 \(L - 1\) 的布尔向量 \(\zeta \in \{0, 1\}^m\)（即 \(|\{e \in [m] : \zeta_e = 0\}| \le L - 1\)），全半向量均在平移无噪多面体中存活 \(R\) 轮：
\[
\frac{1}{2}\mathbf{1}_n \;\in\; P_{\mathrm{zero}}^{(R)}\big(B_0,\; b \oplus \zeta\big), \tag{\(\star\)}
\]
则对**一切整数 \(0 \le r \le \min(R,\; L - 1)\)**，完整纤维盒包含关系精确成立：
\[
\boxed{ \Big\{ \frac{1}{2}\mathbf{1}_n \Big\} \times \Big[ \frac{r + 1}{L},\; 1 \Big]^m \;\subseteq\; Q_{\mathrm{eq}}^{(r)}(\Phi), \qquad \min_{(x, z) \in Q_{\mathrm{eq}}^{(r)}(\Phi)} \sum_{e=1}^m z_e \;\le\; \frac{r + 1}{L} m. }
\]

**证明**：对 \(0 \le r \le \min(R, L - 1)\) 施归纳法。
- **当 \(r = 0\) 时**：对任意 \(z \in [1/L, 1]^m\)，由引理 21.1(1) 知 \(\big(\tfrac{1}{2}\mathbf{1}_n, z\big)\) 满足全部 \(m\) 个 8 顶点奇偶凸包约束；对任意 \(C \in \mathcal{C}_{\mathrm{odd}}(\Phi)\)，因 \(|C| \ge L\)，有 \(\sum_{e \in C} z_e \ge |C|/L \ge 1\)。故 \(\big\{\tfrac{1}{2}\mathbf{1}_n\big\} \times [1/L, 1]^m \subseteq Q_{\mathrm{eq}}^{(0)}(\Phi)\)。
- **归纳步（\(r \to r + 1\)，其中 \(0 \le r \le \min(R, L - 1) - 1\)）**：此时 \(r + 1 \le R\) 且 \(\alpha_{r+1} := (r+2)/L \le 1\)。设 \(\alpha_r := (r+1)/L\)，并假设 \(\big\{\tfrac{1}{2}\mathbf{1}_n\big\} \times [\alpha_r, 1]^m \subseteq Q_{\mathrm{eq}}^{(r)}(\Phi)\)。
  固定**任意**整数方向 \((c_x, c_z) \in \mathbb{Z}^n \times \mathbb{Z}^m\)，记
  \[
  M_r := \min_{(x', z') \in Q_{\mathrm{eq}}^{(r)}(\Phi)} \big(c_x^\top x' + c_z^\top z'\big), \qquad s := \sum_{e : c_{z,e} > 0} c_{z, e} \in \mathbb{Z}_{\ge 0}, \qquad a_- := \sum_{e : c_{z,e} < 0} c_{z, e} \in \mathbb{Z}_{\le 0}.
  \]
  在新纤维盒 \(\big\{\tfrac{1}{2}\mathbf{1}_n\big\} \times [\alpha_{r+1}, 1]^m\) 上，任意点 \(\big(\tfrac{1}{2}\mathbf{1}_n, z\big)\) 均满足：
  \[
  c_x^\top\Big(\frac{1}{2}\mathbf{1}_n\Big) + c_z^\top z \;\ge\; \frac{1}{2}\sum_{i=1}^n c_{x, i} + a_- + \alpha_{r+1} s \;=:\; \mu_{\mathrm{new}}.
  \]
  只需证明 \(\mu_{\mathrm{new}} \ge \lceil M_r \rceil\)。分两种情形：
  1. **若 \(s \ge L\)**：在旧纤维盒中取 \(z'_e = \alpha_r\)（当 \(c_{z, e} > 0\)）及 \(z'_e = 1\)（当 \(c_{z, e} \le 0\)）。由归纳假设 \(\big(\tfrac{1}{2}\mathbf{1}_n, z'\big) \in Q_{\mathrm{eq}}^{(r)}(\Phi)\)，故
     \[
     M_r \;\le\; \frac{1}{2}\sum_{i=1}^n c_{x, i} + a_- + \alpha_r s \;=\; \mu_{\mathrm{new}} - \frac{s}{L} \;\le\; \mu_{\mathrm{new}} - 1,
     \]
     两端取上整即得 \(\lceil M_r \rceil \le \lceil \mu_{\mathrm{new}} - 1 \rceil = \lceil \mu_{\mathrm{new}} \rceil - 1 \le \mu_{\mathrm{new}}\)。
  2. **若 \(0 \le s \le L - 1\)**：定义布尔向量 \(\zeta \in \{0, 1\}^m\) 为
     \[
     \zeta_e := \begin{cases} 0, & \text{若 } c_{z, e} > 0, \\ 1, & \text{若 } c_{z, e} \le 0. \end{cases}
     \]
     因 \(c_{z, e} > 0 \implies c_{z, e} \ge 1\)，故 \(\zeta\) 的零位个数满足 \(|\{e : \zeta_e = 0\}| \le s \le L - 1\)；同时注意当 \(c_{z, e} = 0\) 时 \(c_{z, e}\zeta_e = 0\)，故精确有 \(c_z^\top \zeta = \sum_{c_{z,e} < 0} c_{z, e} = a_- \in \mathbb{Z}\)。
     由于 \(r + 1 \le R\)，条件 (\(\star\)) 给出 \(\tfrac{1}{2}\mathbf{1}_n \in P_{\mathrm{zero}}^{(r+1)}(B_0, b \oplus \zeta) = \operatorname{CG}\big(P_{\mathrm{zero}}^{(r)}(B_0, b \oplus \zeta)\big)\)。将整数方向 \(c_x \in \mathbb{Z}^n\) 对应的 CG 不等式在 \(x = \tfrac{1}{2}\mathbf{1}_n\) 处展开：
     \[
     \frac{1}{2}\sum_{i=1}^n c_{x, i} \;\ge\; \left\lceil \min_{x' \in P_{\mathrm{zero}}^{(r)}(B_0, b \oplus \zeta)} c_x^\top x' \right\rceil.
     \]
     两边同时加上**整数** \(a_- = c_z^\top \zeta \in \mathbb{Z}\)，并应用引理 21.2（\(\Psi_\zeta(P_{\mathrm{zero}}^{(r)}(B_0, b \oplus \zeta)) \subseteq Q_{\mathrm{eq}}^{(r)}(\Phi)\)）以及 \(\alpha_{r+1} s \ge 0\)，立得：
     \[
     \mu_{\mathrm{new}} \;=\; \frac{1}{2}\sum_{i=1}^n c_{x, i} + a_- + \alpha_{r+1} s \;\ge\; \left\lceil \min_{x' \in P_{\mathrm{zero}}^{(r)}(B_0, b \oplus \zeta)} \big(c_x^\top x' + c_z^\top \zeta\big) \right\rceil \;\ge\; \lceil M_r \rceil.
     \]
  两种情形合起来证明了 \(\big\{\tfrac{1}{2}\mathbf{1}_n\big\} \times [\alpha_{r+1}, 1]^m \subseteq Q_{\mathrm{eq}}^{(r+1)}(\Phi)\)。\(\square\)

> **立得的两个无条件小轮数推论**：
> - 对**任意**简单 3-一致超图（无需扩张条件），单点固定立得条件 (\(\star\)) 对 \(R = 1\) 恒成立；故只要 \(L(\Phi) \ge 2\)，就有 \(\big\{\tfrac{1}{2}\mathbf{1}_n\big\} \times [2/L(\Phi), 1]^m \subseteq Q_{\mathrm{eq}}^{(1)}(\Phi)\)。
> - 对**任意简单线性 3-一致超图**（Berge 围长 \(\ge 3\)），命题 21.1(2) 的证明完全不依赖右端，故条件 (\(\star\)) 对 \(R = 2\) 恒成立；只要 \(L(\Phi) \ge 3\)，就有 \(\big\{\tfrac{1}{2}\mathbf{1}_n\big\} \times [3/L(\Phi), 1]^m \subseteq Q_{\mathrm{eq}}^{(2)}(\Phi)\)。

---

## 4. 自包含 \(1.7\)-闭包扩张证明与稀疏难例的 \(\Omega(m)\) 轮壁垒

注意定理 21.1 中的条件 (\(\star\)) 要求对**一切**零位 \(\le L - 1\) 的平移右端 \(b \oplus \zeta\)（其中某些 \(b \oplus \zeta\) 甚至可能是可满足右端！）统一证明 \(\tfrac{1}{2}\mathbf{1}_n \in P_{\mathrm{zero}}^{(R)}(B_0, b \oplus \zeta)\)。虽然无噪扩张 3-XOR 的线性 CG 秩下界在证明复杂性文献中已有经典先例（Buresh-Oppenheim, Galesi, Hoory, Magen, Pitassi, *Computational Complexity* 15(2):113–146, 2006, Theorem 4.3），为确保对**任意右端（含可满足右端）**及精确显式常数的 100% 严密自足性，我们在此给出完整的组合证明。

### 定义 21.1（\((s_{\max}, 1.9)\)-顶点扩张与 \(1.7\)-闭集）
设 \(H = ([n], [m])\) 为 3-一致超图，\(s_{\max} \ge 2\)。
1. 称 \(H\) 满足 **\((s_{\max}, 1.9)\)-顶点扩张**，若对一切满足 \(1 \le |F| \le s_{\max}\) 的超边子集 \(F \subseteq [m]\)，其支撑顶点数满足 \(|V(F)| \ge 1.9 |F|\)。
2. 记 \(E(J) := \{e \in [m] : e \subseteq J\}\)。称顶点子集 \(J \subseteq [n]\) 为 **\((s_{\max}/2, 1.7)\)-闭集**（简称 \(1.7\)-闭集），若对一切满足 \(1 \le |F| \le \lfloor s_{\max}/2 \rfloor\) 的外部超边子集 \(F \subseteq [m] \setminus E(J)\)，均有
   \[
   |V(F) \setminus J| \;\ge\; 1.7 |F|.
   \]

### 引理 21.3（\(1.7\)-闭集的三大结构不变量）
1. **对偶距离线性下界**：若 \(H\) 满足 \((s_{\max}, 1.9)\)-顶点扩张，则对偶码最小距离 \(d^\perp(B_0) \ge s_{\max} + 1\)，从而对任何不可满足右端均有 \(L(\Phi) \ge d^\perp(B_0) \ge s_{\max} + 1\)。
2. **余度 \(\ge 2\) 与均匀边缘性**：若 \(J\) 为 \(1.7\)-闭集，则（a）每条外部超边 \(e \notin E(J)\) 满足 \(|e \setminus J| \in \{2, 3\}\)；（b）对一切满足 \(1 \le |F| \le \lfloor s_{\max}/2 \rfloor\) 的非空 \(F \subseteq [m] \setminus E(J)\)，模 2 奇度边界在 \(J\) 外的点数满足
   \[
   |\partial_2 F \setminus J| \;\ge\; 2.
   \]
3. **交封闭性**：若 \(K_1, K_2 \subseteq [n]\) 均为 \(1.7\)-闭集，则其交集 \(K_1 \cap K_2\) 亦为 \(1.7\)-闭集。从而任意顶点集 \(A\)（只要不超过扩张预算）存在**唯一极小** \(1.7\)-闭超集 \(\operatorname{cl}_{1.7}(A)\)。

**证明**：
(1) 任何非零偶子超图 \(C \in \ker(B_0^\top) \setminus \{0\}\) 中每个顶点度数 \(\ge 2\)，故 \(2|V(C)| \le 3|C| \implies |V(C)| \le 1.5 |C| < 1.9 |C|\)，因此必有 \(|C| \ge s_{\max} + 1\)。

(2) 取 \(|F| = 1\) 得 \(|e \setminus J| \ge \lceil 1.7 \rceil = 2\)。对一般 \(k = |F| \in [1, \lfloor s_{\max}/2 \rfloor]\)，因 \(F\) 中所有非奇度外部顶点至少出现 2 次，有 \(3k \ge |\partial_2 F \setminus J| + 2(|V(F) \setminus J| - |\partial_2 F \setminus J|)\)，故
\[
|\partial_2 F \setminus J| \;\ge\; 2 |V(F) \setminus J| - 3k \;\ge\; 2 \lceil 1.7 k \rceil - 3k.
\]
逐项核验整数值：\(k=1\) 时 \(2(2)-3=1\)？注意 \(k=1\) 时单条超边无重顶点，全部外部顶点度皆为 1，故 \(|\partial_2(\{e\}) \setminus J| = |e \setminus J| \ge 2\)；\(k=2\) 时 \(2\lceil 3.4\rceil - 6 = 8 - 6 = 2\)；\(k=3\) 时 \(2\lceil 5.1\rceil - 9 = 12 - 9 = 3 \ge 2\)；\(k=4\) 时 \(2\lceil 6.8\rceil - 12 = 14 - 12 = 2\)；\(k \ge 5\) 时 \(2(1.7k) - 3k = 0.4k \ge 2\)。故恒有 \(|\partial_2 F \setminus J| \ge 2\)！

(3) 任取满足 \(1 \le |F| \le \lfloor s_{\max}/2 \rfloor\) 的 \(F \subseteq [m] \setminus E(K_1 \cap K_2)\)。注意 \(E(K_1 \cap K_2) = E(K_1) \cap E(K_2)\)，将 \(F\) 不交分解为 \(F_1 := F \setminus E(K_1)\) 与 \(F_2 := F \cap E(K_1) \subseteq F \setminus E(K_2)\)。由于 \(F_2 \subseteq E(K_1)\)，必有 \(V(F_2) \subseteq K_1\)，从而
\[
\big(V(F_2) \setminus K_2\big) \subseteq K_1 \setminus K_2, \qquad \big(V(F_1) \setminus K_1\big) \cap K_1 = \emptyset.
\]
两集合**完全不交**且均包含于 \(V(F) \setminus (K_1 \cap K_2)\)！分别对 \(K_1, K_2\) 应用 \(1.7\)-闭性（对空子集不等式以 \(0 \ge 0\) 成立）：
\[
\big|V(F) \setminus (K_1 \cap K_2)\big| \;\ge\; |V(F_1) \setminus K_1| + |V(F_2) \setminus K_2| \;\ge\; 1.7|F_1| + 1.7|F_2| \;=\; 1.7|F|. \quad \square
\]

### 定理 21.2（扩展耦合模型 \(Q_{\mathrm{eq}}(\Phi)\) 的线性 Chvátal–Gomory 轮数下界）
设 3-一致超图 \(H = ([n], [m])\) 满足 \((s_{\max}, 1.9)\)-顶点扩张，记 \(R_{\exp}(H) := \lfloor s_{\max} / 10 \rfloor\)。则：
1. 对**一切**右端向量 \(\tilde{b} \in \{0, 1\}^m\)（不论可满足还是不可满足）及一切 \(0 \le r \le R_{\exp}(H)\)，均有 \(\tfrac{1}{2}\mathbf{1}_n \in P_{\mathrm{zero}}^{(r)}(B_0, \tilde{b})\)。
2. 对 \(H\) 上的任意不可满足 3-XOR 实例 \(\Phi = (B_0, b)\) 及一切整数 \(0 \le r \le R_{\exp}(H)\)，有
   \[
   \Big\{ \frac{1}{2}\mathbf{1}_n \Big\} \times \Big[ \frac{r + 1}{L(\Phi)},\; 1 \Big]^m \;\subseteq\; Q_{\mathrm{eq}}^{(r)}(\Phi), \qquad \min_{(x, z) \in Q_{\mathrm{eq}}^{(r)}(\Phi)} \sum_{e=1}^m z_e \;\le\; \frac{r + 1}{L(\Phi)} m \;\le\; \frac{r + 1}{s_{\max} + 1} m.
   \]
3. 特别地，在密度 \(m = \Delta n\)（\(\Delta \ge 10\)）的随机 3-XOR 实例上，存在仅依赖 \(\Delta\) 的显式正常数 \(\gamma(\Delta), c_{\mathrm{CG}}(\Delta) > 0\)，使得以趋于 \(1\) 的概率同时成立 \(u^*(\Phi) \ge \tfrac{1}{4} m\)、\(L(\Phi) > s_{\max} = \gamma(\Delta) m\)，且即便在 \(Q_{\mathrm{eq}}^{(0)}(\Phi)\) 中包含全部指数条奇偶矛盾覆盖不等式，要认证 \(\sum_{e=1}^m z_e \ge \varepsilon_0 m\)（如 \(\varepsilon_0 = 0.1\)）仍严格需要
   \[
   r \;\ge\; c_{\mathrm{CG}}(\Delta)\, m \;=\; \Omega(m) \quad \text{轮 Chvátal–Gomory 取整。}
   \]

**证明**：
核心是证明 (1)，随后代入引理 21.3(1)（\(R_{\exp}(H) \le s_{\max} \le L(\Phi)-1\)）与定理 21.1 即得 (2)。

固定任意右端 \(\tilde{b} \in \{0, 1\}^m\)。对整数 \(0 \le k \le R_{\exp}(H)\)，称二元组 \((J, \sigma)\) 为**第 \(k\) 阶局部保护态**，若：
- \(J \subseteq [n]\) 为 \(1.7\)-闭集，且由至多 \(k\) 个种子顶点经过一系列规模 \(\le \lfloor s_{\max}/2 \rfloor\) 的违约集剥离生成，满足 \(|E(J)| < 5k \le s_{\max}/2\)；
- \(\sigma \in \{0, 1\}^J\) 在 \(E(J)\) 上与 \(\tilde{b}\) 局部一致（即对一切 \(e = (a,b,c) \in E(J)\) 有 \(\sigma_a \oplus \sigma_b \oplus \sigma_c = \tilde{b}_e\)）。

我们将证明：对一切 \(0 \le k \le R_{\exp}(H)\)，所有第 \(k\) 阶局部保护态对应的半整数向量 \(x^{(J, \sigma)}\)（\(J\) 内取 \(\sigma\)，\(J\) 外取 \(\tfrac{1}{2}\)）均属于 \(P_{\mathrm{zero}}^{(R_{\exp}(H) - k)}(B_0, \tilde{b})\)。取 \(k = 0, J = \emptyset\)（空集因 \(H\) 全局 \(1.9 > 1.7\) 扩张而天然是第 0 阶保护态！）即得 \(\tfrac{1}{2}\mathbf{1}_n \in P_{\mathrm{zero}}^{(R_{\exp}(H))}(B_0, \tilde{b})\)。

对剩余轮数 \(t = R_{\exp}(H) - k\) 从 \(0\) 到 \(R_{\exp}(H)\) 施归纳：
- **当 \(t = 0\)（\(k = R_{\exp}(H)\)）时**：由引理 21.3(2a)，每条 \(e \notin E(J)\) 在 \(J\) 外至少有 2 个变量取 \(\tfrac{1}{2}\)；每条 \(e \in E(J)\) 满足 \(\sigma_a \oplus \sigma_b \oplus \sigma_c = \tilde{b}_e\)。故 \(x^{(J, \sigma)} \in P_{\mathrm{zero}}^{(0)}(B_0, \tilde{b})\)。
- **归纳步（从 \(k+1\) 阶保护态推 \(k\) 阶保护态，\(0 \le k < R_{\exp}(H)\)）**：设 \((J, \sigma)\) 为第 \(k\) 阶保护态（\(|E(J)| < 5k\)），任取 \(c_x \in \mathbb{Z}^n\)。记当前值 \(\nu := c_x^\top x^{(J, \sigma)} \in \tfrac{1}{2}\mathbb{Z}\)。
  - 若 \(\nu \in \mathbb{Z}\)，注意 \((J, \sigma)\) 本身亦是第 \(k+1\) 阶保护态，由归纳假设 \(x^{(J,\sigma)} \in P_{\mathrm{zero}}^{(t-1)}\) 直接给出 \(\lceil \min_{P_{\mathrm{zero}}^{(t-1)}} c_x^\top x \rceil \le \nu\)。
  - 若 \(\nu \notin \mathbb{Z}\)，则 \(\nu \in \mathbb{Z} + \tfrac{1}{2}\)，从而外部奇系数集合 \(U := \{v \in [n] \setminus J : c_{x, v} \equiv 1 \pmod 2\}\) 的基数 \(|U|\) 为**奇数**。
    对每个外部顶点 \(v \in [n] \setminus J\)，考虑将 \(J \cup \{v\}\) 反复并入规模 \(1 \le |F_q| \le \lfloor s_{\max}/2 \rfloor\) 的极小 \(1.7\)-违约集所得的闭包 \(J'_v = \operatorname{cl}_{1.7}(J \cup \{v\})\)：在任意中间时刻，若已累计超边集 \(F_{\mathrm{cur}} = E(J_{\mathrm{cur}})\) 满足 \(|F_{\mathrm{cur}}| \le s_{\max}/2\)，再并入一个规模 \(\le \lfloor s_{\max}/2 \rfloor\) 的违约集后总边数 \(\le s_{\max}\)，对其应用全局 \((s_{\max}, 1.9)\)-扩张并与生成界 \(|V(F_{\mathrm{tot}})| \le |J_{\mathrm{tot}}| < (k + 1) + 1.7 |F_{\mathrm{tot}}|\) 联立：
    \[
    1.9 |F_{\mathrm{tot}}| \;\le\; |V(F_{\mathrm{tot}})| \;<\; (k + 1) + 1.7 |F_{\mathrm{tot}}| \quad \Longrightarrow \quad |F_{\mathrm{tot}}| \;<\; 5(k + 1) \;\le\; 5 R_{\exp}(H) \;\le\; \frac{s_{\max}}{2}.
    \]
    故剥离过程**绝不越过 \(s_{\max}/2\) 预算边界**，且 \(|\Delta E_v| := |E(J'_v) \setminus E(J)| \le |E(J'_v)| < s_{\max}/2\)！
    由引理 21.3(3)，算子 \(v \mapsto S_v := J'_v \setminus J\) 在 \([n] \setminus J\) 上诱导传递自反预序 \(u \preceq v \iff u \in S_v\)（即 \(S_u \subseteq S_v\)）。按等价关系 \(u \sim v \iff S_u = S_v\) 将 \([n] \setminus J\) 不交划分为强连通分量 \(C_1 \sqcup \dots \sqcup C_q\)。因 \(\sum_{\alpha=1}^q |U \cap C_\alpha| = |U| \equiv 1 \pmod 2\)，必存在至少一个强连通分量满足 \(|U \cap C_\alpha|\) 为奇数；在偏序 \(\preceq\) 下取**极小奇强连通分量** \(C_{\alpha^*}\)，并任取代表元 \(i^* \in C_{\alpha^*}\)。于是 \(S_{i^*} = C_{\alpha^*} \sqcup \bigsqcup_{C_\beta \prec C_{\alpha^*}} C_\beta\) 中严格下方的所有 \(C_\beta\) 均满足 \(|U \cap C_\beta|\) 为偶数，故
    \[
    |U \cap S_{i^*}| \;\equiv\; |U \cap C_{\alpha^*}| + \sum_{C_\beta \prec C_{\alpha^*}} |U \cap C_\beta| \;\equiv\; 1 \pmod 2 \quad (\text{奇数！}).
    \]
    现考察新增方程组 \(\Delta E_{i^*} = E(J'_{i^*}) \setminus E(J)\) 关于新变量集 \(S_{i^*}\) 的 \(\mathbb{F}_2\)-线性系统 \(A_{\Delta} \tau = \tilde{b}_{\Delta} \oplus B_{\mathrm{cross}} \sigma\)：由引理 21.3(2b)，\(\Delta E_{i^*}\) 的任何非空行子集 \(F\)（因 \(|F| \le |\Delta E_{i^*}| \le \lfloor s_{\max}/2 \rfloor\)）在 \(S_{i^*}\) 中的模 2 边界满足 \(|\partial_2 F \setminus J| \ge 2\)。这同时推出两件事：
    1. \(A_{\Delta}\) 行满秩，故对**任意**右端 \(\tilde{b}\)，一致扩张解空间 \(\mathcal{V} \subseteq \{0, 1\}^{S_{i^*}}\) **非空**（每一支 \((J'_{i^*}, \sigma \cup \tau)\) 均为第 \(k+1\) 阶保护态）；
    2. \(A_{\Delta}\) 的行空间不含任何单位坐标向量 \(e_u\)（否则 \(|\partial_2 F \setminus J| = 1 < 2\)），故在 \(\mathcal{V}\) 上的均匀分布下，每个坐标 \(u \in S_{i^*}\) 的边缘分布精确为 \(\operatorname{Bernoulli}(1/2)\)，从而
       \[
       \mathbb{E}_{\tau \sim \operatorname{Unif}(\mathcal{V})}\Big[ \sum_{u \in S_{i^*}} c_{x, u} \tau_u \Big] \;=\; \frac{1}{2} \sum_{u \in S_{i^*}} c_{x, u}.
       \]
    由于 \(|U \cap S_{i^*}|\) 为奇数，右端均值属于 \(\mathbb{Z} + \tfrac{1}{2}\)；而左端对每个 \(\tau \in \mathcal{V}\) 均取**整数**值！一个取整数值而期望落在 \(\mathbb{Z} + \tfrac{1}{2}\) 的随机变量必存在至少一个样本点 \(\tau^* \in \mathcal{V}\) 满足 \(\sum_{u \in S_{i^*}} c_{x, u} \tau^*_u \le \tfrac{1}{2}\sum_{u \in S_{i^*}} c_{x, u} - \tfrac{1}{2}\)，从而
    \[
    c_x^\top x^{(J'_{i^*}, \sigma \cup \tau^*)} \;=\; \nu - \frac{1}{2}\sum_{u \in S_{i^*}} c_{x, u} + \sum_{u \in S_{i^*}} c_{x, u} \tau^*_u \;\le\; \nu - \frac{1}{2} \;=\; \lfloor \nu \rfloor.
    \]
    这完成了对第 \(k\) 阶保护态的归纳证明，故 (1) 与 (2) 全部成立。

最后核验 (3)：对随机 \(m = \Delta n\)（如 \(\Delta = 10\)），标准一阶矩给出规模 \(1 \le k \le \gamma_n n\) 子集违反 \(|V(F)| \ge 1.9 k\) 的概率上界为 \(\sum_{k=1}^{\gamma_n n} \big[e^{2.9} \Delta (1.9)^{1.1} (k/n)^{0.1}\big]^k\)；因指数 \(2 - 1.9 = +0.1 > 0\)，取 \(\gamma_n = 10^{-30}\) 即令括号底数 \(\approx 0.3682 < 1/2\)，高概率全局 \((s_{\max}, 1.9)\)-扩张对 \(s_{\max} = \tfrac{\gamma_n}{\Delta} m = 10^{-31} m\) 成立；同时 Hoeffding + \(2^n\) 并集界给出 \(\Pr[\exists x : \text{viol}(x) \le m/4] \le \exp\big(n(\ln 2 - \Delta/8)\big) = \exp(-0.556 n) \to 0\)。代入 (2) 即证 \(r \ge 10^{-32} m = \Omega(m)\)。\(\square\)

---

## 5. 三层松弛能力全景对照表与局部度反编译审计（回应 `check_notes_19_20.py`）

### 5.1 三类奇偶多面体在两族基准实例上的精确轮数对照

| 多面体模型（均允许 \((x, z)\) 联合 CG 割） | 射影商提升族 \(\operatorname{PG}(3+t, 2)\)（稠密零钻石，\(L = 4\)） | 稀疏扩张难例族 \(m = \Delta n\)（\(L = \Omega(m),\, u^* \ge 0.25m\)） |
| :--- | :--- | :--- |
| **纯局部奇偶凸包 \(Q_{\mathrm{local}}^{(r)}(\Phi)\)**（仅 \(8m\) 条 \(\operatorname{Parity}_4\) 面，不含 \(\mathcal{C}_{\mathrm{odd}}\)） | \(r = 0, 1, 2\) 目标值恒为 **\(0\)**（命题 21.1(2)，\(432 \times 2\) 组方向实证） | \(r \le \lfloor s_{\max}/10 \rfloor = \Omega(m)\) 内目标值恒为 **\(0\)** |
| **含 Pasch（长度 \(\le 4\) 矛盾）耦合模型 \(Q_{\mathrm{Pasch}}^{(r)}(\Phi)\)** | \(r = 0\) 为 \(35 \cdot 4^{t-1}\)；**\(r = 1\) 精确闭合真值 \(9 \cdot 4^t\)**（同行截面定理） | 因 \(d^\perp(B_0) > 4\)，\(\mathcal{C}_{\le 4} = \emptyset\)，退化回 \(Q_{\mathrm{local}}^{(r)}\)，\(\Omega(m)\) 轮恒为 **\(0\)** |
| **含全体指数条 \(\mathcal{C}_{\mathrm{odd}}(\Phi)\) 的完全耦合模型 \(Q_{\mathrm{eq}}^{(r)}(\Phi)\)** | \(r = 0\) 为 \(35 \cdot 4^{t-1}\)（命题 21.1(1)）；**\(r = 1\) 精确闭合 \(9 \cdot 4^t\)** | \(r\) 轮目标值 \(\le \frac{r+1}{L(\Phi)} m\)（定理 21.1 & 21.2），**认证任何 \(\varepsilon_0 m\) 仍需 \(\Omega(m)\) 轮** |

### 5.2 对 `check_notes_19_20.py` 中 `read_source` 局部度过滤的正面回应与 \((3,3)\)-双正则端口谱

在 [`check_notes_19_20.py`](../experiments/parity_weight/check_notes_19_20.py) 中，同行独立复核通过了笔记 19 的射影并/商谱恒等式与笔记 20 的端口预算等式，同时用 15 行函数 `read_source` 指出：笔记 20 的无叶高围长构造 \(H(G, Q)\) 虽然彻底消除了度-1 叶（\(\delta = 2\)）并将 Berge 围长推至 \(g \in \{4, 6, 8\}\)，但对偶装置 \(Q = \operatorname{Dual}(F^*)\) 的内点度数为 **\(2\)**，而端口与源点度数 **\(\ge 3\)**，故三步局部度过滤即可剥离 \(Q\) 并读出源图 \((V, E)\)（当然，恢复出的源图本身仍是高围长 NP-难 Max-Cut 实例，并不给出多项式时间判定算法）。

若要求进一步消除一切局部度差异——令整张 3-一致超图的**每一个顶点度数全等于 \(3\)**（即严格 \((3, 3)\)-双正则，此时半径 \(< g_{\mathrm{Berge}}\) 的一切局部邻域球同构于无穷 \((3, 3)\)-正则树，1-WL 颜色细化在第 0 轮即停止！）——端口装置必须满足怎样的代数约束？我们证明如下精确结构命题：

### 命题 21.3（模 3 端口守恒律与穿孔广义四边形 / Pappus 提升精确净重谱）
1. **模 3 端口守恒律**：设 \(R\) 为有限 3-一致超图，其内部顶点度数全为 \(3\)，而端口集 \(P \subseteq V(R)\) 中每个端口在 \(R\) 内的度数为 \(2\)（以便外部各接入 1 条连接超边后全图严格 \(3\)-正则）。则端口个数必满足
   \[
   |P| \;\equiv\; 0 \pmod 3 \qquad (\text{特别地，不存在单端口或双端口此类装置，最小端口数为 } |P| = 3\text{！}).
   \]
2. **穿孔辛广义四边形 \(W(2) \setminus \{e^*\}\) 的纯奇偶三端口恒等式**：从 15 点 15 线辛广义四边形 \(W(2)\)（Berge 围长 \(4\)）删去一条超边 \(e^* = \{p_1, p_2, p_3\}\) 所得的 15 点 14 边三端口装置 \(R_{W(2)}\)（12 个内点度全为 \(3\)，3 个端口度全为 \(2\)，Berge 围长 \(4\)），其精确净重谱 \(\tilde{\omega}_{R_{W(2)}}(\sigma_1, \sigma_2, \sigma_3) := \max_{y|_P = \sigma} (|y| - |B_R y|)\) 对全部 8 种端口输入恒满足：
   \[
   \tilde{\omega}_{R_{W(2)}}(\sigma_1, \sigma_2, \sigma_3) \;\equiv\; 8 + (\sigma_1 + \sigma_2 + \sigma_3) - 2\,(\sigma_1 \oplus \sigma_2 \oplus \sigma_3).
   \]
   扣除端口自身重量 \(\sigma_1 + \sigma_2 + \sigma_3\) 后，内部净贡献精确等于 \(8 - 2(\sigma_1 \oplus \sigma_2 \oplus \sigma_3)\)（纯奇偶惩罚，与端口明文重量无关）。
3. **Pappus \(\mathbb{Z}_5\) 循环提升的奇偶对称破缺**：对 Pappus \(9_3\) 配置做显式 \(\mathbb{Z}_5\) 电压提升再删去一条超边所得的 45 点 44 边装置（42 个内点度全为 \(3\)，3 个端口度全为 \(2\)，Berge 围长 \(4\)），其三端口净重谱按端口重量和 \(k = \sigma_1 + \sigma_2 + \sigma_3 \in \{0, 1, 2, 3\}\) 精确为
   \[
   \big(\tilde{\omega}(0),\; \tilde{\omega}(1),\; \tilde{\omega}(2),\; \tilde{\omega}(3)\big) \;=\; (26,\; 27,\; 30,\; 29),
   \]
   扣除端口自身重量后的内部净贡献为 \((26, 26, 28, 26)\)——在 \(k = 2\) 处给出严格的 \(+2\) 非奇偶对称奖励。

**证明**：(1) 对 \(R\) 顶点度数求和：\(3(|V(R)| - |P|) + 2|P| = 3|E(R)| \implies |P| = 3(|V(R)| - |E(R)|) \equiv 0 \pmod 3\)。(2) 与 (3) 由 [`src/extended_cg_bounds.py`](../src/extended_cg_bounds.py) 中 \(2^{15} = 32,768\) 全状态精确位穷举及零间隙精确整数规划认证。\(\square\)

> **诚实边界说明**：命题 21.3 表明，若要构造全图严格 \(3\)-正则且高 Berge 围长的归约超图，任何孤立端口块至少带有 3 个耦合端口；如何将多端口 \((3, 3)\)-双正则高围长块组装成保持精确加性 Max-Cut 净重等式的**全图严格等度**最坏情形超图，仍是一个独立而干净的组合设计开问题。与此同时，定理 21.1 与 21.2 已经直接在无门槛三元异或主模型 \(Q_{\mathrm{eq}}(\Phi)\) 上完成了线性 CG 轮数壁垒的严格闭合。

---

## 6. 可复现实验核验清单

全部代码实现位于 [`src/extended_cg_bounds.py`](../src/extended_cg_bounds.py) 与 [`experiments/exp20_extended_cg_and_regular_girth.py`](../experiments/exp20_extended_cg_and_regular_girth.py)，单元测试集成于 [`tests/test_exact_engine.py`](../tests/test_exact_engine.py)：
- **精确有理凸分解与局部两轮零界**：182 组 `Fraction` 凸组合恒等式零误差通过；\(\operatorname{PG}(3, 2)\)（15 点 35 线）与 \(\operatorname{PG}(4, 2)\)（31 点 155 线）共 \(432 \times 2 = 864\) 组耦合方向核验确认 \(\big(\tfrac{1}{2}\mathbf{1}_N, \mathbf{0}_M\big) \in Q_{\mathrm{local}}^{(2)}\)。
- **纤维盒桥接双重核验**：在 \(n=10, m=16, L_{\mathrm{odd}}=6, u^*=3\) 基准实例上，600 组含正负零系数与奇偶 \(c_x\) 耦合的方向全部通过纯有理见证检验；Fischetti–Lodi 全局精确秩-1 CG 分离 MILP 独立验证 \(Q_{\mathrm{eq}}^{(0)} \equiv P^{(0)} \equiv 18/7\)，第 0 轮角点被切掉，而第 1 轮纤维盒点 \(\big(\tfrac{1}{2}\mathbf{1}_n, \tfrac{2}{L}\mathbf{1}_m\big)\) 在全体 \(\mathbb{Z}^{26}\) 秩-1 CG 割下的最大违约度为 **`0.00000000`**；在线性 Desargues 实例上 600 组第 0->1 与第 1->2 轮见证 100% 保护 \(\tfrac{3}{L}\) 纤维盒。
- **\(1.7\)-闭集交封闭性与极小奇 SCC 核验**：在满足 \((s_{\max}=3, 1.9)\)-扩张的 Heawood 6-笼对偶超图（45 点 30 边，Berge 围长 6）上精确通过 153 对闭集交封闭性、48 组非平凡二元配对 SCC 的 \(\operatorname{Bernoulli}(1/2)\) 边缘均匀性及单步取整下降检验；在 \(m = 10n\) 随机模型上认证显式有理常数 \(s_{\max}/m = 10^{-31}\)、\(r/m \ge 10^{-32} > 0\)。
