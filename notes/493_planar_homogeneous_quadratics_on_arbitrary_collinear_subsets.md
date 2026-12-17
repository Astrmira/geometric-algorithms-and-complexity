# 493　齐次二次映射后，平面任意共线子集的凸包横截

2026-12-18 · [English proof](#english) · [倒数与调和平均](492_monotone_chord_formulas_and_two_reciprocal_coordinates.md#squares) · [弦高的乘积估计](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#main)

<a id="main"></a>

## 1　齐次情形不需要小变形

设 $P$ 是任意 $n$ 个平面标号，$F$ 的两个坐标均为实齐次二次型。取所有在原平面共线的 $k$ 元子集的像凸包，令 $R=n/k,\ L=\log(2R)$。

**定理 1。** 横截数至多 $O(RL^4)$，常数绝对。原平面和像平面上分别允许仿射换坐标。特别地，有一个共同中心 $p_0$ 使 $dF_{p_0}=0$ 的一般二次映射也适用。

**证明。** 两个二次型相关时像共线。否则在实对称二阶矩阵的三维空间中，取它们所张平面在迹内积下的非零法向量 $H$，只差常数倍。若自变量作 $p=Tq$ 的可逆变换，型矩阵为 $T^\top M T$，法向量变为 $T^{-1}HT^{-\top}$。按实对称型的合同分类，可将 $H$ 化为下表左列。右列是相应正交平面的一组基，由可逆输出变换获得。

| 法向量 | 映射 |
|---|---|
| $\operatorname{diag}(0,1)$ | $(x^2,xy)$ |
| 非对角元为一、对角元为零 | $(x^2,y^2)$ |
| 单位阵 | $(x^2-y^2,2xy)$ |

第二种已由 492 给出。以下两种可得 $O(RL^3)$。

<a id="rankone"></a>

## 2　秩一法向量

对 $(x^2,xy)$，把 $x=0$ 和正负侧分开，至少一侧有 $k/3$ 项。零侧像为一点。另两侧在像平面作 $(X,Y)\mapsto(1/X,Y/X)$，成为
$$
                              (1/x^2,y/x).
$$
对输入线 $y=ax+b$，记 $t=1/x$，则结果为 $(t^2,a+bt)$。若 $b=0$，或输入线竖直，像共线。否则横向弦高恰为 $(t_u-t_i)(t_j-t_u)$，取 $e=(1,0)$，两键均取 $t$，可用 489。射影变换的分母在所用部分恒正。

<a id="complex"></a>

## 3　定号法向量

把 $(x^2-y^2,2xy)$ 看成复数平方。输入旋转在输出上给出两倍角旋转。用常数个固定扇区分割非零输入，使在各自旋转坐标下 $x>0,\ |t|=|y/x|\le1/3$。原点单列。只需处理含有固定正比例指定项的一片。再在像平面作 $(X,Y)\mapsto(Y/X,1/X)$，分母恒正。

不经过原点的输入线可写成 $ay+bx=1$。此时
$$
       u=\frac{2t}{1-t^2},\qquad v=\frac{(at+b)^2}{1-t^2}
        =ab u+\frac{b^2-a^2}{2}
                  +\frac{a^2+b^2}{2}\sqrt{1+u^2}.                \tag{1}
$$
过原点的线像共线。在 $|t|\le1/3$ 上，$du/dt$ 有绝对正上下界。又 $\sqrt{1+u^2}$ 的二阶导数 $(1+u^2)^{-3/2}$ 在该范围内也有绝对正上下界。故由弦内插余项，(1) 在三个参数 $t_i<t_p<t_j$ 处的竖直弦高介于
$$
                   (a^2+b^2)(t_p-t_i)(t_j-t_p)
$$
的两个绝对正常数倍之间。该余项也可用上下二次函数夹逼得到。

为估计 $a^2+b^2$，只需两份预定键
$$
                   G_\sigma(x,y)=\frac1{x+\sigma y},
                       \qquad \sigma\in\{-1,1\}.
$$
它们在本行分别等于 $(at+b)/(1+\sigma t)$，导数为 $(a-\sigma b)/(1+\sigma t)^2$。选 $|a-\sigma b|\ge\sqrt{a^2+b^2}$ 的符号，绝对导数在全段均与 $\sqrt{a^2+b^2}$ 可比。故对两种符号分别用一次 489 的单键情形，合并网即可。各图中只保留落在对应凸包的刺点，反变换回去即完成证明。$\square$

这里没有处理带任意一次项、无共同中心的一般二次映射。[491](491_small_quadratic_bends_of_every_planar_line_table.md#main) 对固定非零一次部分及充分小的二次变形有另一份上界。

<a id="english"></a>

## English proof

For any pair of real homogeneous quadratic forms mapping $n$ planar labels to the plane, the hulls of the images of all originally collinear $k$-subsets have transversal number $O(RL^4)$ for $R=n/k$ and $L=\log(2R)$. Affine changes at either end are allowed. In particular this applies to quadratic maps whose differential vanishes at one common center.

Dependent forms give a collinear image. Otherwise take a normal $H$ to their plane of symmetric matrices for the trace inner product. Changing variables by $p=Tq$ changes $H$ to $T^{-1}HT^{-\top}$. Up to scale and congruence it is $\operatorname{diag}(0,1)$, the matrix interchanging the coordinates, or the identity. Choosing bases of the corresponding orthogonal planes by invertible output changes yields $(x^2,xy)$, $(x^2,y^2)$ or $(x^2-y^2,2xy)$. The middle case is [492](492_monotone_chord_formulas_and_two_reciprocal_coordinates.md#english). The others cost $O(RL^3)$.

For $(x^2,xy)$ split by the sign of $x$, including zero. The zero part has a single image. For the other parts use the positive projective chart $(X,Y)\mapsto(1/X,Y/X)$. On a line $y=ax+b$ the chart gives $(t^2,a+bt)$ for $t=1/x$. If $b=0$ or the input line is vertical, the images are collinear. Otherwise the horizontal chord gap is exactly $(t_u-t_i)(t_j-t_u)$ for $t_i<t_u<t_j$. Apply [489](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#english) with one key $t$ and $e=(1,0)$.

For the last case use complex squaring. An input rotation gives a doubled output rotation. Split into constantly many sectors, separating the origin, and rotate each so $x>0$ and $|t|=|y/x|\le1/3$. Use the chart $(X,Y)\mapsto(Y/X,1/X)$, again with positive denominator. Lines through the origin give collinear images. On $ay+bx=1$ the coordinates are
$$
 u=\frac{2t}{1-t^2},\qquad
 v=\frac{(at+b)^2}{1-t^2}
   =ab u+\frac{b^2-a^2}{2}+\frac{a^2+b^2}{2}\sqrt{1+u^2}.
$$
Both $du/dt$ and the second derivative of $\sqrt{1+u^2}$ in $u$ are bounded above and below by positive absolute constants on this chart. Thus vertical chord gaps are comparable to $(a^2+b^2)(t_p-t_i)(t_j-t_p)$. The two available keys $1/(x+\sigma y)$, $\sigma=\pm1$, restrict to $(at+b)/(1+\sigma t)$ with derivatives $(a-\sigma b)/(1+\sigma t)^2$. One sign gives absolute derivative comparable to $\sqrt{a^2+b^2}$ throughout. Use 489 with a single key for each sign and combine the nets.

At every split some part contains a fixed positive fraction of the specified labels. Inside a positive projective chart, segments and convex hulls are preserved in both directions. Keep only piercing points inside the corresponding queries before taking inverses. This proves the bound. The case of arbitrary linear terms without a common center is outside this argument. $\square$
