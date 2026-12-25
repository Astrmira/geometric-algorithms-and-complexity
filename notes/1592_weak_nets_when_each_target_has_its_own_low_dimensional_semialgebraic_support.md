# 1592　每个重凸包各自支撑在低维半代数集上

2026-12-25 UTC · 手册第 2 问 · [局部读数](1591_weak_nets_with_different_algebraic_readings_for_each_heavy_sublist.md#main) · [共同编码](1523_weak_nets_for_shared_semialgebraic_encodings_have_sharp_parameter_exponent.md#main) · [English proof](#english)

<a id="main"></a>
## 1　任意更换支撑集

固定 $d\ge2$ 和 $1\le e\le d$。允许每个重子表单独选取一个维数至多 $e$ 的半代数集，要求其描述中多项式个数和次数有共同上界。集合本身可以不光滑、不闭、不连通，可以在输入点处奇异。令 $b=\lceil(d+1)/2\rceil$。同一张弱网能刺中至少 $n/R$ 项的所有这类子表的凸包，大小至多
$$
 \begin{cases}
 O(R^b\log(2R)), &e<b,\\
 R^b\exp(O(\sqrt{\log(2R)})), &e=b,\\
 O(R^e\log^{O(1)}(2R)), &e>b .
 \end{cases}
$$
这里支撑指子表的点全落在那个集合内。任意正比例的子表落在其中也足够，按比例调整 $R$ 即可。常数与输入里出现多少个不同的集合无关。

关键是先给每个目标选一份见证。存在一个共同的线性投影到 $e$ 维，使得对每份见证和每个需要的点，过该点的纤维与见证的交都是有限集。消去原坐标后，读数属于一个有限集合，从定义它的布尔公式中可逐点选出一个有效的多项式。不能直接乘起所有多项式，某个因子专门化后可能恒为零。

## 2　五维中的后果

在五维空间，每份重子表各自使用一个三维集时得到 $R^{3+o(1)}$，各自使用二维集时得到 $O(R^3\log R)$。更具体地，给定 $0<\delta\le1$，可先用 $O_\delta(R^{3+\delta/2})$ 个点，使所有仍未被刺中的凸包的定义子表在任一有界格式的三维集上都少于 $(n/R)R^{-\delta/7}$ 项。这个结论同时对任意固定的格式上限成立，常数依赖该上限。它没有把一般五维上界降到三次。

<a id="english"></a>
# Weak nets when each target has its own low-dimensional semialgebraic support

**Abstract.** Among all heavy sublists of a finite list in Euclidean space, consider those lying on sets of bounded semialgebraic complexity and dimension at most $e$. A different set may be chosen for each sublist. We prove a simultaneous weak-net bound with exponent at most the larger of $e$ and half the homogeneous ambient dimension rounded up. The proof permits singular points, isolated components, and fibers with varying cardinality.

## 1. Statement

Fix $d\ge2$, $1\le e\le d$, and a complexity bound $D$. We use Boolean combinations of at most $D$ polynomial sign tests of degrees at most $D$ with arbitrary real coefficients. Call a sublist of $p_1,\ldots,p_n\in\mathbb R^d$ supported if all its points belong to some such set $V$ of semialgebraic dimension at most $e$. No relation between the supporting sets of different sublists is required.

**Theorem 1.** Put $b=\lceil(d+1)/2\rceil$. For $R\ge2$, there is a single point set meeting the convex hulls of all supported sublists of size at least $n/R$, of cardinality at most
$$
 \begin{cases}
 O(R^b\log(2R)), &e<b,\\
 R^b\exp(O(\sqrt{\log(2R)})), &e=b,\\
 O(R^e\log^{O(1)}(2R)), &e>b .
 \end{cases}                                                       \tag{1}
$$
The constants depend only on $d,e,D$. The same conclusion holds for finite probability measures with support weights in place of multiplicities.

The fixed ambient list need not have a common low-dimensional parametrization. In particular the theorem does not sum weak-net costs over all possible supporting sets.

## 2. A simultaneous projection

For every supported target choose just one witness $V$. This is a finite choice. Fix one such witness and one required point $p$ in it. Write $L$ for a real $e$ by $d$ matrix. The set
$$
         X=\{(L,y): y\in V,\quad y\ne p,\quad L(y-p)=0\}
$$
has dimension at most $ed$. Indeed over each patch where a specified coordinate of $y-p$ is nonzero, the corresponding column of $L$ is determined by the others. The dimension is at most $e+e(d-1)$. By the semialgebraic fiber dimension bound, the set of matrices with a positive-dimensional fiber in $X$ has dimension at most $ed-1$. Use, for example, [Coste, Real Algebraic Sets, Corollary 1.18](https://indico.ictp.it/event/a04204/session/10/contribution/7/material/0/0.pdf#page=12), taking the union over positive fiber dimensions. Zero-dimensional semialgebraic sets are finite.

Avoiding finitely many exceptional sets gives a single full-rank $L$ such that
$$
                       V\cap L^{-1}(Lp)
$$
is finite for every required pair. We have not demanded this for unused fibers. Dimension alone would not allow us to prescribe $L$ before the witnesses are chosen. Fix all codes $u_x=Lp_x$.

## 3. From finite fibers to algebraic readings

Let $F$ be any affine function on physical space. On each target use the semialgebraic set
$$
       Z=\{(u,Y):\ \exists y\in V,\quad Ly=u,\quad F(y)=Y\}.
$$
By quantifier elimination for real closed fields, $Z$ is given by a Boolean combination of a bounded number of polynomial sign tests $P_a(u,Y)$ of bounded degrees. Both bounds depend only on $d,e,D$. Indeed there are finitely many initial Boolean formulas, and the coefficients of $L,V,F$ can be treated as free parameters in elimination. See [Coste, Section 1.1](https://indico.ictp.it/event/a04204/session/10/contribution/7/material/0/0.pdf).

At $u_x$ the fiber of $Z$ is finite and contains $F(p_x)$. Consequently at least one $P_a(u_x,Y)$ is a nonzero polynomial vanishing at $F(p_x)$. Otherwise the signs of all tests would be constant near this value, including the identically zero tests, and a whole interval would belong to the fiber. The index $a$ may vary with $x$.

We record why the local reading theorem of [Note 1591](1591_weak_nets_with_different_algebraic_readings_for_each_heavy_sublist.md#english) applies to this finite choice. Allow a bounded list of candidate equations for each target and affine function, with only one required to work at each label where the reading is nonzero. In Sections 2 and 3 of that proof take the union of the exceptional parts for every coefficient of every listed equation. This multiplies their count by a fixed factor. At a surviving label choose a working equation and include its index in the finite choices of the two balancing terms and their rays. The number of choices for any fixed target remains bounded independently of the partition size. In Section 4 the group selection now fixes these indices along with the previous choices, and the group count and recursive constants can be adjusted by fixed factors. Section 5 is unchanged. This argument avoids multiplying equations that may specialize identically to zero.

Thus the local reading property holds with comparison factor one and bounded lists. Applying that theorem proves (1), including its weighted version. $\square$

## 4. Consequences and quantifiers

A convex set containing mass at least $1/R$ on any one allowed support is hit. A different support can be used for every convex set. The hull itself need not be contained in the support. This distinguishes the statement from finding a net within a common variety.

For example, in dimension five take $e=3$ and $0<\delta\le1$. Apply (1) at parameter $R^{1+\delta/7}$. The cost is
$$
         R^{3+3\delta/7}\exp(O_\delta(\sqrt{\log(2R)}))
                                 = O_\delta(R^{3+\delta/2}).
$$
Every unhit hull of a sublist of size at least $n/R$ now has fewer than $n/R^{1+\delta/7}$ defining labels on any one such three-dimensional support. This holds for each fixed complexity bound. In particular, an obstruction to an exponent arbitrarily close to three would have to persist after this exclusion. For supports of dimension at most two the bound at the original threshold is $O(R^3\log(2R))$. Neither example requires a bound on the number of supports.

More generally, if $e\le d-3$ and $d\ge7$, then $b\le d-3$. The exponent in (1) is at most $d-3$, up to a subpower factor. This improves the general $d-2$ upper exponent for that restricted problem. It places no global restriction on how the witnesses meet one another.
