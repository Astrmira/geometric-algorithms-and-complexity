# 七组几何问题的结论与剩余问题

这里按所问对象区分答案。各节的[研究增补](advances/README.md)记录 12 月 30 日整理的后续工作，原书断言仍按 v5 编号。旧资料在 [bdcb7db](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/bdcb7db20ae98fe25def9969ead6121b6e23984e866afcc2aad415e93ca4f60f/experiments/frontier_followup)。12 月 21 日和 24 日的材料按结论合并，采用的证明与条件见[中英文证据表](evidence.tsv)、[双版页码](pages.tsv)和[复算说明](../experiments/geometry_20261224/README.md)。手册第 2 问的一般凸集弱网另见[第 6 章](results.md#r06p)。

给定 $N$ 个可选标签，$\tau_r$ 是命中所有含至少 $r$ 个标签的查询所需的最少标签数，$R=N/r$。同一类输入上的最坏值记作 $H(N,r)$。下文的「已定」指题中量词下已有证明，「有条件」包括只对指定模型、固定坐标或某一参数区间成立的定理。「仍待解」只列尚未由这些证明推出的结论。有限证书与渐近构造分开计。

| 组别 | 已能回答的代表问题 | 剩余问题中最能区分现有解释的一问 |
|---|---|---|
| [C1](#c1) | 四维同一序列全门槛，三维稳健窗口、受限增长律、参数接触与支撑分类 | 三维同一批点能否在一个多项式门槛窗口始终付出完整对数？ |
| [C2](#c2) | 查询预算紧阶、半径谱、曲率与球冠半径表、真实距离矩 | 对数位三维原始强网能否达到 $R\ln R$？ |
| [C3](#c3) | 共同次序的整数窗口和对齐临界保证、指定球冠分组的全门槛存储阶 | 自由三维能否只准备常数套点集？ |
| [C4](#c4) | 形状数、跨度及中心线数的联合阶，七点临界商由三参数族给出 | 八点完全点对图的临界商是多少？ |
| [C5](#c5) | 三点门槛至 15 点、固定十六点样本的 119 种排除 | $H(16,3)$ 等于 11 还是 12？ |
| [C6](#c6) | 四维横截比可趋一、刻面局部缺陷与极值首项 | 四维独立数能否降至 $O(N^{1-\delta})$？ |
| [C7](#c7) | 七元三列 49 条、135 点整表、等距采样反例的最小字母数 | 一般三阶词的整轴判据是什么？26、27 字母能否达到抽象极值？ |

<a id="c1"></a>

## C1　一次选点，反复更换门槛

**已定。** 三维球与轴平行椭圆在 $R\to\infty$ 时均有 $H(N,r)\sim N(1-e^{-\ln R/r})$。特别地，$r/\ln R\to\infty$ 时首项是 $R\ln R$，$r\sim\lambda\ln R$ 时选取比例趋于 $1-e^{-1/\lambda}$。这里每个 $r$ 都可换输入。手册第 6 问的存在性已由四维单位球达到，同一条有理点列可同时服务所有门槛，另有固定无原子律。参见[临界曲线](../notes/110_threshold_profile.md)和[固定序列](../notes/93_fixed_sequence_unit_balls.md)。

[半径下限为一的前缀问题](results.md#r10p)有完整的双向答案。若 $G(1)=1$、$G$ 非降且 $G(x)/x$ 非增，则一条三维单位球内点列对所有前缀、门槛和非空半径集合 $M\subset[1,\infty)$ 同时实现 $\Theta(G(R))$。反向只用单半径即可。该条件限制增长至多线性，不能据此把三维最坏的 $R\log R$ 同时放到一个样本上。

[平面条带和刚性透镜](results.md#r10s)把限制移到查询侧。$g$ 个公共刺点或 $g$ 个轴向都给出 $R\min\{r,\log(2+R),\log(2+g)\}$ 的最坏阶。透镜是两个球的交。单个球另有[辅助迹准则](results.md#r10a)和[参数超平面准则](results.md#r10h)。

**有条件。**

- [三维连续块与删点](../paper/geometric-transversals/chapters/10-exchanges.tex)允许任取连续 $N$ 项，任留 $M$ 项。对预先固定的 $A>0$，若 $rN/M\le(\log_2 N)^A$，有共同内球的单位球已迫使选择 $\Omega_A(M\min(1,\ln N/r))$ 个标签。另有同一临界带的首项、次幂窗口的部分增益及[固定无原子律](../paper/geometric-transversals/chapters/10-clocks.tex)的全质量双对数保证。独立抽样的[几乎必然结论](../paper/geometric-transversals/chapters/10-occupancy.tex)另计。
- 同一条特制共核点列在多项式带得到双对数，它在该带的最弱门槛即使开放所有球也只达双对数。完整未复制共切数字网格在 $r\ge C\log N$ 时对所有球只需 $O(N/r)$。这些上界分别依赖点列和支撑。两族层状表、区间开关、删前缀、共用行向量、数字地址碰撞和平行线各有独立限制，详见[第 12 章](../paper/geometric-transversals/chapters/12-samples.tex)。
- 六点四方向的条带表符号秩为 6，超过三维球表的 5。它排除了任意条带表整表转写。三维开四面体有[多尺度正例](../notes/238_all_scales_for_tetrahedron_conflicts_with_linear_cuttings.md)和[固定障碍序列](../notes/239_one_sequence_of_parallel_triangle_obstacles.md)。它们能帮助区分「共用点集」与「球面几何」两种困难。
- [同一排列](../paper/geometric-transversals/chapters/12-bands.tex)在每个昂贵门槛留下仍需同阶代价的行，能同时回避少量指定点、避开前一段并抵抗给定维数的统计量。[共同加权律](../paper/geometric-transversals/chapters/12-messages.tex)把分离尺度的预测失败指数相加。这里先假设同一输入每一层昂贵，结论给出必要条件，尚未推出该输入的存在性。
- [独立移动](../paper/geometric-transversals/chapters/12-residual.tex)要求一项正比例的命中和排除局外点在指定块内对所有代表都成立。单门槛能留下仍昂贵的余部，其中占原块正比例的余部中几乎每个 25 元组对任意代表都有秩至少 13。若全窗口昂贵且共同位置单元有多项式描述高度，能保留同一余部，几乎每个 14 元组均满秩。后一结论允许舍去总调和权重为 $o(\ln N)$ 的门槛。
- [列与路径](results.md#r10c)给出可实现深度二与不可实现深度三的分界。后者只要五个角色、两条细路径和九个全列测试。去掉标记点共面性，有十五点反例。三份全表仍不能放在三次有理参数曲线上。

**研究增补。** 在固定多项式窗口内，允许损失固定正比例时，常数套、单套和有界有理点列前缀的存在性等价。非脐曲面小片还可保留逐门槛首项。[条件与证明](advances/samples.md#c1)

**仍待解。** 能否对每个足够大的 $N$ 一次选定互异三维点，使所有 $1\le r\le N$ 同时满足 $\tau_r\gtrsim\min\{N,R(1+\ln R)\}$？只取无穷多个 $N$ 或只取 $[N^{1/3},N^{2/3}]$ 仍有意义。换成一个固定无原子律要求所有质量尺度都有完整对数，也有待证明。跨门槛使用同一个网将改变问题。

<a id="c2"></a>

## C2　精度、间隔、形状和稀疏度

**已定。** [真实距离矩](../paper/geometric-transversals/chapters/11-physical.tex)对固定 $p,q,K>0$、$V_q\le K\eta^p$、在容许间隔 $\eta$ 上取上确界，区分有界与自由样本、单位球与任意半径，给出了每一档的幂次。这里每个点到每个查询球面的欧氏距离都至少为 $\eta$。平方距离差和提升后单位法向量的间隔另有定理。

[有限查询](results.md#r02q)给出三维单位球的精确数量尺度。至多 $Q$ 个查询时，
$$
 H_Q(N,r)\asymp\min\{Q,R\min(r,\log(2+R),\log(2+Q/R))\}.
$$
共同严格内点不改变这个阶。若站点和球心都只有对数位，下界还要在内层与 $\sqrt{\log(2+N)}$ 取最小。另有[球迹的半径区间和稳定端点](results.md#r10r)。在球心受限于指定球冠且没有净空要求时，令 $K$ 为长度等于弦直径的区间所含允许半径数的上确界，[最坏代价](results.md#r11mc)为 $\Theta(R\min(r,\log(2+R),\log(2+K)))$。下一表改用带净空的模型。

[半径表分类](../paper/geometric-transversals/chapters/11-aperture.tex)令点直径至多 $D$、球心直径至多 $A$，$0<A,D\le1$，半径在非空 $S\subset[1,2]$ 中。令 $K$ 为宽 $A$ 的窗口内 $S$ 中最多能取多少个两两相距至少 $\eta/D^2$ 的值。给定 $D,A,S$ 随 $\eta$ 的变化，逐个 $R$ 再对 $\eta$ 取上确界，原始、对偶两侧按首个满足的条件同阶。

| 当 $\eta\downarrow0$ 时的条件 | 最坏阶 |
|---|---|
| $AD=O(\eta)$ | $\Theta(1)$ |
| $(AD)^2=O(\eta)$ 且 $K=O(1)$ | $\Theta(R)$ |
| 其余情形 | $\Theta(R\ln R)$ |

**有条件。**

- [支撑的角色](results.md#r02f)会改变主项。站点受限于 $g$ 个平面付 $g$，球心受限于 $g$ 个平面只付 $\log(2+g)$，两者均先与 $r,\log(2+R)$ 取最小再乘 $R$。弯曲单位管面上[形算子检验](results.md#r02b)区分完整对数构造和迭代对数上界。[固定运动](results.md#r02m)有准解析类的分界，有限位高与[中心轨迹](results.md#r02p)另有条件。
- 固定预算令 $H=1+AD/\eta$，$J=1+(AD)^2/\eta$。单一半径且 $J\le R^{2-\delta}$ 时两侧均为 $\Theta_\delta(\min(H,R))$。$J\ge R^{2+\delta}$ 时至少为 $\Omega_\delta(R\sqrt{\ln R})$，在 $A=D=1$、$\eta=R^{-2-\delta}$ 已能只用对数位。允许在宽 $B\le A$ 的区间内选至多 $k$ 个半径，令 $W=1+BD^2/\eta$，$Z=\min(W,\sqrt{HW}/R)$。前一个幂次区内对偶代价恰为 $\Theta_\delta(\min(H,kR,R\ln(2+\min(R,Z))))$。原始一侧和临界区间的[重复见证计数](../paper/geometric-transversals/chapters/11-winners.tex)给出上界。固定任意半径表、允许选择最难表、只承诺表中有许多分离值，对应三种量词。
- [十四列评价](../paper/geometric-transversals/chapters/11-darboux.tex)秩至多 12 时线性，至多 13 且每个数 $B$ 位时为 $O(\min\{N,R[1+\ln\min\{R,B\}]\})$。[移动方程](../paper/geometric-transversals/chapters/11-uniform.tex)覆盖 2 至 13 条逐点约束。[数值秩](../paper/geometric-transversals/chapters/11-moments.tex)、[平均残差](../paper/geometric-transversals/chapters/11-mean-powers.tex)和[成对投影](../paper/geometric-transversals/chapters/11-paired.tex)分别保留矩和归一化条件。
- 数据和查询两端的有理位长可在固定维自由球表上相互转移。平行中心、柱面支撑、双切椭圆及[乘积表](../paper/geometric-transversals/chapters/11-product-precision.tex)各有更强限制。乘积表的指定真命中比例和假命中预算下，位长紧阶 $\Theta(L^2/\ln(2+F/L))$ 也适用于内球、外球、半空间任意混合的严格测试。$L$ 为词长，$F\le q^{\lambda L}$，$0<\lambda<1$。保留整张分数表与只保留命中符号的要求不同。[局部圆、方向和径向剖面](../paper/geometric-transversals/chapters/11-profiles.tex)的必要性对未被小网命中的查询成立，拟合对象可随查询和观察尺度改变。
- $r=\Theta(\ln N)$、每对点的共度有界且坐标为对数位时，[稀疏关联](../notes/103_sparse_ball_incidence.md)至多有 $N^{1+o(1)}$ 条 $r$ 元边。允许更大重叠时另有[投影分散假设](../notes/112_overlap_entropy.md)。
- 对数位、$k\asymp\ln n$ 的昂贵球迹有满足指数交叠尾界的分布。[任意顶点方向集中](../paper/geometric-transversals/chapters/11-concentration.tex)容许看过迹后再选实顶点，除去分布上至多 $n^{-\delta}$ 的迹，每个顶点仅需常数个半角 $n^{-\delta}$ 的锥覆盖该迹除 $\epsilon k$ 外的命中。另一个[外球约束](../paper/geometric-transversals/chapters/11-contacts.tex)说明，大量命中不满足四个局外球的带松弛量方向测试时有共同小网。四个非负系数的和没有统一上界。
- [四面体数位](results.md#r11dg)的指定子对表有精确临界底数 $\beta^2(\beta-1)(\beta-2)=1$，$2.17872<\beta<2.17873$。这张表在各层给 $3/2$ 倍线性代价，未强迫完整对数。[私有块](results.md#r11pc)在单位球归一化下的最优平方净空阶为 $1/K$，可同时承载固定加权圆盘表。

**研究增补。** 七个移动方程在一阶矩 $O(\gamma^{3/2})$ 下保留逆 Ackermann 上界。共点直线与两点圆束的强网有紧阶。低共度限制只覆盖指定的多级收集表。[模型与复核](advances/samples.md#c2)

**仍待解。** 自由三维原始强网能否同时做到 $N=\Theta(R\ln R)$、每个参数 $O(\log N)$ 位和 $\Omega(R\ln R)$？单半径 $J\asymp R^2$ 尚有线性至双对数的差距。还需确定任意给定有限预算、平方距离间隔和三维归一化点间距的紧阶，十方程一阶矩 $O(\gamma)$ 能否保留线性界，以及无精度限制时低共度与多项式平均度能否并存。

<a id="c3"></a>

## C3　要存几套样本

**已定。** $K_\eta(I)$ 要求每个 $r\in I$ 可从预先存好的样本中挑一套达到同类最坏值的 $\eta$ 倍，固定 $0<\eta<1$。通用积分下界为 $\eta\sum_{r\in I}H(N,r)/\max_P\sum_{r\in I}\tau_r(P)$，通用上界为 $1+\lfloor\ln N/\ln(1/\eta)\rfloor$，假设分母为正。[对偶矩形](../paper/geometric-transversals/chapters/12-localized.tex)对任意整数窗口的答案为
$$
 \Theta_\eta\left(1+\ln_+\frac{v}{\max\{u,\lceil\log_2(2N)\rceil\}}\right)
 \quad(I=[u,v]),\qquad \ln_+x=\max(0,\ln x).
$$

在[共同次序表](results.md#r12n)内令 $L=\ln N$，层长乘积至多 $N^C$。固定 $C,\eta$ 时，窗口 $[u,v]$ 的最少表数为
$$
 \Theta_{C,\eta}\!\left(1+\ln\frac{\ln(2+v/L)}{\ln(2+u/L)}\right).
$$
在[球冠的指定分组查询](results.md#r12k)内，用 $s$ 张表同时保住所有门槛的最佳比例为 $\Theta(\min\{1,1/L'+s/\ln(2+N)\})$，其中 $L'=\min\{\ln(2+K),\ln(2+N)\}$。这里额外的球迹不参与计价。

**有条件。**

- [共同次序表](../paper/geometric-transversals/chapters/12-common-order.tex)在层容量乘积至多 $N^C$、每层可独立取一个块内区间和一个单点时，非临界窗口在避开取整与预算等号的条件下化为有限分组。临界尺度 $L=N^{C/h}$、$r/L\to\lambda\ge h\ge2$、$C/h<1$ 时，近最优强迫前 $h$ 个归一化容量收敛到 $(s,\ldots,s,s^{1-h})$，其中 $s\ge1$ 且 $(h-1)s+s^{1-h}=\lambda$。双层任意有限组 $\lambda_i\ge2$ 的联合保证有精确可行域。$\lambda=2,4$ 的最佳共同极限比例是 $(2+\sqrt3)/(5+\sqrt3)$，恰在等号的有限舍入需另算。
- [多个主层共用分划](results.md#r12j)时有一般层数的联合可行域。[双偏移](results.md#r12y)保留整数相位与共振端点。[多项式门槛区间](results.md#r12lp)内给出逐坐标误差 $\xi N/r$ 的联合近似。实现所有重区间并时，还要满足[两序刚性](results.md#r12x)。
- 全部真实球查询下，[边界密度](results.md#r10e)、[半径变化](results.md#r10g)、[高斯观测](results.md#r10n)、[完整格点](results.md#r10k)和[格内扰动](results.md#r10j)分别给出期望阶、确定性阶或同时估计。随机模型的高概率结论限于各自假设。
- 在 $[N^a,N^b]$、固定 $0<a<b<1$，多项式位数的轴平行椭圆与抛物柱面球均有 $\Omega((\ln\ln N)^{1/64})$ 至 $O(\ln N)$。不限位数、固定某个正比例时，[共同圆柱面](../paper/geometric-transversals/chapters/12-cylinder.tex)上的 $O(\ln N/\ln\ln N)$ 套样本可以对照自由三维球的最优值。在同一单位圆柱面上，若数据为多项式位有理数，就算查询球完全自由，对照自由三维最优值仍至少需 $\Omega((\ln\ln N)^{1/64})$ 套。[有序分离的轴段](../paper/geometric-transversals/chapters/12-arms.tex)在文中的角间距和轴向收缩假设下，每球最多五个例外组，其余命中至多十一段整组，允许各段的精度不同。
- [分离块与前缀](results.md#r12b2)有两条独立限制。若每迹至多取 $q$ 个块、每块至多 $D$ 个整行，倍增门槛上 $\sum_k k\tau_k/(ND)\le2q$。若每层五中心矩阵的逆范数满足分离不等式，完整 $b$ 叉前缀树的所有球迹均有 $\tau_k\le4bN/k$。两条结论都有额外前提。

**研究增补。** 自由球允许把有限样本连同见证球隔离合并，因而正比例存在性可与 C1 一同处理。在三维矩曲线上，整段多项式窗口的嵌套强网最优比趋于 $1/\ln 2$。[窗口与量词](advances/samples.md#c3)

**仍待解。** 自由三维能否只存常数套？去掉位数限制后，受限支撑上是否仍必发散？有位数限制时的紧阶、未对齐的三层以上临界比例的联合可行域、临界等号及共同次序表到真实几何的实现均要独立处理。

<a id="c4"></a>

## C4　椭圆的形状和支撑

**已定。** 单一轴比原始强网为 $\Theta(R)$。任意固定正宽有界轴比桶的原始强网为 $\Theta(R\alpha(R))$，对偶强网为 $\Theta(R\ln(2+\alpha(R)))$，弱网为线性。这里 $\alpha$ 是逆 Ackermann 函数。旧 2b 的普遍线性猜想已经否定。在 $[1/c,c]$ 内任选至多 $s$ 种比例，中心在至多 $t$ 条水平或竖直直线上，$c>1$、$U=\min(s,t,R)$，[联合阶](../paper/geometric-transversals/chapters/05-bucket.tex)为
$$
 P\asymp R[1+\alpha(U)+\min(\ln U,\ln(1+\ln c))],\qquad
 D\asymp R[\ln(2+\alpha(U))+\min(s,\ln t,\ln R,\ln c)].
$$
窄桶能否视作圆取决于有无精度限制。对任意凸边界上的点，取支撑中的最坏值回到上述固定桶的两种阶，即使不限制轴比。对偶只要求覆盖支撑上的深点。

**有条件。**

- [指定列表](../paper/geometric-transversals/chapters/05-offsets.tex)已包括等距偏移和几何趋近，若 $L$ 个指定轴比的相邻商至少为 5，即使所有椭圆的面积均为 $\pi$，原始端也有[下界](../paper/geometric-transversals/chapters/05-prescribed.tex) $\Omega(R(1+\ln\min\{L,1+\ln R\}))$。任意列表和可任选列表须分开。
- [双重正则性](../paper/geometric-transversals/chapters/05-two-moduli.tex)对紧弧 $C^{m,\omega}$ 和紧区间形状律 $g\in C^{1,\Omega}$ 给出整个类都线性的充要条件 $m\ge d$ 且 $\Omega(t^{m-d}\omega(t))=O(t^p)$。一般为 $(d,p)=(4,2)$，无轴向切线或 $\sup |g'|<3$ 时为 $(3,1)$。固定解析紧弧与任意光滑紧弧的结论不同。
- [全轴仿射律](../paper/geometric-transversals/chapters/05-global.tex)的半轴是 $\exp(g(s)\pm s)$，$g(s)=\lambda s+c$。$|\lambda|\ge3$ 时两侧均线性，$|\lambda|<3$ 时对偶完整对数、原始至少双对数，$|\lambda|=1$ 时原始也为完整对数。[平移族](../notes/50_translates_and_lp_balls.md)的三维 $\ell_p$ 单位球在 $1<p<\infty$ 有完整对数，端点 $1,\infty$ 为线性。
- [二点门槛](results.md#r05t)下，六点最坏值由单一比例的四升至任意两个不同比例的五。七点的值从五升至六恰在较大与较小的轴比之商 $g>g_*$ 时发生。v5 已证 $101/50\le g_*\le g_\circ<2.36550083843853$。左端由[方向表与符号排除](../experiments/geometry_20261224/verify_seven.py)给出，右端是[三参数族的精确最小值](../experiments/geometry_20261224/verify_tangent.py)。

**研究增补。** 七点严格双度量临界商 $g_*=g_\circ$，端点不取到。八点为 $10\le g_8^*<39.80147061$，九点无法形成完全点对图。任意旋转的固定半轴椭圆另有格点弱刺穿结论。[证明链与分区复核](advances/ellipses.md#c4)

**仍待解。** 八点临界商精确值、给定任意比例表或某一对具体弧与形状律时的充要条件、$|\lambda|<3$ 且 $|\lambda|\ne1$ 在无净空、精度不受限时的原始紧阶、退化曲率和有限精度的联合影响。固定光滑弧上的无限阶接触只是必要性线索，椭圆自身的一段弧即可说明充分性问题。

<a id="c5"></a>

## C5　三点门槛的有限极值和遗漏数

**已定。** $H(N,3)=N-3$ 对 $6\le N\le10$ 成立，$H(N,3)=N-4$ 对 $11\le N\le15$ 成立。所有 $N\ge11$ 都有上界 $N-4$。固定 $r\ge2$ 时 $N-H(N,r)=\Theta_r(N^{1-1/(r-1)})$。更一般地 $R\to\infty$、$r\ge2$ 时 $\ln\frac{N}{N-H(N,r)}\sim\frac{\ln R}{r-1}$。这在右侧有界时确定遗漏量到相对误差 $o(1)$。参见[有限证书](../lean/critical/README.md)与[混合基数构造](../notes/78_mixed_radix_paths.md)。

**有条件。** [局部五点遗漏](results.md#r07l)排除十点共面或共球、十一点落在次数至多三的多项式曲线上的十二击候选。这两个局部门槛不能再降，非退化三次曲线允许充分小的任意扰动。[十六点必要条件](../paper/geometric-transversals/chapters/07-ceiling.tex)要求若 $H(16,3)=12$，至少 68 对点自身也是精确球迹。恰有 68 对时，令 $e_j$ 为 $j$ 点诱导的非球迹点对数最大值，$(e_{12},e_{13})$ 仅余 $(32,36),(32,37),(33,37)$。第一种的十一点与十二点稠密核心还有内部度数限制，含两个内部四度点的 6,111 份十一点核心已复算。[十五点见证的稳定区](../paper/geometric-transversals/chapters/07-clones.tex)已从五个邻域加强到全空间插入。原 15 点的每个整数坐标都可独立扰动至多 $2^{-19}$，再在任意位置加入第 16 个互异点，仍有 $\tau_3\le11$。证书用 958 个闭盒。这个结论排除了该十五点样本周围的所有单点扩充，仍允许改换原来的配置。

**研究增补。** 对一套明确的十六点整数样本，同时替换两点的 120 种选择已排除 119 种，余原标号 4、15。自由极值仍在 11 与 12 之间。[删点表、勘误和累积球迹上界](advances/finite.md#c5)

**仍待解。** $16,17,18,19$ 点的候选分别是 $\{11,12\},\{12,13\},\{13,14\},\{14,15\}$。固定 $r\ge3$ 的遗漏数首项常数、发散区的小差值、同一样本上多门槛的首项以及 $45\le N\le95$、$r=5,6,8$ 的椭圆与球分族比较都尚待完成。一次给定样本上的精确值只能向 $H$ 提供下界。

<a id="c6"></a>

## C6　严格空接触与多胞体刻面

令 $\alpha(Q)$ 是不含完整刻面的最大顶点集大小。横截比为 $1-\alpha(Q)/N$。空球接触要求内部无点、边界恰为指定点集。C5 的普通开球迹没有这个要求。

**已定。**

- [内接单纯四维多胞体](../paper/geometric-transversals/chapters/13-facets.tex)有横截比趋于一的构造，独立数至多 $(1+o(1))N\sqrt{\ln\ln N/(2\ln N)}$。这也排除固定四点接触、$\varepsilon=4/N$ 时无规模条件的 $(2+o(1))/\varepsilon$ 通用上界。[禁止单纯形刻面](../paper/geometric-transversals/chapters/14-polytopes.tex)的存在性在每个固定 $d\ge6$ 已解决。
- [缺陷恒等式](../paper/geometric-transversals/chapters/13-defect.tex)把四维总数的损失拆成从未同刻面的点对和逐刻面缺陷，非棱锥三维刻面在 $k\ge6$ 时最小缺陷为 $k-6$。[局部共面对数](../paper/geometric-transversals/chapters/13-caps.tex)在每个固定最大面长 $q\ge3$ 有 $W_q(k)=a_q k+O_q(1)$ 的精确首项。特别是 $a_4=4$。$q=23$ 自 $k=743$ 起所有余数已定。$q\ge24$ 且 $\lfloor(k-12)/(q-6)\rfloor\ge10$ 时所有余数都有精确修正。[第 13 章的构造](results.md#r13f)补齐 $W_{24}(326+216u)=5176+3564u$，$u\ge0$。[极性计数](../paper/geometric-transversals/chapters/13-polar.tex)给出 $q\ge24$ 上界等号和近等号的结构。
- [分叉模型](../paper/geometric-transversals/chapters/13-branching.tex)每对标签一层，容许各对有不同分叉数 $m_{ab}$。指定超图的独立比例恰为独立随机图的期望团数除以标签数 $k$，边概率为 $1/m_{ab}$。达到上述首项当且仅当 $k\to\infty$、$\log_k m_{ab}$ 的平均趋于 2、$\sum 1/m_{ab}\to0$。[自适应树](../paper/geometric-transversals/chapters/13-adaptive.tex)仍有同一首项下界及近等号的依概率必要条件。加入未指定的空单形还可能进一步降低独立数。

**有条件。** [投影障碍](../paper/geometric-transversals/chapters/14-projection.tex)对同一秩五射影保留的富直线给两种最优常数与等号分类，取决于相应二次曲线是否有实直线因子。在[单项式支撑构造](../paper/geometric-transversals/chapters/14-containers.tex)中，$A\subset\mathbb Z_{\ge0}^m$ 含零与全部单位向量，取 $s=\#A-1$、$d\ge\#(A+A)+\#A$、$D=(d-1+\sum_{\alpha\in A}|\alpha|)/s\ge\max_{\alpha\in A}|\alpha|$。内接单纯 $d$ 维多胞体可达到 $\alpha(Q)=O_{A,d}(N^{1-1/D}(\ln N)^{2(d-1)/(sD)})$，坐标对数位。取 $A=\{0,1\}$ 允许所有 $d\ge5$ 且 $D=d$。在 $d=8,9,13$ 还可分别取 $D=5,5,16/3$。空球面三角形的[对数位构造](../notes/86_regular_empty_triangles.md)给出 $(1+o(1))N(\ln\ln N)^2/(\ln N\,\ln\ln\ln N)$。构造速度、可实现维数和任意多胞体的下界各自计算。

**研究增补。** 四维内接单纯构造可使补图最大度受任意给定的发散函数控制。五维一般构造的所有单纯形刻面可由占比任意小的辅助点集击中，仍未全部消除。[构造与反例](advances/samples.md#c6)

**仍待解。** 四维能否多项式改进，任意维的最佳速度和普遍下界，四、五维禁止单纯形刻面时能否趋一，三角形速度以及从固定接触数到大样本区的转变。局部公式的起点以下还有小阶待查。解出所有局部极值后还需要一套相容的全局几何实现。

<a id="c7"></a>

## C7　包络、布点与指定关联表

**已定。**

- [全轴三次包络](../paper/geometric-transversals/chapters/04-language.tex)在至多四个有效字母时恰为满足「同尾排除 $ABAB$」的三阶词。至多三个字母时任意严格递增时刻均可，五字母已有同一词在两个开时刻域上可行性相反的例子。[最大长度](../paper/geometric-transversals/chapters/04-counts.tex)对 $1\le n\le25$ 与抽象三阶词相等，末四项为 $109,115,121,127$。上界含有限枚举。一般阶为 $\Theta(n(1+\alpha(n)))$。[任意时刻可实现](../paper/geometric-transversals/chapters/04-timing.tex)时，对 $n\ge2$、次数 $d\ge3$，最长恰为 $(d+1)(n-1)$ 段。只要求非空开时刻域也同阶同常数。
- [十点二十条请求](../paper/geometric-transversals/chapters/07-extenders.tex)在自由三维中最多同时实现 19 条，允许其余球迹。上界对同一个严格凸高度函数也成立。对 $2h$ 点核心、每个 $h$ 子集都须能配上指定外点且排除其余点的完全扩展问题，平面 $h=2$ 为零，$2h-2$ 维且 $h\ge3$ 为一，$2h-1$ 维且 $h\ge2$ 为二。
- [切换前缀表](../paper/geometric-transversals/chapters/07-prefix-balls.tex)在所有字母表与深度有共同三维实现。135 点例的 621 条指定三点迹和 216 条四点迹同时出现。只算指定三点迹需选 61 个点。指定整数样本的所有至少三点球需 87 个，[跨所有反演图表](../paper/geometric-transversals/chapters/07-inversion.tex)共用一个网也恰好 87，共有 16 个最优网。对开极点区域，76 至 87 的每个整数都出现。相邻区域一次只改变一个单位。
- [七对等宽窗口](results.md#r04p)可在同一组七条有理三次式逐条改变常数前后实现，宽度可在邻域内独立变动。[单一负瓣的逆问题](results.md#r04y)固定两零点时，两次有序宽度观测足以确定三次曲线至正比例。四次曲线即使严格凸也有反例。靠近偶函数族时，离开对称线后有局部恢复结论。
- [渐近配对数](results.md#r04a)在 $N$ 条有理三次式、实偏移下至少为 $(3/2-o(1))N$。偏移可沿同一条解析曲线选择。固定单位平移时，[最优 $m$ 对的偏移差数域次数](results.md#r04d)最坏为 $9^m$。另有指定速率、简单端点条件下的[局部匹配公式](results.md#r04r)。
- [支撑图限制](../paper/geometric-transversals/chapters/07-surface.tex)给出 $4M\le1958+8\gamma+10\min(\gamma,9)$，其中 $M$ 是支持的指定三元组数，$\gamma$ 为 Euler 亏格。平面或共球面至多 489 条。550 条至少有 13 点在每一给定平面或球面之外，621 条至少 26 点，且支撑图的 Euler 亏格至少 55。旧固定 550 布局的局部禁区仍有效，换布点后 551 的存在性已由整表实现涵盖。

**有条件。** [七元三列](../paper/geometric-transversals/chapters/07-rosters.tex)在一套坐标上恰好 45 条，换布点后另一套恰好 46 条。若三列各在直线上且方向张成至多二维，任何拉丁方请求至多 40 条。完全实现还会限制保查询的等距群。[切换前缀的相变](../paper/geometric-transversals/chapters/07-phase.tex)在固定 $q\ge3$ 时给出纤维刚性，交界处归一化损失介于 $\Omega_q(n^{1/3})$ 和 $O_q(\sqrt n)$。旧 Target 1 和 Target 2 已确定的耦合核线性上界、失败的走廊与层流猜想，均应保留各自系数限制。

[额外标记](../paper/geometric-transversals/chapters/07-markers.tex)在指定的三个等差标记布局上，$p\ge7$ 时加入第四标记仍有 $p^2-(p+3)/2$ 个查询。$p\ge181$ 时，保留这些端点无法完整加入第四个。对全竖直标签的仿射查询表，$b\ge9$ 时[五维严格符号实现](../paper/geometric-transversals/chapters/07-spread.tex)对每列另选三维空间所能覆盖的标签共计 $o(qp)$，取 $q\to\infty$。

[模关联逆定理](../paper/geometric-transversals/chapters/14-modular.tex)在素数域、$q,b\to\infty$、$qb\asymp p$ 且竖直标签齐全时，把某个有界秩的预测优势、非平凡 Fourier 块范数达到 $\Omega(\sqrt{qb})$、$X\times J$ 内有一个占正比例且参数有界的对齐矩形三者等同。这里优势是召回率与全表接受率之差的绝对值。允许返回的秩改变。附加竖直平移张成维数有界后，接受率趋零蕴含召回率趋零。普通秩在两坐标连续且 $qb\le p$ 时至多 15 即可精确恢复。

**研究增补。** 七元三列在自由布点时可同时实现全部 49 条指定请求。等距指定采样的最小不可实现字母数为六。26 和 27 字母抽象最大长度分别为 133 和 139，整轴下界各少一次。[坐标证书](advances/finite.md#c7) · [抽象词和采样词](advances/finite.md#cubics)

**仍待解。** 与渐近下界匹配的等宽配对上界或更大的构造、任意字母表的整轴词判别与指定时刻判别，$n>25$ 的一般最大长度关系，受限支撑的三列实现，135 点反演的全局最小值、自由样本的 $H(135,3)$ 和前缀相变误差的正确幂次。旧 2b 普遍线性猜想、十点二十条及 135 点整表同时实现不再列作开放问题。
