# 1275　取整下界不增加维数就能移到同一球面，并给出 $(p,q)$ 和分数刺穿推论

2026-12-24 UTC · 手册第 2 问 · [协方差互补宽度](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main) · [空交余量](1006_quantitative_projection_and_empty_intersections_for_all_subsets.md#clearance) · [此前球面构造](1010_the_higher_dimensional_weak_net_lower_bounds_on_a_single_round_sphere.md#main) · [English proof](#english)

<a id="main"></a>

## 1　有一个严格凸二次坐标就够

**引理 1。** 考虑 $\mathbb R^d$ 中的有限点表，经过同一可逆仿射变换后写成
$$
                         (x,v,\|x\|^2).
$$
这里 $\dim x+\dim v=d-1$，$x,v$ 的各分量都可以重复，$x$ 维数为正。对表上任意有限份非空子集的凸包，只要全体坐标是以共同多项式分母给出的多项式大小有理数，标号数也是多项式大小，就能在 $S^{d-1}$ 上用一般位置有理点保住这些查询的横截数下界，且每个分子分母仍为多项式大小。多项式均指相对于同一个增长参数，$d$ 固定。

**证明。** 在新坐标上按 [1006 第 2 节](1006_quantitative_projection_and_empty_intersections_for_all_subsets.md#clearance) 清分母再缩回，取保住全部空交的逆多项式余量。选充分小的正有理数 $\delta$，为增长参数的固定大次幂的倒数。取
$$
       u=(\delta x/2,\delta^2 v/2),\qquad
        p(u)=\frac{(2u,1-\|u\|^2)}{1+\|u\|^2}\in S^{d-1}.
$$
在球面上方的整个环境空间施加可逆仿射变换
$$
                   (p_x,p_v,p_d)\longmapsto
                   (p_x/\delta,p_v/\delta^2,2(1-p_d)/\delta^2).
$$
所得为
$$
                 \frac{(x,v,\|x\|^2+\delta^2\|v\|^2)}{1+\|u\|^2}.
$$
逐坐标误差至多为 $\delta^2$ 乘某个固定多项式，取在余量的一半以内。因而任意球面构造的刺点集都能用同样数目的原刺点代替。

最后可在每个 $u$ 上独立作更小的逆多项式有理扰动。上述仿射变换的放大量为多项式，故仍可保住全部空交。球极参数化的任一开片不在仿射超平面内，所以各 $d+1$ 项的仿射行列式通分后都是非零多项式。用超过乘积总次数的格值数目逐变量避开所有零点，分母可取多项式大小。分式 $p(u)$ 仍逐点有多项式大小的分子与分母。$\square$

<a id="consequences"></a>

## 2　取整表的推论

固定 $s\ge1$，$d\ge D_s=(s^2+5s+2)/2$，$R$ 充分大。对 [1274 式 (2)](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#grid)，将 $x_1^2$ 换为所有对角项之和是可逆线性变换，其余坐标除去 $x$ 后并入 $v$。直接用引理 1，包括嵌入更高维后补的零。得到下列结果。

* 同一单位球面上的一般位置有理样本已经要求 $\Omega_s(R^{s+1})$ 个自由刺点。样本数 $\Theta_s(R^{s+1})$，每个分子分母用 $O_d(\log R)$ 位。这里查询仍为欧氏凸集，刺点可在整个空间。
* 另可用一般位置、凸位置的整点样本，各坐标 $O_d(\log R)$ 位。在球面样本上任意两点的严格暴露差为 $\|p-p'\|^2/2$，有逆多项式下界。在保空交和暴露的余量内近似到同一细网格，再清共同分母。一般位置也可保留，因为任何 $d+1$ 项只涉及固定个数的有理坐标，其非零行列式有逆多项式下界。这里同样可按 [1006](1006_quantitative_projection_and_empty_intersections_for_all_subsets.md#clearance) 的有限子式证明空交余量，只需每个子式中固定多个有理数的分母乘积，无需先取所有球面坐标的公分母。
* 两种样本都可使查询为满维凸多胞体，指定标号严格在内部，其余严格在外部。按暴露余量及空交余量给子集凸包加足够小的闭立方体。

对每个标号给权 $2/M^s$，分数横截数至多 $2(s+1)M\le R$。因而分数到整数刺穿的最坏间隙至少为 $\Omega_s(R^s)$。对 $p\ge q\ge d+1$、$p/q$ 充分大，代 $R=p/q$，有
$$
                           HD_d(p,q)=\Omega_s((p/q)^{s+1}).
$$
事实上任取 $p$ 个查询，样本关联总数至少为样本数的 $q$ 倍，故某个样本属于其中至少 $q$ 个。若要更多互异测试，可对各查询加不同的小立方体，保留全部空交。有限族所有空交保持时，任意新刺点都可由一个旧公共点代替，所以这些加强不损失下界。

<a id="english"></a>

## English proof

A finite list in fixed dimension $d$ admitting affine coordinates $(x,v,\|x\|^2)$ can be moved to $S^{d-1}$ without losing any piercing lower bound on designated subset hulls. Assume polynomial size and polynomially bounded rational coordinates with a common polynomial denominator. We can use general-position rational points with polynomially bounded individual numerators and denominators.

By [1006 §2](1006_quantitative_projection_and_empty_intersections_for_all_subsets.md#clearance) all empty intersections persist within a common inverse-polynomial margin. Take $u=(\delta x/2,\delta^2 v/2)$ for an inverse power $\delta$ and use the rational unit point $p(u)=(2u,1-\|u\|^2)/(1+\|u\|^2)$. Under the invertible affine change $(p_x,p_v,p_d)\mapsto(p_x/\delta,p_v/\delta^2,2(1-p_d)/\delta^2)$ its image is
$$
                (x,v,\|x\|^2+\delta^2\|v\|^2)/(1+\|u\|^2).
$$
The error is bounded by $\delta^2$ times a polynomial. Choose it below half the margin. Independent still smaller rational parameter perturbations preserve this property. Each $(d+1)$-tuple determinant has nonzero numerator polynomial since an open spherical patch spans the ambient space. Avoid their product on a grid with more values per coordinate than its polynomial total degree. The resulting rational heights are polynomial. Every new piercing point has an original common replacement.

In [1274 (2)](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#grid) replace $x_1^2$ by the sum of diagonal terms, an invertible change. Thus for $d\ge D_s=(s^2+5s+2)/2$ even general-position rational samples on one sphere can require $\Omega_s(R^{s+1})$ arbitrary piercing points, with sample size of that order and $O_d(\log R)$ bits per numerator and denominator. A separate integer version is possible in convex and general position with the same bit order. Spherical exposure gaps $\|p-p'\|^2/2$, nonzero fixed-order determinants and empty-intersection margins are all at least inverse polynomial. For the last assertion the proof of 1006 uses only boundedly many entries per minor, so separate denominators suffice. Round to a fine common grid and clear denominators. In either version small cube additions produce full-dimensional polytopes containing precisely the designated samples strictly inside while preserving empty intersections.

Weights $2/M^s$ on the samples give fractional piercing number at most $2(s+1)M\le R$, hence integrality gap $\Omega_s(R^s)$. For $p\ge q\ge d+1$ and large $p/q$ take $R=p/q$. Incidence counting forces $q$ of any $p$ queries to share a sample point, giving $HD_d(p,q)=\Omega_s((p/q)^{s+1})$. Use distinct small thickenings preserving all empty intersections if more queries are needed. $\square$
