# 1758　有界步代数读取，允许别的根上整条方程消失

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [整数线性形式的倍增数](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main) · [早期表应用](1759_a_power_saving_for_algebraically_dependent_triples_in_each_unbalanced_block.md#main) · [有限核验](../experiments/handbook_20261223/size_biased_pair_interpolation.py) · [English proof](#english)

<a id="main"></a>

以下用整系数多项式，总次数上限记为 $d\ge2$，系数绝对值之和的对数上限记为 $h\ge1$。每次读根只要求在**所用的实际输入上**得到非零一元多项式。不要求根唯一、单根或实参数代数独立。

## 1　有界次合成

给出实际实参数 $\theta=(\theta_1,\ldots,\theta_q)$。依次读至多 $l$ 个数，每个数都是关于它自身的非零多项式的根，系数按上面预算使用 $\theta$ 及已读数。则每个结果 $y$ 均有
$$
              P(\theta,y)=0,\qquad P(\theta,Y)\ne0,                 \tag{1}
$$
且总次数至多 $d^{C_l}$，对数系数和至多 $d^{C_l}(1+h)$。$C_l$ 只依赖 $l$。有理运算只要实际分母非零，也可作这样的步骤。

**证明。** 对新一步的方程 $U(\theta,u_1,\ldots,u_j,Y)$，各个 $u_i$ 已有 (1) 的表达。将它们的定义多项式截到在当前 $\theta$ 的实际最高非零次。引入不定元 $s$，从 $s+U$ 开始，依次对 $u_i$ 用对应的单变量定义多项式取结式。每次按形式次数构造 Sylvester 行列式。代入实际 $\theta$ 后，得到一个非零常数乘
$$
          \prod_{(\xi_1,\ldots,\xi_j)}
             \big(s+U(\theta,\xi_1,\ldots,\xi_j,Y)\big).
$$
乘积取各定义式全部复根的笛卡儿积，计重。即使被代入的多项式降次，也只多乘定义多项式的非零首系数的幂，由补零的结式公式可知。取实际代入后最低非零 $s$ 次的系数，保留对应的形式系数多项式。它在实际参数下是所有非零 $U$ 因子的乘积乘非零常数，包含实际分支。得到 (1)。若中间次数、对数系数和界为 $D,H$，一次结式的阶数至多 $2D$，次数至多 $2D^2$，对数系数和至多 $2DH+\log((2D)!)$。有界步迭代给出结论。$\square$

## 2　两个局部参数给出三元关系

再给两个任意实数 $a,b$。设三个数 $y_i$ 各自满足 (1)，使用的参数为 $\theta,a,b$，次数和对数系数和预算是 $d,h$。则有整系数多项式
$$
   Q(\theta,y_1,y_2,y_3)=0,\qquad Q(\theta,Y_1,Y_2,Y_3)\ne0         \tag{2}
$$
不含 $a,b$，预算至多 $d^C,d^C(1+h)$。

**证明。** 先照第 1 节截次，记关于 $Y_i$ 的首系数为 $A_i$。取 $N=1000d^5$，对 $\prod_i Y_i^{e_i}$，$0\le e_i\le N$，逐变量降到各自定义次数以下，统一乘 $(A_1A_2A_3)^N$。对每个变量每条降次路至多 $N$ 步，以首系数补齐。剩余单项式至多 $d^3$ 个，系数在 $\theta,a,b$ 上次数至多 $3Nd$，对数系数和至多 $O(N(h+\log(2d)))$。

将剩余单项式及 $a,b$ 的幂作为行，原来的 $(N+1)^3$ 个单项式作为列，条目是 $\theta$ 的整系数多项式。行数至多 $d^3(3Nd+1)^2<(N+1)^3$。在实际 $\theta$ 处取最大阶非零子式并添一列，用子式给出列关系，系数仍取形式行列式。所添列系数代入 $\theta$ 后非零，故给出非零的 (2)。在实际 $a,b$ 处公分母不为零，关系确实成立。行列式阶数是 $d$ 的固定次幂以内，故有上述预算。$\square$

## 3　参数可逐项换下标

从长度 $M\ge1$ 的公共实数表中，每次计算合计只用至多 $q$ 个实数。对固定 $l,q$，上述 $l$ 步所得各非零结果绝对值的倍增长度至多
$$
                         C_{l,q} M^q d^{C_{l,q}}(1+h).             \tag{3}
$$
允许逐项换式、换参数下标和换根。

事实上先固定参数下标，记第 1 节给出的预算为 $D,H$。考虑实际非零结果 $y$ 的多项式 $\sum a_iY^i$。在 $Y=y$ 取绝对值最大的项，必有另一个非零项的绝对值至少是它的 $1/D$。故对某个 $1\le j\le D$，$|y|^j$ 与某个 $|a_i/a_{i'}|$ 相差至多 $D$ 倍。所有 $a_i$ 都是至多 $(D+1)^q$ 个固定单项式值的整系数线性形式，系数模至多 $e^H$。按 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main)，非零商的模能用至多 $D^{O_q(1)}(1+H)$ 个端点比为二的区间覆盖。也可贪心从最小值开始使用该文的倍增长度界。每个区间、每个 $j$ 至多容纳原序列 $O(1+\log D)$ 项。再乘至多 $(M+1)^q$ 种下标选择，得到 (3)。$\square$

<a id="english"></a>

# 1758　Bounded algebraic compositions with singular specializations

[Chinese proof](#main) · [Application](1759_a_power_saving_for_algebraically_dependent_triples_in_each_unbalanced_block.md#english)

Use integer polynomials of total degree at most $d\ge2$ and logarithmic coefficient one-norm at most $h\ge1$. A root step requires a nonzero univariate polynomial after specialization at the actual inputs. Neither simplicity nor uniqueness of the root is needed.

**Composition.** Given real parameters $\theta$, take at most $l$ successive root steps using the parameters and previous results. Each output $y$ satisfies $P(\theta,y)=0$ with $P(\theta,Y)\ne0$, total degree at most $d^{C_l}$ and logarithmic norm at most $d^{C_l}(1+h)$. Rational operations with nonvanishing denominator are allowed.

For a step $U(\theta,u_1,\ldots,u_j,Y)$, truncate the defining polynomials of the $u_i$ at their actual degrees after substituting $\theta$. Start with $s+U$ in a new indeterminate $s$ and take successive resultants with these univariate polynomials, eliminating the $u_i$. After substitution the result is a nonzero scalar times the product of $s+U(\theta,\xi_1,\ldots,\xi_j,Y)$ over the Cartesian product of the root multisets. A degree drop in the second argument of a padded Sylvester determinant only contributes powers of a nonzero leading coefficient of the first. Take the formal coefficient of the lowest power of $s$ that is nonzero after substitution. It retains all the nonzero factors, including the one used, and discards identically vanishing branches. For budgets $D,H$ a resultant uses size at most $2D$, degree at most $2D^2$ and logarithmic norm at most $2DH+\log((2D)!)$. Bounded iteration gives the claim.

**Removing two local parameters.** If three values $y_i$ are roots with budgets $d,h$ using $\theta,a,b$ for two further arbitrary real numbers $a,b$, then (2) holds with budgets $d^C,d^C(1+h)$ and no $a,b$ in the relation. Truncate as before and write $A_i$ for the leading coefficients. With $N=1000d^5$ reduce each monomial $\prod_i Y_i^{e_i}$ for $0\le e_i\le N$ to exponents below the individual degrees, multiplying throughout by $(A_1A_2A_3)^N$. Each reduction path takes at most $N$ steps per variable and unused steps are padded by leading coefficients. At most $d^3$ monomials remain. Their coefficients in $\theta,a,b$ have degree at most $3Nd$ and logarithmic norm $O(N(h+\log(2d)))$.

Index rows by remaining monomials and powers of $a,b$ and columns by the original monomials. There are at most $d^3(3Nd+1)^2<(N+1)^3$ rows. At the actual $\theta$ choose a maximal nonvanishing minor, add one column and use the determinantal column relation. Use the corresponding formal determinants as coefficients. The extra column has nonzero coefficient at $\theta$ and the common multiplier is nonzero at the actual parameters. Thus the resulting relation is nontrivial. The polynomial order of the determinants gives the stated budgets.

**Doubling bound.** Allow at most $q$ real parameters in each calculation, from a common list of length $M\ge1$. For fixed $l,q$ a sequence of nonzero output magnitudes successively at least doubling has length at most (3), allowing different indices, polynomials and roots for each value. Fix the indices and use the first claim with resulting budgets $D,H$. In a polynomial $\sum a_iY^i$ at a nonzero root $y$, a second term has magnitude at least $1/D$ times the largest one. Hence $|y|^j$ lies within a factor $D$ of a coefficient ratio in magnitude for some $1\le j\le D$. All coefficients are integer linear forms with entries bounded by $e^H$ on at most $(D+1)^q$ fixed monomials. By [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) and greedy covering, their nonzero ratio magnitudes are covered by $D^{O_q(1)}(1+H)$ intervals of endpoint ratio two. Each interval and $j$ account for $O(1+\log D)$ terms. Multiplying by at most $(M+1)^q$ choices gives (3). $\square$
