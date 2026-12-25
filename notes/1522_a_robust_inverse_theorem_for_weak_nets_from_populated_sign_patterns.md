# 1522　弱网的反向结论，必须有多项式尺度的超平面组分出许多有质量的区域

2026-12-25 UTC · 手册第 2 问 · [多层配对及中心候选](1521_dual_trace_growth_and_weak_nets_with_guaranteed_halfspace_depth.md#main) · [English proof](#english)

<a id="main"></a>
## 1　把零星标号从符号计数中剔除

对带标号的有限点表 $P\subset\mathbb R^d$，让 $\pi_P^*(t,\mu)$ 只计至少含 $\mu |P|$ 个标号的进出位串，取至多 $t$ 个闭半空间时的最大值。设
$$
     T=\left\lceil R\log^3(3R)\right\rceil,\qquad
     B=8d(d+2),\qquad L=(B+1)(d+10).
$$

**定理 1。** 若固定 $1\le e\le d,\ A\ge1$，且
$$
           \pi_P^*(t,R^{-L})\le A t^e\qquad (1\le t\le T),          \tag{1}
$$
则 $P$ 的全部凸集有大小至多 $R^e\exp(C(1+\log\log(3R))^2)$ 的弱 $1/R$ 网。允许任意重数。只在指定半空间族上满足 (1) 时，仍有对应的深度结论。

**定理 2。** 固定 $1<e<d$ 和 $\xi>0$。存在 $\sigma>0$，只要求 (1) 在 $R^\sigma\le t\le T$ 成立，便有大小 $O(R^{e+\xi})$ 的弱网。常数可依赖 $d,e,A,\xi$。

例如若五维某些输入的最小弱网大小至少是 $R^{3+\delta}$，固定 $0<\delta<1$，则充分大时，某组 $R^\sigma$ 到 $R\log^3(3R)+1$ 个半空间分出超过 $t^{3+\delta/2}$ 个不同的位串，每个至少有 $|P|/R^L$ 个标号。这个必要条件也适用于只要求 (1) 的同一指定半空间族所对应的分离问题。许多位串本身不保证弱网很大，反向使用限于上述必要性。

## 2　两次控制

先用一般维数的配对树压到多项式个等重块。每块独立抽一个标号。一个半空间在全表与这批代表间造成的误差可以小于后续所需深度。对样本上的位串计数，还要避免把大量取样误差误认作不同位串。先用多项式大小的半空间清单近似每个测试。每个测试至多改动常数个样本位，清单中 $t$ 个测试的全部小位串合计只占 $O_d(t)$ 个样本。于是得到样本上真正的符号数上界。后续配对树不必再检查标号质量。

<a id="english"></a>
# A robust inverse theorem for weak nets from populated sign patterns

**Abstract.** In the trace criterion for weak nets it suffices to count membership vectors of polynomially large relative mass, for at most $R\log^3(3R)+1$ halfspaces. If one allows an arbitrarily small increase in the exponent above one, one can also discard all small numbers of tests. Thus a large weak-net exponent forces a polynomial-scale family of tests with many distinct populated cells.

## 1. Results

For a finite list $P$ of $n$ labels in $\mathbb R^d$ and a given family $\mathcal H$ of closed halfspaces, let $\pi_P^*(t,\mu)$ be the maximum number of distinct membership vectors each of mass at least $\mu$ under the uniform label distribution, using at most $t$ tests from $\mathcal H$. Use
$$
      T=\lceil R\log^3(3R)\rceil,\qquad B=8d(d+2),\qquad
      L=(B+1)(d+10),\qquad R\ge2 .
$$

**Theorem 1.** Fix $1\le e\le d,\ A\ge1$. If
$$
               \pi_P^*(t,R^{-L})\le A t^e\quad(1\le t\le T),        \tag{1}
$$
then there is a set $Z$ of size at most
$$
                      R^e\exp(C(1+\log\log(3R))^2)                  \tag{2}
$$
such that for every weight $w:P\to[0,1]$ of total mass at least $n/R$, some $z\in Z$ has weight at least $c n/R^{d+1}$ in every member of $\mathcal H$ containing $z$. For all halfspaces this gives a weak $1/R$-net for all convex sets.

**Theorem 2.** For $1<e<d$ and any $\xi>0$, some $\sigma>0$ suffices for the following variant. Assume (1) only for $R^\sigma\le t\le T$. Then the same depth is available with $O(R^{e+\xi})$ points.

All constants may depend on the fixed data. We treat sufficiently large $R$. Bounded ratios follow from Theorem 1 of Note 1521 with the ambient exponent $d$.

## 2. Replacing the list by equal blocks

Let $N$ be the first power of two at least $R^B$. Repeat the original labels as evenly as possible to a power of two $M\ge\max(n,N)$, so each label is repeated between $M/(2n)$ and $2M/n$ times. Write $P'$ for this list. Let $p$ denote uniform probability on $P$ and $p'$ uniform probability on $P'$, identifying subsets of $P$ with their copies. Then $p/2\le p'\le2p$.

Form the matching hierarchy of Note 1521 on $P'$ with exponent $d$, which applies by the ordinary arrangement bound. At level $N$ it gives equal blocks with representatives $r_i$, $1\le i\le N$. Write $r(v)$ for the representative of the block of label $v$. The fraction of labels at which $H(v)\ne H(r(v))$ for any fixed membership test $H$ is at most
$$
      C_d\sum_{t=2N,4N,\ldots}t^{-1/d}\log^2(2t)
                          \le C'_d N^{-1/d}\log^2(2N),              \tag{3}
$$
where the sum stops at $M$. Each crossing edge at level $t$ carries at most $M/t$ labels.

Pick $X_i$ independently and uniformly in block $i$. For an event on individual labels, the expected number of sampled occurrences is $N$ times its $p'$-probability. We will choose a sample $X$ with two simultaneous properties:
$$
M^{-1}|\{v:H(v)\ne H(X_{i(v)})\}|
                          \le 5 N^{-1/(4d)}\quad(H\in\mathcal H),   \tag{4}
$$
$$
\pi_X^*(t)\le\pi_P^*(t,R^{-L})+C_d t \quad(1\le t\le N),           \tag{5}
$$
where $i(v)$ is the block of $v$ and $\pi_X^*(t)$ counts all realized vectors on the sample. Only a finite number of different traces need be considered.

For (4) put $\epsilon=N^{-1/(4d)}$. For large $N$, (3) is below $\epsilon$. Write $D_H(v)$ for the indicator of disagreement with $r(v)$. With probability tending to one no $D_H$ has sample count greater than $4\epsilon N$. Indeed if one does, a second independent sample has count at most $2\epsilon N$ on the chosen test with conditional probability at least $1/2$, by Markov's inequality. Randomly exchange the two observations in each block independently. Conditional on the unordered pairs, there are at most $O_d(N^{d+1})$ traces of $D_H$, by counting halfspace traces on both samples and the fixed representatives. For each trace the difference of counts is a sum of independent random signs with coefficients of magnitude at most one. Its probability of exceeding $2\epsilon N$ is at most $\exp(-2\epsilon^2 N)$ by the exponential moment bound $\cosh x\le\exp(x^2/2)$. A union bound proves the claim. Combining with (3) gives (4).

## 3. Removing rare patterns without paying for the full arrangement

Set $\lambda=N^{-d-10}$. A family $\mathcal D\subseteq\mathcal H$ of size $N^{O_d(1)}$ suffices to approximate every member to symmetric-difference probability at most $\lambda$ under $p$. To see this, a maximal separated subfamily of size $J\ge2$ has all its traces distinguished on some list of $\lceil3\log(2J)/\lambda\rceil$ independent observations from $p$, by a union bound. The halfspace trace bound gives $J\le C_d(\log(2J)/\lambda)^{d+1}$, which implies the stated polynomial bound. The cases $J\le1$ are immediate.

With probability tending to one, every symmetric difference of two halfspaces of $p$-mass at most $\lambda$ meets $X$ in at most a constant number of labels. For a proof, use $N^2$ independent samples of the same stratified kind, including the original one. If a violating difference is chosen on the first sample, the other samples together miss it with conditional probability at least $1-2N^3\lambda$. Independently permute the $N^2$ observations within each block. On the combined observations there are at most $O_d(N^{6(d+1)})$ possible difference traces. The probability that a fixed trace of size at least $k$ lands entirely in the first sample is at most $N^{-2k}$, zero if two of its observations belong to one block. Take $k=4(d+1)+4$ and use a union bound. This argument requires independence across blocks and identical sampling within each block, both available here.

Now fix $t\le N$ and a tuple of $t$ members of $\mathcal D$. All its patterns with $p$-mass below $R^{-L}$ together have $p'$-mass at most $C_d t^d R^{-L}$ by the arrangement bound. Since $N\le R^{B+1}$, their expected sample count is at most $C_d N^{-9}$. For independent indicators of sum with mean $u$, the probability of at least $j$ successes is at most $u^j/j!$, by counting subsets. The number of tuples is at most $N^{C'_d t}$. Hence with probability tending to one the count is at most $C''_d t$ simultaneously for all these tuples and all $t\le N$. Replacing arbitrary tests by their $\mathcal D$ representatives changes the strings on at most $k t$ more sampled labels, by the preceding paragraph. This proves (5), jointly with (4).

## 4. Using only the stated range of test counts

Fix a sample satisfying (4) and (5). In the recursion of Note 1521 on $X$, all sublists have size at most $N$. For Theorem 1 the matching estimate on an even sublist of $t$ representatives becomes
$$
                 C\left(t^{1-1/e}\log^2(2t)
                            + t\log(2N)/T\right).                   \tag{6}
$$
Indeed use $\min(T,\lfloor(q/(2A'))^{1/e}\rfloor)$ random tests when $q$ labels remain, with $A'=A+C_d$ from (5). As in Note 1521 the probability of separating the chosen pair is at most $C(q^{-1/e}+1/T)\log(2q)$, allowing the trivial bound for small $q$. Doubling the weights gives (6).

The second term contributes at most $O(\log^2(2N)/T)=o(1/R)$ as a fraction of a node's size, summed over all its dyadic levels since every subtree has at most its full number of labels in mass. Thus in the depth-loss argument this contribution can be absorbed uniformly at every node of ratio at most $2R$. More explicitly, if all child masses are below the thresholds of Note 1521, bound the mass on the first term of (6) by the thresholds and on the second by the full subtree sizes, using the smaller bound on each edge. Increase the threshold denominator constant to leave half the loss budget for the second term. The rest of the proof of Note 1521 gives (2) and depth $c N/R^{d+1}$ at initial ratio $2R$, taking $b=d+1$ there.

For Theorem 2, set $\alpha>0$ small enough that $\alpha<1$ and $\alpha d<\xi/2$. Stop the modified recursion whenever the current ratio $r$ is below $R^\alpha$. At such nodes use Note 1521 with the ambient exponent $d$ and $b=d+1$. At larger ratios use its same level $s$ with $s\ge r^\gamma$ unless it is the leaf level. In matching, pay an additional $O(R^{\sigma e})$ pairs without any estimate when the number $q$ remaining gives a test count below $R^\sigma$. Choose $0<\sigma<1$ with
$$
                       \sigma e<\alpha\gamma(1-1/e).
$$
At every relevant level $t>s$ the additional cost is absorbed by the first term in (6). Thus the same depth induction and sum of $e$-th powers hold until stopping. At a stopping ratio $r$ the size bound increases relative to $r^e$ by at most $R^{\alpha d}\exp(O((1+\log\log(3R))^2))$. This proves the claimed exponent.

Finally take any original weights and repeat them unchanged on $P'$. The mean weights in the $N$ blocks form a weight on $X$ of total at least $N/(2R)$. The depth conclusion on $X$ transfers to $P'$ by (4), losing at most $5 N^{-1/(4d)}=o(R^{-d-1})$ in relative mass. Going back to $P$ costs at most a factor of two. This proves both theorems. $\square$

In particular a sequence needing at least $R^{3+\delta}$ weak-net points in dimension five, for fixed $0<\delta<1$, has, for all sufficiently large $R$, some $t\in[R^\sigma,T]$ with more than $t^{3+\delta/2}$ populated patterns at the stated mass threshold. Apply Theorem 2 with $e=3+\delta/2$, $A=1$ and $\xi=\delta/4$. High pattern counts alone are not sufficient for such a lower bound.
