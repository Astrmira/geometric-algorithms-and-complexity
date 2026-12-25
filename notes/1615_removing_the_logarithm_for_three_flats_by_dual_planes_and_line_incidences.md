# 1615　三维富空间计数去掉对数，按对偶平面和直线重数共同分档

2026-12-25 UTC · 手册第 2 问 · [余维一重叠](1614_the_overlap_through_codimension_one_and_the_dual_rich_line_bound.md#main) · [去掉最重子空间](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md#main) · [English proof](#english)

<a id="main"></a>
## 1　同时使用原空间与对偶空间

沿用第 1614 篇的权重，$k=3$。若每条直线在每个 $\nu_A$ 上质量至多 $t^2/16$，每个原子质量至多 $\omega$，则
$$
                         N=O(t^{-2}+\omega t^{-5}).
$$
只对各自选中的质量作限制。母点集上可以有很重的直线。特别地，原子至多 $t^3$ 时有 $N=O(t^{-2})$。

直接把对偶富直线的三次矩相加会多出对数。这里在重数 $r$ 处，用删掉最重直线后仍有约 $N(rt)^{1/4}$ 个点的对偶平面单独计费。同一平面内通过同一个对偶点的各条直线，回到原三维空间后变成若干只在公共直线上相交的平面，故其剩余质量之和不超过 $t$。对不在这些对偶平面上的直线，用三维点线关联定理。两部分都能跨尺度求和。

<a id="english"></a>
# Removing the logarithm for three-flats by dual planes and line incidences

**Abstract.** Consider real affine three-flats carrying separately chosen submeasures of mass $t$ from a common probability measure. Assume that each submeasure gives at most half its mass to any plane and at most $t^2/16$ to any line. With atom bound $\omega$ we prove a count $O(t^{-2}+\omega t^{-5})$. The constant is independent of the ambient dimension. The proof combines two estimates for pencils of planes with the three-dimensional point-line incidence theorem.

## 1. The weighted count

Use the finite support, measures $\mu,\nu_A$, overlaps $w_{AB}$ and notation of [Note 1614](1614_the_overlap_through_codimension_one_and_the_dual_rich_line_bound.md) with $k=3$. Assume in addition that $\nu_A$ gives at most $t^2/16$ to any affine line. Keep the individual atom bound $\omega$.

**Theorem 1.** Under these hypotheses the number of distinct three-flats satisfies
$$
                            N\ll t^{-2}+\omega t^{-5}.               \tag{1}
$$
We may suppose $N\ge t^{-2}$ and $t$ sufficiently small, since the independent tuple argument gives $N\le (2/t)^4$. For distinct members with $w_{AB}\ge t^2/4$, the intersection $D=A\cap B$ is a plane. In $A$ write
$$
                 z_{A,D}=\nu_A(D)-\max_{\ell\subset D}\nu_A(\ell)
$$
where $\ell$ ranges over lines. Then $z_{A,D}\ge w_{AB}-t^2/16\ge w_{AB}/2\ge t^2/8$. For each $A$, [Note 1602, Theorem 1](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md) on $\nu_A/t$ gives
$$
          \sum_{D:\,z_{A,D}\ge t^2/8} z_{A,D}^2
                       \ll t^2(1+\omega/t^3).                       \tag{2}
$$

## 2. Dual lines and pencils in the original space

Project to dimension four and dualize as in [Note 1614, Section 1](1614_the_overlap_through_codimension_one_and_the_dual_rich_line_bound.md). For each plane $D$ arising from a counted pair, use its dual line $l_D$. Its incident points correspond exactly to the members containing $D$, since a generic projection preserves also the dimension of the joint span of a member and a plane up to the target dimension. Project the dual points and lines in turn to affine three-space. Choose a chart and projection preserving incidences and nonincidences on these finite lists and the dimensions of all spans of the dual points up to dimension three. In particular any coplanar subset in the last projection was already coplanar. Each selected line contains at least two dual points. Write $r_D$ for the number of dual points on it. By [Note 1614, (1)](1614_the_overlap_through_codimension_one_and_the_dual_rich_line_bound.md), $r_D\le2/t$.

For any fixed plane $\Pi$ of this three-space and a fixed dual point of $A$ in $\Pi$ we have
$$
            \sum_{D\subset A:\ l_D\subset\Pi} z_{A,D}\le t.         \tag{3}
$$
If there are at least two of the indicated lines, their preimages and all the other indicated lines lie in one projective plane of the dual four-space, since each is spanned by its incident points. The dual of that projective plane is a line in the primal projective four-space. All the primal planes represented in the sum lie in the projected $A$ and contain that line in their projective closures. Projection was injective on $A$. In the original $A$, the planes thus have disjoint portions off a common projective line. If this line is at infinity their affine parts are disjoint. Otherwise deleting the common affine line costs at most the maximum used to define each $z_{A,D}$. Summing proves (3). The cases of zero or one line are immediate.

## 3. Heavy planes at one line multiplicity

Group lines by $r\le r_D<2r$ for dyadic $2\le r\le2/t$. At this level put
$$
                            S=N(rt/2)^{1/4}.
$$
Call a plane heavy if it contains at least $S$ of the dual points **after** deleting a most populated line in it. The number of heavy planes is at most
$$
                      C (N/S)^2(1+N/S^2)\ll (N/S)^2
$$
by [Note 1602](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md) for counting measure, since $N\ge t^{-2}$ and $r\ge2$. Charge every selected line in any heavy plane to one such plane. For one plane the counted ordered pairs contribute at most $4rNt$ by (3), since $w_{AB}\le2z_{A,D}$ and each point on a line has fewer than $2r$ partners there. Thus this part of the overlap costs
$$
                      O\big(Nrt (N/S)^2\big)=O\big(N(rt)^{1/2}\big)
$$
at this level. The dyadic sum is $O(N)$.

## 4. Remaining lines

The remaining lines in a single plane number at most $C(S^2/r^3+S/r)$ for $r\ge4$. In fact removing a most populated line leaves fewer than $S$ points. Apart from that line itself, every remaining line loses at most one point. Apply the planar rich-line bound to the points left there, absorbing the one deleted line since $S\ge r$ for small $t$.

Let $M$ be the number of remaining lines at the level. Apply the [Guth–Katz point-line bound as stated in Sharir and Solomon, Theorem 1](https://arxiv.org/pdf/1501.02544#page=2). With $s$ the maximum number of remaining lines on one plane this gives
$$
               r M\ll N^{1/2}M^{3/4}+N^{2/3}M^{1/3}s^{1/3}+N+M.
$$
For sufficiently large $r$ absorb the final term and use the bound on $s$, obtaining
$$
                    M\ll N^2/r^4+NS/r^3+N/r .                       \tag{4}
$$
Here the second incidence term gives $N\sqrt s/r^{3/2}$, and $N\sqrt S/r^2$ is the geometric mean of $NS/r^3$ and $N/r$. For bounded $r$, (4) follows directly by counting pairs of points. Consequently
$$
        \sum_{\rm remaining}r_D^3
         \ll\sum_r (N^2/r+NS+Nr^2)\ll N^2 .                         \tag{5}
$$
Indeed $\sum_r S\ll N$ and $N/t^2\le N^2$. The level-dependent cutoff is used in both (3) and (5).

## 5. Summation

For the remaining lines, sum $2r_D z_{A,D}$ over point-line incidences with $z_{A,D}\ge t^2/8$. This bounds the counted overlap. Cauchy–Schwarz, (2) and (5) bound it by
$$
               C (N t^2(1+\omega/t^3))^{1/2} N .
$$
The discarded small overlaps total at most $N^2t^2/4$. Combining this with the $O(N)$ contribution of the heavy planes and the lower bound $N^2t^2-Nt$ on total off-diagonal overlap gives (1). $\square$

The heavy-plane step only uses the number of dual points off a line. This avoids any extra hypothesis on parallel families in the original space or on collinear dual points unrelated to the specified overlaps.
