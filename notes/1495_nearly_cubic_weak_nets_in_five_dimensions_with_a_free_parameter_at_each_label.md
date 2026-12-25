# 1495　五维每点一个独立实参数，允许逐点换曲线，弱网仍为近三次

2026-12-25 UTC · [三行关系](1494_a_polynomial_relation_between_three_ordered_rows.md#english) · [五维递归](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english) · [此前的共同参数](1485_local_projective_models_with_algebraic_coordinates_over_real_parameters.md#english) · [English proof](#english)

<a id="main"></a>
## 1　结论

令 $R\ge2,\ k=\lceil n/R\rceil$，使用带标号的五维实点表，允许重复。固定 $A>0$、$0<\eta\le1$ 和正整数 $d$。

**定理。** 假设每份 $k$ 项子表都有至少 $\eta k$ 项的子表 $T$ 满足下列条件。在 $T$ 上允许一次共同可逆齐次换图和逐列任意非零缩放。所得每个齐次列 $x_p$ 有一个自己的实参数 $t_p$，每个坐标 $x_{pi}$ 都满足
$$
        G_{pi}(t_p,x_{pi})=0,\qquad G_{pi}(t_p,Y)\not\equiv0 .
$$
多项式 $G_{pi}\in\mathbb Z[t,Y]$ 总次数至多 $d$，系数绝对值至多 $2^{R^A}$。参数、方程、根可逐点选，方程和根还可逐坐标选。则对每个固定 $\xi>0$，有弱 $1/R$ 网，大小至多
$$
                         C_{A,\eta,d,\xi} R^{3+\xi}.
$$

例如每个点可以各自在一条不同的直线上，线的基点与方向是位数至多 $R^A$ 的有理数。各点沿各自直线的位置完全自由。也可逐点选择有理参数曲线，只要次数有固定上界，系数位数多项式有界，并在所用参数处分母非零。这个结论不要求把所有自由变化压在一个共同方向。

每点六个坐标**共用其本点的一个参数**。没有处理每点两个任意独立实参数的情形。$\mathbb R^5$ 中一般凸集弱网的紧阶仍开放。

<a id="lift"></a>
## 2　更一般的形式

使用 [式 (1)](1494_a_polynomial_relation_between_three_ordered_rows.md#main) 的记号。允许 $T$ 的齐次秩小于六，或要求其 $e$ 次单项式向量逐点落在由少于 $\binom{e+2}2$ 个短整向量经共同实矩阵映射后张成的空间中。$e,q$ 固定，整向量坐标绝对值至多 $2^H$。共同矩阵本身可以逐重表选择，无须预先列举。则对每个 $\delta>0$ 有上界
$$
                  R^3\exp(C_{e,q,\eta,\delta}\log^{2/3}(2R))
                                   (1+H)^\delta .
$$

将每个方程在所用参数处为零的高次系数去掉，在该参数处作多项式除法。总次数 $e$ 的所有坐标单项式，清除共同分母后，只需 $O_d(e+1)$ 个实数和同样多个整向量作线性组合。取 $e$ 足够大，$O_d(e+1)<\binom{e+2}2$，即可用上述一般形式。以下给出公共分母、取样顺序、子表遗传和递归代价的细节。

<a id="english"></a>
# Nearly cubic weak nets in five dimensions with a free parameter at each label

**Abstract.** We give an upper bound of $R^{3+o(1)}$ for weak nets for convex sets in dimension five on a class of real inputs. Each label may independently choose a line with polynomial-bit rational data and an arbitrary position on it. More generally its coordinates may be algebraic functions of one real parameter of its own, with bounded degrees and polynomial coefficient bit sizes. Different labels need not use the same equations. The hypothesis is only required on a fixed fraction of each heavy list, after a common projective change that may depend on that list.

## 1. The input condition

Let $v_p=(1,x_p)$ be the columns of a list of $n$ points in $\mathbb R^5$, with repetitions allowed. Write $R\ge2$ and $k=\lceil n/R\rceil$. A weak net is a set of points anywhere in the space meeting the hull of every $k$ labels. All logarithms below are binary. Write $\nu_e$ for the vector of degree-$e$ monomials, each taken once.

Fix positive integers $e,q$, a real $H\ge1$ and $0<\eta\le1$. Call a list admissible if its homogeneous rank is less than six or there is a real matrix $D$ with $q$ columns such that for every label in the list
$$
   \nu_e(v_p)\in\operatorname{span}_{\mathbb R}
             \{D z_{p,1},\ldots,D z_{p,r_p}\},
   \qquad r_p<\binom{e+2}2,\quad
   z_{p,i}\in[-2^H,2^H]^q\cap\mathbb Z^q .                         \tag{1}
$$
The real coefficients of each linear combination may be arbitrary. This condition is inherited on restriction. It is unchanged by common invertible linear changes of the homogeneous coordinates and individual nonzero rescalings. Indeed a linear change acts linearly on degree-$e$ monomials and an individual rescaling simply rescales the monomial column.

**Theorem 1.** Suppose every $k$-list contains an admissible sublist of size at least $\eta k$. For each $\delta>0$ there is a weak net of size at most
$$
             R^3\exp(C_{e,q,\eta,\delta}\log^{2/3}(2R))(1+H)^\delta .
                                                                    \tag{2}
$$
The matrix $D$ can be different on the different sublists. The stabbing points are always chosen in the original affine space.

**Theorem 2.** Fix $d\ge1$, $A>0$ and $0<\eta\le1$. Suppose every $k$-list contains at least $\eta k$ labels on which the following holds. After a common invertible linear change of homogeneous coordinates and individual nonzero rescalings, each column $u_p$ has a real number $t_p$ such that
$$
 G_{pi}(t_p,u_{pi})=0,\qquad
 G_{pi}(t_p,Y)\not\equiv0,\qquad 0\le i\le5 ,
$$
with integer polynomials of total degree at most $d$ and coefficient magnitudes at most $2^{R^A}$. Then for every fixed $\xi>0$ there is a weak net of size $O_{d,A,\eta,\xi}(R^{3+\xi})$. The parameters, polynomials and choices of roots can all vary from label to label.

For example the affine coordinates for each label can be $a_i+b_i t_p$, with its own rational data of polynomial bit size, or rational functions of bounded degree with such coefficients, evaluated off their poles. Clearing a bounded number of denominators only changes the constants. This permits a different direction of motion at every label.

## 2. Proof of Theorem 1

We use the five-dimensional proof of Note 1395, Sections 2 to 5, which in turn uses Notes 1379 and 1386 for preselection. We specify the changes to its hypotheses, the choices at the cuts and the recurrence. It suffices to hit admissible lists at parameter $R/\eta$ since $\lceil \eta n/R\rceil\le\lceil \eta k\rceil$. Work henceforth at $\eta=1$ and require hits only of admissible targets. All children inherit the same $e,q,H$.

The reduction to homogeneous rank at most five on any fixed positive fraction of a target uses Note 1395, Theorem 2 in affine dimension four. Its cost is at most $R^3\exp(C\sqrt{\log(2R)})$, even with different supporting flats. In full rank omit the additional image with controlled determinant spread in Note 1395. Keep the original six rows, the working five-dimensional system and its projection to three dimensions. The ordered extraction and enlargement need no conditions on $D$ or the individual integer vectors in (1). Perturb only the working projections as in that proof. In particular (1) remains true of the actual columns used in the final sums.

If the original recursive children all miss the target, the preselection and recovery of Note 1395, Section 3 give ordered groups with accurate readings up to fixed factors and individual units. Each group has at least $c k$ labels, for a fixed $c>0$ at the current node. The number of groups can be prescribed as any sufficiently large constant. Of the four internal rows at most one is unread, and no consecutive pair is unread. For every pair of available readings sort their positive ratios and split into $w$ nearly equal parts, storing both endpoints. Use the original recursive calls on these parts. This permits nonconsecutive pairs as well. If no part carries a fixed small fraction of the target, a recorded ratio lies in the range on any retained group of twice this fraction, including groups reduced further below. Ties cause no problem.

Pair the six rows consecutively, using one mark per pair. At cuts with both readings available use the usual sorted threshold. At the sole possible undetermined cut apply Note 1494, Theorem 1 and Lemma 2, to the original forms and (1). The partition into classes can be made after all groups are obtained. It loses only a fixed fraction of each kept group. In the large-increment case the only extra sorted ratios are those of the two read neighbors of the missing row. In the small-increment case the auxiliary mesh uses at most $C_{e,q,\delta}(1+H)^\delta$ scalar choices. In both cases the coefficient comparison at the cut is within a fixed factor independent of $H$. The successful choices may differ by tuple but the reference simplex is common. No parameter of $D$ or of the strips in Note 1494 has to be guessed.

For completeness choose the base $b$ of the full partition and $3/5<\beta<2/3$ as in Note 1395. The polynomial degrees are now fixed. Choose the separation for the constant comparison factors, then the group count for all selections including Note 1494, and finally the sampling constants. The losses in Note 1494 depend on $e,q,\delta$ and the fixed comparison factors, never on $H$. Choose the full tree depth $J$ large, the discrepancy and exception thresholds small and the sorting threshold smaller than half the final group fraction.

With projection parameter $r$, cone resolution $s$ and $w=\lceil(rs)^{B_0}\rceil$, the four families of children have bounds
$$
\begin{array}{c|c}
   \text{count} & \text{ratio of size to threshold} \\ \hline
   (C b^5)^J & 2R b^{-5J(1-\beta)}\\
   C r^p & CR/r\quad(1\le p\le3)\\
   C r^B s^3\log^B(2s) & CR/s\\
   C(rs)^B w & CR/w .
\end{array}
$$
The additional pairs only enlarge fixed constants and exponents in the last line. The same projection and cone bounds apply because the auxiliary low-height projection has been omitted, and (1) is used only after the working readings are obtained. The number of local formulas apart from the scalar choices is at most $C(rs)^{B'}$. Pool choices for each formula, retaining multiplicities. At least $(c'k)^3$ tuples give one image each in one fixed simplex inside the target hull, by the common simplex argument. Taking strong simplex nets gives total local cost at most
$$
                C(rs)^{B'} R^3\log(2R)(1+H)^\delta .
$$
If $(1+H)^\delta>R^6$ use the classical weak-net bound instead. Otherwise the logarithm of the additional menu size is absorbed in the indicated logarithm.

Induct on the list size with target (2), taking $L=\log(2R)$, $r=\lceil\exp(L^{1/3})\rceil$, $s=\lceil\exp(\gamma L^{2/3})\rceil$. Fix $B_0$ with $2B_0>B+1$ and take $\gamma>0$ small enough that $B_0\gamma<1/2$. The factor $(1+H)^\delta$ is unchanged in the children. The first family has share at most $1/8$ by the choices of $b,J,\beta$. For large $R$ the remaining shares are at most
$$
 C e^{-c K},\qquad
 C r^B\log^B(2s)e^{-c K\gamma L^{1/3}},\qquad
 C(rs)^B w^{-2}
$$
when the exponential in (2) has constant $K$, by concavity of the power $2/3$. A sufficiently large $K$ makes these shares small and absorbs the local and lower-rank costs. For bounded $R$ use a classical net and for $n\le R^3$ take all labels. This proves (2). $\square$

## 3. One free real parameter per label

Fix a transformed column and omit its index. For each coordinate remove all highest powers of $Y$ with coefficient zero at the chosen $t$. The remaining equation has degree $1\le d_i\le d$ in $Y$ and a leading coefficient $a_i(t)\ne0$. This adjustment is made separately for each column. Polynomial identities below need hold only at its chosen parameter.

For $0\le m\le e$, repeated use of the equation writes
$$
                   a_i(t)^e u_i^m
           =\sum_{0\le l<d_i} P_{i,m,l}(t)\,u_i^l .
$$
The integer polynomials on the right have degree at most $ed$. Indeed reducing a power at least $d_i$ consumes one leading coefficient and lowers the exponent by at least one, so at most $e$ reductions along a branch are needed. Fill unused factors with the leading coefficient. For fixed $e,d$, coefficient bit lengths are $O_{e,d}(1+R^A)$ by the finite expansion.

Multiply the six expressions for a monomial of total degree $e$. With the same nonzero clearing factor $\prod_i a_i(t)^e$ for every monomial, the column $\nu_e(u)$ after clearing is a real combination of at most
$$
                            (6ed+1)d^6
$$
integer columns. These are the coefficients of $t^j\prod_i u_i^{l_i}$, with $0\le j\le6ed$ and $0\le l_i<d_i$. Choose $e$ depending only on $d$ so that $(6ed+1)d^6<\binom{e+2}2$. Taking $q=\binom{e+5}5$ and undoing the common linear change on monomials gives (1) with $H=O_{e,d}(1+R^A)$. Individual scalings do not affect membership in the spans. Apply Theorem 1 with $A\delta<\xi/2$ and absorb the remaining subpower factor. This proves Theorem 2. $\square$

The number of independent parameters allowed at one label is essential to this argument. The bound on the number of spanning columns in Section 3 need not be below the number of monomials in three forms for two free parameters. No claim about the tight order for unrestricted inputs is made.
