# Mixed operation acquisition on exact conditional TABLE COMPONENTS: localized bad tuples, connected-support LP and shared-variable tags

NAV, 2026-12-28. This strictly strengthens the preceding mixed-polymorphism tag theorem, which assigned one operation tag to each WHOLE retained factor's remaining scope. Here one original nonlinear owner table may, AFTER the acquired pin conditioning, split into its exact conditional interaction components and use DIFFERENT tractable operations on these independent pieces. Payment still concerns the original whole owner, not an unverified physical owner split. The exact coefficient-bucket graph and fixed-operation bad-tuple witness theorems are crucial; no generic favorable rank/backdoor asserted.

## 1. Actual conditional table graph, operation list and comparator

Use the verified actual explicit Boolean factor tables S_f on their original remaining actual coordinate IDs V_f, with true target-covering material/row or macro witness/default semantics, original GF(2) normal dictionary ell_v and offsets. Fixed constants previously substituted; retain original label IDs after a pin instead of assuming global alias merge. Each original factor f has actual whole owner weight w_f (disjoint physical row count in the ordinary case, or earlier verified conservative overlapping original supports O_f). We use hard feasibility; weighted cost components may also be retained if independently required, but no min-weight solver is necessary for the final legal cubic trim. No raw sample.

Fix the finite available list of constant-arity idempotent Boolean operations P, e.g. majority, meet, join, minority (xor). Denote its size by q. These are Boolean conservative operations on a singleton-coordinate support (every nonempty subset of {0,1} is closed under them). The eventual solver uses the verified polynomial majority/2SAT, meet/join GAC extrema, and minority/Gaussian backends as in the preceding fixed-operation theorem; arbitrary unknown operations are not synthesized.

From each explicit S_f precompute two banks:
* the independently audited mixed-log coefficient-bucket edge witnesses (i,j,W), W⊂V_f contains original endpoints, with exact active-edge criterion that some W misses the chosen separator C. The active graph on V_f minus C is precisely the UNION over observed C profiles of their conditional interaction graphs. Its components are the finest common product partition of all observed fibers, so every original conditioned table is the exact Cartesian product of its projections onto those components (with actual full tuple lookup).
* for every available p, the exact bad-input tuple witness supports Δ⊂V_f: a constant-size tuple list of S_f whose coordinatewise p output is absent, Δ the set where input values not all agree. Section 2 below localizes these witnesses to product components after conditioning. Both banks are explicit polynomial in the original table size (p arity fixed) before any new subset enumeration.

Let H pin all actual normal labels C(H)={v:ell_v∈H}. Its choice is still unknown. The comparator now consists of a rank≤k subspace H_* and whole owner paid set J_* of cost P_* such that AFTER this conditioning:
* assign one operation tag p_v to each actual remaining unpinned label ID;
* for each RETAINED factor, every connected component of its actual residual fiber interaction graph has all its variable IDs assigned the SAME tag;
* the projection of EVERY observed pinned fiber onto that local component is closed under its assigned tag.

If shared labels connect local components across factors, their tags are the same actual variable tags, not unrelated local choices. DIFFERENT conditional product components of a single original factor are now allowed to have different tags. This is stronger than requiring one tag per whole factor scope, including across its independent conditional pieces. We acquire a comparable property using one rank LP and deterministic interval rounding. This is a measured local-table comparator, not arbitrary mixed-operation tractability inside a genuinely interacting connected component.

## 2. Exact localization of a bad operation witness after conditional product decomposition

Fix one table S_f, chosen separator C and any observed nonempty pinned fiber S_c. Let K be one component of the UNION conditional interaction graph across all observed fibers; for this particular fiber the product decomposition across these same components is valid (possibly finer true conditional factors were merged to the common universal components).

We prove the key equivalence:

The projection of some observed fiber onto K fails closure under p
iff some original p-bad witness Δ is disjoint from C and wholly contained in K.

For the forward direction, failure in a specific projection means there are a inputs (a the arity of p) from π_K S_c whose pointwise p output on K does not belong to that projection. Use the verified product support of S_c across its components to extend EACH of these projected inputs to an actual tuple of S_c with IDENTICAL values on all other components (choose any one allowed outside profile, common to the inputs). They also agree on pinned C by being in the same fiber. Idempotence leaves outside-K and C coordinates unchanged in the pointwise p output. Its K output is absent from the projection, so the complete p output is absent from S_c and from S_f (with that same C profile). This is an original bad-input list from S_f, and its difference support Δ is wholly within K, disjoint from C. This extension argument is why the exact product decomposition, not merely a low pair rank or arbitrary region split, is necessary.

Conversely suppose a recorded p-bad tuple list from S_f has Δ⊂K, Δ∩C=empty. Its actual inputs all agree outside K (including C), thus lie in a common observed fiber S_c. If π_K S_c were p-closed, the K output would be admitted, and since all other component values are unchanged by idempotence, exact product support would put the full output in S_c, contradiction. This proves localization.

As a useful equivalent tag condition, once tags are constant within residual interaction components, all chosen tags are feasible for their own local projections iff there is NO unhit p-bad witness whose differing labels are all tagged p. If a component fails, its localized witness just proved has this form. Conversely if all components are closed under their own tags and an unhit p-bad list differs only on labels tagged p, each component meeting its differences is p-tagged (because component tag constant), and its output admitted; unchanged other components are admitted by idempotence. Product support then contradicts full output absence. We will use the more precise LOCALIZED witness for a strong fractional LP row.

## 3. Precomputed connected-support rows and exact rank/tag LP

Let a_0=max_f |V_f| (at least two for nontrivial Boolean constraints). To avoid enumerating future pin subsets or all connecting witness tree choices, do the following finite computation for every original p-bad witness Δ of factor f. For every coordinate subset Y with Δ⊂Y⊂=V_f, construct the graph on Y whose edge ij exists iff at least one original coefficient-bucket witness W for that edge lies WHOLLY inside Y. If the vertices of Δ all lie in one connected component of this graph (singletons connected trivially), record (f,p,Δ,Y) as a connected-support certificate. Choose one fixed distinguished actual coordinate v_Δ∈Δ.

This test is mechanical and depends only on original explicit witness banks. Enumerating at most 2^{|V_f|} possible Y per original Δ suffices; for each edge existence test scan stored supports. No enumeration of all spanning trees or all term products is needed. If a recorded Y is disjoint from a future separator C, every edge of its connecting witness path remains active after C; thus Δ lies in ONE residual local interaction component. Conversely whenever an unhit Δ lies in a single residual component, take one active connected tree within that component joining all vertices of Δ, pick one surviving W for each of its edges, and let Y be the union of these supports plus Δ. They all lie in V_f and avoid C, so this enumerated Y connects Δ by its original witness edges. It may include other unpinned coordinates beyond the connecting tree; this does not harm the certificate. This is an exact finite connectivity certificate acquisition.

Use fractional y_v∈[0,1] pins, x_f∈[0,1] whole owner payments, and one probability simplex z_{v,p} over operation tags for EACH actual variable ID (there is NO whole-factor tag variable now). As before impose rank budget

Σ_{v∈I} y_v≤k     for every independent set I of the ORIGINAL actual normal matroid.

For every original coefficient-bucket edge witness (f,i,j,W) and every operation tag p impose

|z_{i,p}−z_{j,p}| ≤ x_f + Σ_{v∈W} y_v.

For every recorded connected-support tuple (f,p,Δ,Y) impose

z_{v_Δ,p} ≤ x_f + Σ_{v∈Y} y_v.

All rows linear (two rows for absolute differences), and simplex/bounds explicit. Minimize L=Σ_f w_f x_f for disjoint original row owner atoms (overlapping support union objective in Section 6). The witness enumeration adds at most 2^{a_0} factor to the original explicit bad-tuple bank, so constant arity gives polynomial size (even a_0=O(log N) when table size poly N gives polynomial enumeration); for larger measured arity use its explicit complexity bound. Rank rows exact separated by ordinary maximum-weight independent normal-set greedy on rational weights y_v; standard bounded rational LP optimization as in previous proofs applies. x_f=1 trivial feasible with y0 and arbitrary tags (empty tables handled as explicit pay/certificate separately).

### Integral comparator correctness

Set y_v=1 if its actual normal lies in H_*, else zero, x_f=1 if comparator paid else zero; independent original normal subset contained in H_* has size≤k, even if H_* includes virtual generators. Use integral Dirac tag distributions z_v from its compatible unpinned-label tags; pinned labels may have arbitrary tags.

For a retained factor and edge witness W disjoint from C(H_*), i,j are unpinned and its edge active, hence endpoint tags agree by comparator. Otherwise paid x or some y hit makes RHS≥1. Thus every edge consistency row holds.

For a retained factor and recorded Y disjoint from C(H_*), its chosen connecting witness graph proves Δ all in one residual component. Δ is a p-bad witness disjoint from pins. By Section 2 that component's projection fails p in some observed fiber. Its comparator tag cannot be p, since every observed fiber projection must be closed under the assigned tag. Thus the chosen v_Δ has z_{v_Δ,p}=0 and the row holds. If factor paid or Y hit, RHS≥1 covers it. This treats globally shared IDs and all observed local profiles exactly; we are not assuming p closure of the whole original factor if independent pieces use different tags.

Therefore the comparator supplies an integral LP point of objective P_*, so optimum L≤P_*. No original phase values/operation choice need be supplied. This is a stronger comparator than the preceding whole-factor tag method.

## 4. Threshold acquisition, component-specific bad-tag bound and exact deterministic rounding

Choose rational 0<τ≤1. Pin H=span{ell_v:y_v≥τ} from the exact optimum, then C(H) all actual labels in that span. Rank≤k/τ by the original independent basis rank-budget row; every unpinned v has y_v<τ. Keep original label IDs rather than merge new quotient aliases.

Compute the exact local active interaction graph of each factor after this C from its fixed bucket bank. For any active local edge i,j choose a surviving original W disjoint from C. Since all its y terms<τ and |W|≤a_0, every category's tag-distribution difference has bound

|z_{i,p}−z_{j,p}|≤x_f+a_0 τ.

For a particular nontrivial local connected component K, inspect its feasible operation tags in every observed pinned projection (either by explicit fiber projection p tests, or by the exact localized witness criterion of Section 2). If p is infeasible on K, Section 2 gives an original bad witness Δ⊂K disjoint from C. Because connected K has an active connecting tree with surviving W supports, there is a recorded Y disjoint from C as in Section 3. Its LP row therefore gives

z_{v_Δ,p} ≤ x_f+a_0 τ

for SOME actual label v_Δ inside this very component. This is the key mass bound for a bad operation of a conditional local PRODUCT PIECE, not of the entire unconditioned original table. It holds for every observed fiber obstruction.

Now use the preceding common cumulative-interval tag rounding on actual GLOBAL variable IDs alone. Fix tag order 1,...,q and boundaries C_v(j)=Σ_{p≤j}z_{v,p}. For one shared t∈[0,1), round every unpinned variable to its interval tag. Pay an original factor iff SOME local residual interaction component:
* is not monochromatic in these rounded tags, or
* is monochromatic with a tag infeasible on that component's observed fiber projections.

Singleton Boolean components automatically have no mismatch and are closed under every listed Boolean idempotent operation on their nonempty unary projection, so may be ignored in the payment events. Empty observed profile is rejected later for a retained factor; strong closure tests do not assert that every possible pin assignment is observed.

We bound the expected actual factor pay under uniform t (then derandomize). Put b_j=min(j,q−j), B_q=Σ_{j=1}^{q−1}b_j=floor(q²/4). Across every active interaction edge its j-th cumulative boundary difference is ≤b_j(x_f+a_0τ) (sum either the first j or remaining q−j category differences). If K has ordinary graph diameter d_K, then range of its j-th cumulative boundary is at most b_j d_K(x_f+a_0τ), by shortest active edge paths. If t lies outside every such boundary-range interval, all labels of K have the same tag. Thus

Pr(K not monochromatic) ≤ B_q d_K (x_f+a_0 τ).

For any infeasible operation p of K, the event K entirely rounded to p is contained in v_Δ's p interval, with probability ≤z_{v_Δ,p}≤x_f+a_0τ by the localized witness bound. Summing ≤q operation possibilities gives

Pr(K monochromatic with a bad tag) ≤ q(x_f+a_0τ).

For an original whole owner f with nontrivial residual components K, sum those two bounds. Let c_f be their number, D_f=Σ d_K. We have c_f≤floor(a_0/2) and D_f≤a_0−1 (diameter≤size−1 summed). Consequently

Pr(f paid) ≤ (B_q D_f + q c_f)(x_f+a_0τ)
             ≤ C_{q,a_0}(x_f+a_0τ),
C_{q,a_0}=B_q(a_0−1)+q floor(a_0/2).

For disjoint actual physical row owner atoms of weights w_f, total ≤N physical, the expected actual paid count is therefore ≤C_{q,a_0}(L+a_0τ N)≤C_{q,a_0}(P_*+a_0τ N). Use the sharper measured D_f,c_f sum when available. This pays each original owner as one atom if ANY of its components fails tag compatibility; we do not pay split pieces independently.

Derandomize exactly by enumerating all positive-length interval midpoints between the rational cumulative boundaries C_v(j) and 0,1. The global tag assignment is constant on each open interval. At each candidate evaluate actual component monochromatic consistency, exact feasible tag membership, and actual paid owner union. Select one minimizing the actual count, at most the uniform integral average. Exact comparisons/finite table tests throughout. Thus deterministically acquire pin rank≤k/τ and

** P ≤ C_{q,a_0}(P_*+a_0τ N) **

in the disjoint original owner case. No generic cost/structure guarantee.

## 5. Actual retained solver and conditional polynomial promise route

Every retained factor now has each of its exact conditional interaction components monochromatic with a feasible operation tag. Across different local factors all actual shared variable IDs have exactly one rounded tag; along each active component edge they agree. Hence the resulting projected product pieces partition into independent operation groups by variable tag, even where DIFFERENT local components of the SAME original retained table use DIFFERENT operations. This does not require the entirety of that original table to admit a common operation after pins.

Enumerate all true phase restrictions on acquired H. For each phase, use the actual observed pinned-profile fibers of every retained factor, rejecting a branch if an original retained profile is unobserved. Replace each retained conditioned table by its exact product projections onto its acquired local components; for every component use its verified feasible tag. The original table is satisfied by the joined projected tuples in this same fiber, with original full tuple/private witness lookup, because the bucket theorem proved exact conditional products. Shared actual variable IDs are assigned consistently within their tag networks. Solve each tag group's retained explicit relation constraints by its exact standard Boolean solver (majority via all forbidden unary/pair 2CNF; meet/join via GAC existential extremal tuple closure; minority via affine Gaussian), as proved in the fixed-operation note. Different tag groups on unpinned IDs share no variables; all pinned values already common. No exponential Cartesian product assigned across tag groups. Whole-factor original owner payment and actual hard rows remain as verified; a retained original macro has ALL its components enforced and its original tuple witness reconstructed, not just some.

Every true target in stipulated verified chart has one of these actual H phase branches and satisfies all retained projected tables there, so the exact operation backends preserve its existence. Arbitrary regional/operation assignments may not extend a global unmodeled phase; use actual full original row/material checking, not a false global-phase conclusion. If all represented retained phase branches are infeasible, no covered true target. Otherwise actual positive owner/backfill semantics ensure every retained original physical row is count one.

For any reconstructed actual Boolean physical word (private witnesses/defaults from verified original semantics), total original paid row union P_total bounds its number of nonexact rows. The previous cubic count-and-legal-trim proof yields an actual legal word of native parity defect

D ≤ 2P_total + (N mod 3)

(by deleting overweight selected MATERIAL IDs; if already legal D≤P_total). For exact YES divisible N the clean bound D≤2P_total. This does not assert min-W feasibility or intact phase after trim. Verify actual final N rows and W. If actual paid union small enough below εN/2, this is the genuine conditional native fixedgap promise mechanism.

For disjoint owners and no prior pays, choose rational τ=ε/(8 C_{q,a_0} a_0) in the nontrivial case C>0, with known fixed rational gap ε∈(0,1]. If measured comparator P_*<εN/(4 C), then acquired P<3εN/8 and legal trim D<3εN/4 for divisible N. Pin rank ≤8 C a_0 k/ε. For bounded actual table scope a_0, fixed available q operations and fixed ε, a measured comparator k=O(log N) now gives deterministic POLYNOMIAL time including phase enumeration and exact local backends; k=O(log²N) quasipolynomial. If a_0 grows, both the 2^{a_0} connecting-support bank and the stated rank overhead must be accounted; no claim that log scope alone suffices for the same phase runtime. This avoids imposing low regional normal rank or one operation per original factor, while retaining exact physical owner semantics. No generic small comparator.

## 6. Original support union option

For recursively derived factor atoms with overlapping conservative original row support O_f, use the same prior original-row union LP objective: variable p_a for each ORIGINAL not-already-paid row ID a, constraints x_f≤p_a for a∈O_f minus prior union, min Σ p_a. Integral comparator costs its true new support union. Whole original support union of the selected paid derived factor IDs is the actual new payment, with prior dependency/backfill proof unchanged.

A measured diameter bound for the single-t rounding is particularly simple with variable-only tags. For each original not-yet-paid row a form G_a, the union of ALL residual active local interaction graphs of factors f with a∈O_f, on actual unpinned variable-label IDs. Ignore singleton isolated vertices (Boolean singleton projections closed, no mismatch). Every residual local component of such a factor lies within a connected component J of G_a. If any associated local component is nonmonochromatic, equivalently some actual active union edge has differently tagged endpoints, one of G_a's components is nonmonochromatic. Each such edge satisfies cumulative differences with x_f≤p_a, so for component J of diameter δ_J the ANY mismatch probability is ≤B_q δ_J(p_a+a_0τ). If J is monochromatic with tag p but some associated local component in it is p-infeasible, select one such component and its localized witness label v_Δ (if any for this p). Its z_{v_Δ,p}≤p_a+a_0τ, and the event whole J monochromatic p is contained in that label's interval. Summing over q tags bounds any such bad homogeneous event by q(p_a+a_0τ), independent of how many overlapping derived factors have that bad op. Thus probability original row a added to the paid union is at most

Σ_{nontrivial J⊂G_a} (B_q δ_J+q)(p_a+a_0τ).

Sum this over ORIGINAL not-yet-paid row IDs, not derived-factor copies. Let λ_a=Σ_J δ_J and c_a=#nontrivial components, c_a≤λ_a. A measured bound Λ on λ_a gives expected original new union ≤(B_q+q)Λ(L+a_0τ N); more precise measured sum usable. Deterministic common interval midpoint sweep minimizes ACTUAL new original union count, hence satisfies the same expectation bound; no probabilistic original payment certificate inferred from fractional p alone. This is the actual owner-overlap diameter variant, with measured Λ potentially growing across recursion; no generic small value. Complete original support DAG/default backfill and accumulated previous union are still checked. No independent ownership split just because local factor interaction components receive different tags.

## 7. Strict actual conditional-product macro separating whole-factor and component tags

The following analytic positive projected source demonstrates why needing one operation over an entire original factor is more restrictive than the present component-specific comparator, even when that factor is retained as one indivisible owner. It builds on the preceding OR-expander macro and parity-selector encodings, no new raw stock.

Use t motifs, each with the SAME original control bit h and five distinct private-to-motif input state bits a_j,b_j,p_j,q_j,r_j. All t motifs share h but their other boundary normal directions are independent modulo h. Give each motif one declared joint retained owner table

S_j = OR_3(h,a_j,b_j) AND EvenParity_4(h,p_j,q_j,r_j).

Here both are exact existential positive macro projections with independently verifiable private witnesses. Use the prior OR3 positive construction (four rows: one onehot triple selector and three selected-input implications with private slacks, six private labels) for its first condition. For the parity4 condition introduce a fresh PRIVATE logical bit g_j and its complement, with common forcezero complement row. Impose even parity3(h,p_j,g_j) and even parity3(g_j,q_j,r_j) using two copies of the preceding exact four-onehot-selector parity3 gadget from the mixed-operation proof: for each, its private helpers and four selectors enforce exactly one even named pattern and three actual input-bit readout rows, six logical rows including its helper complement and six private labels. The two parity triples together project exactly to even parity4 on h,p_j,q_j,r_j: eliminating g_j=h xor p_j leaves xor of the four boundary bits zero, and each satisfying assignment has the explicit two parity-selector witnesses. Thus each motif has 4+12+1=17 private/logical macro owner rows and 6+12+2=20 private labels. The original whole owner contains both independent OR and parity pieces after conditioning; it is not split into separate physical pays for this control.

All original boundary state bits (common h and 5t motif bits) have their complements through the common forcezero q with its standard three force rows; forcezero private canonical values as proved previously. Logical counts are

R = 3+(1+5t)+17t = 4+22t,
V = 5+2(1+5t)+20t = 7+30t.

All logical triples proper and distinct (local selector/private labels fresh in each gadget), every label occurs, shared force/complement/control connectivity gives connected source. The verified 21-fold positive occurrence-cloud compiler gives actual N_0=21R proper connected cubic rows/materials, original macro owner count 17·3=51 physical payload rows per motif, with true canonical private/force/complement choices and actual witness backfill. Paid macro may set its private logical bits by explicit defaults and pay all its payload rows; other complement/force/cloud rows remain literal exact. No assumption every logical tuple has a satisfying hard witness; its exact projection is the displayed table. True easy YES e.g. h=1, all a,b any, p=q=0,r=1 in each motif with explicit OR and parity witnesses.

The projected canonical odd boundary rank is exactly 1+4t. The OR3 gadget's parity rows impose no boundary condition (solve fresh selector parity and private slacks). Each even selector gadget projects over GF(2) exactly to its even triple condition (all even tuples occur, no odd ones), and eliminating g gives only r_j=h+p_j+q_j. Thus independent actual normal directions h,a_j,b_j,p_j,q_j with r expressed as that nonzero sum; the private-to-motif normal spaces are independent modulo h. Extra private affine modes are eliminated by their exact hard witness tables; boundary rank statement concerns the actual projected chart, not arbitrary raw signatures.

Pin just the common actual h normal, rank one. In observed fiber h=0, the (a,b) piece is OR2 and the (p,q,r) piece is even parity3. In observed h=1, (a,b) is full pair and (p,q,r) is odd parity3. Both fibers factor exactly between these two pieces. The common conditional interaction graph has one (a,b) component (OR2 is nonproduct in h0) and one (p,q,r) component (its parity fiber irreducible). Assign majority to (a,b) and ternary minority to (p,q,r); both choices close every corresponding observed fiber. With h pinned all motifs independent, so the new component-specific mixed comparator has k=1,P_*=0, retaining the WHOLE macro owner table (51 original rows) in every motif.

In contrast the previous whole-factor common-tag comparator on the FIXED grouped macros cannot assign a single feasible operation to a motif with none of its five motif-specific boundary labels pinned:
* if h pinned, its observed h=0 fiber has both OR2 and even parity3. OR2 admits majority and join among our four ops, not minority/meet; parity3 admits only minority. A common operation on their product would preserve each projection, impossible.
* if h unpinned, projection onto h,a,b is OR3 (every such profile extends to parity4); projection onto h,p,q,r is full even parity4 (every such profile extends to OR3). OR3 admits join but not majority, meet or minority (three singleton inputs give majority zero; suitable disjoint/odd-xor inputs give zero). Even parity4 admits minority but not join, meet, majority (e.g. 1100,1010 give odd intersection/union; 1100,1010,1001 majority gives 1000). Thus again no common operation preserving both projections. The condition on all observed fibers is essential; the explicit easy YES branch h=1 could simplify more, which is a different branch-specific comparator.

For any rank-k virtual pin span, at most k motifs can have any actual private-to-motif boundary normal pinned. Indeed choose one such normal per affected motif; their quotient images modulo the common h direction lie in disjoint independent private spaces and are nonzero (including r_j's private sum), hence those chosen ORIGINAL normals are independent and all contained in the pin span. Thus at least t−k grouped motifs have none of their private boundary labels pinned, and the older whole-factor common-tag comparator must pay each of them, original pay≥51 max(0,t−k), linear physical fraction for k=o(t). The new connected-support component-specific operation LP comparator pays zero with one shared pin. This is a strict separation of these two FIXED grouped conditional comparators, not a lower bound against first applying a favorable dynamic factorization with separately verified coupled owner handling, nor against other algorithms. The entire source is easy YES. No raw stock generated and no arbitrary highgirth recognition claim.

## 8. Scope

The localized bad tuple equivalence plus subset connected-support rows and shared-variable tag rounding acquire feasible operations per exact CONDITIONAL local table component, rather than requiring one per whole factor. Whole original owner payment and exact product backfill/physical trim are preserved. It requires the finite explicit table/operation/witness encoding, exact original normal rank dictionary, and favorable measured comparator; neither arbitrary mixtures inside one genuinely coupled component nor universal favorable rank/pay are asserted. No NP inclusion.