# C1: a scale budget for sparse witness ranges under arbitrary clone weights

This obstruction concerns sparse witnesses after whole-cluster compression, not arbitrary ball ranges. A fixed roster of witnesses each touching at most polylogarithmically many distinct clusters cannot establish the full logarithmic strong-net lower bound at every polynomial threshold **for any assignment of clone multiplicities**. Multiplicities can be highly unequal, and the roster need not decompose into disjoint scales or components. No assumption about the coordinates, radii, or arrangement of its balls is required.

Let $V$ be $m$ representatives with nonnegative weights $w_v$ summing to one. Let $\mathcal R\subseteq 2^V$ consist of $L\ge1$ distinct traces of cardinality at most $H\ge1$. Write $\tau(x)$ for the minimum number of representatives hitting every $R\in\mathcal R$ with $\sum_{v\in R}w_v\ge x$. Then
$$
\int_0^1 \tau(x)\,dx \le 1 + [2\ln(2L)+2]\ln(2H).
\tag{1}
$$
Equivalently, the normalized requirement $x\tau(x)$ has this budget against logarithmic scale measure $dx/x$.

## Proof

At threshold $x>0$ take all $A(x)$ representatives of weight $w_v\ge x$. Any uncovered heavy range contains no such representative; its representatives of weight $<x/(2H)$ contribute at most $x/2$ in total. Consequently at least $x/2$ of each uncovered heavy range belongs to the middle band $x/(2H)\le w_v<x$. Let $M(x)$ denote the band's total weight. If any such range remains, $M(x)\ge x/2$. Sample from the middle band with probabilities proportional to weight, taking $\lceil 2M(x)\ln(2L)/x\rceil$ independent draws. One range is missed with probability at most $1/(2L)$, so there is an outcome that hits them all. Repeated indices need not be selected twice, and the ceiling costs at most $2M(x)/x$ where needed. Thus
$$
\tau(x)\le A(x)+[2\ln(2L)+2]M(x)/x.
$$
Each representative contributes exactly $w_v$ to $\int_0^1 A(x)\,dx$. Its contribution to the other integral is at most $w_v\int_{w_v}^{2Hw_v}dx/x=w_v\ln(2H)$ (zero weights contribute nothing). Sum over the representatives to get (1).

## Consequence for the 3D question

For disjoint nonempty clone clusters totaling $N$ points set $w_v=|C_v|/N$. Assume for the chosen witness roster only that every witness either contains an entire cluster or misses it. Its hitting problem then equals the compressed one: clone selections project to representatives and a representative selection expands by taking any one clone per chosen cluster. For $x=r/N$ this matches the integer threshold $r$. The compressed traces are actual ball traces (take one member of each cluster). A 3D ball is an affine halfspace test on lifted coordinates $(p,\|p\|^2)\in\mathbb R^4$. The VC dimension is at most five, so the number of distinct traces is $L\le\sum_{j=0}^5{m\choose j}=O(N^5)$.

Fix $0<a<b<1$. For large $N$, the interval $[\lceil N^a\rceil/N,\lfloor N^b\rfloor/N]$ has logarithmic measure $(b-a+o(1))\ln N$. Consequently some integer $r$ in that band satisfies
$$
\frac{r}{N}\tau(r/N)=O_{a,b}(1+\ln(2H)).
$$
Indeed $\tau(x)=\tau(\lceil Nx\rceil/N)$ and on the interval $\lceil Nx\rceil/(Nx)\le1+N^{-a}$. Moreover, the mass thresholds with $x\tau(x)\ge c\ln N$ have logarithmic measure $O_c(\ln(2H))$ by (1). To force the full logarithmic lower bound throughout the polynomial band, any such scheme must therefore allow $H\ge N^\delta$ for some fixed $\delta>0$. It is not enough to combine differently weighted polylogarithmic witness scales.

For fixed $A$, the construction of [117](../../../notes/117_shared_polylog_thresholds.md) has $O(\ln N)$ rounds of bounded digital arity at most $\lceil(\ln N)^A\rceil^3$. A path receives at most the sum of its interval lengths, so its full witness roster has polylogarithmic unweighted support, even before subsampling. In the disjoint whole-cluster construction of [C1](../ball-thresholds-and-precision/C1.md) the same holds uniformly for the union of witnesses. Its existential lower bound and (1) therefore match at the weakest scale, up to constants, **for that type of witness roster**. This does not upper-bound all ball traces on those samples, new constructions with polynomial support, or balls that cut through clusters.
