# Actual rank-two chart paid coordinate deletion: obstruction packing and optimal fixed-bank weighted matroid parity
2026-12-27 | B4 | Pure mathematics | Fixed-gap near-primal adaptation of actual normal-plane recognition

The preceding actual rank-two simultaneous-coordinate criterion produces explicit physical subfamily obstructions. This note converts them into two paid deletion algorithms: a polynomial whole-obstruction approximation relative to a hidden small coordinate deletion bank, and a stronger deterministic exact minimum paid deletion for the subclass with a fixed independent forced-line bank. Both return true original near words via exact 2SAT on retained rows when the target-safe affine chart has an exact original word. Neither treats failed coordinate recognition as a SAT obstruction. An explicit connected proper OR3 raw XOR carrier verifies a strict paid-parameter difference. No generic small deletion budget is assumed.

## 1. Actual physical rows and target-safe chart

Let \(x=x_0+L t\) be a verified actual affine truth chart, containing every true exact original target if a source-wide exact claim is made. Each original physical row has its actual signed affine literal readouts and its actual normal span W_r in the free dual D. Assume all relevant live row spans have dimension at most two.

Evaluate, for each original row, its exact local table on a basis of its own normal span. A row identically true on the ENTIRE chart is recorded as physically satisfied and need not constrain the coordinate-basis property of the remaining live rows. It is never paid and is still checked in final physical backfill. This matters, e.g., for raw parity quartets already encoded as proven true affine necessities. A constant false row, if present, is a known unavoidable paid defect within that chart; under an initial exact-target hypothesis none exists. In a weighted version use nonnegative actual physical row weights; unit weights give the original defect count. Identical local planes may have distinct original rows and weights; their coordinate constraint can deduplicate plane identities but the paying/backfill always uses all their actual physical owner IDs.

A retained family is called coordinate if some common basis of D makes every retained actual local normal span coordinate. The previous forced-line criterion recognizes it and acquires such a basis, or returns an explicit actual intrinsically noncoordinate witness subfamily with its true original row IDs (including forcing provenance). If some live rows share a plane, choose actual row representatives for the witness provenance; deleting one representative does not magically delete its other owners.

On an acquired coordinate retained family, true offset-aware local truth tables give ordinary exact 2SAT and Gaussian backfill as previously proved. Whenever the starting true chart contains an exact original solution, the retained rows are necessarily jointly satisfiable in it, so this exact 2SAT branch has a physical solution. Every original row not retained is checked in the resulting actual word; the sum of its paid weights is an upper bound on possible original defect, not a lower bound. The final word may incidentally satisfy many or all paid rows.

## 2. Whole-obstruction paid deletion approximation with actual physical charges

Suppose a hidden set P of actual original live row IDs could be deleted to make the rank-two normal family coordinate, with total nonnegative physical weight \(w(P)\le K\). No witness of P, common basis, target or assignment is supplied. This is a conditional structural comparator. The algorithm:
1. Test the current retained actual family for coordinate property. If yes, use that acquired real basis and exact true-row 2SAT terminal above.
2. If not, obtain an actual intrinsically noncoordinate witness subfamily C from the previous criterion, with every actual row ID of its forcing/deficiency provenance. Delete ALL of these actual still-retained rows, paying their physical weights once. Continue on the new family.
3. Keep a measured total paid budget cap. If the next deletion exceeds permissible allowance, or a required witness-size cap fails, return UNKNOWN unless another verified backend succeeds. If the final physical output has true defect below the desired threshold, accept regardless of unused allowance.

The essential charging is hereditary: a subfamily of a coordinate family is coordinate in the same basis. Thus EVERY intrinsic current witness C must intersect the fixed hidden deletion set P. Otherwise it would be contained in the initial family minus P, which is coordinate, contradiction. The witnesses deleted in successive iterations consist of disjoint original physical row IDs, so their intersections with P are disjoint. In the unit case at most |P|<=K noncoordinate iterations occur.

If all actual measured witness physical sizes \(|C|\le q\) along this adaptive process, total paid rows are at most \(q |P|\le qK\). This does NOT replace actual witness row count by its possibly much smaller normal span rank. It is the true physical paid cost criterion.

For weighted rows, discard all zero-weight live rows at outset if desired (no weighted cost) and charge only positive-weight witnesses on the retained positive-weight family. If at each deleted witness C one verifies
\[
 w(C)\le\beta\min_{r\in C} w_r
\]
for a common bound beta, choose any r in C∩P for the analytical charge: \(w(C)\le\beta w_r\). Because the chosen physical rows in P are distinct across iterations, total paid weight <=beta w(P)<=beta K. This requires no knowledge of WHICH actual witness row belongs to P. With integer unit weights beta is exactly the measured upper bound on witness cardinality. More generally retain the actual observed ratios or the direct paid sum if no uniform ratio assumed. If a witness contains weight-zero rows and we chose not to discard them initially, the ratio statement need not apply; the direct paid bound remains honest. No generic small beta on arbitrary weighted families is claimed.

The process is deterministic polynomial (at most the original number of live rows deletions, each coordinate recognition and provenance extraction polynomial). On an exact original YES within the trusted chart and a hidden low deletion budget with measured witness-size/weight conditions, it yields a genuine original physical word of defect at most the total paid amount. For a fixed-gap promise with that paid amount below the NO threshold, this is a useful conditional deterministic near constructor. On failure to satisfy the cap or structural conditions, UNKNOWN, not a source NO. The method is stronger for fixed gap than enumerating which actual row of each witness to delete. No generic small K or witness size is proved.

## 3. A stronger exact deletion optimizer when ONE independent forced-line bank is fixed

In the earlier rank-two coordinate criterion, deduplicate distinct live planes but keep all their actual row-owner lists and weights. Take F to be the distinct original normal-line vectors from all live rank-one subspaces and all nonzero true intersections of different LIVE rank-two planes. These are the forced lines of the complete original live family. If F is dependent, this stronger backend is unavailable with this F; Section 2 may still remove some witness rows and release forcing lines. More generally a supplied extra independent line bank containing these forced lines can be used; we must respect it in the selected coordinate basis.

Assume the actual F is independent and set \(F_0=\operatorname{span}F\). Our optimization seeks a maximum-weight coordinate subfamily whose global coordinate basis CONTAINS every line in this fixed F. It is deliberately conditional on retaining this bank even if some rows which forced those lines end up paid. An unrestricted optimal deletion could release such lines and do better; that objective is not asserted solved here.

All rank-one rows are automatically coordinate with F and can be retained free under this structural criterion. Group all live rows whose two-dimensional normal span is the same actual plane P. Adding/removing other rows of that same plane changes no coordinate constraint, so with nonnegative weights it is optimal to either keep all or pay all of that group's physical row owners under this criterion. Let \(w_P\) be their summed actual physical weight.

For a plane P compute \(f_P=|\{f\in F:f\in P\}|\). Since F is independent, f_P<=2. If
\[
 \dim(P\cap F_0)> f_P ,
\]
the plane cannot be coordinate in any basis containing F: coordinate subspaces have coordinate intersection, and the intersection with span F would then have dimension exactly the number of F basis lines contained in P. Such a plane group must be paid under the fixed-bank objective. (The inequality in the opposite direction is impossible because the f_P actual forced lines are independent and in the intersection.)

For every other (eligible) plane define its quotient image \(Q_P\) in \(D/F_0\), of dimension exactly \(d_P=2-f_P\).
* d_P=0: P is spanned by its two forced lines, so always retain it.
* d_P=1: retain one column giving a basis of its true quotient image, with an actual lift in P stored.
* d_P=2: retain any two-column actual basis of its true quotient image, with their actual lifts in P stored.

**Criterion for selected eligible planes.** They can ALL be coordinate together with the fixed bank F iff their positive-dimensional quotient spans \(Q_P\) form a direct sum. In a common coordinate basis containing F each selected plane has f_P forced lines and d_P other basis lines. Additional basis lines cannot be shared across distinct original planes: any common line of distinct original planes is in the full forced bank F by construction, even if other planes have been paid. Therefore these extra lines of all selected planes are distinct coordinate basis elements outside F, and their quotient images independent. This is exactly direct sum of the quotient plane spans. Conversely if the quotient spans are direct-sum independent, choose their stored actual basis lifts modulo F; their union with F is linearly independent in D. In each selected plane, its forced lines and these lifts span it. Extend this bank to a global basis of D: it contains F and every selected plane is coordinate. Thus the choice of which particular basis to store for each quotient plane is immaterial; this is independence of entire actual quotient subspaces, not line-option selection with hidden dependencies.

## 4. Deterministic weighted linear matroid parity solves this fixed-bank objective exactly

In the quotient space \(D/F_0\), for each eligible d_P=2 plane form one pair of its actual stored two basis vectors, and assign that pair value w_P. For each eligible d_P=1 plane use its single stored nonzero quotient vector, paired with a new PRIVATE dummy coordinate vector in an appended independent coordinate space, unique to this plane. Give that pair the value w_P. All original quotient vectors have zero component in these private dimensions. The labeled pairs are disjoint ground elements even when some actual quotient vectors coincide. A union of selected pairs is linearly independent in this augmented actual binary representation exactly when the original quotient spans of the selected planes form a direct sum: the selected dummy vectors are automatically independent of each other and of the actual quotient space, and cannot mask a dependence there.

Thus maximizing total kept physical row weight of these positive-demand plane groups is precisely weighted linear matroid matching/parity (maximum nonnegative weight independent union of given pairs). A deterministic polynomial-time algorithm is available in the primary paper S. Iwata and Y. Kobayashi, *A Weighted Linear Matroid Parity Algorithm*, arXiv:1905.13371 (2019), https://arxiv.org/abs/1905.13371 ; journal SIAM J. Comput., DOI 10.1137/17M1141709. Section 2 treats an arbitrary field representation, and its finite-field algorithm is polynomial; it explicitly relates maximum-weight independent parity sets to its minimum-weight parity-base problem. We only invoke that standard theorem on our ACTUAL explicit GF2 vector representation with physical integer weights, not on an independence-oracle-only matroid or an unverified source-specific model.

For completeness the independent-set to parity-base padding can also be explicit. Let the represented ambient after the private singleton dummies have dimension d0, choose an actual coordinate basis e_1,...,e_{d0}, and append new independent dummy dimensions f_1,...,f_{d0}. Include zero-cost padding pairs \((e_j,f_j)\) for each j and \((f_i,f_j)\) for all distinct i<j, with fresh labeled copies of vectors for each pair. Any original independent parity set of 2s columns extends to an original ambient basis by some d0−2s of the e_j, choose their corresponding padding pairs, and fill the remaining 2s dummy f dimensions by arbitrary disjoint spare f_i/f_j pairs. This is a full 2d0-column parity basis. Conversely any parity basis contains an independent set of original pairs; duplicated labeled f or e columns cannot both enter in a dependent way. Give original pair groups costs −w_P and fillers zero; a minimum parity basis recovers the maximum kept original weight. Row rank full is explicit through these padding columns, and the original pair representation plus O(d0²) padding remains polynomial. This avoids making an unproved assumption about “perfect” versus “unrestricted” weighted parity. Actual source rows are never the dummy objects.

Include all automatically coordinate rank-one rows and demand-zero planes; pay exactly the ineligible and unselected plane groups (plus any earlier unavoidable constant false rows). The selected planes are exactly an optimal total retained physical weight coordinate subfamily among bases retaining the fixed bank F, by the preceding criterion. Reconstruct its actual coordinate basis via original quotient lifts and F and run exact 2SAT on all retained true rows. If the original exact target exists in this chart (the main YES promise), these rows are satisfiable; the output physical OR defect is at most the measured optimal fixed-bank paid weight, and all actual rows are directly checked.

If the full family has pairwise disjoint distinct planes and no rank-one constraints, F is empty, so this is the actual EXACT unconstrained coordinate plane-deletion optimum. With shared planes/forced lines it is the exact CONDITIONAL fixed-bank optimum as stated, not an unrestricted deletion optimum. If F is independent but very large, or the paid optimum exceeds the desired gap, no generic success. The backend is distinct from the independent line-option matroid intersection for retaining all planes and from the whole-obstruction approximation.

## 5. Strict connected actual XOR carrier for the paid certificate

Take B>=1 groups of four actual truth bits \(t_{i,1},t_{i,2},t_{i,3},t_{i,4}\). In each group introduce five private original physical readouts
\[
 u_i=t_{i,1}+t_{i,3},\quad
 v_i=t_{i,2}+t_{i,4},\quad
 p_{i,1}=t_{i,1}+t_{i,2},\quad
 p_{i,2}=t_{i,3}+t_{i,4},\quad
 p_{i,3}=u_i+v_i ,
\]
where the equations are GF2. For EACH of these five equations use the same genuine four proper signed OR3 rows forbidding the four odd parity bit patterns on its actual distinct triple. For each adjacent pair of groups additionally introduce a fresh physical bridge readout \(q_i=t_{i,1}+t_{i+1,1}\) by its same four-row XOR encoding. Add exactly three positive proper OR3 soft rows per group, on the actual triples
\[
 (t_{i,1},t_{i,2},p_{i,1}),\
 (t_{i,3},t_{i,4},p_{i,2}),\
 (u_i,v_i,p_{i,3}).
\]
Each forbids the allzero even pattern, distinct from the corresponding hard quartet's four forbidden odd patterns.

The raw actual parity parser of the earlier XOR note (group by original support triple and check all true forbidden signed patterns for a parity quartet) acquires every displayed true parity equation without hidden roles or truth target. Their actual readout pivots are independent and determine all physical private readouts from the 4B original truth variables, in a triangular order for p3. The actual chart is target-complete. All hard quartet physical rows are then recognized as identically satisfied by exact local tables and can be ignored in the live coordinate-family test at zero paid cost. The soft triples have precisely the actual normal planes, in theoretical natural group coordinates e1,e2,e3,e4,
\[
 P_1=\operatorname{span}(e_1,e_2),\quad
 P_2=\operatorname{span}(e_3,e_4),\quad
 P_3=\operatorname{span}(e_1+e_3,e_2+e_4).
\]
Within each group these three distinct planes are pairwise disjoint except zero and any two have direct sum of dimension four. All three cannot have a direct sum in the four-dimensional group space. Different groups' live normal planes lie in independent coordinate group spaces; bridge hard quartets are true rows, not live planes forcing additional line choices. Thus the actual live forced bank is empty. A simultaneous coordinate family retains at most two live planes per group; retaining any two per group is possible since each group's pair is direct sum, and their unions across groups remain independent. The exact optimum of this structural paid deletion problem is therefore B original physical soft rows. The weighted-linear-matroid-parity backend above acquires it deterministically from the actual planes. A whole-obstruction deletion rule could instead pay all three soft rows of a group at once, illustrating the difference in certified paid cost.

The source is ACTUALLY satisfiable: e.g. in every group choose \((t_1,t_2,t_3,t_4)=(1,0,0,1)\) and the required readouts. Both original pairs and their xor pair are nonzero, so all three soft rows and every exact parity row including bridges are true. This is not a hidden solver target, only a direct proof that the exact-target hypothesis is met. Therefore the paid exact 2SAT backfill has a genuine word with defect at most B, and may incidentally find exact zero. B is not a lower bound on actual defect. The family is intentionally easy and no claim of hardness, mandatory paid loss for all algorithms or gap-preserving reduction.

Actual physical counts: per group nine variables (4 truth and 5 readout), twenty hard rows (5 quartets) and three soft rows. B−1 bridges add one physical variable and four hard rows each. Thus
\[
 n_{\rm phys}=10B-1,\qquad m_{\rm phys}=27B-4.
\]
Every raw actual row proper and distinct by original triple and forbidden sign pattern. The graph of row incidences is connected through readout definitions within groups and the actual bridge quartets between adjacent groups. Each t_{i,1} can occur in two internal hard quartets plus one soft row and at most two bridge quartets, giving degree <=17; other truth/readout degrees no larger, bridge readouts degree four. This is an explicit actual proper bounded-occurrence source, not balanced exact5 or high source/native girth. No independent raw rerun claimed here; all physical statements follow from exact local parity clause formulas and final real row verification.

## Scope

The whole-obstruction deletion acquisition gives a measured polynomial paid-near bound when a hidden small row deletion bank exists and actual obstruction support sizes/weight ratios are controlled. The fixed independent forced-bank weighted matroid parity acquisition is exactly optimal within its stated conservative basis family and is unconditional polynomial on that family. All deletion charges count physical original rows once and all retained truth constraints use actual offsets. Neither method proves generic small coordinate deletion budgets or target-complete affine charts on arbitrary SAT/native B2, and neither equates a structural paid certificate with necessary actual source defect. No NP inclusion or solver lower bound follows.
