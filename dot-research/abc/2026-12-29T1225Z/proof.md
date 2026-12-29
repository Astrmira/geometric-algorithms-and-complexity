# C5 — Full one-orientation-flip stability of the thirteen-site spatial cyclic obstruction

This extends the preceding thirteen-site spatial cyclic theorem. It concerns real affine rank-four point configurations, not arbitrary unconstrained sign assignments. The unrestricted H(16,3) is still open.

## 1. Geometric theorem

Let p_0,...,p_{12} be distinct sites in R^3 with every spatial four-row determinant of (1,p_i) nonzero. Suppose there exists a linear order in which all increasing four-label determinants have one common sign, **except possibly just one quadruple** with the opposite sign. Then the thirteen sites have a safe five (no exact three-point Euclidean ball trace in the five), hence τ_3≤8. A larger stock containing such a thirteen-site restriction has τ_3≤n−5. These strict sign conditions also persist under sufficiently small arbitrary physical perturbation of the given sample.

When there is no flip, this is the already certified spatial cyclic thirteen-point theorem (93 RUP steps). Here we prove the entire single-flip case, not just selected patterns.

## 2. Real affine rank four forces the opposite quadruple to be a cyclic four-window

Use the homogeneous columns q_i=(1,p_i)^T in R^4, with determinants Δ(S,a,b) of four columns in the indicated order for an ordered two-label set S. For any four distinct outside labels a<b<c<d, the rank-four Grassmann–Plücker identity is
```
Δ(S,a,b)Δ(S,c,d) − Δ(S,a,c)Δ(S,b,d)
                           + Δ(S,a,d)Δ(S,b,c)=0.
```
This identity follows by quotienting the two-dimensional span of the independent columns in S: each determinant is, up to a common factor, an ordinary two-dimensional determinant of the outside columns, and the usual two-dimensional three-term determinant identity holds. The independence and rank hypotheses follow from all four-row determinants being nonzero.

Let Q be the only increasing-order sign opposite to the common orientation sign. Suppose two of its labels u,v and two labels r,s outside Q interlace in the cyclic order (one of r,s in each open cyclic arc between u,v). Sort u<v linearly; one of r,s is between u,v and the other outside. Thus Q's pair is one of the crossing pairs {a,c},{b,d} when the four outside labels u,v,r,s are sorted. Set S=Q\{u,v}. Then precisely one of the six determinants in the displayed Plücker relation is Q, and it occurs in the *middle* product.

For the orientation with no flip, all three products have the same sign: converting (S,i,j) to sorted order contributes a parity for each inversion of appended i,j with S, and the product of such signs over any partition of a,b,c,d is the same. Each common sorted sign occurs twice. Therefore the three *terms* of the identity have sign pattern (+,−,+) up to a common reversal. Flipping the sole middle determinant makes **all three terms strictly the same sign**, impossible for real determinants. Hence no outside pair may interlace a pair in Q.

If Q is not a block of four cyclically consecutive labels, at least two cyclic gaps between consecutive members of Q contain outside labels. Taking u,v around one of those gaps supplies an outside label within it and another outside that arc from the other nonempty gap, an interlacing witness. Therefore Q is one of the thirteen cyclic windows of four labels. In zero-based notation its mask is 15 left shifted along the cyclic order (wrap at 13).

The same finite combinatorial check enumerates all binomial(13,4)=715 quadruples, finding 702 with such a Plücker interlacement obstruction and exactly thirteen windows without. The 702 abstract sign assignments cannot occur as a real configuration satisfying the single-flip hypothesis; we do not use them to infer geometric trace properties.

## 3. Geometric conflict formula for each remaining window

For any actual six distinct sites in generic R^3 and any partition into two triples A,B, their convex hulls intersect iff some five labels give a signed affine circuit compatible with the partition. Necessity: an intersection is a pair of nonnegative barycentric triples with equal spatial means and both sums one. This feasible bounded polytope has a basic feasible solution with at most five positive entries (five equality constraints). Nonzero four-volumes rule out an affine dependence on four or fewer, so exactly five labels occur. Their unique signed dependence has signs compatible with A versus B. Sufficiency is immediate from that dependence and normalization of the positive/negative coefficient sums.

For a five-label subset J, write its dependence weights as (-1)^j Δ(J\{j}), where j is position in the increasing list. Under single flip Q the four-minor sign is known exactly up to common reversal: negative for Q and positive otherwise. We therefore know whether there exists a compatible five-label circuit for **every** partition of every six-set purely from Q and label order. Whenever such a circuit exists, A and B cannot simultaneously be strict exact ball triples, since their compact convex hulls intersect and their two affine-difference ball scores would strictly separate them. No assumption about metric lift signs is needed.

As in the earlier theorem, use only cyclic-separated triple variables and separated five-set coverage: 156 variables, 91 coverage clauses. For each six-set there are ten unordered 3+3 partitions; select one representative whose first sorted label is in A and enumerate the three-index choices in lexicographic order. Add a binary conflict only when both triples are separated and at least one of the six five-subsets has the compatible circuit signs above. This is a necessary relaxation of any no-safe-five geometry, not an assertion that satisfying abstract inventories are physical.

## 4. Complete finite proof for all thirteen allowable windows

For five windows (zero-based starting labels 0,9,10,11,12) the original spatial cyclic theorem's 93-addition refutation already suffices on a sparse subformula of its original base, consisting of 59 of its coverage clauses and 629 conflicts (688 clauses). The exact original CORE list is in verify.py. It is independently verified that for every one of these five windows all 629 retained conflict clauses still have a compatible five-circuit. The original 93-addition proof (855 literals) is then independently replayed just on that sparse base.

For the remaining eight linear windows starting at labels 1 through 8, the actual compatible-circuit conflict formula of Section 3 gives 3,136 binary conflicts per window. Each has 156 variables, 91 coverage clauses and 3,227 total base clauses. All eight are UNSAT by independently checkable RUP certificates:
```
start   proof additions   proof literals
1            95                 860
2           108                 937
3            99                1009
4            81                 710
5            91                 810
6           137                1617
7           131                1734
8           122                1248
total       864                8925
```
certificates.json contains the plain integer clause lists for the original proof and the eight new proofs. Run `python3 verify.py`; it reconstructs all base clauses, checks by exact finite enumeration the 702 non-window Plücker interlacement exclusions, replays the original sparse proof, independently certifies all retained conflicts for the five old windows, then separately replays the eight new proofs by plain full-clause scanning and unit propagation on assumed negations. Every proof ends with an empty clause. No external solver is required for verification. generation.py is a separate proof extraction provenance script (a propositional solver suggests lemma clauses, independently checked by watched-literal RUP); the independent verifier trusts none of its Boolean status assertions.

Thus every physically possible quadruple window satisfying the theorem has an UNSAT necessary trace inventory. This closes the full single-flip case, including all eight remaining windows; there is no abstract SAT control here to be misinterpreted as a physical obstruction.

## 5. Each of the eight new linear windows has an exact real orientation realization

Although sufficiency only requires ruling out counterexamples on the allowed sign patterns, the eight new patterns are not merely abstract. Here is a concrete integer realization for each linear window start s∈{1,...,8}.

Choose t_0=1 and increasing positive integer parameters with successive increments 1 for the three steps inside the block s,s+1,s+2,s+3 and 10 at every other step. Start with p(t)=(t,t²,t³). Its every increasing spatial four-determinant is the positive ordinary Vandermonde. Move just vertex s by **+7 in coordinate z**, leaving every other coordinate unchanged.

For any quadruple through vertex s, its orientation change is governed by the difference between its z-value and the unique quadratic interpolant through the other three parameters. The original difference is exactly ∏_{j in other three}(t_s−t_j), since t³ minus that quadratic interpolant is the monic cubic with their parameters as roots. For Q itself these three differences are −1,−2,−3, so the old residual is −6 and the new one is +1, reversing that determinant's sign. For any other quadruple containing s, at least one outside-block parameter differs from t_s by at least 10 in absolute value, and any remaining two distinct nonzero integer differences have product absolute value at least 1 (indeed at least 2 here because the only distance-one neighbor is on the increasing block side). Thus the residual magnitude is at least 20, and +7 cannot change its sign. Quadruples not containing s are unchanged. Exactly one four-volume is opposite, strictly, in each of these eight integer stocks. This is a geometric orientation realization of every new pattern; the safe-five theorem was not inferred from any hypothetical realization.

One of the old windows is independently demonstrated on an off-named-quartic stock: start p(t)=(t,t²,t⁴), t=1,...,13, add 74 to z of the first label. Actual strict determinants show only the first-four mask 15 flips. Its exact physical audit has 77 pairs, 121 triples, 101 safe five-sets. The old-core checker also reports all 629 compatible conflicts and their 2,516 exact affine equations; 702 nonwindow signs are excluded combinatorially. For context, using the very same old sparse formula without applying Plücker, 446 of 715 formal single flips preserve its core, or 555 under order reversal, but that auxiliary formal count is not needed for the real theorem.

For every eight new real stock geometry-audit.js independently verifies all four-volume signs via BigInt determinants; evaluates all 17,160 disjoint 3+3 partitions of six sets with exact five-circuit signs; checks every intersecting case's four real affine dependency equations; verifies all 3,136 retained conflicts and that no simultaneously exact disjoint triples violate them. Actual Euclidean exact pair/triple catalogues are independently checked by Cramer four-contact spheres with strict physical perturbation witnesses, positive squared radii, and exhaustive safe-five count.

Totals across eight integer controls: 5,720 strict spatial orientations, 137,280 partition tests, 41,184 actual triangle intersections (25,088 retained separated conflicts), 164,736 exact affine equations, 74,360 raw power comparisons, 24,037 strict witness signs. Safe-five counts are 101,115,115,115,115,105,103,105 for starts 1..8. The specific cubic clusters also have unperturbed cubic subsets; their purpose here is to certify geometric realizability of each single-flip orientation pattern, not to claim this particular stock needed the new theorem.

**Scope:** complete single-four-orientation-flip extension of the real thirteen-site sufficient order-type condition. All four-volumes must be nonzero and at most one may reverse; multiple flips, sign-degenerate stocks and arbitrary point sets have not thereby been covered. H(16,3) in unrestricted R^3 remains unresolved.
