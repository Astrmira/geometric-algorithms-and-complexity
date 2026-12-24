# 1459　任意分组的三角形面积不等式，射影像的维数幂降至 $8/3$

2026-12-24 UTC · 手册第 2 问 · [两批重端点](1457_one_horizontal_selection_for_local_triangle_areas_and_two_heavy_groups.md#english) · [整数读数](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) · [English proof](#english)

<a id="main"></a>

## 1　射影像

令 $R=1/\varepsilon\ge2$，$L=\log_2(2R)$，$U=\log_2(2qH)$。设平面有限支撑概率 $\mu$ 的每个点 $p$ 都能写成
$$
                 (p,1)=Tz_p/d_p,\qquad
         z_p\in[-H,H]^q\cap\mathbb Z^q,\quad d_p\ne0,
$$
其中 $T$ 是公共实矩阵。对任意固定 $\xi>0$，
$$
 f(\mu,R)=O_\xi\big(R^{1+\xi}+R L^{11/3} q^{8/3} U\big).
$$
允许各个分母独立变号，实系数不限精度。当 $H$ 为 $R$ 的多项式量级时，对任意固定 $\delta>0$，只要 $q\le R^{3/16-\delta}$，便比 $3/2$ 省去一个固定正幂。此前 $q^3$ 给出的门槛为 $1/6$。小 $q$ 时仍可用 [1457 的 $L^3 q^3$ 项](1457_one_horizontal_selection_for_local_triangle_areas_and_two_heavy_groups.md#main)。

## 2　任意分组

将点集任意分组。在 $p$ 处，把另两顶点分别取自组 $i,j$ 所产生的正三角形面积二进档数记为 $a_{ij}(p)$。设 $c(p)$ 为自己的组号，记
$$
          A_0=\sum_p\mu_p a_{c(p)c(p)}(p),\qquad
          A_*=\sum_p\mu_p\sum_{i,j}a_{ij}(p).
$$
对任意实数 $1\le t\le R$，
$$
 f(\mu,R)=O_\xi\left((RLt)^{1+\xi}
               +R L^3\left(Lt A_0+A_*/t^2\right)\right).
$$
分组数不限。若某一组在目标内贡献至少 $c_\xi/(RLt)$ 的质量，单组的局部面积法已处理。否则 [1457](1457_one_horizontal_selection_for_local_triangle_areas_and_two_heavy_groups.md#english) 找到的近端组、远端组各自都含超过 $t$ 种组号。于是同一目标点可以用超过 $t^2$ 个组对产生平移副本，每一份都落在同一个梯形中。这里需按副本计重，不能因两份坐标相同而合并掉权重。

因此一列要求 $R^{3/2-o(1)}$ 个网点的输入必须满足
$$
                    (1+A_0)^2(1+A_*)\ge R^{3/2-o(1)}
$$
且对每次分组同时成立。取射影分母对数的短区间为组，组数 $O(q)$，$A_0=O(q^2 U)$，$A_*=O(q^4 U)$。取 $t=(q^2/L)^{1/3}$ 并处理边界即得第一节的结论。这里尚未排除一般的临界输入。

<a id="english"></a>

# A partition inequality for triangle areas and projective images of integer vectors

**Abstract.** A planar weak-net estimate can use any partition of the input. It balances the area scales within a class against those obtained from all pairs of classes. For projective images of integer vectors of dimension $q$ and height at most $H$, we obtain a bound with a factor $q^{8/3}$ in place of $q^3$, at an extra logarithmic cost. The proof counts many translated copies of the same site in a common trapezoid.

## 1. The partition inequality

Let $\mu$ be a finitely supported probability in the plane and let $f(\mu,R)$ denote the smallest size of a weak $1/R$-net for convex sets. Write $R\ge2$ and $L=\log_2(2R)$. Merge repeated sites, remove zero weights, and partition the support into arbitrary classes. Write $c(p)$ for the class of $p$. For ordered classes $i,j$ let $a_{ij}(p)$ be the number of bins of positive triangle areas on $p,u,v$ with $c(u)=i,c(v)=j$, where a bin of $z>0$ is $\lfloor\log_2 z\rfloor$. Using absolute affine determinants gives the same counts. Set
$$
             A_0=\sum_p\mu_p a_{c(p)c(p)}(p),\qquad
             A_*=\sum_p\mu_p\sum_{i,j}a_{ij}(p).
$$

**Theorem 1.** For every $\xi>0$ and real $1\le t\le R$,
$$
 f(\mu,R)\ll_\xi (RLt)^{1+\xi}
            +R L^3\big(Lt A_0+A_*/t^2\big).                         \tag{1}
$$
The constant is independent of the number of classes.

*Proof.* We recall the precise geometric input from the [local triangle argument, Sections 2 to 4](1457_one_horizontal_selection_for_local_triangle_areas_and_two_heavy_groups.md#english). Choose axes with distinct abscissae. For sufficiently large $R$ there are $O_\xi(R^{1+\xi})$ preliminary guards. Put $\lambda=c_\xi/(RL)$ for a sufficiently small constant $c_\xi>0$. Every heavy hull missing these guards has three groups of sites $T,U,V$ in it of mass at least $\lambda$ each, a common trapezoid in the hull, and a vertical orientation. For each $p\in T$ one power of two $\Delta$ satisfies
$$
 R^{-2}\le\mu(B(p,\Delta/8))\le\tfrac12\mu(B(p,8\Delta)),\qquad
                 B(p,r)=\{z:|x_z-x_p|\le r\}.
$$
There are $O(L)$ such powers at a site. For every $u\in U,v\in V$ we have $\Delta\le |x_v-x_u|\le4\Delta$. If $z$ is the vertical distance at $p$ to the full line $uv$, then $z>0$ and every move from $p$ in the chosen orientation by a distance in $[z,4z]$ lands in that same trapezoid. In fact the lower bound on the move in that proof is the minimum over the pairs, and the upper bound is four times the maximum. Both a gap and an extension beyond the endpoints are allowed. These conclusions use the preliminary guards alone. Bounded $R$ can be handled by the elementary quadratic bound.

For each class of mass $\mu_i\ge\lambda/t$ place a net for its normalized measure at parameter $R_i=\max(2,\mu_i t/\lambda)$. If the class contributes at least $\lambda/t$ to a convex set, this net hits it. By [the area estimate in the same theorem](1457_one_horizontal_selection_for_local_triangle_areas_and_two_heavy_groups.md#english), the cost in a used class is at most
$$
        C_\xi\left(R_i^{1+\xi}+
         R_i\log_2^3(2R_i)\sum_{p:c(p)=i}
                         \frac{\mu_p}{\mu_i}a_{ii}(p)\right).
$$
A doubling sequence has at most one term in each bin. Since $R_i\le2\mu_i t/\lambda$, the sum of the first costs is $O_\xi((RLt)^{1+\xi})$. The logarithms are $O_\xi(L)$ as $t\le R$. The remaining costs sum to $O_\xi(R L^4 t A_0)$.

It remains to hit hulls with mass less than $\lambda/t$ in every class. Both $U$ and $V$ must then meet more than $t$ classes. We prepare the following copies before the hull is chosen. For each $p$, each eligible $\Delta$, each ordered class pair $i,j$ and each occupied absolute determinant bin $b$ for this pair at $p$, use the vertical moves of both signs and lengths
$$
                     2^b/\Delta,\qquad 2^{b+1}/\Delta .
$$
Give each copy weight $\mu_p$, retaining multiplicities. The total weight $W$ is $O(LA_*)$. Given $p\in T$, take a class in $U$ and a class in $V$ and choose one site of each in the respective group. With $b$ their determinant bin at $p$ we have
$$
                 2^{b-2}/\Delta\le z<2^{b+1}/\Delta .
$$
If $z\le 2^b/\Delta$ the first length belongs to $[z,4z]$, and otherwise the second does. Thus for every ordered pair of represented classes one copy lies in the trapezoid. Different ordered pairs contribute separately, including when the moved sites coincide. Consequently the trapezoid carries weight at least $\lambda t^2$.

If $W<\lambda t^2$ there is no remaining hull. If $W/(\lambda t^2)\ge R^2$ the elementary quadratic bound suffices. Otherwise apply the bounded VC dimension net theorem for trapezoids at normalized threshold $\lambda t^2/W$. Its cost is $O(LW/(\lambda t^2))=O_\xi(RL^3 A_*/t^2)$. Together these costs prove (1). $\square$

**Corollary 2.** On a sequence requiring $R^{3/2-o(1)}$ net points as $R\to\infty$, every partition satisfies
$$
                       (1+A_0)^2(1+A_*)\ge R^{3/2-o(1)}.             \tag{2}
$$
The exponent loss can be taken uniformly over the partitions.

*Proof.* Otherwise on a subsequence the product is at most $R^{3/2-\gamma}$ for some fixed $0<\gamma<1$. Put $t=R^{1/2-\gamma/4}/(1+A_0)$. The product bound gives $1\le t\le R$, $t A_0\le R^{1/2-\gamma/4}$ and $A_*/t^2\le R^{1/2-\gamma/2}$. Apply (1) with $\xi=\gamma/16$. All terms have a fixed power saving, a contradiction. $\square$

## 2. Projective images

Suppose every site has a representative
$$
             (p,1)=Tz_p/d_p,\quad
             z_p\in[-H,H]^q\cap\mathbb Z^q,\quad d_p\ne0,
$$
for one real matrix $T$ and integers $q,H\ge1$. Here $d_p$ is the last coordinate of $Tz_p$. We impose no precision condition on $T$ and no common sign condition on the denominators. Write $U_0=\log_2(2qH)$.

**Theorem 3.** For every fixed $\xi>0$,
$$
            f(\mu,R)\ll_\xi R^{1+\xi}
                              +R L^{11/3} q^{8/3} U_0.              \tag{3}
$$
In particular for polynomial $H$ and $q\le R^{3/16-\delta}$ with fixed $\delta>0$ this gives a fixed power saving over $R^{3/2}$.

*Proof.* We may assume $0<\xi\le1$ and $q\le R$, using the quadratic bound otherwise. A planar affine change of axes can be absorbed into $T$. By the [logarithmic interval estimate for integer readings, Lemma 1](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english), the logarithms of $|d_p|$ lie in at most $q$ intervals of total length $O(qU_0)$. Split them further into intervals of length at most $U_0$ and assign each site to one containing interval. There are $O(q)$ classes.

Fix $p$. Writing $\hat p=(p,1)$, the absolute determinant at $p,u,v$ is
$$
                  \frac{|\det(\hat p,Tz_u,Tz_v)|}{|d_ud_v|}.
$$
The numerator is an integer linear reading of dimension $q^2$ on the products of entries of $z_u,z_v$, each of magnitude at most $H^2$. Its nonzero logarithms are covered by $O(q^2)$ intervals of total length $O(q^2 U_0)$. For fixed classes of $u,v$ the denominator logarithms are in one interval of length at most $2U_0$. Subtracting this interval from each numerator interval still costs $O(q^2 U_0)$ bins. Hence
$$
                    A_0=O(q^2U_0),\qquad A_*=O(q^4U_0).
$$

For $q^2\ge L$ take $t=(q^2/L)^{1/3}$ in (1), with loss exponent $\xi/4$. The last two terms are $O(RL^{11/3}q^{8/3}U_0)$. To bound the first, if $q\le R^{\xi/4}$ then $t\le R^{\xi/6}$, so $(RLt)^{1+\xi/4}\ll_\xi R^{1+\xi}$. Otherwise $R^{\xi/4}<q$ and
$$
                (RLt)^{1+\xi/4}
                   \le R q\, L^{5/4} q^{5/6}
                   \le R L^{11/3}q^{8/3}U_0.
$$
For $q^2<L$ simply count all pairs of classes at each site. The unrestricted area estimate costs $O_\xi(R^{1+\xi}+RL^3 q^4 U_0)$, which satisfies (3) in this range. $\square$

For small $q$ the [bound with $L^3q^3$](1457_one_horizontal_selection_for_local_triangle_areas_and_two_heavy_groups.md#english) is available as well. The improvement concerns a restricted family of inputs to [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21).
