# 研究笔记 07：二维欧氏自诱导半空间覆盖的精确极限定理——推翻 $9/7$ 猜想，完整证明 $g_1(S^1) = 4/3$ 与 $g_1(\mathbb{R}^2) = 2$ 及单位圆周处的暴力相变

> 对应核心实现：`src/low_dim_search.py`（`build_2d_hyperbola_int`）
> 对应验证实验：`experiments/exp07_2d_extreme_probe.py`、`exp07b_2d_counterexample_anatomy.py`、`exp07c_2d_hyperbola_gap2.py`、`exp07d_2d_opt3_probe.py`、`exp07e_single_circle_audit.py`、`exp07f_verify_proof_lemmas.py`

---

## 1. 总览：三大完整自包含主定理（彻底终结二维猜想！）

在尝试正面证明笔记 05 提出的二维 $9/7$ 猜想时，我们通过“极端多尺度对抗探针 + 解析几何构造 + 从第一性原理出发的完全自包含上界证明”，不仅**彻底推翻了全平面与单圆周的 $9/7$ 猜想**，更一举将二维欧氏平面 $\mathbb{R}^2$ 上单起点自诱导半空间覆盖的精确积分间隙常数**彻底锁死到了小数点后无穷位**：

| 几何约束域（起点 $s = 0$，径向纵横比 $\rho = r_{\max}/r_{\min}$） | 精确 $SA_1$ 间隙上确界 | 极值实现族 | $SA_2$ / $SDP_1$ 残余间隙上确界 |
|---|---:|---|---:|
| **严格单圆周 $S^1$（$\rho = 1$），且锁定 $\operatorname{OPT}_0 = 3$** | **$\mathbf{9/7}$**（唯一可达） | 正七边形（$n=7, \operatorname{OPT}=3, \operatorname{LP}=7/3$） | $1.114$ |
| **严格单圆周 $S^1$（$\rho = 1$），任意 $\operatorname{OPT}_0 \in \{1..6\}$** | **$\mathbf{4/3}$**（不可达上确界） | 正 $(6r+4)$ 边形（$\operatorname{OPT}=4, \operatorname{LP}=\frac{6r+4}{2r+1} \to 3$） | $\to 1$?（待后续精查） |
| **任意薄圆环 $1 \le \|v\| \le \rho$（对任意 $\rho > 1$！）** | **$\mathbf{2}$**（不可达上确界） | 临界双曲线切线族 $\mathcal{H}_m$（仅偏离圆周 $0.09\%$ 即达 $40/21 = 1.905$！） | **$\mathbf{2}$**（$SA_2 = SDP_1 = \frac{m(m+1)}{m^2-m+1} \to 1$） |
| **全二维欧氏平面 $\mathbb{R}^2 \setminus \{0\}$（$\rho = \infty$）** | **$\mathbf{2}$**（精确等于一般 2D 半平面击中集上界！） | 同上 $\mathcal{H}_m$（$m=2$ 仅 4 点即达 $4/3$，$m=3$ 仅 6 点即达 $3/2$） | **$\mathbf{2}$**（零 SDP 割，矩矩阵天然半正定） |

**核心相变定律**：令 $g_1(2; \rho) = \sup\left\{ \frac{\operatorname{OPT}_0(V)}{\operatorname{LP}_0(V)} : V \subset \mathbb{R}^2 \setminus \{0\},\; \frac{\max_{v\in V}\|v\|}{\min_{v\in V}\|v\|} \le \rho \right\}$，则：
$$g_1(2; \rho) \;=\; \begin{cases} \dfrac{4}{3}, & \rho = 1 \quad (\text{严格单圆周 } S^1), \\[6pt] 2, & \forall\,\rho > 1 \quad (\text{任意薄圆环与全平面 } \mathbb{R}^2). \end{cases}$$
也就是说，在 $\rho = 1$ 处存在一道剧烈的**不连续几何相变断崖**：只要允许哪怕 $10^{-100}$ 的径向自由度，双曲线 $xy = 1$ 在临界点 $a^* = \sqrt{2 + \sqrt{3}}$（对应夹角恰好 $75^\circ - 15^\circ = 60^\circ$！）处的二阶曲率就能立刻打破单圆周上的一维角序单调性，使标准 LP 甚至 1-阶 Lasserre SDP 的整数间隙直接跃升至 $\mathbf{2}$！

---

## 2. 预备引理：二维欧氏平面恒满足 $\operatorname{OPT}_0(V) \le 6$

> **引理 2.1（$60^\circ$ 最近优先贪心上界）**：对任意有限点集 $V \subset \mathbb{R}^2 \setminus \{0\}$，均有 $\operatorname{OPT}_0(V) \le 6$；且等号成立的必要条件是 $V$ 的最小模层包含一个以原点为中心的正六边形。

**证明**：按模长非降序贪心构造覆盖集合 $S = \{v_1, \dots, v_t\}$：每步在尚未被已选点覆盖的剩余点中，挑选模长 $\|v_i\|$ 最小的点加入 $S$。对任意 $1 \le i < j \le t$，有 $\|v_i\| \le \|v_j\|$ 且 $v_i$ 未严格覆盖 $v_j$，故
$$2\langle v_i, v_j \rangle \le \|v_i\|^2 \implies \cos\angle(v_i, v_j) \le \frac{\|v_i\|}{2\|v_j\|} \le \frac{1}{2} \implies \angle(v_i, v_j) \ge 60^\circ.$$
在二维平面中，从原点出发两两夹角 $\ge 60^\circ$ 的射线至多 $6$ 条，故 $\operatorname{OPT}_0(V) \le |S| \le 6$。若 $|S| = 6$，则相邻夹角必全等于 $60^\circ$，从而上述不等式全取等号，推出 $\|v_1\| = \dots = \|v_6\|$，构成最小模正六边形。 $\square$

---

## 3. 定理一（严格单圆周 $S^1$ 的精确常数）：$g_1(S^1) = \dfrac{4}{3}$

将单位圆周 $S^1$ 的弧长放缩为 $6$，等同于圆环 $C = \mathbb{R} / 6\mathbb{Z}$。任意两点 $u, t \in V \subset C$ 满足 $u$ 严格覆盖 $t$ 当且仅当圆周距离 $d_C(u, t) < 1$（即圆心角 $< 60^\circ$）。此时覆盖关系对称，问题等价于周长 $6$ 的单位开圆弧支配集问题，记 $k = \operatorname{OPT}_0(V)$。

### 3.1 下界构造：正 $(6r + 4)$ 边形族逼近 $\frac{4}{3}$
对任意正整数 $r \ge 1$，取 $V_r$ 为 $S^1$ 上的正 $m = 6r + 4$ 边形顶点。相邻点圆周间距为 $\frac{6}{6r+4} = \frac{3}{3r+2}$。由于
$$r \cdot \frac{6}{6r+4} = \frac{6r}{6r+4} < 1 < \frac{6r+6}{6r+4} = (r+1)\cdot\frac{6}{6r+4},$$
每个顶点恰覆盖自身及左右各 $r$ 个邻居，共 $2r + 1$ 个点。
- **整数最优解**：$3(2r+1) = 6r+3 < 6r+4$，故 $3$ 点绝不够，而 $4(2r+1) \ge 6r+4$，于是 $\operatorname{OPT}_0(V_r) = 4$；
- **精确 LP 值**：由对称性，取 $x_u = \frac{1}{2r+1}$ 与 $y_t = \frac{1}{2r+1}$ 即得精确 $\operatorname{LP}_0(V_r) = \frac{6r+4}{2r+1}$；
- **精确间隙**：
  $$\frac{\operatorname{OPT}_0(V_r)}{\operatorname{LP}_0(V_r)} = \frac{4(2r+1)}{6r+4} = \frac{4}{3} - \frac{4}{3(6r+4)} \xrightarrow{\;r \to \infty\;} \frac{4}{3}.$$
注：当 $r = 4$（正 $28$ 边形）时恰好追平正七边形的 $9/7$；当 $r = 5$（正 $34$ 边形，间隙 $22/17 = 1.2941$）与 $r = 6$（正 $40$ 边形，间隙 $13/10 = 1.3000$，已在纯整数 `tests/test_exact_engine.py` 中精确验算）时直接击穿 $9/7$！

### 3.2 上界完全证明：贪心轨道对偶法证明所有 $V \subset S^1$ 恒满足 $\dfrac{\operatorname{OPT}_0(V)}{\operatorname{LP}_0(V)} < \dfrac{4}{3}$

**证明**：按 $k = \operatorname{OPT}_0(V) \in \{1, 2, 3, 4, 5, 6\}$ 分情况完全讨论：

1. **$k = 1$**：$\operatorname{LP}_0(V) = 1$，间隙 $= 1 < \frac{4}{3}$。
2. **$k = 2$**：声称 $\operatorname{LP}_0(V) = 2$（即必存在大小 $2$ 的 2-packing）。反证：若任意两点 $a, b \in V$ 均有公共覆盖点，则任意两点间圆周距离 $d_C(a, b) < 2$。
   - 若 $V$ 落在某个长度 $< 2$ 的闭弧 $[a, b]$ 内（$a, b \in V$），则 $\{a, b\}$ 的公共覆盖点 $u \in V$ 必落在 $(b-1, a+1)$ 内，从而 $u$ 覆盖整个 $[a, b] \supseteq V$，推出 $k = 1$，矛盾！
   - 若 $V$ 不落在任何长度 $< 2$ 的弧内，则在圆周上至少存在 3 点 $a < b < c$ 将圆周分为 3 段弧长 $g_1, g_2, g_3$（$g_1 + g_2 + g_3 = 6$），且每段弧长 $\le 4$（否则另两段之和 $< 2$，全部落入长度 $< 2$ 的弧中）。由 $d_C(a,b) = \min(g_1, 6-g_1) < 2$ 且 $g_1 \le 4$ 必得 $g_1 < 2$；同理 $g_2 < 2, g_3 < 2$，于是 $g_1 + g_2 + g_3 < 6$，矛盾！故 $k = 2 \implies \operatorname{LP}_0(V) = 2$，间隙 $= 1$。
3. **$k \ge 3$（贪心轨道对偶法）**：在圆周 $C = \mathbb{R}/6\mathbb{Z}$ 上定义逆时针贪心跳跃映射 $J : V \to V$：
   - 对任意 $t \in V$，令 $u(t) = \max\big(V \cap [t, t+1)\big)$（沿逆时针方向能覆盖 $t$ 的最远点）；
   - 令 $J(t) = \min\big(V \cap [u(t)+1, \infty)\big)$（沿逆时针方向在 $u(t)$ 覆盖区间之外的首个未覆盖点；因 $k \ge 3$，$u(t)$ 不可能覆盖全集，故 $J(t)$ 在 $(t, t+6)$ 内良定义）。

   由于 $V$ 有限，$J$ 必在 $V$ 内存在一条有向周期圈 $Z$（长度 $L \ge 2$）。易见当 $t$ 沿圆周逆时针移动时，$u(t)$ 与 $J(t)$ 均弱保持圆周循环序，因此 $J$ 在双射周期圈 $Z$ 上严格保循环序。将 $Z$ 按逆时针排为 $y_0 < y_1 < \dots < y_{L-1} < y_L = y_0 + 6$，则存在唯一常数步幅 $s \in \{1, \dots, L-1\}$（$\gcd(s, L) = 1$），使对每个 $i$ 均有 $J(y_i) = y_{i+s}$（下标按模 $L$ 展开至万有覆盖 $\mathbb{R}$）。我们验证以下两条核心不等式：
   - **（a）对偶下界 $\operatorname{LP}_0(V) \ge \dfrac{L}{s}$**：任取候选点 $w \in V$，其覆盖开弧 $A_w = (w-1, w+1)$ 长度为 $2 < 6$，故 $A_w \cap Z$ 是 $Z$ 中一段连续块 $\{y_i, y_{i+1}, \dots, y_{i+m-1}\}$（以 $y_i$ 为逆时针起点）。因为 $y_i \in (w-1, w+1)$，无论是 $w \in [y_i, y_i+1)$（由极大性得 $w \le u(y_i)$）还是 $w \in (y_i-1, y_i)$（直接有 $w < y_i \le u(y_i)$），均有
     $$w + 1 \le u(y_i) + 1 \le J(y_i) = y_{i+s},$$
     且因 $y_i$ 是 $A_w \cap Z$ 的逆时针起点，$y_{i+s}$ 不可能从左侧绕回落入 $(w-1, w)$。因此 $y_{i+s} \notin A_w$，从而 $|A_w \cap Z| \le s$。在 $Z$ 的每个点上赋对偶权 $y_z = \frac{1}{s}$（其余点为 $0$）即构成严格可行的对偶解，故 $\operatorname{LP}_0(V) \ge \frac{L}{s}$。
   - **（b）原始上界 $k \le \left\lceil \dfrac{L}{s} \right\rceil$**：令 $t = \lceil L / s \rceil$，从 $y_0$ 出发连跳 $t$ 步得到 $y_0 < y_s < \dots < y_{ts}$。因 $ts \ge L$，有 $y_{ts} \ge y_L = y_0 + 6$。由定义，每个 $u(y_{js})$ 覆盖 $[y_{js}, y_{(j+1)s}) \cap V$，故 $t$ 个点 $\{u(y_0), u(y_s), \dots, u(y_{(t-1)s})\}$ 覆盖整个 $[y_0, y_0+6) \cap V = V$，即 $k \le \lceil L / s \rceil$。

   结合（a）与（b）立刻收官所有 $k \ge 3$：
   - **若 $k \ge 4$**：由 $k \le \lceil L/s \rceil$ 得 $\frac{L}{s} > k - 1$，从而
     $$\frac{k}{\operatorname{LP}_0(V)} \le \frac{k}{L/s} < \frac{k}{k - 1} \le \frac{4}{3}!!$$
   - **若 $k = 3$**：
     - 当 $s = 1$：$L \ge 3 \implies \operatorname{LP}_0(V) \ge 3$，间隙 $= 1$；
     - 当 $s = 2$：由 $\gcd(2, L) = 1$ 且 $L/2 > 2$ 得 $L \ge 5 \implies \operatorname{LP}_0(V) \ge \frac{5}{2}$，间隙 $\le \frac{6}{5} < \frac{9}{7}$；
     - 当 $s \ge 3$：对每个 $i \in \{0, \dots, L-1\}$，因 $y_{i+s} = \min(V \cap [u(y_i)+1, \infty))$，其前驱 $y_{i+s-1} \in Z \subseteq V$ 必满足 $y_{i+s-1} < u(y_i) + 1 < y_i + 2$。对所有 $i = 0, \dots, L-1$ 求和：左端恰绕圆周 $s - 1$ 圈等于 $6(s - 1)$，右端严格小于 $2L$，故
       $$6(s - 1) < 2L \implies L \ge 3s - 2 \implies \operatorname{LP}_0(V) \ge \frac{L}{s} \ge 3 - \frac{2}{s} \ge 3 - \frac{2}{3} = \frac{7}{3}!$$
       从而当 $k = 3$ 时精确有 **$\dfrac{3}{\operatorname{LP}_0(V)} \le \dfrac{9}{7} < \dfrac{4}{3}$**（且 $9/7$ 仅在 $s=3, L=7$ 即正七边形型结构取到）！ $\blacksquare$

---

## 4. 定理二（全平面 $\mathbb{R}^2$ 及任意薄圆环的精确常数）：$g_1(2) = g_1(2; 1+\delta) = 2$

### 4.1 匹配下界：双曲线 $xy = 1$ 切线极值族 $\mathcal{H}_m$（同时击穿 $SA_1, SA_2, SDP_1$！）

在极反演对偶平面 $\tilde{u} = u / \|u\|^2$ 中，覆盖条件等价于
$$u \to t \iff \langle \tilde{u}, t \rangle > \frac{1}{2}.$$
对任意 $m \ge 2$，在第一象限双曲线 $xy = 1$ 上选取 $m$ 个递增有理参数 $a_1 < a_2 < \dots < a_m$（要求 $a_1 > a^* := \sqrt{2 + \sqrt{3}} \approx 1.93185$，且令 $a_m - a_1$ 足够小使 $\frac{a_m}{a_1} < 1.1$）：
- 令对偶点 $\tilde{u}_j = \left(a_j, \frac{1}{a_j}\right)$，对应原空间候选点：
  $$u_j = \frac{\tilde{u}_j}{\|\tilde{u}_j\|^2} = \frac{1}{a_j^2 + a_j^{-2}} \left(a_j,\; \frac{1}{a_j}\right), \qquad j = 1, \dots, m.$$
- 双曲线在 $\tilde{u}_i$ 处的切线为 $\frac{x}{a_i} + a_i y = 2$。由于对一切 $j \ne i$ 有 $\frac{a_j}{a_i} + \frac{a_i}{a_j} = 2 + \frac{(a_j - a_i)^2}{a_i a_j} > 2$，取精确正有理数
  $$\varepsilon = \frac{1}{2} \min_{j \ne i} \frac{(a_j - a_i)^2}{a_i a_j} > 0,$$
  令原空间目标点为内推后的切线法向：
  $$t_i = \frac{1}{4 + 2\varepsilon} \left(\frac{1}{a_i},\; a_i\right), \qquad i = 1, \dots, m.$$

**精确覆盖矩阵校验**（对一切 $a_1 > \sqrt{2 + \sqrt{3}}$ 且 $a_m - a_1$ 充分小）：
1. **$u_j \to t_i \iff j \ne i$**：直接计算 $\langle \tilde{u}_j, t_i \rangle = \frac{2 + (a_j - a_i)^2/(a_i a_j)}{4 + 2\varepsilon}$，当 $j = i$ 时等于 $\frac{2}{4 + 2\varepsilon} < \frac{1}{2}$；当 $j \ne i$ 时 $\ge \frac{2 + 2\varepsilon}{4 + 2\varepsilon} > \frac{1}{2}$！
2. **$u_j \to u_i$ 恒成立**（对一切 $i, j$）：因所有 $u_j$ 几乎同向且模长比接近 $1$，夹角接近 $0^\circ$，全部互覆盖；
3. **$t_i \to t_k$ 恒成立**（对一切 $i, k$）：同理所有 $t_i$ 几乎同向且模长比接近 $1$，全部互覆盖；
4. **$t_i \not\to u_j$ 恒成立（彻底杜绝自诱导反噬！）**：因为 $2\langle t_i, u_j \rangle \approx \frac{1}{a^2 + a^{-2}}$ 而 $\|t_i\|^2 \approx \frac{a^2 + a^{-2}}{16}$，故
   $$t_i \not\to u_j \iff (a^2 + a^{-2})^2 > 16 \iff a^2 + a^{-2} > 4 \iff a > \sqrt{2 + \sqrt{3}} = a^*!!$$
   **奇迹就发生在临界点 $a \to (a^*)^+$ 处**：此时 $\|u_j\| = (a^2 + a^{-2})^{-1/2} \to \frac{1}{2}$ 且 $\|t_i\| = \frac{1}{4}(a^2 + a^{-2})^{1/2} \to \frac{1}{2}$，故**径向纵横比 $\rho = r_{\max}/r_{\min} \to 1^+$**（实测 `exp07f` 中在 $m = 20$ 时 $\rho = 1.000922$，仅偏离单圆周 $0.092\%$，即精确实现 $\operatorname{OPT}=2, \operatorname{LP}=21/20$，间隙 $= 40/21 = 1.904762$！），此时 $u$ 簇位于 $15^\circ$、$t$ 簇位于 $75^\circ$，两簇夹角恰为 $60^\circ$！

**由此得到 $\mathcal{H}_m$ 的全部精确解（已在 `exp07c` 与 `exp07e` 中纯大整数零误差验算）**：
- **$\operatorname{OPT}_0(\mathcal{H}_m) = 2$**：任一 $u_i$ 漏掉 $t_i$，任一 $t_i$ 漏掉全部 $u_1 \dots u_m$，故单点不可行；而 $\{u_1, u_2\}$ 覆盖全体 $2m$ 点。
- **精确 $\operatorname{LP}_0(\mathcal{H}_m) = \dfrac{m + 1}{m}$**：
  - 原始可行解：令 $x(u_1) = \dots = x(u_m) = \frac{1}{m}$，$x(t_1) = \frac{1}{m}$（其余 $0$），总和 $\frac{m+1}{m}$；
  - 对偶可行解：令 $y(u_1) = \frac{1}{m}$，$y(t_1) = \dots = y(t_m) = \frac{1}{m}$（每列 $u_j$ 覆盖 $u_1$ 与 $m-1$ 个 $t_i$，和 $= 1$；每列 $t_k$ 覆盖 $m$ 个 $t_i$，和 $= 1$），总和 $\frac{m+1}{m}$！
  - 故 **$\dfrac{\operatorname{OPT}_0(\mathcal{H}_m)}{\operatorname{LP}_0(\mathcal{H}_m)} = \dfrac{2m}{m + 1} = 2 - \dfrac{2}{m + 1} \xrightarrow{m \to \infty} 2$**！
- **高阶松弛同步崩塌（$SA_2$ 与 $SDP_1$ 闭式定理）**：
  将 $t_1, \dots, t_m$ 约简为一个代表候选 $t^*$ 后，问题有 $m + 1$ 个对称变量 $x_{u_1}, \dots, x_{u_m}, x_{t^*}$：覆盖全部 $u$ 需 $\sum_{j=1}^m x_{u_j} \ge 1$，覆盖每个 $t_i$ 需 $\sum_{j \ne i} x_{u_j} + x_{t^*} \ge 1$。在对称 2-阶 Sherali–Adams（$x_v = p$ 对 $m$ 个 $u$ 变量，$x_{t^*} = q$；对任意目标 $t_i$ 与候选 $u_i$ 相乘得 $\sum_{j \ne i} y_{u_i u_j} + y_{u_i t^*} \ge x_{u_i}$）与 1-阶 Lasserre 矩矩阵约束下，取 $y_{u_i u_j} = \alpha, y_{u_i t^*} = \beta$ 可解析解得：
  $$SA_2(\mathcal{H}_m) \;=\; SDP_1(\mathcal{H}_m) \;=\; \frac{m(m + 1)}{m^2 - m + 1},$$
  且对应 $(m+2) \times (m+2)$ 矩矩阵天然半正定（`exp07e` 实测 $m = 2, 3, 4, 5, 6, 7$ 均与闭式吻合到 6 位小数且 SDP 割数为 `0`！），故甚至 **1-阶 Lasserre SDP 在二维极薄圆环上的整数间隙也精确趋近于 $2$**：
  $$\frac{\operatorname{OPT}_0(\mathcal{H}_m)}{SDP_1(\mathcal{H}_m)} \;=\; \frac{2(m^2 - m + 1)}{m(m + 1)} \xrightarrow{\;m \to \infty\;} 2!!$$

---

### 4.2 精确上界完全自包含证明：对一切有限 $V \subset \mathbb{R}^2 \setminus \{0\}$，恒有 $\dfrac{\operatorname{OPT}_0(V)}{\operatorname{LP}_0(V)} \le 2$

> **定理 4.1（一般二维开半平面击中集 2-倍精确上界）**：
> 设 $P \subset \mathbb{R}^2$ 为有限点集，带严格正权 $x : P \to \mathbb{R}_{>0}$，总权 $W = \sum_{p \in P} x_p > 0$。设 $\mathcal{H}$ 为 $\mathbb{R}^2$ 中一族开半平面，满足对每个 $H \in \mathcal{H}$ 均有 $x(H \cap P) \ge 1$。记 $k = \operatorname{OPT}(P, \mathcal{H})$ 为击中全部 $H \in \mathcal{H}$ 所需的最小子集 $S \subseteq P$ 的大小。则：
> $$\frac{k}{W} \;\le\; 2 \qquad (\text{且对一切 } k \ne 3 \text{ 严格有 } k < 2W).$$

**推论（直接蕴含 $g_1(2) \le 2$）**：对任意有限 $V \subset \mathbb{R}^2 \setminus \{0\}$，取最优分数解 $x^*$（总权 $W = \operatorname{LP}_0(V)$），令 $P = \{ \tilde{u} = u / \|u\|^2 : u \in \operatorname{supp}(x^*) \}$ 并带正权 $x_{\tilde{u}} = x^*_u > 0$，令 $\mathcal{H} = \{ \tilde{H}^+(t) : t \in V \}$。则 $\operatorname{OPT}_0(V) \le \operatorname{OPT}(P, \mathcal{H}) \le 2W = 2\operatorname{LP}_0(V)$！

**定理 4.1 的完整、零黑盒、100% 自包含证明**：

分 $k = 1, 2$、$k = 3$ 与 $k \ge 4$ 三段完全封闭证明：

#### 第一段：$k = 1$ 与 $k = 2$
- 若 $k = 1$：因 $\mathcal{H}$ 非空，有 $W \ge x(H \cap P) \ge 1$，故 $k/W \le 1 < 2$。
- 若 $k = 2$：必有 $W > 1$（若 $W \le 1$，因每个 $p \in P$ 权严格为正，任何满足 $x(H \cap P) \ge 1$ 的开半平面必包含整个 $P$，故任取单点即可击中全部 $\mathcal{H}$，推出 $k \le 1$，矛盾）。从而 $k/W = 2/W < 2$。

#### 第二段：$k = 3$（6 行“空三角形引理”证明 $W < \frac{3}{2} \implies k \le 2$）
反证：假设 $W < \frac{3}{2}$ 且 $k \ge 3$。令 $\delta := W - 1 \in (0, \frac{1}{2})$，则 $3\delta = 3W - 3 < W$。
1. 对每个单位方向 $u \in S^1$，定义 $h(u) = \inf \{ c \in \mathbb{R} : x(\{z \in P : \langle z, u \rangle < c\}) \ge 1 \}$。因为 $P$ 有限，开半平面 $\{ \langle z, u \rangle < c \}$ 权重 $\ge 1$ 当且仅当 $c > h(u)$；且在临界处，开半平面 $U(u) := \{ \langle z, u \rangle > h(u) \}$ 的权重满足 $x(U(u)) \le \delta$。
2. 定义紧致凸集（核）$Q := \bigcap_{u \in S^1} \{ z \in \mathbb{R}^2 : \langle z, u \rangle \le h(u) \}$。任取 3 个方向 $u_1, u_2, u_3$，有 $x(U(u_1) \cup U(u_2) \cup U(u_3)) \le 3\delta < W$，故 $P$ 中至少有一点落入 $\bigcap_{i=1}^3 \{ \langle z, u_i \rangle \le h(u_i) \}$。由二维紧致 Helly 定理得 **$Q \ne \emptyset$**。
3. 任取一点 $o \in Q$。由定义，对每个 $H \in \mathcal{H}$ 均有 **$o \in H$**（且 $o \in \operatorname{conv}(P)$）。
   - 若 $o \in P$，则 $\{o\}$ 击中全部 $\mathcal{H}$（$k = 1$，矛盾）；
   - 若 $o$ 落在某条线段 $\overline{ab}$（$a, b \in P$）上，则因补集 $H^c$ 凸且 $o \notin H^c$，不可能同时有 $a, b \in H^c$，故 $\{a, b\}$ 击中全部 $\mathcal{H}$（$k \le 2$，矛盾）。
4. 否则，由 Carathéodory 定理，存在以 $P$ 中三点为顶点的三角形内含 $o$。在所有包含 $o$ 的此类三角形中，取**面积最小**的一个 $\triangle(a, b, c)$。声称 $\triangle(a, b, c) \cap P = \{a, b, c\}$（无其他内点或边上点）：否则若存在 $p \in (P \setminus \{a,b,c\}) \cap \triangle(a,b,c)$，则 $o$ 或落在 $\overline{pa}, \overline{pb}, \overline{pc}$ 之一上（立得 $k \le 2$，矛盾），或落在更小面积的子三角形 $\triangle(p,a,b), \triangle(p,b,c), \triangle(p,c,a)$ 之一内（与面积最小性矛盾）。
5. 因 $k \ge 3$，三对顶点 $\{a,b\}, \{b,c\}, \{c,a\}$ 均未能击中全部 $\mathcal{H}$，故存在开半平面 $H_1, H_2, H_3 \in \mathcal{H}$ 分别漏掉 $\{a,b\}, \{b,c\}, \{c,a\}$。记其闭补集 $C_i := H_i^c$，则每个 $C_i$ 满足 $x(C_i) \le \delta$、$o \notin C_i$，且 $C_1 \supseteq \overline{ab}, C_2 \supseteq \overline{bc}, C_3 \supseteq \overline{ca}$。
6. 任取点 $p \in P$：因 $p \notin \operatorname{int}(\triangle abc)$，从 $o$ 出发经 $p$ 的射线必在到达 $p$ 之前（或恰在 $p$ 处）穿过 $\triangle abc$ 的某条边（不妨设交于 $m \in \overline{ab} \subseteq C_1$）。因 $o \notin C_1$、$m \in C_1$ 且 $C_1$ 为半平面，射线自 $m$ 向外整体落入 $C_1$，故 $p \in C_1$。由此推出 **$P \subseteq C_1 \cup C_2 \cup C_3$**，两边取权重和即得：
   $$W = x(P) \le x(C_1) + x(C_2) + x(C_3) \le 3\delta = 3W - 3 < W, \quad \text{矛盾！}$$
故 $k = 3 \implies W \ge \frac{3}{2} \implies \frac{k}{W} \le 2$！

#### 第三段：$k \ge 4$（8 行“最大面积 + Radon 四点与对角线分离引理”证明 $k < 2W$）
在所有最小大小击中集 $S \subseteq P$（$|S| = k \ge 4$）中，选取使凸包面积 $\operatorname{Area}(\operatorname{conv}(S))$ **最大**的一个 $S = \{s_1, \dots, s_k\}$。

1. **严格凸位置**：$S$ 中任一点 $s_i$ 不可能落入 $\operatorname{conv}(S \setminus \{s_i\})$（否则任何含 $s_i$ 的开半平面必含 $S \setminus \{s_i\}$ 中至少一点，导致 $S \setminus \{s_i\}$ 仍是大小为 $k-1$ 的击中集，矛盾！）。因此 $S$ 的 $k$ 个点无三点共线，构成严格凸 $k$ 边形 $\operatorname{conv}(S)$ 的全部 $k$ 个顶点，且 $\operatorname{Area}(\operatorname{conv}(S)) > 0$。
2. **见证开半平面**：由极小性，对每个 $i \in \{1, \dots, k\}$ 存在开半平面 $H_i \in \mathcal{H}$ 使 **$H_i \cap S = \{s_i\}$**（且 $x(H_i \cap P) \ge 1$）。
3. **核心断言（无三重覆盖）**：*没有任何点 $p \in P$ 可以同时落入三个不同的见证半平面 $H_i, H_j, H_\ell$（$1 \le i < j < \ell \le k$）！*

   **断言证明**：反设存在 $p \in P \cap H_i \cap H_j \cap H_\ell$（显见 $p \notin \{s_i, s_j, s_\ell\}$）。对平面四点 $\{p, s_i, s_j, s_\ell\}$ 应用 **Radon 定理**，必存在非空不相交划分 $A \sqcup B$ 使 $\operatorname{conv}(A) \cap \operatorname{conv}(B) \ne \emptyset$：
   - **情况 (i) $(2, 2)$ 交叉划分**（如 $\overline{p s_i} \cap \overline{s_j s_\ell} \ne \emptyset$）：不可能！因为 $p, s_i \in H_i$（故 $\overline{p s_i} \subseteq H_i$）而 $s_j, s_\ell \in H_i^c$（故 $\overline{s_j s_\ell} \subseteq H_i^c$），两者完全不相交；其余两种 $(2,2)$ 配对分别被 $H_j, H_\ell$ 排除。
   - **情况 (ii) 某顶点落入外三角形**（不妨设 $s_i \in \triangle(p, s_j, s_\ell)$）：
     - 首先，对任意 $H \in \mathcal{H}$，若 $H \cap S = \{s_i\}$，由 $s_i \in \triangle(p, s_j, s_\ell)$ 且 $s_j, s_\ell \notin H$ 必得 $p \in H$；故替换集合 $S' := (S \setminus \{s_i\}) \cup \{p\}$ 仍是大小为 $k$ 的合法击中集！
     - 其次，因 $s_i$ 是严格凸多边形 $\operatorname{conv}(S)$ 的极端顶点且 $p \ne s_i$，必有 $p \notin \operatorname{conv}(S)$。又因 $s_i \in \triangle(p, s_j, s_\ell) \subseteq \operatorname{conv}(S')$，有真包含 $\operatorname{conv}(S) \subsetneq \operatorname{conv}(S')$，由于 $\operatorname{conv}(S)$ 有非空内点，加入外部点 $p$ 严格增大凸包面积：$\operatorname{Area}(\operatorname{conv}(S')) > \operatorname{Area}(\operatorname{conv}(S))$，与 $S$ 的最大面积选取矛盾！
   - **情况 (iii) $p$ 落入内三角形 $\triangle(s_i, s_j, s_\ell)$**：
     因 **$k \ge 4$**，凸 $k$ 边形 $S$ 至少还有第四个顶点 $s_m \in S \setminus \{s_i, s_j, s_\ell\}$。不妨按 $\partial\operatorname{conv}(S)$ 的循环序将 $\{i, j, \ell\}$ 重标为 $(s_i, s_m, s_j, s_\ell)$。考虑凸四边形 $s_i s_m s_j s_\ell$ 的对角线 $\overline{s_m s_\ell}$：直线 $\overleftrightarrow{s_m s_\ell}$ 与三角形 $\triangle(s_i, s_j, s_\ell)$ 的交恰为线段 $\overline{q s_\ell} \subseteq \overline{s_m s_\ell}$（其中 $q = \overline{s_m s_\ell} \cap \overline{s_i s_j}$），将 $\triangle(s_i, s_j, s_\ell)$ 分为含 $s_i$ 与含 $s_j$ 的两闭半片：
     - 若 $p$ 位于 $s_i$ 一侧（含线段 $\overline{q s_\ell}$），则线段 $\overline{p s_j} \subseteq \triangle(s_i, s_j, s_\ell)$ 必与 $\overline{q s_\ell} \subseteq \overline{s_m s_\ell}$ 相交；但 $s_m, s_\ell \in H_j^c \implies \overline{s_m s_\ell} \subseteq H_j^c$，与 $p, s_j \in H_j \implies \overline{p s_j} \subseteq H_j$ 矛盾！
     - 若 $p$ 位于 $s_j$ 一侧（含线段 $\overline{q s_\ell}$），同理线段 $\overline{p s_i}$ 必交 $\overline{s_m s_\ell} \subseteq H_i^c$，与 $p, s_i \in H_i$ 矛盾！

   三类情况全部排除，故每个 $p \in P$ 至多落入 2 个见证半平面！
4. **双计数收官**：对每个顶点 $s \in S$，其恰落入 $1$ 个见证半平面；对每个 $p \in P \setminus S$，其至多落入 $2$ 个见证半平面。于是：
   $$k \;\le\; \sum_{i=1}^k x(H_i \cap P) \;=\; \sum_{p \in P} x_p \cdot \#\{i : p \in H_i\} \;\le\; \sum_{s \in S} x_s + 2 \sum_{p \in P \setminus S} x_p \;=\; 2W - \sum_{s \in S} x_s \;<\; 2W!$$
   （严格不等号成立因为 $P = \operatorname{supp}(x)$ 上处处 $x_s > 0$！） $\blacksquare$

---

## 5. 实验与单元测试完备复核记录

1. **5 点最小 2D $4/3$ 反例发现与剪枝**（`exp07` & `exp07b`）：极坐标 $\log r$ 退火打破 $9/7$ 并在 10 点反例中剪枝出 5 点纯整数核（$\operatorname{OPT}=2, \operatorname{LP}=3/2$）。
2. **双曲线族 $\mathcal{H}_m$ 零误差验证**（`exp07c` & `exp07e`）：$m = 2 \dots 30$ 全部通过独立暴力枚举确认 $\operatorname{OPT} = 2$、有理原始/对偶锁定 $\operatorname{LP}^* = \frac{m+1}{m}$；$m = 2 \dots 7$ 全部精确匹配 $SA_2 = SDP_1 = \frac{m(m+1)}{m^2-m+1}$（0 SDP 割）。
3. **极薄圆环相变实证**（`exp07f`）：在 $a^* = \sqrt{2 + \sqrt{3}}$ 右侧构造 $m = 20$ 纯大整数实例，径向纵横比仅 $1.000922$（偏离单圆周 $0.092\%$），精确达成 $\operatorname{OPT} = 2, \operatorname{LP}^* = 21/20$，间隙 $= 40/21 = 1.904762$！
4. **核心引理独立对抗验算**（`exp07f`）：在 57 个非凸加权 $k \ge 4$ 二维半平面实例上逐点验证了最大面积最小击中集的 $k$ 个见证半平面 100% 满足每点覆盖次数 $\le 2$ 及强不等式 $k \le 2W - \sum_{s \in S} x_s < 2W$；500 组随机极端多尺度 2D 实例 100% 满足 $\operatorname{OPT}_0 \le 6$ 且间隙 $\le 2$。
5. **单圆周 $4/3$ 实证**（`exp07e` & `tests/test_exact_engine.py`）：正 40 边形精确认证 $\operatorname{OPT} = 4, \operatorname{LP}^* = 40/13$，间隙 $= 13/10 = 1.3000 > 9/7$！

---

## 6. 免费附赠推论：二维双曲平面 $\mathbb{H}^2$ 的有向最少边严格可导航图属于 $P$，且精确积分间隙 $g_1(\mathbb{H}^2) = 2$

> **推论 6.1（$\mathbb{H}^2$ 有向版复杂性归属与精确 LP 间隙）**：
> 在二维双曲平面 $\mathbb{H}^2$（双曲面模型 $\mathbb{H}^2 = \{(x_0, x_1, x_2) \in \mathbb{R}^{1,2} : x_0^2 - x_1^2 - x_2^2 = 1,\, x_0 > 0\}$，距离满足 $\cosh d_{\mathbb{H}^2}(x, y) = \langle x, y \rangle_M = x_0 y_0 - x_1 y_1 - x_2 y_2$）中：
> 1. **多项式时间精确可解（$\in P$）**：有向最少边严格可导航图问题（即各起点独立求最小严格覆盖出邻域）可在精确计算模型下归约为 $n$ 个独立的二维欧氏开半平面集合覆盖问题；调用 **Wang & Xue (SoCG 2024)** 的 $O(n^{4/3}\log^{5/3} n \log^{O(1)}\log n)$ 精确算法，全图可在 $\tilde{O}(n^{7/3})$ 时间内精确求解！
> 2. **精确 LP 整数间隙**：尽管 $\mathbb{H}^2$ 中单点最优出度 $\operatorname{OPT}_s^{\mathbb{H}^2}$ 不受欧氏 $60^\circ$ 吻合数限制、可随 $n$ 无界增长（$\Omega(n)$），其标准 LP 积分间隙上确界仍精确等于
>    $$g_1(\mathbb{H}^2) \;=\; 2!$$

**证明（3 行 Minkowski–Klein 恒等式）**：
对任意起点 $s = (s_0, s_1, s_2) \in \mathbb{H}^2$、候选 $u = (u_0, u_1, u_2) \in \mathbb{H}^2$ 与目标 $t = (t_0, t_1, t_2) \in \mathbb{H}^2$，由 $\cosh$ 在 $[0, \infty)$ 上严格单调递增以及 $t_0 \ge 1 > 0$，令 $T = \left(\frac{t_1}{t_0}, \frac{t_2}{t_0}\right) \in \mathbb{D}^2$ 为 $t$ 的 Klein 盘坐标：
$$d_{\mathbb{H}^2}(u, t) < d_{\mathbb{H}^2}(s, t) \iff \langle u, t \rangle_M < \langle s, t \rangle_M \iff (u_1 - s_1) T_1 + (u_2 - s_2) T_2 > u_0 - s_0.$$
- **多项式时间**：固定起点 $s$ 时，每个候选 $u \in P \setminus \{s\}$ 精确对应 $\mathbb{R}^2$ 中的一个开半平面 $H_s(u) = \{ z \in \mathbb{R}^2 : (u_1 - s_1) z_1 + (u_2 - s_2) z_2 > u_0 - s_0 \}$，覆盖关系与二维欧氏开半平面集合覆盖完全等价（若输入为有理双曲面点，如由 Poincaré 盘有理坐标经球极投影生成的稠密有理点集，全部系数均为精确有理数，零开根号！）。调用 Wang & Xue (SoCG 2024) 精确算法即证该问题属于 $P$。
- **精确间隙 $g_1(\mathbb{H}^2) = 2$**：
  - *上界 $\le 2$*：经双曲等距将 $s$ 移至 $(1, 0, 0)$ 后，$u \to t \iff \left\langle \frac{(u_1, u_2)}{u_0 - 1}, T \right\rangle_{\mathbb{R}^2} > 1$，直接化为 $\mathbb{R}^2$ 中点集 $\tilde{u} = \frac{(u_1, u_2)}{u_0 - 1}$ 击中开半平面族 $\{ z : \langle z, T \rangle > 1 \}$ 的击中集问题，由本文**定理 4.1**（对一切 $k \ge 1$ 成立，不依赖 $k \le 6$！）立得 $\frac{\operatorname{OPT}_s^{\mathbb{H}^2}}{\operatorname{LP}_s^{\mathbb{H}^2}} \le 2$；
  - *下界 $\ge 2$*：将欧氏双曲线族 $\mathcal{H}_m$ 缩放到原点极小邻域（$\|v\| \ll 1$）并经指数映射 / Poincaré 盘嵌入 $\mathbb{H}^2$，在曲率微扰趋零极限下保持完全一致的覆盖矩阵，故精确逼近 $2 - \frac{2}{m+1} \to 2$！ $\blacksquare$

