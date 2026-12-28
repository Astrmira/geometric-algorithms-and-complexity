# 1944　短公式的局部图与小梯度值，允许逐个对象另换公式

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [固定维消元](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) · [联合自由坐标](1945_simultaneous_free_coordinates_for_separately_chosen_approximations.md#main) · [向量和](1946_from_scalar_projections_to_joint_polynomial_tests_for_independent_sums.md#main) · [有限核验](../experiments/handbook_20261223/charts_projection_and_joint_walk_readings.py) · [English proof](#english)

<a id="main"></a>

## 1　约定

下面三篇给出从一维投影推广到联合多项式检验的工具。维数固定。考虑整数多项式的符号公式，允许固定个自由参数、固定个局部量词。每个整式总次数至多 $D\ge2$，系数和范数至多 $e^H$，$H\ge1$。参数代入任意实数。允许的多项式个数没有上限。下文的**放宽预算**指多项式次数 $D^{O(1)}$，对数系数和 $(1+H)D^{O(1)}$，量词数仍有固定上界。常数只依赖固定的维数和初始量词界。以下只作固定次数的放宽。

用 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 的柱状分解，参数在最前面。以下三个细节会用到。

* 任何单格都可以用放宽预算的公式指定。每层只取一个根或相邻两根及其间的区间，允许无穷端。用定义根的一个实际非零多项式及其各阶导数符号给出根。原分解中可同时加入各阶导数，保持这些符号。因层数固定，所选格的描述只需固定个辅助变量。即使参数改变，仍可显式要求定义根的多项式非零。
* 每个格是解析流形，以开区间层的坐标为参数，其余坐标逐层为解析函数。确实，固定重数的根对低一阶导数构成单根，可用隐函数定理。格的维数为开区间层数。一个集合的维数取其各格维数的最大值，等价于投影到某些坐标后具有内点的最大坐标数。后一说法的一边由开区间层投影得到，另一边因为较低维的光滑图投影到高维空间为零测集，按可数个有界导数的小盒覆盖即可。空集维数记为 $-1$。
* 对可定义集合 $S$，$\dim(\overline S\setminus S)<\dim S$，这里 $S$ 非空。若右侧为 $r$ 而不等式失败，取 $r$ 个坐标使差集的投影有内点。以这 $r$ 个坐标在前同时分解 $S$ 与差集，差集投影中有一个开底格。在此开格上 $S$ 只能是有限张连续函数图的并，因再有开层就超过 $r$ 维。这个并在开格上相对闭，矛盾。闭包可由固定个量词表出。$r=0$ 时直接用有限性。

<a id="graphs"></a>

## 2　带导数界的坐标图

**引理 1。** 在固定有界有理开盒中，一个由上述公式给出的至多 $r$ 维集合，可以分成有限多个维数小于 $r$ 的集合及形如
$$
             G:U\longrightarrow \mathbb R^n,\qquad
                  G(z)=(z,g(z)),\qquad U\subset\mathbb R^r
$$
的图，坐标可重排，$U$ 开，$G$ 解析，各偏导数绝对值至多二。每一片单独有放宽预算的描述，不需增加依赖片号的实参数。图的边界 $\overline{G(U)}\setminus G(U)$ 维数小于 $r$。$r=0$ 时非空图是单点。

**证明。** 先取第 1 节的格。在每个 $r$ 维格，按切空间坐标矩阵绝对值最大的 $r$ 阶子式选投影。选中的投影局部可逆，图导数各项由换一行的子式相除，模至多一。条件都可用放宽预算描述，导数可用定义极限的固定个实量词，也可逐层隐式求导。按新投影的坐标优先再分解一次。投影具有满秩，故各纤维离散，分解中只有根层。保留下来的 $r$ 维格都在开域上，且切空间与原格相同，得导数界。较低维格另列。边界结论由第 1 节得到。$\square$

这里的导数上界沿域内线段可用，不要求整个域凸，也不要求同一图在相隔的两片上有统一的距离比。

<a id="critical"></a>

## 3　梯度小就能读到附近的一个数

**引理 2。** 在引理 1 的图上给单位向量 $c$，取 $F(z)=c\cdot G(z)$。若 $|\partial_iF(z)|\le \eta$ 对全部 $i$ 成立，$\eta>0$，则可从原来的实参数及 $c,\eta$ 用放宽预算的单值公式读到一个数 $u$，满足
$$
                           |F(z)-u|\le D^{O(1)}\eta .                \tag{1}
$$
公式可以依赖实际所取的 $z$，但 $z$ 不作为输入。常数还允许依赖固定的盒。$r=0$ 时直接读输出。

**证明。** 分解
$$
      \{(v,z):z\in U,\ F(z)=v,\ |\partial_iF(z)|\le\eta
                                       \text{ 对所有 }i\}
$$
的柱状格，参数之后先放 $v$。把固定有界盒的有理边界放入，可先略放大盒。若实际值在点格上，读该点即可。若在开区间 $J$，可在整个区间上选一条有界、解析的 $z(v)$，使 $(v,z(v))$ 留在同一个格内。逐层取指定的根，开层则取两个端点的中点。因已限制到盒，所需端点有限。这条选择只用放宽预算。

对每一坐标 $z_i(v)$，其图在 $J$ 上满足一条实际非零、次数 $D^{O(1)}$ 的二元多项式方程。确实，把选择公式投影到 $(v,z_i)$，取任一开底格上的非零根方程，由解析性沿 $J$ 延拓。除有限个水平值外，每条水平线与该图至多相交 $D^{O(1)}$ 次。故每个坐标的总变差至多 $D^{O(1)}$。对任意分割，把相邻函数值之间的区间长度求和，按水平值积分即可。

由 $F(z(v))=v$ 求导，$1\le\eta\sum_i |z_i'(v)|$。在 $J$ 的紧子区间积分再取上确界，得到 $|J|\le D^{O(1)}\eta$。取 $J$ 的一个端点，它是可按第 1 节读取的根，即得 (1)。整个证明只计一条选出的曲线，不需要控制总格数。$\square$

---

<a id="english"></a>

# Controlled charts and small gradient values for formulas that may change at each record

This and the next two notes pass from scalar projections to joint polynomial tests. All dimensions are fixed. Use sign formulas in integer polynomials with a fixed number of free parameters and a bounded number of local quantifiers. Each polynomial has total degree at most $D\ge2$ and coefficient sum norm at most $e^H$, $H\ge1$. Substitute arbitrary reals for the parameters. The number of polynomials is unrestricted. Enlarging the budgets means degrees $D^{O(1)}$, logarithmic norms $(1+H)D^{O(1)}$ and still boundedly many quantifiers. Constants can depend on the fixed dimensions and initial quantifier bound. We enlarge only boundedly many times.

Use the cylindrical decomposition of [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english), parameters first. We record three details.

* Each single cell can be specified within enlarged budgets. At each level select one root or the interval between two consecutive roots, allowing infinite ends. Specify a root by a polynomial nonzero at that specialization as a univariate polynomial, with derivative signs. Include all derivatives in the decomposition to keep the signs constant. The number of levels is bounded, so the cell needs boundedly many auxiliary variables. Explicitly require the defining polynomial to stay nonzero.
* Each cell is an analytic manifold with the open-interval coordinates as parameters and the remaining coordinates given successively by analytic functions. A root of fixed multiplicity is simple for the derivative of order one less. Count the interval levels to get dimension. The maximum cell dimension of a set is the largest number of coordinates onto which its projection has interior. Indeed the interval coordinates give one direction. Lower-dimensional smooth charts have null projection into higher dimensions by covering with countably many boxes of bounded derivatives. The empty set has dimension $-1$.
* For nonempty definable $S$ one has $\dim(\overline S\setminus S)<\dim S$. If this fails with $\dim S=r$, choose $r$ coordinates onto which the difference projects with interior. Decompose $S$ and the difference with those coordinates first. Over an open base cell in the projection of the difference, $S$ is a finite union of continuous graphs since another open level would exceed dimension $r$. This union is relatively closed over that cell, a contradiction. Closure uses boundedly many quantifiers. For $r=0$ use finiteness.

**Lemma 1.** In a fixed bounded rational open box, a set as above of dimension at most $r$ can be partitioned into finitely many lower-dimensional sets and graphs
$$
                  G(z)=(z,g(z)),\qquad z\in U\subset\mathbb R^r,
$$
after reordering coordinates. Here $U$ is open, $G$ is analytic and every partial derivative has magnitude at most two. Each piece individually has an enlarged-budget description without extra real parameters depending on the piece. The frontier $\overline{G(U)}\setminus G(U)$ has dimension below $r$. At $r=0$ a nonempty graph is one point.

**Proof.** On each $r$-cell take a coordinate projection realizing a largest absolute $r$-minor of a tangent basis matrix. The projection is locally invertible. The graph derivatives are ratios of minors differing by one row and have magnitude at most one. These conditions have enlarged-budget descriptions by implicit differentiation or by boundedly many real quantifiers defining derivatives. Decompose again with the new projection first. Full projection rank gives discrete fibers, hence only root levels in those fibers. The remaining $r$-cells have open domains and the same tangent spaces as the original cell. Set aside all lower-dimensional pieces. The frontier claim follows from the dimension observation above. $\square$

The derivative bound applies on line segments inside the domain without requiring a convex domain or global Lipschitz control between different pieces.

**Lemma 2.** Given a unit vector $c$ put $F(z)=c\cdot G(z)$ on such a chart. Suppose $|\partial_i F(z)|\le\eta$ for all $i$ with $\eta>0$. From the original real parameters and $c,\eta$ a single-valued formula within enlarged budgets can read a number $u$ with
$$
                           |F(z)-u|\le D^{O(1)}\eta .
$$
The formula can depend on the actual $z$, which is not supplied as input. Constants may also depend on the fixed box. At dimension zero read the output directly.

**Proof.** Decompose
$$
         \{(v,z):z\in U,\ F(z)=v,\ |\partial_iF(z)|\le\eta
                                             \text{ for all }i\}
$$
with $v$ first after the parameters. Include rational box boundaries, enlarging the fixed box slightly if needed. If the actual value is on a point cell, read that point. Otherwise on its open interval $J$ take a bounded analytic choice $z(v)$ staying in one cell throughout. At each step choose the specified root or the midpoint between bounding roots on an open level. Box bounds ensure finite endpoints. This selection has enlarged budgets.

Each coordinate graph $z_i(v)$ satisfies a nonzero bivariate polynomial of degree $D^{O(1)}$ throughout $J$. Indeed project the selection to $(v,z_i)$, take a nonzero root equation on one open base cell and extend by analyticity. Apart from finitely many levels, horizontal lines meet that graph at most $D^{O(1)}$ times. Thus each coordinate has total variation at most $D^{O(1)}$. For any partition integrate the number of intervals between successive function values covering each level.

Differentiate $F(z(v))=v$ to obtain $1\le\eta\sum_i |z_i'(v)|$. Integrating on compact subintervals and taking the supremum gives $|J|\le D^{O(1)}\eta$. Take an endpoint of $J$, which is a readable root. Only one selected curve is used, with no bound on the total number of cells required. $\square$
