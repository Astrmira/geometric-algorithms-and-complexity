# Sharp two-deletion pair-repair budgets and exact four-point ball-trace census

## Statements and scope

P is an ordinary 3D Euclidean stock of n>=5 distinct sites in affine/sphere general position. Del(P) is the geometric Delaunay triangulation of the hull. A missing pair E is not a Delaunay edge. Let R_E be its labels singly restoring the pair on deletion, r_E=|R_E|<=3. A **synergetic repair pair** {x,y} outside E union R_E is a pair of labels for which deleting both restores E. Neither singly restores it. Let s_E be their number.

**Theorem 1. Sharp local budget, all finite actual stocks:**

 r_E     0  1  2  3
 s_E<=  6  3  1  0.

All four rows attained in explicit integer-coordinate GP ordinary 3D stocks, with actual strict physical sphere witnesses supplied. This counts double deletions avoiding every single repair, not all two-deletion restorations. More generally for any minimal missing ordinary k-face in dimension d, after contracting its r single-repair boundaries, if smallest additional repair set avoiding the singles has size t, its number is at most C(d+1-k-r+t,t), whenever the contracted dimension is nonnegative. This is an application of the classical convex-set UBT, not a new UBT.

**Theorem 2. Exact global four-trace formula.** Write b_j for different strict ordinary j-point ball traces; e=f_1, f_2, f_3 for true Delaunay face counts; h hull-vertex count; M=C(n,2), delta=M-e, R=sum_{missing E}r_E. For each non-Delaunay triple U, write r_U for number of labels outside U whose deletion makes U an actual Delaunay triangular face (minimality not required). Then

 b4 = f3 + sum_{non-Delaunay U, |U|=3} r_U
           - sum_{missing E} C(r_E,2) + sum_{missing E} s_E.

Let G=sum_v |HullVertices(P\v) minus HullVertices(P)| count newly exposed interior hull labels over all one-point deletions. Then

 b4 <= 6M-3e-R-5n-3h-G+15,
 b2+b3+b4 <= 6M-7n-4h-G+19.

In particular the latter recovers the K=4 cumulative comparison with the complete-edge cyclic physical stock and strengthens its correction by the extra nonnegative G. It is not a sharper leading constant for arbitrary b4 by itself. For the original H(16,3), no global closure is asserted.

## 1. Repair-boundary contraction, with all quantifiers

Let a finite family of strict affine halfspaces on an affine space W of dimension m have empty total intersection, and let R be the labels whose single deletion restores feasibility. In the Delaunay setting W is the S-contact parameter plane of dimension m=d+1-k. The remaining halfspace normals are generic (any <=m independent) by affine GP, and all m+1 equality hyperplanes have empty common intersection by sphere GP; every subset of contacts has physically positive radius whenever at least two contacts.

Take a in R. There is x_a satisfying all other constraints strictly, necessarily violating a strictly: if equality held, perturb infinitesimally to the strict interior side of a preserving all other constraints, contrary to total infeasibility. For any further deletion D avoiding a, the subsystem retaining a is feasible iff the other retained inequalities are feasible on boundary(a). Forward: segment from a feasible point to x_a meets that boundary, retaining every other required strict inequality by convexity. Reverse: from a boundary witness perturb into a's strict side, retaining all other strict inequalities. All statements hold in the ambient affine space W.

For any other single-repair label b, take witness x_b satisfying all except b, including a strictly. The same segment using x_a finds a boundary(a) witness satisfying every inequality except b (which is not required); thus b remains a single repair in the contracted space. Conversely any new single repair in contraction would have been one before by equivalence. Repeat contraction for all r labels in R (each time normals remain nonzero/independent within the current affine space). If r<=m, the resulting affine space is exactly the intersection of the r original boundaries, dimension m-r, and for EVERY D disjoint R feasibility of retained halfspaces is exactly feasibility of the remaining non-R constraints restricted to this space. If r=m+1, Helly implies R already minimally inconsistent and no deletion avoiding R can restore. This projection proof is independent of a particular witness or rates.

For synergy of two labels, no singleton outside R can restore, and if any synergy pair exists then the minimal deletion size on contracted space is exactly 2. If contracted dimension m'=2-r is 0, all remaining constraints are constant (nonzero by GP), so the violating set has to be unique and s_E<=1; if r=3 original minimally inconsistent triple cannot be touched by outside deletions, so zero. For m' in {1,2}, let N be the number of remaining constraints, t=2, max intersecting subfamily size N-t. A size-t restoring set corresponds one-to-one to a subfamily of that maximum size. Classical convex-family upper-bound theorem (Kalai/Eckhoff; see below) gives at most C(m'+t,m') such maximum subfamilies when N-t>=m'. Indeed extremal bound is attained for a family of N-(N-t)+m'=t+m' hyperplanes in general position plus N-t-m' copies of the whole space; top faces choose all copies and m' hyperplanes. If N-t<m', the trivial C(N,t)<=C(m'+t,t) suffices. For open affine halfspaces, the theorem applies directly as convex sets; equivalently shrink to finitely many compact convex sets preserving all intersection patterns (choose one point per feasible subfamily, enclose all witnesses in a common ball, then move boundaries inward by a common sufficiently small safe margin). This proves the table and stated general extension whenever additional minimum t exists, without claiming a count of all nonminimal deletions at larger t.

Primary reference verified: G. Kalai, *Intersection patterns of convex sets*, Israel Journal of Mathematics 48 (1984), 161-174, https://doi.org/10.1007/BF02761162. See also N. Alon and G. Kalai, *A Simple Proof of the Upper Bound Theorem*, European Journal of Combinatorics 6 (1985), 211-214, https://web.math.princeton.edu/~nalon/PDFS/Publications2/A%20simple%20proof%20of%20the%20upper%20bound%20theorem.pdf, whose introductory second UBT is precisely for d-representable convex-family intersections. Eckhoff's 1988 primary article explicitly recalls formula (3.1) and its attained hyperplane-plus-whole-space case, https://gilkalai.wordpress.com/wp-content/uploads/2023/03/bf02783298.pdf, p. 291 (journal pagination).

## 2. Explicit strict physical attainments, not abstract halfplanes

An equal-center plane through ordinary endpoints u=(0,0,-1), v=(0,0,1) has c_z=0, radius squared 1+c_x^2+c_y^2. For any other physical label w=(x,y,z), the exterior inequality on that plane is 2x c_x+2y c_y < x^2+y^2+z^2-1. A prescribed finite arrangement of strict affine inequalities A_i·c<t_i can be transferred to actual sites: choose horizontal coordinates lambda A_i, vertical coordinate near sqrt(1+2 lambda*t_i-lambda^2||A_i||^2) for sufficiently small lambda>0. Under exact square root the exterior inequality coincides after dividing by 2 lambda. A sufficiently accurate rational vertical approximation preserves the complete finite sign chamber set if the planar line arrangement is simple (all line intersections have nonzero other signs and no parallel normals). More generally strict witness signs alone persist. Full physical GP must still be checked; the supplied exact scripts do so, not assumed from the planar line arrangement.

The four integer line banks realizing the table are
 r=0: (666,746,-1972), (-924,384,-399), (-918,-397,-720), (905,-425,-95), (990,-143,748).
 r=1: (-35,-999,719), (916,-402,381), (-928,-372,-2042), (424,906,-1248), (-1000,1,403).
 r=2: (999,-43,118), (-679,-734,-1165), (459,888,396), (-999,-54,-633).
 r=3: (100,0,-100), (0,100,-100), (-100,-100,-100).
Each tuple is the first two coefficients A_i then right-hand side t_i. All four banks are transferred with rational scale lambda=10^-6 and common position denominator 10^12, using integer square-root approximations plus tiny deterministic perturbations; in the raw integer stock the endpoints are (0,0,±10^12). The verifier checks every four-point affine determinant and every relevant five-point sphere determinant, exact generated line arrangement sign sets, actual single and double Delaunay repairs by independent empty-tetra construction, and strict sphere witnesses with rational center and positive radius squared for all singly restoring and synergetic deletion sets (endpoints exactly on sphere, repaired labels inside, all others outside). Omitted labels in these minimum sets must be inside for every strict feasible restoration, since otherwise a smaller deletion already worked. No numeric arrangement search is required for the claimed control.

## 3. Exact b4 via the previously proved marked spectrum transform

Use the independently archived all-stock signed spectrum identity, generic case:
 B_P(1+z)=sum_{m=0}^n sum_{|T|=m} sum_i f_{i-1}(Del(T)) z^{m-i},
 B_P(x)=sum_{j=0}^n b_j x^{n-j}, f_{-1}=1.
Here all f_i are ordinary simplicial face counts in GP. Coefficient z^{n-4} gives, using b0=1,b1=n,b2=e,

 b4 = f3 + sum_v f2(P\v) + sum_{u<v} e(P\{u,v})
       - (n-3)b3 - C(n-2,2)e.

Indeed the empty/vertex terms on both sides are both 5*C(n,4). The exact b3 identity is b3=f2+R, already proved using coefficient z^{n-3}. Every old genuine Delaunay face survives if not deleted, so sum_v f2(P\v)=(n-3) f2+sum_{nonface U,|U|=3}r_U. Every old pair contributes C(n-2,2) to the two-deletion edge sum. A missing pair with r single repairs contributes exactly (n-3)r-C(r,2) restorations with at least one removed singly restoring label, plus s synergies avoiding all singles. This gives the displayed exact b4 formula after cancellation. No claim that every non-Delaunay triple is a minimal missing face.

For a 3D triangulated hull, f2=2e-2n-h+4 and f3=e-n-h+3 (Euler and twice-interior/once-boundary triangle incidences, hull boundary 2h-4 triangles). On deleting any vertex, previously extreme vertices other than the deleted one stay extreme; hence sum_v h(P\v)=(n-1)h+G. Similarly sum_v e(P\v)=(n-2)e+R. Substitute in the f2 formula on all deleted stocks to obtain exactly

 sum_{nonface U} r_U = 2e+2R-4n-2h-G+12.

Thus b4=3e+2R-5n-3h-G+15 - sum_E C(r_E,2)+sum_E s_E. By the sharp local table, for r=0,1,2,3,
 2r-C(r,2)+s_E <= 6-r.
Sum across delta missing pairs and substitute delta=M-e to get
 b4<=6M-3e-R-5n-3h-G+15.
Adding b3=2e-2n-h+4+R and b2=e yields the stated cumulative formula. The cyclic physical reference at h=n,e=M has b2+b3+b4=6M-11n+19, so cumulative correction <=4(n-h)-G, strengthening prior A0372 correction 4(n-h) by explicit hull births. Statement is GP; unrestricted non-GP b4 bound without e,h,G follows by perturbing to GP preserving all finite strict old traces, but no assertion that e,h,G of the original degenerate stock survive unchanged.

## 4. Exact replay

verify.py includes all four sharp physical stocks and 42 independent random integer 3D GP stocks n=6..12. Determinant circumsphere bank verifies full strict b3 and b4 sign counts, all Delaunay faces of one-/two-label deletions, local synergy inequality and exact partition of double repairs, non-Delaunay triple restorations, supporting convex-hull vertex count and new hull labels G, both algebraic identities and cumulative bound. Native PASS 46 stocks, 7,776 circumsphere contacts, 533 pair repair incidences, 263 double-single overlaps, 397 synergies, 1,695 triangle restorations, actual 2,037 b3 and 2,447 b4 traces. Four sharp controls carry actual rational center and radius squared witnesses, full physical integer point coordinates and exact equal-center halfplane rows. Run python verify.py, compare first JSON line to replay.json and check PASS.
