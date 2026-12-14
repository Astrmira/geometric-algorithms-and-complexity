# 111　严格欧氏导航覆盖的准确首项

沿用 [40](40_quadratic_euclidean_self_cover.md)、[64](64_kissing_navigation_blocks.md) 的自然覆盖线性规划。$\kappa(d)$ 为 $d$ 维吻数。单源指定总点数 $N$（含源点），且分数最优费用 $W\le w$ 时，整数最优费用与 $W$ 的比值的上确界满足
$$
       \boxed{\quad (1+o(1))\min\{(d/2)\ln\kappa(d),
                                   (d/2)\ln w,\ \ln N\}.\quad}       \tag{1}
$$
取 $\min(d,w,N)\to\infty$，可去掉任一或两个规模限制，删去对应项即可。特别地 $g_1(\mathbb R^d)\sim(d/2)\ln\kappa(d)$，无需假设吻数指数有极限。

**全图有向和无向**在恰好 $N$ 个点上的最坏间隙都是
$$
                    (1+o(1))\min\{(d/2)\ln\kappa(d),\ \ln N\}.       \tag{2}
$$
取 $\min(d,N)\to\infty$。取 $w=\kappa(d)$ 时，三种无预算下界可在同一组点同时得到。对每个固定的相对误差 $\delta>0$，当参数达到只依赖于 $\delta$ 的门槛时，可同时保证每个坐标均为绝对值至多 $N^{285}$ 的整数。这里是间隙，不涉及求解最优图的难度。

## 与总稿和 Lean 的对应

[第 16 章主证明](../paper/geometric-transversals/chapters/16-limit.tex)和 [Lean 总定理](../lean/analysis/EpsNetsAnalysis/Transversals/Result16/Statement.lean)按上确界表述 (1) 和 (2)。同一误差门槛对满足条件的所有 $d,N,w$ 有效。带预算时，同一点集上三种比值均达到 (1) 的下界。要让两种全图成本达到 (2) 的下界，取 $w=\kappa(d)$ 即可。去掉点数约束时，上界对所有 $N\ge2$ 成立，下界可自行选取足够大的 $N$。

下面保留最初的两阶段抽样与分块构造。总稿改用以下证明，具体常数以总稿和 Lean 为准。

- [共享抽样](../lean/analysis/EpsNetsAnalysis/Transversals/Shared/Round.lean)逐边分配抽中概率，使每个轻端点在一轮内至多得到一条可用边。再按整轮保留或删除，同一条无向边的两端只付一次。
- [短系数表](../lean/analysis/EpsNetsAnalysis/Transversals/Packet/Model.lean)与[分块复用](../lean/analysis/EpsNetsAnalysis/Transversals/Polar16/Dense.lean)把码字选择与命中次数分开控制。[整坐标嵌入](../lean/analysis/EpsNetsAnalysis/Transversals/Embedding16/Encode.lean)在正负余量内取整。[等模源点](../lean/analysis/EpsNetsAnalysis/Transversals/Fusion16/Hard.lean)将核心补到恰好 $N$ 个站点。
- [统一参数选择](../lean/analysis/EpsNetsAnalysis/Transversals/Window16/Limit.lean)同时给出三种下界和坐标界。[位数估计](../lean/analysis/EpsNetsAnalysis/Transversals/Result16/Bits.lean)将绝对值换成至多 $285(\lfloor\log_2 N\rfloor+1)$ 位。[全参数界](../lean/analysis/EpsNetsAnalysis/Transversals/Result16/Joint.lean)另覆盖所有 $d\ge1,N\ge2$，得到 $\Theta(\min\{d^2,\ln N\})$。

### 预算不随维数发散时

记 $g_1(d;w)$ 为只限制 $W\le w$、对所有点数取的单源上确界。对每个 $d\ge1$ 和实数 $w\ge2$，设 $B=d\min\{d,\ln w\}$，则
$$
                  B/20000\le g_1(d;w)\le500B.
$$
[下界](../lean/analysis/EpsNetsAnalysis/Transversals/Budget16/Lower.lean)取 $h=\lfloor d/25\rfloor$、$k=\min\{h,\lfloor\log_2 w\rfloor\}$，在 $d<25$ 时改用两点。[上界](../lean/analysis/EpsNetsAnalysis/Transversals/Budget16/Upper.lean)将半空间舍入中的 $W$ 限制在 $\min\{\kappa(d),w\}$ 内。由此固定 $w\ge2$、只让 $d$ 增长时得到线性阶。式 (1) 的相对误差结论仍要求保留的各个参数都趋于无穷。

### 归一化常数

取互距严格大于一的极大单位向量集 $A$。对每个单位向量 $u$，有 $v\in A$ 使 $u\cdot v\ge1/2$。当 $0\le r<1$ 时，
$$
             \|ru-v/2\|^2\le r^2-r/2+1/4<3/4 .
$$
以 $v/2$ 为心、半径 $\sqrt3/2$ 的开球覆盖单位开球。[比较体积](../lean/analysis/EpsNetsAnalysis/Transversals/Sphere16/Volume.lean)得到 $\kappa(d)\ge |A|\ge(4/3)^{d/2}$。由 (1) 和 $\kappa(d)\le3^d$，
$$
 \frac{g_1(\mathbb R^d)}{d^2}-\frac{\ln\kappa(d)}{2d}\longrightarrow0,
 \qquad
 \liminf_{d\to\infty}\frac{g_1(\mathbb R^d)}{d^2}\ge\frac{\ln(4/3)}4
       =0.07192051\ldots .
$$

[有限维上界](../lean/analysis/EpsNetsAnalysis/Transversals/Result16/Estimates.lean)对 $d\ge4$ 为 $(d/2)\ln\kappa(d)+336d\ln(2d)$。要将上极限写成具体数字，另用 [Cohn–Zhao 式 (2.6)](https://arxiv.org/pdf/1212.5966#page=5) 所列的 Kabatiansky–Levenshtein 界。令 $x=1/\sqrt3-1/2$、$K=(1+x)\ln(1+x)-x\ln x$。由 $\ln\kappa(d)\le(K+o(1))d$ 得上极限至多 $K/2=0.13911933\ldots$。这个外部估计只提供 $o(d^2)$ 的附加误差。[Lean 中的 comparison](../lean/analysis/EpsNetsAnalysis/Transversals/Sphere16/Rate.lean) 保留该前提，同文件的归一化等价和下极限均无此前提。

### 单源的逐坐标位数

固定相对损失 $\delta>0$，允许任意点数。在构造中先取 $N=2^{2d^2}$ 使 $\ln N$ 不再限制首项，保留核心，在原点加入一个源点。取固定的整数 $L\ge\max\{300,8\ln C\}$，令 $Z=2^{Ld}$。短表系数上界 $C$ 只依赖所选损失。由于 $Z^d\ge N$，可以给每个站点分配互异的 $d$ 位 $Z$ 进制编号 $a$。将第 $i$ 个实坐标替换为
$$
                   Z\lfloor Z^{150}x_i\rfloor+a_i.
$$
模 $Z$ 可还原编号。坐标误差不超过 $Z$，有向比较量相对于 $Z^{302}\Delta$ 的误差至多 $Z^{289}$，保留全部必要符号。坐标绝对值至多 $Z^{284}$，故每个只需 $O_\delta(d)$ 位。[精度证明](../lean/analysis/EpsNetsAnalysis/Transversals/Precision16/Linear.lean)与[含原点的整数样本](../lean/analysis/EpsNetsAnalysis/Transversals/Budget16/Indexed.lean)同时保证 $W\le w$ 和间隙至少 $(1-\delta)(d/2)\ln\min\{\kappa(d),w\}$，适用于所有充分大的 $d,w$。指定点数时仍使用前面的 $N^{285}$ 结论。

给定 $L_0$ 个互距至少一的单位方向，取 $w=L_0$、$\delta=1/4$。当 $d,L_0$ 均充分大时，间隙至少 $3d\ln L_0/8\ge d\log_2 L_0/16$。[笔记 64](64_kissing_navigation_blocks.md) 的切空间构造给出另一条证明。这里仅用到 $L_0\le\kappa(d)$，不要求输入方向的坐标有界精度。

### 固定阶松弛与指定点数

[第 16 章的乘积分布证明](../paper/geometric-transversals/chapters/16-covers.tex)对任意可行的有限覆盖问题都适用。设 $W$ 为基础 LP 最优值。对 $\ell,t\ge1$，
$$
 W\le \mathrm{SA}_\ell\le\ell W,\qquad
 W\le \mathrm{SDP}_1\le2W,\qquad
 W\le\mathrm{SoS}_{2t}\le2tW .
$$
最后一项只含布尔恒等式、变量上下界和逐条覆盖不等式。这里的 $W\le w$ 限定输入实例，不在松弛中另加硬预算。[逐实例比较](../lean/analysis/EpsNetsAnalysis/Transversals/Bernoulli16/Values.lean)与[同一整数样本](../lean/analysis/EpsNetsAnalysis/Transversals/Bernoulli16/Navigation.lean)一起给出固定阶三种模型的联合数量级。指定点数时这只给出常数因子，(1)、(2) 的精确首项仍针对覆盖 LP。

## 1. 共用无向边的抽样

单源上界直接用 [44](44_halfspace_leading_constants.md)。源点移到原点，反演候选 $x\mapsto x/\|x\|^2$ 后，目标 $y$ 要求命中 $2z\cdot y>1$。距离贪心给 $W\le\kappa(d)$。故间隙至多
$$
       (\lfloor d/2\rfloor-1)\ln W+O(d(1+\ln\ln(4W))) .
$$
有向逐源相加。三种问题的每个变量都至多覆盖 $2N$ 条需求，所以间隙也至多 $\ln(2N)+1$。确实按 $\ln(2N)$ 倍分数权重独立取变量，概率截到一，每个需求漏掉的概率至多 $1/(2N)$，逐条补一个。需求数至多为分数费用的 $2N$ 倍。

无向时，设全图最优边权为 $x_e$，总和 $F$，点 $v$ 的关联权重和 $w_v\ge1$，$\sum_v w_v=2F$。若 $w_v>\kappa=\kappa(d)$，直接在该点用贪心补至多 $w_v$ 条边。写 $h=\lfloor d/2\rfloor$，
$$
 L=\ln(4\kappa),\quad \gamma=1/L,\quad
 B=(h-1)\ln\kappa+d\ln(2^{20}L^3).
$$
在**全图**从 $x_e/F$ 有放回抽 $\lceil FB/(1-\gamma)\rceil$ 条边。下面证每个 $w=w_v\le\kappa$ 的点平均另补 $O(w)$ 条就够。

在该点收到的抽数 $Z$ 是二项分布，成功概率 $w/F$。给定 $Z$，这些边是独立的局部样本，概率 $x_e/w$。将序列独立续到至少
$m=\lceil1024(d+1)wL^3\rceil$ 项。前 $m$ 项的分布与 $Z$ 无关。由 44 第 3 节的双样本估计，除概率至多
$$
         2(2em/(d+1))^{d+1}\exp(-\gamma^2m/(64w))
             \le 2\exp(-5(d+1)L)
$$
外，每个需要命中的半空间在这 $m$ 项中都至少有 $\beta=(1-\gamma)m/w$ 项。失败时贪心补至多 $\kappa$ 条。

给定这 $m$ 项的无序多重集，原来抽到的前 $\min(Z,m)$ 项是在带编号的位置中均匀的无放回子样本（重复边的各次出现作独立编号）。大小至少 $j\beta$ 的位置迹被漏掉的概率至多
$$
          \mathbb E(1-j\beta/m)^Z\le e^{-jB}
$$
（$Z>m$ 时漏掉概率为零）。按 44 第 4 节分档，漏掉的不同大迹数期望至多
$$
          (2^{18}L^3)^d w^h\sum_{j\ge1}(j+1)^{d-h}e^{-jB}
                      \le 2^{1-d}w .
$$
每个漏迹补一条关联边。不同点的分析无需独立，最初同一条边只收一次费用。总费用至多 $F(B/(1-\gamma)+O(1))$，由 $\ln\kappa=\Theta(d)$ 得 (2) 的维数上界。

## 2. 共用的表

用 [109](109_short_interval_tables.md) 的拼接表，固定小误差 $\xi$，$K,U,m$ 为常数，$M=m^U$。取 $n=M^k$，每张表有 $nk$ 个标签，横纵地址各 $n$ 个。$b$ 张表共用横地址，分别选纵地址。只保留至少接收
$$
             A=(1-\xi)bKUk
$$
个标签的查询。由 109 式 (1)，覆盖这些查询须选超过 $b\beta nk$ 个标签，$\beta=\ln K/K$。均匀权重 $1/A$ 的总费用为 $n/((1-\xi)KU)$。两者的比为
$$
        (1-\xi)bUk\ln K=(1-\xi)b\ln n\,\frac{\ln K}{\ln m}.           \tag{3}
$$
查询向量只需三个公共坐标 $(1,x,x^2)$，每张表两个私有坐标 $(y,y^2)$。用 109 式 (3) 的负号，匹配时点积为正。五个系数及输入归一到绝对值至多一，位数 $O_\xi(\log n)$，余量至少 $n^{-O_\xi(1)}$。同表行互异，纵二次项始终非零。

## 3. 嵌入方向并限制规模

写 $T=\ln N$，取
$$
  D=\min\{d,\lceil\max(5\sqrt T,2T/\ln w)\rceil\},\qquad
  a=\min\{\ln\kappa(D),\ln w,2T/D\}.
$$
无限 $w$ 时用 $1/\ln w=0$。有 $a\to\infty,\ D=o(T)$，$Da/2$ 恰为 (1) 的最小值。若 $D<d$，用 64 式 (5) 的 $\ln\kappa(D)\ge(D-1)\ln(4/3)/2-O(1)$ 和单调性，两者都取 $T$。

**大参数段 $a\ge D^{2/3}$。** 用 64 第 2–3 节，$L_0=\lfloor e^a\rfloor$。得到 $L$ 组方向、$b=(D-6-t)/2$ 个分量，$t=O(\sqrt D)$，每块分成 $H$ 到 $H+q$ 份。这里
$$
   \ln L=a-O(\sqrt D\ln D),\quad \ln H=\Theta(\sqrt D\ln D),
       \qquad q/H+H/L=o(1).
$$
原来 $\ln L_0=\Theta(D)$ 的要求只用于吸收这些损失和保证 $H/L$ 小，当前范围也成立。取 $n$ 为不超过 $L/(HD^4)$ 的最大整数幂 $M^k$。于是 $\ln n\sim a$。每个分量每份放一张表，方向编号决定每块读哪份。费用
$$
     \frac{Hn}{(1-\xi)KU}\le F_0\le \frac{(H+q)n}{(1-\xi)KU}.
$$

覆盖关系照 64 式 (12) 实现。把标签三个公共系数中乘 $\eta^2$ 的部分换成第 2 节的三个公共系数，首坐标原有的 $-1$ 保留。切向的非零坐标对换成私有系数，查询输入换成这里的 $x,y$。取 64 的 $C$ 为足够大的 $n$ 的固定次幂，使归一后的分离和符号余量至少 $1/C$。该式同份时 $P\cdot Q/B$ 恰为 $\eta^2$ 乘表的点积。错份误差仍是 $O(\eta^2+\eta D^6\sqrt D+\eta^2\sqrt D)=o(\zeta^2)$。其余符号由相同范数估计得到。标签全覆盖标签，查询不覆盖标签，不同方向编号的查询互不覆盖。按 64 第 5.1 节圆整即可，非零私有二次项区分分量，其余由编码间距区分，$\ln C=O_\xi(D)$。

对完全没有查询入选的编号，必须从它读取的各表中选超过 $b\beta nk$ 个标签。每个标签被至多 $L/H+1$ 个编号读取，故按 64 式 (10)，
$$
      \mathrm{OPT}\ge \min\left\{L,\frac{Hb\beta nk}{1+H/L}\right\}.
$$
由 $n\le L/(HD^4)$，最小值取第二项。除以 $F_0$ 得 (3) 再除以 $(1+H/L)(1+q/H)$。$b\sim D/2$，$F_0\to\infty$ 且 $F_0\le w/2$。核心点数不含原点，满足
$$
     N_0\le (H+q)bnk+L n^{b+1},\qquad
             \ln N_0\le T-\Omega(D^{3/2}\ln D).
$$

**小参数段 $a<D^{2/3}$。** 取 $n$ 为不超过 $e^{a-10}$ 的最大 $M^k$，取
$b=\lfloor(D-100(a+\ln D+1))/2\rfloor\sim D/2$。直接用 [40 引理 3](40_quadratic_euclidean_self_cover.md)，总标签数 $bnk$，取这么多组。所需维数为
$$
          2b+4+16\lceil\log_4(bnk)\rceil\le D-3 .
$$
给定表点积编码清分母只需 $O_\xi(\ln n)$ 位。核心中保留 (3)，$F_0=n/((1-\xi)KU)\to\infty$ 且 $F_0\le w/2$。核心点数 $N_0\le bnk(1+n^{b+1})$，因此 $\ln N_0\le T-4D$。

**补到恰好 $N$ 点。** 两段都余出三维，令 $s=N-N_0\ge3^D N_0$。沿用 64 第 6 节，在正交三维放 $s$ 个等范数整数源点，整数核心放大 $6s$ 倍。每个新源点与核心的严格比较保留，其他源点不能替代核心选点。单源分数费用至多 $F_0+27\le w$，全图分数费用至多 $s(F_0+28)$。无向时对相反方向的权重取最大值即可。每个新源点都要付一次核心的整数下界，即使无向这些边也不重复。坐标均只需 $O_\xi(\log N)$ 位。最后令 $\xi$ 任意小、$K$ 足够大，(3) 得到 (1) 与 (2)。
