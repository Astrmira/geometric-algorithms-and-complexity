# 1010　同一球面上的高维弱网下界

2026-12-23 UTC · [整点版本](1007_polynomial_grids_in_convex_and_general_position_at_the_higher_dimensional_thresholds.md#main) · [法向束](1008_one_pencil_certifies_a_fixed_projection_on_every_finite_table_of_hyperplanes.md#one) · [五元证书](1009_quadratic_sphere_maps_with_a_spanning_pencil_from_five_variables_on.md#main) · [富超平面方法](https://arxiv.org/pdf/2610.40982#page=10) · [手册原问](https://arxiv.org/pdf/1702.03676#page=21) · [English proof](#english)

<a id="main"></a>

## 1　球面只限制样本，刺点仍可在整个空间任取

令 $f_d^\circ(R)$ 是有限点集 $P\subset S^{d-1}$ 对**欧氏凸集**的最小弱 $1/R$ 网大小的最坏值，网点可取遍 $\mathbb R^d$。令 $d_s=\binom{s+2}2$。对每个固定 $s\ge3$ 和 $d\ge d_s$，
$$
               \boxed{ f_d^\circ(R)=\Omega_d(R^{1+s/2}). }          \tag{1}
$$
前几档在十维给 $R^{5/2}$，十五维给 $R^3$，二十一维给 $R^{7/2}$。**这些档没有为共球性多用一个环境维数。** 每份样本大小和下界同阶，允许一般位置。所有坐标均可为有理数，每个分子分母用 $O_d(\log R)$ 位。各点不要求共用分母。

直接增加一维还给所有 $s\ge1$ 的
$$
    f_{d_s+1}^\circ(R)=\Omega_s(R^{1+s/2}),\qquad
    f_{d_{s+1}}^\circ(R)=\Omega_s(R^{1+s/2}\log R).                 \tag{2}
$$
第二式保留 1007 的第二档。第一式在 $s=1,2$ 对应四维与七维。下文不从 (1) 推断三维或六维的同幂次共球结论，也未确定一般凸集弱网的紧阶。

<a id="table"></a>

## 2　归一化以后仍能恢复共同支撑

先令 $d=d_s$，$t=s+2$。重述 [265 §3](265_projecting_flat_queries_and_quadratic_moments.md) 的格子。选最大偶数 $q\le\sqrt{R/(2(s+1))}$，用 $[q]=\{1,\ldots,q\}$，
$$
 G=[q]^s\times[(s+1)q^2],\qquad
 H_{a,b}=\{(x,y):y=a\cdot x+b\},\quad a\in[q]^s,\ b\in[q^2].
$$
写 $u_p=(1,x,y)^\top$，法向量 $n=(-b,-a,1)^\top$。取 1009 的 $\Pi$ 以及 1008 同时适用于这张法向表的 $g$。定义
$$
 z_p=g^{-\top}u_p,\qquad M_p=\frac{z_p z_p^\top}{z_p^\top z_p},\qquad
              \Pi M_p=(1,P_p),\qquad P_p\in S^{d-1}.              \tag{3}
$$
要求不同标号的像不同。可以在选 $g$ 时一并做到。对任意一对不同标号，齐次向量线性无关，$g^{-\top}$ 可把它们送到任意两个线性无关向量。$Q/B$ 非常值，故相等条件通分后是可避开的多项式条件。只增加 $O(|G|^2)$ 个定次检验。由 1008 末段，$g$ 可为 $q^{O_d(1)}$ 大小的整矩阵。

每张 $H$ 上取所有 $q^s/2$ 元子集的像凸包。每个测试至少含 $|G|/R$ 个点。设 $v\in\mathbb R^d$ 刺中其中一些凸包。对相应 $n$，任何一次命中的表示都给
$$
            Z=\sum_p\lambda_p M_p,\quad \lambda_p>0,\quad
            \sum_p\lambda_p=1,\quad Zgn=0,\quad \Pi Z=(1,v).
$$
这里 $z_p^\top gn=u_p^\top n$，所以最后两个条件同时成立。由 1008，固定来源面 $H$ 只得到一个 $Z$，所有来源面合计至多 $C_t$ 个 $Z$。

对每个这样的 $Z$，其像空间正好是任一上述表示中 $z_p$ 的张成，因为对任意 $w$，$w^\top Z w$ 为非负平方和。归一化分母严格正。于是
$$
           E_Z=\{p:g^{-\top}u_p\in\operatorname{im}Z\}
$$
是一个非空仿射空间，每张产生该 $Z$ 的来源面都包含它。若 $\dim E_Z=k$，它在 $x$ 上仍为 $k$ 维。选取 $k$ 个独立坐标得到 $|G\cap E_Z|\le q^k$。包含它的来源面至多 $q^{s-k}$ 张，因 $k$ 个独立的方向条件决定 $k$ 个斜率坐标，再由一个点决定截距。

在每个相关来源面上标记 $G\cap E_Z$。所有被 $v$ 命中的测试都至少含一个相应标号。按面分别计费，一个 $v$ 共需至多 $C_t q^s$ 个标记。刺中全部测试后每面标记并须超过半数，否则未标记者中可取一个完整测试。面数为 $q^{s+2}$，故至少需 $q^{s+2}/(2C_t)$ 个刺点。这证明 (1) 的计数部分。

<a id="height"></a>

## 3　球内外刺点都适用的扰动余量

对固定 $t$，$\Pi$ 的全部系数落在一个固定实数域 $K$，它是 $\mathbb Q$ 的有限扩张。按 (3) 与 $g$ 的整系数界，所有坐标在 $K$ 的一组固定有理基上的分量都是分子分母 $q^{O_d(1)}$ 以内的有理数。这里只用了定次的行列式和正的有理归一化。固定次数的加、减、乘和非零除法保持这类界，最后一项可逆乘法矩阵求解。特别地，任何这样得到的非零数绝对值至少 $q^{-O_d(1)}$，对它的倒数用上界即可。

把 [1006 §2](1006_quantitative_projection_and_empty_intersections_for_all_subsets.md#clearance) 的重心线性规划用于这些点。每个顶点只用定阶子式，故任何正最优值也有统一的逆多项式下界。于是所有空交共用一个逆多项式扰动尺度。允许升到任一固定更高维后再做这一步。选定子集的真迹还可保留，因为球面上每个原样本 $p$ 对另一标号 $p'$ 有暴露差 $1-p^\top p'=\|p-p'\|^2/2$，非零时有同类下界。

将各点留在球面上作小扰动。逐点选取两个球极参数图之一，所需参数在有界盒内。每张图为有理参数化，参数改变 $\epsilon$ 时点的移动为 $O_d(\epsilon)$。任何 $d+1$ 元组的仿射行列式通分后，都是相应独立参数上的非零多项式，因为任意非空球面开片均不落在一张仿射超平面内。取所有这些多项式的乘积，次数仍为 $q^{O_d(1)}$。在各小盒内用足够细的多项式分母格避开零集。如此得到所称的一般位置有理球面点。因所有空交保留，原先对自由刺点的下界不降。

对 (2) 直接把 1007 的整点表等比缩入半径 $1/2$ 的球，在末坐标补正平方根。任何刺点投回原维数就刺中相应旧测试。若需一般位置有理点，在球面上近似时只需让**投回去的点**位于 1006 给出的余量内。故也有同等位数保证，无须同时控制大量平方根的数域。$\square$

**区分。** 这里用的是样本在一张球面上、测试为任意凸集的弱网。它与球作查询范围、刺点必须在样本中的强网属于不同量词。

<a id="english"></a>

## English proof

For $s\ge3$ put $t=s+2$ and $d=\binom t2$. Choose the fixed quadratic quotient from Note 1009 and the common change of variables from Note 1008 for the normals of the rich grid hyperplanes. Map each label by (3). The sphere identity puts the image on the unit sphere. Distinct labels can be separated by finitely many additional polynomial tests since their homogeneous vectors are independent and the normalized quadratic map is nonconstant.

Take every half-sized subset of every row and its convex hull. A guard $v$ hitting a test gives a trace-one positive semidefinite lift with image $(1,v)$ killing the transformed normal. The pencil theorem gives only a bounded number of such lifts for all hit rows. The range of one lift equals the span of the transformed homogeneous labels of any positive representation. Its corresponding affine flat of dimension $k$ lies in every row producing the lift. It contains at most $q^k$ labels and is contained in at most $q^{s-k}$ rows. Mark its labels separately in each such row. The resulting cost is $O_s(q^s)$ per guard, while each of the $q^{s+2}$ rows requires more than half its labels marked. This gives (1).

Choose the change of variables integral and polynomially bounded. Coordinates belong to a fixed number field with polynomially bounded rational basis representations. Inverting the multiplication matrix shows that every nonzero bounded-size determinant used in the clearance proof has an inverse-polynomial lower bound. Perturb on the sphere in rational stereographic charts, avoiding the product of affine dependence determinants on a fine grid. This gives rational general position with logarithmic bit length while preserving all empty intersections. The one-extra-dimension bounds (2) also follow by lifting points inside a small ball to the upper hemisphere and projecting guards back, using the old clearance after projection.
