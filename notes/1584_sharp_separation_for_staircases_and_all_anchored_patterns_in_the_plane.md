# 1584　阶梯图样的精确分离指数与平面双锚图样的完全分类

2026-12-25 UTC · 手册第 2 问 · [一般分离指数](1583_a_rational_separation_exponent_and_the_cost_of_blocking_induced_patterns.md#main) · [装填定理](1579_a_packing_bound_for_induced_copies_from_all_near_incidence_configurations.md#main) · [English proof](#english)

<a id="main"></a>
## 1　所有阶梯的答案

固定一行和一列与对侧全部顶点关联，称它们为锚。另有 $h$ 行与 $h$ 列，规定其中 $i>j$ 时关联，$i\le j$ 时不关联。

**定理 1。** 在 $s$ 维斜率的取整超平面表里，该图样的[分离指数](1583_a_rational_separation_exponent_and_the_cost_of_blocking_induced_patterns.md#main)恰为
$$
                        \theta_s=\min(1,s/h).
$$
任意保留固定正比例的真关联后，最佳非边分离距离仍是 $\Theta(M^{\theta_s})$。若每条图样边都要使用真关联，非边都要避开真关联，阻断所有这种诱导副本需要新增 $\Theta(M^{2s+1+\theta_s})$ 条假关联。

**定理 2。** 平面上 $s=1$ 时，对任意有一对锚且存在非边的图样，去掉锚并考察各行的非邻居集。如果它们不按包含关系全序，则分离距离有界。否则令 $h$ 为不同的非空非邻居集数目，分离指数恰为 $1/h$。

## 2　两个证明工具

减去两锚后，剩余读数是秩至多 $s$ 的内积矩阵，误差只增大常数倍。上界依次把行向量加入对称凸包，每条对角非关联都要求一次体积增长。下界用 $s$ 个三角频率同时制造对角线下的消失和右上角的有界性，再给各列加上前列的线性组合，保证所有指定非关联同时分离。这个构造也适用于 $s$ 不整除 $h$ 的情形。

<a id="english"></a>
# Sharp separation for staircases and all anchored patterns in the plane

**Abstract.** For an anchored triangular incidence pattern with $h$ steps and slope dimension $s$, the separation exponent is $\min(1,s/h)$. Successive convex hulls give the upper bound. A real matrix of rank at most $s$ obtained from $s$ frequencies attains the bound even when $s$ does not divide $h$. For lines we classify all patterns with one universal vertex on each side.

## 1. Anchors

Use the notation of [Note 1583](1583_a_rational_separation_exponent_and_the_cost_of_blocking_induced_patterns.md#english). Suppose a graph $F$ has a row $0$ and a column $0$ incident to every vertex on the opposite side. Call these the anchors. Assume some nonedge exists. For all remaining pairs the identity
$$
 d_{ij}-d_{i0}-d_{0j}+d_{00}=-(A_i-A_0)\cdot(X_j-X_0)
$$
reduces the problem to bounded row and column vectors $u_i,v_j\in\mathbb R^s$. A list with edge errors at most $t$ and nonedge residuals at least $\tau$ in magnitude gives
$$
      |u_i\cdot v_j|\le 4t\quad(ij\in F),\qquad
      |u_i\cdot v_j|\ge\tau-3t\quad(ij\notin F).                    \tag{1}
$$
Conversely, a bounded dot product construction with edge errors $O(t)$ fits the unit box and tolerance $t$ by fixed rescaling, putting the anchors and all heights at zero.

Any uniformly bounded real matrix of fixed size and rank $r\le s$ admits such a bounded factorization. Choose $r$ rows maximizing the Euclidean volume of their parallelepiped. Every row is a linear combination of them with coefficients bounded by one by replacement. Use these coefficient vectors and the original entries of the chosen rows, padding by zeros.

## 2. The upper bound

Let $F_h$ have both anchors and remaining pairs $1\le i,j\le h$ with edges exactly for $i>j$.

**Theorem 1.** For every $s,h\ge1$,
$$
                           \theta_s(F_h)=\min(1,s/h).               \tag{2}
$$

To prove the upper bound suppose $\tau\ge6t$ in (1). Start with $K_{h+1}$ the Euclidean ball of radius $t$ in $\mathbb R^s$. In order $i=h,h-1,\ldots,1$ form
$$
                       K_i=\operatorname{conv}(K_{i+1}\cup\{\pm u_i\}).
$$
At step $i$ the previously inserted indices $j$ satisfy $j>i$. Hence $|x\cdot v_i|\le C t$ throughout the old body, while $|u_i\cdot v_i|\ge\tau/2$.

The volume gain at such a step is at least $c_s\tau/t$. Indeed in the direction of $v_i$ the old body lies in an interval of width at most $2Ct/\|v_i\|$. A section of maximum area has at least the volume divided by this width. Cone from this section to the more distant of $\pm u_i$. The height is at least $\tau/(2\|v_i\|)$, proving the claim, also in dimension one by the length bound. The final volume is bounded, so
$$
                         t^s (c_s\tau/t)^h\lesssim 1.
$$
This gives $\tau\lesssim t^{1-s/h}$ when $s<h$, with the case $\tau<6t$ immediate. When $s\ge h$ the trivial constant bound suffices.

## 3. A simultaneous construction

If $s\ge h$, use the upper triangular matrix of ones and zeros below the diagonal. Suppose henceforth $s<h$. Set $\rho=t^{1/h}$, and use
$$
   c_k=\prod_{\ell=1}^{s-1}\sin\left({\pi(k-\ell)\over h}\right),\qquad
   D_{ij}=\rho^{h-s+i-j}\,c_{i-j}.                                  \tag{3}
$$
The empty product is one. The product of sines expands in at most $s$ complex exponentials with frequencies $(s-1-2b)\pi/h$, $0\le b<s$. Each contributes rank at most one to $(c_{i-j})$. Multiplication by the prescribed powers of $\rho$ is row and column scaling. As the matrix is real its real rank is at most $s$.

We have $c_0\ne0$. Below the diagonal $c_k=0$ for $1\le k<s$, and the other entries there are $O(\rho^h)=O(t)$. If $h-s+i-j<0$, then $i-j$ lies between $1-h$ and $s-1-h$, so $c_{i-j}=0$ by the same sine factors. Thus every entry is bounded, and every diagonal magnitude equals $|c_0|\rho^{h-s}$.

It remains to enforce *all* the upper triangular nonedges. For column $j$ take a linear combination of columns $1,\dots,j$ of $D$ with independent coefficients uniform on $[-1,1]$. The entries below the diagonal remain $O_h(t)$ and the rank does not increase. For $i\le j$ the coefficient of column $i$ is multiplied in row $i$ by $D_{ii}$. Conditioning on the other coefficients, the probability that the new entry has magnitude below $|c_0|\rho^{h-s}/(2h^2)$ is at most $1/(2h^2)$. By summation there is a choice satisfying every lower bound. Factor and rescale as in Section 1. This proves (2) by the definition of the exponent. $\square$

## 4. All anchored plane patterns

**Theorem 2.** Let $s=1$ and let $F$ have both anchors. After deleting the anchors, take the sets of nonneighbors of the rows. If they are not linearly ordered by inclusion, $\theta_1(F)=0$. Otherwise let $h$ be the number of distinct nonempty sets among them. Then $\theta_1(F)=1/h$.

**Proof.** Incomparable sets give two diagonal nonedges with both other pairs edges. The product of the two diagonal scalar products equals the product of the two off-diagonal ones. Equation (1) forces $\tau=O(t)$. For nested sets, group equal nonempty sets and order them by decreasing inclusion. Group the columns by the last row group in which they occur. Every group $1,\dots,h$ is nonempty by strict inclusion. Empty rows or columns of this nonedge matrix are copies of the anchors. Thus the pattern is exactly $F_h$ with some repeated rows and columns. Repeating a vertex leaves the maximum in Note 1583 unchanged because coincident parameters are permitted, and restriction gives the reverse inequality. Apply (2). $\square$

For every positive exponent the induced copies, including those with repeated neighborhood types, can be required to have distinct vertices in the thinned integer graph. The separation and blocking estimates follow from [Note 1583, Theorem 2](1583_a_rational_separation_exponent_and_the_cost_of_blocking_induced_patterns.md#english).
