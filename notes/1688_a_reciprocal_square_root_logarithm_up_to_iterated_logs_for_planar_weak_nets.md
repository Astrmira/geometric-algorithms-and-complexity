# 1688　平面一般凸集弱网上界节省平方根对数，容许二重对数幂

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [抽样和总费用](1678_a_power_of_the_logarithm_below_three_halves_in_planar_weak_nets.md#main) · [早段提取](1677_an_early_table_of_high_relative_density_and_a_finite_choice_of_coordinates.md#main) · [整图生成](1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md#main) · [高度](1687_anchoring_the_large_table_after_a_short_seed_construction.md#main) · [English proof](#english)

<a id="main"></a>

**定理。** 存在绝对常数 $C$，使每个有限支撑平面概率和 $R\ge2$ 都有一个弱 $1/R$-网，命中全部质量至少 $1/R$ 的凸集，大小至多
$$
         \boxed{O\!\left(
            \frac{R^{3/2}(\log\log(16R))^C}{\sqrt{\log(2R)}}\right).} \tag{1}
$$
特别地，对每个固定 $\delta<1/2$ 可取 $O_\delta(R^{3/2}/(\log(2R))^\delta)$。未得到没有二重对数损失的端点。与[此前的指数](1685_rescaling_the_final_block_and_a_larger_explicit_logarithmic_saving.md#main)相比，改进来自两件事。用全部早段旗方程约束种子，以及按抽样后两侧的实际上限来计算相对密度。$R$ 的主幂仍为 $3/2$。

## 1　重新计算早段的相对密度

在 [1678 命题 2](1678_a_power_of_the_logarithm_below_three_halves_in_planar_weak_nets.md#main) 保留 $D=n/t,\ m=\sqrt D,\ L=\log(2D)$，改取
$$
       l=\frac{\sqrt L}{(\log(2L))^A},\qquad
                       u=m/l,\qquad W_*=Du=m^3/l                     \tag{2}
$$
其中 $A$ 是充分大的固定常数。只讨论 $D$ 充分大，此时 $1\le l\le\sqrt L$。断言在同一批 $O(W_*\log(2L))$ 个预刺点后，未中行的总权仍小于 $W_*/2$。

若否，沿反例将配权减到 $W=W_*/2$。在 $t\le1024u$ 时可以全取，故只考虑 $t>1024u$。仍取 $\pi=u/t$、最近支配对与预列图表网。1678 第 1 节抽样只用 $u=m^{1-o(1)}\le m$、$u/(W/D)=2$，得至少 $c Wu$ 条旗，每行至多 $2u$ 项，梯形上限 $O(L)$，并有同样的人数转移及历史计数。**点至多 $2W_*$ 个，行至多 $3W$ 条。** 这两个数各自都含 $1/l$。

沿 1678 第 2 节用共同秩块名单，仍只漏 $O(m^4L^{-7}+m^3L^5)$ 条旗。每行从 $O(\log(2L))$ 个档中取最满的，低于档内最高点一半者每行至多再付 $O(L)$，再选一个高度比为 $1.005$ 的段。于是保留至少
$$
                            c'\frac{m^4}{l^2\log(2L)}                \tag{3}
$$
条旗。取相应最小高度 $H_i$，按高度排序。梯形历史界同 1678，任一半宽 $b$ 的仿射带和任一正整数 $a$，行内既在带内又有至少 $a$ 次高度不小于 $16b$ 的此前出现的标号至多 $O(mL/a+L)$ 个。

用 $m^3,m^3,m^4$ 归一化两侧规模及旗数为 $x,y,e$。去掉点度超过 $mL^4$ 的部分仍只付 $O(m^4L^{-5}+m^3L)$ 条。对任意子矩形有 [1677 第 2 节](1677_an_early_table_of_high_relative_density_and_a_finite_choice_of_coordinates.md#main) 的 $e\lesssim L^4(xy)^{3/5}$。置 $p=11/20$，最大化 $\Phi=e/(xy)^p$。由 (3) 和 $x,y\lesssim1/l$，
$$
       \Phi\gtrsim l^{-9/10}/\log(2L),\qquad
                 \Phi\lesssim L^4(xy)^{1/20}.                       \tag{4}
$$
因此 $xy\ge L^{-90},\ e\ge L^{-51}$，两侧各至少 $m^3 L^{-91}$。确实第一下界至少为常数乘 $L^{-9/20}/\log(2L)$，而 $20(4+9/20)=89$。只取一个横档的最大者即可。

## 2　保留整图的扩张

在第一次最大者上沿 1677 取五段。相对矩形界仍为 $(ab)^p$，其中 $a,b$ 是子集占两侧的比例。故有固定正比例的共同点在每段出现不低于平均点度的固定正比例次。该篇第 3 节只要求点数 $m^{3-o(1)}$ 和每段出现 $m^{1-o(1)}$ 次，其损失有 $m$ 的固定幂节省。保留早段及共同点上固定正比例的旗，再做同一最大化。因为分母只会减小，(4) 及其后的数量结论仍成立。

为明确应用范围，记早段误差与中段高度端点为 $\tau,H_-,H_+$，均在 1677 第 4 节归一后计算。图表名单仍按 $n/L^{105}$ 预列，因 $m^3 L^{-91}$ 的样本下界和 $\pi n\le m^3$ 已足够。取 [1676 定理 2](1676_cleaning_an_incidence_table_with_unrestricted_point_pair_multiplicity.md#main) 的 $C=100$，(4) 保证大小及旗数下限。由 1677 第 3、4 节和 1676 两轮清理，损失 $o(1)$ 比例的早段旗，保留双向割线表示。同行横距和共点斜率差均大于 $\xi$，并有
$$
 \begin{gathered}
 G\ge m^{1-o(1)},\quad w=\exp(-G/m^{0.0004}),\quad
 \log(1/\xi)\le G/m^{0.0001},\\
        \tau\le H_-e^{-G},\qquad H_+\le O(m^3)e^{-G},\qquad
                             \tau\le e^{-G}.                         \tag{5}
 \end{gathered}
$$
早段坐标模至多 $m^5$，中段每行的闭横窗长 $w$ 时至多有 $m^{0.002}$ 项。

**在清理后的图中再最大化一次 $\Phi$。** 其最大值至少为此前的 $1-o(1)$ 倍。仍有 (4) 和全部规模下限，且矩形比例条件恢复为精确的 $(ab)^p$。所有留下的点保有中段的原出现。设此图两侧大小 $N,J$，旗数 $E$，则 $N,J=m^{3+o(1)}$、最大度至多 $m^{1+o(1)}$，而
$$
       \frac{E}{(NJ)^{2/3}}=\Phi(xy)^{p-2/3}
         \gtrsim\frac{l^{-9/10}\,l^{7/30}}{\log(2L)}
         =\frac{l^{-2/3}}{\log(2L)}
         =L^{-1/3}(\log(2L))^{2A/3-1}.                              \tag{6}
$$
这里第二次用到了 $x,y\lesssim1/l$。没有把不平衡图缩成另一个最后才检查刚性的平衡图。

## 3　中段的非零行列式

取 $A$ 大到 $2A/3-1$ 严格超过 [1687 式 (2)](1687_anchoring_the_large_table_after_a_short_seed_construction.md#main) 所需的常数。由 (6)，该篇适用于这张表，令 $B=16m^6/\xi$。式 (5) 给出 $H\log B=o(G)$，其中 $H=O((1+\log\log(4m))^3)$ 是该篇的传播参数。可将全部点各移动至多 $H_-e^{-G/2}$，在同一标架内任意非零归一三点行列式模至少为 $\exp(-m^{o(1)})$。

只在这些点的原中段出现中，对每个点略去最早一半，仍将它们计为历史。总计剩下 $m^{4-o(1)}$ 次，某行有 $m^{1-o(1)}$ 项，每项已有 $m^{1-o(1)}$ 次高度至少 $H_-$ 的历史。任意半宽 $H_-/16$ 的仿射带只能含其中 $m^{o(1)}$ 项。行两端横距至少 $w$，必有中间项离两端的弦超过 $H_-/16$。相应三点行列式模至少 $wH_-/16$，又至多 $H_+/50$，后者由本行的窄带得到。

移动改变行列式至多 $O(m^5H_-e^{-G/2})=o(wH_-)$。故移动后仍非零。标架及逆的范数为 $B^{O(1)}$，归一后的模至多 $B^{O(1)}H_+\le e^{-G/2}$，矛盾。这证明 (2) 的预算断言。

## 4　总费用

置 $T=\lceil\log_2(2R)\rceil$。按 1678 第 3 节，档组参数 $B_0$ 为二次幂，$D\asymp R B_0^{1/4}, L\asymp T$。对 $B_0\le(\log(2L))^2$ 用 (2)，包括预刺点和短区间费用，合计至多
$$
             O\big(R^{3/2}T^{-1/2}(\log(2T))^{A+14}\big).
$$
其余组仍用原估计，连同初始费用共为 $O(R^{3/2}T^{-41/8}+R T^{41/4}+R^{5/4})$。子参数上限在 $[cR/T^3,R/2]$ 内，故对数因子之比一致为 $1+O_A(\log T/T)$，原有的递归系数余量足够。仍按该篇等量复制、微扰和有理权逼近。由此得到 (1)。$\square$

<a id="english"></a>

# A reciprocal square root logarithm up to iterated logarithms for planar weak nets

For every finitely supported planar probability and $R\ge2$, all convex sets of mass at least $1/R$ can be hit by
$$
                 O\!\left(R^{3/2}(\log\log(16R))^C/\sqrt{\log(2R)}\right)
$$
points with an absolute $C$. In particular every fixed saving exponent $\delta<1/2$ is admissible. The endpoint without the iterated-logarithm factor is not proved here. The leading power remains $3/2$.

**Sampling.** In [1678, Proposition 2](1678_a_power_of_the_logarithm_below_three_halves_in_planar_weak_nets.md#main) take $D=n/t,m=\sqrt D,L=\log(2D)$ and the budget (2) for a sufficiently large fixed $A$. For sufficiently large $D$, $1\le l\le \sqrt L$. We claim the same preliminary net of $O(W_*\log(2L))$ labels leaves total weight less than $W_*/2$. Otherwise reduce to $W=W_*/2$. Take all labels if $t\le1024u$, so assume the opposite. Use sampling probability $\pi=u/t$, the same marked dominated pairs and prelisted charts. The sampling argument in Section 1 of 1678 uses $u=m^{1-o(1)}\le m$ and $u/(W/D)=2$. It retains at least $cWu$ flags, at most $2u$ entries per row, the $O(L)$ trapezoid bound and the population and history estimates. Crucially the point and row counts are bounded by $2W_*$ and $3W$, respectively.

With the common rank-block lists of Section 2 of 1678 the omitted flags cost $O(m^4L^{-7}+m^3L^5)$. Take the fullest of $O(\log(2L))$ horizontal bins on each row. Removing terms below half its highest point costs $O(L)$ per row. Select among a bounded number of height bands of ratio $1.005$. This gives (3). Order rows by their lower heights. Among the entries of a row in any affine band of half-width $b$, at most $O(mL/a+L)$ have at least $a$ previous uses with height at least $16b$, by the same trapezoid history argument.

Normalize side sizes and edge counts by $m^3,m^3,m^4$ to obtain $x,y,e$. Removing point degrees above $mL^4$ still costs only $O(m^4L^{-5}+m^3L)$ flags. By [1677, Section 2](1677_an_early_table_of_high_relative_density_and_a_finite_choice_of_coordinates.md#main) every subrectangle has $e\lesssim L^4(xy)^{3/5}$. Maximize $\Phi=e/(xy)^p$ for $p=11/20$. The upper bounds $x,y\lesssim1/l$ and (3) give (4). Hence $xy\ge L^{-90}$ and $e\ge L^{-51}$, since $20(4+9/20)=89$. Each side has at least $m^3 L^{-91}$ labels. One can take a maximizer in a single bin.

**Preserving expansion.** The relative rectangle condition on the maximizer is $(ab)^p$ for side fractions $a,b$. Select five intervals as in 1677, obtaining a constant proportion of common points each occurring a constant fraction of the average point degree in every interval. Section 3 of 1677 requires only $m^{3-o(1)}$ points with $m^{1-o(1)}$ uses per interval and saves a fixed power of $m$ in its losses. Restrict to the early interval and common points retaining a constant proportion of flags. Maximize again. The denominator only decreases, so (4) and its size consequences persist.

Since the sample lower bound is $m^3 L^{-91}$ and $\pi n\le m^3$, the charts listed at threshold $n/L^{105}$ suffice. Take $C=100$ in [1676, Theorem 2](1676_cleaning_an_incidence_table_with_unrestricted_point_pair_multiplicity.md#main). The size assumptions follow from (4). By Sections 3 and 4 of 1677 and the two cleaning rounds of 1676 we lose a vanishing early flag fraction and obtain both secant representations and separation greater than $\xi$ on rows and pencils. In the normalized chart the error $\tau$, middle height endpoints $H_-,H_+$ and gap $G$ satisfy (5). Early coordinates have modulus at most $m^5$. Every closed horizontal window of length $w$ contains at most $m^{0.002}$ entries per middle row.

Maximize $\Phi$ once more on this cleaned graph. Its maximum retains at least $1-o(1)$ times the preceding value. This restores the exact rectangle condition, preserving (4) and all size bounds. Each remaining point keeps its original middle occurrences. Side sizes are $N,J=m^{3+o(1)}$ and the maximum degree is at most $m^{1+o(1)}$. Using $x,y\lesssim1/l$ again gives (6), namely
$$
                 E/(NJ)^{2/3}\gtrsim
                  L^{-1/3}(\log(2L))^{2A/3-1}.
$$

**Determinant.** Take $2A/3-1$ strictly larger than the constant required in [1687, equation (2)](1687_anchoring_the_large_table_after_a_short_seed_construction.md#main). Use that result on the whole graph with $B=16m^6/\xi$. Its propagation parameter $H$ is $O((1+\log\log(4m))^3)$, so $H\log B=o(G)$. All points can be moved by at most $H_-e^{-G/2}$ with every nonzero normalized determinant in one frame bounded below by $\exp(-m^{o(1)})$.

Among the original middle uses of these points discard the first half at each point, still counting them as history. Of the $m^{4-o(1)}$ remaining uses some row has $m^{1-o(1)}$, each with $m^{1-o(1)}$ prior uses at height at least $H_-$. Any affine band of half-width $H_-/16$ contains at most $m^{o(1)}$ of them. The horizontal span is at least $w$, and an interior term deviates from the extreme chord by more than $H_-/16$. Its three-point determinant has modulus at least $wH_-/16$ and at most $H_+/50$ by the row band. Movement changes it by $O(m^5 H_-e^{-G/2})=o(wH_-)$. It remains nonzero but has normalized modulus at most $B^{O(1)} H_+\le e^{-G/2}$, a contradiction. This proves the budget claim.

**Cost.** With $T=\lceil\log_2(2R)\rceil$ and dyadic group parameter $B_0$, Section 3 of 1678 has $D\asymp R B_0^{1/4}$ and $L\asymp T$. For $B_0\le(\log(2L))^2$ the new budget including preliminary points and short intervals totals $O(R^{3/2}T^{-1/2}(\log(2T))^{A+14})$. Larger groups and initial costs still total $O(R^{3/2}T^{-41/8}+RT^{41/4}+R^{5/4})$. The recursive upper parameters lie in $[cR/T^3,R/2]$, hence the logarithmic factor ratios are uniformly $1+O_A(\log T/T)$, preserving the strict recursion margin. Use replication, perturbation and rational approximation as in 1678. This proves (1).
