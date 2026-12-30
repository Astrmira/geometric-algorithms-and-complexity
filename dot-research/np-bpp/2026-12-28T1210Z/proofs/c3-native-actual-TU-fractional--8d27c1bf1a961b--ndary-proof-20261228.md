# TU real-chart fractional residue shifts: optimize paid material support over GF3, actual three-packing output, and highgirth stopping-set boundary

2026-12-28, C3. Generalizes fixed actual-anchor fractional offset bound D≤p to arbitrary one-third residue shift u, not requiring shift be induced by other actual anchors. Exact measured GF3 inconsistent-equation deletion search, actual shifted TU integer decomposition. IMPORTANT highgirth boundary: nonzero paid residue itself is homogeneous GF3 codeword, support stopping set exponential in actual incidence girth; polylog nonzero paid is impossible on genuine loggirth even before rounding. Thus no generic highgirth small residue acquisition claim. No raw, no NP inclusion.

## 1. Exact shifted affine chart and legal D≤paid(u)

Actual proper square cubic A with verified FULL real kernel chart T INTEGER TU and actual anchor identity rows, x=Tt+c, c=(1−T1)/3, A T=0, A c=1. T fixed, arbitrary full actual anchor basis TU theorem as before. Let
       a=3c=1−T1∈Z^N.
For ANY ubar∈GF3^d, take centered integer reps u∈{-1,0,1}^d. Set parameter offset s=u/3, write t=z+s, new affine offset
       c'=c+T u/3,
       x=T z+c'.                                        (1)
This is exact whole real solution chart (just shift), same real kernel T, A c'=1. Define actual paid IDs P(u)={e: c'_e noninteger} equivalently a+T u not0 mod3 at e. p(u)=actual number, retain multiplicities; U unpaid. Unlike original chart, actual anchor materials may be paid because their new c'=u_i/3; cannot rely on anchor unpaid to bound shifted LP. Instead explicitly use source box 0≤z≤1 (z not required actual anchor bits now, synthetic shifted integer coordinates).

On unpaid rows retain box constraints
       −c'_U ≤ T_U z ≤ 1−c'_U,
       0≤z≤1.
RHS INTEGER because unpaid c' int and box endpoints int. Appending identity box rows to TU submatrix preserves TU; bounded. Feasible at z*= (1−u)/3 (componentwise 0,1/3,2/3) because original t*=1/3 gives actual x=1/3. Thus integer z_total=1−u∈3Q for this shifted polytope. Apply exact constructive TU integer decomposition theorem proved earlier (intersect Q with z_total−2Q via max/min integer compatible row bounds including source box, choose integer TU vertex at nonempty feasible intersection, recurse). Gives three integer z_j∈Q summing z_total. On each unpaid e, actual x_e^j=T_e z_j+c'_e binary. Sum across phases
       Σ_j x_e^j = T_e(1−u)+3c'_e = T_e 1 +3c_e=1.
All original real rows count1 on each phase. Since A c'=1, row residue sum integer; actual row cannot contain exactly one paid ID of P(u). Set all paid bits0 in each phase. Unaffected rows exact one, affected rows have at most one unpaid material, each output is actual packing/legal. Three packings disjoint covering all unpaid IDs, total weight N−p(u). Choose largest, actual defect D=N−3W≤p(u) (if N divisible3, ≤3 floor(p(u)/3)). This is deterministic polynomial output GIVEN any u, no hidden integer affine solution or bounded original coefficients. 

p(u)=0 implies u=0 mod3 on original actual anchor rows (c anchor0, T anchor identity, c'=u/3); so no false exact YES when original TU chart has fractional original offset. If true original TU offset integer, u=0 gives exact. If p>0 actual near only; global exact NO already follows fractional original c (not from failure of shift optimization). On exact-YES vs fixedgap-NO promise, verified actual D<gap excludes NO, no universal small p.

## 2. Exact measured small paid residue search by contradictory affine equation deletion

We want find u minimizing actual p(u), i.e. max number actual affine mod3 equations
       T_e u = −a_e       over GF3,  e each physical material.
This is NOT a general minimum-distance algorithm or generic small residue claim. But for measured budget b there is complete target-free branch procedure:
1. Keep all actual equations except earlier paid deletion IDs. Gaussian test GF3 consistency.
2. If consistent return any solution u; verify all original equations, actual p(u)≤deleted count.
3. If inconsistent, extract actual contradiction witness of size≤d+1. Choose independent coefficient-row basis of active matrix (rank≤d); solve their RHS (always feasible due independence). Some remaining row (possibly zero-normal) is in coefficient span with RHS inconsistent, certify its linear combination of those basis rows plus itself, RHS nonzero. Coefficient circuit IDs distinct; zero-row contradiction singleton allowed. Every u satisfying all active equations except at most b' others must violate at least one member of witness.
4. Branch deleting one equation ID in witness, decrement remaining budget. If budget exhausted no feasible active branch, that branch NO for residue budget. Completeness: for any comparator u* with ≤b actual violated equations, follow branch deleting a violated equation in each witness; at most b such deletions then consistency. Thus no success under complete budget tree certifies NO shift of weight≤b, NOT general Boolean target decision beyond prior TU offset criterion.
Can deduplicate identical affine equations with ACTUAL multiplicity weights: choosing a residue either satisfies all or violates all identical copies; branch cost their multiplicity, witness one group ID, verify original IDs. Different RHS at same normal kept distinct. Nonzero rows may repeat due exact normal aliases/lifts, multiplicity not ignored. Complexity (d+1)^{O(b)} poly actual input; QP when b=O(log N), no generic small b. Any shift found gives actual deterministic legal D≤p by §1. Could also apply generic LP rounding etc for other measured search but no completeness claimed.

## 3. Crucial highgirth stopping-set barrier to tiny NONZERO residue

For ANY u, residue vector w=(a+Tu) mod3 on actual material IDs lies in ker_GF3 A:
       A a =3·1,   A T=0,
so A w=0 exactly over GF3. Its nonzero support precisely P(u). Thus every touched physical row has at least TWO nonzero residue materials (one nonzero alone cannot sum0), every selected material touches its true3 rows. In induced actual bipartite support incidence subgraph, materials degree3, retained row vertices degree≥2. Original full incidence girth g (ordinary bipartite graph girth, not Berge half convention) lower bounds its girth.

If P(u)≠empty, root at any selected material. All nonbacktracking paths of length≤2k with 4k<g form tree (distinct such paths to same node would create cycle of length≤4k; local backtracking excluded, path cycles too). First 2-step layer has at least3 new materials (three row neighbors, each at least one other selected material), each subsequent material has at least2 forward row neighbors and each at least one new material, hence ≥2-fold growth per two-step layer. For k=floor((g−1)/4),
       p(u) ≥1+3(2^k−1)                                  (2)
for every NONZERO residue (if k=0 bound1). This is same elementary stopping-set/Moore counting mother from earlier GF2/native derivative girth bound, valid GF3 because no singleton nonzero sum. Thus genuine loggirth g=Omega(log N) implies every nonzero p(u)≥N^gamma for some fixed gamma>0 up to constants. In particular favorable NONZERO p=O(log N) or O(log²N) cannot occur on such growing raw. Do not present residue small-budget search as nontrivial polylog highgirth solver: p0 is exactly original integral-offset TU YES, whereas any nonzero offset residue on genuine highgirth incurs this structural support lower. On shortgirth/restricted measured inputs exact shift search remains meaningful, or for larger b measured computed actual shifts give true legal near bound. This is explicit method scope/obstruction, not general exact or near algorithm lower.

Separate DPP Hamming-to-exact theorem uses arbitrary binary error support NOT a homogeneous residue, so highgirth small Hamming error possible; do not conflate these two supports. No raw.
