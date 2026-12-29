# 2039　两批横截割线的抽样重构和二次单项式的尺度数

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [弦高](2036_nonconsecutive_secant_injectivity_mds_hypergraph_barriers_and_sector_forests.md#main) · [有序子族](2043_three_column_phase_transition_superdeep_geometric_mean_layering_and_central_projections.md#overlap) · [有限核验](../experiments/handbook_20261223/cramer_seeds_lagrange_isolation_and_tail_manifold.py) · [English proof](#english)

<a id="main"></a>

## 1　抽样前需要哪些数据

平面中有至多 $M$ 个种子候选标号及至多 $M$ 个待恢复点。每个待恢复点 $p$ 给两族无序标号对，每族至少 $D$ 对，族内不交。每对定出一条直线，离 $p$ 的距离至多 $\epsilon_p$。对同一点，任取分属两族的直线，夹角正弦至少为 $\sigma>0$。则能取
$$
          O\!\left(M\min\{1,\sqrt{\log(2M)/D}\}\right)
$$
个公共标号，使每个点都能只用所取标号作出的两线交点 $\widehat p$ 恢复到
$$
                            \|\widehat p-p\|\le 2\epsilon_p/\sigma.
$$

以概率 $\rho=\min(1,\sqrt{4\ln(2M)/D})$ 独立抽标号。若 $\rho<1$，给定族未中任何完整标号对的概率至多 $(1-\rho^2)^D\le(2M)^{-4}$。取并及 Markov 不等式给出所需点数。用单位法向量写交点方程，二阶行列式模至少 $\sigma$，两项误差各乘一个单位向量后相加即得。清分母后，交点坐标的分子次数至多三，分母次数至多二，由齐次叉积直接可见。

例如 $D\gtrsim M^{1-\delta}$ 就得到 $O(M^{(1+\delta)/2}\sqrt{\log(2M)})$。两条边至多共一个标号时，从过同一点的不同行选两枚其他标号自然形成族内不交的对。跨族的角分离及到点距离须另外验证。点数多或全表的方向分散不保证每个点都有这两族。

## 2　一次差与二次积

固定锚点 $p_*$，令 $s_i=(y_i-y_*)/(x_i-x_*)$。只要分母非零，就有
$$
 |\det(p_1-p_*,p_2-p_*)|
        = |x_1-x_*|\,|x_2-x_*|\,|s_2-s_1|.
$$
这个分解允许把固定锚点的最后一项交给一维差图，但须把前两项计入深度。

另一方面，对 $r$ 个实变量，令 $z_i=2^{-W-E\,3^i}$，$1\le i\le r$，$E>0$，$W\ge200 E\,3^r$。则 $z_i z_j$（$i\le j$）有 $r(r+1)/2$ 个不同的负二进对数，均在 $[2W,2.01W]$ 且间隔至少 $E$。这是三进位的唯一性，包括相同下标。因此仅有 $O(\sqrt M)$ 个种子也足以使二次单项式出现 $\Omega(M)$ 个等宽档。该例没有断言这些单项式能同时实现指定关联。

---

<a id="english"></a>

# Sampling two transverse families of secants and counting levels of quadratic monomials

For each of at most $M$ target points assume two families of at least $D$ disjoint pairs within each family, with the distance and transversality bounds in §1. Sample the at most $M$ candidate labels independently with probability $\rho$ there. Unless all are selected, each family fails with probability at most $(2M)^{-4}$. A union bound and Markov's inequality suffice. Intersecting the two recovered lines has error at most $2\epsilon_p/\sigma$ by the unit normal equations. The cross products give coordinate numerators of degree at most three and a denominator of degree at most two. Pair uniqueness can supply disjointness. The local angle and distance hypotheses need separate proofs.

At a fixed anchor, factoring both horizontal differences from a determinant leaves one slope difference. Both factors must be included in a depth computation. In contrast to a linear count, the $r$ numbers in §2 have $r(r+1)/2$ quadratic monomials with depths separated by $E$ in a single narrow relative interval, by uniqueness of ternary digits. This is a limitation on monomial counts alone.
