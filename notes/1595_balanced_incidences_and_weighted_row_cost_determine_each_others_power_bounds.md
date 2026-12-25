# 1595　等量关联数与带权重行代价之间不损失对数

2026-12-25 UTC · 手册第 2 问 · [删点代价](1594_exposed_rows_after_projection_and_the_cost_of_removing_heavy_labels.md#main) · [English proof](#english)

<a id="main"></a>
## 1　任意允许取子表的关联类

令 $I(N)$ 为行列各至多 $N$ 的关联表中最大的关联数。令 $H_*(R)$ 为第 1594 篇删点代价对全类和任意概率权的上确界。下式对任何允许删除行、列的有限表类都成立。固定 $p>1$ 及任意实数 $\beta$，
$$
 I(N)=O\big(N^{2-1/p}\log^\beta(2N)\big)
 \quad\Longleftrightarrow\quad
 H_*(R)=O\big(R^p\log^{p\beta}(2R)\big).
$$
两边也可同时改成紧阶，或同时改成小 $o$。证明不要求任意两行公共点少，也不要求输入正则。

## 2　两条有限不等式

若 $RI(N)<N^2$，则 $H_*(R)<2N$。先删权重大于 $1/N$ 的点。剩下任取不超过 $N$ 行，这些行的质量之和至多 $I(N)/N$，因为极大值出现在把权重全部放到至多 $N$ 个点上的时候。

反过来，若 $H_*(R)\le m\le N$，则
$$
              \frac{I(N)}N\le\frac{I(m)}m+\frac{N+m}{R}.
$$
删点集上的关联数通过保留平均度最大的 $m$ 行控制。其他关联数由重行代价和轻行门槛直接控制。因此从等量关联问题转到弱网再转回来时，无须先把两边的度数分别分成对数多档。

<a id="english"></a>
# Balanced incidences and weighted row costs

**Abstract.** In any class of finite incidence tables closed under restriction, a bound on the maximum number of incidences in a square table is equivalent to a bound on a weighted deletion cost. The conversion is exact for powers strictly above one, including any fixed logarithmic correction. We give two finite inequalities and a consequence for piercing convex hulls.

## 1. Two finite estimates

Let $\mathcal G$ be a nonempty class of finite zero-one tables closed under deleting rows or columns. Write $I(N)$ for the maximum number of ones with at most $N$ rows and at most $N$ columns. For a table with nonempty column set $X$ give its columns arbitrary probability weights. Write $E_i$ for the labels incident to row $i$. Define
$$
 \begin{aligned}
     t_i(A)&=R\,w(E_i\setminus A),\\
     H(R)&=\min_{A\subseteq X}
               \left(|A|+\sum_{i:t_i(A)\ge1}t_i(A)\right),\\
     H_*(R)&=\sup_{\mathcal G,w}H(R)
 \end{aligned}                                                      \tag{1}
$$
as in [Note 1594](1594_exposed_rows_after_projection_and_the_cost_of_removing_heavy_labels.md#english). Take the supremum as zero if no columns are available.

**Lemma 1.** For $R\ge1$ and integers $1\le m\le N$,
$$
 \begin{aligned}
 R I(N)<N^2&\quad\Longrightarrow\quad
                    H_*(R)\le N+R I(N)/N<2N,\\
 H_*(R)\le m&\quad\Longrightarrow\quad
              \frac{I(N)}{N}\le\frac{I(m)}m+\frac{N+m}{R}.
 \end{aligned}                                                      \tag{2}
$$

**Proof.** For the first implication remove the fewer than $N$ columns with weight above $1/N$. On any choice of at most $N$ rows the sum of remaining masses is at most $I(N)/N$. Indeed, the sum is the scalar product of the weights with the column degrees on those rows. Under the cap $1/N$ and total mass at most one, it is bounded by $1/N$ times the sum of the largest $N$ degrees, using all if fewer are present. The relevant subtable belongs to the class. Under the strict hypothesis there cannot be $N$ residual heavy rows. Apply the same estimate to all such rows to obtain the first bound.

For the reverse implication use a table attaining $I(N)$ with $n\le N$ columns. The case $n=0$ is immediate. Give every column weight $1/n$ and use a minimizing $A$. At most $m$ columns were removed. The incidences on these columns number at most $(N/m)I(m)$, by keeping the $m$ rows of highest degree there or all rows if fewer. On the remaining columns, heavy rows account for at most $nm/R$ incidences and light rows for at most $nN/R$. Adding and dividing by $N$ proves the second assertion. $\square$

## 2. Exact conversion

Fix $p>1$ and $\beta\in\mathbb R$. Write
$$
     U(N)=N^{2-1/p}\log^\beta(2N),\quad
     V(R)=R^p\log^{p\beta}(2R),\quad
     W(N)=N^{1/p}\log^{-\beta}(2N).
$$

**Theorem 2.** For each symbol $\mathcal O$ in $\{O,o,\Theta\}$ one has
$$
            I(N)=\mathcal O(U(N))
               \quad\Longleftrightarrow\quad H_*(R)=\mathcal O(V(R)). \tag{3}
$$

**Proof of the upper bounds.** If $I(N)\le C U(N)$ for large $N$, use $N=\lceil A V(R)\rceil$ for a sufficiently large fixed $A$. Indeed
$$
              \lim_{R\to\infty} W(\lceil A V(R)\rceil)/R
                                       = A^{1/p}p^{-\beta}.
$$
The first implication of (2) gives $H_*(R)\le2N$. If $I(N)=o(U(N))$, the argument works for every fixed $A>0$ and gives the small-order conclusion.

Suppose $H_*(R)\le C V(R)$ for large $R$. Put $m=\lfloor N/2\rfloor$ and $R=a W(N)$ for a sufficiently small constant $a>0$. Since
$$
                    \lim_{N\to\infty} V(aW(N))/N=a^p p^{-p\beta},
$$
we have $H_*(R)\le m$ for all large $N$. With $u(N)=U(N)/N$, the second implication gives
$$
                     I(N)/N\le I(m)/m+2u(N)/a .
$$
The ratio $u(m)/u(N)$ tends to $2^{-1+1/p}<1$. Geometric summation gives $I(N)=O(U(N))$. If $H_*(R)=o(V(R))$ the recurrence works for every $a>0$. Dividing by $u(N)$, taking the upper limit, and then letting $a$ tend to infinity proves the small-order conclusion.

**Proof of the matching lower bounds.** Assume the upper bounds already hold. If $H_*(R)\ge cV(R)$, take $R=a W(N)$ with $a$ large enough for $H_*(R)>2N$. The first implication of (2) forces $I(N)\ge N^2/R=U(N)/a$.

Conversely assume $I(N)\ge c U(N)$ for large $N$. For a small fixed $\lambda>0$ and $m=\lfloor\lambda N\rfloor$ the upper bound ensures $I(m)/m\le c u(N)/2$, because $u(m)/u(N)$ tends to $\lambda^{1-1/p}$. Take $R=a W(N)$ with $a>4/c$. The second implication of (2) forces $H_*(R)>m$. This yields $H_*(R)\gg V(R)$ for every large $R$, since $H_*$ is nondecreasing, $W(N+1)/W(N)$ tends to one, and $V(aW(N))\asymp N$. $\square$

## 3. What is needed for a geometric application

This argument isolates an incidence calculation from a geometric one. A realization of the kind in Note 1594 with bounded pair intersections and bounded row dimension gives a lower bound in terms of (1). For an upper bound one still has to pay for the surviving rows. Even if their individual weak-net costs are slightly superlinear in their residual masses, the next argument will permit summation without a loss in (3). The condition $p>1$ is essential to the geometric summations in this proof. We make no endpoint assertion here.
