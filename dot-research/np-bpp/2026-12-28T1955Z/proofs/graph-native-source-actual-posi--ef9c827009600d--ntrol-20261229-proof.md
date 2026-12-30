# Actual positive-dependency cone and deterministic paid strict-LP rounding

Date 2026-12-29. Conditional structural near solver for actual signed CNF. Separate from linear autarky peel and random arrangement theorem. No universal small cone rank or general NP inclusion. Strict LP infeasibility is not SAT infeasibility.

## 1. Mechanically acquire positive dependency cone span

Let A be actual signed row-variable incidence, ±1 on literal slots. Gordan's theorem of alternatives says the strict system A x>0 (equiv A x>=1) is feasible iff
    C={y in R^m: y>=0, A^T y=0}
is {0}. The nonnegative cone is pointed. Acquire J, the set of row coordinates positive on some cone point, by m rational LP feasibility tests with y_j=1 (homogeneity). Sum feasible witnesses over J, obtaining y*>0 on J and zero elsewhere. Thus span(C)=K=ker(A_J^T) embedded on J: C subset K; every k-vector direction in K can be perturbed around y* by sufficiently small positive/negative rational step to remain nonnegative, spans all K. Let k=dim K=|J|-rank(A_J). All acquisition and exact rational Gaussian polynomial. If J empty k=0 and original strict LP gives a full satisfying assignment.

For a deleted actual row set D, its residual positive dependencies are exactly C intersect {y_D=0}, with zeros extended into original row indices. Thus deletion gives strict LP feasible iff this face is {0}.

## 2. Coordinate basis near certificate, and exact restricted paid optimum

Choose any k coordinate functionals y_j on K forming a dual basis; they span by injective actual coordinates. The corresponding actual rows D, deleted, force K intersect y_D=0 to be zero, hence certainly kill C. For nonnegative actual row weights, minimum-weight such basis is ordinary represented linear matroid greedy (sort weights, add independent coordinate normals). This is exact among coordinate bases, NOT necessarily true minimum row set killing the cone. All coordinates and owner rows verified actual.

Solve retained strict LP A_ret x>=1, sign round x (zeros arbitrary), literally verify retained clauses and count violated original rows. They are among D, so total actual defect <=pay, unweighted <=k. Consequently if paid rank basis has weight below desired fixed-gap threshold this is a deterministic actual near witness. The guarantee depends only on measured k and weights, no sign-distribution hypothesis. This is not a generic lower bound on minimum unsat.

True minimum nonnegative weighted deletion to strict LP feasible can be found by exact depth-k search over actual coordinate faces. At any node with residual nonzero cone, acquire a nonzero feasible y. Every deletion set killing this cone must meet supp(y); branch on deleting each of its still-active actual support rows. The selected row has positive value on y, so imposing its zero cuts a proper face and drops span dimension by at least one. Recompute cone and support by LP; after <=k levels any inclusion-minimal branch reaches cone zero. Conversely follow any comparator killing set by choosing its member in support at each step, completeness; nonnegative costs and smallest reached cost give exact restricted optimum. Runtime N^{O(k)} poly, QP if k polylog, FPT if every acquired positive dependence support has measured bounded size b (branch b^k). If cap used, failure UNKNOWN; true SAT may still fail strict LP. Equivalent extreme-ray hitting interpretation: deleting D kills cone iff D intersects support of every nonzero extreme ray (pointed finitely generated polyhedral cone), but need not enumerate rays. Actual final row verification mandatory.

## 3. Directed domination from unique minority occurrence (optional acquisition)

Orient variable so its more frequent sign is majority; if there is one minority actual occurrence row h, balance gives y_h=sum of majority row weights. Every majority t therefore has y_t<=y_h on C. Directed arcs t->h mechanically give all such inequalities; SCCs imply actual coordinate equality across their rows throughout C, hence also on K=span C. Deleting one row of a strongly connected equality class zeros all its coordinates, and zeros all upstream dominated rows since y>=0. Use cheapest actual representative in basis or exact branch, with equivalence of faces verified. Additional dominance/equality on C can be tested by rational LP. No generic SCC compression or low k; variables with two minority occurrences do not give these single-head inequalities without separate conditions.

## 4. Strict actual proper connected exact5 controls

**Low-rank nontrivial cone k=1.** Six variables labeled edges 01,02,03,12,13,23 of K4 as IDs0..5. Four core clauses with scope/sign:
    (0,1,2): (+,+,-)
    (0,3,4): (-,+,+)
    (1,3,5): (-,-,+)
    (2,4,5): (+,-,-).
These are signed vertex-edge incidence of strongly connected directed K4, row sum vector zero. Add six positive proper triples (0,1,4),(2,3,5),(0,1,5),(2,3,4),(0,2,3),(1,4,5). Every variable has exactly five incidences (2 core +3 filler), both signs; all ten actual scopes distinct, connected. Exact vector x=(2,1,3,1,1,2) gives core margins0 and filler margins (4,6,5,5,6,4)>0. Thus any nonnegative dependence must vanish outside four core rows, while y=(1,1,1,1) there is positive equilibrium. Core rank3 (connected incidence), hence J exactly4 and k=1. Strict LP infeasible on full source despite SAT; all true is a literal witness, independently 19 satisfying words among64. No pure literal. One paid row from J kills cone, strict LP directions verified for each of four choices (e.g. delete row0, x=(0,0,3,0,1,1), retained margins all>=1). Any weights cheapest of four is exact restricted deletion and greedy basis. Literal final assignments accepted only after actual checks. This shows nonzero low cone rank with actual mixed exact5, not reliant on pure-autarky success.

**Basis distinction at k=4.** Previous strict linearly lean SAT control (six variables, ten distinct actual proper exact5 rows) has full J=10 by exact positive equilibrium, rank6, k4; 15 of64 SAT. Uniform-cost coordinate basis deletes exactly four rows. Independent exact restricted deletion search (all zero- and one-row possibilities, literal signed LP) showed three distinct one-row deletions feasible; e.g. delete row1, x=(-4,3,-2,2,0,7) has all retained margins>=1. Thus true strict-LP deletion cost1 while basis cost4, and actual optimum defect0. This prohibits conflating basis/strict workflow certificates with global SAT optimum. The vector and rational margins are sufficient for positive witnesses; full strict infeasibility certified by earlier equilibrium.

Finite calculations: exact SymPy rank and equilibrium, deterministic literal enumeration, LP actual witness margins; all n6 signed scope counts checked. No asymptotic or universal low-rank claim.

Conclusion: acquire the small active positive-dependence cone rank directly from actual source and use it for deterministic paid near backfill or exact restricted deletion. This can feed a favorable residual/sign-block workflow, but arbitrary source may have k linear and true solutions outside strict LP. No universal solver is supplied.
