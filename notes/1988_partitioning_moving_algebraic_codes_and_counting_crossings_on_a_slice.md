# 1988　同时分割所有参数下的编码，再在一个切片中计穿越数

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [Guth 的簇分割](https://arxiv.org/pdf/1410.8871#page=2) · [固定编码](1591_weak_nets_with_different_algebraic_readings_for_each_heavy_sublist.md#english) · [小片与估值](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main) · [有限核验](../experiments/handbook_20261223/moving_codes_and_two_differentials.py) · [English proof](#english)

<a id="main"></a>

## 1　每个标号有自己的代数方程

固定 $r\ge1,c\ge0$。参数 $\theta\in\mathbb R^c$，编码 $u\in\mathbb R^r$。给 $n$ 个标号。每个标号 $x$ 的各个编码坐标 $u_j$ 由一份表中的一元方程给出
$$
                 P_{x,j,l}(\theta,u_j)=0,\qquad 1\le j\le r .
$$
各式是总次数有界的实多项式，表长有界，系数逐标号自定。只允许在所取 $\theta$ 处专门化后不是零多项式的方程。根可以逐项另选，允许重根。一份指定记录给一个共同的 $\theta$，以及若干个标号各自的一份合格编码。考虑任意有限多份记录。

**分割引理。** 给整数 $v\ge2$ 和任意 $\epsilon>0$。可将每份记录的参数、编码分别改动小于 $\epsilon$，每个标号的改后编码仍由同型的有界表给出，表统一适用于全部记录，且所用根均为单根。有 $O(v^{c+r})$ 份预选标号子表，每份至多 $C n/v^r$ 项。除去合计 $O_{v}(1)$ 个公共例外标号后，有如下性质。

1. 这些子表各对应 $(\theta,u)$ 空间的一个开室。所有改后记录项在室内，标号属于对应子表。
2. 在任一所用参数切片中，将每个室分成该切片中的连通分支。对任一次数至多固定 $D$ 的 $u$ 多项式，三值符号不恒定的分支总数至多 $C_D v^{r-1}$。每个分支仍用它原来的整室子表。
3. 切片分支的数目及它们随参数而变的半代数描述复杂度可由 $v$ 和固定常数控制。重复出现的同一标号只在每份整室子表内计一次。

大 $O$ 中未标 $v$ 的常数只依赖初始的维数、表长、次数。这里的开室是整个环境空间中的连通分支。切片之后同室可以有很多分支。

<a id="sets"></a>

## 2　只需对简单根图作分割

把各阶一元导数加入表，次数零的式子不用。若一份原记录的某个根重数为 $h$，用第 $h-1$ 阶导数就成为单根。对每个标号取所有坐标同时为单根的图的并 $\Gamma_x$。每一套方程对应的部分是光滑实解析流形，局部投影到参数空间为微分同胚。它可有多个连通分支，分支数有界。没有记录使用的空图可忽略。

先说明任一总次数和至多 $v$ 的非零多项式列，在 $\Gamma_x$ 上实现的全严格符号向量数至多 $C v^c$。对一套方程简记为 $P_j$，另引入一个变量 $z$，加上
$$
                       z\prod_j \partial_{u_j}P_j=1 .
$$
在此代数集上，$r+1$ 个方程关于 $u,z$ 的导数子式可逆，有实点时维数为 $c$。把待测式子的乘积拉回到这个大一维的空间。按 [Guth 文中定理 0.2](https://arxiv.org/pdf/1410.8871#page=1)，该代数集遇到乘积补集的环境连通室至多 $C v^c$ 个。每个室只给一种严格符号。对固定多套方程相加即可。新变量只用于这一次穿越数计算。

<a id="partition"></a>

## 3　在 $c+r$ 维空间中平衡

写 $b=c+r$。给出 [Guth 定理 1.2](https://arxiv.org/pdf/1410.8871#page=3) 在本处的用法，以免在分割时也多付一个变量。取若干非零多项式 $Q_1,\ldots,Q_s$，第 $j$ 个在维数 $2^{j-1}+1$ 的一个实多项式空间的系数单位球面上变动，次数取可容纳该空间的最小值。于是总次数为 $O_b(2^{s/b})$。可让 $2^s\asymp_b v^b$ 且总次数至多 $v$，小 $v$ 调常数即可。

对每个符号向量 $\sigma\in\{-1,1\}^s$ 及标号图，给出连续量
$$
 m_{x,\sigma}(Q)=
   \sup_{w\in\Gamma_x}\max\left(0,\min_j
                    \frac{\sigma_j Q_j(w)}{(1+\|w\|^2)^v}\right).
$$
空图取零。归一以后，参与上确界的函数对系数有一致 Lipschitz 界，故连续。此量严格为正当且仅当图遇到相应严格符号类。以整数 $T$ 作截断，令
$$
             H_\sigma(Q)=\sum_x\min(1,Tm_{x,\sigma}(Q)).
$$
改变第 $j$ 个球面的符号就交换对应的符号下标。对每个非空 $A\subseteq[s]$，函数 $\sum_\sigma H_\sigma\prod_{j\in A}\sigma_j$ 恰在所要求的各球面变号。由上述定理可使全部这些函数同时为零，故所有 $H_\sigma$ 相等。由第 2 节，总和至多 $Cnv^c$，每一项至多 $C'n/v^r$。

令 $T\to\infty$，由紧性取极限系数。极限下的每个严格相遇在趋近时最终贡献一。故极限处每一严格符号类遇到的标号图仍至多 $C'n/v^r$ 个。乘积分割的每个环境连通室在一个符号类内，取所有遇到它的标号。环境连通室总数 $O(v^b)$，亦见该文定理 0.2。选择球面保证各个多项式都非零。

<a id="wall"></a>

## 4　避开整图落在墙上的情形

在第 3 节开始前，每张图先在编码坐标上作自己的一次任意小平移。可以使任一次数至多 $v$ 的非零多项式在少于
$$
                              M=\binom{b+v}{b}
$$
个不同标号上包含至少一个完整的解析连通分支。事实上对每套方程每个分支取一个见证点，允许先在该分支内微移其参数。对任意来自 $M$ 个不同标号的分支选择，要让这些点在次数 $v$ 的单项式下线性无关。局部参数给出 $c$ 个自由度，标号平移给出 $r$ 个自由度，所选点因标号互异可分别在开集内变化。相应行列式在开集上不恒零。有限多选择同时满足，只需避免有限个闭的无内点集合。这里各见证点的参数彼此可以不同。$c=0$ 时只需平移。

对平移后的图使用第 3 节，除去被最终乘积包含一整分支的标号。每份记录在其共同参数的邻域内都能沿先前指定的单根继续。对每个未除去的标号，乘积在此分支上不恒零，因实解析性，允许的邻域中可避开其零集。有限个标号同时避开，参数只移动一次。把平移和续根的移动分别控制在 $\epsilon/2$ 内，改后方程就是平移后的导数式。这里只改变辅助编码，物理标号不移动。

在固定参数切片内，分割乘积成为次数至多 $v$ 的多项式。若恒零，切片中没有开室的点。否则切片开室的各分支就是切片上乘积补集的连通分支。若某个非零测试在一个分支上符号不恒，则它在那里有零点。其零集维数至多 $r-1$，由第 2 节所用分量界得到 $O_D(v^{r-1})$。恒零测试无需计。最后，对固定的 $v$ 作带参数柱状分解，切片连通分支可用有限个标号统一描述。具体地，先在参数之上作相容的格分解，再按同一切片中开集内各格的闭包接触关系分组，接触可由实量词表示。凡一格在开集内的闭包遇另一格，它们的并连通。按这一关系生成的类在开集内相对闭，有限个类因而也相对开，正是所需分支。$\square$

---

<a id="english"></a>

## Partitioning all positions of a code and counting crossings on one slice

Fix $r\ge1,c\ge0$. Each label $x$ has bounded lists of real bounded-degree equations $P_{x,j,l}(\theta,u_j)=0$ for the $r$ code coordinates $u_j$, with $\theta\in\mathbb R^c$. Use only equations specializing to nonzero univariate polynomials at the chosen parameter. Different roots may be selected independently, including multiple roots. Each of finitely many records specifies a common parameter and one admissible code for each of some labels.

**Lemma.** For any integer $v\ge2$ and any $\epsilon>0$ one can change the parameter of each record and its codes by less than $\epsilon$, still using bounded lists of the same type uniformly for all records and only simple roots, and preselect $O(v^{c+r})$ sublists of size at most $Cn/v^r$. Except for $O_v(1)$ common exceptional labels, each changed entry lies in an open ambient cell with its label in the corresponding sublist. On each parameter slice split the cells into connected components there. A polynomial of fixed degree at most $D$ in the code variables has nonconstant three-way sign in at most $C_D v^{r-1}$ such components, retaining the original ambient sublist for each component. Slice components have semialgebraic descriptions of complexity bounded in terms of $v$ and the fixed data. Constants without a subscript $v$ are independent of $v$.

**Simple-root sets.** Add all univariate derivatives to the lists, omitting constant polynomials. An original root of multiplicity $h$ becomes simple for derivative $h-1$. Let $\Gamma_x$ be the union of the graphs of simultaneous simple roots. Each choice of equations gives a smooth real analytic manifold locally projecting diffeomorphically to the parameter variables, with boundedly many connected components. Any list of nonzero polynomials of total degree sum at most $v$ realizes at most $C v^c$ strict sign vectors on $\Gamma_x$. Indeed, for a fixed choice $P_j$ add one variable $z$ and the equation $z\prod_j\partial_{u_j} P_j=1$. The minor in $u,z$ is invertible and the algebraic set has dimension $c$ when nonempty. Pull the product of the tests back to this enlarged space. [Theorem 0.2 in Guth](https://arxiv.org/pdf/1410.8871#page=1) bounds the number of ambient complementary components met by the set, hence the number of sign vectors. Sum over the bounded list of choices.

**Balancing in $b=c+r$ dimensions.** We spell out the use of [Guth's Theorem 1.2](https://arxiv.org/pdf/1410.8871#page=3) so that the extra variable used in counting does not enter the partition dimension. Let $Q_j$ vary over the coefficient unit sphere in a polynomial space of dimension $2^{j-1}+1$ with minimal sufficient degree. For $j=1,\ldots,s$ the degree sum is $O_b(2^{s/b})$. Take $2^s\asymp_b v^b$ with degree sum at most $v$, adjusting constants for small $v$. For each sign pattern $\sigma$ form
$$
       m_{x,\sigma}(Q)=
       \sup_{w\in\Gamma_x}\max\left(0,\min_j
                      \frac{\sigma_j Q_j(w)}{(1+\|w\|^2)^v}\right)
$$
and use zero on empty sets. Uniform Lipschitz dependence on coefficients gives continuity. The value is positive exactly when the pattern occurs. For an integer $T$ put $H_\sigma=\sum_x\min(1,Tm_{x,\sigma})$. The functions $\sum_\sigma H_\sigma\prod_{j\in A}\sigma_j$ for nonempty $A\subseteq[s]$ have exactly the required sign symmetries under sphere flips. The cited theorem makes them vanish simultaneously, giving equal $H_\sigma$. Their sum is at most $Cnv^c$ by the sign count. Each is therefore at most $C'n/v^r$. Take a subsequential limit of the coefficients as $T\to\infty$. Every strict incidence at the limit eventually contributes one. Each connected component of the complement of the product zero set is in one pattern. Assign all labels whose graphs meet it. There are $O(v^b)$ components and the product is nonzero.

**The wall.** Before balancing, translate each graph independently by an arbitrarily small vector in the code coordinates. We can arrange that every nonzero polynomial of degree at most $v$ contains an entire analytic component for fewer than $\binom{b+v}b$ different labels. For each component of each equation choice pick a witness with locally variable parameter. For any choice of that many components from distinct labels, the parameter and translation let the witnesses vary independently over open sets. The degree-$v$ monomial evaluation determinant is nonzero on a dense open set. Impose the finitely many choices simultaneously. Witness parameters here need not agree. For $c=0$ translations suffice.

Discard the labels with an entire component on the resulting wall. For each record continue its chosen simple roots on a parameter neighborhood. The wall product is analytic and not identically zero on any retained component, so a single arbitrarily small change of parameter avoids the wall for every retained label of this record. Keep the translation and the continuation within $\epsilon/2$ each. Use the translated derivative equations. The physical points do not move.

On a slice where the product vanishes identically there is nothing to count. Otherwise the slice components are the complementary components of the restricted product. A nonconstant sign requires a zero of the test there. The zero set of a nonzero test has dimension at most $r-1$, giving the stated bound by Theorem 0.2. For fixed $v$, cylindrical decomposition over the parameter variables gives uniformly definable slice components. One may group the cells of the open set in each fiber by the relation generated when the closure of one in the open set meets another. Such a union of two cells is connected, and each resulting class is relatively closed and hence relatively open because there are finitely many classes. The contacts have first-order descriptions. $\square$
