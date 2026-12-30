# Antipodal cap duality by signed kernel circuits

## Exact theorem

Let \(u_1,\ldots,u_m\in\mathbb R^d\) be nonzero with the \(2m\) labels \(\{u_i,-u_i\}\) distinct. Put \(U=[u_1\ \cdots\ u_m]\). A strict affine cap is the set of labels on the strictly positive side of an affine score with every other label strictly negative. For \(1\le k<m\), a strict \(k\)-cap cannot contain both members of an antipodal pair: if \(a\cdot u+b>0\) and \(-a\cdot u+b>0\), then \(b>0\) and at least one label of every pair is positive.

For a candidate cap using distinct group indices \(T\subset[m]\), \(|T|=k<m\), and signs \(s_i\in\{-1,1\}\) for \(i\in T\), the following are equivalent:

1. The \(k\)-cap \(\{s_i u_i:i\in T\}\) is absent.
2. There is a nonzero real \(\lambda\in\ker U\) such that
\[
s_i\lambda_i\ge0\quad(i\in T),\qquad
\sum_{i\in T}|\lambda_i|\ge \sum_{j\notin T}|\lambda_j|.
\]
3. There is such a \(\lambda\) which is a minimal linear circuit, supported on at most \(\operatorname{rank}(U)+1\) columns.

In particular for eight antipodal directions of rank four in linear general position (every four independent), the exact unsigned 3-cap table on 16 labels is determined by the signed coefficients and absolute weight order of the **56 five-column circuits**. The 112 opposite-pair triples are automatically absent. This is an exact characterization of geometric absence, not a statement that all abstract circuit sign patterns are realizable.

### Proof

Because \(k<m\), at least one entire pair lies outside the cap. This forces \(b<0\) in any strict cap score. Rescale coefficients by \(-b\). Then the cap is equivalent to the feasibility of
\[
s_i u_i\cdot c>1\quad(i\in T),\qquad
-u_j\cdot c>-1,\quad u_j\cdot c>-1\quad(j\notin T).
\]
The opposite selected labels are automatically negative under this normalization.

For a strictly feasible system \(Ac>b\) and nonzero nonnegative multipliers \(w\) satisfying \(w^TA=0\), necessarily \(w^Tb<0\). Conversely if the system is not strictly feasible, separate the affine set \(\{Ac-b:c\in\mathbb R^d\}\) from the open positive orthant. The separating normal can be chosen nonzero, nonnegative on the orthant; unboundedness of the affine set in its linear directions forces \(w^TA=0\), and the infimum of its linear score on the open positive orthant is zero, giving \(w^Tb\ge0\). This is the strict linear alternative.

Applied here, selected multiplier \(w_i\) becomes \(\lambda_i=s_iw_i\). Outside group \(j\), use the difference of its two opposite multipliers as \(\lambda_j\). The zero weighted row sum is \(U\lambda=0\); the nonnegative right side says that selected total multiplier mass is at least the sum of the two outside multipliers over all outside groups, which bounds their absolute differences. There must be some positive selected mass because otherwise the nonzero multiplier would have strictly negative right side sum. This proves (1) implies (2). Conversely given (2), use \(|\lambda_i|\) on each selected row and just the appropriate one of the two opposite rows on each outside group; the result is a nonzero multiplier with nonnegative right side sum. Thus (2) implies (1), including equality because the cap is strict.

For (2) to (3), fix a coordinate orthant containing the supplied vector, choosing signs freely on zero coordinates. Intersect the kernel with this closed orthant. This polyhedral cone is pointed. On it the weighted majority difference is linear in the coefficients. The given vector is a nonnegative combination of extreme rays, so at least one nonzero ray has nonnegative majority difference and all the required selected signs. For an extreme ray, the kernel restricted to its nonzero support is one-dimensional: otherwise there is a direction independent of the ray, supported there, and one may move a sufficiently small distance in both directions without leaving the orthant. Thus the support is minimally dependent, and its size is at most the rank plus one. The converse is immediate. In rank-four general position, for every sorted five-index set \(K=(i_0,\ldots,i_4)\), the circuit coefficients are \((-1)^j\det U_{K\setminus i_j}\), all nonzero, up to common sign.

## Five-point omission sufficient conditions and limitations

For \(m=8,d=4\), choose five distinct groups \(F\) and a nonzero kernel vector such that
\[
 2\sum_{i\in T}|\lambda_i|\ge \|\lambda\|_1
 \qquad (T\subset F,\ |T|=3).
\]
Select the five labels of signs \(\operatorname{sgn}\lambda_i\) (arbitrary when a coefficient is zero). Applying the theorem with this same vector to every triple proves that these labels form an unsigned safe five. With a five-column circuit supported exactly on \(F\), the condition is simply that its two largest absolute coefficients sum to at most half the total. More generally the possible unblocked triples of its signed five-support are the complements of pairs whose combined absolute coefficients exceed half the total. Two disjoint pairs cannot both exceed half; hence the graph of these heavy pairs is empty, a star, or a triangle. To see the classification, if edges \(ab,ac\) share a vertex, any edge disjoint from \(a\) must be \(bc\), and its existence forces all edges to lie in that triangle. A one-edge star is allowed. The circuit therefore excludes at least six of the ten triples of its signed support, regardless of the other columns. This is a partial structural omission mechanism, not a universal safe-five theorem by itself.

For any \(\lambda\), let \(a_1\ge\cdots\ge a_8\) be its ordered absolute coefficients. The best five-group choice for this one-vector condition uses the five largest coefficients: replacing any chosen smaller coefficient by a larger one cannot reduce the least triple weight. Consequently one vector can certify five distinct groups iff the maximum over nonzero \(\lambda\in\ker U\) of
\[
 \rho(\lambda)=\frac{2(a_3+a_4+a_5)}{\sum_{i=1}^8a_i}
\]
is at least one.

The supplied exact controls show the one-vector sufficient condition does **not** hold for all true unit-sphere stocks, even though those stocks still have safe fives. For two rational rank-four inscribed 16-label stocks (indices 3 and 4), the exact whole-kernel maximum is respectively
\[
 \frac{566671286611}{568479838335}<1,
 \qquad
 \frac{136140076957911961171792224968574398}{137940572208094374414379189622054625}<1.
\]
The independent replay verifies these entire continuous maxima, not just a finite sample of kernel vectors. In four free kernel coordinates the sign/order subdivision is generated by the hyperplanes \(\lambda_i=0\) and \(\lambda_i\pm\lambda_j=0\). Each cone is pointed since these coordinate forms span the four-dimensional dual (the kernel parameterization is injective). Within each cone numerator and denominator of \(\rho\) are linear and denominator is positive on every nonzero vector. Expressing any vector as a nonnegative sum of extreme rays shows its ratio is a weighted average of ray ratios. Every ray is the intersection of three independent active hyperplanes, so enumerating the signed cofactor kernels of three hyperplanes covers all rays. The verifier checks 64 distinct hyperplanes and 13,776 unoriented nonzero ray directions for each of these two stocks; global sign does not change the ratio. A positive comparison stock (index 2) has maximum \(6901188520/6530734491>1\).

A second structural shortcut also fails globally: one might choose two full antipodal pairs and a singleton from a third group if that group triple never occurs. Stock index 0 realizes **all 56 unsigned group triples** (at least one of their sign choices is a genuine strict cap), so that shortcut is unavailable, yet it has 178 unsigned safe fives. All these controls refute only the indicated sufficient methods, not the centrally symmetric safe-five question or free \(H(16,3)\).

## Independent geometry and true ordinary balls

The input contains five explicit integer-coordinate 16-label stocks on rational spheres (all labels in each stock have the same integer radius, and antipodes are exact). The verifier first reconstructs all 56 circuits per stock and all strict cap candidates by the signed kernel theorem. It compares the resulting full table against a separate direct halfspace power enumeration in dimension five of affine score coefficients. For each four-row rank-four subset it enumerates both cofactor ray orientations. In a candidate's closed signed score cone, the relevant rank-four active-row rays include every extreme ray; it is pointed because all affine rows span. Strict feasibility holds exactly when every label can receive a strict score on some weak feasible ray, because the sum of those rays is then strict on all labels. Thus bitwise union of the strictly scored labels is an independent exact test, even with the antipodal degeneracies. All determinants in this independent replay use permutation expansion.

For a sphere of radius \(D\), take projection pole \((0,0,0,D)\), not among any of the supplied stocks. The physical 3D points have rational coordinates \(p=x_{1:3}/(D-x_4)\). A strict cap containing no pole is precisely a strict ordinary ball triple when the pole is strictly outside the cap: the inverse stereographic formula gives a quadratic score with negative coefficient of \(\|p\|^2\). Conversely a nonempty strict cap with this sign has positive squared ball radius. We enumerate the 17 affine rows with pole as an excluded label for one exact physical control; independently enumerate the physical ball score rows
\[
 ((D-x_4)x_1,(D-x_4)x_2,(D-x_4)x_3,-\|x_{1:3}\|^2,(D-x_4)^2)
\]
with additional excluded row \((0,0,0,-1,0)\) forcing a strictly positive quadratic coefficient \(\gamma\). These are just the physical score rows multiplied by the positive squared denominator. The two ordinary ball catalogues agree exactly, and are subsets of the unsigned catalogue. All displayed safe fives are therefore real geometric controls, not abstract trace systems.

Replay \(\texttt{python3 verify.py}\) checks the full input stocks, central symmetry, inscribedness, linear general position, literal circuits, independent halfspace and ordinary ball catalogues, complete five-set safety tables and the full fan maxima. Scope: arbitrary paired-rank geometry duality for \(k<m\); the finite controls concern fully specified rational inscribed stocks. The general H16 problem remains open.
