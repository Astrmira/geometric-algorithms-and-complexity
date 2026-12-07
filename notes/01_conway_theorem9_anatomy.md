# 研究笔记 01：解剖 Conway 等人（arXiv:2507.13296）§5 的 $O(\log n)$ 维欧氏归约

> 对应源码：`papers/2507.13296_src/Hardness.tex`（SODA 2026）
> 核心问题：在 $d = O(\log n)$ 维欧氏空间中，究竟是什么样的几何点集编码了 NP-hard 性？它暴露了哪些结构特征与可改进空间？

---

## 1. 归约的骨架：Covering Point Set（覆盖点集）

给定 Set Cover 实例 $(U = [n], \mathcal{F} = \{S_1, \dots, S_m\})$，Conway 等人构造包含四类点的点集 $P$：
- **元素点** $\{p_i : i \in [n]\}$
- **集合点** $\{p_{S_j} : j \in [m]\}$
- **中心点** $c$（1 个）
- **解点** $P_{SC} = \{\ell_1, \dots, \ell_R\}$（取 $R = (m+n)^3$ 个，用于在全图平均度中压倒元素点与集合点的边数贡献）

满足四条性质（Definition，§5.1）：
1. $c$ 是每个解点 $\ell \in P_{SC}$ 的唯一最近邻；
2. 任意两集合点之间的距离严格小于任意集合点到解点的距离；
3. 对任意解点 $\ell \in P_{SC}$ 与元素点 $p_i$，有 $d(p', p_i) < d(\ell, p_i) \iff p' = p_i$ 或 $p' = p_{S_j}$（其中 $i \in S_j$）；
4. 任意两解点之间的距离严格小于解点到元素点或集合点的距离。

由此得到每个解点的精确局部最优出度为 $\operatorname{OPT}_{\mathrm{SC}} + 1$（必选 $c$ 覆盖其余解点，再选最优集合覆盖对应的集合点顺带覆盖全部元素点与集合点）。

---

## 2. 原文压维到 $O(\log n)$ 维的核心机制（§5.3–5.4）

普通高维欧氏构造中，元素点 $p_i = n\mathbf{e}_{m+i} + \sum_{j: i\in S_j}\mathbf{e}_j$ 导致“包含”与“不包含”的平方距离为 $n^2 + f_i$ vs $n^2 + f_i + 2$，相对间隙仅 $\Theta(1/n^2)$，JL 降维需要 $\Omega(n^4 \log N)$ 维，无法降到对数维。

原文的破局点是改用**有界频次 Set Cover**（即 $k$-一致超图最小点覆盖 **$E_k$-Vertex Cover**，每个元素恰好出现在 $k$ 个集合中，已知在 Dinur–Guruswami 2005 下难于 $(k-1-\varepsilon)$-近似）：
- $p_{S_j} = \mathbf{e}_j + \mathbf{e}_{n+m+1}$
- $p_i = k\mathbf{e}_{m+i} + \sum_{j: i\in S_j}\mathbf{e}_j$
- $\ell_r = \frac{1}{2}\mathbf{e}_{n+m+2} + \sqrt{0.65}\,\mathbf{e}_{n+m+2+r}$
- $c = \mathbf{e}_{n+m+2}$

此时关键平方距离为 $k^2 + k$（包含）vs $k^2 + k + 0.9$（解点到元素）vs $k^2 + k + 1$（$c$ 到元素）vs $k^2 + k + 2$（不包含）。
- 所需 JL 失真参数：$\delta = \Theta(1/k^2)$；
- 降维后维数：$d = \Theta(\delta^{-2}\log N) = \Theta(k^4 \log N)$；
- 结论（Theorem 9）：对任意常数 $k \ge 2$，在 $d = C(k)\log N = \Theta(k^4 \log N)$ 维欧氏空间中，做到 $(k - 1.5 - \varepsilon)$-近似是 NP-hard 的。

---

## 3. 精读发现的 3 个关键技术洞察（含原文漏洞与直接改进！）

### 洞察 A：原文 Lemma（抗失真引理）对解点存在一处真实的 JL 漏洞
查看 `Hardness.tex` 第 233–278 行：
- 在投影前，所有解点 $\ell_1, \dots, \ell_R$ 到同一元素点 $p_i$ 的欧氏距离完全相等，均为 $\sqrt{k^2 + k + 0.9}$。
- 原文将**包含全部解点在内的整个点集**一起送进 $(1\pm \delta)$-失真的 JL 变换（第 286、311 行）。
- 但在失真后，对于元素 $p_i$，必然存在两个解点 $\ell_r, \ell_{r'}$ 使得 $d(\ell_{r'}, p_i) < d(\ell_r, p_i)$！
- 这**直接破坏了 Covering Point Set 的 Property (3)**：解点 $\ell_r$ 可以通过连向其他解点 $\ell_{r'}$ 来严格靠近元素点 $p_i$，而无须选择集合点，从而使 `lem:solutionPointsMakeSolutions` 的论证失效！（原文第 273 行误称除包含 $i$ 的集合点之外的所有点都比 $c$ 离 $p_i$ 更远，遗漏了其余解点到 $p_i$ 仅距 $\sqrt{k^2+k+0.9} < \sqrt{k^2+k+1}$。）

### 洞察 B：正交球面码修补 + 维数依赖从 $\Theta(k^4 \log N)$ 直接锐化至 $\Theta(k^2 \log N)$！
上述漏洞和维数瓶颈可以**同时解决并严格加强定理**：

1. **压缩元素点私有坐标系数**：原文在 $p_i$ 上使用了系数 $f = k$，导致平方距离基数达 $k^2 + k$。事实上，只要不同元素点间满足 $2f^2 \ge f^2 + k + 2$，即只需取
   $$f = \lceil \sqrt{k + 2} \rceil \quad (\text{而非 } k)!$$
   此时基数从 $k^2 + k$ 骤降至 $f^2 + k = \Theta(k)$，相对间隙从 $\Theta(1/k^2)$ 提升整整一阶至 **$\Theta(1/k)$**！
2. **正交子空间放置解点（彻底消除解点互覆盖漏洞）**：
   - 只对 $P_0 = \{0\} \cup \{p_i : i\in[n]\} \cup \{p_{S_j} : j\in[m]\}$ 做 $(1\pm\delta)$-JL 变换到 $\mathbb{R}^{d_1}$，其中 $\delta = \Theta(1/k)$，故仅需 $d_1 = \Theta(k^2 \log(m+n))$ 维！（把原点 $0$ 纳入投影集可同步保住每个点的范数 $\|\tilde{p}_i\|$。）
   - 保留 1 个独立正交坐标给中心 $c = (0^{d_1}, 1, 0^{d_2})$。
   - 再开一个正交子空间 $\mathbb{R}^{d_2}$（$d_2 = O(\log N)$），将 $R = (m+n)^3$ 个解点放在半径 $\sqrt{0.64} = 4/5$（纯有理数！）的近似正交球面码上：$\ell_r = (0^{d_1}, \frac{1}{2}, \frac{4}{5} u_r)$，其中 $u_r \in \{\pm 1/\sqrt{d_2}\}^{d_2}$ 满足两两 $|\langle u_r, u_{r'}\rangle| \le 0.1$。
   - **严格性质恢复**：
     - 对任意 $i$ 与任意两解点 $\ell_r, \ell_{r'}$，因为正交分解且 $\|\frac{4}{5} u_r\|_2^2 \equiv 0.64$ 恒相等，有
       $$\|\tilde{p}_i - \ell_r\|_2^2 = \|\tilde{p}_i\|_2^2 + 0.89 \equiv \|\tilde{p}_i - \ell_{r'}\|_2^2,$$
       **所有解点到 $p_i$ 严格等距，绝不会发生解点互相覆盖元素点！**
     - 并且 $\|\tilde{p}_i - c\|_2^2 = \|\tilde{p}_i\|_2^2 + 1 > \|\tilde{p}_i\|_2^2 + 0.89$ 无条件严格成立！
     - 总维数 $d = d_1 + 1 + d_2 = \Theta(k^2 \log N)$！这将已知的 $d$ 维欧氏不可近似下界从 $(d/\log N)^{1/4}$ 直接翻倍提阶为 **$(d/\log N)^{1/2}$**！

### 洞察 C：纯整数极简单起点基准（直面自诱导半空间覆盖核心）
如果先聚焦于**单起点最小可导航邻域**（因为全图解耦，单点在 P 中 $\iff$ 全图在 P 中 $\iff P = NP$），则无需中心 $c$ 与 $(m+n)^3$ 个冗余解点：
- 取 $f = \lceil \sqrt{k + 1} \rceil$（对普通图点覆盖 $k=2$，只需 $f = 2$！）：
  - $s = \mathbf{e}_{n+m+2}$
  - $p_{S_j} = \mathbf{e}_j + \mathbf{e}_{n+m+1}$
  - $p_i = f \cdot \mathbf{e}_{m+i} + \sum_{j: i\in S_j}\mathbf{e}_j$
- 坐标全部为**纯整数 $\{0, 1, f\}$**，平方距离满足：
  - $\|p_i - s\|^2 = f^2 + k + 1$
  - $i \in S_j \implies \|p_i - p_{S_j}\|^2 = f^2 + k < f^2 + k + 1$
  - $i \notin S_j \implies \|p_i - p_{S_j}\|^2 = f^2 + k + 2 > f^2 + k + 1$
  - $i \neq i' \implies \|p_i - p_{i'}\|^2 \ge 2f^2 + 2 \ge f^2 + k + 3 > f^2 + k + 1$（假设不同超边至少不重合）
  - $\|p_{S_j} - p_{S_{j'}}\|^2 = 2 < 3 = \|p_{S_j} - s\|^2$
- 于是 $\operatorname{OPT}_s(P)$ **严格等于**原 $E_k$-Vertex Cover 的最小点覆盖数！

---

## 4. 面向“斩杀线 B”的第一个核心可测问题

在 Theorem 9 所依赖的 $E_k$-Vertex Cover 怪物上：
- 标准 LP 松弛对任意频次 $k$ 的实例无条件有 $k$-近似，且完全 $k$-一致超图 $K_v^{(k)}$ 的标准 LP 整数间隙趋近于 $k$（更确切地说，$\frac{v - k + 1}{v/k} \to k$）。
- **实验任务 01**：
  1. 用精确大整数实现上述极简构造、Conway 原版构造与正交球面码修补构造；
  2. 用代码直接复现原文对解点一起扰动导致的 Property (3) 破坏，并验证正交修补版在低维整数投影下 100% 满足 4 条性质；
  3. 计算并**用纯有理数对偶证书严格认证** $K_v^{(k)}$（$k = 2, 3, 4, 5$）在欧氏自诱导半空间覆盖中的 $\operatorname{OPT}_s / \operatorname{LP}_s$，以及全图 $\operatorname{OPT} / \operatorname{LP}$——直观标定“标准 LP 究竟在哪里被 $O(k^2 \log n)$ 维怪物击穿”，为下一步研究更高阶凸松弛（SDP / Sherali-Adams / SoS）或几何压维建立精确基准线。
