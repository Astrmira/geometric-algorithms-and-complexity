# 1386　六维起一般凸集弱网的维数减二上界，双缺口补充证明

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [所用的前篇](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [English proof](#english)

<a id="main"></a>

## 结果与证明入口

本文与 [1379](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 一起给出所有固定维数 $d\ge6$ 的一般凸集弱网界
$$
              f_d(R)\le R^{d-2}\exp(C_d\log^{a_d}(2R)),\qquad
              a_6=a_7=2/3,\qquad a_d=1/2\ (d\ge8).
$$
七维起的上界主幂已见前篇。这里六维由五降到四，八维的余项指数由 $2/3$ 降到 $1/2$。手册原问仍需紧阶。

下面的英文证明与前篇使用相同的符号。分项推导依次是[两批标号间的误差乘积](1380_two_separated_gaps_and_a_product_bound_for_the_interpolation_errors.md#product)、[按投影坐标移动展开中心](1381_removing_the_constant_part_of_an_interpolated_row_at_a_gap.md#shift)、[反向尺度的高阶偏导](1382_extracting_a_row_by_higher_physical_derivatives_when_the_two_scales_go_in_opposite_directions.md#proof)、[复投影例外值](1383_a_complex_projection_value_for_two_translated_boxes_with_opposite_polynomial_dependence.md#main)、[实部约束及其参数数目](1384_two_real_parts_of_complex_projection_values_for_a_single_unknown_direction.md#dimension)和[递归与标号数](1385_an_upper_exponent_of_dimension_minus_two_for_convex_weak_nets_from_dimension_six_on.md#recovery)。另有[整数、有理数核验](../experiments/handbook_20261223/separated_gaps.py)，不代替一般证明。

<a id="english"></a>

# Weak epsilon-nets from dimension six on via two internal gaps and complex projections

**Abstract.** For convex sets in every fixed dimension $d\ge6$ we obtain weak $1/R$-nets of size $R^{d-2}\exp(O_d(\log^{a_d}(2R)))$, with $a_d=2/3$ for $d=6,7$ and $a_d=1/2$ for $d\ge8$. This extends the exponent $d-2$ to dimension six and improves the lower-order term in dimension eight. The main step recovers one row of an ordered coordinate system when two missing rows lie in distinct internal gaps. The errors from the two gaps satisfy a product bound. If neither gap gives an observable polynomial term, a bounded-valence estimate for a holomorphic branch gives two exceptional projection values with the same projection direction. Their real parts suffice for the parameter count.

## 1. Statement and dependence on the earlier proof

Write $f_d(R)$ for the minimum uniform bound on the size of a set of points in $\mathbb R^d$ meeting every convex set containing at least $n/R$ labels of an arbitrary nonempty finite list of length $n$ in $\mathbb R^d$. The net points may be anywhere in that space.

**Theorem.** For each fixed $d\ge6$ and $R\ge2$,
$$
              f_d(R)\le R^{d-2}\exp(C_d\log^{a_d}(2R)),\qquad
              a_d=\begin{cases}2/3& d=6,7,\\1/2&d\ge8.\end{cases}    \tag{1}
$$
The result holds also for finitely supported probability measures. The tight order asked for in [Handbook Chapter 47, Problem 2](https://arxiv.org/pdf/1702.03676#page=21) remains open.

We use [Research Note 1379](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english), hereafter I. Its Sections 1–5 provide the setup, Sections 6–9 recover a row for consecutive gaps, and Sections 10–12 convert such a recovery into a weak net. We give the remaining argument for **distinct internal gaps**, then verify all changes to the cost. The strict partition margins of I, (6), apply for $d>4$.

Write $t=d-2$, $m=d-1$ and $k=\lceil n/R\rceil$. We work in homogeneous columns with projected part $a=(1,x)\in\mathbb R^m$ and plane part $y$. On ordered groups of labels of a selected $k$-list we have a full positive system with $m$ visible rows and two hidden rows $g,h$. For the visible rows the preselected readings $u_0,\ldots,u_{m-1}$ are linear in $a$ and approximate the respective full rows to relative error $1/100$ after constant rescaling. The successive ratios in the full system increase between groups by factors greater than $H$, and the same holds for the prescribed bounds on the successive ratios in the projected system $u$. We may prescribe $H$ and any required constant number of groups. Each group has at least a fixed fraction of $k$ labels. To read a full row means to give a preselected function comparable to that row times a single unknown positive unit throughout the retained labels. We need the same choice on a positive fraction in each of any prescribed constant number of groups.

## 2. A product bound from the two gaps

Let $g$ lie just after visible index $L$, and $h$ just after $K$, with
$$
                  0\le L<K\le m-2,\qquad U=L+1 .
$$
We allow $U=K$. Choose one anchor group $A_j$ per visible row and leave two long batches of working groups in the gaps. Split the second batch into an early and a late part. Use the construction in I, Section 5. That construction of the curves uses only the codimension of the flat, so it applies equally to separated missing rows. We have known projected anchor representatives $a_j$, their interpolation coefficients $\lambda_j$, and nonzero polynomials $C_j$ of bounded degree $B$ in the plane. Some choice from the preselected menu satisfies
$$
 \begin{gathered}
 a=\sum_j\lambda_j(a)a_j,\qquad y=\Lambda a+p g+q h,\\
 C_j(\zeta_j)=0,\qquad \zeta_j=\Lambda a_j+p\alpha_j+q\gamma_j,\\
 |\alpha_j|\le G_j=u_j(a_j)\max_{x\in A_j} g(x)/u_j(x),\qquad
 |\gamma_j|\le T_j=u_j(a_j)\max_{x\in A_j} h(x)/u_j(x).
 \end{gathered}                                                     \tag{2}
$$
Here $p,q$ are independent plane vectors. The points $\zeta_j$, the map $\Lambda$ and the two vectors are unknown. A projected function at a label uses only its projected column.

For labels $v,w$ in the first and second batches, respectively, put
$$
       E(v)=h(v)+\sum_j|\lambda_j(v)|T_j,\qquad
       D(w)=g(w)+\sum_j|\lambda_j(w)|G_j .
$$
The two quantities need not be comparable to $h(v),g(w)$. We claim
$$
 \begin{split}
  \sum_j|\lambda_j(v)|G_j&=O_m(g(v)/H),\qquad
  \sum_j|\lambda_j(w)|T_j=O_m(h(w)/H),\\
  E(v)D(w)&=O_m(g(v)h(w)/H),\\
  |\lambda_i(w)|E(v)&=O_m(|\lambda_i(v)|h(w)/H)
                        \qquad(i=L,U).
 \end{split}                                                       \tag{3}
$$

The first line follows by I, (12), for each row in its own gap. To recall the calculation, for $j\le L$ we have
$$
     |\lambda_j(v)|=(1+O_m(1/H))
       \frac{u_L(v)}{u_j(a_j)}\prod_{l=j+1}^L S_l(a_l)^{-1},
              \qquad S_l=u_l/u_{l-1}.
$$
For $j\ge U$ use numerator $u_U(v)$ and product $\prod_{l=U+1}^j S_l(a_{l-1})$. The analogous formulas at $w$ use $K,K+1$. The determinant proof corrects adjacent inversions in each product. Each correction gains at least $H$, so the sorted diagonal gives the estimate. For $j\le L$ the product is at most $u_j(x)/u_L(x)$ for $x\in A_j$. Use the maximizer for $G_j$ and the growth of $g/u_L$ to obtain the first estimate on the left. The other side and the second batch follow by the same calculation.

Put $R_j=|\lambda_j(w)/\lambda_j(v)|$. Up to relative errors $O_m(1/H)$ we have
$$
 \frac{R_{j+1}}{R_j}=
 \begin{cases}
 S_U(a_U)/S_U(v)&j=L,\\
 S_{j+1}(a_{j+1})/S_{j+1}(a_j)&U\le j<K,\\
 S_{K+1}(w)/S_{K+1}(a_K)&j=K,\\
 1&\text{otherwise}.
 \end{cases}
$$
In particular $R_i\le 2 R_j$ for $i\le j$. The products also give
$$
              R_U\le 2u_K(w)/u_K(v),\qquad
              R_K\ge u_U(w)/(2u_U(v)).                             \tag{4}
$$
For example in $R_U$ use $S_l(a_l)\ge S_l(v)$, and in $R_K$ use $S_l(a_{l-1})\le S_l(w)$. The ratio $G_j/T_j$ is between the extreme values of $g/h$ on $A_j$.

Expand $D(w)E(v)$. In $|\lambda_i(w)|G_i|\lambda_j(v)|T_j$ for $i\le j$ we may interchange $v,w$ at cost at most two by the ordering of the $R_i$. For $i>j$ instead use $G_iT_j\le T_iG_j/H$. Each gives the required bound by the first line of (3). For $|\lambda_i(w)|G_i h(v)$ use $G_i/T_i\le g(v)/(Hh(v))$ if $i>L$, and $R_i h(v)=O_m(h(w)/H)$ otherwise by (4) and the growth of $h/u_K$. For $g(w)|\lambda_j(v)|T_j$ use $T_j/G_j\le h(w)/(H g(w))$ if $j\le K$, and $g(w)/R_j=O_m(g(v)/H)$ otherwise by (4) and the decrease of $g/u_U$. Finally $g(w)h(v)\le g(v)h(w)/H$.

For $i=L,U$, the bound for $R_i h(v)$ just used holds for both indices by (4). In $R_i E(v)$ each term with $j\ge i$ uses $R_i\le 2R_j$. For $j<i$ we have $j\le L$, so $|\lambda_j(v)|T_j=O_m(h(v)/H)$ by the left estimate since $h$ also follows $L$. This proves (3).

## 3. Removing a constant term in each interpolated scale

For any label $x$ put
$$
    G(x)=g(x)-\sum_j\lambda_j(x)\alpha_j,\qquad
    T(x)=h(x)-\sum_j\lambda_j(x)\gamma_j .
$$
By (3), $G(v)=g(v)(1+O_m(1/H))$ and $T(w)=h(w)(1+O_m(1/H))$. For each $i=L,U$ test $C_i$ at
$$
         Z_i(x)=\frac{y(x)-\sum_{j\ne i}\lambda_j(x)\zeta_j}{\lambda_i(x)}
              =\zeta_i+\frac{pG(x)+qT(x)}{\lambda_i(x)} .           \tag{5}
$$
Include all physical pure partial derivatives $\partial_l^r C_i$ for $l=1,2$ and $1\le r\le B$. As in I, Section 6, clearing denominators on the left side uses just the $m-1=t$ other curve points. The polynomial cone cover of I, Lemma 3, gives a common decomposition of the absolute values of the tests on nonexceptional labels for each of the two choices of $i$. Each absolute value, if nonzero, is comparable to its largest summand. For a fixed summand index we know a reading up to a common unit. All working labels have nonzero denominators. The right side of (5) allows changes of expansion center without changing any test.

**Bases on the two sides.** Interpolate $u_r$, $r\ge U$, at the left anchors $a_0,\ldots,a_L$ in the span of $u_0,\ldots,u_L$, using basis functions $\ell_j$ there. Write
$$
                       V_r=u_r-\sum_{j\le L}\ell_j u_r(a_j).
$$
These functions are a basis for the forms vanishing at the left anchors, with identity coefficients in the right coordinates. Moreover
$$
                       V_r(v)=u_r(v)(1+O_m(1/H)).
$$
Indeed the smaller Cramer determinant gives $|\ell_j(v)|\le2u_L(v)/u_L(a_j)$, and $u_r/u_L$ grows by at least $H$. Reverse this construction at the right anchors $a_{K+1},\ldots,a_{m-1}$ to obtain a basis $W_r$, $r\le K$, with $W_r(w)=u_r(w)(1+O_m(1/H))$. Expand
$$
          \sum_{j\ge U}\lambda_j\gamma_j=\sum_{r\ge U} b_r V_r,\qquad
          \sum_{j\le K}\lambda_j\alpha_j=\sum_{r\le K} c_r W_r .
$$
The other terms in the two residuals are controlled by the one-sided Cramer estimates, giving
$$
 \begin{split}
       T(v)&=h(v)(1+O_m(1/H))-\sum_{r\ge U} b_r V_r(v),\\
       G(w)&=g(w)(1+O_m(1/H))-\sum_{r\le K} c_r W_r(w).
 \end{split}                                                       \tag{6}
$$

Among the nonzero contributions in each sum, including the true row, any ratio of absolute values in increasing full row order grows between groups by factors of at least $H/4$. For each pair discard at most one group where the ratio comes within a factor $H^{1/4}$ of one. Each residual is its largest term up to relative error $O_m(H^{-1/4})$. Retain groups with the same leading index by a finite choice. This argument will also be applied after removing one term of (6).

**Translations.** Set $\kappa_L=0$. Expand $\lambda_U$ in the $V$ basis and let $d_U$ be its $V_U$ coefficient. Take $\kappa_U=b_U/d_U$. For $i=L,U$ let $e_{iK}$ be the $W_K$ coefficient of $\lambda_i$ and take $\rho_i=c_K/e_{iK}$. These choices have nonzero denominators and satisfy
$$
           |\kappa_i\lambda_i(v)|=O_m(E(v)),\qquad
           |\rho_i\lambda_i(w)|=O_m(D(w)).                            \tag{7}
$$
In fact for $j\ge U$ the $V_U$ coefficient of $\lambda_j$ equals its $u_U$ coefficient. This coefficient times $u_U(v)$ is $\lambda_j(v)(1+O_m(1/H))$. Keeping only the terms of the replacement determinant that use row $U$ at the inserted column preserves the sorted diagonal product. All dropped terms are smaller by at least $H$. The same holds for $j\le K$ with $W_K$ and $w$. Use these estimates in the expansions defining $b_U,c_K$, bounding by sums of absolute values.

In the first batch expand $C_i$ at $\zeta_i-q\kappa_i$, in the second at $\zeta_i-p\rho_i$. The respective variables in the plane basis $p,q$ are
$$
 \begin{array}{ll}
 X_A=G(v)/\lambda_i(v), &Y_A=T(v)/\lambda_i(v)+\kappa_i,\\
 X_B=G(w)/\lambda_i(w)+\rho_i, &Y_B=T(w)/\lambda_i(w).
 \end{array}                                                        \tag{8}
$$
For $i=U$ the term involving $V_U$ is removed in the first batch. For either $i$ the term involving $W_K$ is removed in the second. Apply the leading term argument of (6) also to the modified sums. Up to a common unit per entry and relative error $O_m(H^{-1/4})$, the resulting absolute scales are as follows.
$$
 \begin{array}{c|c|c}
    & |X| & |Y|\\ \hline
 A,\ i=L & g/u_L & h/u_L\ \text{or}\ u_j/u_L,\ j>L\\
 A,\ i=U & g/u_U & h/u_U\ \text{or}\ u_j/u_U,\ j>U\\
 B,\ i=L,U & g/u_K\ \text{or}\ u_j/u_K,\ j<K & h/u_K
 \end{array}                                                        \tag{9}
$$
In the first line both scales and their ratio $|Y/X|$ increase. In the other two lines $|X|$ decreases and $|Y|$ increases. All stated changes have factors at least $H/5$. When $T(v)$ in (6) is dominated by the true $h$, we may also use the unshifted test $i=U$ in the first batch. The two true scales then move in opposite directions and the expansion center is the actual zero $\zeta_U$.

## 4. Reading a scale by physical derivatives

Write $A(X,Y)=C(z+pX+qY)=\sum c_{ab} X^aY^b$ in any of these expansions. At a label put $M=\max |c_{ab}X^aY^b|$. Call a term large if its absolute contribution is at least $\delta M$, with $\delta=1/(100(B+1)^4)$. A true scale in (9) involves $g$ or $h$, and a known scale uses only the $u$ coordinates.

**Derivative lemma.** After discarding a bounded number of groups, a bounded set of readings suffices in either of the following cases.

* If one scale is true and the other known, it suffices that some large term involves the true variable.
* If both scales are true and move oppositely, it suffices that some nonconstant term is large.

In both assertions at least one of the true rows is read, with the choice allowed to depend on the label by a finite coloring.

**Proof.** Start from the given large term and all larger ones. Include all terms within a factor $1/\eta$ of the smallest currently included contribution until no more qualify. Put $N=(B+1)^2$ and choose $\eta>0$ with $N2^{2B}(B+1)!^2\eta<1/100$. Each included term has magnitude at least $\delta\eta^N M$. All excluded terms are smaller than the least included magnitude times $\eta$.

For a single included term the value has magnitude comparable to $M$. With one known scale divide by the known power of it and extract a root. A pure power works directly. For an isolated mixed term with both scales unknown, $|X A_X|,|Y A_Y|$ lie between $M/2$ and $2BM$. The physical gradient is $A_Xp^*+A_Yq^*$ for the dual basis. Outside at most one group one of $\|p^*\|_\infty/|X|,\|q^*\|_\infty/|Y|$ dominates by more than $16B$. The ratio of the absolute value to the gradient norm reads the corresponding scale.

Two included terms imply $|X|^e|Y|^f\asymp c_*$ for their exponent difference $(e,f)$ and a fixed positive unit $c_*$. A zero exponent costs at most one group per pair by separation, which we discard. Thus one known scale gives the other. With two true scales moving oppositely, differences of opposite signs also cost at most one group per pair. The remaining included terms have a unique member $(a_*,b_*)$ strictly largest in both exponents, with both positive.

Discard at most one further group so one dual scale dominates the other by a sufficiently large factor $D_B$. Suppose the first dominates and choose $j$ maximizing $|p_j^*|$. On $A(Xx,Yy)$ take the derivative $(\partial_x+\theta\partial_y)^{a_*}$ at $(1,1)$, where $\theta=Xq_j^*/(Yp_j^*)$. This equals $(X/p_j^*)^{a_*}\partial_j^{a_*}C$ at the test point. Among the included terms the pure $x$ derivative keeps only the largest pair. Excluded terms in that derivative contribute less than a hundredth of the magnitude of that pair. All terms involving $\theta$ contribute at most $N2^{2B}(B+1)!^2 M/D_B$, also less than a hundredth for sufficiently large $D_B$. Hence
$$
           |\partial_j^{a_*} C|\asymp
            |p_j^*|^{a_*}|c_{a_* b_*}|\,|Y|^{b_*}.
$$
This reads $|Y|$. Reverse the roles if the second dual scale dominates. Only the physical derivative index, fixed powers, known functions and choices of largest summands are used. $\square$

**Consequences.** If the unshifted test at $i=U$ is available with both true scales in the first batch, it has zero constant term and hence works. Otherwise the first line of (9) has a known second scale. Thus at any first-batch label with no reading by this lemma, for both $i=L,U$ every term involving $X_A$ has magnitude below $\delta M$ in the respective expansion. Likewise, at any second-batch label with no reading, for both $i$ every term involving $Y_B$ has magnitude below the corresponding threshold. The centers can be different in the two batches.

## 5. A lemma on two complex boxes

Let $F$ be a nonzero complex polynomial of degree at most $B$ with $F(0,0)=0$. For projection onto $y$ use its squarefree part $F_0$. Let $\Sigma$ be the zeros of its leading coefficient in $x$ times $\operatorname{Res}_x(F_0,\partial_x F_0)$ if the $x$ degree is positive, and the zeros of $F_0(y)$ otherwise. This is a finite set since the positive-degree polynomial is squarefree over $\mathbb C(y)$. The set includes degree drops and whole fibers. It is unchanged under $x\mapsto ax+by+c$ with $a\ne0$, and transforms naturally under invertible affine changes of $y$, since only degree drops and repeated roots on a fiber are at issue.

**Box lemma.** Suppose in $F(X_A x,b+Y_A y)$ every coefficient involving $x$ has magnitude below $\delta$ times the largest absolute coefficient. Suppose in $F(a+X_B x,Y_B y)$ the same holds for coefficients involving $y$. All four scales are nonzero. Put $L_*=|b|+|Y_A|$, $R_*=|a|+|X_B|$. There is a constant $c_B>0$ such that
$$
          L_*\le c_B |Y_B|,\qquad L_* R_*\le c_B |X_A Y_B|           \tag{10}
$$
imply $\Sigma$ contains a value of magnitude at most $|Y_B|$.

**Bounded valence.** If $z$ is holomorphic in $|y|<T$, vanishes at zero, omits $x_*\ne0$ and takes each value at most $B$ times outside a finite exceptional set of values, then
$$
            |z(y)|\le C_B |x_*| |y|/T\qquad (|y|\le T/2).            \tag{11}
$$
Here is a short [Bloch argument](https://www.numdam.org/item/AFST_1925_3_17__1_0/). Rescale to $T=1$ and take $f=\log(1-z/x_*)$ with $f(0)=0$. The constant case is immediate. Maximize $(3/4-|\xi|)|f'(\xi)|$ on the closed disk of radius $3/4$, obtaining $M$ at $\xi$. In the disk of radius $r=(3/4-|\xi|)/2$ about $\xi$, the derivative is bounded by $2|f'(\xi)|$. Cauchy estimates on its Taylor coefficients bound its difference from $f'(\xi)$ by $2|f'(\xi)|/15$ on the concentric disk of radius $r/16$. Integrating and applying Rouché's theorem to the linear term shows that the image contains a disk of radius $r|f'(\xi)|/32=M/64$. If this exceeds $2\pi(B+1)$, the disk contains $B+1$ distinct points differing by integer multiples of $2\pi i$ and giving a common nonexceptional value of $z$ under the exponential formula. This contradicts the valence assumption. Thus $M=O_B(1)$, giving $|f'|\le4M$ on the half disk. Integrate and use $z=x_*(1-e^f)$ to obtain (11).

**Proof of the box lemma.** If the closed disk of radius $|Y_B|$ contains no exceptional projection value, the root through the origin extends to a single holomorphic function $x=z(y)$ on the open disk. Indeed the roots of the squarefree polynomial are locally simple with constant count, hence form a covering of the simply connected disk. For all but finitely many $x$ the polynomial $F(x,\cdot)$ is nonzero, so the valence bound applies.

In the first polynomial the largest coefficient has $x$ degree zero. Cauchy estimates give some $|\eta|\le1$ with $|F(0,b+Y_A\eta)|$ at least that magnitude. The sum of the absolute contributions involving $x$ is less than one hundredth of this on the unit bidisk. Thus at $y_*=b+Y_A\eta$ there is no root with $|x|\le |X_A|$. Similarly in the second polynomial for some $|\xi|\le1$ the value $x_*=a+X_B\xi$ is omitted on the whole disk of radius $|Y_B|$. It is nonzero since the origin is a root. Choose $c_B<\min(1/2,1/(2C_B))$ in (10). Then $|X_A|<|z(y_*)|\le C_B R_* L_*/|Y_B|<|X_A|$, a contradiction. $\square$

## 6. Two projection values in one direction

Suppose some label $v$ in the first batch and some $w$ in the early second batch give no reading in Section 4. For $i=L,U$ take
$$
                 F(x,y)=C_i(\zeta_i+px+qy).
$$
It vanishes at the origin. Use $b=-\kappa_i$, $a=-\rho_i$ and the four scales in (8). The small-monomial conditions in Section 4 are exactly the hypotheses on the two sets of coefficients in Section 5. By (3), (7) and (8),
$$
 \begin{split}
   |X_A|&\asymp g(v)/|\lambda_i(v)|,\qquad
   |Y_B|\asymp h(w)/|\lambda_i(w)|,\\
   L_*&=O_m(E(v)/|\lambda_i(v)|),\qquad
   R_*=O_m(D(w)/|\lambda_i(w)|).
 \end{split}
$$
Both ratios in (10) are $O_m(1/H)$ by (3). Hence each polynomial has an exceptional projection value of magnitude at most $|Y_B|$ in these coordinates.

Take a real linear form $\psi$ annihilating $p$, with one coefficient normalized to one. We have $\psi(q)\ne0$. The exceptional set of $C_i$ for projection by $\psi$ is obtained from that of $F$ by $y\mapsto \psi(\zeta_i)+\psi(q)y$. Consequently there is a real part $b_i$ of a complex exception satisfying
$$
       |b_i-\psi(\Lambda a_i)|
          \le |\psi(q)|\big(|\gamma_i|+2h(w)/|\lambda_i(w)|\big)
          \le 3|\psi(q)|h(w)/|\lambda_i(w)|.                         \tag{12}
$$
For the other $m-2$ indices set $b_j=\psi(\Lambda a_j)$. On every later label $w'$ in the second gap,
$$
          \psi(y(w'))-\sum_j \lambda_j(w') b_j
                =\psi(q)h(w')\big(1+O_m(1/H)\big).                 \tag{13}
$$
Indeed for $i=L,U$ the magnitude of $\lambda_i$ is proportional to $u_K$ up to small relative error, and $h/u_K$ grows by at least $H/2$. Neither the direction nor either exceptional value has to be known.

**Parameter count.** Write $\psi=(1,\theta)$ or $(\theta,1)$, using the complementary physical coordinate as fiber coordinate. The coordinate change has determinant $\pm1$. Take the fixed squarefree part of $C_i$ before this change, using real coefficients since conjugate factors occur together. In each branch of fixed actual fiber degree and degree of the exceptional polynomial, that polynomial $D_i(\theta,z)$ has bounded degree and real coefficients. Skip nonzero constant branches. The polynomial
$$
           E_i(\theta,b)=
                 \operatorname{Res}_z(D_i(\theta,z),D_i(\theta,2b-z))
$$
is nonzero in $b$ for each such $\theta$ since its roots come only from half sums of two roots of $D_i$. All real parts are included by conjugation. This argument does not require a real critical point.

On the parameters $\theta,b_0,\ldots,b_{m-1}$ impose $E_i(\theta,b_i)=0$ for $i=L,U$. The dimension of polynomial functions of total degree at most $e$ on this set is
$$
                         O_{m,B}((1+e)^{m-1}).                       \tag{14}
$$
Indeed on each branch of fixed actual degrees reduce powers of the two constrained variables by their respective equations. Clear denominators by a common power $e$ of each nonvanishing leading coefficient. This costs $O_B(1+e)$ in $\theta$ degree and leaves bounded powers of the two constrained variables. Count monomials in $\theta$ and the $m-2$ remaining scalars and sum over the bounded number of branches.

Apply I, Lemma 3, to the left side of (13), at cost $O(s^t\log^{O(1)}(2s))$ cones each with at most $n/s$ exceptions. On the applicable cone a largest summand reads $h$ on later nonexceptional labels up to a common unit, after a bounded choice of summand index.

## 7. Completing the proof

For each choice of preselected curves prepare the two separate omitted-test covers in Section 3 and the cover in Section 6. Remove first the exceptions of the two actual omitted-test cones. On the first batch and the early second batch make the bounded deletions and finite selections of Sections 3–4. If all remaining labels of one of these batches admit a reading, keep the most frequent reading type per group and then the groups with a common type. This leaves a fixed positive fraction of $k$ in each of as many groups as required. Otherwise select one failure label in each batch. Section 6 applies to the late second batch and gives a reading after removal of a single further exception list and a finite color selection. The two failure labels do not enter the formula.

The separate recursion counts add. A fixed number of derivatives per omitted point changes only the constant in the size bound $O_B(n/s)$ for an exception list. Every cover uses function growth exponent $m-1=t$. Their choices need be multiplied only in the count of local formulas, still polynomial in the partition parameters. All comparison constants are bounded in terms of $m,B$, allowing the same order of choices as in I, Section 12. Fix the base partition degree first, then the separation and group constants, then the tree depth and the recursion thresholds.

For two consecutive missing rows use the recovery from I, Sections 6–9. After either recovery we have $d$ visible rows, one with a new reading, and a single gap. The positive sum and scalar preselection of I, Sections 10–11, use at most $1+\lceil d/2\rceil$ marks. For two isolated gaps of which at least one is external, the original bound $2+\lfloor d/2\rfloor$ suffices for odd $d$. For even $d$, one required singleton is an endpoint among the $d-1$ visible rows. Two distinct required rows leave $d-3$ rows in at most two runs and hence at most $(d-2)/2$ further marks after pairing. Coincident requirements leave one run of $d-2$ rows which can all be paired. Adding the two required marks gives at most $1+d/2$.

Thus the arity bound becomes $b_1=1+\lceil d/2\rceil\le t$, strictly for $d\ge8$. In I, (28), the local cost is now $O((rs)^{A'} R^{b_1}\log(2R))$ for some fixed $A'$. The four recursive counts and ratios are unchanged up to fixed constants. With $L=\log(2R)$ and $a=a_d$ as in (1), use $r=\lceil\exp(L^{1-a})\rceil$, $s=\lceil\exp(\gamma L^{2-2a})\rceil$ as there. For $a=1/2$ choose $\gamma$ sufficiently small that $A'\gamma<t-b_1$. The local cost is then $o(R^t)$. For $a=2/3$ it is bounded by $R^t\exp(O_d(L^{2/3}))$. The same concavity estimate, induction and transfer to arbitrary lists and real weights in I, Section 12, prove (1). $\square$
