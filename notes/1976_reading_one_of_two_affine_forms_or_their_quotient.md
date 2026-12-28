# 1976　两个仿射读数，至少能读到其中一个或它们的比值

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [两端偏导](1974_two_endpoint_taylor_tables_give_a_length_or_a_direction.md#main) · [消元](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate) · [编码分割](1591_weak_nets_with_different_algebraic_readings_for_each_heavy_sublist.md#english) · [参数锥](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [有限核验](../experiments/handbook_20261223/endpoint_steps_and_pure_derivatives.py) · [English proof](#english)

<a id="main"></a>

## 1　局部结论和各项费用

设 $d=t+k,\ t\ge1,\ k\ge2$。给一张有 $n$ 个标号的 $d$ 维实点表，一份门槛 $K$，比值 $R=n/K$。固定
$$
                     (d-2)/d<\beta<1 .
$$
取充分大的全维分割基数 $b$，以后所有节点多项式的次数上限 $B$ 只依赖 $b,d$。全维分割在满足 [1379 第 5 节](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 一般位置要求的工作表上进行。投影可以有重合标号。

任给 $\eta>0$，有固定深度 $J$、常数 $\lambda,\mu>0$。给定 $r,s\ge2$，假定 $n\ge\max(b^{dJ},r^t)$。可在未知目标与未知仿射函数给出以前，制备以下子表。记 $N'$ 为子表大小，$K'$ 为其门槛。计数常数可依赖 $d,b,\beta,\eta$。

| 子表 | 数量上限 | $N'/K'$ 上限 |
|---|---:|---:|
| 全维叶 | $(C_d b^d)^J$ | $2R/b^{dJ(1-\beta)}$ |
| 投影分割 | $O(r^t)$ | $2R/(\lambda r)$ |
| 参数锥的例外 | $O(s^{2k}\log^{O_d(1)}(2s))$ | $R/(\mu s)$ |

表中对数的指数只需依赖 $k$。此外有 $(rs)^{O(1)}$ 份正读数表，每份在每个标号上可列出有限多个数，长度有与 $n,r,s$ 无关的界。允许空项。

**定理。** 若目标 $S$ 在每个子表中少于其门槛，则对任意两个线性部分独立的仿射函数 $g,h$，能选一份读数表和一组至多 $L$ 个正单位，使除至多 $\eta K$ 个标号外，每个 $x\in S$ 满足 $g(x)h(x)\ne0$ 时，
$$
                 |g(x)|,\quad |h(x)|,\quad |g(x)/h(x)|               \tag{1}
$$
中至少一个在因子 $C$ 内等于本标号的一个读数乘一个单位。三项的选择及表内下标均可逐标号变化。若只用第三项，能在两个端点各自的表中分别读它。

**$L,C$ 只依赖 $d,b$，不依赖 $\eta,J,r,s$。** 每个标号的表内项数可以依赖 $\eta,J$。这两个界的顺序不同。先按 $L,C$ 选有序组的数目与分离倍率，得到每组的质量比例后，仍可把 $\eta$ 选得更小。

<a id="avoid"></a>

## 2　先避开余维二的平坦子空间

用 [1379 第 5 节](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 的全维树，叶门槛 $\lceil K/b^{d\beta J}\rceil$。仿射平坦子空间 $Z=\{g=h=0\}$ 至多实现 $(C_d b^{d-2})^J$ 份严格符号路径。若某多项式在 $Z$ 上恒零，该节点没有完整的严格路径可用。在 $S$ 内，具有这些路径的标号合计少于
$$
                   (C_d b^{d-2-d\beta})^J K\le \eta K/3 .
$$
这里先取 $b$ 再取 $J$。对其他标号用 [1975 第 2 节](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate)，对每种坐标排列和树中每条路径预列全部两端 Taylor 系数。表项的种类数可随 $J$ 增长，但每项的次数只依赖 $d,b$。下面分别读这两批系数的绝对值。

<a id="common"></a>

## 3　零端的全部系数共用同一份单位表

零端是一族
$$
                         Q_j(a,\Theta)
$$
的读数，其中 $a$ 是 $t$ 维投影，$\Theta$ 包含 1975 的 $L,B,U$ 的全部实参数，$j$ 遍历所有路径及测试。对每种坐标排列单独办理。把关于 $\Theta$ 的所有所需单项式列为向量 $z(\Theta)$，长度 $D_0=O_{d,b}(1)$。

用 [1591 第 2 节](1591_weak_nets_with_different_algebraic_readings_for_each_heavy_sublist.md#english) 在投影中作 $O(r^t)$ 部的分割，每部至多 $2n/r^t$ 项，各取一个代表。任一所需次数以内的投影多项式，在至多 $O_{d,b}(r^{t-1})$ 个部内三值符号不恒定。递归门槛取 $\lceil\lambda K/r^{t-1}\rceil$。

在 $\mathbb R^{D_0}$ 中取**全部**代表和**全部** $j$ 所给的线性测试，另加坐标形式。对 $z(\Theta)$ 的符号闭锥，用零号指定等式。它不含直线，极射线由 $D_0-1$ 个独立测试取零给出。故可在 $r^{O(1)}$ 个候选向量中取至多 $D_0$ 个，有
$$
                  z(\Theta)=\sum_{\ell}\alpha_\ell w_\ell,\qquad
                              \alpha_\ell>0 .
$$
同一代表和同一测试上的各项不会出现严格异号。对每个选中的 $w_\ell$、每个 $j$，由投影分割把这一结论延至各标号，合计排除 $O_{d,b,J}(r^{t-1})$ 个部。取 $\lambda$ 充分小，排除的目标标号少于 $\eta K/3$。每个非零值的最大项在因子 $D_0$ 内读出其模。所有测试共用 $\alpha_\ell$，而不是每个 $j$ 新增一组单位。

<a id="cones"></a>

## 4　标号端只用 $2k$ 个数

标号端的全部测试有形式 $T_j(x,B,U)$。将 $B,U$ 的定次单项式列作为像，向量长度 $D_1=O_{d,b}(1)$，多项式函数增长指数至多 $2k$。一份标号出现多次时，按测试数目保留重数。设每个标号至多有 $A$ 项，补零到恰有 $A$ 项，$A$ 可以依赖 $J$。

对 $An$ 项同时用 [1379 引理 3](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english)，分辨率取 $As$。锥数满足第 1 节的上界。每锥把有例外测试的原标号收在一份子表，至多 $n/s$ 项，门槛 $\lceil\mu K\rceil$，取 $\mu\le\eta/3$。实际参数只要选一个锥，其生成元组合系数又是所有路径和测试共用的一份单位表。生成元个数、最大项比较倍数只依赖 $D_1$。两端均可列入对所有可能测试、所有生成元的数值，不需要预知该标号将使用哪条方程。

用 [1974](1974_two_endpoint_taylor_tables_give_a_length_or_a_direction.md#main) 取 $\epsilon=1/4$。把两表内正数的商及式 (2) 所需的小整数倍列入输出，单位取对应两份单位之商。$L,C$ 因而只依赖 $d,b$。每个标号的测试选择仅改变它在表内使用的位置。候选向量组和锥的选择数相乘仍为 $(rs)^{O(1)}$。三项例外数相加即得定理。$\square$

<a id="scope"></a>

## 5　一般位置、几个函数与归纳指数

全维树可对任意有限表先在一般位置上作。若只需有限多个原目标和各自给定的函数，可以直接对工作表在扰动后应用定理。若要使第 1 节对未扰动表的所有函数同时成立，需要注意重合标号。对每个节点的全维分割，可先把多项式取到不在任何原标号处为零，再在其严格符号类中对原标号递归，前提是能保持所述大小界。对一般重复输入这一步未必可行。因此第 1 节的全维计数按一般位置工作表解释。投影部分单独允许重复编码。一般凸集弱网的应用中，可在一般位置全表上完成整个有限目标构造，再依 1379 第 12 节作空交保持的转移。

固定个函数对可同时办理，把 $\eta$ 除以函数对的数目并合并所选的表。如果需令有序系统的线性部分任两行独立，可在有限个严格比较上对仿射函数作任意小的一般扰动。对 $p>\max(d/2,t,2k)$，可取
$$
                      (d-2)/d<\beta<1-1/p .
$$
先按 $p,\beta$ 固定 $b$，再增大 $J,r,s$，上表各类子问题的比值 $p$ 次幂之和可小于 $R^p$ 的任意指定正比例。取 $t=d-k$ 可令 $\max(d/2,t,2k)$ 在 $2d/3$ 附近。例如 $d=9,\ t=6,\ k=3$ 时门槛为六。**这里的指数只计子表，未给出相同指数的一般弱网上界。** 两个未读行可能同时只给出比值。

---

<a id="english"></a>

# Two affine forms yield an absolute reading or a quotient

## 1. Local assertion

Let $d=t+k$ with $t\ge1$, $k\ge2$. Use $n$ labels in general position for the full partition of [Note 1379](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english), threshold $K$ and ratio $R=n/K$. Take $(d-2)/d<\beta<1$ and a sufficiently large fixed full partition base $b$. Its node degrees are bounded in terms of $d,b$.

For any $\eta>0$ there are a depth $J$ and positive constants $\lambda,\mu$. Given $r,s\ge2$ with $n\ge\max(b^{dJ},r^t)$, preselect the following sublists. A sublist of size $N'$ has threshold $K'$. Constants may depend on $d,b,\beta,\eta$.

| Sublists | Number | Bound for $N'/K'$ |
|---|---:|---:|
| Full leaves | $(C_d b^d)^J$ | $2R/b^{dJ(1-\beta)}$ |
| Projected parts | $O(r^t)$ | $2R/(\lambda r)$ |
| Cone exceptions | $O(s^{2k}\log^{O_d(1)}(2s))$ | $R/(\mu s)$ |

Also preselect $(rs)^{O(1)}$ tables of positive numbers, each giving a bounded list per label, possibly empty. Its length may depend on $J,\eta$.

**Theorem.** If a target $S$ stays below the thresholds of all sublists, then for every two affine functions $g,h$ with independent linear parts one may choose one table and at most $L$ common positive units. Outside at most $\eta K$ labels of $S$, wherever $g(x)h(x)\ne0$, at least one of
$$
                           |g(x)|,\ |h(x)|,\ |g(x)/h(x)|
$$
is within a factor $C$ of a listed number at the label times a unit. In the direction alternative alone the quotient is available from both endpoint tables separately. The choice may vary with the label.

**Both $L$ and $C$ depend only on $d,b$.** In particular they are independent of the depth and the allowed loss. This permits choosing the number and separation of ordered groups before fixing the loss.

## 2. Avoiding a flat

Use the full tree of Note 1379 with leaf threshold $\lceil K/b^{d\beta J}\rceil$. The flat $g=h=0$ realizes at most $(C_d b^{d-2})^J$ strict paths. A polynomial identically zero there admits no complete strict path through that node. The total number of target labels on those paths is less than
$$
                    (C_d b^{d-2-d\beta})^J K\le\eta K/3.
$$
Fix $b$ before $J$. For each coordinate permutation precompute all Taylor tests of [Note 1975, Section 2](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate) on all paths. Individual degrees are bounded in terms of $d,b$ alone.

## 3. Common units at the zero end

Write the zero-end tests as $Q_j(a,\Theta)$ with $a$ the $t$-dimensional projection and $\Theta$ the full parameter list $L,B,U$ from Note 1975. Use all required monomials of $\Theta$ as one vector of length $D_0=O_{d,b}(1)$. By [Note 1591, Section 2](1591_weak_nets_with_different_algebraic_readings_for_each_heavy_sublist.md#english) partition into $O(r^t)$ parts of size at most $2n/r^t$, each with one representative. Any bounded-degree polynomial sign is nonconstant on at most $O_{d,b}(r^{t-1})$ parts. Take threshold $\lceil\lambda K/r^{t-1}\rceil$.

Use the linear tests for all representatives and all $j$ together with the coordinate forms. The weak sign cone with equalities at zeros is pointed. Its extreme rays have $D_0-1$ independent tight tests, so the actual monomial vector is a positive combination of at most $D_0$ vectors from an $r^{O(1)}$ menu. At every representative and test the summands have compatible signs. Apply the projection bound to every selected ray and test, losing $O_{d,b,J}(r^{t-1})$ parts. For small fixed $\lambda$ the lost target count is below $\eta K/3$. A largest summand gives the modulus within a factor $D_0$. The same combination coefficients serve all tests, even if different labels use different paths.

## 4. Only $2k$ unknowns at the label end

The label-end tests are $T_j(x,B,U)$ in the $2k$ entries of $B,U$. Their joint monomial vector has length $D_1=O_{d,b}(1)$ and polynomial growth exponent at most $2k$. Pad to $A$ tests per label with zeros, allowing $A$ to depend on depth. Use [Note 1379, Lemma 3](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) on the $An$ tests at resolution $As$. Each cone has at most $n/s$ original labels with an exceptional test. Use one sublist per cone at threshold $\lceil\mu K\rceil$ with $\mu\le\eta/3$. The actual parameter uses one cone. The bounded number of coefficients of its generators serves all paths simultaneously.

Apply [Note 1974](1974_two_endpoint_taylor_tables_give_a_length_or_a_direction.md#main) with $\epsilon=1/4$. Take quotients of positive entries and the bounded integer multiples required there, and quotients of units. The number of units and comparison factor depend only on $d,b$. All selections multiply to $(rs)^{O(1)}$ table choices. Adding the three losses proves the theorem. $\square$

## 5. Scope

The full tree here uses general position. Repeated projected codes are allowed. General inputs for weak nets can be handled by completing a construction on perturbed working lists and then preserving empty intersections as in Section 12 of Note 1379. The assertion for all forms on an unperturbed general repeated list is not needed or claimed. A fixed number of pairs can be tested simultaneously by dividing $\eta$ by their count. For finitely many strict ordered comparisons one may perturb affine forms to have pairwise independent linear parts.

For $p>\max(d/2,t,2k)$ take $(d-2)/d<\beta<1-1/p$. Choose $b$ sufficiently large, then $J,r,s$ sufficiently large in that order. The sum of the child ratios to power $p$ can be made arbitrarily small compared with $R^p$. For $d=9,t=6,k=3$ the threshold is six. This is a charge for the sublists only. It does not prove the corresponding general weak-net exponent, since two unread rows may supply only a quotient.
