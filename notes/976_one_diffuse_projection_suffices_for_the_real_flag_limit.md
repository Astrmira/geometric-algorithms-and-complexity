# 976　只须在一侧找到一维无原子投影

2026-12-23 · [临界表](975_eliminating_the_extra_real_parameter_in_all_diffuse_limits.md#critical) · [实关联密度](974_diffuse_real_flags_at_the_critical_rectangle_exponent_have_density.md#main) · [八维界](971_eight_tangent_directions_under_an_absolutely_continuous_flag_limit.md) · [English proof](#english)

<a id="setup"></a>

## 1　尺度与观察坐标

用 975 第 1 节的早期表。两侧均用标号等权，记为 $\mu_0,\nu_0$，边等权律记为 $\lambda$。令 $A=(2n/\omega)^{1+\log\log(4n)}$，可取 $0<\omega<1$。称绝对值至多 $A^{O(1)}$ 的数有幂界，称绝对值至多 $A^{-\omega(1)}$ 的量可忽略。后一记号的指数表示趋于无穷，和区间长度 $\omega$ 无关。可忽略量乘有幂界的数仍可忽略。坐标及关联条件为
$$
      y=sx+b+\text{可忽略误差},\qquad
      |x|,|s|\le 1,\qquad |y|,|b|\text{ 有幂界}.
$$
全表残差一致可忽略。每行中长 $\omega$ 的横区间、每个点处长 $\omega$ 的斜率区间都只含该端点 $o(1)$ 比例的关联，一致成立。缩短原来的 $\omega$ 一个固定因子无妨。每个矩形都满足
$$
 \lambda(U\times V)\le (\mu_0(U)\nu_0(V))^p,\qquad
 \lambda(U\times V)\le (\mu_0(U)\nu_0(V))^{2/3}+o(1),\quad p=11/20.   \tag{1}
$$
第二个误差一致。后面证明只用本节条件，第一项可取任一固定 $1/2<p<2/3$。由删集，实际边缘 $\mu,\nu$ 分别支配 $p\mu_0,p\nu_0$。

先允许作一次点线对偶 $(x,y,s,b)\mapsto(s,b,-x,y)$。再对点作可逆仿射变换，写新坐标为 $(t,z)$。在所留正质量边上，把新直线写成 $z=ut+v$。假定仿射矩阵及逆有幂界，所留各线的横向因子，即 $(1,s)$ 经线性部分变换后的第一分量，绝对值至少 $A^{-O(1)}$。所以直线换图、归一化及其逆的因子和一阶导数均有幂界。对偶图中使用对偶后的变量。以上统称可用换图。

<a id="median"></a>

## 2　用直线拟合的中位误差再定一次纵向尺度

**引理 1。** 若在一份正比例边上，经可用换图后 $t$ 有固定常数界，且其极限律含一份正质量无原子部分，则可以再选正比例边和可用换图，使一份有界关联极限在点位置与线位置两侧均无原子。这里和下文只要给出相应子列上的结论即可。

**证明。** 先取 $t$ 完全无原子的部分，按 971 第 2 节的连续分界分箱选边实现。固定 $1/2<q<p$，对这批边最大化边占比除以两侧占比乘积的 $q$ 次幂，分母仍用全表等权顶点律。由 (1) 留下正比例两侧和正比例边。所得表 $D$ 相对于自己的等权顶点和等权边满足
$$
         e_D\le (a_D b_D)^q.                                       \tag{2}
$$
边缘支配 $q$ 倍两侧等权顶点律。故 $D$ 的等权点上 $t$ 的任一极限分布也无原子。

在这些点上最小化使至少一半点满足 $|z-\alpha t-\beta|\le \rho$ 的 $\rho$。零直线说明 $\rho$ 有幂界。任何一半点有两个 $t$ 相隔固定正常数，否则某子列的 $t$ 极限会有原子。由这两个点求界，最优系数有幂界且极小值可达。

$\rho$ 必至少为 $A^{-O(1)}$。否则取可忽略的子列。在全表中有正比例的边，其点落在这半数之内。故有正比例的边来自这样的行，在该行的原全部关联中有固定正比例抵达这些点且在 $D$ 中。每条这样的行可取两个原横距至少 $\omega$ 的被选点。其 $t$ 间距至少 $A^{-O(1)}$，因为沿该行 $t$ 是原横坐标乘横向因子再加常数和可忽略误差。于是这些行的 $(u,v)$ 均与 $(\alpha,\beta)$ 相差可忽略。回到原图，其斜率彼此相差可忽略。可直接把每条线的齐次方程拉回，归一化因子有双向幂界。在每个点处，这些行只可能占全束的 $o(1)$，与正比例边数矛盾。

作 $z\leftarrow(z-\alpha t-\beta)/\rho$，相应改变 $u,v$。新图仍可用。至少一半点的 $|z|\le1$，任何仿射函数都不能使至少一半点的误差严格小于一。

<a id="blocks"></a>

## 3　排除逃逸和线原子

将 $z$ 与 $(u,v)$ 分别用 $w\mapsto w/(1+|w|)$ 压入闭球，对 $D$ 的两侧顶点和关联同时取弱极限。式 (2) 传到极限。有限 $z$ 接到逃逸线时，逃逸方向 $(u',v')$ 满足 $u't+v'=0$，使 $t$ 由线端确定。由 971 引理 2，这样的边质量为零。逃逸点接有限线也不可能，因为 $t$ 有界。严格地说把方程乘上两端紧化分母的倒数乘积即可取极限。两侧有限部分的等权顶点质量如为 $a,b$，则
$$
                 1\le(ab)^q+((1-a)(1-b))^q\le1.
$$
因 $q>1/2$，只能两端全有限或两端全逃逸。至少一半点有限，故全有限。

现在点无原子。假定有线原子 $\ell$。在 $\ell$ 上的点只能接 $\ell$，因为接其他线就把 $t$ 确定成唯一交点的横坐标，仍用 971 引理 2。反之 $\ell$ 的边全接其上的点。由于边缘与顶点律等价，上一段的两块估计迫使全部边均在 $\ell$ 上。回到有限表，超过半数的点会与这条固定直线相差小于 $1/2$，违背中位数的选择。故线也无原子。最后在极限中取一个两侧坐标有界、边界零质量的正质量盒，再限制原边，即得所需结论。$\square$

在对偶图得到结论时，换回原来的两侧标记用同一个对偶映射的逆，位置无原子性不变。对偶、换图、再对偶仍由可逆射影矩阵实现。

**推论 2。** 若 975 定理 1 所需的无原子极限在任何子列、任何允许的图中都不存在，则上述任何 $t$ 在任何有界观察窗内、对任何正比例关联的极限分布都集中在至多可数个原子上。尤其适用于 $t=(x-x_*)/h$ 和 $t=(s-s_*)/h$，只需中心、$h$ 与 $1/h$ 有幂界。

<a id="english"></a>

## English proof

Assume the uniform rectangle bounds (1), negligible incidence residuals, power bounds on positions and uniform short interval sparsity within rows and pencils. Allow point-line duality followed by an affine chart with power-bounded matrix and inverse and a reciprocal power lower bound on horizontal factors along the retained lines. It suffices to find a diffuse part of one bounded horizontal coordinate on a positive fraction of flags.

Thin to that part by continuity boxes. Maximize the retained edge fraction divided by the product of vertex fractions to a fixed power $q$ strictly between $1/2$ and $p$. This keeps positive proportions by (1) and gives (2) relative to the new uniform vertex measures. Their point law has diffuse horizontal limit. Minimize the upper threshold on the absolute affine fitting error that covers half the points. Every such half has two horizontal coordinates separated by a fixed constant, so the optimum is attained with power-bounded coefficients. If the optimum were negligible, a positive fraction of all original edges would come from lines containing a fixed positive proportion of fitted points selected on those lines. Use two well separated original abscissas on each. The transformed horizontal separation has a reciprocal power lower bound. All those lines agree to negligible error, also after returning to the original coordinates. This contradicts short slope interval sparsity at every point.

Subtract the best fit and divide the vertical coordinate by its optimal threshold. Compactify vertical positions and line parameters separately. Finite points can meet escaping lines only when the horizontal coordinate is determined by the line, a null event by (2) summed over fine partitions of the diffuse coordinate. Escaping points cannot meet finite lines. The two-block estimate in Section 3 forces both sides finite since at least half the points are finite. A line atom would likewise define an isolated block. Indeed an incident point on it meeting another line has horizontal coordinate determined by the other line. The block would have full mass, contrary to the median normalization. Thus both position laws are diffuse. Restrict to a bounded continuity box. Duality can be undone by conjugating the chart by the incidence duality.
