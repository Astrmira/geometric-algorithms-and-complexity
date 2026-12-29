# 1896　从小多项式值到可反复使用的插值，容许重根和降次

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [有界次合成](1758_bounded_algebraic_compositions_with_singular_specializations.md#main) · [实读数](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#read) · [任意元数](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#main) · [有限核验](../experiments/handbook_20261223/short_relations_and_projective_parameters.py) · [English proof](#english)

<a id="main"></a>

## 1　由局部参数得到整数关系

固定 $r\ge1$。下文短式指总次数 $m^{o(1)}$、系数绝对值之和的对数至多 $m^{\rho+o(1)}$ 的整系数多项式，$\rho\ge0$ 固定。允许对每个有限实例中的全部短式取共同上界。

给出 $r-1$ 个任意实数 $\theta$。若 $r$ 个实数 $u_j$ 各由 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#main) 的单值公式从 $\theta$ 读出，所用式子短、局部量词数有固定界，则存在非零短式
$$
                          Q(u_1,\ldots,u_r)=0                       \tag{1}
$$
不含 $\theta$。同样结论适用于每个 $u_j$ 已是一条短式 $P_j(\theta,U)$ 的根，且该式在给定参数上不是零多项式的情形。

首先消去单值公式的局部变量，投影次序中把 $\theta$ 放在输出之前。按 1894 第 2 节，真值在输出层的每个柱状格上固定。单值性使实际输出只能落在根图上，故可取一个实际非零的 $P_j$。这一步也可把 $\theta$ 固定，直接考察最后一层的根。

将每个 $P_j$ 截到参数代入后真实的次数，首系数写为 $A_j(\theta)$。设各式原总次数至多 $D\ge2$。考虑 $\prod_j U_j^{e_j}$，$0\le e_j\le L$。逐变量按定义式降幂到各自的实际次数以下。统一乘 $\prod_j A_j^L$，得到 $U$ 上至多 $D^r$ 个基单项式，系数为 $\theta$ 上次数至多 $rLD$ 的整式。每个变量每条路径至多 $L$ 次降幂，缺少的因子以 $A_j$ 补齐。若对数范数原上限为 $H\ge1$，所得对数范数至多 $O_r(L(H+\log(2D)))$。

以原单项式为列、基单项式及 $\theta$ 的各幂为行，得整数矩阵，行数至多 $D^r(rLD+1)^{r-1}$。取 $L=(2rD)^{3r}$ 即小于列数 $(L+1)^r$。用最大阶非零子式添一列求出非零整数核向量。矩阵大小为 $D^{O_r(1)}$，各子式对数绝对值上界为 $D^{O_r(1)}(1+H)$。由于实际公分母非零，所得列关系就是 (1)。证明不要求根唯一或参数一般。

若 $u_j$ 与有界的 $t_j$ 各相差至多 $e^{-m^\lambda}$，$\lambda>\rho$，则对任意固定 $\rho<\lambda'<\lambda$ 上述 $Q$ 满足
$$
                         |Q(t_1,\ldots,t_r)|\le e^{-m^{\lambda'}}.   \tag{2}
$$
确实在固定有界盒内，短式及其各一阶导数模至多为 $\exp(m^{\rho+o(1)})$。

<a id="root"></a>

## 2　从归一化残差读出邻近实数

设 $f(X)$ 为实多项式，次数至多 $D=m^{o(1)}$，最大系数模为 $A>0$。若 $|t|\le C$，$|f(t)|/A\le e^{-m^\lambda}$，$\lambda>0$，则对任意固定 $0<\lambda'<\lambda$ 可取一个复根的实部 $u$，使
$$
                                 |u-t|\le e^{-m^{\lambda'}}.         \tag{3}
$$
事实上常数式不可能。将 $f$ 按根 $\zeta_j$ 分解，最大系数模至多为首系数模乘 $\prod_j(1+|\zeta_j|)$。故有一个根满足
$$
             |t-\zeta_j|/(1+|\zeta_j|)\le e^{-m^\lambda/D}.
$$
用 $|\zeta_j|\le C+|t-\zeta_j|$ 即得 (3)。若 $f$ 是短式代入若干实输入所得，则 $u$ 可以按 [1894 第 3 节](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#read) 从输入作单值读取，仍只用短式。

特别地，取短式 $P(T_1,\ldots,T_b,X)$，在实际有界输入 $s$ 上满足
$$
       |P(s,t)|\le e^{-m^\lambda},\qquad
       \max_j |[X^j]P(s,X)|\ge e^{-m^\nu},\qquad
                             \rho<\nu<\lambda.                      \tag{4}
$$
给定有误差的输入 $s'$，若 $\|s'-s\|_\infty\le e^{-m^\mu}$，$\mu>\nu$，则从 $s'$ 仍能用短式单值读出误差至多 $e^{-m^{\mu'}}$ 的 $t$，其中
$$
                          \nu<\mu'<\min(\mu,\lambda).
$$
因为系数及目标处的多项式值变化至多为 $\exp(m^{\rho+o(1)}-m^\mu)$，最大系数模至少留下一半原下界。取 $\mu'$ 和 $\min(\mu,\lambda)$ 间的指数作 (3) 的假设，即得结论。

这一读取只作存在性选择。允许对每次实际得到的近似输入重选根及其符号。选定后，公式对每个参数取值至多有一个输出。没有沿参数变化跟踪某个固定根。

---

<a id="english"></a>

# 1896. Iterating interpolation from small polynomial values in the presence of multiple roots and degree drops

[Bounded composition](1758_bounded_algebraic_compositions_with_singular_specializations.md#english) · [Real readouts](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) · [Arbitrary arity](1897_short_integer_relations_on_fixed_length_row_and_pencil_tuples_at_stretched_exponential_precision.md#english) · [中文](#main)

## 1. Integer relations from local parameters

Fix $r\ge1$. Call an integer polynomial short if its total degree is $m^{o(1)}$ and the log of its coefficient $\ell^1$ norm is at most $m^{\rho+o(1)}$ for fixed $\rho\ge0$. Take uniform bounds over the lists in each finite instance.

Give $r-1$ arbitrary real numbers $\theta$. If $r$ reals $u_j$ each have a single-valued formula of [Note 1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) from $\theta$, using short polynomials and boundedly many local quantifiers, there is a nonzero short polynomial independent of $\theta$ with
$$
                          Q(u_1,\ldots,u_r)=0.                      \tag{1}
$$
This also holds if each $u_j$ is directly a root of some short $P_j(\theta,U)$ nonzero as a polynomial at the given parameters.

First project away the local variables of a single-valued formula, ordering $\theta$ before the output. By Section 2 of Note 1894, truth is fixed on each cylindrical cell at the output level. Uniqueness places the output on a root graph, giving such a $P_j$ nonzero upon specialization. Equivalently one can examine the last stack over the fixed parameters.

Truncate each $P_j$ to its actual degree at those parameters, writing $A_j(\theta)$ for its leading coefficient. Let $D\ge2$ bound the original total degrees. Consider $\prod_j U_j^{e_j}$ for $0\le e_j\le L$. Reduce in each variable by its defining polynomial to powers below the actual degree. With common multiplier $\prod_j A_j^L$ the results use at most $D^r$ basis monomials in $U$ with integer polynomial coefficients of degree at most $rLD$ in $\theta$. Each path uses at most $L$ reductions per variable. Pad missing factors with $A_j$. For initial log norm bound $H\ge1$ the resulting log norms are at most $O_r(L(H+\log(2D)))$.

Take original monomials as columns and basis monomials paired with parameter powers as rows. This integer matrix has at most $D^r(rLD+1)^{r-1}$ rows, less than $(L+1)^r$ columns for $L=(2rD)^{3r}$. Adjoin one column to a maximal nonzero minor to get a nonzero integer kernel vector by minors. The dimensions are $D^{O_r(1)}$, so the log sizes of the minors are bounded by $D^{O_r(1)}(1+H)$. Since the actual common denominator is nonzero, the column relation gives (1). No uniqueness of roots or genericity of parameters is needed.

If each $u_j$ is within $e^{-m^\lambda}$ of bounded $t_j$ with $\lambda>\rho$, then for any fixed $\rho<\lambda'<\lambda$ this gives
$$
                         |Q(t_1,\ldots,t_r)|\le e^{-m^{\lambda'}}.   \tag{2}
$$
Indeed short polynomials and their first derivatives on any fixed bounded box have modulus at most $\exp(m^{\rho+o(1)})$.

## 2. Reading a nearby real from normalized residuals

Let $f(X)$ be real of degree at most $D=m^{o(1)}$ with maximum coefficient modulus $A>0$. If $|t|\le C$ and $|f(t)|/A\le e^{-m^\lambda}$ for $\lambda>0$, then for fixed $0<\lambda'<\lambda$ some complex root has real part $u$ satisfying
$$
                                 |u-t|\le e^{-m^{\lambda'}}.         \tag{3}
$$
A constant is impossible. Factor $f$ over the roots $\zeta_j$. Its maximum coefficient modulus is at most the leading coefficient modulus times $\prod_j(1+|\zeta_j|)$. Thus some root satisfies
$$
             |t-\zeta_j|/(1+|\zeta_j|)\le e^{-m^\lambda/D}.
$$
Use $|\zeta_j|\le C+|t-\zeta_j|$ to obtain (3). When $f$ comes from real inputs substituted into a short polynomial, $u$ has a single-valued readout from those inputs by [Note 1894, Section 3](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english), still using short polynomials.

In particular, take a short $P(T_1,\ldots,T_b,X)$ with bounded actual inputs $s,t$ satisfying
$$
       |P(s,t)|\le e^{-m^\lambda},\qquad
       \max_j |[X^j]P(s,X)|\ge e^{-m^\nu},\qquad
                             \rho<\nu<\lambda.                      \tag{4}
$$
For perturbed inputs $\|s'-s\|_\infty\le e^{-m^\mu}$, $\mu>\nu$, there is still a single-valued readout from $s'$ using short polynomials and recovering $t$ to error at most $e^{-m^{\mu'}}$, where
$$
                          \nu<\mu'<\min(\mu,\lambda).
$$
Indeed the coefficients and the polynomial value at the target change by at most $\exp(m^{\rho+o(1)}-m^\mu)$. The maximum coefficient modulus retains at least half its lower bound. Use an exponent between $\mu'$ and $\min(\mu,\lambda)$ in the hypothesis of (3).

This is an existence statement. For each realized approximate input we may reselect the root and signs. Once selected, the formula has at most one output for each parameter choice. There is no need to track a particular root as parameters vary.
