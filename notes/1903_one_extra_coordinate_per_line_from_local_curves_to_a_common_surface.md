# 1903　给每条线附一个实数，逐束贴近曲线迫使整体贴近曲面

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [切片和符号](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#main) · [两条路径](1904_four_coordinates_from_two_three_step_paths_ending_at_the_same_line.md#main) · [有限核验](../experiments/handbook_20261223/paired_three_step_paths_and_algebraic_readouts.py) · [English proof](#english)

<a id="main"></a>

## 1　带误差的局部与整体

简单二部图的两侧为点 $q$ 与行 $j$，分别至多 $m^{3+o(1)}$ 个标号，最大度至多 $m^{1+o(1)}$。任取 $u$ 点 $v$ 行，内旗数至多
$$
                         m^{o(1)}((uv)^{2/3}+u+v).                   \tag{1}
$$
坐标 $(x_q,y_q),(s_j,b_j)$ 有界，在旗上 $|y_q-s_j x_q-b_j|\le m^{-\epsilon}$，$\epsilon>0$ 固定。对任意部分行每行指定一个有界实数 $v_j$，称 $z_j=(s_j,b_j,v_j)$ 为提升点。

**定理。** 给每点任意非零实二元多项式 $G_q$，次数至多 $m^{o(1)}$。若 $m^{4-o(1)}$ 面旗满足
$$
                 (s_j,v_j)\in N_{m^{-\epsilon}} Z(G_q),
$$
则有一个非零实三元多项式 $H$，次数至多 $m^{o(1)}$，使 $m^{3-o(1)}$ 个行标号满足
$$
                 z_j\in N_{m^{-\epsilon/2}}Z(H).                     \tag{2}
$$
可在只保留所计的旗和端点后作此选择。次数界对全部点统一，系数无界。点线对偶后也成立。

这里采用 [Guth 与 Katz 的多项式分割](https://arxiv.org/abs/1011.4105) 思路。关键是保留严格符号类，再用原图上的 (1)。允许不同标号的提升点重合，允许各旗落在不同分量附近。

<a id="partition"></a>

## 2　符号类与边界

设 $K=m^{o(1)}$ 大到控制顶点数、度数、(1) 中的因子和曲线次数，并使所计旗数至少为 $m^4/K$。增大 $K$ 使之趋于无穷。取 $r=K^A$，$A$ 为充分大常数。对参与的提升点加上身份计重。取非零多项式 $P_1,\ldots,P_h$，使
$$
           \sum_\ell\deg P_\ell=O(r),\qquad 2^h\asymp r^3,
       \qquad \max_C n_C\le C_0 K m^3/r^3,                         \tag{3}
$$
$n_C$ 为任一严格符号类中的标号数。

为说明重数也允许，取 $h=\lceil 3\log_2 r\rceil$。第 $\ell$ 次同时平分前面至多 $2^{\ell-1}$ 个严格符号类，用次数 $O(2^{\ell/3})$。将每个标号换成小球上的单位质量，在维数大于类数的多项式空间单位球面上，正负两边的质量差向量连续且为奇映射，因非零式的零集体积为零。由 Borsuk–Ulam 定理取差向量零点。球半径趋零，取多项式系数极限，严格落在任一侧的标号数至多为原类数目之半。逐层进行即得 (3)。

若至少一半所计旗的 $z_j$ 离 $Z(\prod_\ell P_\ell)$ 至多 $m^{-\epsilon/2}$，由最大度即得 (2)。对另一情形，留下离这层边界更远的旗。

## 3　同一束只走过一次方数量的类

固定 $q$。对每面余旗取 $(s,v)\in Z(G_q)$，到 $(s_j,v_j)$ 距离至多 $m^{-\epsilon}$。则
$$
                    (s,y_q-s x_q,v)
$$
与 $z_j$ 距离为 $O(m^{-\epsilon})$，故两者在同一严格符号类内。将各 $P_\ell$ 限制到这张仿射平面，用 [1902 式 (2)](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#signs)。每点至多遇 $K^{O(1)}r$ 个严格符号类。若有恒零限制，该点不能有余旗。

以 $u_C$ 记在类 $C$ 中有余旗的不同点数，则
$$
        \sum_C u_C\le K^{O(1)}m^3 r,\qquad
        \sum_C u_C^{2/3}\le K^{O(1)} m^2 r^{5/3}.
$$
第二式由至多 $O(r^3)$ 个类及凹性得到。逐类使用 (1)，余旗数至多
$$
 \begin{aligned}
      K\sum_C\big((u_C n_C)^{2/3}+u_C+n_C\big)
        &\le K^{O(1)}(m^4 r^{-1/3}+m^3 r)\\
        &< m^4/(2K).
 \end{aligned}
$$
最后先取 $A$ 充分大，再用 $r=m^{o(1)}$。矛盾。$\square$

因此，若提升点在**每个**次数为次幂的曲面邻域里均有幂次节省，给定点以后的 $(s_j,v_j)$ 也不能在逐点选择的曲线邻域中集中。这是下一篇从一条路径转到两条路径的步骤。

---

<a id="english"></a>

# One extra real coordinate per line, from local curves to a common surface

## 1. Local and global approximation

A simple bipartite graph on points $q$ and lines $j$ has at most $m^{3+o(1)}$ labels on each side and maximum degree at most $m^{1+o(1)}$. Any $u$ points and $v$ lines span at most
$$
                         m^{o(1)}((uv)^{2/3}+u+v)                    \tag{1}
$$
flags. The coordinates $(x_q,y_q),(s_j,b_j)$ are bounded and $|y_q-s_j x_q-b_j|\le m^{-\epsilon}$ on flags, for fixed $\epsilon>0$. On any part of the line side prescribe one bounded real number $v_j$ per label and write $z_j=(s_j,b_j,v_j)$.

**Theorem.** Give each point any nonzero real bivariate polynomial $G_q$ of degree at most $m^{o(1)}$. If $m^{4-o(1)}$ flags satisfy
$$
                 (s_j,v_j)\in N_{m^{-\epsilon}} Z(G_q),
$$
there exists a single nonzero real trivariate polynomial $H$ of degree at most $m^{o(1)}$ for which $m^{3-o(1)}$ line labels satisfy
$$
                 z_j\in N_{m^{-\epsilon/2}}Z(H).                     \tag{2}
$$
One can first restrict to the counted flags and their endpoints. The degree bound is uniform in $q$ and the coefficients are unrestricted. The dual assertion follows by interchanging the two sides.

We use the [polynomial partitioning method of Guth and Katz](https://arxiv.org/abs/1011.4105), retaining strict sign classes and applying (1) in the original graph. Labels may coincide in the lifted space and the nearby curve components can vary from flag to flag.

## 2. Sign classes and boundaries

Choose $K=m^{o(1)}$ tending to infinity to control the factors in the bounds on the sizes, the degrees of the vertices and (1), and also the curve degrees. Require at least $m^4/K$ counted flags. Take $r=K^A$ for a sufficiently large constant $A$. Partition the labeled lifts with their multiplicities by nonzero polynomials $P_1,\ldots,P_h$ with
$$
           \sum_\ell\deg P_\ell=O(r),\qquad 2^h\asymp r^3,
       \qquad \max_C n_C\le C_0 K m^3/r^3,                         \tag{3}
$$
where $n_C$ counts line labels in a strict sign class $C$.

For completeness take $h=\lceil 3\log_2 r\rceil$. At step $\ell$ simultaneously bisect the at most $2^{\ell-1}$ current strict classes with degree $O(2^{\ell/3})$. Replace each label by unit mass on a small ball. On the unit sphere of a polynomial space of dimension greater than the number of classes, the vector of signed mass differences is continuous and odd, since the zero set of a nonzero polynomial has volume zero. Apply Borsuk–Ulam. As the ball radius goes to zero take a coefficient limit. At most half the labels of each old class are strictly on either side. Iteration gives (3).

If at least half the counted flags have $z_j$ within $m^{-\epsilon/2}$ of $Z(\prod_\ell P_\ell)$, the degree bound on the vertices gives (2). Otherwise retain the flags farther from this boundary.

## 3. A pencil meets only linearly many classes

Fix $q$. For each retained flag choose $(s,v)\in Z(G_q)$ within $m^{-\epsilon}$ of $(s_j,v_j)$. The point
$$
                    (s,y_q-s x_q,v)
$$
lies within $O(m^{-\epsilon})$ of $z_j$ and therefore belongs to its strict sign class. Restrict the $P_\ell$ to this affine plane and apply [Note 1902, Section 4](1902_slicing_neighborhoods_of_low_degree_zero_sets.md#english). At most $K^{O(1)}r$ strict sign classes occur per point. If a restriction vanishes identically, the point has no retained flags.

Let $u_C$ count distinct points with a retained flag in $C$. There are at most $O(r^3)$ classes, so by concavity
$$
        \sum_C u_C\le K^{O(1)}m^3 r,\qquad
        \sum_C u_C^{2/3}\le K^{O(1)} m^2 r^{5/3}.
$$
Applying (1) in each class bounds the retained flag count by
$$
 \begin{aligned}
      K\sum_C\big((u_C n_C)^{2/3}+u_C+n_C\big)
        &\le K^{O(1)}(m^4 r^{-1/3}+m^3 r)\\
        &< m^4/(2K).
 \end{aligned}
$$
Choose $A$ large enough first and then use $r=m^{o(1)}$. This is a contradiction. $\square$

Thus power savings in all such surface neighborhoods for the lifts imply power savings in the curve test on $(s_j,v_j)$ with independent choices of curves at each point. This is the step used next to pass from one path to two.
