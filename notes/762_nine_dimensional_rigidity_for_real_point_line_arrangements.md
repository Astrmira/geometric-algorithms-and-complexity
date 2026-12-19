# 762　实点线近极值构型中有一大块的切空间维数至多九

2026-12-19 · [English proof](#english) · [精确刚性判据](761_exact_incidence_rigidity_with_a_square_root_remainder.md#main) · [手册第 2 问中的近似版本](759_a_projective_frame_and_one_coordinate_for_near_critical_tables.md#main) · [Currier–Solymosi–Yu，定理 1.3](https://arxiv.org/pdf/2409.06115#page=2)

<a id="main"></a>

## 1　与点线关联的直接关系

给定 $N$ 个互异实平面点和 $J$ 条互异直线。可指定其中任意一部分真实关联，记边数为 $I$。写
$$
            M=(NJ)^{2/3},\qquad \xi=\max(N,J)/M .
$$
**定理 1。** 对每个固定 $d>24$ 有 $c_d>0$，若
$$
          0<\Delta\le1,\quad I\ge\Delta M,\qquad
                         \xi\le c_d\Delta^{d/2},                    \tag{1}
$$
则可取一个子构型，点、线分别至少保留原来
$c_d\Delta^{2d/3+1/2}$ 的比例，且保留至少 $c_d\Delta^{2d/3}M$ 个指定关联。所取构型的**点线联合微分核维数至多九**。在只写所取直线强制的三点共线式时，实点列所在的复代数簇的切空间维数也至多九。因此过该点列的每个不可约分支维数至多九。加回这些点之间其他真实共线三点仍成立。

[Currier、Solymosi 和 Yu 的论文](https://doi.org/10.1016/j.comgeo.2025.102227)在固定 $\Delta$ 且两侧离线性区足够远时，给出了正比例点集的 $O_\Delta(1)$ 刚性，刚性用分支维数定义。这里直接控制切空间，维数九不随 $\Delta$ 变化，并写出 $\Delta$ 下降时的保证。选出的构型含射影标架，八个射影自由度不能省。是否能把九换成八仍待研究。

<a id="trim"></a>

## 2　先截最大度数

只用 [Szemerédi–Trotter 关联界](https://arxiv.org/pdf/2409.06115#page=1)，对任意点、线子集，记各自占比为 $a,b$，它们之间的边数除以 $M$ 为 $e$。有
$$
                   e\le C((ab)^{2/3}+\xi(a+b)).
$$
取 $\Lambda=C_1\Delta^{-1/2}$，去掉原度数超过 $\Lambda M/N$ 的点及超过 $\Lambda M/J$ 的线的所有边，暂保留孤立顶点。以点为例，设涉及点占比为 $a$，删前边数除以 $M$ 为 $z$。则
$$
           \Lambda a\le z\le C(a^{2/3}+2\xi)
                     \le C((z/\Lambda)^{2/3}+2\xi)
                 \ \Longrightarrow\ z\le C_2(\Lambda^{-2}+\xi).
$$
线同理。先选 $C_1$ 充分大，再令 $c_d$ 充分小，保留至少 $\Delta M/2$ 条边。

于是对余图有
$$
              e\le C'\big((ab)^{2/3}
                   +\Delta^{-1/4}\sqrt{\xi}\sqrt{ab}\big).          \tag{2}
$$
确实最大度数还给出 $e\le\Lambda\min(a,b)$。将这个界与线性项 $C\xi(a+b)$ 取小，用两者几何平均上界之即可。

<a id="maximize"></a>

## 3　最大化的截断尺度

取
$$
                    p=2/3-1/d>5/8 .
$$
在 $r=ab\ge\xi^2$ 的范围最大化 $e/r^p$。全表合格，故最大值至少为 $\Delta/2$。由 (2)，
$$
              \Delta/2\le C' r^{1/d}
                          +C'\Delta^{-1/4}\xi^{3/2-2p}.
$$
最后一项至多 $\Delta/4$，因为 $(d/2)(3/2-2p)=d/12+1$，且 $c_d$ 可取小。故对入选子图
$$
              r\gtrsim_d\Delta^d,\quad e\gtrsim_d\Delta^{2d/3},
              \quad \min(a,b)\ge e/\Lambda
                                  \gtrsim_d\Delta^{2d/3+1/2}.        \tag{3}
$$
还可保证 $r\ge4\xi^2$。其两侧平均度数的较小者至少为
$$
            \frac{e}{\xi\max(a,b)}
              \ge\frac{e^2}{\xi\Lambda r}
              \gtrsim_d\frac{\Delta^{d/3+1/2}}{\xi}.                \tag{4}
$$
最后用 $e\ge(\Delta/2)r^p$ 及 $2p-1>0$。取 $c_d$ 小，使 (4) 超过 761 所需最小度数的两倍，使用 $d/3+1/2<d/2$。于是两侧都至少有两个顶点，删一个仍在允许范围内，极大性给最小度数至少是本侧平均的 $p$ 倍。

<a id="small"></a>

## 4　小子图只付根号项

再取两侧子集，令它们在新图中的占比乘积为 $t$，新图的边占比为 $\mu$。当 $rt\ge\xi^2$ 时有 $\mu\le t^p$。否则由 (2)，
$$
 \begin{aligned}
       \mu&\le C'\frac{\sqrt r}{e}
          \big((rt)^{1/6}+\Delta^{-1/4}\sqrt{\xi}\big)\sqrt t\\
           &\le C_d'\Delta^{-d/6}
          \big(\xi^{1/3}+\Delta^{-1/4}\sqrt{\xi}\big)\sqrt t .
 \end{aligned}
$$
这里 $\sqrt r/e\le 2r^{1/2-p}/\Delta\lesssim_d\Delta^{-d/6}$。由 (1) 括号及其前面的因子合计至多是常数乘 $c_d^{1/3}+c_d^{1/2}$，因为 $d/4-1/4-d/6>0$。故满足 761 式 (1)，取 $\kappa=1/2$，得到九维结论。所有 $\gtrsim_d$ 中的常数均可先于 $c_d$ 确定，最后再缩小同一个 $c_d$。

<a id="tangent"></a>

## 5　从联合微分回到共线式

作旋转使没有所用直线竖直。对一条线上的点，三点行列式的微分为零，等价于各点的 $Y_u-s_iX_u$ 满足相同的三点内插关系。用该线上两点定出唯一的 $a_i,c_i$，所有这些关系等价于
$$
                       Y_u-s_iX_u=a_i x_u+c_i .
$$
故点的共线方程微分核与联合微分核同维。复化不改变实矩阵的秩，代数簇的切空间包含在所列方程的共同微分核内，每个过该点的分支维数又至多是切空间维数。这就是所称的刚性。取一条所选线上的两个点，再取线外一点；从线外点出发有至少三条所选线，避开经过前两点的两条，沿第三条取另一个线外点，即得标架。最小度数可预先要求至少四。$\square$

<a id="balanced"></a>

## 6　等规模时的指数

若 $N=J=n$，固定 $0<\delta<1/36$，且 $I\ge n^{4/3-\delta}$，则对任意 $24<d<2/(3\delta)$，充分大时 (1) 成立。由此在点、线两侧都能保留至少
$$
                         c_d n^{\,1-(2d/3+1/2)\delta}
$$
个顶点且具有上述九维界。特别是 $I=n^{4/3-o(1)}$ 时两侧都保留 $n^{1-o(1)}$ 个，固定正比例密度时两侧都保留正比例。

这是一条独立的点线关联结论，不需要弱网的反设。758 则使用弱网的反设来提供满足定量谱隙条件的近似表。

<a id="check"></a>

## 7　可复算的有限步骤

[有理数程序](../experiments/verify_projective_incidence_rigidity.py)取三至五阶整数网格，按 $(i,j)\mapsto(i+nj,j)$ 剪切，取所有至少含三点的直线。联合微分核和三点共线微分核的维数依次均为 $10,8,8$，固定四点标架后为 $2,0,0$。程序逐个比较三点行列式的坐标差分和共线式系数，代回八个射影速度，复算 759 的坐标图与 760 的面积因子，并在次数二至八上求解 755 式 (5)。还用两千组有理指数检查本文的不等式。小网格未假定满足定理 1 的渐近假设，这些计算只核验有限代数步骤。

<a id="english"></a>

## English proof

Let $N$ distinct real planar points and $J$ distinct lines have $I$ specified incidences. Put $M=(NJ)^{2/3}$ and $\xi=\max(N,J)/M$. For every fixed $d>24$ there is $c_d>0$ such that if
$$
         0<\Delta\le1,\qquad I\ge\Delta M,\qquad
                              \xi\le c_d\Delta^{d/2},
$$
there is a subconfiguration retaining at least a $c_d\Delta^{2d/3+1/2}$ fraction on each side and at least $c_d\Delta^{2d/3}M$ specified incidences, with joint infinitesimal motion space of dimension at most nine. The Zariski tangent dimension for the point collinearities alone is also at most nine, hence so is the dimension of every complex irreducible component through the given realization.

For context [Currier, Solymosi and Yu](https://doi.org/10.1016/j.comgeo.2025.102227) prove $O_\Delta(1)$ rigidity in the sense of component dimensions for a positive fraction of the points at fixed density sufficiently far from the linear regime. Here the tangent bound is independent of $\Delta$ and the retained sizes allow decreasing $\Delta$. The subconfiguration contains a projective frame. Whether eight always suffice remains open in this argument.

For point and line fractions $a,b$ write $e$ for the number of specified edges between them divided by $M$. The [Szemerédi–Trotter theorem](https://arxiv.org/pdf/2409.06115#page=1) gives $e\le C((ab)^{2/3}+\xi(a+b))$. Set $\Lambda=C_1\Delta^{-1/2}$ and remove edges at vertices of original degrees above $\Lambda M/N,\Lambda M/J$ respectively. Keep isolated vertices for now. If the corresponding point fraction is $a$ and the removed mass there is $z$ in units of $M$, then
$$
        \Lambda a\le z\le C((z/\Lambda)^{2/3}+2\xi)
                     \quad\Longrightarrow\quad
        z\le C_2(\Lambda^{-2}+\xi).
$$
The line side is identical. Take $C_1$ sufficiently large and $c_d$ small to leave at least $\Delta M/2$ edges. In the remaining graph
$$
             e\le C'\big((ab)^{2/3}
                       +\Delta^{-1/4}\sqrt{\xi}\sqrt{ab}\big).
$$
Indeed the degree cap gives $e\le\Lambda\min(a,b)$. Bound the minimum of this and the linear term by their geometric mean.

Set $p=2/3-1/d>5/8$. Maximize $e/r^p$ over $r=ab\ge\xi^2$. The full pair qualifies, so
$$
              \Delta/2\le C' r^{1/d}
                          +C'\Delta^{-1/4}\xi^{3/2-2p}.
$$
The last term is at most $\Delta/4$ by $(d/2)(3/2-2p)=d/12+1$ and the choice of $c_d$. Thus $r\gtrsim_d\Delta^d$, $e\gtrsim_d\Delta^{2d/3}$, $\min(a,b)\ge e/\Lambda\gtrsim_d\Delta^{2d/3+1/2}$ and we can ensure $r\ge4\xi^2$. The smaller average degree is at least
$$
             \frac{e}{\xi\max(a,b)}
             \ge \frac{e^2}{\xi\Lambda r}
             \gtrsim_d \frac{\Delta^{d/3+1/2}}{\xi}
$$
by $e\ge(\Delta/2)r^p$ and $2p-1>0$. Since $d/3+1/2<d/2$, take $c_d$ small to exceed twice the minimum degree needed in 761. Both sides then have at least two vertices and deleting one stays within the cutoff. Maximality gives minimum degrees at least $p$ times the corresponding averages.

For further subsets let $t$ denote the product of their new fractions and $\mu$ their new edge fraction. If $rt\ge\xi^2$ then $\mu\le t^p$. Otherwise
$$
 \mu\le C'\frac{\sqrt r}{e}\big((rt)^{1/6}
                    +\Delta^{-1/4}\sqrt{\xi}\big)\sqrt t
       \le C_d'\Delta^{-d/6}\big(\xi^{1/3}
                    +\Delta^{-1/4}\sqrt{\xi}\big)\sqrt t .
$$
Use $\sqrt r/e\le 2r^{1/2-p}/\Delta\lesssim_d\Delta^{-d/6}$. The coefficient of $\sqrt t$ is at most $C_d'(c_d^{1/3}+c_d^{1/2})$, since $d/4-1/4-d/6>0$. Now apply 761 with $\kappa=1/2$. All implicit constants can be chosen before decreasing $c_d$ one last time.

Rotate to avoid vertical lines. Differentiating the triple collinearities on a line says precisely that $Y_u-s_iX_u$ is affine in $x_u$ there. Two incident points determine the unique coefficients $a_i,c_i$. The point-only linearized constraints and the joint derivative therefore have kernels of the same dimension. Complexification preserves the rank. The tangent space of the variety lies in this common differential kernel and bounds component dimensions from above. Adding further true collinearities can only decrease that tangent space. For a frame take two points on one line, a point outside it and a further point off the line on a line through the third point avoiding the first two. Minimum degrees can be required to be at least four. $\square$

For $N=J=n$ and $I\ge n^{4/3-\delta}$ with $0<\delta<1/36$, choose $24<d<2/(3\delta)$. The hypothesis holds for sufficiently large $n$, giving at least $c_d n^{1-(2d/3+1/2)\delta}$ vertices per side. Thus $n^{4/3-o(1)}$ incidences give $n^{1-o(1)}$ vertices per side. Fixed positive density gives positive fractions on both sides. This exact incidence result is independent of the weak net hypothesis.

[An exact arithmetic check](../experiments/verify_projective_incidence_rigidity.py) uses the $n$ by $n$ grids for $n=3,4,5$ sheared by $(i,j)\mapsto(i+nj,j)$, with every line containing at least three points. The joint and point-only kernels both have dimensions $10,8,8$, dropping to $2,0,0$ after fixing the frame. It checks the determinant differentials by coordinate differences, all eight infinitesimal projectivities, chart factors for every triple, the polynomial solutions of 755 (5) up to degree eight and the exponent arithmetic for two thousand rational choices. The small grids need not meet the hypotheses of the asymptotic theorem.
