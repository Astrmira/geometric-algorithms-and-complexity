# 1627　在零位中任意选取和赋权，二至五维的矩形与六维的条件延拓

2026-12-25 UTC · 手册第 2 问 · [完整关联表](1620_the_sharp_density_only_rectangle_bound_for_real_point_hyperplane_incidences_through_dimension_five.md#main) · [条件延拓](1625_two_conditional_extension_estimates_for_six_dimensional_incidence_tables.md#main) · [六维完整表](1626_the_sharp_zero_rectangle_exponent_for_real_matrices_of_rank_seven.md#main) · [English proof](#english)

<a id="main"></a>
## 1　保留哪些零位可以逐行任意指定

实点与超平面给出一张关联表。允许从真关联里选择任意部分，甚至给每条关联单独指定 $[0,1]$ 内的系数。密度只算这些加权后的关联。取一张在原表中全关联的矩形，也只算其内被选部分的加权质量。

**定理。** 对 $2\le d\le5$，若密度为 $t$，总能取得质量至少 $c_d t^{(d+3)/2}$ 的矩形。该矩形可以含有未被选中的关联。对六维，固定两点后关于公共邻居的两条延拓估计仍成立。

在逐步覆盖时，每轮已覆盖的关联可以归零。这里必须同时允许同一几何点或同一超平面有若干带不同选择的标号，因为降维投影会引入重复。

<a id="english"></a>
# Selected incidences in small real rank and conditional extensions

**Abstract.** We count only selected incidences inside a rectangle that must be complete in the ambient geometric table. The sharp power through dimension five survives arbitrary selection. The conditional estimates for dimension six also survive, provided the common neighborhoods use selected incidences throughout.

## 1. Marked tables

Let $x,A$ range over point and hyperplane labels in real projective dimension $d$, with probability measures $\mu,\nu$. Distinct labels can have identical locations, and their selections can differ. Give every pair a number $f(x,A)\in[0,1]$, zero unless $x\in A$. Define
$$
 t=\mathbb E f(x,A),\qquad
 B=\max_F\sum_{x\in F,\,A\in F^*}\mu_x\nu_A f(x,A).                  \tag{1}
$$
This maximum equals the largest selected mass in a geometrically complete rectangle. The coefficient need not be positive on that entire rectangle. A coefficient in $[0,1]$ can be implemented by splitting each hyperplane label into copies, one for each interval between its successive coefficient values including the endpoints $0,1$. The fraction of the weight assigned to each interval is its length. On that copy select exactly the pairs whose coefficient is at least the right endpoint. This preserves both quantities in (1). We work with such binary tables.

For each label $A$ let $S_A$ denote its selected point labels, and symmetrically write $S_x$ for the selected hyperplane labels. All degrees and common degrees use these sets. For geometric counting we add weights at the same location **after** any required restriction on labels.

The restriction argument of [Note 1625, Lemma 1](1625_two_conditional_extension_estimates_for_six_dimensional_incidence_tables.md) uses only the mass of edges. With any desired power $q>1$ it reduces the proof of $B\gg t^q$ to the case of degrees in $[c_0t,C_0t]$. Under that hypothesis, the total weight at any single geometric location on either side is at most
$$
                              a=B/(c_0t),                            \tag{2}
$$
by using the full geometric star. Also, for any flat $F$ and $u>0$,
$$
            \nu\{A:F\subseteq A,\ \mu(S_A\cap F)\ge u\}\le B/u .     \tag{3}
$$
Both facts are symmetric in the two sides.

## 2. Powers through dimension five

**Theorem 1.** In the setting of (1), for $2\le d\le5$,
$$
                            B\gg_d t^{(d+3)/2}.                     \tag{4}
$$

**Proof.** After normalization suppose $B\le\delta t^{(d+3)/2}$. Put $p=c_0t$ and $\eta=B/p^{(d+3)/2}$, so that $a=\eta p^{(d+1)/2}$. In the plane the selected mass on each line is at least $p$, and deleting a single location costs at most $a$. By [Note 1602](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md) there are at most $C p^{-1}(1+a/p^2)$ such locations on the line side. Their total weight is $O(\eta+\eta^2)$, impossible for small $\eta$.

In higher dimension take a submeasure of $\mu$ of mass $p$ on each $S_A$, with density $g_A(x)\le1$ on the labels. The overlap of two such measures is the measure with density $g_A g_C$. Its average mass is at least $p^2$ by Cauchy–Schwarz. Pairs at the same hyperplane location contribute at most $ap$ in total. Discard overlaps below $p^2/4$ and group the rest in doubling levels $[u,2u)$ starting at $p^2/4$.

If a flat of dimension at most $d-3$ has more than half the overlap, descend inside $A\cap C$ to a $j$-flat holding at least $c_d u$ with at most half of its portion on any proper subflat. For fixed $A$ the counts are $O_d(p/u)$ for points and $O_d((p/u)^j(1+ap/u^2))$ for $1\le j\le d-3$ by Note 1602 on the submeasure of $A$. The eligible $C$ for a recorded flat have total mass at most $B/(c_d u)$ by (3). Thus the contribution is at most
$$
               C_d B\left(p^{-1}+
                  \sum_{j=1}^{d-3}p^{-j}(1+a/p^3)\right)
                  \ll_d(\eta+\eta^2)p^2 .                           \tag{5}
$$

Otherwise $D=A\cap C$ has dimension $d-2$ and residual mass at least $u/2$ on the fixed row $A$. There are $O_d(J)$ choices for $J=(p/u)^{d-2}(1+ap/u^2)$. Give each $D$ the weight
$$
                  b_D=\nu\{A:D\subset A,\ \mu(S_A\cap D)\ge u\}.
$$
Both partners are counted by this weight. We have $b_D\le B/u$ by (3). For $s\ge2a$ at most $C(s^{-1}+a s^{-3})$ different $D$ have $b_D\ge s$, since the corresponding dual lines have at least this much unrestricted geometric mass. Below $s$ the pair mass is $O_d(Js)$. Above $s$, sum $b_D^2$ by doubling levels to $B/u$, giving $O(a/s+B/u)$. Taking $s=\sqrt{a/J}$, or bounding by one if $s<2a$, gives $O_d(\sqrt{aJ}+B/u)$.

The sum of $2u$ times this bound over the levels is
$$
      O_d\left(B\log(2/p)+\sqrt a\,F_d(p)+a p^{(3-d)/2}\right),
$$
where $F_3(p)=p$, $F_4(p)=p\log(2/p)$ and $F_5(p)=\sqrt p$, by the geometric sums in [Note 1620, Section 4](1620_the_sharp_density_only_rectangle_bound_for_real_point_hyperplane_incidences_through_dimension_five.md). This is $O_d((\sqrt\eta+\eta)p^2)$. Together with (5) and the discarded terms this contradicts the overlap lower bound for small $\eta$. $\square$

## 3. The two extensions with selected neighbors

Now take $d=6$ and a binary table with the stated degree bounds. Suppose $B\le\delta t^{9/2}$. Put
$$
         D_{xy}=S_x\cap S_y,\qquad \tau=\nu(D_{xy}),\qquad
         S_0=\mathbb E\tau^3 .
$$
The symbol $D_{xy}$ here denotes a label set. All the geometry in the following statement is in the dual space, with measure restricted to this set.

**Theorem 2.** Fix any $\xi,\kappa>0$. If $\delta$ is sufficiently small then each of the following events has probability at most $\xi S_0$ for independent $x,y,A,C,E$.

1. $A,C,E\in D_{xy}$ span a plane $\Pi$ with $\nu(\Pi\cap D_{xy})\ge\kappa t^{7/2}$.
2. $A,C,E\in D_{xy}$ lie in some three-flat $H\subseteq x^*\cap y^*$ with
$$
                 \nu(H\cap D_{xy})\ge
                       \kappa t^{5/2}\max(1,\tau/t^2)^{2/3}.
$$

Also $\mathbb E[\tau^3{\bf1}_{\tau>t^{3/2}}]\ll\delta t^6$ and $S_0\ge t^6$.

**Proof.** We verify the changes needed for [Note 1625, Lemma 2 and Theorem 3](1625_two_conditional_extension_estimates_for_six_dimensional_incidence_tables.md). Let $L_j$ maximize restricted mass on a $j$-flat in $x^*\cap y^*$, for $j=3,4$. Fix $x$, normalize the measure on $S_x$ and choose one witnessing flat for every $y$ with $L_j\ge z$. Project the geometric locations and these flats into dimension $j+1$ as there. On the projected row indexed by $y$, select only the labels in the witnessing flat that are also in $S_y$. These rows still have the required mass. Every complete rectangle in the projected table uses original incidences, and its selected mass, on restoring the normalizations, is at most $B$. Theorem 1 gives the tail (3) of Note 1625. Repeated $x,y$ locations have probability at most $a$ by (2), as needed for the tail for $\tau$.

For each pair the plane estimate (5) of Note 1625 and [Note 1624, Corollary 2](1624_cutting_off_rich_lines_in_planes_and_three_flats.md) use only the restricted measure and its atom bound. For the exceptional-line estimate (8) of Note 1625, a line of restricted mass at least $l$ has full mass at least $l$. For a fixed such line both $x,y$ belong to its dual flat and have selected mass at least $l$ on that line. By the dual of (3) these possible points have mass at most $B/l$. Consequently the bound $C(l^{-1}+a l^{-3})(B/l)^2$ for $l\ge2a$ still holds. The integrations and the choice of small constants in that proof now apply without change. $\square$
