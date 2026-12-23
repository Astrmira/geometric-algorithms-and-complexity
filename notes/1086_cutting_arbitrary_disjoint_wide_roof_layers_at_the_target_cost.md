# 1086　事后任取小格不交的宽矩形，整个上层达到三维目标费用

2026-12-23 UTC · [局部切割](1034_all_short_slice_terms_above_a_quadratic_budget_are_summable.md#main) · [实际交段](1075_sampling_the_unmarked_pairs_without_moving_any_wall.md#main) · [点表](1082_one_sparse_set_of_cells_tests_all_complete_rectangles_at_once.md#marks) · [逐墙平均](1084_averaging_the_rim_cost_over_every_internal_wall_of_a_wide_rectangle.md#main) · [普通端价](1085_pricing_each_unselected_ordinary_switch_in_its_own_raw_side.md#average) · [English proof](#english)

<a id="main"></a>

## 1　对整批宽层只作一次预算

用 1066 的原曲面。任取一族完整矩形，每只 $K$ 至少有两行、$w_K\ge W\ge2$ 列。同一端的原小格两两不重复。选择可看完全部原资料。设
$$
  p=r/n,\quad N=r^2+mp^3,\quad
  A=1+\alpha(\lceil r\rceil+2),\quad X_0=r^2 A .
$$
**定理 1。** 全部闭层 $Y_K=[V_K,U]$ 的正体积部分可以用开部不交的四面体切完，开部避开标记集 $L$ 且各遇到至多 $1/p$ 张输入。总数的期望上界为
$$
  \boxed{\displaystyle
      C\left(N+X_0\frac{(1+\log W)^2}{W}\right).}                  \tag{1}
$$
特别地，允许把所有至少 $A[1+\log(2+A)]^2$ 列的这些层一起按 $O(N)$ 支付。没有要求两条外蓝端预先入选，也没有要求观察集 $H$ 额外避开这些矩形。

这不是原长列之间的全部体积。只切到 $V_K$，在它与原列图之间仍会有体积。若从许多不同尺度分别取重叠小格，不能对它们直接套 (1)。

<a id="account"></a>

## 2　一次性费用

把每只 $K$ 沿 $V_K$ 的投影对角线分为至多两个凸父体，不沿内部红墙分。因 $U$ 凹，两个父体均凸，面数为 $O(h_K)$，其中 $h_K$ 为行数。闭层避开全部 $L$ 原边，开部无真面。不同 $K$ 的开部不交，用 629 的原投影间隙和高度包含。记

* $a_K$ 为进入 $Y_K$ 开部的非真标签的权和；
* $I_K$ 为在此开部实际相交的非真标号对权积和；
* $x_K,f_K$ 用 1084 的定义；
* $C_K$ 计非真标签在 $K$ 的各条蓝折线上实际相交的权之和，含两条外蓝端。$J_K$ 计两非真标签在真实上界上实际相交的权积和。

有
$$
 \mathbb E\sum_K(C_K+J_K)=O(N).                                 \tag{2}
$$
每个事件都是一个实际三重交，另外一或两个真标签的 $\mu$ 权至少一。按 1082 的实际高度和扇区计，闭入射只有常数次。用 631 的全局真实三重交权。以下再取局部量 $g_{K,\rho}$。在 $K$ 使用的行 $\rho$ 上，仅计非真截线与这个子行相交却未从红侧到红侧横贯的标号，记其权为 $g_{K,\rho}$。截线可以只接触边界。令 $g_K=\sum_{\rho\subset K}g_{K,\rho}$，下标表示所用的子行。

固定一条原极大行和一个非真标签。实际截线是一个区间，它在一列子行中凡经过而未横贯，必有一个区间端点在该子行；只在角上相遇也按端点或单侧极限读。确实沿原行各红分隔直通且顺序不变，遇一条横截线时只能向相邻小格走。蓝侧为原行自身的边。各 $K$ 用的子行内部不交，故原标号在该行只给有界个 $g_{K,\rho}$。由 1058 及 Cauchy 不等式，
$$
       \mathbb E\sum_K g_K^2/h_K
           \le \mathbb E\sum_{K,\rho}g_{K,\rho}^2
           \le C\mathbb E\sum_\rho z_\rho^2=O(N).                 \tag{3}
$$
这里不要求整张原行只落入一只 $K$。

对一个进入层而无原边入层的标签，1082 第 3 节朝角走的证明仍成立，只须这一张标签没有原端。因此
$$
                 a_K\le x_K+f_K+g_K.                            \tag{4}
$$
对两凸父体在 1034 中所用的截面顶点数 $s$，合计有
$$
                      s=O(a_K+C_K).                             \tag{5}
$$
实际三角片的三条边、三张投影侧及一张仿射底各只给常数条截面边。沿上图改变支撑处给出一处实际蓝折线相交。沿同一真支撑的截线只有一段，其余端由前述常数条边限制。这也可用凸截面多边形沿周界的支撑变化计。按 631 先将父体向内部同心收缩，再取一般位置微扰。收缩保留逐片组合，内框真折棱上的接点只能收敛到原闭折棱上的实际接点。对同一原折棱和标号至多常数次，非真支撑不含真折棱。取足够小的分离扰动后有效，有标记的副本按 631 权重合计。

<a id="pair"></a>

## 3　成对接触的两个端点

扣去至少一方有原边入 $Y_K$ 的标号对，费用至多 $x_K a_K$。每个余对在开层中的实际交段取一只非退化开分支。遇 $U$ 时由 $J_K$ 支付，遇 $V_K$ 时由 $\omega(V_K)^2$ 支付。在蓝端两图相同，不能成为另一个出口。其余只能连接两条不同红侧，开段投影在凸投影内，直线不能从同一红侧进出。令这种贯穿对的总权为 $T_K$。得到
$$
              I_K\le x_K a_K+J_K+\omega(V_K)^2+T_K .            \tag{6}
$$
每条贯穿段穿过 $w_K-1$ 道内部红分隔，且是 1075 的实际普通横穿。每个观察边、实际定义对及本端入射只有常数次。无须考察这条交段在矩形外的延伸。用 1075 的独立观察和 1074 第 2 节取到没有近点的深度，有
$$
                  \mathbb E\sum_K T_K=O(X_0/W).                 \tag{7}
$$

<a id="sum"></a>

## 4　求和

对全部父体**一并**应用 1034，原边切片包含的短截段也由该定理支付。两只父体的 $a,x,I$ 各自至多为整个层的相应值。全局费用及 (2)、(3) 的期望为 $O(N)$。由 (4) 和
$$
 (1+x_K)g_K\le
      \tfrac12 h_K(1+x_K)^2+\tfrac12 g_K^2/h_K,
$$
余费至多为常数倍的
$$
        \sum_K\big[(h_K+f_K)(1+x_K)^2+\omega(V_K)^2+T_K\big].
$$
按 $2^j W\le w_K<2^{j+1} W$ 用 1084、1085。求和只在最后一式上作，全局费用一次即可。由 (7) 和
$\sum_{j\ge0}2^{-j}(1+\log W+j)^2=O((1+\log W)^2)$ 得 (1)。$\square$

<a id="english"></a>

## English proof

Choose adaptively any collection of complete rectangles disjoint in original units on each end, each with at least two rows and width at least $W$. Split the layer of each over the diagonal of its four-corner graph. These are at most two convex parents with $O(h_K)$ faces, avoiding all marked rims.

An entering label without a rim in the layer reaches the true roof by the corner argument of Note 1082. Count spanning row chords by $f_K$. Every nonspanning contact in a subrow uses an endpoint of the actual intersection with the entire original row. The disjoint subrows charge each endpoint boundedly, so the weighted squares divided by height satisfy (3). A vertex of an input section except for constantly many domain, bottom or input sides changes true roof support. This requires an actual hit on a blue crease. Such hits and pair meetings on the true roof cost only the global weighted triples. Shrinking and then perturbing the parents preserves this bound using closed original creases.

For actual pairs charge participating rims, roof meetings and lower graph meetings as in (6). Each remaining pair crosses every internal red separator and is counted at bounded multiplicity in the observation estimate of Note 1075. Apply Note 1034 once to all parents. The only remaining expressions are the height and spanning-chord terms with squared rim factor, lower graph squares and through pairs. Sum Notes 1084 and 1085 geometrically over the width classes and use (7) to obtain (1). This pays complete upper layers down to their individual four-corner graphs, without paying the space from those graphs down to the final original columns.
