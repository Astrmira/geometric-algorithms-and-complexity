# 970　一阶变化只在正体积的一批关联上相容，仍有一块来自同一射影变换

2026-12-23 · [条件原子](968_parabolic_flag_boxes_force_atomic_conditional_motions.md#main) · [局部检验](969_exact_local_correction_of_a_four_term_polynomial_test.md#main) · [射影变化](755_algebraic_first_variations_are_projective.md) · [English proof](#english)

<a id="main"></a>

## 1　结论

用 968 的 $(x,y,s)$ 表示一个点和一条过它的非竖直直线，$b=y-sx$。给两张局部有界 Borel 表 $(X,Y)(x,y)$ 与 $(a,c)(s,b)$。若只在一个有界盒内定义，可先在外部填零。

**定理 1。** 设有三维 Lebesgue 正测度的一批关联 $E$，在其上
$$
                         Y-sX=ax+c.                              \tag{1}
$$
则有常数 $u_j,v_j$（$0\le j\le2$）、$\lambda,\mu$，使在 $E$ 的一个正测度子集上
$$
 \begin{aligned}
      X&=u_0+u_1x+u_2 y+x(\lambda x+\mu y),\\
      Y&=v_0+v_1x+v_2 y+y(\lambda x+\mu y).
 \end{aligned}                                                    \tag{2}
$$
在同一子集上，$a,c$ 是 (2) 中的 $Y-sX$ 代入 $y=sx+b$ 后的斜率、截距。等式不要求预先在任何开集上成立。

**推论 2。** 在 [968 定理 1](968_parabolic_flag_boxes_force_atomic_conditional_motions.md#main) 的假设下，只要关联投影有非零绝对连续部分，便有一份固定的射影一阶变化在正 $\Lambda$ 质量的边上同时给出两端运动。确实在 968 式 (3) 上取关联密度为正且等式成立的集合，再用定理 1。正 Lebesgue 测度的子集在这份密度下仍有正质量。

<a id="frame"></a>

## 2　四个共线点的检验

先取
$$
 A=(0,0),\quad B=(1,0),\quad C=(0,1),\quad D=(4,-1).
$$
画六条两两连线，得到
$$
 T=AB\cap CD=(2,0),\quad
 H=AC\cap BD=(0,1/3),\quad J=AD\cap BC=(4/3,-1/3).
$$
再画 $HJ$，令 $V=HJ\cap AB=(2/3,0)$。将图先按 $(x,y)\mapsto(x+5y,y)$ 剪切。七条线都非竖直。之后只用保持非竖直的可逆仿射像。

若在图中所有指定的点线关联上 (1) 成立，则这张图上的一阶变化全来自一个射影变换。四点 $A,B,C,D$ 构成射影标架，它们的任意四个平面向量由唯一的射影一阶变化给出。可用三点归一成三个坐标轴，第四点归一为全一向量。固定前三点的一阶矩阵为对角，固定第四点使它成为标量，模标量后核为零，维数同为八。再从给定运动减去这个运动，六条线各有两个不同点的变化为零，由 (1) 两个横坐标即迫使整条线的变化为零。两条不同邻线使交点的变化也为零。依次用于 $T,H,J,HJ,V$ 即证。

因此写 $p$ 为 $A$ 的像，$v$ 为从 $A$ 到 $B$ 的像向量，$F=(X,Y)$，则有
$$
       \sum_{j=0}^3\frac{F(p+t_jv)}{\prod_{i\ne j}(t_j-t_i)}=0,
         \qquad (t_0,t_1,t_2,t_3)=(0,1,2,2/3).                    \tag{3}
$$
这是沿该直线限制 (2) 得到的三阶差商。此处只对这张有限图作判断，并未预设不同图的射影矩阵相同。

<a id="density"></a>

## 3　把一批关联放进同一个小盒

对中心 $(x_*,y_*,s_*)$，用下面的仿射坐标放大或缩小点和直线
$$
      x=x_*+h x',\qquad y=y_*+s_* h x'+h^2 y',
                  \qquad s=s_*+h s'.                              \tag{4}
$$
关联盒为 $|x'|,|y'|,|s'|<1$ 的像，体积 $8h^4$。对任意 $\epsilon>0$，可在一只这种盒中使 $E$ 的比例至少 $1-\epsilon$。为直接说明，只取 $E$ 的一个有界正测度部分。固定 $(x',y',s')$，将中心送到 (4) 的映射保体积，并在有界集上一致趋于恒等。由连续紧支函数在 $L^1$ 中稠密，$E$ 的示性函数经此映射的 $L^1$ 差趋零。对单位盒积分，再对属于 $E$ 的中心平均，即得断言。这里不用任意方向细矩形的逐点微分定理。

拉回至单位盒。运动也按同一坐标变换的微分拉回，故仍满足 (1)。例如点速度变为 $(X/h,(Y-s_*X)/h^2)$，线速度变为 $(a/h,(a x_*+c)/h^2)$。只在固定的盒中讨论，大小可依赖所取 $h$。

将第 2 节的图作一次固定的可逆线性缩小，使各点及各条斜率都严格落在单位盒内。可先压低竖轴以减小斜率，再等比例缩小。用独立均匀取值的三个二维向量 $p,v,w$，把剪切后的模板坐标 $(\xi,\zeta)$ 送到 $p+\xi v+\zeta w$。在上述固定变换附近取三个等半径小盒，闭包内的映射均可逆、七条线均非竖直且所有指定关联仍在单位盒内。

每个指定关联在三个参数下的分布相对于盒内 Lebesgue 测度有统一有界密度。给定 $v,w$，点的位置由平移 $p$ 给出，有界密度不变。模板线的固定非零方向 $(d_1,d_2)$ 变为 $d_1v+d_2w$，横分量远离零且有上界。固定横分量及一项竖分量，取另一项系数非零的竖分量，斜率是它的仿射函数，导数绝对值有固定正下界。积分即可。所有这些常数在选 (4) 以前已经固定。

因而全部指定关联同时在 $E$ 的拉回内的概率至少 $1-O(\epsilon)$。式 (3) 不含 $w$，故在 $p,v$ 的两只盒中也以至少这个概率成立。应用 969，得到一个固定小点盒，在其上一个总次数至多二的向量多项式 $(P,Q)$ 与拉回的 $(X,Y)$ 精确相等的比例至少 $1-O(\epsilon)$。

<a id="coeff"></a>

## 4　由二次项读出公共分母

在上述小点盒再取固定的开斜率区间，始终留在单位盒。选 $\epsilon$ 足够小，则有正体积的关联既来自 $E$ 又有 $(X,Y)=(P,Q)$，从而
$$
        Q(x,sx+b)-sP(x,sx+b)=a(s,b)x+c(s,b)
$$
在这些关联上成立。换到 $(s,b,x)$ 作 Fubini。对正面积的一批 $(s,b)$ 有正长度的 $x$，故相应的二次式恒等。写 $P_2,Q_2$ 为二次齐次项，得到
$$
                        Q_2(1,s)-sP_2(1,s)=0
$$
在正测度的一批 $s$ 上成立，故为多项式恒等式。比较系数即得 $P_2=x(\lambda x+\mu y)$、$Q_2=y(\lambda x+\mu y)$。同一批直线的两项变化也已确定。只去掉在各直线上的零长度例外，保有正体积。最后用 (4) 推回，仿射共轭保持射影变化，得 (2)。$\square$

<a id="english"></a>

## English proof

Suppose the two measurable velocities on points and lines satisfy (1) on a positive volume set of flags. They agree on a positive volume subset with one infinitesimal projectivity. In particular the same conclusion holds with positive edge mass for the measure of 968 whenever its flag projection has a nonzero absolutely continuous part. In that application first use the atomic reduction and take the subset of positive density.

Use the quadrangle in Section 2, with $T,H,J$ its three diagonal points and $V=HJ\cap AB$. Apply the indicated shear to avoid vertical lines. The four independent frame points admit exactly one projective velocity matching any prescribed velocities there. After subtracting it, two fixed points fix a line and two fixed lines fix their intersection by (1). All seven lines and all eight points are therefore fixed. In particular the third divided difference (3) vanishes in any affine copy where all template flags satisfy (1).

The parabolic boxes (4) admit boxes with arbitrarily small relative complement. For a bounded positive volume subset, each fixed offset in (4) gives a volume preserving map of the centers tending to the identity. Approximation by continuous compactly supported functions gives $L^1$ convergence of the indicator under these maps. Average over the offsets and centers in the set. Pull the velocities back with the same affine transformation.

Embed the sheared template strictly in the unit flag box by first reducing all slopes and then scaling. Vary its translation and two linear columns independently in small fixed cubes. Each flag has bounded density. Indeed translation controls the point and one vertical entry of the linear part controls slope with derivative bounded away from zero. A union bound gives (3) with probability $1-O(\epsilon)$ on the translation and first column alone, since the second column is absent from (3). Lemma 969 gives a quadratic pair $P,Q$ agreeing on most of a fixed smaller point cube. There is still positive volume in the given flag set above this agreement set. Fubini in $(s,b,x)$ makes $Q(x,sx+b)-sP(x,sx+b)$ identically affine in $x$ on a positive area family of lines, with the prescribed coefficients. Thus $Q_2(1,s)-sP_2(1,s)$ vanishes identically and the two quadratic parts have the common linear factor in (2). Push the projective field back by affine conjugation.
