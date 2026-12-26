# 1738　共线点对与加权面积档里的三项等差数列

2026-12-26 UTC · 手册第 2 问 · [两段同时读数](1737_one_area_scale_for_all_pairs_on_two_pieces_of_a_concave_row.md#main) · [有限核验](../experiments/handbook_20261223/concave_turns_and_area_progressions.py) · [English proof](#english)

<a id="main"></a>

## 1　原输入上的检验量

设有限支撑平面概率 $\mu$ 的一般凸集弱 $1/R$ 网最小大小为 $f(\mu,R)$。允许删去质量至多 $R^{-\delta}$ 的点，$\delta>0$ 固定。对其余点假定有共同实矩阵表示
$$
             (p,1)=Tz_p/d_p,\qquad d_p\ne0,\qquad
 z_p\in[-H,H]^q\cap\mathbb Z^q,\quad H\ge1,\quad q\ge2.
$$
令 $V=\lceil\log_2(32RqH)\rceil,\ K=\sqrt R/(Vq^2)$。在原始可用点集上记
$$
 \begin{split}
 U_p(u,v)&=|\det((p,1),Tz_u,Tz_v)|,\\
 \mathcal M_p&=\{\lfloor\log_2 U_p(u,v)/V\rfloor:U_p(u,v)>0\}
                      +([-8,8]\cap\mathbb Z),\\
 P_p^*&=\#\{(j,d)\in\mathbb Z^2: |d|>100,\quad
                             j,j+d,j+2d\in\mathcal M_p\}.
 \end{split}
$$
按 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main) 有 $|\mathcal M_p|\ll q^2$。这里只计整数档，不按点对或见证重数计。$\lessapprox$ 表示允许一致的 $R^{o(1)}$ 损失。

**定理 1。** 若 $f(\mu,R)\ge R^{3/2-o(1)}$ 且 $K\ge R^\eta$，$\eta>0$ 固定，则至少 $R^{3/2-o(1)}$ 个不同的可用点 $p$ 各满足
$$
   \boxed{\displaystyle
    P_p^*\gtrapprox q^2\max\{K,\ K^2/q^{1/3},\ K^8/q^3,\
                                      K^{12}/q^{79/17}\}.}          \tag{1}
$$
特别地，若 $V=R^{o(1)}$ 且 $q=R^{34/167+o(1)}$，则每个这样的点需要至少 $q^{48/17-o(1)}$ 个等差数列。此时 $K=q^{31/68+o(1)}$。

**推论 2。** 固定 $\gamma\ge0$。除至多 $R^{3/2-\delta}$ 个点外若有 $P_p^*\le q^{2+\gamma}R^{o(1)}$，令
$$
 \rho(\gamma)=\min\left\{\gamma,\ \frac{\gamma+1/3}{2},\
       \frac{\gamma+3}{8},\ \frac{\gamma+79/17}{12},\ \frac{31}{68}\right\}.
$$
当 $q^{2+\rho(\gamma)}V\le R^{1/2-\delta}$ 时有 $f(\mu,R)=O(R^{3/2-c})$，其中 $c>0$。例如在 $V=R^{o(1)}$ 时，$P_p^*\le q^2R^{o(1)}$ 允许 $q\le R^{1/4-\delta}$。$P_p^*\le q^{5/2}R^{o(1)}$ 允许 $q\le R^{6/29-\delta}$。不要求分母本身的短和唯一。这是带面积条件的界，无附加条件的门槛仍用 [1736](1736_an_extra_position_before_the_walk_and_a_dimension_threshold_of_34_over_167.md#main)。

推论直接由 (1) 和 1736 得出。否则沿某子列 $f(\mu,R)\ge R^{3/2-o(1)}$，且 $K\ge q^{\rho(\gamma)}R^\delta$。例外点数少于定理提供的起点数，而 (1) 与 1736 给出 $K\lessapprox q^{\rho(\gamma)}$，矛盾。

## 2　固定差值的点对

由 [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) 提取 $m=R^{1/2+o(1)}$ 的表。记 $k=m/(Vq^2)$，$r=1/k$。用 [1735](1735_projective_integer_images_reach_the_dimension_exponent_23_over_113.md#main) 的分组与格心构造，组号 $g(p)=\lfloor\log_2|d_p|/V\rfloor$ 不变。我们有
$$
   b\ll q,\qquad \sqrt b\lessapprox t\lessapprox b.
$$
用 [1737](1737_one_area_scale_for_all_pairs_on_two_pieces_of_a_concave_row.md#main) 处理已经固定组数和行内组占用量的关联，保留 $m^{3-o(1)}$ 个起点。该文只在开头选择一次这两个参数，其后的操作不改变它们。每个起点有 $N\gtrapprox q^2 k$ 个互异 $A$，每个 $A$ 的两段各有 $\gtrapprox t$ 个移位。每个 $(A,Y)$ 给出 $(A+Y,A+2Y)$，两项都在大小 $O(q^2)$ 的同一平移集 $M_p$。由第一项和 $Y$ 就能确定 $A$，所以 $kt\lessapprox b$。这也说明 $t\gtrapprox k$，两段可用不交移位集，且每个 $Y$ 可舍去 $|Z-Y|\le100$ 的至多 201 个第二段移位。继续用 1737 的直接计数得
$$
                  P_p^*\gtrapprox q^2 k t^2/b .                   \tag{2}
$$
取共同大小的移位集，$A$ 决定行，两项读数与移位的关系正是 1735 所需的关系。各移位均在行上距起点至少 $m^{-o(1)}$ 的格内。因此 [1736 末式](1736_an_extra_position_before_the_walk_and_a_dimension_threshold_of_34_over_167.md#main) 同样给出
$$
                         k^{34}t^{17}\lessapprox q^2 b^{22}.        \tag{3}
$$

沿用 1735 的有标号格心，计重数共有 $\lessapprox t^2$ 个，同一标号 $\lessapprox t^2/b$ 个。对 $r\le u\le1$，半径 $u$ 的球与半宽 $u$ 的带内分别有 $\lessapprox t^2 u^2,\lessapprox t^2u$ 个格心，对起点有同样的界但把 $t^2$ 换成 $m^3$。对起点 $p$ 和整数 $d$，记 $R_p(d)$ 为有序格心对 $(x,y)$ 数，要求
* 两标号之差为 $d$，且 $|x-y|\ge m^{-o(1)}$；
* $p$ 到 $xy$ 的距离至多 $m^{o(1)}r$。

这里固定一致的次幂损失以包含所选两段给出的所有点对。这是因为行的带宽小于任意负幂，格心误差 $O(r)$，而两段点对横距至少 $m^{-o(1)}$。

**引理 3。** 有
$$
               \sum_{p,d}R_p(d)^2\lessapprox m^3t^8 r^2/b .         \tag{4}
$$
取同差的两对 $(x,y),(x',y')$，将两条直线夹角正弦与 $r$ 的较大者分到二进档 $\asymp v$。若有共同起点，两条直线在有界区域内相距至多 $m^{o(1)}r$，所以 $x'$ 必在 $xy$ 的 $m^{o(1)}v$ 带内。前一对至多 $\lessapprox t^4$ 种，继而 $x'$ 有 $\lessapprox t^2v$ 种选择，$y'$ 的标号已定，至多 $\lessapprox t^2/b$ 种。两带相交处至多 $\lessapprox m^3 r^2/v$ 个起点。确实，$v\lessapprox r$ 时用单带界，其余情形交平行四边形加厚 $r$ 后面积 $\lessapprox r^2/v$，用半径 $r$ 的球覆盖。相乘并求和即得 (4)，包括同一格心对重复两次的情形。

## 3　等差数列的重数

由 (4)，对至少一半起点有 $\sum_d R_p(d)^2\lessapprox t^8/(bk^2)$。固定其中一个。对 $A$ 以及两段移位 $Y,Z$ 仍计
$$
                       (A+2Y,A+Y+Z,A+2Z).
$$
一个首项 $j$、公差 $d=Z-Y$ 的数列至多被计 $R_p(d)$ 次。给两格心定序使标号差为 $d$，这对格心恢复 $Y,Z$，再由首项恢复 $A$。每个公差至多 $O(q^2)$ 个首项。用柯西不等式得到
$$
 (q^2 k t^2)^2\lessapprox P_p^* q^2 \sum_d R_p(d)^2,\qquad
                    P_p^*/q^2\gtrapprox b k^4/t^4 .               \tag{5}
$$
(2) 单独给 $k$，与 (5) 按 $2:1$ 取几何平均给 $k^2/b^{1/3}$。在 (5) 里分别代入 $t\lessapprox b/k$ 与 (3)，得到 $k^8/b^3$ 与 $k^{12}/(q^{8/17}b^{71/17})$。最后 $b\ll q$ 且 $k=K R^{o(1)}$，得到 (1)。

<a id="english"></a>

# Collinear pairs and arithmetic progressions in weighted area bins

Let $f(\mu,R)$ denote the minimum weak $1/R$-net size for all convex sets for a finitely supported planar probability. Outside mass at most $R^{-\delta}$, $\delta>0$ fixed, assume a common real matrix representation
$$
             (p,1)=Tz_p/d_p,\qquad d_p\ne0,\qquad
 z_p\in[-H,H]^q\cap\mathbb Z^q,\quad H\ge1,\quad q\ge2.
$$
Use $V=\lceil\log_2(32RqH)\rceil,\ K=\sqrt R/(Vq^2)$, and the sets $\mathcal M_p$ of [1737](1737_one_area_scale_for_all_pairs_on_two_pieces_of_a_concave_row.md#english) on the original available points. The quantity being binned is $|\det((p,1),Tz_u,Tz_v)|$. By [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english), $|\mathcal M_p|\ll q^2$. Count progressions of integer bins without witness multiplicity by setting
$$
          P_p^*=\#\{(j,d)\in\mathbb Z^2: |d|>100,\quad
                             j,j+d,j+2d\in\mathcal M_p\}.
$$
Write $\lessapprox$ for uniform $R^{o(1)}$ losses.

**Theorem 1.** If $f(\mu,R)\ge R^{3/2-o(1)}$ and $K\ge R^\eta$ for fixed $\eta>0$, there are at least $R^{3/2-o(1)}$ different available anchors $p$ each satisfying
$$
    P_p^*\gtrapprox q^2\max\{K,\ K^2/q^{1/3},\ K^8/q^3,\
                                      K^{12}/q^{79/17}\}.
$$
In particular at $q=R^{34/167+o(1)}$ with $V=R^{o(1)}$ the progression count is at least $q^{48/17-o(1)}$ at every such anchor.

**Corollary 2.** For fixed $\gamma\ge0$ suppose $P_p^*\le q^{2+\gamma}R^{o(1)}$ with at most $R^{3/2-\delta}$ exceptional sites. Put
$$
 \rho(\gamma)=\min\left\{\gamma,\ \frac{\gamma+1/3}{2},\
       \frac{\gamma+3}{8},\ \frac{\gamma+79/17}{12},\ \frac{31}{68}\right\}.
$$
If $q^{2+\rho(\gamma)}V\le R^{1/2-\delta}$ then $f(\mu,R)=O(R^{3/2-c})$ for some $c>0$. For $V=R^{o(1)}$, $\gamma=0$ permits $q\le R^{1/4-\delta}$ and $\gamma=1/2$ permits $q\le R^{6/29-\delta}$. No uniqueness of short sums in the denominator set is assumed.

Indeed, failure gives a subsequence with $f(\mu,R)\ge R^{3/2-o(1)}$ and $K\ge q^{\rho(\gamma)}R^\delta$. Some anchor of the theorem is nonexceptional. Its bound and [1736](1736_an_extra_position_before_the_walk_and_a_dimension_threshold_of_34_over_167.md#english) imply $K\lessapprox q^{\rho(\gamma)}$, a contradiction.

**Proof of Theorem 1.** Use [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english) with $m=R^{1/2+o(1)}$ and set $k=m/(Vq^2)$, $r=1/k$. Use the bins and cell centers of [1735](1735_projective_integer_images_reach_the_dimension_exponent_23_over_113.md#english) with this width $V$, giving $b\ll q$, $\sqrt b\lessapprox t\lessapprox b$. Apply 1737 after fixing these parameters, keeping $m^{3-o(1)}$ anchors. Each has $N\gtrapprox q^2 k$ distinct $A$, each with $\gtrapprox t$ shifts on each piece. For each $(A,Y)$ the two integers $(A+Y,A+2Y)$ are in a common translate $M_p$ of $\mathcal M_p$. The first integer and $Y$ recover $A$, so $kt\lessapprox b$. Thus $t\gtrapprox k$ and we can use disjoint sets and omit at most 201 choices of $Z$ per $Y$ to ensure $|Z-Y|>100$. The direct count of 1737 gives
$$
                  P_p^*\gtrapprox q^2 k t^2/b .
$$
Use common list sizes. The first piece alone works in 1735 as $A$ determines the row and each witness is far from its anchor. The last inequality of [1736](1736_an_extra_position_before_the_walk_and_a_dimension_threshold_of_34_over_167.md#english) therefore gives $k^{34}t^{17}\lessapprox q^2 b^{22}$.

By 1735 there are $\lessapprox t^2$ group-labeled centers and $\lessapprox t^2/b$ per label. For $r\le u\le1$ balls of radius $u$ and strips of half-width $u$ have respectively $\lessapprox t^2u^2,\lessapprox t^2u$ centers, and the same bounds with $m^3$ replacing $t^2$ for anchors. Let $R_p(d)$ count ordered center pairs $(x,y)$ with label difference $d$, $|x-y|\ge m^{-o(1)}$ and $p$ within $m^{o(1)}r$ of their line. Fix uniform subpower losses covering the two pieces above. This is possible by the abscissa separation, superpolynomially small row residuals and $O(r)$ center error.

We claim $\sum_{p,d}R_p(d)^2\lessapprox m^3 t^8r^2/b$. Take two pairs $(x,y),(x',y')$ of the same difference. Sort the larger of $r$ and the absolute sine between the lines in dyadic bins $\asymp v$. With a common anchor in the bounded chart, $x'$ lies within $m^{o(1)}v$ of the first line. There are $\lessapprox t^4$ first pairs, then $\lessapprox t^2v$ choices for $x'$ and $\lessapprox t^2/b$ for $y'$ by its prescribed label. There are $\lessapprox m^3 r^2/v$ common anchors. For $v\lessapprox r$ use one strip. Otherwise cover the strip intersection by radius $r$ balls, using that after thickening by $r$ its area is $\lessapprox r^2/v$. Multiplication and summation prove the claim, including identical pairs.

For at least half the anchors $\sum_d R_p(d)^2\lessapprox t^8/(bk^2)$. Fix one. Count $(A+2Y,A+Y+Z,A+2Z)$ with one shift on each piece. A progression of first term $j$ and step $d=Z-Y$ occurs at most $R_p(d)$ times since its ordered center pair recovers $Y,Z$ and then $j$ recovers $A$. Each step has $O(q^2)$ possible first terms. Cauchy–Schwarz gives
$$
 (q^2 k t^2)^2\lessapprox P_p^* q^2\sum_d R_p(d)^2,\qquad
                    P_p^*/q^2\gtrapprox b k^4/t^4 .
$$
The direct count gives $k$, and combining it with this bound in geometric mean with weights $2/3,1/3$ gives $k^2/b^{1/3}$. Substituting first $t\lessapprox b/k$ and separately $k^{34}t^{17}\lessapprox q^2 b^{22}$ into the last bound gives $k^8/b^3$ and $k^{12}/(q^{8/17}b^{71/17})$. Use $b\ll q$ and $k=K R^{o(1)}$. $\square$
