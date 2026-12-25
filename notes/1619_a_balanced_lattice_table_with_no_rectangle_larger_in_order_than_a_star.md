# 1619　平衡格点与超平面关联，最大全关联矩形只有一颗星的量级

2026-12-25 UTC · 手册第 2 问 · [矩形与凸包](1594_exposed_rows_after_projection_and_the_cost_of_removing_heavy_labels.md#main) · [三维支撑计数](1615_removing_the_logarithm_for_three_flats_by_dual_planes_and_line_incidences.md#main) · [English proof](#english)

<a id="main"></a>
## 1　实数域中的构造

给关联表的两边各自放总质量一，记真关联密度为 $\rho$，最大全关联矩形的两边质量之积为 $B$。固定 $d\ge2$。在 $\mathbb R^d$ 中构造点与超平面，取两边各自的均匀测度。可以同时达到
$$
 \begin{aligned}
       n &\asymp m\asymp R^{(d+1)/2},\\
       \rho&\asymp R^{-1},\qquad B\asymp R^{-(d+3)/2}.
 \end{aligned}
$$
这里 $n,m$ 为两侧规模。每一行的点数同阶，最大矩形的面积与单行点数同阶。在四维即各有约 $R^{5/2}$ 个点与三维超平面，单行约 $R^{3/2}$ 个点。维数 $j$ 的交集最多有常数倍 $R^{j/2}$ 个点，同时最多沿常数倍 $R^{(d-1-j)/2}$ 个方向延拓。两数的乘积正好与 $j$ 无关。

关键是选整数法向量时排除有过短整数正交向量的方向。同一个排除条件同时限制一行里标号的堆积和含一组标号的行数。后一个限制使用正交互补格具有相同的余体积。

<a id="english"></a>
# A balanced lattice table with no rectangle larger in order than a star

**Abstract.** In every fixed real dimension $d\ge2$ we construct comparable numbers $n$ of points and hyperplanes with incidence density of order $n^{-2/(d+1)}$ for which no complete subgraph has more than $O_d(n^{(d-1)/(d+1)})$ incidences. Stars already have this order. One short-vector exclusion controls all intermediate-dimensional intersections. We give estimates that also apply to rectangular tables and to arbitrary deletions on the point side.

## 1. Parameters and the rectangle question

For a table of points and hyperplanes let $I$ denote the number of incidences and $B_0$ the largest product of the two cardinalities of an all-incidence rectangle. With $n$ points and $m$ hyperplanes put $\rho=I/(nm)$ and $B=B_0/(nm)$. This is the complete bipartite subgraph problem studied by [Apfelbaum and Sharir](https://doi.org/10.1137/050641375) and [Do](https://arxiv.org/abs/1810.01551). The distinction between the real and arbitrary field settings matters here. See also [Milojević, Sudakov and Tomon, Section 1.1](https://arxiv.org/pdf/2401.06670#page=4).

Use the integer cube $X=[M]^d$ with $[M]=\{1,\ldots,M\}$, and a second integer $L$. Put $h=L^{1/(d-1)}$. All constants below may depend on $d$. Assume $L$ large and $M\ge h$. We will select integer normals from $[L]^d$ and take integer offsets.

**Theorem 1.** Given $0<\gamma\le1$ and any $Y\subseteq X$ of size at least $\gamma M^d$, there are $\asymp_{d,\gamma}ML^{d+1}$ distinct hyperplanes, each containing $\asymp_{d,\gamma}M^{d-1}/L$ points of $Y$. On these hyperplanes every nonempty incidence rectangle whose points span a $j$-flat satisfies
$$
       \#\mathrm{points}\ll_d (M/h)^j,\qquad
       \#\mathrm{hyperplanes}\ll_d L^{d-j}/h^j
                       \qquad (0\le j\le d-1).                      \tag{1}
$$
In particular
$$
                 B_0\ll_d L^d\max\{1,(M/(Lh^2))^{d-1}\}.             \tag{2}
$$
For $M=\lceil Lh^2\rceil$ and $R=ML$, this gives
$$
 \begin{aligned}
        n=|Y|&\asymp m\asymp R^{(d+1)/2},\\
          \rho&\asymp R^{-1},\qquad B\asymp R^{-(d+3)/2}.
 \end{aligned}                                                      \tag{3}
$$
Here and in (3) constants may depend on $\gamma$. Both factors on the right in (1) are then respectively of order $R^{j/2}$ and $R^{(d-1-j)/2}$. The parameter sequence has bounded successive ratios.

## 2. A supply of good directions

We need $\gg_d L^d$ primitive $a\in[L]^d$ such that
$$
      a\cdot z=0,\quad 0\ne z\in\mathbb Z^d
                          \quad\Longrightarrow\quad \|z\|\ge c_d h.  \tag{4}
$$
At least $(1-\sum_{j=2}^\infty j^{-d})L^d$ choices are primitive, by the union bound. This constant is positive even for $d=2$. Exclude primitive $z$ of sup norm $r<c_d h$. Fix one coordinate of magnitude $r$. Given the other $d-1$ entries of $a$ the corresponding entry is determined. The other entries must satisfy one congruence modulo $r$ with exactly $r^{d-2}$ solutions modulo $r$, since the coefficients together with $r$ have gcd one. Splitting into residue classes gives $O_d(L^{d-1}/r)$ choices because $r\le L$. There are $O_d(r^{d-1})$ possible $z$ at that norm. Summing the exclusions costs at most
$$
              C_d L^{d-1}(c_d h)^{d-1}=C_d c_d^{d-1}L^d.
$$
Choose $c_d$ sufficiently small. Every excluded nonprimitive vector would have a shorter primitive divisor. This proves the assertion. Distinct retained normals are nonproportional by positivity and primitivity.

Any two points of $X$ in the same slice $a\cdot x=b$ are at distance at least $c_d h$. Disjoint balls within a $j$-dimensional affine subspace of the slice therefore bound its number of points by $C_d(M/h)^j$. In particular the whole slice contains at most $C_d M^{d-1}/L$ points.

There are at most $dML$ offsets for each $a$. Slices with fewer than $\gamma M^{d-1}/(2dL)$ points of $Y$ contain in total at most $\gamma M^d/2$ of those points. The other slices number $\gg_{d,\gamma} ML$ by the upper bound. Keep all the latter. This proves the size and richness assertions and the first bound of (1). The directions were chosen independently of $Y$.

## 3. Counting the possible normals

Let the points of a nonempty rectangle span a $j$-flat with direction space $W$. Its directions are rational since they are spanned by integer differences. Write $\Lambda=W\cap\mathbb Z^d$ and $\Lambda'=W^\perp\cap\mathbb Z^d$. The covolumes in the respective Euclidean subspaces satisfy
$$
                     \det\Lambda'=\det\Lambda\gg_d h^j.             \tag{5}
$$
Indeed $W$ lies in the kernel of a retained normal. By (4), a ball in $W$ of radius $c_d h/2$ has disjoint interiors under distinct translations by $\Lambda$, proving the lower bound. The convention in dimension zero is determinant one.

For the equality, an integer basis of $\Lambda$ extends to a unimodular basis of $\mathbb Z^d$, since the quotient is torsion-free. This also follows by integer row and column reduction. The last $d-j$ vectors of the dual basis form an integer basis of $\Lambda'$: a vector of the latter lattice has zero scalar product with the first $j$ original basis vectors and integral products with all the others. In orthonormal coordinates adapted to $W$, the original basis matrix is block upper triangular with diagonal blocks $A,D$ and $|\det A\det D|=1$. The last dual vectors have lower block $D^{-\mathsf T}$ and zero upper block. Their volume is $1/|\det D|=|\det A|$, as claimed.

For a rank $r$ lattice $\Gamma\subseteq\mathbb Z^d$ the number of its vectors in the box of sup norm at most $L$ is
$$
                        O_d(L^r/\det\Gamma+L^{r-1})                  \tag{6}
$$
for $r\ge1$. If the vectors in this box span smaller rank, use unit separation there. Otherwise choose $r$ independent vectors in the box. Their parallelepiped has diameter $O_d(L)$. They generate a sublattice of index equal to the volume of that parallelepiped divided by $\det\Gamma$. In each coset, translates of the parallelepiped from the box have disjoint interiors and lie in a ball of radius $O_d(L)$ in the span. Multiply the volume bound by the index to obtain (6).

Apply (6) to $\Lambda'$ with $r=d-j$. Since $h^j\le L$, (5) bounds the number of possible normals by $O_d(L^{d-j}/h^j)$. For each normal one point of the rectangle determines its offset. This proves (1), and multiplication gives (2). At $M=\lceil Lh^2\rceil$, a single retained row has order $L^d$ points, giving also the reverse inequality in (2) up to constants. Substitution proves (3). $\square$
