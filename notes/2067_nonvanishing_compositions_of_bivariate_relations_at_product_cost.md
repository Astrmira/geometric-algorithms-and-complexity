# 2067　连续换二元方程时，保留非零结式并只付次数的乘积

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [短关系](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) · [单旗检验](1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#main) · [逐组读根](2051_square_root_and_joint_two_thirds_bounds_for_single_parameter_readings.md#relation) · [有限核验](../experiments/handbook_20261223/symbolic_chains_and_dyadic_ranks.py) · [English proof](#english)

<a id="main"></a>

## 1　保留中心变量，不代入后才消元

固定 $b\ge0$ 和常数 $A\ge2$。给 $U\in[-A,A]^b$，$x_0,\ldots,x_l\in[-A,A]$，$l\ge1$。设非零整式 $P_i(V,X,Y)$ 有总次数至多 $d_i\ge2$，系数和范数至多 $\exp(H)$，$H\ge1$，且
$$
      |P_i(U,x_{i-1},x_i)|\le e^{-E}\|P_i\|_\infty,
                \qquad 1\le i\le l,\quad E>0 .
$$
范数对全部变量取。令 $B=\prod_{i=1}^l(2d_i)$。

**引理。** 存在只依赖 $A,b$ 的 $C$，使下述两项中至少一项成立。输出整式的总次数至多 $B$，对数系数和至多 $B^C H$。

1. 在某个 $i\in[0,l]$ 有非零整式 $F(V,X)$ 满足 $|F(U,x_i)|\le \exp(B^C H-E/B)$。
2. 有非零整式 $Q(V,X,Y)$ 满足
$$
               |Q(U,x_0,x_l)|\le \exp(B^C H-E/B).                 \tag{1}
$$
在 $\mathbb Q(V)$ 的代数闭包上，$Q$ 对 $X,Y$ 各自齐次化后，在任一侧固定任意射影点都不会使另一侧的二元齐次式恒零。

第 2 项的非消失性针对符号变量 $V$。在给定 $U,x_0$ 上读取末项仍需排除各系数同时过小，下一节处理这件事。

**证明。** 将每个 $P_i$ 在整数多项式环中分解，略去非零整数内容。若为常数，则初始假设不成立。每步至多有 $d_i$ 个不可约因子，计重。可取其中一个 $G_i$ 在给定输入的绝对值至多 $\exp(H-E/d_i)$。确实 $E>H$ 时用乘积界和因子数，$E\le H$ 时若全部因子都大于该上界，则它们都大于等于一且乘积超过 $e^{H-E}$。

$G_i$ 的对数系数和至多 $(2d_i)^{C_0}H$。将 $b+2$ 个变量分别代入单变量 $T$ 的 $(d_i+1)^j$ 次幂，$0\le j\le b+1$，对整个乘积和每个因子均无单项式碰撞。代入后原式的次数小于 $(d_i+1)^{b+2}$，根模至多 $1+e^H$，因子的首系数绝对值至多 $e^H$，相乘即得。若所取因子缺少 $X,Y$ 中任一变量，已有第 1 项。以下每个 $G_i$ 均含两端变量。

在 $K=\mathbb Q(V)$ 上，Gauss 引理使 $G_i$ 仍不可约。将 $X,Y$ 分别以实际次数齐次化。在任一侧固定任意射影点时，另一侧的齐次式非零。对无穷点这是实际次数的定义。有限点若失败，固定点的最小多项式整除所有系数，与两端都出现及不可约性矛盾。

把已经合成的式 $R(X,Y)$ 与下一式 $G(Y,Z)$ 对 $Y$ 取齐次结式。任取射影 $X$，$R(X,\cdot)$ 的根是有限集。对它的每一个根 $y$，$G(y,\cdot)$ 非零，可选 $Z$ 避开所有根。因此结式对固定的 $X$ 不恒零。交换方向同理。这里包括无穷点，故每步所得双齐次式去齐次后，两侧的实际次数都不下降，下一步仍可按同一规则取结式。整个过程用整系数 Sylvester 行列式，从不除以含 $V$ 的因子。

<a id="error"></a>

## 2　代入时的误差费用

若两输入的总次数界为 $D,d$，对数系数和界为 $h,h'$，则结式的总次数至多 $2Dd$，对数系数和至多
$$
                   dh+Dh'+(D+d)\log(D+d).
$$
这是因为至多 $d$ 行来自第一式，至多 $D$ 行来自第二式。还可令同样的 $h,h'$ 分别控制每个输入在所给数值上的绝对值乘 $\exp(E/B)$。在此要求下，新式的这两种对数预算可同时取
$$
                  dh+Dh'+C_A\big(Dd+(D+d)\log(2(D+d))\big).                    \tag{2}
$$
确实，把 Sylvester 矩阵各行按中间变量的升幂排列。代入其它变量后，在第一列加上其余各列乘实际中间数的相应幂。新第一列各项正是某个输入式的值乘中间数的非负幂。按排列展开时，每项都得到一次 $\exp(-E/B)$，其它代入的放大至多 $\exp(O_A(Dd))$。以 $D_j=\prod_{i\le j}2d_i$ 作每步总次数上界。将新预算除以 $D_j=2D_{j-1}d_j$，前一步归一预算的系数至多 $1/2$，新增项至多 $B^{O_{A,b}(1)}H$。起始因子预算也在此范围，故全程可统一用 $B^C H$。这证明引理。$\square$

<a id="stars"></a>

## 3　放回平面早图

假设平面上极限主幂为 $3/2$，用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图。给任一中心记真实坐标为 $U$，邻居参数为 $x$，在行上取横坐标，在点上取斜率。固定 $0\le\rho<\theta<1$，取 $\rho<\gamma<\theta$。有固定 $\kappa,\sigma>0$，可预先删去至多 $m^{4-\sigma}$ 面旗，使下述结论成立。对同中心余旗上任意路径，在第 $i$ 步允许任取一份第 1 节的式子，令
$$
            H=m^\rho,\quad E=m^\theta,\qquad B\le m^\kappa .
$$
只要 $\kappa$ 充分小，第 1 项不可能，且第 2 项所得 $Q$ 满足
$$
 |Q(U,x_0,x_l)|\le e^{-m^\theta/(2B)},\qquad
             \|Q(U,x_0,\cdot)\|_\infty\ge e^{-m^\gamma}.           \tag{3}
$$
同样可反向。删去的旗与路径选择无关。

确实，先取 $\rho<\rho'<\gamma$，使 $B^C H\le m^{\rho'}$，再缩小 $\kappa$ 使 $\theta-\kappa>\gamma$。用 [1938](1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#main) 的一条边，取中心两坐标与邻居的一个参数。对次数至多 $m^\kappa$ 和对数预算至多 $m^{\rho'}$ 的全部非零整式，排除归一化残差至多 $e^{-m^\gamma}$ 的旗。该篇所需的门槛只为 $(m^\kappa)^{C'}(m^{\rho'}+\log(2m))$，故再缩小 $\kappa$ 即可。整数非零多项式的最大系数模至少一，排除了第 1 项。把 $Q$ 按末变量展开，取任一非零系数多项式即得 (3)。这不要求在计算结式时真实输入附近的次数始终不变。

---

<a id="english"></a>

# Composing bivariate relations with nonvanishing resultants at product degree cost

## 1　Keeping the center variables symbolic

Fix $b\ge0$ and $A\ge2$. Let $U\in[-A,A]^b$, $x_0,\ldots,x_l\in[-A,A]$ and $l\ge1$. Let nonzero integer polynomials $P_i(V,X,Y)$ of total degrees at most $d_i\ge2$ and coefficient one-norms at most $\exp(H)$, $H\ge1$, satisfy
$$
      |P_i(U,x_{i-1},x_i)|\le e^{-E}\|P_i\|_\infty,
                \qquad 1\le i\le l,\quad E>0 .
$$
The norm refers to all variables. Put $B=\prod_{i=1}^l(2d_i)$.

**Lemma.** There is $C$ depending only on $A,b$ such that at least one of the following holds. The output polynomials have total degree at most $B$ and log coefficient one-norm at most $B^C H$.

1. At some $i\in[0,l]$ there is a nonzero integer polynomial $F(V,X)$ with $|F(U,x_i)|\le\exp(B^C H-E/B)$.
2. A nonzero integer polynomial $Q(V,X,Y)$ satisfies
$$
               |Q(U,x_0,x_l)|\le \exp(B^C H-E/B).                  \tag{1}
$$
After separate homogenization in $X,Y$ over the algebraic closure of $\mathbb Q(V)$, fixing any projective point on either side leaves a nonzero binary form on the other.

Nonvanishing in the second assertion is over the symbolic variables $V$. At the actual $U,x_0$, reading the final entry still requires excluding simultaneous smallness of all coefficients, as done in Section 3.

**Proof.** Factor each $P_i$ over the integers and omit the nonzero integer content. A constant cannot meet the hypothesis. There are at most $d_i$ irreducible factors counted with multiplicity. Some factor $G_i$ has modulus at most $\exp(H-E/d_i)$ on the inputs. For $E>H$ use the product bound and the factor count. For $E\le H$ if all factors exceeded this bound, they would each be at least one and the product would exceed $e^{H-E}$.

The log coefficient one-norm of $G_i$ is at most $(2d_i)^{C_0}H$. Substitute powers of one variable $T$ of exponents $(d_i+1)^j$, $0\le j\le b+1$, for the $b+2$ variables. No monomials collide in the full product or any factor. The resulting polynomial has degree below $(d_i+1)^{b+2}$ and roots of modulus at most $1+e^H$. Each factor has leading coefficient of modulus at most $e^H$, proving the bound. If the chosen factor omits either $X$ or $Y$, we have assertion 1. Henceforth both variables occur in each $G_i$.

By Gauss's lemma each $G_i$ remains irreducible over $K=\mathbb Q(V)$. Homogenize $X,Y$ separately to their actual degrees. At any projective point on either side the remaining binary form is nonzero. At infinity this follows from the actual degree. Failure at a finite point would make its minimal polynomial divide every coefficient, contradicting irreducibility and dependence on both ends.

Take the homogeneous resultant in $Y$ of the relation $R(X,Y)$ already obtained and the next factor $G(Y,Z)$. For any projective $X$, the roots of $R(X,\cdot)$ are a finite set. At each root $y$, $G(y,\cdot)$ is nonzero, so one can choose $Z$ avoiding all those roots. Thus the resultant does not vanish identically at the fixed $X$. The other direction follows by symmetry. Including infinity shows that both actual degrees are preserved on dehomogenization at each step, allowing the next resultant. All calculations use integer Sylvester determinants without division by factors involving $V$.

## 2　Cost at the actual inputs

For input total degree bounds $D,d$ and log coefficient one-norm bounds $h,h'$, the resultant has total degree at most $2Dd$ and log coefficient one-norm at most
$$
                   dh+Dh'+(D+d)\log(D+d).
$$
There are at most $d$ rows from the first polynomial and at most $D$ from the second. Also require $h,h'$ respectively to bound the log of the actual modulus times $\exp(E/B)$ for each input. A common new budget for both bounds is
$$
       dh+Dh'+C_A\big(Dd+(D+d)\log(2(D+d))\big).                     \tag{2}
$$
Order the rows of coefficients by increasing powers of the intermediate variable. After evaluating the other variables, add the other columns times the corresponding powers of the true intermediate value to the first column. Each new first-column entry is an input value times a nonnegative power of the intermediate value. Each term in the determinant expansion gains $\exp(-E/B)$ once. All remaining evaluations cost at most $\exp(O_A(Dd))$. At each step use $D_j=\prod_{i\le j}2d_i$ for the total degree bound. Dividing the new budget by $D_j=2D_{j-1}d_j$, the coefficient on the previous normalized budget is at most $1/2$ and the added terms are at most $B^{O_{A,b}(1)}H$. The starting factor budgets have this bound as well, giving $B^C H$ throughout. $\square$

## 3　Application to the early planar graph

Assume the upper limiting planar exponent is $3/2$ and use the fixed graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english). Write $U$ for the true center coordinates, $x$ for the neighboring abscissa on a line or slope at a point. Fix $0\le\rho<\theta<1$ and $\rho<\gamma<\theta$. There are fixed $\kappa,\sigma>0$ such that one may first remove at most $m^{4-\sigma}$ flags as follows. At a center use any path through remaining flags, choosing a fresh relation as in Section 1 at each step with
$$
                 H=m^\rho,\quad E=m^\theta,\qquad B\le m^\kappa.
$$
For sufficiently small $\kappa$, assertion 1 is impossible and the output $Q$ from assertion 2 satisfies
$$
 |Q(U,x_0,x_l)|\le e^{-m^\theta/(2B)},\qquad
             \|Q(U,x_0,\cdot)\|_\infty\ge e^{-m^\gamma}.            \tag{3}
$$
The reverse direction holds as well. The deleted flags are independent of the path.

Indeed choose $\rho<\rho'<\gamma$ and require $B^C H\le m^{\rho'}$, then decrease $\kappa$ to have $\theta-\kappa>\gamma$. Apply [1938](1938_coordinate_selections_on_forests_and_both_ends_of_many_paths.md#english) to one edge with the two center coordinates and one neighbor parameter. For all nonzero integer polynomials of degree at most $m^\kappa$ and log budget at most $m^{\rho'}$, remove flags with normalized residual at most $e^{-m^\gamma}$. The threshold required there is only $(m^\kappa)^{C'}(m^{\rho'}+\log(2m))$, which fits by further decreasing $\kappa$. A nonzero integer polynomial has maximum coefficient modulus at least one, ruling out assertion 1. Expand $Q$ in its final variable and take any nonzero coefficient polynomial to obtain (3). This does not require the specialized degrees to stay constant near the actual inputs during elimination.
