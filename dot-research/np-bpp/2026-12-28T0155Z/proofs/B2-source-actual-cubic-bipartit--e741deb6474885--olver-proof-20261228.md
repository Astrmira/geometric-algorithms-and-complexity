# Cographic Hall escape from the active syndrome-component rank barrier: a universal exact source solver on one-sided uniform parity groups
## Statement and relation to the previous constructive theorem

This is a new scoped exact algorithm for a real signed proper ternary source class of degree5. It combines the actual parity circuit on a cubic bipartite support graph, group-majority parity choice, cographic rank Hall inequalities, and a genuinely nonlinear two-row exact menu recourse on one exceptional parity group. It strictly escapes the preceding active-syndrome-component full-basis sufficient criterion, whose connected SAT negative control belongs to the new tractable class. No claim for arbitrary degree5 SAT, high-source-girth input (duplicate scopes have cycles), arbitrary native raw chart, or NP inclusion.

Prior mother: B2-source-actual-parity-syndrome-circuit-active-component-provider-linear-matroid-intersection-dummy-paid-exact-coset-recourse-balanced-exact5-connected-torus-proof-20261228.md. There the actual homogeneous parity kernel K enabled independent literal providers, but spanning an active syndrome component could require rank larger than dim K. Here we bypass that requirement by explicitly compressing the actual duplicate-scope parity circuit into one parity equation per graph vertex and choosing which group parity must deviate. Only the genuinely even rows need Boolean recourse; no requirement to choose a full active syndrome basis.

Let G be any connected cubic bipartite graph with shores A-side and B-side, t vertices each, and 3t actual edges. The graph may be a multigraph, with parallel edges considered distinct physical source root labels; bipartite means no loops. For strict simple distinct-scope examples below use simple G. Each actual edge e is a Boolean source root. Each graph vertex gives the proper three-element support consisting of its three DISTINCT incident edge IDs. At each A-side vertex place TWO actual signed proper OR3 rows on that support; at each B-side vertex place THREE such actual rows. All roots therefore have exactly five actual occurrences. Individual signs arbitrary except this one structural condition:

    the three ACTUAL desired odd-literal-parity RHS bits
    of EACH B-side group are equal to one another.

Different B groups need not have the same RHS. No restriction on A-side pair's relative parity RHS. The theorem does not assume sign balance, but includes actual balanced exact5 families (two positive, three negative occurrences per root). Signed row distinctness is allowed; repeated identical signed constraint copies do not invalidate the argument if present as distinct actual IDs. For simple G all scopes at different vertices are distinct (share at most one edge across shores, none within).

**Every such source formula is SAT, and a true satisfying root assignment can be constructed by deterministic polynomial Gaussian elimination and ordinary matroid intersection.** There is a precise one-group exceptional case when NO choice of the desired common group parities is consistent: a single A-side group has TWO even rows; we explicitly solve its allowed three-root menu using two cographically independent readouts, while all other rows are odd. Thus the construction does not silently assume the initial odd parity system is consistent.

## 1. One actual graph parity circuit, and choice of group profile

For any actual signed proper ternary source row r, define b_r=1+#negative literal signs mod2. Its actual truth count is odd iff sum of its three root bits equals b_r mod2. An odd row is necessarily true. An even row is true iff not all three literal truths zero; if true it has exactly two true literals.

Let M_G be the ordinary vertex-edge incidence matrix over GF2 with actual distinct edge IDs as columns and actual graph vertices as rows. Root bits x∈F2^{E(G)} yield one aggregate parity p_v=(M_G x)_v per group v. A connected graph has rank |V(G)|−1 for this incidence matrix: a subset of its vertex rows sums to the incidence vector of the associated graph cut; the only subsets with zero boundary in a connected graph are empty and all vertices. This also holds with distinct parallel edges. Thus the image consists exactly of parity vectors with even total XOR, and no other obstruction:

    M_G x = p is solvable iff Σ_v p_v=0 in GF2.

This unique group parity dependence is NOT the active syndrome rank of the duplicated original clause rows; we are choosing a convenient actual parity-deviation profile in the full source system.

Choose p_v on every B group equal to its verified common b_r; then all its three actual rows will be odd and satisfied. For every A group whose two RHS agree, choose their common value. For an A group whose two RHS differ (a tie), choose either value p_v; exactly one of its original two rows will then be even, and the other odd.

If at least one tie exists, choose the tie values so that Σ p_v=0 (choose all but one arbitrarily and the last accordingly). Thus every even-parity row is in an A tie group, exactly one per such group. If there are no ties and the already chosen total XOR is zero, all actual rows become odd and any Gaussian parity solution is an exact SAT word.

If there are no ties and the chosen total XOR is odd, flip p_v at one arbitrary A vertex v_*. This makes total even and exactly this one A group has both of its actual rows even; every other row odd. This is the exceptional two-row nonlinear recourse case. There is no need to choose a global target or search all parity words.

Obtain any particular root word x0 satisfying M_G x0=p by Gaussian elimination. The full parity coset is x0+K, K=ker M_G, of dimension 3t−(2t−1)=t+1. It is the homogeneous binary cycle space of the actual graph, including possible parallel-edge cycles. The task is to adjust this coset while protecting all odd actual rows automatically and satisfying its even ones.

## 2. True literal-readout cographic rank and a strengthened Hall inequality on one shore

Fix any actual basis G_K for the homogeneous kernel K. For an edge root e, its readout normal q_e is the corresponding coordinate linear functional on K. Fixing a true root bit (or literal truth, with its actual sign) gives an affine equation with this normal on x0+K. The rank of a set of these normals is the rank of the projection of the actual cycle space onto those edge coordinates.

For F⊆E(G), the kernel of that projection is the actual cycle space supported in the graph G−F with edges F deleted but all original vertices retained (isolated vertices included). Its dimension is |E(G)\F|−|V(G)|+c(G−F); this follows from the component-wise incidence rank just proved. Thus the true normal rank is exactly the cographic graphic-complement formula

    r_K(F) = |F|−c(G−F)+1,                         (1)

because G connected. This is the cographic matroid of G, derived directly on the actual readout normals, not a surrogate graph.

For a nonempty set S of actual A-side groups let F=E(S), all incident edge roots. Since every edge has exactly one A endpoint, |F|=3|S| even if parallel. Delete F. Each selected A vertex becomes an isolated vertex. Let C be any remaining connected component on retained A\S vertices plus B vertices (including isolated B vertices). Every retained A vertex has ALL its original three incidences internal to its remaining C: no edge of a retained A vertex was deleted by F, since A vertices are distinct and graph is bipartite. At B vertices, deleted original incidences toward S may leave C. The component-level shore degree calculation is exact, including parallel edges:

    #original edges from C to S = 3|B∩C| − 3|(A\S)∩C|.

Because S nonempty and G connected, each such C is a proper nonempty vertex subset with some original edge to S (the only removed edges); therefore this number is a POSITIVE multiple of3, hence at least3. The total across all such components equals 3|S|, so the number of remaining components is ≤|S|. Counting also the isolated selected A vertices gives

    c(G−E(S)) ≤ 2|S|,
    r_K(E(S)) ≥ 3|S|−2|S|+1 = |S|+1.             (2)

For S=∅ use rank0; no extra one is asserted. This proof covers S=all A: the B vertices are then isolated, count t, and r_K total=t+1 as expected. It uses actual bipartite cubic incidences and their physical identities; no girth, expansion or connected induced-subgraph assumption. The extra +1 in (2) is what permits one two-provider exceptional group.

## 3. Readout acquisition by independent transversal / linear matroid intersection

If there are tie groups, for each ACTUAL A group with one even row create one demand slot to choose an edge readout from its own three incident edge labels. We need chosen readouts q_e collectively independent, so we can simultaneously prescribe actual literal truth=1 on the selected even row. Inactive groups have no demand, and zero readout candidates simply cannot be selected.

If there are no ties but the exceptional group v_* exists, create TWO demand slots on that one actual group, each allowed its same set of three root edge labels; all other groups have no demands. More generally the following Hall proof permits one demand per selected A group and an additional demand at at most one of them, although the algorithm's exceptional case does not simultaneously have tie demands.

A ground option is (demand slot, actual incident edge e). Use the partition matroid permitting at most one option from each demand slot; use the linear matroid whose option column is the actual q_e normal (copies parallel). Every subset of demand slots belongs to some set S of distinct A groups and has at most |S|+1 slots (at most |S| if none double). The union of their permitted actual edge options is E(S), whose true readout rank by (2) is ≥|S|+1 for S nonempty. Thus every subset of demand slots has candidate-normal rank at least its size. This is exactly the independent-transversal Hall condition, and it is sufficient by classical two-matroid intersection/Rado theorem. For clarity, apply Edmonds' max-cardinality intersection minmax on the duplicated option ground set: for any subset X of options, partition rank r_partition(X) equals the number of slots represented in X. Every absent slot has all its permitted options in the complement, whose linear rank is at least the number of absent slots by the Hall inequality. Hence r_partition(X)+r_linear(complement)≥number of total slots for every X, proving a common independent set of full demand cardinality. Standard polynomial matroid intersection computes it with actual GF2 independence and partition tests (primary Edmonds, *Matroid Intersection*, 1979, doi:10.1016/S0167-5060(08)70817-3; Lawler algorithm archive https://www2.eecs.berkeley.edu/Pubs/TechRpts/1971/Archive/ERL-m-333.pdf).

The two slots at one group are genuinely different demands, not a single row-provider option: their q columns are independent, so in particular they cannot choose the same actual edge or a parallel/zero readout combination. Then on the actual parity coset the two chosen root-bit values can be prescribed simultaneously along with all other selected readouts. We have not conflated this with the preceding syndrome-basis matroid intersection (which chose at most one option per actual row and spanned H); the present intersection takes PLACE IN K using the actual graph-cographic rank and has no syndrome-basis capacity requirement.

## 4. Nonlinear actual clause backfill

In the ordinary case with one even row per active A group, use its chosen edge readout and force the actual literal of that even row on that root to be true. This is an affine GF2 pin on x0+K with the chosen normal, taking the literal sign into account. All these normals independent by Section 3, so their prescribed truth bits are jointly attainable by Gaussian elimination. Every such even row now has two true literals, hence satisfies OR3. All other actual rows remain odd because the group parity vector p is unchanged, hence are automatically satisfied.

In the exceptional case consider the two actual even signed clauses on v_*'s three edges. Their common original desired parity bit is opposite the chosen p_v. The fixed root parity p_v admits exactly four actual 3-bit root patterns on that support. Each of the two clauses forbids at most ONE of these patterns: its actual all-false literal truth word corresponds to a unique root triple, and for even-row parity that false root triple does lie in this four-point parity fiber. Even if the two clauses identical, the union forbids at most two points. Thus at least two allowed root patterns remain. Enumerate these four true root patterns, choose any allowed one by actual row evaluation. The two chosen cographically independent edge readouts in this group determine two of its root bits; prescribe them according to that allowed pattern. The third bit is determined by the unchanged parity p_v, so the actual three-root pattern matches it exactly, not just pairwise marginals. Gaussian backfill on K preserves all group parities. Both even rows satisfied by the complete picked local menu; all others odd automatically. This is exact constant-size nonlinear recourse, not an assumption that one provider can satisfy two differently signed rows.

Finally verify every actual original source row of the constructed root assignment. The whole process is polynomial: actual support grouping/condition check, graph incidence Gaussian solve, linear-basis readout acquisition, ordinary matroid intersection, constant local enumeration and Gaussian backfill. If the structural premise fails (e.g. mixed parity within B groups), this particular universal theorem does not apply; failure must be reported UNKNOWN for this method, not NO. A more general demand-family matching can still be attempted on a verified chosen parity profile if readout ranks suffice, but no universal statement beyond the stated one-sided uniform family is proved.

## 5. Strict actual controls and escape of prior connected rank obstruction

### 5a. Balanced exact5 connected SAT family formerly rejecting active-syndrome rank

Use any connected simple cubic bipartite G, roots its actual edges. At every A vertex, place complementary signed rows +++ and ---; their desired parity RHS differ. At every B vertex place +--, -+-, --+ (one positive each), which have common even-negative parity RHS b=1. Each physical root occurs in the A pair once positive and once negative, in the B triple once positive and twice negative, hence exactly two positive and three negative occurrences. Actual scopes proper and rows signed distinct. Connected source, potentially arbitrarily high width by choosing a cubic bipartite growing grid-like carrier; this construction does not assert high source girth (duplicate scopes create short incidence cycles).

As shown in the prior active-component theorem's strict negative control, this SAT family has rank A_original=2t−1 (duplicated support rows), d=t+1, rank H=3t+1, the actual H-column matroid connected, syndrome active because each A pair has opposite parity RHS. Thus the earlier full active syndrome-basis condition demands rank 3t+1>d and can never succeed without many dummies. Yet the present algorithm solves EVERY such actual formula by the one-shore Hall inequality. One convenient chosen parity is p_v=1 on every group, whose total XOR over 2t vertices is zero; all A--- rows even and A+++ odd, all B rows odd. For each A force one actual negative literal true on its chosen independently acquired edge root. This is exactly the new chart (no need to find a syndrome basis spanning the 3t+1 active space). A perfect-matching root word is another direct witness in this example, but the algorithm valid for arbitrary signs in the stated family does not assume that particular witness or use a hidden target.

For actual K_{3,3}, example selected provider edge roots can be the cyclic non-diagonal matching (one per A, deletion leaves a 6-cycle connected), so their q normals independent by (1). Choose diagonal matching root word (selected bits1 exactly diagonal), making all these non-diagonal negative providers true. All actual 15 rows satisfied, verified.

### 5b. Exceptional global parity inconsistency control (actual degree5, not sign balanced)

Use actual K_{3,3} edge roots e_{ij}, i,j∈{1,2,3}. At each A_i order roots by j and put two rows (-,+,+) and (-,-,-), whose desired parity RHS both zero. At each B_j order roots by i and put three rows (+,+,+), (-,+,-), (-,-,+), whose desired parity RHS all one. All actual rows proper distinct, each root degree exactly5, but no 2+/3− sign-balance claim for this particular control. There are no A ties and initially Σp=3 (odd), so the all-group preferred parity profile truly inconsistent. Flip p_{A1} to one, leaving p_{A2}=p_{A3}=0 and each B parity1. Now exactly the two A1 rows even.

On fixed A1 root parity1, the four possible triples are 100,010,001,111. False pattern of (-,+,+) is 100, false pattern of (---) is 111. Thus choose 010. Acquire two actual readouts e11,e12 (delete those two edges, remaining K33 connected, so independent q by (1)). Prescribe bits0,1 respectively. An actual backfill is the root matrix

    A1: 0 1 0
    A2: 0 0 0
    A3: 1 0 1.

Its row parity vector matches the prescribed p, each column parity1, exceptional A1 clauses both have truth count2, and every other actual clause is odd and true. This verifies the genuine nonlinear two-readout case, rather than hiding inconsistency under a tie. In the specific sign-balanced all-uniform-A/B subclass global parity inconsistency may be absent by sign-count restrictions; we do not assert otherwise. The universal theorem itself needs no balance assumption, so this is an honest strict actual exceptional example.

### 5c. SAT negative control outside the one-sided uniform premise

Again take simple connected cubic bipartite G. A groups complementary +++/---. At each B group place (++-), (--+), (---), in an ordering of its actual three incident edge roots. These three rows have one positive occurrence per root across the triple (first two roots positive in first row, third positive in second row), and A pair contributes one positive per root. Thus exactly balanced 2+/3− degree5. B groups now have mixed parity RHS (two zeros and one one). Choose a perfect matching of G and order the edge labels at each B so that its matching edge is the first slot (this constructs a fixed SAT control, not a solver assumption). Assign matching-edge roots1, others0. A complementary rows true; in each B group (++-) truth count2, (--+) count1, (---) count2, all true.

For ANY choice of group parity at least one row is even in each A and each B group (their RHS vary). A procedure demanding an independent actual provider in every activated group would require at least 2t readouts, while dim K=t+1<2t for t≥2. Thus the unrestricted two-sided active provider requirement fails even on these true satisfying balanced stocks. This is precisely why the one-shore boundary count or other verifiable rank conditions are needed. Our universal theorem rejects the structural premise and makes no NO inference. It does not rule out other nonlinear repairs or different parity charts.

## 6. Connection to actual native raw parser and limitations

The theorem works on actual signed source rows after a certified source chart is recovered. The earlier actual ranklight raw OR3 selector-role parser and its exact backfill can pass any recovered source fitting this group structure to the present solver, provided the actual grouping into support graph vertex scopes is verified: each distinct scope bundle has the stated multiplicity2 or3, each root occurs in one group of each shore, the resulting actual graph is connected cubic, and all three B RHS bits agree. These conditions are purely actual source incidence/sign checks, mechanical and polynomial. If a parser has renamed/complemented root bits, the literal sign change modifies desired RHS consistently, but equality/difference WITHIN each support's RHS is unchanged because the same root complements affect every row on that scope. Thus the one-sided uniform condition is invariant under the parser's representative signs (and on actual degree5 no one-use root/slack ambiguities).

Valid source solution backfills the raw exact-one rows via that earlier verifier; source parser not guaranteed on arbitrary raw highgirth. Alternatively the actual original positive compiler builds a native highRAWgirth structural family from these source words, but this note makes no new random repair, gap or parser acceptance claim. These sources are deliberately tractable special structures, not hardness reductions. The cographic rank identity, independent-transversal and parity solve are known mathematical ingredients; their exact combination with actual one-sided grouped OR3 clauses and an exceptional two-row nonlinear menu is the new constructive chart result. No arbitrary NP solver or proof lower asserted. Independent audit requested.
