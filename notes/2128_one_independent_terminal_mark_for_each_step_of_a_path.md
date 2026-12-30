# 2128　走多少步，末端就能同时多保留多少个独立标记

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md) · [2125](2125_one_private_entry_against_any_fixed_number_on_a_three_step_path.md) · [2127](2127_selecting_records_against_arbitrary_shared_real_parameters.md) · [有限核验](../experiments/handbook_20261223/terminal_parameters_and_three_private_entries.py)

<a id="main"></a>

假设平面一般凸集弱网上极限主幂为 $3/2$。取 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 早图，短预算见 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1)，固定根后的检验见 [2127](2127_selecting_records_against_arbitrary_shared_real_parameters.md#s2)。

**定理。** 取固定长度 $l\ge1$ 的路，按 $m^{3+l}$ 为计数尺度。允许重复标号。末端各自固定 $a$ 个有界数，$0\le a\le l$，要求在可用末端上，末端两坐标和这 $a$ 项共同避开短方程。固定根后，允许逐根给任意固定维私数。则沿路的
$$
 \boxed{\quad l\text{ 个非根位置的第一坐标，末端的全部 }a\text{ 项标记}\quad}
$$
共同避开短方程。每个点位报横坐标，行位报斜率。可任意取满幂子族，检验式仍可逐路重选。

<a id="s1"></a>

## 1　更一般的一步

每个点 $p$ 至多有 $m^{b+o(1)}$ 份记录，$b\ge0$ 固定，合计 $m^{3+b+o(1)}$ 份。每份给出有界向量 $(z,u)$，其中 $u$ 是标量。假定

* 固定点后 $z$ 避开短方程；
* 不固定点时，$(P,z,u)$ 一起避开短方程，$P$ 为点的两坐标。

从相邻行 $i$ 走到这个点，再带上一份记录。[2127](2127_selecting_records_against_arbitrary_shared_real_parameters.md#s3) 恰好说明，固定 $i$ 后，$(x_p,z,u)$ 仍避开短方程。第一条假设并没有要求 $u$ 在固定点后独立。若没有 $u$ 则只用该篇第 2 节。两侧可交换。

<a id="s2"></a>

## 2　路的归纳

只看有满幂记录的情形。$a=0$ 用 [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md)。$a\ge1$ 时将路写成 $i,p,\ldots,v$，$p$ 后还有 $l-1$ 条边。必要时对偶，使 $p$ 是点。将后面 $l-1$ 个第一坐标和末端前 $a-1$ 项合成 $z$，末端最后一项为 $u$。若 $l=1$ 就令 $z$ 为空，末端为 $p$。否则由归纳，$z$ 满足第 1 节的第一个条件，因 $a-1\le l-1$。只取实际使用的尾路也成立，投影后每条最多补 $m^{1+o(1)}$ 个 $i$。

核对第二个条件。反向从 $v$ 起步，先留 $v$ 的两坐标和全部 $a$ 项。由 [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md) 的逐根参数检验，添反向的 $l-1$ 个新位置第一坐标，仍一起避开短方程。具体地，按新坐标展开，若系数全小用末端假设，乘回至多 $m^{l-1+o(1)}$。否则给根全部旧数据作参数即可。沿一面旗把根从一端移到另一端，用
$$
              (x,y,s)\longleftrightarrow(x,s,b),\qquad b=y-sx
$$
作可逆多项式换元。真实偏差 $O(\tau)$，系数范数双向代价至多 $\exp(D^{O(1)})$，固定多次可吸收。移至 $p$ 后所得恰是 $(P,z,u)$。故第 1 节适用，定理得证。$\square$

<a id="s3"></a>

## 3　树上可以怎样分配多项标记

从任意根起，每次在已有位置接上一条固定正长度的路，非起始位置全新。在每次接入的新路末端给至多路长个标记，和这个末端的两坐标独立。各标记都要求有界且只依赖末端标号和所在位置。根可给任意固定维的同类标记。

则按全部树记录计，根两坐标、全部树坐标及全部标记一起避开短方程。证明逐条接入。对新路的整批数据作展开，若非所有系数都小，固定接入标号及最有利的旧树数据，按本篇定理排除，再乘回该根下旧树记录数的上界。若旧树有 $k$ 条边，此上界为 $m^{k+o(1)}$，故每步仍有固定幂节省。根也可不读，改作私数固定，此时按固定根后的检验逐步做同一证明。

例如任意长度三的枝条末端均可放三个独立标记，树上这些枝条的起点可以重复。不能用这个论证在相邻两个位置各给一套任意长的标记。
