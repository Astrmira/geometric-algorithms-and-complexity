# 1992　从两个矩阵的行中抽主元，允许任意小的非零奇异值

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [原来的最小奇异值条件](1991_two_differential_estimates_for_well_conditioned_projection_directions.md#main) · [移动线性约束](1993_moving_codes_from_the_row_directions_of_two_linear_maps.md#main) · [有限核验](../experiments/handbook_20261223/row_pivots_and_affine_anchors.py) · [English proof](#english)

<a id="main"></a>

## 1　矩阵束的微分

给任意两个 $s\times m$ 实矩阵 $W,V$，叠起来列满秩。行向量分别记为 $w_i,v_i$。取 $1\le b$，$2(b+1)\le m$。$\mathcal H$ 为如下预选子空间表。取两表中任意 $m-b$ 个独立行，取它们的公共核。每项维数为 $b$。这份表只用每个行向量的方向。

**定理。** 存在数目只依赖 $m,s$ 的例外区间，每个形如 $[x,8m x]$，$x>0$。给任意 $\rho\ne0$ 使 $|\rho|$ 不在这些区间，及任意 $a\in\mathbb R^m$，可以取 $H\in\mathcal H$，使任意 $t\in H,\ \sigma\in\mathbb R$ 都满足
$$
    \boxed{\quad |\rho|\|Wt\|_\infty+\|Vt\|_\infty
                   \le 8m\|(V-\rho W)t-\sigma Wa\|_\infty .\quad}    \tag{1}
$$
例外区间允许依赖矩阵的行长，但与 $a$ 无关。右边是 $(a,\rho)\mapsto Va-\rho Wa$ 的微分在 $(t,\sigma)$ 上的模。允许 $Wa=0$。无需控制任何一组基的逆矩阵范数。

<a id="proof"></a>

## 2　留出一个位置消去比例的变化

在 $W,V/\rho$ 的全部行中选行列式模最大的 $m$ 行作基。任一行在此基的各系数绝对值至多一，由替换一行的行列式即得。基中至少 $b+1$ 行来自同一矩阵。固定这样的 $b+1$ 行，记其行号集为 $J$，这类称为第一类，其余一类称为第二类。每个 $i\in J$ 都有一个行号相同的第二类行。

考虑一份固定的带来源的基下标及 $J$，令 $\rho$ 变化。这些第二类行在第一类基行上的每个系数，均为 $c\rho$ 或 $c/\rho$，其中 $c$ 与 $\rho$ 无关。因为基中和要展开的行都只是原行的标量倍数。故一个这样的系数绝对值落在 $[1/(8m),1]$ 时，$|\rho|$ 落在一个所述区间，零系数无需区间。将所有**可逆**基下标、两种来源及 $J$ 的区间合并列出。于是避开这些区间时，实际选出的最大子式基对应的所有这些系数绝对值小于 $1/(8m)$。

取 $i_0\in J$ 使 $|w_{i_0} a|$ 在 $J$ 中最大。令 $H$ 为除 $J\setminus\{i_0\}$ 所指的 $b$ 个第一类基行外，其他基行的公共核。给 $t\in H$，令 $X$ 为这 $b$ 个基行在 $t$ 上的最大绝对值。则
$$
     \|Wt\|_\infty,\ \|Vt/\rho\|_\infty\le bX,\qquad
     |\text{任一 }J\text{ 行的第二类值}|\le X/8 .                    \tag{2}
$$
置 $D=\|(V/\rho-W)t-(\sigma/\rho)Wa\|_\infty$。在 $i_0$ 上第一类值为零，故
$$
           |\sigma/\rho|\,|w_{i_0}a|\le D+X/8 .
$$
在取得 $X$ 的位置使用相同界，得 $X\le 2D+X/4$，从而 $X\le 4D$。代回 (2) 即证 (1)。$\square$

## 3　换用任意逐行比例

若两矩阵的第 $j$ 行都乘以任意正实数 $d_j$，甚至两份分别缩放，则预选的公共核表不变，只须重新计算例外区间。若 $|\rho|$ 在任意先后两组之间增长超过 $8m$ 倍，一段例外区间最多碰到一组。因此有足够多的组时，无须计算区间就能预留足够多的余组。这个结论也允许 $|\rho|$ 递减。

---

<a id="english"></a>

## Pivot rows of a matrix pencil without a singular value bound

Let $W,V$ be real $s\times m$ matrices with the stack of full column rank. Write $w_i,v_i$ for their rows. Take $1\le b$ with $2(b+1)\le m$. Form a list $\mathcal H$ of the common kernels of every $m-b$ independent rows of the stack. These $b$-dimensional subspaces depend only on the individual row directions.

**Theorem.** Except for $|\rho|$ in boundedly many intervals $[x,8m x]$, $x>0$, for any $\rho\ne0$ and any $a\in\mathbb R^m$ there exists $H\in\mathcal H$ such that
$$
       |\rho|\|Wt\|_\infty+\|Vt\|_\infty
          \le 8m\|(V-\rho W)t-\sigma Wa\|_\infty
                             \quad(t\in H,\ \sigma\in\mathbb R).
$$
The interval count depends only on $s,m$ and their locations are independent of $a$. The quantity on the right uses the differential of $(a,\rho)\mapsto Va-\rho Wa$. The result permits $Wa=0$ and arbitrarily ill-conditioned bases.

**Proof.** Choose a maximum absolute determinant basis of $m$ rows of $W,V/\rho$. All expansion coefficients of every row have modulus at most one by the determinant replacement formula. At least $b+1$ basis rows have the same source, called the first type. Fix $b+1$ of them with row index set $J$ and call the other source the second type. For any fixed basis indices with their types, the coefficients of the second-type rows indexed by $J$ on first-type basis rows have the form $c\rho$ or $c/\rho$. This follows by rescaling the individual rows. Each nonzero coefficient has modulus in $[1/(8m),1]$ only in one interval of the stated form. List these intervals over all nonsingular choices, both types and all $J$. Outside them the actual coefficients in question have modulus below $1/(8m)$.

Take $i_0\in J$ maximizing $|w_{i_0}a|$ there. Let $H$ annihilate all basis rows except the $b$ first-type rows indexed by $J\setminus\{i_0\}$. For $t\in H$ let $X$ be the maximum absolute value on those $b$ rows. Both $\|Wt\|_\infty$ and $\|Vt/\rho\|_\infty$ are at most $bX$. Each second-type row of $J$ has value of modulus at most $X/8$. Write $D=\|(V/\rho-W)t-(\sigma/\rho)Wa\|_\infty$. The first-type row at $i_0$ vanishes on $t$, whence
$$
                      |\sigma/\rho|\,|w_{i_0}a|\le D+X/8 .
$$
Use this bound at a row attaining $X$ to obtain $X\le 2D+X/4$, hence $X\le4D$. This proves the theorem. $\square$

Individual positive rescalings of the rows leave the list of kernels unchanged. They can change the exceptional intervals. If $|\rho|$ increases or decreases by factors greater than $8m$ between ordered groups, each interval meets at most one group, so the intervals need not be computed to retain a prescribed number of groups.
