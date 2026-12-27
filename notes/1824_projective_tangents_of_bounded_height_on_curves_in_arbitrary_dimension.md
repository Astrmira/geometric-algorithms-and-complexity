# 1824　源空间任意维，各点可各自给切向选有理坐标，取点间距不受限

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [局部展开](1529_one_local_algebra_for_all_derivatives_on_rich_rational_curves.md#main) · [格线](298_sparse_boxes_and_rounding_a_linear_speed.md#main) · [整表有理编码](1533_weak_nets_for_heavy_flats_in_high_dimensional_rational_encodings.md#main) · [逐线方程](1539_a_four_thirds_weak_net_with_independent_algebraic_rules_on_the_lines.md#main) · [二阶导数清单](1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md#main) · [核验](../experiments/handbook_20261223/projective_tangents_and_curvature_lists.py) · [English proof](#english)

<a id="main"></a>

## 1　直线上的结论

给 $N$ 个标号。每个标号 $p$ 有源位置 $P_p\in\mathbb R^M$ 和平面像 $Z_p$。考虑任意多条实直线，每条指定一批源点在该线上的标号，同一行所用的源位置互异。每行用仿射参数 $t$，指定平面像由一条 $C^2$ 半代数曲线给出，描述复杂度至多固定的 $D$。曲线方程可逐行另选。要求以下两项。

1. 在每个标号 $p$ 有共同的实线性映射 $L_p$ 和取值于平面的齐次二次映射 $Q_p$。每条过它的指定行以速度 $v$ 经过 $P_p$ 时，平面曲线的速度与加速度为 $L_p v,Q_p(v)$。一个充分条件是存在共同的 $C^2$ 映射，在所用线段上有给定的限制。只用到每个 $p$ 处这两阶的一致性。
2. 对每个 $p$ 各有一个可逆实矩阵 $B_p$，使所用的每个方向都满足
$$
                B_p v=\lambda w,\qquad
      0\ne w\in\mathbb Z^M,\quad \|w\|_\infty\le2^{H_p},\qquad
                \lambda\in\mathbb R\setminus\{0\}.                  \tag{1}
$$
取 $H_p\ge1$，记 $\overline H=N^{-1}\sum_p H_p$。不限制 $\lambda$、$B_p$、$L_p$、$Q_p$ 的精度。不同标号的矩阵无须相同。

令 $R=N/k\ge2$，$L=\ln(2R)$，$E=\exp\sqrt{(\ln2)L}$。查询为在任一行中任取至少 $k$ 个指定标号的平面像凸包。每个标号子集只需保留一个行见证，故可始终按有限行族证明。

**定理 1。** 同时刺中全部查询只需
$$
              \boxed{\ O_D\big(R E L^{22}
                         (\overline H+\log(2L))\big).\ }             \tag{2}
$$
维数 $M$ 任意。每条线上位置的间距比、同步长方向覆盖率、各点位置的位数都未进入 (2)。例如实数坐标的源点在每个标号处可以有一套不同的基，只要所用射影方向在该基下有短整数代表即可。若 $k\ge R^\eta$，$\eta>0$ 固定，(2) 可改为 $O_{D,\eta}(R E L^{18}\overline H)$。

这里只刺所述子集的像凸包以及包含它们的凸集。特别地，若沿一列表这些查询需要 $R^{1+\delta-o(1)}$ 个刺点，固定 $\delta>0$，则任何满足这些条件的实现都有
$$
                            \overline H\ge R^{\delta-o(1)} .         \tag{3}
$$
$H_p$ 是位数。允许任意实切向的 [1539](1539_a_four_thirds_weak_net_with_independent_algebraic_rules_on_the_lines.md#main) 没有假定导数一致性。本篇没有把一般逐行方程都归入 (1)。

## 2　只需要两个导数的消元

给出包含定理 1 的推广。可以给每行一条 $C^2$ 源曲线，记其在各指定点所给参数处的速度、加速度为 $v,a$，假定 $v\ne0$。允许任意参数，只要求不同标号在本行用不同参数。取固定 $d\ge1$，要求每条源曲线有如下性质。

> 一个次数至多 $T$ 的实多项式，若在该行超过 $dT$ 个指定标号的源位置消失，则它沿源曲线在各指定位置的一、二阶导数都为零。对每个正整数 $T$ 成立。

仿射直线满足 $d=1$。行坐标为共用分母、分子分母次数至多 $d$ 的有理函数且在各指定参数处有定义时也成立，清除分母即得。把平面像的两个导数改为
$$
                     L_p v,\qquad L_p a+Q_p(v).
$$
在 (1) 之外还要求对同一面旗（标号与行的一次关联），有
$$
           B_p a=\lambda^2 u+\beta w,\qquad
          u\in\mathbb Z^M,\quad \|u\|_\infty\le2^{H_p},
                        \quad\beta\in\mathbb R.                      \tag{4}
$$
(1)、(4) 容许任意正则换参。源直线取 $u=0$。

**引理 2。** 若 $\binom{T+r}{r}>N$，可从每行删至多 $dT$ 次关联，随后在每个 $p$ 选择至多 $s=r-1$ 个 $B_p$ 坐标，选取在该点共用。记对应子向量为 $\xi=(B_pv)_I,\ \zeta=(B_pa)_I$。有逐点固定的线性映射 $C_p$、齐次二次映射 $W_p$，使每次保留关联的两个平面导数都等于
$$
                    C_p\xi,\qquad C_p\zeta+W_p(\xi).                 \tag{5}
$$

**证明。** 给出 [1529](1529_one_local_algebra_for_all_derivatives_on_rich_rational_curves.md#main) 的两阶版本，以便矩阵可以逐点更换。在当前点 $p$ 把所有当前关联排成一列。把线性形式 $l$ 映到
$$
                    ((l(v_i))_i,(l(a_i))_i)
       \pmod{\{(0,(Q(v_i))_i):Q\text{ 是实齐次二次型}\}}.             \tag{6}
$$
若秩小于 $r$，用 $B_p$ 的若干行选像空间的一组基。任意线性形式的速度都是所选速度的线性组合，加速度用同一线性组合再加一个速度二次型。全部速度已由所选速度线性给出，故二次型也可只用所选速度，得 (5)。

迭代删去当前长度至多 $dT$ 的行，并去掉孤立标号。遇到 (6) 的秩小于 $r$ 的点，固定该点现在的全部关联及所选坐标，将该点移出。固定的关联计为保留，短行移出时仅丢掉它余下的关联。

若停在非空表且各点的秩至少 $r$，取共同的 $r$ 个一般线性形式给出投影 $\pi$，使它们在每点的 (6) 中独立。有限个满秩条件可同时满足。取在当前投影点列上消失的最低次非零多项式 $P$，次数至多 $T$。其梯度在某个投影点非零，否则一条非零偏导就违反最低次。各行仍超过 $dT$ 项，对 $P\circ\pi$ 用源曲线性质。在该点每个方向上有
$$
 l(v)=0,\qquad
 l(a)=-(\pi v)^\top \nabla^2 P(\pi P_p)\,\pi v,\qquad
 l=\nabla P(\pi P_p)\cdot\pi .
$$
这恰给出 (6) 中的非平凡关系，矛盾。$\square$

## 3　计数时消去一切速度倍率

**定理 3。** 在第 2 节的假设下，定理 1 仍成立，常数还允许依赖 $d$。更精确地，若 $k\ge8d$，取
$$
               T=\lfloor k/(4d)\rfloor,\qquad
               s=r-1\ge1,\qquad \binom{T+r}r>N ,
$$
则横截数至多
$$
                  O_{d,D}\big(R E L^{18}
                      s^4(\overline H+\log(2s))\big).               \tag{7}
$$

**证明。** 每份查询在引理 2 后仍有至少 $3k/4$ 个指定标号。平面曲线可切为 $O_D(1)$ 个常值段、直线段、单点、或横坐标导数及曲率行列式均非零的图像段。这由半代数单调分解应用于两阶导数得到。若横坐标恒定则用直线。若横坐标导数非零而行列式恒零，也是直线。取带最多余标号的一段，保留至少 $c_D k$ 个。共线情形直接适用 [1823](1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md#main)。

对图像段，在任一所用 $p$，令 $w_I,u_I$ 是 (1)、(4) 在所选坐标上的限制，并写
$$
                     V=C_p w_I,\qquad
                     U=C_p u_I+W_p(w_I).
$$
由 (5)，实际速度与加速度是 $\lambda V$ 和 $\lambda^2 U+\beta V$。将图像记为 $y=g(x)$，故
$$
                 g''(x_p)=
        \frac{\det(\lambda V,\lambda^2 U+\beta V)}
             {(\lambda V_x)^3}
              =\frac{\det(V,U)}{V_x^3}.                             \tag{8}
$$
这里同时消掉了任意切向加速度和任意非零换参倍率。

分子是 $O(s^3)$ 个整数单项式的一个固定实线性形式，这些项来自 $w_i u_j$ 和 $w_i w_j w_l$，绝对值至多 $2^{3H_p}$。$V_x$ 是至多 $s$ 个有界整数上的实线性形式。记 $B=H_p+\log_2(2s)$。对同一点的全部余行，非零分子绝对值能落在 $O(s^3)$ 个对数长度 $O(B)$ 的区间中，非零 $|V_x|$ 则只需 $O(s)$ 个这样的区间。

为核对这一步，给 $a$ 个变量上的固定线性形式，整数输入逐项绝对值至多 $2^{3H_p}$。令 $b=2^{\lceil10B\rceil}$，从最小未覆盖的正绝对值 $z$ 开出 $[z,bz]$。若开出 $l$ 段，起点比逐次严格超过 $b$，以 $0,\ldots,b-1$ 为数字的 $b^l$ 个和互异。用改变符号后的整数向量计数得
$$
                       b^l\le(1+2lb\,2^{3H_p})^a .
$$
因 $a\le C s^3$，若 $l/a\ge1$，取以 $b$ 为底的对数即得 $l/a\le O(1)+\log_b(l/a)$，故 $l=O(a)$。这是 [273 引理 2](273_rational_grid_curves_and_cubic_direction_counts.md#main) 的计数。配对区间并用 (8)，$p$ 所需的二进档数至多 $O(s^4 B)$。这份清单对该点全部保留的行同时有效。用 1823 式 (3) 得 (7)。

若 $k\le C_d L^3$，取全表即得 (2)。其余情况可取 $r=O_d(1+\log R/\log k)$，因为 $T\ge k/(8d)$，取这个量至少六倍并向上取整后，$T/r\ge k^{1/2}$（调大 $C_d$），由 $\binom{T+r}{r}\ge(T/r)^r$ 即可。于是 (7) 给出 (2) 及 $k\ge R^\eta$ 时的版本。$\square$

证明使用的有理数据只描述射影方向以及二阶横向变化。源位置可以没有指定位数，平面像也可以没有任何已知有理表示。反过来，只给各行上的平面点单独插值，并不能保证 (5) 或 (8) 的共同系数。

---

<a id="english"></a>

# 1824　Projective directions of bounded height in arbitrary ambient dimension

## 1　Lines

Each of $N$ labels $p$ has a source position $P_p\in\mathbb R^M$ and a planar image $Z_p$. Take any number of real lines with designated labels at distinct positions on each line. In an affine parameter on the line a $C^2$ semialgebraic curve of bounded description complexity $D$ gives their planar images. Different rows may have different equations. Require the following.

* At each label there are a common real linear map $L_p$ and a homogeneous quadratic map $Q_p$ into the plane. For a designated line with velocity $v$ through that label the image velocity and acceleration are $L_p v,Q_p(v)$. A common $C^2$ map restricting to these curves suffices. Only agreement to second order at designated labels is used.
* Each $p$ admits its own invertible real matrix $B_p$ such that for each designated direction
$$
                   B_p v=\lambda w,\qquad 0\ne w\in\mathbb Z^M,
             \quad\|w\|_\infty\le2^{H_p},\quad \lambda\ne0 .         \tag{1}
$$
Take $H_p\ge1$ and $\overline H=N^{-1}\sum_p H_p$. No precision constraint applies to the real maps or multipliers.

Put $R=N/k\ge2$, $L=\ln(2R)$, $E=\exp\sqrt{(\ln2)L}$. Queries are hulls of the planar images of any $k$ or more designated labels within a row. One row witness per subset of labels suffices, so the family can be taken finite.

**Theorem 1.** A transversal has size
$$
                          O_D(R E L^{22}(\overline H+\log(2L))).     \tag{2}
$$
There is no bound on $M$, the spacing ratio on any line, the reuse frequency of a direction or the precision of the source positions. For $k\ge R^\eta$, fixed $\eta>0$, the bound becomes $O_{D,\eta}(R E L^{18}\overline H)$. A family of these queries requiring $R^{1+\delta-o(1)}$ points, fixed $\delta>0$, must therefore have
$$
                             \overline H\ge R^{\delta-o(1)} .       \tag{3}
$$
This measures bit length. The more general linewise equations in [1539](1539_a_four_thirds_weak_net_with_independent_algebraic_rules_on_the_lines.md#english) do not by themselves ensure compatibility of derivatives.

## 2　Elimination to second order

More generally allow a $C^2$ source curve per row with derivatives $v,a$ at each designated parameter, $v\ne0$. Labels on a row have distinct parameters. Assume a fixed $d\ge1$ with this property for every integer $T\ge1$.

> If a polynomial of degree at most $T$ vanishes at more than $dT$ designated source positions on a row, its first and second derivatives along the curve vanish at all designated parameters of that row.

Lines satisfy this for $d=1$, as do rational curves with numerator degrees and common denominator degree at most $d$, with denominator nonzero at each designated parameter, by clearing denominators. Require image derivatives $L_p v,L_p a+Q_p(v)$ and in addition to (1) require
$$
                     B_p a=\lambda^2 u+\beta w,\qquad
          u\in\mathbb Z^M,\quad \|u\|_\infty\le2^{H_p},
                         \quad\beta\in\mathbb R .                  \tag{4}
$$
Regular changes of parameter preserve (1) and (4). For lines take $u=0$.

**Lemma 2.** If $\binom{T+r}{r}>N$, delete at most $dT$ occurrences from each row. One can then choose at most $s=r-1$ coordinates of $B_p$ at each $p$, common to its retained occurrences. With $\xi=(B_p v)_I,\ \zeta=(B_p a)_I$, the two image derivatives have the form
$$
                         C_p\xi,\qquad C_p\zeta+W_p(\xi)            \tag{5}
$$
for fixed linear and homogeneous quadratic maps at $p$.

Here is a second order version of [1529](1529_one_local_algebra_for_all_derivatives_on_rich_rational_curves.md#english) allowing varying bases. At each current label send a linear form $l$ to
$$
                    ((l(v_i))_i,(l(a_i))_i)
       \pmod{\{(0,(Q(v_i))_i):Q\text{ a real quadratic form}\}},    \tag{6}
$$
over the current occurrences. If the rank is below $r$, select rows of $B_p$ giving a basis of the image. Every velocity coordinate is a linear combination of the selected ones. Acceleration uses the same combination plus a quadratic form in velocities, which can now use just the selected components. This proves (5) there.

Remove rows of current size at most $dT$ and isolated labels. Whenever a label has rank below $r$, record all its current occurrences with the selected coordinates and remove the label. Recorded occurrences are retained. A short row loses only its remaining occurrences.

If this stops with a nonempty table and ranks at least $r$, take $r$ generic common linear forms giving a projection $\pi$ independent in (6) at every current label. Finitely many full rank conditions hold simultaneously. Choose a nonzero polynomial $P$ of least degree vanishing on the current projected points, of degree at most $T$. Its gradient is nonzero at some such point by minimality. All current rows have more than $dT$ occurrences, so for $P\circ\pi$ at that label
$$
                l(v)=0,\qquad l(a)=-(\pi v)^\top\nabla^2P(\pi P_p)\pi v,
                      \qquad l=\nabla P(\pi P_p)\cdot\pi .
$$
This contradicts independence in (6). $\square$

## 3　Counting after cancellation of speed

**Theorem 3.** Theorem 1 holds under Section 2 with constants depending also on $d$. For $k\ge8d$, set $T=\lfloor k/(4d)\rfloor$. For $s=r-1\ge1$ with $\binom{T+r}{r}>N$, a bound is
$$
                    O_{d,D}(R E L^{18}
                         s^4(\overline H+\log(2s))).                 \tag{7}
$$

At least $3k/4$ witnesses of each query survive Lemma 2. Split each planar curve into $O_D(1)$ constant pieces, straight pieces, singletons or graph arcs with nonzero horizontal velocity and nonzero curvature determinant. This follows from semialgebraic decomposition of the first two derivatives. A constant abscissa gives a line, as does zero determinant with nonzero horizontal derivative. Use the piece containing the most survivors, at least $c_D k$. The collinear case is covered by [1823](1823_piercing_by_a_short_list_of_second_derivative_scales_at_each_site.md#english).

On a graph arc at $p$ let $w_I,u_I$ be the selected subvectors in (1) and (4), and write $V=C_p w_I$, $U=C_p u_I+W_p(w_I)$. By (5) the actual derivatives are $\lambda V,\lambda^2 U+\beta V$. Thus for the graph $y=g(x)$ we have
$$
                       g''(x_p)=
           \frac{\det(\lambda V,\lambda^2 U+\beta V)}
                {(\lambda V_x)^3}
                     =\frac{\det(V,U)}{V_x^3}.                      \tag{8}
$$
Both the tangential part of acceleration and the arbitrary nonzero change of speed cancel.

The numerator is a fixed linear form in $O(s^3)$ integer monomials of the forms $w_i u_j$ and $w_i w_j w_l$ of magnitude at most $2^{3H_p}$. The denominator base is a linear form in at most $s$ bounded integers. Put $B=H_p+\log_2(2s)$. Absolute nonzero numerators at this label fit in $O(s^3)$ intervals of logarithmic length $O(B)$, and absolute nonzero $V_x$ in $O(s)$ such intervals.

Indeed, for a linear form in $a\le C s^3$ variables with integer inputs bounded by $2^{3H_p}$, put $b=2^{\lceil10B\rceil}$. Cover starting at the smallest uncovered positive absolute value $z$ by $[z,bz]$. If $l$ intervals are used, starting values have successive ratios greater than $b$. Their sums with digits $0,\ldots,b-1$ are distinct. Counting sums of the corresponding signed integer input vectors yields
$$
                         b^l\le(1+2lb\,2^{3H_p})^a .
$$
For $l/a\ge1$, base $b$ logarithms give $l/a\le O(1)+\log_b(l/a)$, so $l=O(a)$, as in [273, Lemma 2](273_rational_grid_curves_and_cubic_direction_counts.md#english). Pairing the intervals in (8) gives $O(s^4 B)$ dyadic bins at $p$ for all retained rows together. Apply (3) of 1823 to get (7).

For $k\le C_d L^3$ taking the entire input suffices for (2). Otherwise one can take $r=O_d(1+\log R/\log k)$ since $T\ge k/(8d)$. Taking the ceiling of six times the parenthesized quantity gives $T/r\ge k^{1/2}$ for large enough $C_d$, and $\binom{T+r}{r}\ge(T/r)^r$. This proves both asserted bounds. $\square$

The rational data constrain just projective directions and transverse acceleration. Separate interpolation at the planar labels on each row does not ensure common coefficients in (5) or (8).
