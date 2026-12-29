# 1846　让临界点线表的每条保留边都有同一幂次的质量

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [两档权重](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#main) · [有限核验](../experiments/handbook_20261223/local_incidence_and_frame_lifts.py) · [English proof](#english)

<a id="main"></a>

## 1　临界图与概率

以下几篇用同一组假设。沿一列 $m\to\infty$，简单二部图的两侧大小均为 $m^{3+o(1)}$，旗数为 $m^{4+o(1)}$，最大度至多 $m^{1+o(1)}$。任取 $u,v$ 个两侧顶点，其间至多有
$$
                        m^{o(1)}((uv)^{2/3}+u+v)                   \tag{1}
$$
面旗。所有次幂误差均一致。以下称这样的序列满足规模条件。关联输入允许只指定部分真关联。

**引理。** 可以在子图上给旗赋概率 $\lambda$，记边缘为 $\mu,\nu$。删去零质量项后，每面旗质量 $m^{-4+o(1)}$，每个顶点质量 $m^{-3+o(1)}$，特别两侧度数均为 $m^{1+o(1)}$。对任意 $[0,1]$ 值测试有
$$
              \int fg\,d\lambda\le
                    \|f\|_{3/2,\mu}\|g\|_{3/2,\nu}+o(1).           \tag{2}
$$
对质量 $a,b$ 的两侧集合 $A,B$ 有
$$
         \lambda(A,B)\le C(ab)^{2/3-o(1)}+m^{-1+o(1)}(a+b) .       \tag{3}
$$
首项的常数 $C$ 绝对。若再任意去掉总质量为 $o(1)$ 的旗，可以修剪后归一化，同时保留 $1-o(1)$ 的原质量及全部结论。

**证明。** 取 $L=\log m,\ 1+\log(2+L)\le F=o(L)$，使规模和 (1) 中的次幂因子均在 $e^{\pm F}$ 范围内。这里给出 [1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#main) 的一种直接截断。置 $F'=\sqrt{FL},\ s=3/2+F'/L,\ U=m^{1/8}$。两侧乘子 $u_i,v_j\in[0,U]$，约束按各侧均匀概率为 $\mathbb E u^s,\mathbb E v^s\le1$，极大化
$$
                     M=m^{-4}\sum_{ij\in E}u_i v_j .
$$
旗质量取 $u_i v_j/(m^4 M)$，故 $M\ge e^{-F}$。取 $b=(F/L)^{1/4}$。任一侧乘子超过 $m^b$ 的旗总质量为 $o(1)$。确实，按乘子作二进分组，将一以下的合为首组。对上端点 $P,Q$ 满足 $PQ\ge m^b$ 的组对，旗质量至多
$$
                 C e^{4F}\big((PQ)^{1-2s/3}+m^{-3/4}\big)
$$
由 (1) 和两个 $s$ 次矩约束得到。因为 $bF'/F\to\infty$，足以对 $O((1+L)^2)$ 组求和。

设左侧有 $N$ 项，固定右侧时记 $L_i=\sum_{j\sim i}v_j$。不可能所有 $L_i>0$ 的项都取满上限，否则与刚证的尾界矛盾。故极值点为 $u_i=\min(U,c L_i^{1/(s-1)})$，常数 $c$ 使 $s$ 次矩等于一。该式由逐项极大化 $L_i u_i-\lambda_0 u_i^s$ 再调 $\lambda_0>0$ 得到。因此存在 $0<q\le1$，使原边缘满足 $N\mu_i\ge q u_i^s$，在 $u_i<U$ 时取等。上限处的总旗质量为 $o(1)$，故 $q=1-o(1)$。右侧同理。

乘子低于 $m^{-b}$ 的一侧质量至多 $m^{-bs}$。保留 $[m^{-b},m^b]$ 范围内的顶点。这时 $M\le m^{o(1)}$，因为所留旗占 $1-o(1)$ 质量。保留边与所用的原边缘质量有引理所需的两面界。对支撑在保留顶点上的 $[0,1]$ 值测试 $f$，把 $uf$ 除以
$$
                    q^{-1/s}\|f\|_{s,\mu}+m^{-1/16}
$$
即可同时满足乘子上限和矩约束。两侧同做，由极大性可用两个除数之积上估 $\int f g\,d\lambda$。这给出 (2)，它对原律也成立，因为删去的总质量为 $o(1)$。对原边缘质量均至少 $m^{-1/32}$ 的集合，其所留旗质量至多 $2(ab)^{1/s}$。

若某个顶点剩余的条件质量低于一半，就删去它，直到稳定。设任意初始去边的损失为 $z=o(1)$，包括前述截尾。前缀的两侧删除质量和为 $w$ 时，已删顶点间的原旗质量至少 $w/2-z$，因为初始以外损失的旗只在较晚删除的端点收费。由 (2) 上界为 $(w/2)^{4/3}+o(1)$。每项质量 $o(1)$，所以 $w$ 不可能越过任一充分小的固定正数。归一化后保留顶点的边缘与初始值相差至多常数因子。于是两集合质量均至少 $m^{-1/64}$ 时得到 (3)。否则直接用 (1) 和逐项权界，首项的 $m^{o(1)}$ 可吸入 $(ab)^{-o(1)}$。再次修剪的证明相同。$\square$

## 2　两个推论

若 $A_i$ 两两不交，$B_i$ 也两两不交，且 $\nu(B_i)\le b$，则
$$
                   \sum_i\lambda(A_i,B_i)
                         \le C b^{1/4}+m^{-1+o(1)}.                 \tag{4}
$$
事实上 (3) 中首项可放宽到指数 $5/8$，再用 Hölder 和 $\sum \nu(B_i)^{5/3}\le b^{2/3}$。这允许一侧的标号去预测另一侧的标量，见 [1847](1847_uniform_spread_of_incidence_drawings_without_local_degree_bounds.md#main)。

对任一固定 $a_0>0$，若 $\mu(A)=a_0$ 且每个 $i\in A$ 的邻居全在 $B$，则 $a_0\le(a_0\nu(B))^{2/3}+o(1)$。特别 $\nu(B)\ge\sqrt{a_0}-o(1)$。若只知 $\lambda(A,B)\ge c\mu(A)$，则在 $\mu(A)$ 有固定正下界时，$\nu(B)\ge c^{3/2}\sqrt{\mu(A)}-o(1)$。两条均直接用 (2)。

---

<a id="english"></a>

# Flag probabilities with uniform exponents on near-extremal incidence graphs

## 1. Size assumptions

Consider simple bipartite graphs with $m^{3+o(1)}$ vertices on each side, $m^{4+o(1)}$ flags and maximum degree $m^{1+o(1)}$, along $m\to\infty$. Suppose that every rectangle on $u,v$ vertices has at most
$$
                      m^{o(1)}((uv)^{2/3}+u+v)                     \tag{1}
$$
flags, with uniform exponent errors. Below these will be the size assumptions. We allow subgraphs of a geometric incidence relation.

**Lemma.** A subgraph admits a flag probability $\lambda$ with marginals $\mu,\nu$ such that after dropping null labels, each flag has mass $m^{-4+o(1)}$ and each vertex has mass $m^{-3+o(1)}$. In particular all remaining degrees are $m^{1+o(1)}$. Uniformly for tests in $[0,1]$,
$$
              \int fg\,d\lambda\le
                    \|f\|_{3/2,\mu}\|g\|_{3/2,\nu}+o(1).           \tag{2}
$$
For sets $A,B$ of masses $a,b$ we have, with an absolute $C$,
$$
         \lambda(A,B)\le C(ab)^{2/3-o(1)}+m^{-1+o(1)}(a+b) .       \tag{3}
$$
After any further removal of flags of total mass $o(1)$, one can trim and normalize, retaining $1-o(1)$ original mass and all the assertions.

**Proof.** Take $L=\log m,\ 1+\log(2+L)\le F=o(L)$ bounding the logarithmic losses in the sizes and (1). We use a direct truncation variant of [Note 1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#english). Put $F'=\sqrt{FL},\ s=3/2+F'/L,\ U=m^{1/8}$. Choose multipliers $u_i,v_j\in[0,U]$ with $\mathbb E u^s,\mathbb E v^s\le1$ in the respective uniform measures, maximizing
$$
                      M=m^{-4}\sum_{ij\in E}u_i v_j .
$$
Assign mass $u_i v_j/(m^4 M)$ to each flag. We have $M\ge e^{-F}$. Take $b=(F/L)^{1/4}$. The flags touching multipliers above $m^b$ have total mass $o(1)$. Indeed split both lists dyadically, grouping values below one together. For upper endpoints $P,Q$ with $PQ\ge m^b$ the mass of the class pair is at most
$$
                 C e^{4F}\big((PQ)^{1-2s/3}+m^{-3/4}\big)
$$
by (1) and the two $s$-moment bounds. Since $bF'/F\to\infty$ this suffices to sum over $O((1+L)^2)$ pairs.

For $N$ left labels fix the right multipliers and let $L_i=\sum_{j\sim i}v_j$. If all positions with $L_i>0$ were capped this would contradict the tail bound. Thus $u_i=\min(U,c L_i^{1/(s-1)})$ with $c$ making the $s$-moment one. Indeed maximize $L_i u_i-\lambda_0 u_i^s$ term by term and adjust $\lambda_0>0$. Hence for some $0<q\le1$ the original marginals satisfy $N\mu_i\ge q u_i^s$, with equality below the cap. The total mass at the cap is $o(1)$, so $q=1-o(1)$. The right side is identical.

Multipliers below $m^{-b}$ have total marginal mass at most $m^{-bs}$. Retain multipliers in $[m^{-b},m^b]$. Then $M\le m^{o(1)}$ since the retained mass is $1-o(1)$. Retained flag masses and original marginal masses of retained vertices satisfy both power bounds. For a $[0,1]$ test $f$ supported on retained vertices, dividing $uf$ by
$$
                    q^{-1/s}\|f\|_{s,\mu}+m^{-1/16}
$$
meets both the cap and the moment constraint. Do this on both sides. Extremality bounds $\int f g\,d\lambda$ by the product of the divisors. This gives (2), also for the original law since the removed mass is $o(1)$. For original marginal masses at least $m^{-1/32}$ on both sides the retained flag mass is at most $2(ab)^{1/s}$.

Iteratively delete any vertex with less than half its original conditional mass remaining. Write $z=o(1)$ for all initial flag losses including truncation. At combined deleted marginal mass $w$ the original mass between the deleted sides is at least $w/2-z$, since except for initial losses a flag is charged only at its later deleted endpoint. Its upper bound is $(w/2)^{4/3}+o(1)$ by (2), also valid before truncation. Each vertex has mass $o(1)$, so $w$ cannot cross any sufficiently small fixed positive number. After normalization each retained marginal is comparable to its original value. This proves (3) for masses both at least $m^{-1/64}$. Otherwise apply (1) with the individual mass bounds and absorb the $m^{o(1)}$ in its mixed term into $(ab)^{-o(1)}$. The same trimming argument applies again. $\square$

## 2. Consequences

For disjoint $A_i$ and disjoint $B_i$ with $\nu(B_i)\le b$,
$$
                   \sum_i\lambda(A_i,B_i)
                         \le C b^{1/4}+m^{-1+o(1)}.                 \tag{4}
$$
We may lower the mixed exponent to $5/8$ in (3), then use Hölder and $\sum \nu(B_i)^{5/3}\le b^{2/3}$. This will apply to scalar predictions in [Note 1847](1847_uniform_spread_of_incidence_drawings_without_local_degree_bounds.md#english).

If $\mu(A)$ stays bounded below and all neighbors of $A$ lie in $B$, then $\nu(B)\ge\sqrt{\mu(A)}-o(1)$ by (2). More generally $\lambda(A,B)\ge c\mu(A)$ then implies $\nu(B)\ge c^{3/2}\sqrt{\mu(A)}-o(1)$.
