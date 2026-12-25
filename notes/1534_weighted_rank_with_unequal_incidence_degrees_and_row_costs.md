# 1534　按当前行质量加权的求值秩，不必把点度或行长先分档

2026-12-25 UTC · 手册第 2 问 · [求值秩](1313_rank_of_joint_polynomial_evaluations_on_projectively_matched_rows.md#main) · [设计矩阵的分块秩方法](https://arxiv.org/abs/1610.08923) · [English proof](#english)

<a id="main"></a>
## 1　度数不等时可直接用倒数

给有限个点赋正质量 $\mu_v$，总和至多一。每行 $i$ 有一组点 $S_i$，质量 $m_i\ge\delta>0$。不同两点至多共同出现一次。给每行代价 $1\le\lambda_i\le m_i/\delta$，点度为 $d_v=\sum_{i:v\in S_i}\lambda_i>0$。

设函数空间 $V$ 在第 $i$ 行的限制落在一个 $b$ 维实空间内，这个局部空间在任意 $b$ 个位置上求值都满秩。若 $b\mu_v\le\delta/2$，则
$$
                      \dim V\le {4b\over\delta}
                                           \sum_v {\mu_v\over d_v}.
$$
特别地，直线上取任意多项式，每行的局部空间只需单变量的 $b-1$ 次多项式。行的长短、点的原子质量和带权度数都可以不相同。

证明中配平局部正交投影对角线用的是**代价的平方**。真正相加方程时只乘一次代价，每个点再除以自身的对角元。由此在估计非对角项平方和时，一份代价可以由行质量吸收。只给所有行乘同一个最坏上界会多付一个幂次。

<a id="english"></a>
# A weighted rank bound with unequal incidence degrees and row costs

**Abstract.** For functions satisfying local interpolation constraints we bound the dimension by a weighted sum of reciprocal degrees. The points have unequal masses and each row can have cost proportional to its mass. The diagonal balancing uses squared costs, whereas the matrix annihilating the scaled functions uses the costs themselves.

## 1. Statement

Let a finite set of labels have positive masses $\mu_v$ of total at most one. Let $S_i$ be rows of mass $m_i\ge\delta>0$. Every pair of different labels belongs to at most one row. Choose real numbers
$$
    1\le \lambda_i\le m_i/\delta,\qquad
    d_v=\sum_{i:v\in S_i}\lambda_i>0 .
$$

**Lemma 1.** Let $b\ge1$ be an integer with $b\mu_v\le\delta/2$ at every label. Let $V$ be a linear space of real functions on the labels whose restrictions to $S_i$ belong to given spaces of dimension $b$, each of which has full rank on every choice of $b$ positions of its row. Then
$$
         \dim V\le {4b\over\delta}\sum_v{\mu_v\over d_v}.             \tag{1}
$$

This refines the normalization in [Note 1313](1313_rank_of_joint_polynomial_evaluations_on_projectively_matched_rows.md#english). For related rank techniques see [Dvir, Garg, Oliveira and Solymosi](https://arxiv.org/abs/1610.08923). We give the weighted proof.

## 2. Balancing

Write $A_i$ for a matrix whose columns form a basis of the local space. Let $D$ be diagonal with entries $\exp(z_v/2)$ and write $D_i$ for its restriction to $S_i$. Let $P_i$ be the orthogonal projection onto the columns of $D_i A_i$, extended by zero off the row. Consider
$$
 \Phi(z)=\sum_i\lambda_i^2\left(\log\det(A_i^{\mathsf T}D_i^2 A_i)
                      -\sum_{v\in S_i}{b\mu_v\over m_i}z_v\right).
$$
The vector with components $b\mu_v/m_i$ on the row is in $[0,1]^{S_i}$ and has sum $b$. It is a convex combination of indicators of $b$-subsets. Indeed any vertex of this polytope with a fractional coordinate would have at least two, allowing a nontrivial perturbation preserving the sum. In the Cauchy–Binet expansion every such subset has a strictly positive coefficient. The logarithm of the determinant thus dominates the stated linear function up to an additive constant independent of $z$. This proves a finite lower bound for $\Phi$.

At a minimizer of $\Phi(z)+\eta(1+\|z\|^2)^{1/2}$ the norm of the gradient of $\Phi$ is at most $\eta$. Such a minimizer exists for each $\eta>0$ by coercivity. Differentiating the log determinant gives $(P_i)_{vv}$ on the row. Consequently for each $v$,
$$
 \sum_i \lambda_i^2(P_i)_{vv}
 \le b\mu_v\sum_{i:v\in S_i}{\lambda_i^2\over m_i}+\eta
 \le {b\mu_v\over\delta}d_v+\eta .                                  \tag{2}
$$

## 3. Normalizing the annihilator

Let $I_i$ be the identity on $S_i$ extended by zero. The matrix
$$
                       M=\sum_i\lambda_i(I_i-P_i)
$$
annihilates $DV$. By (2) and $\lambda_i\ge1$, its diagonal entry $a_v$ is at least $d_v/2-\eta$. With sufficiently small $\eta$ all these entries are positive. Divide row $v$ of $M$ by $a_v$ to get $I-E$. The off-diagonal supports contributed by distinct rows of the incidence system are disjoint. Since $P_i^2=P_i=P_i^{\mathsf T}$,
$$
   \sum_{u\ne v}|E_{vu}|^2
       \le {\sum_i\lambda_i^2(P_i)_{vv}\over a_v^2}
       \le {b\mu_v d_v/\delta+\eta\over(d_v/2-\eta)^2}.
$$
The matrix $E$ is the identity on $DV$ and has zero diagonal. Extending an orthonormal basis of $DV$ gives $\dim V\le\|E\|_{\rm F}^2$. Sum the preceding inequalities and let $\eta$ tend to zero. This proves (1). $\square$

For distinct points on real affine lines one may take the restrictions of all ambient polynomials of degree at most $T$ and $b=T+1$. The local spaces of univariate polynomials have the required rank by interpolation, and the mass bound ensures enough distinct points. In three dimensions a nonzero polynomial of degree at most $T$ vanishes on all labels whenever the right side of (1) is smaller than $\binom{T+3}{3}$.
