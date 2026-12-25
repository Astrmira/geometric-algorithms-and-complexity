# 1629　实秩七矩阵的每个零位任意赋权，矩形紧指数仍为 $9/2$

2026-12-25 UTC · 手册第 2 问 · [完整关联](1626_the_sharp_zero_rectangle_exponent_for_real_matrices_of_rank_seven.md#main) · [有选择的关联](1627_selected_incidences_in_small_real_rank_and_conditional_extensions.md#main) · [平面内多子集的点对](1628_choosing_pairs_on_many_different_subsets_of_one_plane.md#main) · [English proof](#english)

<a id="main"></a>
## 1　从最大面积到最大选中质量

实矩阵的行、列各有概率权，在全部零位上另给任意 $[0,1]$ 内的系数，非零位置系数为零。系数对行列乘积测度的积分记作 $t$。

**定理。** 对实秩至多 $r$ 的矩阵，$3\le r\le7$，存在一张全零矩形，矩形内的系数积分至少为
$$
                              c_r t^{1+r/2}.
$$
若允许行列数自由变化，这个幂次是紧的。矩形可以包括系数为零的位置，但只计有正系数的部分。即使每个位置是否计费都由另一张任意表确定，也没有损失对数因子。

六维的困难在于，同一个几何平面被不同超平面使用时，选中的点可能完全不同。只按平面的总质量和密度分档会损失一项。第 1628 篇在单张平面上先合并被用过的点对，合并后的计数与对偶三维延拓阈值之间还差一个可求和的 $Z^{-1/30}$。

<a id="english"></a>
# Arbitrary entry weights on the zeros of a real rank seven matrix

**Abstract.** At real rank at most seven the sharp exponent $9/2$ for zero rectangles persists when any entries can be ignored and the others are individually weighted. A rectangle must consist of zeros but receives credit only for its selected weight. The proof uses different subsets of one plane without counting the plane separately for each subset.

## 1. The six-dimensional assertion

Use the selected real projective incidence table of [Note 1627, Section 1](1627_selected_incidences_in_small_real_rank_and_conditional_extensions.md), in dimension six. Let $t$ be the selected density and $B$ the largest selected mass in an ambient complete rectangle.

**Theorem 1.** We have $B\gg t^{9/2}$.

Pass to binary selections by splitting labels as in Note 1627. By its normalization, assume positive density and selected degrees in $[c_0t,C_0t]$. Suppose
$$
               B\le\delta t^{9/2},\qquad a=c_0^{-1}\delta t^{7/2},   \tag{1}
$$
so $a$ bounds the total weight at each location. For independent point labels $x,y$ and hyperplane labels $A,C,E$ put
$$
 \begin{split}
     D_{xy}&=S_x\cap S_y,\qquad \tau=\nu(D_{xy}),\\
     Q_{AC}&=S_A\cap S_C,\qquad w=\mu(Q_{AC}),\\
     T&=Q_{AC}\cap S_E,\qquad m=\mu(T).
 \end{split}
$$
All these are selected sets and masses. As in [Note 1626](1626_the_sharp_zero_rectangle_exponent_for_real_matrices_of_rank_seven.md), transpose and dualize if needed so that
$$
                S=\mathbb E\tau^3=\mathbb E m^2\ge\mathbb E w^3,
                  \qquad S\ge t^6,\qquad \mathbb E w\ll t^2.          \tag{2}
$$

## 2. Reductions on the triple side

If two hyperplane locations coincide, the contribution is at most $3a\mathbb E w^2$. For instance for $A,C$ at one location use $m\le\mu(S_A\cap S_E)$ and sum out $C$. For three distinct collinear dual locations with $A,C$ fixed, their line $l$ satisfies
$$
                       \int_{E\in l}m\,d\nu(E)\le B,
$$
since the selected edges counted here lie in $l^*\times l$. Using $m\le w$ gives a cost at most $B\mathbb E w$. Together these terms are $O(\delta S)$.

Fix $b>0$ small and $K$ large. Discard $m<bt^3$, and group the rest by
$$
             r\le m<2r,\qquad r=bt^3 R,\qquad R=1,2,4,\ldots .
$$
On each level discard $w>W=Kr/t$. As in (4) of Note 1626 these exclusions together cost at most $(b^2+C/(bK^3))S$.

Fix sufficiently small $\gamma>0$ as in [Note 1628, Lemma 1](1628_choosing_pairs_on_many_different_subsets_of_one_plane.md). If any line carries at least $\gamma r$ of $T$, then for fixed $A,C$ the number of possible lines is $O_\gamma((w/r)(1+a w/r^2))$ by [Note 1602](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md) applied on $Q_{AC}$. Each such line lies in $A\cap C\cap E$, since $a<\gamma r$ and the selected mass on it spans the line. By (3) of Note 1627 the possible $E$ have total weight at most $B/(\gamma r)$. Thus (5) of Note 1626 applies and the total is $O_{b,\gamma}((\delta+\delta^2)S)$.

## 3. A full three-dimensional intersection

Take an independent triple of dual locations. Write $J=A\cap C\cap E$ and $\Pi=J^*$. First suppose every plane carries at most half of $T$. Fix $A,C$ and use $\lambda=\mu|_{Q_{AC}}$ throughout. For each possible $J$ remove a plane of largest $\lambda$-mass in it, leaving a set $P_J$ of mass $\sigma(J)$. Then $\sigma(J)\ge r/2$ and
$$
                             \mu(T\cap P_J)\ge m/2 .
$$
Instead of all pairs in $T$ it suffices to charge four times the mass of pairs in $T\cap P_J$.

When $\nu(\Pi\cap D_{xy})\ge\kappa t^{7/2}$ for such a pair, its contribution over all triples and all scales is bounded using Theorem 2(1) of Note 1627, since the three selected hyperplanes belong to $D_{xy}$ and span $\Pi$. After multiplication by four the bound is $4\xi S$ for fixed $\kappa,\xi>0$ and sufficiently small $\delta$.

For the remaining pairs in a fixed $P_J$, possible $E$ have mass at most $\kappa t^{7/2}$ for each pair. By the strong moment of Note 1602,
$$
           \sum_{\sigma(J)\ge r/2}\sigma(J)^2
                \ll \frac{w^3}{r}(1+a w/r^2).
$$
The other contribution is therefore at most $C\kappa S(t^{7/2}/r)(1+aW/r^2)$ per scale. The sum is $O_b(\kappa(1+\delta K) S)$ as in (6) of Note 1626. The deletion inside $J$ makes the estimate independent of other selected subsets supported on the same $J$.

## 4. A common plane with many possible selections

For every remaining ordered triple choose one plane $F\subset J$ with $\mu(T\cap F)>m/2$. Let $H=F^*$. In the notation of Note 1628, the prescribed sets in the plane are the various $T\cap F$ for the same $A,C,r$. They have mass between $r/2$ and $2r$ and give at most $\gamma r$ to every line.

Color the ordered pairs by $Z=1$ if $\tau\le t^2$ and otherwise by the power of two $Z$ with $Zt^2/2<\tau\le Zt^2$. Since $Z\le 2C_0/t$, the condition $Z\le(r/a)^2$ holds by taking $\delta$ small. Also
$$
                     w a^2/r^3\le K a^2/(t r^2)\ll_b K\delta^2 .
$$
Thus Lemma 1 of Note 1628 applies to $\lambda$ and these colors. Since $m^2\le4r^2$, it suffices to bound the retained pair mass times a fixed absolute constant.

Pairs with $\tau>t^{3/2}$ cost $O(\delta S)$ by Theorem 2 of Note 1627. For
$$
                       h_Z=\kappa t^{5/2} Z^{2/3}
$$
the retained pairs with $\nu(H\cap D_{xy})\ge h_Z$ cost at most $\xi S$ before the constant multiplier, by Theorem 2(2) there. These uses are simultaneous over all scales: each ordered triple has just one level and one chosen plane, and each pair has one color.

For the other pairs, fix $A,C,r,Z,F$ and a retained pair $(x,y)$ in the union $U_F(Z)$ of Note 1628. All possible $E$ lie in $H\cap D_{xy}$ and have total weight below $h_Z$. We can consequently charge
$$
                          h_Z\sum_F(\lambda\times\lambda)(U_F(Z))   \tag{3}
$$
at these fixed $A,C,r,Z$, even though each $E$ had its own subset. Write $M_Z$ for the product mass of all pairs of this color under $\lambda$. By the same exchange of sampling order as in (8) of Note 1626,
$$
                            \mathbb E_{A,C}M_Z\le 2S/(Zt^2).
$$

Take $L=Z^{2/5}$ in Note 1628. For planes with residual mass at most $Lr$, its bound (2) and $w\le W$ bound the average of (3) by
$$
 C\kappa S t^{1/2}Z^{2/3+4/15-1}(1+aW Z^{1/30}/r^2)
     \ll_b \kappa S\left(t^{1/2}Z^{-1/15}
                          +\delta K R^{-1}Z^{-1/30}\right).          \tag{4}
$$
For larger residual mass use bound (3) of that lemma and $\mathbb E w^2\le S/t^2$, $\mathbb E w^3\le S$. This costs at most
$$
       C_b\kappa S\left(t^{1/2} Z^{2/3}
                              +\delta R^{-2} Z^{-2/15}\right).      \tag{5}
$$
Only $Z\le 2t^{-1/2}$ occur after the tail exclusion. Thus the first term of (5) summed over $Z$ is $O_b(\kappa S t^{1/6})$ per $R$. This absorbs the $O_b(\log(2/t))$ levels of $R$, as does $t^{1/2}$ in (4). All the other sums converge geometrically. This gives $O_b(\kappa(1+\delta K)S)$ including the constant from retention.

Choose $b$ small and $K$ large, then take $\kappa,\xi$ small and $\delta$ sufficiently small. The total is strictly less than $S$, a contradiction proving Theorem 1. $\square$

## 5. Entry weights at real rank at most seven

**Corollary 2.** Give the row and column indices of a real matrix of rank at most $p$, $3\le p\le7$, probability measures. Give each zero entry any coefficient in $[0,1]$ and each other entry coefficient zero. If the product average of the coefficients is $t$, some all-zero rectangle has coefficient integral at least
$$
                              c_p t^{1+p/2}.                         \tag{6}
$$
The exponent is sharp even if all zeros have coefficient one.

Use a factorization by vectors of length $p$. All-zero rows form one ambient rectangle and likewise all-zero columns. If either carries selected mass at least $t/4$, it suffices. Otherwise restore the normalizing masses after applying the geometric result on the remaining nonzero vectors as in Note 1626. Explicitly, if the remaining sides have masses $a_1,a_2$, their normalized density is at least $t/(2a_1a_2)$. Multiplying the bound there by $a_1a_2$ costs no power of $t$. For $p\le6$ use Theorem 1 of Note 1627. For $p=7$ use Theorem 1 here. Sharpness follows from [Note 1619](1619_a_balanced_lattice_table_with_no_rectangle_larger_in_order_than_a_star.md). $\square$
