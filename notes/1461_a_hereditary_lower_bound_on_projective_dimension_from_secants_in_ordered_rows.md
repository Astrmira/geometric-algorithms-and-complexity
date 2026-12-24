# 1461　临界表上逐子集的组内割线估计，射影表示维数至少为 $m^{2/5-o(1)}$

2026-12-24 UTC · 手册第 2 问 · [组内割线弱网](1460_extending_a_same_class_secant_to_a_distant_group.md#main) · [行的分批](1436_many_separated_triangle_areas_at_a_single_prescribed_vertex_outside_a_small_set.md#main) · [此前的表示维数](1437_affine_and_projective_integer_coordinates_for_the_planar_weak_net_obstruction.md#main) · [English proof](#english)

<a id="main"></a>

## 1　先扰动也不能压低维数

沿用[后期表的条件](1436_many_separated_triangle_areas_at_a_single_prescribed_vertex_outside_a_small_set.md#english)，另用[原表的割线斜率界](951_a_common_horizontal_scale_for_many_late_determinants.md#main)。行 $i$ 的全部割线斜率落在长度 $20H_i$ 的区间内。记 $m$ 为每行的项数上限。任取标号子集 $S$，先允许各标号的两坐标分别移动不超过 $\rho=H_- B^{-10}$，然后若其位置可写成
$$
             (\widetilde p,1)=Tz_p/d_p,\quad d_p\ne0,\qquad
                  z_p\in[-H,H]^q\cap\mathbb Z^q ,
$$
则
$$
                |S|\le m^{2+o(1)}q^{5/2}\log(2qH).
$$
若 $|S|=m^{3+o(1)}$、$H$ 至多为 $m$ 的多项式，则 $q\ge m^{2/5-o(1)}$。此前的射影界为 $m^{1/3-o(1)}$。仿射情形仍有更强的 $m^{1/2-o(1)}$ 界。上述结论允许实矩阵 $T$ 的系数不限精度，允许各点的分母变号。

## 2　任意分组和同一行上的见证

把 $S$ 分成任意 $b$ 组。只数三个标号在同一原行出现的三角形，用移动后的坐标计算行列式绝对值。令 $a_{ij}(p)$ 为其中另两点属于第 $i,j$ 组的非零值的二进档数。对 $p\in S$ 等权平均 $a_{c(p)c(p)}(p)$ 及 $\sum_j a_{c(p)j}(p)$，得到 $A_0,A_1$。对任意实数 $1\le t\le b$，
$$
             |S|\le m^{2+o(1)}(b+t A_0+A_1/t).
$$
在第一次按历史分批后，若许多行的一半以上条目只用至多 $t$ 组，就把这些行切成单组子行重新分批。否则，在每条剩余行上，任取一对同组点，几乎所有条目都远离这对点的直线，因而仍有超过 $t$ 种组号可作第三点。用割线斜率界控制延长后的高差，无须严格凹性。这里的表示约束来自临界表的行结构，不能直接把一般弱网的大小下界套在子集上。

<a id="english"></a>

# A hereditary lower bound on projective dimension from secants in ordered rows

**Abstract.** In the later incidence table associated with a possible planar weak-net obstruction, we give an area inequality on every subset and for every coloring. It survives independent small perturbations in both coordinates. Only triangles in a common row are used. For representations as projective images of integer vectors of polynomial height, the necessary dimension on a set of $m^{3+o(1)}$ labels grows from $m^{1/3-o(1)}$ to $m^{2/5-o(1)}$ under the secant bound of the original table.

## 1. Hypotheses and conclusions

Take the [ordered table with band histories](1436_many_separated_triangle_areas_at_a_single_prescribed_vertex_outside_a_small_set.md#english) and the [secant bound of the original rows](951_a_common_horizontal_scale_for_many_late_determinants.md#main). Here are the precise assumptions, along sequences $m\to\infty$.

* There are at most $m^{3+o(1)}$ labels and at most $m^{3+o(1)}$ ordered rows. Each label occurs at least $m^{1-o(1)}$ times, at most once in a row. Each row has at most $m$ entries. The coordinates obey $0\le x\le1$, $|y|\le B$, where $B\ge2n/\omega$, $n$ is at least the number of labels and $0<\omega\le1$. Each closed abscissa interval of length $\omega$ contains at most $m^{o(1)}$ entries of a row.
* The heights $H_i$ are positive and nondecreasing with minimum $H_-\le1$. Row $i$ lies in a vertical band of half-width $H_i/100$ around an affine graph. Its secant slopes at distinct abscissae lie in an interval of length $20H_i$. This last condition is additional to the abstract hypotheses in [the two-table formulation](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#english).
* For $v>0$ and every integer $1\le k\le m$, among entries of any row with at least $k$ previous occurrences at heights at least $16v$, any vertical band of half-width $v$ about an affine graph contains at most $m^{o(1)}(m/k+1)$ entries. All subpower factors are uniform.

Take any nonempty subset $S$ of labels and move each site by at most $\rho=H_- B^{-10}$ in the maximum norm. Partition $S$ into $b$ classes with class map $c$. Use only triples of distinct labels from $S$ in a common original row. For $p\in S$ let $a_{ij}(p)$ count the distinct bins $\lfloor\log_2 z\rfloor$ of positive absolute affine determinants of such triples $p,u,v$ after movement, with $c(u)=i,c(v)=j$. Write
$$
        N=|S|,\qquad A_0=\frac1N\sum_{p\in S}a_{c(p)c(p)}(p),
                 \qquad A_1=\frac1N\sum_{p\in S}\sum_j a_{c(p)j}(p).
$$

**Theorem 1.** Uniformly for all these choices and real $1\le t\le b$,
$$
                    N\le m^{2+o(1)}(b+t A_0+A_1/t).                 \tag{1}
$$

**Corollary 2.** Suppose, with one real matrix $T$, the perturbed sites satisfy
$$
               (\widetilde p,1)=Tz_p/d_p,\quad d_p\ne0,\qquad
               z_p\in[-H,H]^q\cap\mathbb Z^q,\quad H,q\ge1.
$$
Then
$$
                   N\le m^{2+o(1)}q^{5/2}\log(2qH).                 \tag{2}
$$
In particular $N=m^{3+o(1)}$ with polynomial $H$ requires $q\ge m^{2/5-o(1)}$.

*Proof of the corollary.* As in [the projective weak-net estimate](1460_extending_a_same_class_secant_to_a_distant_group.md#english), cover the logarithms of absolute denominators by $O(q)$ intervals of length $U=\log_2(2qH)$ and use these as classes. For fixed $p$ before division by $d_ud_v$, the determinant with first column $(\widetilde p,1)$ is a linear reading of $q^2$ integer products bounded by $H^2$. By the [logarithmic cover lemma](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english), subtracting an interval of width $2U$ from its positive magnitude logarithms leaves $O(q^2 U)$ bins for each class pair. Thus $A_0=O(q^2U)$ and $A_1=O(q^3U)$. Padding with empty classes so $q\le b=O(q)$ and taking $t=\sqrt q$ proves (2). $\square$

## 2. Grouping occurrences by their ages

We prove (1). Write $a=N/m^2$. Fix any small constant $\epsilon>0$. We may assume $a\ge b m^{5\epsilon}$, since otherwise the conclusion with loss $m^{5\epsilon}$ holds. We describe one selection procedure to be used at most twice.

A slice is a subset of the entries from $S$ in one row. Take any family of slices disjoint within each row, with at least $N m^{1-o(1)}$ occurrences in all and at most $m^{3+o(1)}c_*$ slices, where $c_*$ is either $1$ or $t$. Put
$$
                  k=\lceil c_* m^{1+2\epsilon}/a\rceil .
$$
Since $a\le m^{1+o(1)}$ and $c_*\le b$, we have $m^{2\epsilon-o(1)}\le k\le m^{1-3\epsilon}+1$. Ignore the first $k$ occurrences in the family of each label, retaining them in its history. The loss is at most $Nk$. For each remaining occurrence take its distance in original row numbers to the $k$-th preceding occurrence of that label in the family. Retain one dyadic bin $[d,2d)$ of distances of maximum frequency. There are $O(\log m)$ bins. Discard slices now shorter than
$$
                            a m^{-\epsilon}/c_* .
$$
This costs at most $Nm^{1-\epsilon+o(1)}$ occurrences. There remain at least $Nm^{1-o(1)}$ occurrences.

Divide the original row numbers into blocks of $d$ rows, numbering the blocks from zero. Let $h_j$ be the height at row $\max(1,(j-2)d+1)$ and $H_j^+$ the last height of block $j$, truncating the last block. Each retained entry of block $j$ has at least $k$ prior uses with height at least $h_j$. A label occurs among the retained entries at most $k$ times in that block. Otherwise the last such occurrence would have its $k$-th predecessor at distance less than $d$. For $j'\ge j+3$ we have $h_{j'}\ge H_j^+$.

For any affine graph at most
$$
               m^{o(1)}(m/k+1)=o(a m^{-\epsilon}/c_*)                \tag{3}
$$
entries of a retained slice lie within vertical distance $h_j/16$ of it. In particular, in every occupied block,
$$
                          H_j^+>(100/16)h_j ,                         \tag{4}
$$
by applying (3) to the graph of the row band.

## 3. Many choices of the third vertex

Consider the selected slices from Section 2. Suppose the following two properties hold on a subfamily still containing at least $N m^{1-o(1)}$ occurrences.

1. In a slice of size $r$ at least half the entries are in classes with more than $4g$ entries there, where $g=m^{o(1)}$ is an upper bound for the window counts of length $\omega$.
2. For each pair of entries in a common class at horizontal distance greater than $\omega$, there are at least $s$ distinct classes represented outside the band of half-width $h_j/16$ about their line, in the same slice.

We claim that
$$
                     s a/c_*\le m^{2\epsilon+o(1)} A_1.               \tag{5}
$$
When the slices are monochromatic and $s=1$, the right side may use $A_0$.

Use the [largest-gap tree](1436_many_separated_triangle_areas_at_a_single_prescribed_vertex_outside_a_small_set.md#english) on the original abscissae of $S$. Split at a largest gap when there are distinct values and mark the smaller child by population. A label visits a marked child at most $\log_2 N$ times. For a pair of distinct abscissae assign the endpoint $p$ in the marked child at the split separating them. Their gap lies between that splitting gap and $N$ times it. Thus all gaps assigned at $p$ occupy $O(\log^2(2N))$ dyadic bins, even across different rows.

In each class of size $l>4g$ in the slice, each site has at most $2g$ sites there within horizontal distance $\omega$, including itself. There are at least $l^2/4$ unordered pairs at greater distance, yielding at least $l/4$ distinct assigned sites. Retain one such pair $p,u$ per assigned site in the slice. This assigns at least $r/8$ sites there. For each pair choose one $v$ from each of at least $s$ eligible classes in property 2.

Write $D=|x_p-x_u|>\omega$ in the original coordinates. The original determinant magnitude is greater than $D h_j/16$ and at most $20D H_j^+$. Indeed the vertical difference from $v$ to the line $pu$ is at most $20H_j^+$ by the secant bound and horizontal span at most one. If $v$ has the same abscissa as one endpoint, use the other endpoint for this comparison. The change of determinant is $O(B\rho)=o(\omega H_-)$ uniformly, since $n\ge N\ge m^{2+5\epsilon}$. Thus the perturbed magnitude lies in
$$
                          [D h_j/20,21D H_j^+].                     \tag{6}
$$

Fix $p$ and let $r_p$ be its number of assignments. For $r_p>0$ keep one assignment per occupied block for it, leaving at least $r_p/k$. Keep a most frequent bin of $D$, a most frequent block index modulo three, and every sixth remaining block starting with the first. Successive chosen blocks have five intermediate blocks satisfying (4) and with ordered disjoint height interiors. Hence their ranges in (6) are separated by a factor greater than two, since $(100/16)^5>2\cdot 2\cdot20\cdot21$. Distinct blocks therefore use distinct determinant bins. Within a block the $s$ choices count separately because they have distinct class indices. All these conclusions hold for the same assignments under every allowed perturbation.

Summing over $p$ and absorbing the logarithms gives
$$
                   N A_1\ge m^{-o(1)}(s/k)\sum_p r_p
                         \ge N m^{1-o(1)}s/k .
$$
This proves (5), including its monochromatic version.

## 4. The alternative

Apply Section 2 with one slice per row consisting of all its entries in $S$, and $c_*=1$. Call a retained slice concentrated if some set of at most $t$ classes carries at least half its entries.

If at least half the retained occurrences are in nonconcentrated slices, use those slices. The classes of size at most $4g$ account for at most $4bg=o(a m^{-\epsilon})$ entries per slice. Also by (3) the complement of the band about any secant contains more than half the slice, hence more than $t$ classes. The two properties in Section 3 hold with $s=t$. We get $a\le m^{2\epsilon+o(1)} A_1/t$.

Otherwise use the concentrated slices. In each choose at most $t$ classes carrying at least half its entries and split the chosen entries by class. This supplies at least $N m^{1-o(1)}$ occurrences in at most $t m^{3+o(1)}$ monochromatic slices. Run Section 2 afresh on this family, using its own histories and $c_*=t$. Each new retained slice has size at least $a m^{-\epsilon}/t\ge m^{4\epsilon}$. Both properties hold with $s=1$ by (3). The monochromatic version of (5) gives $a\le m^{2\epsilon+o(1)}t A_0$.

Together with the initial small case, the two estimates prove (1) by taking $\epsilon$ arbitrarily small. $\square$

The argument uses the row histories even on a small subset, without assuming that this subset alone demands a large weak net. The new exponent concerns projective representations. The [affine dimension bound](1437_affine_and_projective_integer_coordinates_for_the_planar_weak_net_obstruction.md#english) is stronger for affine maps. Neither conclusion determines the general exponent of [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21).
