# Global actual row-order acquisition by endpoint cohomology, exact relaxed polar rank, and near-transitive tournament repair
Frozen 2026-12-27. Extends actual Fourier/Pfaffian/Walsh exact source solver and fixed-global-order joint local/free completion. This is a target-free global-order algebraic method, with explicit fixed-completion translation scope. It does NOT assume every algebraic correction is an actual row order, nor provide a lower bound across unrelated free completions/root orders.

## 1. Actual endpoint map and precise order-change law
Work with the physical row-pair multigraph G of the preceding proof: vertices are actual source row IDs, each edge e pairs two distinct physical row occurrences within one actual source root v and carries its root label. Multiedges legitimate distinct IDs. Fix each root's chosen local port order for now. Fix an initial global actual row order and one complete, verified alternating crossing matrix B0 with correct entries for disjoint pair endpoints, freely chosen shared-row entries. Its polar entries q_ef for disjoint e,f are global interlacing XOR common-root local interlacing (the latter zero for different root labels).

Let E be ordinary GF2 vertex-by-edge incidence of G, so column b_e has 1 at the two actual row endpoints, zero elsewhere. For a new global row order pi, define its symmetric zero-diagonal inversion matrix X_pi on physical row IDs: entry1 iff their relative order differs from the baseline, regardless of which of the two was earlier. For disjoint pair edges e,f, their global crossing bit is exactly parity of the number of ordered comparisons in which an endpoint of e precedes an endpoint of f. This is 0 for disjoint noninterlacing or nested intervals (0,2,4 such comparisons), 1 for interlacing (1 or3). Each relative endpoint inversion toggles that parity; therefore the change of crossing bit is
    
    b_e^T X_pi b_f  (mod 2).

The local root crossing part is unchanged (orders fixed locally). Thus the FULL alternating matrix

    B_pi = B0 + E^T X_pi E

is a valid crossing completion for the new global order, including diagonal0 since X_pi alternating. For endpoint-sharing pairs the prescribed constraints do not exist (never cochosen), so the new values are valid free entries; they need not equal the previous arbitrary ones. This is a concrete translation of the entire completed polar matrix. Every global row order admits this particular completion, but may admit other completions not of this family. The actual coefficients of the Fourier matching correction are exact under this change: the new global Pfaffian crossing changes precisely by these disjoint entries so desired local signs remain the original physical pairing polynomial.

Put K=ker E, the actual cycle space of the row-pair multigraph (parallel 2-cycles allowed in GF2). For every k in K and any edge-coordinate vector x, k^T(E^T X E)x=0 for any row alternating X. Thus B_pi(k,x)=B0(k,x). This is the endpoint cohomological invariant: global order changes factor through the endpoint parity quotient and act trivially on the cycle space against the entire edge space. It is invariant only for this fixed-completion translation family. Different free collision entries or different local root orders can alter it; no general universal rank lower from choosing one bad completion.

If the actual source has multiple connected row-pair graph components, its true source partition factors across them (any real root occurring in two rows creates the pair edge joining them; degree-one roots belong to only one row). Isolated row vertices harmless; one can process each component separately (exact SAT factors) and place components contiguously. The following optimization is valid globally in a direct sum, and we state the ordering realization for one connected component. No assumption global optimal order must place components contiguously, but separate solution is always valid for actual source.

## 2. Exact relaxed minimum over arbitrary endpoint alternating forms
Let V_e=GF2^(physical pair-edge count). Pick basis decomposition V_e=K direct_sum W, where E maps W isomorphically onto image E, the actual even-row parity subspace (per component). Adding E^T Y E for ANY alternating form Y on image E changes only the W-by-W block and can change it arbitrarily; choose coordinates in W and transport form through E. It can be extended to all row coordinates if desired. This is an algebraic relaxation of actual permutation inversions.

Write B0 in this basis as
    [ A  C ]
    [ C^T D ],
where A is on K and a=rank A (even). Split K into nondegenerate symplectic part K1 (dim a) and radical K0 using GF2 Gaussian elimination. Then
    [ A1  0   C1 ]
    [ 0   0   C0 ]
    [ C1^T C0^T D ].
A1 nonsingular alternating. Eliminate the K1 block by congruence/symmetric Schur complement. Rank is
    a + rank [ 0  C0 ; C0^T D' ],
where D'=D+C1^T A1^(-1) C1 plus whatever endpoint form was added. D' can be any alternating matrix on W, because inverse alternating and adjustment unrestricted. A or K0 dimension zero handled naturally.

Let s=rank C0. Choose bases of K0,W to put C0 in form [I_s 0;0 0], so W=W1 direct_sum W0, W0=ker C0. Ignore the uncoupled zero part of K0. Residual matrix now
    [ 0   I_s    0 ]
    [ I_s D11   D10]
    [ 0   D10^T D00].
First two groups form nonsingular 2s block with inverse [D11 I;I 0] in GF2. Schur correction on D00 is ZERO: cross column is [0;D10], and lower-right block of inverse zero. Thus exact total rank for every endpoint form is

    rank = a + 2s + rank(D00),
    D00 = D' restricted to W0.

In particular the exact relaxed minimum over ALL alternating endpoint forms is a+2s, achieved by choosing D'=0, or indeed any D' with D00=0. This construction is polynomial GF2 linear algebra on actual incidence and correction matrix. ALL minimizing endpoint forms are described by the affine linear equations D'|_(W0×W0)=0. These equations are exactly necessary and sufficient for attaining relaxed min; there is no heuristic convexity claim. The formula also proves lower a+2s for all globally reordered completions IN THE FIXED TRANSLATION FAMILY. No assumption low a or s. The term s is the residual interaction of cycle radical with endpoint coordinates, capturing why an ordinary homologically simple cycle form alone is insufficient for the mixed empty-or-one row/monomer reservoir.

Choose canonical minimizing form Y* by cancelling the entire adjusted D' (not just D00), and transport it back to image E. This is a true alternating bilinear form, not automatically an actual inversion matrix.

## 3. Exact actual row-order realizability test of an endpoint form
For a connected row-pair graph on m0 vertices, image E is exactly the even-parity row subspace. Proof ordinary connected graph incidence rank m0-1 in GF2; columns even, and tree paths give all e_i+e_j. Fix an actual base vertex o; put it first in both baseline and desired global order. Without loss for actual crossing bits, cyclically rotate a row order to begin at o, since interlacing of two disjoint endpoint pairs depends on circular alternation and is unchanged by cutting at a different point. This rotation leaves disjoint Q coefficients unchanged, and we may choose an appropriate free completion for that baseline.

Use basis f_i=e_o+e_i for i other rows of the even subspace. For any actual candidate order with o first, inversion matrix has X_oi=0, so

    Y_pi(f_i,f_j) = f_i^T X_pi f_j = X_pi,ij.

Consequently given desired alternating endpoint form Y, define a tournament on the OTHER actual row vertices as follows: for every pair i,j in baseline order i<j, preserve direction i before j if Y(f_i,f_j)=0, reverse if 1. This tournament has a total order realizing all prescribed pair relations iff it is transitive (acyclic). Ordinary directed topological sorting tests and constructs the order, with basepoint first. If transitive, its exact inversion form restricted to even row subspace is Y, hence E^T X_pi E exactly the desired algebraic correction (because every column of E in that subspace). This is a precise necessary/sufficient order test for a specified endpoint form on this connected component (up to basepoint circular rotation), not just checking a few local crossings. If canonical Y* from §2 passes, it yields an actual global order and actual completion reaching the full relaxed algebraic optimum a+2s. It is then optimal over this fixed translation family and all its row orders.

If the tournament has a cycle, canonical form isn't an actual order in this family. Other affine minimizers may pass; check additional actual chosen minimizers if available. Failure of one canonical form does NOT certify no equally ranked actual order. Finding a transitive tournament within the affine set of all minimizers is a separate parity-constrained ordering problem. The following robust method handles near-transitivity without silently realizing a nonexistent ordering.

## 4. Target-free FPT repair of the endpoint tournament gives measured rank upper
Suppose prescribed endpoint form Y* (optimal or any known low-rank algebraic correction) has tournament T on nonbase actual rows, not necessarily transitive. Let b be a measured upper bound on the vertex deletion number to a transitive tournament. Any nontransitive finite tournament contains a directed triangle: take a shortest directed cycle, any chord either shortens or gives a directed 3-cycle. Thus one can mechanically find a triangle in polynomial work; branch deleting each of its three actual row IDs and recurse with budget b. Completeness: any vertex set making tournament transitive must delete at least one vertex of each actual directed triangle. Work O(3^b poly(m0)); if full search fails, only this tournament's deletion budget disproved, not original source SAT or all possible endpoint forms. A successful branch gives deleted set S, |S|<=b, remaining transitive tournament exact order.

Construct an ACTUAL full global order pi by keeping basepoint first, using the transitive order of remaining rows, and inserting deleted actual row IDs anywhere (e.g. at end, preserve old order within S). No physical source rows are removed in final solver; deletion was solely finding an ordering skeleton. Its inversion matrix restricted to pairs of NONDELETED row IDs agrees exactly with Y* in f_i basis. Hence the alternating discrepancy matrix Delta_Y on even-row basis coordinates has all-zero principal block on nondeleted indices. It may have arbitrary entries involving S, but its rank <=2|S| (same elementary column/support decomposition). Thus actual correction differs from relaxed one by E^T Delta_Y E of rank <=2b. If Y* was canonical optimum of §2,

    rank actual B_pi <= (a+2s)+2b.

If any particular Y not optimal, use its actually computed rank plus2b. This is a verified true global row order and actual valid completion, with polynomial rank recomputation; no assumption triangle deletion small. A measured feedback ARC set of size b also suffices: use order of acyclic remainder, inversion discrepancy at most b unordered pairs, each alternating rank<=2, same bound; but finding vertex deletion by bounded branching is simpler and exact.

Combining:
* Compute fixed baseline actual valid B0 by previous local rotation/free-entry rank acquisition or any verified completion.
* Exact GF2 endpoint relaxation gives lower a+2s for this translation family and candidate Y*.
* Exact transitivity or bounded-triangle deletion yields real global order plus rank upper a+2s+2b.
* Reapply joint local-root order and free collision completion acquisition on this new global order if desired; retain already achieved verified actual completion if rerun gives worse. One may iterate strict actual integer rank improvements finitely (at most p steps), with no monotonic guarantee toward a global minimum. No source target needed at any step.
* If actual acquired rank and needed tournament deletion budget are O(log² n), runtime of order acquisition and exact Fourier/Pfaffian source SAT with inherited backfill is n^{O(log n)}; log bounds imply polynomial. Measured conditions only.

This is a genuine algebraic global-order acquisition condition, not merely supplied low-genus embedding. It can strictly lower rank if endpoint variation explains most of baseline matrix and prescribed optimum order is transitive or near-transitive; no empirical universal improvement is claimed. The local/free completion choices could lower cycle restriction further independently; global optimum across these choices is not solved.

## 5. Why arbitrary endpoint corrections cannot be treated as one free background Pfaffian
For completeness, the same obstacle can be seen in fermionic Gaussian signs. On a finite ordered row set, suppose one wants an all-even-endpoint coefficient f(S)=(-1)^{sum_{i<j in S} Y_ij} (additional linear signs are harmless vertex gauges). A skew matrix realizing every principal Pfaffian equal to this f must have upper A_ij=f({i,j})=(-1)^Y_ij. For any four indices let x=A12 A34, y=A13 A24, z=A14 A23; the Pfaffian identity requires x-y+z=xyz (because f(all4) product of the six signs). This fails exactly when x=z=-y, giving magnitude3 rather than one. Gauge switch so that one base row's upper signs to every other vertex are +1 (multiplying row and column by +/-1, and put base first). For each four-set containing the base, failure x=z=-y is exactly a directed 3-cycle in tournament on the other three rows. Thus if all principal even Pfaffian coefficients matched, the gauge-switched rest tournament must be transitive; conversely ordering a transitive tournament and applying the vertex gauges realizes the coefficients: a permutation contributes its inversion sign on each even subset, and a vertex gauge contributes the product of its signs (each vertex appears once in Pfaffian and |S|-1 odd in pair-sign product). For the endpoint form on even subspace, the base gauge is exactly basis f_i=e_o+e_i used in §3. Therefore arbitrary relaxed alternating form is NOT automatically one Gaussian background Pfaffian with the desired endpoint-only signs. This justifies the real ordering/near-order correction step rather than claiming the relaxed lower alone is an algorithm.

The endpoint cohomology invariant, exact relaxed minimum and affine minimizing family, true transitive-order test, and near-transitive FPT repair are new tools on the actual source correction problem. They do not imply favorable low cycle-radical interaction or small tournament deletion on arbitrary balanced exact5. No complexity inclusion or lower bound beyond this measured family.
