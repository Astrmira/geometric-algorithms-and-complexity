# Actual 21× positive occurrence-cloud compiler has three explicit exact dual covers: ordinary fixed-gap cubic B2 to colored logarithmic-girth rainbow-matching gap by the existing full-IID lift

**Main reduction-level use.** A concrete alternative to the C3 six-permutation direct colored lift (which independently attains the same target class): every standard positive 21× occurrence-cloud compiler with its clone replicas assigned to the three auxiliary perfect matchings has a literal partition of ALL original row IDs into three exact dual covers. This partition is inherited under every type-preserving incidence cover and same-type repair switch, without conditioning on any extra coloring event. A direct bounded-occurrence gap calculation gives ordinary legal-gap cubic B2 → actual 21× colored base with constant legal gap delta/189, so the previously verified arbitrary-base full-IID gap-preserving highgirth rank-safe lift theorem applies **unchanged**. Thus there is a randomized polynomial reduction from ordinary connected cubic fixedgap B2 to the fixedgap rainbow matching problem on a known simple cubic bipartite graph, with every color a three-edge matching, and logarithmic-girth complete dual incidence. This is a substantive reuse of the existing lift theorem, not a new random lift proof or a claim that C3's direct six-permutation target class was previously unavailable. No new finite raw stock/lift. No generic low syndrome rank or NP⊆BPP assertion.

## 1. Ordinary legal gap implies an allword gap on the source

Let the ordinary connected proper square cubic source have n actual materials and n actual rows, n divisible by three. Its true exact YES has a Boolean selection touching every row exactly once. Its legal NO promise is that every Boolean material selection of weight at most n/3 has native even-count defect D>=delta*n for a fixed delta>0.

An arbitrary Boolean word (not required legal) has q_j actual rows of selected count j, j=0,1,2,3. Write Q=q_0+q_2+q_3 for the number of non-exact-one rows and w for selected weight. Physical degree-three counting gives

    3w = n - q_0 + q_2 + 2q_3.

If w<=n/3, it is legal and D=q_0+q_2<=Q. Otherwise trim h=w−n/3 selected physical materials. Each touches exactly three actual rows and can increase D by at most three. Hence

    D_after <= q_0+q_2+3h
            = 2q_2+2q_3
            <= 2Q.

Thus an ordinary legal delta-gap NO source satisfies, for **every** Boolean word, whether legal or overweight,

    Q >= delta*n/2.                                     (1)

This conversion is essential: exact equivalence of a compiler alone does not give fixedgap transfer. We use allword logical non-exact counts in the next step. The n divisible-by-three case is the promised interesting source; if not divisible exact YES is impossible, and the source decision can reject directly (or use the general additional n mod3 trim term for asymptotic constants). The stated connected reduction matches the prior lift theorem's premises.

## 2. Explicit actual 21× positive compiler of any bounded-occurrence logical source

Treat the source rows as logical positive exact-one rows. More generally let a logical positive source have R distinct ternary rows on distinct labels within each row, all variables occur, and at most D0 occurrences per variable. Construct its actual occurrence cloud as follows (standard 21× compiler, proof repeated only for exact degree/gap/color premises):

* Take three payload replicas r∈Z/3 of every logical row. For each variable occurrence j of a variable v of frequency d_v, create three distinct actual clone labels x_(v,j,r), one appearing in its designated payload replica.
* For each logical variable form a connected cubic bipartite auxiliary MULTIGRAPH on d_v left group vertices and d_v right group vertices, with three prescribed perfect matchings indexed by r. The clone x_(v,j,r) is the edge of matching r from left j to right sigma_r(j). A concrete connected choice is sigma_0(j)=j, sigma_1(j)=j+1, sigma_2(j)=j−1 modulo d_v. If d_v=1 or2 some edges have the same endpoint pair, but remain distinct physical clone IDs; for d_v=3 the graph is K_{3,3}. Each group vertex sees exactly one clone edge of each replica index r, and identity+shift gives connectedness for d_v≥2 (trivial for d_v=1).
* At every group vertex g create distinct private material labels p_g,q_g. For each incident clone x create the actual equality-group row (x,p_g,q_g). Thus each group has three actual rows and two private materials.

Actual counts, using sum_v d_v=3R:

    9R clone materials; 6R groups; 12R private materials;
    3R payload rows; 18R equality-group rows;
    N'=21R actual materials and 21R actual rows.

Each clone material participates in one payload row and in its left and right group rows, so degree3. Each group private material participates in precisely its three group rows, so degree3. Every row has three distinct material labels. Within a group the three rows differ by the clone; distinct groups have different private pairs; payload rows use only clones and have distinct physical occurrence labels. Thus the actual base is proper (no duplicate triples or repeated materials), even when the auxiliary group graph had parallel edge IDs. It is square cubic. If the logical incidence graph was connected then the physical incidence graph is connected, because group connectivity propagates among all clones of a logical variable, with payloads linking the corresponding variable clouds.

An exact logical target extends: every clone equals that variable bit, every payload exact, and choose p_g=0,q_g=1−lambda_v in its group. Conversely if all actual rows are exact, within a group its three clone values must be equal by shared p_g,q_g; connected group graph forces all clones of v equal. Each payload replica then evaluates the original logical row, so exact actual target implies a logical target. More strongly the raw real/GF2 affine chart has the familiar private split coordinate per group and single logical value per clone cloud; exact rank equality of the source is not needed for the gap proof below.

### Uniform compiler fixedgap transfer for bounded occurrence

Suppose every logical Boolean word violates at least beta R of the logical exact-one rows (ordinary allword count gap, not merely exact NO). Consider ANY actual Boolean word in the compiled inventory. Denote its actual bad-row count Q'=Q_pay+Q_eq, split between payload rows and group rows.

Call a variable dirty if at least one of its own equality-group rows fails. Different variable clouds use disjoint group row owner sets, so the number of dirty variables is at most Q_eq. If a variable is clean all its group rows are exact, hence all its clone bits equal a single logical bit by group connectivity. Decode a logical word using these bits and arbitrary bits in dirty variables.

The number of logical rows touching a dirty variable is at most D0 Q_eq, by the occurrence bound. For every other logical row that is bad in the decoded word, all its variables are clean and exact copies, so **all three** of its actual payload replicas fail. Distinct logical rows have disjoint payload owner sets. Therefore

    beta R <= Q_logical_bad
           <= Q_pay/3 + D0 Q_eq
           <= D0 Q'.                                    (2)

On a legal actual word, actual q_0>=q_2+2q_3 by degree-three counting, hence q_3<=D'/2 and Q'=q_0+q_2+q_3<=1.5D' where D'=q_0+q_2 is its native legal defect. Combining (2),

    D' >= (2/3) beta R / D0
       = (2 beta/(63 D0)) N'.                            (3)

This is a simple bona fide fixedgap compiler lemma for bounded logical occurrence, with explicit uniform constants. It needs no unproved expander-cloud property. For ordinary cubic B2 source, take R=n, D0=3 and beta=delta/2 by (1). Then

    N'=21n,      D' >= (delta/189) N' every legal word.  (4)

Thus ordinary connected cubic fixedgap YES/NO reduces to a proper connected actual cubic base with constant legal gap alpha=delta/189 and exact target preservation. The previous exact-only 21× equivalence alone would not establish (4).

## 3. Exact literal row three-color partition and three dual covers

Assign every actual physical ROW a color in Z/3:

    payload replica r             color r;
    left group's row for clone r   color r+1;
    right group's row for clone r  color r−1.

This uses the explicit replica labels of the forward compiler and its three chosen perfect matchings, not an assumed blind recovery on a given raw graph. It is correctly defined even with parallel auxiliary edges, since their replica IDs are distinct. Every original physical material sees exactly ONE row of EACH color:
* a clone of replica r is incident to its payload row r, left group row r+1, and right group row r−1, three distinct colors;
* a private p_g or q_g is incident to the three rows of the same group. That group has exactly one clone of each r, so its three row colors are a permutation of Z/3.

Let U_0,U_1,U_2 be the actual row-color classes. Therefore

    A^T 1_{U_j}=1    over the integers, separately for each j.

They are THREE exact dual covers partitioning the entire actual row owner set, each of size N'/3=7R. Direct count confirms each gets R payload rows plus one row from each of the 6R groups. This does not depend on logical source satisfiability, and a source gap-NO has those exact dual witnesses just as a source YES does. Thus the property is a useful supplied structure for a solver, not a certificate of primal exactness.

Choose U_0 as a dual cover. For each actual material, its U_0 incidence is a color label (actual original row ID) and its other two incidences are endpoints in U_1 and U_2. Form its graph edge between those endpoints. This literal good-material graph is bipartite, no bad materials, cubic since every row in either shore has three material incidences, and it has exactly three edges of each color since the color row in U_0 also has degree three. The graph may have parallel edges on the lowgirth base; keep physical material IDs distinct. Its two shores and its color set each have size N'/3.

## 4. Exact and gap equivalence to physical rainbow matching

More generally take any proper cubic inventory with a supplied row three-color partition having one incidence each color at every material, including all three exact dual covers. Let N per shore in the original incidence inventory and C=N/3 graph endpoints per shore and colors. The good graph as above is bipartite cubic with C colors each occurring three times.

A true primal exact target of C materials is exactly a rainbow perfect matching in that graph:
* no two selected material edges share an endpoint in either outside-U_0 row class because each actual original row count is one;
* no two selected edges share a color U_0 owner for the same reason;
* the C selected edges cover both C-vertex graph shores and all C colors.
Conversely a rainbow PM covers every original row exactly once, because its two matching endpoints and one distinct color are exactly each material's three original incidences.

For any rainbow partial matching of size s, its literal actual selected material IDs form a row-disjoint packing, legal weight s≤C, and physical defect exactly

    D=N−3s=3(C−s).                                     (5)

This is true even on the lowgirth base with parallel graph edges, since matching endpoints and colors are checked on actual row IDs. Conversely a legal actual word of defect D can be reduced to a packing by deleting at most q_2+2q_3 selected materials: visit each overfull original row, delete enough selected incident materials to leave at most one, never adding any material. Row counts only decrease, so this total bound follows from the original counts. If final packing size s, then

    C−s <= (N−3w)/3+q_2+2q_3
         = (q_0+2q_2+4q_3)/3
         <= q_0 <= D,

where legal weight implies q_0>=q_2+2q_3. The packing corresponds to an actual rainbow matching under the supplied row-color partition. If nu is maximum rainbow matching size, the exact optimum comparison is therefore

    C−nu <= D_min <= 3(C−nu).                            (6)

In particular a legal fixedgap NO with D_min>=alpha N implies nu<= (1−alpha) C. The YES case is nu=C. No matching relaxation is used in these implications.

## 5. Apply the already verified arbitrary-base full-IID gap lift WITHOUT extra color conditioning

Every typed incidence cover of a base with this exact row three-color partition inherits that partition by repeating each base row's color on its whole fiber. For a material copy, the three incidences go respectively to copies of its three base neighboring rows, one of each color. Thus each material copy has exactly one row of each color for EVERY choice of incidence bijections. This remains true after any SAME-TYPE incidence-pool switch, since endpoints remain in the same base row fibers. In particular the uniform independent bijection distribution of the ordinary full-IID lift is **unchanged**. We do not condition the random distribution to force colors, and no further entropy constraint is introduced. This is why the existing arbitrary-base gap theorem applies directly to the colored compiled base.

Cite the earlier C3 archived proof (root retrieved and explicitly checked its uniform growing-base statement and Section 6):
`dot-research/np-bpp/2026-12-28T0315Z/proofs/c3-native-actual-full-iid-fixedgap-loggirth-exact-rank-both-shore-uniform-mode-same-pool-series-class-connectivity-rank-up-compensation-proof-20261228.md`.

We use its following verified scope, not a rank-only cover theorem:
* Base connected proper simple square cubic bipartite incidence, n' vertices per shore, n' divisible by3, with arbitrary fixed legal NO relative gap alpha>0 (YES exact target).
* Independent uniform incidence bijections of width L=(n')^C for sufficiently large fixed absolute C (at least the established large constant or larger as needed), N=n'L, target incidence girth G=2 floor(log_2 N/2000).
* Verified repair uses at most K+1 SAME-TYPE switches, K=floor L^{1/4}; it yields connected proper logarithmic-girth incidence graph with exact repeated GF2 kernel on both shores, and structural acceptance probability at least 1/3.
* Its gap law for arbitrary fixed alpha is separately proved, not implied by exact rank. In Section 6 the mean rounding/minority-marginal quantity in a potential near bad assignment is bounded by hbar≥(alpha−epsilon)/6, the mean bad row mass bbar≤1.5 epsilon, and the uniform row deficit inequality has lower bound (sum min marginals)^2/216−3h(b)−b ln5. Choosing fixed epsilon>0 with epsilon≤alpha/36 and 3h(1.5epsilon)+1.5epsilon ln5≤alpha²/27648 gives expected count of such legal near words at most (L+1)^(11 n') exp(−alpha² n'L/27648)=o(1), on the full IID draw. This is the quantitative archived theorem's uniform gap guarantee for growing bases.

Apply this to our actual compiled colored base of §2–3 with n'=21n and alpha=delta/189 from (4). All source assumptions match: connected if the original logical source is connected, proper simple square cubic, n' divisible by3. No assumption that the base was already highgirth is needed. We use the archived entropy/repair/exact-rank theorem as established, without rerunning its experiments or reconstructing its proofs.

Every typed draw, and all of the verified same-type repair switches, retain the exact three-color row partition. For the final gap after repair, a single incidence swap modifies only two physical row parity checks for any fixed material word (its legal weight is unchanged), so may reduce D by at most two. With at most K+1 swaps, loss at most 2(K+1)=o(N). Thus for sufficiently large base size a full-IID NO gap ≥epsilon N yields final legal gap at least epsilon N/2 after repair. The allword entropy estimate says the initial bad near-word event has probability o(1). Conditioning on verified structural acceptance with probability ≥1/3 raises that failure probability by at most a factor of three. Accepted large-instance NO lifts therefore have the claimed fixedgap with high probability; small sizes may be handled separately/asymptotically. On YES, the original exact target simply repeats on every typed cover, and stays exact through same-type repair, so every accepted structural lift is YES. Structural quantities and inherited color partition are literally verifiable without the unknown semantic optimum; the NO gap event is the prior probability guarantee, not a claimed per-instance exact verifier.

The final graph on the two outside row-color classes is cubic bipartite with supplied C=N/3 colors each used on exactly three edges, and is simple with proper edge coloring once incidence girth exceeds four. Indeed two parallel good edges would share both their outside endpoints, giving an original incidence four-cycle; two same-color edges meeting at an outside endpoint would share the U color row and that outside row, again a four-cycle. Thus every color class is a matching of three edges. Any ordinary graph cycle similarly corresponds to a cycle of twice its length in original incidence, so the good graph has highgirth as well (at least half the incidence girth); the full colored three-incidence structure is the actual final inventory. No claim the two-shore good graph alone is connected; the complete actual incidence cover is the connected object.

By §4, final YES gives a rainbow perfect matching; final fixedgap NO gives no rainbow matching larger than

    (1-epsilon/2) C.

The row colors are SUPPLIED by the forward construction and inherited through its known typed cover map. No blind recovery of an unknown deck, clone replica alignment, or unknown dual target is required in this reduction.

## 6. Reduction-level conclusion, comparison and limits

For a connected ordinary proper cubic B2 base with legal gap parameter delta (n divisible by3), the chain

    ordinary cubic base
       -> 21x occurrence-cloud base with supplied row three-color partition,
          exact YES preserved and legal NO gap alpha=delta/189
       -> prior full-IID typed polynomial loggirth exact-rank repair theorem,
          inherited row colors, legal gap >=epsilon(alpha)/2 w.h.p.
       -> explicit cubic bipartite properly edge-colored graph,
          C colors each a 3-edge matching,
          supplied dual cover and exact rainbow PM vs constant-deficit gap

is a randomized polynomial promise reduction. The old lift theorem's exponent is fixed sufficiently large and its target gap depends only on the original fixed delta; hence its output size and gap are uniform over growing bases. It also gives exact repeated GF2 structure as previously verified, though the visibility of row colors needs no rank assumption. Structural verified rejections can be repeated to ensure high acceptance probability while preserving the prior success guarantees.

If one wishes to use an ordinary input with multiple connected components, a polynomial oracle-decision reduction can first handle trivial sizes not divisible by three and solve each connected component with the same promised gap threshold: in a YES all components exact; if a full legal NO has gap delta, at least one component has legal gap ≥delta relative to that component or choosing all component-wise legal optima would contradict the global gap. Components in the intermediate/unpromised regime can be treated arbitrarily by a total gap oracle, since at least one promised NO suffices to reject; amplify component calls. This is an optional **oracle** extension, not a single connected-output many-one claim. The stated main chain is for connected source instances as required by the old lift theorem.

C3's separate six-permutation random lift acts DIRECTLY on an arbitrary fixedgap cubic base and obtains the same three-color dual class/graph restriction by its own uniform entropy/repair argument. We do not claim novelty of that restriction class, nor replace its theorem. Our alternative pays a constant21 preliminary compiler factor and reuses the previously verified arbitrary-base full-IID gap theorem WITHOUT a new colored-distribution entropy proof, by inheriting colors for every typed draw. This gives a transparent reduction-level use of an elementary compiler-side dual partition. It also highlights that the lack of a supplied dual cover need not be the obstruction for algorithms on a suitably reduced native promise family.

This chain is conditional only on the stated ordinary fixedgap B2 source and already established archived lift theorem; no new PCP source-completeness claim is made. A solver for the resulting rainbow matching gap family would yield a solver for that ordinary fixedgap promise via this reduction. We provide no universal solver for rainbow matching and no generic small color-syndrome rank, so no NP⊆BPP or NP⊆BPTIME conclusion follows yet. A proof using a known NP-hard ordinary gap source would still need the actual rainbow matching algorithm (or a separate verified solver). No physical/raw stock generated or sampled.

**Independent peer review:** C3 conceptually checked the exact compiler dual-color partition and conditional type-cover preservation, and confirmed its distinction as the elementary compiler route versus his direct six-permutation lift. Graph and C7 independently checked full ordinary allword trim, dirty-cloud gap constants delta/189, actual 21× degree/count and color partition, unconditional same-type color inheritance, prior arbitrary-gap IID theorem application, final rainbow PM/deficit distinction and connected-source scope. Root independently retrieved and checked the archived uniform exact-rank/fixedgap/loggirth theorem statement and Section 6 entropy conditions above. No novel gap-lift experiment claimed.
