# True geometric three-insertion obstruction invisible to all two-insertion restrictions

## Statement and scope

There is a fixed rational general-position 30-point planar stock, with six hull vertices numbered 0 through 5 in positive cyclic order and opposite hull vertices 0 and 3 acting as gates, and three distinct rational new points 30,31,32, such that:

* All 33 points are in general position, the hull is unchanged and the gate condition holds: chi(0,i,j)=-chi(3,i,j) for every pair of distinct inner labels.
* Each of the three actual 32-point restrictions obtained by deleting one new point is free of convex seven-subsets. This is one simultaneous coordinate realization, not just three compatible formal sign tables or three separately feasible pair LPs.
* The complete 33-point stock has precisely seven convex seven-subsets, and each contains all three new points and the old pair {2,28}.
* If one fixes the old triple signs, all three one-new rows and all three two-new rows, there are only two abstract possibilities for the remaining sign chi(30,31,32). In this example the negative sign violates the rank-three Grassmann–Plücker axioms; the positive sign is physically realized but contains seven heptagons. Hence no acyclic uniform rank-three chirotope completing these prescribed rows avoids seven, let alone a real no-seven completion.

The stock of 30 old points is exactly the previously frozen first real prime32 stock with old original labels 8 and 21 removed; renumber it increasingly 0 through 29. New points here have three distinct rows and each lies in the same rank-4 gap of the gate-0 order among retained inner points. There is no claim that *every* three insertion choice, or every extension of the fixed old stock without gate and row prescriptions, behaves this way. This is a high-order compatibility obstruction, not a counterexample to ES(7): the 33-point stock does contain convex heptagons.

## Exact physical evidence

The file physical33.json supplies 33 integer coordinates after one common positive rational denominator scaling D, and the underlying old-label map. The file triad.json supplies the rational new coordinates and all oriented triple signs, plus three other individually constructed pair witnesses at the original fixed old coordinates. Verify that the old points in physical33 are literally D times the corresponding original stock coordinates and that each new coordinate divided by D agrees exactly with triad.json.

For distinct i,j,k, calculate the orientation chi(i,j,k) as the sign of the ordinary integer determinant of vectors p_j-p_i and p_k-p_i. All 5,456 determinants are nonzero. Test the hull by all directed strict supporting edges: they are exactly (0,1),(1,2),(2,3),(3,4),(4,5),(5,0). The 351 inner-pair gate equalities hold.

A finite planar general-position stock W is in convex position iff none of its four-subsets consists of a triangle containing a fourth point. Necessity follows immediately; sufficiency is planar Carathéodory applied to a nonextreme point in conv(W minus that point). The containment test uses the four exact orientation signs. Thus precompute all forbidden quartets and explicitly inspect all binom(33,7)=4,272,048 seven-sets. The exact convex seven-sets are:
```
1,2,6,28,30,31,32
1,2,7,28,30,31,32
1,2,20,28,30,31,32
1,2,22,28,30,31,32
2,6,7,28,30,31,32
2,6,20,28,30,31,32
2,6,22,28,30,31,32
```
An independent recursive enumeration of convex subsets through size seven also produces the stored full counts (1,33,528,5456,20316,30648,15729,7). Restricting this enumeration to avoid each new label gives the exact three 32-point count tables in replay.txt. Because each seven-set contains all new points, no such restriction contains seven. Each separately constructed pair witness also has all 4,960 orientations equal to the corresponding simultaneous restriction and satisfies the hull/gates and no-seven requirement. All arithmetic in these steps is integer or Fraction.

## Both possible completions and a short local obstruction

The prescribed rows fix every triple sign except tau = chi(30,31,32). For tau=-1, the ordinary three-term rank-three GP sign axiom at pivot 30 and five labels (2,28,30,31,32) fails: the three signed products are all +, whereas uniform real determinants require both signs. Exhaustive evaluation of five-sets containing the three new labels gives 112 failing five-pivot conditions. For tau=+1, the exact physical table applies.

More locally, choose W=(1,2,6,28,30,31,32). The 16 prescribed signs listed in local-nogood.json force the same GP choice, and verify that the four directed edges (2,30),(6,1),(28,32),(30,31) in W have all other W-points strictly on the positive side. Every label of W is incident to at least one such edge, so each is extreme. This derives a local 16-literal forbidden signature independent of all other old labels and gates. The GP notation uses products chi(p,i,j)chi(p,k,l), -chi(p,i,k)chi(p,j,l), chi(p,i,l)chi(p,j,k), where i,j,k,l are the increasing labels other than pivot p.

An inclusion-minimal stronger 9-prescribed-sign forbidden signature, relative to the four fixed old triple signs of W, is:
```
(1,2,30)+; (1,6,32)-; (2,28,30)-; (2,28,32)+; (2,30,31)+;
(6,28,32)+; (28,30,31)+; (28,30,32)-; (28,31,32)-.
```
The verifier reconstructs an exact local Boolean formula with 31 freely varying sorted-triple signs (all except the four old triples), GP axioms for all five labels/pivots, acyclicity forbidding a monochromatic signed four-circuit, exact bad-quartet Boolean truth tables, and a clause requiring at least one bad quartet so that this seven-set is not convex. Adding the above nine unit signs yields a contradiction, certified by 301 RUP additions and one deletion with no RAT additions. Removing any one of the nine signed assumptions has a stored satisfying abstract seven-label table matching the remaining eight and original old triples; the verifier checks every GP/acyclic condition and the nonconvexity directly. This is inclusion-minimal in the stated fixed-old abstract formula, not necessarily the cardinality-minimum possible nogood, nor a claim these deletion models all admit planar realizations.

This example establishes a genuine new-order constraint beyond independent pair capacities and low-arity row compatibility. It does not imply that every three-row constraint needs nine literals. The shared old pair is a structural observation; reducing the seven obstructions to smaller globally valid physical geometry predicates is a separate issue.

## Reproduction

Run `python verify.py /path/to/es-gate-joint-two-final-cc` with Python 3 and g++ supporting C++17. The required parent manifest SHA-256 is checked inline; its stock.json and joint.py provide the old coordinate stock and canonical Boolean encoding helpers. The proof checker verifies the RUP stream itself rather than trusting solver status. The stored literal replay is replay.txt. No external solver, numerical tolerance or randomized sampling is needed.
