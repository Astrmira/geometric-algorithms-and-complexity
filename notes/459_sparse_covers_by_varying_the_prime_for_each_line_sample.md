# 459　每次抽线换一个素数，保住整行并压低共同出现次数

2026-12-18 · [English proof](#english) · [先前的素数锚点](297_modular_anchors_for_polynomially_many_steps.md#anchor) · [需要控制的三次和](458_a_condition_on_local_tables_for_fewer_geometric_seeds.md#main) · [递归](460_subpower_seed_exponents_from_auxiliary_incidence_models.md#main)

<a id="main"></a>

## 1　只需要一张用于分组的图

给定至多 $n^{1+o(1)}$ 个标号。每行至少两项，两行至多共用一项。设有一份**辅助表示**，把各标号单射到整数平面，坐标位数至多 $n^{o(1)}$，在这份表示中每一行精确共线。每条用到的支撑线在全体标号中至多含 $n^{2/3+o(1)}$ 项。可以先给有理坐标，按点分别化为原始齐次整坐标。

**定理 1。** 可以将每行整体分给一张表，满足

* 共至多 $n^{2/3+o(1)}$ 张表，每张至多使用 $n^{2/3+o(1)}$ 个标号；
* 每标号至多在 $n^{1/3+o(1)}$ 张表中出现；
* 任意两个不同标号共同出现的表数至多 $n^{o(1)}$。

于是 [458 式 (2)](458_a_condition_on_local_tables_for_fewer_geometric_seeds.md#main) 在 $b=2/3$ 时可取 $e=0$。后续计算可使用与这份表示完全不同的真实坐标。

<a id="prime"></a>

## 2　先随机选素数，后随机选射影线

置 $P=\lceil n^{1/3}\rceil$。每次独立从 $(P/16,P]$ 内的素数按 $\log p$ 比例取 $p$，再在 $\mathbb P^2(\mathbb F_p)$ 内均匀选一条射影线 $L$。如 297 引理 2，素数权重之和为 $\Omega(P)$。任何给定非零的 $n^{o(1)}$ 位整数被随机素数整除的概率至多 $n^{o(1)}/P$。这里只用到所有不同素因子的对数和不超过该整数绝对值的对数。

每个标号及每条辅助支撑线都用最大公因子为一的三个齐次整坐标表示。线坐标可取两个不同标号的叉积再约分。所有坐标仍为 $n^{o(1)}$ 位，化模后始终有定义，点在线上的关系始终保留。把化模后落在 $L$ 上的标号组成候选集 $W$。

给定 $p$，共有 $p^2+p+1$ 条线，每点在 $p+1$ 条线上，两异点恰有一条连线。因此
$$
 \mathbb P(u\in W)=O(1/P),\qquad
 \mathbb P(u,v\in W)\le n^{o(1)}/P^2\quad(u\ne v).                \tag{1}
$$
第二式中，若两点化模后相同，原坐标的某个非零二阶子式必被 $p$ 整除。此事概率至多 $n^{o(1)}/P$，此后还要抽到经过该点的线。未合并时直接用唯一连线。

<a id="truncate"></a>

## 3　即使要求覆盖指定一行，表也不会过大

固定一条辅助支撑线 $B$，只在 $L=B\bmod p$ 时计作覆盖。这比仅要求行内所有点落在 $L$ 上更便于计数。覆盖概率为 $\Theta(P^{-2})$。对覆盖事件条件化，素数权重只改变常数因子，因为 $p^2+p+1=\Theta(P^2)$。任何原来不在 $B$ 上的标号 $v$，若化模后落到这条线上，则 $p$ 整除一个非零的 $n^{o(1)}$ 位点线内积。于是
$$
     \mathbb E(|W|\mid L=B\bmod p)
            \le n^{2/3+o(1)}+n^{1+o(1)}/P=n^{2/3+o(1)} .          \tag{2}
$$
取所有支撑线共用的两倍期望上界为截断值，超过就放弃本次抽样。每行每次仍有 $\Omega(P^{-2})$ 概率被覆盖。

独立作 $\lceil C P^2\log(2n)\rceil$ 次，$C$ 是足够大的常数。由行数至多 $n^{2+o(1)}$，以趋于一的概率全部覆盖。按 (1)，每标号出现次数和每对不同标号的共同出现次数的期望分别至多 $n^{1/3+o(1)}$ 和 $n^{o(1)}$。二项尾界允许同时取期望常数倍加 $O(\log n)$ 的上界。每行选一份实际覆盖，删去空表及未使用的标号，三项结论得证。

在 458 中用 $k=n^{2/3}$。每表内 $r_C(u)\le n^{2/3+o(1)}$，所以异标号有 $\chi(u,v)\le n^{-1/3+o(1)}$。至多 $n^{1+o(1)}$ 项的立方和为 $n^{o(1)}$ 以内，另加对角项至多一。$\square$

**为何更换素数。** 只用同一个素数反复抽线，两个同余标号会同时出现在每张经过其公共像的表中。式 (1) 把同余的概率和抽到经过该点的线的概率相乘。这里没有把近共线的实际坐标直接取模。

<a id="english"></a>

## English proof

### An auxiliary representation

There are at most $n^{1+o(1)}$ labels, rows of size at least two and no repeated pair. Suppose an auxiliary drawing assigns distinct integer points to the labels, using $n^{o(1)}$ bits per coordinate. Each row is collinear and each supporting line used contains at most $n^{2/3+o(1)}$ labels in the drawing. Rational coordinates of the same bit bound also suffice by clearing denominators separately at each point.

**Theorem 1.** Assign each whole row to one of at most $n^{2/3+o(1)}$ tables of at most $n^{2/3+o(1)}$ labels each. Each label occurs in at most $n^{1/3+o(1)}$ tables, and two distinct labels occur together in at most $n^{o(1)}$ tables. This gives $b=2/3,e=0$ in [458](458_a_condition_on_local_tables_for_fewer_geometric_seeds.md#english). The drawing is used solely for the assignment.

### Varying the prime

Put $P=\lceil n^{1/3}\rceil$. In each independent trial choose a prime in $(P/16,P]$ proportionally to $\log p$ and then a uniform projective line $L$ over $\mathbb F_p$. As in [297, Lemma 2](297_modular_anchors_for_polynomially_many_steps.md#english), total prime weight is $\Omega(P)$. A fixed nonzero integer of $n^{o(1)}$ bits is divisible by this prime with probability at most $n^{o(1)}/P$, by summing logarithms of distinct prime divisors.

Represent each point and supporting line by a primitive homogeneous integer triple. For a line take the cross product of two distinct points and divide out the gcd. These triples have the same bit bound, always reduce to projective points or lines, and preserve incidence. Let $W$ contain all labels whose reductions lie on $L$. The plane has $p^2+p+1$ lines, with $p+1$ through a point and one through two distinct points. Thus
$$
      \mathbb P(u\in W)=O(1/P),\qquad
      \mathbb P(u,v\in W)\le n^{o(1)}/P^2\quad(u\ne v).
$$
If the points coincide upon reduction, $p$ must divide a fixed nonzero two by two minor. This costs a factor at most $n^{o(1)}/P$, followed by the probability of sampling a line through the common point. Otherwise use the unique joining line.

### Truncation conditional on coverage

Count a supporting line $B$ as covered only when $L=B\bmod p$, an event of probability $\Theta(P^{-2})$. Conditional prime weights change by only a constant factor. A label originally off $B$ can now be present only if $p$ divides a nonzero point-line pairing of $n^{o(1)}$ bits. Thus
$$
          \mathbb E(|W|\mid L=B\bmod p)
                \le n^{2/3+o(1)}+n^{1+o(1)}/P=n^{2/3+o(1)} .
$$
Discard samples over twice a common upper bound for these means. Each row retains probability $\Omega(P^{-2})$ of coverage.

Take $\lceil C P^2\log(2n)\rceil$ independent trials. A union bound over at most $n^{2+o(1)}$ rows gives full coverage with high probability for large $C$. The previous estimates give expected label counts at most $n^{1/3+o(1)}$ and distinct pair counts at most $n^{o(1)}$. Binomial tails give simultaneous bounds by a constant times the means plus $O(\log n)$. Assign each row to one surviving cover and remove unused entries.

Take $k=n^{2/3}$. Each $r_C(u)\le n^{2/3+o(1)}$, so distinct labels have $\chi(u,v)\le n^{-1/3+o(1)}$ in 458. The cubic sum is subpower including the capped diagonal. $\square$

Changing the prime prevents a single congruence from forcing two labels to stay together in every sample through their common image. Only the auxiliary exact incidences are reduced.
