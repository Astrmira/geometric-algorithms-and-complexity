# Complete exact uniform-shift acquisition on unrestricted balanced exact-five source: an arbitrary affine guard of rank g forces support at most 231g

2026-12-27. C4. Standalone structural theorem after the guarded source Walsh total-progress acquisition. It is simultaneously a constructive exact algorithm for a specific class of progress certificates and an honest limitation of that class: on the unrestricted balanced exact-five Boolean cube, no fixed XOR shift can be uniformly strictly improving on a low-rank affine guard if its physical support is huge. This holds for arbitrary affine guards, including nonlocal parity pins, not merely coordinate conditions. It does not restrict state-dependent shifts, nonlinear maps, or general SAT solvers.

## 1. Actual source, objective and uniform certificate

Let an ordinary proper OR3 source consist of n actual Boolean variables and m physical clause occurrences, each clause having three distinct variables (signed literals). Every actual variable occurs exactly five times and its positive/negative occurrence counts are 3/2 or 2/3. The full ambient search space is the actual unrestricted Boolean cube F2^n. Let F(x) count unsatisfied actual clauses, each once. No auxiliary assignment restriction or previously reduced affine quotient is imposed on this ambient cube.

Let P be any nonempty affine guard condition on the full cube, given by arbitrary linear equations over GF(2), rank g. In particular P need not be a face fixing g actual bits. A fixed shift h in F2^n is called uniformly strictly improving on P if

F(x+h) < F(x) for every x in P.                                  (1)

Shift addition is bitwise XOR. The shift need not preserve the guard; it maps to a genuine unrestricted source assignment. All objective comparisons use actual unweighted integer failed-clause counts, not a Fourier approximation.

Theorem: every h satisfying (1) has physical support size at most 231g; indeed for g>0 it is strictly below 231g. For g=0 no uniformly strictly improving shift exists on the full finite cube. Consequently the existence and a witness of any such fixed shift on a supplied rank-g guard can be decided completely in deterministic n^{O(g)} poly(input bits) time, with exact actual source evaluation, without assuming any projected Walsh-rank or syndrome-width bound.

## 2. A rank-g affine guard frees every variable outside an actual pivot set

Let W be the row span of the guard's homogeneous linear forms. Choose g physical coordinate columns J on which a guard equation basis has an invertible g×g matrix, by exact Gaussian elimination. Because P is nonempty, for every assignment to the actual source coordinates outside J there is a unique assignment to J satisfying all independent guard equations, hence all original guard equations. Thus projection of P to the outside-J coordinates is a bijection onto their full Boolean cube.

Partition the true source clauses into Near, those containing any variable from J, and Far, all others. There are at most 5|J|=5g Near clauses by the actual occurrence counts (a clause touched multiple times is still counted once). Write F=F_Near+F_Far. For every actual word and ANY shift,

F_Near(x+h)-F_Near(x) ≥ -5g,                                    (2)

because each actual clause's failed indicator is zero or one. This is a pointwise bound, independent of how globally the guard determines the pivot material bits.

The Far objective depends only on the actual outside-J coordinates. These coordinates are genuinely freely assignable on P, even if its original guard equations have huge support. This is why arbitrary rank-g affine guards do not escape the support bound on the full ambient source cube.

## 3. Actual nonzero singleton coefficients and independent averaging

Build the actual co-clause adjacency graph on source variable IDs: connect two distinct variables if some physical clause contains both. Each variable has degree at most 2×5=10 (multiple co-occurrences do not increase this bound). Let N[J] be J together with all its co-clause neighbors, so |N[J]|≤11g.

Let T be the support of h outside N[J]. Every v in T occurs in five Far clauses: it is not in J and no clause containing it touches J. Let chi_v(x)=(-1)^{x_v}. For an actual positive literal x_v its false indicator is (1+chi_v)/2, for a negative literal (1-chi_v)/2. Therefore the Fourier coefficient of chi_v in F_Far on the full outside-J cube is exactly

(number of positive occurrences of v - number of negative occurrences of v)/8 = ±1/8.   (3)

In each proper ternary clause, the coefficient arises by taking the other two literal factors' constant terms, and no other clause not containing v contributes. The actual exact-five balance is essential: the singleton coefficient cannot cancel.

The true Far directional difference Delta_Far(x)=F_Far(x+h)-F_Far(x) has constant coefficient zero, since translation by h outside J permutes that full cube. For v in T its singleton coefficient is -2 times (3), namely ±1/4, because h_v=1. Its other Fourier monomials have support contained in the three actual variables of a Far clause: translation multiplies them by a sign and does not add new supports. These statements are exact real Fourier identities on a finite Boolean group.

Choose an independent set I of T in the actual co-clause graph with |I|≥|T|/11, by greedy selection (each chosen vertex removes at most 11 vertices including itself). No physical clause contains two distinct I variables. Fix each outside-J bit x_v for v in I so its singleton contribution to Delta_Far equals +1/4. Average uniformly over all remaining actual outside-J coordinates, completing the guard's pivot J bits by the unique affine solution of §2. In the Far objective, a nonconstant Fourier monomial whose support is not contained in I averages to zero, by the independent free remaining variables. Any surviving monomial has support contained in I; because no clause contains two I variables and every monomial's support lies in an actual clause, it must be a singleton. The constant coefficient is zero. Thus the conditional average is exactly

E[Delta_Far | fixed maximizing I bits] = |I|/4.                 (4)

In particular some actual outside-J completion, and hence some genuine guard word x in P, has Delta_Far≥|I|/4. At that same word (2) holds regardless of its pivot values. Therefore

max_{x in P} (F(x+h)-F(x)) ≥ |I|/4-5g ≥ |T|/44-5g.            (5)

No hidden target or random-source assumption appears in this bound. Equation (4) is a deterministic averaging argument over a verified actual free-coordinate cube; an assignment attaining at least that mean exists.

If h is uniformly strictly improving, its integer objective change is negative at every actual guard word, so (5) is strictly below zero. Thus |T|<220g. With at most 11g flipped variables inside N[J], total support satisfies

|supp h| < 220g+11g = 231g.

For g=0, P is the full cube; the average of any total objective difference is zero by translation invariance, so uniform strict decrease is impossible (also follows from (5)). This proves the stated bound.

The same proof permits any proper OR3 source with occurrence upper bound d and every variable's signed occurrence imbalance nonzero: the singleton coefficient magnitude is at least 1/8, graph degree at most 2d, Near clause count at most dg, giving support < (4d+1)(2d+1)g for g>0. The exact-five balanced case above is the specific constant 231. Do not apply the argument to arbitrary weighted clauses with vanishing singleton bias, to an already quotient-restricted ambient chart, or to repeated correlated physical readouts without verifying their corresponding free-coordinate and coefficient properties.

## 4. Complete mechanical acquisition and exact maximum evaluation

The support bound gives a complete exact alternative to the previous conservative Walsh-L1 upper-bound optimizer on this unrestricted source class. Given the actual source rows and a supplied consistent affine guard rank g:

1. If g=0, report no fixed uniformly strictly improving shift. Otherwise enumerate every actual support H⊂[n] of size at most min(n,231g), using deterministic physical IDs. In binary a support uniquely identifies the homogeneous shift h.
2. Only physical clauses touching H can change their satisfaction. There are at most 5|H| such actual clauses. Let U be the union of all their actual variable IDs; |U|≤15|H|. The exact function Delta_h F depends only on the bits in U, since all untouched clauses cancel.
3. Compute the actual projection P|_U of the affine guard onto these variable coordinates: a particular guard solution and a Gaussian tangent basis suffice, restrict all actual coordinates and eliminate to an independent projected basis. This need not be the full U cube if U includes some pivot variables, but every projected profile is truly extendible to P and every guard word projects into it.
4. Enumerate the at most 2^{|U|}=2^{O(g)} reachable actual projected profiles. For each, evaluate the exact before/after unsatisfied indicator of every changed physical clause, respecting all literal signs and shared variables. Take the exact maximum M(h) of their summed difference. Accept h iff M(h)<0. A witness assignment attaining the maximum can be extended to an actual guard word by Gaussian elimination if an explicit audit is desired.

Every accepted h is genuinely uniformly strictly improving by actual projected exhaustive evaluation. Conversely every uniformly strictly improving h has support in the enumerated range by §3, and its exact maximum test passes. Hence rejection of all candidates is a certificate that *no fixed global XOR shift is uniformly strictly improving on this supplied guard*; it is not proof that the source has no exact assignment or that no state-dependent progress exists.

There are at most n^{O(g)} candidate supports, each with exact polynomial Gaussian projection and 2^{O(g)} profile checks. Total deterministic runtime n^{O(g)} poly(input bits) for a supplied guard. Fixed g is polynomial; g=O(log n) is quasipolynomial. This does not enumerate all arbitrary affine guards (there may be very many), and gives no bound on sufficient guard rank for a global solving policy. For a bounded guard bank, it completely tests this certificate class and can supply each successful real progress move to the earlier eventwise coverage algorithm.

## 5. Relation to other constructive routes and scope boundary

The prior guarded sparse Walsh quotient method finds a possibly nonlocal direction by optimizing a uniform L1 upper bound, and the exact min-max variant can optimize the true worst case on measured small readout code structure. The present theorem says that on the *full unrestricted balanced exact-five cube*, a fixed shift having strict uniform progress on a low-rank guard is necessarily physically local, even if the earlier conservative inequality is replaced by the exact worst case. Thus large nonlocal progress on such sources must exploit a different ambient chart, a higher-rank or nonaffine/state-dependent condition, or a transformation beyond fixed XOR shifts. The complete small-support enumeration is useful within this scope, but cannot be promoted to a general source solver by assuming successful guards always cover all nonexact states.

There is no contradiction with the previously constructed nonlocal uniform-shift cycle controls. In the direct proper bounded-occurrence cycle the live variable singleton terms cancel exactly after summing paired directional clauses, and the root has degree eight. In the separately completed actual balanced exact-five control, many private variables are stipulated fixed in a certified affine subcube; the effective ambient objective on its live cycle again has canceled singleton terms. Those are real different charts or degree conditions, not the unrestricted balanced exact-five premise here. If the private pins are instead viewed as part of a guard on the full cube, its rank includes all those pins, so the bound is not small. The theorem is a limitation of this particular uniform-progress certificate class, not a lower bound on arbitrary algorithms, low-degree moments, native reduction gaps, or NP containment.

No new numerical stock and no universal B2 or NP inclusion claim.