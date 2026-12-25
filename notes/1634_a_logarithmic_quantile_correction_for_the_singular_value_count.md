# 1634　只改分位数的对数项，给出无隐含小幂的谱维数界

2026-12-25 UTC · 手册第 2 问的关联计数 · [定量算子](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#main) · [原分位数递推](1551_two_probability_ranges_and_near_quadratic_logarithmic_spectral_dimension.md) · [English proof](#english)

<a id="main"></a>
## 1　计数

沿用 [前篇](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#main) 的 $T_*,m,L,s,F$ 和原边缘空间。对 $1/3\le\theta\le2/3$ 一致地有
$$
       \#\{i:\sigma_i(T_*)\ge\theta\}
           \le C L^{2\log(1/\theta)/\log(1/(s-1))}.                 \tag{1}
$$
在 $\theta=1/2-C_1 F/L$ 处，固定 $C_1>0$，右端至多
$$
                  C L^2\exp\big(C_2(F/L)\log L\big).
$$
特别地，$F=O(L/\log L)$ 时有真正的 $O(L^2)$。$C$ 在 (1) 中与 $\theta,s$ 无关。每个固定阶的范数在这些奇异子空间上一致有界。

## 2　边界指数

用 $t$ 表示集合概率倒数的对数。若按固定的 $\beta>s-1$ 把分位数从 $t$ 推到 $\beta t$，维数会多一个幂。现在推到 $(s-1)t+C\log t$。原先在极小集合上的粗估计已经够把这一步的误差控制为常数。走到固定区间时，所多走的步数也只是绝对常数。

<a id="english"></a>
# A logarithmic correction in the quantile recursion for singular functions

**Abstract.** A two-range estimate on the rectangle masses of a positive operator gives a singular value count with the precise exponent for its stronger range. We shift logarithmic probability by an additive logarithm at each step. At the half singular value this gives a quadratic logarithm when the logarithmic density loss is at most a constant times $\log m/\log\log m$.

## 1. A bound on evaluation

Use the operator and original marginals of [Note 1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md). In particular $L=\log m$, $r=7/4$ and $s=3/2+C_0 F/L<8/5$ eventually. Constants below are uniform for $1/3\le\theta\le2/3$.

**Theorem 1.** Each unit vector in the left or right singular subspace at values at least $\theta$ has bounded norm of every fixed finite order, with a constant for that order. Also
$$
        \#\{i:\sigma_i(T_*)\ge\theta\}
             \le C L^{2\log(1/\theta)/\log(1/(s-1))}.              \tag{1}
$$

*Proof.* Any unit vector $f$ in either space equals $T_* g/\theta$ or $T_*^*g/\theta$ for an opposite-side vector of norm at most one in the other space. This follows by inversion on the given singular values. The contractions of [Section 4](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md) prove the fixed moment statement by iteration.

Let $Q(t)$ be the largest average of $|f|$ on a set of mass $e^{-t}$ over the two unit balls under discussion. Split atoms by independent uniform variables on the two sides where needed. The set inequalities continue to hold for such sets by using the conditional fractions in (3) and (4) of the preceding proof. First,
$$
                              Q(t)\le C(1+t)^C .                     \tag{2}
$$
Indeed the same contractions give $\|f\|_{2(4/3)^j}\le3^j$ for every $j\ge0$, so use the first such exponent at least $1+t$. For $t\ge\delta L/2$, down to mass $m^{-5}$, we will also use the following reduction. Fix $\beta_0\in(r-1,1)$ and then a fixed $q$ with $(1+\beta_0)(1-1/q)>r$. In the formula for $f$ split $|g|$ at its top mass $e^{-\beta_0 t}$. Outside this set it is at most $Q(\beta_0 t)$. On the product of the original set with the top set use Hölder, the $q$-norm bound and the $r$-estimate on rectangles. This gives
$$
                         Q(t)\le\theta^{-1}Q(\beta_0 t)+C             \tag{3}
$$
for all $t$. Only constantly many steps are needed from $5L$ to $\delta L/2$.

## 2. The sharper recursion

For $t_0\le t\le\delta L/2$ put
$$
             a=s-1,\qquad t'=a t+K\log t ,
$$
where $K$ is a large absolute constant and $t_0$ is then taken large enough that $t'\le 4t/5$. We claim
$$
                         Q(t)\le\theta^{-1}Q(t')+C .                 \tag{4}
$$

As before the part outside the top mass $e^{-t'}$ costs at most the displayed first term. In decreasing order of $|g|$ use rank intervals $(e^{-v-1},e^{-v}]$ for $v=t'+j$, $j=0,1,\ldots$, stopping before $v>\delta L$. On each, $|g|\le Q(v+1)$, and we may bound its measure against the first set using the entire top mass $e^{-v}$. After dividing by $e^{-t}$, this costs by the better rectangle bound and (2) at most
$$
                 C(2+v)^C\exp\big((a t-v)/s\big).
$$
The sum is bounded for large enough $K$ since $v=t'+j$. The remaining top mass is at most $e^{-\delta L}$. On it use the $r$ bound and Hölder as for (3), now taking a fixed $q$ with $3(1-1/q)>r$. Indeed $t+\delta L\ge 3t$. This proves (4).

Starting at $t$ the number of steps of (4) before reaching $t_0$ is at most
$$
                            \frac{\log t}{\log(1/a)}+C .             \tag{5}
$$
At a current value $v$, the decrease in its logarithm is at least $\log(1/a)-C(\log v)/v$. The sum of the errors is bounded independently of the starting value. To check this, read the iterates above $t_0$ backwards. They grow at least geometrically by $5/4$ and $(\log v)/v$ is decreasing there. This proves (5) since $1/2\le a\le3/5$.

Combine (3) through (5) with the bounded starting cost at $t\le t_0$. The additive constants sum in a geometric series after iteration, so
$$
                     Q(t)\le C L^{\log(1/\theta)/\log(1/a)}
                                       \qquad(0\le t\le5L).
$$
At a vertex of mass $x>0$ the norm of evaluation on its singular space is at most $Q(\log(1/x))$. The sum of squared evaluation norms weighted by vertex masses equals the dimension, by expanding an orthonormal basis. Vertices below mass $m^{-5}$ contribute $o(1)$ by (2) and the side sizes $m^{3+o(1)}$. This proves (1). $\square$

**Corollary 2.** For any fixed $C_1>0$ take $\theta=1/2-C_1F/L$. Then (1) is at most
$$
                     C L^2\exp\big(C_2 (F/L)\log L\big).
$$
This follows from the bounded derivatives of the exponent near $s=3/2,\theta=1/2$. The conclusion holds for the restricted operator on the original spaces. We have used neither a bound on the least vertex mass nor an estimate of the spectrum after renormalizing the restricted marginals.
