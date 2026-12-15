# 138　三维球的间隔、半径选择与近圆集中

2026-12-16 · [C1–C3](132_research_frontiers.md#c1) · [专著研究计划](../docs/monograph-plan.md#allscales)

本轮把合作者的 [df63b3b](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/df63b3bda2252a170d7185625745438d8d31f3263243bf794e7e40c684f759c7) 至 [5967cb1](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/5967cb14c431e11e0e532e5054db7138064d11fa24dd172e18f934afb2ad2a25/experiments/frontier_followup) 固定在本地。以下按证明依赖复核，§5 给出与全门槛问题的联合推论。保留原始文稿的候选标记。此记录不改变专著、公开证据表或 Lean 覆盖状态。

## 1　先读量词

在 $\mathbb R^3$ 中用开球。点的直径至多 $D$，球心直径至多 $A$，$0<A,D\le1$，每一对都满足 $\lvert\|x-c\|-r\rvert\ge\eta$，$0<\eta\le1/64$。选点时命中重球，选球时覆盖重点。$N$ 始终数可选标签，重度为至少 $N/R$，$R\ge2$。半径限于 $[1,2]$ 内长度 $B\le A$ 的区间时记

$$
P=AD,\quad H=1+P/\eta,\quad J=1+P^2/\eta,\quad W=1+BD^2/\eta,\quad
E=\sqrt{HW},\quad L=\ln(2+J).
$$

此处 $P$ 为乘积。无间隔的自由三维球定理没有这些额外约束。半径可以自由挑选、给定离散列表和全体同半径各有不同的下界。

| 模型 | 本轮最值得保留的推导 | 适用边界 |
|---|---|---|
| 同半径，允许随 $R$ 另选 $\eta$ | $P=O(\eta)$ 给常数量级。排除第一档后，$P^2=O(\eta)$ 给线性阶，否则完整对数阶 | 函数 $A,D$ 随 $\eta$ 给定，逐 $R$ 对允许的 $\eta$ 取上确界。不能直接声称每个固定间隔都有对数下界 |
| 预先给定 $S\subset[1,2]$ | 令 $K$ 为长度 $A$ 窗口内间距至少 $\eta/D^2$ 的最大半径个数。在线性档还要 $K=O(1)$，两方向同此判据 | 若 $P^2\le\eta$，对允许设计且 $K\le k$ 的预算取最坏，选点为 $\Theta(R\ln(2+\min\{k,R\}))$，选球为 $\Theta(R\min\{k,\ln(2R)\})$ |
| 固定间隔与区间 | 径向比较给两方向共同的候选上界 $O(R\ln(2+L+E/R))$。还可与 $O(H)$ 及一般 VC 界取小 | 当 $H=J=R^2,\ W=1$，得到 $O(R\ln\ln R)$，线性与否仍待判定 |
| 区间内自由选球 | $H=J=R^2,\ W=(\ln R)^\beta$，任意固定 $\beta>0$ 时，拼接下界与上界同为 $\Theta_\beta(R\ln\ln R)$ | 该匹配下界用到了可变半径和对偶选择。不能迁到等半径或选点 |
| 不限间隔的原始强网 | 若一条迹在某个球形局部里远离每条广义圆的命中点都足够多，则这类迹能廉价命中 | 圆可依赖迹和局部。没有推出一条共同圆，更没有得到实际球迹的低秩实现 |

## 2　哪些不同证明可以合用

下列短名均指[本地原件包](../paper/geometric-transversals/checks/aperture-5967cb1.zip)中 c2-two-noisy-forms 目录下的同名 Markdown 文件，末行位于 c2-private-cones。按最终结论追溯依赖，早期较弱的指数和每个中间常数不在这里逐一认证。

| 推导来源 | 复核要点和取舍 |
|---|---|
| unit-moments、variable-distance、diameter-product、mean-aperture | 固定半径时以横向 $d-1$ 个参数记录前 $k$ 个高度的均值，支撑亏损至多 $\eta/2$ 使替换成非命中的比例至多 $1/4$。变半径要另按体积分带。三维单位球的矩预算 $V_q\le K_0\eta^p$ 在 $p\ge1$ 时，有界与自由点集指数分别为 $1/(1+pq)$ 和 $3/(3+q)$。限制球心后远处复制不再可用 |
| radius-window、arbitrary-radii、radius-grid、radius-packing | 选点只保留极小重迹，选球要把被支配的球权重移给极大者。两步都使半径跨度至多 $A$，但要在分组后保持各自的绝对门槛。一般半径表的存在性、给定间隔的充分条件、等距表的平方对数预算分开使用 |
| primal-gates、primal-chords、primal-slack、primal-cap | 核对一侧抽取、倒斜率弦的符号以及按半径给定的配方。跨度 $s$ 接近 $A$ 时支付 $\min(s,A-s)$，横向位移按平方计。$A-s\ge2\eta$ 只对极端半径有互不可比迹时必要。短坐标的选点构造在完整对数代价处仍为平方对数位 |
| dual-palette、dual-short-grid、dual-ordered、dual-atlas | 对偶可以每层复用一个半径。对任意表取局部容量至少 $k$ 的预算之下确界，保证量为 $\Theta(\min\{k,R\ln(2+k/R),R\ln(2R)\})$。这与第一节设计最坏表的上确界顺序相反。旋转复制先平移球心与查询，异块平方距离增加至少 $A\Delta^2/32$，这里 $\Delta$ 为轴的弦距 |
| dual-span、dual-triangles、moving-lifts、common-shrink、equal-tangent | 最终用同一方差同时缩小平方半径，保留旧文中的分块下界。分块构造用有符号的旋转参数，直径比极端时也需检验横向系数正号。等切线替换只在已界定的局部保真 |
| primal-segments、primal-triangles、clipped-wins | 分散的命中由加权三角形计数。权重上限变化时必须按“上限乘深度”饱和。聚集情形只数截取部分，抽样后还要约束原迹的大小 |
| trapped-slopes、shrinking-arms、bracketed-depth、four-witnesses、radial-pairs | 前两份提供局部方向与收缩估计。固定幂次情形保留双侧括夹的独立证明。径向比较另用单侧伙伴处理端点。固定 $\xi>0$ 的 $O_\xi(R\ln(2+\sqrt H\max(J^\xi,\sqrt W)/R))$ 不能令 $\xi$ 随 $R$ 趋零 |
| README、circles | 任意锥顶的角条件与近圆条件分别使用环带和局部球。前者有尺度跨度代价，后者利用嵌套方格消除此项。下文只用后者 |

**三处容易改变答案的计算。**

1. 单位球局部核 $S(v)=\sqrt{1-\|v\|^2}$ 的混合项须取 $(v/S(v))\cdot(w/S(w))$。余项在两条坐标轴上连同各自一阶法向导数都消失，故为 $O(\|v\|^2\|w\|^2)$。若只取 $v\cdot w$，两个尺度悬殊时三一次项可能主导。对应下界也要令修正坐标满足 $\|U\|^2+(Z')^2+2Z'=\sigma^2X^2+2Z$，再用 $Z'-Z=O(\sigma^4)$ 与 $1+C_3=O(h^2)$。归一后的误差为 $O(\sigma^2+h^2)$，两参数不必按指定速度趋零。
2. 从指定半径恢复区间时，令 $z_t=1/\lambda_t$，按 $W_t-W_{t+1}=(1-z_{t+1}/z_t)/n$ 逆推。相邻斜率正好是 $1/(nz_t)$。于是弦内非正、弦外正，邻点处两次相对间隔相乘给出平方裕量。换成真实中心后保留 $(1-\lambda)g/\lambda=g/\lambda-g$，水平平移根式内必须补 $+g$。这一步不允许把给定半径取整成另一套。
3. 对偶下界令 $H'=H-1,W'=W-1$。深度 $d$ 的双向平铺在 $W'\ge2^{32+24d}$ 且 $\sqrt{H'W'}/R\ge2^{28+16d}$ 时容纳 $\lfloor R/2^d\rfloor$ 个无交叉命中副本。再用[第 1 章双偶行计数](../paper/geometric-transversals/chapters/01-grid.tex#L144)，每份 $N_0=2^d(d+3)/4$ 个球，超过 $N_0/2^d$ 的局部重度也超过全局阈值。$H=R^2,W=(\ln R)^\beta$ 时可取 $d=\Theta_\beta(\ln\ln R)$。$W=1$ 时第一条条件就失败。

## 3　临界窗口的证明链复核

本节核对 [radial-pairs](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/5967cb14c431e11e0e532e5054db7138064d11fa24dd172e18f934afb2ad2a25/experiments/frontier_followup/c2-two-noisy-forms/radial-pairs.md) 最终界。参数名字沿用该文。下列是对关键不等式的重算，完整的网格、抽样及分块构造见原件。

**径向导数。** 在小片上令 $S_i=(r_i^2-t-\|w_i-Dx\|^2)^{1/2}$，$p_i=(w_i-Dx)/S_i$，$F_i=(S_i-z_i)/P$。沿 $Dx(t)=w_i+\sqrt{1-t/r_i^2}(Dx(0)-w_i)$ 有 $p_i$ 不变。直接微分得

$$
2P(F_k-F_i)'=(p_k-p_i)\cdot p_i\,S_i/(r_i^2-t)-(1/S_k-1/S_i).
$$

令 $\psi(p)=\sqrt{1+\|p\|^2}/\sqrt{r_i^2-t}$。首项为 $\nabla\psi(p_i)\cdot(p_k-p_i)$，第二项为 $\psi(p_k)-\psi(p_i)+O(B)$。局部 Hessian 有界且正定。取 $b_{ik}=\|p_i-p_k\|/A,\ f=BD/A$，于是

$$
-C(P b_{ik}^2+f)\le D^2(F_k-F_i)'\le C f.
$$

上侧没有平方项是关键。在固定横坐标上缩球会丢失这一点。不同竞争者都沿同一个锚点的径向路径比较。

**共同高度和次序。** 将同一个胜者的三个见证放到自己的球面。对手与胜者的幂之差为仿射函数，凸组合后全体平方半径减相同的三维方差，胜负仍成立。先给两个近端点插值到截线，再给距离 $S$ 的远端点质量 $O(T^2/S^2)$ 或 $O(bT/S^2)$。调整近端的质量 $O(T/S)$ 或 $O(b/S)$，足以让方差连续跨越预定的 $C D^2T^2$ 或 $C D^2 bT$。第二种情形中小权重本为 $\Omega(b/T)$，故只需 $S/T$ 足够大，常数与 $b/T$ 无关。

主截线上同一宽度 $\epsilon u$ 的导数桶内，蓝色伙伴的切线使后续位置距首位置 $O(T)$。两条偏移截线控制纵向导数差，主线两次胜负给横向导数差的正下界。具体地，若 $\mathbf v$ 为两红标签的梯度差，其变化量至多 $C(\|\mathbf v\|+f)T$，两侧比较给
$cT|v_2|\le C|v_1|T+C(\|\mathbf v\|+f)T^2-c'g$，其中 $g=\eta/(2P)$。因 $fT^2\le CgWd^2$，$d=c_3/\sqrt W$，可先定几何常数，再令片径和 $c_3$ 足够小。于是 $\|\mathbf v\|\le C|v_1|$。主线平均导数至少 $c''g/T$，吸收变化量后横向次序传到短截线。若径向位移未做，来自红标签的平方误差便无法如此吸收。

**分摊。** 令 $u$ 是伙伴梯度差的量级。短截线上后继位置都落在长度 $O(PubT)$ 的区间，因为蓝伙伴落后至多 $O(Pu^2 bT)$，追赶斜率至少 $c u$。相邻位置差乘原主线对应导数差至少为 $c'g$。若导数总跨度为 $\Lambda$，Cauchy–Schwarz 给出每组至多 $1+C\sqrt{PubT\Lambda/g}$ 项。递归按修剪后的纵向区间二分，取首次上端过中点的项，付掉其后下端未过中点的项。左右幸存者是导数序中互不穿插的两个子序列，所以同层导数总跨度至多 $\epsilon u$。仅按空间分箱没有这个保证。单桶代价 $O(T/\delta+LuT\sqrt J)$，再乘 $O(1/u)$ 桶和 $O(1/T)$ 截线。这里用 $\delta\gtrsim1/(u\sqrt J)$，故每个 $u,T$ 只需 $O(L\sqrt J)$。

**从小迹到重迹。** 加性项不允许把浅对总数直接除以标签数后声称常数退化度。对 $m\le |I|<2m$ 的带取交集至多 $\lfloor m/10^6\rfloor$ 的极大子族，令 $q=n/m$。固定选择的宽度、深度裁剪仍含 $\Omega(m)$ 个标签。用 $O(q)$ 个标记保留常比例互异非空裁剪，另以原迹深度的 Markov 上界删去过大者。对重复标签的四个见证，只需一个远伙伴。选它前至多排除其余三条迹各 $\lfloor m/10^6\rfloor$ 个共享标签。样本半抽与原标签按 $1/m$ 独立抽取能以常概率保留所需胜负，不必让全部事件同时成功。

选点时先以 $d_*=\min\{1,\max(W^{-1/2},\sqrt H/q)\}$ 分出无局部聚类的迹。取 primal-triangles 的权重 $\alpha_i=(1+s_i^2)^{-1}$ 抑制远端第三点，分散部分求和为 $O(\sqrt H/d_*)=O(q)$，当 $d_*=1$ 这部分为空。其余迹只在半径宽 $c\eta/(D^2d_*^2)$ 的子区间内作等切线替换。区间数 $O(1+Wd_*^2)=O(1+(E/q)^2)$。以核心一点作切点，凹性保证外部误命中不会新增，Taylor 界保证核心命中不丢失。深度标记必须在**全部变换后正标签**中选最高的一组，不能只比较核心。其余每组的计数为 $L^{O(1)}(q+\sqrt H)$，对偶无需分组，直接为 $L^{O(1)}(q+E)$。按失败概率补网后，单带代价均为 $O(q\ln(2+L+E/q))$。倍增 $m$ 求和即为第一节的共同上界。

核查时另把 $W\ge\sqrt J$ 交给 clipped-wins 的 $V=\max(\sqrt J,W)$ 界。若 $J$ 有界且 $W<\sqrt J$，浅迹线性界已够。有限算例没有检验渐近常数、VC 抽样或任意层数的递归。

## 4　不依赖间隔的局部近圆命题

记广义圆为任意平面圆或直线。对 $N$ 个标签、整数 $1\le m\le N$、$0<\theta\le1/8$，取所有满足以下条件的开球迹 $F$。存在半径 $r$ 的球 $U$，对于每条广义圆 $C$ 都有

$$
\#\{x\in F\cap U:\operatorname{dist}(x,C)>\theta r\}\ge m.
$$

合作者的 [circles](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/5967cb14c431e11e0e532e5054db7138064d11fa24dd172e18f934afb2ad2a25/experiments/frontier_followup/c2-private-cones/circles.md) 给出这些迹的强网大小 $O((N/m)\ln(2/\theta))$。下面核对四个易丢失的条件。

1. 用 27 套平移嵌套方格将 $U$ 放入边长 $8r\le s<16r$ 的立方体。下行 $\lceil\log_2(32/\theta)\rceil$ 层，每个子块的直径至多 $\theta r$，可被任意过块内一点的直线管覆盖。故父块在任何一个子块外都有至少 $m$ 个标签。按层数余类合并，势函数 $\sum_Q(\#Q-m/2)_+$ 在每个这样的父块至少增加 $m/2$。总共 $O((N/m)\ln(2/\theta))$ 个可用父块，不需坐标跨度上限。
2. 归一化立方体令 $\nu=\theta/16$。贪心选 $s_0=\lceil m/4\rceil$ 个不交四元组，分别避开前一点、前两点连线和前三点外接圆。第 $j$ 组开始只移除了 $4(j-1)<m$ 个标签，当前已选点在要避开的对象上。矩阵 $(1,x,\|x\|^2)$ 的某个四阶子式至少为 $\nu^4/64$。底三角形二倍面积大于 $\nu^2$，第四点离平面至少 $\nu^2/32$ 时用仿射列，否则用两条切向列和平方列，最后一列消元后绝对值大于 $\nu^2/2$。旋转回原坐标至多损失六倍。
3. 标记常数个四元组，使任何只命中支持集少于 $s_0/8$ 个点的球触及不到三分之一标记。对四元组的“至少命中一个”谓词，$h$ 个位置至多有 $O((1+h)^5)$ 种图样，常数大小的 VC 近似足够。按归一化球系数最大项的坐标和符号、标记坐标按 $\nu^4/2^{28}$ 向下舍入分组。若两方都少交，存在共同标记位置，两边各有四点独占。归一化球系数 $F_1$ 及归一化差 $F_1-F_2$ 在第一组四点的评价都至多 $9\nu^4/2^{28}$。后者靠**差本身换号**得到，不能先估计未归一化的差再除以可能极小的范数。消去两个独立列后，四阶子式均至多 $16\cdot24\cdot27\cdot18\nu^4/2^{28}<\nu^4/64$，矛盾。
4. 组内两方向的支持集命中比例之和至少 $1/32$。有限极小极大给一个由支持集均匀律混合出的概率分布，每迹质量至少 $1/64$，最大原子至多 $1/(4s_0)$。对全体标签独立作均值 $C\ln(2/\theta)/s_0$ 的 Poisson 抽样，可分别稀释成各组的抽样。单组失败概率能压到 $\theta$ 的任意固定高幂，总补救代价 $O(N/m)$。只需期望线性性，组间独立性并无必要。

这里保留的是每个局部的点数条件。投影到相应圆上可能改变所有球迹。

<a id="nested"></a>

## 5　本轮联合推论　同一排列上的局部近圆和线性维数

这一节把 §4 与[三维全门槛计划](../docs/monograph-plan.md#allscales)合用。$c>0,\ 0<\epsilon<1$ 固定，$N$ 充分大，$X$ 是同一个 $N$ 点集。称整数 $k\in[N^{1/3},N^{2/3}]$ 好，若 $R=N/k$ 时，命中全部至少 $k$ 点的开球迹需至少 $cR\ln R$ 个 $X$ 中的标签。

**命题。** 存在常数 $A,C,\delta,\gamma,\beta>0$ 和同一个 $X$ 的排列。对每个好 $k$ 取其长 $n=\lceil A R\ln R\rceil$ 的前缀 $Y$。任给 $D_0\subseteq Y$、$\#D_0\le\gamma n$ 及任意 $\dim V\le\gamma n$ 的 $V\subseteq\mathbb R^Y$，仍有一族强网代价至少 $(c/2)R\ln R$ 的原球迹 $F$，每条同时满足

- $k\le\#F\le Ck$，$F\cap D_0=\varnothing$，且 $C^{-1}\ln n\le\#(F\cap Y)\le C\ln n$。
- 对每个半径 $r>0$ 的局部球 $U$，存在一条广义圆，使 $F\cap U$ 中距离它大于 $rR^{-\delta}$ 的点少于 $\epsilon k$ 个。
- $\operatorname{dist}_2(\mathbf1_{F\cap Y},V)>\beta\sqrt{\ln n}$。

代价仍在 $X$ 上计算。子族可以依赖 $k,D_0,V$。各尺度共用的是排列，未要求同一条迹、同一条圆或同一个线性空间贯穿所有尺度。

**证明。** 取一次均匀随机排列。对任意重迹 $F$，前缀内点数的均值 $n\#F/N\ge A\ln R$，由不放回抽样下尾，低于均值一半的概率至多 $R^{-A/8}$。三维球的 VC 维至多 4，迹数 $O(N^4)$。用 $R\ge N^{1/3}$，对全部 $k$ 和全部重迹并合，固定足够大的 $A$ 即能同时保留至少一半均值。以下固定此排列，所有隐常数与 $k$ 无关。特别地，$\ln R\le\ln n\le2\ln R$。

在 §4 取 $m=\lceil\epsilon k\rceil,\theta=R^{-\delta}$，先固定充分小的 $\delta>0$，使所有违反第二项的迹可用至多 $(c/8)R\ln R$ 个 $X$ 中标签命中。这里整数计数满足 $a<\lceil\epsilon k\rceil\iff a<\epsilon k$。再付出至多 $\gamma n$ 命中所有遇到 $D_0$ 的迹。若 $\#(F\cap Y)>L_0\ln n$，从 $Y$ 独立均匀抽 $\lceil\gamma n\rceil$ 次，单迹漏中率至多 $n^{-\gamma L_0}$。选足够大的 $L_0$ 同时覆盖全部这些迹，因为 $N\le n^3$。剩下迹的原大小由前缀保留率给出 $\#F\le 2NL_0\ln n/n=O(k)$。

最后以 $p_0=c/(256 A)$ 开始，增大 $A$ 使 $p_0<1/4$。取 $\gamma\le p_0/64$。在 $Y$ 上从常向量 $p_0\mathbf1$ 出发，只移动尚未固定到 0 或 1 的坐标。若活跃数 $m'\ge p_0 n$，用 [Lovett–Meka 定理 4](https://arxiv.org/pdf/1203.5747#page=3) 在这些坐标上做一次部分着色。从 $[-1,1]$ 变换回 $[0,1]$ 时位移界除以 2。由紧性让定理中的近边界误差趋零，可令至少半数活跃坐标真正固定。

- 给 $\operatorname{span}(V,\mathbf1)$ 在活跃集上的限制取基，用零阈值保持投影及总质量，代价至多 $\gamma n+1\le m'/32$。
- 对每个距 $V$ 至多 $\beta\sqrt{\ln n}$ 的限制行，仅约束投影残差，归一阈值 $4\sqrt{16\ln n}$。非零残差的代价和至多 $O(N^4)n^{-16}\le m'/32$。每轮每行质量损失至多 $8\beta\ln n$。

至多 $T=\lceil\log_2(1/p_0)\rceil+1$ 轮就有少于 $p_0n$ 个活跃坐标。每个重迹初始质量至少 $p_0(A/4)\ln n$，令 $8T\beta<p_0 A/4$，则所有近空间的行仍有正质量。选出全部正坐标，至多 $2p_0 n$ 个。四类易命中迹合计代价至多

$$
(c/8)R\ln R+\gamma n+\lceil\gamma n\rceil+2p_0n < (c/2) R\ln R.
$$

次可加性给出所述结论。证毕。

**谱推论。** 在同一前缀反复以上述已选行的张成空间为 $V$，可取偶数 $t=\Theta(n)$ 条满足局部近圆的迹。其 $t\times n$ 关联矩阵除以 $\sqrt{\ln n}$ 后，每步正交化所得长度大于 $\beta$，平方奇异值乘积至少 $\beta^{2t}$，平方和至多 $Ct$。把降序平方奇异值前半的乘积用 $(2C)^{t/2}$ 控制，后半的几何均值至少 $\beta^4/(2C)$。故原矩阵有 $\Omega(n)$ 个奇异值为 $\Omega(\sqrt{\ln n})$ 或更大。

**还能加强一个量词。** 若要在前缀中也得到“少于 $\epsilon\#(F\cap Y)$ 个例外”，先在 §4 将 $\epsilon$ 改为 $\epsilon/8$。对每个重迹、球形局部和圆管的差集，其在 $X$ 上不同迹的总数为 $N^{O(1)}$。这是固定维度固定次数的半代数谓词，可将点的有界次单项式提升为坐标后用常数个半空间的图样数相乘。距离圆超过 $t$ 可按平面内径向长度和法向距离写成两次平方后的布尔组合，平方前先分符号。对原例外数至多 $\epsilon k/8$ 的每个集合，前缀例外的期望至多 $\epsilon n/(8R)$。超过 $\epsilon n/(2R)$ 的概率为 $\exp(-\Omega(\epsilon n/R))$，再增大最初的 $A$ 即可并合。由于 $\#(F\cap Y)\ge n/(2R)$，得到同一条圆在原集和前缀的两个保证。这样仍未控制不同前缀间重复使用的谱方向。[笔记 142 §6](142_spectral_characterization_under_restriction.md#nested)把这些奇异值转成一次删点后、全部好门槛上的带权抽样下界。

## 6　离线复核

运行目录为仓库根目录。第一行只需要本地压缩包及 Python，第二行另需本轮两个 Git 对象。要查看全部原件，可附加 `--extract` 并指定一个尚不存在的目录。

```powershell
python -B -X utf8 paper/geometric-transversals/checks/verify_aperture.py --replay
python -B -X utf8 paper/geometric-transversals/checks/verify_aperture.py --compare
```

[复核程序](../paper/geometric-transversals/checks/verify_aperture.py)与原件逐字节比对。27 次提交共 116 份文件，其中 31 份推导、28 个程序、28 份预期输出、29 份清单。87 项清单摘要均相符，28 组程序在临时目录重放后输出相符，比较时只统一换行。原件集合摘要为 `15452438f4a19acc174e19c229c72b7c8acfaa8f60a975cd10bb7b53962beea4`。没有把运行外部脚本加入默认检查，历史归档保持原样。
