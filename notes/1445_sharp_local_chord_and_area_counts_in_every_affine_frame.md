# 1445　每点的弦高和面积档数可以同时达到上界，允许逐点另选坐标

2026-12-24 UTC · [弦高表](1444_vertical_distances_to_chords_on_affine_and_projective_integer_images.md#main) · [按分母分组的面积界](1439_weak_nets_from_local_triangle_areas_and_images_of_integer_boxes.md#main) · [倍增读数](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) · [English proof](#english)

<a id="main"></a>

## 1　同一批点上的两个紧阶

用 $q$ 维整数向量、坐标绝对值至多 $H$，令 $U=\log_2(2qH)$。固定一个平面输入点 $p$。考虑其横坐标严格落在弦两端之间时的非零竖直弦高，以及以它为顶点的非零三角形面积，各自只数实际占用的二进档。下表给出 $q$ 充分大时的最坏阶。

| 映射 | 竖直弦高 | 三角形面积 |
| --- | --- | --- |
| 任意实仿射映射 | $\Theta(q^3U)$ | $\Theta(q^2U)$ |
| 任意实射影映射 | $\Theta(q^4U)$ | $\Theta(q^4U)$ |

下界可在同一个无三点共线的样本中对任意预定的 $1-\delta$ 比例的点同时达到，$\delta>0$ 固定。每个这样的点可独立挑选仿射坐标系，甚至在看完整个样本后再选。射影分母可以全为正，且射影例中的两个下界都只用横向跨度相差不到二倍的弦。

<a id="scope"></a>

## 2　对弱网方法的含义

因此，若要求逐点备齐每条弦对应的定比平移，1444 的单点清单长度不能按更小的阶统一估计。射影情形下，1439 在分组之后才得到 $q^3U$ 型的总面积费用。未经分组直接对原样本求逐点面积档数的均值会真实达到 $q^4U$。这些计数没有要求任一三角形是重查询，未给一般弱网添加下界。

<a id="english"></a>

# Sharp local chord and area counts in every affine frame

**Abstract.** For a planar image of integer vectors of dimension $q$ and height at most $H$, set $U=\log_2(2qH)$. The worst number of occupied dyadic bins of vertical distances from a site to chords above or below it is of order $q^3 U$ for affine images and $q^4 U$ for projective images. For triangle areas at the same site the orders are $q^2 U$ and $q^4 U$. The lower examples work simultaneously at almost all sites, even when the coordinate frame can be chosen separately at each site.

## 1. Statement and upper bounds

A vertical distance at $p$ uses a chord $uv$ with the abscissa of $p$ strictly between those of $u,v$. It is the absolute difference between the ordinate of $p$ and that of the line $uv$ at this abscissa. A bin of a positive quantity $a$ is $\lfloor\log_2 a\rfloor$. Omit zero values throughout.

**Theorem.** Fix $0<\delta<1$. For all sufficiently large $q$ depending on $\delta$, uniformly in integers $H\ge1$, there are the following two finite planar sets with no three collinear sites. Each is obtained by a single real map on a subset of $[-H,H]^q\cap\mathbb Z^q$. At least a fraction $1-\delta$ of the sites simultaneously have the following numbers of bins, in every invertible affine frame:
$$
\begin{array}{c|cc}
 &\text{vertical distances}&\text{triangle areas}\\ \hline
 \text{affine map} &\Omega(q^3 U)&\Omega(q^2 U)\\
 \text{projective map} &\Omega(q^4 U)&\Omega(q^4 U)
\end{array}
$$
All projective denominators at the chosen vectors are positive. In the projective example both counts can use the same chords with ratio of maximum to minimum horizontal span less than two. These orders are also upper bounds at every individual site in the respective models.

The upper bounds for vertical distances follow from the [chord calculation](1444_vertical_distances_to_chords_on_affine_and_projective_integer_images.md#english). For areas use twice the area. In the affine case this absolute determinant at a fixed site is a linear reading of dimension $q^2$ on products of integer differences. In the projective case write $Tz_u=(a_u,c_u,d_u)$ with $u=(a_u/d_u,c_u/d_u)$. For fixed $p$ the absolute determinant is
$$
                  \frac{|\det((p,1),Tz_u,Tz_v)|}{|d_u d_v|}.
$$
The numerator and denominator are readings in dimension $q^2$ on integer products of height at most $H^2$. The logarithmic cover quoted in the chord calculation gives the claimed bounds. An affine change of frame can be incorporated in the map.

## 2. Two point lists

Take $m=\lfloor q/20\rfloor$. By the [doubling theorem for integer readings](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english), there is a positive list
$$
     B_1<\cdots<B_b,\qquad b=\Theta(m\log_2(2mH)),\qquad
                           B_{l+1}/B_l\ge 2^{12},
$$
read by one real linear functional on $m$ integer entries of height at most $H$. Reverse signs of the integer vectors when needed and retain every twelfth term of a doubling sequence. Rescale so $B_1=1$. Take $L>2^{16}B_b$ and put
$$
               C_j=L^{-1-j},\quad A_i=L^{mi},\quad
               E_i=L^{m^2 i},\quad D_k=L^{mk}
                  \qquad (0\le i,j,k<m).
$$
Choose a common $a>0$ so that $a B_b<10^{-4}$. Use the origin as a temporary center.

In the affine example take all
$$
                   u_{il}=(-A_i,aB_l),\qquad v_j=(C_j,0).
$$
The absolute determinant through the center and the horizontal chord length are
$$
                        aB_l C_j,\qquad A_i+C_j .
$$
Thus the distances are within a factor two of $a B_l L^{-1-j-mi}$. They give $m^2 b$ separated readings. The areas already give $mb$ separated readings using only $i=0$.

In the projective example use all
$$
                   u_{il}=(-1,aB_l/E_i),\qquad v_{jk}=(C_j/D_k,0).
$$
The absolute determinant at the center is
$$
               aB_l C_j/(E_i D_k)=aB_l L^{-1-j-mk-m^2i}.
$$
All $m^3 b$ values in increasing order have ratio at least $2^{12}$ between consecutive terms, by the unique mixed radix indices and the choice of $L$. The chord lengths in the horizontal coordinate lie between $1$ and $1+1/L$.

The affine lists can be produced by a linear map using one block of $m$ integer coordinates for $B_l$ and two further blocks of unit vectors for the choices of $A_i,C_j$. In the projective lists use the lifted vectors
$$
                         (-E_i,aB_l,E_i),\qquad (C_j,0,D_k).
$$
Four blocks of size $m$ suffice, using independent unit vectors for the three indexed powers. An additional coordinate supplies the center lift $(0,0,1)$ when needed.

## 3. All frames and general position

Include also a copy of the lists rotated by a right angle, using separate coordinate blocks. Normalize the linear part of any chosen abscissa to a unit linear functional. On at least one of the two copies its absolute coefficient in the long direction is at least $1/\sqrt2$. The center projects strictly between the two endpoints of every indicated chord in that copy, since the transverse perturbation is at most $10^{-4}$ of the long coordinate. The projected length differs from the original horizontal length multiplied by this absolute coefficient by a relative error less than $1/100$. In particular the ratio of lengths in the projective example is less than two.

In any frame the new vertical height is the original absolute determinant times the absolute determinant of the change of frame, divided by the new horizontal span. The overall factor is common to all comparisons for a given center and frame. The ratios above leave room for small perturbations of every point, including the center. Indeed the absolute abscissa coefficient condition defines a compact set of unit functionals, all the strict projection inequalities hold on it, and there are only finitely many chords. The small perturbations can be chosen so consecutive heights and the indicated areas still have ratios exceeding $16$.

Use enough copies of the center to account for a fraction at least $1-\delta$ of the list. Assign every label, including each center copy, a distinct extra integer tag. We need $O_\delta(m^2\log(2mH))$ tags. For $H\le q^{10}$, $O_\delta(\log q)$ additional binary coordinates suffice. No three different vertices of a binary cube are collinear, as seen in a coordinate distinguishing two vertices. For $H>q^{10}$ the number of tags is at most $\lfloor\sqrt H\rfloor$ for large enough $q$, so use $(r,r^2)$ with consecutive positive integers $r\le\sqrt H$. These tags also have no three collinear. Use a common additional constant coordinate one. All these choices fit in dimension $q$.

Initially the tag coordinates and the new constant coordinate have zero coefficients. The augmented input vectors for each triple are linearly independent, by the tags and the common one. Thus the determinant expressing collinearity after the map is a nonzero polynomial in the coefficients, in the affine case using the affine independence of the input triple. A single arbitrarily small generic perturbation of the map avoids all these equations and keeps the finitely many denominators positive. Every center copy now has the asserted counts. $\square$

This proves sharpness for the local lists even when typical sites and adaptive frames are allowed. It imposes no heaviness constraint on individual triangles. In particular it does not give a lower bound of these orders for the size of weak nets. The [projective area estimate](1439_weak_nets_from_local_triangle_areas_and_images_of_integer_boxes.md#english) that pays a lower power of $q$ first separates the sites into classes.
