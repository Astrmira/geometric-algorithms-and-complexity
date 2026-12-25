# 1540　每个一般点过无穷多条 $D$ 次曲线的曲面，最高次数恰为 $D^2$

2026-12-25 UTC · 手册第 2 问的关联几何支线 · [Sharir 与 Solomon，第 7 页](https://arxiv.org/pdf/2007.04081#page=7) · [有限阶展开](1537_constant_spaces_of_taylor_coefficients_along_rich_algebraic_curves.md#main) · [English proof](#english)

<a id="main"></a>
## 1　一个多项式图就能达到平方

Sharir 和 Solomon 在 [*Incidences with curves in three dimensions*，定理 1.3 之后](https://arxiv.org/pdf/2007.04081#page=7) 猜测，如果一个不可约曲面的一般点都有无穷多条完全落在曲面内的 $D$ 次曲线经过，那么曲面次数为 $O(D)$。这里次数指射影闭包的通常次数，算不同的不可约曲线。

**结论。** 精确上界是 $D^2$。上界只需曲面上有**一个**光滑点过无穷多条次数不超过 $D$ 的曲线。下界在光滑实仿射曲面上逐点达到，曲线可取光滑有理曲线，而且任意两点至多共用一条。

令 $D$ 为任意正整数，取
$$
       Z=(Y-X^D)^D,\qquad
       (X,Y,Z)=(t,t^D+at+b,(at+b)^D).
$$
左式给出次数 $D^2$ 的不可约曲面，右式对每对 $(a,b)$ 给出一条恰为 $D$ 次的曲线。在任一点任取 $a$，再取 $b=Y-X^D-aX$ 即可。逆坐标 $(X,Y-X^D)$ 把这些曲线送回直线。

## 2　为什么更高次不行

在光滑点 $p$ 处让一个至多 $h$ 次的多项式在曲面上的展开直到 $Dh$ 阶全为零。它必在每条经过 $p$、次数至多 $D$ 的曲线上恒零。若这样的曲线有无穷多条，它就在整个曲面上恒零。设曲面次数为 $e$，比较维数得到
$$
   \binom{h+3}{3}-\binom{h-e+3}{3}
           \le\binom{Dh+2}{2}.
$$
取 $h\to\infty$ 得 $e\le D^2$。下面给出处理曲线奇点的证明、只用有限多条曲线的判据和任意维的推广。

这回答的是上述次数猜测。它没有分类全部无穷多重直纹曲面，也没有给出一般凸集弱网的紧阶。

<a id="english"></a>
# The sharp degree of a surface infinitely ruled by curves

**Abstract.** The largest degree of an irreducible surface in three-space infinitely ruled by curves of degree at most $D$ is exactly $D^2$. This disproves the linear bound proposed by Sharir and Solomon. One smooth point with infinitely many such curves suffices for the upper bound. A smooth affine polynomial graph attains equality at every point, even for a two-parameter family of curves with at most one member through any two distinct points. We give a finite version and a sharp higher-dimensional extension.

## 1. The degree question

In [*Incidences with curves in three dimensions*, pp. 6–7](https://arxiv.org/pdf/2007.04081#page=6), Sharir and Solomon call a surface infinitely ruled if every generic point lies on infinitely many curves of the given family contained in the surface. Immediately [after Theorem 1.3](https://arxiv.org/pdf/2007.04081#page=7) they conjecture an $O(D)$ degree bound for an irreducible surface infinitely ruled by degree-$D$ curves. The [Guth–Zahl theory](https://arxiv.org/abs/1503.02173) gives a quadratic bound under the weaker hypothesis of double ruling. We address the degree question for infinite ruling.

Work over the complex numbers and take degrees of projective closures. Curves are distinct irreducible curves. All examples are defined over the reals and have the stated ruling through every real affine point.

**Theorem 1.** Let $V$ be an irreducible surface of degree $e$ in three-space. If one smooth point of $V$ lies on infinitely many curves in $V$ of degree at most $D$, then $e\le D^2$. Equality is attainable for every positive integer $D$. In fact if $e>D^2$, the sum of the degrees of all such curves through a smooth point is at most $16D^4 e$.

The smoothness in the upper bound concerns the surface at the chosen point. The curves can be singular there. A vertex of a cone over a plane curve of arbitrarily large degree explains the need for a point condition.

## 2. A surface attaining equality

In affine coordinates put
$$
          V_D=\{(X,Y,Z): Z=(Y-X^D)^D\}.
$$
The defining polynomial is irreducible, being monic linear in $Z$, of total degree $D^2$. The surface is smooth and isomorphic to the affine plane under the mutually inverse maps
$$
       (u,v)\longmapsto(u,u^D+v,v^D),\qquad
       (X,Y,Z)\longmapsto(X,Y-X^D).
$$
Use the images of all lines $v=au+b$. They are the curves
$$
                     t\longmapsto(t,t^D+at+b,(at+b)^D).
$$
They are closed smooth affine graphs. A general affine plane pulls back to a polynomial of degree exactly $D$, with $D$ distinct roots for general coefficients, giving degree $D$. Equivalently the degree-$D$ homogenized parametrization has no common zero and is birational by its first affine coordinate. This also works for $D=1$.

At any point choose $a$ freely and let $b=Y-X^D-aX$. Distinct choices give distinct curves. Two distinct affine points determine at most one curve, and two distinct curves have at most one affine intersection, both by the inverse map. The two defining equations $Y-X^D-aX-b=0$ and $Z-(aX+b)^D=0$ depend polynomially on the parameters. This family disproves the proposed linear bound.

## 3. A local restriction argument

We recall the short dimension argument in a form that handles singular curves. Use an affine chart containing the point $p$. For a variety $X$ let $A_h(X)$ denote the restrictions to $X$ of polynomials of total degree at most $h$. By homogenizing, its dimension is the Hilbert function of the projective closure. We use the standard [Hilbert polynomial description of degree](https://kskedlaya.org/18.726/hilbpoly.pdf). For an irreducible curve $C$ of degree $c$ we have $\dim A_j(C)=cj+O(1)$, with constant difference from $cj$ for all large $j$.

**Lemma 2.** Let $G$ have degree at most $h$ and belong in the local ring of $C$ at $p$ to the $k$-th power of the maximal ideal. If $k>ch$, then $G$ vanishes identically on $C$.

*Proof.* Otherwise multiplication by $G$ embeds $A_{j-h}(C)$ in $A_j(C)$, with codimension $ch$ for all sufficiently large $j$. Its image maps to zero in the local quotient by the $k$-th power. The map from $A_j(C)$ to this quotient is surjective for $j\ge k-1$, since a denominator nonzero at $p$ has a truncated geometric series inverse and all monomials of degree at least $k$ in the centered coordinates can be dropped.

The local quotient has dimension at least $k$. Indeed every successive factor of the maximal ideal filtration up to that order is nonzero. Equality of two consecutive powers would imply vanishing of the earlier power by Nakayama's lemma, impossible in a one-dimensional local domain. Hence $k\le ch$, a contradiction. $\square$

Let $p$ be smooth on $V$ and take $k=Dh+1$. The linear map from $A_h(V)$ to the local quotient at $p$ by the $k$-th power has target dimension $\binom{Dh+2}{2}$, by the two smooth local coordinates. Its kernel restricts to zero on every indicated curve by Lemma 2. If there are infinitely many, their union is Zariski dense in the irreducible surface, so the map is injective. Therefore
$$
         \binom{h+3}{3}-\binom{h-e+3}{3}
                              \le\binom{Dh+2}{2},                     \tag{1}
$$
where the second binomial is zero for $h<e$. The left side counts restrictions modulo the single irreducible equation of $V$. The coefficients of $h^2$ give $e/2\le D^2/2$.

For the finite assertion take $h=16D^4$. If $e\ge D^2+1$, the left side of (1) is at least
$$
         \sum_{i=0}^{D^2}\binom{h-i+2}{2}
          \ \ge\ \tfrac12(D^2+1)(h-D^2)^2
          \ >\ \tfrac12(Dh+2)^2 .
$$
For the strict inequality divide by $h^2/2$. The lower estimate is at least $D^2+3/4$, whereas $(D+2/h)^2<D^2+1/2$. Thus the map has a nonzero kernel. A polynomial representing a nonzero kernel element cuts $V$ properly and contains every curve in question. Their total degree is at most $eh$ by [Bézout's inequality](https://arxiv.org/pdf/1307.1633#page=3). This proves Theorem 1. $\square$

## 4. A sharp bound in every dimension

**Theorem 3.** Suppose that on an irreducible $r$-dimensional projective variety $X$, the union of the curves in $X$ of degree at most $D$ through a point $p$ is Zariski dense. Then
$$
                   \deg X\le \operatorname{mult}_p(X)\,D^r .
$$
In particular the maximum at a smooth point is $D^r$, even for hypersurfaces.

*Proof.* The same map with $k=Dh+1$ is injective by Lemma 2 and density. Its source has dimension $(\deg X)h^r/r!+O_X(h^{r-1})$. Its target has dimension $\operatorname{mult}_p(X)(Dh)^r/r!+O_{X,p,D}(h^{r-1})$ by the [local Hilbert–Samuel polynomial](https://stacks.math.columbia.edu/tag/00K4). This gives the inequality.

For $r\ge1$ take the polynomial graph parametrized by
$$
  (t_1,\ldots,t_r)\longmapsto
     (t_1,\ t_2+t_1^D,\ \ldots,\ t_r+t_{r-1}^D,\ t_r^D).
$$
Recover $t_1=X_1$ and successively $t_j=X_j-t_{j-1}^D$. The equation $X_{r+1}=t_r^D$ has total degree $D^r$ by this recursion. Its affine graph is smooth. Every affine source line gives a curve of degree at most $D$ by restriction of the parametrization, and the lines through any one source point cover the affine space. Taking projective closures proves sharpness. $\square$

For comparison, [Hwang, Proposition 8](https://arxiv.org/pdf/math/0407311#page=7) uses high vanishing order for the more general situation of a full-rank foliation generated by degree-$D$ curves, with bound $(rD)^r$. Here all the curves needed for density pass through a single point. The degree statement does not classify the surfaces or address the case of just two curves through a general point.
