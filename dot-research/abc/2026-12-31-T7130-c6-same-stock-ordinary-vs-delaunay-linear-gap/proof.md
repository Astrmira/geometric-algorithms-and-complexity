# C6/C5: a literal three-digit cylinder stock with polynomial versus linear omission gap

## Theorem

For all sufficiently large integers m there are N=m³ distinct rational physical sites in R³ with the following simultaneous properties.

* For actual ordinary open-ball traces of size at least four, the largest subset containing no entire such trace has size at most \(3m^2-3m+1=O(N^{2/3})\).
* There is a subset of at least \(cN\) sites, for an absolute c>0, containing no four contacts of any genuine strictly empty circumsphere. The affine four-point and lifted five-point determinants of the whole stock are all nonzero.
* Inverse stereographic projection of these N sites and addition of the north pole gives a genuine inscribed simplicial four-polytope on N+1 vertices with a facet-independent set of size at least cN. Its ordinary-ball trace bank in the chosen chart still has the first property.

The stock is an explicit exponent-tie refinement of the main C5 three-digit digital cylinder. The no-carry ordinary traces are preserved, but they do not transfer to true empty tetrahedra. This is a positive same-physical-stock separation, not an upper bound on the independence of general inscribed four-polytopes, nor a solution of the C6 polynomial-rate question. The finite certificate below is independent of m and covers all sufficiently large m, including all possible digit gap values, not merely samples of labels at any bounded size. No logarithmic bit-length claim is made.

## 1. Rational sites and unique determinant orders

Write \(i=H m^2+r m+j\), with digits H,r,j from 0 through m−1. Define positive integer exponents using
\[
 K_0=4N^2+1,\qquad \delta_i=K_0 i+i^2,\qquad
 L=100(1+\max_i\delta_i).
\]
For a positive integer D sufficiently large (chosen last) put \(q=D^{-1}\) and
\[
 t_i=j q^L+r q^{L(2m-1)}+Hq^{L(2m^2-1)},\qquad
 w_i=q^{4L(i+1)+2\delta_i},\qquad
 x_i=\frac{2w_i}{1+w_i^2},
\]
\[
 p_i=(x_i,\,(1-t_i^2)/(1+t_i^2),\,2t_i/(1+t_i^2)).
\tag{1}
\]
They lie on the actual unit circular cylinder and have distinct x-coordinates strictly decreasing with i. Their t-order is strict lexicographic (j,r,H) for large D. Let d(i,j) be 1 for different low columns, m for the same column but different middle rows, and m² for the same full lower address (necessarily different high digits). For any three distinct labels let C_T be the sum of their three d values. Their signed t-Vandermonde has lowest q-exponent \(L(2C_T-3)\), coefficient equal to the product of the three signed first-differing-digit gaps, and sign given by actual t-order.

After positive row scaling by \(1+t_i^2\) and a fixed column transform of positive determinant, the affine determinant in coordinates (1,x,y,z) is the determinant in (1,t,t²,X), with \(X_i=x_i(1+t_i^2)\). Indeed \((1+t^2)(1,y,z)=(1+t^2,1-t^2,2t)\); putting x in the last column and taking (1,t,t²) uses a transform of positive determinant \(1/4\) as in the main cylinder proof. The actual lift norm is \(1+x_i^2\); subtract the constant column from it to obtain (1,t,t²,X,Y), with \(Y_i=x_i^2(1+t_i^2)\), again with exactly the same sign. We always write rows in increasing numeric order.

For four rows, the determinant term that removes row i at zero-based position s into the final X column has exponent
\[
 L+2\{L(2i+C_{\rm remaining})+\delta_i\}
\]
and sign \((-1)^{s+3}\) times the Vandermonde sign of the other three rows. For five rows the term that removes rows i<k at zero-based positions s<t into the X,Y columns has exponent
\[
 9L+2\{L(4i+2k+C_{\rm remaining})+2\delta_i+\delta_k\}
\]
and sign \((-1)^{s+t}\) times the remaining triple's Vandermonde sign. This second formula follows because the 2×2 removed X,Y minor is
\((1+t_i^2)(1+t_k^2)x_i x_k(x_k-x_i)\), with strictly negative leading sign, leading coefficient magnitude 8 and exponent \(L(8i+4k+12)+4\delta_i+2\delta_k\).

Since L>100 max δ, the minimum term is determined first by the integer base costs \(2i+C_T\) or \(4i+2k+C_T\), and then respectively by the smaller δ_i or the smaller \(2\delta_i+\delta_k\). The refined minimum is unique. For affine rows this is strict monotonicity of δ_i. For different ordered pairs i<k, the weighted δ value is unique: if the weighted index sum \(T=2i+k\) differs, K_0 exceeds all possible differences of \(2i^2+k^2\); if T agrees, write \(2i^2+k^2=2i^2+(T-2i)^2\), strictly decreasing for \(i<T/3\). The square term is thus unequal for distinct pairs with this fixed T. All affine and lift determinants have a unique nonzero leading term and exactly its sign for \(q>0\) sufficiently small. Every rational entry is an analytic rational function of q near zero with denominator nonzero at zero. Since the finite stock has finitely many determinants, one common sufficiently large integer D realizes every predicted strict sign. No approximation of a determinant with an uncertain zero sign is involved.

Given a sorted four-label set I and an outsider u, the sign of its power for the sphere through I is the product of the affine determinant sign of I and the lifted determinant sign of the sorted five-label set, with the latter multiplied by the parity of moving u from last to its sorted position. This is the cofactor expansion of a supporting-functional determinant with norm coefficient equal to the affine minor, divided by that nonzero minor. Positive is exterior, negative interior. Both positive row scalings and the positive column transforms above preserve the sign of each determinant, so the formula in integer costs tests literal ordinary spheres.

## 2. Every old no-carry ordinary four-trace survives

Let two numeric labels a,b have all three digits strictly increasing from a to b. Their four no-carry path labels are a, the result of replacing a's low digit by b's, then replacing its middle digit by b's, then b. These form a strict true ordinary four-trace.

For completeness put \(A=x_a\), let \(v_i=(y_i,z_i)\) be its physical unit circular direction, and use the ball center \((A,A^2v_b)\) with radius squared \(A^2+(1-A^2)^2\). Its actual power at i divided by \(A^2\) is
\[
 z^2-2z+U,\quad z=x_i/A,\quad U=\|v_i-v_b\|^2 .
\]
For \(i<a\), z>2 for large D, so it is strictly outside. For \(i\ge a\), \(0<z\le1\), and for \(i>a\) the z exponent is \(4L(i-a)+2(\delta_i-\delta_a)\), up to a bounded factor, while for \(i=a\), z=1 exactly. If the first differing digit of i from b has place M in {1,m,m²}, U has exponent \(L(4M-2)\) with positive bounded leading coefficient (use exact stereographic circle chord length, or its leading term \(4(t_i-t_b)^2\)). Whenever \(i-a<M\), U/z tends to zero, because the exponent difference is at least \(2L-2\max\delta>0\); whenever \(i-a\ge M\), U/z tends to infinity (exponent difference at most \(-2L\)). Thus exactly the first case passes the strict test \(U<2z-z^2\), and the equal label b always passes by U=0. For these increasing-digit a,b, the passing label of each first differing digit place is the unique label congruent to b modulo M in the half-open integer interval [a,a+M). They are precisely the three intermediate path labels, together with b. All other labels fail strictly. This is the original digital no-carry argument with its exponents multiplied by L and only dominated relative shifts; the exact circle formula, true 3D powers and strict sign margins are retained. The finite number of such path tests can be joined to §1 in choosing a single D.

Any subset containing no true four-trace avoids every such path. Remove its least low-column label on each fixed (H,r) line, at most m² labels. The remainder with each fixed j>0 cannot contain a no-carry three-corner pattern in (H,r), because that path's first site has a smaller original selected low digit on its line and these four labels form a forbidden no-carry trace. A corner-free m×m grid selects at most 2m−1 sites: if a selected column occurrence has an occurrence in a later row, it must be its current row minimum, otherwise the two occurrences and that earlier column form a corner. Charge at most one nonfinal column occurrence to each row except the final row, and at most one final occurrence per column. The j=0 slice of the remainder is empty. This gives the claimed ordinary omission upper \(m^2+(m-1)(2m-1)=3m^2-3m+1\).

## 3. Linear-size actual empty-tetrahedron-free subset

For m sufficiently large take the subset S of all labels whose three digits are multiples of 10 in the interval \([10,\lfloor m/20\rfloor]\). Its mass is \(\lfloor m/200\rfloor^3\), hence \(|S|\ge N/400^3\) for all sufficiently large m. All digit changes by ±1 considered next exist inside the original stock without carry or wrap and produce a different label outside S.

We prove every quartet of S has an outsider strictly inside its actual circumsphere, using integer sign criteria and a finite universal order-type check. Sort the quartet numerically and denote its first label a. The only three outsiders ever needed are
\[
 a+1,\quad a-1,\quad a+m ,
\tag{2}
\]
which change respectively the low digit by +1, the low digit by −1, or the middle digit by +1. Because selected digits are interior, all are legitimate stock labels and none lies in S. The checker below exhausts all possible digit-order relations, including equal digits and all possible weighted-sum order types within each weak order. It does not enumerate only small representative m or arbitrary random digit gaps.

### 3.1 Mixed-radix comparison

In a triple of rows let n₂ be the number of unordered pairs with equal low and equal middle digit, n₁ the number with equal low but unequal middle digit, and n₀ the number with different low digit. The triple cost is exactly \(m^2 n_2+mn_1+n_0\). Thus the primary affine removal cost for i=(H_i,r_i,j_i) is compared by the mixed-radix vector
\[
 (2H_i+n_2,\ 2r_i+n_1,\ 2j_i+n_0),
\]
and the primary lifted pair removal cost for i<k by
\[
 (4H_i+2H_k+n_2,\ 4r_i+2r_k+n_1,\ 4j_i+2j_k+n_0).
\tag{3}
\]
All these digits are between zero and m−1, since the physical selected digits are at most m/20 and the single outsider offset is at most one. Thus ordinary comparison exactly equals lexicographic comparison. On a primary tie of lift candidates, compare the weighted index sum \(2i+k\) (equivalently the vector \(2\,{\rm digits}(i)+{\rm digits}(k)\), with no carries); on a further tie prefer the larger first index i by §1. On an affine tie prefer smaller i. The Vandermonde sign depends only on reverse lexicographic digit order (j,r,H). These rules are valid even for ties of the base exponents.

### 3.2 Complete coverage of weighted-sum relations

For a single digit coordinate, at most four distinct selected values occur. Their successive positive gaps give s−1≤3 positive variables when there are s distinct values. The ordering, including equality, of all ordered weighted sums \(2u+v\) of these s values is determined by a fixed finite family of homogeneous linear comparisons in the gaps, with integer coefficients between −3 and 3. Every realizable sign pattern has a representative of positive integer gaps each at most 54.

Here is the full elementary bound. Rescale any realizing positive gap vector so every positive gap and every strictly signed comparison has absolute value at least one. Keeping every zero comparison as an equality, and orienting each nonzero comparison to be ≥1, gives a nonempty real polyhedron with g_j≥1. Minimize the sum of gaps to obtain a vertex: sublevel sets with g_j≥1 are bounded, and the nonempty minimizing face of this pointed polyhedron has a vertex (alternatively successively minimize coordinates on it). At a vertex there are n=s−1 independent active equalities with integer matrix entries of absolute value at most 3 and right-hand side 0 or 1. Cramer's rule gives a rational point; multiplying by the absolute nonzero determinant preserves the positive and strict margins and yields positive integers, each at most \(n!3^{n-1}\le54\), by the determinant expansion with one substituted 0/1 column. This includes all comparison ties, since zero equalities were retained throughout. For s=1 no gap is needed.

Consequently enumerate all gap vectors in {1,...,54}^{s−1}, retain one representative for each complete weak ordering (strict and tied) of the s² ordered sums, and use multiples of ten of those representatives as synthetic digit values. The numbers of distinct signatures for s=1,2,3,4 are respectively 1,1,7,197, as exactly recomputed by the companion source. Only the *relations* among sums are reproduced; the physical digit values need not be bounded by the synthetic maximum. The synthetic checker uses the lex vectors (3) directly, not a small substitute m.

Every comparison in (3) is preserved under this replacement. For the base selected digits, two different weighted sums differ in actual value by at least ten, and the synthetic ones also differ by at least ten, with the correct sign. The single outsider's offset contributes at most four to the corresponding primary weighted component; the difference of triple counts is at most three. These cannot change the sign of unequal base sums (which have factor two in the primary component). If base sums are equal, the exact comparison is given by the same offsets and triple counts in either representation. For single affine components the same argument applies using the weak order and spacing ten. The later weighted-index tie-break uses the same weighted-sum comparisons with offset coefficient at most two; if those too tie, the prescribed comparison of first sorted indices is likewise preserved. Actual angular and numeric orders and all pair equality types are preserved: the outsider changes one digit of a by one, much less than the selected digit gaps. A common translation of all synthetic digit values in any coordinate is immaterial.

We can avoid enumeration of high-digit weighted sums. Since every outsider in (2) has the high digit of the numerically first selected label a, the sorted five rows include at least two rows of the smallest high digit. In the minimum lifted cost the first component of (3) strictly prefers removing two rows of this smallest high digit to any candidate with a later high digit, whose base term is higher by at least twenty while triple count differences are at most three. Among candidates with both removed high digits smallest, their weighted high sum is identical, so only the triple-count component matters. The affine pivot likewise must remove a row of smallest high digit. Therefore arbitrary synthetic spacing ten following only the high weak order suffices. This reasoning is used only for the three outsiders (2), never for a high-digit offset.

When all four selected low digits are distinct, use outsider a+1: all five low digits are then distinct, all triple costs equal three, the affine pivot removes a, and the lifted pivot removes a and its immediate numeric successor a+1. Their remaining triple Vandermonde is identical and their cofactor signs, including the outsider permutation, give strictly negative sphere power. This is the direct analytic branch requiring no order-type enumeration.

### 3.3 Universal finite check

The remaining checker enumerates the high weak order (nondecreasing), all weak orders of the four middle and low digits, requiring the actual quartet's combined numeric lex order to be strictly increasing. For each middle and low order it substitutes every representative from §3.2 for the respective number of distinct values; the high weak order is given artificial spacing ten. It computes the affine sign and then each of the three lifted signs obtained by adding the outsider in (2). Precisely the mixed-radix primary costs, weighted-index secondary comparisons, and cofactor signs above are used.

It tests 11,416 low-repeat weak-order patterns and 4,159,912 resulting representative combinations, with no failures. The first successful negative outsider is a+1 in 4,159,467 cases, a−1 in 424 cases, and a+m in 21 cases. A further 5,625 all-distinct-low weak-order patterns were handled analytically. This finite count covers every actual m sufficiently large and every allowed quartet via the proved representation of all weighted-sum order types. It is a certificate of finite symbolic case coverage; it does not rely on any estimate from random sampling. The independent exact sparse polynomial determinant replay below audits the sign convention and exponent tie-breaking on literal formula (1).

Thus every quartet in S has a strictly interior physical outsider at its unique circumsphere. All affine four-minors are nonzero, so none of these quartets is degenerate. Hence S contains no true Delaunay tetrahedron.

## 4. Complete actual inscribed lift

Take the inverse stereographic lift of all N sites of (1) and add the north pole u. Each finite point is a distinct unit sphere vertex, and the original four-affine and five-lift nondegeneracy gives all lifted five-minors nonzero, including those containing u. The hull is full-dimensional and simplicial. A putative facet wholly in the lifted S does not contain u. Its strictly supporting affine equation restricted to finite stereo points is a sphere power with squared-norm coefficient proportional to its support value at u, which is strictly positive. It is therefore an actual strictly empty sphere through those four physical contacts after positive normalization. This contradicts §3. Facets containing u are not wholly selected. Thus the lifted S avoids all actual facets, proving the announced same-physical-stock contrast.

## 5. Independent exact replay

The universal coverage script does not approximate normals or use any empirical determinant sign prediction: it enumerates every relevant weak-order signature, derives mixed-radix removal orders, and asserts a negative cofactor sign. A companion implementation directly expands sparse integer polynomials of the true rational coordinate formulas (1) after positive denominator clearing, and compares their lowest coefficient signs and primary/secondary exponent orders with the cost checker. This supplies independent physical sign controls without allocating the enormous dense integer coordinate numerators. The mathematics only needs one sufficiently large finite D preserving these finitely many nonzero leading coefficients and the true path inequalities. The proof does not rely on the replay's finite test sizes for its asymptotic coverage.

The stock deliberately has extremely separated digit scales. Its positive-fraction safe subset is conservative, in contrast to some smaller m controls in which the even middle/low parity class already appears safe. No sharper universal leading coefficient, bounded-precision realization, or transfer to other cylinder stocks is asserted.
