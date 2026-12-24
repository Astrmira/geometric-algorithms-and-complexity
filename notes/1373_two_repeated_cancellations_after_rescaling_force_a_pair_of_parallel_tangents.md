# 1373　两个多项式在多层同时相消，可移动到具有平行切线的两条曲线上

2026-12-24 UTC · 手册第 2 问 · [末端可用的位移](1371_interpolating_projected_anchors_and_testing_a_single_omitted_curve.md#perturb) · [只剩同侧相消](1372_reading_a_hidden_coordinate_from_a_polynomial_and_its_first_derivatives.md#read) · [English proof](#english)

<a id="main"></a>

## 1　一个有统一常数的局部引理

给定整数 $B\ge1$。有常数 $N=N(B)$，$H_0=H_0(B)>1$，$0<\epsilon=\epsilon(B)<1/2$，满足下述结论。

取平面中两个非零实多项式 $C_i$，$i=1,2$，次数不超过 $B$，各有零点 $\zeta_i$。取同一对线性无关向量 $p,q$。给定 $N$ 个位置 $s$ 和非零实数 $\ell_{is}$，对每个 $i$ 其符号不随 $s$ 变化。再要求两份分母的相对比值满足
$$
      \frac12\le
      \left|\frac{\ell_{1s}\ell_{2s'}}{\ell_{2s}\ell_{1s'}}\right|
      \le 2 \qquad(1\le s,s'\le N).                                \tag{1}
$$
1371 式 (2) 在末端缺口对任意两个左侧锚点自动给出此条件。又有 $g_s,h_s>0$。令
$$
     X_{is}=g_s/|\ell_{is}|,\qquad Y_{is}=h_s/|\ell_{is}|.
$$
随位置增加，$X_{is},Y_{is},Y_{is}/X_{is}$ 均按至少 $H_0$ 的因子递增。定义
$$
     A_{is}(X,Y)=C_i\!\left(\zeta_i+\frac{p g_s X+q h_s Y}{\ell_{is}}\right),
     \qquad M_{is}=\max_{a,b}|[X^aY^b] A_{is}| .
$$
设所有位置及两份多项式均有 $|A_{is}(1,1)|\le\epsilon M_{is}$。

**结论。** 有同一位置 $s$，阶数 $0\le r_i<B$，以及 $|x_i|,|y_i|\le3$，使得
$$
         \zeta'_i=\zeta_i+\frac{p g_s x_i+q h_s y_i}{\ell_{is}}
$$
是 $D_i=\partial_1^{r_i} C_i$ 的光滑零点。两条零曲线在那里切线平行，且各自曲率不为零。$\partial_1$ 是**预先固定的物理坐标**的偏导，允许零阶。平行性也按物理平面判断。没有假设原曲线在原零点光滑或有确定重数。

<a id="limit"></a>

## 2　把两次出现的系数支撑放在一起

取 $M=\binom{B+2}{2}$，$N=2^{2M}+1$。若结论错误，取反例列使增长下界趋于无穷、相消比例趋于零。对每个 $i,s$，多项式 $A_{is}/M_{is}$ 的全部系数同时取收敛子列，极限记为 $U_{is}$。它的最大系数绝对值为一，常数项为零，在 $(1,1)$ 处为零，故支撑至少有两项。有两个位置 $s_0<s_1$，在两份多项式上各自有相同的极限支撑。

写这两个位置之间的增长因子为 $a_i=X_{i s_1}/X_{i s_0}$，$b_i=Y_{i s_1}/Y_{i s_0}$。则 $a_i,b_i,b_i/a_i$ 都趋于无穷，且 $b_i/a_i$ 对两个 $i$ 相同。固定 $i$ 时，对共同支撑中任两项之指数差 $(e,f)$，
$$
                                a_i^e b_i^f\asymp1 .
$$
因为两位置下这两项的比值都趋于非零常数。于是 $e,f$ 非零异号，且 $-e/f>1$。若两组差不成比例，解对数的二元线性方程会使 $a_i,b_i$ 有界。故存在 $\alpha_i>1$，使共同支撑的所有项满足
$$
                            a+\alpha_i b=w_i .                       \tag{2}
$$
由 (1)，两个 $a_i$ 之比有界，两个 $b_i$ 之比也有界。于是 $\log b_i/\log a_i$ 有同一极限，故 $\alpha_1=\alpha_2$。

<a id="tangent"></a>

## 3　同一物理偏导足够

写 $e_1=(1,0)=p c+q d$。物理方向 $e_1$ 在 $A_{is}$ 所用的新坐标中平行于 $(c/g_s,d/h_s)$，与 $i$ 无关。若 $c,d$ 均非零，第一分量与第二分量之比的绝对值从 $s_0$ 到 $s_1$ 增长为无穷倍。再取子列，可选择其中同一个位置 $s$，使单位化后的方向趋向某一坐标轴，允许负号。有一分量为零时直接成立。

令 $\alpha=\alpha_1=\alpha_2$。由 (2)，对 $X>0$，
$$
               U_{is}(X,Y)=X^{w_i} U_{is}(1,Y/X^\alpha).
$$
单变量多项式 $U_{is}(1,t)$ 非零，在 $t=1$ 有某个有限重数 $\nu_i\ge1$。在 $(1,1)$ 附近，$U_{is}$ 等于 $(Y-X^\alpha)^{\nu_i}$ 乘一个光滑非零因子。对选择的极限轴方向求 $\nu_i-1$ 次偏导，所得函数在这条弧上有简单零。因为两轴对该弧都横截，求导后剩一次因子的系数沿一小段弧始终非零。

取 $r_i=\nu_i-1$。对归一化多项式沿上述单位方向作 $r_i$ 次导数，所得函数在紧邻域内按二阶导数一致收敛到相应极限，且与物理 $\partial_1^{r_i}C_i$ 在该坐标中只差非零倍数。隐函数定理给出两条实零弧，在同一个 $1-\rho\le X\le1+\rho$ 上二阶一致趋于 $Y=X^\alpha$。这一点也可直接由带上下边界符号和非零纵导数的一条窄带验证，再两次隐式求导。

极限弧的斜率严格递增，二阶导数严格为正。对充分后的反例，两条弧的斜率区间都包含 $\alpha$，在所取点都保持非零曲率。弧上坐标可取绝对值小于三。两份回到物理平面的线性部分只差非零倍数，故平行切线仍平行，非零曲率仍非零。得到结论，矛盾。$\square$

<a id="english"></a>

## English proof

Fix $B\ge1$ and put $N=2^{2\binom{B+2}{2}}+1$. Let $C_1,C_2$ be nonzero plane polynomials of degrees at most $B$, with zeros $\zeta_1,\zeta_2$. Let $p,q$ be independent plane vectors. At $N$ positions use positive $g_s,h_s$ and nonzero $\ell_{is}$ of fixed sign for each $i$, satisfying (1). Assume $X_{is}=g_s/|\ell_{is}|$, $Y_{is}=h_s/|\ell_{is}|$ and $Y_{is}/X_{is}$ all increase between positions by at least $H_0$. Form $A_{is}$ as in Section 1 with coefficient maximum $M_{is}$. There exist constants $H_0>1$ and $0<\epsilon<1/2$ depending only on $B$ such that if all $|A_{is}(1,1)|\le\epsilon M_{is}$, then at one common position the two boxes of Section 1 with $|x_i|,|y_i|\le3$ contain smooth zeros of $\partial_1^{r_i}C_i$, $0\le r_i<B$, with parallel tangents and nonzero curvature. The physical first coordinate is fixed in advance.

Otherwise take counterexamples with growth tending to infinity and relative values tending to zero. Pass to simultaneous coefficient limits $U_{is}$ of $A_{is}/M_{is}$. They are nonzero, have zero constant term and vanish at $(1,1)$. Find positions $s_0<s_1$ repeating the pair of supports. If $a_i,b_i$ are the growth factors of $X_{is},Y_{is}$ between these positions, every exponent difference $(e,f)$ on the repeated support satisfies $a_i^e b_i^f\asymp1$. Since $a_i,b_i,b_i/a_i$ diverge, both exponent differences are nonzero with $-e/f>1$. Independent differences are impossible by taking logarithms. Condition (1) makes the growth factors comparable across the two polynomials. Hence there is a common $\alpha>1$ with every support lying on a line $a+\alpha b=w_i$ at both positions.

Write $e_1=p c+q d$. Its direction in rescaled coordinates is parallel to $(c/g_s,d/h_s)$ for both polynomials. At one of the two positions along a subsequence the unit direction tends to a signed coordinate direction, since the absolute ratio of the components grows by an unbounded factor when both are nonzero. At that position $U_{is}(X,Y)=X^{w_i} U_{is}(1,Y/X^\alpha)$ near $(1,1)$. The univariate polynomial on the right is nonzero. If the root at one has multiplicity $\nu_i$, this gives a nonvanishing smooth factor times $(Y-X^\alpha)^{\nu_i}$. Both axes are transverse to the arc. Differentiating $\nu_i-1$ times along the limiting axis gives a simple zero on the arc.

Take $r_i=\nu_i-1$. The corresponding derivatives in the rescaled unit directions converge in $C^2$ on compact sets, and are nonzero scalar multiples of the physical derivatives in these coordinates. The implicit function theorem gives two real arcs converging in $C^2$ to $Y=X^\alpha$ over a common small interval about one. Both slope ranges therefore contain $\alpha$ and the curvatures stay nonzero. Returning to the plane uses linear maps differing by a scalar, so the tangents remain parallel and curvature nonzero. This contradicts the assumed counterexamples. $\square$
