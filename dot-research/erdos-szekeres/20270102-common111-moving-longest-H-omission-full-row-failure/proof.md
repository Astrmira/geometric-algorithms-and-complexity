
# Unbounded omitted ranks of one truly maximal H-prefix: all full-row cuts fail even at equality

**Theorem (negative).** For every integer m>=3 there is an actual planar general-position stock of exactly 2m+2 integer points satisfying the original common-(1,1,d) angular table with all six ranks exact, (A,a,b,d)=(2,2,m+1,1), and maximum convex size K=m+2. Its size equals the proposed canonical cardinality W=2m+2. There is one fixed H-prefix endpoint pair of a size-K convex polygon for which longest H paths can omit any one of m-1 distinct central beta ranks. Every central beta row has exactly two points; deleting *any* complete central row lowers the b rank by one while retaining a size-K convex polygon. In particular the proposed uniform bound on the distinct omitted-rank patterns for maximal H-prefix pairs is false, and the universal one-full-row deletion strategy cannot be used even on an equality class. This does not disprove the original cardinality bound, nor a safe-row theorem specifically for hypothetical overweight stocks or for the separate A=a=3,d=2 subclass.

## 1. Actual integer stock and strict slope geometry

Fix B=8 and L=8m+20. A coordinate pair (r,s) below means the actual point (B^r, -B^(L-s)). Use the labels

- A_i: r=s=4i+6, for all 0<=i<=m;
- B_i: r=4i, s=4i+12, for 0<=i<=m except i=1;
- X: r=1, s=3.

There are m+1 A labels, m B labels, and X. All x-coordinates are distinct, as are all y-coordinates. Let the upper slope boundary be h=0. A forward edge is positive (H) exactly when its r and s exponents both strictly increase in x-order. Its slope for p->q is
$$
 B^{L-s_p-r_q}
 \frac{1-B^{-(s_q-s_p)}}{1-B^{-(r_q-r_p)}}.
$$
The last factor lies between 1-1/B and 1/(1-1/B). Thus in any two consecutive positive edges p->q->z the ratio of the first slope to the second is at least
$$
 B^{(s_q-s_p)+(r_z-r_q)}(1-1/B)^2\ge(B-1)^2>1.
$$
Consequently every H path is a strict cap and no two-edge H cup exists.

Here are the exact positive and negative incidence rules. Within either A or B chain, x and y increase with the index. A forward cross-chain edge has positive slope iff its target index exceeds its source index by at least two. Indeed A_i->B_j is forward only when 4j>4i+6, i.e. j>=i+2, and then is positive; B_i->A_j is positive iff 4j+6>4i+12, i.e. j>=i+2. The remaining forward cross-chain edges are negative, always from B_i to A_j (where i-1<=j<=i+1 and both indices exist). B_0->X is negative, and X has positive edges to every point later in x-order. No other edge involving X is negative. This exhausts all possibilities. Every negative edge therefore has a B source and an A or X target. In particular no directed path contains two consecutive negative edges.

These rules show actual general position: in any x-ordered triple, if the two consecutive slopes have opposite signs they differ; if both are positive they are strictly decreasing by the displayed inequality; the negative-negative case is impossible. So no three are collinear.

## 2. Exactly one M edge; all original ranks are tight

Among the negative edges, the unique one of smallest absolute slope is B_(m-1)->A_m. The second smallest is B_m->A_m. To see this, for a negative edge p->q the absolute slope is
$$
 B^{L-s_q-r_q}
 \frac{1-B^{-(s_p-s_q)}}{1-B^{-(r_q-r_p)}}.
$$
Again the last factor lies between 1-1/B and its reciprocal. For target A_m the exponent sum r+s equals 8m+12; every other negative target (some A_j with j<m, or X) has exponent sum at most 8m+4, making the earlier-target magnitudes strictly larger. The only negative edges into A_m are from B_(m-1) and B_m, since m>=3. For B_(m-1) both the numerator is smaller and the denominator is larger than for B_m (earlier x and lower y), hence the first magnitude is strictly smaller.

Choose l as the exact arithmetic mean of these two negative rational slopes. Define L edges as slopes <l and M edges as slopes between l and h=0. There is exactly one M edge, B_(m-1)->A_m; every other negative edge is L. Neither boundary contains any connecting edge.

The anchor cup length is exactly A=2: two consecutive positive slopes decrease; two negative edges cannot be consecutive; a positive then a negative slope decreases. The only possible two-edge increasing pattern is negative then positive. It occurs, for example, along B_0->X->A_0. It cannot extend to three increasing edges. Both L and H contain edges, with no two-edge cups in either. The M cap bound is exactly d=1.

Let alpha(p) be the longest L/M cap ending at p and beta(p) the longest H/M cap starting at p, as in the original directional rank formulas a=max(alpha+Hin), b=max(beta+Lout). Since no two negative edges can be consecutive, alpha<=1. At A_m a negative incoming edge and a positive incoming edge both exist, so a=2.

The exact beta labels are
$$
 \begin{aligned}
 \beta(X)&=m+1,\\
 \beta(A_i)&=m-i,\\
 \beta(B_i)&=m-i\quad(i\ge2),\\
 \beta(B_0)&=m-1.
 \end{aligned}
$$
For this, first use H alone. Any H path along the A/B chains increases its index by at least one, or by at least two when switching chains. The same-chain paths from A_i or B_i (i>=2) to its own last index m attain m-i. From B_0 the first available H successor has index at least two, and the B_2...B_m path attains m-1. From X the A_0...A_m path attains m+1; no path can use more because first indices are nonnegative and strictly increase thereafter. The lone M edge at the end of an H/M cap, B_(m-1)->A_m, cannot improve any of these maxima: replace it by the H edge B_(m-1)->B_m, whose destination is a terminal label, with identical edge count. There is no way to follow M by H in a decreasing-slope cap, and no further M edge. This proves the beta formulas including equality.

Only B labels have L outgoing edges. Their beta is at most m-1 (all m>=3), hence beta+Lout<=m. X has no such edge and beta=m+1. Consequently b=m+1. All six actual ranks (A,a,b; L cup,H cup,M cap) are exactly (2,2,m+1;1,1,1).

## 3. Genuine maximum convex size and word-count equality

Every convex polygon consists of a monotonically increasing-slope lower cup and a decreasing-slope upper cap with the same x-extreme endpoints. Its size is the sum of edge lengths of those two chains. Every upper cap comprises an H prefix and at most one negative suffix edge. The X->A_0->...->A_m H cap has m+1 edges, and only such full-length H paths (starting X and never switching chains) attain m+1; their endpoint A_m has no negative outgoing edge. Thus all upper caps have at most m+1 edges.

If the lower cup has one edge, its polygon has at most m+2 vertices. If it has two edges, the first must be negative, so its start is a B label. From any B label the H prefix has at most m-1 edges by Section 2, and the cap length is at most m after a negative suffix. This also bounds the polygon by m+2. Lower cups cannot have three edges. The H cap from X through the entire A chain, joined by its direct chord as the lower cup, achieves m+2. It is strictly convex by the strict cap property. Thus chi=K=m+2=A+a+b-d-2.

In the canonical count formula with N=A+d-2=1 and x=a-d=1,y=b-d=m,
$$
 W=\binom N d(xy+1)+\binom N{d-1}(x+y)+\binom N{d-2}
   =2(m+1).
$$
There are exactly this many actual points, not an oversized witness. The stock is all-tight for the original half-window model, without relying on an extended angular lift.

## 4. The same true extremal endpoint pair omits every possible central rank

Consider the fixed H-prefix endpoints u=X and w=B_m. An H path from X to B_m cannot have m+1 edges: that maximum requires starting with A_0 and using same-chain unit-index advances throughout, ending at A_m instead. It does have length m, as witnessed by each of the following paths for j=0,...,m-2:
$$
 X\to A_0\to A_1\to\cdots\to A_j\to B_{j+2}\to B_{j+3}\to\cdots\to B_m.
$$
Every constituent edge is a real H edge by Section 1; the positive-slope ratio proof gives a strict cap. Its length is exactly m. With the beta labels in Section 2, the only missing beta value between the endpoint ranks m+1 and 0 is m-j-1. As j varies, it omits every rank 1,...,m-1. These m-1 omission patterns belong to **one and the same** actual longest-H endpoint pair.

Append the L edge B_m->A_m to any of those H paths, and take the direct X->A_m lower cup. The upper cap remains strictly decreasing as all preceding slopes are positive and the last one negative. Its internal vertices lie strictly above the chord; it gives a genuine m+2 vertex convex polygon. Thus the chosen pair u,w is truly a size-K extremal H-prefix pair, not just a long H path detached from the convex maximum.

For every central rank 1<=j<=m-1, the beta=j row has exactly two points: A_(m-j) and B_(m-j) unless j=m-1, in which case it is A_1 and B_0. Both points have alpha<=1<a. In particular these are the full nonexclusive rows in the prior rank-layer count. Delete both points of any one such row. Choose the maximal convex polygon just constructed whose H prefix omits beta=j. Its additional endpoint A_m has beta=0, so the whole genuine size-K polygon survives. The surviving stock still has chi=K by heredity.

On the other hand b decreases exactly by one. Every old rank-b witness must be an H/M cap from X of length m+1, since the other roots have beta+Lout<=m. It is the unique full-length H path X,A_0,...,A_m, with no M substitution possible at that length: to arrive at B_(m-1) an H path from X has length at most m-1, so appending the single M edge gives length at most m. Deleting the central A_(m-j) removes that rank-b witness. The shorter H path through all remaining A labels from X has length m, preserving b>=m. No removed stock can create new rank-b witnesses, so b=m precisely.

This proves the negative theorem: even with a finite endpoint-pair reduction and all tight directional ranks, a bounded omission-pattern assumption fails by an arbitrary factor. Furthermore no single complete central row can reduce both b and K in this exact equality family. A deletion induction might still employ non-row substitutions, or use an additional hypothesis rejecting equality ladders; the theorem does not reject every two-way Pascal decomposition, nor the original conjectured bound.

## 5. Independent physical replay

The standalone node replay.js small/default reconstructs the integer coordinates and exact rational boundary for every m in 3..8 or 3..34. It checks all triple determinants, no boundary parallel, all six directional ranks by direct oriented edge sweeps, the independent cup/cap matrix convex maximum, the exact longest H prefix and tail, the real path of each omitted rank, and redoes the six scans and convex maximum after deleting every central row. For m<=5 it also checks every nonempty substock by exact monotone-chain convex hulls. Default: 32 real stocks, 1248 points, 560 row deletions, 5373 independent hull subsets. These are controls for the direct all-size analytic construction above, not a replacement for it.
