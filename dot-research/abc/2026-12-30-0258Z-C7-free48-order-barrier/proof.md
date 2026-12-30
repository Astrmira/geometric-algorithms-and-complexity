# C7 physical affine order barrier surrounding the certified 48 stock

The exact 48-of-49 ball stock is the preceding c7-roster-free48 certificate, copied unchanged as cert.txt here for independent replay. This packet concerns actual physical R³ order geometry, not arbitrary lifted R⁴ order types, and is not a global proof that 49 fails.

## A. The only disjoint request-triangle conflict
Two disjoint request triples isolated by two ordinary Euclidean open balls must possess strictly linearly separated *physical* convex hulls. Indeed subtract the two monic sphere powers: the squared-norm terms cancel and the affine difference is strictly negative on the first triple, strictly positive on the second (each member is inside just its own ball). This also applies to arbitrary common-height affine-score witnesses, where the common heights cancel.

The exact physical stock has all 5985 affine four-point determinants nonzero. Among the 735 unordered disjoint pairs from the 49 Latin requests, test the six five-point circuits in each six-label union. A circuit has coefficients \(c_j=(-1)^j\det[P_u,1]_{u\in C\setminus C_j}\). Their sum is zero, and their weighted physical vector sum is zero. If their signs partition the five points between the two requests, their normalized positive and negative convex combinations coincide. Conversely if the two triangles have intersecting convex hulls, in this general position there is a minimal Radon dependence on five of these six points: this follows by taking an extreme normalized nonnegative dependence (linear equality constraints rank at most five including separate sum-to-one), and any dependence on fewer than five is impossible by general position. Thus all disjoint physical triangle conflicts are detected exactly.

There is just **one** conflicting pair, (0,4) versus (3,6), with two distinct five-point Radon circuits. In label indices 0..20, the segment {13,15} cuts the triangle {0,11,16}, and the segment {11,16} cuts the triangle {3,13,15}. physical-conflict-check.py performs literal integer affine determinants and exact rational convex combination checks; physical-conflict-results.json retains both explicit intersection certificates. Thus this exact 48 stock realizes at most 48 even if balls are relaxed to arbitrary affine queries sharing arbitrary common heights. The ordinary-ball lower is already 48.

## B. Hamming-distance 18 is necessary for a hypothetical full-49 stock around this affine order type
Write \(\sigma(Q)\in\{\pm1\}\) for the physical determinant sign of every increasing four-label tuple Q of the printed 48 stock; there are 5985 signs. Compare another general-position physical 21-site bank by the Hamming distance of its corresponding sign vector, using the SAME label positions. Any full-49 ordinary-ball bank with all these signs nonzero differs from the printed bank in at least **18 signs**, and also differs from its globally reflected (sign-reversed) bank in at least 18 signs. A hypothetical actual full-49 realization can always be made general-position by arbitrarily small independent physical perturbation, since its finitely many strict open-ball memberships have positive margins after slightly shrinking radii, and the generic determinant-zero sets have empty interior. The statement is about the sign distance of its resulting order type, not a metric distance of arbitrary degenerate banks.

Three necessary sign conditions suffice for this finite distance obstruction:
1. Every five-tuple's affine circuit coefficients \(c_j=(-1)^j\sigma(C\setminus C_j)\) have both signs, from the constant homogeneous column; 20349 such acyclicity constraints.
2. For each fixed two-label ordered set I and four increasing outside labels a,b,c,d, the signs of the three products
\[
 \chi(Iab)\chi(Icd),\quad-\chi(Iac)\chi(Ibd),\quad\chi(Iad)\chi(Ibc)
\]
are not all equal, by the exact three-term Grassmann–Plücker determinant identity. Here \(\chi\) is the alternating extension of sigma to ordered tuples. There are \(\binom{21}{2}\binom{19}{4}=813960\) such constraints. These conditions are necessary; no sufficiency for geometric realization is assumed.
3. The 4410 five-point circuits of disjoint request unions must not have the two opposite sign patterns partitioning their labels by the two requests (section A).

All constraints have sign-reversal symmetry. The base signs are computed from integer physical sites with no floating point. We verify its acyclicity and all Grassmann–Plücker relations; its only invalid disjoint conditions are the two circuits exhibited above.

### Complete bounded-distance search and correctness
A search state F is a set of minor indices flipped relative to the base. To look for a sign bank of distance at most k, any final change set extending this state must be a superset of F of cardinality ≤k. Compute each currently violated necessary condition's residual support, namely its minor-index set minus F. If residual support is empty, no extension is possible. Otherwise at least one of these still-unflipped signs must be changed in any completing set: changing signs not in that constraint cannot correct it. A family of pairwise disjoint residual supports requires at least its cardinality in additional flips. Take a deterministic greedy disjoint packing of these supports; if its count exceeds k−|F| prune. Using a greedy packing instead of the largest possible packing is still sound.

If not pruned, choose any violated constraint and branch over *every* sign in its residual support. Any feasible extension must belong to one of these branches. Memoize exact flipped-index sets and stop only at a satisfied assignment or when every branch fails. The completeness follows by induction on the remaining flip budget; no assumption about order of coordinate moves, geometric realizability of intermediate sign banks, or numerical proximity is made. In the implementation, acyclicity and GP violation updates need only inspect constraints incident to flipped indices since the base verifies all these relations. Every disjoint-triangle constraint is checked at every branch. All tests use only integer signs. The three greedy residual packings are alternative deterministic orders, not three different logical assumptions.

At k=17 the complete search rejects, with 977 distinct visited states (703 pruned, depth 17). This establishes the lower bound for every smaller k as well. At distance 18 there is an explicit sign vector satisfying *all three stated necessary conditions*, obtained by flipping these sorted four-tuples:
\[
\begin{gathered}
(0,3,15,19),\ (0,13,15,16),\ (3,15,16,18),\ (0,3,16,18),\\
(3,5,16,18),\ (3,5,8,16),\ (3,8,11,16),\ (0,3,5,16),\\
(8,15,16,19),\ (0,15,16,19),\ (0,3,11,16),\ (3,8,15,16),\\
(3,8,16,18),\ (3,11,15,16),\ (3,11,16,18),\ (2,3,16,18),\\
(0,3,15,16),\ (3,5,15,16).
\end{gathered}
\]
The replay checks this assignment globally, not just the affected constraints. Thus 18 is exactly the minimum distance for the *stated necessary abstract sign conditions*. It is not asserted that the abstract sign assignment is realizable by points, much less that its sign pattern implies a full49 ball realization. In particular this is not a global 48 bound.

The attached code is self-contained apart from cert.txt, NumPy (used solely for arrays of exact small signed integers), and Python's standard library. The initial affine determinants are Python arbitrary-precision integer 3×3 expansions after row subtraction. All subsequent products/sums have magnitudes bounded by 5; indexing/counting uses sufficiently large integer types. The bounded search checks sign combinatorics, not floating optimization.
