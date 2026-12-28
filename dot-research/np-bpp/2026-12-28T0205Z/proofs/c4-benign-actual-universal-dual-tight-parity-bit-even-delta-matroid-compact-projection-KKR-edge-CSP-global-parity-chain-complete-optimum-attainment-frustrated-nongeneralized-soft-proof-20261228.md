# Compact parity-bit even delta-matroid projection and universal tight optimum-attainment test under arbitrary actual signs

Frozen 2026-12-28, C4. This is a specialized exact interface from our actual local-law LP, canonical universal tight menus, and generalized matroid dummy-base projection into an existing broader edge-CSP theorem. It removes the globally complementary gauge requirement for **testing actual attainment of the LP optimum**, not for guaranteeing integrality from LP feasibility. It also directly captures some tight menus that are not signable generalized matroids. The algorithm is deterministic polynomial in its verified explicit tables using elementary exact LP acquisition and the established even delta-matroid edge-CSP backend. No claim of a new KKR tractability class, no general weighted delta-matroid solver, no generic LP integrality, no general NP inclusion and no native cubic/high-girth/exact5 statement.

Primary established references:
* Alexandr Kazda, Vladimir Kolmogorov, Michal Rolínek, *Even Delta-Matroids and the Complexity of Planar Boolean CSPs*, journal version arXiv:1602.03124v6, https://arxiv.org/pdf/1602.03124. Their Definition 5 gives even delta exchange, Proposition 6 gives composition closure (and the immediately following parity observation for even relations), and Theorem 8 gives polynomial Boolean edge-CSP when all constraints are explicit-list even delta-matroid relations. We invoke their theorem for the finite constructed edge-CSP, not reproduce or improve that algorithm.
* Walter Wenzel, *Δ-matroids with the strong exchange conditions*, Applied Math. Letters 6(5) (1993) 67–70, DOI https://doi.org/10.1016/0893-9659(93)90103-T, Theorem 1. It proves the stronger simultaneous symmetric exchange for even delta-matroids, used below for persistence of linear-minimizing faces.

## 1. Actual Boolean profile parity lift and even-delta recognition

For an actual nonempty finite Boolean relation R on a distinct labeled ports, define the one-bit augmentation

    L(R) = { (x,d): x in R, d = popcount(x) mod 2 }.              (1)

It has exactly |R| profiles, each of constant even parity. The new coordinate d is an auxiliary proof/backend bit, not a new physical material. It uniquely records parity of the actual original profile. No relaxation or state duplication.

Use the KKR even delta-matroid definition: a nonempty Boolean relation F of constant parity is even delta if for all X,Y in F and i in their symmetric difference there exists j in that difference, j!=i, such that X XOR {i,j} is in F. This can be checked exactly on the explicit list by enumerating pairs, i and j, with exact membership tests polynomial in table size O(|F|^2(a+1)^2) queries. Thus recognition of the **parity-lift condition** is mechanical directly from actual menus, with no need to find a sign gauge or linear representation. If R empty the local region is infeasible. For a=0, its singleton empty profile lifts to singleton d=0, valid.

### 1.1 Every signed generalized-base menu passes this direct recognition

Recall the immediately prior theorem: a recognized generalized-base gauge g on R gives a matroid base family

    M={ X union Y : 1_X in R XOR g, Y subset D,
                         |Y|=a-|X| },

where D is a set of a distinct auxiliary dummy labels and X uses the actual real ports. The matroid base rank is a. The table M may have exponentially many dummy completions; it is a proof object here, not explicitly enumerated.

As an ordinary matroid base relation M is an even delta-matroid (constant parity; ordinary symmetric exchange). Take a second relation on D plus one new label d':

    P_D={ (y,d'): popcount(y)+d' even }.

This is an even delta-matroid: for two feasible profiles and any differing coordinate, there is another differing coordinate since their Hamming difference even, and flipping that pair keeps total parity even. Their scopes intersect exactly in the dummy labels D, with symmetric difference the actual real port labels and the one new bit d', nonempty even if a=0. The KKR composition of these two relations identifies their shared D bits and existentially eliminates them. Proposition 6 states composition of delta-matroids is a delta-matroid; their constant parities imply the composition again has constant parity (shared eliminated bits contribute an even total in the sum of the two parity equations). Thus the projected relation on real ports and d' is even delta.

This composition is exactly

    { (z,d'): z in R XOR g, d'=a-|z| mod 2 }.

For each real profile z, there exists a dummy subset of size a-|z| because it is between0 and a; the dummy count uniquely forces its parity bit. Conversely the composition's real profiles are exactly the genuine projected menu, by the true lift definition. Now undo the real coordinate twist g and twist d' by constant a+popcount(g) mod2. The result is precisely (1), since

    |x XOR g| mod2 = |x| + |g| mod2,
    d' = a+|x|+|g| mod2.

Coordinate twists preserve even delta structure: every difference set is unchanged and the same exchange operations remain valid on twisted profiles; total parity changes by a fixed constant under the twist. Therefore L(R) is even delta. This constructs a compact explicit parity extension of only |R| tuples from generalized signable menus, without building the dummy lift, its exponential explicit table, or the large parity relation during the actual algorithm. The composition is a mathematical certificate. In practice compute (1) directly and verify its even exchange if desired.

The sufficient generalized-base condition is not necessary. Direct recognition of (1) can accept strictly more actual menus. §4 gives both exhaustive finite comparisons and a strict physical example.

## 2. Actual signed two-incidence gluing via one global parity chain

Suppose all actual local regions v have true finite feasible profile relations R_v on their actual distinct Boolean ports. Each actual shared variable has exactly two specified port incidences a,b (possibly both in one region), with physical consistency x_a XOR x_b=s_e. These are genuine incidence labels and signs. The original hard constraints/private witnesses of each region have no unaccounted overlap outside those shared incidences. The objective row partition and cost semantics will be handled in §3.

For each region create one auxiliary parity bit d_v and compact explicit relation L(R_v) from (1). Require each local lift to be an even delta-matroid by direct exact exchange recognition or the sufficient theorem §1.1. If an original actual region uses the same physical label twice, the separate port-copy construction below ensures distinct constraint-scope variables; no actual constraint is altered.

Use a separate Boolean occurrence variable x_a for each actual port incidence, and for every physical shared edge e impose one two-variable relation

    F_e={ (x_a,x_b): x_a XOR x_b=s_e }.

For s_e=0 it is {00,11}, for s_e=1 it is {01,10}. Both have constant parity and satisfy even delta exchange (the two feasible profiles differ in both coordinates, flip both). Each occurrence variable belongs to its one local parity-lift constraint and its one actual consistency-edge factor, exactly twice. The identity/complement relation ensures port copies represent precisely the original physical bit with given signs.

For any globally consistent family of actual local port profiles, the local parity bits must satisfy

    XOR_v d_v
       = XOR_{all real port incidences a} x_a
       = XOR_{actual shared edges e} s_e
       = S.                                                    (2)

The equality follows by pairing incidences exactly as the actual global consistency equations do. Thus this single global parity requirement adds no constraint on any genuinely consistent family; it only connects the auxiliary d_v variables so that every variable can occur exactly twice in the KKR instance.

Encode (2) by a chain of ternary and unary even delta relations without exponential explicit parity table expansion. For t regions, choose any order v_1,...,v_t, introduce t+1 carry bits c_0,...,c_t, impose endpoint singletons c_0=0,c_t=S, and for every j=1,...,t add the actual auxiliary ternary relation

    c_{j-1} XOR d_{v_j} XOR c_j = 0.

Its explicit list has four even-parity profiles and satisfies even delta exchange by parity as above. Each d_v belongs to exactly its local lift and one chain relation. Each interior carry belongs to two adjacent chain relations; each endpoint carry belongs to one chain relation plus its fixed unary factor. A unary singleton of either bit is a constant-parity even delta relation (exchange vacuous), including c_t=1 when S=1. If t=0 the empty original case is tested directly; for t=1 the same chain still works. Thus every variable in the constructed edge-CSP has exactly two incidences, all scopes use distinct variables, and every constraint belongs to explicit-list even delta-matroid relations. Number of auxiliary variables and chain factors is linear in t. Some physical port factors may be odd constant cardinality; KKR's convention "even delta-matroid" means feasible cardinalities have constant parity, not necessarily zero parity; this is exactly their Definition 5.

The resulting explicit-list edge-CSP is logically equivalent to the original actual region-consistency problem:

* any physically consistent actual local profiles extend with their unique parity bits and the determined carry sequence c_j, final parity S by (2);
* any augmented satisfying assignment has true original local profiles by (1), and actual physical consistency by the F_e factors. Ignoring parity and carry bits yields precisely the actual port solution and verified private backfills.

Hence KKR Theorem 8 decides exact feasibility in polynomial time on the measured explicit table size and these verified incidence premises, with no compatible global complement gauge required. If one wants a witness using only the decision theorem, self-reduce by pinning one occurrence/parity/carry variable at a time and restricting its two endpoint relations, then deleting that fixed coordinate in both scopes. Such minor restriction preserves even delta exchange because all compared lifted profiles agree on the fixed coordinate; constant parity changes by the fixed bit, and empty restricted menu gives that branch infeasible. The other variable incidence counts remain exactly two. Empty-scope constant constraints are tested directly. At most one/two feasibility decisions per variable recover an actual solution on a feasible instance. Alternatively use KKR's algorithmic witness directly. Every final physical word is verified against the original rows. This is a specific reduction to the already established much broader edge-CSP theorem, not a new KKR algorithm.

## 3. Universal dual-tight soft LP optimum-attainment certificate

Return to the prior true soft local-law LP: each actual region has explicit true feasible port patterns R_v with exact attained min physical cost C_v(x), actual hard/soft ownership, and independent private backfill witnesses. The LP minimizes expected sum of local costs over local probability tables with expectation consistency on each shared physical bit. Its optimum L is a lower bound on true global optimum, and when feasible ordinary rational LP attains it.

As established before, acquire one exact rational optimal dual d_min with the **universally tight** region menus T_v^{min} (intersection over every optimal dual's tight sets), by taking a rational optimum and averaging positive-slack witnesses for each profile that can be nontight at some optimum. All profiles with positive probability in an optimal primal law are tight at every optimum dual, so these menus are nonempty. For any globally consistent family of these exact universally tight profiles, the original normalized cost equalities sum against the actual edge consistency right-hand sides to exactly L. Conversely if a true physical solution attains L, its corresponding local dirac laws are an optimal LP primal solution (the private tables attain exact minimum per visible profile), so every used profile is universally tight. More generally a physical assignment of cost L cannot use a worse private assignment than the true attainable table costs, because that would create a table-consistent solution below LP lower bound. Thus

    actual global physical optimum equals L
    iff true universally-tight local menus admit global consistency.     (3)

No actual low bound on L's magnitude or a hidden target is needed.

Apply the direct parity-lift even delta-matroid test §1 to the **canonical** tight menus T_v^{min}. If every lift passes, use exact KKR reduction §2 with these menus. If it returns a feasible port solution, backfill the exact local cost witnesses and verify original physical cost; by dual tight equality it is exactly L and hence globally optimal. If the KKR edge-CSP is infeasible, (3) certifies LP optimum unattainability: no real physical assignment has objective L. This is **not source infeasibility**; a true feasible solution of larger cost may exist. When L is a zero defect lower bound, it excludes exact zero but does not prove positive fixed-gap lower beyond the exact objective information. If a tested tight parity lift is not even delta, return UNKNOWN with the true LP lower bound rather than concluding unattainability; the structural certificate failed.

This recovers the previous compatible generalized-tight physical exact optimum result and removes the complement-compatibility requirement for testing actual attainment. Crucially the older common-base fractional rank argument guarantees existence under its compatible-gauge hypothesis. Here an arbitrary signed edge-CSP of valid lifted menus need not have an integral solution despite feasible local-law LP; KKR genuinely tests global tight feasibility and may reject. There is no universal LP integrality assertion.

### 3.1 Completeness relative to any optimal dual's parity-even tight menus

The canonical minimal tight acquisition is complete for the following structural certificate: **some** optimal dual d_* has each true tight menu T_v(d_*) with even delta parity lift (1). There is no need for signable generalized supports or compatible gauges in this premise.

As before T_v^{min} is a nonempty subset of T_v(d_*), equal precisely to the minimizers of one affine-linear slack function l(x) on T_v(d_*) (difference between the two actual optimal dual affine price formulas, zero minimum). Therefore its parity lift is exactly the minimizing subset of L(T_v(d_*)) under the same linear cost ignoring the added parity coordinate d. This is exact since the map (1) is one-to-one between profiles and lifted profiles.

Walter Wenzel's primary 1993 Theorem 1 (reference above) states that constant-parity delta-matroids satisfy the strong symmetric exchange: for any feasible X,Y and i in X symmetric difference Y, some distinct j also in their difference has both X XOR {i,j} and Y XOR {i,j} feasible. The minimizing set of any linear cost over such a relation is again even delta. Indeed choose two minimizing profiles and apply the strong exchange; the two exchanged profiles have the same sum of coordinate incidence vectors as the two original ones because i,j differ between them. Thus their total linear cost equals twice the minimum. Each is feasible and has cost at least minimum, so each is itself minimizing. This verifies exchange within the minimizer relation, and constant parity is inherited. Affine-linear costs differ only by a constant, immaterial.

Consequently every L(T_v^{min}) is even delta under the stated hypothetical certificate, even if d_* is not known. Direct exact recognition must pass, and the KKR decision completely determines actual attainment of L. This proves completeness for this wider structural **optimal-dual parity-lift** certificate, not a converse that every actual optimum or every LP integrality admits it. It also gives a more permissive route than the previous signed generalized-tight certificate: we could have actual parity-lift menus not signable generalized base at all, yet still determine whether LP optimum is attainable.

## 4. Strict actual ordinary soft OR3 controls with frustration and non-generalized tight menus

Use the fixed simple K4 interaction graph (four region vertices, six actual physical shared variables e1=01,e2=02,e3=03,e4=12,e5=13,e6=23), original physical equality at both endpoints. Sort each region's three actual edge labels. Let alpha_{v,e}=+1 at lower endpoint and -1 at higher; p=(1,2,3,4,5,6); K_v=1+sum of its incoming p, so K=(1,2,7,15), sum25.

Each region's full original soft cost table includes **all** eight three-bit profiles, with exact local physical cost

    C_v(x)=K_v+sum_e alpha_{v,e} p_e x_e +5*1[x not in A_v],     (4)

where A_v is the intended raw tight support on the original physical port bits (no complement reference in A_v here). Because every physical edge has equal x at its two endpoints, signed price terms cancel, and every real global visible word has exact optimized cost

    25 + 5*(# regions whose physical port pattern violates A_v).

All costs are positive because the offsets bound the negative contributions. The true global empty selected-edge word is feasible for both cases below. Importantly every intended allowed local profile occurs in some global word meeting all A_v, as proved below, so a mixture over the exact optimum words makes every such profile universally tight. The explicit dual p_e and mu_v=K_v has slack5 for every off-support profile, zero on intended supports, and objective25. The replay derives and verifies a dual from parsed exact costs and optimal-profile differences, rather than supplying that planted price to the parser. Hence universally tight canonical menus are exactly A_v and true positive physical optimum25.

### 4.1 Generalized menu but frustrated complementary gauges

At all four vertices let A_v be the seven physical profiles with at most two ones. These are generalized base menus (independent sets of U_{2,3}) and their true parity lifts are even delta by §1.1. A local gauge making this menu generalized must assign all three gauge bits equal: the three pair-swap edges between its size-two top profiles are actual polytope edges and impose equality of corresponding g bits via (3). All equal gauges indeed work (complementing all yields the at-least-one family of the same geometric class). With original physical equality signs, making transformed ports complementary would require these whole-vertex gauge bits unequal across every graph edge. K4 contains triangles, so complement compatibility is impossible. The previous compatible dummy-base/common-base certificate cannot apply, even though the local generalized recognition passes at every vertex.

Every intended local set of <=2 incident selected edges admits a true consistent global word by selecting exactly those edges (other vertices then have at most one selected edge). Therefore every allowed local profile participates in an optimum25 physical word. Exactly 41 of the 64 physical edge words meet all menus. To verify analytically, each forbidden event (some vertex has all its three incident edges selected) has 8 assignments; any pair of such events forces five shared-edge variables to one, leaving 2 assignments; any three, and all four, force every edge selected, one assignment. Inclusion-exclusion gives 4*8-6*2+4-1=23 forbidden words, 41 feasible. All are actual optimal words. The compact parity-lift edge-CSP has exactly one auxiliary extension per such word, because local parity and carry bits are deterministic.

### 4.2 Strict beyond generalized-base signability

Modify just vertex 0's intended raw tight menu A_0 to the four even parity profiles {000,011,101,110}, leaving the other three menus as at-most-two. This special relation is not signable as a generalized-base menu: its four Boolean vertices are affinely independent in R^3 (tetrahedron determinant magnitude two), so every pair is an actual edge. In particular its edges from 000 to the three size-two patterns require all three pairwise opposite gauge bits under the necessary direction criterion, an inconsistent triangle XOR. Thus the previous generalized-base geometric certificate fails locally as well, not merely globally.

Nevertheless its compact parity lift L(A_0) has dummy coordinate constantly zero and the original even parity on three bits. Direct even delta exchange passes: any two distinct allowed profiles differ in two real bits, and flipping those two yields the other. The other vertices' parity lifts are as before. Hence all actual tight menus satisfy the new direct even-delta parity-lift certificate.

Every local allowed profile is realized by a true optimum word. At vertex 0 choose just its zero or two selected incident edges, which cannot overload other vertices. For another vertex v, choose just its desired zero, one or two incident edges. If the edge to vertex 0 is not selected, vertex 0 has even degree0 already. If it is selected, add one other edge incident to vertex 0 (not incident to v); that makes vertex 0's selected degree2, and any other affected vertex has at most two selected incidences because the initial choice selected only edges from v. Thus no other local menu fails and v's prescribed profile is unchanged. This proves universal-tight profile support.

Exactly 23 of the 64 physical words meet these menus. If vertex 0 has selected degree0, the other three triangle edges arbitrary give 8 words. If degree2, choose its two selected edges in 3 ways. On the remaining triangle, each of those two neighboring vertices would overflow iff both its triangle edges selected, forcing two of the three triangle bits to1; each bad event has two assignments and their intersection one. Among 8 triangle assignments, 8-2-2+1=5 work. Total 8+3*5=23. Again all actual optimum25 and unique auxiliary parity extension. This is a strict non-generalized direct even-delta tight-menu control, not a statement that generalized menus are necessary or that all source menus pass the parity condition.

### 4.3 Unweighted physical gadgets, blind exact cost parser

Use the same actual unit soft-cost gadget as the prior K4 soft LP controls: for every local visible pattern x write literals l_1,l_2,l_3 all false exactly at that pattern, and for each integer unit of cost C_v(x), create two fresh private variables z,w with three proper unweighted OR3 clauses

    (l_1 OR l_2 OR z),
    (not z OR l_3 OR w),
    (not z OR l_3 OR not w).

Their exact minimal failed row count is one iff all three visible literals false, else zero, as proved before (if first two false but third true choose z=1, if first/second true choose z=0; if all false either first fails at z0 or contradictory w clauses force a failure at z1). Thus the sum of independent gadget minima gives exactly actual table (4). All physical rows proper; different copies have fresh private labels. Within a copy the last rows are distinct signed clauses. Private degrees 2 and 3, visible degrees >3, so blind parser identifies visible labels by degree and groups physical rows through private incidences. For each recovered three-row component exhaust its eight visible and four private assignments to verify exact one-pattern unit cost, then group common visible three-label scopes and sum their true costs. Verify each visible label shared by exactly two groups. The parser sees only actual signed rows, not planted prices, hidden region names or target words.

In case 4.1, sum_v,x C=8*25+4*5=220 unit gadgets, 660 unweighted actual rows, 440 private variables plus six visible=446 variables. In case 4.2 only one region has four off-support patterns instead of one, so 235 units,705 rows,476 variables. These are ordinary bounded-occurrence physical OR3 sources, not native cubic or exact5, no high-girth claim.

### 4.4 Exact global parity chain checks on the physical K4 controls

For either control, construct the augmented edge-CSP literally with twelve separate real port occurrence variables, four local parity bits, five carry bits; total21 variables. Four local parity-lift factors, six actual equality factors, four ternary even-parity chain factors, and two fixed endpoint factors; total16 factors. Verify every factor satisfies direct even exchange and **every one of the 21 variables occurs exactly twice**. Original physical equality signs give S=0; all 64 physical visible words uniquely determine their occurrence bits, parity bits and carries, so the augmented feasible count equals the genuine optimal word count as checked directly. This verifies actual parity-chain semantics, not an unnamed hypothetical "global constraint". For arbitrary signed actual edges proof §2 covers S=1 as well; no parity sign inferred from numerical solution.

## 5. Immutable finite replay results

Standalone no-dependency JavaScript:

    c4-abstract-actual-tight-parity-bit-even-delta-matroid-KKR-edge-CSP-global-parity-chain-frustrated-nongeneralized-soft-K4-replay-20261228.js

First compare all Boolean relations of arities0,1,2,3 (278 total) using the exact small exposed-edge generalized recognizer from our prior verified control and direct parity-lift even exchange plus strong symmetric exchange. Results:

|arity|relations|signable generalized|parity lift even delta|strict additional|
|---:|---:|---:|---:|---:|
|0|2|1|1|0|
|1|4|3|3|0|
|2|16|15|15|0|
|3|256|133|147|14|

Every generalized-positive relation passes direct parity lift; every tested even delta also passes direct strong symmetric exchange. There are 14 strict extra ternary menus in this exact small classification, including the even parity example. This is finite checking, not evidence of a universal converse; the sufficient projection proof and strong-exchange theorem have separate rigorous justifications.

Two fixed physical soft K4 controls, one per stated variant, no raw optimizer tuning:

|case|actual rows/vars|local truth assignments checked|tight menu sizes|generalized menus|complement gauge|optimal words = augmented feasible count|exact optimum|
|---|---|---:|---|---:|---|---:|---:|
|all at-most-two, frustrated|660 / 446|7040|7,7,7,7|4|inconsistent|41|25|
|one even-parity, strict extra|705 / 476|7520|4,7,7,7|3|not applicable|23|25|

The parser exhaustively derives actual min-cost tables, independent 64 visible-word enumeration supplies a true optimum mixture supporting every tight profile, and actual one-bit cost differences on the recovered allowed profiles acquire p=[1,2,3,4,5,6] (in mixed case the other three at-most-two regions still cover every actual edge price). All 32 dual inequalities checked, strict off-menu slack5, dual objective25. Thus exact universal-tight support verified. Construct the explicit 21-variable/16-factor incidence-degree-two edge-CSP and verify every factor's actual even delta exchange and all 64 uniquely induced augmented words. Backfill one actual optimal visible word (the deterministic first mask 000000 in both cases), evaluate every original physical row: exactly25 fails in each. The replay uses this tiny exhaustive exact port enumeration to check the equivalence and recover a witness, **not an implementation or performance claim for the KKR algorithm**. The polynomial general feasibility backend is invoked by the primary published theorem after the exact reduction.

## 6. Scope

The compact one-bit parity lift of any verified signed generalized-base menu is a genuine even delta relation by known composition, and direct even exchange recognition is strictly broader. Actual signed two-incidence consistency is exactly an explicit even delta edge-CSP after one auxiliary parity bit per region and a linear parity chain. On canonical universal dual-tight soft menus it gives polynomial actual optimum-attainment test whenever those direct lifts pass. Persistence under linear tight faces is justified by Wenzel's strong exchange theorem, so compatibility with this criterion at ANY optimal dual is not lost by canonical face acquisition. A successful tight solution attains exact physical LP optimum; an exact infeasible tight CSP proves that optimum unattainable, not that the original physical source is NO. This is an explicit specialization of existing KKR feasibility, not a new general tractability or weighted optimization theorem, and no generic small menu, LP integrality, native cubic/exact5/high-girth transfer, arbitrary solver lower bound, or NP inclusion is asserted.
