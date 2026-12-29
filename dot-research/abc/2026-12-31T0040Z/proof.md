# A4/A5 — Rook-complement coverage: common missed neighbors alone allow gap approaching 3; linear shared Euclidean dimension despite constant separate sign rank

This companion answers a structural question raised by the S² fixed-\(K=3\) bound: the common-missed-neighbor and triangle conditions on the noncoverage graph by themselves cannot enforce the geometric gap bound. It also supplies a separate-role versus actual shared-site dimension separation. No computational hardness or general algorithmic conclusion is claimed.

## 1. Exact common-missed-neighbor family and fractional/integer gaps

For integer \(m\ge3\), use all \(N=m^2\) labels \((i,j)\in[m]^2\). The desired reflexive symmetric coverage table has a zero exactly on pairs that share **exactly one** coordinate. Thus the noncoverage graph is the ordinary loopless \(m\times m\) rook graph \(H\). All other pairs (including each label itself) are covered.

Every pair of distinct candidates has a common missed target:
* same row: take a third column in that row, possible since \(m\ge3\);
* same column: take a third row;
* different rows and columns: take the crossing label \((i,\ell)\) for candidates \((i,j),(k,\ell)\).

These are literal common open-neighborhood intersections in \(H\), also for adjacent pairs. In particular every \(H\)-edge is in a triangle, no vertex is isolated, and no two candidates can cover the stock. Conversely the three candidates \((1,1),(2,2),(3,3)\) cover the stock because no label shares a coordinate with all three separate diagonal positions: its row and column can match at most two of them (and self is covered). Therefore the unit-cost integer optimum is \(K=3\).

Every coverage row and column has exactly
\[
 L=1+(m-1)^2=m^2-2m+2
\]
ones. Uniform primal candidate weights \(1/L\) and uniform dual target weights \(1/L\) are feasible at the same total, giving exactly
\[
 W=\frac{m^2}{m^2-2m+2},\qquad \frac{K}{W}=3-\frac6m+\frac6{m^2}\ \longrightarrow 3 .
\]
This is an honest same-radius **metric** navigation instance: give source distance \(3/2\) to all labels, set the distance between distinct covered labels equal to 1, and that between missed labels equal to 2. All nonzero distances in \([1,2]\) ensure every triangle inequality. The strict coverage criterion \(d(u,v)<d(s,v)\) is exactly the literal table. For \(m\ge5\), the gap strictly exceeds 2, so the S² fixed-\(K=3\) upper theorem is genuinely Euclidean geometry, not a consequence of the common-neighbor condition or equal source distance alone.

## 2. Actual equal-radius Euclidean realization in growing dimension

Let \(r_i=m e_i-\mathbf1\in\mathbb Z^m\), \(c=m(m-1)\), and define
\[
 u_{ij}=(c,\ r_i\otimes r_j)\in\mathbb Z^{\,1+m^2}.
\]
Here \(\otimes\) is the ordinary real tensor product of two coordinate vectors; its dot products satisfy the product identity. All vectors have squared norm \(2c^2\). Since
\[
 r_i\cdot r_k=\begin{cases}c&i=k,\\-m&i\ne k,\end{cases}
\]
we have
\[
 u_{ij}\cdot u_{k\ell}
 =c^2+(r_i\cdot r_k)(r_j\cdot r_\ell).
\]
In strict shared-site navigation from the origin, the condition is \(2u_{ij}\cdot u_{k\ell}>\|u_{ij}\|^2=2c^2\). The tensor-product term is positive when both coordinates match or both differ, and negative when exactly one matches. There are no equality comparisons. Thus the actual integer equal-radius stock realizes the table and its exact \(K,W\) above. The vectors have entries \(O(m^2)\). Their intrinsic span has dimension \((m-1)^2+1\) (the regular-simplex contrast space tensor itself, plus the constant first-axis, which can be isolated by summing all labels). The direct integer embedding has ambient dimension \(m^2+1\); an orthonormal change to intrinsic dimension preserves all geometry, not necessarily integral coordinates. A common scaling produces a genuine unit-sphere realization over the reals.

## 3. Linear lower bound on actual shared-site dimension, even with variable radii

Suppose that the same Boolean table is realized by **any** shared Euclidean points \(p_{ij}\in\mathbb R^d\setminus\{0\}\) from the origin, with potentially different source distances. For distinct sites \(p,q\), directed strict coverage means \(2p\cdot q>\|p\|^2\), with the candidate \(p\)'s own squared norm on the right.

Fix two different row indices, say 1 and 2, and put \(X_j=p_{1j}-p_{2j}\). These \(m\) vectors are nonzero: a same-column pair misses each other, whereas equal coordinates would strictly cover each other. For \(j\ne \ell\), the two same-row pairs mutually miss, while the two cross-different-row-and-column pairs mutually cover:
\[
 \begin{aligned}
 2p_{1j}\cdot p_{1\ell}&\le\|p_{1j}\|^2,&
 2p_{2j}\cdot p_{2\ell}&\le\|p_{2j}\|^2,\\
 2p_{1j}\cdot p_{2\ell}&>\|p_{1j}\|^2,&
 2p_{2j}\cdot p_{1\ell}&>\|p_{2j}\|^2 .
 \end{aligned}
\]
Subtracting gives
\[
                    X_j\cdot X_\ell<0 .
\]
A set of \(m\) nonzero vectors with mutual strictly negative inner products in \(\mathbb R^d\) has \(m\le d+1\). Indeed no nontrivial linear dependence can have both positive and negative coefficients: equating the positive and negative weighted sums and taking their common squared norm would give a strictly negative sum of cross inner products. If the coefficient nullspace had dimension at least two, it would contain a nonzero vector with coefficient sum zero, necessarily with both signs, a contradiction. Thus rank is at least \(m-1\), proving
\[
                 d\ge m-1. \tag{1}
\]
In particular \(m\ge5\) excludes any realization of this Boolean table in \(\mathbb R^3\) even with variable radii. The stronger fixed-unit-sphere K=3 gap theorem for arbitrary graphs is logically distinct; here (1) uses the specific row-column structure.

## 4. The same separate-role table has sign rank ≤9, and a fixed 10-dimensional rational realization

For indices viewed as integers, take the scalar product-type sign function
\[
 f((i,j),(k,\ell))=\big((i-k)^2-\tfrac12\big)\big((j-\ell)^2-\tfrac12\big).
\]
Its sign exactly matches coverage. Each single-coordinate factor has ordinary rank at most three (expand \(i^2-2ik+k^2-1/2\)), so \(f\) has ordinary rank at most nine by tensoring these factorizations. Hence coverage sign rank is at most nine, independently of \(m\).

An explicit Euclidean separate-role incidence realizes it without any sign-rank theorem. Put \(\phi(i)=(i^2-\tfrac12,-2i,1)\), \(\psi(k)=(1,k,k^2)\). For candidate label \((i,j)\) take inverted candidate vector
\[
 \tilde p_{ij}=(\phi(i)\otimes\phi(j),1)\in\mathbb Q^{10};
 \qquad p_{ij}=\tilde p_{ij}/\|\tilde p_{ij}\|^2.
\]
For independent target label \((k,\ell)\) take
\[
 t_{k\ell}=(\psi(k)\otimes\psi(\ell),1/2)\in\mathbb Q^{10}.
\]
Then
\[
 2\tilde p_{ij}\cdot t_{k\ell}>1\quad\Longleftrightarrow\quad f((i,j),(k,\ell))>0 ,
\]
which by inversion is precisely \(2p_{ij}\cdot t_{k\ell}>\|p_{ij}\|^2\), the separate-role first-step criterion. All quantities rational of polynomial coordinate bit length, labels distinct; the two role sets are disjoint (the original candidate last coordinate is \(1/\|\tilde p\|^2<1/2\), since the tensors here have norm greater than one). There is no assertion of coverage for unrequested columns or rows from the other role. The fixed separate-role dimension is ten, whereas forcing the *same* labels to be both candidates and targets requires dimension at least \(m-1\), even if their radii are free. The intrinsic shared upper \((m-1)^2+1\) is not asserted optimal. This is a literal geometric role-sharing obstruction.

## 5. Exact replay controls

The accompanying BigInt replay uses \(m=3,\ldots,20\). For each bank it verifies all shared coverage comparisons via the exact tensor identity (and separately computes direct integer-coordinate dots for \(m\le8\)), all literal common missed pair witnesses, the three-cover certificate, every primal/dual row or column regular count, all pairwise-negative row-difference vectors, and all separate-role sign products. In the separate-role replay the three-vector \(\phi\) is scaled by two, so its dot product is \(2(i-k)^2-1\); tensor scaling is positive and the added constant still calibrates the threshold exactly. The sign check is by direct integer tensor dot, and multiplying the original-inversion coverage difference by its positive candidate squared norm gives this same sign.

Exact counts: 18 banks, 2,865 labels, 722,649 ordered shared comparisons, 8,755 direct integer tensor dot controls, 359,892 common-miss pair witnesses, 2,865 triple-target checks and each primal/dual regular count, 207 nonzero difference vectors and 1,329 negative dot pairs, 722,649 separate-role comparisons; 16 banks already have gap \(>2\). The all-size proofs and exact dimension lower bound are analytic, not inferred from this finite replay.
