# 笔记 36：开放问题 2a 上界攻坚与自对偶楔形核 $\mathcal{T}_2^*$ 精密解剖——二进壳层常数重叠打包元定理、内接 AES 矩形一维区间刺穿双射、对数核 $\frac{\pi^2}{6}$ 有限面积律与 Column-0 压缩字典树非对称 HLD 祖先计数

> 本笔记研究一般轴平行椭圆的上界。笔记 35 给出有迹重门槛的关联界及 29 点证书；它没有排除所有低点对共度构造。
> [配套程序](../src/t2_star_packing_and_column0_op2a.py)含八组有限实例、整数与有理数核验，并包含浮点数值检查。第 7 节的大规模采样使用单独的程序和日志。
> 本笔记使用 [Chan–Har-Peled 的关联界](https://arxiv.org/pdf/2112.14829)；楔形与窗帘所需的准确编号和适用条件见[笔记 36a](36a_bucket_charging_and_strong_nets.md)。

---

## 1. 十六条编号命题与核验范围

在笔记 35 定理 35.3 证明「单层双层交错护卫圆弧可凭借奇三次 Chebyshev 余项击穿朴素矩形与二次抛物顶盖代理」之后，要判断一般无胖度轴平行椭圆 $\mathcal{E}_{\mathrm{axis}}$（及其多边形/抛物齿退化核）能否在上界侧打破 Haussler–Welzl 单对数天花板 $O\!\left(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\right)$，必须回答两个根本问题：
1. **跨纵横比桶全局打包重数问题**：当对手用跨 $L = \Theta(\log(1/\varepsilon))$ 个纵横比桶的分形护卫构型绕开局部 AES 矩形代理时，幸存重迹能否在全局保持常数相对重叠打包（$(r, \delta_0 r)$-packing）？
2. **极简几何核的精确复杂度定标**：若先剥离圆弧的三次曲率，回到无界纵横比斜边/抛物齿与正交坐标墙耦合的极简模型——**双参数原点锚定自对偶直角楔形族 $\mathcal{T}_2^*$**、**三参数凹抛物线齿族 $\mathcal{P}_{\mathrm{tooth}}$** 与**四参数轴对齐直角三角形族 $\mathcal{T}_{\mathrm{right}}$**——它们各自的 $(r, \delta_0 r)$-打包规模与 $K_{t,2}$-free Zarankiewicz 界究竟处于什么阶？

以下分别标注理论推导、有限实例和数值实验。第 3 节给出条件性的壳层强网界，第 6.2 节按顶高尺度处理网格边界，第 7 节区分抽样结果与全族极值。

| 定理编号（原冲刺代号） | 核心数学结论 | 配套核验 | 战略定位 |
|---|---|---|---|
| **定理 36.1** | 纤维族的平均桶重数为 $\Theta_M(\min\{L,w\})$。固定权重时有界，$w=\Omega(L)$ 时为 $\Theta(L)$。显式整数与分数横截数均为 $M^{L-1}$。 | §2.1 给出互异点的严格实现与证明 | 可比较按桶重复计费与全族最优解。 |
| **定理 36.2**<br>*(Sprint 2)* | **$B_{\mathrm{br}}$-叉中心分位树零范围复制精确分解与全斜率谱 $W^3$ 三阶曲率锁定定理**：任意 $B_{\mathrm{br}} \ge 2$ 叉中心分位树保持范围零复制守恒；对纵横比相对拉伸 $\gamma_2 \ge 64$ 的双椭圆，在全斜率谱 $s_0 \in (0,\infty)$ 上双向三阶曲率相对分离度恒达 $\max(r_{yx}, r_{xy}) \ge \frac{\gamma_2^2 - 1}{\gamma_2^2 + 1} = \frac{4095}{4097} > \frac{3}{4}$，使窗口宽度 $W^3$ 精确抵消 | [模块 1](../src/t2_star_packing_and_column0_op2a.py) | 消除跨大纵横比椭圆三阶曲率比较中的窗口尺度退化 |
| **定理 36.3** | 对每个幸存壳层，令 $\eta_\ell=r_\ell/n$，$m_\ell$ 为覆盖该壳层的代表数。若 $\sup_\ell \eta_\ell m_\ell\le B$，残余强网规模为 $O(\varepsilon^{-1}\log(2+B))$。 | 第 3 节给出证明 | 多对数打包界是充分条件，其对目标几何族的有效性仍待证明。 |
| **定理 36.4**<br>*(定理 B.3)* | **双参数核 $\mathcal{T}_2^*$ 的双曲自对偶性、二次浅胞腔下界与 `PTS_Z2_N29_R4` 上 $\tau(\mathcal{T}_{\mathrm{right}}) = 15 = \tau(\mathcal{E}_{\mathrm{axis}})$ 定理**：证明 $(X,Y) \in \Delta(a,b) \iff (a-X)(b-Y) < XY$（原始-对偶完全同构）及对数平移同构 $(\ln X, \ln Y) \in (\ln a, \ln b) + K_0$；证出 $\mathcal{T}_2^*$ 在超指数抛物线上切出全部 $\binom{m}{2}$ 个二元浅迹（$\phi(m,2)=\Theta(m^2)$，阻断直接浅胞腔法）；并在 29 点圣杯 `PTS_Z2_N29_R4` 上纯整数认证四向 $\mathcal{T}_{\mathrm{right}}$ 精确横截数 $\tau(\mathcal{T}_{\mathrm{right}}) = 15 = \tau(\mathcal{E}_{\mathrm{axis}}) > 12 = \tau(\mathcal{R}_2)$（$\tau\varepsilon = \frac{60}{29} > 2$） | [模块 2](../src/t2_star_packing_and_column0_op2a.py) | 证实仅靠「斜边 + 正交双墙」的多边形机制即可在 29 点圣杯上完整复现 $\mathcal{E}_{\mathrm{axis}}$ 突破阈值 $2$ 的全部组合复杂度 |
| **定理 36.5**<br>*(维数纠偏引理)* | **二维范围树切割 $\mathcal{T}_{\mathrm{right}}$ 的三参数象限残余壁垒引理**：固定切割直线 $X = \xi, Y = \eta$ 后，跨越双线的四参数直角三角形在左上象限 $\{X \le \xi, Y > \eta\}$ 内的截痕族为 $\{Y < Y_T,\ Y > c_0 - s X\}$，严格保有 **3 个独立实参数** $(Y_T, s, c_0)$，在 4 点有理集上即可切出顶角锚定双参数族 $\mathcal{T}_2^*$ 绝对无法实现的分离迹 | [模块 2 第 4 节](../src/t2_star_packing_and_column0_op2a.py) | 严格证伪「靠二维范围树即可将四参数 $\mathcal{T}_{\mathrm{right}}$ 无损降维至双参数 $\mathcal{T}_2^*$」的捷径幻觉 |
| **定理 36.6**<br>*(定理 B.4 / C.1)* | **内接 AES 矩形剥离 $\iff$ 一维开区间刺穿双射与 Mirsky 支配链高度定理**：对一切 $V \in \mathcal{T}_2^* \cup \mathcal{P}_{\mathrm{tooth}}$，单参数内接开矩形 $R_{x_0}(V) = (x_0, a) \times (f_V(x_0), \infty) \subseteq V$ 满足精确双射 $p \in R_{x_0}(V) \iff x_0 \in I_p(V) := (f_V^{-1}(Y_p), X_p)$；故最大内接矩形捕获数恒等于一维区间族最大团深度 $\omega_{\mathrm{rect}}(V)$，且 AES 存活迹（$\omega_{\mathrm{rect}}(V) < t_1$）内严格北东支配链长度 $< t_1$，并可分解为 $K \le \lceil r/t_1 \rceil + 1$ 级反链阶梯 | [模块 3](../src/t2_star_packing_and_column0_op2a.py) | 将二维几何内接矩形免疫性 100% 精确转化为一维开区间刺穿最大团约束 |
| **定理 36.7**<br>*(定理 C.2)* | **对数平移核 $K_0$ 的 $\frac{\pi^2}{6}$ 有限面积定律与 Pach–Tardos 纵横比盒代数不可能定理**：对数核 $K_0 = \{(u,v) \in \mathbb{R}_{<0}^2 : e^u + e^v > 1\}$ 的二维 Lebesgue 面积精确收敛于欧拉巴塞尔常数 $\mathrm{Area}(K_0) = \int_{-\infty}^0 (-\ln(1-e^u))\,du = \sum_{k=1}^\infty \frac{1}{k^2} = \frac{\pi^2}{6} \approx 1.644934$，且任何内接对数盒 $[-w, -\epsilon] \times [-h, -\epsilon] \subset K_0$ 必满足 $\min(w, h) < \ln 2$ | [模块 4](../src/t2_star_packing_and_column0_op2a.py) | 从测度与代数根源上证明 $\mathcal{T}_2^*$ 绝不可能嵌入 Pach–Tardos / Chazelle 的 $d$ 个中间纵横比矩形族 $[-k,0)\times[-(d-k),0)$ |
| **定理 36.8**<br>*(定理 C.3)* | **对数单位网格三路解耦定理与三维自对偶二面楔形提升定理**：在 $\ln 2 \times \ln 2$ 对数网格上将 $K_0$ 平移精确三分——Part 1 局部胖核落入 $3\times 3$ 邻格，满足 $O(t_0(n\log^2 n + m))$；Part 2/3 对称归约为单列 **Column-0 指数尖角**；且单次竖切跨界二面楔 $\{0 < Y < b,\ s X + Y > b\}$ 经线性提升 $\phi(X,Y) = (Y, -X, Y) \in \mathbb{R}^3$ 精确同构于三维线性并复杂度自对偶楔形（Chan & Har-Peled `Lemma 5.7 (I)-(II)`），单层跨界关联仅 $O(t_0(n_L + m_R))$ | [模块 5](../src/t2_star_packing_and_column0_op2a.py) | 将双参数 $\mathcal{T}_2^*$ 的全局上界彻底压缩到单列 Column-0 指数尖角族上 |
| **定理 36.9**<br>*(定理 C.4)* | **四维正象限精确对消剃刀（4D-Orthant Cancellation Razor）**：任何仅利用坐标单调性的一维 $b$-叉分治递归（无论对称或非对称），其跨层累积代价恒满足 $(\log_b n)\max(\ln b, \ln\log_b n) \ge (1 - o(1))\ln n = \Theta(\log n)$，因为四维正象限锚定盒同样满足一切一维坐标树单调公理却具有紧下界 $\Omega(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon})$ | [模块 4](../src/t2_star_packing_and_column0_op2a.py) | 提前斩断一切企图仅靠调节一维坐标分治分支度 $b$ 来消去 $\log n$ 的死胡同 |
| **定理 36.10**<br>*(定理 D.1)* | **Column-0 套叠尖角包含引理（Telescoping Horn Inclusion Lemma）**：设两颗 Column-0 尖角 $T_1 = T(a_1, b_1), T_2 = T(a_2, b_2)$ 满足斜率拉开至少 3 个八度（$s_2 \ge 8 s_1$）且右壁有序 $a_2 \le a_1$；一旦存在某公共深点 $p_* = (x_*, y_*) \in T_1 \cap T_2$，则 $T_2$ 在 $[2 y_*, b_1/4]$ 高度带内的**全部点**自动落入 $T_1 \cap T_2$！ | [模块 6 D.1](../src/t2_star_packing_and_column0_op2a.py) | 赋予跨尺度尖角「底层撞 1 点即吞并整段上部主体触发 $K_{t_0,2}$ 爆炸」的强几何刚性（四维正象限完全不具备此性质！） |
| **定理 36.11**<br>*(定理 D.2)* | **AES 屏蔽竖直空井与二进环带锁定引理**：对顶高桶 $b_j/4 \in [2^q, 2^{q+1})$ 的存活尖角 $T_j$ 与深二进行 $q' = q - k \le q - 4$，竖直井 $(a_j - 2^{-k}, a_j) \times [2^{q'+3}, 2^q)$ 完全落入单块内接矩形 $R_{a_j - 2^{-k}}(T_j)$（故至多含 $< t_1$ 个点）；内层窄带 $(a_j - 2^{-(k+4)}, a_j) \times [2^{q'}, 2^q)$ 完全落入 $R_{a_j - 2^{-(k+4)}}(T_j)$，迫使非 AES 深点严格锁定在水平二进环带 $a_j - x_i \in [2^{-(k+4)}, 2^{2-k})$ 内 | [模块 6 D.2](../src/t2_star_packing_and_column0_op2a.py) | 将深层存活点与右壁 $a_j$ 的水平距离精确钉死在宽度比仅 $64$ 倍的单一二进尺度环带内 |
| **定理 36.12** | $q=\lfloor\log_2(b/4)\rfloor$。在对齐树上，深层关联要么归入有限点集上的一个内接矩形，要么满足 $q^\prime+r_u-q\in\{-2,-1,0,1,2\}$。 | [顶高分桶核验](../src/t2_star_packing_and_column0_op2a.py) | 固定节点和点行只需考虑五个顶高桶；单行打包的搜索结果另计。 |
| **定理 36.13** | 对固定右壁至多有一个非分叉 LCA。非对称重轻剖分给出点侧和壁侧两类祖先的个数界。 | [树计数核验](../src/t2_star_packing_and_column0_op2a.py) | Case-1 的点侧项可直接求和；重复出现的范围侧项仍须单独计数。 |
| **定理 36.14** | **无壁序动态双向陷阱引理、滑动 $W$-八度窗口闭合与 $K$-层清洁归约**：结合单块内接开矩形 $R_{x_1}(T_2)$（$x_1 = a_2 - 2^{q_*+1}/s_2$）彻底消去定理 36.10 的右壁序假设 $a_2 \le a_1$——对任意 $q_1 \le q_2 - 5$ 且含公共点 $p_* \in T_1 \cap T_2$（行 $q_*$）的存活打包对，中间带 $q_* + 2 \le q'_p \le q_1 - 1$ 内至多含 $t_0 + t_1 - 2$ 个 $T_2$ 点；同时用 `Lemma 5.10` 与 `Lemma 5.7 (II)` 严格证出顶层浅带（$\le 4 n_0 \log^2(n_0+2)$）与任意滑动 $W$-八度窗口集中族（$\le (W+1)n_0$）的统一理论上界 | [模块 8](../src/t2_star_packing_and_column0_op2a.py) | 彻底闭合顶层浅带、单行集中与多八度窗口集中情形，将 $\mathcal{T}_2^*$ 唯一残差压缩至 $K$-层全被下阶击中的超弥散级联 |
| **定理 36.15** | **四参数窗帘族 $\mathcal{C}$ 与含固定点（原点）无界纵横比三角形族 $\mathcal{T}_{\ni 0}$ 的 $O\!\left(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\right)$ 强 $\varepsilon$-网定理**：中位二分竖切使窗帘在左右两侧同时消去一堵平行竖墙而退化为 `Lemma 5.7 (II)` 三维自对偶线性并复杂度二面楔，代理浅胞腔复杂度 $\varphi_{\mathcal{C}'}(n) = O(\log n)$；经射影变换 $(x,y) \mapsto (-1/x, y/x)$ 推广至全体含公共点无界纵横比平面三角形 | [模块 8](../src/t2_star_packing_and_column0_op2a.py) | 在无胖度平面三角形家族中划出精确分界：固定单点刺穿/锚定即可达双对数强网 |
| **定理 36.16** | **直角三角形三片竖切恒等分解 $T = S_1 \sqcup R_{\mathrm{top}} \sqcup T_{\mathrm{bot}}$ 与 $(a, \tau)$-平面对偶欧氏三角形表示**：跨越 $X = \xi$ 的直角三角形不交分解为左三维二面楔 $S_1$、右上轴平行矩形 $R_{\mathrm{top}}$ 与右下递归子三角形 $T_{\mathrm{bot}}$；Column-0 原始尖角精确对偶于底顶点锚定在水平线 $\tau = 0$ 上的欧氏三角形 $T^*(x_i, y_i)$ | [模块 8](../src/t2_star_packing_and_column0_op2a.py) | 揭示 $\mathcal{T}_2^*$ 与窗帘族的精确射影差异（三顶点均不固定，故右侧留下递归残片 $T_{\mathrm{bot}}$） |

---

## 2. 代理剥离诊断：加权三角位反转超立方体与 $W^3$ 三阶曲率锁定

### 2.1 定理 36.1（纤维构造的重数、代理阈值与横截数）

固定整数 $M\ge4,L\ge2,w\ge1$。用 $M$ 元字母表的长度 $L$ 字构造点簇，每字有 $w$ 个互异点。固定除第 $\ell$ 位以外的字母即得一条纤维。每条纤维另放 $M-1$ 个专属护卫，均不属于任何纤维椭圆。以下实现给每条纤维一颗开椭圆，其迹恰为这 $M$ 个簇，迹重 $r=wM$。计数只针对这族指定椭圆。

**同时实现纤维和护卫。** 在第一象限单位圆的一小段开弧上，依次取 $M$ 个真字母，每两个相邻真字母间各取一个候选护卫。可用有理参数 $u\in(1/3,1/2)$ 及 $((1-u^2)/(1+u^2),2u/(1+u^2))$。把候选护卫径向稍向外移，使其仍严格处于两邻居张成的开坐标矩形内。外移可任意小，以下差商论证会再给一个严格上限。取半径 $R$ 严格介于 1 与最小护卫范数之间，并令 $R<2$。所有字母坐标均在 $(0,1)$。记 $\Delta>0$ 为扩充字母表上任意两不同字母在任一轴上的最小间距。选择整数 $B$ 使 $B(\Delta-1/(B-1))>2$。$B$ 可只依赖 $M$ 和所选弧点，无需为所有弧点预设同一底数。

将字 $d$ 映到
\[
 \left(\sum_{s=1}^L B^{-s}x(d_s),\quad
       \sum_{s=1}^L B^{-(L+1-s)}y(d_s)\right).
\]
数据先取全部真字及恰有一个护卫字母的字。第 $\ell$ 位的纤维椭圆以固定各位的坐标和为中心，半轴为 $RB^{-\ell},RB^{-(L+1-\ell)}$。若固定各位匹配，椭圆判据就是第 $\ell$ 位字母范数严格小于 $R$。若有较早的固定位置不匹配，用横坐标的首个差位 $s<\ell$；以 $B^{-\ell}$ 归一后，差的绝对值至少为 $B^{\ell-s}(\Delta-1/(B-1))>2$。若只有较晚的固定位置不匹配，用纵坐标的最后差位同理。尾项界已含中心略去的第 $\ell$ 位。这也给出字位置互异。于是所有椭圆同时取得所需严格迹，不同 $\ell$ 的纵横比相差至少 $B^2$。

**代理能捕获多少点。** 在纤维的归一坐标中，任取两个真字母，二者张成的矩形严格包含其间的一个护卫。另取任意三个真字母及两隙中各一个护卫。外移前，将这五个点按横坐标排序，两个连续四点组的三阶差商均严格为负，因为 $f(x)=\sqrt{1-x^2}$ 在该开弧上满足 $f'''(x)=-3x/(1-x^2)^{5/2}<0$。交换横纵轴也成立。故可使全部有限组在外移后仍保有这两个严格符号。对二次多项式 $q$，减去 $q$ 不改三阶差商。若 $y>q(x)$ 或 $y<q(x)$ 包含三个真点并排除中间两个护卫，两组残差按序交替，差商公式的交替系数迫使两组三阶差商符号相反；交换两轴同理。正对角缩放和平移保持上述代理族。

最后把每个真字换成 $w$ 个充分接近的互异有理点。所有椭圆的内外判据、护卫位于两点矩形内的坐标不等式、以及五点组的次序和差商符号都是有限个严格条件，故它们对各簇内任意代表的选择同时保持。于是迹包含于一条纤维迹的矩形至多捕获 $w$ 点，四向二次抛物半空间至多捕获 $2w$ 点。排除重量至少 $\beta r$ 的代理，分别须取 $\beta>1/M$ 与 $\beta>2/M$；等号不由这两个上界排除。给定固定正阈值可先取 $M>2/\beta$。

**精确计数。** 总点数 $N=wM^L+L(M-1)M^{L-1}$。每个真点在每一方向恰属一条纤维，护卫的贡献为零。因此
\[
 \Lambda=\frac{LwM}{wM+L(M-1)},\qquad
 \Lambda^{-1}=\frac1L+\frac{M-1}{wM}.
\]
固定 $M,w$ 时 $\Lambda\to wM/(M-1)$（如 $M=4,w=8$ 得 $32/3$）。固定 $M$ 时 $\Lambda=\Theta_M(\min\{w,L\})$；特别地，取得线性于层数的重数当且仅当 $w=\Omega(L)$。在 $\varepsilon=r/N$ 下，$\log(1/\varepsilon)=(L-1)\log M+\log(1+L(M-1)/(wM))$。

**全族横截。** 同一方向的 $M^{L-1}$ 条纤维两两不交，故分数横截数至少为 $M^{L-1}$。在字母编号和模 $M$ 为零的每个字中各取一个点，每条纤维恰命中一次。因此指定纤维族有
\[
 \tau=\tau^*=M^{L-1},\qquad \varepsilon\tau=\frac{wM}{wM+L(M-1)}=\frac{\Lambda}{L}.
\]
固定 $w$ 时归一化横截数为 $\Theta_M(w/L)$（$L\to\infty$）；$w=\Omega(L)$ 时它为常数阶。该构造显示分别为各桶付费会重复计数，并未给出所有椭圆的上界或下界阶，也未排除能跨桶共享网点的算法。

### 2.2 定理 36.2（$B_{\mathrm{br}}$-叉中心分位树零复制分解与全斜率谱 $W^3$ 三阶曲率锁定）

1. **零范围复制中心分位分解**：将笔记 35 的中位数中心二分推广至任意分支度 $B_{\mathrm{br}} \ge 2$：按点集横坐标等分为 $B_{\mathrm{br}}$ 个子块 $P_0, \dots, P_{B_{\mathrm{br}}-1}$，分界线 $x_1 < \dots < x_{B_{\mathrm{br}}-1}$，每颗椭圆按中心横坐标 $c_x(E)$ 唯一归入单个子板条 $\mathcal{F}_c$（$\sum_{c=0}^{B_{\mathrm{br}}-1} |\mathcal{F}_c| = |\mathcal{F}|$，**零范围复制**），且 $\mathcal{F}_c$ 对右侧 $\bigcup_{c'>c} P_{c'}$ 严格满足左外心条件 $c_x \le x_{c+1}$，对左侧 $\bigcup_{c'<c} P_{c'}$ 严格满足右外心条件 $c_x > x_c$。
2. **全斜率谱双向三阶曲率分离锁定**：对穿过同一局部窗口、共享割线斜率 $-s_0$（$s_0 \in (0,\infty)$）但归一化纵横比相差 $\gamma_2 \ge 64$ 倍的两段椭圆弧，在 $y(x)$ 视角与 $x(y)$ 视角下的相对三阶曲率分离度分别为
   $$r_{yx}(s_0) = \frac{\gamma_2^2 - 1}{\gamma_2^2 + s_0^2},\qquad r_{xy}(s_0) = \frac{1 - \gamma_2^{-2}}{\gamma_2^{-2} + s_0^{-2}} = \frac{\gamma_2^2 - 1}{1 + \gamma_2^2 / s_0^2}.$$
   当 $s_0 \le 1$ 时 $r_{yx}(s_0) \ge \frac{\gamma_2^2 - 1}{\gamma_2^2 + 1}$；当 $s_0 \ge 1$ 时 $r_{xy}(s_0) \ge \frac{\gamma_2^2 - 1}{\gamma_2^2 + 1}$。故在**全斜率谱 $s_0 \in (0,\infty)$** 上全局最小值精确在鞍点 $s_0 = 1$ 处取得：
   $$\min_{s_0 \in (0,\infty)} \max\!\big(r_{yx}(s_0),\, r_{xy}(s_0)\big) \;=\; \frac{\gamma_2^2 - 1}{\gamma_2^2 + 1} \;=\; \frac{4095}{4097} \;>\; \frac{3}{4} \qquad (\gamma_2 = 64),$$
   使两椭圆弧的三次矢高差与单弧内部三次矢高之比在窗口宽度 $W^3$ 上精确抵消，彻底不依赖窗口绝对宽度 $W$。

---

## 3. 二进壳层常数重叠打包元定理（彻底消除隐藏 $N$ 依赖与多对数松弛律）

在 Mustafa & Varadarajan (`arXiv:1702.03676v3` `Theorem 47.5.4`) 的打包引理框架下，若直接在原始任意大点集 $X$（$|X| = N$ 可任意大）上统计重集数量，会出现 $\log N$ 污染。我们通过**相对 $(\varepsilon/2, 1/2)$-近似先行压缩 + 二进均匀度壳层剖分 + AES 矩形网先行屏蔽**建立了完全不依赖 $N$ 的归约元定理：

> **定理 36.3（二进壳层 $(r, \delta_0 r)$-打包跨层去重元定理 / 定理 B.1）**：
> 设 $\mathcal{F}$ 为 $\mathbb{R}^2$ 上 VC 维有限的几何范围族（如 $\mathcal{E}_{\mathrm{axis}}$、$\mathcal{T}_{\mathrm{right}}$、$\mathcal{P}_{\mathrm{tooth}}$ 或 $\mathcal{T}_2^*$），固定常数 $0 < \delta_0 < \delta_1 \le \frac{1}{4}$。对任意有限点集 $X \subset \mathbb{R}^2$ 与 $\varepsilon \in (0, \frac{1}{4})$：
> 1. **第一步（相对近似无损压缩底集）**：先在 $X$ 上针对复合范围族（原族 $\mathcal{F}$ 并轴平行矩形族 $\mathcal{R}_2$）抽取一个规模为
>    $$n \;=\; |P| \;=\; \Theta\!\left(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\right)$$
>    的**相对 $(\varepsilon/2, 1/2)$-近似子集 $P \subseteq X$**（Li–Long–Arora / Har-Peled–Sharir）。对一切 $|X \cap E| \ge \varepsilon |X|$ 的原重范围 $E \in \mathcal{F}$，必有 $|P \cap E| \ge \frac{\varepsilon}{4} n =: r = \Theta\!\left(\log\frac{1}{\varepsilon}\right)$；且任何命中 $P$ 上全部 $\ge r$-重迹的子集 $N \subseteq P$ 自动构成 $X$ 的合法强 $\varepsilon$-网！
> 2. **第二步（AES 矩形网先行剥离）**：取阈值 $\varepsilon_{\mathrm{rect}} = \frac{\delta_1 \varepsilon}{4} = \Theta(\varepsilon)$，在 $P$ 上用 Aronov–Ezra–Sharir (2010) 构造轴平行矩形族 $\mathcal{R}_2$ 的强 $\varepsilon_{\mathrm{rect}}$-网 $N_{\mathrm{rect}} \subseteq P$，其大小仅为
>    $$|N_{\mathrm{rect}}| \;=\; O\!\left(\frac{1}{\varepsilon_{\mathrm{rect}}}\log\log\frac{1}{\varepsilon_{\mathrm{rect}}}\right) \;=\; O\!\left(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\right).$$
>    凡内部包含某个满足 $|P \cap R| \ge \delta_1 r$ 且 $P \cap R \subseteq P \cap E$ 的轴平行矩形 $R \in \mathcal{R}_2$ 的重范围 $E$，已 100% 被 $N_{\mathrm{rect}}$ 命中剥离！
> 3. **壳层覆盖。** 按 $r_\ell=2^\ell r$ 将剩余迹分入 $[r_\ell,2r_\ell)$，直到 $r_\ell>n$。固定一个非空壳层，记 $\eta=r_\ell/n$。取两两交集小于 $\delta_0r_\ell$ 的极大打包 $Q_1,\ldots,Q_m$。由极大性，每个剩余迹 $E$ 与某个 $Q_j$ 相交至少 $\delta_0r_\ell$ 点。各壳层分别处理，无需假定重迹一定含有大小恰为 $r$ 的子迹。

**单壳层引理。** 对固定 VC 维 $d$ 和常数 $\delta_0>0$，上述壳层有大小 $O_{d,\delta_0}(\eta^{-1}\log(2+\eta m))$ 的强网。

**证明。** 一批独立均匀有放回地从 $P$ 抽 $\lceil C/\eta\rceil$ 次。对任一 $Q_j$，批中落入它的样本数服从均值至少为 $C$ 的二项分布。先取常数 $h=h(d,\delta_0)$，使 $h$ 个在 $Q_j$ 内均匀独立的点以至少 $3/4$ 的概率命中其上所有相对大小至少 $\delta_0/2$ 的迹（固定尺度的 VC 网定理）。再取 $C$ 足够大，使至少命中 $Q_j$ 达 $h$ 次的概率不低于 $3/4$。给定命中次数，其中的点在 $Q_j$ 上均匀独立，故每批对该代表成功的概率大于 $1/2$。由于 $|Q_j|<2r_\ell$，这些局部重迹包括所有满足覆盖条件的 $E\cap Q_j$。

取 $k=\lceil\log_2(2+\eta m)\rceil$ 个独立批次。没有一批成功的代表期望至多 $m2^{-k}\le 1/\eta$，不需要不同代表之间独立。为每个这样的代表另补一个 $O_{d,\delta_0}(1)$ 点的局部网。由期望界，存在一个大小符合所述上界的实现。所有网点都取自 $P$。

**推论 36.3a。** 令 $\eta_\ell=r_\ell/n$。若每层 $\eta_\ell m_\ell\le B$，则 $\sum_\ell\eta_\ell^{-1}\le 2n/r$，残余总网为 $O(\varepsilon^{-1}\log(2+B))$。即使只知每层 $m_\ell\le M$，也可用 $\log(2+2^\ell\eta_0 M)\le\log(2+\eta_0 M)+\ell\log 2$ 求和，得到 $O(\varepsilon^{-1}\log(2+\eta_0 M))$。因此若已对压缩底集的每层证明 $M\le C'n(\log n)^A$，则 $n=O(\varepsilon^{-1}\log(1/\varepsilon))$、$\eta_0=\Theta(\varepsilon)$ 给出残余网 $O(\varepsilon^{-1}\log\log(1/\varepsilon))$（$\varepsilon\downarrow0$）。再与矩形网取并即可。底集小于采样预算时可直接取 $P=X$，上述上界仍有效。

这里需要的是**覆盖整层**的代表族及其规模保证。定理 36.4 中的二点浅迹可多至 $\binom n2$，因而不能把打包数当作全部浅迹数。对固定候选表做贪心，哪怕对该表已极大，也不能替整个连续参数族提供覆盖或规模上界。

---

## 4. 极简几何核 $\mathcal{T}_2^*$、$\mathcal{T}_{\mathrm{right}}$ 与三参数降维壁垒

### 4.1 定理 36.4（$\mathcal{T}_2^*$ 的自对偶性、对数平移同构、二次浅胞腔与 `PTS_Z2_N29_R4` 同台认证）

定义正象限原点补双参数直角楔形核
$$\mathcal{T}_2^* \;:=\; \left\{\,\Delta(a, b) = \left\{(X, Y) \in \mathbb{R}_{>0}^2 : 0 < X < a,\ 0 < Y < b,\ \frac{X}{a} + \frac{Y}{b} > 1\right\} \;:\; a > 0,\ b > 0\,\right\}.$$

1. **双曲乘积恒等式与严格自对偶性**：
   对任意 $X, Y, a, b > 0$，展开 $(a - X)(b - Y) = ab - aY - bX + XY$ 立得：
   $$\big(0 < X < a \;\land\; 0 < Y < b \;\land\; \tfrac{X}{a} + \tfrac{Y}{b} > 1\big) \;\iff\; \big(0 < X < a \;\land\; 0 < Y < b \;\land\; (a - X)(b - Y) < X Y\big).$$
   若交换点坐标与范围参数（令 $X' = \frac{1}{a},\ Y' = \frac{1}{b},\ a' = \frac{1}{X},\ b' = \frac{1}{Y}$），包含谓词 $100\%$ 保持不变，故 $\mathcal{T}_2^*$ 的原始集系与对偶集系**精确同构**！
2. **对数空间平移核同构**：
   作对数坐标变换 $(t, \eta) = (\ln X, \ln Y) \in \mathbb{R}^2$ 与 $(\alpha, \beta) = (\ln a, \ln b) \in \mathbb{R}^2$，则 $(X, Y) \in \Delta(a, b)$ 当且仅当 $(t, \eta) \in (\alpha, \beta) + K_0$，其中固定无参数核为
   $$K_0 \;:=\; \big\{(u, v) \in (-\infty, 0)^2 \;:\; e^u + e^v > 1\big\}.$$
3. **超指数抛物线二次浅胞腔精确实现（$\phi_{\mathcal{T}_2^*}(m, 2) = \binom{m}{2}$）**：
   取 $u_k = 2^{-3^k}$（$k = 1, \dots, m$）及抛物线点集 $p_k = (1 - u_k, u_k^2) \subset (0,1)^2$。对任意下标对 $1 \le i < j \le m$，显式取有理参数
   $$a_{ij} \;=\; 1 - u_j + \frac{u_j^2}{4 u_i^2},\qquad b_{ij} \;=\; 2 u_i^2,$$
   经 [src/t2_star_packing_and_column0_op2a.py](../src/t2_star_packing_and_column0_op2a.py) 纯 `Fraction`（分母高达 $2^{1458}$）零误差核验，$\Delta(a_{ij}, b_{ij}) \cap \{p_1,\dots,p_m\} = \{p_i, p_j\}$ 精确切出**全部 $\binom{m}{2}$ 个二元浅迹**！这从根本上证明 $\mathcal{T}_2^*$（及 $\mathcal{T}_{\mathrm{right}}$、$\mathcal{P}_{\mathrm{tooth}}$、$\mathcal{E}_{\mathrm{axis}}$）无法直接套用线性浅胞腔复杂度定理。
4. **`PTS_Z2_N29_R4` 上 $\tau(\mathcal{T}_{\mathrm{right}}) = 15 = \tau(\mathcal{E}_{\mathrm{axis}}) > 12 = \tau(\mathcal{R}_2)$ 的纯整数认证**：
   在笔记 35 的 29 点整数圣杯 `PTS_Z2_N29_R4`（$r = 4, \varepsilon = 4/29$）上，用纯整数微倾斜率族提取四象限朝向轴对齐直角三角形族 $\mathcal{T}_{\mathrm{right}}$ 的极小 $\ge 4$-元迹，共获 **`1024` 条**极小迹，经精确整数位掩码分支定界（`_exact_bitmask_hitting_set_bnb`）认证：
   $$\tau\big(\text{PTS\_Z2\_N29\_R4},\, \mathcal{T}_{\mathrm{right}}\big) \;=\; 15 \;=\; \tau(\mathcal{E}_{\mathrm{axis}}) \;>\; 12 \;=\; \tau(\mathcal{R}_2),\qquad \tau\varepsilon \;=\; \frac{60}{29} \;\approx\; 2.068966 \;>\; 2!$$

### 4.2 定理 36.5（二维范围树切割 $\mathcal{T}_{\mathrm{right}}$ 的三参数象限残余壁垒）

> **定理 36.5（反捷径纠偏引理）**：
> 用二维正交范围树的固定竖直线 $X = \xi$ 与水平线 $Y = \eta$ 切割四参数轴对齐直角三角形 $T(X_R, Y_T, a, b) = \{X < X_R,\ Y < Y_T,\ \frac{X_R - X}{a} + \frac{Y_T - Y}{b} < 1\}$ 时，当 $X_R > \xi$ 且底顶点 $Y_T - b < \eta < Y_T$ 时，$T$ 在左上象限 $\{X \le \xi,\ Y > \eta\}$ 内的截痕为
> $$T \cap \{X \le \xi,\ Y > \eta\} \;=\; \big\{(X, Y) : X \le \xi,\ \eta < Y < Y_T,\ Y > c_0 - s X\big\},$$
> 其中顶墙 $Y_T > \eta$、斜率 $s = \frac{b}{a} > 0$ 与截距 $c_0 = Y_T - b + s X_R$ 构成 **3 个彼此独立的自由实参数**，**绝不等价于**顶角钉死在 $(\xi, \eta)$ 的双参数族 $\mathcal{T}_2^*$！

**显式 4 点代数分离证明**（已在 [模块 2 第 4 节](../src/t2_star_packing_and_column0_op2a.py) 机器验证）：
取切割线 $\xi = 10,\ \eta = 0$ 及左上子块 4 点 $p_0 = (1, 6),\ p_1 = (4, 5),\ p_2 = (6, 2),\ p_3 = (9, 4)$。
- 在任何顶角钉死在 $(10, 0)$ 的双参数楔形 $\{Y < Y_T,\ Y > s(10 - X)\}$ 中，一旦包含 $p_0 = (1, 6)$，必有 $Y_T > 6 > 4 = Y(p_3)$ 且 $s < \frac{6}{10-1} = \frac{2}{3} < \frac{4}{10-9} = 4$，故对**一切**正实数 $(Y_T, s)$ 必然同时吞入 $p_3 = (9, 4)$；
- 反之，跨越双线的合法四参数直角三角形 $T(X_R = 56 > 10,\ Y_T = 7 > 0,\ a = 64,\ b = 8)$（底顶点 $Y_T - b = -1 < 0$）在左上象限诱导 $\{Y < 7,\ Y > 6 - \frac{1}{8}X\}$，精确单点分离出 $\{p_0\}$ 而严格排除 $p_3$！$\blacksquare$

---

## 5. 内接 AES 矩形一维刺穿双射、对数核 $\frac{\pi^2}{6}$ 有限面积律与四维正象限剃刀

### 5.1 定理 36.6（内接 AES 矩形剥离 $\iff$ 一维开区间刺穿双射定理）

考察任意具有严格递减下边界 $Y = f_V(X)$（$X < a$）的右锚定楔形或凹抛物线齿
$$V \;=\; \big\{(X, Y) : X < a,\ Y < b,\ Y > f_V(X)\big\} \;\in\; \mathcal{T}_2^* \cup \mathcal{P}_{\mathrm{tooth}}$$
（对 $\Delta(a,b) \in \mathcal{T}_2^*$，$f_V(X) = b(1 - X/a)$；对凹抛物线齿 $V_{a,\alpha_2,s} \in \mathcal{P}_{\mathrm{tooth}}$，$f_V(X) = s(a - X) + \alpha_2(a - X)^2$，$s > 0, \alpha_2 \ge 0$）。对每个参数 $x_0 < a$（满足 $f_V(x_0) < b$），定义**零间隙内接轴平行开矩形**
$$R_{x_0}(V) \;:=\; (x_0, a) \times \big(f_V(x_0),\, b\big) \;\subseteq\; V.$$

> **定理 36.6（一维开区间刺穿双射与阶梯分解）**：
> 1. **精确包含双射**：因 $f_V$ 严格递减，对任意点 $p = (X_p, Y_p) \in V$，定义一维开区间 $I_p(V) := \big(f_V^{-1}(Y_p),\, X_p\big)$（因 $Y_p > f_V(X_p)$ 知 $f_V^{-1}(Y_p) < X_p$，区间恒非空），则
>    $$p \in R_{x_0}(V) \;\iff\; x_0 < X_p \;\land\; Y_p > f_V(x_0) \;\iff\; f_V^{-1}(Y_p) < x_0 < X_p \;\iff\; x_0 \in I_p(V)!$$
>    故 $\max_{x_0} |P \cap R_{x_0}(V)|$ **精确等于**一维开区间族 $\{I_p(V) : p \in P \cap V\}$ 的最大重叠团深度 $\omega_{\mathrm{rect}}(V)$。
> 2. **Mirsky 严格北东支配链上界**：若 $p_1 \prec_{\mathrm{NE}} p_2 \prec_{\mathrm{NE}} \dots \prec_{\mathrm{NE}} p_L$ 满足 $X_1 < X_2 < \dots < X_L$ 且 $Y_1 < Y_2 < \dots < Y_L$，则由 $f_V^{-1}$ 严格递减有 $f_V^{-1}(Y_L) < \dots < f_V^{-1}(Y_1) < X_1 < \dots < X_L$，即 $I_{p_1}(V) \subset I_{p_2}(V) \subset \dots \subset I_{p_L}(V)$ 严格同心嵌套，必有 $L \le \omega_{\mathrm{rect}}(V)$！因此在经 AES 矩形网屏蔽后的存活范围（$\omega_{\mathrm{rect}}(V) < t_1$）内，任何严格北东支配链长度 $< t_1$。
> 3. **$K$-步反链阶梯分解**：由一维区间图完美性（Gallai / Dilworth），若 $|P \cap V| \ge r$ 且 $\omega_{\mathrm{rect}}(V) < t_1$，则 $\{I_p(V)\}$ 必含大小 $K \ge \lceil r / (t_1 - 1) \rceil$ 的两两不交区间独立集 $I_{q_1} < I_{q_2} < \dots < I_{q_K}$，对应二维点列沿斜边呈严格东南单调递降阶梯 $X_{q_1} \le f_V^{-1}(Y_{q_2}) < X_{q_2} \le \dots < X_{q_K}$ 且 $Y_{q_1} > Y_{q_2} > \dots > Y_{q_K}$。

### 5.2 定理 36.7（对数核 $K_0$ 的 $\frac{\pi^2}{6}$ 有限面积律：阻断 Pach–Tardos 中间纵横比盒）

在平面轴平行矩形 $\mathcal{R}_2$ 的 Pach–Tardos / Chazelle $\Omega(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon})$ 极值构造（以及 $K_{2,2}$-free 平均度 $\Theta(\frac{\log n}{\log\log n})$ 构造）中，核心引擎是在同一单位区内同时放置 $d$ 个不同纵横比族 $c^{-k} \times c^{-(d-k)}$（$k = 0, 1, \dots, d$）且体积同为 $c^{-d}$ 的矩形。在对数空间中，这对应于同时包含形状为 $[-k, 0) \times [-(d-k), 0)$ 的大跨度平移盒。然而对双参数核 $\mathcal{T}_2^*$ 的对数核 $K_0 = \{(u,v) \in (-\infty,0)^2 : e^u + e^v > 1\}$：
1. **巴塞尔级数精确有限面积**：
   $$u < 0,\ v < 0,\ e^u + e^v > 1 \;\iff\; u \in (-\infty, 0),\ \ln(1 - e^u) < v < 0.$$
   对 $u \in (-\infty, 0)$ 积分并令 $z = e^u \in (0, 1)$：
   $$\mathrm{Area}(K_0) \;=\; \int_{-\infty}^0 \big(-\ln(1 - e^u)\big)\,du \;=\; \int_0^1 \frac{-\ln(1 - z)}{z}\,dz \;=\; \sum_{k=1}^\infty \int_0^1 z^{k-1}\,dz \;=\; \sum_{k=1}^\infty \frac{1}{k^2} \;=\; \frac{\pi^2}{6} \;\approx\; 1.644934 < \infty!$$
2. **双轴深度不可能同时 $\ge \ln 2$**：
   若点 $(u, v)$ 满足 $u \le -\ln 2$ 且 $v \le -\ln 2$，则 $e^u + e^v \le \frac{1}{2} + \frac{1}{2} = 1$，严格落出开核 $K_0$！因此任何包含在 $K_0$ 内的对数矩形 $[-w, -\epsilon] \times [-h, -\epsilon]$ 必然满足 **$\min(w, h) < \ln 2$**——即 $K_0$ 只是一对紧贴坐标轴 $(-\infty, 0) \times (-\ln 2, 0)$ 与 $(-\ln 2, 0) \times (-\infty, 0)$ 呈指数级变窄的双曲细触手，彻底不存在面积发散的中间纵横比方块！

### 5.3 定理 36.8 & 36.9（对数网格三路解耦、三维自对偶楔形提升与四维正象限剃刀）

1. **$\ln 2 \times \ln 2$ 对数网格三路解耦（定理 36.8）**：
   在对数平面 $(t, \eta) = (\ln X, \ln Y)$ 上铺设步长为 $\ln 2$ 的正交网格 $G_{p, q} = [p\ln 2, (p+1)\ln 2) \times [q\ln 2, (q+1)\ln 2)$。对顶点 $(\alpha, \beta) = (\ln a, \ln b) \in G_{p_0, q_0}$ 的任意平移核 $(\alpha, \beta) + K_0$：
   - **Part 1（顶角 $3\times 3$ 局部胖核）**：落在 $\{p_0-2, p_0-1, p_0\} \times \{q_0-2, q_0-1, q_0\}$ 内，纵横比完全有界（$2$-胖局部三角形），每个点至多参与 $9$ 个局部桶，由 Chan & Har-Peled (`arXiv:2112.14829` `Lemma 5.10`) 局部关联界为 $O(t_0(n\log^2 n + m))$；
   - **Part 2（竖向指数尖角 Column-0）**：当 $\eta < (q_0 - 2)\ln 2$（即 $Y \le b/4$）时，$e^{\eta - \beta} < \frac{1}{4}$，故 $e^{t - \alpha} > \frac{3}{4} \implies t > \alpha - \ln\frac{4}{3} > (p_0 - 1)\ln 2$！即整条无限长下触手**完全被锁死在相邻两列 $p \in \{p_0 - 1, p_0\}$ 内**（每列点数 $n_p$ 对全体列求和仅 $\sum_p 2 n_p = 2n$，零跨列扩散！）；经平移缩放至 $X \in (\frac{3}{4}, 2)$ 即化为标准 **Column-0 指数尖角**
     $$T(a, b) \;=\; \left\{(x, y) : \frac{3}{4} < x < a < 2,\ 0 < y \le \frac{b}{4},\ \frac{x}{a} + \frac{y}{b} > 1\right\};$$
   - **Part 3（横向指数尖角 Row-0）**：当 $t < (p_0 - 2)\ln 2$ 时与 Part 2 坐标转置完全对称。
2. **单次竖切跨界二面楔的三维自对偶线性并复杂度提升**：
   在单条竖直线 $x = x_{\mathrm{cut}}$ 处，左点集 $\{x < x_{\mathrm{cut}}\}$ 与右壁族 $\{a > x_{\mathrm{cut}}\}$ 之间的跨界条件消去了右壁约束 $x < a$，退化为二维二面楔 $\{0 < y < b,\ s x + y > b\}$（$s = b/a > 0$）。虽然该族在 $\mathbb{R}^2$ 投影中的边界可两两相交 $\Theta(m^2)$ 次（非平面伪圆盘），但根据 Chan & Har-Peled (`arXiv:2112.14829` `Lemma 5.7 (I)-(II)`)，作线性嵌入
   $$\phi:\ \mathbb{R}^2 \to \mathbb{R}^3,\qquad (x, y) \;\mapsto\; (x_3, y_3, z_3) = (y,\ -x,\ y),$$
   则 $0 < y < b \land s x + y > b \iff z_3 < b \land y_3 < \frac{z_3 - b}{s}$，精确化为三维空间中由水平面 $\{z_3 = b\}$ 与绕平行线旋转斜面围成的**三维自对偶二面楔**，其在 $\mathbb{R}^3$ 中的并复杂度严格为线性 $O(m)$！故**单次**竖切的跨界 $K_{t_0,2}$-free 关联数仅为纯线性 $O(t_0(n_L + m_R))$。
3. **四维正象限精确对消剃刀（定理 36.9）**：
   为何不能对 $x$ 建一棵 $b$-叉分治树并对上述单次竖切求和直接通关？因为在一棵深度 $d = \log_b n$ 的 $b$-叉树上，每个节点内有 $\binom{b}{2}$ 对左右子块：若把右侧范围按斜率或顶高再分治，要么承受分支因子 $b$（总代价 $d \cdot b \ge \log_b n \cdot \ln b = \ln n$），要么承受层数叠加（总代价 $d \cdot \ln d$），两者精确对消于
   $$(\log_b n)\cdot \max(\ln b,\, \ln\log_b n) \;=\; \Theta(\log n)!$$
   其深层几何根源是：Pach–Tardos 四维正象限锚定盒 $\prod_{\ell=1}^4 (0, a_\ell)$ 同样满足一切一维单调投影性质，却拥有不可逾越的 $\Omega(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon})$ 下界。**任何能够突破单 log 的证明，必须显式调用四维正象限不具备的二维斜率耦合刚性（即下一节的定理 36.10 – 36.13）！**

---

## 6. Column-0 指数尖角定理链与压缩二进字典树非对称 HLD 闭合

现在固定 Column-0 点集 $P_0 \subset (\frac{3}{4}, 2) \times \mathbb{R}_{>0}$（$|P_0| = n_0$），按纵坐标二进分桶 $P_{q'} = \{p_i \in P_0 : y_i \in [2^{q'}, 2^{q'+1})\}$（$\sum_{q'} |P_{q'}| = n_0$），考察经 AES 矩形屏蔽后（一切内接矩形 $|P_0 \cap R_{x_0}(T_j)| < t_1$）两两交集 $< t_0$ 的存活尖角族 $\mathcal{Q}_0 = \{T_j = T(a_j, b_j)\}_{j=1}^{m_0}$，记斜率 $s_j = b_j / a_j$ 及其二进指数 $q_j = \lfloor \log_2 s_j \rfloor$。

### 6.1 定理 36.10（套叠尖角包含引理 / 定理 D.1）

> **定理 36.10**：设 $T_1 = T(a_1, b_1),\ T_2 = T(a_2, b_2)$ 为两颗 Column-0 尖角，满足 $a_2 \le a_1$ 且斜率相差至少 $8$ 倍（$s_2 \ge 8 s_1$）。若存在**哪怕 1 个**公共点 $p_* = (x_*, y_*) \in T_1 \cap T_2$，则对任意满足 $2 y_* \le y \le \frac{b_1}{4}$ 的点 $p = (x, y) \in T_2$，必有 **$p \in T_1 \cap T_2$**！

**三行精确不等式证明**：
1. 因 $p_* \in T_1$，有 $a_1 - x_* < \frac{y_*}{s_1}$；因 $p_* \in T_2$，有 $x_* < a_2$，故右壁水平间距被公共深点死死锁住：
   $$0 \;\le\; a_1 - a_2 \;<\; a_1 - x_* \;<\; \frac{y_*}{s_1}.$$
2. 对任意 $p = (x, y) \in T_2$（满足 $2 y_* \le y \le \frac{b_1}{4}$），首先 $x < a_2 \le a_1$ 且 $y \le \frac{b_1}{4}$；
3. 检验 $T_1$ 斜边条件 $a_1 - x < \frac{y}{s_1}$：由 $p \in T_2$ 知 $a_2 - x < \frac{y}{s_2} \le \frac{y}{8 s_1}$，叠加第 1 式与 $y_* \le \frac{y}{2}$ 即得
   $$a_1 - x \;=\; (a_1 - a_2) + (a_2 - x) \;<\; \frac{y_*}{s_1} + \frac{y}{8 s_1} \;\le\; \frac{y}{2 s_1} + \frac{y}{8 s_1} \;=\; \frac{5}{8}\frac{y}{s_1} \;<\; \frac{y}{s_1},$$
   故 $p \in T_1$！$\blacksquare$

### 6.2 定理 36.11 & 36.12（竖直空井环带锁定与 Chan 三平移 5 值 LCA 尺度耦合）

1. **竖直空井与二进环带锁定（定理 36.11 / D.2）**：
   设 $1\le a_j<2$，$2^q\le b_j/4<2^{q+1}$，故 $2^{q+1}<s_j=b_j/a_j<2^{q+3}$。取深层点行 $q^\prime=q-k$，其中 $k\ge4$。
   - 取 $x_0=a_j-2^{-k}$。矩形底边高度为 $s_j2^{-k}<2^{q^\prime+3}$，故 $(a_j-2^{-k},a_j)\times[2^{q^\prime+3},2^q)$ 包含在 $R_{x_0}(T_j)$ 内。对于存活实现，其中少于 $t_1$ 个点。
   - 同理取 $x_1 = a_j - 2^{-(k+4)}$，底边高度 $< 2^{q+3-(k+4)} = 2^{q'-1} < 2^{q'}$，故内层窄带 $(a_j - 2^{-(k+4)}, a_j) \times [2^{q'}, 2^q)$ **100% 包含于单块内接开矩形 $R_{a_j - 2^{-(k+4)}}(T_j)$**！
   - 由 $a_j-x_i<y_i/s_j<2^{-k}$，且未被第二块矩形捕获的深层点满足 $a_j-x_i\ge 2^{-(k+4)}$，得到水平环带界
     $$2^{-(k+4)} \;\le\; a_j - x_i \;<\; 2^{-k}.$$
2. **Chan 三平移几何二进树 LCA 五值尺度锁定（定理 36.12 / D.3 & D.4）**：
   对区间 $[0, 4)$ 建立三棵平移无限几何二进树 $\mathcal{D}^{(c)}$（平移量 $c \in \{0, \frac{1}{3}, \frac{2}{3}\}$）。由 Chan 三平移二进对齐引理（`arXiv:2112.14829` `Lemma 5.10` 一维特例），对任意区间 $[x_i, a_j] \subset (\frac{3}{4}, 2)$，必存在至少一个平移 $c \in \{0, \frac{1}{3}, \frac{2}{3}\}$ 使得 $x_i$ 与 $a_j$ 在 $\mathcal{D}^{(c)}$ 中的最低公共祖先区间 $I_u = [x_L(u), x_R(u))$（长度 $|I_u| = 2^{-r_u}$，$x_i \in I_{u,L},\ a_j \in I_{u,R}$）满足：
   $$a_j - x_i \;\le\; 2^{-r_u} \;\le\; 6\,(a_j - x_i).$$
   - 写 $L=x_L(u)$、$w=2^{-r_u}$、$s=b_j/a_j$。将节点内满足 $y_i>s(a_j-L)$ 的点归为可捕获点。这包含 $x_i=L$ 的格线情形。对固定 $(u,T_j)$ 的有限点集，若此类点非空，其高度余量的最小值为正，而且 $L>0$（因 $y_i<b_j$）。取 $0<h<L$ 使 $sh$ 小于这个最小余量，则所有这些点同时属于开矩形 $R_{L-h}(T_j)$。存活实现中的这类点少于 $t_1$ 个。
   - 对其余点有 $y_i\le s(a_j-L)\le sw$。结合对齐条件 $w\le 6(a_j-x_i)$ 和开斜边条件 $a_j-x_i<y_i/s$，得到
     $$y_i/s\le w<6y_i/s.$$
     由 $2^q\le b_j/4<2^{q+1}$、$1\le a_j<2$ 得 $2^{q+1}<s<2^{q+3}$。又因 $2^{q'}\le y_i<2^{q'+1}$，故 $s/12<2^{q'+r_u}\le s$。利用指数为整数，得到
     $$q'+r_u-q\in\{-2,-1,0,1,2\}.$$
     取 $(a,b,x,y)=(1025/1024,7,1023/1024,1/64)$ 即可看出为何必须保留 $2$。此时 $q=0,q'=-6$，两棵对齐树均有 $w=1/256$，且该点不属于上述可捕获点。[有理数核验](../experiments/ellipse_evidence/certificates/verify.py)逐棵检查该配置。
   - 在固定节点、固定点行及相应的五个顶高桶上，考虑左子区间的点与右子区间的壁：
     1. 右壁条件 $x_i < a_j$ 因 $I_{u,L} < I_{u,R}$ **恒真自动消去**；
     2. 顶壁条件 $y_i \le b_j / 4$ 在深层 $k \ge 4$ 下 **恒真自动消去**；
     3. 原本的三约束楔形 $T_j$ 在子问题 $(P_{q'_i} \cap I_{u,L},\, \mathcal{Q}_{u, q_j})$ 上 **100% 退化为纯二维开半平面** $\{s_j x + y > b_j\}$（平面半平面具有严格线性并复杂度，偏斜 $K_{t_0,2}$-free 关联界为纯线性 $O(|P_{u,L,q'}| + t_0 |\mathcal{Q}_{u,q_j}|)$！）
   - 顶层浅带与单行集中情形须另行计数。配套脚本 D.4 只检查有限样本上的贪心打包；该数值不证明所有单行打包的统一上界。

### 6.3 定理 36.13（无限二进树唯一非分叉几何 LCA 引理与非对称 $B$-HLD 祖先计数）

由于点坐标 $x_i$ 与右壁 $a_j$ 是任意精度实数/有理数，无限几何二进树 $\mathcal{D}^{(c)}$ 的深度 $r_u$ 可以任意大（无界深度！）。定理 36.13 在不假设任何网格字长或扩散比的前提下，纯集合论地驯服了无限深度二进树：

> **定理 36.13(a)（唯一非分叉几何 LCA 引理）**：
> 对任意有限点集 $P_0 \subset (0, 4) \times \mathbb{R}_{>0}$（$|P_0| = n_0$）与任意实数 $a_j \in (0, 4)$，考察无限二进树 $\mathcal{D}^{(c)}$ 中由所有左点产生的几何 LCA 集合
> $$\mathcal{U}(a_j) \;:=\; \big\{\, u = \mathrm{LCA}_{\mathcal{D}^{(c)}}(x_i, a_j) \;:\; p_i \in P_0,\ x_i < a_j \,\big\}.$$
> 则在 $\mathcal{U}(a_j)$ 中，**至多只有唯一 $1$ 个节点（即几何深度最大的那个节点）是非分叉节点（满足 $P_0 \cap I_{u,R} = \emptyset$）；其余一切节点全部是 $P_0$ 的压缩二进字典树 $\mathcal{T}_{\mathrm{trie}}^{(c)}$ 中的真分叉节点（左右子区间均至少含 $P_0$ 中 $1$ 个点，全树真分叉节点总数 $\le n_0 - 1$）！**

**四行集合论严格证明**：
设 $u_1 \ne u_2 \in \mathcal{U}(a_j)$ 分别由 $x_{i_1} < a_j$ 与 $x_{i_2} < a_j$ 诱导。因 $a_j \in I_{u_1} \cap I_{u_2}$，二进区间必有严格包含关系，不妨设 $I_{u_1} \supsetneq I_{u_2}$。
在较浅节点 $u_1$ 处，因 $u_1 = \mathrm{LCA}(x_{i_1}, a_j)$ 且 $x_{i_1} < a_j$，必有 $x_{i_1} \in I_{u_1, L}$ 且 $a_j \in I_{u_1, R}$。
又 $I_{u_2} \subsetneq I_{u_1}$ 且 $a_j \in I_{u_2} \cap I_{u_1, R}$，二进子树嵌套性迫使 $I_{u_2} \subseteq I_{u_1, R}$！
于是 $x_{i_2} \in P_0 \cap I_{u_2} \subseteq P_0 \cap I_{u_1, R} \ne \emptyset$，同时 $x_{i_1} \in P_0 \cap I_{u_1, L} \ne \emptyset$，证明较浅的 $u_1$ **必然是真分叉节点**！故至多只有最深的唯一一个节点可能满足 $P_0 \cap I_{u, R} = \emptyset$。$\blacksquare$

> **定理 36.13(b)（非对称 $B$-重轻链剖分双向祖先计数）**：
> 在压缩二进字典树 $\mathcal{T}_{\mathrm{trie}}^{(c)}$ 的全体 $\le n_0 - 1$ 个真分叉节点上，记 $\mathrm{sz}(u) = |P_0 \cap I_u|$，引入非对称重轻阈值 $B \ge 2$，将每个真分叉节点二分为：
> - **Case-1（左子块非极重 / 点轻侧）**：$\mathrm{sz}(u_L) \le \left(1 - \frac{1}{B}\right)\mathrm{sz}(u)$（等价于 $\mathrm{sz}(u_R) \ge \frac{1}{B}\mathrm{sz}(u)$）；
> - **Case-2（右子块极轻 / 范围轻侧）**：$\mathrm{sz}(u_R) < \frac{1}{B}\mathrm{sz}(u)$（等价于 $\mathrm{sz}(u_L) > \left(1 - \frac{1}{B}\right)\mathrm{sz}(u)$）。
>
> 则双向祖先重数严格满足：
> 1. 每个点 $p_i \in P_0$ 作为左子区间点（$p_i \in I_{u,L}$）沿根到叶路径至多经历 **$\le B\ln n_0 + 1$** 个 Case-1 真分叉祖先；
> 2. 每个实数右壁 $a_j \in (0, 4)$ 作为右子区间参数（$a_j \in I_{u,R}$）沿根到叶路径至多经历 **$1$ 个唯一非分叉 LCA + $\le 1 + \frac{\log_2 n_0}{\log_2 B}$ 个 Case-2 真分叉祖先**！
>
> **Case-1 求和的范围。** 取 $B=(\log_2 n_0)^2$。点侧项按祖先数求和为 $O(n_0\log^3 n_0)$，每个右壁至多有一个非分叉 LCA。局部半平面界中的范围侧项还要对 $(u,q^\prime,T_j)$ 求和；点的祖先数本身没有限制同一个 $T_j$ 在多个真分叉节点的贡献。由此不能直接宣布整体 Case-1 关联界已经闭合。

### 6.4 定理 36.14 – 36.16（无壁序动态双向陷阱、滑动窗口理论闭合、窗帘/共点三角形双对数强网与三片分解）

针对第 6.1 节的右壁序假设 $a_2 \le a_1$ 与第 6.2 节末尾留下的「顶层浅带与单行集中统一理论上界」，我们进一步证出三条精确结构定理：

1. **定理 36.14（无壁序动态双向陷阱引理、顶层浅带与滑动 $W$-八度窗口统一闭合）**：
   - **消除壁序 $a_2 \le a_1$ 的动态双向陷阱**：设 $T_1 = T(a_1, b_1), T_2 = T(a_2, b_2)$ 满足 $1 \le a_1, a_2 < 2$（**无需 $a_2 \le a_1$，$a_1 < a_2$ 与 $a_1 \ge a_2$ 均适用**）及顶高桶 $q_1 \le q_2 - 5$（其中 $2^{q_i} \le \frac{b_i}{4} < 2^{q_i+1}$，故 $s_2 > 2^{q_2+1} \ge 8 \cdot 2^{q_1+3} > 8 s_1$）。若存在公共点 $p_* = (x_*, y_*) \in T_1 \cap T_2$ 位于点行 $2^{q_*} \le y_* < 2^{q_*+1}$，取单块内接开矩形阈值 $x_1 := a_2 - \frac{2^{q_*+1}}{s_2} \in (\frac{31}{32}, a_2)$：
     对任意满足 $q_* + 2 \le q'_p \le q_1 - 1$ 的点 $p = (x, y) \in P_0 \cap T_2$：
     - 若 $x > x_1$：因 $y \ge 2^{q_*+2} > 2^{q_*+1} = s_2(a_2 - x_1)$ 且 $y < 2^{q_1} < b_2$，点 $p$ 落入**同一块**内接开矩形 $R_{x_1}(T_2)$（在 AES 存活实现中此类点总数 $\le t_1 - 1$）；
     - 若 $x \le x_1$：则 $a_2 - x \ge \frac{2^{q_*+1}}{s_2} > \frac{y_*}{s_2} > a_2 - x_* \implies x < x_* < a_1$（**无论 $a_1 < a_2$ 还是 $a_1 \ge a_2$ 均无条件成立！**），同时 $y < 2^{q_1} \le \frac{b_1}{4}$ 且 $a_1 - x = (a_1 - a_2) + (a_2 - x) < \frac{y_*}{s_1} + \frac{y}{8 s_1} < \frac{5}{8}\frac{y}{s_1} < \frac{y}{s_1}$，故 $p \in P_0 \cap T_1 \cap T_2$（在 $t_0$-分离打包中此类点总数 $\le t_0 - 1$）！
     因此，对任意 $q_1 \le q_2 - 5$ 的存活打包对与任意 $p_* \in P_0 \cap T_1 \cap T_2$，$T_2$ 在中间八度带 $[q_* + 2,\, q_1 - 1]$ 内的总点数恒 $\le t_0 + t_1 - 2$。
   - **顶层浅带与任意滑动 $W$-八度窗口的严格理论上界（补齐第 6.2 节理论缺口）**：
     - **滑动 $W$-八度窗口（含 $W = 0$ 单行集中特例）**：固定任意整数 $q^* \in \mathbb{Z}$ 与窗口宽度 $W \ge 0$，考察点带 $P_{[q^* - W, q^*]} = \{p_i \in P_0 : 2^{q^* - W} \le y_i < 2^{q^* + 1}\}$。对一切满足 $q_j \ge q^* + 1$ 的尖角 $T_j$，因 $\frac{b_j}{4} \ge 2^{q_j} \ge 2^{q^* + 1} > y_i$ 在 $P_{[q^* - W, q^*]}$ 上恒真，顶壁约束完全消去，$T_j$ 在 $P_{[q^* - W, q^*]}$ 上与二维二面楔 $\{x < a_j,\ -y < s_j x - b_j\}$ 的关联图完全相同。由 Chan & Har-Peled `Lemma 5.7 (II)`（`arXiv:2112.14829`），对满足 $|P_{[q^* - W, q^*]} \cap T_j| \ge \gamma r'$ 的任意 $K_{t_0, t_0}$-free 子族 $\mathcal{M}_W(q^*)$，取 $\delta_0 \le \frac{\gamma}{2 C_{\mathrm{wedge}}}$ 即得 $|\mathcal{M}_W(q^*)| \le |P_{[q^* - W, q^*]}|$，对全体 $q^* \in \mathbb{Z}$ 求和得统一理论上界 $\sum_{q^* \in \mathbb{Z}} |\mathcal{M}_W(q^*)| \le (W + 1) n_0$（例如取 $W = \lceil (\log_2 n_0)^2 \rceil$ 即证一切在某 $(\log_2 n_0)^2$ 八度窗口聚集 $\ge \gamma r'$ 点的尖角总数 $\le O(n_0 \log^2 n_0)$）。
     - **顶层浅带（$q_j - 3 \le q'_i \le q_j$）**：固定顶高桶 $q_j = q$，作统一线性缩放 $(x, y) \mapsto (x, 2^{-q} y)$。由 $1 \le a_j < 2$ 与 $1 \le 2^{-q}\frac{b_j}{4} < 2$ 知缩放后斜率 $s'_j = \frac{2^{-q} b_j}{a_j} \in (2, 8)$，故同桶尖角全部为最小内角 $\ge \arctan(1/8) > 7.1^\circ$ 的**一致胖直角三角形**。在点带 $P_{[q-3, q]}$ 上直接应用 Chan & Har-Peled `Lemma 5.10`（胖三角形 $K_{t_0, t_0}$-free 关联界 $O(t_0(|P|\log^2(|P|+2) + |\mathcal{F}|))$），取 $\delta_0 \le \frac{1}{4 C_{\mathrm{fat}}}$ 即得顶层浅带聚集 $\ge r'/2$ 点的尖角总数 $\sum_{q \in \mathbb{Z}} |\mathcal{M}_{\mathrm{top}}(q)| \le 4 n_0 \log^2(n_0 + 2)$。
     - **$K$-层清洁归约**：将剩余超弥散尖角按 $y$ 从底到顶等分为 $K$ 层 $B_0^+(T_j), \dots, B_{K-1}^+(T_j)$；任何至少含一层「不被任何 $q_i \le q_j - 5$ 的尖角触碰」的尖角，其单点跨桶重数 $\le 5$，由 `Lemma 5.10` 总数亦不超过 $5 K n_0 \log^2(n_0 + 2)$。

2. **定理 36.15（四参数窗帘族 $\mathcal{C}$ 与含公共点无界纵横比平面三角形族 $\mathcal{T}_{\ni 0}$ 的 $O\!\left(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\right)$ 强 $\varepsilon$-网定理）**：
   - 考察平面四参数窗帘族 $\mathcal{C} = \big\{\{(x, y) \in \mathbb{R}^2 : c < x < c',\ y < \alpha x + \beta\}\big\}$。在相对近似压缩底集 $P$（$|P| = n = O(\frac{1}{\varepsilon^2}\log\frac{1}{\varepsilon})$）上按横坐标建立平衡中位数二分树 $\mathcal{T}_X$：任何窗帘 $C \in \mathcal{C}$ 在分割 $(c, c')$ 的唯一最高节点 $u \in \mathcal{T}_X$（$c < \xi_u < c'$）处被一分为二——在左子集 $P_{u, L} \subset \{x < \xi_u\}$ 上右竖墙 $x < c'$ 恒真消去，在右子集 $P_{u, R} \subset \{x > \xi_u\}$ 上左竖墙 $x > c$ 恒真消去，**左右两半同时退化为 `Lemma 5.7 (II)` 的二维二面楔**（经 $(x, y) \mapsto (x, y, x) \in \mathbb{R}^3$ 提升为三维线性并复杂度楔形，单节点浅胞腔复杂度 $\varphi = O(1)$）！汇总 $\mathcal{T}_X$ 全部 $\lceil \log_2 n \rceil$ 层得代理集系 $\mathcal{C}'$ 的浅胞腔复杂度 $\varphi_{\mathcal{C}'}(n) = O(\log n)$，由 Mustafa–Varadarajan `Theorem 47.5.1`（Aronov–Ezra–Sharir 代理归约）无条件给出规模 $O\!\left(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\right)$ 的强 $\varepsilon$-网！
   - 对任意含原点（或固定公共点 $p_0$）的无界纵横比平面开三角形，先分解为至多 $3$ 个以原点为顶点的子三角形，再分 $\{x > 0\}$ 与 $\{x < 0\}$ 半平面施以射影双射 $(x, y) \mapsto (y/x, -1/x)$（模块 8 精确有理核验），即精确化归为窗帘族 $\mathcal{C}$，故 $\mathcal{T}_{\ni 0}$ 同样无条件拥有规模 $O\!\left(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\right)$ 的强 $\varepsilon$-网！

3. **定理 36.16（直角三角形三片竖切恒等分解与 $(a, \tau)$-对偶欧氏三角形表示）**：
   - 为何双参数核 $\mathcal{T}_2^*$（及四参数 $\mathcal{T}_{\mathrm{right}}$）不能直接套用定理 36.15 的窗帘一刀切证明？因为 $\Delta(a, b)$ 的三个顶点 $(0, b), (a, 0), (a, b)$ 在射影平面 $\mathbb{RP}^2$ 中**没有任何一个是固定点**！当用竖直线 $X = \xi \in (X_L(T), X_R)$ 切割直角三角形 $T = \{X < X_R,\ Y < Y_T,\ s X + Y > c_0\}$（记交点纵坐标 $y_* = c_0 - s\xi$）时，在 $X \ne \xi, Y \ne y_*$ 上恒有精确不交三分：
     $$T \;=\; \underbrace{\big(T \cap \{X < \xi\}\big)}_{S_1\text{（三维线性并复杂度楔形）}} \;\sqcup\; \underbrace{\big((\xi, X_R) \times (y_*, Y_T)\big)}_{R_{\mathrm{top}}\text{（轴平行矩形）}} \;\sqcup\; \underbrace{\big\{(\xi < X < X_R,\ c_0 - s X < Y < y_*)\big\}}_{T_{\mathrm{bot}}\text{（右下递归子直角三角形）}}.$$
   - 在倒数斜率参数空间 $(a, \tau = a/b)$ 中，Column-0 关联谓词 $(x_i, y_i) \in T(a_j, b_j)$ 精确对偶于底顶点 $(x_i, 0)$ 锚定在水平线 $\tau = 0$ 上的欧氏三角形 $T^*(x_i, y_i) = \{(a, \tau) : x_i < a < x_i + y_i\tau,\ 4 y_i\tau \le a\}$。（在 `PTS_Z2_N29_R4` 与 $N \le 128$ 多尺度位反转及 40 轮整数横截演化搜索中，单向双参数核 $\mathcal{T}_2^*$ 因对数面积 $\frac{\pi^2}{6}$ 限制实测整数横截比始终 $\tau\varepsilon \le 1.5000$，与四参数 $\mathcal{T}_{\mathrm{right}}$ 的 $\frac{60}{29} \approx 2.069 > 2$ 形成鲜明对照。）

---

## 7. 对抗样本与未决问题

### 7.1 几何剥离、存活迹和贪心打包

两次历史扫描共 36 组参数，分别记录了 107,239 和 455,466 个采样重迹，合计 562,705。这是各次运行的计数之和，未在不同参数行之间去重。程序按点集对**采到的候选**去重，并以浮点容差判断开边界；未穷举连续参数空间。[逐行对照表](../experiments/ellipse_evidence/observations/comparison.tsv)保留了所有参数、旧口径、新口径及贪心打包比。

| 点集与参数 | $n$ | $r$ | $t_0/t_1$ | 采样重迹 | 首个实现存活（旧） | 至少一个采样实现存活 | 修订后贪心打包数 |
|---|---:|---:|---:|---:|---:|---:|---:|
| LogBitRev\_L16.6 | 1024 | 16 | 4/4 | 0 | 0 | 0 | 0 |
| MultiScale\_SigmoidBand | 1024 | 16 | 4/4 | 51106 | 719 | 730 | 2 |
| ShearedLogBitRev\_w0.5 | 1024 | 16 | 4/4 | 4524 | 2 | 2 | 2 |
| ShearedLogBitRev\_w2.0 | 1024 | 16 | 4/4 | 1043 | 3 | 3 | 3 |
| ShearedLogBitRev\_w8.0 | 1024 | 16 | 4/4 | 0 | 0 | 0 | 0 |
| SemiLog\_BitRev\_D\_logN | 1024 | 12 | 3/3 | 63059 | 0 | 0 | 0 |
| SemiLog\_BitRev\_D\_2.5logN | 1024 | 12 | 3/3 | 58805 | 0 | 0 | 0 |
| DyadicCascade\_D10 | 1023 | 12 | 3/3 | 63056 | 0 | 0 | 0 |
| Anisotropic\_LogBitRev\_6x20 | 1024 | 12 | 3/3 | 36902 | 0 | 0 | 0 |

对 S 型反链带的 1,024 点实例，旧程序在 51,106 个互异采样重迹中留下了 719 个。允许同一迹的其他参数实现参加剥离判定后，留下 730 个。两个口径下都贪心装入 2 个，归一化打包比均为 $2\cdot16/1024=0.03125$。贪心数是可行打包的大小，不能给出最大打包的上界。36 行中有三行的存活数改变，分属该族的 256、512、1,024 点实例。

**去重次序为何影响结果。** 对 $P=\{(2,3),(3,2)\}$，$\Delta(t,t)$ 在 $t=7/2$ 和 $9/2$ 都切出整个 $P$。有一个规范内接矩形覆盖两点，当且仅当存在 $t-2<x_0<2$。因此在阈值 2 下，前一实现被剥离，后一实现存活。程序按“存在存活实现”计数时，只能在某个实现已经通过后跳过该迹的后续实现。即便所有采样实现均未通过，也不能据此排除未采到的实现。

**几何内接和迹内接。** 同一轮 96 点单双曲线链，$r=12$，共有 14,178 个采样迹。要求矩形几何上包含在当前椭圆中时，程序报告 1,386 个极小存活项，分布于 14 个桶；改为只要求矩形在点集上的迹包含于椭圆迹中时，极小存活项为 0。[同轮逐级对照](../experiments/ellipse_evidence/observations/task-7444.txt)使用同一批候选。表格中的两种“按实现”统计均属于几何内接检验。

**关联数是另一项测量。** [定向演化](../experiments/ellipse_evidence/observations/step-7682.txt)只运行 $n=16,32,64$，$t_1=3$ 下的 $2.844$ 来自 $n=32$。对 $n=64$ 的 LogBitRev，[较早版本](../experiments/ellipse_evidence/observations/task-7673.txt)得到 $3.422$，调整均匀度窗口后得到 $3.328$。两者均为有限搜索所得的关联数除以 $n$。已保存的[平衡树实验快照](../experiments/ellipse_evidence/observations/balanced-tree-snapshot.txt)中，256 点底池与多尺度点簇的重迹、存活迹、打包数分别为 89、18、11。右向毛毛虫样本在扣除前驱矩形后仍跨两层。这组早期观察没有给出统一层数界。

### 7.2 继续证明上界所需的条件

补充推导见[笔记 36a](36a_bucket_charging_and_strong_nets.md)。其中证明了固定层数时清洁子族的线性打包界及按非空高度行计数的窗口界，给出可同时避开一张小矩形网的反例，并用 Chan–Har-Peled 的 Lemma 5.10(III) 和 Corollary 5.11 独立推出 36.15。一般单向核的逐壳层近线性打包界仍待证明。

下面列出尚需处理的几何与计数问题。第 6 节的点侧计数和本节的有限扫描均不足以推出一般上界。

1. **缺口一（双参数核 $\mathcal{T}_2^*$ 内部：超弥散 $K$-层级联与树节点跨层范围侧汇总）**：
   - 经定理 36.14 闭合顶层浅带、单行集中、任意 $(\log_2 n_0)^2$-八度滑动窗口集中以及含至少一个清洁层的尖角之后，唯一尚未在理论上封顶于 $O(n_0 (\log n_0)^A)$ 的情形，是**同时**满足以下两项严苛约束的超弥散级联族：(a) 在任意 $(\log_2 n_0)^2$ 个连续二进八度内点数均 $< \gamma r'$；且 (b) 按高度切分的全部 $K$ 层均被顶高桶 $\le q_j - 5$ 的更小尺度存活尖角逐层击中，并在压缩字典树 HLD 的真分叉节点（Case-1 范围侧多节点重复现身或 Case-2 左右毛毛虫）上分散激活定理 36.16 的右下递归残片 $T_{\mathrm{bot}}$。
   - **打包目标。** 第 3 节给出条件引理。若能给压缩底集上每个幸存壳层构造覆盖整层的代表族，并证明 $m_\ell\le Cn(\log n)^A$，即可得到双对数上界。二点浅迹数量本身不否定这一路线；第 7.1 节给出的贪心数也没有证明所需的规模界。
2. **缺口二（从双参数核 $\mathcal{T}_2^*$ 抬升回 $\mathcal{P}_{\mathrm{tooth}}$ / $\mathcal{T}_{\mathrm{right}}$ / 一般轴平行椭圆 $\mathcal{E}_{\mathrm{axis}}$ 的维数与曲率鸿沟）**：
   - 如定理 36.5 严格证出，四参数直角三角形 $\mathcal{T}_{\mathrm{right}}$ 经二维范围树切割后的象限残片保有 **3 个**独立参数 $(Y_T, s, c_0)$（无原点锚定约束），凹抛物线齿 $\mathcal{P}_{\mathrm{tooth}}$ 同样保有 3 个参数 $(a, \alpha_2, s)$；
   - 再从二次抛物齿抬升回一般四参数开椭圆 $\mathcal{E}_{\mathrm{axis}}$ 时，还必须正面跨越 [笔记 35 定理 35.3](file:///C:/Users/Administrator/OneDrive/桌面/workspace/PvsNP/notes/35_general_axis_ellipses_holy_grail_and_bisection_frontiers.md#L79-L90) 的双层交错护卫圆弧**奇三次 Chebyshev 矢高屏障**（即代理形状本身必须升级至中心二分跨界单侧椭圆弧或分段三次曲线族）。

---

## 8. 复现指令

在工作区根目录运行以下命令检查有限实例。大规模统计的原始记录、修订版本与运行方法见[实验说明](../experiments/ellipse_evidence/README.md)。

```powershell
uv run python src/t2_star_packing_and_column0_op2a.py
```
