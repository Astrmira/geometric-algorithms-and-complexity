# Cross-prime Boolean response degree rigidity: a sharp CRT threshold and polynomial junta catalogues

C3/B4, 2026-12-28. Pure exact Boolean function theorem connecting finite-field response descriptions to real discrete derivatives and real degree relevance. It is important that the **SAME Boolean function** on the full binary template cube has the asserted low degrees over the different primes, not merely that each field has some possibly different feasible solution. Prior cross-prime phase/lattice work, affine response coefficient hull methods, and the classical Nisan–Szegedy real Boolean degree relevance theorem are credited. B4 confirms no identical response theorem in its earlier work. No data or generic favorable degree assumption.

## 1. Integer mixed derivatives give an exact cross-prime threshold

Let f:{0,1}^d→{0,1} be one fixed Boolean-valued function. The unique squarefree multilinear representation over Z has integer coefficients by Boolean subset Möbius inversion. Its reduction modulo any integer m≥2 is exactly its unique squarefree representation in the ring (Z/m)[z]/(z_i²−z_i): the coefficient/value correspondence is triangular with diagonal one even over a ring. In particular for prime moduli this is the usual finite-field Boolean degree. We compare the degrees of the same function's coefficients in the indicated rings.

Fix a nonnegative integer r. Suppose f has polynomial degree≤r in each of several distinct prime characteristics p_1,...,p_b, and set P=product_j p_j. More generally use any finite moduli with least common multiple P, interpreting degree by the same coefficient reductions. We claim

    If P>2^r, then the real/integer multilinear degree of f is ≤r.       (1)

For any set I of r+1 distinct input coordinates (if d≤r the conclusion is automatic), fix ALL the remaining coordinates to arbitrary binary values. The full mixed difference on those I is the integer

    Δ_I f = sum_(u∈{0,1}^I) (-1)^(|I|−|u|) f(u, fixed outside).

There are exactly 2^r positive and 2^r negative signs; every function value is zero or one. Thus its INTEGER value lies in [−2^r,2^r]. Degree≤r modulo any of the prescribed moduli survives restriction of other bits, and an (r+1)-fold mixed difference annihilates every monomial of degree≤r (some varied variable is absent), so Δ_I f is zero modulo each modulus. It is therefore divisible by their least common multiple P. When P>2^r its only possible integer value is zero. This argument holds for every choice of I and every fixing of the outside bits, not just at the all-zero point.

In the exact real multilinear polynomial, Δ_I sends a monomial containing I to its product on the other coordinates and kills every monomial missing any member of I. Since the resulting function on all remaining bits is identically zero, coefficient uniqueness proves that every original coefficient on a support containing I is zero. Every support of size>r contains some such I. Hence the entire degree is ≤r, proving (1).

Conversely real degree≤r obviously implies degree≤r over all these moduli by reducing its integer squarefree coefficients. Thus under the product/lcm threshold the simultaneous finite-characteristic Boolean class is EXACTLY the real degree≤r Boolean class.

**Sharpness of the strict threshold.** If P≤2^r, on an (r+1)-bit cube select any P of the 2^r vertices which have positive sign in the full mixed difference. Define f to be one precisely on these chosen vertices and zero elsewhere. Its full integer coefficient on all r+1 variables is P≠0, so its real degree is r+1. This coefficient vanishes modulo every prescribed modulus, and it is the ONLY coefficient of degree>r on this cube. Therefore all those modular degrees are ≤r. Hence the strict condition P>2^r is sharp as a uniform equality of these Boolean function classes, not just a sufficient numerical bound.

A useful special case is simultaneous GF(2) and GF(3) quadratic degree: r=2, P=6>4, so the intersection is exactly the real degree≤2 Boolean functions. At r=3 the same product 6 is insufficient: choose six positive-sign vertices on four bits, obtaining full integer coefficient 6 and real degree four but both modular degrees at most three. GF(2) and GF(5) instead give product 10>8 for r=3. No universal transfer of low degree from one field to another is asserted. For example parity on many bits has GF(2) degree one but large real/odd-field degree; the F3 modulo-three indicator from the previous catalogue proof is quadratic and may depend on all input coordinates. The SAME-function joint certificate is essential.

Different degree bounds can also be used: for any R, if the least common multiple of the moduli in which degree≤R is certified exceeds 2^R, the same argument forces real degree≤R. The theorem concerns finite Boolean functions on full binary cubes; arbitrary nonaffine subsets of the modes or field-valued outputs not restricted to {0,1} would invalidate the derivative bound/uniqueness premise and are not included.

## 2. Real degree implies few relevant template bits, with a self-contained influence proof

By the classical real Boolean degree relevance theorem (Nisan–Szegedy), Boolean functions of real degree≤r depend on at most r 2^(r−1) variables for r≥1. We include its short influence proof to make the acquired catalogue bound explicit.

A nonzero real multilinear polynomial of degree≤s on a full binary cube has nonzero value on at least a 2^(−s) fraction of points. Induct on s: the degree-zero nonzero constant has full support. Otherwise choose a variable occurring in a nonzero highest-degree monomial, and write the polynomial as A+z_i B with B a nonzero polynomial of degree≤s−1 on the remaining variables. By induction B is nonzero on at least fraction 2^(−(s−1)). For every such remaining assignment, at least one of A and A+B is nonzero, so the full cube has nonzero fraction at least half of that, proving the bound.

If coordinate i is relevant to f, its discrete derivative in that coordinate is a nonzero real multilinear function of degree≤r−1 on the other bits. Its nonzero fraction is exactly the uniform probability flipping bit i changes f, i.e. the influence I_i. Thus every relevant coordinate has I_i≥2^(−(r−1)).

On the ±1 coordinate cube put g=1−2f, interpreting the binary coordinates by the usual invertible affine change. Then g takes values ±1 and its real Fourier expansion on subset characters has degree≤r. Parseval gives sum_S hat g(S)²=1. Flipping bit i negates exactly the Fourier characters containing i, so by Parseval on half its difference,

    I_i = sum_(S containing i) hat g(S)².

Therefore total influence is

    sum_i I_i = sum_S |S| hat g(S)² <= r.

Combining lower and upper bounds shows there are at most

    K(r)=r 2^(r−1)

relevant input coordinates. At r=0 f is constant. This proof uses no assumption of a sparse initial Fourier coefficient representation, only real degree and Booleanity. It applies to the same binary template coordinates in (1), not a claim about arbitrary affine GF(2) rechart preserving odd-field degree.

Hence under the joint-degree CRT premise, the actual response functions are genuine small-support Boolean juntas. This is stronger than the preceding odd-field quadratic representation by five finite-field linear readouts: that representation may depend on MANY physical template bits through a residue; the joint-degree theorem here bounds the number of relevant template bit coordinates themselves.

## 3. Complete polynomial catalogue on a large template

For fixed r, the complete joint-degree Boolean catalogue can now be acquired without enumerating all 2^d template modes or p^{Theta(d^r)} coefficient arrays. For every subset S of at most K(r) coordinates, enumerate Boolean truth tables on those coordinates (constant number 2^(2^K(r)) for fixed r), recover their integer polynomial by subset Möbius inversion, and keep exact real-degree≤r functions with true relevant set exactly S. Lift them to the full template by ignoring other coordinates. Real degree and the actual relevance set are exactly tested. Constants are handled separately at S empty. Completeness follows from §§1–2; no reliance on favorable unknown function support.

The number of candidates and work are bounded by

    sum_(k=0)^min(K(r),d) binomial(d,k) * 2^(2^k) * poly(2^k,d)

(up to the explicit per-table coefficient operations), polynomial in d for each fixed r, though the dependence on r may be large. Degree class r=2 has K=4, so this is a genuine polynomial catalogue even when the binary template dimension is not O(log N). Unlike generic enumeration of polynomial maps on a large cube, evaluating or counting the mean of any supplied catalogue function only requires its ≤K relevant bits. Conditional means under partial bit assignments are exactly computable by its small truth table. A universal actual row test involving three such functions depends on at most 3K template bits and can be checked by explicit truth enumeration of just those bits, not the whole template. These are concrete constructive advantages of the joint-prime degree restriction.

The catalogue is a statement about FUNCTIONS, not arbitrary coordinatewise choices across the template. Selecting a compatible collection of functions for all materials can still be a hard CSP; this catalogue size alone does not solve it.

## 4. Exact quadratic count and fixed abstract replay

For real degree≤2 the maximum four relevant variables follows above. Pure finite truth enumeration on support size k=0,1,2,3,4 gives the following numbers of functions of degree≤2 depending on exactly those k variables:

    a_0=2, a_1=2, a_2=10, a_3=32, a_4=24.

Consequently the exact number on a d-dimensional template of real degree≤2 Boolean functions, equivalently the simultaneous GF(2)/GF(3) quadratic class, is

    2 + 2d + 10 binomial(d,2) + 32 binomial(d,3) + 24 binomial(d,4).

The enumeration is literal: take every Boolean truth table on k bits, compute its unique integer coefficients, discard any degree>2, take the union of supports of its nonzero nonconstant monomials, and count iff this union is all k bits. Each function on the larger template is counted once by its exact relevant set S. No unproved asymptotics or extrapolation past the relevance theorem.

Fixed independent finite control records:

    ../replay/c3-b4-native-abstract-cross-prime-Boolean-mixed-derivative-real-quadratic-junta-exact-catalogue-product-threshold-fixed-control-20261228-replay.js
    ../replay/c3-b4-native-abstract-cross-prime-Boolean-mixed-derivative-real-quadratic-junta-exact-catalogue-product-threshold-fixed-control-20261228-result.json

enumerate all 65,814 Boolean truth functions on d=0,1,2,3,4 (all 2^(2^d) per cube), compute exact Möbius coefficient representations over Z, GF(2), GF(3), GF(5), and perform 263,256 degree/relevance comparisons. The simultaneous GF2/GF3 quadratic class agreed exactly with the real quadratic class in every cube; total counts at d=0..4 were 2,4,16,70,222. Fully relevant counts were 2,2,10,32,24 as above. All linear/cubic CRT implications checked and the relevance upper bound held. The same enumeration found 240 strict four-bit examples with both GF(2) and GF(3) degree≤3 but real degree four. One explicit example is f=1 on the six binary subset indices 0,3,5,6,9,10 (all even weight), zero elsewhere: the full integer coefficient is +6, the two modular degrees are three and real degree is four, as predicted by the sharp threshold. All checks passed. These are fixed abstract Boolean calculations, no actual data or control search of physical inventories.

## 5. Measured full-response coefficient consequence (scope)

For actual positive exact-one response synthesis on a full binary template cube, if the desired material functions are Boolean of degree≤r over every prescribed field with the CRT threshold, they are precisely the above real-degree≤r Boolean catalogue class. Thus one may work directly with REAL/RATIONAL response coefficient arrays instead of choosing incompatible solution functions in different fields. Every actual row's exact count-one identity on the cube is coefficientwise f_i+f_j+f_k=1 over the rationals. The prescribed template functions must actually belong to the same measured joint-degree class; e.g. coordinate bits do, but an arbitrary shifted GF(2) affine readout may have much larger real degree, so it must be tested rather than assumed.

The earlier response coefficient-space saturation works directly here: initialize the global real affine system of actual row-sum coefficient identities and prescribed template coefficients. For each material, intersect its measured coefficient projection with the complete Boolean junta catalogue, optionally restricting the exact uniform mean (small-support counting). Pull back the real affine hull of that finite admissible menu as linear constraints, repeat. Every true universal response in the joint-degree class survives. Empty menu/inconsistency rules out this measured response class, not arbitrary targets or other modes. At most the actual coefficient dimension many strict drops; fixed r catalogue and rational rank work polynomial in the stated encoding. Alternatively retain several separate finite-field coefficient spaces and filter each material against a COMMON function catalogue whose coefficients lie in every measured projection, imposing the corresponding affine hull in each field; this is a cross-field response-function refinement, not a claim generic field solutions automatically describe the same output functions.

If the final finite material catalogue has at most two maps each, one can test universal rows by the bounded support union as above. A one-dimensional real coefficient affine projection automatically contains at most two Boolean-valued functions (evaluate along a coordinate where its variation is nonzero, an injective parameter map into values only 0/1). If those two maps have the same real mean per material, the earlier mean-preserving two-map theorem gives exact pure 2SAT: the exact row-sum coefficient rank≥2 gives at most two selector tuples, and rank-one three-variable variations are proportional as functions; their Boolean difference signs force complementing all three bits between two opposite-sign modes, impossible for both to be integer-one. Equal means ensure every nonzero difference has both signs. The same explicit test works with full actual row checks and no hidden global phase inconsistency; the resulting Boolean word is a true target at each mode. Without favorable two-map/mean or other measured structural backend, the residual catalogue compatibility remains potentially hard.

No general theorem of simultaneous low-degree response representations, small projection rank, or good template on all positive native inventories follows. This is a cross-prime function-class rigidity and conditional exact acquisition result, not a universal NP⊆QP/BPP proof or a new actual fixed-gap soundness theorem.
