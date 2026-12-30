# Exact rank ten for three seven-bit independent blocks; dimension-dependent twist and trace classification

This follows the exact GF8 rank-four, F4 trace, and general Gauss lower notes. Three GIVEN independent d-dimensional binary blocks, identify each with K=GF(2^d); AMO means at most one nonzero block. Here derive a general restricted twist family whose corrections depend on an explicit field image, classify that image by absolute/relative trace, and give an exact minimum arbitrary quadratic rank result for d=7 using a finite verified kernel that attains the general lower. Other checked d are restricted-family optima/upper bounds only. No arbitrary block decoder, physical stock, or higher-d extrapolation.

## 1. Dimension-dependent first field equation, exact scaling invariant

For d≥2 use the actual d-coordinate quadratic field equation
```
Q_d(A,B,C) = (AB)^(2^(d−2)) + (A+B)C = 0.
```
All Frobenius powers are GF2-linear, so the d scalar coordinates are genuine degree≤2 equations in the actual block bits. At most one active always satisfies Q; exactly two active never satisfy it (the corresponding product is nonzero). If all three nonzero, A=B also impossible. For remaining A,B nonzero,A≠B, set t=A/B∈K excluding 0,1. When Q=0,
```
C=t^(2^(d−2)) B^(2^(d−1)−1)/(t+1).
```
Then
```
B C² = t^(2^(d−1)) /(t+1)²,
(B C²)² = t/(t+1)^4 = y³(1+y),  y=1/(t+1).
```
The cancellation of B is exact because B^(2^d−1)=1; squaring then uses t^(2^d)=t. This is a DIMENSION-DEPENDENT exponent choice, not extrapolation of fixed GF8 exponents to all fields. Conversely every y∈K excluding 0,1 arises from t=1+1/y in the same exclusion set; any nonzero B, A=tB and the displayed nonzero C yield a bad allnonzero vector satisfying Q with exactly that invariant. Thus the set of nonzero scalar invariants on bad accepted Q vectors is exactly
```
H_d={ y³(1+y) : y in K\{0,1} }.
```

For any additive binary subspace W⊂K with W∩H_d empty, add the d−dimW scalar QUADRATIC equations that the field element (B C²)²=B² C^4 lies in W: take a linear annihilator of its displayed coefficient space. This is genuinely degree2 since both Frobenius powers linear. Then no Q-satisfying allnonzero input survives, and every AMO input still has Q=0 and invariant zero. Total number 2d−dimW. The banks are independent: any linear combination vanishing identically first restrict to C=0; Q then ranges all K via (AB)^(2^(d−2)) while invariant zero, so first coefficients zero. Then restricting A=0 with B,C arbitrary, invariant B² C^4 ranges all K, so nonzero independent annihilator combination cannot vanish identically. Thus exact quadratic coefficient rank 2d−dimW. Conversely for this restricted family of linear corrections on the invariant, its correction kernel must avoid H_d because every element there attained by an actual allnonzero Q solution. Maximizing dimW is complete for this restricted twist family, not all arbitrary quadratic maps.

## 2. Exact trace classification of H_d

For x≠0, solving x=y³(1+y) with y≠0,1 is equivalent by z=1/y to
```
z^4+x^(-1) z = x^(-1).
```
Set a=x^(-1). Any solution has z≠0 (RHS nonzero) and z≠1 (substitution gives 1+a=a, contradiction). The left map L_a is GF2-linear. Its nonzero kernel elements exactly z³=a.

If d is ODD, cube map on K* is bijective (2^d−1 coprime to3). Choose the unique r with r³=a, set z=r t, and divide by r^4:
```
t^4+t = r^(-1) = x^(1/3).
```
Here x^(1/3) denotes the unique field cube root. On odd d the kernel of t^4+t is GF2 (roots of t^4=t in K, or nonzero root order dividing3); dimension one. Its image has dimension d−1 and is contained in the absolute trace-zero space since trace invariant under fourth power. The trace is a nonzero GF2-linear functional (trace(1)=1 for odd d), so that containment is equality. Therefore
```
odd d: x in H_d iff x!=0 and Tr_{K/F2}(x^(1/3))=0.
```
The safe complement among nonzero x has size 2^(d−1), obtained by bijective cube map from trace-one elements. Moreover cube-root exponent s=(2^(d+1)−1)/3 (inverse of three modulo 2^d−1) has alternating binary ones, Hamming weight (d+1)/2. The function f(x)=Tr(x^s) has Boolean degree at most (d+1)/2, since x^s is a product of that many GF2-linear Frobenius terms. If W avoids H_d then f is one on every nonzero W and zero at the origin. Restrict to a linear basis of W: the resulting function has unique zero and degree≤(d+1)/2, so elementary GF2 parity argument (sum of indicator of zero cannot be odd if degree below number of variables) gives dimW≤(d+1)/2. This matches the preceding arbitrary quadratic Gauss lower for three d-block AMO, but does not show that a safe subspace of this maximum exists.

If d is EVEN, K contains the subfield F4, and cube kernel in K* has size3. If a=x^(-1) is not a cube then L_a has trivial kernel, hence bijective on the finite binary space, so x∈H_d. Cube property of a is equivalent to cube property of x. If a is a cube, choose any r³=a and as above reduce to t^4+t=r^-1. The kernel now F4, dimension two over GF2; its image is exactly the relative trace-zero space to F4. Indeed relative trace T=Tr_{K/F4} is a nonzero F4-linear map (the trace polynomial t+t^4+...+t^{4^{d/2−1}} has degree strictly less than |K|, nonzero coefficients, cannot vanish identically), hence codimension one over F4; the image is contained by telescoping and has matching dimension. Therefore
```
even d: x in H_d iff x!=0 and
        (x is not a cube OR T(s)=0 for a cube root s of x).
```
This condition is independent of which root: any two roots differ by a nonzero F4 scalar and T scales by that same scalar. Safe nonzero x are precisely cubes whose roots have nonzero relative trace; there are 3·2^d/4 candidate roots, with three roots per cube, thus exactly 2^d/4 safe nonzero x. As a further necessary restricted bound, any safe W consists of cubes at every nonzero member. The extra function x^((2^d−1)/3) equals one on nonzero cubes and zero at zero; composing a GF2-linear functional taking value one at the field one gives a Boolean function of degree≤d/2 (the exponent has alternating binary ones, weight d/2). On W this function has unique zero at origin, so parity argument gives dimW≤d/2. This is only necessary, observed finite optimal kernels can be smaller.

## 3. Explicit exact minimum rank ten for d=7

Take K=GF(128) with polynomial basis of alpha, relation alpha^7+alpha+1=0. The polynomial is irreducible: any proper factor would have degree at most three; it has nonzero remainders at degree-one polynomials x,x+1, at degree-two irreducible x²+x+1 (root has order3, seventh power equals itself, giving remainder1), and at the two degree-three irreducibles x³+x+1,x³+x²+1 (nonzero root has seventh power1, giving the root itself as nonzero remainder). These exhaust possible small monic irreducibles over GF2. Fix binary integer encoding sum_{j=0}^6 a_j 2^j for field element sum a_j alpha^j.

Use explicit four-dimensional subspace
```
W = span_GF2{ 1, alpha, alpha², alpha⁴ },
basis encodings 1,2,4,16.
```
Its nonzero encodings are 1...7 and 16...23 (15 points). Since d odd, s=x^(1/3)=x^85 (3*85≡1 mod127). Exact finite certificate gives their respective cube-root encodings, in that order,
```
1,109,49,41,31,39,99,89,83,103,77,13,125,81,47.
```
For each, multiplication in the specified field gives s³=x and Tr(s)=1. Explicit replay independently checks all 15 cubes and traces, and the trace-image equivalence for ALL 127 nonzero field elements. Hence W∩H_7 empty by the proved classification. This is a fixed verified subspace certificate, not a high-dimensional conjecture.

The actual extra projection onto K/W is simply coordinates 3,5,6 in the displayed basis (zero-based). Thus exact scalar quadratic equations are the seven GF2 coordinates of
```
(AB)^32 + (A+B)C=0
```
and three specified GF2 bits (positions 3,5,6) of B² C^4 equal zero. They enforce exactly three-block AMO by §1. The whole support spans the 21-dimensional binary domain and has C=3·128−2=382 points, v2(C)=1. The preceding general Gauss divisibility lower for arbitrary quadratic equation banks is ceil(21/2)−1=10. The explicit bank has seven plus three=10, so EXACT MINIMUM nonlinear equation rank is ten for three independent 7D blocks. For d=3 the same general family gives kernel dimension two and optimum four, consistent with the earlier closed-form trace proof. No general exact result inferred for other odd d.

## 4. Complete fixed restricted-family subspace enumeration d=3...8

The replay predeclares d=3,4,5,6,7,8 with standard binary field polynomial encodings 11,19,37,67,131,283. It verifies multiplicative inverse of EACH nonzero field element (so these finite quotient computations are fields), direct H_d image and exact trace classification for all nonzero x, and safe complement counts. It enumerates ALL additive subspaces disjoint from H_d by extending from {0}: for each safe subspace S and candidate v not in S, check coset v+S also avoids H_d; then span(S,v)=S∪(v+S) is safe and rank increases one. Deduplicate by exact bitset, one representative per coset. Any safe subspace has a basis whose prefixes are safe, so this enumeration is complete for the RESTRICTED twist correction kernels, not a heuristic basis search. For each chosen maximum kernel, check direct scaling identity and avoided projection for all nonzero A≠B (the only possible bad Q-zero triples with all blocks active), C computed exactly from Q. Exactly-two and A=B cases excluded analytically. No raw input or tuning.

```
d     |H_d|  safe spaces  max dimW  restricted rank   arbitrary lower
3       3        6          2             4                 4
4      11        5          1             7                 5
5      15       37          2             8                 7
6      47       29          2            10                 8
7      63      494          4            10                10
8     191      209          2            14                11
```
Counts by subspace dimension:
d3 (1,4,1); d4 (1,4); d5 (1,16,20); d6 (1,16,12); d7 (1,64,336,92,1); d8 (1,64,144). There is one d7 maximum W in its fixed field encoding, the explicit witness above. Bad-zero triple checks (7·6,15·14,...,(255·254)) respectively 42,210,930,3906,16002,64770 all pass. Odd d3/d5/d7 chosen safe kernels also have all nonzero cube-root traces checked directly. In d4,5,6,8 these are ONLY exact restricted-family optima and constructive arbitrary upper bounds; other equation maps can be better (e.g. preceding scalar/F4-sector construction). General min remains undetermined. No claim all odd d or d congruent3 mod4 attain the maximal allowed kernel. The finite controls and exact trace certificate establish d7, not an extrapolation.
