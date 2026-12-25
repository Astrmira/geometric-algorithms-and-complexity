# 1625　六维关联表中固定两点，三个公共超平面能否延拓到重对偶子空间

2026-12-25 UTC · 手册第 2 问 · [二至五维矩形](1620_the_sharp_density_only_rectangle_bound_for_real_point_hyperplane_incidences_through_dimension_five.md#main) · [三维延拓](1624_cutting_off_rich_lines_in_planes_and_three_flats.md#main) · [English proof](#english)

<a id="main"></a>
## 1　用同一个三次矩记录两侧的稀有事件

六维实射影点和超平面各有概率权，密度 $t$，最大全关联矩形的质量乘积为 $B$。设两侧每个顶点的关联度都在 $[c_0t,C_0t]$，且 $B\le\delta t^{9/2}$。令 $\tau$ 为独立两点的公共超平面质量。抽三张超平面，要求都经过这两点，这个事件的概率正是 $\mathbb E\tau^3$。

**定理。** 预先固定 $\kappa>0$。当 $\delta$ 足够小时，下列任一附加要求都能把概率降到 $\mathbb E\tau^3$ 的任意小比例。

* 三张超平面的对偶点张成一个质量至少 $\kappa t^{7/2}$ 的平面。
* 三个对偶点落在一个包含于公共超平面空间的三维子空间中，后者质量至少
$$
                       \kappa t^{5/2}\max(1,\tau/t^2)^{2/3}.
$$

第一个要求中对偶平面唯一，第二个要求中允许任意选取三维延拓。证明利用低维矩形界控制最大子空间，另对重直线从整张表计数。

<a id="english"></a>
# Two conditional extension estimates for six-dimensional incidence tables

**Abstract.** We sample two real projective points and three hyperplanes through both. If all complete incidence rectangles are small, the three dual points rarely span a heavy plane. Nor can they often be extended to a heavy three-flat at a threshold that depends on the common degree of the two points.

## 1. Normalization

Two finite sets of points and hyperplanes in real projective dimension six carry probability measures $\mu,\nu$. Merge coincident objects and discard objects of zero weight. Write $t$ for their incidence density and
$$
              B=\max_F \mu(F)\nu(F^*)
$$
for the largest complete rectangle, using projective duality. Here $F^*$ is the space of hyperplanes containing $F$. The formula follows by spanning the point side of any nonempty rectangle.

**Lemma 1.** For proving $B\gg t^q$ at any fixed $q>1$, we can suppose all positive-weight vertices on the two sides have degrees between $c_0 t$ and $C_0 t$, for positive constants depending only on $q$.

**Proof.** As in [Note 1620, Section 2](1620_the_sharp_density_only_rectangle_bound_for_real_point_hyperplane_incidences_through_dimension_five.md), maximize the incidence mass on a pair of subsets of masses $a,b$ divided by $(ab)^{1-1/q}$ and normalize there. Denote the new density by $t'$. Then $ab(t')^q\ge t^q$. A set of vertices of relative mass $z$ on one side carries at most $t'z^{1-1/q}$ of the normalized incidence mass, by maximality. Thus all vertices of degree above $K t'$ carry at most $t'K^{1-q}$ on that side. Remove both high-degree sets with $K$ large. Next iteratively remove vertices whose degree to the remaining opposite set is below $t'/8$, still in the normalized weights before any further rescaling. The last removals lose at most $t'/4$ together. At least $t'/2$ remains. Each remaining side has mass at least $1/(2K)$ because every remaining degree is at most $K t'$. Normalize again. The new density and all remaining degrees are within fixed factors of $t'$. Any rectangle found restores at least $ab/(4K^2)$ times its new mass. $\square$

Apply this normalization for $q=9/2$ and use $t,B$ for the resulting parameters. Assume $t>0$ and
$$
                B\le\delta t^{9/2},\qquad 0<\delta\le1.              \tag{1}
$$
Stars imply that every atom on either side is bounded by
$$
                     a=c_0^{-1}\delta t^{7/2}.                      \tag{2}
$$
All constants in what follows may depend on $c_0,C_0$.

## 2. Projecting a different flat for each partner

For independent $x,y$ sampled from $\mu$, let $D_{xy}=x^*\cap y^*$ and $\tau=\nu(D_{xy})$. Allow $x=y$. For $j=3,4$ let $L_j$ be the maximum mass of a projective $j$-flat inside $D_{xy}$.

**Lemma 2.** For $p_j=(j+4)/2$ and $z>0$,
$$
    \Pr_y[L_j\ge z\mid x]\ll B t^{p_j-1} z^{-p_j}.                  \tag{3}
$$
In particular, with $S_0=\mathbb E\tau^3\ge t^6$,
$$
 \mathbb E L_3^3\ll \delta^{6/7}t^6,\qquad
 \mathbb E\big[\tau^3{\bf1}_{\tau>t^{3/2}}\big]\ll\delta t^6.        \tag{4}
$$

**Proof.** Fix $x$ and normalize $\nu$ on $x^*$ of mass $d\asymp t$. For every eligible $y$ choose one witnessing $j$-flat. Project this finite list and the points in $x^*$ generically into projective dimension $j+1$. The chosen flats become hyperplanes, and membership of each input point in each chosen flat is preserved in both directions, by preserving the ranks of the flat and its span with one point. In particular a rectangle of the new table lifts to a rectangle of the original table, with the normalizing masses restored. If the eligible mass is $p>0$, apply [Note 1620, Theorem 1](1620_the_sharp_density_only_rectangle_bound_for_real_point_hyperplane_incidences_through_dimension_five.md) in dimension $j+1$ to obtain
$$
                          B\gg p d (z/d)^{p_j}.
$$
A generic affine chart may be used in that theorem. This proves (3).

For $j=3$ the tail is bounded by $\min(1,C\delta(t^2/z)^{7/2})$. Integrating the third moment gives the first bound of (4). For distinct $x,y$, $\tau=L_4$ and the tail is at most $C\delta t^{15/2}z^{-4}$. The diagonal has probability at most $a$ and $\tau\le C_0t$, so the same tail bound holds with another constant for all pairs. Summing the third moment above $t^{3/2}$ gives the second inequality. Finally $\mathbb E\tau\ge t^2$ by Cauchy–Schwarz on the degrees, so $S_0\ge t^6$. $\square$

## 3. Heavy spanned planes

On a finite real projective point measure of total mass $m$, atom bound $a$ and largest plane mass $P$, the product mass of ordered noncollinear triples whose plane has mass at least $s$ satisfies
$$
                           O(m^2 P + a m^3/s).                       \tag{5}
$$
For $s\le 4a$ this follows from $m^3$. For planes of mass $\asymp v$ with no line carrying more than half, [Note 1602, Theorem 1](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md) bounds their number by $C((m/v)^2+a m^3/v^4)$. Multiply by $O(v^3)$ and sum over doubling scales between $s$ and $P$. For the other planes choose a line of mass $b$ above half their mass. For a fixed line, a noncollinear triple has at least one sample off it. The planes have disjoint parts there, so the cost is at most $3(2b)^2m$. The weighted rich-line bound gives
$$
                    \sum_{b\ge s/2} b^2\ll m P+a m^2/s
$$
by the same summation, since the line masses are at most $P$. This proves (5).

Let $\mathcal I$ denote the event that three independent $\nu$-points $A,C,E$ all belong to $D_{xy}$. It has probability $S_0$.

**Theorem 3.** For fixed $\kappa>0$ and any $\xi>0$, if $\delta$ is small enough in (1), each of the following events together with $\mathcal I$ has probability at most $\xi S_0$.

1. The three dual points span a plane of mass at least $\kappa t^{7/2}$.
2. The three dual points lie in a three-flat inside $D_{xy}$ of mass at least
$$
                  h(\tau)=\kappa t^{5/2}\max(1,\tau/t^2)^{2/3}.       \tag{6}
$$

For the first assertion use (5) with $m=\tau$, $P\le L_3$ and $s=\kappa t^{7/2}$. The first term integrates to at most $C S_0^{2/3}(\mathbb E L_3^3)^{1/3}\ll\delta^{2/7} S_0$. For the second use $a/s\ll\delta/\kappa$. This proves the first assertion.

## 4. Heavy three-dimensional extensions

For $\tau>0$ normalize $\nu$ on $D_{xy}$. If $h=h(\tau)>\tau$ there is no such extension. Otherwise the normalized atom bound obeys
$$
                   \frac{a}{\tau}\left(\frac{\tau}{h}\right)^3
                                  \le C\delta/\kappa^3.              \tag{7}
$$
Let $b_{xy}$ denote the maximum line mass in $D_{xy}$ before normalization. When $b_{xy}\le\lambda h$, [Note 1624, Corollary 2](1624_cutting_off_rich_lines_in_planes_and_three_flats.md) bounds the conditional probability of an extension by $C(L_3/\tau+\lambda)$ for sufficiently small $\delta$. Multiply by $\tau^3$ and integrate. This costs $O((\delta^{2/7}+\lambda)S_0)$.

The exceptional lines can be counted globally. For any $l\ge2a$, the probability over $x,y$ that $b_{xy}\ge l$ is at most
$$
          C(l^{-1}+a l^{-3})(B/l)^2.                               \tag{8}
$$
There are at most $C(l^{-1}+a l^{-3})$ lines of mass at least $l$ by Note 1602. For each such line the possible $x,y$ are both in its dual flat, of mass at most $B/l$.

Use the scale $Z=1$ for $\tau\le t^2$ and $Z=2^i$ for $Zt^2/2<\tau\le Zt^2$, $i\ge1$. Take $l=2^{-2/3}\lambda\kappa t^{5/2} Z^{2/3}$, which is at least $2a$ for small $\delta$. Multiplying (8) by $(Zt^2)^3$ gives an upper bound
$$
                C_{\lambda,\kappa} t^6
                       (\delta^2 t^{3/2} Z+\delta^3 Z^{-1/3})
$$
for the exceptional contribution on this scale. The sum is $O_{\lambda,\kappa}(\delta^2 t^6)$ because $Z\le 2C_0/t$ for nonempty scales. Choose $\lambda$ small and then $\delta$ small. This proves the second assertion. $\square$
