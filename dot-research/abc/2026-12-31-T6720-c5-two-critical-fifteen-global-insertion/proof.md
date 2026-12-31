# Two new actual critical fifteen-point stocks: complete fixed-base single-insertion exclusion on all of R^3

The preceding packet abc-c5-two-new-critical15 supplied two independently verified critical fifteen-point Euclidean stocks. They are exactly the two fifteen-point restrictions of the literal integer sixteen-point stock alternative16.txt (first row is search metadata; the subsequent sixteen triples are literal coordinates), obtained by deleting coordinate label 13 or label 15, zero-based. The two bases have respectively 83 exact pairs and 182 exact triples, and 84 exact pairs and 180 exact triples. Both have zero safe fives, verified actual ordinary ball witnesses covering all 3,003 five-subsets. The parent stock has 210 actual triples and thirteen safe fives. Each base is affine and lifted general-position.

**Theorem (two particular fixed-coordinate stocks only).** For either of these fifteen-site bases P, every distinct added point x in all of R^3 gives a sixteen-site ordinary-ball stock P union {x} with a safe five. In particular neither fixed critical fifteen-point base can be advanced to transversal 12 by moving the added point alone; all other fifteen coordinates here are held fixed. This is a full unbounded insertion exclusion with exact integer/rational closed-domain certificates, not a search over a finite set of insertion samples. It does not resolve free H(16,3)=11 or 12, nor assert a shared coordinate perturbation radius for the base stocks. Joint changes of old positions remain a different problem.

The coordinates are independently normalized by dividing every old position by the largest absolute coordinate component of that fixed fifteen-point base. The proof covers every normalized x, including arbitrarily large x and arbitrarily close but distinct positions relative to old sites, and then transfers back by the exact uniform positive similarity.

## 1. Complete old score-ray catalogue and survival of an old triple

For a physical base site p write its lifted score row Y(p)=(p,1,||p||^2) in R^5. Ordinary ball scores have coefficient vector w=(A,B,c), with c<0; include the pole row E=(0,0,0,0,1) whose score must be negative. All rows span and are in the stated general position: any five including E when present are independent. For a specified selected old subset U (pair or triple), the region of weak score signs on all old labels and the weak nonpositive pole sign is a pointed polyhedral cone evaluated in R^5. It is the closed weak region of its strict signs whenever feasible (base general position allows all zero rows of a nonzero score to have their signs perturbed independently). Its extreme rays lie in the nullspaces of four independent contact rows. Enumerate every old/pole four-set and both signs of its kernel vector. Keep a cap coefficient vector w whenever it is weakly compatible with the required selected old labels, excluded old labels and nonpositive pole; zero contacts may receive either prescribed strict sign. This gives the finite exact collection of compatible extremal cap polynomials

    f_w(x)=A·x+B+c ||x||^2,    c<=0.

They include spheres (c<0) and planes (c=0). We are not treating a plane as an ordinary ball trace; when an extreme ray is needed for a witness with strict sign at x, a small perturbation to the strict old sign region also makes c<0 without changing that strict sign at x.

There are exactly two types of three-traces after insertion.

* A mixed trace U union {x}, where U is an old pair, is possible **iff** at least one of the compatible old-pair extremal cap scores is strictly positive at x. Necessity: a strict full ordinary score restricts to a nonzero old pair score in its closed cone, hence is a nonnegative combination of its extreme rays; positive at x forces one ray positive. Sufficiency: perturb that compatible ray toward a true strict old-pair score, preserving its strict positive evaluation at x. The resulting coefficient is an actual ordinary ball sign c<0 and all prescribed scores are strict.
* An all-old triple T survives the insertion as an exact three-trace **iff** at least one compatible old-triple extremal cap score is strictly negative at x. The same decomposition and perturbation proof uses the negative sign at the new excluded label.

If no old pair/triple region exists its cap list is empty. These tests are exact for every distinct actual x, without requiring x to enjoy any general position. In particular a zero cap value at x is not a sufficient witness for either sign. An all-old triple absent in the old restriction can never be newly present as a full all-old triple, and old-only triples can be destroyed by insertion. The proof explicitly handles this destruction; it is not merely the necessary "old safe four must gain a mixed triple" screen.

For any five-set S of the sixteen labels including possibly the new label 15, define its relevant lists: for every triple entirely old inside S, its old-triple cap list with desired negative sign at x; for every triple containing the new point inside S, its old-pair cap list with desired positive sign at x. S is a safe five at x precisely when every such requested cap sign is impossible. A region can therefore be certified by one S for which every positive-list cap is nonpositive throughout and every negative-list cap nonnegative throughout.

## 2. Exact exterior certificate and closed cube cover

For each base the independent checker reconstructs all true old triples and compatible caps from the literal coordinates. The exterior uses a specified old safe four F:
* delete-13 base: F=(1,3,4,7) in its normalized fifteen-label order.
* delete-15 base: F=(0,5,10,14).

No old three-trace is contained in F. The compatible caps of all six old pairs inside F contain only sphere scores, no planes. Each such actual open ball is enclosed in the interior of [-4,4]^3: compute exact center A/(-2c), rational squared radius ||center||^2+B/(-c), and a checked rational upper radius using integer ceil sqrt (a strict overestimate is used). Every absolute center coordinate plus this upper radius is <4. The independent checker verified respectively 35 and 40 compatible sphere scores in the exterior certificates. Hence every x outside the closed cube has safe five F union {x}; old-only triples in F are absent and no mixed triple can be positive at x.

Inside the closed cube use a binary tree: recursively split coordinate 0,1,2,0,... at the exact midpoint of the present cell. The path string specifies the entire closed dyadic box (0 is lower half, 1 upper half), including overlapping boundary faces at splits. At a directly certified leaf specify the literal five-label mask S. For each compatible sphere/plane score of every relevant triple in S, compute exact minimum and maximum over the box as follows. Since the coefficients are rational and c<=0, the function is separable in the three coordinates. Each coordinate term A_j t+c t^2 has minimum at one endpoint, maximum at its clipped stationary point -A_j/(2c) if c<0, or a linear endpoint if c=0. Sum those coordinate extrema and B. Verify maximum <=0 on every desired-positive cap and minimum >=0 on every desired-negative cap. Thus the complete **closed box**, including every equality case, is covered by a genuine safe five. Strict trace signs explain the weak nonpositive/nonnegative exclusion bounds.

The discovery code accelerated these exact bounds via sphere center/radius distances to box and precomputed five-coverage bitsets, keeping both positive and negative cap possibility lists. The independent verifier does not use those bitsets or its cap preparation. It reconstructs the compatible old cap dictionary from the literal old rows, then for every leaf S directly enumerates its ten triples and all their respective old pair/triple caps, and checks extrema by the separate clipped-quadratic formula.

The full tree of the first base has 3,003 nodes, including 1,488 direct certified leaves and fourteen remaining collision boxes, each of depth 60. The full tree of the second has 1,625 nodes, including 803 direct certified leaves and ten collision boxes, each of depth 60. Every branch terminates in exactly one direct certificate or a retained collision box; the independent checker verifies the whole prefix tree and node count, not just the listed boxes.

## 3. Closing every collision box by local exact directional face cones

For a retained collision box, there is a corresponding old physical label p whose normalized epsilon-neighborhood in infinity norm contains the entire box. The checked common radius is epsilon=1/50000. The old sites used are 0,4,8,14 for delete-13 and 0,4 for delete-15. The latter certificate also evaluates two redundant already closed site neighborhoods 8 and 14. This step explicitly closes the neighborhoods; it is not based on a belief that close insertions cannot help or on a previously unquantified coalescence theorem.

For x distinct from the old site p, write x=p+rho u where rho=||x-p||_infinity>0 and ||u||_infinity=1, rho<=epsilon. The direction u lies on one of the six closed faces of [-1,1]^3. For each score write f_0=f(p) and g=A+2c p. The exact expansion is

    f(p+rho u)=f_0+rho g·u+c rho^2||u||^2.

We recursively cover all six direction faces by closed dyadic boxes in their two free coordinates, alternating those coordinates. For a direction box the rational lower and upper bounds of g·u are obtained from coordinate endpoints, call them m and M. An upper bound for ||u||^2 is L=sum_j max(lo_j^2,hi_j^2). If f_0=0, divide by the strictly positive rho: the resulting score sign is bounded below by m+c epsilon L and above by M, since c<=0. If f_0!=0, the undivided score is bounded below by

    f_0+epsilon min(0,m)+c epsilon^2 L

and above by

    f_0+epsilon max(0,M).

These are valid simultaneously for every 0<rho<=epsilon and every direction in the closed face box. In particular the f_0=0 case does not divide by zero, because x is assumed distinct from p. Upper <=0 excludes any required positive score; lower >=0 excludes any required negative score. Each local face leaf nominates one five-label mask S and the exact sign bounds are verified for all its relevant mixed and surviving-old cap polynomials. Equality of an interval bound with zero is sufficient to exclude the demanded strict sign; no conservative unresolved sign is treated as absent. The discovery used integer denominator-scaled versions of these formulas, and the independent checker recomputes the formulas over exact rational fractions directly.

All six direction faces at each relevant site are closed by finite prefix trees. For the delete-13 stock, the local trees across four sites have 68 total nodes and 46 certified leaves. For delete-15 the computed trees across four sites (including two redundant sites) have 48 nodes and 36 leaves. The independent checker reconstructs every face tree, verifies all nominated S signs, and verifies endpoint by endpoint that all fourteen or ten retained original cube boxes are inside the claimed neighborhoods. Hence all global closed cube boxes not covered directly are covered by a valid local criterion for every distinct x. The union of closed domains with the exterior covers all of physical R^3 except coincident old coordinates, which are excluded by the problem's distinctness hypothesis.

## 4. Independent replay summary

The solver-free independent.py reconstructs old cap compatibility from actual point rows and the physical ball sign row, checks both exterior F4 sets against actual old traces, all closed cube leaf certificates using explicit triple lists, all face certificates and all old collision box containments. It verifies the entire prefix tree on every domain so no unresolved or missing box is hidden. Its exact results are:

| deleted base label | old pairs/triples | global nodes | direct leaves | collision boxes | exterior caps | global positive / negative cap checks | local nodes/leaves | local positive/negative cap checks |
|---|---|---:|---:|---:|---:|---|---|---|
|13|83/182|3003|1488|14|35|30292 / 9403|68 / 46|907 / 348|
|15|84/180|1625|803|10|40|16655 / 5114|48 / 36|630 / 324|

There are no unexplored domains in either fixed-stock theorem. The pair/triple catalogue formula and exact original critical witnesses were independently established in the preceding two-new-critical15 packet. The present checker still reconstructs the actual old score rays, and its sign-impossibility decisions operate on the actual scores rather than on old trace counts alone.

## Reproduction

All literal input coordinates and the final complete closed-box and face certificates are in this packet. The direct global leaves have been losslessly split into leaf13-XX.json and leaf15-XX.json shards; full13-header.json and full15-header.json contain the exterior four-label choices, tree accounting and retained collision paths. The two local13/15-50000.json contain complete face leaf masks. Run

    python independent.py

from the packet folder (standard-library exact fractions only). It needs no solver, numerical optimizer, or generated cap bank. It produces independent.json containing the independently computed counts and every collision-box-to-site assignment. Files prepare.py, fast_insert.py, full_cover.py and local.py are the optional discovery/generation route: prepare.py creates necessary old-safe-four cap inventory and exterior row, fast_insert.py creates the full old pair and triple cover masks, full_cover.py writes the full cube tree, and local.py writes the local direction proofs. The final verify/acceptance does not require this generation, nor its numerical candidate search (the search itself did not improve the parent 13-hole stock).

This packet closes both independent **fixed fifteen-site** single-insertion lines on all R^3. It does not exclude another fifteen-site base, simultaneous motion of existing points, or any unrelated sixteen-site stock. Free H(16,3) remains 11 or 12.
