# 2065　连续交比的可行半径等价于一维加权 Hardy 常数

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [还原点列](2064_reconstructing_a_chain_from_consecutive_cross_ratios.md#main) · [短窗口](2063_short_rank_windows_and_polynomial_tests_at_local_precision.md#ratio) · [有限核验](../experiments/handbook_20261223/ordered_cross_ratios_hardy_and_gap_sensitivity.py) · [English proof](#english)

<a id="main"></a>

## 1　一个三对角矩阵给出全部可行条件

给实数列 $v_1<\cdots<v_n$，$n\ge4$。用 [2064](2064_reconstructing_a_chain_from_consecutive_cross_ratios.md#main) 的 $g_i,q_i,h_i,Z_i$。置 $k=n-2$，故 $q_i,h_i$ 有 $k$ 项，$Z_i$ 有 $k-1$ 项。始终固定前三个点。给非负误差方向 $c_i$，至少一个正，令 $r_*$ 为使每个
$$
                       |\alpha_i-Z_i|\le r c_i
$$
都有严格递增有限实点列实现的 $r$ 的上确界。

对全正的 $\alpha$，令 $T(\alpha)$ 为 $k$ 阶实对称三对角矩阵，对角线为 $q_1,1,\ldots,1$，相邻项为 $-\sqrt{\alpha_i}$。则 $\alpha$ 可实现当且仅当 $T(\alpha)$ 正定。确实顺序消元的主元为 $p_1=q_1,\ p_{i+1}=1-\alpha_i/p_i$。它们全正时也都小于一，用 [2064](2064_reconstructing_a_chain_from_consecutive_cross_ratios.md#main) 的间距递推即得唯一实现。必要性由同一递推给出。任何非正的 $\alpha_i$ 都不可用。

矩阵二次型将向量换成逐项绝对值后不会增大。因此整个闭盒可行当且仅当下角全正、上角矩阵正定。还可直接写出逆矩阵
$$
        (T(Z)^{-1})_{ij}
           =\frac{R_{\max(i,j)}}{\sqrt{h_i h_j}},
              \qquad R_i=v_n-v_{i+1}.                             \tag{1}
$$
令 $z_i=u_i/\sqrt{h_i}$，补 $u_{k+1}=0$。用 $q_i/h_i=1/g_{i+1}$ 与 $\sqrt{Z_i/(h_i h_{i+1})}=1/g_{i+1}$，得
$$
                 z^{\mathsf T}T(Z)z
                  =\sum_{i=1}^k\frac{(u_i-u_{i+1})^2}{g_{i+1}} .
$$
差分的逆为后缀求和，立得 (1)。

<a id="hardy"></a>

## 2　允许每个交比有不同的误差

置
$$
 a_i=\frac{c_i}{g_{i+1}Z_i}\ (1\le i<k),\quad a_k=0,\quad
 A_j=\sum_{i\le j}a_i,\qquad
                       L=\max_{1\le j<k} R_j A_j .
$$

**定理。** 对任意间距与任意上述误差方向，
$$
                    \boxed{\quad\frac1{4L}\le r_*\le\frac3L.\quad}    \tag{2}
$$
因此只需前缀与后缀各一次。绝对误差取 $c_i=1$，相对误差取 $c_i=Z_i$。

**证明。** 先证所需的加权 Hardy 不等式。给 $b_j\ge0$，则
$$
        \sum_i a_i\left(\sum_{j\ge i} b_j\right)^2
                 \le4L\sum_j b_j^2/g_{j+1}.                       \tag{3}
$$
有 $\sum_{j\ge i}g_{j+1}/\sqrt{R_j}\le2\sqrt{R_i}$，因为 $g_{j+1}=R_j-R_{j+1}$，末尾令 $R_{k+1}=0$。由 Cauchy，每个后缀平方至多
$$
                   2\sqrt{R_i}\sum_{j\ge i} b_j^2\sqrt{R_j}/g_{j+1}.
$$
换序后用
$$
       \sum_{i\le j}a_i\sqrt{R_i}\le
         \sqrt L\sum_{i\le j,\ a_i>0}a_i/\sqrt{A_i}
                 \le2\sqrt{L A_j}\le 2L/\sqrt{R_j},
$$
即得 (3)。

$L\ge c_i/Z_i$。若 $r<1/(4L)$，下角全正。上角二次型相对于原式少去
$$
          \sum_{i<k}\frac{2(\sqrt{1+rc_i/Z_i}-1)}{g_{i+1}} u_i u_{i+1}.
$$
各系数至多 $r a_i$。用 $b_j=|u_j-u_{j+1}|$，则 $|u_i|,|u_{i+1}|$ 都不超过第 $i$ 个后缀，故 (3) 保证上角正定。

反向取达到 $L$ 的 $j$。若 $c_j/Z_j\ge L/2$，由下角已有 $r_*\le2/L$。否则在 $r=3/L$ 检验。只须处理下角仍全正的情形，此时上式各系数至少 $(4/5)r a_i$。取 $u_i=1$ 至 $j$ 为止，以后取 $u_i=R_i/R_j$。原二次型为 $1/R_j$，而
$$
       \sum_{i<k}a_i u_i u_{i+1}
       \ge A_j-a_jg_{j+1}/R_j
       =(L-c_j/Z_j)/R_j>L/(2R_j).
$$
减去的量超过原值，故上角不可行。$\square$

<a id="equal"></a>

## 3　等间距的精确值

令 $c_i=1$。记总跨度 $S=v_n-v_1$，最小间距 $d$。由
$$
        a_i=\frac1{g_i}+\frac1{g_{i+1}}+\frac1{g_{i+2}}
                         +\frac{g_{i+1}}{g_i g_{i+2}},
$$
有 $L\le 4(S/d)^2$。故所有绝对误差小于 $(d/S)^2/16$ 的扰动都仍可实现。

如果间距完全相等，则
$$
                         r_*=\frac14\tan^2\frac{\pi}{2k}.           \tag{4}
$$
确实 $Z_i=1/4,\ q_1=1/2$。写 $T(Z)=D-B$，其中 $D$ 是对角部分。上角为 $D-\sqrt{1+4r}\,B$。广义本征方程 $Bz=\lambda Dz$ 有正解 $z_i=\cos((i-1)\theta)$，$\theta=\pi/(2k)$，$\lambda=\cos\theta$。首行由 $D_{11}=1/2$，末行由 $\cos(k\theta)=0$。因 $D^{-1/2}BD^{-1/2}$ 非负，这个正向量对应最大本征值，可将任一本征向量与正向量按最大分量比比较。于是上角在 (4) 首次失去正定性。该值不超过下角到零的距离 $1/4$。

这给出最坏情况下的二次幂。只要求递增有限时，达到上界的障碍可以是最后一点趋向无穷远，并不需要某个内部间距先变零。

---

<a id="english"></a>

# The feasibility radius of consecutive cross ratios and a weighted Hardy inequality

## 1　All feasibility conditions in one tridiagonal matrix

Let $v_1<\cdots<v_n$ be real with $n\ge4$. Use $g_i,q_i,h_i,Z_i$ from [2064](2064_reconstructing_a_chain_from_consecutive_cross_ratios.md#english). Put $k=n-2$, so there are $k$ entries of $q_i,h_i$ and $k-1$ of $Z_i$. Keep the first three points fixed. For nonnegative tolerances $c_i$, at least one positive, let $r_*$ be the supremum of $r$ for which every choice
$$
                         |\alpha_i-Z_i|\le r c_i
$$
has a strictly increasing finite real realization.

For positive $\alpha$ let $T(\alpha)$ be the symmetric tridiagonal matrix of order $k$ with diagonal $q_1,1,\ldots,1$ and adjacent entries $-\sqrt{\alpha_i}$. Feasibility is equivalent to positive definiteness of $T(\alpha)$. Indeed its successive pivots are $p_1=q_1,\ p_{i+1}=1-\alpha_i/p_i$. If positive, they are also below one, giving the unique realization by the gap recurrence in [2064](2064_reconstructing_a_chain_from_consecutive_cross_ratios.md#english). The same identity proves necessity. Any nonpositive $\alpha_i$ is infeasible.

Taking absolute values of vector entries never increases the quadratic form. Thus the entire closed box is feasible exactly when its lower corner is positive in every coordinate and the upper corner matrix is positive definite. The inverse is
$$
       (T(Z)^{-1})_{ij}
         =\frac{R_{\max(i,j)}}{\sqrt{h_i h_j}},
                 \qquad R_i=v_n-v_{i+1}.                           \tag{1}
$$
Put $z_i=u_i/\sqrt{h_i}$ with $u_{k+1}=0$. Use $q_i/h_i=1/g_{i+1}$ and $\sqrt{Z_i/(h_i h_{i+1})}=1/g_{i+1}$ to get
$$
                 z^{\mathsf T}T(Z)z
                   =\sum_{i=1}^k\frac{(u_i-u_{i+1})^2}{g_{i+1}} .
$$
Inverting the difference by suffix sums gives (1).

## 2　Unequal tolerances on the cross ratios

Set
$$
 a_i=\frac{c_i}{g_{i+1}Z_i}\ (1\le i<k),\quad a_k=0,\quad
 A_j=\sum_{i\le j}a_i,\qquad
                      L=\max_{1\le j<k} R_j A_j .
$$

**Theorem.** For every list of gaps and tolerances as above,
$$
                    \boxed{\quad\frac1{4L}\le r_*\le\frac3L.\quad}    \tag{2}
$$
One prefix pass and one suffix pass suffice. Take $c_i=1$ for absolute errors and $c_i=Z_i$ for relative errors.

**Proof.** First we establish the weighted Hardy inequality needed here. For $b_j\ge0$,
$$
        \sum_i a_i\left(\sum_{j\ge i} b_j\right)^2
                 \le4L\sum_j b_j^2/g_{j+1}.                       \tag{3}
$$
Since $g_{j+1}=R_j-R_{j+1}$, with $R_{k+1}=0$, we have $\sum_{j\ge i}g_{j+1}/\sqrt{R_j}\le2\sqrt{R_i}$. By Cauchy each suffix square is at most
$$
                   2\sqrt{R_i}\sum_{j\ge i} b_j^2\sqrt{R_j}/g_{j+1}.
$$
After interchanging sums use
$$
       \sum_{i\le j}a_i\sqrt{R_i}\le
         \sqrt L\sum_{i\le j,\ a_i>0}a_i/\sqrt{A_i}
             \le2\sqrt{L A_j}\le 2L/\sqrt{R_j}
$$
to obtain (3).

We have $L\ge c_i/Z_i$. If $r<1/(4L)$ the lower corner is positive. The upper corner quadratic form subtracts
$$
          \sum_{i<k}\frac{2(\sqrt{1+rc_i/Z_i}-1)}{g_{i+1}} u_i u_{i+1}
$$
from the original. Each coefficient is at most $r a_i$. For $b_j=|u_j-u_{j+1}|$, both $|u_i|$ and $|u_{i+1}|$ are bounded by the $i$-th suffix, so (3) gives positive definiteness.

Conversely, take $j$ attaining $L$. If $c_j/Z_j\ge L/2$, the lower corner gives $r_*\le2/L$. Otherwise test $r=3/L$. It suffices to treat a positive lower corner, in which case each coefficient above is at least $(4/5)r a_i$. Set $u_i=1$ up to $j$ and $u_i=R_i/R_j$ thereafter. The original energy is $1/R_j$, whereas
$$
       \sum_{i<k}a_i u_i u_{i+1}
       \ge A_j-a_jg_{j+1}/R_j
       =(L-c_j/Z_j)/R_j>L/(2R_j).
$$
The subtracted amount exceeds the original value. Thus the upper corner is infeasible. $\square$

## 3　Exact value for equal gaps

Take $c_i=1$. Write $S=v_n-v_1$ for the span and $d$ for the minimum gap. The identity
$$
        a_i=\frac1{g_i}+\frac1{g_{i+1}}+\frac1{g_{i+2}}
                         +\frac{g_{i+1}}{g_i g_{i+2}}
$$
gives $L\le 4(S/d)^2$. Absolute errors below $(d/S)^2/16$ always preserve feasibility.

For equal gaps the exact value is
$$
                         r_*=\frac14\tan^2\frac{\pi}{2k}.           \tag{4}
$$
Indeed $Z_i=1/4,\ q_1=1/2$. Write $T(Z)=D-B$ with $D$ the diagonal part. The upper matrix is $D-\sqrt{1+4r}\,B$. In $Bz=\lambda Dz$ take the positive solution $z_i=\cos((i-1)\theta)$, $\theta=\pi/(2k)$, $\lambda=\cos\theta$. The first row uses $D_{11}=1/2$ and the last uses $\cos(k\theta)=0$. As $D^{-1/2}BD^{-1/2}$ is nonnegative, the positive eigenvector gives the largest eigenvalue, by comparing any eigenvector at the maximum ratio of absolute entries to this vector. The upper matrix first loses positivity at (4), which is at most the lower corner distance $1/4$.

This attains the quadratic power in the worst case. For a strictly increasing finite realization, the last point can escape to infinity at the boundary while the internal gaps stay positive.
