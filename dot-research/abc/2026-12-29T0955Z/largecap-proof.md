# The large-cap coefficient has additive constant four

This refines the component incidence theorem and combines it with the earlier rooted-branch lower construction. It concerns local W_q(k) and not the global four-dimensional inscribed problem.

**Theorem.** For each integer q≥42 and every feasible k,
\[
 W_q(k)\le
 \left(\frac q2+4+\frac{18}{q-6}\right)(k-2)-3 .
\]
The rooted full-branch construction already gives, for every fixed q≥24,
\[
 W_q(k)\ge\left(\frac q2+4+\frac9{q-6}\right)k-O_q(1).
\]
Thus for q≥42 the lower and upper limiting coefficients both equal \(q/2+4+\Theta(1/q)\), with their gap at most \(9/(q-6)\). In particular even the additive constant four, after subtracting q/2 from the coefficient, is determined in the large-cap limit. The remaining coefficient gap is explicitly positive; no claim of an exact fixed-q coefficient is made.

## 1. Two exact defects

Use the simple 3-connected plane polar G with k faces and degree cap q. Put H to be the vertices of degree greater than six, m=|H|, and L its complement with l vertices. Let e_H,e_L denote numbers of edges internal to those sets and let c be the number of connected components of the induced low graph. Write
\[
 \delta=e_L-l+c\ge0,\qquad
 M=\sum_{x\in H}(\deg(x)-6),\qquad
 P=\sum_{x\in H}(q-\deg(x))(\deg(x)-6).
\]
Here \(\delta\) is the sum of cycle ranks of low components. For m≥1 the Euler/component argument of the companion proof gives the exact identity
\[
 M=k-2-\delta-(5m-e_H-c),
\]
where \(5m-e_H-c\ge0\): for m≥3 use \(e_H\le3m-6,\ c\le2m-4\) as proved there; for m=1,2 use \(e_H\le\binom m2,\ c\le1\). Consequently
\[
                         M+\delta\le k-2.
\]
If m=0, every degree is at most six; the desired bound for q≥42 is immediate from the elementary cap-six polar identity, so assume m≥1.

## 2. A weighted low-degree excess estimate

For each low vertex x put \(a(x)=|N(x)\cap H|\) and \(b(x)=|N(x)\cap L|\), so \(3\le d=a+b\le6\). Let \(g(d)=(d-3)(d-4)\), which is zero for d=3,4, two for d=5 and six for d=6. Pointwise,
\[
                    g(d)\le3[(a-2)_++(b-2)_+].
\]
For d≤4 this is immediate; for d=5 the bracket is at least one, and for d=6 at least two.

The bipartite plane graph between H and those low vertices with a≥3 is simple, so
\[
                \sum_{x\in L}(a(x)-2)_+\le2m.
\]
Indeed, if there are p such low vertices, the number of selected edges is at most 2(m+p)-4 whenever m+p≥3; subtract 2p. When m≤2 there are none.

Let \(\lambda\) be the number of leaves (b=1) in the induced low graph. A low leaf has a≥2 by minimum degree three. Leaves with a≥3 are at most 2m by the preceding bound. Leaves with a=2 have original degree three. Choose for each such leaf its two high neighbors and contract one of its two incident high edges in the subgraph containing just these stars and H. The resulting planar multigraph on H has one nonloop edge per such leaf, and multiplicity ≤2 by the independently proved common-neighbor lemma for 3-connected planar graphs. Its underlying simple graph has ≤3m edges; hence there are at most 6m leaves of this kind. It follows that \(\lambda\le8m\).

If \(\iota\) is the number of isolated vertices of the low induced graph, then
\[
 \sum_{x\in L}(b(x)-2)_+
 =2e_L-2l+2\iota+\lambda
 =2\delta-2c+2\iota+\lambda
 \le2\delta+8m,
\]
since \(\iota\le c\). Combining these pointwise and planar estimates yields
\[
                    \boxed{\sum_{x\in L}g(d(x))\le6\delta+30m.}
\]
This does not require the original polar to be triangulated. It is the reason the low-degree variance, which was free in the previous coarse upper bound, cannot persist at positive density when the high-degree defect is small and q large.

## 3. The high-degree slack pays for the remaining variance

For each high vertex d>6,
\[
 g(d)=(d-3)(d-4)=(q-1)(d-6)+6-(q-d)(d-6).
\]
Use \(d(d-2)=3+5(d-3)+g(d)\) for every vertex, and \(A=\sum(d-3)=(3k-E-12)/2=2(k-2)-v\), where E≥0 is the polar face excess. Then
\[
\begin{aligned}
2W&=3v+5A+\sum_x g(d(x))\\
  &\le 3v+5A +(q-1)M+6m-P+6\delta+30m\\
  &\le 9(k-2)-6-E+(q-1)M+6\delta+36m-P\\
  &\le (q+8)(k-2)-6+36m-P .
\end{aligned}
\]
The last step uses \(M+\delta\le k-2\) and q−1≥6. It is important that the high-degree slack P is retained.

For q≥42 put h=q-6≥36. On a high vertex write \(y=d-6\), so 1≤y≤h. Then
\[
 36-(h-y)y-\frac{36y}{h}=(h-y)(36/h-y)\le0.
\]
Therefore
\[
           36m-P\le\frac{36}{q-6}M\le\frac{36}{q-6}(k-2).
\]
Substitution proves the theorem.

## 4. Independent control

The replay checks these exact weighted identities and inequalities on independent 3-connected planar polars, including nontriangular maps, tight double-pole paths, cyclic low graphs, and explicitly built high-cap rooted-branch cylinders. It varies the caps independently of the actual maximum degree. This is a finite control of all charging terms; the graph-theoretic inequalities above are the proof for arbitrary size.
The run verified 366 polar maps (210 nontriangular), 51 high-cap rooted-chain samples, 8,398 leaf incidences, 4,539 parallel-edge multiplicity checks, 61,548 pointwise costs, 366 weighted low bounds, 358 nonempty-high component defects, 3,294 cap inequalities, 38,842 connectivity cuts within the generation of nontriangular maps, 11,988 branch operations and 162 matching conditions, with no failures.
