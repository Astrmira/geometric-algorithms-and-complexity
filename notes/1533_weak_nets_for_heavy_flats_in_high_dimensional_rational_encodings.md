# 1533　全局维数任意、每个重查询可选自己仿射空间的平面弱网

2026-12-25 UTC · 手册第 2 问 · [各中心共用的短表示](1532_a_common_short_linear_representation_on_overlapping_rational_flats.md#main) · [弦高候选](1444_vertical_distances_to_chords_on_affine_and_projective_integer_images.md#main) · [横区间抽样](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#main) · [English proof](#english)

<a id="main"></a>
## 1　上界

给 $N$ 个标号一份共同编码 $P_u\in\mathbb Q^M$，每个向量的公共分母和各分子绝对值至多 $2^H$，$H\ge1$。点在平面中的实际位置为
$$
               p_u=\left(\frac{A(P_u)}{G(P_u)},\frac{B(P_u)}{G(P_u)}\right)
$$
其中 $A,B,G$ 为实仿射函数，只要求 $G(P_u)\ne0$。点可以重复，$M$ 任意大。令 $R\ge2$，固定整数 $s\ge0$。考虑所有含有至少 $N/R$ 个标号、这些标号的编码落在某个至多 $s$ 维仿射空间里的凸集。每个查询可以选不同的标号和仿射空间。

**定理。** 令 $T=\lceil\log_2(2R)\rceil$，$b_s=s(s+1)/2+5s+1$。同时刺中这些凸集的弱网大小有以下两个上界，$\xi>0$ 任意固定。
$$
\begin{aligned}
               &O_s\big(R\,T^{b_s} H(H+T)\big),\\
               &O_{s,\xi}\big(R^{1+\xi}+R\,T^{b_s+1}H\big).
\end{aligned}
$$
特别地，每个坐标只用多对数位且每次查询都能找到固定维的重子列时，可得 $R(\log R)^{O(1)}$。分子分母也可以是全局共同的有界次实多项式，只需以单项式提升后的维数更新 $s$。例如，所有高维有理网格上含有足够多标号的直线，经同一个实二次映射投到平面，所得全部点列的凸包有一张这样的网。各线可以有不同的方向、步长和参数间距。

关键在于中心 $u$ 的弦高只对和它一起被选中的块计数。[1532](1532_a_common_short_linear_representation_on_overlapping_rational_flats.md#main) 使这些块的端点能用同一个短矩阵读出。于是中心处只需记录多对数乘位数个高度档。对各个块分别造网再求并会多付 $R$ 的幂次。

**对一般问题的限制。** 任意点集都可用不同单位向量编码，位数很低，但没有长的低维子列。若一般弱网必须有 $R^{1+\delta}$ 个点，$0<\delta<1$，则对任意指定的多对数位编码和任意固定 $s$，都能找到一个重凸集，其中任何仿射维数至多 $s$ 的编码子列都少于 $N/R^{1+\delta/2}$ 个标号。该凸集可依赖编码。还不能由此推出一般平面弱网的主幂已经降到 $1$。

<a id="english"></a>
# Weak nets for heavy flats in high-dimensional rational encodings

**Abstract.** We bound the size of a single planar weak net for all heavy sublists whose rational encodings have bounded affine dimension. The sublists can use different flats. There is no bound on the ambient dimension, and the common map to the plane can have arbitrary real projective coefficients. Polylogarithmic bit size gives a bound linear in the inverse density up to logarithms. A second estimate has a term linear in bit size.

## 1. The result

Let $P_u\in\mathbb Q^M$ on $N\ge1$ labels have a common positive denominator per vector, with the denominator and all absolute numerators at most $2^H$, $H\ge1$. Write
$$
          p_u=(A(P_u)/G(P_u),B(P_u)/G(P_u))
$$
for real affine functions $A,B,G$ with $G(P_u)\ne0$. Allow repetitions. For $R\ge2$ and a fixed integer $s\ge0$ consider the hulls
$$
     \operatorname{conv}\{p_u:u\in S\},\qquad
           |S|\ge N/R,\qquad \dim\operatorname{aff} P_S\le s .         \tag{1}
$$
One net for these hulls hits every convex set containing one of them.

**Theorem 1.** Put $T=\lceil\log_2(2R)\rceil$, $e_s=s(s+1)/2$ and $b_s=e_s+5s+1$. The following are both upper bounds on the minimum number of points piercing (1), for each fixed $\xi>0$:
$$
             O_s\big(R T^{b_s}H(H+T)\big),                             \tag{2}
$$
$$
             O_{s,\xi}\big(R^{1+\xi}+R T^{b_s+1}H\big).               \tag{3}
$$
Neither the number of labels nor the dimension $M$ occurs in the bounds.

## 2. Heights at a center

Rotate axes to give distinct planar sites distinct abscissae. This just changes $A,B$. Apply the [simultaneous representation theorem](1532_a_common_short_linear_representation_on_overlapping_rational_flats.md#english). For each $S$ fix its block $U$ and its set of retained centers $A_U$. For a sufficiently large constant $C_s$ put $R_0=C_s RT^{e_s}$, so that $|A_U|\ge N/R_0$.

For a center $u$ form a set $J_u$ of integers. Whenever $u\in A_U$, use **all** chords between sites of $U$ whose open horizontal span contains $x_u$. Include the floor of the binary logarithm of every positive absolute vertical distance at $p_u$ to the line of such a chord. Take the union over the eligible blocks at this label.

For this fixed $u$, every endpoint has homogeneous planar coordinates $D_u z$ with one real matrix $D_u$ of $a=O_s(T^s)$ columns and an integer vector $z$ with entries bounded by $2^{O_s(T^{s+1}H)}$. Indeed compose $L_u$ in the representation theorem with the homogeneous map given by $A,B,G$ and clear each weight vector's common denominator. For endpoint triples $D_u z_i=(a_i,b_i,d_i)^{\mathsf T}$ the distance is
$$
          \frac{|\det((x_u,y_u,1)^{\mathsf T},D_u z_1,D_u z_2)|}
                       {|a_2 d_1-a_1 d_2|}.                          \tag{4}
$$
In particular the denominators $d_i$ can have opposite signs. Both numerator and denominator are absolute values of fixed linear forms in $a^2$ integer products.

We use the [bound for quotients of linear readings](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english). In dimension $m$, with integer entries of absolute value at most $K$, logarithms of nonzero absolute readings by one fixed form lie in at most $m$ intervals of total length $m\log_2(3K\sqrt m)$ or less. Subtract two such families of intervals pairwise and count the unit bins they meet. This gives $O(m^2\log(2mK))$ bins for the quotient. Thus
$$
                    |J_u|=O_s(T^{5s+1}H) .                            \tag{5}
$$

Give each original label and each of its translates
$$
               p_u+(0,\pm m2^j/16),\quad j\in J_u,\quad m=14,\ldots,29
$$
weight $1/N$, counting coincidences. The total weight $W$ is $O_s(T^{5s+1}H)$. The lists are attached to labels, even when several labels project to the same planar site.

## 3. Counting regions flat by flat

For (2) use the [inscribed regions of Note 1444](1444_vertical_distances_to_chords_on_affine_and_projective_integer_images.md#english) as follows. There are $O_s((RT^{e_s})^{s+1})$ possible flats $F=\operatorname{aff}P_U$. On any such flat choose $h\le s$ original coordinates giving an affine chart. The full list of labels in $F$ gives at most $2^{O_s(H)}$ distinct sites, since the chart coordinates have the given common denominators. The planar map on the chart is projective. Clearing the common denominator in the chart gives integer homogeneous vectors of dimension at most $s+1$ with entries bounded by $2^H$. From any fixed endpoint the positive horizontal distances occupy $O_s(H)$ binary bins. For any fixed nonvertical chord, the positive absolute vertical distances to its line occupy $O_s(H)$ bins as well. Both are quotients of two linear readings in these homogeneous vectors.

Fix a block. Use the hull of its retained centers, with extreme sites $p_l,p_r$ in horizontal order. If their segment carries at least $N/(2R_0)$ centers, take it as the region, allowing a singleton. Otherwise at least $N/(4R_0)$ centers lie strictly on one side of the chord. Reflect vertically if needed and write $b(x)$ for its line. The chosen upper centers are strictly between the extreme abscissae.

For every height bin $j$ of this chord in the flat, take the interval from the first to last abscissa of the upper centers of height at least $2^j$. Round the distances of its left and right ends to $x_l,x_r$ respectively down to powers of two, expanding the interval to $I_j$. Empty intervals stay empty, with both distances coded as infinity. Convexity with the extreme sites ensures height at least $2^{j-1}$ over $b$ throughout $I_j$, and the entire base chord belongs to the hull. Hence the region
$$
      \bigcup_j\{(x,y):x\in I_j,\quad 2^j/16\le y-b(x)\le 2^j/4\}
$$
lies in the hull. Each selected upper center of height $h'>0$ has its own bin $j\in J_u$. The translate down with $m=\lfloor16h'/2^j\rfloor-2$ leaves height in $[2,3)2^j/16$, so the region has weight at least $1/(4R_0)$.

Both distance sequences are monotone and use $O_s(H)$ prescribed values over $O_s(H)$ indices. Thus there are $2^{O_s(H)}$ possibilities for the two sequences, by counting weakly increasing sequences with repetitions. Including endpoint choices, segment cases, reflections and all flats gives at most $2^{O_s(H+T)}$ regions. Sampling $O_s(R_0 W(H+T))$ times from the normalized candidates and taking a union bound proves (2).

## 4. A bound linear in the bit size

Use [Lemmas 1 and 2 of Note 1454](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#english) with parameter $R_0$. The horizontal lists in Lemma 1 work for selections of labels even with repeated sites. Indeed the replicated proof there applies to the given equal-weight labels, keeping the copies of each site consecutive. A cut at an original abscissa takes whole groups. The subsequent selection within the suffix may take any labels. Adding the original first abscissa of each block as a singleton and enlarging by neighboring bins preserves the count of selected labels. The compactness argument transfers the guards for all sublists at once.

Install the guards in both horizontal orientations, using exponent $\xi/2$, and a net for segments of original mass at least $1/(2R_0)$, using the finite VC dimension of segments. These cost $O_{s,\xi}(R^{1+\xi})$. If $W\ge R_0$, the elementary quadratic weak-net bound at threshold $1/R_0$ already suffices. Otherwise use Lemma 2 on the normalized candidates at threshold $c_\xi/(R_0 W)$, for the prescribed lists and both vertical orientations. Since the lists have $O_\xi(\log(2R_0))$ intervals and their number is polynomial in $R_0$ for fixed $\xi$, the cost is $O_{s,\xi}(R_0 WT)$.

In any hull of retained centers missed by the guards and segment net, after reflections at least $N/(8R_0)$ centers lie strictly above its extreme chord in the left half of the span. The lists of Lemma 1 at the left extreme cover at least $c_\xi N/R_0$ of them with one list. Within each interval the distances from the left extreme differ by at most a factor two. Clip to that half of the chord. In each resulting interval take the maximum height of its selected centers, or zero for an empty choice. The triangle on a maximizing site and the extremes reaches at least half this height over the whole clipped interval. This follows on the left by the factor two and on the right by the half-span restriction. The strip from the chord up to half the maximum height lies in the hull. The same translation as in Section 3 leaves each covered center strictly between one sixteenth and three sixteenths of its height. The union of strips therefore has the required normalized mass. This proves (3). $\square$

## 5. Consequences and scope

If the three functions are polynomials of fixed degree at most $D$, lift to all monomials of degree at most $D$. The size parameter becomes $O_D(H)$ and the affine dimension of each lifted flat is at most $\binom{s+D}D-1$. In particular one net handles the images of all rich lines in an arbitrary rational source list under a fixed quadratic map, with no common step or spacing condition.

Suppose for some fixed $0<\delta<1$ a planar list needs at least $R^{1+\delta}$ points for an unrestricted weak net. Under any specified encoding as above with $H\le(\log(2R))^C$ and fixed $s,C$, there is, for sufficiently large $R$, a convex set on at least $N/R$ labels in which every sublist of source affine dimension at most $s$ has size less than $N/R^{1+\delta/2}$. Apply (2) with density parameter $R^{1+\delta/2}$ and take a heavy set missed by the resulting net. The missed set can depend on the encoding.

Arbitrary planar lists admit unit-vector encodings, which need not have any large sublists of bounded affine dimension. The theorem does not give a bound of order $R$ up to logarithms for all planar convex sets in [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21).
