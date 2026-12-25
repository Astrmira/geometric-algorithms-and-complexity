# 1588　按射影锚点的参数数目选对数尺度，五维急降链之外的指数降为 72/19

2026-12-25 UTC · 手册第 2 问 · [两个已有标记](1528_five_witness_groups_and_the_exponent_nineteen_fifths_outside_rapid_chains.md#main) · [带指定点集的匹配界](1586_a_power_saving_for_matchings_in_hypergraphs_with_few_induced_colors.md#main) · [区间选择](1587_nearly_sharp_exponents_for_interval_selection_with_a_distinguished_coordinate.md#main) · [乘积计数](1483_logarithmic_scales_of_polynomial_quotients_in_shared_real_parameters.md#main) · [English proof](#english)

<a id="main"></a>
## 1　结论

对五维任意 $n$ 项点表，给定 $R\ge2$，$k=\lceil n/R\rceil$。第 1528 篇中使未命中凸包必有任意预定长度射影急降链的费用，现可降到
$$
                 O\big(R^{4-4\tau/19+\xi}\big)
                    \qquad(0<\tau\le1,\ \xi>0).
$$
未命中时链上每一组的大小下界仍是 $ckR^{-(2+\xi)\tau}$。排除指定急降链的情形取 $\tau=1$，得到 $O(R^{72/19+\xi})$。结论仍有例外，未推出相同指数的一般弱网。

## 2　改进来自哪里

三标记中的两列固定后，齐次空间模去它们的张成空间，剩下四维。比较行列式的五个标号中，两个被比较的列须带入自己的读数。其余三个锚点在分子分母同时出现，逐列缩放全部抵消。因此只需让锚点各带三个实数，另外两列各带四个。

从相隔足够远的区间各取一个观测值，清分母后的乘积估计把诱导颜色数压到实参数数目的 $1+\eta$ 倍。只须在每条边上有一个低费用位置，便可按它的费用使用第 1586 篇。最后一步对不交区间分类，单个见证的全部取值仍可在其区间内任意变化。

<a id="english"></a>
# Projective anchors and the exponent 72/19 outside rapid chains

**Abstract.** We improve the cost in a structural alternative for weak nets in five dimensions. The relevant test uses five labels, three of them projective points of dimension three. Only the cost of an anchor enters the exponent of the matching estimate. This gives a partial net of size $O(R^{72/19+\xi})$ whose missed hulls all contain long chains with rapidly decreasing increments. No height hypothesis on the data is needed.

## 1. Separated readings

**Lemma 1.** Fix $D,H\ge1$ and $\eta>0$. On one tuple of $q\ge1$ arbitrary real parameters evaluate quotients of integer polynomials of degree at most $D$ and coefficient one-norm at most $2^H$. There is an integer $b\ge2$, depending only on $D,H,\eta$, such that any readings
$$
                   \lambda_i=\log_2 |P_i/Q_i|\quad(1\le i\le t)
$$
with $\lambda_1\ge b$ and $\lambda_{i+1}\ge 2b\lambda_i$ satisfy $t\le(1+\eta)q$.

**Proof.** Sums with digits from zero to $b-1$ have separation at least $b/2$: the largest differing term loses at most $(b-1)/(2b-1)$ of its magnitude to earlier ones. Apply the [product estimate of Note 1483](1483_logarithmic_scales_of_polynomial_quotients_in_shared_real_parameters.md#english) to obtain
$$
          b^t\le {q+t(b-1)D\choose q}
                       (1+2(\log_2 3+t(b-1)H)/b).
$$
If $t>(1+\eta)q$, put $u=q/t$. Taking the $t$-th root and using the binomial bound gives
$$
                  b\le[e(1+bD/u)]^u(1+2\log_2 3+2tH)^{1/t}
                     \ll_{D,H} b^{1/(1+\eta)} .
$$
Here $u^{-u}$ is bounded for $0<u\le1$, and the constant is independent of the number of parameters. Taking $b$ large proves the lemma. $\square$

## 2. From positions to intervals

Consider a fixed partial test on $h\ge2$ ordered labels giving the integer
$$
                        \lfloor\log_2\lambda\rfloor,\quad
                 \lambda=\log_2 |P/Q|\ge1 .                        \tag{1}
$$
The test uses any of finitely many bounded-degree integer polynomial formulas with bounded coefficient one-norm. Take a nonempty set of positions $J$. A label used in $J$ supplies at most $q_0\ge2$ arbitrary real parameters, shared by all such uses of this label. In the other positions it supplies at most $q_1\ge q_0$ other parameters. The numbers $q_0,q_1$ are fixed integers. No common uncounted real parameters occur in the formulas.

Use the [witness definitions of Note 1587](1587_nearly_sharp_exponents_for_interval_selection_with_a_distinguished_coordinate.md#english), with $N$ labels, factor size $s$ and $r=N/s$. Put
$$
                     a=\frac{q_0+1}{h(q_0+1)-1}.
$$

**Proposition 2.** The number of disjoint intervals having witness number at least $d$, for $1\le d\le r$, is
$$
                  O\big(\min\{r d^{-1/h},\,r^{2-a}/d\}\big).
$$
For $D_0+1$ nested intervals with products on factors of size $2s$, the marked choice of Note 1587, Theorem 2 costs $O_{D_0}(N r^{1-a+1/D_0})$ pairs.

**Proof.** Take $\eta>0$ with $(1+\eta)q_0<q_0+1$. Use $b$ from Lemma 1. In any disjoint collection of qualifying intervals discard those containing an observed bin below $\lceil\log_2 b\rceil$. This loses at most a constant since (1) gives nonnegative bins. In increasing order partition the remaining intervals cyclically into $g$ classes with $2^{g-1}\ge2b$.

In one class, choose one observed bin from each of any subcollection of the intervals, with any realizing tuple for each bin. The successive readings are separated by a factor at least $2b$, because the other $g-1$ intervening intervals contain observed integer bins. If the labels in positions of $J$ come from $E$ and the others from $F$, Lemma 1 gives at most
$$
                       (1+\eta)(q_0|E|+q_1|F|)
$$
represented intervals. Apply the sampling proof of Note 1587, Theorem 1 to this class, using the intervals as colors. The distinguished coefficient $C=(1+\eta)q_0$ gives $k=q_0+1$ in [Note 1586, Corollary 3](1586_a_power_saving_for_matchings_in_hypergraphs_with_few_induced_colors.md#english). Sum over the bounded number of classes. The discarded intervals are absorbed since $d\le r$. The nested choice uses only the disjoint interval bound, so the proof of Note 1587, Theorem 2 applies without any further coloring. $\square$

In particular, this argument does not require a product to have a common bin or a common bin residue. We separated whole disjoint intervals.

## 3. Application to dimension five

Let $v_x=(1,x)$ for labels of a nonempty list of $n$ points in $\mathbb R^5$. Put $R\ge2$, $k=\lceil n/R\rceil$, and fix $0<\tau\le1$, $\xi,A>0$, $m\ge3$ an integer.

**Theorem 3.** There is a set of at most
$$
                            O(R^{4-4\tau/19+\xi})                  \tag{2}
$$
points such that any missed hull of $k$ labels has the following property. Among its labels are two five-tuples $I,J$ with four columns in common, and $m$ disjoint groups each of size at least $c k R^{-(2+\xi)\tau}$. The function
$$
                    t(x)=\log_2|[I,x]/[J,x]|
$$
of the two homogeneous determinants is defined on these groups and increases by at least one between groups. For every triple of labels in increasing group order it satisfies
$$
                      t(y)-t(x)>R^A(t(z)-t(y)).
$$
The simultaneous separation of all adjacent ratios in [Note 1528, Theorem 1](1528_five_witness_groups_and_the_exponent_nineteen_fifths_outside_rapid_chains.md#english) is retained.

**Proof.** Use the local construction of Note 1528. Its two fixed marks $B,C$ are independent whenever they are successful, by the diagonal determinant estimate there. Skip dependent pairs. As in [Note 1585](1585_a_single_normalized_four_column_determinant_at_a_five_dimensional_cut.md#english), take any linear coordinates in the four-dimensional quotient by their homogeneous span, writing $w_x$ for the image of a label. For each candidate positive reading $W$ the expression before taking the first logarithm in Note 1528, (2), is
$$
    \left|\frac{\det(w_{d_1},w_{d_2},w_{d_3},w_p)\,W(q)}
                  {\det(w_{d_1},w_{d_2},w_{d_3},w_q)\,W(p)}\right|. \tag{3}
$$
Indeed the determinants before projection differ from the quotient determinants by the same nonzero scalar and possibly a sign. Only evaluate the test where both products are nonzero and $W(p),W(q)>0$.

For use as an anchor $d_i$, divide $w_x$ by one of its nonzero coordinates, chosen once per label. One entry is then one and the other three are its real parameters. For use as $p$ or $q$, store the four entries of $w_x/W(x)$. Formula (3) is the quotient of two determinants in these normalized columns. There are only finitely many choices for the coordinate set to one. No coefficient of the quotient map enters separately. Thus Proposition 2 applies with
$$
                     h=5,\quad q_0=3,\quad q_1=4,\quad a=4/19 .
$$

For each pair $B,C$ the new cost of marking a label and a bin is $O_{D_0}(N(N/s)^{15/19+1/D_0})$. In Note 1528, Section 3, the number of records is now at most
$$
                     O_{D_0}\big(N^3(N/s)^{15/19+1/D_0} L\big).
$$
The successful count in the common simplex is unchanged. Take $L=R^\delta$ and $1/D_0+\delta<\xi/3$. The same recursion applies with $p_*=3+15/19=72/19>3$. Stopping at parameter $R^{1-\tau}$ gives exponent $p_*+(1-\tau)(4-p_*)+\xi$ as claimed. $\square$

Taking $\tau=1$ gives exponent $72/19+\xi$ when the specified singleton chains are excluded. The theorem does not bound the cost of hitting all hulls that contain these chains.
