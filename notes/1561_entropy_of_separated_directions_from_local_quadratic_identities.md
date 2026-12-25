# 1561　逐点二次恒等式与分离方向数，允许多项式小的误差

2026-12-25 UTC · 手册第 2 问的计数路线 · [有序展开](1560_choosing_the_next_tensor_slot_by_a_positive_matrix.md#english) · [此前的计数界](1558_near_linear_logarithm_of_the_number_of_complex_point_line_drawings.md#english) · [English proof](#english)

<a id="main"></a>
## 1　一个比平方根严格小的指数

对 $d$ 维单位球面上一组射影距离至少为常数的向量，每个向量 $x$ 可有自己的二次关系。把其他向量写成 $y=t x+z$，要求 $t z$ 除了常数维之外等于 $z$ 的二次式，允许误差 $d^{-C}$。若下文的加权矩条件成立，二次式的系数平方总和为 $O(d^{3a})$，$a<1/2$，则方向数的对数至多
$$
                       d^{(1+2a)/4+o(1)}
$$
对精确式成立。允许小误差时可取任意严格大于 $(1+2a)/4$ 的固定指数，所需精度依赖所取指数。

证明使用各阶对称张量的二阶矩。提高一次张量次数时，矩阵的熵增量由垂直于 $x$ 的方向能留下多大投影控制。只对两项建立一个共同子空间，就可同时处理不同 $x$ 的近似恒等式。这个结论还不能用任意趋零的误差取代多项式精度。

<a id="english"></a>
# Entropy of separated directions from local quadratic identities

**Abstract.** A set of directions satisfies quadratic identities in local coordinates, with boundedly many exceptional coordinates at each center. We count the directions using the successive entropies of their symmetric powers. The hypotheses allow a different identity at every center and an inverse polynomial error. A bound below the $3/2$ power of the dimension for the squared coefficient sum gives a bound below the square root of the dimension for the logarithm of the count.

## 1. Hypotheses and result

Let $\mathcal X$ be a finite nonempty list of unit vectors in a real Hilbert space $E$ of dimension $d$. Assume $|\langle x,y\rangle|\le 1-\delta$ for different entries, for fixed $\delta>0$. At each $x$ decompose $x^\perp=U_x\oplus G_x$ orthogonally with $\dim G_x\le k$. Write $P_U$ for projection onto $U_x$ in a formula at $x$. Let
$$
                D_x:U_x\longrightarrow\operatorname{Sym}^2(x^\perp)
$$
satisfy (1) of [Note 1560](1560_choosing_the_next_tensor_slot_by_a_positive_matrix.md#english) with constant $K$. Assume uniformly that $\|D_x\|_{\rm HS}^2\le Kd^{3a}$ for some $0\le a<1/2$. The constants $\delta,k,K,a$ are fixed.

**Theorem 1.** For any $\beta>(1+2a)/4$ there is $C>0$ such that if for every $x,y\in\mathcal X$,
$$
    t=\langle x,y\rangle,\qquad z=y-tx,\qquad
             \|tP_U z-D_x^*(z\otimes z)\|\le d^{-C},                \tag{1}
$$
then
$$
                    \log|\mathcal X|=O(d^\beta\log(2d)).
$$
For exact identities the exponent can therefore be written as $(1+2a)/4+o(1)$. For instance $a=1/3$ gives $5/12+o(1)$.

The use of repeated tensor powers and a comparison of their entropies is motivated by the approach to log-rank in [Luo, Sections 4–5](https://hexagonmath.org/pdf/2612.02635v1#page=9). We prove the required estimates directly. In our setting the estimates on symmetric powers use an ordering of the slots and a single projection chosen in degree two.

## 2. The common projection

We may take $(1+2a)/4<\beta<1/2$, so $\beta>a$. Fix an integer $l\ge 5/(\beta-a)$, let $C=40(l+5)$ and put $\sigma=d^{-C}$. We work for large $d$. In tensor powers let $\mathcal S$ denote orthogonal projection onto the symmetric tensors by averaging permutations. Use uniform probabilities on the list and write
$$
       M_n=\mathbb E_y y^{\otimes n}(y^{\otimes n})^*,
                 \qquad S_n=-\operatorname{tr} M_n\log M_n,
$$
with $0\log 0=0$. On $E^{\otimes2}$ let $Q$ project onto the eigenspaces of $M_2$ with eigenvalues at least $\sigma$. Define
$$
             R_x h=\mathcal S(x\otimes h)-D_x h\qquad(h\in U_x).
$$
By (1), $\operatorname{tr} R_x^*M_2 R_x\le\sigma^2$, hence $\|Q R_x\|_{\rm HS}\le\sqrt\sigma$ at every center.

For $n\ge2$ compress $(I-Q)\otimes I^{\otimes(n-2)}$ to the symmetric tensors and let $P_n$ project onto its eigenspaces of eigenvalue at most $\sqrt\sigma$ there. View $P_n$ as zero on the orthogonal complement. Then
$$
 \begin{aligned}
     \varepsilon_n=\operatorname{tr}(I-P_n)M_n
                 &\le \sigma^{-1/2}\operatorname{tr}(I-Q)M_2
                  \le d^2\sqrt\sigma,\\
     \|P_n(R_x\otimes I^{\otimes(n-2)})\|
                 &\le\sqrt\sigma+\sigma^{1/4}\|R_x\|
                  \le C_1d\sigma^{1/4}.
 \end{aligned}                     \tag{2}
$$
In the second line use the adjoint to bound $P_n$ on the discarded two-slot space. Symmetry permits any two slots. The tensor product with the identity uses the operator norm.

## 3. A trace bound with only one free slot

For $d^\beta\le n\le C_2 d$ with $C_2$ fixed we bound
$$
           \operatorname{tr} P_n(M_{n-1}\otimes I)
                   =\mathbb E_x\|P_n(x^{\otimes(n-1)}\otimes I)\|_{\rm HS}^2.
$$
For clarity the last expression uses the map taking $h$ to $P_n(x^{\otimes(n-1)}\otimes h)$. At a fixed $x$ put $V=x^\perp$, $U=U_x$, $G=G_x$ and
$$
              A_j h=P_n(x^{\otimes(n-j)}\otimes h)
                                 \quad(h\in V^{\otimes j}).
$$
On $V^{\otimes j}$ the symmetrization has norm at most $\binom nj^{-1/2}$ after inserting these copies of $x$. Indeed the placements of the $j$ perpendicular factors are orthogonal. Consequently $\|A_j\|\le C_l n^{-j/2}$ for $1\le j\le l$. The axis $x$ contributes at most one to the trace, and the first slot in $G$ contributes at most $k/n$.

Apply [the ordering theorem](1560_choosing_the_next_tensor_slot_by_a_positive_matrix.md#english) at this center. With its map $L$ let $L_1=I_U$, $L_{j+1}=(L\otimes I^{\otimes(j-1)})L_j$. Then
$$
            \|L_j\|_{\rm HS}^2\le C_l d^{1+(j-1)a},\qquad
            \|L_2\|_{\rm HS}^2\le 4Kd^{3a}.                         \tag{3}
$$
Use (2) on the first active slot and one copy of $x$. Since $P_n$ is symmetric we can use $L+D_{GG}$ for $D_x$. Thus for $j<l$ the map $A_j L_j$ equals
$$
        A_{j+1} L_{j+1}
            + A_{j+1}(D_{GG}\otimes I^{\otimes(j-1)})L_j
$$
up to Hilbert--Schmidt error at most $C_1d\sigma^{1/4}\|L_j\|_{\rm HS}$. Ancillary slots are carried by the identity. Their dimension does not multiply the error bound. The sum of errors is at most $d^{-5}$ by (3) and the choice of $C$.

The terms ending with $D_{GG}$ require separate bounds. Its squared Hilbert--Schmidt norm is $O(1)$. For $j=1$ the squared cost is $O(n^{-2})$. For $j=2$ it is $O(d^{3a}n^{-3})$, by the sharper estimate in (3). For $3\le j<l$ the squared cost is $O_l(d^{1+(j-1)a}n^{-j-1})$. The last continuing map costs $O_l(d^{1+(l-1)a}n^{-l})$. Squaring the sum of a bounded number of terms gives
$$
 \begin{aligned}
 \operatorname{tr}P_n(M_{n-1}\otimes I)&\le 1+b_n,\\
 b_n&=C_3\left(\frac1n+\frac{d^{3a}}{n^3}
          +\frac{d^{1+2a}}{n^4}+\frac{d^{1+(l-1)a}}{n^l}+d^{-5}\right).
 \end{aligned}                     \tag{4}
$$
Here $d^a/n=o(1)$. The sum of $b_n$ over the range in question is $O(d^\beta)$, by $\beta>a$, $4\beta>1+2a$ and $l(\beta-a)\ge5$.

## 4. Entropy increments

We give the details to allow singular matrices and nonzero errors. On $E^{\otimes n}$ put
$$
                 B=(M_{n-1}+d^{-3n}I)\otimes I .
$$
Then $\operatorname{tr} M_n\log B\ge -S_{n-1}$ by the marginal identity, and $\|\log B\|=O(n\log d)$. Also $\operatorname{tr}P_nB\le1+b_n+d^{-2n}$. For $P=P_n$ and $M=M_n$ put $M'=PMP+(I-P)M(I-P)$. Its entropy is at least $S_n$. Indeed in an eigenbasis of $M'$ respecting the two blocks its diagonal is that of $M$, and concavity of $-t\log t$ applied to the squared change-of-basis entries proves the inequality. By factoring the off-diagonal block through $M^{1/2}$ its trace norm is at most $\sqrt{\varepsilon_n}$. Thus
$$
        S_n-S_{n-1}\le -\operatorname{tr}M'\log M'
              +\operatorname{tr}M'\log B+O(\sqrt{\varepsilon_n}\,n\log d).
$$
For one block with projection $P'$ and mass $p$, its contribution to the two traces is at most $p\log(\operatorname{tr}(P'B)/p)$. In the same basis as above first bound each diagonal entry of $\log B$ by the logarithm of the corresponding diagonal entry of $B$ by scalar Jensen, then apply the scalar log-sum inequality. Omit a zero-mass block. Use $\operatorname{tr}B\le 2d$ and (2). The resulting inequality is
$$
                  S_n-S_{n-1}\le b_n+O(d^{-2}).
$$
Here the binary entropy of $\varepsilon_n$ and $\sqrt{\varepsilon_n}\,n\log d$ are $O(d^{-2})$ uniformly for $n\le C_2 d$.

At $n_0=\lceil d^\beta\rceil$ the entropy is at most $n_0\log d$. At $n=\lceil C_4d\rceil$, with $C_4$ sufficiently large in terms of $\delta$, it is at least $\log|\mathcal X|-\log 2$. Indeed Euclidean packing gives $|\mathcal X|\le C_\delta^d$ and
$$
       \operatorname{tr}M_n^2
            \le |\mathcal X|^{-1}+(1-\delta)^{2n}\le 2/|\mathcal X|.
$$
Use Jensen to bound the entropy below by $-\log\operatorname{tr}M_n^2$. Choose $C_2>C_4+1$ in (4) and sum. This proves the theorem. $\square$

## 5. Scope

The identities in (1) need only be tested on the finite list. No assertion that they cut out exactly this list is required. On the other hand, the error estimate in (2) uses an inverse power of the dimension. An unspecified $o(1)$ error in fitting the vectors to a common space, as in the spectral step of [Note 1558](1558_near_linear_logarithm_of_the_number_of_complex_point_line_drawings.md#english), does not by itself give the hypotheses of Theorem 1.
