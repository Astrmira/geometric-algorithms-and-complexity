# 498　两自由参数曲线族的位置、斜率与二阶导数满足同一条多项式关系

2026-12-18 · [English proof](#english) · [第二阶项的分解](499_factoring_the_second_derivative_on_singular_and_regular_arcs.md#main) · [横截定理](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#main)

<a id="main"></a>

## 1　复杂度与参数维数分开计

设 $T\subseteq\mathbb R^a$ 及 $\mathcal C\subseteq T\times\mathbb R^2$ 半代数，各纤维 $C_\lambda$ 的半代数维数至多一。固定描述复杂度上限 $D$，包括环境维数、多项式个数和次数。系数可任意选。不要求不同参数给出不同曲线，不限制重叠弧。这里的两自由参数指 $\dim T\le2$，允许 $a>2$。

**引理 1。** 当 $\dim T\le2$ 时，存在**一份**非零多项式 $P(x,y,s,h)$，次数只依赖 $D$。每个 $C_\lambda$ 可分成 $O_D(1)$ 个点、竖直区间和开区间上的 $C^2$ 图像弧 $y=f(x)$。这些弧的复杂度有统一上限，且在每条弧上
$$
                     P\big(x,f(x),f'(x),f''(x)\big)=0             \tag{1}
$$
恒成立。这里 $h$ 指二阶导数，不作弧长归一化。

**证明。** 用 [Coste，定理 6.6](https://arxiv.org/pdf/2611.32426#page=72) 的 $C^2$ 柱状胞腔分解，先放描述中的全部系数变量，再放 $\lambda,x,y$。对固定系数和参数，若基底是横轴开区间，其上不可能出现开带，因为纤维维数至多一。由此得到所列分割。沿 $x$ 的两次导数由极限的一阶公式定义，故是半代数的。所有函数及其图像用同一个有限分解和[量词消去](https://arxiv.org/pdf/2611.31550#page=29)描述，复杂度有统一上界。

固定系数后，在每种图像胞腔上，
$$
       (\lambda,x)\longmapsto (x,f_\lambda(x),
                               f_\lambda'(x),f_\lambda''(x))
$$
的定义域维数至多三。由 [Coste，定理 3.18](https://arxiv.org/pdf/2611.31550#page=57)，所有这些像的有限并 $J$ 维数至多三，在 $\mathbb R^4$ 内没有内点。将 $J$ 写成无量词公式，代入系数后删除恒零测试，把其他测试多项式相乘。每个 $J$ 中的点处必有一个测试为零，否则其邻域全在 $J$ 内。所得乘积即所求 $P$。若没有图像弧，可取 $P=1$。$\square$

<a id="scope"></a>

## 2　证明实际需要的条件

结论 (1) 是后续横截论证需要的输入。即使曲线的给法带有更多参数，只要存在上述统一复杂度的分割和同一份有界次数的 $P$，仍可用 [501](501_near_linear_piercing_for_subsets_on_two_parameter_curve_families.md#main)。对一般半代数族，只要这份分割的 $J$ 没有内点，前段取乘积的办法就够了。反向也成立，非零多项式的零集没有内点。

例如所有半径固定的圆取
$$
                      P=r^2 h^2-(1+s^2)^3 .
$$
又如全部 $y=ax^2+b$ 可取 $P=xh-s$，在 $x=0$ 处它不限制 $h$。一般而言，(1) 允许一整条弧上每个点的 $P(x,y,s,\cdot)$ 都恒零。下篇处理这类退化。这里没有假定由切线唯一决定二阶导数。

若允许全部 $y=ax^2+bx+c$，则在每个 $x$ 任意指定 $y,s,h$ 均可，三系数依次由 $a=h/2,\ b=s-hx,\ c=y-ax^2-bx$ 得到。因此这族的自然图像弧不服从任何这样的共同关系。仅凭这一点不能推出横截数大。

<a id="english"></a>

## English proof

Let $T\subseteq\mathbb R^a$ and $\mathcal C\subseteq T\times\mathbb R^2$ be semialgebraic of bounded format $D$, including ambient dimensions, numbers and degrees of polynomials. Coefficients are arbitrary. Suppose $\dim T\le2$ and each fiber $C_\lambda$ has dimension at most one. No condition on overlaps or identifiability of parameters is needed.

There is a single nonzero polynomial $P(x,y,s,h)$ of degree bounded in terms of $D$ such that each fiber partitions into $O_D(1)$ points, vertical intervals and $C^2$ graph arcs $y=f(x)$ on open intervals of uniformly bounded format, with
$$
                         P(x,f,f',f'')=0
$$
on every graph arc. Here $h$ is the ordinary second derivative.

Use [Coste, Theorem 6.6](https://arxiv.org/pdf/2611.32426#page=72) on $C^2$ cylindrical cell decomposition, with all coefficient variables first, followed by $\lambda,x,y$. After specializing the coefficients and the parameter, an open band over an open interval would contradict the fiber dimension. This gives the partition. Derivatives along $x$ are semialgebraic by the first-order definition of limits. A single finite decomposition and [quantifier elimination](https://arxiv.org/pdf/2611.31550#page=29) give uniform format.

For fixed coefficients the map $(\lambda,x)\mapsto (x,f_\lambda(x),f'_\lambda(x),f''_\lambda(x))$ on each graph cell has domain of dimension at most three. By [Coste, Theorem 3.18](https://arxiv.org/pdf/2611.31550#page=57) the finite union $J$ of these images has dimension at most three and no interior in four-space. Take a quantifier-free description, specialize coefficients, discard identically zero tests and multiply the remaining test polynomials. At each point of $J$ one vanishes, since otherwise a neighborhood belongs to $J$. This gives $P$. Use $1$ for empty $J$. $\square$

The later argument works with any uniformly bounded partition and common polynomial as above. For a semialgebraic family an empty interior of $J$ suffices by the same product argument, and is necessary for a nonzero polynomial to vanish there. For circles of fixed radius one can take $r^2h^2-(1+s^2)^3$. For $y=ax^2+b$ use $xh-s$, which gives no constraint on $h$ at $x=0$. Even identically vanishing fibers in $h$ along whole arcs are allowed and are treated next. By contrast all $y=ax^2+bx+c$ realize every quadruple, since $a=h/2$, $b=s-hx$, $c=y-ax^2-bx$. Failure of this hypothesis alone gives no lower bound.
