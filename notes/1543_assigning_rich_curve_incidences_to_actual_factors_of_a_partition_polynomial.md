# 1543　把空间曲线关联分给分割多项式的真实因子，次数不超过 $D^2$

2026-12-25 UTC · 手册第 2 问 · [曲线上的展开空间](1537_constant_spaces_of_taylor_coefficients_along_rich_algebraic_curves.md#main) · [平方次数](1540_the_sharp_degree_of_a_surface_infinitely_ruled_by_curves.md#main) · [English proof](#english)

<a id="main"></a>
## 1　同时控制每个点和每条曲线的损失

设非零实三元多项式 $F$ 次数至多 $T$。给出包含于 $F=0$ 的一批不同不可约复曲线，次数至多 $D$，每条指定一些不同的实光滑点。任意阶相切都允许，可在 $F$ 的奇点处指定。

**定理。** 每个点删去 $O_D(1)$ 次指定关联，再在每条曲线上删去 $O_D(T)$ 次指定关联。剩下的点和行都可以各自分给唯一一个块，同一关联的两个端点在同一块。每块对应 $F$ 的一个次数至多 $D^2$、复不可约且可取实系数的因子，块内整条曲线都包含在这个因子的零集上。块可以按因子合并。

关键是取 $F$ 沿每条曲线的一般消失重数。它在一条曲线上只有 $O_D(T)$ 个位置会升高。其余关联的两个端点都知道同一重数，于是可以同时换成一个偏导数组合，回到正则情形。再把[有限阶展开](1537_constant_spaces_of_taylor_coefficients_along_rich_algebraic_curves.md)确定的共同方程降为唯一不可约方程。最后沿一条长行数与它相交的其他曲线，迫使这个方程整除原来的 $F$。

两种删除的预算分别控制单点和单行，不要求所有删去的关联同时满足两种上限。曲线上指定点可以不完整。

<a id="english"></a>
# Assigning curve incidences to actual factors of a partition polynomial

**Abstract.** For distinct algebraic curves of degree at most $D$ on a surface of degree $T$, we separate a set of marked incidences into blocks, up to a bounded number of incidences per point and $O_D(T)$ per curve. The blocks correspond to irreducible factors of degree at most $D^2$ of the original equation. No point or curve is assigned to two blocks. The initial surface may be singular at all the marked points.

## 1. Statement

Let $F\in\mathbb R[x,y,z]$ be nonzero of degree at most $T$, with $T\ge1$. Take finitely many distinct irreducible complex curves of degrees at most $D$ contained in $F=0$. Mark finitely many distinct real points on each, smooth on that curve. Only marked incidences count.

**Theorem 1.** The marked incidences can be partitioned into the following classes.

1. A set using at most $O_D(1)$ incidences at each point.
2. A set using at most $O_D(T)$ incidences on each curve.
3. The remaining incidences, in blocks indexed by distinct irreducible factors of $F$ of degree at most $D^2$. These factors are irreducible over $\mathbb C$ and can be chosen real. Each point and each curve used in this class occurs in just one block. Every curve of the block lies entirely on its factor.

The two budgets are separate. In the last class the point sets are disjoint even if the surfaces intersect. Compare the use of ruled components in [Sharir and Solomon, Theorem 1.4](https://arxiv.org/pdf/2007.04081#page=7). The statement here concerns a prescribed subset of incidences and does not require an algebraic parametrization of the curve family.

## 2. One factor at a point

Put
$$
       b=16D^2,\qquad h=16D^4,\qquad l=Db,\qquad K=1024(D+1)^6 .
$$
First work at a real regular point $p$ of an auxiliary real polynomial surface $A=0$ carrying at least $K$ distinct marked curves through $p$. Let $W(p)$ be the row space of derivatives through order $l$ of monomials of degree at most $b$ on the surface, as in [Lemma 1 of Note 1537](1537_constant_spaces_of_taylor_coefficients_along_rich_algebraic_curves.md#english). Its annihilator, complexified, consists of polynomials of degree at most $b$ vanishing to order greater than $l$ in two local coordinates. Every such polynomial vanishes on all the incident marked curves.

Choose a nonzero polynomial in the annihilator. Some irreducible factor $G$ contains at least $K/b>l$ of the incident curves. On the surface the restriction of $G$ then vanishes to order greater than $l$. Indeed each of these smooth germs gives a different local graph factor in two coordinates, and the product divides the restriction, as in Section 2 of Note 1537. Hence $G$ itself belongs to the annihilator and contains **all** the incident curves. Since $K>b^2$, [Bézout's inequality](https://arxiv.org/pdf/1307.1633#page=3) implies that every polynomial in the annihilator is divisible by $G$. This identifies $G$ up to scalar from $W(p)$ alone, and conjugation gives a real representative.

In fact $\deg G\le D^2$. If it were larger, repeat the local restriction map on $A$ in degree at most $h$, now through order $Dh$. Its rank is at most $\binom{Dh+2}{2}$. By the finite dimension comparison of [Theorem 1 of Note 1540](1540_the_sharp_degree_of_a_surface_infinitely_ruled_by_curves.md#english), the dimension in degree at most $h$ modulo $G$ would exceed this rank. Hence the new kernel would contain a polynomial $Q$ not divisible by $G$. It vanishes on all incident curves by the curve order bound. This contradicts $K>bh\ge(\deg G)(\deg Q)$. We did not assume $p$ smooth on $G$.

## 3. Passing through the singular locus

For a point $p$ write $r_p$ for the order of $F$ there. For a curve $C$ let $r_C$ be the smallest total order of a partial derivative of $F$ not vanishing identically on $C$. Both lie in $[1,T]$ at the incidences, and $r_p\ge r_C$. If $r_p>r_C$ then any one such derivative of order $r_C$, fixed for the curve, vanishes at $p$. This puts at most $DT$ incidences per curve in class 2.

For each $r$ use only incidences with $r_p=r_C=r$. All such curves lie on every partial derivative of order $r-1$. A generic real linear combination $A_r$ of these derivatives is regular at every one of the remaining points of order $r$. Indeed at each such point at least one gradient is nonzero, giving a proper linear exception for the coefficients. Work separately at each nonempty order. No point or curve occurs at two orders.

Put all remaining incidences of any point with fewer than $K$ remaining curves in class 1. Every other point now has the single factor described in Section 2 for the auxiliary surface $A_r$. The curves witnessing this conclusion need not themselves have long lists.

## 4. Propagation and divisibility

Let $c_D$ be the exception constant in Note 1537. For a curve with at most $(c_D+2)T$ remaining marks, place them all in class 2. For a longer curve apply the propagation lemma there to the lists **before** setting aside these short curves. Put at most $c_D T$ exceptional marks in class 2. At the other more than $2T$ marks the space $W$ and hence the factor $G$ are the same. Put these incidences in the block of $G$.

The factor contains the curve. At each of the retained marks, at least $K-1$ other curves lie on both $G$ and $F$, counting the original witnesses of Section 3. Each other curve accounts for at most $D^2$ of the marks by Bézout. There are more than
$$
                       2T(K-1)/D^2 > D^2 T
$$
distinct such curves, so $G$ divides $F$. The point assignment was unique before separating the curves into long and short lists. Merging blocks with the same factor preserves uniqueness. This proves Theorem 1. $\square$

The cutoff $D^2$ cannot be reduced. On the [polynomial graph of degree $D^2$](1540_the_sharp_degree_of_a_surface_infinitely_ruled_by_curves.md#english), send the grid points $(x,y)$ with $1\le x\le n$, $1\le y\le 2n^2$ to the graph. Use images of all lines $y=ax+b$ with $1\le a\le n$ and $1\le b\le n^2$ integral. There are $n^4$ marked incidences and only $O(n^3)$ points and curves. The graph equation itself is irreducible and $T=D^2$ is fixed. The first two classes cannot account for all incidences as $n$ tends to infinity.
