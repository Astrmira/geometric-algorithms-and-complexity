# 1444　逐点弦高与分层计数，整数盒的任意实像不再付固定幂损失

2026-12-24 UTC · 手册第 2 问 · [竖直平移](282_planar_weak_nets_from_a_finite_list_of_vertical_shifts.md#main) · [线性读数](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) · [面积方法](1439_weak_nets_from_local_triangle_areas_and_images_of_integer_boxes.md#main) · [English proof](#english)

<a id="main"></a>

## 1　两种参数范围

设 $H,q$ 为正整数，$U=\log_2(2qH)$。给平面概率分布，支撑由 $[-H,H]^q$ 内任意一批整数向量经同一实映射得到，权重任意。全部凸集有如下弱 $1/R$ 网。
$$
 \begin{array}{ll}
      O(Rq^4U^2) &\text{实仿射像},\\
      O(Rq^6U^2) &\text{实射影像}.
 \end{array}
$$
实系数自身没有精度限制，允许射影分母变号。特别是 $q$ 固定而 $\log H$ 至多为 $\log R$ 的固定次幂时，费用为 $R$ 乘多对数。1439 在 $q$ 或 $H$ 更大时可能更强，两个界可取小。将 $q$ 固定为二且取恒等映射时，回到位数平方型估计。

<a id="proof"></a>

## 2　先定横向弦，再定层

固定一对横向端点之后，每个输入点离这条弦的竖直距离已定。只按实际出现的正距离分层。每层找最靠近左端和最靠近右端的合格横坐标，再把两个距离向下取到二次幂。高度逐层增加时，两个距离均不减，所以所有层的描述长度只按实际出现的档数相加。空着的指数即使彼此相距极远，也不付费。

另一项费用是固定一个输入点，让弦变化时它可能用到的平移数。仿射像的竖直距离为二次读数除以一次读数。射影像中先固定该点的平面坐标，分子和分母都只需二次读数。英文证明给出一般点集的非均匀版本。

<a id="english"></a>

# Vertical distances to chords on affine and projective images of integer boxes

**Abstract.** Fix a finitely supported planar probability measure obtained by mapping integer vectors of dimension $q$ and height at most $H$ into the plane. Put $U=\log_2(2qH)$. For convex sets we obtain weak $1/R$-nets of size $O(Rq^4U^2)$ under any real affine map, and $O(Rq^6U^2)$ under any real projective map defined at the chosen vectors. The dependence on $R$ is linear at fixed arithmetic parameters. The argument counts occupied scales, irrespective of the numerical gaps between them.

## 1. A bound for arbitrary sites

Let $P$ be a set of $n\ge1$ distinct planar sites with positive masses $\mu_p$ summing to one. Choose coordinates so the abscissae are distinct. A bin of a positive value $a$ means the integer $\lfloor\log_2 a\rfloor$. For $u,v$ with $x_u<x_v$ write $b_{uv}$ for the graph of their line. Let

- $X$ be the maximum over $u$ of the number of bins of $|x_p-x_u|$ for $p\ne u$,
- $Y$ be the maximum over chords $uv$ of the number of bins of nonzero $|y_p-b_{uv}(x_p)|$ for $x_u<x_p<x_v$,
- $J_p$ be the set of bins of the same positive distances at $p$ as the chord varies with $x_u<x_p<x_v$.

Use zero for empty maxima. Write $A=\sum_p\mu_p|J_p|$.

**Theorem 1.** For every $R\ge1$, all convex sets admit a weak $1/R$-net of size
$$
                    O\big(R(1+A)(\log(2n)+X+Y)\big).                \tag{1}
$$
One can replace $X+Y$ by $\log_2\binom{X+Y+1}{Y}$ in (1).

**Proof.** For each heavy set take the hull $K$ of its sites and let $u,v$ be its leftmost and rightmost sites. Include the original sites as candidates with their given weights. Cases in which the segment $uv$ carries at least $1/(2R)$ mass are covered by those candidates, including the singleton case. Otherwise, at least $1/(4R)$ mass lies strictly to one side of its line. Reflect if necessary so this is the upper side and put $b=b_{uv}$.

For each $j\in J_p$ prepare the candidates
$$
                   p+(0,\pm m 2^j/16),\qquad 14\le m\le29,\quad m\in\mathbb Z,
$$
each of weight $\mu_p$. Count coinciding copies with multiplicity. The total weight, including the original sites, is $1+32A$.

Use the sorted list of all at most $Y$ height bins for the chord in the full input. For a bin $j$ take the sites of $K$ between the endpoints with $y_p-b(x_p)\ge 2^j$. If nonempty, let $l_j,r_j$ be the smallest and largest abscissae of these sites. Round $l_j-x_u$ and $x_v-r_j$ down to powers of two $d_j,e_j$ respectively. The interval
$$
                       I_j=[x_u+d_j,x_v-e_j]
$$
contains $[l_j,r_j]$. On $I_j$ the hull reaches height at least $2^{j-1}$ above $b$. Indeed it reaches $2^j$ throughout the original interval by convexity, and each added portion stays at least halfway from the corresponding endpoint to that interval. Empty levels use $d_j=e_j=+\infty$ and $I_j=\varnothing$.

Consequently the union
$$
         F=\bigcup_j\{(x,y):x\in I_j,\quad
                          2^j/16\le y-b(x)\le 2^j/4\}
$$
lies in $K$. For each selected upper site of height $h>0$ use its bin $j$ and $m=\lfloor16h/2^j\rfloor-2$. Then $14\le m\le29$ and the downward shift leaves a height in $[2,3)2^j/16$. Thus $F$ has candidate weight at least $1/(4R)$.

For a fixed chord both rounded distance sequences are nondecreasing and each uses at most $X+1$ predetermined values, including infinity. The number of choices for both together is at most $\binom{X+Y+1}{Y}^2$. The chords, orientations and the segment cases contribute only $O(n^2)$ possibilities. Independent sampling from the normalized candidate weights and a union bound give (1) and its refinement. The counting uses only the indices among the occupied values, even if some consecutive indices correspond to very different magnitudes. $\square$

## 2. Integer parameters

We recall a [logarithmic cover for linear readings](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english). The binary logarithms of nonzero absolute scalar products of a fixed real vector in dimension $s$ with integer vectors of height at most $K$ lie in at most $s$ intervals of total length at most $s\log_2(3K\sqrt s)$. For quotients of readings of dimensions $s,t$ and heights at most $K$, subtract the two interval families pairwise. The total length is at most
$$
           st\big(\log_2(3K\sqrt s)+\log_2(3K\sqrt t)\big).
$$
There are at most $st$ intervals, so the number of occupied bins is $O(st\log(2stK))$.

**Theorem 2.** Suppose the sites have representatives $z_p\in[-H,H]^q\cap\mathbb Z^q$, where $H,q\ge1$ are integers. With $U=\log_2(2qH)$ the bounds for weak convex-set nets are
$$
               O(Rq^4 U^2)\quad\text{for affine images},\qquad
               O(Rq^6 U^2)\quad\text{for projective images}.       \tag{2}
$$

**Proof.** Combining repeated sites and choosing one representative per site gives $\log(2n)=O(qU)$. A generic change of planar axes can be absorbed into the given map.

In the affine case, at a fixed endpoint $u$ the horizontal differences are linear readings on $z_p-z_u$. For a fixed chord the residuals $y_p-b(x_p)$ are also linear readings on $z_p-z_u$. Hence $X+Y=O(qU)$. At fixed $p$ the absolute height is
$$
           \frac{|\det(T(z_u-z_p),T(z_v-z_p))|}
                {|x_v-x_u|},
$$
where $T$ is the linear part of the map. The numerator is a reading of dimension $q^2$ on the products of the two difference vectors with coefficient bound $4H^2$. The denominator is of dimension $q$. Thus $|J_p|=O(q^3 U)$.

For a projective image write $Tz_p=(a_p,c_p,d_p)$ with $d_p\ne0$, so the site is $(a_p/d_p,c_p/d_p)$. Fixing an endpoint or an entire chord now gives quotients of two linear readings of dimension $q$ in $z_p$. Consequently $X+Y=O(q^2U)$. For a fixed site $p$ use $\widehat p=(x_p,y_p,1)$. Its absolute height is
$$
                  \frac{|\det(\widehat p,Tz_u,Tz_v)|}
                       {|a_v d_u-a_u d_v|}.                        \tag{3}
$$
Both readings are of dimension $q^2$ on the products of entries of $z_u,z_v$, with coefficient bound $H^2$. Thus $|J_p|=O(q^4 U)$. Cancellation of $d_u d_v$ in (3) does not require the denominators to have the same sign. Substituting in (1) proves (2). An extra constant coordinate covers affine numerators and denominators. $\square$

The [local-area bounds](1439_weak_nets_from_local_triangle_areas_and_images_of_integer_boxes.md#english) have smaller powers of the dimension in some regimes but include a term $O_\xi(R^{1+\xi})$. In (2) a bound on the height of the vectors imposes no bound on the real coefficients of the map. These are restricted-input estimates for [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21).
