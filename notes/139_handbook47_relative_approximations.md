# 139　手册第 47 章第 9 问的两种浅迹计数与无对数损失的相对近似

2026-12-16 · 研究推导，供独立复核 · [原题 Lean 4 验收](#verification) · [研究计划](../docs/monograph-plan.md#q9) · [有限域逆定理](140_affine_deletion_inverse.md) · [多门槛推广及球的应用](141_relative_profiles_and_spectral_inverse.md)

**结论。** 按公开手册首节的浅层复杂度定义，第 9 问的答案是否定的。若把同一对指数施加于不同浅迹的总数，则答案是肯定的。前者有有限仿射空间的反例，后者的证明只用按一个预定门槛分组的着色。两种口径独立，以下不推定出题者原意，不宣称文献优先权。

## 1　命题和出处

$X$ 为非空有限标签集，$\mathcal F\subseteq 2^X$。记 $\mu_U(F)=|F\cap U|/|U|$。给定 $0<p,\delta\le1$，要求非空**子集** $S\subseteq X$ 同时满足

$$
|\mu_S(F)-\mu_X(F)|\le\delta\max\{p,\mu_X(F)\}\quad(F\in\mathcal F). \tag{1}
$$

$p$ 对应手册的 $\varepsilon$。记最小大小为 $s_X(p,\delta)$。对整数 $1\le k\le m\le |X|$ 定义

$$
\Pi(m,k)=\max_{Y\subseteq X,\ |Y|=m}
\#\{F\cap Y:F\in\mathcal F,\ |F\cap Y|\le k\}.
$$

按不同迹去重。所有增长常数对所讨论的整类集合系统一致。固定一个有限 $X$ 并允许常数任意依赖其大小会使渐近问题失去意义。

| 依据 | 条件 | 同样一对指数给出的浅迹数上限 |
|---|---|---|
| 手册 [§47.1](https://www.csun.edu/~ctoth/Handbook/chap47.pdf#page=2) 和 [§47.6 第 9 问](https://www.csun.edu/~ctoth/Handbook/chap47.pdf#page=22) | $\Pi=O(m\phi)$，$\phi=O(m^{d_1}k^{d-d_1})$ | $O(m^{d_1+1}k^{d-d_1})$ |
| [Dutta–Ghosh 的预印本第 2 页](https://arxiv.org/pdf/1412.3922#page=2) | 直接数大小至多 $k$ 的迹 | $O(m^{d_1}k^{d-d_1})$ |

[公开预印本的定义](https://arxiv.org/pdf/1702.03676#page=2)、[相对误差](https://arxiv.org/pdf/1702.03676#page=5)和[题面](https://arxiv.org/pdf/1702.03676#page=22)与编辑托管本在这三处一致。题面要求 $1<d_1\le d$，询问是否总能取

$$
s_X(p,\delta)=O\left(p^{-(d+d_1)/(d+1)}\delta^{-2d/(d+1)}\right). \tag{2}
$$

直接计数版在 [Dutta–Ghosh 定理 7](https://arxiv.org/pdf/1412.3922#page=5) 的上界还有迭代对数因子。这里讨论存在性，不要求一份着色同时给每一种相对误差参数最好的界，也不声称下文的存在性证明本身实现了该文的算法保证。[Mustafa 专著定理 14.3](https://lipn.univ-paris13.fr/~mustafa/Books/SCGSS/book-samplingincombinatorics.pdf#page=213)讨论有限 VC 维下按置信度控制的均匀随机样本。这里允许针对给定集合系选择特定子集，比较时要保留这一区别。

<a id="negative"></a>

## 2　题面口径的反例

取素数幂 $q$，$X=\mathbb F_q^3$，查询为全部仿射平面。一个非空限制迹的仿射包由迹内至多三个点生成。它与限制集之交正好等于原迹，因为仿射包包含于原平面。因此对**每一个限制**有

$$
\Pi(m,k)\le1+m+\binom m2+\binom m3=O(m^3).
$$

这给出 $\phi=O(m^2)$。记 $N=q^3,\ r=q^2+q+1$。共有 $qr$ 个平面，每点在 $r$ 个平面上，两不同点同在 $q+1$ 个平面上。这来自把非零法向量按非零倍数分组，对两点再加一个正交约束。以平面作行，关联矩阵满足

$$
A^\top A=q^2 I+(q+1)\mathbf1\mathbf1^\top .
$$

若 $s=|S|$，令 $v=\mathbf1_S/s-\mathbf1_X/N$。则 $\sum_x v_x=0$，$\|v\|_2^2=1/s-1/N$。取 $p=1/q,\delta=1/(4q)$。每行的允许误差为 $1/(4q^2)$，故 (1) 要求

$$
q^2(1/s-1/N)=\|Av\|_2^2\le qr/(16q^4),
\qquad s\ge\frac{N}{1+r/(16q^2)}>\frac89N. \tag{3}
$$

$d=d_1=2$ 时，(2) 为 $O(q^{8/3})$，与 (3) 矛盾。即使附加总迹数 $O(m^d)$，要求 $d_1<d$ 且 VC 维至多 $d$，仍取同一个系统，改用 $d=3,d_1=2$。因为 $k\ge1$，$\phi=O(m^2 k)$ 成立，(2) 变成 $O(q^{11/4})$。VC 维至多 3 是因为可打散的四点要先共面，其中至多三个点已张成它们的仿射包，无法只取这些生成点。故这种补充也不能恢复 (2)。

若希望用同一个无限背景范围族，取所有这些有限空间的不交并，每个范围只属于一个分量。有限限制上空迹只计一次，各分量的立方和至多为总大小的立方。选取单分量输入即可再现反例。

<a id="positive"></a>

## 3　直接计数版的定理

**定理 A。** 固定 $C\ge1,\ a>1,\ b\ge0$，记 $D=a+b$。若所有限制都有

$$
\Pi(m,k)\le C m^a k^b, \tag{H}
$$

则有只依赖 $C,a,b$ 的常数 $C_1$，使

$$
s_X(p,\delta)\le\min\{|X|,C_1 M\},\qquad
M=p^{-(D+a)/(D+1)}\delta^{-2D/(D+1)}. \tag{4}
$$

取 $a=d_1,b=d-d_1$ 就是直接计数版的 (2)。若只知道题面条件，则取 $a=d_1+1,D=d+1$，得有效上界 $O(p^{-(d+d_1+2)/(d+2)}\delta^{-2(d+1)/(d+2)})$。在 §2 的 $d=d_1=2$ 和所选参数下正是 $\Theta(q^3)$。这只说明沿这条参数曲线量级吻合。

**证明思路。** 一次着色开始前固定 $k=pn$。小于 $k$ 的所有行合并，超过 $k$ 的行按大小倍增。误差额度随行大小线性放宽，只拿出其中一部分支付大行的链长，把省下的额度用于使各组的着色成本可求和。完成一次对半抽取后再设置下一轮的门槛。关键在于用同一份着色服务所有行。

### 3.1　浅层打包

设 $m$ 点上的一族不同迹大小至多 $K$，两两对称差大于 $t$，其中 $1\le K\le m$，$0<t<K$。则其大小至多

$$
C_2 m^a K^b/t^D. \tag{5}
$$

这是[手册引理 47.1.9](https://arxiv.org/pdf/1702.03676#page=5)在 (H) 下的形式，代入 $\phi(m,k)=O(m^{a-1}k^b)$。为核查指数和浅迹的“至多”量词，下面给出证明。

由 $2^v\le Cv^D$ 可知能被打散的最大大小有统一上界，取整数上界 $v_0\ge1$。任一限制的不同迹为顶点，两个迹只差一个标签时连边。边数至多为 $v_0$ 乘顶点数。按末坐标分成两层，忘掉该坐标后取并与交。层内总边数至多为并族和交族各自的边数之和，跨层边数是交族大小，交族的 VC 维至多 $v_0-1$，归纳即得，维数为零时无边。若顶点带正整数重数，边按两端较小重数计，逐层叠加仍成立。

记待估族大小为 $B$，取 $s=\lceil4v_0m/t\rceil$。若 $s\ge m$，则 $t=O(v_0)$，由 (H) 直接得到 (5)。否则均匀抽 $s$ 个标签，限制后以原像数为重数，加权边数至多 $v_0B$。随机指定一个抽中标签，先露出另外 $s-1$ 个。此时某个原像类大小为 $l$。对每个剩余标签 $x$，设该类中有 $l_x$ 个迹含 $x$。该类分裂出的边权为 $\min(l_x,l-l_x)$，在所有剩余 $x$ 上的和至少为

$$
\frac1l\sum_x l_x(l-l_x)\ge (l-1)t/2.
$$

因为每对原像只在未露出的坐标上有差异。若 $B'$ 为 $s-1$ 个标签上的不同迹数，则
$v_0 B\ge st(B-\mathbb E B')/(2m)$，即 $\mathbb E B'\ge B/2$。每个原迹的期望限制大小至多 $Ks/m$，由 Markov 不等式，大小超过 $4Ks/m$ 的不同限制迹的期望个数至多 $B/4$，这里先数全部原像再去重。于是某个限制中至少 $B/4$ 个不同迹大小至多 $4Ks/m$。套用 (H)，将上限向上取整并以 $s-1$ 截断，利用 $s=O(m/t)$ 及 $K/t>1$ 得 (5)。证毕。

### 3.2　一个指定尺度的平衡着色

令

$$
u=\frac{a-1}{2D},\qquad v=\frac{b}{2D},\qquad
\theta=\frac{b+1}{2D},\qquad \lambda=\frac{D+1}{2D}.
$$

有 $u>0$，$\theta<1$，$1-u-v=\lambda$。给定 $n$ 点和实数 $1\le k\le n$，任意配对，奇数时留一个。存在每对互异号的着色，使所有行同时满足

$$
|\chi(F)|\le C_3 n^u k^v\max\{1,|F|/k\}^\theta,\qquad
\chi(F)=\sum_{x\in F}\chi(x). \tag{6}
$$

这里和本节内 $|F|$ 指着色起始时的行大小。第 0 组为 $|F|\le k$，第 $j\ge1$ 组为 $2^{j-1}k<|F|\le2^jk$。**部分着色过程中不改组。**

使用 [Lovett–Meka 定理 4](https://arxiv.org/pdf/1203.5747#page=3)。在 $h$ 个自由变量上，给向量 $v_l$ 和非负阈值 $c_l$，若 $\sum_l\exp(-c_l^2/16)\le h/16$，则从当前立方体 $[-1,1]^h$ 中的一点出发，可以使至少一半坐标落到边界，且每个内积改变量至多 $c_l\|v_l\|_2$。原定理给任意逼近精度，在固定有限维度取收敛子列即可达到边界，至少一半坐标在边界是闭条件。无约束时直接取顶点。

每对只用一个自由变量，坐标为 $(z,-z)$。开始全零，达到边界的对不再动。某轮活跃点数 $m=2h$。对行先限制到活跃集再取每对之差，记此线性映射为 $Q$。由 $(x-y)^2\le2(x^2+y^2)$，两行若在活跃集上相差 $s$ 个点，则像的距离至多 $\sqrt{2s}$。

第 $j$ 组取 $K=\min(m,2^j k)$，定义

$$
T=L\left(m^{a-1}k^b\,2^{j(b+1)}\right)^{1/D},\qquad t_i=T2^{-i},\quad i=0,1,\ldots
$$

若 $t_i\ge K$ 用空集作唯一代表。否则，在本组的活跃限制中取极大两两对称差大于 $t_i$ 的族。按极大性每行距某代表至多 $t_i$。用 (5) 得非平凡层的代表数至多

$$
C_2 m^a(2^jk)^b/t_i^D=C_2 L^{-D}m\,2^{-j}2^{Di}. \tag{7}
$$

$t_i<1$ 时全部不同限制已出现。每个非零代表找上一层距离至多 $t_{i-1}$ 的父亲。空代表可直接终止。层零代表的像用零阈值，确切保住内积。层 $i\ge1$ 用父子差的像，阈值为 $B\sqrt i$。向量为零可以略去。总支付至多

$$
C_2 L^{-D}m\sum_{j\ge0}2^{-j}
\left(1+\sum_{i\ge1}2^{Di}e^{-B^2i/16}\right).
$$

先取 $B^2>16D\ln2$，再取 $L$ 足够大，使总支付至多 $m/32=h/16$。沿每一行的父链，单轮内积改变量至多

$$
\sum_{i\ge1}B\sqrt i\sqrt{2t_{i-1}}\le C_4\sqrt T
  =C_4\sqrt L\,m^u k^v 2^{j\theta}. \tag{8}
$$

每轮 $m$ 至少减半，$u>0$ 使 $\sum m^u=O(n^u)$。对 $j\ge1$ 有 $2^j<2|F|/k$。未配对点任意给色至多增加一，得到 (6)。此处是 $a>1$ 的实际用途。

### 3.3　从着色到无重复样本

在当前大小为 $n$ 的集合内取 $k=pn$。每对保留正号点，丢弃未配对点，剩下 $n'=\lfloor n/2\rfloor$ 个点。令 $f,f'$ 为某行两次大小，$x=f/n,\ x'=f'/n'$。写 $b_F$ 为未配对点的带符号贡献，偶数时取零，则 $2f'=f+\chi(F)-b_F$。因此 $n\ge2$ 时

$$
|x'-x|\le\frac{|\chi(F)|+2}{2n'}
 \le e_n\max(p,x),\quad
e_n=C_5\frac{n^u(pn)^v}{pn}
   =C_5\delta(M/n)^\lambda. \tag{9}
$$

第一步的两项余量分别来自单点和分母，第二步用 $\theta<1$。最后一步可从 $\lambda=(D+1)/(2D)$、$1-v=(D+a)/(2D)$ 直接核对。

当 $n>C_6 M$ 就继续对半抽取。$pM=p^{-(a-1)/(D+1)}\delta^{-2D/(D+1)}\ge1$，所以每次着色都有 $k\ge1$，且选 $C_6\ge2$ 不会取到空集。由最后一次着色向前倒推，大小至少每步乘 2，故取足够大的固定 $C_6$，有 $\sum_n e_n\le\delta/3$。以 $x_0$ 为最初质量，$\max(p,x')\le(1+e_n)\max(p,x)$，逐步累加得最终误差至多

$$
\max(p,x_0)\bigl(\prod_n(1+e_n)-1\bigr)
\le\max(p,x_0)(e^{\delta/3}-1)
\le\delta\max(p,x_0).
$$

原集小于停机规模时原样保留。定理 A 得证。

## 4　独立核查　不用零阈值约束的离散证明

此节替换 §3.2 的部分着色步骤，沿用相同分组、打包和对半抽取。它也解释了为何不需要把实数近边界的算法输出强行取整。所有熵以 2 为底。

**离散部分着色。** 对 $h$ 个独立等概率符号组成的向量 $Z$，给非零向量 $w$，令整数 $U$ 为 $\langle w,Z\rangle/(2c\|w\|_2)$ 的最近整数，平局固定。则

$$
\operatorname{Ent}(U)\le C_7
\begin{cases}
1+\ln(1/c),&0<c\le1,\\
\exp(-c^2/4),&c\ge1.
\end{cases} \tag{10}
$$

小 $c$ 时与质量正比于 $e^{-c|l|}$ 的整数律比较。其归一常数为 $O(1/c)$，且 $c\mathbb E|U|\le1$，由相对熵非负即得。大 $c$ 时由 $\cosh t\le e^{t^2/2}$ 的指数矩估计，$\Pr(|U|\ge l)\le2e^{-(2l-1)^2c^2/2}$，$l\ge1$。非零项使用 $-s\log_2 s\le C\sqrt s$ 求和，零项用 $-s\ln s\le1-s$ 即得 (10)。

若一批向量和阈值按 (10) 的右侧总和至多 $h/10$，联合熵也至多 $h/10$，所以有一个共同取整值至少容纳 $2^{0.9h}$ 个符号向量。半径 $\lfloor h/4\rfloor$ 的 Hamming 球至多有 $2^{h H_2(1/4)}<2^{0.9h}$ 个向量。取同一取整值下距离大于 $h/4$ 的两向量 $Z,Z'$，令 $z=(Z-Z')/2$。则 $z\in\{-1,0,1\}^h$，固定了超过四分之一的坐标，每个约束满足 $|\langle w,z\rangle|\le c\|w\|_2$。

**套回父链。** 把 $i$ 扩到全体整数，$t_i\ge K$ 的粗层仍用空集。每个非平凡层都用父子差，$i\le0$ 取 $c_i=2^i$，$i>0$ 取 $c_i=B\sqrt i$。按 (7)、(10)，总熵至多

$$
C_8 L^{-D}m\sum_{j\ge0}2^{-j}
\left(\sum_{i\le0}2^{Di}(1+|i|)
 +\sum_{i\ge1}2^{Di}e^{-B^2i/4}\right).
$$

先定 $B$ 再定 $L$ 便能压到 $h/10$。粗层误差和至多常数倍 $\sqrt T\sum_{i\le0}2^{i/2}$，细层沿用 (8)。未固定点仍处于零，下轮只处理它们。活跃数至多乘 $3/4$，仍能求和。故可以独立得到 (6) 和定理 A。这条证明使用有限的符号碰撞，只给存在性。

## 5　核验边界与延伸

- 打包时控制所有限制的不同浅迹，不能用原始集合系某一层的行数代替。打包层 $i$ 和质量层 $j$ 分别承担几何衰减和误差分配。支付总和只有一个活跃规模因子。
- $b=0$ 时可以直接按总迹界证绝对误差 $p\delta$，所得幂次与 (4) 相同。$a=1$ 时 (8) 的跨轮几何衰减消失，此文没有给该端点无损界。
- 若 $X$ 带实权重，按有理复制再极限得到的是适当允许重数的模型。此处只证明均匀标签上的不重复子集，未把加权版本写入 (4)。
- 反例的可删除行、等号结构与稳定性见[笔记 140](140_affine_deletion_inverse.md)。[笔记 141](141_relative_profiles_and_spectral_inverse.md)研究何时同一份样本能同时达到多组误差、接近最坏时要出现多少独立方向，以及第 8 问的两端质量。[笔记 146](146_sharp_ball_approximation_lower_bound.md)给出中间质量的下界。[整数和有理数对照](../experiments/verify_relative_approximations.py)只核验有限实例与代数恒等式。

<a id="verification"></a>

## 6　从题面到反例的验收

[相对误差定义](https://www.csun.edu/~ctoth/Handbook/chap47.pdf#page=5)中的分母分别为全集和实际样本的大小。手册第 9 问明确回指首节的 $\phi$。以下直接核验原题的否定命题。仅使用素数域就已足够。为避免以有限实例代替增长率，同时量化任何预先指定的整数常数 $C$ 与域阶下限 $L$。

| 需要检查的对象 | Lean 4 声明和含义 |
|---|---|
| 地集和行 | [shallow_bound](../lean/analysis/EpsNetsAnalysis/Handbook47/RelativeCounterexample.lean#L136) 在三种法向坐标表示中按参数消元，全部非空限制和任意 $k$ 均有上界 $24m^3$。这是独立于仿射包证明的常数界 |
| 关联与频率 | [energy](../lean/analysis/EpsNetsAnalysis/Handbook47/RelativeCounterexample.lean#L303) 逐项计数得 $\sum_H(q\,\#(S\cap H)-s)^2=qs(q^3-s)$。[IsRelative](../lean/analysis/EpsNetsAnalysis/Handbook47/RelativeCounterexample.lean#L315) 使用真实全集、真实非空子集及全部平面 |
| 样本下界 | [sample_lower](../lean/analysis/EpsNetsAnalysis/Handbook47/RelativeCounterexample.lean#L346) 得 $8q^3<9s$。全集是合法样本 |
| 渐近反驳 | [handbook_counterexample](../lean/analysis/EpsNetsAnalysis/Handbook47/RelativeCounterexample.lean#L374) 同时给出素数 $q\ge L$、上述统一上界与下界、$C(4q^2)^4<s^3$ 及 $Cq^5(4q)^6<s^4$ |

最后两式正好对应 (2) 的两个幂次。若有人给出实数隐常数 $K>0$，取整数 $C\ge\max(K^3,K^4)$，再令 $L$ 足够大，便排除了两种大小保证。手册与形式命题的对应由本节逐项给出。§3–4 的直接计数版上界仍由书面证明承担。主定理的公理依赖只有 `propext`、`Classical.choice`、`Quot.sound`。

以下从仓库根目录运行，Lean 命令使用当前分析工程已安装的工具链和依赖。

```powershell
python -B -X utf8 experiments/verify_relative_approximations.py
Push-Location lean/analysis
lake env lean EpsNetsAnalysis/Handbook47/RelativeCounterexample.lean
Pop-Location
```

精确算术程序对 $q=2,3,4$ 得到最小样本分别为 $8/8,26/27,63/64$。程序先用二次矩排除更小大小，再枚举剩余补集。删行、等号、截层与多门槛另见[笔记 140](140_affine_deletion_inverse.md)、[141](141_relative_profiles_and_spectral_inverse.md)、[142](142_spectral_characterization_under_restriction.md)。
