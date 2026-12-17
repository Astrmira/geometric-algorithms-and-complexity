# 491　平面中先作仿射映射再作小二次变形的统一上界

2026-12-18 · [English proof](#english) · [弦的高度](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#main) · [数位关联](482_sparse_digit_exchanges_in_a_ball_give_many_rich_directions.md#main) · [高维格盒对照](293_four_direction_indices_in_planar_weak_nets.md#map)

<a id="main"></a>

## 1　允许两个坐标都弯曲

给任意有限平面标号表 $P$，大小 $n$，给固定的线性映射 $A:\mathbb R^2\to\mathbb R^2$、常向量 $c$ 以及取值在平面的齐次二次映射 $U$。设 $A\ne0$，允许秩一。记
$$
                         F_\rho(p)=c+Ap+\rho U(p).
$$
令 $R=n/k,\ L=\log(2R)$。查询为原表所有共线 $k$ 元子集经 $F_\rho$ 映射后所取的凸包。

**定理 1。** 存在 $\rho_0>0$ 使对所有 $0<|\rho|<\rho_0$，横截数至多
$$
                               \boxed{O(RL^4)}.                    \tag{1}
$$
常数绝对。$\rho_0$ 可依赖 $P,A,U$，不要求有统一位数。每个 $\rho$ 可重选网点。定理控制的是对**已在平面中的**点线表施加共同的小二次变形，不能将一份高维格盒的隐藏坐标当成两个平面坐标的函数。

<a id="gap"></a>

## 2　精确弦高与方向因子

输入直线写作 $p+tv$，沿线的像写成 $Z_0+tV+t^2W$，其中
$$
                       V=Av+\rho\,dU_p v,\qquad W=\rho U(v).
$$
给一个非零方向 $e$，以 $\det(\,\cdot\,,e)$ 作横坐标。若它在当前参数段上严格单调，弦在 $t_u$ 处沿 $e$ 的有符号位移为
$$
   \boxed{ E_{iuj}=\frac{\det(V,W)}{\det(V+(t_i+t_j)W,e)}
                   (t_u-t_i)(t_j-t_u) .}                          \tag{2}
$$
事实上用参数线性内插两端，超出中间像点的向量正好为 $(t_u-t_i)(t_j-t_u)W$。沿弦方向 $V+(t_i+t_j)W$ 滑到指定横坐标，取行列式即得 (2)。

设二元齐次三次式 $D(v)=\det(Av,U(v))$ 不恒零。可取固定 $e\ne0$ 及实二元二次型 $G$，使
$$
                         D(v)=\det(Av,e)G(v).                     \tag{3}
$$
当 $A$ 可逆时，二元实三次式有实线性因子，任选一个即可。当 $A$ 秩一时，写 $Av=\ell(v)w$，取 $\det(w,e)=1$。

在所有 $D(v)\ne0$ 的使用方向，$\det(Av,e)\ne0$。对每条用到的直线固定一次参数化，取包含其输入标号的紧参数段。由有限性可统一取 $|\rho|$ 充分小，使横坐标严格单调且 (2) 中比值与 $\rho G(v)$ 同号，绝对值之比在 $[1/2,2]$ 中。这里直接用 $\det(V,W)=\rho D(v)+O(\rho^2)$，分母在整段上一致趋于 $\det(Av,e)$。

$G$ 或为两实线性形式之积，或在变号后为正定型。按 [490 §2](490_quadratic_bends_with_no_grid_or_step_assumptions.md#proof) 的两种选择，给两项排序函数各乘 $\sqrt{|\rho|}$，即可用 489。乘积情形给 $O(RL^4)$，正定情形只需 $O(RL^3)$。

剩余 $D(v)=0$ 至多三个射影方向。固定一个方向，所有输入标号沿平行线分组，每个标号只出现在一组。

<a id="parallel"></a>

## 3　零方向分组

对每条平行线，若 $V,W$ 相关，则像共线。否则各自作可逆仿射变换，将曲线化为 $(t,t^2)$，用 [488](488_chord_records_from_rank_intervals_for_a_common_convex_bend.md#main)，再还原网点。共线时直接沿像线按重数取分位点即可。各组规模 $n_i<k$ 时略过，其余成本相加至多
$$
               O\left(\sum_i (n_i/k)\log^3(2n_i/k)\right)
                              = O(RL^3).
$$
重合位置组成的查询由线段网统一处理。故 $D\not\equiv0$ 时已得 (1)。

<a id="radial"></a>

## 4　整个三次式都为零

若 $A$ 秩一，$D\equiv0$ 意味着 $U(v)$ 总沿同一个像线方向，故全部像点共线。若 $A$ 可逆，先除去平移及 $A$。由 $xU_2-yU_1=0$ 可知变换后的二次项为 $\ell(p)p$，$\ell$ 是线性形式。于是
$$
                    F(p)=(1+\rho\ell(p))p .
$$
缩小 $|\rho|$ 使括号在整个输入凸包上为正。按 $t=\ell(p)$ 建 488 的秩树，令 $f(t)=1/(1+\rho t)$，这是凸函数。对节点的极端值 $a,b$，记 $g$ 为 $f$ 的端点弦，给每个节点内的标号记录 $p/g(t)$。

给定一条输入线，若 $t$ 恒定，它的像共线。否则沿线 $p=p_0+tv$。对任一正仿射分母 $g$，映射 $t\mapsto(p_0+tv)/g(t)$ 将区间映到端点线段上，这由用分母调整凸组合系数直接可验。按 488 在查询参数全跨度内取含有 $\Omega(k/L)$ 项的完整节点。在这些项上，$f\le g\le g_{\rm outer}$，其中后者为查询全跨度的弦。故每条记录都在对应像点和外弦上一点之间，且所有记录共线。用线段强网得到 $O(RL^3)$ 个点。证毕。$\square$

因此，把 482 的例子作任意上述变形并选重的共线子集弯成凸包，仍只能得到 (1) 内的代价。这里的障碍来自整张表共用的平面二次映射。

<a id="english"></a>

## English proof

Let $P$ be any finite planar table of $n$ labels, $A$ a nonzero linear map of the plane, possibly of rank one, and $U$ a homogeneous quadratic map to the plane. For $F_\rho(p)=c+Ap+\rho U(p)$, take the hulls of the images of all originally collinear $k$-subsets. With $R=n/k$ and $L=\log(2R)$ their transversal number is $O(RL^4)$ with absolute constant for all sufficiently small nonzero $|\rho|$. The threshold may depend on $P,A,U$. This concerns bending an already planar configuration.

On $p+tv$ write the image as $Z_0+tV+t^2W$ with $V=Av+\rho dU_pv$ and $W=\rho U(v)$. For a nonzero $e$, where $\det(\,\cdot\,,e)$ is strictly monotone, the displacement along $e$ from the middle point at $t_u$ to the chord of $t_i<t_u<t_j$ is
$$
  E_{iuj}=\frac{\det(V,W)}{\det(V+(t_i+t_j)W,e)}
                              (t_u-t_i)(t_j-t_u).
$$
Indeed interpolation in the parameter gives the same product times $W$. Slide along the chord direction and take determinants.

Suppose $D(v)=\det(Av,U(v))$ is a nonzero binary cubic. It factors as $\det(Av,e)G(v)$ for a fixed nonzero $e$ and a real binary quadratic $G$. For invertible $A$ use a real linear factor of the cubic. For $Av=\ell(v)w$ take $\det(w,e)=1$. For $D(v)\ne0$ fix a parametrization and a compact interval covering the labels on each used line. There are finitely many lines determined by distinct positions. Uniformly for small $|\rho|$ the abscissa is strictly monotone and the displayed quotient has the sign of $\rho G(v)$ and absolute ratio in $[1/2,2]$ to it, since $\det(V,W)=\rho D(v)+O(\rho^2)$. Apply [489](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#english) with the two keys of [490](490_quadratic_bends_with_no_grid_or_step_assumptions.md#english) scaled by $\sqrt{|\rho|}$. A real factorization of $G$ costs $O(RL^4)$ and a definite form costs $O(RL^3)$.

At most three projective directions have $D(v)=0$. For each direction split the labels between its parallel lines. On each, dependent $V,W$ give a collinear image. Otherwise a separate affine change gives $(t,t^2)$, covered by [488](488_chord_records_from_rank_intervals_for_a_common_convex_bend.md#english). Summing $(n_i/k)\log^3(2n_i/k)$ over lines of size $n_i\ge k$ costs $O(RL^3)$ per direction. Repeated locations alone are covered by a segment net.

If $D$ vanishes identically and $A$ has rank one, all images are collinear. For invertible $A$ undo translation and $A$. The identity $xU_2-yU_1=0$ for the transformed quadratic gives $F(p)=(1+\rho\ell(p))p$ with $\ell$ linear. Take the factor positive throughout the input hull. Build the rank tree of $t=\ell(p)$ for the convex function $f(t)=1/(1+\rho t)$. For the chord $g$ of $f$ over a node record $p/g(t)$. If $t$ is constant on a line its images are collinear. Otherwise write $p=p_0+tv$. A positive affine denominator $g$ sends an interval under $(p_0+tv)/g(t)$ onto the segment of the endpoint images, by reweighting convex combinations. On the complete node furnished by 488 we have $f\le g\le g_{\rm outer}$, so each record lies between the actual image and a point of the outer chord. The records on the node are collinear. The segment net of 488 gives $O(RL^3)$, completing the proof. $\square$
