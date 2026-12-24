# 1156　在任意固定维数删除旧单形的分界面，实交线的旧格项降为 $F/b$

2026-12-24 UTC · [删面](1142_erasing_a_common_polygon_inside_two_unmatched_facets_preserves_convexity.md#main) · [三维粗格](1151_regrouping_any_coarse_tetrahedra_with_a_uniform_bound_on_the_size_of_each_component.md#main) · [边界面量](1155_one_rim_and_several_supports_in_arbitrary_dimension.md#main) · [区域定理](https://doi.org/10.1137/0222031) · [English proof](#english)

<a id="main"></a>

## 1　结论与单位

在 $d\ge3$ 维紧大单形 $W$ 内，固定一份 $F$ 只闭单形的划分，内部两两不交。固定与此划分相对一般的 $n$ 张闭 $(d-1)$ 维单形 $T_i$，全部在大框开部，$m$ 计有公共点的无序 $d$ 元组数。取 $q=u/n$，$u\ge1$，$2\le b\le1/q$。记
$$
 a_P=q\#\{i:T_i\cap P\ne\varnothing\},\qquad
 x_P=q\#\{E:E\cap P^\circ\ne\varnothing\},
$$
$E$ 遍历 1155 的全部原边界面。令 $X_1=\sum_P x_P$ 对旧格求和。对任意凸格 $Q$ 写
$$
 I_Q=q^{d-1}\#\left\{J:|J|=d-1,\
                         Q^\circ\cap\bigcap_{i\in J}T_i\ne\varnothing\right\}.
$$
这里所有标号都要求**实际到达同一点**。每个这样的 $J$ 有一条实际交段。

**定理 1。** 设所有旧格均有 $a_P\le2$。以概率 $bq$ 独立抽标号，全局共用一份样本。可以仅用旧支撑及入样标号的支撑产生凸划分 $\mathcal Q$，满足
$$
\begin{aligned}
 a_Q&\le 2D,\qquad f_Q\le D(d+1+H),\\
 \mathbb E|\mathcal Q|&\le C_d b^d F,\\
 \boxed{\displaystyle\mathbb E\sum_Q I_Q
    \le C_d\left(u^{d-1}+bmq^d+F/b+bX_1\right).}               \tag{1}
\end{aligned}
$$
其中 $f_Q$ 为面数（余维一），$H=\lceil b^2\rceil$，$D=\lceil b^{d+1}\rceil$。每只旧格开部遇到的合并体至多 $C_d(1+H)^d$ 只。

<a id="construction"></a>

## 2　可删面的方向无关

凡有样本边界面碰闭旧格，或碰闭旧格的样本数 $h_P>H$，就禁用该格并原样留下。相对一般位置下边界面碰闭格就进开部。禁用数期望至多 $bX_1+2bF/H$。其余可用格只用样本中实际进入的片切开。每张都是完整的平面截面。所有小格连同禁用格总数期望至多 $C_db^d F$，因每格的二项矩 $\mathbb E(1+h_P)^d\le C_d b^d$。

在可用格两岸的旧面上，若共享一点处的两只闭样本面片各自严格位于旧面的相对内部，就列为可删邻接。1154 中用到的 1142 证明在这里逐维成立，理由如下。

1. 从旧面公共开部内避开样本的给定点向任意方向看，较早退出必须遇到一张双方都使用的真实截面，故退出距离相同。两岸样本面片是同一只完整公共面。
2. 沿此面各余维一子面的样本半空间在两侧相同，在面所在超平面上恰切出该面。所以两只小格之间的任意线段都经此面，并集凸。
3. 同一小格的不同可删面闭包不交。合并后未处理的可删面及其附近的边界不变，局部支撑因凸性仍是全局支撑。若完整面在同一平面上延长，从其相对内点连向新增点，会在原面边界附近新增点。矛盾。因此其余待删面依旧完整且两两不交。若有圈，最后两只体会在两张不同的完整面接触，不可能。

对所得森林用单位点权，自叶向根，累计量超过 $D$ 就选中该点，截下其累计量并不上传。断开所有以选中点为端点的边，合并其余可删邻接。选中点数期望至多 $C_d b^d F/D$，每个分支至多 $D$ 只小格，见 1144 第 2 节。得到所述的面数和局部闭量上界。每旧格的小格数也控制开部所遇的不同合并体数。

<a id="zone"></a>

## 3　一个旧面上的区域估计

取旧格 $P$ 的一个面 $B$。只计 $P$ 可用时 $d-1$ 个均未入样的标号，其实交段横穿 $B$ 的相对内部，且穿过的闭样本面片接触 $\partial_{\rm rel}B$。记其数为 $J_B$。其中有某个定义标号的原边界面接触 $P$ 的，对所有这样的标号逐个收取，其总价乘 $q^{d-1}$ 至多 $x_Pa_P^{d-2}$。

其余定义标号均为整截面。取全部这样且实际切过 $B$ 的固定名单，在 $\operatorname{aff} B$ 内使用完整超平面。若 $P$ 可用，这给出与真实样本相同的面片。以下去掉可用条件。给定 $d-1$ 元组，先只看其他标号，若交点所在面片触框，强制把这 $d-1$ 位一同插入。沿交点至一处触框点的线段可知，交点成为一个触框室的顶点。定义平面上的相等符号可从相邻开室取闭包。一般位置保证旧框的某一张侧壁所在超平面穿过这个完整排列室的内部。确实若仅在该侧壁的支撑超平面上相切，它会支持一张排列面，与一般位置矛盾。

由 [Edelsbrunner、Seidel 和 Sharir 的区域定理](https://doi.org/10.1137/0222031)，在 $d-1$ 维中，$h$ 道完整超平面的排列与一张框壁相遇的室，其顶点总数为 $O_d((1+h)^{d-2})$。这里只需 $d$ 张框壁。定义组不同则交点不同，强制插入概率为 $(bq)^{d-1}$，其余标号的检验独立。因此
$$
 q^{d-1}\mathbb E J_B
   \le x_Pa_P^{d-2}
          +C_d b^{-(d-1)}\mathbb E(1+h_P)^{d-2}
   \le C_d(x_P+1/b).                                             \tag{2}
$$
无需对相邻旧面在公共支撑上的叠加复杂度作任何假设。

<a id="walk"></a>

## 4　按真实交段行走

交段若由至少一个样本标号定义，不能进入任何可用格的合并体开部。否则能在该交段上避开有限个旧面，样本支撑却切过所在小格。这里小格之间只删旧面，合并在每个避开旧面的点附近不改变内部边界。禁用旧格中的到访另付。

其余交段各有一次起步。在同一可用旧格内改换小格时，穿过样本支撑就是穿过真实单形。这样的额外到访总数期望至多 $d^2 bq m$，因为每个真实公共点元组至多支持 $d$ 条交段，至少一位入样的概率至多 $d bq$。交段经过禁用旧格或含选中点的旧格时，每只旧格按两次外边界及自身一次到访计，乘权至多 $3a_P^{d-1}$。其余旧面换格若未被合并，至少有一侧已由 (2) 计入。起点、换格点和样本横切的非普通重合由相对一般位置排除。几何上用的是一条实交线段，故不会随维数增加而产生更多次进出同一凸旧格的情形。以上各项相加即为 (1)。$\square$

<a id="english"></a>

## English proof

Forbid old simplices touched by a sampled rim or by more than $\lceil b^2\rceil$ sampled labels. All remaining sample sections are complete. The convex join proof works in every dimension by using the common halfspaces at the ridges of a shared facet. Prune the joining forest at $\lceil b^{d+1}\rceil$ vertices. The expected number of forbidden parents or parents charged for pruning is $O_d(bX_1+F/b)$.

On one old facet first pay for defining tuples with a partial label. For a remaining $(d-1)$-tuple, insert all its defining hyperplanes into the independent sample. A crossing left in a chamber touching the frame yields a vertex of a zone of a frame wall. The hyperplane zone theorem in dimension $d-1$ gives (2). Follow the actual intersection segments. They start at most once, cross new planes only at genuine common points of $d$ labels and enter or leave a charged parent at most twice. All other switches have been merged or are counted by a zone. This proves (1).
