# Mechanical shared-section deletion for direct local complements: rank-(r+1) exact conflict witnesses, weighted pay approximation, strict incompatible rank-one actual product scopes

Building on the verified stable GF(3) pair-product quotient W, actual readout space Q, and common virtual bank section theorem (B4/C3/C4/C7 shared missing virtual algebra). The previous compatible rank-one examples do not imply that a small span of product residues suffices for a shared section. This proves exact recognition and repair for a finite supplied candidate packet bank with local spaces independent modulo a common overlap, including weighted physical row support pay. It is an additional measured acquisition theorem, not a guarantee the residual rank, deletion budget or final physical solver width are small on general inputs. Strict actual control uses the **previously frozen analytic N840 K4 canonical quotient** only; no raw/high-girth new input.

## 1. Coordinatewise exact common section criterion

Let i:Q→W be verified injective, π:W→W/i(Q), and m:Q×Q→W the verified symmetric bilinear degree-two product with unit identity. Actual true targets admit normalized evaluations as in mother. Fix a finite bank of local spaces U_j containing unit, and a proposed residual subspace H≤W/i(Q) of dimension r. Suppose their common K (including unit) and complements form a direct decomposition
\[
 Q=K\oplus L_1\oplus\cdots\oplus L_s\oplus Z,\qquad U_j=K\oplus L_j.
\]
This is a measured condition checked by exact basis independence; for current theorem it need not exhaust Q because Z holds other directions. Choose one such adapted full basis. For every pair of basis elements u,v of U_j compute h=π m(u,v). If h∉H, a common section on H for this retained packet is impossible, so it must be paid/dropped when this H is used. (Dropping a packet here means not requiring its local algebraic section; physical payment described separately.) All products of arbitrary u,v in that scope follow by bilinear expansion.

Choose any linear lift s_0:H→W of π, by choosing lifts of a basis. Every possible section s of π on H is exactly expressible as s=s_0+iτ for a linear map τ:H→Q. When h∈H, put
\[
 a_{j,u,v}=i^{-1}(m(u,v)-s_0(h))\in Q
\]
via exact linear membership/coordinate solve. The simultaneous local section criterion is precisely
\[
 \tau(h)\equiv a_{j,u,v}\pmod{U_j}. \tag{1}
\]
In the adapted basis of Q, membership in U_j simply means every coordinate outside K and L_j vanishes. Thus for every such outside coordinate α, (1) gives the scalar linear equation
\[
 \tau_\alpha(h)=(a_{j,u,v})_\alpha, \tag{2}
\]
in the r unknown coefficients of the scalar map τ_α∈H*. There is one independent small scalar system per outside coordinate, with all equations contributed by the relevant packets. Unit/common K coordinates never constrain τ. Crucially there are **no coupled codomain-coordinate unknowns** in (2); direct complements is why this works. The systems are jointly feasible iff each individually feasible, and assembling their solutions (arbitrary unconstrained coordinates) gives the actual section. Verify (1) for every retained basis product. In general overlapping U_j without an adapted direct basis do not satisfy this independent-system argument, although unrestricted linear section recognition is still possible via the mother theorem.

When h=0, (2) is either tautology or the witnessed contradiction 0=nonzero. This covers products projecting to zero but not already internal, in addition to the forced-outside-H cases. All operations use the computed W and i, not inferred true-target equality of virtual characters. Fixing extra unused H directions has no effect on feasibility; for exact count rather than decision use the actual span of retained residues or handle redundant profile multiplicity as in mother.

## 2. Small exact inconsistency witnesses and weighted section repair

Every inconsistent linear system with r coefficient unknowns over GF(3) has an inconsistent subsystem of at most r+1 scalar equations. Indeed take an independent basis of its coefficient row span (≤r rows); these independent equations are consistent with every possible RHS. If all other rows' RHS matched their unique coefficient combinations of the basis, the whole system would be consistent. Otherwise one violating row together with that basis is an inconsistent subsystem. Remove unnecessary basis rows if desired. This finds a witness by exact Gaussian elimination, including zero rows. Thus when our shared section fails, some coordinate system (2) yields ≤r+1 equations, involving at most r+1 **packet IDs**; there may be fewer distinct packets. Every feasible retained family for this same H must delete at least one packet from this witness. A packet with residue outside H is singleton forced deletion.

### Exact budgeted branching

Given budget p on number of packet deletions, repeatedly solve the scalar systems of all current retained packets. If consistent, output an actual common section. Otherwise find a forced singleton or a rank-(r+1) conflict and branch deleting each distinct packet in that conflict; decrease the remaining p by one. Any feasible comparator deletion of size≤p hits this conflict and remains in at least one branch inductively. Therefore after at most (r+1)^p nodes up to polynomial factor in explicit size (for r=0 forced-singleton processing is a linear chain), this is complete for the fixed H and explicit bank. If also tracking additive nonnegative deletion weights, can return minimum among all successful branches within that count cap by evaluating their costs, or prune by a given weight bound. A purely weighted budget without a count bound does not imply small depth unless the minimum positive weight yields it; zero-weight packets can be paid first harmlessly for feasibility. This is an exact **section acquisition/deletion** result, no unconditional feasible physical completion claim.

### Weighted LP repair without count cap

Enumerate, in each coordinate system, every scalar equation subset of size at most r+1. For each inconsistent subset record the set of its distinct packet IDs as a hyperedge; include forced singleton deletions for any product residue outside H. The family of retained packets admits the section iff its deleted set hits every hyperedge: a surviving inconsistent witness prevents a section, and if no witness survives then any remaining inconsistent scalar system would produce a surviving size≤r+1 witness by the preceding argument. Thus this finite rank-(r+1) hypergraph hitting-set formulation is exact. Enumeration costs input-size^{O(r)} (explicit coordinate systems, packets, basis product lists). It need not be polynomial at arbitrary r. For fixed r polynomial, r=O(log N) quasipolynomial when explicit data sizes polynomial.

With nonnegative weights w_j solve rational covering LP
\[
 \min\sum_jw_jx_j,\quad 0\le x_j\le1,\quad
 \sum_{j\in C}x_j\ge1\quad\text{for every conflict }C.
\]
Return all j with x_j≥1/(r+1). Every hyperedge contains such a j by its cardinality bound, and paid sum≤(r+1) LP optimum≤(r+1) exact optimal additive deletion cost. Then recompute common section on the retained set and verify actual products. This is a measured weighted (r+1)-approximation for section feasibility. At r=1, precisely incompatible pairs/singletons of scalar constraints, so a weighted vertex-cover type problem (no generic optimal LP integrality assertion).

### Unknown residual subspace comparator

Given fixed explicit packet/actual-product bank, suppose there exists a retained comparator admitting a shared section of residual rank ≤r, without specifying its residual H. Its used span is generated by residuals of basis products of retained packets. Thus it equals the span of at most r vectors from the full actual product-residual list. Enumerate all such subsets (including empty), compute candidate H, force deletion of packets with residue outside, and perform exact budgeted branching or weighted conflict-hitting repair above. The comparator's H is among the candidates. Taking the best successful candidate gives the same completeness for count cap or (r+1) additive-weight guarantee against the minimum retained-comparator deletion cost of residual rank≤r. This costs input-size^{O(r)}, with the measured branching overhead if used. It is **not** a search over all subspaces of an arbitrary external space or all local scopes; packet bank must already be given or mechanically acquired by other verified methods. No general small residual rank or pay budget.

## 3. Physical payment scope and conditional near backend

Section deletion must be translated into physical owner rows rather than charged abstract packet weights alone. In the adapted Q basis, for each boundary complement L_j compute the set P_j of all original physical rows having some material whose actual readout uses a nonzero L_j coordinate. The physical row weight w_j=|P_j| is an explicit conservative packet payment; the union of paid rows for a deletion family has cardinality ≤sum w_j (no independence assumption; overlapping rows counted once physically). If all retained actual rows then satisfy the verified binary-packet/residual local support assumptions of the width-free mother, use the shared section, enumerate shared profiles and local binary states, perform residual existential projection and actual 2SAT on the retained rows. Removed packet complement directions can be filled arbitrarily; after reconstruction clamp nonbinary readouts, which cannot occur in any retained row already checked. Pay any other unprocessed/unsupported actual rows as well. Reverify all retained row counts. If final actual binary word has at most P paid rows that could fail exactness, the mother simple degree-three arbitrary trim gives legal D≤2P (if excessive weight, initial even rows plus 3 per deletion totals ≤2 times number of count2/count3 rows). Thus actual small paid mass is sufficient for near decision. If deletion changes the remaining decomposition/backend conditions, test them again. Do not claim a section alone is a complete actual solver, or that the additive paid comparator cost equals union pay; this theorem optimizes the explicit additive scope weights. Hidden small union cost can be compared only with a separately verified bound on multiplicity of incident paid scopes per actual row.

The unweighted/weighted section repair never assumes all local eigenstates extend globally. Necessity for true targets follows from verified product evaluation. A feasible retained section and projected actual row CSP must still produce an actual physical word; verify original rows and legal weight. Any actual near certificate is valid regardless of target count. Failure of section recognition for a family only obstructs this particular common-section method, not existence of true targets or other decompositions.

## 4. Strict incompatible rank-one common residue in the previous actual N840 K4 canonical quotient

Use exactly the old predeclared analytic N840 path of four boundary pair sites, three K4 matching parity gadgets, 40 logical rows and native 21-fold cloud canonical p=0/force pins (mother N840/N1596). No new raw or modified input; complete actual field charts and product quotient recomputed by standalone replay exactly as mother. Q dim15, 39 actual normalized character labels, 587 pair-sum frequencies, degree-one physical normalized relation rank24, translated relation rank523, quotient W dim64. Injection verified, all original physical row identities over separately solved GF2/GF3 charts, proper degree and connectedness checked. Source target span and analytic chart scope in mother. Here we use the same chart only to find different local two-label packets; do not require the old chosen boundary decomposition.

For every unordered pair of actual normalized character labels, take U=span{1,χ_a,χ_b}. Retain if rank three and the product m(χ_a,χ_b) has nonzero residue modulo i(Q). Normalize that residue by its first nonzero field coefficient in the fixed exact quotient basis (scale the product lift by the same scalar; in GF3 inverse equals scalar). All such U have internal unit/squares and exactly one local virtual product direction. Group by equal normalized projective residue, and exhaustively compare pairs of these scopes in the same class whose span rank5 (direct modulo unit). Their normalized lifts X,Y have common residue h. A section on span h must satisfy s(h)∈X+i(U_1) and s(h)∈Y+i(U_2). This is feasible iff the computed lift difference X−Y is in i(U_1+U_2), exactly the scalar criterion above.

Measured scan:
- 571 rank-three actual two-label virtual scopes across 414 nonzero projective residual classes;
- 790 within-class scope pairs tested, 436 are direct modulo unit;
- of these, 318 common rank-one section compatible, **118 incompatible**. This is not a sample of only positive groups.

The deterministic **first incompatible** pair in this scan uses zero-based normalized actual label IDs [1,6] and [12,13], product frequency masks 9984 and 2548 respectively (actual computed GF2 chart indexing). They are distinct virtual frequencies but have the same normalized projective residue. Both local excess exactly one. The rank of U_1+U_2 is five modulo the full actual coordinate space; adding the actual normalized lift difference raises rank to six. Construct an actual full Q basis by unit, two complement axes from U_1, two from U_2, then extend greedily by actual label basis vectors (verified). The computed lift difference X−Y in this basis has coefficient vector
\[
 (1,0,2,2,1,2,0,0,0,0,0,0,0,0,0).
\]
Choose s_0(h)=X. In coordinate index5 (zero-based, beyond both scopes), U_1 forces τ_5(h)=0; U_2 forces τ_5(h)=−2=1. This is a strict length-two rank1 inconsistency witness. Individually both shared sections pass every local basis-pair product check, choosing their own normalized lift. Thus small **common residual span rank one** does not imply a simultaneous section even when the candidate local spaces are direct modulo unit, each locally collapsible, and underlying actual chart truly has exact targets. The obstruction is exactly to this proposed section family; one can use different local states/common lifts/banks instead.

For this first pair family also compute actual physical scope row payments in the full basis (all rows touching any actual label with nonzero complement coefficient of that scope), weights w_1=306, w_2=378 actual owner rows, their union435. These are not just counts of two packet labels. The exact four retained-subset checks give:
- retain neither: section feasible (no requirements), paid additive684, physical union435;
- retain only U_1: feasible, paid weight378 actual rows;
- retain only U_2: feasible, paid weight306 actual rows;
- retain both: infeasible, zero payment impossible for this section criterion.
The single conflict hyperedge {1,2} has exact weighted optimum306, and singleton retained section is explicitly verified, matching the general witness/hitting formulation. This strict control checks weighted **section** repair only: these two candidate scopes alone do not span or supply the entire actual Q/residual binary physical backend, so no paid near word or generic rank bound is claimed from this scan. The old mother carrier itself did yield true words with a different compatible shared bank; retain both facts honestly.

The standalone companion reconstructs the existing fixed analytic chart, sparse actual product quotient, exhaustive rank-one conflict scan, basis coordinates and actual row-support weights, individual verified section product identities and exact four-subset table. No tuning, no new raw or arbitrary high-girth assessment.
