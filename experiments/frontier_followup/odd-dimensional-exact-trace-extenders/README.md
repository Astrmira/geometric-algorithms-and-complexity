# At most two complete exact-trace extenders in every odd dimension

Let $k\ge 1$ and let $P\subset\mathbb R^{2k+1}$ be a finite set of distinct sites. Fix $B\subset P$ with $|B|=2k+2$. Call $x\notin B$ a complete extender when $\{x\}\cup A$ is the exact trace of a bounded open ball for every $(k+1)$-subset $A\subset B$. Then **at most two complete extenders exist**. No trace assumptions within $B$, no general-position hypothesis and no net assumption are needed. This extends [the spatial four-site result](../c5-four-site-extenders/README.md) to all odd dimensions, not to even dimensions. Attainment is known from the companion in dimension three; no attainment claim is made here for larger dimension.

## Disjoint traces and the parity equation

Shrink each of the finitely many witness balls slightly to make exclusions strict. A simultaneous small generic perturbation retains every chosen witness. Distinct disjoint exact traces are strictly separated by subtracting their two ball scores $2c\cdot p+b-\|p\|^2$, so their convex hulls are disjoint.

Write $[A]$ for the straight simplex on $A$ as a mod-two chain. In generic position the complete $k$-skeleton is embedded in $\mathbb R^{2k+1}$: two simplices of dimension at most $k$ have exactly their common face as intersection because the union of their vertices is affinely independent. By [Taniyama, Theorem 1.1](https://msp.org/pjm/2000/194-2/pjm-v194-n2-p14-p.pdf), applied to $B\cup\{x,y\}$ for any distinct extenders $x,y$, the sum of the linking numbers of all unordered complementary $k$-sphere boundaries is 1 modulo 2. The partitions separating $x$ and $y$ consist of boundaries of two exact-trace simplices and have linking number zero by strict separation. The remaining partitions therefore give

$$
\sum_{A\subset B,\ |A|=k} \operatorname{lk}_2(\partial[B\setminus A],\partial[A\cup\{x,y\}])=1.
$$

## Repeated cancellation, not a linking number of noncycles

Suppose $x,y,z$ are complete, and let $L=[xy]+[yz]+[zx]$ be their one-cycle. Use $*$ for the simplicial join of chains on disjoint vertex sets, use $[\varnothing]$ as its unit, and use the augmented boundary on simplices in the join identity (in particular $\partial[v]=[\varnothing]$). In the embedding, the mod-two linking number in the displayed identity is the intersection number of the first filling simplex with the second boundary. These straight simplices are in general position after perturbation of the sites. Sum over $xy,yz,zx$; using $\partial L=0$ gives

$$
\begin{aligned}
1
 &= \sum_{|A|=k} I([B\setminus A],\partial([A]*L)) \\
 &= \sum_{|A|=k} I([B\setminus A],\partial[A]*L) \\
 &= \sum_{|D|=k-1} I(\partial[B\setminus D],[D]*L).
\end{aligned}
$$

The last equality groups the boundary terms $D=A\setminus\{a\}$, since $[B\setminus(D\cup\{a\})]$, as $a$ varies in $B\setminus D$, are exactly the faces of the simplex $[B\setminus D]$.

For $r\ge 0$ let $S_r$ denote this last sum with $|D|=r$. Although $[D]*L$ need not be a cycle, the intersection boundary identity $I(\partial U,V)=I(U,\partial V)$ holds modulo two: the intersections are the endpoints of the compact one-dimensional intersection chain. Consequently for $r\ge 1$, move the boundary from the first argument to the second, use $\partial([D]*L)=\partial[D]*L$, and regroup the faces exactly as above to get $S_r=S_{r-1}$. At $r=0$, use the boundary identity directly to obtain $S_0=I(\partial[B],L)=I([B],\partial L)=0$. This contradicts $S_{k-1}=1$.

## Replay

Run python -B check.py and compare CHECK.txt to check abstract face multiplicities and the join-boundary bookkeeping over $\mathbb F_2$. The dimension-free theorem rests on the preceding chain argument and the cited linking theorem, not on the finite replay.
