# 1894　共同参数固定时，同时消去任意多组局部实变量

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [有界步读根](1758_bounded_algebraic_compositions_with_singular_specializations.md#main) · [窄带应用](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#main) · [有限核验](../experiments/handbook_20261223/long_rows_covers_and_local_real_readouts.py) · [English proof](#english)

<a id="main"></a>

## 1　趋近零的公共误差

下文所有多项式为整系数，总次数至多 $D\ge2$，系数绝对值之和至多 $e^H$，$H\ge1$。考虑实数域上的条件
$$
             \exists\,\theta\in\mathbb R^b\quad
                        \bigwedge_{i\in F}\Phi_i(z,\theta).         \tag{1}
$$
$F$ 任意有限。每个 $\Phi_i$ 使用多项式符号条件、布尔运算及至多 $d$ 个局部实变量，允许量词，局部变量互不共享。要求每个子句可写成至多 $d$ 个量词的前束式。参数和局部变量均可无界。

**引理。** 存在只依赖 $b+d$ 的 $C$。若某个
$$
                     0<z<\exp(-D^C(1+H))
$$
使 (1) 成立，则这个开区间的每个 $z$ 都使 (1) 成立。界与子句数、每个子句中的多项式数无关。特别地，若 $b,d$ 固定，$D=m^{o(1)}$，$H=m^{\rho+o(1)}$，$0\le\rho<\delta$，只须 (1) 在某个 $0<z\le e^{-m^\delta}$ 成立即可取 $z\downarrow0$。

## 2　柱状分解中的次数与系数

把所有局部变量改用同一列 $w_1,\ldots,w_d$，按各自的量词顺序排列，空余位置补虚量词。这里只把各子句的多项式放进同一张表，不让量词跨过合取号。依次从末尾消去 $w$、$\theta$，最后只剩 $z$。

对一步，设末变量为 $X$。把各多项式及其关于 $X$ 的导数的系数全放入下一张表。对这些多项式及导数的每一对，取关于 $X$ 的所有可能截次，将两者的 Sylvester 矩阵的所有子式放入下一张表。只做两个截次都为正的情形。一次后可取预算
$$
                    D'\le 2D^2,\qquad H'\le C_0 D(H+\log(2D)).
$$
这是因为行列式阶数至多 $2D$，导数使系数和至多乘 $D$，而系数和范数对乘法次乘。对全部 $b+d$ 步，次数和对数预算分别至多 $D^{C_1}$ 和 $D^{C_1}(1+H)$。

说明这个投影足以提升符号格。设下层某连通格内所有投影式符号恒定。每个上层多项式要么在整格上恒为零多项式，要么关于 $X$ 的次数固定。对两个正次式，按实际次数的矩阵秩固定，故最大公因式次数固定。这里用了 Sylvester 映射 $(U,V)\mapsto Uf+Vg$ 在 $\deg U<\deg g,\deg V<\deg f$ 下的核维数等于 $\deg\gcd(f,g)$，约去公因式即可看出。非零常数的情形直接处理。

用原式与导数，知不同复根数固定。在格内每一点附近，用互不相交的小盘隔开其不同复根。由根随系数的连续性，每盘的总重数局部固定，故每盘仍只有一个不同根，重数不变。对所有多项式同时隔开不同的根。原来的公共根不能分裂成两式的不同根，否则该对公因式的次数下降，别的盘内无从补足。由共轭对称，实根仍实。于是所有实根合并去重后，按大小给出整格上连续且严格排序的函数，所属于的多项式也固定。其图与相邻图间的开带，包括无界两端，均连通、投满下格，其上各式符号恒定。恒零多项式不提供分界。

从实轴的根与开区间出发逐层提升，由上向下判真值。每个量词只需在投满当前格的子格上取或、取且。各局部子句先分别判真值，在公共变量层上合取，再处理 $\theta$。故 (1) 在每个底层开区间内恒真或恒假。非零一元整式去掉零根后，常数项模至少为一，任一非零根模至少为系数和的倒数与一的较小值。取 $C>C_1$ 即得引理。$\square$

<a id="read"></a>

## 3　各子句独立重读同一个值

若 $P(\theta,X)$ 在实际 $\theta$ 下为非零一元式，可由根处各阶导数的符号指定一个实根。确实，从最高阶导数开始往下，满足已指定符号的集合始终为一个区间、单点或空集，因为下一阶要考察的函数在其上单调。最后再要求 $P=0$ 时，非零式不能在非退化区间上恒零。另显式要求至少一个系数非零。于是对每一组参数，这个读数至多有一个，哪怕根是重根。

在每个子句中分别调用同一读数时，各自重写上述定义即可。也可使用任何在定义域内单值的局部公式。固定次复合时，将一棵计算树内的中间数写成局部变量。只要每个子句共需的局部实变量数有固定上界，就能应用第 1 节。若读数最初来自非实根，可用 [1758 第 1 节](1758_bounded_algebraic_compositions_with_singular_specializations.md#main) 对该根、共轭根及二者平均作有界次消元，再对所得实部使用导数符号。结式证明只需最后的读数为实。

**取极限。** 若要求所有输出在给定有理闭盒内，若干连续函数的绝对值至多为 $z$，而整体符合 (1)，则对每个固定的有限实例取 $z\downarrow0$，可由紧性同时得到盒内所有等式的精确解。极限只保留输出和连续的闭条件。无需参数有界，也不保证输出在极限处仍可按原公式读取。

---

<a id="english"></a>

# 1894. Simultaneous elimination of local real variables with a fixed number of common parameters

[Bounded root computations](1758_bounded_algebraic_compositions_with_singular_specializations.md#english) · [Application to strips](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#english) · [中文](#main)

## 1. A common error tending to zero

Use integer polynomials of total degree at most $D\ge2$ and coefficient $\ell^1$ norm at most $e^H$, with $H\ge1$. Consider the real condition
$$
             \exists\,\theta\in\mathbb R^b\quad
                        \bigwedge_{i\in F}\Phi_i(z,\theta).         \tag{1}
$$
Here $F$ is any finite set. Each clause uses polynomial sign conditions, Boolean operations and local real variables, with a prenex form of at most $d$ quantifiers. Local variables are private to their clause. All variables may be unbounded.

**Lemma.** For some $C$ depending only on $b+d$, if (1) holds for some
$$
                     0<z<\exp(-D^C(1+H)),
$$
it holds on this entire open interval. The bound is independent of the number of clauses and the number of polynomials per clause. In particular, for fixed $b,d$ and $D=m^{o(1)}$, $H=m^{\rho+o(1)}$, $0\le\rho<\delta$, feasibility for some $0<z\le e^{-m^\delta}$ allows $z\downarrow0$.

## 2. Degrees and coefficients in cylindrical decomposition

Rename the local variables using the same list $w_1,\ldots,w_d$ in quantifier order, padding with dummy quantifiers. Pool only the polynomials. Each clause keeps its own quantifiers. Project from the end of the list, first the $w$ variables and then $\theta$, leaving $z$.

In one step write $X$ for the last variable. Include in the projection all coefficients of the polynomials and of their $X$ derivatives. For each pair from the polynomials and derivatives, take every possible truncation in $X$ of each to a positive degree, and include every minor of the corresponding Sylvester matrix. One step admits the bounds
$$
                    D'\le 2D^2,\qquad H'\le C_0 D(H+\log(2D)).
$$
Indeed the matrix size is at most $2D$, differentiation multiplies the coefficient norm by at most $D$, and this norm is submultiplicative. After $b+d$ steps the respective bounds are $D^{C_1}$ and $D^{C_1}(1+H)$.

To justify lifting, take a connected lower cell on which all projection signs are constant. Each polynomial above is identically zero as a polynomial in $X$ everywhere on the cell, or has constant degree. For two positive degrees the matrix rank at the actual degrees is constant, so their gcd degree is constant. Indeed the nullity of $(U,V)\mapsto Uf+Vg$ for $\deg U<\deg g,\deg V<\deg f$ equals $\deg\gcd(f,g)$ by cancellation. Nonzero constants are immediate.

Pairing each polynomial with its derivative gives a constant number of distinct complex roots. Locally separate the distinct roots by disjoint small disks. Continuity of roots preserves the total multiplicity in each disk, so each occupied disk still has just one distinct root of unchanged multiplicity for that polynomial. Choose the disks simultaneously for all the polynomials. A common root cannot split into different roots for two polynomials, since their gcd degree would drop and no other disk could compensate. Real roots stay real by conjugation. The distinct real roots of the whole list in increasing order thus define strictly ordered continuous functions on the cell, with fixed membership in each polynomial's root set. Their graphs and intervening open bands, including the two tails, are connected, project onto the entire cell and have constant signs for the original list. Identically vanishing polynomials contribute no boundary.

Lift from the roots and open intervals of the real axis, then evaluate truth downwards. Each quantifier takes a disjunction or conjunction over cells projecting onto the current one. Evaluate each clause separately, conjoin on the common parameter cells and then process $\theta$. Thus (1) is constant on every open base interval. After removing zero roots a nonzero integer polynomial has constant coefficient of modulus at least one, so its nonzero roots have modulus at least the minimum of one and the reciprocal coefficient norm. Taking $C>C_1$ proves the lemma. $\square$

## 3. Repeating the same readout in different clauses

For $P(\theta,X)$ nonzero at the actual parameters as a univariate polynomial, signs of the successive derivatives at a real root specify it uniquely. Starting at the highest derivative and descending, the points satisfying the signs already prescribed form an interval, singleton or empty set, since the next function is monotone there. Adding $P=0$ leaves at most a singleton as a nonzero polynomial cannot vanish on a nondegenerate interval. Require explicitly that some coefficient be nonzero. For each parameter value there is then at most one such readout, even at a multiple root.

Different clauses can repeat the definition of the same readout independently. Any single-valued local formula works as well. For bounded compositions use local variables for the intermediate values of the computation tree. It suffices that each clause have a bounded total number of these variables. For a nonreal root, [Note 1758, Section 1](1758_bounded_algebraic_compositions_with_singular_specializations.md#english) applied to the root, its conjugate and their average gives a polynomial for the real part, to which derivative signs apply. The resultant argument only needs the final value to be real.

**Taking limits.** Suppose the outputs must lie in given closed rational boxes and the absolute values of continuous functions of them must be at most $z$, with all conditions expressed by (1). For each fixed finite instance let $z\downarrow0$. Compactness gives an exact solution of the equalities in the boxes. Only the outputs and continuous closed conditions pass to the limit. The parameters need not be bounded and the limiting outputs need not retain their original representations.
