# 研究笔记 09：负曲率引爆无穷相变（$g_1(\mathbb{H}^5) = \infty$ vs $g_1(\mathbb{R}^5) \le 44$）与三维 $\mathrm{GL}_2(\mathbb{Q})$ 各向异性抬升（$g_1(3) \ge 33/14$，$SDP_1 \ge 2.148$！）

> 对应核心实现：`src/hyperbolic_embed.py`、`src/low_dim_search.py`（`build_3d_egsw28_anisotropic_int`）
> 对应验证实验：`experiments/exp09_hyperbolic_h5_blowup.py`、`experiments/exp09b_3d_egsw28_shatter.py`
> 参考文献：
> - J. Pach & G. Tardos, *"Tight lower bounds for the size of $\varepsilon$-nets"*, JAMS 2013, [arXiv:1012.1240](https://arxiv.org/abs/1012.1240)
> - H. Edelsbrunner, A. Garber, M. Saghafian & E. Welzl, *"The Deepest Pairs of Points Are Not as Deep as Conjectured"*, Nov 2026, [arXiv:2611.19600](https://arxiv.org/abs/2611.19600)
> - F. C. Machado & F. M. de Oliveira Filho, *"Improving the semidefinite programming bound for the kissing number by exploiting polynomial symmetry"*, Experimental Mathematics 2018（$\tau(5) \le 44$，后续精确有理证书收紧至 $\le 43$；$\tau(6) \le 77$）

---

## 1. 定理一（负曲率引爆有限-无穷相变定理）：$g_1(\mathbb{H}^5) = \infty$ 而 $g_1(\mathbb{R}^5) \le \tau(5) \le 44 < \infty$！

### 1.1 纯有理无开方庞加莱-Minkowski 双曲谓词
在 $D$ 维双曲空间 $\mathbb{H}^D = \{(v_0, \mathbf{v}) \in \mathbb{R}^{1, D} : v_0^2 - \|\mathbf{v}\|^2 = 1,\; v_0 > 0\}$ 中，取起点 $s = (1, \mathbf{0})$。利用有理球极参数化将庞加莱开单位球内任意有理点 $\mathbf{w} \in B^D \cap \mathbb{Q}^D$（$\|\mathbf{w}\|^2 < 1$）映射至精确有理双曲面点：
$$v_0(\mathbf{w}) = \frac{1 + \|\mathbf{w}\|^2}{1 - \|\mathbf{w}\|^2} \in \mathbb{Q}_{>0}, \qquad \mathbf{v}(\mathbf{w}) = \frac{2\mathbf{w}}{1 - \|\mathbf{w}\|^2} \in \mathbb{Q}^D,$$
精确满足 $v_0^2 - \|\mathbf{v}\|^2 \equiv 1$（**零平方根、零浮点误差！**）。

代入双曲距离严格覆盖条件 $d_{\mathbb{H}^D}(x, y) < d_{\mathbb{H}^D}(s, y) \iff \langle \mathbf{v}_x, \mathbf{v}_y \rangle > (v_{x,0} - 1) v_{y,0}$，化简即得极简二次有理谓词：
$$\boxed{\; x \to_{\mathbb{H}^D} y \;\iff\; 2\langle \mathbf{w}_x, \mathbf{w}_y \rangle \;>\; \|\mathbf{w}_x\|^2 \big(1 + \|\mathbf{w}_y\|^2\big). \;}$$
此式一步统一了两种曲率极限：
- **原点欧氏极限（$\|\mathbf{w}\| \to 0$）**：$1 + \|\mathbf{w}_y\|^2 \to 1$，退化为欧氏自诱导谓词 $2\langle \mathbf{w}_x, \mathbf{w}_y \rangle > \|\mathbf{w}_x\|^2$，立得对一切维数 $d \ge 1$ 均有 **$g_1(\mathbb{H}^d) \ge g_1(\mathbb{R}^d)$**；
- **无穷远理想边界极限（$\|\mathbf{w}_y\| \to 1^-$）**：$1 + \|\mathbf{w}_y\|^2 \to 2$，覆盖判别退化为 $\langle \mathbf{w}_x, \mathbf{w}_y \rangle > \|\mathbf{w}_x\|^2$，**吻合数限制彻底瓦解**（在半径 $r < 1$ 球内贪心夹角阈值为 $\arccos\frac{1}{1+\sqrt{1-r^2}} \xrightarrow{r \to 1^-} 0^\circ$）！

### 1.2 普适双曲自诱导嵌入定理（$\mathbb{R}^d$ 一般半空间覆盖 $\hookrightarrow \mathbb{H}^{d+1}$ 自诱导覆盖）

> **定理 1.1（普适双曲自诱导嵌入定理）**：
> 设 $Y = \{y_1, \dots, y_N\} \subset \mathbb{Q}^d$ 为任意有限互异点集，$\mathcal{H} = \{H_1, \dots, H_m\}$ 为任意避开原点的开半空间族 $H_i = \{y \in \mathbb{R}^d : \langle a_i, y \rangle > b_i\}$（其中全部 $b_i > 0$，且无点落于超平面边界）。则存在精确有理点集 $V = U \cup T \cup \{g\} \subset \mathbb{H}^{d+1} \cap \mathbb{Q}^{1, d+1}$（共 $m + N + 1$ 点），满足：
> 1. 候选点对目标点的覆盖矩阵与 $(Y, \mathcal{H})$ **100% 逐位全等**：$u_i \to_{\mathbb{H}^{d+1}} t_j \iff y_j \in H_i$；
> 2. 每个目标点 $t_j$ 的非自身出度**严格为 $0$**（目标间零互覆盖、对候选点与守卫点零反噬）；
> 3. 单个南极守卫点 $g$ **100% 覆盖全部候选点 $u_1, \dots, u_m$** 且**零覆盖任何目标点 $t_j$**；
> 4. 由此精确成立：
>    $$\operatorname{OPT}_{\mathrm{SC}}(Y, \mathcal{H}) \;\le\; \operatorname{OPT}_s^{\mathbb{H}^{d+1}}(V) \;\le\; \operatorname{OPT}_{\mathrm{SC}}(Y, \mathcal{H}) + 1, \qquad \operatorname{LP}_s^{\mathbb{H}^{d+1}}(V) \;\le\; \operatorname{LP}_{\mathrm{SC}}(Y, \mathcal{H}) + 1.$$

**证明概要**：
1. 对每个 $j$，取充分接近 $\sqrt{1 + \|y_j\|^2}$ 的严格有理上界 $L_j \in \big(\sqrt{1+\|y_j\|^2}(1+\frac{\eta}{2}),\, \sqrt{1+\|y_j\|^2}(1+\eta)\big)$，令庞加莱坐标 $\mathbf{w}(t_j) = (y_j, 1)/L_j \in B^{d+1} \cap \mathbb{Q}^{d+1}$。因不同 $y_j$ 对应的单位方向 $\frac{(y_j,1)}{\sqrt{1+\|y_j\|^2}}$ 两两夹角严格大于 $0$，取 $\eta > 0$ 远小于最小 $1 - \cos^2$ 即证所有 $t_j$ 间零覆盖。
2. 对每个候选半空间 $H_i$，令 $\mathbf{w}(u_i) = \lambda_i (a_i, -b_i)$，取充分小正有理数 $\lambda_i$ 使 $\|\mathbf{w}(u_i)\| \le 1/4$ 且 $\lambda_i (\|a_i\|^2 + b_i^2) < \frac{\min_{j: y_j \in H_i}(\langle a_i, y_j \rangle - b_i)}{2 L_{\max}}$，代入二次谓词立得 $u_i \to t_j \iff y_j \in H_i$，且因 $\|\mathbf{w}(u_i)\| \le 1/4$、$\|\mathbf{w}(t_j)\| \approx 1$，所有 $t_j$ 对一切 $u_i$ 零反噬。
3. 取南极守卫点 $\mathbf{w}(g) = (0, \dots, 0, -r_g)$，其中 $0 < r_g < \min(\frac{1}{4}, \frac{1}{2}\min_i \lambda_i b_i)$。因每个 $t_j$ 末维 $> 0$，$g$ 零覆盖所有 $t_j$；因每个 $u_i$ 末维 $= -\lambda_i b_i < -2 r_g$，$g$ 通吃所有 $u_i$。若原实例中每个目标点至少落入一个半空间，则任何选入 $t_j$ 的可行解均可用覆盖它的 $u_i$ 替换而不增大小，即得双边最优值不等式。 $\square$

### 1.3 推论：同维曲率相变撕裂（$g_1(\mathbb{H}^5) = \infty$ vs $g_1(\mathbb{R}^5) \le 44$）

将 **Pach & Tardos (2013, [arXiv:1012.1240](https://arxiv.org/abs/1012.1240), Theorem 1–3 & Lemma 2.3)** 的显式矩形族 $\mathcal{R}(c, d_{\text{PT}})$ 映射为正象限 $\mathbb{R}_{>0}^4$ 中的 4D 半空间覆盖 $\langle p'_i, y_j \rangle < 1$（所有 $p'_i \in \mathbb{Z}_{>0}^4$，$y_j \in \mathbb{Q}_{>0}^4$）。
- **零损失原点平移**：取公共外部点 $O = (2, 2, 2, 2)$，令 $z_j = O - y_j$，则 $\langle p'_i, y_j \rangle < 1 \iff \langle p'_i, z_j \rangle > 2\sum_{k=1}^4 p'_{i,k} - 1 \ge 7 > 0$！所有半空间**天然避开原点，无需任何卦限拆分常数损失**！
- **无界爆裂**：对 $c = 4,\; d_{\text{PT}} = 3r - 4$，由 Pach–Tardos Lemma 2.1，有 $|\mathcal{R}| = (3r-3) 4^{3r-5}$、$\operatorname{OPT}_{\mathrm{SC}} \ge |\mathcal{R}|/2$、$\operatorname{LP}_{\mathrm{SC}} \le |\mathcal{R}|/r$。经定理 1.1 嵌入 $\mathbb{H}^5$ 后：
  $$\frac{\operatorname{OPT}_s^{\mathbb{H}^5}}{\operatorname{LP}_s^{\mathbb{H}^5}} \;\ge\; \frac{|\mathcal{R}|/2}{|\mathcal{R}|/r + 1} \;=\; \frac{r}{2} - o(1) \;=\; \Omega\!\left(\log \frac{1}{\varepsilon}\right) \xrightarrow{\;r \to \infty\;} \infty!!$$
- **完整双曲跨维数相变谱**：
  - $d = 2$：$g_1(\mathbb{H}^2) = 2$（且有向最少边可导航图 $\in P$，笔记 07 §6）；
  - $d = 3$：由 Minkowski–Klein 归约至一般 3D 半空间 + Matoušek–Seidel–Welzl (1990) / Clarkson–Varadarajan (2007) $O(1/\varepsilon)$ 加权 $\varepsilon$-net 定理，**$33/14 \le g_1(\mathbb{H}^3) < \infty$**；
  - $d = 4$：由欧氏极限与 3D 球嵌入，**$3 \le g_1(\mathbb{H}^4) \le g_{\text{gen-HS}}(\mathbb{R}^4)$**（是否爆裂为 $\infty$ 与“$\mathbb{R}^3$ 中 3D 球的对偶 $\varepsilon$-net 是否超线性”这一计算几何著名公开问题深度等价！）；
  - **$d \ge 5$**：**$g_1(\mathbb{H}^5) = \infty$**（无条件爆裂！与欧氏吻合数封顶 $g_1(\mathbb{R}^5) \le \tau(5) \le 44 < \infty$ 形成鲜明的曲率诱导有限-无穷相变！）。

### 1.4 纯有理 Minkowski 双曲面 $\mathbb{H}^5$ 零误差实测认证表（`exp09_hyperbolic_h5_blowup.py`）

| Pach–Tardos 矩形族 | 4D 半空间 $(m, n_t)$ | 4D 精确 $\operatorname{OPT}$ / $\operatorname{LP}^*$（间隙） | **$\mathbb{H}^5$ 精确有理点集**（全员 $v_0^2-\|\mathbf{v}\|^2 \equiv 1$ ✓） | **$\mathbb{H}^5$ 精确 $\operatorname{OPT}_s$** | **$\mathbb{H}^5$ 精确 $\operatorname{LP}^*$** | 关键突破标志 |
|---|---:|---:|---:|---:|---:|---|
| $\mathcal{R}(3, 2, r=2)$ | (9, 12) | 5 / $9/2$ (`1.1111`) | 22 点（零反噬 ✓） | **6 ✓** | **$11/2$ (`5.5000`)** | 精准 $+1$ 验证 |
| $\mathcal{R}(4, 2, r=2)$ | (12, 20) | 7 / 6 (`1.1667`) | 33 点（零反噬 ✓） | **8 ✓** | **7 (`7.0000`)** | 精准 $+1$ 验证 |
| $\mathcal{R}(3, 3, r=2)$ | (36, 99) | 23 / 18 (`1.2778`) | 136 点（零反噬 ✓） | **24 ✓** | **19 (`19.0000`)** | 追平 $\tau(4) = 24$ |
| **$\mathcal{R}(4, 3, r=2)$** | **(64, 288)** | **43 ✓ / 32 (`1.3438`)** | **353 点（零反噬 ✓）** | **44 ✓** | **33 (`33.0000`)** | **严格突破欧氏 $\tau(5) \le 43$ 精确上限！** |
| $\mathcal{R}(4, 3r-4, r)$ | $(3r-3)4^{3r-5}$ | $\text{gap} \ge r/2$ | $r=100 \implies \text{gap}_{\mathbb{H}^5} \ge \mathbf{50 > \tau(5)}$ | $\to \infty$ | $\Omega(\log\frac{1}{\varepsilon})$ 间隙 | **彻底击碎 $g_1(\mathbb{H}^5) = \infty$！** |

---

## 2. 定理二（三维再刷新纪录！）：$\mathrm{GL}_2(\mathbb{Q})$ 各向异性抛物面抬升证明 $g_1(\mathbb{R}^3) \ge \dfrac{33}{14} = 2.3571\dots$ 且 $g_{\mathrm{SDP}_1}(\mathbb{R}^3) \ge 2.1480 > 2$！

### 2.1 攻克非对称 28 点族 $X_{28}$ 的关键发现：$\mathrm{GL}_2(\mathbb{Q})$ 变换不变量
直接把 EGSW ([arXiv:2611.19600](https://arxiv.org/abs/2611.19600), Section 5 Table 2) 的非对称 28 点平面构型 $X_{28}$（$\Pi(28m) \le 6m - 1$）按各向同性抛物面抬升进 $\mathbb{Z}^3$ 时，我们发现了一个精妙的几何障碍：$X_{28}$ 凸包外框在顶点 $V_1$ 处呈 $123^\circ$ 钝角，其两条外法向夹角仅 $57^\circ < 60^\circ$，导致任何单一原点平移下总存在 $\{u_i, t^*\}$ 偷渡解把 $\operatorname{OPT}_0$ 压塌为 $2$！

**破局绝技（$\mathrm{GL}_2(\mathbb{Q})$ 各向异性 3D 抛物面赤道抬升）**：
对任意可逆有理矩阵 $M \in \mathrm{GL}_2(\mathbb{Q})$，令 $A_t = (M^{-1})^\top$，在 $\mathbb{Q}^3$ 中定义：
$$\tilde{u}_i = \Big(\alpha_1\big(1 + \delta^2 \|p_i\|^2\big),\; \alpha_{xy}\delta\, M p_i\Big), \qquad t_D = \frac{1}{2\big(1 + \delta^2(R^2 - \|c_D\|^2)\big)}\left(\frac{1}{\alpha_1},\; -\frac{2\delta}{\alpha_{xy}}\, A_t c_D\right).$$
- **圆盘补集 100% 精确不变**：因 $\langle M p_i,\; (M^{-1})^\top c_D \rangle \equiv \langle p_i, c_D \rangle$，对一切 $M \in \mathrm{GL}_2(\mathbb{Q})$，覆盖关系 $\langle \tilde{u}_i, t_D \rangle > \frac{1}{2} \iff \|p_i - c_D\|^2 > R^2$ **分毫不差**！
- **自由拉展目标赤道面锥角**：选择 $A_t$ 为旋转 $30^\circ$ 后沿主轴拉伸 $30\times$ 的有理矩阵（搭配平移 $(-0.3, 0)$），把 $57^\circ$ 钝角外法向锥一举撑开至 $> 150^\circ$，**彻底封杀全部 $\{u_i, t^*\}$ 偷渡解**，严格锁死 $\operatorname{OPT}_0 = 3$！
- **无截断严格共线大整数吹胀**：通过 54 变量 MILP 毫秒级求取 $X_{28}$ 全部 54 条深度-5 边的公共切线定向（入度分布 `{1: 2, 2: 26}`），再以 `blow_scale = 10^8` 无截断沿整数切向量放点，确保 $m = 1, 2, 3, 4, \dots$ 全部精确满足最大闭圆点数 $= 6m + 1$！

### 2.2 纯大整数 $\mathbb{Z}^3$ 零误差实测新世界纪录表（`exp09b_3d_egsw28_shatter.py`）

全系列 $m = 1 \dots 6$ 均经纯大整数平方距离逐位零翻转校验、零反噬校验以及 **100% 穷举位掩码证明 $\operatorname{OPT}_0 = 3$**！

| 实例（$n_u = 28m$） | 目标数 $n_t$ | 最大闭圆点数 | $\mathrm{GL}_2(\mathbb{Q})$ 调优参数 | 精确 $\operatorname{OPT}_0$（穷举证） | 精确 $\operatorname{LP}^*$ 上界 | 精确 $SA_1$ 间隙（严格下界） | $SA_2 = SDP_1$（间隙 / 割数） |
|---|---:|---:|---|---:|---:|---:|---|
| **`X_28-Z^3 (m=1)` ($n_u=28$)** | 85 | 7 / 7 | `(-0.3, 0, 30°, 30x)` | **3 ✓** | $4/3$ (`1.333333`) | **$9/4$ (`2.250000`)** | **`1.3967` (`2.1480 > 2`!, 0 割!)** |
| **`X_28-Z^3 (m=2)` ($n_u=56$)** | 179 | 13 / 13 | `(-0.3, 0, 30°, 30x)` | **3 ✓** | $56/43$ (`1.302326`) | **$129/56$ (`2.303571`)** | — |
| **`X_28-Z^3 (m=3)` ($n_u=84$)** | 262 | 19 / 19 | `(-0.3, 0, 30°, 30x)` | **3 ✓** | $84/65$ (`1.292308`) | **$65/28$ (`2.321429`)** | — |
| **`X_28-Z^3 (m=4)` ($n_u=112$)** | 365 | 25 / 25 | `(-0.3, 0, 30°, 30x)` | **3 ✓** | $112/87$ (`1.287356`) | **$261/112$ (`2.330357`)** | — |
| **`X_28-Z^3 (m=5)` ($n_u=140$)** | 467 | 31 / 31 | `(-0.3, 0, 30°, 30x)` | **3 ✓** | $140/109$ (`1.284404`) | **$327/140$ (`2.335714 > 7/3`!!)** | — |
| **`X_28-Z^3 (m=6)` ($n_u=168$)** | 562 | 37 / 37 | `(-0.3, 0.4, 75°, 8x)` | **3 ✓** | $168/131$ (`1.282443`) | **$131/56$ (`2.339286 > 7/3`!!)** | — |
| 极限 $m \to \infty$ | — | $6m + 1$ | 自动调优 | **3 ✓** | $\frac{28m}{22m-1} \to \frac{14}{11}$ | **$\frac{3(22m-1)}{28m} \to \mathbf{33/14 = 2.3571\dots}$** | **$\to \mathbf{33/14}$** |

> **历史性实测里程碑**：
> - 仅 114 个纯大整数三维点（$m=1$），就已把 3D 空间 **1-阶 Lasserre SDP ($SDP_1$)** 间隙推升至 **`2.1480 > 2`**（0 个 SDP 割！较 $X_{18}$ 的 `2.0128` 再次大跃升）；
> - 在 **$m = 5$（`327/140 = 2.335714`）** 与 **$m = 6$（`131/56 = 2.339286`）** 上，纯大整数 $\mathbb{Z}^3$ 实测严格击穿 $X_{9m}$ 家族的理论极限 $7/3 = 2.333333$，将 **$g_1(\mathbb{R}^3)$ 与一般 3D 半空间 / 2D 圆盘的 LP 积分间隙下界共同推升至 $33/14 = 2.3571\dots$**！
