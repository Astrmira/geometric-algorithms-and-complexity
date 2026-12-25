# 1524　最拥挤区域外的标号总量，控制等大分组的逐测试误差

2026-12-25 UTC · 手册第 2 问 · [早期的稀有位串处理](1522_a_robust_inverse_theorem_for_weak_nets_from_populated_sign_patterns.md#main) · [English proof](#english)

<a id="main"></a>
## 1　一个同时给出两种保证的分组

在 $N$ 个标号上用 $t$ 个闭半空间测试，每个进出位串算一个区域。设 $K\mid N$，固定 $e>1$。对每个 $L\le t\le K^{1/e}$ 和每组这样的测试，假设至多 $A t^e$ 个区域之外的标号合计占比至多 $B t^e/K$。只要求在完整点表上成立。

**定理 1。** 可以把标号分成 $K$ 个等大块，每块选一个原标号作代表，使得

1. 任一半空间下，标号与本块代表回答不同的比例为 $O(K^{-1/e}+L^e/K)$。
2. 代表表在任意 $t\ge L$ 个半空间下最多有 $O(t^e+t\log(2K))$ 种不同回答。

常数只依赖环境维数、$A,B,e$。可以只考虑指定的半空间族。第一条允许每个块都被横切，按每块中回答不同的标号数计费。第二条作用于同一批代表，后续取子表不丢失位串上界。

## 2　为什么要逐块重选测试分布

当还可以取出 $m$ 个块时，取约 $c m^{1/e}$ 个随机测试。剩余标号至少一半落在能放下整块的区域。利用单位距离图的加权边数，可以在某个这样的区域中取一整块，使其内部两点在下一次随机测试下的平均分歧只有 $O(m^{-1/e})$。每取一块提高高分歧测试的权重。最后才在各块独立取代表，同时控制总误差和代表的位串数。

<a id="english"></a>
# Balanced blocks from the mass outside the most populous cells

**Abstract.** Suppose that on a list of labels, for any $t$ halfspace tests, the $O(t^e)$ most populous cells miss at most an $O(t^e/K)$ fraction of the labels. We partition the labels into $K$ equal parts. For each test only an $O(K^{-1/e})$ fraction disagree with their chosen representatives, for fixed $e>1$. The same representatives satisfy a trace bound. We also allow a lower cutoff on $t$.

## 1. Statement and an averaging fact

Let $P$ be a list of $N$ labels in $\mathbb R^d$, with repetitions allowed. Let $\mathcal H$ be any family of closed halfspaces. Cells of a tuple of tests are classes of labels with the same vector of membership bits. Fix $e>1$ and $A,B\ge1$. Let $K\mid N$ and $L\ge1$.

**Theorem 1.** Suppose that for every integer $L\le t\le K^{1/e}$ and every tuple of $t$ tests, at most $A t^e$ cells together cover all but a fraction at most $B t^e/K$ of $P$. There is a partition into $K$ blocks of equal size and a choice of one representative label per block such that:

1. For every $H\in\mathcal H$ the fraction of labels differing from their block representative on $H$ is at most $C(K^{-1/e}+L^e/K)$.
2. For every integer $t\ge L$ the number of distinct vectors of the representatives on any $t$ tests is at most $C(t^e+t\log(2K))$.

Constants here and below may depend only on $d,e,A,B$. The hypothesis is required on $P$ alone. The first conclusion concerns the fraction of labels, and does not bound the number of blocks containing both bits.

We recall the unit-distance graph argument from the Haussler packing method, as in [Mustafa's note](https://arxiv.org/abs/1509.04020). On a nonempty sublist $U$ and for a probability distribution $\nu$ on the tests put
$$
  \Delta_H(S)=\frac{1}{|S|^2}\sum_{x,y\in S}|H(x)-H(y)|,\qquad
  \Delta_\nu(S)=\mathbb E_{H\sim\nu}\Delta_H(S)
$$
for nonempty $S\subseteq U$, using the membership indicator. Draw $t$ independent tests from $\nu$. For their nonempty classes $S$ on $U$ we have
$$
          \mathbb E\sum_S |S|\Delta_\nu(S)
                                  \le \frac{2d |U|}{t+1}.            \tag{1}
$$
Indeed, the set of binary vectors induced by any finite list of tests has VC dimension at most $d$ as a family on the test coordinates. On the finite point list shift each boundary to make all signs strict while keeping the bits. Then $d+1$ hyperplanes have at most $2^{d+1}-1$ full-dimensional regions.

For binary vectors of VC dimension at most $v$, the number of pairs at Hamming distance one is at most $v$ times the number of vectors. Split by the last bit and project away that bit. The union of the projections has VC dimension at most $v$ and the intersection has dimension at most $v-1$. The sum of their edge counts dominates that within both projections, and the cross edges number exactly the size of the intersection. Induction gives the claim, with the cases of dimension zero or an empty projection immediate. With multiplicities, weight each edge by the smaller endpoint multiplicity and sum the unweighted inequality over integer multiplicity thresholds. The weighted edge sum is at most $v$ times the total multiplicity.

Now draw $t+1$ tests and delete one uniformly. If the deleted test splits a remaining class into sizes $a,b$, the term contributed using that test is $2ab/(a+b)\le2\min(a,b)$. Summing over the possible deletions counts each unit edge in its unique direction. By exchangeability this proves (1).

## 2. Greedy choice of whole blocks

It suffices to work with sufficiently large $K$ and a nonempty family of tests. Take a family $\mathcal D$ of $K^{O_d(1)}$ tests approximating every test in symmetric-difference fraction at most $\lambda=K^{-d-10}$. This follows by the separated family argument in Note 1522, Section 3. Explicitly, a maximal $\lambda$-separated list of $J\ge2$ traces is distinguished on some sample of $\lceil3\log(2J)/\lambda\rceil$ labels, by a union bound. The halfspace trace bound gives $J\le C_d(\log(2J)/\lambda)^{d+1}$.

Give every member of $\mathcal D$ initial weight one. Let $a=N/K$ be the block size. When $U$ consists of $ma$ unused labels, use the normalized current weights as $\nu$ and put
$$
            t=\lfloor c_0 m^{1/e}\rfloor,\qquad
                 0<c_0<1,\quad (A+B)c_0^e\le1/2 .
$$
If $t\ge L$, every tuple of $t$ tests has at least $|U|/2$ labels in classes on $U$ of size at least $a$. Indeed outside the covering classes at most $Bt^e a$ labels remain, and the covering classes of size below $a$ account for at most $At^e a$ further labels. Formula (1) gives a choice of tests and a class $S$ of size at least $a$ with $\Delta_\nu(S)\le4d/(t+1)$. A uniform subset $F$ of exactly $a$ labels in this class has expected $\Delta_\nu(F)\le\Delta_\nu(S)$, by counting ordered distinct pairs. Fix such an $F$ with
$$
                              \Delta_\nu(F)\le C m^{-1/e}.
$$
If $t<L$, take any remaining block of size $a$. This happens on at most $O(L^e)$ steps.

Remove $F$ and multiply the weight of every $H\in\mathcal D$ by $1+\Delta_H(F)$. The factor in the total weight is $1+\Delta_\nu(F)$. Since $\log(1+x)\ge x/2$ for $0\le x\le1$, for each $H\in\mathcal D$ the final partition satisfies
$$
   \sum_F\Delta_H(F)
      \le 2\left(\log|\mathcal D|+\sum_F\Delta_{\nu_F}(F)\right)
      \le C(K^{1-1/e}+L^e),                                        \tag{2}
$$
where $\nu_F$ was used at the step selecting $F$. Here $e>1$ bounds the sum of $m^{-1/e}$ and absorbs $\log K$.

## 3. One choice of representatives for both conclusions

Sample one independent uniform label $X_F$ from each block. For $H\in\mathcal D$ the fraction of a block disagreeing with its representative is in $[0,1]$ with expectation $\Delta_H(F)$. Simultaneously for all tests in $\mathcal D$, with probability tending to one the sum over blocks is at most $C'(K^{1-1/e}+L^e)$. Indeed for any sum $Y$ of independent variables in $[0,1]$ of total mean $u$, the chord bound on the exponential gives $\Pr(Y\ge h)\le\exp((\exp(1)-1)u-h)$. Apply (2) and a union bound.

For $L\le t\le K^{1/e}$ and a fixed tuple in $\mathcal D$, the expected number of representatives outside its chosen covering cells is at most $B t^e$. This uses equality of block sizes. The same tail bound with $h=C'(t^e+t\log(2K))$ and a union bound over at most $K^{O_d(t)}$ tuples gives conclusion 2 simultaneously on $\mathcal D$ with probability tending to one. For larger $t$ it follows from the number of representatives.

Finally, with probability tending to one every symmetric difference of tests of fraction at most $\lambda$ contains at most $k=4(d+1)+4$ representatives. For completeness, take $K^2$ independent samples of the same kind, including the first one. Given a violating difference chosen on the first sample, the rest miss it with conditional probability at least $1-K^3\lambda$. Independently permute the $K^2$ observations within each block. There are $O_d(K^{6(d+1)})$ possible difference traces on the combined observations. A fixed trace of size at least $k$ lies entirely in the first sample with probability at most $K^{-2k}$, and with probability zero if two of its observations belong to one block. Exchangeability and a union bound prove the assertion.

Fix a sample satisfying all three estimates. Replacing an arbitrary test by its approximation in $\mathcal D$ changes the disagreement fraction by at most $\lambda+k/K$. Replacing $t$ tests changes vectors on at most $kt$ representatives. Both errors are absorbed in the stated bounds. This proves Theorem 1. $\square$
