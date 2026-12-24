# 1152　局部补抽分开估计四面体数与原边到访数

2026-12-24 UTC · [直线穿过的四面体数](1150_linear_size_tetrahedra_with_logarithmic_line_stabbing_inside_a_convex_polytope.md#main) · [合并后的凸格](1151_regrouping_any_coarse_tetrahedra_with_a_uniform_bound_on_the_size_of_each_component.md#main) · [开内部与取极限](151_handbook47_cuttings_and_exact_subdivisions.md) · [English proof](#english)

<a id="main"></a>

## 1　两种代价的尺度不同

在三维固定大框内，用 $n$ 张一般位置三角形，记具有公共点的无序三元组数为 $m$。取足够大的绝对数 $s$，
$$
       \ell=\log s,\quad q=u/n,\quad p=sq,\quad r=su,\quad M=mp^3,
       \qquad 1\le u,\qquad 1000p\ell\le1 .
$$
沿用 1151 的 $R_Q$（有身份的实际原边进入 $Q^\circ$ 的条数）与 $I_Q$（在 $Q^\circ$ 中实际相交的原片对数乘 $q^2$）。给定覆盖大框、内部不交的一族紧凸多胞体 $\mathcal Q$。对每只 $Q$，面数 $f_Q$ 与进入其开部的原标号数 $N_Q$ 满足
$$
                 f_Q\le\ell^{32},\qquad qN_Q\le\ell^{32}.
$$
$Q$ 可以依赖输入。记 $Y=q\sum_Q R_Q$。

**定理 1。** 可以随机细分为 $F'$ 只四面体，每只开部冲突数至多 $1/p$。对最终四面体记 $X'=p\sum_\Delta R_\Delta$。两条估计在同一分布下成立，$C$ 不随 $s$ 变化。
$$
\begin{aligned}
 \mathbb E F'&\le C\left(
 s\ell^{65}|\mathcal Q|+s^2\ell^2\sum_Q I_Q+\ell^3 M+
 s^3\ell^{67}Y\right),                                           \tag{1}\\
 \mathbb E X'&\le C\left(s\ell Y+\ell^2 r^2\right).              \tag{2}
\end{aligned}
$$
允许在不同 $Q$ 中使用不同的样本。第二式中 $Y$ 的系数只有 $O(s\log s)$，这是保留原边费用作归纳量的原因。

<a id="sample"></a>

## 2　只在自己的凸格内筛选样本

先将各只 $Q$ 的各面略向内移，并作一般的小扰动，得到严格含于 $Q^\circ$ 的内框 $Q_-$。可令它们趋于 $Q$，每只至多 $f_Q$ 个面，框的支撑面与测试输入的支撑面一起一般。以下先覆盖各自的内框。名单仍取进入 $Q^\circ$ 的 $N_Q$ 个标号。

在每份名单内，独立以 $\rho=1000p\ell$ 抽标号。用全部入样标号的**完整支撑平面**切内框，在每个排列室使用 1150 的四面体填充。保留同时满足下列两件事的样本。

1. 入样数不超过 $4000s\ell^{33}$。
2. 所得每只开四面体只遇到至多 $1/p$ 个原标号。

逐框保留概率至少 $1/2$。第一条失败概率至多 $1/4$，由 $\rho N_Q\le1000s\ell^{33}$。第二条用下述有限计数。四面体的四个顶点都是至多十二张面所确定的排列顶点，因填充不用新点。按其中所用的不同输入标号数 $0\le h\le12$ 分组，候选数至多
$$
              C(1+f_Q)^{12} N_Q^h.
$$
这里包括只用内框的情形，$N_Q^0=1$。任一候选若过重，在它出现时这 $h$ 位必须入样，而进入开四面体的原标号均不能入样。那些标号全在名单内。把可能重复的 $h$ 位先剔去，所得概率至多
$$
                 \rho^h\exp[-\rho(1/p-h)]
                      \le e^{12}\rho^h s^{-1000}.
$$
相乘求和是 $O(\ell^{384}(1+1000s\ell^{33})^{12}s^{-1000})$，小于 $1/4$。这个计数无须指定所用填充在删样后是否保持。

因此每框可直接取条件分布。对该框的非负费用至多把无条件期望乘二，任意固定标号被选的概率至多 $2\rho$。这里没有对全部框的同时成功概率取倒数。

<a id="vertices"></a>

## 3　按排列顶点使用的输入面数计价

每个排列室的四面体数至多是其顶点数的常数倍。在一般位置中每个顶点至多属于八个室。一个输入标号若进入 $Q^\circ$ 而其原边都避开 $Q^\circ$，就占满支撑平面在 $Q^\circ$ 中的整个截面。这是连通性。称其余进入的标号为部分标号，至多有 $R_Q$ 个。

* 不用输入面，顶点数为 $O(f_Q)$。用一张时在它的平面截面上数内框的顶点，至多 $O(f_Q)$ 每张。合计期望为 $O(s\ell^{65})$ 每框。
* 用两张时，交线在凸内框上至多有两个端点。都非部分标号时，须对应 $Q^\circ$ 中的实交对。否则候选对数至多 $R_Q N_Q$。
* 用三张时，每个三元组至多给一点。都非部分标号时是真实的三重交，且该点在开 $Q$ 中，故在所有框合起来至多 $m$ 个候选。否则该框候选数至多 $R_Q N_Q^2$。

将后两项分别乘 $O(\rho^2)$、$O(\rho^3)$。其中
$$
       \rho^2 R_Q N_Q+\rho^3 R_Q N_Q^2
                     \le C s^3\ell^{67}qR_Q.
$$
对所有框求和得到 (1)。这一步允许部分标号的平面在三角形以外产生许多交点。

<a id="edges"></a>

## 4　每条物理边与另一个支撑平面至多结算一次

在任何 $Q_-$ 中，一条实际边的开段至多给一次起步。若自身支撑面也被抽到，该边不碰开排列室。否则沿边每增加一只开排列室，必穿过另一标号的入样支撑面。对一条有身份的实际边和另一固定标号的平面，该交点在全空间至多一个。若在某只开内框中，所属的框在本轮抽样前就唯一确定。即便各框样本独立，这一对产生新增到访的概率仍至多 $2\rho$。故开排列室的原边到访总数期望至多
$$
                     Y/q+6n^2\rho .
$$
每室至多有 $\ell^{32}+4000s\ell^{33}$ 个面。由 1150，每一段至多穿过 $C\ell$ 只开四面体。再乘 $p$ 得 (2)。此处用到的是直线实际进入多少只开四面体。

<a id="limit"></a>

## 5　内框回到原框

固定输入和 $\mathcal Q$。令各内框趋于原框。对每框、每个样本，可能使用的顶点只取自有限个三面选择，四面体的组合表只有有限种。沿共同子列固定通过筛选的样本表及其填充表，取有界顶点的收敛子列。条件分布在该子列上不变。每个极限填充删去低维单元后仍覆盖相应的 $Q$，因为内框最终含有其每个内点。保持内部不交。开部命中在极限只能减少，实际边与原三角形均如此，见 151 第 3 节。对有限分布逐项取极限，(1)、(2) 及逐只配额全部保持。$\square$

<a id="english"></a>

## English proof

In each polytope use a generic inner frame tending to the given polytope. Sample the labels meeting the original open polytope at rate $1000p\log s$, extend the selected labels to planes and fill each chamber by Note 1150. Condition separately in each frame on the two tests in Section 2. Markov's inequality and the count of candidate tetrahedra on at most twelve defining planes give probability at least one half. In particular a selected tuple costs at most twice its unconditioned probability.

Charge arrangement vertices according to their number of input planes. For two or three complete sections only actual intersecting pairs or triples contribute. The triples have unique locations in disjoint open frames. All other pairs and triples use at least one label with a physical edge entering the original open polytope. This gives (1). Each extra visit by a physical edge to an open chamber requires crossing a selected plane of a different label. The point fixes its frame before the local samples are drawn. Thus the expected number of starts and crossings is at most $Y/q+6n^2\rho$. Each visit costs at most $C\log s$ tetrahedra, proving (2). Take limits along fixed finite lists of successful samples and fillings. Open incidences cannot increase.
