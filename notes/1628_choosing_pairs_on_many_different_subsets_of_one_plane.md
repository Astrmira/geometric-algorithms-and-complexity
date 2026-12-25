# 1628　同一平面可有许多不同子集，按点对方向只付一次

2026-12-25 UTC · 手册第 2 问 · [按邻居计数](1623_rich_planes_with_prescribed_pairs_and_a_weighted_degree_bound.md#main) · [残余矩](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md#main) · [English proof](#english)

<a id="main"></a>
## 1　把不同子集的费用放回同一个平面

在点集上把有序点对按任意方式分成 $Z=1,2,4,\ldots$ 各档，最高档不超过 $(r/\omega)^2$。在每张平面 $F$ 上可指定许多质量约 $r$ 的子集，要求每份子集都不集中在一条线上。先从 $F$ 删掉全平面最重的一条直线，剩余质量记为 $\sigma(F)$。

**定理。** 每份子集都可保留质量至少 $c r^2$ 的有序点对。若 $M_Z$ 是第 $Z$ 档全部点对的乘积质量，则对每个 $L\ge1$，在 $\sigma(F)\le Lr$ 的平面上，将同一平面各子集保留的第 $Z$ 档点对先取并、再对各平面求和，结果至多
$$
                 C L^{2/3} M_Z
                       \left(1+\frac{\omega w Z^{1/30}}{r^2}\right).
$$
其中 $w$ 是总质量，$\omega$ 是单个位置的质量上限，假定 $\omega\ll r$，$w\omega^2\le r^3$。平面上可另选子集的数目不进入结果。对 $\sigma(F)>Lr$ 的平面则用另一项不依赖 $M_Z$ 的估计。

<a id="english"></a>
# Choosing pairs on many different subsets of one plane

**Abstract.** Each of many subsets of a plane may use its own pairs, subject to prescribed pair classes. We retain a constant fraction on every subset while controlling the union within each plane. The estimate uses a cap on the mass of a direction seen from one sample, followed by a weighted count in the space of directions.

## 1. The selection lemma

Let a finite list of real point labels have measure $\lambda$ of total mass $w$, with mass at any one location at most $\omega$. Allow repeated locations. Color ordered pairs arbitrarily by the powers of two $1\le Z\le(r/\omega)^2$ and write $M_Z$ for the product mass of color $Z$. For a plane $F$ delete a fixed line of maximum $\lambda$-mass in it, leaving a set of labels $P_F$ of mass $\sigma(F)$. At each of finitely many planes specify any finite collection of subsets $T$ of its labels. Assume
$$
 \begin{gathered}
       r/2\le\lambda(T)\le 2r,\qquad
       \lambda(T\cap l)\le\gamma r\quad\text{for every line }l,\\
       \omega\le c r,\qquad w\omega^2\le r^3,                        \tag{1}
 \end{gathered}
$$
where $c,\gamma$ are sufficiently small absolute constants.

**Lemma 1.** One can retain for each $T$ a set of ordered pairs from $T\cap P_F$, of distinct locations and of product mass at least $c' r^2$. For a fixed plane $F$ write $U_F(Z)$ for the union of all its retained pairs of color $Z$. For every $L\ge1$ the same choices satisfy
$$
 \sum_{F:\,\sigma(F)\le Lr}(\lambda\times\lambda)(U_F(Z))
     \ll L^{2/3} M_Z(1+\omega w Z^{1/30}/r^2),                     \tag{2}
$$
$$
 \sum_{F:\,\sigma(F)> Lr}(\lambda\times\lambda)(U_F(Z))
     \ll w^2(1+\omega w/(Lr)^2).                                   \tag{3}
$$
In (3) one can even sum the left side over all colors. Indeed it is bounded by the sum of $\sigma(F)^2$, so (3) follows from [Note 1602, Theorem 1](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md).

## 2. Choosing directions with limited mass

Fix $T$ on $F$. Put $Q=T\cap P_F$, so $\lambda(Q)\ge (1/2-\gamma)r$. Call a distinct-location pair in $Q$ usable if its line $l$ satisfies both
$$
        \lambda(Q\cap l)\le D\omega,\qquad
        \lambda(P_F\cap l)\le D'\omega L_F^{2/3},
        \qquad L_F=\max(1,\sigma(F)/r),                              \tag{4}
$$
for large absolute $D,D'$ chosen in that order.

Pairs at the same location cost at most $2r\omega$. For the first condition use the weighted rich-line bound of Note 1602 on $Q$. At any doubling level $v\ge D\omega$ there are $O(r/v+\omega r^2/v^3)$ lines of mass in $[v,2v)$. Multiplication by $4v^2$ and summation up to $\gamma r$ bound the discarded pair mass by $C(\gamma+1/D)r^2$.

For the second condition write $s=\sigma(F)$ and $v=D'\omega L_F^{2/3}$. There are $O(s/v+\omega s^2/v^3)$ lines of mass at least $v$ on $P_F$. On each such line the pairs passing the first condition cost at most $(D\omega)^2$. This gives a total at most
$$
     C D^2\left(\frac{r\omega L_F^{1/3}}{D'}+\frac{r^2}{(D')^3}\right).
$$
Here $\omega L_F^{1/3}\le r$ by (1), using $\omega/r\le1$ and $w/r\le(r/\omega)^2$ when there are any specified sets. With small $c,\gamma$ and large $D,D'$ a constant times $r^2$ remains.

For each first label $x$ and each color $Z$, discard its usable pairs of that color if their second labels have mass below $\eta r Z^{-1/60}$. The cost over all $x,Z$ is at most $2\eta r^2\sum_Z Z^{-1/60}$. Fix a sufficiently small absolute $\eta$ to leave at least $c'r^2$ on $T$. This specifies all choices, independently of $L$.

## 3. Projecting once for a given first label

Fix $x,Z$. Write $d_x$ for the mass of all second labels of color $Z$ from $x$ at locations different from that of $x$. Project them from $x$ to the projective space of directions. At each direction put its full mass truncated to $D\omega$, obtaining a measure of total mass at most $d_x$.

Each plane $F$ with a retained pair from $x$ in color $Z$ gives a distinct line of directions carrying at least $u=\eta r Z^{-1/60}$. Indeed the contributing set $T$ supplied that much mass of second labels, and the first inequality of (4) ensures that the truncation retains at least their mass in each direction. We claim that the sum of truncated line masses over these lines is
$$
                             O(d_x+\omega d_x^2/u^2).                \tag{5}
$$

In fact $u/\omega\ge\eta(r/\omega)^{29/30}\ge2D$ upon choosing $c$ in (1) sufficiently small after the other constants. Deleting a heaviest direction therefore leaves at least half the line mass. The claim follows from the weighted first moment of Note 1602, after normalizing by $d_x$ if it is positive.

For each direction the union of all retained second labels on a given plane with $\sigma(F)\le Lr$ has mass at most $D'\omega L^{2/3}$ by the second inequality of (4). It is also at most the untruncated mass of that direction. Thus it costs at most $C L^{2/3}$ times the truncated mass. Sum (5) over $x$ with weights $\lambda_x$. Since $\sum_x\lambda_x d_x\le M_Z$ and $d_x\le w$, this proves (2). $\square$
