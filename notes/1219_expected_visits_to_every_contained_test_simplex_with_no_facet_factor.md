# 1219　任意内含测试单形的穿越界不付面数因子

2026-12-24 UTC · [只保留正侧](1190_retaining_only_one_positive_cut_per_ancestor_in_the_model_polytope.md#one) · [三项同时界](1191_a_dimension_dependent_tradeoff_for_simultaneous_expected_flat_visits_and_size.md#main) · [固定候选再取测试](1188_pointwise_expected_section_visits_suffice_in_the_weighted_cutting_induction.md#compact) · [English proof](#english)

<a id="main"></a>

## 1　测试可以落在任意位置

在满维有界简单 $d$ 维多胞体 $P$ 中，记 $v$ 为顶点数，$a=\lfloor d/2\rfloor$，$d\ge4$。对闭集 $A$ 与单形划分 $\mathcal D$，记 $N(A)$ 为开部遇到 $A$ 的输出单形数。允许新点和不共形接缝。

**定理 1。** 固定 $\eta>0$，给定 $1\le x\le v$，可以选一份有限支撑的划分分布，满足
$$
\begin{aligned}
        |\mathcal D|&\le C v x^{a-1+\eta}&&\text{逐份成立},\\
        N(L)&\le C v x^{-1+\eta}&&\text{每条直线，逐份成立},\\
        \mathbb E N(A)&\le C v x^{a-2+\eta}
                         &&\text{每只闭单形 }A\subseteq P .
\end{aligned}                                                     \tag{1}
$$
$A$ 可是从点到满维的任何单形，允许其顶点在 $\partial P$ 上。$C$ 只依赖 $d,\eta$，支撑大小有只依赖 $d,\eta,v$ 的上界。不用给 $P$ 的面分类，也不要求 $A$ 避开新面。第三行同时对任意指定的测试单形成立，测试不需要预先加入清单。

<a id="proof"></a>

## 2　把限制记在测试三角形或单形上

沿用 1191 第 2 节的固定深度 $J$、$t=x^{1/J}$ 及分支上界 $T=C_d(t\log(2+t))^a$。小 $x$ 直接作旗标划分。对任意有限份测试单形先给总量一的权重。原先的顶点网照用，第二份顶点网如下选。

在深度 $j$ 的模型 $M$ 上，只计 $A$ 遇到 $M^\circ$ 的行，保留它们的原权重。若总量为 $w>0$，对每一行取
$$
                A\cap M=A\cap\bigcap_{\nu=1}^j H_\nu^+ .
$$
这里 $H_\nu^+$ 是通往模型的正侧闭半空间。等式用到 $A\subseteq P$ 和 1190 的延迟裁剪。交集在 $\operatorname{aff}A$ 中由至多 $d+1+J$ 道约束描述，至多 $2^{d+1+J}$ 个顶点。将每个顶点写成至多 $d+1$ 个模型顶点的凸组合。这样得到非空的代表集，大小至多
$$
                            D=(d+1)2^{d+1+J}.
$$
把该行权重均摊到代表集，合计后除以 $w$，对所得概率取开半空间的 $1/t$ 网。若 $w=0$，第二份样本不需取。

任一孩子的开正侧漏掉全部样本。若测试单形进入该孩子的模型开部，则上式的交集中有一点严格位于此正侧，因而至少一名代表也严格在内。故单个孩子的行权重至多 $Dw/t$。这里没有说不同孩子模型不交。实际输出包含在相应模型中，进入开输出必进入模型开部。

由 1191 的终端和中心上界，加权费用至多
$$
           C_{d,J}\frac vx\,t^{C_d}\sum_{j=0}^J(DT/t)^j .
$$
先令 $J$ 充分大再吸收对数，即得第三行的加权界。另两行的逐份界没有变化。

<a id="menu"></a>

## 3　在选择测试以前固定分布

按 1191 第 4 节枚举两份样本、固定外移序列和每项的删除次序，逐层从下向上取全部候选的共同极限。对固定闭测试单形的开命中，有一个属于该单形的点落在开输出内，因而在收敛子列上最终仍命中。任何有限份权重都有一个极限候选满足上面的加权界。所有测试行在固定有限表上给出的整数向量只有有限多种，逐种取代表后用有限极小极大定理，得到 (1)。$\square$

**推论。** 若 $A\subseteq P$ 可由 $m$ 只内含闭单形覆盖，则第三行右端乘 $m$ 即可。特别是有 $w$ 个顶点的简单截断体，在其自身维数中按旗标切开，只付 $C_dw$ 倍。这个因子只在根处付一次。若一开始把整个截断体视作一行，逐层按其顶点数构造代表，则可能在每层重复付费。

<a id="english"></a>

## English proof

Fix any finite distribution of test simplices contained in the root. At depth $j$ each test restricted to the current model is the original simplex clipped by just $j$ positive halfspaces. Its vertices admit representations using a total of at most $(d+1)2^{d+1+J}$ model vertices. Split each row weight uniformly among its representatives and take the second halfspace net of Note 1191 for this measure. Every child model receives at most the parent mass times $(d+1)2^{d+1+J}/t$. No factor involving the number of facets of the root occurs. Summing the fixed-depth estimates proves the weighted bound. Open hits persist using a single witness point, so the finite limiting menu and minimax argument of Note 1191 apply. Triangulating a simple test polytope at the root gives the last assertion with only one linear vertex factor.
