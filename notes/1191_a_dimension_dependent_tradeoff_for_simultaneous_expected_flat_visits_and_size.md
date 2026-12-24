# 1191　高维填充总数、最坏直线和逐截面期望的一组同时界

2026-12-24 UTC · [平面权重](1187_a_weighted_core_for_plane_sections_and_a_finite_distribution_of_fillings_in_dimension_five.md#weights) · [逐截面期望](1188_pointwise_expected_section_visits_suffice_in_the_weighted_cutting_induction.md#main) · [只留一张正侧](1190_retaining_only_one_positive_cut_per_ancestor_in_the_model_polytope.md#one) · [English proof](#english)

<a id="main"></a>

## 1　一个可调参数

给有 $v$ 个顶点的满维有界简单 $d$ 维多胞体 $P$，$d\ge4$，$a=\lfloor d/2\rfloor$。指定 $g$ 张旧面。所需截面指进入开部、在 $P$ 内避开所有其他面的仿射平面。

**定理 1。** 固定 $\eta>0$，对任意 $1\le x\le v$，存在一个单形划分的有限分布，满足
$$
\begin{aligned}
        \text{逐份单形总数}&\le C v x^{a-1+\eta},\\
        \text{逐份任一直线开穿越数}&\le C v x^{-1+\eta},\\
        \text{每张所需截面的开穿越数期望}
                          &\le C(2+g)^C v x^{a-2+\eta}.
\end{aligned}                                                       \tag{1}
$$
第三行可以同时包括 $1\le k\le d-2$ 所有维数。常数只依赖 $d,\eta$。分布的支撑大小由 $d,\eta,v$ 一致控制。整个构造允许新顶点和不共形接缝。

<a id="tree"></a>

## 2　固定深度树

小 $x$ 直接按旗标处理。取一个充分大的常整数 $J$，随后取 $t=x^{1/J}$，只考虑充分大的 $x$。做至多 $J$ 层 1190 的正侧递归。每次顶点样本按 1190 选取，允许额外再取一份同规模顶点样本。分支数至多
$$
           T=C_d(t\log(2+t))^a.
$$
按需要增大常数取整。深度 $j$ 的每个模型至多有 $(d+1)^j v/t^j$ 个顶点。到 $J$ 层时顶点数至多 $C_{d,J}v/x$。若尚未到 $J$ 层而模型顶点数少于 $t$，把整个模型当作中心输出。每个实际输出块都要同时满足沿路径累计至多 $JT$ 道额外限制。

末层每个终端用 1190 式 (3)，至多花 $C_{d,J}(v/x)t^{C_d}$。每个较早的中心由样本凸包或至多 $t$ 个顶点给出，连同附加约束可直接按旗标分为 $C_{d,J}t^{C_d}$ 只单形。这两处的 $C_d$ 作为指数与 $J$ 无关，因为只把 $J$ 乘在约束条数上。又 $v/x\ge1$，因此全树规模至多
$$
          C_{d,J} T^J (v/x)t^{C_d}.
$$
同一直线在每个结点至多进入 $C_d\log(2+T)$ 个实际孩子。因而将上式的 $T^J$ 换成 $(1+C_d\log(2+T))^J$ 即控制直线。先令 $C_d/J<\eta/3$，再吸收所有固定对数次幂，得到 (1) 的前两行。

<a id="mass"></a>

## 3　把权重从一层传到下一层

在任意有限份所需截面上给总量一的权重。每个结点只取进入**当前模型**开部的截面及其原权重，记这些权重之和为 $w$。若 $w>0$，把它们归一化。截面在当前模型中的限制只用至多 $g+J$ 张面，因为模型沿着路径只加了正侧，且仍在根体内。各截面至多有 $(2+g+J)^d$ 个顶点。用 1187 第 2 节的方法把权重分到模型顶点上，每张截面至多需要 $(d+1)(2+g+J)^d$ 个代表点。取前节允许的第二份顶点样本，击中这份概率测度超过 $1/t$ 的一切开半空间。若 $w=0$ 无须第二份。

进入任一孩子模型开部的截面必须在当前模型中遇到一道漏掉第二份样本的开正侧。因而其总量至多
$$
                       w\, C_{d,J}(2+g)^d/t.                     \tag{2}
$$
即使同一平面进入若干个孩子，这对单个孩子始终成立。不必把孩子模型错当成不交。

在深度 $j$，每个结点的中心费用至多 $C_{d,J}(v/x)t^{C_d}$，再乘该点的权重上界。最后一层终端用同一费用。故所有截面加权平均的总穿越数至多
$$
       C_{d,J}(2+g)^{dJ}\,\frac vx\, t^{C_d}
                   \sum_{j=0}^J (T/t)^j
                   \le C(2+g)^C v x^{a-2+\eta}.                 \tag{3}
$$
指数余量仍可按第 2 节的规则取得。

<a id="finite"></a>

## 4　有限选择与极限的顺序

给定模型和祖先约束时，两份样本都只从模型顶点中取，故可列出所有允许的样本对，第一份须满足顶点均匀测度的要求。对每个样本对固定趋于零的严格外移序列，对每项固定一份合格的删除次序。次序只看几何数据。每个阶段的孩子可取方案数由深度和顶点数一致控制。

从下往上作归纳。在每一个固定的外移项上，列出全部孩子候选组合、固定对中心的填充。取子列，使候选数、各候选中的单形数固定，全部顶点同时收敛。保留所有满维极限输出，得到有限表。若当前真实占用区域没有内部，不需输出该部分。若中心与占用区域的交低维，则极限时只补足其他满维部分的闭包。见 1190 第 2 节。

这份表在选截面权重以前固定。现在任给有限组权重，在每个外移项上按第 3 节选样本及后续合格候选，沿已取的子列必有一个候选编号出现无穷多次。开命中保持，故该编号的极限满足加权界。对给定的权重重复取子列只为指出表中某一列，未改动表。最后对有限表的各个穿越向量取代表行，用 1187 第 4 节的有限极小极大，即得单一分布。$\square$

<a id="scope"></a>

## 5　六维开始的代价

当 $a=3$，忽略任意小的指数损失，(1) 三行的量级分别为 $v x^2,v/x,v x$。取 $x$ 略大于 $v/s$ 可以把直线压到 $s$ 以下。要求同一份分布的二维截面期望严格低于 $s^2$，就需另看 $v x$。在 $v$ 接近 $s^2$ 时，直接代入会过大。

<a id="english"></a>

## English proof

Choose a large constant depth $J$ and set $t=x^{1/J}$. At each node apply Note 1190 with a vertex net and an optional second vertex net. There are $T=O_d((t\log(2+t))^a)$ children, but any line enters only $O_d(\log(2+T))$ actual children. The model vertex count falls by a factor $t/(d+1)$. The cost per terminal model or earlier core, including deferred inequalities, is at most $C_{d,J}(v/x)t^{C_d}$. This gives the first two bounds in (1).

For any finite distribution of eligible flats use their original weights at nodes whose models they enter. The section in a model has at most $g+J$ defining facets. Spread mass over representatives among the model vertices and use the second net for this measure. Each child model receives at most the fraction in (2). Summing over the tree gives (3). Enumerate finite choices before prescribing the weights, taking simultaneous limiting lists at each node. For each set of weights one limiting column works by infinite repetition and persistence of open hits. Finite minimax gives the third bound in (1) together with the two deterministic bounds.
