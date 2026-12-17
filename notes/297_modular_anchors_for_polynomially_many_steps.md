# 297　步向量数为列长的多项式时不需要共同步幅

2026-12-17 · [English proof](#english) · [短整数模型](296_short_integer_models_for_popular_differences.md#main) · [按速度分档](295_speed_levels_without_a_common_step.md#main) · [四指标下界](293_four_direction_indices_in_planar_weak_nets.md#main) · [整数与有理数复算](../experiments/verify_progression_anchors.py)

<a id="main"></a>

## 1　两个紧阶

采用 [295](295_speed_levels_without_a_common_step.md#main) 的等差列模型。任意有限实点集 $P$ 有 $N$ 个标号，每条记录是 $q$ 项等差列，$q\ge4$ 为偶数，$R=2N/q$。对 $C^2$ 映射 $F=(X,Y)$，要求它在样本上单射，沿每条记录所在实线段的坐标函数为无极点、分子分母次数均至多 $d$ 的有理函数。命中每条记录的所有半数子集的像凸包。

记 $V$ 为**不同步向量**的集合，同方向不同长度分别计数。固定 $\delta>0$ 和 $C_0\ge1$，假设
$$
 \begin{gathered}
  |V|\le q^{C_0},\\
  \text{每个 }v\in V\text{ 都有互不相交的步向量为 }v
           \text{ 的记录覆盖至少 }\delta N\text{ 个标号。}
 \end{gathered}
 \tag{1}
$$
记录总数不受第一项的限制。若每个标号 $p$ 处经过它的记录的非零横向速度绝对值 $|dX(p)v|$ 之比至多 $q^C$，取 $\beta=0$，否则取 $\beta=1$。

**定理 1。** 不要求任何共同步幅，有
$$
        \boxed{\displaystyle \tau =
         O_{\delta,C_0,C}\!\left(Rd\,G_{3+\beta}(R)\right),\qquad
        G_j(R)=\frac{(\log R)^j}{(\log\log R)^{j-1}} }
              \qquad(R\to\infty).
 \tag{2}
$$
固定 $d\ge2$、$0<\delta<1$，在 $2N/q\le R$ 的输入上取最坏值，一般速度时为 $\Theta(RG_4(R))$。若加上速度比条件，固定 $C\ge1$ 时为 $\Theta(RG_3(R))$。

[295](295_speed_levels_without_a_common_step.md#local) 不限制 $|V|$，多付一个 $\log\log R$ 因子。此处用步向量数量换掉该因子。一般平面凸集的紧阶仍开放。

<a id="anchor"></a>

## 2　只需少数几个素数

**引理 2。** 如果每个 $v\in V$ 都有 $|P\cap(P+v)|\ge\delta' N$，给定整数 $m\le N$ 及固定 $\eta>0$ 满足
$$
                    (\log(2N))^2\le m^{1-\eta},
 \tag{3}
$$
则可选
$$
          O_{\delta',\eta}\left(
                 \frac Nm\left(1+\frac{\log(2+|V|)}{\log m}\right)
                           \right)
 \tag{4}
$$
个标号，命中 $P$ 中每一条用 $V$ 中任一步向量的连续 $m$ 项等差列。这里 $m\ge2$。不要求这些短列本身出现在原始记录表中。

**证明。** 由 [296 式 (4)](296_short_integer_models_for_popular_differences.md#paths) 可同时将每个 $v$ 编成固定的非零整数 $d_v$，每项用 $O_{\delta'}(\log^2(2N))$ 位。

对充分大的 $m$，在 $m/16<p\le m$ 的素数中按 $\log p$ 成比例地抽样。总权重为 $\Omega(m)$。为完整起见，写 $\theta(x)=\sum_{p\le x}\log p$。由 $\binom{2a}a\le 2^{2a}$ 包含 $(a,2a]$ 内每个素因子，对二的幂求和再向上取整得 $\theta(x)\le4x\log 2$。取 $b=\lfloor m/2\rfloor$，有
$$
       2b\log2-\log(2b+1)
         \le\log\binom{2b}b\le\theta(m)+\sqrt m\log m .
$$
后一项来自 $p\le\sqrt m$ 的高次幂，因为阶乘相减后每个 $p^j$ 至多贡献一次 $\log p$。所以 $\theta(m)-\theta(m/16)=\Omega(m)$。

对固定 $v$，所有整除 $d_v$ 的素数的总权重至多 $\log|d_v|$。由 (3)，抽中此类素数的概率为 $O_{\delta'}(m^{-\eta})$，充分大时至多 $m^{-\eta/2}$。独立抽取
$$
          1+\left\lceil\frac{2\log(2+|V|)}{\eta\log m}\right\rceil
$$
次，并界保证存在一次选择，使每个 $v$ 至少有一个素数不整除 $d_v$。对每个抽中素数，在整数标号模该素数的剩余类中选取样本数最少的一类。每类至多 $16N/m$ 个点。凡 $p\nmid d_v$，沿相应列的前 $p$ 项恰好访问所有剩余类。合并即得 (4)。有界 $m$ 取全部标号。$\square$

<a id="upper"></a>

## 3　代回曲线上的刺点构造

若 $q\ge R$，用 [275 第 5 节](275_progressions_sparse_supports_and_entropy.md#long) 的 $O(Rd)$ 界。设 $q<R$，则 $N<R^2$。若 $q\le d G_{3+\beta}(R)$，直接用全样本。其余情形令
$$
          \ell=q/(2^{16}d),\qquad m=\lfloor\ell/2^{40}\rfloor .
$$
此时 $m\gg G_3(R)$（这里 $\gg$ 表示常数倍下界），故充分大的 $R$ 满足 (3)，例如取 $\eta=1/4$。由 (1) 可取 $\delta'=\delta/2$。于是引理 2 给出一张各方向共用的锚点表，费用为
$$
                     O_{\delta,C_0}(Rd\,\log q/\log m).
$$

由 [275 第 2、4 节](275_progressions_sparse_supports_and_entropy.md#main)，可用 $t=O_\delta(\log R/\log q)$ 个生成元表示步向量，系数分子和共同分母的绝对值均小于 $q$。这是用 $q$ 个数字所得的表示。第 296 篇的二元表示仅用来选锚点。每个锚点 $p$，比值
$$
       \frac{\det(dF(p)v,d^2F(p)[v,v])}{dX(p)v}
$$
在有定义且非零时至多占 $O_C(t^{3+\beta}\log(2tq))$ 个带符号二进档。取锚点像及每档的一个竖向偏移，[273 第 4 节](273_rational_grid_curves_and_cubic_direction_counts.md#blocks) 的长短弦给出命中。它只需要每列的每段连续 $m$ 项中有锚点。利用 $\log(2tq)=O_\delta(\log q)$ 得费用
$$
       O_{\delta,C_0,C}\!\left(
       Rd\,\frac{(\log R)^{3+\beta}}{(\log q)^{1+\beta}\log m}
                            \right).
$$
分母中两个对数均为 $\Omega(\log\log R)$，即得 (2)。这里没有把增长的 $d$ 当作常数。

## 4　紧性

一般速度的下界用 [293](293_four_direction_indices_in_planar_weak_nets.md#directions) 的构造，按 [294 定理 1](294_optimal_grid_growth_and_bits_for_four_indices.md#models) 调整边长。它只有 $q/2$ 个步向量。速度受限的情形用 [272](272_two_quadratic_coordinates_for_planar_weak_nets.md) 的 $q/2$ 个步向量。将其 $M=4h q$ 在需要时改成 $C_\delta h q$，取整数 $C_\delta\ge4$ 使 $(1-1/C_\delta)^4\ge\delta$，再如 [273 第 5 节](273_rational_grid_curves_and_cubic_direction_counts.md) 在相邻参数间增大边长。每个方向覆盖率足够，横向速度比至多 $4h\le q$，重新取充分小的映射扰动即可。两者的映射都是二次的。实际 $2N/q$ 有界时也有常数规模的一般弱网。于是对预算 $2N/q\le R$ 取上确界得到所述两个紧阶。$\square$

<a id="english"></a>

## Modular anchors for polynomially many step vectors

Let $P$ be an arbitrary set of $N$ real vectors. Each record is a $q$-term arithmetic progression in $P$, with even $q\ge4$ and $R=2N/q$. The map $F=(X,Y)$ is $C^2$ and injective on the sample. On the full segment of each record both coordinates are pole-free rational functions with numerator and denominator degrees at most $d$. The queries are all hulls of the images of half the labels of each record.

Let $V$ consist of the distinct step vectors, counting different lengths separately. Assume $|V|\le q^{C_0}$ and that for each $v\in V$ disjoint records with that step cover at least $\delta N$ labels, with $C_0\ge1$ and $\delta>0$ fixed. There is no bound of $q^{C_0}$ on the number of records. Set $\beta=1$ in general and $\beta=0$ if at each sample point $p$ the nonzero absolute values of $dX(p)v$ among incident records have ratio at most $q^C$.

**Theorem.** Without any common-step condition the transversal number is
$$
             O_{\delta,C_0,C}\left(Rd\,G_{3+\beta}(R)\right),
       \qquad G_j(R)=\frac{(\log R)^j}{(\log\log R)^{j-1}} .
$$
For fixed $d\ge2$ and $0<\delta<1$, the worst case subject to $2N/q\le R$ has order $R G_4(R)$ in general and order $R G_3(R)$ under the speed bound for fixed $C\ge1$. Without the bound on $|V|$, [295](295_speed_levels_without_a_common_step.md#english) has one extra $\log\log R$ factor.

**Anchor lemma.** Suppose $|P\cap(P+v)|\ge\delta' N$ for all $v\in V$. For $2\le m\le N$ and fixed $\eta>0$ with $\log^2(2N)\le m^{1-\eta}$, every $m$-term progression in $P$ with step in $V$ can be hit simultaneously by
$$
          O_{\delta',\eta}\left(
               \frac Nm\left(1+\frac{\log(2+|V|)}{\log m}\right)\right)
$$
labels.

By [296](296_short_integer_models_for_popular_differences.md#english) there is one integer labelling in which each $v$ gives a constant nonzero increment $d_v$ of $O_{\delta'}(\log^2(2N))$ bits. Sample primes $m/16<p\le m$ with weight $\log p$. The total weight is $\Omega(m)$ for large $m$. Indeed, writing $\theta(x)=\sum_{p\le x}\log p$, summing $\theta(2a)-\theta(a)\le\log\binom{2a}a\le 2a\log 2$ over powers of two gives $\theta(x)\le4x\log 2$. For $b=\lfloor m/2\rfloor$,
$$
     2b\log2-\log(2b+1)\le \log\binom{2b}b\le\theta(m)+\sqrt m\log m .
$$
Each prime power contributes at most once in the factorial difference, and powers of exponent at least two come from primes at most $\sqrt m$. This gives the claimed lower bound on $\theta(m)-\theta(m/16)$.

The total weight dividing $d_v$ is at most $\log|d_v|$. For large $m$ the probability of divisibility is at most $m^{-\eta/2}$. With $1+\lceil 2\log(2+|V|)/(\eta\log m)\rceil$ independent draws a union bound allows a choice such that every step survives modulo at least one prime. For each prime take the smallest residue class in the integer labelling. It has at most $16N/m$ members, and for every surviving step the first $p$ terms visit every class. Bounded $m$ can be handled by taking all labels.

**Application.** For $q\ge R$ use [275, Section 5](275_progressions_sparse_supports_and_entropy.md#long), giving $O(Rd)$. For $q\le d G_{3+\beta}(R)$ use the sample. Otherwise $N<R^2$ and $m=\lfloor q/(2^{56}d)\rfloor$ is at least a constant times $G_3(R)$, so the lemma applies with $\delta'=\delta/2$ and $\eta=1/4$. We obtain $O_{\delta,C_0}(Rd\log q/\log m)$ anchors.

Use the $q$-digit representation of [275, Sections 2 and 4](275_progressions_sparse_supports_and_entropy.md#main) for counting scales. The binary representation in 296 was only needed to find the anchors. With $t=O_\delta(\log R/\log q)$ generators, each anchor costs $O_C(t^{3+\beta}\log(2tq))$ points, counting its image and one vertical offset per occupied signed dyadic scale of $\det(dF(p)v,d^2F(p)[v,v])/dX(p)v$ where defined and nonzero. The chord argument in [273, Section 4](273_rational_grid_curves_and_cubic_direction_counts.md#blocks) only needs an anchor in each consecutive run of $m$ labels. As $\log(2tq)=O_\delta(\log q)$, the cost is
$$
          O_{\delta,C_0,C}\!\left(Rd\,\frac{(\log R)^{3+\beta}}
                                     {(\log q)^{1+\beta}\log m}\right).
$$
Both logarithms in the denominator are $\Omega(\log\log R)$. The bound is uniform in $d$.

**Sharpness.** The four-index construction in [293](293_four_direction_indices_in_planar_weak_nets.md#english), adjusted as in [294](294_optimal_grid_growth_and_bits_for_four_indices.md#english), uses $q/2$ steps. So does the bounded-speed construction of [272](272_two_quadratic_coordinates_for_planar_weak_nets.md). In the latter choose $M=C_\delta h q$ with an integer $C_\delta\ge4$ such that $(1-1/C_\delta)^4\ge\delta$, then increase $M$ between successive parameters as in [273, Section 5](273_rational_grid_curves_and_cubic_direction_counts.md). Rechoose the perturbations on the new box. The speed ratio is at most $4h\le q$. Both maps have degree two. For bounded actual $2N/q$, the general planar weak-net theorem gives constant cost. This proves the two worst-case orders. $\square$
