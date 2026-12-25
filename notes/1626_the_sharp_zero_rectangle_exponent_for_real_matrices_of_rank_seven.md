# 1626　六维实点与超平面及实秩七矩阵，最大零矩形的紧指数为 $9/2$

2026-12-25 UTC · 手册第 2 问 · [匹配构造](1619_a_balanced_lattice_table_with_no_rectangle_larger_in_order_than_a_star.md#main) · [低维结果](1620_the_sharp_density_only_rectangle_bound_for_real_point_hyperplane_incidences_through_dimension_five.md#main) · [指定点对](1623_rich_planes_with_prescribed_pairs_and_a_weighted_degree_bound.md#main) · [条件延拓](1625_two_conditional_extension_estimates_for_six_dimensional_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>
## 1　主结论

给六维实点集与超平面族，两侧分别给概率权，记关联密度为 $t$。最大全关联矩形两边质量的乘积记作 $B$。

**定理。** 总有 $B\ge c t^{9/2}$。两侧基数自由时，这个幂次是紧的，等权例子已经达到。等价地，实秩至多七的矩阵，零位密度为 $t$ 时，总有质量至少 $c t^{9/2}$ 的全零矩形。

## 2　从二行交叠转到两点与三行

取两点的共同度和两行的共同度，选择三次矩较大的一侧作点侧。这样既可从点侧限制三张公共超平面的对偶延拓，也可从行侧限制两行交叠过大造成的损失。三个独立对偶点的公共零位在三维空间内。若其中一张平面承载了很多质量，就在这张平面上对点对的共同度取分位数。

* 分位数以下的点对负责把重对偶三维延拓交给第 1625 篇。
* 分位数以上的点对组成第 1623 篇要求的图。在每两行交集内只按图上点对付费，得到抵消延拓阈值增长的因子。

这里的紧阶针对实低秩表中的完整矩形。一般凸集弱网还需另外控制凸包的刺穿代价。

<a id="english"></a>
# The sharp zero rectangle exponent for real matrices of rank seven

**Abstract.** A finite real point-hyperplane incidence table in dimension six, with arbitrary probability weights on its two sides and incidence density $t$, contains a complete rectangle of product measure at least $ct^{9/2}$. This is sharp even for uniform weights when the two sizes are free. We orient the table by the larger cubic moment of common degrees. On a plane carrying many common points of three hyperplanes, a quantile of pair degrees permits two different counts of the same plane.

## 1. Statement and orientation

**Theorem 1.** For real points and hyperplanes in affine or projective dimension six, give each side a probability measure. If independent samples are incident with probability $t$, then there is an all-incidence rectangle of product measure
$$
                               B\ge c t^{9/2}.                        \tag{1}
$$
Here $B$ denotes the maximum such product. With the two cardinalities free the exponent is optimal.

It suffices to prove the projective assertion for positive density. Use [Note 1625, Lemma 1](1625_two_conditional_extension_estimates_for_six_dimensional_incidence_tables.md) to arrange that all degrees are between $c_0 t$ and $C_0 t$, where we keep the notation for the resulting table. Suppose to the contrary that
$$
                  B\le\delta t^{9/2},\qquad
                  a=c_0^{-1}\delta t^{7/2}.                          \tag{2}
$$
All individual masses on either side are at most $a$ by taking stars. Throughout, $\delta>0$ can be taken sufficiently small, independently of the density.

Write $\mu,\nu$ for the two probabilities and $x,y$ and $A,C,E$ for independent samples of points and hyperplanes, respectively. Put
$$
    \tau=\tau_{xy}=\nu(x^*\cap y^*),\quad
    w=w_{AC}=\mu(A\cap C),\quad m=m_{ACE}=\mu(A\cap C\cap E).
$$
Dualize the whole problem if necessary to have
$$
         S=\mathbb E\tau^3=\mathbb E m^2\ge\mathbb E w^3,\qquad
         S\ge t^6,\qquad \mathbb E w\ll t^2.                         \tag{3}
$$
The identity counts two points incident to three hyperplanes. The last two inequalities follow from the first two degree moments on the two sides. We bound the same incidence event by a small fraction of $S$.

## 2. Initial exclusions

Triples with a repeated dual point contribute at most $3a\mathbb E w^2\le 3a S^{2/3}$. For three distinct collinear dual points, the common point mass is $w$, and for given $A,C$ with $w>0$ the third dual point has available mass at most $B/w$ on their line. This costs at most $B\mathbb E w$. Both contributions are $O(\delta S)$.

Fix a small constant $b>0$. Discard $m<bt^3$ at cost at most $b^2S$. Group the remaining independent triples by
$$
              r\le m<2r,\qquad r=bt^3 R,\quad R=1,2,4,\ldots .
$$
At each scale discard triples with $w>K r/t$ for a large constant $K$. Their contribution is at most
$$
                  4r^2 S(t/(Kr))^3=\frac{4S}{b K^3 R}.              \tag{4}
$$
Thus $w\le W=K r/t$ in all remaining terms. The first two hyperplanes are fixed in this order whenever we count extensions. We do not reorder them by their common degree.

Let $J=A\cap C\cap E$, a projective three-flat. Take a fixed small constant $\gamma>0$, at most one quarter of the constant $\beta$ of [Note 1623, Theorem 1](1623_rich_planes_with_prescribed_pairs_and_a_weighted_degree_bound.md). Deal first with any $J$ containing a line of mass at least $\gamma r$. For fixed $A,C$, [Note 1602, Theorem 1](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md) gives at most
$$
                    C_\gamma (w/r)(1+a w/r^2)
$$
such lines in $A\cap C$, since $a\le\gamma r/2$ for small $\delta$. The mass of $E$ containing any one line is at most $B/(\gamma r)$. Multiplying by $4r^2$ and averaging gives at most
$$
                  C_\gamma B(\mathbb E w+a S^{2/3}/r^2).             \tag{5}
$$
The first term summed over the $O_b(\log(2/t))$ scales is $O_{b,\gamma}(\delta S)$ since $t^{1/2}\log(2/t)$ is bounded. The sum of the second is $O_{b,\gamma}(\delta^2 S)$ by $S^{1/3}\ge t^2$.

## 3. Common mass spread over a three-flat

Suppose every plane in $J$ has mass at most $m/2$. Let $\Pi=J^*$, the plane spanned by $A,C,E$ in the dual space. Fix a small constant $\kappa>0$. The contribution from $\nu(\Pi)\ge\kappa t^{7/2}$ over **all** scales is at most $\xi S$ for arbitrarily small fixed $\xi>0$ once $\delta$ is small. Indeed $x,y\in J$ imply $\Pi\subseteq x^*\cap y^*$, so [Note 1625, Theorem 3(1)](1625_two_conditional_extension_estimates_for_six_dimensional_incidence_tables.md) applies.

For the remaining triples, fix $A,C$. There are at most $C(w/r)^3(1+a w/r^2)$ possibilities for $J$ by Note 1602, since the residual mass is at least $r/2$. The possible $E$ for each such $J$ have total mass at most $\kappa t^{7/2}$. Hence the contribution on this scale is at most
$$
  C\kappa S\frac{t^{7/2}}r\left(1+\frac{aW}{r^2}\right)
      \ll_b \kappa S\left(\frac{t^{1/2}}R+
                                     \frac{\delta K}{R^2}\right).    \tag{6}
$$
This is summable. It remains to handle concentration on a plane.

## 4. A quantile within the common plane

For each remaining ordered triple choose one plane $F\subset J$ with $\mu(F)>m/2$. Write $H=F^*$, a dual three-flat containing $A,C,E$. By the line exclusion, every line in $F$ carries at most $2\gamma$ times the mass of $F$.

Let $\epsilon$ be as in Note 1623 and choose a constant $0<\theta<\epsilon/2$. Under two independent samples from $\mu$ conditioned on $F$, let $z_F$ be the smallest value with
$$
                 \Pr[\tau_{xy}\le z_F\mid x,y\in F]\ge\theta .
$$
Strictly below $z_F$ the probability is at most $\theta$. This choice depends only on the plane. Put $Z=1$ when $z_F\le t^2$, and otherwise let $Z$ be the power of two satisfying $Zt^2/2< z_F\le Zt^2$. Use the threshold
$$
                           h_Z=\kappa t^{5/2} Z^{2/3}.               \tag{7}
$$

If $\nu(H)\ge h_Z$, the pairs in $F$ with $\tau_{xy}\le z_F$ account for at least $\theta m^2/4$ of product mass. For every such pair, $H$ is contained in $x^*\cap y^*$ and has mass at least the threshold (6) of Note 1625. Thus Theorem 3(2) there bounds the total contribution of these triples by $4\xi S/\theta$. There is only one chosen plane per ordered triple. No multiplicity of possible extensions enters this charge.

## 5. Counting with the other side of the quantile

Assume $\nu(H)<h_Z$. For each $Z$ give the point set the graph whose edges are the distinct pairs satisfying $\tau_{xy}\ge Zt^2/2$ if $Z>1$. For $Z=1$ use all distinct pairs. The nonedge fraction in a chosen plane of this class is at most $\theta+2a/r\le\epsilon$ for small $\delta$, including the diagonal. For fixed $A,C$ let $M_{AC}(Z)$ be the product mass of ordered edges within $A\cap C$. Then
$$
    \mathbb E_{A,C} M_{AC}(Z)
         =\mathbb E_{x,y}{\bf1}_{xy\ {\rm edge}}\tau_{xy}^2
         \le \frac{2S}{Zt^2}.                                       \tag{8}
$$
For $Z=1$ use $\mathbb E\tau^2\le S^{2/3}\le S/t^2$. For the other levels use the edge threshold.

Apply Note 1623 to the measure restricted to $A\cap C$. Every candidate $F$ has mass at least $r/2$, and the line and graph hypotheses hold. The number of such planes times $r^2$ is at most
$$
                   C M_{AC}(Z)\left(1+\frac{aW}{r^2}\right).
$$
Given a plane, all possible $E$ belong to $H$ of mass below $h_Z$. Multiply by $4h_Z$, average and use (8). The cost for $(R,Z)$ is
$$
          O_b\left(\kappa S Z^{-1/3}
                   \left(t^{1/2}+\frac{\delta K}{R}\right)\right).    \tag{9}
$$
The $Z$ series converges. The first term costs $O_b(\kappa S)$ even after summation in $R$, again because $t^{1/2}\log(2/t)$ is bounded. The second costs $O_b(\kappa\delta K S)$.

Choose $b$ small, $K$ large, then $\kappa,\xi$ small and finally $\delta$ sufficiently small for all preceding bounds. Equations (4)–(9) and the exclusions give a total strictly below $S$, contradicting (3). This proves (1). The balancing construction in [Note 1619, Theorem 1](1619_a_balanced_lattice_table_with_no_rectangle_larger_in_order_than_a_star.md) with $d=6$ proves sharpness. Its bounded ratios of successive scales permit any sufficiently small prescribed lower threshold on the density. $\square$

## 6. Rank seven

**Corollary 2.** If a real matrix of rank at most seven has zero density $t$ under a product probability measure on its indices, some all-zero rectangle has product measure at least $ct^{9/2}$. The exponent is sharp even for uniform measures.

Factor the entries as scalar products of vectors of length seven. All-zero rows or columns of mass at least $t/4$ give the conclusion. Otherwise delete all such rows and columns and normalize, keeping at least half the original zero mass. The remaining nonzero vectors represent projective points and hyperplanes. Apply Theorem 1 and restore the removed masses. Conversely, evaluate affine equations of the hyperplanes of Note 1619 on its points. This gives rank at most seven and exactly the required zero pattern. $\square$
