# 2016　平移距离很大时，用两端的偏导限制法向位移

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [两端 Taylor 表](2011_differentiating_both_endpoints_with_a_variable_elimination_matrix.md#coefficients) · [相对邻域](2015_a_preselected_affine_frame_from_widths_of_relative_neighborhoods.md#main) · [用于读数](2017_a_projected_slope_at_one_endpoint_for_nonlinear_weak_net_tests.md#main) · [有限核验](../experiments/handbook_20261223/relative_frames_and_long_translations.py) · [English proof](#english)

<a id="main"></a>

## 1　一个端点的小水平偏导

固定次数界 $D\ge1$。给一条道路连通的参数集，指定参考点 $*$。每个参数 $\lambda$ 有一个二元实多项式及一个点
$$
          P_\lambda(X,Y)=a_\lambda+Y+
             \sum_{\substack{1\le i+j\le D\\(i,j)\ne(0,1)}}
                         p_{ij}(\lambda)X^iY^j,\qquad (x_\lambda,y_\lambda).
$$
点随参数连续，$|x_*|\le 2,\ |y_*|\le 2$，记 $L=\max(1,\sup_\lambda |x_\lambda|)<\infty$。记 $p_{ij}=p_{ij}(*)$，$b_\lambda=\partial_XP_\lambda(x_\lambda,y_\lambda)$。假定对所有 $\lambda$ 均有
$$
\begin{split}
  |a_\lambda|+|P_\lambda(x_\lambda,y_\lambda)|&\le\delta,\\
        |p_{ij}(\lambda)-p_{ij}|&\le\eta |p_{ij}|,\\
        |b_\lambda-b_*|&\le\eta |b_*|,\\
 \left|\frac1{j!}\partial_Y^j P_\lambda(x_\lambda,y_\lambda)
                                      -{\bf1}_{j=1}\right|&\le\eta
                                                \qquad(1\le j\le D).
\end{split}                                                        \tag{1}
$$
对参考系数另有
$$
           |p_{ij}|\le\delta\quad(i+j\ge2),\qquad
                     L\min(|p_{10}|,|b_*|)\le\delta .               \tag{2}
$$

**定理。** 存在只依赖 $D$ 的 $\eta_0,\delta_0,C>0$。当 $0\le\eta\le\eta_0,\ 0\le\delta\le\delta_0$ 时，
$$
          \boxed{\quad \sup_\lambda |y_\lambda|
                    +L(|p_{10}|+|b_*|)\le C\delta .\quad}          \tag{3}
$$
因此只需一个端点的水平偏导在**整个**水平长度上足够小。两个端点的垂直偏导允许固定精度的误差。$\eta_0$ 在 $\delta$ 和 $L$ 以前选定。

<a id="proof"></a>

## 2　把含垂直变量的项和纯水平项分别缩放

以下常数只依赖 $D$。先设 $\delta>0$。在参考点用 $|x_*|,|y_*|\le2$ 和 (2)，得 $|b_*-p_{10}|\le C_1\delta$，故两者都是 $O_D(\delta)$。取一个充分小的固定数 $\tau>0$ 和一个充分大的固定数 $A$，置 $\mu=A\delta$。取 $A$ 使下列两组不等式在 $R=4$ 处均严格成立，第二组只需再取 $\delta$ 足够小。
$$
        |p_{i0}| R^i\le\mu\quad(i\ge1),\qquad
        |p_{ij}| R^i\le\tau\quad(i,j\ge1).                           \tag{4}
$$
若 $L\le4$，直接取 $R=4$。否则让 $R$ 从四增到 $L$，在第一次有等号时停下。没有等号时取 $R=L$。

在 $|x_\lambda|\le R,\ |y_\lambda|\le 2$ 内，由 (1)、(4) 有
$$
            |y_\lambda|\le C_2(\delta+\mu)
                                +C_2(\tau+\delta)|y_\lambda| .
$$
第二项来自所有混合项和 $Y$ 的高次纯幂。取 $\tau,\delta$ 小即有 $|y_\lambda|\le C_3\mu<1$。从参考点出发，在首次离开 $|x_\lambda|\le R$ 以前不可能达到 $|y_\lambda|=2$。若 $R\ge L$，这就控制了全部 $y_\lambda$。在此范围对 $X$ 求导，乘以 $R$，由 (4) 也有 $R|b_\lambda|\le C_4\mu$，故 (3) 成立。

下面排除 $4\le R<L$。沿一条从参考点到 $|x_\lambda|>R$ 的道路，停在首次达到 $R$ 或 $-R$ 的位置。在这一段上 $z=x_\lambda/R$ 至少扫过 $[1/2,1]$ 或 $[-1,-1/2]$，且 $|y_\lambda|\le C_3\mu$。对任意固定 $1\le j\le D$，比较 (1) 的第 $j$ 个垂直偏导与零端的系数，得
$$
               \left|\sum_{i\ge1}p_{ij}R^i z^i\right|
                                      \le C_5(\eta+\delta+\mu).    \tag{5}
$$
具体地，纯垂直的 $j$ 次项扣除线性项以后至多为 $2\delta$。保留 $Y^j$ 的混合项，系数换回参考值损失 $O_D(\eta\tau)$。更高的垂直次数均带至少一个 $y_\lambda$，损失 $O_D((\tau+\delta)\mu)$。在固定半区间内用 $D+1$ 个不同点插值，所有 $|p_{ij}|R^i$ 均小于 $\tau/2$，只须取 $\eta,\delta,\mu$ 足够小。

在同一段对 $X$ 求导并乘 $R$，有
$$
         \left|\sum_{i\ge1} i p_{i0}R^i z^{i-1}-R b_*\right|
                                        \le C_6(\eta+\tau)\mu .    \tag{6}
$$
纯水平项换回参考值损失 $O_D(\eta\mu)$。混合项含 $y_\lambda$，损失 $O_D(\tau\mu)$。$R|b_*|\le C_4\mu$ 是对参考点本身用前述导数界，故换回 $b_*$ 亦可。再次插值，$i\ge2$ 的 $|p_{i0}|R^i$ 以及 $R|p_{10}-b_*|$ 均至多 $C_7(\eta+\tau)\mu$。由 (2)，其余的 $R|p_{10}|$ 至多为 $\delta+C_7(\eta+\tau)\mu$。

先取 $\tau$ 充分小，再取 $A$ 充分大，然后取 $\eta_0$ 充分小，最后取 $\delta_0$ 使 $A\delta_0$ 也足够小。此时 (6) 所给各界均小于 $\mu/2$，与 (5) 一起排除了 (4) 的首次等号。故 $R<L$ 不可能。$\delta=0$ 时以任意小正数代入结论再取极限即可。$\square$

<a id="examples"></a>

## 3　小系数本身不能控制长距离的平移

删去 (2) 末项。让 $1\le x\le L$，参考点 $x=1$，取 $P_x=Y-\delta X$，$y_x=\delta x$。两端的常数项都为零，全部偏导比较都可取 $\eta=0$，但最大法向位移为 $\delta L$。

若仅删去 (1) 中 $b_\lambda$ 的相对比较，取 $P_x=Y-\delta X^2$，$y_x=\delta x^2$，参考点仍取一。此时 $p_{10}=0$，垂直偏导完全不变，而 $b_x=-2\delta x$，最大法向位移为 $\delta L^2$。这两个例子分别检验长度因子和第二个端点的作用。

---

<a id="english"></a>

# Two endpoint derivatives bound normal displacement over a long translation

## 1. Statement

Let a path-connected parameter set with reference point $*$ carry polynomials $P_\lambda$ of degree at most $D$ as in Section 1 above, with coefficient of $Y$ equal to one. Points $(x_\lambda,y_\lambda)$ vary continuously, $|x_*|,|y_*|\le2$, and $L=\max(1,\sup |x_\lambda|)$ is finite. Put $p_{ij}=p_{ij}(*)$ and $b_\lambda=\partial_X P_\lambda(x_\lambda,y_\lambda)$.

Assume (1). The two values are small, all the indicated coefficients and the terminal horizontal derivative are controlled relatively, and the normalized terminal vertical derivatives differ from those of $Y$ by at most $\eta$. Assume also (2), namely that the reference nonlinear coefficients are bounded by $\delta$ and $L\min(|p_{10}|,|b_*|)\le\delta$. Then (3) holds with constants depending only on $D$ when $\eta,\delta$ are sufficiently small. In particular the upper threshold on $\eta$ is independent of $\delta$ and $L$.

## 2. Proof

First take $\delta>0$. The bounds at the reference point give $|p_{10}-b_*|=O_D(\delta)$ and hence both terms are $O_D(\delta)$. Choose a small fixed $\tau$ and a large fixed $A$, and put $\mu=A\delta$. The two sets of inequalities (4) hold strictly at $R=4$ for $A$ sufficiently large and $\delta$ sufficiently small. If $L\le4$ take $R=4$. Otherwise increase $R$ to $L$, stopping at the first equality if one occurs.

For $|x_\lambda|\le R$, $|y_\lambda|\le2$, the equation for the terminal value gives
$$
               |y_\lambda|\le C_2(\delta+\mu)
                                   +C_2(\tau+\delta)|y_\lambda|.
$$
Mixed terms and nonlinear pure vertical powers give the last term. Thus $|y_\lambda|\le C_3\mu<1$, so a path from the reference point cannot reach $|y_\lambda|=2$ while remaining in this horizontal range. If $R\ge L$, all the points satisfy this bound. Differentiating in $X$ and multiplying by $R$ gives $R|b_\lambda|\le C_4\mu$ there, proving (3).

Suppose $R<L$. Follow a path to a point with $|x_\lambda|>R$ up to the first crossing of $R$ or $-R$. Then $z=x_\lambda/R$ covers one fixed half-interval $[1/2,1]$ or $[-1,-1/2]$, with $|y_\lambda|\le C_3\mu$. Comparing the vertical derivatives of order $j\ge1$ gives (5). The pure vertical coefficient after subtracting the linear term costs at most $2\delta$. Replacing the mixed coefficients of $Y^j$ by their reference values costs $O_D(\eta\tau)$, and higher powers cost $O_D((\tau+\delta)\mu)$. Interpolation at $D+1$ fixed nodes gives $|p_{ij}|R^i<\tau/2$ for all $i,j\ge1$.

The horizontal derivative multiplied by $R$ gives (6). Replacing pure coefficients costs $O_D(\eta\mu)$, mixed terms cost $O_D(\tau\mu)$, and $R|b_*|\le C_4\mu$ follows at the reference point itself. Interpolation bounds $|p_{i0}|R^i$ for $i\ge2$ and $R|p_{10}-b_*|$ by $C_7(\eta+\tau)\mu$. By (2), $R|p_{10}|\le\delta+C_7(\eta+\tau)\mu$.

Choose $\tau$ small, $A$ large, $\eta_0$ small, and finally $\delta_0$ so small that $A\delta_0$ is small enough. All the pure bounds are then below $\mu/2$. Together with the mixed bounds this contradicts first equality. For $\delta=0$ apply the result with arbitrarily small positive tolerances. $\square$

Without the last condition of (2) the line $P=Y-\delta X$ on $1\le x\le L$, $y=\delta x$ has terminal displacement $\delta L$ even at zero relative error. Without the comparison for $b_\lambda$, the parabola $P=Y-\delta X^2$ with $y=\delta x^2$ has $p_{10}=0$ and unchanged vertical derivatives but terminal displacement $\delta L^2$. Use $x=1$ as reference in both cases.
