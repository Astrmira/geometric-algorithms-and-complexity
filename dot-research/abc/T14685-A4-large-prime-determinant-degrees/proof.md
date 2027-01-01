# Irreducible generalized pebble degrees far beyond individual star winding

## Scope

The generalized k-fold pebble semigroup (Iga JMM preliminary report 2005, https://jointmathematicsmeetings.org/meetings/national/jmm-archive/1003-05-1446.pdf ) and arbitrary multiplicity direction (Iga–Maddox 2007 §6 p.700) are historical. Here a prime physical chamber-count configuration at degree k>0 means it cannot be written as a sum of two nonnegative integer physical configurations of positive degrees. Our previous T14665 packet gave exact star-chain representations and prime examples of degree d=(ES−1)/2 for a single chamber of maximal winding d. That does not bound interacting primes.

We prove that actual strictly convex rational polygons of sizes 6,7,8,9,10 admit prime k-fold configurations of respective degrees **3,8,34,59,201**. These exceed their largest possible single-star winding (2,3,3,4,4 respectively). The degree-8 example on seven vertices uses only triangle and pentagram star supports (selected max winding 2). The degree-201 example is an actual configuration of 1608 distinct physical points, not an abstract lattice counterexample. We make no claim that these degrees are maximal, nor a finite-sample inference of exponential growth. They reveal that prime irreducibility can be governed by coupled determinant denominators rather than individual star occupancy.

## 1. Exact primitive-denominator criterion

Fix a strictly convex actual P. By the star-chain theorem its integer k-fold configuration is a nonnegative vector x of chamber counts with A x=k b, where A has one integer star-chain column per actual chamber and b is the dual polygon's oriented boundary 1-chain. Every column is an oriented simple odd-star cycle (crossing geometrically allowed). Suppose there is a normalized fractional ordinary measure w supported on distinct actual chambers I, with all w_i>0 on I and
                      A_I w=b,
where the columns of A_I are linearly independent over the rationals. Let D be the least common denominator of all rational w_i. Then x_i=Dw_i are positive integers, supported on those physical chambers, and A x=D b. Hence they define a genuine D-fold pebble set, whose multiplicities can be realized by distinct points in their open chambers.

This configuration is prime. If x=y+z with y,z integer nonnegative chamber counts of degrees a>0 and D−a>0, then y,z have no support outside I. The equation A_I y_I=a b and column independence imply y_I=a w (there is only one solution on I). Integrality of all y_i implies every reduced denominator of w_i divides a; hence D divides a. This contradicts 0<a<D. The exact full-rank minor and primitive denominator are enough; no particular optimizing objective or search certificate is needed. Equivalently such w is an extreme point of the normalized nonnegative pebble polytope, whose primitive integral ray cannot split into two lower-degree elements of the semigroup.

## 2. Five exact physical examples

certificate.json contains five literal near-regular integer-coordinate stocks, exact sorted full-arrangement chamber indices and normalized rational weights. All convexity and crossing conditions are directly checked. Each full physical chamber is represented by the rational arithmetic mean of its actual boundary vertices, normalized homogeneous triples sorted lexicographically, so indices are reproducible. Numerical linear programs were used solely to discover candidate sparse positive supports; every quoted degree, load and rank is subsequently validated exactly and independently with integer determinants and fractions.

The native proof table is:

|m|full actual cells|selected positive columns|primitive D|absolute nonzero rank minor|selected max d|max d of stock|actual points|
|---|---:|---:|---:|---:|---:|---:|---:|
|6|25|9|3|3|2|2|12|
|7|50|15|8|8|2|3|40|
|8|91|21|34|34|3|3|204|
|9|154|28|59|59|3|4|413|
|10|246|34|201|201|4|4|1608|

The verifier reconstructs all true chord cells and physical edge-support subsets by original triangle determinants; computes every selected star column, the positive integral counts and exact degree via rational least common multiple; checks the entire star chain equality; and directly independently checks all original physical triangle loads (respectively 180,525,1176,2352,4080 exact chamber/triangle membership tests). It performs exact Fraction Gaussian elimination on the selected column matrices, records the selected literal row minor indices, and verifies full column rank with the given nonzero determinant magnitudes. Hence Section 1 applies to each example without relying on LP optimality. All points are physical and off all chord lines. Repeated units at the same chamber representative are interpreted as separate points within that same strict open chamber; all memberships are unchanged.

The seven-vertex case proves particularly that interactions of triangles/pentagrams alone can already produce an irreducible degree 8, while every individual selected star has winding at most 2. It refutes any rule that bounds generalized prime degree by max individual support winding, even ignoring larger admissible stars.

## 3. General finite bound, and what remains genuinely open

Let r=(m−1)(m−2)/2 be the cycle-lattice rank and N the number of actual chambers (O(m⁴)). For any vertex w of the normalized fractional k=1 polytope, its positive support columns are linearly independent: any nonzero support-kernel vector permits small positive and negative perturbations preserving nonnegativity, contradicting extremality. Select an invertible row minor of size ≤r. Every star column has at most m nonzero ±1 entries, so the absolute integer minor determinant is at most m^{r/2} by Hadamard; Cramer's rule ensures the primitive denominator of w is at most that bound. The normalized polytope is bounded because fan loads give total m−2. Thus the nonnegative cone of all (x,k) is generated by finitely many primitive vertex rays of degree ≤m^{r/2}; no positive x of degree zero is possible by total count.

Any prime element in this integer cone has degree at most N m^{r/2} (coarse upper). Indeed by conic Carathéodory it is a nonnegative real combination of at most N+1 primitive generator rays, and k is linearly determined by x=(sum chamber counts)/(m−2), so the ambient cone dimension is at most N, giving ≤N rays. If a coefficient ≥1, one primitive generator can be subtracted; the residual is integral, nonnegative (from the conic combination), and still solves the homogeneous equations. Either the residual is identically zero (the prime was that generator), or its integer degree is positive, giving a contradiction. Therefore a prime not equal to a primitive extreme ray has all these coefficients strictly less than one, and the stated bound follows.

This supplies a genuine finite general upper exp(O(m² log m)), not tight. The lower examples do not establish an asymptotic rate. Natural remaining questions include the growth of largest prime degree with m, and how much can be achieved using only admissible triangle/pentagram supports (bounded winding), which would isolate collective determinant complexity from individual depth. We do not claim the full semigroup Hilbert basis is known, nor that every prime lies on an extreme ray. The continuous A4 shaving remains separate; these examples concern arbitrary generalized pebble sets, not uniform edge shaving.