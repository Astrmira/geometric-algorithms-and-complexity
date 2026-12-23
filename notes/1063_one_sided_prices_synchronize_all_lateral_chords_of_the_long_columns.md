# 1063　长列的两岸可以完全同步，不必恢复带格的远端整列

2026-12-23 UTC · [长列和标点](1057_synchronizing_the_original_sides_by_spatial_marks.md#match) · [只恢复一岸](1060_one_bank_pays_the_four_point_core_at_every_recovered_mark.md#tree) · [任取名字](1061_arbitrary_pairs_of_marked_fibres_and_the_projection_of_entering_rims.md#main) · [列图](1058_both_end_states_and_all_middle_bodies_without_transverse_walls.md#main) · [English proof](#english)

<a id="main"></a>

## 1　对岸新添一个折点时，究竟需要哪一段高度

取 1057 的长列曲面，按一个端向上计，下端翻转。$D$ 为一条长列的投影四边形，$U$ 为真高度，$b_D$ 为四端点上凸壳的高度。$D$ 沿两条蓝端取等，红侧 $A=[a,b]$ 上的 $b_D$ 为 $U$ 的端点弦。取 $\mu_i=p+{\bf1}_{i\in L}$，$N=r^2+mp^3$，$\omega$ 计非真标签的闭接触权。

在每条红侧上把**对岸的所有列端**也画进来，单格列照算。依次为
$$
       a=x_0,x_1,\ldots,x_s=b .
$$
两侧的共同细分上，取 $U(x_j)$ 的分段线性插值。记为 $h$。对开边内的每个新点记
$$
      W_j=[b_D(x_j),U(x_j)]_{x_j},\qquad
      W_0=\{(a,U(a))\},\quad W_s=\{(b,U(b))\}.
$$
$W_j$ 是空间竖段。定义 $H_j=\operatorname{conv}(W_j\cup W_{j+1})$，$0\le j<s$，即本侧要补的平面梯形，允许三角形和退化情形。每条红侧独立用这套下标。

**定理 1。** 长列红侧的共同细分有 $O(N)$ 条期望边数，$b_D\le h\le U$。在两只长列的公共边上 $h$ 一致，在长列曲面的外露红边上 $h=U$。对某个绝对 $c>0$，
$$
       \boxed{\displaystyle
       \mathbb E\sum_{D,A}
             \left(\sum_{j=0}^s e^{c\omega(W_j)}
                   +\sum_{j=0}^{s-1} e^{c\omega(H_j)}\right)=O(N).}       \tag{1}
$$
同一条红侧上对岸端点的个数没有上限。没有要求一只带格里从一岸选出的横线，在另一岸也能按原坐标恢复整列。

<a id="column"></a>

## 2　先用对岸的四个尖端

由 1057，一条长列的整条闭红侧都没有空间标点。它的对岸在紧贴 $U$ 处从头到尾属于同一只 $Q'$，所有单位配对，且在对面同一排中。确实，若投影侧改变就有投影角，若真实轮廓终止就有原边事件或整段仿射，若变到特殊片就有特殊角。这些在长列的闭侧上均不可能。于是新增点都来自 $Q'$ 的入选横线。每个这样的端点只供相邻一岸的一个开区间，故有期望一次量。共同细分给同一条弦；外露处对岸单格在这一小段上没有内部换面，故弦就是真高度。其余不等式由 $U$ 凹及两头取等。

若 $Q'$ 是非条格，1061 给该点在 $Q'$ 中的整列价格。这里要注意 $W_j$ 的下端未必在对岸格里。取 $Q'$ 这张正侧两端的**上**端点连线 $\ell$。它在 $Q'$ 中，且 $\ell(a)\le U(a)$、$\ell(b)\le U(b)$，以同一投影线上的仿射坐标读高度。因此 $\ell\le b_D$ 于 $A$，$W_j$ 确实在该列中。

若 $Q'$ 是带格，令 $\ell$ 为本岸两尖端的空间连线。同样有 $\ell\le b_D$。令 $f$ 为送来 $x_j$ 的真横线，$v$ 为在 $Q'$ 中发起这次选择的任一合格端，可以在远岸。以 $K_{Q'}$ 记四尖端凸包，$J_v$ 为已定价的整列。于是
$$
        W_j\subseteq
           \operatorname{conv}(K_{Q'}\cup J_v\cup f).
$$
右边的闭接触权由这一份名字支付。具体地，原边进入者以及碰 $K_{Q'}$ 者用 1060 逐项重复的核心价格，其余有完整平面截面。$J_v$ 同时接到 $K_{Q'}$ 和 $f$，由 1061 第 4 节的连通性论证即可。真支撑的强制相遇只另加常数。这里使用了**上端弦在对面尖端弦以上**，绝不能换成整列都能由远岸定价。按记录次数和 1061 的指数矩得到 (1) 中第一项。

<a id="trapezoid"></a>

## 3　沿一条墙切开以后不重复收整条底弦

一条红侧上令 $J_A$ 计接触整条 $b_D|_A$ 的非真标签，$B_D$ 计有原边进入本格 $Q^\circ$ 且该部分的投影支撑遇 $D$ 的标签。非条格在此处只取完整有效竖切的部分，即每条实际进入的原边用其直线所在竖切计。带格可把所有进入者都算入。由 1061，用两条列端横线及所需真角，得到
$$
   \mathbb E\sum_D
     \exp\!\left(c_0\left[p\#B_D+\sum_{A\subset D}\mu(J_A)\right]\right)
                  =O(N).                                           \tag{2}
$$
这里仅和两条红侧。非条格若进入原边的支撑线遇到 $D$，其竖切在四角之间改号或过一角，用 1054 的前三位，毋须接触点本身还在开格中。带格用 1060 的逐名核心。每道入选线只供左右两列，排端的角亦有界重。

取 $T_i$ 遇 $H_j$ 而未遇两根 $W$。在本侧竖平面中截得一个直段或点。若在这个梯形中有截段端点，则原边在这里到达。因 1057 的闭层避开 $L$ 原边，只能是未标标签。在本格正侧相对内部横穿即进入开格。与轮廓棱或真正侧角的额外相交由一般位置排除。它属于 $B_D$，且每条实际原边和本竖平面只有一次这样的相遇。若没有端点，则截段是完整弦，避开两道竖侧，只能遇底边，因另一侧是单条直线。沿整条 $b_D|_A$ 至多一次；若共线而只截得一段，就已遇竖侧或有端点。底边退化的梯形按同一规则。故去掉相邻 $W$ 名单后，所有剩余权的**和**至多
$$
                     C\big(p\# B_D+\mu(J_A)\big).
$$
对各段剩余量 $v_j$，用 $\sum_j(e^{t v_j}-1)\le e^{t\sum_j v_j}-1$。再把两端价格并入，减小指数并用凸性，得 (1)。$\square$

<a id="english"></a>

## English proof

Use a long column $D$ and one complete red side $A$. Immediately below the common true height the opposite cell and run are fixed by the absence of marks on the closed side. Insert all opposite column endpoints, including endpoints of singletons. The resulting chords coincide on both sides. They agree with the true contour on the exposed units. Each inserted height has one source on the other side.

Draw the chord between the two upper tips of that entire opposite side. It is no higher than the old chord on $A$, by comparison at both ends. Hence the required lift $W_j$ lies in the opposite cell. For a nonband its vertex fibre is priced. For a band the lift is in the hull of the four tips, the source fibre and its true crossbar. The source fibre joins the core to the crossbar. Use the repeated core estimate of Note 1060. Recovery of the complete far fibre is unnecessary.

In the plane of the wall a trace entering a trapezoid but missing its two vertical sides either has a rim endpoint there or meets the bottom chord. Each rim contributes at most once, with the weight of an unmarked label. It crosses into the open cell by general position. The bottom chord is straight throughout the entire side. The corner prices of Note 1061 pay for this chord and for the projected lines of entering rims meeting the column. Thus the sum of all residual weights on this side has an exponential estimate per column. Superadditivity after subtracting one and bounded repetition of the lifts give (1).
