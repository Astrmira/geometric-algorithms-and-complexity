# 1603　逐目标半代数支撑的主幂上界只比支撑维数多一

2026-12-25 UTC · 手册第 2 问 · [共同投影的有限纤维](1592_weak_nets_when_each_target_has_its_own_low_dimensional_semialgebraic_support.md#main) · [共同编码的弱网](1523_weak_nets_for_shared_semialgebraic_encodings_have_sharp_parameter_exponent.md#main) · [一维支撑的更强结论](1601_a_uniform_sub_five_thirds_bound_when_each_heavy_sublist_lies_on_its_own_curve.md#main) · [English proof](#english)

<a id="main"></a>
## 1　支撑可以随查询变化

给定固定环境维数 $d$、维数上限 $1\le e<d$、固定的半代数描述复杂度。每份重子表单独落在一个满足这些限制的半代数集上。一张网能刺中全部这些子表的凸包，规模至多
$$
                          O(R^{e+1}\log^C(2R)).
$$
指数 $e+1$ 不随环境维数增长。常数和对数幂可依赖维数和复杂度。与第 1592 篇按物理维数折半的估计取小。例如任意高的固定环境维数中，每个查询各自落在一张二维曲面上时，上界至多是三次乘多对数。下界仍可达到二次。

## 2　同时保留真点和假点

选一次到 $e+1$ 维的线性投影，既保留每个见证上的标号，又不让任何见证之外的输入点误入其投影。把投影分块。若在某个目标下，一整块都落在支撑内，这一块从此可以固定用**任意一个**包含它的见证作共同编码，处理块内所有凸包。混合块只递归到较低的逆密度。两种费用分开，完全包含的块用不着为每个支撑各付一次。

<a id="english"></a>
# One power above the individual support dimension for weak nets

**Abstract.** Suppose the labels defining each heavy hull lie on their own bounded-complexity semialgebraic set of dimension at most $e$. In every fixed ambient dimension we obtain an upper bound with power $e+1$ and a polylogarithmic factor. A common projection preserves all relevant support traces exactly. The proof handles fully contained parts by one common parametrization per part and recurses on parts with mixed membership.

## 1. Two projection observations

Let $X$ be a finite list in $\mathbb R^d$, with repetitions allowed. Each supporting set below has dimension at most $e$, $1\le e<d$, and is defined by a Boolean combination of at most $D$ polynomial sign tests of degrees at most $D$. A supported sublist is one contained in a single such set.

**Lemma 1.** For any finite choice of supports $V$ there is a linear map $\pi$ to $\mathbb R^{e+1}$ such that for all the chosen supports and all labels,
$$
                         x\in V\ \Longleftrightarrow\ \pi x\in\pi V. \tag{1}
$$
The sets $\pi V$ have uniformly bounded semialgebraic complexity.

**Proof.** For $x\notin V$ the pairs $(\pi,y)$ with $y\in V$ and $\pi(y-x)=0$ have dimension at most
$$
                       e+(e+1)(d-1)=(e+1)d-1 .
$$
Indeed on a patch where one coordinate of $y-x$ is nonzero, one column of the matrix is determined by the others. Projecting to the matrix coordinate cannot increase dimension. Avoid these finitely many lower-dimensional sets of matrices. The forward implication is automatic. Elimination with all coefficients as parameters gives the complexity bound, as in [Note 1592](1592_weak_nets_when_each_target_has_its_own_low_dimensional_semialgebraic_support.md#english). $\square$

**Lemma 2.** On a list contained in just one fixed support the unrestricted convex-hull weak-net cost is $O(r^e\log^C(2r))$ at reciprocal threshold $r\ge1$.

**Proof.** Take a projection to $\mathbb R^e$ with finite fibers on the support over the needed labels, by Note 1592. The size of each such fiber is bounded in terms of $d,e,D$. Indeed each of its scalar coordinate projections is a finite set defined by boundedly many polynomial signs of bounded degree. Each value is a root of some nonzero specialized polynomial, as otherwise the membership predicate would persist on an interval. Order the possible points lexicographically over each code. For a fixed index in this order the statement that the corresponding point belongs to a given physical halfspace has bounded semialgebraic complexity in the code variables, by quantifier elimination. This splits the list into a bounded number of pieces where [Note 1523, Theorem 1](1523_weak_nets_for_shared_semialgebraic_encodings_have_sharp_parameter_exponent.md#english) applies. In a heavy sublist some piece contributes a fixed fraction of the required mass. Use the net on that piece at the adjusted threshold. This proves the lemma. $\square$

## 2. Recursion

**Theorem 3.** One set of $O_{d,e,D}(R^{e+1}\log^C(2R))$ physical points pierces the hulls of all supported sublists of size at least $n/R$, $R\ge2$. The exponent $C$ can depend on $d,e,D$. The conclusion includes finitely supported probabilities.

**Proof.** Choose one supporting witness for each relevant sublist. There are finitely many even if the witnesses come from an infinite class. Use Lemma 1 once for this family, and keep the same codes under restriction. At a node with $N$ labels and threshold $K$ write $r=N/K$. Use all labels if $N\le r^{e+1}$ and the classical fixed-dimensional bound for bounded $r$. Otherwise put
$$
                     v=\big\lfloor r^{1/(e+1)}\big\rfloor .
$$
Partition the codes into $O(v^{e+1})$ parts of size at most $2N/v^{e+1}$ with at most $C_1 v^e$ mixed parts for each support. Here mixed means containing labels both in and out of the support. This is the partition lemma in Note 1523 for bounded Boolean combinations of signs on the codes. By (1) the signs of the projected membership predicates suffice, including at singular points and on boundaries.

On every part wholly contained in *some* witness use Lemma 2 at parameter $2r$, choosing a containing witness once for this part. This costs in total
$$
                    O(v^{e+1}r^e\log^C(2r))
                            =O(r^{e+1}\log^C(2r)).                  \tag{2}
$$
Given a target, let $V$ be its assigned witness. If at least $K/2$ of its labels lie in parts wholly in $V$, some such part has at least a $1/(2r)$ fraction of its labels in the target. The net of (2) on that part handles the target, even if it used a different witness.

Otherwise at least $K/2$ target labels lie in the mixed parts for $V$. Recurse on every part at threshold $\lceil K/(2C_1 v^e)\rceil$ when feasible. Some child must have enough target labels. Their support is still $V$. The child ratios are at most $4C_1r/v$ and their $(e+1)$-st powers sum to $O(r^{e+1})$. For large $r$ the maximum ratio is at most $r^{1-1/(2e+2)}$. Thus the depth is $O(1+\log\log(3R))$, and multiplying the constant total power share over those levels costs at most another fixed power of $\log(2R)$. Summing (2) and the terminal costs proves the claim. Use rational approximation on the finite support, keeping every originally eligible mass at least $1/(2R)$, for the weighted version. $\square$

## 3. Scope

Each witness can also cover only a fixed positive fraction of the desired threshold, by rescaling $R$. The extra power in Theorem 3 is the cost of allowing witnesses to change in this argument. It is unnecessary for a single common support, and is smaller for individual curves by [Note 1601](1601_a_uniform_sub_five_thirds_bound_when_each_heavy_sublist_lies_on_its_own_curve.md#english). Theorem 3 is useful when the physical dimension is much larger than $e$. The bound of Note 1592 may be smaller in low physical dimensions. For $e\ge2$ and $d\ge\binom{e+2}2-2$, the single quadratic image in Note 1523 already requires $\Omega_e(R^e)$ points. This leaves a genuine gap for arbitrary varying supports.
