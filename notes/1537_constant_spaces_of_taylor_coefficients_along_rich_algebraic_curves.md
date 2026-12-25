# 1537　很多有界次曲线过同一点时，沿曲线传递一整个低次方程空间

2026-12-25 UTC · 手册第 2 问 · [有限阶恢复](1531_recovering_a_rational_flat_from_short_taylor_expansions.md#main) · [直线上的切平面](1535_splitting_weighted_rich_lines_into_disjoint_plane_blocks_and_individual_lines.md#main) · [Guth–Zahl 的代数曲线与双重直纹曲面](https://arxiv.org/abs/1503.02173) · [English proof](#english)

<a id="main"></a>
## 1　把切平面换成有限阶展开的行空间

在三维实空间中取次数至多 $T$ 的非零实多项式 $F$。每条行是次数至多 $D$ 的不可约复代数曲线上的一列不同实光滑点，曲线包含于 $F=0$，$D$ 固定。在每个指定点有至少 $DB+2$ 条不同这样的曲线，其中 $B=16D^2$。只在 $\nabla F\ne0$ 的指定点工作。

**结论。** 给每个工作点 $p$ 一个真子空间 $W(p)$，使其正交补是一批次数至多 $B$ 的方程，都在经过该点的全部指定曲线上恒零。对任何碰到工作点的行，如果行长超过 $C_D T$，则除了至多 $C_D T$ 项，该行其余位置均为工作点，且有**同一个** $W(p)$。允许曲线彼此相切。

取所有三元、次数至多 $B$ 的单项式组成的向量，限制到 $F=0$ 的光滑局部图上。其到 $DB$ 阶的全部偏导向量张成 $W(p)$。消去这些偏导的低次多项式与每条曲线都有高于 Bézout 上限的接触阶，因此在该曲线上恒零。由于不同光滑曲线在图上给出不同的局部因子，消去前 $DB$ 阶就会自动多消去一阶。这使行空间沿曲线的变化率为零。最后用曲线上的多项式零点数，统一控制在哪些指定点不能传递。

<a id="english"></a>
# Constant spaces of Taylor coefficients along rich algebraic curves

**Abstract.** On the regular part of a polynomial surface we associate a space of Taylor coefficient vectors to a point incident to many algebraic curves of bounded degree. Along a curve containing sufficiently many such points, the space is constant outside a linear number of exceptions in the degree of the surface. The degree of the equations obtained from the space depends only on the degree of the curves. The curves may share tangent directions.

## 1. The lemma

Fix an integer $D\ge1$, and put $B=16D^2$, $l=DB$. Write $m$ for the column of all monomials of degree at most $B$ in three variables. A row is a finite list of distinct real points on an irreducible complex algebraic curve of degree at most $D$ in affine three-space. Require smooth points of the curve on the list. All curves are contained in the zero set of a nonzero real polynomial $F$ of degree at most $T$, $T\ge1$. At each listed point at least $l+2$ distinct curves have that point listed. Call a point regular when $\nabla F$ is nonzero there.

**Lemma 1.** There is a constant $C_D$ and at every regular point $p$ a proper real subspace $W(p)$ of the row space of length $\binom{B+3}{3}$ with the following properties.

1. Every polynomial with coefficient vector annihilating $W(p)$ vanishes identically on all the listed curves through $p$.
2. If a row contains a regular point and has more than $C_D T$ entries, then all but at most $C_D T$ of its entries are regular with a single common $W(p)$.

For background on rich points and surfaces see [Guth and Zahl](https://arxiv.org/abs/1503.02173). The argument below uses only local expansions and curve intersections. We use the [degree form of Bézout's inequality](https://arxiv.org/pdf/1307.1633#page=3) on projective closures. In particular a polynomial of degree $a$ either vanishes on the irreducible curve or has at most $Da$ distinct zeros there. At a smooth point an isolated zero on the curve has order at most $Da$ as well. Indeed in a holomorphic local parameter, perturbing the value by a small generic complex constant splits a zero of order $e$ into $e$ distinct nearby zeros, by the local power series form. Apply the same intersection bound to the perturbed polynomial.

## 2. One more derivative

Use common real linear coordinates $x,y,z$ such that $F_z\ne0$ at all regular listed points. We can also require that $dx$ is nonzero on each listed curve tangent there. These conditions avoid finitely many proper choices. At such a point write the surface locally as $z=f(x,y)$ using the implicit function theorem. Use complex analytic extensions when taking orders. Let $J_j(p)$ be the matrix whose rows are all mixed derivatives through total order $j$, including order zero, of $m^{\mathsf T}(x,y,f(x,y))$ at the point. Take
$$
                       W(p)=\operatorname{rowspan}J_l(p).
$$
It is proper since $\binom{l+2}{2}<\binom{B+3}{3}$. An invertible linear change back to the original monomials acts by the same fixed change of basis at all points.

Let $Q$ be a polynomial annihilating these rows. Its restriction to the surface vanishes through order $l$, so its restriction to every incident curve has order greater than $DB$ unless identically zero. The order bound proves property 1. In the surface chart every listed curve germ now gives a factor of the analytic germ of $Q(x,y,f(x,y))$. More explicitly, the curves are smooth graphs $y=h_i(x)$ by the choice of $x$. Two distinct irreducible curves cannot have the same germ, since their intersection would be infinite. For each $i$, a germ vanishing along this graph is divisible by $y-h_i(x)$ by substitution and expansion. After dividing by one factor, the quotient still vanishes along each other graph, since the difference of distinct graph functions is a nonzero analytic germ. Thus the product of at least $l+2$ factors divides the restriction. It vanishes through order $l+1$, proving
$$
             \operatorname{rowspan}J_{l+1}(p)
                          =\operatorname{rowspan}J_l(p).              \tag{1}
$$

## 3. Constancy along a curve

All the derivative entries through order $l+1$ are rational expressions with powers of $F_z$ as denominators and numerator degrees $O_D(T)$. Indeed on the graph apply successively the operators
$$
                \partial_x-(F_x/F_z)\partial_z,\qquad
                \partial_y-(F_y/F_z)\partial_z .
$$
The number of differentiations depends only on $D$. The same degree bound after clearing denominators holds for every minor, since the matrix sizes depend only on $D$.

Fix a row with a regular entry and let $C$ be its curve. The polynomial $F_z$ is nonzero on $C$ in the sense of not vanishing identically. Let $r$ be the rank of $J_l$ over the function field of $C$. All $(r+1)$-minors of $J_{l+1}$ vanish at the regular row entries by (1), and there are at most $DT$ entries where $F_z$ vanishes. If the row length exceeds a sufficiently large $C_D T$, the intersection bound makes all the cleared minors vanish identically on $C$. The two matrices therefore have the same rank over its function field.

Choose $r$ rows $A$ of $J_l$ and $r$ columns $I$ with nonzero determinant on $C$. Outside $O_D(T)$ entries we have $F_z\ne0$ and $\det A_I\ne0$. Near any one such entry, follow the curve in the surface chart. Each row of the derivative of $A$ along the curve is a linear combination of rows of $J_{l+1}$ by the chain rule. Hence $A'=L A$ there for some matrix $L$. The derivative of $A_I^{-1}A$ is zero. Its entries are rational on the curve, so constancy on an open arc implies constancy wherever they are defined on this irreducible curve, by the same finite intersection bound. These rows span $W(p)$ on all remaining entries. Enlarging $C_D$ proves property 2. $\square$

The conditions concern only the specified incidences. A point regular on the surface need not be used on every curve passing through it. Only the $l+2$ listed curve germs enter the divisibility argument.
