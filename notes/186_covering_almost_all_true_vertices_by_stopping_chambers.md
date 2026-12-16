# 186　按腔室停止抽样，覆盖几乎全部真交点

2026-12-16 · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md) · [腔室数导数](177_partial_cuttings_from_chamber_derivatives.md#derivative) · [相交超图](178_sharp_zarankiewicz_for_simplex_intersections.md)

[177 定理 1](177_partial_cuttings_from_chamber_derivatives.md#result)在交点足够多时，以切割预算覆盖它们的一个固定比例。直接多次抽样会使每轮得到的单形交叠。这里保留既往隔断，已处理的腔室不再使用。关键是保留一个真交点的第二项资料，即产生它的 $d$ 个标签已经有几个入样。它能控制在旧壁附近可能反复产生的费用。

<a id="result"></a>

## 1　结论

仍取[177 §1](177_partial_cuttings_from_chamber_derivatives.md#result)的一般位置。给 $\mathbb R^d$ 中 $n$ 个闭 $(d-1)$ 维单形，$d\ge2$ 固定。$m$ 个无序 $d$ 元组有公共点，各自给出一个不同的真交点。令 $1\le K\le n$。$m=0$ 时取空族。其余写
$$
 a=\frac{m}{n^{d-1}},\qquad \rho=\frac aK .
$$

**定理 1。** 有只依赖 $d$ 的 $C_d<\infty$ 和 $\eta_d>0$。存在至多 $C_d m/K^d$ 个闭满维单形，内部两两不交，内部各遇到至多 $K$ 张输入。它们的并遗漏的真交点数至多
$$
 \boxed{\quad C_d m\min\{1,\rho^{-\eta_d}\} .\quad}         \tag{1}
$$
只计在开单形内的覆盖时，另加 $O_d(m/K)$。所以在 $a/K\to\infty$ 时，闭覆盖的比例趋于一。若还要求 $K\to\infty$，开覆盖也有同一结论。

这个结论仍允许留下空间空隙。特别是稀疏情形 $\rho\le1$，(1) 可以由空族满足。它不蕴含手册第 7 问的全空间切割。

<a id="conditional"></a>

## 2　保留旧墙和指定的腔室

固定旧样本 $R$，其排列的一部分开腔室的并为 $U$。$R$ 可以很大，$U$ 可以不连通。以下在 $U$ 内计数。继续独立抽取其余标签，概率 $q$。任何新开腔室都落在唯一的旧开腔室内。新腔室的好坏使用[177 §2](177_partial_cuttings_from_chamber_derivatives.md#good)的原定义，边界名单始终按全部 $n$ 个标签算，$L=K/4$。判定有无已选边界时包括新旧两个样本。

记 $V_b$ 为位于 $\overline U$，产生它的 $d$ 个标签中恰有 $b$ 个属于 $R$ 的真交点数，$0\le b\le d$。按点计数，即使若干腔室同时接触该点也只计一次。$V_0$ 中的点全部位于 $U$ 内部，因为没有额外支撑经过它。置
$$
 W(q)=\sum_{b=1}^d V_b q^{-b},\qquad
 E(R,Q)=(1+|R|+nQ)^{d-1}
      +\frac nK(1+|R|+nQ)^{d-2}.                           \tag{2}
$$

对未选的 $J\subseteq[n]\setminus R$，$|J|=d-\ell$，仍令 $M_J$ 为它们的支撑交。在余下标签中排除 $J$ 后抽取新样本。计落在 $U$ 中的好腔室，要求其开部与 $M_J$ 相交，且 $J$ 中的每个真单形贯穿该腔室。把期望对 $J$ 求和得 $F_\ell(q)$，写
$$
 H_\ell(q)=\frac{F_\ell(q)}{\binom d\ell\,q^\ell}.
$$
分母不含 $m$。下列估计在 $0<q\le Q\le1/(2K)$ 成立。
$$
 0\le H_\ell(q)\le V_0+W(q),\qquad
 H_d(q)\ge V_0-C_d E(R,Q)/q^d.                              \tag{3}
$$

**上界。** 按[177 引理 2](177_partial_cuttings_from_chamber_derivatives.md#levels)选截面的唯一最低点，它在 $\overline U$ 中。若其 $d$ 个标签有 $b$ 个旧标签，只需另外 $\ell-b$ 个入新样本，故概率因子为 $q^{\ell-b}$。$b>\ell$ 不会发生。选择 $J$ 有至多 $\binom d\ell$ 种。零维同理。

**下界。** 给定某个新样本，连同旧样本共 $s$ 个标签，有 $m_s$ 个真交点。[177 §3](177_partial_cuttings_from_chamber_derivatives.md#top)的确定性神经复形计数和边界计数给全空间好腔室下界
$$
 m_s-O_d\big((1+s)^{d-1}+(n/K)(1+s)^{d-2}\big).
$$
每个不在 $U$ 中的好腔室有一个不同的最低真交点。这个点不可能是 $V_0$ 中的点，因为后者在旧开腔室内部。扣掉这些最低点后，至少仍保留 $V_0$ 中全被新样本选中的交点数减去上式误差。取期望，$s$ 由 $|R|+\operatorname{Bin}(n,Q)$ 支配，得到 (3)。这一步没有要求旧腔室本身凸。

<a id="walls"></a>

## 3　旧壁不参加微分

对 $1\le\ell\le d$，
$$
 qH_\ell'(q)\ge \tfrac12 H_\ell(q)-\ell H_{\ell-1}(q)-C_d W(q).       \tag{4}
$$

**证明。** 对新标签套用[177 式 (5)](177_partial_cuttings_from_chamber_derivatives.md#derivative)。新腔室永不跨越旧壁，所以指定 $U$ 不会改变那条逐次插入不等式。将它乘 $q$ 对可插入标签及 $J$ 求和。贯穿的扣项仍是 $q(d-\ell+1)F_{\ell-1}$，因为被指定的 $J\cup\{i\}$ 均无旧标签。边界扣项仍至多为 $q L F_\ell/(1-q)$。

每个有界满维截面至少有 $\ell+1$ 道侧面，其中由旧标签给出的部分在导数中没有出现。把每道旧侧面记在它的一个截面顶点上。该点真实，且产生它的标签中至少有一个旧标签。固定 $J$ 后，每个顶点至多属于 $2^\ell$ 张截面，每张在此至多有 $\ell$ 个侧面。按 (3) 上界中同样的入样概率求和，漏掉的侧面期望至多为
$$
 C_d\binom d\ell q^\ell W(q).
$$
因此在除去归一化因子与求导的 $\ell H_\ell$ 后，剩余系数至少为 $1-qL/(1-q)\ge1/2$。由组合数比值得 (4)。证毕。

令 $T=4\cdot 2^d d!$，在 $[Qe^{-T},Q]$ 上按 $dq/(Tq)$ 选择 $q$，随后对尚未选中的标签以该概率抽样。记 $X$ 为落在 $U$ 内新好腔室开部的真交点数，只计全部 $d$ 个标签贯穿该腔室的情形。由 (3)–(4) 得到
$$
 \mathbb E[X\mid R,U]\ge
 c_d V_0-C_d\big(W(Q)+E(R,Q)/Q^d\big),\qquad c_d>0.          \tag{5}
$$
为核对方向，写 $A_\ell$ 为 $H_\ell$ 的对数平均。由于端点处 $H_\ell(Q)\le V_0+W(Q)$，积分给
$$
 A_\ell\le 2\ell A_{\ell-1}
             +2 V_0/T+C_d W(Q),
$$
其中用到 $W(q)\le e^{dT}W(Q)$。展开后 $A_d/(2^d d!)\le A_0+2V_0/T+C_d W(Q)$。再用 (3) 的下界，$V_0$ 的系数留下至少 $1/(2\cdot 2^d d!)$。零维排除名单补回时乘 $(1-q)^d\ge 2^{-d}$，即得 (5)。$V_0$ 的点才可能计入 $X$，从而 $0\le X\le V_0$。以下将 $c_d$ 适当减小到不超过 $1/2$。

<a id="contract"></a>

## 4　停止好腔室，只在其余腔室继续

每轮都保留新旧样本的并。在 $U$ 内把这轮的所有好腔室取走，存入待细分列表。其余新开腔室的并记为 $U'$。下一轮选标签时仍在全体未选标签上抽取，已经取走的腔室不因后来添加的支撑而重新切开。不同轮取走的开腔室互不相交。

取固定小常数 $\theta>0$ 和大常数 $B>1$，只依赖 $d$。当前轮的概率上限为 $Q$，前一轮的上限为 $Q/B$。定义
$$
 Z=\sum_{b=0}^d(\theta B/Q)^b V_b,\qquad
 Z'=\sum_{b=0}^d(\theta/Q)^b V_b',
$$
其中 $V_b'$ 按新旧样本的并及 $\overline{U'}$ 定义。存在 $0<\lambda<1$ 使
$$
 \mathbb E[Z'\mid R,U]\le
 \lambda Z+C_d E(R,Q)/Q^d .                                 \tag{6}
$$

**证明。** 由 $V_0'\le V_0-X$ 和 (5)，零项至多为
$$
 (1-c_d)V_0+C_d W(Q)+C_d E(R,Q)/Q^d
$$
的条件期望上界。对其余项，在 $\overline U$ 中逐点看。已经有 $b$ 个旧标签的点，若再有 $j$ 个标签被选中，就给 $(\theta/Q)^{b+j}$。先不管它是否仍在 $\overline{U'}$，每个指定的 $j$ 元子集被抽到的概率至多 $Q^j$。因此正次数项的条件期望至多
$$
 ((1+\theta)^d-1)V_0+
       (1+\theta)^d\sum_{b\ge1}(\theta/Q)^b V_b .
$$
先选 $\theta<1$ 使 $(1+\theta)^d-1\le c_d/4$。再取 $\lambda=1-c_d/2$，选 $B$ 使 $\theta B\ge1$ 且
$$
 C_d/(\theta B)+(1+\theta)^d/B\le\lambda .
$$
于是正次数旧项的系数也不超过 $\lambda$，(6) 成立。下文可再增大 $B$ 使 $B\lambda>1$。证毕。

这一步若只跟踪 $V_0$，(4) 中的旧侧面就没有相应的收缩项。若把每个接触旧壁的点按相邻的腔室数重复计入每一轮，也会破坏上面的系数。

<a id="finish"></a>

## 5　选尺度与合计单形数

只需处理 $\rho\ge4$，其余放大常数即可。取
$$
 Q_1=(aK)^{-1/2},\qquad Q_j=B^{j-1}Q_1,\qquad
 J=\max\{j:Q_j\le1/(2K)\}.
$$
由 $a\le n$ 得 $nQ_1\ge1$。从 $R_0=\varnothing$、$U_0=\mathbb R^d$ 开始，按 §3–4 做 $J$ 轮。令 $Z_0=m$，定义 $Z_j$ 为第 $j$ 轮后的 $Z'$。每一轮 $q$ 独立选取。预分配独立均匀随机数可把旧样本数由均值 $O(nQ_j)$ 的二项变量支配，因为所有此前的入样上限之和为 $O(Q_j)$。因此
$$
 \begin{aligned}
 \mathbb E\, E(R_{j-1},Q_j)/Q_j^d
   &\le C_d n^{d-1}\left(\frac1{Q_j}+\frac1{K Q_j^2}\right)\\
   &\le C'_d m B^{-(j-1)} .
 \end{aligned}                                             \tag{7}
$$
第二行分别用 $\sqrt{aK}\le a$ 和 $1/(K Q_1^2)=a$。由 (6)、(7) 及 $B\lambda>1$，
$$
 \mathbb E Z_j\le C_d m\lambda^j,\qquad
 \sum_{j=0}^{J}\mathbb E Z_j=O_d(m).                       \tag{8}
$$
对任何不在已取走腔室闭包中的真交点，它留在 $\overline{U_J}$。逐轮取闭包即可，因每轮有限个新开腔室的闭包覆盖旧腔室闭包。又 $Z_J$ 的每个正权至少为 $\min(1,(2\theta)^d)$，所以最后遗漏真交点的期望至多 $C_d m\lambda^J$。由 $J>\log_B(\sqrt\rho/2)$，可取
$$
 \eta_d=\frac{-\log\lambda}{2\log B}>0 .
$$

**细分费用。** 对取走的每个好腔室，按[177 §7](177_partial_cuttings_from_chamber_derivatives.md#refine)细分，允许 $K/4$ 个触边标签。对 $s$ 道未选的贯穿支撑与 $d-s$ 道实际侧面给出的每个顶点候选，收 $O_d(K^{-s})$。在第 $j$ 轮之前有 $b$ 个旧标签的真交点，若要成为本轮这样的候选，必有 $b\le d-s$，且另有 $d-s-b$ 个生成标签新入样。相邻重数和标签指定数均有维数常数界。只需检查 $\overline{U_{j-1}}$ 内的点。因此本轮总费用 $Y_j$ 满足
$$
 \begin{aligned}
 \mathbb E[Y_j\mid R_{j-1},U_{j-1}]
 &\le C_d\sum_{b=0}^d V_b
          \sum_{s=0}^{d-b} K^{-s} Q_j^{d-s-b} \\
 &\le C_d K^{-d}\sum_b Q_j^{-b} V_b
 \le C_d K^{-d} Z_{j-1}.
 \end{aligned}                                             \tag{9}
$$
这里用 $KQ_j\le1$ 和 $\theta B\ge1$。已经入样的标签不可能再贯穿一个开腔室。由 (8)，各轮合计期望 $O_d(m/K^d)$。分别对总费用和遗漏数使用四倍期望的 Markov 界，存在同一个实现使两项同时满足所述上界。不同轮取走的开腔室互不相交，不需把隔断延伸到旧单形中。由[178 §3](178_sharp_zarankiewicz_for_simplex_intersections.md#packing)，每个所得单形的边界最多含 $O_d(K^{d-1})$ 个真交点，得开覆盖的结论。定理 1 得证。

<a id="limits"></a>

## 6　可用的结论与仍有的差距

- 只要 $m/(n^{d-1}K)$ 足够大，即可用 $O_d(m/K^d)$ 个单形把遗漏比例压到任意预设常数以下。这里的规模常数不随所要求的比例增大，密度条件会增强。证明给出的幂次很小，没有声称最佳。
- 在一般位置下，这个结论可以给出[覆盖几乎全部边的平衡完全多部子图](187_balanced_products_covering_almost_all_intersections.md)。对某个固定 $K$，若要求所有真交点都在开单形而非边界上，(1) 还有额外一项。
- 证明没有细分最终的 $U_J$。即使里面没有任何真交点，仍可能有许多真实面和边界。第 7 问稀疏端恰好要求把这些区域也切好。

[有理数核验](../experiments/verify_stopping_chambers.py)在二至四维的完整截面中逐个枚举 12,218 组旧域及新增样本。用两个有理概率比较 4,598 条条件导数不等式，其中 3,220 条若忽略旧壁会失败。另检查 1,344 组质量转移和补切期望。外窗只用于有限例，不据此估计指数 $\eta_d$。
