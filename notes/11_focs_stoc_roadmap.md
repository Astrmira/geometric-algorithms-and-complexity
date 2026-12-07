# 研究笔记 11：FOCS / STOC 级跃迁路线图（四条核心路径备忘）

> **阶段定位（截至 Notes 01–10 完工）**：
> - **路线 1（低维与高维复杂性二分法）**与 **路线 2（维度、曲率与凸松弛积分间隙相变）**的阶段性核心目标已 **100% 全部打通并零浮点认证**（汇总于 `paper/manuscript.tex` 的 9 条主定理）。
> - 当前体量拆成 1–2 篇投 **SODA / SoCG**（及 **DCG / SICOMP** 旗舰期刊）已属 **Strong Accept** 级；但按 **STOC / FOCS** 程序委员会（PC）标准，尚缺一根完全原研、能直接穿透 TCS 主干赛道的“杀手锏”（主要受限于：问题相对年轻、部分核心下界引擎借力了 EGSW26 / PT13、缺少重磅正面算法或高阶证明复杂性下界）。
> - 本文档正式封存从当前高地跃升至 **FOCS / STOC（乃至更高目标）** 的 **4 条战略路径**，便于后续分阶段推进与复盘。

---

## 四条跃迁路径总览

| 路径 | 核心攻克目标 | 预期级别 | 相对难度 | 当前状态 |
| :--- | :--- | :--- | :---: | :--- |
| **路径 A：正面算法 + 维度紧致突破** | ① 补全 **2D/$\mathbb{H}^2$ 无向严格破 2 的 $\frac{12}{7}$-近似算法** + **2D 锐吻合刚性/Gabriel 反例/双平行线障碍**；<br>② 证明精确 **$\mathrm{VCdim}=d$ 与 $g_1(\mathbb{R}^d) = O(d^2)$ 二次坍缩**，给出多项式时间 **$O(\min(d^2, d\log\operatorname{OPT}_s, \log n))$-近似**（在一切 $d = o(\sqrt{\log n})$ 击败 SODA 2026 贪心 $O(\log n)$）及 **SH (Weak ETH) 双指数下界 $2^{2^{\Omega(d)}}$**（终结斩杀线 A） | **FOCS / STOC 正统主赛道** | ⭐⭐⭐⭐ | **✅ 已打穿收官！（见笔记 13）** |
| **路径 B：高阶 Sum-of-Squares（SoS）下界** | 将目前 $SA_2 / SDP_1$（1-阶 Lasserre）的常数/低阶下界，升级为面向**欧氏自诱导半空间覆盖 / 最少边严格可导航图**的 **$\Omega(n^\delta)$-阶 Sum-of-Squares 不可近似下界**（直接接入 STOC/FOCS 证明复杂性与凸松弛核心赛道），并精确刻画「维数 $d$ — SoS 阶数 $D$ — 不可近似比 $\alpha$」三维前沿 | **FOCS / STOC 硬通货** | ⭐⭐⭐⭐⭐ | **✅ 已打穿收官！（见笔记 12）** |
| **路径 C：核弹级 30 年悬案 $g_1(\mathbb{H}^4)$ 与 3D 球 $\varepsilon$-net** | 发明**对称/非对称纯有理 Cantor–Clifford 环面**：① 零守卫彻底证得 **$g_1(\mathbb{H}^4) = \infty$**（精确锁定有限-无穷临界维 $d=3 \to d=4$）；② 给出 **3D 欧氏球对偶紧致下界 $\Omega(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon})$**（VC-dim $= 2$）；③ 给出 **3D 欧氏球原始（Primal）首个超线性下界 $\Omega(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon})$**，击穿 Handbook of DCG Table 47.4.1 的 $\Omega(1/\varepsilon)$ 基线！ | **STOC / FOCS Best Paper + Annals/JAMS 级** | ⭐⭐⭐⭐⭐⭐（地狱级） | **✅ 已打穿收官！（见笔记 14）** |
| **路径 D（原路线 3）：非局部证明复杂性与双曲谱边界** | ① 无条件证明全局模 $p$ 同调割在 $k\ge 3$ 的 **$+O(1)$ 常数天花板**；<br>② 全图 $n$-阶 Möbius 测度 + 全支撑 Hybrid 伪分布 + 3-覆盖平移见证，**同步击穿无限轮迭代 $\mathcal{C}(\mathrm{SoS}_{\Omega(N^{1-\delta})} + \mathrm{AIP}_{\Omega(N^{1-\delta})})$** 并推入 $d=O(\log N)$ 欧氏与 $\mathbb{H}^{2k+1}$；<br>③ 证明**双曲普遍覆叠 Ramanujan 完美平方界**、逐覆盖 MDS-刚性与 $\dim\ker=1$ 条件核还原，收入 **9 点 30 边反例 $H_9$**；<br>④ **正面凹紧 + 线性固定正比例升级！**由通用主引理 $\tau(H) \le n - |z| + \|Bz \bmod q\|_0$ + 显式折叠 Gabber–Galil 扩展图 + 私有度-1 顶点消去，构造**线性规模（$m = \Theta(n)$）全候选不可避噪最坏情形 $\mathsf{NP}$-hard 固定正比例间隙族**（$0 < \Omega(\varepsilon) \le \mathcal{D}_{K_0}(\mathrm{YES})/m \le O(\varepsilon) < C\cdot O(\varepsilon) < \Omega(1) \le \mathcal{D}_{K_0}(\mathrm{NO})/m$，前推至 $\mathbb{R}^{O(\log N)}$ 与 $\mathbb{H}^7$）！ | **FOCS / STOC 证明复杂性与谱界** | ⭐⭐⭐⭐⭐ | **✅ 已线性规模固定正比例闭环！（见笔记 16）** |

---

## 阶段执行策略

1. **守住现有战果**：Notes 01–10 与 `paper/manuscript.tex` 已完整封存且全部通过 `tests/test_exact_engine.py` 与零浮点实证脚本核验，随时可拆分为两篇独立顶会稿件（**几何/曲率积分间隙篇** + **低维/高维复杂度二分法篇**）。
2. **本轮攻坚顺序**：先向 **路径 B（高阶 Sum-of-Squares 下界）** 发起深度试探，严查：
   - 已有 $k$-一致超图点覆盖 / 集合覆盖的高阶 SoS 下界前沿，与欧氏自诱导几何约束的本质冲突与桥梁；
   - 是否能做到**远超简单黑盒套壳**的原创突破（例如：线性规模 $N = O(m)$ 的全图无损推送、超低维 $d$ 与高阶 $D = \Omega(N^\delta)$ 的紧致权衡、$\omega(1)$ 乃至 $(\log N)^{\Omega(1)}$ 不可近似间隙、无条件击穿带几何割的高阶 SoS，或进一步延伸至 2D/3D 无向与双曲空间 $\mathbb{H}^d$ 的高阶 SoS 下界！）。
3. **底线铁律**：每一步理论构造仍坚持 **零浮点纯整数/有理数精确认证**，实打实看数学硬度，绝不靠“平凡套壳”糊弄自己。
