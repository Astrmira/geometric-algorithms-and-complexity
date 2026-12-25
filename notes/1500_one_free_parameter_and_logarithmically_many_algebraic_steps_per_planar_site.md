# 1500　平面每点一个自由参数和对数步代数构造，弱网有固定幂次改进

2026-12-25 UTC · 手册第 2 问 · [次数可增长的曲线](1499_implicit_curves_of_growing_degree_in_the_planar_weak_net_test.md#main) · [五维逐点参数](1495_nearly_cubic_weak_nets_in_five_dimensions_with_a_free_parameter_at_each_label.md#main) · [English proof](#english)

<a id="main"></a>
## 1　直接用于输入的结论

设 $R=1/\varepsilon$，固定 $0<\delta<1/2$ 和非负整数 $b$。有常数 $c>0$。若平面有限支撑概率的各个点可以按下列规则得到，则它对所有凸集有大小 $O_{b,\delta}(R^{3/2-c})$ 的弱网。

* 给出至多 $R^c$ 个任意实数。每个点可自选其中至多 $b$ 项，另有一个完全自由的实参数 $t$，各点的 $t$ 相互独立。
* 每个点各做至多 $c\log R$ 步。每步可对已有量作一次加减乘除，或选一个已有非负量的任一实平方根。允许用绝对值至多 $\exp(R^{1/2-\delta})$ 的整数。除数不能为零。
* 两个坐标均取自这些量。无需共用程序、分支或输出位置。

例如，每个点可以在一条不同的有理直线上起步，再经过自己的一串有理变换和开方。这里计入所有实际使用的运算。下文定理 2 还允许更一般的逐步选根，以及仅在每个大子集的部分点上满足条件。

## 2　消元的显式代价

设第 $i$ 步以一个总次数 $d_i$ 的整系数多项式定义新量，代入已有量后关于新量不恒为零。令 $L=\prod_i(1+d_i)$。系数一范数的对数均至多 $H\ge1$。两个输出满足一条隐式方程，连同所选的实表项作变量，总次数及系数一范数的对数分别为 $O(L^7)$ 和 $O(L^7H)$。代入所选表项后方程仍不恒为零。

取 $e=8L^2$。把两个输出的次数至多 $e$ 的单项式，按逆序依次对每步的方程降幂，用同一个非零因子清分母。剩下的自由参数次幂与各次余幂只需 $(eL+1)L$ 项，少于输出单项式个数。取一份在参数表的真值处达到秩的子式，就给出所需方程。这一步即使中途选了重根、选到极小分母或在特定参数处降次仍然有效。

**边界。** 每点可以有一个任意实参数。若直接放宽到两个，两坐标就可以原样输入。任意平面输入的幂次改进仍未由此证明。

<a id="english"></a>

# One free parameter and logarithmically many algebraic steps per planar site

**Abstract.** For weak nets for planar convex sets, a fixed power below the exponent $3/2$ suffices if each site is built independently from one free real parameter by at most $c\log R$ arithmetic and square-root steps. Here $R$ is the reciprocal mass threshold and $c$ is sufficiently small. There is no common program. A quantitative elimination lemma allows arbitrary real root choices in triangular equations and is insensitive to specialization, multiple roots and small divisors.

## 1. Eliminating a triangular list

Fix a real tuple $z$ and one further real $t$. Let $u_1,\ldots,u_s$ be real numbers such that
$$
       F_i(z,t,u_1,\ldots,u_{i-1},u_i)=0,\qquad
       F_i(z,t,u_1,\ldots,u_{i-1},Y)\not\equiv0.                    \tag{1}
$$
These are integer polynomials of total degrees at most $d_i\ge1$ and coefficient one-norms at most $\exp(H)$, $H\ge1$. Write
$$
                       L=\prod_{i=1}^s(1+d_i).
$$
Take any two outputs $x,y$ from $1$, the entries of $z$, $t$ and the $u_i$.

**Lemma 1.** There is an integer polynomial $P(Z,X,Y)$ with
$$
 \begin{gathered}
               P(z,x,y)=0,\qquad P(z,X,Y)\not\equiv0,\\
               \deg P\le C L^7,\qquad \log\|P\|_1\le C L^7 H
 \end{gathered}                                                     \tag{2}
$$
for an absolute $C$, independent even of the length of $z$.

**Proof.** For each equation truncate at the largest power of the last variable whose coefficient does not vanish on the actual preceding data. Denote this degree by $l_i$ and the leading polynomial by $a_i$. We have $1\le l_i\le d_i$. All subsequent reductions need hold only at the data in (1).

Take $e=8L^2$. Start with all monomials $x^j y^k$ of degree at most $e$. Represent the outputs by their underlying variables or the constant one. Process the equations in reverse order. Just before processing equation $i$, a bound on total degree is
$$
                   n_i=e\prod_{j>i}(1+d_j).
$$
Multiply every expression by $a_i^{n_i}$ and replace powers of $u_i$ at least $l_i$ using its equation. Each reduction consumes one leading factor and reduces the exponent of $u_i$ by at least one. Fill unused factors on each branch with $a_i$. The total degree is then at most $n_i(1+d_i)$ since we add at most $n_i$ polynomial factors of degree at most $d_i$. No already reduced variable reappears in these factors. The coefficient one-norm increases by a factor at most $\exp(n_i H)$. Indeed in one round a high power uses lower coefficients whose norm sum is at most $\exp H$, and a finished power merely multiplies by $a_i$. Apply the triangle inequality to the sum over monomials. Since $\sum_i n_i\le eL$, the final total degree is at most $eL$ and each final one-norm is at most $\exp(eLH)$.

At the actual data every output monomial was multiplied by the same nonzero number $\prod_i a_i^{n_i}$. The resulting expressions are linear combinations over $\mathbb Z[Z]$ of the terms
$$
                   t^j\prod_i u_i^{k_i},\qquad
                    0\le j\le eL,\quad 0\le k_i<l_i .
$$
Their number is at most $(eL+1)L<\binom{e+2}{2}$. Form a matrix with these terms as rows and the original output monomials as columns. At $z$ the rank $r$ is positive because of the constant output monomial. Choose an $r$ by $r$ minor nonzero there and one additional column. The signed $r$-minors on these rows give a dependence of the $r+1$ columns at $z$, valid on every row by the rank. Its coefficient on the additional column is nonzero there. Applying the dependence to the output monomials and cancelling the common factor proves the two specialization claims in (2).

Each coefficient in $Z$ is an $r$-minor of degree at most $r eL$ and norm at most $r!\exp(r eLH)$. Thus the total degree is at most $r eL+e$ and the logarithmic norm is at most $r eLH+\log((r+1)!)$. As $r\le (eL+1)L=O(L^4)$, these imply (2). $\square$

## 2. Weak nets

Fix $0<\beta<1$, $0<\delta<1/2$ and an integer $b\ge0$. Write $R\ge2$ for the reciprocal mass threshold.

**Theorem 2.** There is a constant $c=c(b,\beta,\delta)>0$ with the following property. Take any finitely supported probability in the plane. Allow a set of sites of total mass at most $R^{-\delta}$ to be omitted from the test. On each remaining subset $S$ of size between $R^{3/2-\beta}$ and $R^{3/2+\beta}$ choose a list of at most $R^c$ real numbers. Suppose at least $|S|R^{-c}$ of the sites have the description (1) with
$$
                   |z|\le b,\qquad L\le R^c,\qquad H\le R^{1/2-\delta}.
$$
Here $|z|$ means length and its entries are selected from the list. The free parameter $t$, equations and roots can all be chosen separately at each site. A common projective chart can be chosen on each $S$, testing only its finite images. Then there exists a set of $O_{b,\beta,\delta}(R^{3/2-c})$ points hitting every convex set of original probability at least $1/R$.

**Proof.** Use Note 1499, Theorem 1, with $\delta/2$, $b$ and $\beta$, and let $c_0$ denote its constant. Choose $c>0$ so that $7c<\min(c_0,\delta/2)$. Lemma 1 gives an equation of degree at most $C R^{7c}\le R^{c_0}$ and logarithmic coefficient norm at most $C R^{7c+1/2-\delta}\le R^{1/2-\delta/2}$ for large $R$. Its specialization is nonzero. The list length, described fraction and omission allowance all suffice. The claimed estimate follows on decreasing the saving to $c$, using the general bound on bounded ranges of $R$. $\square$

**Corollary 3.** Suppose there is a single list of at most $R^{c'}$ real numbers. Each site may take up to $b$ entries, an arbitrary free real input and integers of absolute value at most $\exp(R^{1/2-\delta})$. Use at most $c'\log R$ binary arithmetic operations and square roots in total per site, permitting either real square root and forbidding division by zero. Take any two available values as its coordinates. Then a weak net of size $O_{b,\delta}(R^{3/2-c'})$ suffices for some fixed $c'>0$.

Indeed use Theorem 2 with $\beta=1/4$ and $\delta/2$. Any integer actually used can first be introduced by one linear equation. For $s$ operations at most $2s+2$ such constants are needed, including direct outputs. Each operation uses one equation of degree at most two, including $vY-u=0$ for division by $v\ne0$. Hence $L\le 3^{3s+2}$ and $H\le R^{1/2-\delta/2}$ for large $R$. Choose $c'$ small enough.

The hypothesis does not give such a description of arbitrary planar supports. Allowing two independent free inputs per site would already describe every support with zero operations.
