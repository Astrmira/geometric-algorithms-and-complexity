# Actual source fixed-occupancy transportation face: global cubic-risk symmetric curvature compression

2026-12-27. Ordinary signed proper OR3 source mathematics. This is a deterministic, measured nonlinear compression theorem for the actual fractional incidence matching face, extending the earlier risk-AFFINE single-cycle cancellation by allowing arbitrary simultaneous cycle-space directions and nonlinear risk. The degree-three hypothesis is essential. In particular this is NOT yet an algorithm for the quartic exit-mask times three-literal functions in the separate exact multipath circulation formulation.

## 1. Fixed actual occupancy and the genuine risk polynomial

Let F be the real source formula with n variables and m proper signed clauses (three distinct variables per clause). We use all ACTUAL variable-clause incidences, never invented providers. Supply a rational feasible fractional incidence matching f, with nonnegative edge weights, every variable's incident weights summing to one, every clause's incident weights summing to rho_r in [0,1]. Such a full matching exists on a proper exact5 source by Hall; the earlier true-matching canonicalization shows that augmenting this matching LP by real expected-truth inequalities remains feasible on every SAT source of that class. Those extra inequalities may be used to acquire the initial f, but are not automatically maintained by this nonlinear near rounding.

Hereafter FIX EVERY actual rho_r at its initial value. Let C, P, O denote respectively rho_r=1, 0<rho_r<1, and rho_r=0. Thus O rows have no positive matching edges and remain exactly the same set throughout the algorithm. For each variable, its actual bit-one marginal p_v is the sum of weights of its true-positive-literal edges (those assigning bit one); since variable weight one, every other literal in any original row has true marginal p_v or 1-p_v as appropriate. Put q_(v,r)=one minus its true marginal, the actual false-literal marginal.

Define the genuine degree-at-most-three polynomial
                 R(f) = sum_(r in O) product_(v in r) q_(v,r).
All q are affine in f. This is independent product *risk* of the actual zero-occupancy clauses and 0<=R<=|O|<=m. It is not presumed to be the expected error of arbitrary dependent matching rounding, nor is f treated as a Boolean assignment. Section 4 obtains a true word by a separate segment-phase construction whose expected risk on O is exactly R under the stated actual SOURCE-girth condition.

Fixing all occupancies avoids a hidden fourth factor such as a variable exit indicator. The exact nonlinear function of an arbitrary global circulation matching's exit state can instead be degree four; cubic cancellation below then does not apply without additional verified control.

## 2. Deterministic symmetric global tangent compression

On the current positive-edge support graph G of the actual bipartite incidence matching, disregard unsupported vertices on the clause shore. Its fixed-all-occupancy tangent T consists of real edge perturbations supported on G with zero sum at EVERY incident variable and clause vertex. Its dimension is
                        h = |E(G)|-|V(G)|+c(G).
Indeed the oriented incidence rank on each connected bipartite component is V-1, and changing the signs on one shore converts the usual oriented incidence into the unsigned zero-sum equations. Strict positivity gives a relative neighborhood, so h is the exact affine dimension of this support face. Isolated unit-edge components contribute zero. Compute h anew whenever the support shrinks.

For each nonforest edge use its fundamental alternating cycle direction z_i in {-1,0,1}^E, normalized to +1 on that chord and zero on all other chords. These form a basis Z of T. Each cycle changes a variable's bit-one marginal by 0,+1, or -1: its two incident direction signs cancel if their matched literal signs agree, otherwise their difference is ±1. This includes every actual positive support cycle; no hidden assignment or target enters.

Let Q be the real symmetric h-by-h matrix Z^T (Hessian_f R) Z at the current rational f. Equivalently use the p-coordinate Hessian and the induced phase directions. Since each product in R has at most three false-literal factors, every entry Q_ij is a sum of at most six signed terms per actual O row (each remaining factor lies in [0,1]), and hence |Q_ij|<=6m. Compute Q exactly over Q.

Choose any rational lambda>0 in advance. A useful guarantee is additive alpha by setting lambda=alpha/max(1,h_initial). The running-time statement is polynomial in the ordinary input bit length and in 1/lambda if that is at least one; in particular polynomial for fixed or inverse-polynomial lambda. No assertion of strong polynomiality for exponentially tiny lambda.

Stop if h=0 or Q is positive definite, as verified by rational symmetric elimination or principal-minor criteria. Otherwise there is a rational y != 0 with y^T Q y <= 0. One can explicitly find it by rational symmetric congruence elimination (including zero pivots and off-diagonal 2-by-2 blocks) and transforming back a nonpositive direction of the resulting block diagonal matrix. This takes polynomial rational bit complexity in the current Q. The vector is auxiliary; do NOT use its potentially large numerator as the actual flow step.

Normalize y so ||y||_infinity=1. Choose an integer
                        K >= max(1,ceil(24 m h_initial^2/lambda)).
Round each coordinate to the nearest multiple of 1/K in [-1,1], deterministically in ties, and denote y'. A coordinate of magnitude one stays exactly magnitude one. Each coordinate error is <=1/K and both vectors have max norm one. Consequently
 |y'^T Q y'-y^T Q y| <= sum_ij |Q_ij| (|y'_i-y_i| |y'_j| + |y_i| |y'_j-y_j|)
                      <= 12 m h^2/K <= lambda/2.
Thus y'^T Q y' <= lambda/2. The rounded direction d=Z y' is nonzero: some private fundamental chord has value ±1. Write d=A/K with integral A and |A_e|<=h K.

Take the symmetric positive step
                        t = min_{e:d_e != 0} f_e/|d_e|.
It is strictly positive, all f_e in the minimum being positive. It is <=1 because a private chord has |d_e|=1 and f_e<=1. Both f^+ = f+t d and f^- = f-t d are nonnegative and preserve EVERY actual variable and fixed row sum; their entries are automatically <=1 by variable mass one. Edges outside G stay identically zero. At least one endpoint sets some originally positive edge with nonzero d_e to zero. That endpoint's support face dimension is strictly smaller than h, because the omitted coordinate functional was nonconstant on T. Both endpoints' dimensions are <=h. This last strictness also follows by observing that a bridge of G cannot carry nonzero cycle-flow perturbation. Compute both endpoint dimensions exactly from their actual support graphs.

Along this real direction, R(f+s d) is a polynomial of degree <=3 in s. Therefore odd terms cancel EXACTLY:
               (R(f^+)+R(f^-))/2 = R(f) + t^2 (y'^T Q y')/2
                                   <= R(f) + lambda/4.
The average support dimension is <=h-1/2. In particular for the exact rational potential
                               Psi(f)=R(f)+lambda h(f)
the average endpoint potential is <=Psi(f)-lambda/4. Choose the endpoint with smaller actual Psi, breaking ties deterministically. This gives a strict progress step of at least lambda/4; the chosen endpoint need not itself be the boundary endpoint. There is no assumption that a selected single step always removes a positive edge. The progress accounting handles arbitrarily many interior choices.

Since Psi is nonnegative and initially <=m+lambda h_initial, there are at most 4(m+lambda h_initial)/lambda such updates. On termination, with f_final,
                    R(f_final)+lambda h_final <= R(f_initial)+lambda h_initial,
                    R(f_final) <= R(f_initial)+lambda h_initial.
This holds independently of any hidden true assignment and irrespective of whether the initial formula is SAT. With alpha as above, the risk increase is at most alpha. A random symmetric endpoint variant has expected support loss at least half a dimension and nonpositive average risk for an *exact* nonpositive direction, but the deterministic bounded-bit argument is the algorithm proved here.

Rational bit complexity is controlled explicitly. Keep a common denominator D for the current edge weights. It initially has polynomial bit length in the input rational weights (the product of their denominators already suffices). For a minimizing edge e in the step, with f_e=k_e/D, t=k_e K/(D |A_e|). Every new coordinate is
                        f_i ± k_e A_i/(D |A_e|).
So D |A_e| is a common new denominator, increasing its bit length by at most log_2(h_initial K)+O(1) per step. The large exact auxiliary y is separated from actual step arithmetic by the bounded grid. Since both K and the number of steps have the stated polynomial bounds, all actual edge/risk and exact congruence calculations have polynomial bit complexity. Rationally recompute Q, endpoint support and risk; no uncertain floating classification of zero or positivity is needed.

This is simultaneous curvature-guided transportation support compression. In particular, if a previous single-cycle risk-affine direction is present it has zero quadratic curvature and the new procedure can operate even if no individual fundamental cycle has zero curvature, provided there is some nonpositive quadratic direction in their joint span. However the terminal condition is a real obstruction for THIS symmetric compression, not an impossibility of further asymmetric or combinatorial improvements.

## 3. A mechanically verifiable rank obstruction at termination

Let J be the set of variables whose actual final p_v is strictly between zero and one, of size j. Every tangent phase direction vanishes outside J: if p_v=0 or 1, all positive support edges incident to that variable have one literal sign, and zero-sum perturbations do not change its bit marginal. Let V be the image in R^J of the fixed-occupancy tangent under phase readouts.

If h_final>0 and Q is positive definite, the phase map on T is injective (a nonzero kernel direction would have zero quadratic curvature), so dim V=h_final. Furthermore the actual p-coordinate Hessian H_J is positive definite on V. If h_final=0 the same rank bound below is automatic.

Build the actual live Hessian graph on J: put edge uv when H_uv !=0. This uses exact rational values. For a pair-linear source (in particular actual Berge girth >2), each distinct variable pair has at most one common clause, and its Hessian entry is exactly the sign product times the remaining variable's false marginal in that actual O clause, or zero. Even without pair-linearity one can compute the sum exactly; graph degree is still at most twice the maximum actual occurrence d_occ. The diagonal of H is exactly zero because each actual proper OR3 row has distinct variables and each false marginal is affine in its own one coordinate.

Consider any induced matching of k edges (u_i,v_i) in the live graph, with H_(u_i,v_i) nonzero. The k vectors
                      w_i = e_(u_i) - sign(H_(u_i,v_i)) e_(v_i)
have disjoint supports; their quadratic self-values are -2|H_(u_i,v_i)|<0. Cross quadratic values are zero, by induced matching. Thus their span is a k-dimensional negative definite subspace. Its intersection with the positive-definite V must be {0}, giving
                           h_final + k <= j.
The statement is valid also for h_final=0, trivially. An actual induced matching is mechanically acquired greedily, choosing one edge and eliminating every edge incident to the union of the closed neighborhoods of its endpoints. Each selection removes at most 2 Delta(Delta+1) edges, Delta the live graph max degree. If Delta>0, this yields k>=|E_live|/[2 Delta(Delta+1)], with the actual integer k being the useful certificate. If there are no live edges and h>0, Q=0 contradicts positive definiteness; indeed compression continues to h=0 in that case.

This explicit terminal rank exclusion involves physically present, nonzero Hessian interactions, not merely the full phase count or an assumed random sign. It does NOT force h_final=o(n) or small R in general. A high-rank positive-definite tangent on a restricted phase chart can remain. The proof is equally not a generic local-search lower bound, since other nonlinear moves may improve the word. We explicitly test actual parameters.

## 4. True near-word construction and physical weight accounting

Here we invoke and restate the earlier actual matching support phase-segmentation proof in its fixed-all-occupancy form. Assume the actual SOURCE incidence graph has Berge girth g_B (incidence girth 2g_B), and choose an integer L>=1 with L<g_B. The logarithmic girth of a native B2 lift does NOT imply this hypothesis on its original source formula.

In the final support graph, any variable or saturated row of degree one forces an isolated unit-edge component (if the variable's only edge is to a mixed row the latter necessarily has row occupancy one, contradiction). Thus outside unit edges all degree-one vertices are mixed rows, at most |P|. The positive degree surplus S=sum_(deg>=3)(deg-2) in nonunit components is 2(E-V)+number of leaves, hence S<=2h_final+|P| by the fixed-occupancy cycle rank formula. Number of branch vertices is at most S. Pay all actual mixed rows, all saturated branch rows, and all saturated rows having a positive support edge to a branch variable. This is one union of actual row IDs. Its size B_pay is no greater than
            |P| + (number branch rows) + sum_(branch variables) deg
                 <= |P| + 3S <= 6h_final+4|P|.
Use the actual union size rather than the bound where beneficial.

Remove the paid row vertices and branch variable vertices from the support geometry. Remaining uncharged saturated rows (except isolated unit edges) have degree two between nonbranch variables. Nonbranch variables keep their two ORIGINAL positive incidence options, even if one or both options enter a paid row. The graph is now paths/cycles of variables linked by surviving degree-two saturated row vertices. Consecutive variables' left incidence weights agree along each path or cycle, because their right/left choices are complementary and the shared saturated row sum is one. Choose each segment of at most L consecutive variables all-left or all-right with its original marginal probability (partition a long cycle with wrap boundary and a path with usual boundaries). Pay each actual boundary row once. There are at most 2n/L additional paid boundaries. Branch variables have independent Boolean bit phases with their true actual original marginal; isolated unit edges fix their literal sign. All uncharged saturated clauses have a real true selected literal from a shared consistent phase. All variable marginals equal the final p_v.

Each O clause uses at most one variable from each segment. Otherwise the segment supplies a simple support path of <=L-1 surviving saturated rows between two distinct variables in this O clause, and adjoining the O clause makes an actual Berge cycle of length <=L (<g_B). No path uses an O row, since it has no positive edge. Thus each actual O clause's distinct phase variables are independent and its exact false probability is its R term. Deterministic conditional expectation over these true segment phases and separate branch bits yields a physical source word with at most R(f_final) failed O clauses. The total actual source number B_source of failed clauses obeys
             B_source <= B_pay+2n/L+R(f_final)
                      <= 6h_final+4|P|+2n/L+R(f_initial)+lambda h_initial.
Every original clause is evaluated on the final Boolean word. The first inequality may use the precise observed boundary count and paid union. The rounding is polynomial over the same rational input, and there is no rounded value substituted for the measured original error.

Optional measured-pay variant: R+ B_pay+lambda h is also a valid descending potential for the symmetric updates. With fixed P and C, positive support only shrinks, hence branch degree criteria and all original paid owner sets only shrink. This implies the actual R(f_final)+B_pay(f_final) <= R(f_initial)+B_pay(f_initial)+lambda h_initial for that variant. It does not guarantee a strict gain over the original physical word.

For the independently verified transparent exact5 triple-copy deficit native compiler, this source error count has a direct physical packing transfer. Given any complete actual source word, satisfy complement/cycle equality and forced-zero gadgets. In each satisfied clause choose exactly one true-literal selector. In each failed clause set all three selectors zero: the selector row is an actual empty row, and every implication row remains exact because s+complement(literal)+t=1 can use t=literal when s=0. Thus before cubic completion there is one empty row per failed source clause, all remaining rows count one. The three identical copies and every deficit filler completion (using a=1-x,b=0 for the same x across copies) produce an actual Boolean word on the cubic native base with exactly 3 B_source empty physical rows, all others count one. If N_0 is the physical base number of materials/rows, then by original cubic incidences 3W=N_0-3 B_source; W<=N_0/3 and actual D=3 B_source. Any verified graph cover repeats these counts with cover multiplicity. A repair which is not such a cover needs separate original-row error accounting and legal verification; this theorem does not silently transfer through arbitrary edge switches.

## 5. Scope and significance

This is a genuine nonlinear support reduction, with exact deterministic polynomial-in-1/lambda acquisition and a terminal positive-curvature certificate. It permits cross-cycle cancellation without prescribing a particular cycle, phase assignment, comparator or small rank. The earlier single-cycle risk-affine procedure and the separate full-match circulation affine-learning solver remain independent complementary methods. For rendering an exact source optimum, the latter needs its own verified affine or other tractable structure; the new cubic product risk is a near-rounding mechanism, not an exact surrogate for all circulation exit functions.

No claim is made that the final h, fixed mixed-row mass, risk R or paid union is small on arbitrary YES. Actual high SOURCE girth is explicitly needed for the product-risk backfill, and neither that source assumption nor the full fixed-gap native B2 target is automatically solved. The structural terminal bound discounts measured actual negative Hessian directions and zero phase directions only. If the measured true near word does not meet the required fixed promise threshold, the output remains UNKNOWN. No empirical raw control or new parameter sweep is claimed in this proof; it is a self-contained analytical extension of already frozen actual support-phase segmentation and risk-affine cycle cancellation.
