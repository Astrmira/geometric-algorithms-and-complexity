# 1535　任意维实空间的重直线可分给互不重复的平面点块，另付少量单线费用

2026-12-25 UTC · 手册第 2 问 · [带权求值秩](1534_weighted_rank_with_unequal_incidence_degrees_and_row_costs.md#main) · [Elekes–Kaplan–Sharir 的平坦点方法](https://arxiv.org/pdf/0905.1583#page=4) · [English proof](#english)

<a id="main"></a>
## 1　每条线只需两个块

给任意维实仿射空间的有限点集赋正质量，总和至多一，每点质量至多 $w$。取 $0<w\le\delta/64$，$0\le\alpha\le1$。对每条至少有 $\delta$ 质量的直线同时作如下安排。

* 留出若干互不相交的点块，每块的点落在某个至多二维的仿射空间中。不同块的几何平面允许相交。
* 每条线 $\ell$ 最多使用其中一个块，另有一份专属于它自己的在线点列 $E_\ell$。除不足 $\delta$ 的质量外，全线上的点都在这两份点列中。若用到平面块，可取其所在平面包含整条线。
* 单线点列可以互相重叠，但满足
$$
             \sum_\ell(\mu(E_\ell)/\delta)^{1+\alpha}
               \ \le\ C\left(\delta^{-1-\alpha}+w^2/\delta^4\right).
$$

若 $n$ 个互异点等权，每条线上至少要取 $k$ 个点，取 $\delta=k/(4n)$、$\alpha=0$，则单线点列长度之和为 $O(n+n^2/k^3)$，平面块总长至多 $n$。每条线漏掉不足 $k/4$ 个点。对于有重数的点表，可直接以合并后的质量计算。

## 2　分块的依据

反复处理当前关联。质量少的线退出。某点所见各线按剩余质量计的加权度数小，就删这个点，按所见各线登记到各自的单线点列中。其余情况下，[带权秩引理](1534_weighted_rank_with_unequal_incidence_degrees_and_row_costs.md#main) 给出一个次数远低于每条线有效点数的消失多项式。取最低次以保证有光滑点。每个光滑点经过至少三条当前直线，因而曲面在该点的第二基本形式为零。多项式的次数界迫使沿每条碰到光滑点的直线，所有光滑点的切平面都相同。可一次性把光滑点分给这些平面，整批退掉相关直线。奇异点比较少的断言只沿这些直线使用，不对整个点集作假设。

<a id="english"></a>
# Splitting weighted rich lines into disjoint plane blocks and individual lines

**Abstract.** A finite weighted set in real affine space admits a simultaneous decomposition for all its rich lines. Each line is covered up to a small additive mass by a private sublist and at most one of a collection of pairwise disjoint planar sublists. The private sublists have a power-sum bound. The proof combines weighted interpolation with the polynomial method for flat points.

## 1. Statement

Let $P$ be a finite set of distinct points in a real affine space of arbitrary finite dimension, with positive masses of total at most one and each mass at most $w$. Suppose $0<w\le\delta/64$, $0<\delta\le1$, and $0\le\alpha\le1$. Let $\mathcal L$ be any family of distinct affine lines of mass at least $\delta$ in $P$. This is automatically finite since each line contains at least two points.

**Theorem 1.** There exist pairwise disjoint subsets $B_j$ of $P$ of affine dimension at most two, and sets $E_\ell\subseteq P\cap\ell$ for $\ell\in\mathcal L$, with the following properties.

* Each line may be assigned to at most one $B_j$, in a plane containing the line. For an unassigned line use the empty set. Writing $B(\ell)$ for this choice,
$$
             \mu((P\cap\ell)\setminus(B(\ell)\cup E_\ell))<\delta .
                                                                        \tag{1}
$$
* With an absolute constant, uniformly in the ambient dimension,
$$
           \sum_{\ell\in\mathcal L}
                      (\mu(E_\ell)/\delta)^{1+\alpha}
                      \le C(\delta^{-1-\alpha}+w^2/\delta^4).          \tag{2}
$$

The sets $E_\ell$ may overlap. The disjointness of the $B_j$ concerns their points, even when their planes meet. For geometric background on flat points see [Elekes, Kaplan and Sharir](https://arxiv.org/pdf/0905.1583#page=4). We use the tangent argument locally and will remove all currently regular points in one step.

## 2. A three-dimensional configuration

Dimensions at most two are immediate. Otherwise project linearly to three dimensions, preserving affine independence of all independent subsets of at most four input points. There are only finitely many rank conditions and each can be met generically. Incidences with lines through input pairs and distinctness of the lines are preserved. Any resulting planar block lifts to points spanning dimension at most two. When a line is assigned below the corresponding block contains at least two of its points, so its lift contains the line in its affine span.

Work now in three dimensions. Put
$$
       T=\lfloor\delta/(16w)\rfloor,\qquad
       D=4\delta^{-\alpha}+{40\over\delta T^2}.
$$
Here $T\ge4$. Maintain the remaining points and lines. A remaining line has current mass $m_\ell$ on the remaining points. Whenever a line has mass less than $\delta$, remove the line without a block assignment. For lines still present put
$$
          \lambda_\ell=(m_\ell/\delta)^\alpha,\qquad
          d_v=\sum_{\ell\ni v}\lambda_\ell .
$$
Whenever $d_v<D$, add $v$ to $E_\ell$ on each remaining line through $v$ and remove the point. Recompute masses and costs on the remaining system. We describe the step when neither removal applies and points remain.

## 3. Removing regular points together

Now each point has at least three incident lines, since every cost is at most $\delta^{-\alpha}$. The evaluation rank of polynomials of degree at most $T$ on the remaining points is at most
$$
          {4(T+1)\over\delta D}<\binom{T+3}{3}
$$
by [the weighted rank lemma](1534_weighted_rank_with_unequal_incidence_degrees_and_row_costs.md#english), since $(T+1)w\le\delta/2$. Choose a nonzero polynomial $F$ of least degree vanishing on the remaining points. Some gradient is nonzero there, as otherwise any nonzero partial derivative would contradict minimality. Every remaining line lies on $F=0$, since it contains at least $\delta/w\ge16T$ distinct remaining points.

Call a remaining point regular if $\nabla F$ is nonzero there. The directions of all incident remaining lines at a regular point lie in its tangent plane. On this two-dimensional direction space the quadratic form given by the Hessian vanishes on at least three distinct directions. It therefore vanishes identically, and by polarization so does the corresponding bilinear form.

Fix a line with at least one regular point and write $g(t)=\nabla F(p+tv)$ on it. Some component of $g$ is a nonzero polynomial of degree at most $T-1$, so at most $T-1$ points of the line have zero gradient. At every regular remaining point of the line the vector $g'(t)$ is perpendicular to the tangent plane, by the bilinear vanishing with direction $v$. Hence for every two indices $i,j$,
$$
                        g_i g'_j-g_j g'_i=0
$$
at more than $2T$ distinct positions. These polynomials have degree at most $2T$ and vanish identically. Dividing by a nonzero component in the rational function field shows that every component ratio to it is constant. Thus at all regular positions the tangent plane is the same, since it also contains the line.

Group all current regular points by their tangent planes, making one new $B_j$ per plane. Assign every line meeting a regular remaining point to the unique new block for its plane, and remove all these lines and all the regular points. Each such line has at least two points in its assigned block. All remaining lines are disjoint from the removed points in the current configuration. Continue with the other removals in Section 2. At least one point or line is removed at each step.

## 4. Accounting

A point removed at low degree is recorded on every one of its current lines. A point removed at a regular step causes all its current lines to be assigned then. Thus for a line removed at small mass only its final mass below $\delta$ can be missed. For a line assigned to a block only the at most $T-1$ remaining singular points can be missed. Their mass is less than $\delta$ as well. This proves (1). Each regular point was used only once.

For a line $\ell$ list the masses $a_j$ of the points added to $E_\ell$ in order. Its current mass when adding $a_j$ is at least $\sum_{t\ge j}a_t$. The integral comparison
$$
       \sum_j a_j\left(\sum_{t\ge j}a_t\right)^\alpha
            \ge \int_0^{\sum_j a_j} x^\alpha\,dx
            ={(\sum_j a_j)^{1+\alpha}\over 1+\alpha}
$$
gives a lower bound on the total charge $\sum_j a_j\lambda_\ell$ after division by $\delta^\alpha$. Summed over all lines, the charges are at most $D$ by the low-degree removal rule and total mass. Thus the left side of (2) is at most $(1+\alpha)D/\delta$. Since $T\ge\delta/(32w)$, this gives (2). $\square$
