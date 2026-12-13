# 球强网的单尺度熵上界与匹配下界

研究笔记 67，2026-12-12。[笔记 66](66_universal_ball_sequence.md)给出一个固定分布，对每个门槛都需要单对数阶的强网。这里研究什么样的分布允许这种现象。只需在与门槛相应的一层网格上测量质量分布，就可给出上界。上界对离散样本和一般概率测度同时成立。

## 1. 结论

将有界支撑经相似变换放到 $[0,1]^d$。对其上的 Borel 概率 $\mu$，$\tau_\mu(\varepsilon)$ 是从支撑集 $X$ 选点、命中每个质量至少 $\varepsilon$ 的有界开欧氏球所需的最少点数。令
$$
     r=1/\varepsilon,\qquad h=\left\lceil\frac{\log_2 r}{d}\right\rceil,
     \qquad b=2^{-h},\qquad N=b^{-d}\in[r,2^dr).
$$
将单位立方体按坐标等分成 $N$ 个边长 $b$ 的细格，边界按左闭右开分配，最外边界包括在末格。记第 $i$ 格的质量为 $p_i$。用自然对数，置
$$
     D_\varepsilon(\mu)=\sum_{p_i>0}p_i\ln(Np_i)
                      =\ln N+\sum_{p_i>0}p_i\ln p_i .               \tag{1}
$$
这是细格分布相对均匀分布的相对熵，介于零和 $\ln N$ 之间。

**定理 1.** 对每个固定的 $d\ge1$，
$$
          \tau_\mu(\varepsilon)
             \le C_d\,r\big(1+D_\varepsilon(\mu)\big).              \tag{2}
$$
同一结论对闭球成立。若 $X$ 是有限的，也可取任意非负权重归一化为 $\mu$，只从正权重点中选网。

**定理 2.** 在每个固定 $d\ge3$ 中，对任意 $0\le D\le\ln N$，
$$
  \sup_{\mu:\,D_\varepsilon(\mu)\le D}\tau_\mu(\varepsilon)
                    =\Theta_d\big(r(1+D)\big).                     \tag{3}
$$
下界可用互异有限点上的均匀分布。这里的上确界使用同一个单位立方体和同一层网格。对于特定样本，(2) 只给上界。

**推论.** 支撑在有界区域内且密度 $f$ 满足 $\int f\ln_+ f<\infty$ 的固定概率分布，球强网只需 $O_{\mu,d}(1/\varepsilon)$ 个点。任意固定的绝对连续概率分布都满足
$$
       \tau_\mu(\varepsilon)=o_d\big(\varepsilon^{-1}
                                               \ln(1/\varepsilon)\big).
                                                                    \tag{4}
$$
式 (4) 的收敛速度允许依赖于分布，此处放宽第 1 节开头的有界支撑假设。第 7 节说明在绝对连续类上不能给出统一的改进速度。

## 2. 空球内部与每一列的计数

先在每个碰到 $X$ 的细格内任选一个支撑点，费用至多 $N$。称未被这些点命中的球为漏球。以下记 $\delta=\sqrt d\,b$。对半径 $R$、球心 $c$ 的漏球，任意 $x\in X$ 都满足
$$
                          \|x-c\|\ge R-\delta .                    \tag{5}
$$
否则该点所在格的代表就落在球内。

在第 $j$ 层，$0\le j\le h$，把细格分组为边长 $s_j=2^j b$ 的对齐立方体 $Q$。取 $A=16d$。将漏球分为下列几类。

* 第零类包括 $R<2Ab$。
* $1\le j<h$ 的第 $j$ 类包括 $As_j\le R<2As_j$。
* 若 $h\ge1$，最末类为 $R\ge A s_h=A$。若 $h=0$，所有球都归第零类。

每个第 $j$ 类球至多接触 $B_d=(4A+3)^d$ 个第 $j$ 层立方体，最末层只有一个。对第 $j$ 层的每个 $Q$，把 $Q$ 中满足以下条件的细格合并为 $U_Q$。格中存在 $x\in X$ 落在某个第 $j$ 类漏球内。第零层直接取 $U_Q=Q$。记 $|U_Q|$ 为体积。

**薄层引理.** 有
$$
                |U_Q|\le C_d\,2^{-j}|Q| .                          \tag{6}
$$

证明只需考虑 $j\ge1$。对一个合格的细格取见证 $x$ 和漏球，写 $a=\|x-c\|$，$u=(c-x)/a$。由 (5)，$a\ge R-\delta\ge R/2$。选带正负号的坐标方向 $e$，使 $u\cdot e\ge1/\sqrt d$。

固定 $e$ 和除 $e$ 所在轴外的其余细格编号，得到 $Q$ 内的一列。若同列另有一个支撑点 $y$ 沿 $e$ 比 $x$ 靠前 $t=(y-x)\cdot e\ge4db$，写 $v=y-x$，则
$$
 \|v-te\|\le\delta,\quad \|v\|\le 2t,\quad
 \|v\|\le\sqrt d\,s_j\le R/(16\sqrt d),\quad
                   \frac{\|v\|^2}{2a}\le\frac{t}{8\sqrt d}.
$$
利用平方根的切线估计，
$$
 \|y-c\|\le a-u\cdot v+\frac{\|v\|^2}{2a}
          \le a-\frac{7t}{8\sqrt d}+\delta<R-\delta.
$$
这与 (5) 矛盾。因此同一方向、同一列中，见证格的轴向编号至多有 $4d+2$ 种。方向有 $2d$ 种，每种有 $2^{(d-1)j}$ 列。乘以细格体积即得 (6)。即使不同格的见证来自完全不同的漏球，这个论证依然适用。

## 3. 把局部抽样费用分给细格

令 $\eta=\varepsilon/B_d$，$a_Q=\mu(U_Q)/\eta$。对 $a_Q\ge1$ 的立方体，只需在 $X\cap U_Q$ 命中所有满足 $\mu(B\cap U_Q)\ge\eta$ 的球 $B$。确实，任一质量至少 $\varepsilon$ 的第 $j$ 类漏球在某个第 $j$ 层立方体中有至少 $\eta$ 的质量，且这部分全部落在 $U_Q$。

给每个细格一个乘数
$$
            M_i=\max\big(\{1\}\cup\{a_Q:i\subseteq U_Q\}\big),
            \qquad w_i=1+\ln M_i,\qquad W=\sum_i p_iw_i.           \tag{7}
$$
用最大值而不把各层的对数费用相加，是为了复用同一批样本。下面先界定这个最大值的平均代价。

令 $\beta=1/(2d)$。第 $j$ 层共有 $n_j=s_j^{-d}$ 个立方体，它们的 $U_Q$ 互不相交，所以 $\sum_Q a_Q\le1/\eta$。由 (6)、凹性以及 $n_j=N2^{-dj}$，
$$
 \begin{aligned}
  \frac1N\sum_i M_i^\beta
   &\le 1+\sum_{j=0}^h\sum_{Q\text{ 在第 }j\text{ 层}} |U_Q|a_Q^\beta\\
   &\le 1+C_d\sum_{j=0}^h 2^{-j}
                      \left(\frac1{\eta n_j}\right)^\beta\\
   &\le 1+C'_d\sum_{j=0}^h 2^{-j/2}=O_d(1).
 \end{aligned}                                                      \tag{8}
$$
最后一步用 $N\varepsilon\ge1$。把均匀细格下的幂平均换到 $\mu$ 下时，所付出的正是 (1)。由对数的凹性，
$$
  \beta\sum_i p_i\ln M_i-D_\varepsilon(\mu)
   =\sum_{p_i>0}p_i\ln\frac{M_i^\beta}{Np_i}
   \le\ln\left(\frac1N\sum_i M_i^\beta\right)=O_d(1).
$$
因此 $W=O_d(1+D_\varepsilon(\mu))$。

## 4. 一次带权抽样，按立方体补漏

用到[强网的双抽样论证](https://arxiv.org/pdf/1702.03676#page=9)的如下形式。对任意 $\mathbb R^d$ 上的概率分布 $\nu$，当 $a\ge1$ 时，独立抽
$$
                    m=\lceil C a(1+\ln a)\rceil
$$
个点，漏掉某个 $\nu$ 质量至少 $1/a$ 的球的概率至多 $1/(4a^2)$，$C$ 只依赖于维数。

为完整起见，先用可数个有理球检查门槛 $1/(2a)$。任意开球都可用递增的有理内球逼近，故这足够。若第一批失败，取编号最小的漏球。第二批同样多的样本以至少 $1/2$ 的概率有至少 $m/(4a)$ 个落在其中。合并两批再随机平分，含至少这么多位置的固定迹全部落入第二批的概率至多 $2^{-m/(4a)}$。经抛物面提升，球在 $2m$ 个位置上的迹数至多 $(2m+1)^{d+2}$。故失败概率至多 $2(2m+1)^{d+2}2^{-m/(4a)}$，取 $C$ 充分大即可。闭球可用递减的有理外球逼近，若所有有限个所选点都在闭球外，它们与闭球的距离有严格的正下界。

为使下面的失败事件可测，按上述有理球的半门槛条件判断一批样本是否成功。现在按相对于 $\mu$ 的密度 $w_i/W$ 独立抽取
$$
                        \lceil 4CW/\eta\rceil
$$
个点。对于某个 $a_Q\ge1$ 的任务，只看 $U_Q$ 内的样本，并在论证中把每个来自细格 $i$ 的样本以 $(1+\ln a_Q)/w_i$ 的概率独立保留。由于 (7)，这个概率至多一。保留样本的个数是二项变量，均值至少 $4Ca_Q(1+\ln a_Q)$。给定个数，保留点按 $\mu$ 在 $U_Q$ 上的条件分布独立分布。

于是该任务失败的概率至多为
$$
              e^{-Ca_Q(1+\ln a_Q)/2}+\frac1{4a_Q^2}
                    \le\frac1{2a_Q^2},
$$
其中第一项控制保留数不足 $\lceil Ca_Q(1+\ln a_Q)\rceil$，取 $C$ 充分大。全体抽样点的命中能力至少与任一任务的保留点相同。各任务之间不用独立。

若失败，按本节开头的存在性结论，为该任务补入至多 $\lceil Ca_Q(1+\ln a_Q)\rceil$ 个点。每个任务补入的期望点数为 $O_d(1)$。所有层合计至多 $N/(1-2^{-d})$ 个任务，加上初始细格代表与共享的一批样本，得到总费用
$$
                   O_d(N+W/\eta)=O_d\big(r(1+D_\varepsilon(\mu))\big).
$$
这证明了定理 1。按可数个有理球检查补漏事件也避免了不可数并的可测性问题。

## 5. 固定熵预算的匹配构造

先在每个细格的中心各放一个点，得到相对熵零。若 $N>1$，在每个轴上每隔 $\lceil4\sqrt d\rceil$ 个格取一个相邻格对，取各轴格对的直积。以每个这样的 $2^d$ 点块的中心为球心，半径为 $\sqrt d\,b$ 的开球包含整块，球两两不交。这给出 $\Omega_d(N)$ 个重球，因为 $N\varepsilon<2^d$。边长格数很小时取一块即可，$N=1$ 用覆盖全体的球。这处理了 $D$ 有界的部分。

一般地令 $q=\lceil Ne^{-D}\rceil$，选 $q$ 个细格，每格放同样多的点，故相对熵为 $\ln(N/q)\le D$。写 $K=r/q$，则 $K\ge e^D/2^{d+1}$。若 $D\ge2(d+3)\ln 2$，则 $K\ge4$ 且 $\ln K\ge D/2$。在每个所选格内用[笔记 49 定理](49_congruent_balls_tangent_to_a_line.md)的三维有限样本，使得门槛 $1/K$ 需要至少 $(K/8)\log_2 K$ 点。更高维只需把点和球心补零。把这套有限点和全部见证球整体缩小平移到格的内部。每个局部重球在全局至少有 $(1/q)(1/K)=\varepsilon$ 的质量，且不同格需要分别命中。合计至少
$$
                      (qK/8)\log_2 K=\Omega_d(rD)
$$
个点。由此证明 (3)。

## 6. 固定分布和有限点集

**绝对连续分布。** 在单位立方体上，若密度为 $f$，对每格使用 $x\ln x$ 的凸性即得 $D_\varepsilon(\mu)\le\int f\ln f$，所以有限熵给出线性上界。任意固定有界盒可先平移缩放。

对一般绝对连续概率，给定 $\alpha>0$，在一个有界盒内把密度截到某个有限值，使得余下的尾部质量 $\beta\le\alpha$。若一个球质量至少 $\varepsilon$，它从这两部分之一获得至少 $\varepsilon/2$ 的质量。对盒内截断部分归一化使用有限熵结论，费用为 $O_{\mu,d,\alpha}(1/\varepsilon)$。尾部若 $\beta<\varepsilon/2$ 则无需处理，否则按第 4 节使用 $O_d((\beta/\varepsilon)(1+\ln(2\beta/\varepsilon)))$ 个点。两部分支撑都包含在原支撑中。先除以 $r\ln r$ 令 $r\to\infty$，上极限至多 $C_d\alpha$，再令 $\alpha\downarrow0$，得 (4)。

**网格熵。** 有界支撑时，若细格熵 $-\sum_i p_i\ln p_i=(1-o(1))\ln N$，即使分布奇异，仍有 (4)。反过来，若 $\varepsilon$ 沿一列趋零且 $\tau_\mu(\varepsilon)\ge c r\ln r$，则该列上必有 $D_\varepsilon(\mu)\ge c'_d\ln r$，其中 $c'_d>0$ 依赖于 $c,d$。

**有限样本。** 若 $P$ 有 $n\ge2$ 个点，记 $s$ 为最小两点距离，$T$ 为直径，写 $\sigma=T/(s n^{1/d})$。把 $P$ 放入边长 $T$ 的轴平行盒。每格至多 $C_d(1+bT/s)^d$ 个点，由互不相交的半径 $s/2$ 的开球体积比较得到。当 $r\le n$，有 $N\le2^dn$，故
$$
              N\max_i p_i\le C'_d(1+\sigma^d).
$$
由 $D_\varepsilon\le\ln(N\max_i p_i)$ 和 $D_\varepsilon\le\ln N$，得到
$$
 \tau_P(\varepsilon)\le
    C_d\min\{n,\ r(1+\ln\min\{r,\max(1,\sigma)\})\}.               \tag{9}
$$
当 $r>n$ 用全选即可。特别地，若 $T/s=O(n^{1/d})$，则对所有门槛均有线性强网。若在 $r\to\infty$ 时要求 $\tau_P\ge c r\ln r$，就必须有 $T/s\ge n^{1/d} r^{\Omega_{c,d}(1)}$。

## 7. 绝对连续类中的改进速度

固定 $d\ge3$，给定任意正函数 $\alpha(\varepsilon)\to0$。存在一个支撑在单位立方体内的绝对连续概率 $\mu$，使得
$$
       \limsup_{\varepsilon\downarrow0}
         \frac{\tau_\mu(\varepsilon)}
          {\alpha(\varepsilon)\,\varepsilon^{-1}\ln(1/\varepsilon)}
                  =\infty .                                       \tag{10}
$$
因此 (4) 的小量必须允许依赖分布。

在单位立方体内部取一列闭包两两不交的小开盒，趋向盒外的同一个聚点。给第 $i\ge1$ 个盒子质量 $p_i=2^{-i}$。选 $K_i\ge\max(4,2^i)$ 足够大，使 $\alpha(p_i/K_i)\le p_i^2$。在该盒内放置第 5 节使用的局部样本和全部严格测试球，门槛 $1/K_i$。把每个点换成一个极小的闭球，在其中均匀分布该点的质量。闭球两两不交、留在盒内，且在每个测试中，整个闭球保持原点的严格内外关系。这可以同时做到，因为每个盒子只涉及有限次严格比较。合成的分布绝对连续。除这些小闭球外，支撑至多再含那个聚点，它在所有测试球外。

在 $\varepsilon_i=p_i/K_i$ 处，将选中的支撑点投回所属小闭球的中心，即得第 $i$ 个局部任务的网。于是 $\tau_\mu(\varepsilon_i)\ge(K_i/8)\log_2 K_i$。又 $\ln(1/\varepsilon_i)\le2\ln K_i$，因此 (10) 中的比值至少为 $p_i/(16\ln 2\,\alpha(\varepsilon_i))\to\infty$。

## 8. 论证依赖

第 2–4 节的上界只用体积、球的平方距离、对数凹性和双抽样。第 5、7 节的下界用到[三维单位球表](49_congruent_balls_tangent_to_a_line.md)和 [Pach–Tardos 的路径分割](https://math.nyu.edu/~pach/publications/EpsilonNetAMS041311.pdf#page=5)。本文讨论的是必须从样本或分布支撑中选点的强网。若允许从环境空间任意选点，盒内的那些见证球有公共点，不能直接给出相同下界。
