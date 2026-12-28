# Native positive-row colored matching components with true matroid response menus: weighted slot-copy optimization, exact legal trim, and a genuine connected cubic fixed-gap NO carrier

Frozen 2026-12-28, C4. Separate from the all-simple-cycle unit transfer/TU recognizer. This is a constructive actual native interface based on finite **true local perfect matching color response menus**. It handles some cases failing the unit-cycle property and gives exact weighted optimization on the verified local-distinct matching chart, with actual legal packing backfill. Strict physical carrier: connected, simple/proper cubic native inventory of N=15t, genuine **fixed positive parity defect lower bound for every legal binary word**, not merely packings or chosen matching chart, proved by disjoint clean-component obstructions. The family has short Berge cycles; no unproved growing-girth or lift-gap transfer. No generic row partition, local table-size/valuation, or NP inclusion claim. Prior native positive-row dual matching chart and parity/resource filters credited; ordinary (weighted/valuated) matroid intersection is classical, not reinvented here.

## 1. Actual positive-row matching chart and local true response acquisition

Let the raw physical native inventory have N actual material labels and N distinct proper row labels. Each row contains exactly three distinct material labels and each material occurs in exactly three distinct rows. We use binary selection words y with actual row count k_r=sum_{i in r} y_i in {0,1,2,3}. Distinguish:
* exact non-exact-row count Q=# rows with k_r !=1;
* parity defect D=# rows with k_r even = n0+n2, where n_j=# rows with count j;
* B2 legal weight condition W=sum y_i<=N/3 (can include count2 or3 rows);
* actual packing: all rows have count<=1, hence legal and D=Q=#uncovered rows.

These conventions are stated because a weight-legal word need not itself be a packing.

Suppose the actual verified row partition is Z (zero/color rows) and R+ (positive rows), with exactly one Z incidence and two R+ incidences per material. Every material is one edge with its own actual material ID joining its two distinct R+ rows, colored by its unique actual Z row. This gives graph H on R+, with labeled parallel edges permitted. We verify H bipartite for the concrete matching backend below, though the local response theorem works with ordinary exact matching acquisition on either graph type. Every positive vertex degree3 and each actual color consists of exactly three edges. Counting gives |Z|=N/3, |R+|=2N/3. A perfect matching of H is precisely a binary word with every positive row exact1, selects N/3 actual material labels, and is weight-legal. If it also uses each color exactly once it covers every actual row exactly, hence physical exact YES. This is the already known positive-row tight dual view: y_dual=1/2 on R+,0 on Z, every material has total dual weight1. We do not claim such a partition on arbitrary raw data.

Decompose H into its actual connected components H_i by graph search (or any verified disjoint graph component partition with no matching edges between parts). Each matching condition on R+ is independent across them. An actual color g is **private** to component i if all its three material edges lie in H_i; otherwise it is shared, occurring in several components. In each component let P_i be the set of shared colors represented by some of its actual material edges, and let K_i be its set of private colors.

Define the true local boundary response menu

    B_i = { S subset P_i :
             an actual perfect matching M_i of H_i exists
             using each private color g in K_i exactly once,
             each shared color g in S exactly once,
             every shared color in P_i minus S zero times }.

Thus require shared color use **locally distinct** (at most one) in this chart, and every private color exactly once. Each menu profile carries a genuine actual perfect matching witness; optionally an exact attained local minimum cost among such matchings. For exact global rainbow/native targets this loses nothing: using each color globally exactly once implies these local properties. For near solutions this is a restriction on the comparator. Arbitrary near matchings may use a private color wrongly or repeat a boundary color locally; our weighted optimum claim below is only for the verified accepted local response menus, unless a separate argument establishes equality to a broader optimum.

If B_i nonempty, every S has fixed rank

    r_i=|V(H_i)|/2 - |K_i|,

because every local perfect matching has exactly |V_i|/2 edges, private each one, and selected boundary distinct. If a component is odd-sized or has no relevant local matching menu, true exact native feasibility is impossible on this verified row chart; for near optimization the accepted interface is empty, not a generic near bound.

**Exact table acquisition.** For bounded local component sizes, enumerate actual perfect matchings (or actual edge subsets and verify perfect matching) and compute the true color counts, retaining only the exact accepted profiles with witness. This is polynomial if total local edge count per component is O(log N), quasipolynomial when O(log² N). Other verified exact count-matching oracles can be substituted: e.g. the prior true color Pfaffian resource filters, or for feasibility the all-simple-cycle unit transfer saturation test when its stronger actual condition holds. No general small component/count-table guarantee and no generic efficient exact weighted local menu oracle assumed. If storing minimum weighted local matching cost per profile, prove it is the true optimum via an exact local optimization oracle or enumeration; mere count-hull saturation alone is not a guarantee of integral optimal edge cost within a profile.

Run exact base matroid recognition on each actual finite menu B_i: nonempty equal cardinality and the full basis exchange axiom
for each S,T∈B_i and e∈S\T there exists f∈T\S with S-e+f∈B_i. This can be verified in O(|B_i|² |P_i|²) actual set membership tests. If any fails, the following matroid backend is unavailable, not a true NO inference about the source. If succeeds, M_i is a genuine matroid on the actual shared-color positions, no linear representation required.

Exact global feasibility of the native target is now simple common-base matroid intersection: take as ground the distinct component-color ports (i,g), M_loc the direct sum of actual recognized M_i, and M_part partition matroid with one block per actual shared color g selecting at most one port. The total local rank is

    K = sum_i r_i
      = |R+|/2 - # actual private colors
      = |Z| - # private colors
      = # actual shared colors.                               (1)

Thus a common independent set of size K gives one full actual local base in every component and exactly one occurrence of each shared color globally. Backfill actual perfect matching for each chosen true profile, union them, and obtain all original native rows exact1. Conversely any exact native target induces such a common base, because the interface is genuine. Ordinary matroid intersection is the established polynomial oracle algorithm; our novel part is the actual color response acquisition/weighted chart correspondence, not the underlying optimizer.

## 2. Exact convex color-cost optimization by parallel slot copies

We can also optimize true color deviation among all accepted local-distinct matching templates, without demanding globally disjoint colors. Every component chooses one genuine local base B_i, and a color may be selected by several different components. Since there are at most three actual material edges per color and the local boundary menu is distinct, global shared color count k_g lies in {0,1,2,3}. Private colors remain exactly one by construction. Let f_g:{0,1,2,3}→Q be any discrete convex cost with nondecreasing marginal increments

    w_{g,j}=f_g(j)-f_g(j-1),   j=1,2,3.

For actual native deviation choose f_g(k)=|k-1|, so these increments are -1,+1,+1. Negative first incremental cost is legitimate; an additive constant f_g(0) per color restores the actual nonnegative cost.

Make a new ground of distinct triple labels (i,g,j) for each actual original local color-port (i,g) and each of its three potential slots j∈{1,2,3}. These are backend option labels, not physical materials/rows.

On component i, take the **parallel extension of its actual recognized matroid M_i** replacing each color port by its three parallel option labels. Explicit independence means at most one copy of each underlying color g within i, and the projected selected subset independent in M_i. This is a genuine matroid: for two lifted bases X,Y and e∈X\Y, if Y contains a different slot copy of e's underlying original port, swap to that copy. Otherwise use ordinary base exchange between their original underlying bases to find a port in Y missing from X and choose its actual Y-copy. In either case valid lifted base exchange. Rank remains r_i. The direct sum of those extended local matroids is M_loc^slot.

Define a second genuine partition matroid M_slot on the new option ground, with one block per actual color-slot (g,j), capacity one across all components. Weight each option (i,g,j) by marginal cost w_{g,j}. Find a minimum-weight common independent set of cardinality exactly K=sum local ranks (1), equivalently a base of M_loc^slot satisfying slot capacities. This is classical weighted matroid intersection on polynomial independence oracles: each local independent subset is checked by containment in an actual finite believed/verified base menu after projecting distinct copies; each slot constraint explicit. At least one possible common base exists if every B_i nonempty because a chosen set of local bases uses each color at most the total number of its actual occurrences≤3, so can assign those incidences distinct slots.

**Exact weighted objective equivalence.** Given any chosen local bases, let k_g=# components selecting g. Assign their actual port labels bijectively to the first k_g slots. This changes no underlying local choice and uses the least marginal cost slots by convexity. Cost contributes

    sum_{j=1}^{k_g} w_{g,j}=f_g(k_g)-f_g(0).

Conversely any full-size common independent option set projects onto a full actual base in each local component; its k_g distinct slot labels for a color have total marginal cost >=sum of its k_g smallest weights, namely f_g(k_g)-f_g(0). Therefore the minimum weighted slot objective plus sum_g f_g(0) is **exactly** the minimum true sum_g f_g(k_g) over all accepted original local matching response choices. Backfill actual local matching witnesses, independently verify color counts and positive row coverage. This is a direct weighted factorization, not a parity/count rank relaxation, and it does not enumerate a Cartesian product of local profile choices.

If additionally each true local response has an exact attained minimum local matching cost C_i(S) satisfying the min-sign valuated matroid exchange axiom on B_i, one can incorporate its sum via a standard valuated matroid intersection backend (Murota's *Valuated Matroid Intersection I,II*, SIAM J. Discrete Math. 1996). The induced cost on parallel-extended bases is C_i of the underlying base plus linear slot weights. Valuation preservation follows by the two exchange cases above: swapping two copies of the same underlying port changes no base costs, and otherwise simultaneous valued exchange of underlying bases lifts to the chosen distinct copies; linear slot weight sum preserved under symmetric exchange. Direct sum preserves exchange componentwise. This optional cost extension requires actual true local minimum weight and verified valuation, not merely unweighted support matroid. The main native deviation theorem below needs only the ordinary weighted slot costs f, with all local matching costs zero.

## 3. Exact physical legal trim and scope

Take f_g(k)=|k-1|, and let y be the union of true local matchings chosen by this weighted backend. Every R+ positive row has exact count1, every private color exact1, all shared counts actual as chosen. The whole word has W=N/3, so weight-legal in B2 even if some color rows overfull. Let F be the true total absolute row deviation, here entirely from shared colors:

    F=sum_{g all Z} |k_g-1|.

Because total selected edges equals |Z|, the sum of positive excesses E_exc=sum_g(k_g-1)_+ equals the total deficits; with integer nonnegative counts each deficit is exactly an empty color row. Consequently F=2 E_exc, and there are exactly E_exc originally empty color rows. For the weighted optimizer this is the exact minimum F over the accepted local-distinct matching chart, not necessarily over all native legal words.

To obtain an actual packing, process each overfull Z row g and remove exactly k_g-1 of its selected material edges (choose any). Selected sets for distinct color rows are disjoint, since an actual material belongs to exactly one Z row. Because original y is a perfect matching of H, every removed edge was the unique selected edge at each of its two R+ endpoints, and no two selected edges share a positive endpoint. Thus deleting all E_exc edges makes exactly 2 E_exc distinct positive rows newly empty, no positive overfull row, and every overfull color row now has exactly one. Original empty color rows stay empty; others legal. Therefore final actual packing has

    W_pack=N/3-E_exc,
    D_pack=Q_pack=# uncovered rows=2E_exc+E_exc=3E_exc
                                         = 3 F/2.             (2)

This is an exact physical trim count for this chart, stronger than a generic arbitrary-word trim bound. All physical rows can be directly checked after the deletions. The returned word is weight-legal with no count2/3 rows. For unconditional exact native feasibility, common-base absence under genuine complete local menus proves exact NO (any exact true word must use the accepted private/local-distinct menus), but near optimization remains scoped to those accepted choices.

## 4. Strict physical native blocks

Use the actual two bipartite multigraph component shapes from the previous all-simple-cycle unit color property proof. The A block has two left and two right positive vertices, ordered material edges

    (0,2),(0,2),(0,3),(1,2),(1,3),(1,3),
    local colors 0,0,1,2,1,2.

Three active colors each occur on two edges, no private colors. Its five actual perfect matchings always choose two distinct active colors, and their complete boundary menu is exactly the three size-two subsets of the three colors (U_{2,3}).

The B component's positive vertices are left0,1,2 and right3,4,5 with ordered edges

    (0,4),(0,5),(0,5),(1,3),(1,4),(1,5),(2,3),(2,3),(2,4).

This connected cubic multigraph has eight actual perfect matchings. Two fixed color labelings:

* B-good: colors [0,0,1,0,2,2,3,4,2], private colors 0,2 (three edges each, neither a vertex star), active singleton colors 1,3,4. The true response menu among matchings selecting both private colors once is exactly all three singleton active choices (uniform rank1).
* B-forced: colors [0,0,1,1,2,3,0,4,1], private colors 0,1 (three edges each, neither a vertex star), active singleton colors 2,3,4. The true response menu is **only active color2**. This gives a rank-one matroid with that unique active coloop and two loops. It rejects the prior stronger all-cycle unit-transfer test, yet local exact response is a genuine matroid menu. This is a strict complement to the previous U-accepted family.

The complete actual matchings of both finite block types are exhausted in the replay, with true private-color selection tests. Additionally every one of the 2^6 possible selected subsets of an A block and 2^9 possible subsets of a B block is checked for the clean conditions used in the all-word gap proof below; all clean profiles realize exactly the stated distinct boundary responses. Thus the proof does not presume legal arbitrary words are matchings until positive rows are known exact.

## 5. Connect blocks into actual proper/simple cubic native inventory and force strict gap

Take a connected simple cubic bipartite graph Gamma between t A-nodes and t B-nodes. Each A-node represents one A block, its three active color names assigned to its three actual incident Gamma edges. Each B-node represents one chosen B-good or B-forced block, its three singleton active slots assigned to its actual incident Gamma edges. Each Gamma edge is one shared actual color: it occurs twice in its A-block, once in its B-block. Each B-block's two private color triples are unique to that B-block. These are the actual Z rows. Generate one material per H edge, incident to its two positive vertices and its actual color Z row, exactly as in §1.

There are 6t+9t=15t distinct material IDs; positive rows4t+6t=10t, and zero rows3t active+2t private=5t; total physical N=15t rows and materials. Every actual row proper degree3, every actual material exactly three distinct rows. Positive rows have distinct edge scopes: within either block no pair of endpoints shares all three incident edges (only possible double parallel), and different blocks are disjoint. Active color triples span their distinct A/B positive blocks and cannot equal a positive row incidence triple; private color triples are explicitly non-stars, hence no duplicate positive row. Different Z rows partition material labels and thus are distinct. The raw native inventory is simple/proper cubic and connected via connected Gamma and connected individual H blocks. Short Berge cycles from parallel edges mean **low girth**, no growing-girth transfer or claim.

For the weighted flow/near theorem, local response menus become the exact B_i above. The global shared-color interaction is arbitrary Gamma independent of the finite local table size; one can have unbounded cube interaction width via the torus Gamma below. This is genuine actual row incidence, not a fake source labeling after solving. The row partition is given/verified by construction (finite parser below uses it as an input certificate); no blind row partition acquisition claim.

### 5.1 Growing forced-torus NO carrier and accepted near optimum

Take even m>=4, t=m², A_{i,j},B_{i,j} on a torus, i,j modulo m. Each A_{i,j} connects to B_{i,j},B_{i-1,j},B_{i,j-1}. Simple connected cubic bipartite graph; contraction of same-cell A−B edges contains ordinary grid torus, unbounded interaction width. Make every B block forced. If its coordinate i is even, assign its unique selectable active color2 to the edge with A_{i,j}. If i odd, assign that selectable color to the edge with A_{i+1,j} (next even index, an actual adjacency since A_{i+1,j} has neighbor B_{i,j}). Thus every even-i A node receives exactly two forced B selections (B_{i,j},B_{i-1,j}); odd-i A receives zero. These pairs of B nodes are disjoint and exhaust all t B nodes.

Under the accepted local-distinct response menus, each B chooses its designated one color, and each A chooses two of its three. At an even A node two incident colors are already chosen by B, so any A choice of two overlaps at least one of them; choose to omit one already-selected color, using the other selected one and the unselected third. Then precisely one color is overfull count2, and other two count1. At an odd A node no incident color chosen by B; A chooses two, producing exactly one empty and two count1. The component interaction is independent for these choices because all B selections fixed. Hence exact minimum true deviation on this accepted chart:

    E_exc=t/2, F=2E_exc=t, D_pack=3t/2 via (2).

The weighted slot optimizer obtains that exact accepted optimum, with physical packing size N/3-t/2= (5t-t/2)=9t/2 and uncovered D_pack=3t/2=N/10. This is a genuine feasible legal near word but not claimed globally optimal legal packing.

### 5.2 Direct fixed positive lower gap for ANY weight-legal binary word, not packing-only

We prove a stronger true physical NO than absence of exact response on the matching chart. Take **any** binary material word y on the constructed forced-torus inventory, including arbitrary count2 and count3 rows and even without enforcing W<=N/3 for the first step.

Call an A component clean if all four of its actual positive rows have count exactly one. Call a B component clean if all six of its positive rows AND its two private color Z rows have count exactly one. These actual local row sets are distinct and disjoint across all components; shared color rows are excluded from cleanliness. A clean A's selected material subset forms an actual perfect matching, so its true local three active colors used are distinct and exactly two, by the finite exact A response. A clean B-forced's selected subset forms an actual perfect matching and each private color selected once, hence its single active choice is the designated forced color, by the complete actual finite B menu. These implications use exact-clean rows and therefore do not require y to have been a packing elsewhere or globally legal.

For each even-i A node, consider the group of three components consisting of that A and its two forced-neighbor B nodes (the B whose forced active colors meet that A). If any of these three components is unclean, at least one actual positive/private row in this group has count not equal to one. If all are clean, the two B's select their two distinct forced active colors incident to that A; the A selects two distinct of its three colors. It must overlap at least one of the two forced colors. That actual shared Z row has exactly one selected A material (local distinct) and its single selected B material, hence actual row count two. In either case there is a genuine original physical row with count not equal to one. No use of any hidden matching decision or fractional comparator.

There are t/2 such even-A groups, and they are pairwise disjoint in component membership. All charged positive/private rows are in their corresponding group's disjoint local rows. A charged shared color row must be one of the overlap colors of that group's unique A node and its designated B neighbors, hence cannot be shared with another group's possible charges (each active color belongs to just one A block). Positive/private rows cannot equal shared rows. Thus the defective original rows charged by different groups are necessarily distinct. We conclude for every arbitrary binary material word

    Q=n0+n2+n3 >= t/2 = N/30.                                  (3)

This is an all-word **non-exact count** lower bound, not yet the parity defect. Now impose the original B2 weight legality W<=N/3. Total row count is exactly 3W by degree three, so

    n1+2n2+3n3 = 3W <= N = n0+n1+n2+n3,
    n2+2n3 <= n0.

Therefore n3<=n0/2 and

    Q=n0+n2+n3 <= (3/2)(n0+n2)=(3/2) D.

Combining with (3) gives

    D >= (2/3) Q >= t/3 = N/45.                                (4)

This is a genuine fixed positive B2 parity defect lower bound on **all legal binary words**, including legal words with row count3 (which can evade a parity defect locally but are charged via the global real weight inequality). The exact native condition certainly fails as well. For actual packings count2=count3=0 so D=Q>=N/30; the constructed near packing has D=N/10. These three different statements, all-word Q, legal parity D, and packing D, are kept distinct. No argument assumes arbitrary legal words already packings or equates an exact-NO test with fixedgap. This family is therefore genuine strict low-girth fixedgap NO for the native legal parity problem, but the high-girth promise is NOT concluded here and no lift-gap preservation asserted.

## 6. Small strict control and immutable finite verification

For a small nontrivial exact-control take Gamma=K_{3,3}, t=3. Make B0,B1 forced, both choosing their color meeting A0, and B2 good/free. Then at least one overlap (A0 receives two B selections), and choose free B2 to meet A1 (or A2) to attain one overlap, one empty. Thus accepted optimum E_exc=1,F=2, legal near D=3. One clean-component conflict triple proves no exact true physical word; legal integer parity bound D>=1 (all-word Q>=1). The larger torus gives the genuine normalized fixedgap family.

Standalone exact JavaScript replay:

    c4-abstract-native-colored-matching-component-true-matroid-response-weighted-slot-flow-proper-cubic-connected-N45-N240-fixedgap-NO-near-replay-20261228.js

Builds exactly the two fixed instances N45 (K3,3 interaction) and N240 (m=4 growing-family torus), no hidden factor selection/tuning. Starting from actual original physical row lists **and the verified given positive/zero partition**, it derives actual material incidences, verifies one zero+two positive per material, recovers positive graph connected components by graph search, verifies bipartite coloring, and recovers actual private/shared color labels from edge ownership. For every component, enumerate true perfect matchings and retain exactly actual private-satisfied locally-distinct shared response subsets with matching witness. Verify actual fixed ranks and base exchange. In these specific controls all local matroids are uniform on their actual allowed-subset elements (A rank2 on three, B forced rank1 on one, B-good rank1 on3), so a simple independent mincost flow implementation of the weighted slot formulation suffices: source→actual local component capacity r_i, component→allowed color ports capacity1, color→sink three unit arcs with actual marginal costs -1,+1,+1. This is an exact specialization of weighted matroid intersection in the uniform case; the general theorem uses ordinary weighted matroid intersection, not a claim flow solves arbitrary local matroids.

Also exhaust all 2^{|edges|} local material subsets (not just perfect matchings) and verify the actual clean-component implication to the menus in these blocks. Compute distinct forced-neighbor conflict triples from the recovered true menu structures and actual shared colors. Verify they involve disjoint local positive/private row sets by component labels. The mathematical charge to shared overlap rows and legal weight conversion is proved in §5.2.

Small N45 control:
* 30 positive rows,15 true color rows,6 matching components,6 private colors and9 shared colors; true local menu sizes [3,3,3,1,1,3], actual matching counts [5,5,5,8,8,8].
* 1728 complete local material-subset clean-condition checks,22 clean accepted matchings across components. Independently enumerate **all 64,000** products of true component perfect matchings (even those outside local accepted private/unique menus): actual minimum F=2, zero exact words. Accepted local-distinct/private-satisfied products625, their minimum F also2. This verifies exact absence of a native exact word because any exact word must cover all positive rows and hence belongs to one of those products; not just absence in a favorite local chart.
* Weighted slot flow reaches9 units, a nontrivial residual path of length7, exact F=2, E_exc=1. Backfill actual matchings and trim by physical selected color-row grouping, verify all45 original rows. Final packing selected14, D=3. This is a real near word, not a retuned raw stock. One disjoint clean-conflict lower box verified.

Larger fixed m4 N240 control:
* 160 positive rows,80 color rows,32 components,32 private colors,48 shared. Sixteen A menus size3, sixteen forced B menus size1; true local matching counts 5 and8 respectively.
* 9216 complete local material-subset clean-condition checks,96 clean accepted matchings across components. Eight disjoint clean-conflict triples recovered exactly, all-word nonexact Q>=8, legal parity D>=ceil(2*8/3)=6 for this finite size (general family bound N/45).
* Weighted slot flow reaches48 units, maximum path length5, exact accepted F16,E_exc8, final actual packing selected72, D24; all240 original rows verified. Exact accepted optimum follows independently from the forced count proof §5.1. No exhaustive large physical word enumeration, nor claim that D24 is global legal optimum. The genuine all-legal fixedgap lower is analytic §5.2 and does not rely on that enumeration.

## 7. Scope

True colored matching component response acquisition plus ordinary/weighted matroid intersection gives exact native rainbow feasibility and minimizes actual convex shared-color deviation in the verified private-satisfied/local-distinct positive-row matching chart, with exact physical packing trim D=3F/2. The strict connected proper/simple cubic low-girth forced-torus carrier has a genuinely all-word nonexact lower bound Q>=N/30 and for all weight-legal binary words true parity defect lower D>=N/45, independent of the accepted local optimum; it is not merely packing or chart NO. A legal near word with D=N/10 is found through true actual menu factorization. No generic row partition or small local responses, no high-girth/rank-light lift gap transfer, no general NP inclusion, and no arbitrary solver lower bound.
