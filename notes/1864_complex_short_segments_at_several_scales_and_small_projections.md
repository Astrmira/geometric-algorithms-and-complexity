# 1864　复数短线段的方向可以逐层变化，仍能打破一族小投影

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [加法规则](1845_near_projective_planes_at_finite_precision_force_a_small_rational_prime.md#main) · [复点线表](1865_near_projective_planes_in_complex_space_and_nonconcentration_in_every_star.md#main) · [有限核验](../experiments/handbook_20261223/complex_projection_and_frame_checks.py) · [English proof](#english)

<a id="main"></a>

## 1　两个复数集

写 $N_r$ 为用半径 $r$ 的闭盘覆盖所需的最少个数，$r\downarrow0$。固定 $0<s<1$，$n=r^{-s}$。下文的 $r^{-o(1)}$ 都对当次所有选择一致。令 $X,U\subset\mathbb C$ 各有 $n^{1+o(1)}$ 项，模至多 $r^{-o(1)}$。假定对 $Y=X,U$，
$$
     \#(Y\cap B(z,t))\le r^{-o(1)} n t^s
                         \qquad(z\in\mathbb C,\ r\le t\le 1).       \tag{1}
$$
不要求任一实投影有这样的估计。

**定理。** 以下条件不可能全部成立：
$$
        N_r(X-X)\le n^{1+o(1)},\qquad
        N_r(X-uX)\le n^{1+o(1)}\quad(u\in U).                       \tag{2}
$$

称覆盖数至多 $n^{1+o(1)}$ 的集为小集。若 $|v|\le r^{-o(1)}$ 且 $X-vX$ 为小集，称 $v$ 可用。由 [1845 第 3、4 节](1845_near_projective_planes_at_finite_precision_force_a_small_rational_prime.md#main) 的加法规则，任意固定次加、减、乘可用量仍可用。这里逐项核对尺度。按网格舍入后 $X$ 仍有 $n^{1+o(1)}$ 个不同格号，由 (1) 得到。小集允许把半径改变 $r^{\pm o(1)}$，只损失 $r^{-o(1)}$ 个盘。由差集小，固定多个 $\pm X$ 的和小。$X-vX$ 小使 $vX$ 被 $r^{-o(1)}$ 个 $X-X$ 的平移在 $O(r)$ 误差内覆盖。因此两项相加减仍可用。乘积先覆盖 $wX$，放大 $v$ 倍后误差 $r^{1-o(1)}$，再覆盖 $vX$，得到同样结论。这些覆盖只要求对每个系数分别存在。

<a id="segments"></a>

## 2　从多段不同方向的短线段得到一维的取样

用 [Weikun He，推论 25，第 18 页](https://arxiv.org/pdf/1611.09639#page=18) 在一阶复矩阵上的情形。给定 $\kappa>0$，存在常数 $\alpha\ge0,\beta>0$ 及整数 $h$，使以下结论成立。对充分小的固定 $\epsilon>0$ 和充分小的 $\delta$，若 $U$ 在半径 $\delta^{-\epsilon}$ 的原点盘内且 $N_\delta(U)\ge\delta^{-\kappa}$，则存在单位复数 $\zeta$，使线段 $[0,\delta^\alpha]\zeta$ 的每一点都距 $U$ 经过至多固定 $h$ 项的加减乘所得集合不超过 $\delta^{\alpha+\beta}$。该推论的近对角条件在一阶自动成立。

缩短线段并相应减小 $\beta$ 后可设 $\alpha>0$。还可令 $\alpha+\beta\ge1$。确实取距段端点至多 $\delta^{\alpha+\beta}$ 的表达式值，将整批近似值乘以该数的固定 $j$ 次幂，即把长度指数换为 $(j+1)\alpha$，误差变成 $O_j(\delta^{(j+1)\alpha+\beta})$，方向换为 $\zeta^{j+1}$。下文允许误差有固定常数 $K\ge1$。

令 $\kappa=s/2,\ p=\alpha/(\alpha+\beta)\in(0,1)$。给定小的常数 $\eta>0$，取固定整数 $J$ 使 $p^J<\eta$，置
$$
            t_j=r^{p^j},\qquad \delta_j=t_j^{1/(\alpha+\beta)}
                           \quad(0\le j<J),\qquad t_J=r^{p^J}.
$$
在各 $\delta_j\ge r$ 处，(1) 给出 $N_{\delta_j}(U)\ge r^{o(1)}\delta_j^{-s}\ge\delta_j^{-\kappa}$，且模满足所需上界。于是第 $j$ 层有长 $t_{j+1}$、误差不超过 $Kt_j$ 的线段，全部近似值都可用。各层方向可以不同。

在每一段按 $20Kt_j$ 等距取点，用相应表达式值代替，独立均匀选一个 $v_j$，令 $v=\sum_{j<J}v_j$。所有可能的 $v$ 均可用，且
$$
                 \Pr(|v-z|\le t)\le C_J\,t/t_J
                                   \qquad (r\le t\le1).            \tag{3}
$$
这里常数可依赖 $K$。确实固定 $t_j\le t\le t_{j+1}$，较细层 $0,\ldots,j-1$ 的和模至多 $2t_j$，因为相邻尺度比趋于无穷。在更粗层按由粗到细次序，能落入指定盘的选择每层只有常数个。到第 $j$ 层最多 $O(1+t/t_j)$ 种。每层候选数与 $t_{l+1}/t_l$ 相差固定因子，相乘即得 (3)。$t\ge t_J$ 时直接成立。

## 3　碰撞数

独立均匀抽 $x,x',y,y'\in X$，再独立取上述 $v$。若 (2) 成立，对每个这样的 $v$ 都有
$$
        \Pr\big(|x-x'-v(y-y')|\le 2r\mid v\big)\ge r^{s+o(1)} .     \tag{4}
$$
这是将 $x-vy$ 按覆盖分组后用平方和。反向估计中 $|v|=O(1)$。若 $|y-y'|\le r$，必有 $|x-x'|\le O(r)$，贡献至多 $r^{2s-o(1)}$。在 $t<|y-y'|\le2t,\ t\ge r$ 的壳上，必有 $|x-x'|\le O(t)$，而 $v$ 被限在半径 $2r/t$ 的盘内。(3) 在更小半径也可按 $r$ 计；当 $t>1$ 只损失 $r^{-o(1)}$。由 (1)，每壳贡献至多
$$
                r^{-o(1)} t^{2s}\frac{r}{t\,t_J}.
$$
二进求和，至多 $r^{\min(2s,1)-\eta-o(1)}$。取 $0<\eta<\min(2s,1)-s$ 与 (4) 矛盾。$\square$

这里只用了短线段的多尺度累加。对复方向没有选一个共同的实轴，也没有要求 $U$ 离实子代数有定量距离。

---

<a id="english"></a>

# Short complex segments in different directions still rule out a family of small projections

## 1. Two sets of complex numbers

Let $N_r$ be the covering number by closed disks of radius $r\downarrow0$. Fix $0<s<1$, $n=r^{-s}$. All subpower bounds are uniform over the choices at a given scale. Let $X,U\subset\mathbb C$ each have $n^{1+o(1)}$ members of modulus at most $r^{-o(1)}$. Suppose for $Y=X,U$ that
$$
        \#(Y\cap B(z,t))\le r^{-o(1)}n t^s
                           \qquad (z\in\mathbb C,\ r\le t\le1).       \tag{1}
$$
This is not assumed for any particular real projection.

**Theorem.** The following are incompatible:
$$
           N_r(X-X)\le n^{1+o(1)},\qquad
           N_r(X-uX)\le n^{1+o(1)}\quad (u\in U).                    \tag{2}
$$

Call a set small if its covering number is at most $n^{1+o(1)}$. Say $v$ is usable if $|v|\le r^{-o(1)}$ and $X-vX$ is small. By the additive rules in [Note 1845, Sections 3 and 4](1845_near_projective_planes_at_finite_precision_force_a_small_rational_prime.md#english) any fixed number of sums, differences and products of usable scalars are usable. Here are the scale details. Rounding to a grid leaves $n^{1+o(1)}$ distinct cells of $X$ by (1). Changing radii by $r^{\pm o(1)}$ costs just a subpower factor in covering numbers. Small difference set implies small fixed sums of signed copies of $X$. Small $X-vX$ covers $vX$ by $r^{-o(1)}$ translates of $X-X$ up to $O(r)$ error. This gives closure under sums and differences. For products first cover $wX$, dilate by $v$ with error still $r^{1-o(1)}$, then cover $vX$. Only separate covers for each scalar are required.

## 2. One-dimensional sampling from differently directed segments

Use [Weikun He, Corollary 25, page 18](https://arxiv.org/pdf/1611.09639#page=18) for complex matrices of order one. Given $\kappa>0$ there are $\alpha\ge0,\beta>0$ and an integer $h$ with the following property. For sufficiently small fixed $\epsilon>0$ and sufficiently small $\delta$, if $U$ lies in the disk of radius $\delta^{-\epsilon}$ about zero and $N_\delta(U)\ge\delta^{-\kappa}$, there is a unit complex number $\zeta$ such that every point of $[0,\delta^\alpha]\zeta$ lies within $\delta^{\alpha+\beta}$ of an expression using a bounded number $h$ of terms of $U$ under addition, subtraction and multiplication. The near-diagonal hypothesis is automatic in order one.

Shortening the segment and reducing $\beta$ accordingly gives $\alpha>0$. We can also arrange $\alpha+\beta\ge1$. Take an expression value within $\delta^{\alpha+\beta}$ of the far endpoint. Multiply the whole set of approximations by a fixed power $j$ of that value. The length exponent becomes $(j+1)\alpha$, the error $O_j(\delta^{(j+1)\alpha+\beta})$, and the direction $\zeta^{j+1}$. Allow a fixed factor $K\ge1$ in the error.

Take $\kappa=s/2,\ p=\alpha/(\alpha+\beta)\in(0,1)$. Given a small constant $\eta>0$ choose a fixed integer $J$ with $p^J<\eta$ and put
$$
          t_j=r^{p^j},\qquad \delta_j=t_j^{1/(\alpha+\beta)}
                           \quad(0\le j<J),\qquad t_J=r^{p^J}.
$$
At each $\delta_j\ge r$, (1) gives $N_{\delta_j}(U)\ge r^{o(1)}\delta_j^{-s}\ge\delta_j^{-\kappa}$, and the size bound on the moduli holds. At layer $j$ we obtain a segment of length $t_{j+1}$ to accuracy $Kt_j$, with all approximants usable. Directions may vary.

On each segment take points at spacing $20Kt_j$, replacing them by the expression values. Select one value $v_j$ independently and uniformly per layer and let $v=\sum_{j<J}v_j$. Every possible $v$ is usable and
$$
                   \Pr(|v-z|\le t)\le C_J t/t_J
                                    \qquad(r\le t\le1).              \tag{3}
$$
Constants can depend on $K$. For $t_j\le t\le t_{j+1}$ the sum at finer layers $0,\ldots,j-1$ has modulus at most $2t_j$ since successive scale ratios diverge. On coarser layers in descending order only a bounded number of choices per layer can reach the disk. At layer $j$ at most $O(1+t/t_j)$ choices remain. Each layer has order $t_{l+1}/t_l$ options. Multiplying gives (3), which is automatic above $t_J$.

## 3. Counting collisions

Sample $x,x',y,y'$ independently uniformly in $X$ and independently take the preceding $v$. Under (2), for each possible $v$ we have
$$
       \Pr\big(|x-x'-v(y-y')|\le 2r\mid v\big)\ge r^{s+o(1)} .      \tag{4}
$$
Group $x-vy$ by its covering disks and sum squares. Conversely $|v|=O(1)$. When $|y-y'|\le r$ we need $|x-x'|\le O(r)$, contributing at most $r^{2s-o(1)}$. On $t<|y-y'|\le2t,\ t\ge r$, we need $|x-x'|\le O(t)$ and $v$ in a disk of radius $2r/t$. For radii below $r$ use (3) at $r$, losing at most a subpower for $t>1$. By (1) each shell contributes at most
$$
                     r^{-o(1)}t^{2s}\frac{r}{t\,t_J}.
$$
The dyadic sum is at most $r^{\min(2s,1)-\eta-o(1)}$. Choose $0<\eta<\min(2s,1)-s$ to contradict (4). $\square$

The argument adds short segments across scales. It requires neither a common real axis nor any quantitative lower bound on the distance from $U$ to the real subalgebra.
