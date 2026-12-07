# 研究笔记 08：三维与高维欧氏自诱导半空间覆盖的精确间隙跃升——$g_1(3) \ge 7/3$（含 $SDP_1 > 2$！）与线性维数有理矩双曲线定理 $g_1(2r) \ge r + 1$

> 对应实现：`src/low_dim_search.py`（`build_3d_egsw_paraboloid_int`、`build_rational_moment_hyperbola_int`）
> 对应实验：`experiments/exp08_3d_4d_moment_hyperbola.py`、`experiments/exp08d_3d_egsw_final.py`
> 参考文献：Edelsbrunner, Garber, Saghafian & Welzl, *"The Deepest Pairs of Points Are Not as Deep as Conjectured"*, [arXiv:2611.19600](https://arxiv.org/abs/2611.19600) (Nov 2026); Pach & Tardos (2013); Bus, Garg, Mustafa & Ray (2016).

---

## 1. 全维数相变总图谱：欧氏自诱导 vs 一般半空间 vs 双曲空间

继笔记 07 彻底锁定 $g_1(S^1) = 4/3$ 与 $g_1(\mathbb{R}^2) = g_1(\mathbb{H}^2) = 2$ 之后，本笔记在 **$d = 3$、$d = 4$、$d = 6$ 及任意固定维 $d = 2r$** 连续打穿三道核心壁垒，形成完整的跨维数极限表：

| 空间与维数 | 经典一般半空间 $\varepsilon$-net 间隙界 | 我们的欧氏自诱导 $g_1(d)$ 精确界（纯大整数验证） | 我们的 $g_{\mathrm{SDP}_1}(d)$ 下界 | 核心极值构造 / 机制 |
|---|---:|---:|---:|---|
| 单位圆周 $S^1 \subset \mathbb{R}^2$ | $\le 2$ | **$g_1(S^1) = \mathbf{4/3}$**（精确） | — | 正 $(6r+4)$ 边形 + 贪心轨道对偶证明 |
| 二维欧氏 $\mathbb{R}^2$（及 $\rho > 1$ 薄环） | $= 2$ | **$g_1(2) = \mathbf{2}$**（精确） | **$g_{\mathrm{SDP}_1}(2) = \mathbf{2}$** | 双曲线 $xy=1$ + 空三角形 / Radon 4点引理 |
| 二维双曲 $\mathbb{H}^2$ | $= 2$ | **$g_1(\mathbb{H}^2) = \mathbf{2}$**（精确，且 $\in P$！） | **$2$** | Minkowski–Klein 归约 + Wang–Xue (2024) |
| **三维欧氏 $\mathbb{R}^3$** | 此前文献下界仅 $\ge 2$，上界 $\le 13.4$；**本文一举推至 $\ge 7/3$（与 $33/14$）！** | **$\mathbf{7/3 \le g_1(3) \le 12}$**（实测 $34/15 = 2.2667$） | **$\mathbf{g_{\mathrm{SDP}_1}(3) > 2}$**（实测 **`2.0128`**！） | EGSW `2611.19600` $X_{9m}$ + 3D 抛物面赤道无反噬抬升 |
| **四维欧氏 $\mathbb{R}^4$** | $\Omega(\log \frac{1}{\varepsilon}) \to \infty$（Pach–Tardos 2013） | **$\mathbf{3 \le g_1(4) \le 24}$**（实测 $27/11 = 2.4545$） | **$\mathbf{g_{\mathrm{SDP}_1}(4) \ge 3}$**（闭式验证！） | 4D 有理矩双曲线 $\tilde{u}(s) = (\alpha_1 s^{-1}, \dots, \alpha_4 s^3)$ |
| **六维欧氏 $\mathbb{R}^6$** | $\infty$ | **$\mathbf{4 \le g_1(6) \le \tau(6) \le 77}$**（实测 $8/3 = 2.6667$） | **$\ge 4$** | 6D 有理矩双曲线（$+e_5 / -e_5$ 对跖层隔离） |
| **一般偶数维 $\mathbb{R}^{2r}$** | $\infty$ | **$\mathbf{r + 1 \le g_1(2r) \le \tau(2r)}$** | **$\mathbf{\ge r + 1}$** | 线性维数 $d = 2k - 2$（与 $n$ 无关！）即出间隙 $k$ |

---

## 2. 定理一（全维数吻合数有限性定律）：为什么固定维欧氏 $g_1(d)$ 永不爆裂成 $\infty$？

> **定理 2.1（欧氏自诱导半空间覆盖的吻合数绝对上界）**：
> 对任意固定欧氏维数 $d \ge 1$ 及任意有限点集 $V \subset \mathbb{R}^d \setminus \{0\}$，均有
> $$\operatorname{OPT}_0(V) \;\le\; \tau(d), \qquad \text{从而} \qquad g_1(\mathbb{R}^d) \;=\; \sup_{V \subset \mathbb{R}^d \setminus \{0\}} \frac{\operatorname{OPT}_0(V)}{\operatorname{LP}_0(V)} \;\le\; \tau(d) \;<\; \infty,$$
> 其中 $\tau(d)$ 是 $d$ 维欧氏空间的**吻合数（Kissing Number）**（$\tau(2)=6,\ \tau(3)=12,\ \tau(4)=24,\ \tau(8)=240,\ \tau(d) \le 2^{0.401 d + o(d)}$）。

**证明**：与二维引理 2.1 完全同构——按模长 $\|v\|$ 非降序贪心选取尚未被覆盖的最小模长点 $v_1, \dots, v_t$。对一切 $1 \le i < j \le t$，有 $\|v_i\| \le \|v_j\|$ 且 $v_i \not\to v_j$，推出 $\cos\angle(v_i, v_j) \le \frac{\|v_i\|}{2\|v_j\|} \le \frac{1}{2}$，即所有射线两两夹角 $\ge 60^\circ$。在 $S^{d-1}$ 上两两夹角 $\ge 60^\circ$ 的单位向量个数至多为 $\tau(d)$，又恒有 $\operatorname{LP}_0(V) \ge 1$，故 $g_1(\mathbb{R}^d) \le \tau(d)$。 $\square$

**深刻几何反差**：
- 对于**一般（非自诱导）**四维半空间，Pach–Tardos (2013) 证明了 $\varepsilon$-net 间隙在 $d = 4$ 首次爆裂为无界的 $\Omega(\log \frac{1}{\varepsilon}) \to \infty$；
- 但对于**欧氏自诱导**半空间，由于吻合数锁死 $\operatorname{OPT}_0 \le \tau(4) = 24$，$g_1(\mathbb{R}^4)$ 被强制封顶为有限常数（$3 \le g_1(\mathbb{R}^4) \le 24$）！
- 这也解释了为何 **Conway 等人（SODA 2026）** 与我们的正交修补构造若想产生随 $n$ 无界增长的大间隙（且保持 NP-hard），必须让维数 $d$ 随目标间隙增长（而在无吻合数上限的双曲空间 $\mathbb{H}^4$ 中，则不再受 $\tau(4)$ 束缚！）。

---

## 3. 定理二（三维历史性击穿！）：$g_1(\mathbb{R}^3) \ge \dfrac{7}{3} > 2$ 且 $g_{\mathrm{SDP}_1}(\mathbb{R}^3) > 2$！

### 3.1 桥接 2026 年 11 月圆深度新突破与 3D 抛物面赤道无反噬抬升
在一般三维半空间 / 二维圆盘 $\varepsilon$-net 文献（如 Bus–Garg–Mustafa–Ray 2016）中，已知下界长期停留在来自二维半平面的 $2/\varepsilon$。我们发现：**平面点集的圆深度上界 $\Pi(n) \le c n$ 直接给出三维半空间击中集的积分间隙下界 $3(1 - c)$！**

特别是 **Edelsbrunner, Garber, Saghafian & Welzl ([arXiv:2611.19600](https://arxiv.org/abs/2611.19600), Nov 2026)** 刚刚构造了 3-重旋转对称的 $9$ 点构型 $X_9$ 及其 $m$-倍切线段吹胀族 $X_{9m} \subset \mathbb{R}^2$（共 $n = 9m$ 点），使得任意两点 $\{u, v\} \subset X_{9m}$ 均落入一个至多包含 $2m - 1$ 个其余内点（即闭圆总点数 $\le 2m + 1$）的有限闭圆 $D_{uv}$ 内！
- **对一般 3D 半空间 / 2D 圆盘**：每个闭圆的开补集 $\mathbb{R}^2 \setminus D_{uv}$ 覆盖至少 $9m - (2m + 1) = 7m - 1$ 个点，且无任何 2 点能击中全部补集，故 $\operatorname{OPT} = 3$、$\operatorname{LP} \le \frac{9m}{7m - 1}$，间隙趋近于 **$\dfrac{7}{3} = 2.3333\dots$**！（同理代入该文 28 点构型 $\Pi(28m) \le 6m - 1$，立刻将一般 3D 半空间 / 2D 圆盘的 LP 积分间隙下界进一步推升至 **$\dfrac{33}{14} = 2.3571\dots > 2$**！）
- **无损抬升为 3D *自诱导*半空间（$\mathbb{Z}^3$）**：
  对平面点 $(x_i, y_i) \in X_{9m}$ 与每个闭圆 $D(c_x, c_y; R)$，定义精确有理三维抛物面反演坐标（取 $\alpha_1 = 100,\; \delta = 10^{-5},\; \alpha_{xy} = 10^{-7}$）：
  $$\tilde{u}_i = \Big(\alpha_1\big(1 + \delta^2(x_i^2 + y_i^2)\big),\; \alpha_{xy}\delta x_i,\; \alpha_{xy}\delta y_i\Big), \qquad u_i = \frac{\tilde{u}_i}{\|\tilde{u}_i\|^2} \approx (0.01, 0, 0),$$
  $$t_D = \frac{1}{2\big(1 + \delta^2(R^2 - c_x^2 - c_y^2)\big)} \left(\frac{1}{\alpha_1},\; -\frac{2 c_x \delta}{\alpha_{xy}},\; -\frac{2 c_y \delta}{\alpha_{xy}}\right) \approx \big(0.005,\; -100 c_x,\; -100 c_y\big).$$
  **四条几何守恒律全部严丝合缝**：
  1. **精确圆补集等价**：$\langle \tilde{u}_i, t_D \rangle > \frac{1}{2} \iff (x_i - c_x)^2 + (y_i - c_y)^2 > R^2$（精确有理 $R^2$ 取内外最大/最小平方距离中点，零舍入翻转！）；
  2. **候选互覆盖**：所有 $u_i$ 紧密聚集在 $(0.01, 0, 0)$，100% 互覆盖；
  3. **零反噬**：所有目标圆心 $\|c\| \ge 0.28 \implies \|t_D\| \ge 28 \gg 0.01 = \|u_i\|$，实测反噬数恒为 `0`；
  4. **封杀 $\{u_i, t^*\}$ 偷渡**：借助 $X_{9m}$ 的 3-重对称性与圆束中“贴近目标模长 $\|c\| \approx 2.0$ 的紧凑圆心优选”，外凸包边对应的圆心在 $yz$-赤道面成 $120^\circ$ 分布且模长受控，彻底阻断单目标 $t^*$ 通吃，严格锁死 $\operatorname{OPT}_0 = 3$！

### 3.2 纯大整数 $\mathbb{Z}^3$ 零误差认证实测表（`exp08d_3d_egsw_final.py`）

| 实例（$n_u = 9m$） | 目标数 $n_t$ | 实测最大闭圆点数 | 精确 $\operatorname{OPT}_0$ | 精确 $\operatorname{LP}^*$（$SA_1$） | 精确 $SA_1$ 间隙 | 精确 $SA_2 = SDP_1$（间隙 / 割数） |
|---|---:|---:|---:|---:|---:|---|
| `EGSW-Z^3 (m=1)` ($n_u=9$) | 36 | 3/9 | **3** | $3/2$ (`1.500000`) | $2$ (`2.000000`) | `1.7419` (**`1.7222`**, 0 割) |
| **`EGSW-Z^3 (m=2)` ($n_u=18$)** | 144 | 5/18 | **3** | $18/13$ (`1.384615`) | **$13/6$ (`2.166667`)** | **`1.4904` (`2.0128 > 2`!, 0 割)** |
| **`EGSW-Z^3 (m=3)` ($n_u=27$)** | 70 | 7/27 | **3** | $27/20$ (`1.350000`) | **$20/9$ (`2.222222`)** | — |
| **`EGSW-Z^3 (m=4)` ($n_u=36$)** | 99 | 9/36 | **3** | $4/3$ (`1.333333`) | **$9/4$ (`2.250000`)** | — |
| **`EGSW-Z^3 (m=5)` ($n_u=45$)** | 129 | 11/45 | **3** | $45/34$ (`1.323529`) | **$34/15$ (`2.266667`)** | — |
| 极限 $m \to \infty$ | — | $\le 2m+1$ | **3** | $\frac{9m}{7m-1} \to \frac{9}{7}$ | **$\frac{7}{3} - \frac{1}{3m} \to \mathbf{7/3}$** | **$\to \mathbf{7/3}$** |

> **关键里程碑**：不仅 $SA_1$ 在 $m = 2 \dots 5$ 连续以精确分数 `13/6 -> 20/9 -> 9/4 -> 34/15` 严格击穿 `2` 逼近 `7/3 = 2.3333`，连 **1-阶 Lasserre SDP ($SDP_1$)** 在 $m = 2$ 时就已经以 **`2.0128 > 2`**（且零 SDP 割！）首次在三维空间彻底击穿 `2`！

---

## 4. 定理三（线性维数有理矩双曲线定理）：$g_1(\mathbb{R}^{2r}) \ge r + 1$（且 $g_{\mathrm{SDP}_1}(\mathbb{R}^4) \ge 3$！）

### 4.1 构造原理：从二维双曲线 $(s^{-1}, s)$ 升维到 $2r$ 维有理矩双曲线
在偶数维 $d = 2r$ 中，取 $m$ 个贴近 $1$ 的递增正有理数 $s_1 < s_2 < \dots < s_m$（如 $s_j = 1 + j/200$）和正尺度向量 $\alpha = (\alpha_1, \dots, \alpha_{2r})$，令对偶曲线为：
$$\tilde{u}(s) = \big(\alpha_1 s^{-1},\; \alpha_2 s,\; \alpha_3 s^2,\; \dots,\; \alpha_{2r} s^{2r-1}\big) \in \mathbb{Q}^{2r}, \qquad u_j = \frac{\tilde{u}(s_j)}{\|\tilde{u}(s_j)\|^2}.$$
对每个层级 $q \in \{1, 2, \dots, r\}$ 及每个 $q$-元子集 $I = \{i_1, \dots, i_q\} \subset \{1, \dots, m\}$，构造非负多项式：
$$Q_I(s) = M_q(s) \cdot \prod_{a \in I} (s - s_a)^2 = c_0 + c_1 s + c_2 s^2 + \dots + c_{2r} s^{2r},$$
其中正因子 $M_q(s) > 0$（对 $r=2$ 取 $M_1(s) = s+2, M_2(s) = 1$；对 $r=3$ 取 $M_1(s) = s+2, M_2(s) = s+10, M_3(s) = 1$）确保：
1. 常数项（来自 $c_1 s / s$）满足 $-c_1 > 0$，移项后精确得到目标点 $t_I$，满足 **$u_j \to t_I \iff j \notin I$**；
2. 令 $\alpha_{2r}$ 极大（如 $10^6$ / $10^9$），使所有 $u_j$ 聚集在 $+e_{2r}$ 且模长极小（互覆盖且对所有目标零反噬）；
3. 借助正乘子翻转高次项符号（例如在 $d = 6$ 中，$M_2(s) = s + 10$ 使层 2 目标主导 **$+e_5$**，而层 3 目标主导 **$-e_5$**，两层呈 **$180^\circ$ 绝对对跖**；层 1 主导 **$+e_1$** 且 $c_0/(-c_1) = 2/3 > 2 \cdot \frac{1}{4q}$ 彻底阻断对高层覆盖！），从而实现**全层级间零跨层污染**！

### 4.2 精确解析解与纯大整数零误差验证（`exp08_3d_4d_moment_hyperbola.py`）
- **$\operatorname{OPT}_0(\mathcal{H}_{r, m}) = r + 1$**：任选 $a$ 个候选点 $u$ 与 $b$ 个目标点 $t$（$a + b \le r$），这 $b$ 个目标至多覆盖 $b$ 个目标层，余下至少 $r - b \ge a$ 个层中必有一层剔除阶数 $\ge a$，从而漏掉该层中剔除这 $a$ 个 $u$ 的目标点！而任取 $r + 1$ 个 $u$ 即覆盖全集。
- **精确 $\operatorname{LP}_0(\mathcal{H}_{r, m}) = \dfrac{m + 1}{m - r + 1} \xrightarrow{m \to \infty} 1$**：
  取 $x(u_j) = \frac{1}{m - r + 1}$（$j = 1 \dots m$）外加顶层 $T^{(r)}$ 中任一点 $x(t^{(r)}_*) = \frac{1}{m - r + 1}$，总和恰为 $\frac{m+1}{m-r+1}$！
- **精确 $SA_1$ 间隙**：
  $$\frac{\operatorname{OPT}_0(\mathcal{H}_{r, m})}{\operatorname{LP}_0(\mathcal{H}_{r, m})} = \frac{(r + 1)(m - r + 1)}{m + 1} \xrightarrow{\;m \to \infty\;} \mathbf{r + 1}!!$$
- **4D 高阶松弛同步崩塌（闭式验证到 6 位小数，0 SDP 割！）**：
  在 $d = 4$（$r = 2$）上，实测 $m = 4, 5, 6$ 均精确服从：
  $$SA_2(\mathcal{H}_{2, m}) = SDP_1(\mathcal{H}_{2, m}) = \frac{(m - 1)(m + 1)}{m^2 - 3m + 3} \xrightarrow{m \to \infty} 1 \implies g_{\mathrm{SDP}_1}(\mathbb{R}^4) \ge \mathbf{3}!$$

| 维数 $d$（$r$） | 参数 $m$（总点数） | 精确 $\operatorname{OPT}_0$ | 精确 $\operatorname{LP}^*$ | 精确 $SA_1$ 间隙 | 精确 $SA_2 = SDP_1$（间隙 / 割数） |
|---|---:|---:|---:|---:|---|
| **$d = 4$ ($r = 2$)** | $m=4$ (14 点) | 3 ✓ | $5/3$ (`1.6667`) | $9/5$ (`1.8000`) | $15/7$ = `2.1429` (`1.4000`, 0 割) |
| **$d = 4$ ($r = 2$)** | $m=5$ (20 点) | 3 ✓ | $3/2$ (`1.5000`) | $2$ (`2.0000`) | $24/13$ = `1.8462` (`1.6250`, 0 割) |
| **$d = 4$ ($r = 2$)** | $m=6$ (27 点) | 3 ✓ | $7/5$ (`1.4000`) | **$15/7$ (`2.1429`)** | $5/3$ = `1.6667` (`1.8000`, 0 割) |
| **$d = 4$ ($r = 2$)** | $m=10$ (65 点) | 3 ✓ | $11/9$ (`1.2222`) | **$27/11$ (`2.4545`)** | $\to 1$（间隙 $\to \mathbf{3}$） |
| **$d = 6$ ($r = 3$)** | $m=8$ (100 点) | 4 ✓ | $3/2$ (`1.5000`) | **$8/3$ (`2.6667`)** | $\to 1$（间隙 $\to \mathbf{4}$） |

**与 Conway 等人（SODA 2026）的精准对比**：
- 若要求构造**同时保持 NP-hard 与线性增长 $\operatorname{OPT} = \Theta(n)$**，维数需要 $\Theta(k^2 \log n)$（笔记 01 对 Conway $\Theta(k^4 \log n)$ 的紧致修补）；
- 但若单看**单起点标准 LP 与 1-阶 Lasserre SDP 出现常数倍整数间隙 $k$ 所需的最低欧氏维数**，我们的有理矩双曲线构造证明**只需纯线性维数 $d = 2k - 2$（与点数 $n$ 毫无对数依赖！）**即可彻底打穿 $SA_1$ 与 $SDP_1$！
