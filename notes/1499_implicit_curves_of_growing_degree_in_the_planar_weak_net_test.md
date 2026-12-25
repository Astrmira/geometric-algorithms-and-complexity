# 1499　平面弱网的逐点曲线条件可以容许次数随门槛增长

2026-12-25 UTC · 手册第 2 问 · [一次微分](1496_reading_a_plane_curve_from_a_nearby_line_even_at_a_singular_point.md#main) · [整行恢复](1497_implicit_algebraic_readings_on_rows_and_pencils_of_a_critical_table.md#main) · [平面原输入的判据](1498_a_planar_weak_net_power_saving_with_a_different_implicit_curve_at_each_site.md#main) · [English proof](#english)

<a id="main"></a>
## 1　主结果

固定 $0<\delta<1/2$，$0<\beta<1$ 和非负整数 $b$。写 $R=1/\varepsilon$。

**定理 1。** 有 $c>0$，对有限支撑的平面概率，先略去总质量至多 $R^{-\delta}$ 的任意例外集。对余下支撑的每个子集 $S$，若
$$
                 R^{3/2-\beta}\le |S|\le R^{3/2+\beta},
$$
要求有一张长度至多 $R^c$ 的实数表。至少 $|S|R^{-c}$ 个点各自可以从这张表选出至多 $b$ 个数 $z$，并各自选整系数多项式 $P$ 使
$$
   P(z,x,y)=0,\qquad P(z,X,Y)\not\equiv0,\qquad
   \deg P\le R^c,\qquad \|P\|_1\le\exp(R^{1/2-\delta}).
$$
那么原概率的平面凸集弱网大小至多 $O_{b,\beta,\delta}(R^{3/2-c})$。允许每份 $S$ 单独作一次共同射影变换，计数时只用落在仿射图内的点。

即使 $b=0$，每个点也可在自己的隐式整系数曲线上任意移动。与 [固定次数情形](1498_a_planar_weak_net_power_saving_with_a_different_implicit_curve_at_each_site.md#main) 的区别在于次数、表长、允许损失均为正幂，但每点使用的表项数固定。若全表只有固定项数，则可以全部使用。

## 2　为什么次数不会在抽样中失控

用反证法令 $c\to0$，临界表的行长为 $m=R^{1/2+o(1)}$。每条行只需共享表与自己的两个参数。每处关联在 [定理 1](1496_reading_a_plane_curve_from_a_nearby_line_even_at_a_singular_point.md#main) 中只损失 $m^{o(1)}$ 的精度因子及相应方向数。用 [第 2 节的抽样](1497_implicit_algebraic_readings_on_rows_and_pencils_of_a_critical_table.md#english) 恢复足够多的点。对每个弓高，先记录它用了哪些中心、表内哪些位置，记录数为 $m^{O(\alpha)+o(1)}$，其中中心总数是 $m^{\alpha+o(1)}$。**一个弓高真正用到的实数只有固定个。** 因而在固定记录下，哪怕先消去重根、再列出消元多项式的全部单项式，所需维数仍只有 $m^{o(1)}$。不可以在消元前把所有抽样中心作为一整组变量展开。

<a id="english"></a>

# Implicit curves of growing degree in the planar weak-net test

**Abstract.** A fixed power saving over the planar weak-net exponent $3/2$ holds on inputs where each point lies on a separate integer curve of degree at most a small power of the reciprocal threshold. The logarithmic coefficient bound can approach the square root of that threshold. Each point can also use a bounded number of arbitrary real parameters selected from a common list. We count parameter choices before expanding powers in the elimination.

## 1. Statement

Let $R\ge2$. Fix $0<\delta<1/2$, $0<\beta<1$ and an integer $b\ge0$.

**Theorem 1.** There exists $c=c(b,\beta,\delta)>0$ with the following property. Take a finitely supported probability in the plane and omit sites of total mass at most $R^{-\delta}$ from the test. For every subset $S$ of the remaining support with
$$
                       R^{3/2-\beta}\le |S|\le R^{3/2+\beta}
$$
let there be a list of at most $R^c$ real numbers. Suppose at least $|S|R^{-c}$ of the sites can each select at most $b$ entries $z$ and an integer polynomial $P$ with
$$
       P(z,x,y)=0,\qquad P(z,X,Y)\not\equiv0,\qquad
       \deg P\le R^c,\qquad \|P\|_1\le \exp(R^{1/2-\delta}).         \tag{1}
$$
The norm is the sum of the absolute integer coefficients. Then there is a weak $1/R$-net for convex sets for the original probability of size
$$
                         O_{b,\beta,\delta}(R^{3/2-c}).
$$
Each $S$ may first apply one common real projectivity, counting only sites with finite images against the same threshold $|S|R^{-c}$.

Compared with Note 1498 we allow growing degrees and have bounded the number of list entries used by one site. With $b=0$ the only condition on a point is that it be a zero of its own nonzero integer polynomial of the indicated complexity.

## 2. A version of the reading lemma with variable degrees

Use Note 1497, Section 1, with its two tables, $m,B,\omega,\eta,\rho,\tau$ and choices of orientation. Fix an integer $b_0$ and $0<\gamma<1$. At each center give a list of at most $m^{o(1)}$ reals. Suppose a marked flag predicts its neighbor's first coordinate to accuracy $\eta$ by a real root $u$ of
$$
           F(z,u)=0,\qquad F(z,T)\not\equiv0,\qquad
           \deg F\le m^{o(1)},\qquad \|F\|_1\le\exp(m^{1-\gamma}),    \tag{2}
$$
using at most $b_0$ entries $z$ from its center and integer coefficients. All subpower bounds are uniform.

**Lemma 2.** The number of marked flags cannot be $m^{4-o(1)}$.

**Proof.** Suppose it is. Take $\lambda=\gamma/4$ and any fixed $0<\alpha<1$. By Note 1497, Section 2, from at most $m^{\alpha+o(1)}$ sampled centers one obtains at least $m^{3-\lambda}$ original sites within error $\rho$. Each expression uses boundedly many operations and predictions, with a bound depending only on $\lambda$, independent of $\alpha$. Apply Note 1347, Lemma 4, to the recovered sites.

For a chord error record the indices of the sampled coordinates and all parameter indices used by its predictions, in a combined list of length $m^{\alpha+o(1)}$. Pad to length $h=h(b_0,\lambda)$, fixed independently of $\alpha$. There are at most $m^{h\alpha+o(1)}$ such records. Fix one record. All the relevant arithmetic expressions now use just a fixed tuple of at most $h$ real numbers, together with boundedly many chosen roots of (2). No equations, branch indices or integer coefficients are included in the record.

Apply the two separate eliminations in Note 1497, Section 3, to a nonzero chord error. The number of root variables is bounded in terms of $\lambda$. The tensor dimension $D$ of their companion matrices is a product of boundedly many degrees $m^{o(1)}$, hence is $m^{o(1)}$. Each matrix entry after clearing denominators has degree $m^{o(1)}$ in the fixed tuple. Its coefficient norm has logarithm at most $m^{1-\gamma+o(1)}$. Indeed the polynomial evaluated on these matrices has bounded degree, and clearing their leading coefficients needs only bounded powers. Matrix products add only $O_\lambda(\log(2D))$ to the logarithmic cost of their sums in each entry. A determinant of size $D$ multiplies the bounds on degrees and logarithmic norms by at most $D$, with an additional $\log(D!)$ for the norm. Thus the same two asymptotic bounds apply to all coefficients of the nonvanishing equations obtained for numerator and denominator.

The monomial vector on the fixed tuple has dimension $m^{o(1)}$ since $h$ is fixed. By Note 1347, Lemma 5, the logarithms of the nonzero coefficient values fall in $m^{o(1)}$ intervals of lengths at most $m^{1-\gamma+o(1)}$. In the comparison of the two largest terms of each root equation the exponent difference has at most $D$ choices and the logarithmic error is at most $\log(2D)$. Taking differences and dividing by positive integers at most $D$ therefore preserves the same two asymptotic bounds. This counts the logarithms of absolute nonzero chord errors for this record. Over all records the number of successive doublings is at most
$$
                        m^{h\alpha+1-\gamma+o(1)}.
$$
For $\alpha<(\gamma-\lambda)/(2h)$ this contradicts the lower bound $m^{1-\lambda-o(1)}$ from Note 1347. $\square$

## 3. Proof of Theorem 1

If the assertion fails for every $c>0$, take a sequence of counterexamples with $c\to0$ requiring $R^{3/2-o(1)}$ net points or more. As in Note 1498, Section 3, apply the extraction of Note 1462 excluding the exceptional sites, and take the subsequent early and middle tables. Their early sites come from a set $S$ of $m^{3+o(1)}$ distinct original sites, with $m=R^{1/2+o(1)}$. The fixed $\beta$ ensures $S$ is in the test window. Hence $m^{3-o(1)}$ of these sites have descriptions (1).

Take the common chart composed with the inverse of the normalization and add its nine matrix entries to the list. Pull back the homogeneous equations to the normalized plane. The dehomogenized equations are nonzero. Their degrees in coordinates and list variables are $m^{o(1)}$, and their coefficient norms have logarithms at most $m^{1-2\delta+o(1)}$. For example, substitution of three linear forms at degree $d$ multiplies the coefficient one-norm by at most $3^d$ when matrix entries are kept as variables.

Apply Note 1496, Section 4, at these sites with $\Delta=0$. Omitting at most $g d(d+1)/2=m^{o(1)}$ incident rows per site leaves $m^{4-o(1)}$ flags. The abscissa is within $128d^3\tau/\omega\le\eta$ of a real root of the nonconstant restriction or of its first derivative. Include the row slope and intercept in each row's list. The new equations have total degree $m^{o(1)}$ and coefficient norm at most $\exp(m^{1-\delta})$ eventually, since substitution costs at most $2^d$ and differentiation at most $d$ in coefficient norm. Each uses at most $b+11$ parameters. Apply Lemma 2 with $\gamma=\delta$. This is a contradiction. $\square$

The analogous estimate on a critical table allows movements before the test by at most $\eta B^{-3}$. Indeed $d^3=m^{o(1)}$ and $\omega^{-1}\le B$ keep the resulting error at most $\eta$. The upper bound for unrestricted planar supports remains open.
