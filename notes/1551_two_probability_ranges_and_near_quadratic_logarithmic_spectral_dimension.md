# 1551　从极小集合走到中等集合，把临界谱维数降到近二次对数

2026-12-25 UTC · 手册第 2 问 · [混合范数](1549_a_mixed_norm_gives_exact_hypercontractivity_and_polylogarithmic_spectral_counts.md#main) · [复射影稳定性](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#main) · [English proof](#english)

<a id="main"></a>
## 1　靠近一半的奇异值

继续使用 [定理 1 的图假设](1549_a_mixed_norm_gives_exact_hypercontractivity_and_polylogarithmic_spectral_counts.md#main)，两侧规模 $m^{3+o(1)}$，边数 $m^{4+o(1)}$，最大度至多 $m^{1+o(1)}$，每个 $u$ 行 $v$ 列矩形的边数至多 $m^{o(1)}((uv)^{2/3}+u+v)$。

**定理 1。** 可仅按图选取边概率 $\lambda$，边缘为 $\mu,\nu$。令 $T$ 为相应的条件期望。对每个固定 $0<\theta<1$，有
$$
          \#\{i:\sigma_i(T)\ge\theta\}
               \le(\log m)^{2\log_2(1/\theta)+o(1)} .                 \tag{1}
$$
同一个算子对所有门槛适用。对任意趋于 $1/2$ 的门槛，界为 $(\log m)^{2+o(1)}$。此外有边概率 $\lambda_0$ 与 $\lambda$ 的总变差为 $o(1)$，满足 [比较定理](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#main) 所需的单边、单点上界和有界测试的尖锐不等式。

这里两份概率各有用途。谱用原概率，几何比较用删去极少质量后的概率。不能仅凭总变差接近就逐个比较任意奇异值。

## 2　两档测试与分位数递推

取 $p=3/2,r=7/4$。[原混合范数证明](1549_a_mixed_norm_gives_exact_hypercontractivity_and_polylogarithmic_spectral_counts.md#main) 中的约束改为均匀测度下
$$
            \mathbb E(a^s+m^{-\gamma} a^r)\le1
$$
及右侧同样的约束。这里 $\gamma>0$ 是充分小的绝对常数，$s$ 从上方充分慢地趋于 $p$。原证明中的范数提升给出极大点上限 $m^{1/8}$。因为 $s>p$，较大的权重在 $p$ 次矩中负担较轻。用原图的矩形界就能使边权集中在 $a,c\le m^{o(1)}$ 的地方，同时在两侧都有 $\mathbb E m^{-\gamma} a^r\le m^{-c_0}$，$c_0>0$ 固定。后一个估计还要迭代使用 $p$ 到 $3$ 的受限范数提升，详见英文第 2 节。

在任意正质量集合上有 $\lambda(A,B)\le(\mu(A)\nu(B))^{1/r}$。当两边质量均至少 $m^{-\delta}$ 时，其中 $\delta>0$ 是充分小的固定常数，还可用 $C(\mu(A)\nu(B))^{1/s}$。对奇异值至少 $\theta$ 的左右子空间，令 $F(a)$ 为任意单位向量绝对值在质量 $a$ 的集合上的最大平均，允许拆开原子。由条件期望和 Hölder 不等式，在两档中依次有
$$
 F(a)\le\theta^{-1} F(a^\beta)+C a^\xi .
$$
在小于 $m^{-\delta}$ 的一段用固定 $\beta>3/4$，从 $m^{-5}$ 到 $m^{-\delta}$ 只需固定步数。余下可取任意固定 $\beta>1/2$。于是每个质量至少 $m^{-5}$ 的标号上的求值泛函范数至多 $(\log m)^{\log_2(1/\theta)+o(1)}$。更轻标号用全尺度的较粗界即可。把求值泛函范数的平方取平均，得到精确维数。

<a id="english"></a>
# Near-quadratic logarithmic dimension at the half singular value

**Abstract.** We select an edge probability using only the graph. At threshold $\theta$ the singular value count of conditional expectation is at most $(\log m)^{2\log_2(1/\theta)+o(1)}$. We use different exponents on two probability ranges. The weaker exponent costs only a bounded number of iterations for all vertices above a polynomial mass cutoff.

## 1. Statement

Use the [graph hypotheses of the mixed norm lemma](1549_a_mixed_norm_gives_exact_hypercontractivity_and_polylogarithmic_spectral_counts.md#main). Both sides have $m^{3+o(1)}$ vertices, the graph has $m^{4+o(1)}$ edges, maximum degree at most $m^{1+o(1)}$, and every rectangle of sizes $u,v$ contains at most $m^{o(1)}((uv)^{2/3}+u+v)$ edges. All losses are uniform within each graph.

**Theorem 1.** There is an edge probability $\lambda$ such that, for conditional expectation $T$ between the marginal probability spaces and every fixed $0<\theta<1$,
$$
             \#\{i:\sigma_i(T)\ge\theta\}
                       \le(\log m)^{2\log_2(1/\theta)+o(1)} .           \tag{1}
$$
In particular the bound is $(\log m)^{2+o(1)}$ for thresholds tending to $1/2$. There is a second edge law $\lambda_0$ at total variation distance $o(1)$ with every edge of mass at most $m^{-4+o(1)}$, every vertex of mass at most $m^{-3+o(1)}$, and
$$
          \mathbb E_{\lambda_0} fg
              \le\|f\|_{3/2,\mu_0}\|g\|_{3/2,\nu_0}+o(1)
                    \qquad(0\le f,g\le 1) .                          \tag{2}
$$
Here $\mu_0,\nu_0$ are its marginals and the error is uniform. We make no inference on the singular values of $T$ from total variation alone.

## 2. A small moment at the higher exponent

Let $p=3/2$, $r=7/4$, and initially fix $p<s<8/5$. On both vertex classes use uniform probabilities in this section unless otherwise indicated. Maximize
$$
             m^{-4}\sum_{ij\in E} a_i c_j,\qquad
   \mathbb E\Phi(a),\mathbb E\Phi(c)\le1,\qquad
             \Phi(t)=t^s+m^{-\gamma}t^r
$$
over nonnegative weights, with a sufficiently small absolute $\gamma>0$. Let $M$ be the maximum. It is at least $m^{-o(1)}$ by testing constants. Give each edge mass proportional to $a_i c_j$, defining $\lambda$ with marginals $\mu,\nu$. As in [the mixed norm proof](1549_a_mixed_norm_gives_exact_hypercontractivity_and_polylogarithmic_spectral_counts.md#main),
$$
  N\mu_i=\frac{s a_i^s+r m^{-\gamma}a_i^r}{s+(r-s)A},
      \qquad A=m^{-\gamma}\mathbb E a^r,\qquad
  a^{s-1}+m^{-\gamma}a^{r-1}\le m^{o(1)}Sc ,                         \tag{3}
$$
where $N$ is the first side size and $S$ is adjacency divided by $m$. The reverse inequalities and formulas use the other orientation.

Both maxima are at most $m^{1/8}$. Indeed (2) of the cited proof raises the exponent of the controlled norms by $3(r-1)/2$ at each step using the second term in (3), starting at exponent $r$. After $j$ fixed steps the cost is $m^{d_j\gamma+o(1)}$ with $d_0=1/r$, $d_{j+1}=(1+d_j)/(r-1)$. First choose the number of steps large enough that conversion to supremum costs at most $m^{1/32}$, then choose $\gamma$ small. This choice is independent of $s$.

We improve the moment bound using the first term in (3). For all nonnegative $f$,
$$
             \|Sf\|_3\le m^{o(1)}
                 \left(\|f\|_{3/2}+m^{-1/3}\|f\|_\infty\right).       \tag{4}
$$
To see this take an indicator of mass $x$. On a set of mass $y$ where its image is at least $t$, one has
$$
           ty\le m^{o(1)}
              \big((xy)^{2/3}+y/m+\min(y,x/m)\big).
$$
This uses the row sum bound as well as the rectangle estimate. Since $\min(y,x/m)\le y^{2/3}(x/m)^{1/3}$, division by $y^{2/3}$ gives $ty^{1/3}\le m^{o(1)}(x^{2/3}+m^{-1/3})$. Positive entries of this image are at least $1/m$ and at most $m^{o(1)}$. Dyadic summation proves (4) for indicators. For a general input normalize the maximum to one, round all values below $m^{-2}$ up to $m^{-2}$ and again use dyadic summation and the triangle inequality.

Suppose both weights have $L^t$ norms at most $m^{o(1)}$ for some fixed $s\le t\le r$. Apply (4) to their powers $t/p$. The second term is harmless by the supremum bound, since $r/(8p)<1/3$. Using Jensen with the row sum bound gives $L^{2t}$ norms at most $m^{o(1)}$ for their images under $S$. By (3) we can thus control both weights at exponent $2t(s-1)$. Beginning with $t=s$ and stopping once this reaches or exceeds $r$ takes finitely many steps for every fixed $s>p$. In particular
$$
                  \mathbb E a^r+\mathbb E c^r\le m^{o(1)}.
$$
Choose $s\downarrow p$ sufficiently slowly to retain this conclusion by a diagonal choice. Then both higher terms in the gauge are at most $m^{-\gamma+o(1)}$ in expectation.

By (3), vertices with weights above a suitable $m^{o(1)}$ carry vanishing marginal mass. In fact for threshold $D$ the contribution from $a^s$ there is at most $D^{s-r}\mathbb E a^r$, and likewise on the other side. Restrict to edges with both weights below the chosen cutoff and renormalize to get $\lambda_0$. The edge and vertex bounds follow by $M\ge m^{-o(1)}$ and the maximum degree. For the original edge law the extremal inequality is
$$
             |\mathbb E_\lambda fg|\le
                     \|af\|_\Phi\|cg\|_\Phi ,
$$
where the norm is the least scale putting the modular expectation at most one. For tests in the unit interval, $\mathbb E a^s f^s=\mathbb E_\mu f^s+o(1)$ by (3). As in the mixed norm proof, adding any fixed positive amount to the latter $s$-norm gives an admissible scale eventually. Since $s\to p$ the $s$- and $p$-norms differ uniformly by $o(1)$ for bounded tests. Transfer to the restricted law gives (2).

## 3. Quantiles of singular functions

For the full law, the same concavity proof as in [the mixed norm lemma](1549_a_mixed_norm_gives_exact_hypercontractivity_and_polylogarithmic_spectral_counts.md#main), now using $s/r$, gives
$$
             |\mathbb E_\lambda fg|\le\|f\|_{r,\mu}\|g\|_{r,\nu}.    \tag{5}
$$
Moreover for fixed sufficiently small $\delta>0$ we have
$$
       \lambda(U,V)\le C (xy)^{1/s}
                 \qquad(x=\mu(U),\ y=\nu(V),\ x,y\ge m^{-\delta}).  \tag{6}
$$
Indeed test $a1_U$ at scale $C_1 x^{1/s}$. By (3) the $s$ term is at most $2C_1^{-s}$ and the other at most $C_1^{-r}m^{-\gamma+\delta r/s+o(1)}$. Take $\delta<\gamma p/(2r)$. Apply the same argument on the other side. All these estimates allow sets splitting individual atoms by attaching independent uniform variables at the two ends. For instance the optimizing inequality still holds after this extension by averaging the tests conditionally on each vertex and using convexity.

Fix $\theta\in(0,1)$. On the left and the right use the singular subspaces for values at least $\theta$. Any unit member $f$ is $Tg/\theta$ or $T^*g/\theta$ with $g$ in the opposite subspace of norm at most one, by inverting the singular values on these subspaces. Uniformly for each fixed $q\ge2$, the unit vectors have $L^q$ norm bounded by $C_{q,\theta}$. Indeed (5) and Jensen let us increase the norm exponent by $1/(r-1)$ per step at cost $1/\theta$.

Let $F(x)$ be the largest average of $|f|$ over mass $x$ on either side for these unit vectors, allowing split atoms. Given a set $U$ of mass $x$, take $V$ to be the top mass $y=x^\beta$ of $|g|$. Outside $V$ its values are at most $F(y)$. On $U\times V$, use Hölder with fixed large $q$ and the uniform $L^q$ bound. By (6), for fixed $1/2<\beta<1$ and $x\ge m^{-\delta}$ this gives
$$
    F(x)\le\theta^{-1}F(x^\beta)
             +C_{q,\theta}x^{(1+\beta)(1-1/q)/s-1}.                 \tag{7}
$$
Choose $q$ so the last exponent stays positive. At every $x>0$ there is also (7) with $s$ replaced by $r$ and any fixed $r-1<\beta_0<1$ in place of $\beta$, by (5), again using sufficiently large $q$.

For $x\ge m^{-5}$ at most a fixed number of the latter steps are needed to reach $m^{-\delta}$. Then at most $\log\log m/\log(1/\beta)+O(1)$ steps of (7) suffice to reach $e^{-1}$, where the average is bounded by Cauchy–Schwarz. Summing the geometric progression gives
$$
    F(x)\le C_{\theta,\beta}(\log m)^{\log(1/\theta)/\log(1/\beta)}
                                                \qquad(x\ge m^{-5}).
$$
At all smaller $x$, iterating the all-scale version alone gives $F(x)\le C_\theta(1+\log(1/x))^{C_\theta}$.

At a vertex of mass $x>0$ the evaluation functional on its singular subspace has norm at most $F(x)$. Its squared norm summed with the marginal weights gives exactly the dimension, by taking an orthonormal basis. The vertices of mass below $m^{-5}$ contribute at most $m^{3+o(1)}m^{-5}(\log m)^{O_\theta(1)}=o(1)$ by the last bound. Let $\beta$ decrease to $1/2$ after taking the upper limit. This gives (1). For varying thresholds tending to $1/2$, compare with each fixed threshold below $1/2$. $\square$
