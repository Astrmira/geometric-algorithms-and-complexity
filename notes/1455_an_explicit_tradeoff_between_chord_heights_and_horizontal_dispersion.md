# 1455　弦高档数与横坐标分散的显式平衡

2026-12-24 UTC · 手册第 2 问 · [分散选择](1362_binary_branching_in_line_pencils_and_weak_nets_for_lacunary_planar_sets.md#english) · [固定幂参数版](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#main) · [English proof](#english)

<a id="main"></a>

## 1　不用固定的幂损失

沿用 [1454 的平均弦高档数](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#english) $A$，令 $W=1+32A$，此处 $L=\ln(2R)$，$a=\ln 2$。存在绝对常数 $C$，使得
$$
 f(\mu,R)\le C R L^7 W\exp\left(
                 \frac{\sqrt{(\ln W)^2+4aL}-\ln W}{2}\right).
$$
若 $W\le L^b$，其中 $b$ 固定，进一步有
$$
                f(\mu,R)=O_b(R\sqrt W\,L^{11/2}\exp\sqrt{aL}).
$$
这里没有把固定 $\xi$ 的常数直接代入 $\xi\to0$。若 $W$ 至少是 $R$ 的一个固定正幂，用 [1454](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#main) 可将 $L^7$ 换成 $L$，常数依赖于该正幂。若 $W$ 很小且横距档数也小，[直接计数](1444_vertical_distances_to_chords_on_affine_and_projective_integer_images.md#main) 仍可能更强。

## 2　证明要点

每个移动原点只需找出一个重区间。在横序二叉树上取重后缀块，以块首为固定原点，按 [1362 引理 7](1362_binary_branching_in_line_pencils_and_weak_nets_for_lacunary_planar_sets.md#english) 先命中横坐标过于分散的选择。所余的某一档提供质量 $\Omega(u^2/(Re^u L^4))$。整个区间内到真实左端的横距相差至多两倍，故一只内接梯形即可接住该档所有向下平移的候选点。这样可使用按行抽样的分散估计，无须预先列出该档。完整的参数依赖如下。

<a id="english"></a>

# An explicit tradeoff between chord heights and horizontal dispersion

**Abstract.** A bound for subsets dispersed in horizontal distance gives a quantitative alternative to the fixed-exponent estimate for planar convex sets. When the average number of chord height bins is polylogarithmic in $R$, the extra factor beyond $R$ has logarithm at most $\sqrt{(\log 2)\log R}+O(\log\log R)$, even for arbitrary horizontal gaps. All logarithms here are natural except in the definition of a bin.

## 1. A bound with a free parameter

Let $\mu$ be a probability on a finite set of planar sites of distinct abscissae. A positive number $z$ has bin $\lfloor\log_2 z\rfloor$. For each $p$ let $J_p$ be the set of bins of its nonzero vertical distances to chords $vw$ of the sites with $x_v<x_p<x_w$. Write
$$
    W=1+32\sum_p\mu_p|J_p|,\qquad L=\log(2R),\qquad a=\log 2 .
$$
Let $f(\mu,R)$ be the minimum size of a weak $1/R$-net for convex sets.

**Theorem 1.** For $R\ge2$ and $4\le u\le 20L$, with an absolute implied constant,
$$
 f(\mu,R)\ll R L^7\exp\left(\frac{a(L+2\log L)}{u-a}\right)
                      + R W e^u L^5/u^2 .                          \tag{1}
$$

*Proof.* We use the [dispersed selection estimate, Lemma 7 and the paragraph following it](1362_binary_branching_in_line_pencils_and_weak_nets_for_lacunary_planar_sets.md#english). For $N$ labels of positive abscissa, threshold $k\le N$ and $Y=\max(2,N/k)$ take a common bound $L_*\ge\max(u,\log(4Y))$. Set $p=1/(1-a/u)$. At cost
$$
                      O((Y L_*)^p L_*^4)
$$
one can hit the hull of every $k$-selection with at most $k/B$ labels in any abscissa bin, where $B=C e^u L_*^3/u^2$ for an absolute $C$. Repetitions are allowed.

We first claim that for both horizontal orientations, every real $c$, and every subset $S$ to the right of $c$ with mass at least $1/(8R)$, we can ensure the following alternative. Either its hull contains one of the guards charged to the first term of (1), or some interval $I\subset(c,\infty)$ satisfies
$$
        \sup_{x\in I}(x-c)\le 2\inf_{x\in I}(x-c),
             \qquad \mu(S\cap\{x\in I\})\gg u^2/(R e^u L^4).       \tag{2}
$$

Take positive rational masses within a sufficiently small total variation distance and replicate them to $n$ equally weighted labels. We can take $n$ arbitrarily large. Split the horizontal order into halves by rank to depth $h=\lceil\log_2(128R)\rceil$. Put $k=\lceil n/(64R(h+1))\rceil$. At each node, with first abscissa $s$, separate the labels with $x=s$. On the $N$ others use the dispersed selection estimate for $x-s$ if $N\ge k$. Here $Y=O(RL)$, so we can take $L_*=C_0L$ for a sufficiently large absolute $C_0$ in every call. At each depth the sum of $Y$ in the calls is $O(n/k)=O(RL)$. Since $p\ge1$ and is bounded, summing over the depths costs at most
$$
            O\big((R L^2)^p L^5\big)
                  \ll R L^7\exp\left(\frac{a(L+2\log L)}{u-a}\right).
$$

The suffix with $x>c$ is a disjoint union of at most $h+1$ whole nodes and at most one leaf fragment. The fragment has at most $n/(64R)$ labels for sufficiently large $n$. Use rational approximation error below $1/(16R)$. Then one whole node contains at least $2k$ labels from $S$, using $n$ sufficiently large. If at least $k$ of these have $x=s$, take $I=\{s\}$. Otherwise select $k$ having $x>s$. If the hull of $S$ misses the guards, more than $k/B$ of them lie in one bin for $x-s$. Since $s>c$ this bin satisfies the distance condition in (2). Its mass in the replicated probability is at least $k/(nB)$. Take the original rational approximation error also below $1/(256R(h+1)B)$ to obtain (2). Splitting a group of copies across nodes causes no problem, since all counted labels belong to sites in the original interval. The same construction after reflection covers the other orientation.

For the geometric application take a segment net at threshold $1/(2R)$ in the original probability. This costs $O(RL)$ by the finite VC dimension net theorem. If $W\ge R$ take the [quadratic weak-net bound](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english), so assume $W<R$. Take the original sites and the [two-sided chord translates](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#english) with total weight $W$. These translate $q$ vertically by $\pm m2^j/16$ for $14\le m\le29$ integral and $j\in J_q$, keeping its weight on each copy.

In a missed heavy hull reflect as needed so the sites strictly above the chord between its horizontal extremes and in its left half have mass at least $1/(8R)$. Take the left endpoint abscissa as $c$ and apply (2) to these sites. Clip the interval to the left half. If the maximum height in the resulting group is $H$, the triangle on a maximizing site and the two endpoints reaches height at least $H/2$ above the chord throughout the clipped interval. This follows on the left from the distance ratio and on the right from the half-span. The trapezoid between the chord and its vertical translate by $H/2$ over the clipped interval is in the hull. Each site of height $z$ in the group has a downward copy at height between $z/8$ and $3z/16$, by taking $j=\lfloor\log_2 z\rfloor$ and $m=\lfloor16z/2^j\rfloor-2$.

The trapezoid therefore has normalized mass $\gg u^2/(R W e^u L^4)$. This family, including degenerate cases and both orientations, has bounded VC dimension. A strong net for the normalized candidates costs $O(R W e^u L^5/u^2)$ since $W<R$ and $u\le20L$. This proves (1). $\square$

## 2. Optimizing the parameter

**Corollary 2.** With $s=\log W$,
$$
             f(\mu,R)\ll R L^7 W
                     \exp\left(\frac{\sqrt{s^2+4aL}-s}{2}\right).   \tag{3}
$$
For $W\le L^b$ and any fixed $b\ge0$ one also has
$$
                 f(\mu,R)\ll_b R\sqrt W\, L^{11/2}e^{\sqrt{aL}}.    \tag{4}
$$

*Proof.* For (3) put $v=(\sqrt{s^2+4aL}-s)/2$, so $v(v+s)=aL$ and $0<v\le\sqrt{aL}$. Use $u=4+v$. We have $2v\log L\le(4-a)L$ for sufficiently large $L$, so $a(L+2\log L)/(u-a)\le v+s$. Both terms of (1) satisfy (3), and bounded $L$ costs an absolute constant.

For (4) use $u=\sqrt{aL}+\tfrac32\log L-s/2$ for sufficiently large $L$ depending on $b$. Then $u^2\asymp L$ and
$$
 \frac{a(L+2\log L)}{u-a}
              =\sqrt{aL}-\tfrac32\log L+s/2+O_b(1).
$$
Substitute in (1) and use the quadratic bound for bounded $L$. $\square$

For $W\ge R^\gamma$ with fixed $\gamma>0$, the [prescribed lists argument](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#english) gives $O_\gamma(R W L)$. The [direct counting bound](1444_vertical_distances_to_chords_on_affine_and_projective_integer_images.md#english) can be smaller when horizontal distances and chord residuals both use few bins. The worst case of [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21) remains open.
