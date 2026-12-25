# 1632　同时控制三次矩的分组数，对数恰为维数的平方根阶

2026-12-25 UTC · 手册第 2 问的关联计数 · [概率变分](1631_an_entropy_variation_that_bounds_all_centered_cubic_moments.md#main) · [原上界](1556_small_centered_cubic_moments_on_large_classes_in_a_bounded_L3_subspace.md) · [English proof](#english)

<a id="main"></a>
## 1　每组同时通过全部检验

固定 $0<\epsilon<1$。给实 $d$ 维单位球里任意一份有限概率，标号可重复。用 [前篇](1631_an_entropy_variation_that_bounds_all_centered_cubic_moments.md#main) 的加权范数 $W$。

**定理。** 可把原标号分成至多 $\exp(C_\epsilon\sqrt d)$ 组，每组用原权重归一化，在本组减去本组均值 $b$。对**每一组和每个三线性型**都有
$$
                 |\mathbb E T(X-b,X-b,X-b)|\le\epsilon W(T).
$$
充分小的固定 $\epsilon$ 下，即使只看一项由三个有界 $L^3$ 读数构成的检验，最坏分组数仍为 $\exp(\Theta_\epsilon(\sqrt d))$。这给出 [此前估计](1556_small_centered_cubic_moments_on_large_classes_in_a_bounded_L3_subspace.md) 的端点和同阶下界。

换权与分组不同。将变分所得概率相对于原概率的密度截在 $\exp(O_\epsilon(\sqrt d))$，用独立抽取把它还原为一份原权子表。只须同时近似零至三阶矩张量，其系数误差可取逆多项式。每次从剩余部分抽出一组，最后把小余量并到首组。

## 2　下界

用 $k$ 维球面上一族内积绝对值至多 $1/4$ 的单位向量，改写成秩一正交投影，作为维数至多 $k^2$ 空间里的点。若一组平均投影为 $H$，则
$$
               \mathbb E\operatorname{tr}(X-H)^3
                          =1-3\operatorname{tr}H^2+2\operatorname{tr}H^3 .
$$
等权大组中此式一致为正。原向量可取 $\exp(c k)$ 个。这些投影的秩一恒等式足以给出分组问题的下界。它们没有附带同一张平面点线图上的关联条件。

<a id="english"></a>
# Sharp square root entropy for partitions controlling cubic moments

**Abstract.** Every probability on a finite labelled list in the Euclidean unit ball of dimension $d$ admits a partition into $\exp(O_\epsilon(\sqrt d))$ classes on each of which every normalized centered cubic test is small. A single test given by an integral of three bounded linear readings into $L^3$ already requires this order in the exponent. This sharpens the [earlier partition bound](1556_small_centered_cubic_moments_on_large_classes_in_a_bounded_L3_subspace.md).

## 1. A large sublist with the original weights

Use the norm $W$ of [the entropy variation](1631_an_entropy_variation_that_bounds_all_centered_cubic_moments.md). For a probability $u$ on unit ball vectors let
$$
 \mathcal D(u)=\sup_{W(T)\le1}
       |\mathbb E_u T(X-b_u,X-b_u,X-b_u)|,\qquad b_u=\mathbb E_u X .
$$

**Theorem 1.** Given $0<\epsilon<1$ and a finite list with probabilities in dimension $d\ge1$, there is a partition of its labels into at most $\exp(C_\epsilon\sqrt d)$ classes, each with $\mathcal D\le\epsilon$ under the original probability conditioned on that class.

We omit zero weights. All cubic tests can be symmetrized since permuting slots preserves $W$. For a symmetric test with $W\le1$, polarization of $T(v,v,v)$ gives $|T(x,y,z)|\le 5$ for three unit ball inputs. Also $\|T\|_{\rm HS}\le d^{3/4}$ by taking $A=I/\sqrt d$. It follows that $\mathcal D$ changes by at most $C\|p-q\|_1$ under a change of law. Indeed the centered arguments have norm at most two and the shift of mean has norm at most $\|p-q\|_1$. The centered tensor itself is
$$
  M_3-3\mathcal S(M_2\otimes M_1)+2 M_1^{\otimes3},\qquad
                 M_j=\mathbb E X^{\otimes j},
$$
where $\mathcal S$ averages over permutations. Each raw moment has Hilbert--Schmidt norm at most one. Hence if the first three raw moments change by at most $h$ each in that norm, $\mathcal D$ changes by at most $13d^{3/4}h$.

We find a class of probability at least $\rho=\exp(-C_\epsilon\sqrt d)$ with $\mathcal D\le\epsilon/2$. Apply [Theorem 1 and Corollary 2](1631_an_entropy_variation_that_bounds_all_centered_cubic_moments.md) to the current law $u$ with $\kappa=(16/\epsilon)^2$. This gives a law $p$ with $\mathcal D(p)\le\epsilon/8$ and $D(p\Vert u)\le\kappa\sqrt d$. The negative part of the relative entropy sum is at most $1/\mathrm e$, by $x\log x\ge-1/\mathrm e$. Thus the $p$-mass where $p_i/u_i>\exp(C_1\sqrt d)$ is at most $(\kappa+1)/C_1$. Remove it and renormalize. With $C_1$ sufficiently large in terms of $\epsilon$, the resulting law $q$ has $\mathcal D(q)\le\epsilon/4$ and $q_i\le K u_i$, where $K=2\exp(C_1\sqrt d)$.

Take $h=\epsilon/(400d^{3/4})$. If some $u_i\ge h^2/(16K)$, a singleton suffices. Otherwise select labels independently with probabilities $q_i/(K u_i)$. For each $0\le j\le3$ the random tensor
$$
             R_j=K\sum_{i\ {\rm selected}} u_i x_i^{\otimes j}
$$
has mean $M_j(q)$, taking the zeroth power to be one. The expected squared error is at most $K\sum_i u_i q_i<h^2/16$. There is a selection with all four errors at most $h$. Its original mass is $R_0/K\ge 1/(2K)$ and its conditional raw moments differ from those of $q$ by at most $4h$ each. The preceding estimate gives $\mathcal D\le\epsilon/2$. Both lower bounds on the selected mass exceed $\rho$ on increasing $C_\epsilon$.

## 2. A partition and a matching lower bound

Repeat on the remaining normalized list. Stop if it is empty or has original mass at most $c\epsilon\rho$, where $c$ is a sufficiently small absolute constant. The number of steps is at most
$$
                       1+\rho^{-1}\log(1/(c\epsilon\rho)).
$$
Merge a nonempty remainder into the first class, whose original mass is at least $\rho$. Its conditional law changes by at most $2c\epsilon$ in $\ell^1$, so $\mathcal D$ stays at most $\epsilon$. This proves Theorem 1.

**Theorem 2.** For all sufficiently small fixed $\epsilon>0$ there are uniform lists for which even a single product integral with three maps of norm at most one to $L^3$ requires $\exp(\Omega(\sqrt d))$ classes. The same order holds if the absolute conditional cubic moments need only be small on average.

*Proof.* Take $k=\lfloor\sqrt d\rfloor$ and use the Frobenius space of real $k$ by $k$ matrices, padded by zeros. There are $N\ge\exp(c_0 k)$ unit sign vectors divided by $\sqrt k$ with pairwise absolute inner products at most $1/4$ for large $k$. For two independent choices the probability of a violation is at most $2\exp(-k/32)$ by the exponential moment bound $\cosh t\le\exp(t^2/2)$. Use the union bound with $c_0$ small. Put $X=vv^\top$ for these vectors.

For three independent standard Gaussian vectors $g,h,l$ in dimension $k$ we have
$$
 \mathbb E (g^\top A h)(h^\top B l)(l^\top C g)=\operatorname{tr}(ABC).
$$
Each linear reading has fourth norm at most $\sqrt3$ times the Frobenius norm, by conditioning on one Gaussian vector and using
$\mathbb E\|Ah\|^4=(\operatorname{tr}A^\top A)^2+2\operatorname{tr}((A^\top A)^2)$.
Scale each reading by $1/\sqrt3$.

In a class of size $r$ the mean $H$ satisfies $\operatorname{tr}H^2\le 1/r+1/16$. Using $X^2=X$ and cyclicity of trace gives
$$
       \mathbb E\operatorname{tr}(X-H)^3
                 =1-3\operatorname{tr}H^2+2\operatorname{tr}H^3
                 \ge 1-3/r-3/16 .
$$
For $r\ge12$ the right hand side exceeds $1/2$. Thus at sufficiently small fixed accuracy at least half the labels must lie in classes of size less than twelve, even with the averaged requirement. This proves the lower bound. $\square$

The dimension in this example grows with $k$. It gives no lower bound on the number of drawings of a single planar incidence graph.
