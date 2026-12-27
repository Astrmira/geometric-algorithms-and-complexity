# 1828　曲率只在样本点受约束，允许每次查询另画一条非代数曲线

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [斜率清单](1827_slope_scales_about_arbitrary_site_centres_on_approximately_straight_rows.md#main) · [按曲率刺穿](1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md#main) · [平面分块](1535_splitting_weighted_rich_lines_into_disjoint_plane_blocks_and_individual_lines.md#main) · [逐线方程](1539_a_four_thirds_weak_net_with_independent_algebraic_rules_on_the_lines.md#main) · [核验](../experiments/handbook_20261223/slope_scales_and_local_curvature.py) · [English proof](#english)

<a id="main"></a>

## 1　输入与结论

有限个互异的源点 $p\in\mathbb R^M$ 各有质量 $\mu_p>0$ 和固定平面像 $z_p$。总质量至多一，$w=\max\mu_p$。给定 $R\ge2$，考虑任意多份凸集查询。每份查询包含一批标号的像，这批标号总质量至少 $1/R$，源点在一条直线 $\ell$ 上。可以反复使用同一条线，每次任选标号。

各次所选平面像共线，或者在某条 $C^2$ 图像 $y=g(x)$ 上，图像区间包含所选横坐标，$g''$ 处处非零。采用以下两种条件之一，常数 $C,D$ 固定。

1. $|g''|$ 在本次横区间上最大最小比至多 $C$。
2. 图像为描述复杂度至多 $D$ 的半代数图像。

可逐查询混用，也可从固定有限套平面坐标中选一套。第一种图像无须有代数方程。

**逐点规则。** 在每个仿射二维平面 $\Pi$ 内给方向选一个仿射斜率坐标 $s$，使平面中所有源点对的方向有限。对每个 $p\in\Pi$ 预先给一个总次数至多 $d$ 的实多项式 $P_{p,\Pi}(S,W)$。允许有限套像坐标各用一份。对任一非直线图像见证，在包含 $\ell$ 的每个这样的平面中，每个所选标号要求存在 $u\ne0$ 满足
$$
 \begin{gathered}
          P_{p,\Pi}(s,u)=0,\qquad P_{p,\Pi}(s,W)\not\equiv0,\\
          K^{-1}|u|\le |g''(x_p)|\le K |u| ,                       \tag{1}
 \end{gathered}
$$
$s$ 为 $\ell$ 的斜率，$K\ge1$ 固定。$d\ge1$ 固定。规则可随平面和点完全更换。只需在实际所用的方向及标号检查 (1)。源空间维数为一时先嵌入二维。

**定理。** 记 $L=\ln(2R)$。若源点共面，横截数为
$$
                   O\big(R\exp(O(\sqrt L))\big).                   \tag{2}
$$
特别地，对第一类图像和 $w\le R^{-1-\eta}$，$\eta>0$ 固定，(2) 可改为 $O_\eta(R L^6)$。任意维源点的横截数为
$$
                   \boxed{\quad O(R^{4/3}).\quad}                  \tag{3}
$$
若 $w\le1/(256R)$，另有对每个固定 $0<\alpha\le1$ 的界
$$
                        O_\alpha(R^{1+\alpha}+w^2R^4).             \tag{4}
$$
常数允许依赖上述固定参数及坐标套数，与源维数无关。等权门槛 $k=N/R$ 时 (4) 的第二项为 $R^2/k^2$。

例如，源直线上用仿射参数，平面弧在每个所取源点的速度、加速度分别为 $L_p v,Q_p(v)$，其中 $v$ 为源速度，$L_p$ 线性，$Q_p$ 齐次二次，横向速度不为零。用平面基写 $v=\lambda(e_1+s e_2)$，记 $V=e_1+s e_2$。可取
$$
          P_{p,\Pi}(s,W)=(L_pV)_x^3 W-\det(L_pV,Q_p(V)) .          \tag{5}
$$
图像二阶导数使 (5) 为零，$\lambda$ 已消去。这取消了 [1824](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#main) 对方向高度的要求，也无需任何方向覆盖正比例样本。此处 (3) 的代价高于该篇短整数方向的界。

## 2　先在一个平面内预测二阶导数

[1823](1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md#main) 的两种刺穿估计适用于正质量，总质量至多一，门槛 $1/R$，清单长度统一至多 $A$。确实，给每个标号向下取整为 $\lfloor n\mu_p\rfloor$ 份副本，取 $n$ 大到总损失小于 $n/(4R)$ 份，必要时补任意空清单标号至 $n$ 份。门槛改为 $\lfloor n/(2R)\rfloor$ 即可。第一类中该篇用的变化倍数二可换成 $C$。具体地，式 (4) 的系数 4 换为 $4C$，内弦距至多 $C2^j$ 乘两横差之积，外弦距至少 $2^j/(2C)$ 乘相应乘积。等分段数取大于 $32C^2$ 即可。于是该类费用为 $O_C(R(1+A)L^3)$，第二类为 $O_D(R(1+A)\exp\sqrt{(\ln 2)L}\,L^{18})$。

对共面源点，在所给坐标用 [1827 第 3 节](1827_slope_scales_about_arbitrary_site_centres_on_approximately_straight_rows.md#main)，令 $\rho=1/(4R)$，按该节指定的更小容差用式 (4) 选 $\sigma,H$。质量大于 $\sigma$ 的标号先取其平面像，费用至多 $1/\sigma=R\exp(O(\sqrt L))$，并将这些标号移出。未命中查询仍有完整的见证。由该篇式 (9) 与 (1)，每标号仅需 $\exp(O(\sqrt L))$ 个二阶导数绝对值的二进档。每份查询至多略去 $\rho$ 质量后，余项均在各自清单内。余下至少 $3/(4R)$ 的质量仍在原图像上，故由上一段得 (2)。若 $w\le R^{-1-\eta}$，用该篇常数 $H$ 的版本（指数可取 $\eta/2$），无需预取重标号，清单长度为 $O_\eta(L^3)$，得第一类的加强。

这里同一源直线上的不同查询无需共享图像，(1) 在同一点甚至可能每次用不同的根。

## 3　只按本线所带的质量支付单线费用

设 $w\le1/(256R)$，取 $\delta=1/(4R)$。用 [1535 定理 1](1535_splitting_weighted_rich_lines_into_disjoint_plane_blocks_and_individual_lines.md#english)。每条有资格的线可用至多一个平面块，另有单线表 $E_\ell$，除此之外漏掉质量小于 $\delta$。平面块之间标号不交。每份见证至少有一份表贡献 $\ge\delta$ 质量，只需分别处理。

对质量 $b\ge\delta$ 的平面块，在块内归一化并用 (2)，参数取 $2b/\delta$。包含所分配直线的平面可在分块后再读其预定规则。对质量 $b\ge\delta$ 的单线表也用 (2)，任选一个包含本线的平面。两者费用均至多 $O_\alpha((b/\delta)^{1+\alpha})$。平面块这笔和为 $O_\alpha(\delta^{-1-\alpha})$。单线表允许重叠，按 1535 式 (2) 其和为 $O_\alpha(\delta^{-1-\alpha}+w^2/\delta^4)$。得 (4)。

取 $\alpha=1/3$，先纳入质量大于 $R^{-4/3}/256$ 的点的平面像，费用 $O(R^{4/3})$。移去这些标号后 (4) 给出的费用同阶，得 (3)。$\square$

**区别与边界。** [1539](1539_a_four_thirds_weak_net_with_independent_algebraic_rules_on_the_lines.md#main) 已对逐线代数方程给出 (3)，无需 (1)。这里放宽为只约束所选标号处曲率的量级，允许非代数图像和同线不同图像，代价是逐点的方向规则。它们有不同适用条件。一般凸集的见证未必有这样的源直线或逐点规则，本文没有改动一般上界。

---

<a id="english"></a>

# 1828　Piercing with local algebraic curvature rules and no common curve family

Distinct finite source sites $p\in\mathbb R^M$ have positive masses $\mu_p$ of sum at most one and fixed planar images $z_p$. Write $w=\max\mu_p$ and let $R\ge2$. Each convex query contains the images of some labels of total mass at least $1/R$ on a source line $\ell$. The same line may be used repeatedly with different subsets.

The selected images are collinear or lie on a $C^2$ graph $y=g(x)$ over their horizontal range, with nonvanishing $g''$. Each graph either has maximum to minimum ratio of $|g''|$ at most a fixed $C$, or is semialgebraic of description complexity at most a fixed $D$. The graph may change for each query. A fixed finite number of planar coordinate systems is allowed. In the first case no algebraic description of the graph is needed.

**Local rule.** In every affine two-plane $\Pi$ choose source coordinates making all directions determined by pairs of its sites nonvertical. At each $p\in\Pi$ prescribe a real polynomial $P_{p,\Pi}(S,W)$ of total degree at most $d$, separately for each image coordinate system if necessary. For every graph witness, in each such plane containing $\ell$, require at each selected label a nonzero $u$ with
$$
 \begin{gathered}
        P_{p,\Pi}(s,u)=0,\qquad P_{p,\Pi}(s,W)\not\equiv0,\\
            K^{-1}|u|\le |g''(x_p)|\le K |u| ,                      \tag{1}
 \end{gathered}
$$
where $s$ is the slope of $\ell$ and $d,K\ge1$ are fixed. Only used flags need satisfy the rule. All coefficients can vary with the plane and site. Embed one-dimensional sources in two dimensions first.

**Theorem.** Write $L=\ln(2R)$. For coplanar sources the piercing number is
$$
                          O(R\exp(O(\sqrt L))).                     \tag{2}
$$
For graphs of the first kind with $w\le R^{-1-\eta}$ and fixed $\eta>0$ one can use $O_\eta(RL^6)$. For arbitrary source dimension the bound is
$$
                                 O(R^{4/3}).                        \tag{3}
$$
If $w\le1/(256R)$ there is also, for any fixed $0<\alpha\le1$, the bound
$$
                           O_\alpha(R^{1+\alpha}+w^2R^4).           \tag{4}
$$
Constants may depend on the fixed data and number of coordinate systems. For equal weights and threshold $k=N/R$, the second term is $R^2/k^2$.

For instance suppose an affinely parametrized source line with velocity $v$ has a planar arc with velocity and acceleration $L_pv,Q_p(v)$ at every selected site, $L_p$ linear and $Q_p$ homogeneous quadratic, with nonzero horizontal velocity. Write $v=\lambda(e_1+s e_2)$ in the plane basis and set $V=e_1+s e_2$. Then one can use
$$
             P_{p,\Pi}(s,W)=(L_pV)_x^3W-\det(L_pV,Q_p(V)).          \tag{5}
$$
The graph second derivative is a root, as the common speed factor cancels. The direction height assumption of [1824](1824_projective_tangents_of_bounded_height_on_curves_in_arbitrary_dimension.md#english) and any positive lower bound on direction popularity are absent. Bound (3) is correspondingly weaker than the bound for short integer directions there.

**Proof in a plane.** The two piercing estimates in [1823](1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md#english) apply to masses of sum at most one with threshold $1/R$ and uniform list bound $A$. Replace sites by $\lfloor n\mu_p\rfloor$ copies for $n$ large enough to lose less than $n/(4R)$ copies, padding to $n$ with dummy labels of empty lists. Use threshold $\lfloor n/(2R)\rfloor$. To replace the graph variation factor two there by $C$, change the coefficient in its shift (4) from 4 to $4C$. The inner chord gap is at most $C2^j$ times the product of horizontal differences, the outer at least $2^j/(2C)$ times the corresponding product. More than $32C^2$ equal subintervals suffice. The costs are $O_C(R(1+A)L^3)$ in the first case and $O_D(R(1+A)\exp\sqrt{(\ln 2)L}\,L^{18})$ in the second.

In the source plane apply [1827, Section 3](1827_slope_scales_about_arbitrary_site_centres_on_approximately_straight_rows.md#english) with $\rho=1/(4R)$ and its choice (4) of $\sigma,H$ at the smaller tolerance specified there. Take the images of sites heavier than $\sigma$ at cost $1/\sigma=R\exp(O(\sqrt L))$ or less and remove these sites. Unhit queries keep their witnesses. By (9) of that note and (1) every site needs only $\exp(O(\sqrt L))$ dyadic bins of absolute second derivatives. Each query retains mass at least $3/(4R)$ of its witness with correct lists. This proves (2). When $w\le R^{-1-\eta}$ use constant $H$ with exponent $\eta/2$ for sufficiently large $R$. No heavy sites need removal and the list length is $O_\eta(L^3)$, proving the stronger first case.

**Individual line costs.** For $w\le1/(256R)$ take $\delta=1/(4R)$. By [1535, Theorem 1](1535_splitting_weighted_rich_lines_into_disjoint_plane_blocks_and_individual_lines.md#english), each eligible line can use at most one planar block and its own sublist $E_\ell$, leaving mass less than $\delta$ uncovered. Planar blocks have disjoint labels. Every witness contributes mass at least $\delta$ in one of these lists.

For each planar block of mass $b\ge\delta$ normalize within the block and use (2) with parameter $2b/\delta$. Its plane contains the lines assigned to it. Do the same for each individual line list of mass $b\ge\delta$ in any plane containing the line. The cost in both cases is $O_\alpha((b/\delta)^{1+\alpha})$. The sum for planar blocks is $O_\alpha(\delta^{-1-\alpha})$. Individual lists may overlap, but (2) of 1535 bounds their sum by $O_\alpha(\delta^{-1-\alpha}+w^2/\delta^4)$, giving (4).

Finally take the images of all sites heavier than $R^{-4/3}/256$ at cost $O(R^{4/3})$. On the remaining sites (4) with $\alpha=1/3$ has the same order, proving (3). $\square$

[1539](1539_a_four_thirds_weak_net_with_independent_algebraic_rules_on_the_lines.md#english) already gives (3) for individual algebraic line equations without (1). Here only curvature magnitudes at selected sites are constrained, allowing nonalgebraic graphs and multiple graphs per line with the local direction rule. General convex queries need not admit these source lines or local rules. The general upper bound is unchanged.
