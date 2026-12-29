# 2069　双线性步的次数代价可相加，两端允许夹杂非线性步

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [结式的非消失](2067_nonvanishing_compositions_of_bivariate_relations_at_product_cost.md#main) · [短段内的球](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#main) · [有限核验](../experiments/handbook_20261223/symbolic_chains_and_dyadic_ranks.py) · [English proof](#english)

<a id="main"></a>

## 1　只对两端次数相乘

沿用 [2067](2067_nonvanishing_compositions_of_bivariate_relations_at_product_cost.md#main) 的记号，令
$$
 d=\max_i d_i,\quad b_i=\max(1,\deg_X P_i,\deg_Y P_i),\quad
 G_j=\prod_{i\le j} b_i,\qquad B_*=2ldG_l .
$$
**命题。** 该篇引理中 $B$ 可全部换成 $B_*$。特别地，如果每步都是
$$
        P_i(V,X,Y)=a_i(V)XY+b'_i(V)X+c_i(V)Y+e_i(V),               \tag{1}
$$
则 $B_*=2ld$。中心变量 $V$ 上的次数只进 $d$。允许步与步之间任意改变四个整系数多项式，乃至在实际数据上出现降次。

**证明。** 同 2067 选择不可约因子。遇到单端式已经完成，否则各步在两端都有正次数，且取结式时没有恒零纤维。设前 $j-1$ 步合成的末端次数为 $s$，第 $j$ 步因子的首端次数为 $r$。Sylvester 行列式每项用 $r$ 个旧系数和 $s$ 个新系数。末端次数因此归纳地至多 $G_j$，即 $s\le G_{j-1}$，而 $r\le b_j$。总次数满足
$$
              D_j\le rD_{j-1}+sd\le jdG_j .
$$
两处误差和高度都如 [2067 第 2 节](2067_nonvanishing_compositions_of_bivariate_relations_at_product_cost.md#error) 统一估计，这次在每步沿用同一个增益 $\exp(E/B_*)$。令 $h_0$ 为对各初始因子的共同预算，可取 $(2d)^{O(1)}H$，因 $B_*\ge d$。令 $h_j$ 为合成后的两种对数预算，则可取 $h_1=h_0$ 及
$$
 h_j=r h_{j-1}+s h_0+
    C_A\big(rD_{j-1}+sd+(r+s)\log(2(r+s))\big).
$$
各排列项对旧式求值只用至多 $r$ 行，对新式只用至多 $s$ 行。第一列所用的额外幂也不超过 $r+s$。将上式除以 $G_j$，旧归一预算的系数至多一，每步所加至多 $h_0+O_A(jd+\log(2B_*))$。至多 $l$ 步的和仍在 $B_*^{O(1)}H$ 内。$\square$

<a id="paths"></a>

## 2　低双次数的边可以走固定正幂步

在 [2068](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#main) 的图上可作下述替换。仍有 $\nu,\sigma,\sigma_0>0$，每条用到的边总次数允许 $d_i\le m^\nu$。在定理的球内，可沿任何满足
$$
                   l\le m^\nu,\qquad \prod_{i=1}^l b_i\le m^\nu    \tag{2}
$$
的路径到达终点。包括零步。特别是 (1) 型边允许连走 $\lfloor m^\nu\rfloor$ 步。其它结论不变。

事实上，先用第 1 节代替 2067 原来的费用，其单旗预删和读根结论仍成立。若存在 $\nu,\sigma\downarrow0$ 的反例，取 2068 选出的互不交球。在同一组内接起最多四条 (2) 的路径，反向使用不改变 $b_i$。总长至多 $4m^\nu$ 步，$B_*\le 8m^{6\nu}=m^{o(1)}$，符合 [2068 式 (4)](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#group) 的全部预算，证明不变。这里无需将两项限制编码成单一的距离。

**一个直接例子。** 若 $x'-x$ 与分子、分母各至多 $m^\rho$ 位的有理数相差至多 $e^{-m^\theta}$，则给出了 (1) 型的边。将 $\rho$ 略增但仍小于 $\theta$ 吸收对数预算，清分母后按最大系数模归一，误差不增加。也可逐边换成关于中心的不同分式线性关系，只要满足 [2068 式 (1)](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#main)。

---

<a id="english"></a>

# Additive cost for bilinear steps interspersed with nonlinear relations

## 1　Products only for the degrees at the two ends

With the notation of [2067](2067_nonvanishing_compositions_of_bivariate_relations_at_product_cost.md#english), put
$$
 d=\max_i d_i,\quad b_i=\max(1,\deg_X P_i,\deg_Y P_i),\quad
 G_j=\prod_{i\le j} b_i,\qquad B_*=2ldG_l .
$$
**Proposition.** The lemma there holds with $B_*$ throughout in place of $B$. In particular if each step has the form
$$
        P_i(V,X,Y)=a_i(V)XY+b'_i(V)X+c_i(V)Y+e_i(V),               \tag{1}
$$
then $B_*=2ld$. The degree in the center variables $V$ enters only through $d$. The four integer polynomials may change arbitrarily at each step and degrees may drop at the actual inputs.

**Proof.** Select irreducible factors as in 2067. A one-ended factor finishes the argument. Otherwise both end degrees are positive and the resultants have no identically zero fibers. Let $s$ be the final degree after the first $j-1$ steps and $r$ the initial degree of the new factor at step $j$. Each term of the Sylvester determinant uses $r$ old coefficients and $s$ new ones. By induction the final degree after step $j$ is at most $G_j$, so $s\le G_{j-1}$ and $r\le b_j$. The total degree satisfies
$$
              D_j\le rD_{j-1}+sd\le jdG_j .
$$
Control errors and coefficient heights together as in Section 2 of [2067](2067_nonvanishing_compositions_of_bivariate_relations_at_product_cost.md#english), keeping the same gain $\exp(E/B_*)$ at each step. Take a common budget $h_0=(2d)^{O(1)}H$ for the initial factors since $B_*\ge d$. For the simultaneous log budgets after composition take $h_1=h_0$ and
$$
 h_j=r h_{j-1}+s h_0+
    C_A\big(rD_{j-1}+sd+(r+s)\log(2(r+s))\big).
$$
Each permutation term uses at most $r$ rows of old evaluations and $s$ rows of new ones. The extra power on the first column is at most $r+s$. After division by $G_j$ the previous normalized budget has coefficient at most one, and the new contribution is at most $h_0+O_A(jd+\log(2B_*))$. Summing at most $l$ times stays within $B_*^{O(1)}H$. $\square$

## 2　A positive power of the scale in steps of low bidegree

In the graph of [2068](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#english) the following replacement is valid. There are still $\nu,\sigma,\sigma_0>0$. Allow total degree $d_i\le m^\nu$ on each edge used. A ball in the theorem may reach an endpoint by any path satisfying
$$
                   l\le m^\nu,\qquad \prod_{i=1}^l b_i\le m^\nu .    \tag{2}
$$
Include the start. In particular one may take $\lfloor m^\nu\rfloor$ consecutive steps of type (1). All other conclusions continue to hold.

Indeed use the cost of Section 1 instead of the original cost in 2067. The preliminary deletion and root reading still work. For counterexamples with $\nu,\sigma\downarrow0$, choose disjoint balls as in 2068. Concatenating at most four paths from (2) in one group, reversal preserves each $b_i$. There are at most $4m^\nu$ steps, with $B_*\le8m^{6\nu}=m^{o(1)}$. This meets all budgets of Eq. (4) in [2068](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#english). No single metric encoding both restrictions is needed.

**Example.** If $x'-x$ lies within $e^{-m^\theta}$ of a rational with numerator and denominator of at most $m^\rho$ bits each, it gives an edge of type (1). Increase $\rho$ slightly while keeping it below $\theta$ for the log budget. Clearing the denominator and normalizing by the largest coefficient does not increase the error. Different fractional linear relations in the center variables can also be used on each edge, subject to Eq. (1) of [2068](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#english).
