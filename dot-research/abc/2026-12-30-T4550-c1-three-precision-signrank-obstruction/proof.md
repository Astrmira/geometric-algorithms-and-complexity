# Three precision levels already obstruct exact 3D paired-digit ball transfer: a seven-column nullspace certificate

The previous six-column certificate used five consecutive precision levels and covered all antipodal sign classes. This note proves a stronger precision restriction: three levels j=0,4,8 already suffice, using seven labels and a different linear-algebraic obstruction. It does not give a two-level obstruction, nor rule out an altered table or unrestricted free C1 construction.

## 1. Genuine finite paired table bank

Use the same paired digit rules in main note 65 with k=16,m=8,a=32,b=24, but only precisions J={0,4,8}. Take the seven legal addresses below, indexed 0 through 6, with bit r encoded as 2^(r−1).
- 0: i=2, U=637960256, W=768
- 1: i=5, U=637960192, W=2048
- 2: i=16, U=637960192, W=5358080
- 3: i=8, U=637960192, W=6144
- 4: i=16, U=637960192, W=5350912
- 5: i=1, U=637960192, W=0
- 6: i=16, U=637960192, W=5341696

The accompanying certificate.json specifies 42 actual queries (j,S,T) from those three precision levels and their exact 7-bit hit masks. As in the original six-column certificate, a hit means
    U>>(i+2j−1) = S>>(i+2j−1)
and matching lower i+j bits of W and T. The replay verifies all signs without any abstract query inserted.

For any nonzero sign pattern, antipodal complementation is equivalent for detecting a column dependence. Projecting the 42 masks to the first six labels gives exactly 31 of the 32 antipodal six-sign classes min(mask,63−mask), with only class 22 absent. Its full six-coordinate sign patterns are masks 22 and 41=63−22.

For the seven-coordinate patterns choose the canonical representative with bit 6 positive, i.e. an integer in [64,127]. Taking each query mask or its complement, the 42 certified rows cover 42 of these 64 classes. The complementary set of **uncovered sheet masks**, relative just to these explicit 42 rows, is
    65, 68, 70, 71, 75, 77, 78, 80, 82, 83, 86, 89, 90, 97, 98, 100, 104, 105, 107, 110, 112, 122.
Join two uncovered masks when their first six bits differ at exactly one position (the seventh bit remains positive). The connected component containing mask 86=64+22 is
    68, 70, 71, 78, 80, 82, 83, 86, 90, 100, 110, 112, 122.
In particular it does not contain 105=64+41. These finite facts are certified by exact bit-mask recomputation and ordinary graph BFS; no claim about whether the entire larger table contains additional rows of the remaining classes is required.

## 2. Why the disconnected sheet excludes rank five

Suppose A is any real matrix with the 42×7 certified strict sign entries and rank≤5. Write K=ker A, so dim K≥2. For any nonzero c∈K, extend the signs of c on each zero coordinate arbitrarily to a full sign vector. Neither that extension nor its antipodal negative can be a certified row sign pattern: if it were, the corresponding dot product with c would be a sum of strictly positive terms or strictly negative terms and would not vanish. Thus **every full extension of any dependence's sign pattern must belong to the uncovered antipodal classes**.

Consider K₀=K∩{c₆=0}, where indices are 0-based so c₆ is the seventh coefficient. Its dimension is at least one. For a nonzero member v, its first six coordinates form a dependence of the first six columns. The sole uncovered base class 22 forces its first six signs to be exactly 22 or 41, with no zero coordinate: if v had any zero among its six entries, changing that zero's sign while fixing the others yields at least two distinct antipodal classes, and only one is uncovered (v is not the zero vector). Hence dim K₀≤1, because a subspace of dimension at least two would have a nonzero vector with its first coordinate zero. We conclude dim K₀=1. Choose its nonzero vector v oriented with base mask 22.

There is u∈K with u₆>0, after multiplying by −1 if needed. Consider the entire line c(t)=u+t v in K. Its seventh coordinate is the fixed positive u₆, so c(t) is never zero. The first six coordinates are affine functions with nonzero slopes v_i. As t tends to +infinity, their signs are exactly mask 22; as t tends to −infinity, their signs are mask 41. Thus the full sheet endpoint masks are 86 and 105.

For every finite parameter between coordinate crossings, the actual full sign mask is uncovered by the previous dependence argument. At a simultaneous crossing of one or several coordinates, those coordinates vanish, while every other sign is fixed. **Every** assignment of signs to the vanishing coordinates is uncovered, because all are full extensions of that nonzero vector c(t). Therefore the before/after full masks lie in a complete uncovered subcube and are joined by successive one-bit flips in that subcube. Concatenating across the finitely many crossings gives a graph path between masks 86 and 105 within the uncovered sheet graph. The exact disconnected-component certificate contradicts this. Thus rank(A)≥6.

This is a lower bound on the sign rank of the seven-column submatrix, not an assertion that it is exactly six. It uses the two-dimensional nullspace that any rank-five, seven-column representation would have, and is strictly different from demanding all antipodal classes on a single six-column submatrix.

## 3. Geometric consequence and exact controls

Every finite actual ordinary open/closed ball trace has a strict representative on its finite physical stock after a slight radius adjustment preserving signs. On seven actual points in R³, the strict ball-power score matrix factors through (1,p,||p||²), at most five point coordinates. Thus these three chosen precisions of the original paired table cannot be realized exactly by any 3D balls; neither can they be realized by ordinary affine halfspaces in R⁴. The restriction already applies to these seven labels and 42 actual tests, independently of all other rows and labels, precision, or radius.

The replay also realizes the certified labels and queries in the original note-65 five-dimensional construction, using L=64 and δ=8^(−2L), and in the original note-238 bounded open tetrahedra. It verifies 63 pairing bits, 14 missing-bit conditions, 294 strict integer signs, 294 actual rational 5D ball power identities with the original >1 gap, and 294 true tetrahedron tests (101 strict inside, 193 strictly outside). The 31 base classes, 42 seven-sign classes, 22 uncovered sheet masks and the disconnected start component of size 13 are all recomputed from those rows.
