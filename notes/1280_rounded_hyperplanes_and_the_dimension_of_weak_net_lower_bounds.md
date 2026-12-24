# 1280　取整超平面、一般凸集弱网下界和误差读数的最小维数

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [任意点集高维上界](1265_full_proof_of_a_dimension_minus_one_upper_exponent_for_weak_epsilon_nets.md#english) · [完整英文证明](#english)

<a id="main"></a>

## 结论与读法

记 $R=1/\varepsilon$。在维数 $d=4,8,13,19,\ldots$，以往需要精确相交的线和超平面都可换成有单位取整误差的图。每次刺中一个凸包时，用同一组标记接替刺点在所有相关行的作用。总费用由斜率方向与横坐标方向上互补的宽度控制，或由有限傅里叶正交控制。两个证明分别见下文第 3、4 节。

* 对每个固定整数 $s\ge1$，在 $d\ge D_s=\binom{s+3}{2}-2$ 维，一般凸集的弱 $1/R$ 网可需要 $\Omega_s(R^{s+1})$ 个任意位置的刺点。也可要求输入处于同一球面且为一般位置。见 [四维](1273_rounding_lines_gives_a_quadratic_weak_epsilon_net_lower_bound_in_four_dimensions.md#main)、[高维](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main)、[球面](1275_the_rounded_lower_bounds_on_a_single_sphere_and_for_hadwiger_debrunner_numbers.md#main)、[平方误差](1276_a_common_squared_loss_and_a_finite_fourier_proof_for_the_rounded_rows.md#main)。
* 第 6、7 节证明如果要在整张交叉表上以公用函数减仿射函数读出平方误差，则即使允许任意固定倍数失真和一致的 $o(M^2)$ 加性误差，仍然需要 $D_s$ 维。第 8 节给出光滑情形取等的几何结构。见 [接触阶](1277_the_minimum_dimension_of_smooth_contact_lifts_and_the_veronese_equality_case.md#main)、[无正则性下界](1278_a_sharp_rank_bound_for_arbitrarily_distorted_powers_of_absolute_inner_products.md#main)、[有限见证](1279_finite_rank_witnesses_and_the_minimum_dimension_even_for_approximate_grid_losses.md#main)。
* 这些维数限制只管指定的误差读取方式。一般点集的最优弱网阶、三维能否达到二次下界、四维能否匹配二次上界都还没有由此解决。有限计算见[有理凸组合和矩阵复算](../experiments/handbook_20261223/rounded_hyperplanes.py)。

<a id="english"></a>

# Rounded hyperplanes and the dimension of weak net lower bounds

**Abstract.** A weak $\varepsilon$-net for a set of $n$ points in $\mathbb R^d$ is a set of auxiliary points meeting the convex hull of every subset of size at least $\varepsilon n$. For fixed $s\ge1$ and $d\ge\binom{s+3}2-2$ we construct samples requiring $\Omega_s(\varepsilon^{-(s+1)})$ auxiliary points, even on a sphere in general position. Our construction uses the graphs of affine functions rounded to the nearest integer below. We give two proofs, one using covariance and one using finite Fourier orthogonality. We also determine the least dimension for reading the associated squared errors by affine functions up to a common offset, allowing both multiplicative distortion and small additive errors. This last bound concerns a representation of the error table. The general weak net problem remains open.

## 1. The exponent

For $R>1$, let $f_d(R)$ denote the supremum over finite nonempty $P\subset\mathbb R^d$ of the smallest size of a set $Z\subset\mathbb R^d$ meeting every convex set containing at least $|P|/R$ points of $P$. A convex set contains the hull of its points of $P$, so we may equivalently use just the hulls in the abstract. The points of $Z$ may be chosen anywhere.

**Theorem 1.** Fix a positive integer $s$ and put
$$
                 D_s=s+1+\frac{s(s+1)}2+s=\binom{s+3}{2}-2.
$$
For every fixed $d\ge D_s$,
$$
                          f_d(R)=\Omega_s(R^{s+1}).
$$
The sample has size $\Theta_s(R^{s+1})$. It can have nonnegative integer coordinates of $O_s(\log R)$ bits. Alternatively it can consist of rational points in general position on the unit sphere in $\mathbb R^d$, with $O_d(\log R)$ bits per numerator and denominator.

For $d\ge4$ the largest power delivered by this theorem is
$$
                    \left\lfloor\frac{\sqrt{8d+17}-3}{2}\right\rfloor
                                     =\sqrt{2d}+O(1).
$$
The powers $2,3,4,5$ begin in dimensions $4,8,13,19$, respectively. The dimension is fixed before $R$ tends to infinity.

The question is Problem 2 in Section 47.6 of [Mustafa and Varadarajan, *Epsilon-approximations and epsilon-nets*](https://arxiv.org/pdf/1702.03676#page=21). [Bhore, Browne and Zheng, *Strong Lower Bounds for Weak Epsilon-Nets*](https://arxiv.org/abs/2610.40982) obtained an exponent $\sqrt{d/2}+O(1)$ and in particular $3/2$ in dimension three. We use their idea of testing half-subsets of many structured lists after a quadratic lift. Rounding lets us fit many more slopes into the available height. The main issue is to limit how many of the resulting tests a point can meet when several rounded graphs overlap.

## 2. A grid and a counting rule

Write $[m]_0=\{0,\ldots,m-1\}$. Take a positive even integer $M$ and lift
$$
   x\in[M]_0^s,\qquad y\in[(s+1)M]_0,\qquad
   \Phi(x,y)=(x,y,(x_i x_j)_{i\le j},xy)\in\mathbb R^{D_s}.
$$
Here $xy$ is a vector of length $s$. For $a\in[M]_0^s$ and $b\in[M]_0$ use the row
$$
                 y=\lfloor a\cdot x/M\rfloor+b.                         \tag{1}
$$
Every height is present since $0\le a\cdot x/M<sM$. The lift is injective. We have $(s+1)M^{s+1}$ sample points. On each of the $M^{s+1}$ rows take the hull of every choice of $M^s/2$ entries. We call these hulls tests. Each contains at least the fraction $1/(2(s+1)M)$ of the sample. We retain the row and subset specifying a test, even when two tests give the same set.

**Counting rule.** Suppose for every point $z$ one can mark altogether at most $K$ entries across all rows so that every test pierced by $z$ contains a marked entry **among the defining labels of its own row**. Then the piercing number of the tests exceeds $M^{2s+1}/(2K)$.

Indeed, combine the marks from a piercing set. Each row must have more than $M^s/2$ distinct marks, since otherwise an unmarked half-subset would give a missed test. Marks in different rows count separately even at identical sample points. Summing proves the rule.

Fix a point $z$ and write $A$ for the set of rows on which it pierces a test. Assume $A$ is nonempty. Any representation of $z$ by the defining entries of such a test gives a probability law of $(X,Y)$. For every such law the means $\mu=\mathbb E X$ and $\nu=\mathbb E Y$ are fixed by $z$. On row $(a,b)$ the quantity $e=Y-a\cdot X/M-b$ belongs to $(-1,0]$. Consequently
$$
                 \nu-a\cdot\mu/M\le b<\nu-a\cdot\mu/M+1.              \tag{2}
$$
In $A$ each $a$ occurs with at most one integer $b$. Below we give two independent ways to obtain $K=O_s(M^s)$.

## 3. First proof by complementary widths

The lift fixes $V=\operatorname{Cov}(X,X)$ and $D=\operatorname{Cov}(X,Y)$ for all the representations above. Choose a single orthonormal eigenbasis $u_j$ of $V$, with eigenvalues $\sigma_j^2$, $\sigma_j\ge0$. Each $\sigma_j\le\sqrt{s}M$. The error $e$ has variance at most $1/4$ since $|e+1/2|\le1/2$. Thus for every row in $A$,
$$
       \left|u_j^\top D-\frac{\sigma_j^2}{M}u_j^\top a\right|
         =|\operatorname{Cov}(u_j^\top X,e)|\le \sigma_j/2.           \tag{3}
$$

For $\sigma_j>0$, (3) puts $u_j^\top a$ in an interval of length $M/\sigma_j$. The initial slope box gives a bound $\sqrt{s}M$ in every direction, including zero variance directions. Combining the two bounds puts the slopes in one rotated box of side lengths at most $C_s M/(1+\sigma_j)$.

A box with orthogonal side lengths $\ell_j$ contains at most $\prod_j(\ell_j+\sqrt{s})$ integer vectors. Center an axis-parallel unit cube at each such vector. Their interiors are disjoint and each cube has projection length at most $\sqrt{s}$ in any unit direction. The enlarged box contains them all. By this estimate, (2), and the bound on $\sigma_j$,
$$
                        |A|\le C'_s\,\frac{M^s}{\prod_j(1+\sigma_j)}.
$$

In every row in $A$ mark all its entries with
$$
                   |u_j^\top(x-\mu)|\le\sqrt{s}\,\sigma_j
                       \qquad (1\le j\le s).
$$
Every zero variance condition holds on the entire support of each representation. Over positive variance directions the expected sum of squares of the standardized components is $\operatorname{rank}V\le s$. Hence some label in every representation satisfies all the inequalities. The same bound for integer points now gives at most $C''_s\prod_j(1+\sigma_j)$ marks per row.

Multiplying the two estimates gives $K=O_s(M^s)$. In particular, small variance in any direction permits many slopes but requires few marks in that direction. The counting rule proves a lower bound $\Omega_s(M^{s+1})$. Take the largest even $M\le R/(2(s+1))$. The coordinates are at most $(s+1)M^2$. Appending zeroes works for every $d\ge D_s$ since all tests lie in the original subspace. This proves the integer assertion of Theorem 1. $\square$

## 4. Second proof by a common square and orthogonality

For $i=(a,b)$ put $f_i(x)=a\cdot x/M+b$. On **all** labels the equality
$$
       (y-f_i(x))^2=g(x,y)-L_i(\Phi(x,y)),\qquad g(x,y)=y^2            \tag{4}
$$
holds with $L_i(\Phi(x,y))=2yf_i(x)-f_i(x)^2$. The expansion is affine in the displayed lift coordinates. The common term $g$ need not be available as a coordinate.

Fix any representation $\lambda$ of $z$ on a test in row $i\in A$. Since squared errors are nonnegative and the true error is at most one in magnitude, for any row $j$,
$$
                      L_j(z)\le\mathbb E_\lambda g\le L_i(z)+1 .
$$
Every $j\in A$ has a representation of its own. Interchanging $i,j$ shows $|L_i(z)-L_j(z)|\le1$. In the original representation we therefore have
$$
        \mathbb E_\lambda (Y-f_j(X))^2\le2\qquad\text{for every }j\in A.
$$
Averaging over $j$ shows that some supported $(x,y)$ has mean squared error at most two against the entire set $A$.

Take $\theta=2\pi/16<1/2$, and let $\mathrm i^2=-1$. Define
$$
                           S(x)=\sum_{j\in A}\exp(\mathrm i\theta f_j(x)).
$$
At the indicated $x$, the real part of $e^{-\mathrm i\theta y}S(x)/|A|$ is at least $1-\theta^2$ by $\cos u\ge 1-u^2/2$. Mark in every row of $A$ the same set of positions, those with $|S(x)|\ge |A|/2$. Every test hit by $z$ has a marked defining label.

Extend the affine formulas to $[16M]_0^s$. By (2) different members of $A$ have different frequencies $a$ modulo $16M$. In the expansion of $|S(x)|^2$ every off-diagonal term sums to zero by a finite geometric progression in a coordinate with distinct frequencies. Thus
$$
                 \sum_{x\in[16M]_0^s}|S(x)|^2=(16M)^s|A|.
$$
At most $4(16M)^s/|A|$ original positions are marked per row. The counting rule gives the explicit lower bound
$$
                           \tau>\frac{M^{s+1}}{8\cdot16^s}.
$$
This proof also works if one arbitrary available height within distance one of $f_i(x)$ is chosen at each position. At most three integer intercepts then occur per frequency and the sum of squares grows by at most a factor of three by Cauchy–Schwarz. $\square$

## 5. A spherical realization and piercing consequences

We first record a stability fact. For fixed $d$ consider any finite set of points in $\mathbb R^d$ with rational coordinates whose numerators and denominators have size at most $M^C$. Any family of hulls of subsets of these points has the following property. After moving each point by at most $M^{-C'}$ in the maximum norm, for some constant $C'$ depending only on $d,C$, no empty intersection of these hulls becomes nonempty. The statement is uniform in the number of hulls.

Indeed, by Helly's theorem it suffices to treat subfamilies of at most $d+1$ hulls. For such a subfamily take the minimum of $t\ge0$ for which a point $w$ lies within distance $t$ of a convex combination in each hull, in the maximum norm. The minimum exists by compactness of the hulls. At the minimizing point, Carathéodory's theorem lets us fix at most $d+1$ labels per hull for those combinations. With these labels fixed we still have the same minimum. The resulting linear program has bounded size in terms of $d$ alone. Its variables are the convex coefficients, $w$ and $t$. We may bound $w$ and $t$ by a polynomial in $M$ by comparing with the origin. If the intersection is empty the minimum is positive. At an optimal vertex Cramer's rule bounds its denominator by a polynomial in $M$, since every determinant involves only a bounded number of rational entries. A uniform inverse power of $M$ is therefore smaller than every positive minimum. A new intersection after a smaller perturbation would give combinations contradicting this margin. The same reasoning allows thickening all hulls slightly.

In the lift of Section 2 replace $x_1^2$ by the trace of $xx^\top$. This is an invertible linear change. Reorder coordinates, padding with zeroes if needed, to write each point as $(x,v,\|x\|^2)$. For an inverse power $\delta$ of $M$ use the rational unit point
$$
           u=(\delta x/2,\delta^2 v/2),\qquad
           p(u)=\frac{(2u,1-\|u\|^2)}{1+\|u\|^2}.
$$
Under the invertible affine change
$$
        (p_x,p_v,p_d)\longmapsto
         (p_x/\delta,p_v/\delta^2,2(1-p_d)/\delta^2)
$$
the result becomes
$$
              \frac{(x,v,\|x\|^2+\delta^2\|v\|^2)}{1+\|u\|^2}.
$$
The error is at most $\delta^2$ times a polynomial in $M$. Take it below half the stability margin. If one point pierces a collection of new tests, all the corresponding old tests have a common point. Choosing one such point for each new piercing point preserves the lower bound.

The parameters $u$ may be perturbed independently by another small inverse power of $M$, still within the margin after the affine change. The derivatives of the parametrization and the affine change here are polynomially bounded. Each affine determinant for $d+1$ points has a numerator polynomial which is not identically zero, since every open patch of the sphere spans $\mathbb R^d$. The product of all these polynomials has polynomial total degree for fixed $d$. Take a rational grid in the parameter boxes with more choices per coordinate than this degree. Repeated univariate interpolation ensures that some grid choice avoids all the zeroes. The grid and sphere formulas have polynomially bounded numerators and denominators. This proves the spherical assertion in Theorem 1. $\square$

**Corollary 2.** For $d\ge D_s$ there are convex families with fractional piercing number at most $R$ and integral piercing number $\Omega_s(R^{s+1})$. In particular their ratio can be $\Omega_s(R^s)$. For integers $p\ge q\ge d+1$ with $p/q$ sufficiently large, the Hadwiger–Debrunner number satisfies
$$
                     HD_d(p,q)=\Omega_s((p/q)^{s+1}).
$$
Here $HD_d(p,q)$ is the worst piercing number of finite families of at least $p$ convex sets such that every $p$ members include $q$ with a common point.

Give each sample point weight $2/M^s$. Each test receives weight at least one and the total is $2(s+1)M\le R$. For the second statement take $R=p/q$. Counting incidences of any $p$ tests with the samples gives average multiplicity at least $q$. If needed, use sufficiently many distinct small positive thickenings of each test. These preserve all empty intersections of their originals by the stability argument, and still contain every required sample point. This proves the corollary. $\square$

## 6. A rank bound with arbitrary entrywise distortion

The next result will explain the dimension $D_s$ for representations as in (4). It does not assume smoothness or measurability.

**Lemma 3.** Let $\mathbb F$ be $\mathbb R$ or $\mathbb Q$ with the usual topology. Take nonempty open sets $P,X\subset\mathbb F^n$ containing respectively nonzero vectors $p_0,x_0$ with $p_0\cdot x_0=0$ when $n\ge2$. Fix $0<c\le C<\infty$ and $\beta>0$. Every real matrix with rows in $P$ and columns in $X$, indexed by all their elements and satisfying
$$
             c|p\cdot x|^\beta\le A(p,x)\le C|p\cdot x|^\beta,         \tag{5}
$$
has rank at least $\binom{n+1}2$. Rank means the supremum of real ranks of finite submatrices. For $\beta=2$ this is attained by a constant multiple of the undistorted square, by expanding into symmetric quadratic monomials.

**Proof.** Induct on $n$, starting with a nonzero product in dimension one. We may assume finite rank. Let $V$ be the real span of the rows as functions. Its dimension equals the rank since finitely many independent functions remain independent on some finite evaluation set. Fix a norm on $V$ given by evaluations on such a set. Write $V_0$ for the subspace of functions vanishing at $x_0$ and bounded in magnitude by a constant times $\|x-x_0\|^\beta$ near $x_0$.

All rows with $p\perp x_0$ belong to $V_0$. Choose a basis matrix $B$ for $x_0^\perp$ and a matrix $T$ with $B^\top T=I$, over $\mathbb F$. For $p=Bu$ near $p_0$ and $x=x_0+Tv$ near $x_0$, the pairing is $u\cdot v$. In dimension $n-1\ge2$ a sufficiently small nonzero $v$ can be chosen orthogonal to the coordinate of $p_0$. Thus induction on these two smaller open sets gives $\dim V_0\ge\binom n2$.

Choose a complement $W$ and let $\pi$ denote projection onto it along $V_0$. A finite basis of $V_0$ gives a common neighborhood of $x_0$ and a constant $C_0$ such that
$$
              |f(x)|\le C_0\|f\|_V\|x-x_0\|^\beta
                                      \quad(f\in V_0).              \tag{6}
$$
Choose independent $p_1,\ldots,p_{n-1}\in P\cap x_0^\perp$ and $r$ with $r\cdot x_0=1$. For positive $t\to0$ in $\mathbb F$, the rows $F_{it}=A(p_i+tr,\cdot)$ are bounded in the evaluation norm by (5). Along a common subsequence they converge in $V$ to functions $F_i$. Every fixed evaluation is continuous on $V$. Thus $F_i$ satisfies (5) with parameter $p_i$. In particular $F_i\in V_0$, whether or not it is the original row at $p_i$.

For each binary vector $\epsilon$ of length $n-1$ choose $v_\epsilon\in\mathbb F^n$ satisfying $p_i\cdot v_\epsilon=-\epsilon_i$ for every $i$. At the column $x=x_0+t v_\epsilon$, the two pairings for $F_i$ and $F_{it}$ are
$$
                     -t\epsilon_i,\qquad
                     t(1-\epsilon_i)+t^2 r\cdot v_\epsilon.
$$
Consequently $F_{it}-F_i$ is at least $c(t/2)^\beta$ if $\epsilon_i=0$ and at most $O(t^{2\beta})-ct^\beta$ if $\epsilon_i=1$. By (6) its component in $V_0$ has value $o(t^\beta)$ there, since its norm tends to zero. Hence for one common sufficiently small $t$ the projected differences realize every strict sign pattern on the indicated columns. Every nonzero coefficient vector gives a combination taking both signs. This proves their independence.

Choose $p_*\in P$ with $p_*\cdot x_0\ne0$. The projected row $\pi A(p_*,\cdot)$ is strictly positive at all these columns by (5) and (6), giving one further independent direction. Hence $\dim W\ge n$. Together with the bound on $\dim V_0$ this proves the lemma. $\square$

**Finite witnesses.** On rational open sets, some finite lists of parameters and columns already force this rank for every choice of entries allowed by (5). Otherwise exhaust the countable sets and take a diagonal limit of lower-rank choices on the increasing finite lists. Every entry is bounded and every minor of the forbidden size stays zero, a contradiction. On the finite witness a sufficiently small common additive tolerance at both endpoints of (5) is also permitted. Otherwise a sequence with tolerance tending to zero would again give a forbidden limit.

## 7. Minimal dimension for the entire grid of errors

**Theorem 4.** On all row parameters and all labels of Section 2 write $e=y-b-\lfloor a\cdot x/M\rfloor$, or use the unrounded error $e=y-b-a\cdot x/M$. Fix $0<c\le C$ and $\beta>0$. Suppose a lift $\Psi_M(x,y)\in\mathbb R^d$, a function $g_M$ common to all parameters, and affine functions $L_{a,b}$ satisfy
$$
   c|e|^\beta-\delta_M M^\beta
      \le g_M(x,y)-L_{a,b}(\Psi_M(x,y))
      \le C|e|^\beta+\delta_M M^\beta,\qquad \delta_M\to0.           \tag{7}
$$
Then $d\ge D_s$ for all sufficiently large $M$. The conclusion permits the functions and lift to change arbitrarily with $M$.

**Proof.** The middle matrix in (7) divided by $M^\beta$ has rank at most $d+2$, since every row is a combination of $g_M$, the constant function and the $d$ coordinates. In dimension $n=s+2$ form the open sets given by positive multiples, with multipliers in $(1,2)$, of
$$
      (-\alpha,1,-b'),\qquad (u,v,1),\qquad
        \alpha,u\in(0,1)^s,\quad b'\in(0,1),\quad v\in(0,s+1).
$$
Take rational coordinates. These sets contain nonzero orthogonal vectors by setting $v=b'+\alpha\cdot u$. Approximate the normalized coordinates of the finite witnesses from Lemma 3 by $a/M,b/M,x/M,y/M$. Repeat rows or columns if necessary. Multiply each row and column by its original positive multiplier raised to power $\beta$, which does not increase rank.

The normalized errors tend uniformly on this fixed table to $v-b'-\alpha\cdot u$, since rounding costs at most $1/M$. The bounds in (7) after scaling therefore imply (5) with additive errors tending to zero. The finite tolerance forces rank at least $\binom{s+3}2$. This proves the claim. $\square$

For $\beta=2$ the unrounded square is given exactly by (4). Its difference from the rounded square is $O_s(M)$, which suffices for (7). With suitable constant factors it also satisfies (7) with bounded additive error since the residuals differ by at most one. This proves sharpness of the dimension for square readings. The requirement on **all** pairs of labels and parameters matters. The theorem does not rule out a smaller lift using different properties of the incidences alone.

## 8. Contact order and the equality case for smooth losses

The following local statement also describes the lift on a graph in the extremal smooth case. A multi-index $\alpha$ denotes a tuple of nonnegative integers with total degree $|\alpha|$.

**Theorem 5.** Let $p$ range over an open set in $\mathbb R^k$ and fix $p_0$ in it. For each $x$ suppose
$$
  g(x,y)-L_p(\Psi(x,y))=h(x,y,p)(y-f(x,p))^m                          \tag{8}
$$
holds in a neighborhood of $(y,p)=(f(x,p_0),p_0)$. Here $m\ge2$ is even, $\Psi$ takes values in $\mathbb R^d$, $L_p$ is affine, $f,h$ are $C^m$ in the indicated variables, and $h_0(x)=h(x,f(x,p_0),p_0)>0$. The parameter $x$ can range over an arbitrary set. Write $v(x)=\nabla_p f(x,p_0)$. Assume that no nonzero homogeneous polynomial of any degree from one through $m$ vanishes on all $v(x)$. A nonempty open set of projective directions suffices.

Then
$$
                              d\ge\binom{k+m}{m}-2 .
$$
At equality the vectors $(1,\Psi(x,f(x,p_0)))$ span a space of dimension $\binom{k+m-1}m$. A linear isomorphism on this span takes them to
$$
                        h_0(x)\big(v(x)^\alpha\big)_{|\alpha|=m}.
$$
Projectively this is the degree-$m$ Veronese map of the parameter directions.

**Proof.** Let $W$ be the span of $1$ and the lift coordinates, restricting each $x$ to a small interval about $f_0(x)=f(x,p_0)$. All positive-order parameter derivatives through order $m$ of the right side of (8), taken at $p_0$, lie in $W$. On any finite set of evaluations the common term $g$ cancels in finite differences and a common parameter neighborhood exists. The finite-dimensional evaluation space is closed. Fix a finite set of evaluations injective on $W$ and adjoin any further evaluation to get membership as functions. No regularity of the coefficients of $L_p$ is required.

For $j=|\alpha|$ the derivative indexed by $\alpha$ has lowest possible term in $y-f_0(x)$ equal to
$$
                 (-1)^j\frac{m!}{(m-j)!}\,h_0(x)v(x)^\alpha
                                         (y-f_0(x))^{m-j}.
$$
It arises by differentiating distinct factors. All remaining terms are of higher order for each fixed $x$. In a dependence, take the largest derivative order $j$ with a nonzero coefficient. Divide by $(y-f_0)^{m-j}$ and pass to the graph. This would give a forbidden degree-$j$ polynomial. Thus
$$
      d+1\ge\dim W\ge\sum_{j=1}^m\binom{k+j-1}{j}=\binom{k+m}m-1.
$$
At equality the original coordinates with $1$ and the derivative functions are both bases. In derivative coordinates all lower orders vanish on the graph and the top order gives the claimed map after dividing by $m!$. Its entries remain independent on the graph. In particular the constant function yields a homogeneous polynomial $Q$ with $h_0(x)Q(v(x))=1$. $\square$

For affine predictions $a\cdot x+b$ on an open set of $x\in\mathbb R^s$ one has $k=s+1$. At any even order take $g=y^m$ and all monomials of degree at most $m$ in $(x,y)$ except the constant and $y^m$. Expanding the power in (8) gives equality in the dimension bound with $h=1$. At $m=2$ this recovers precisely $D_s$. These dimension theorems classify aspects of the loss representation. They leave open whether unrelated constructions give larger weak net lower bounds in the same dimensions.
