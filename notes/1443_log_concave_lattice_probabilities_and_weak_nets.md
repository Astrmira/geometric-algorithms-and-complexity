# 1443　格上对数凹概率的强网与平面弱网

2026-12-24 UTC · [均匀格点与体积网](1442_planar_lattice_weak_nets_and_the_danzer_rogers_problem.md#main) · [格点强网](1440_a_sharp_number_of_summands_for_weak_nets_from_projective_sumsets.md#english) · [English proof](#english)

<a id="main"></a>

## 1　去掉近似均匀和有限支撑限制

把任一非负对数凹函数限制到 $\mathbb Z^d$ 再归一化，假设格点上的总和有限且非零。允许零值、非满维支撑和无限支撑。对全部凸集，强 $1/R$ 网的大小为 $O_d(R\log(2R))$。平面上还有大小 $O(D_2(CR))$ 的弱网，其中 $C$ 为绝对常数，$D_2$ 是单位方形的面积网函数。故这整类平面概率存在线性弱网，等价于平面 Danzer 问题有肯定答案。沿任意仿射映射推出测度时，原来的网仍可随之映出。

<a id="proof"></a>

## 2　为什么层数不会累积

写 $A_j=\{x:\mu(x)\ge2^{-j}\}$，$w_j=2^{-j}|A_j|$。普通概率只给出 $\sum_j w_j\le2$。这里可加强到
$$
                         \sum_j\sqrt{w_j}\le C_d .
$$
要点在于分别为每个奇偶类选一个最重格点。同一类的每个点和该重格点取中点，结果仍是格点，且质量至少取二者几何平均。映射在本类内单射，所以过了本类第一个非空层，之后各层的 $2^{-j}$ 倍点数按几何级数衰减。各类开始的时间可以相差任意远。

按 $\sqrt{w_j}$ 分配各层参数，参数之和只有 $O_d(R)$。只对参数至少一的层取网，故无限支撑也只会生成有限个子问题。该分层还能把系数依赖于 $R$ 的一般格点上界转给这些分布，详见英文证明。

<a id="english"></a>

# Convex-set nets for log-concave weights on a lattice

**Abstract.** A probability obtained by restricting a log-concave function to a lattice admits a strong $1/R$-net for convex sets of size $O_d(R\log(2R))$. In the plane, a linear weak bound for this whole class is equivalent to a positive solution of the Danzer problem. There is no bound on the ratio of the largest to the smallest positive mass. Countably infinite supports are allowed.

## 1. A bound for the level sizes

Let $\mu$ be a probability on $\mathbb Z^d$. Put
$$
    A_j=\{x:\mu(x)\ge2^{-j}\},\qquad
    w_j=2^{-j}|A_j|,\qquad
    B=\sum_{j\ge0}\sqrt{w_j}.
$$
Each $A_j$ is finite. Summation at each point gives $\sum_j w_j\le2$ and, for every set $E$,
$$
                   \mu(E)\le\sum_{j\ge0}2^{-j}|E\cap A_j| .        \tag{1}
$$

**Lemma 1.** Suppose $\mu((x+y)/2)\ge\sqrt{\mu(x)\mu(y)}$ whenever $x$ and $y$ are in the same residue class modulo $2\mathbb Z^d$. Then
$$
                         B\le B_d=\frac{2^d}{1-2^{-1/4}} .
$$

**Proof.** For each occupied class $Q$ choose a site $z_Q$ of maximum mass there. Such a maximum exists by summability. Let $j_Q$ be the first index with $A_j\cap Q$ nonempty. For $j\ge j_Q$ the sites
$$
                 (x+z_Q)/2,\qquad x\in A_j\cap Q,
$$
are distinct lattice points of mass at least $2^{-(j+j_Q)/2}$. The total mass is one, so
$$
                    2^{-j}|A_j\cap Q|\le 2^{-(j-j_Q)/2}.
$$
Take square roots, sum in $j$ and use subadditivity of the square root over the at most $2^d$ classes. $\square$

A single global maximizer would not guarantee lattice midpoints.

## 2. A transfer valid for strong and weak nets

**Lemma 2.** If $B<\infty$, it suffices to take nets for the uniform probabilities on the nonempty $A_j$ at parameters
$$
                 T_j=RB\sqrt{w_j}\ge1,\qquad
                 \sum_{j:T_j\ge1} T_j\le RB^2 .                    \tag{2}
$$
The set of indices used is finite. This holds for any family of ranges, and preserves strongness.

**Proof.** If $E$ misses all the nets, then $|E\cap A_j|/|A_j|<1/T_j$ for every nonempty level, including those with $T_j<1$. Apply (1) to get
$$
                  \mu(E)<\sum_{j:w_j>0}w_j/T_j=1/R .
$$
All nonempty levels are subsets of the support. $\square$

## 3. Consequences for convex sets

Assume $\mu$ is the restriction to $\mathbb Z^d$ of a nonnegative log-concave function on $\mathbb R^d$, normalized by its finite positive sum on the lattice. Indicators of convex sets are allowed. Then Lemma 1 applies and
$$
                     A_j=\operatorname{conv}(A_j)\cap\mathbb Z^d
$$
for every nonempty level by convexity of the superlevel sets. We use this second assertion separately from the midpoint inequality.

**Theorem 3.** There are strong nets for all convex sets of size $O_d(R\log(2R))$. If $L_d(t)$ denotes the uniform lattice weak-net function, there are weak nets of size at most
$$
                  R B_d^2\sup_{1\le t\le R B_d^2}\frac{L_d(t)}t .
                                                               \tag{3}
$$
In dimension two the weak bound is $O(D_2(CR))$, where $D_2$ is the area-net function of the unit square and $C$ is an absolute constant.

**Proof.** Apply (2) and the [uniform lattice strong-net theorem](1440_a_sharp_number_of_summands_for_weak_nets_from_projective_sumsets.md#english) to obtain the strong bound, since each $\log(2T_j)\le\log(2R B_d^2)$. The same summation using $L_d$ proves (3).

For the planar estimate use the [lattice comparison](1442_planar_lattice_weak_nets_and_the_danzer_rogers_problem.md#english)
$$
                        L_2(t)\le D_2(48t)+4t .
$$
For $1\le a\le b$ one has $D_2(a)/a\le16D_2(b)/b$. Indeed, for $b/a\ge4$ place $\lfloor\sqrt{b/a}/2\rfloor^2$ disjoint closed subsquares of area $a/b$ inside the unit square. Each requires at least $D_2(a)$ members of a net at parameter $b$. For $b/a<4$ use monotonicity. In particular $D_2(b)\ge b/16$ by setting $a=1$. Substitution in (3) proves the claim with $C=48B_2^2$. $\square$

Conversely, the uniform probabilities on square grids are special cases. The comparison $D_2(t)\le L_2(2t)$ proves equivalence of the linear assertion for these probabilities with the classical planar Danzer problem, by [Solomon and Weiss](https://arxiv.org/pdf/1406.3807#page=2).

An affine image of a probability in the theorem inherits both net bounds by taking inverse images of convex sets and mapping the chosen points forward. The dimension in the constants is the source dimension. For the planar volume comparison the source must be planar. No conclusion about linear weak nets for arbitrary measures follows from the transfer.
