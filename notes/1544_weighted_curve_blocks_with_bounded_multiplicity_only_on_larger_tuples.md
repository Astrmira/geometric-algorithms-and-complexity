# 1544　只限制共同出现的 $s$ 元组，空间曲线仍能按带权点块分解

2026-12-25 UTC · 手册第 2 问 · [分给真实因子](1543_assigning_rich_curve_incidences_to_actual_factors_of_a_partition_polynomial.md#main) · [原来的点对条件](1538_a_weighted_decomposition_for_rich_space_curves_with_bounded_pair_multiplicity.md#main) · [多项式分割](https://arxiv.org/pdf/1410.8871#page=1) · [English proof](#english)

<a id="main"></a>
## 1　点对可出现在任意多行中

在三维实空间取互异点，质量和为 $M\le1$，每点质量至多 $w$。每行指定一条次数至多 $D$ 的不可约复曲线上的一些实光滑点。固定 $s\ge2$。假定每 $s$ 个不同点至多共同出现在 $L$ 行，同一点在同一曲线上至多登记 $L$ 次。若底层曲线全不同，总能用 $s=D^2+1,L=1$。

**定理。** 若 $w\le c_{D,s}\delta$，可选两两不交的点块，各在次数至多 $D^2$ 的实方程上，方程复不可约。每行 $i$ 至多分给一个点块 $B(i)$，另有本行的点列 $E_i$。设 $1\le p\le s$，则同一次分解满足
$$
   \mu(S_i\setminus(B(i)\cup E_i))<\delta,\qquad
   \sum_i(\mu(E_i)/\delta)^p
    \ \le\ C_{D,s,L}\left((M/\delta)^p+
                  M^s w^{2s-2}/\delta^{3s-2}\right).
$$
块方程包含分给它的每一整条曲线。全部方程来自同一个分割多项式。特别地，在最大次数 $D^2$ 以下，[指定两个光滑点](1542_several_points_and_the_degree_cost_of_a_family_of_curves.md)的判据把 $D^2/2$ 以上的点块分离出来。

在弱网应用中，$\delta$ 取为 $1/R$ 的常数倍。先直接选质量超过 $w$ 的原子，再与右端第二项平衡，得到指数 $(3s-2)/(2s-1)<3/2$。这一步只支付各行的独立点列，尚需处理点块上的共同刺穿。

<a id="english"></a>
# Weighted curve blocks with bounded multiplicity only on larger tuples

**Abstract.** A single polynomial partition and a decomposition on its zero set give disjoint point blocks on irreducible surfaces of degree at most $D^2$. A curve needs at most one such block and one private sublist, up to a prescribed loss of mass. Multiplicity is bounded on $s$-tuples, with no bound on pair multiplicity when $s>2$. The same sublists satisfy simultaneous power estimates for every exponent from one to $s$.

## 1. Statement

Give finitely many distinct points of $\mathbb R^3$ positive masses of sum $M\le1$, each at most $w$. Let $S_i$ be finitely many rows of distinct points. Each is supported on an irreducible complex curve $C_i$ of degree at most $D$, smooth at its listed points. For fixed integers $s\ge2$ and $L\ge1$, assume every $s$ distinct points occur together in at most $L$ rows and each point is listed at most $L$ times on any one underlying curve. If the curves are distinct, $s=D^2+1$ and $L=1$ always work by Bézout.

**Theorem 1.** Suppose $0<w\le c_{D,s}\delta$ and $0<\delta\le1$, with a sufficiently small constant. There exist disjoint point blocks on irreducible surfaces of degree at most $D^2$ defined over the reals. Each row is assigned to at most one block $B(i)$, using the empty set otherwise. The entire curve of an assigned row lies on its surface. There are private sublists $E_i\subseteq S_i$ such that
$$
                  \mu(S_i\setminus(B(i)\cup E_i))<\delta               \tag{1}
$$
and simultaneously for $1\le p\le s$,
$$
       \sum_i\left(\frac{\mu(E_i)}{\delta}\right)^p
          \le C_{D,s,L}\left(\left(\frac M\delta\right)^p+
                     \frac{M^s w^{2s-2}}{\delta^{3s-2}}\right).          \tag{2}
$$
All block equations divide one nonzero real polynomial of degree at most $\delta/w$. The blocks of points are disjoint even if the surfaces meet. Private sublists can overlap.

## 2. Partition and crossing

Choose $T=\lfloor \delta/(A w)\rfloor$ with $A$ a sufficiently large constant depending only on $D,s$. Require $T\ge2$ by the choice of $c_{D,s}$. We use [the two partition estimates stated as Theorems 0.1 and 0.2 by Guth](https://arxiv.org/pdf/1410.8871#page=1). There is a nonzero real polynomial $F$ of degree at most $T$ with mass at most $C M/T^3$ in each connected component of the complement of its zero set. The real locus of each row curve meets at most $C_D T$ components.

For the weighted assertion, approximate the masses normalized by $M$ by rational probabilities, replacing their copies by distinct points tending to the original sites. Normalize the coefficient vectors of the partition polynomials to unit length and pass to a convergent subsequence. For any component of the limiting complement, join the finitely many original points in that component by finitely many paths in it and attach small closed balls there about those points. This compact connected set lies in a single component of every sufficiently late complement. Taking the limit gives the required bound. If $M=0$ there is nothing to prove.

For the crossing assertion it suffices that a curve of degree at most $D$ in three-space is cut out set-theoretically by a bounded number of equations of bounded degree. Indeed for any point outside its projective closure choose a line through the point avoiding the curve. Project to a plane from a different point on the line. The projected curve has degree at most $D$ and misses the image of the given point. Pull back its equation. Thus a basis of equations of degree at most $D$ suffices, and one can take real and imaginary parts on real points. A curve coinciding with its conjugate has real dimension at most one on this locus. For a curve distinct from its conjugate the real locus has at most $D^2$ points, sufficient as well.

## 3. Rows outside the partition surface

Ignore rows of mass strictly less than $\delta$, assigning nothing to them. If $C_i$ is not contained in $F=0$, use $E_i=S_i$ with no block. To pay for this, at most $DT$ points of this curve lie on $F=0$. In each open cell $U$ write $m_{iU}=\mu(S_i\cap U)$. Count only pieces with $m_{iU}\ge 2sw$. On each row the sum of all omitted masses, including that on the zero set, is at most $(D+2s C_D)Tw<\delta/2$ for large $A$.

Each counted piece has at least $(m_{iU}/2)^s$ total product weight of ordered $s$-tuples of distinct points, by choosing successively. Hence
$$
                 \sum_{i:\,m_{iU}\ge 2sw} m_{iU}^s
                                   \le 2^s L\mu(U)^s.
$$
Since each row meets at most $C_D T$ cells and its counted pieces have at least half its mass, the power mean inequality gives
$$
 \begin{aligned}
         \sum_i\mu(S_i)^s
            &\le 2^s(C_D T)^{s-1}\!
                     \sum_U\sum_{i:\,m_{iU}\ge 2sw}m_{iU}^s\\
            &\le C_{D,s,L} T^{s-1} (M/T^3)^{s-1}M
             = C_{D,s,L} M^s T^{-2(s-1)} .
 \end{aligned}
$$
All row sums in this section concern only the noncontained rows still being charged. Divide by $\delta^s$ and use $\mu(S_i)/\delta\ge1$ and $T\ge\delta/(2Aw)$ to obtain the second term in (2) for every $p$.

## 4. Rows on the partition surface

For each distinct contained curve take the union of its marked points. Apply [the factor assignment theorem](1543_assigning_rich_curve_incidences_to_actual_factors_of_a_partition_polynomial.md#english). In its first class put the point in $E_i$ on every original row using that incidence. This part satisfies $\sum_i\mu(E_i)\le C_D L M$. Raising to power $p\ge1$ gives the first term of (2). Its second class costs at most $C_D Tw<\delta$ per row after increasing $A$. Discard just this class. In its last class use the factor blocks and assign each row using a retained incidence to the block of its curve. This proves (1) and (2). $\square$

For $s=2$ the private cost has the same powers of $\delta,w$ as the [weighted interpolation argument](1538_a_weighted_decomposition_for_rich_space_curves_with_bounded_pair_multiplicity.md#english). Here the use of a real polynomial partition also gives the simultaneous estimates for larger tuples. The second term balances the cost $1/w$ of including all heavier atoms at $w=\delta^{(3s-2)/(2s-1)}$. This only treats private sublists. The cost of piercing selections in the common blocks still depends on their geometry.
