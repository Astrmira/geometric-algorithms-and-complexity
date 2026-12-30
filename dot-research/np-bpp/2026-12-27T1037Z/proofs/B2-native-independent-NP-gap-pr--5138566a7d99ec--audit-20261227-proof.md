# Independent self-contained audit and alternate explicit NP-to-native B2 high-girth fixed-positive-gap promise bridge

**27 December 2026. C7 independent mathematical audit with root's new elementary source compiler.** This is a proof of the REDUCTION side only. It does not supply the arbitrary fixed-gap B2 solver, prove NP inclusion in randomized quasi-polynomial or polynomial time, assume ETH, or merge a rank-preserving lift claim with a gap claim. It recovers the same kind of randomized promise bridge as prior archived #1611/#2030/#2006/#2028/#1675/#1676 without needing their binary archive contents. The exact prior Page preview references were read, but the ZIP attachments could not be materialized through my authorized Library surface; I do not claim to have re-read those original ZIP proofs. The source compiler herein was proposed by root and independently proof-checked in full by C7. The pooled packing type count follows the previously reported C3 #2158/#2006 lift approach, rederived below with explicit constants, not a new literature-priority claim. The present note ensures independently checkable complete promise preservation even if the old archive access fails.

## 1. Precise source and target

Primary source: Uriel Feige, *A Threshold of ln n for Approximating Set Cover*, JACM 45(4), 1998, Section 2.1, Proposition 2 (camera-ready journal numbering Proposition 2.1.2), direct primary paper https://thibaut.horel.org/submodularity/papers/feige1998.pdf#page=7 (also https://courses.cs.duke.edu/cps296.2/spring07/papers/p634-feige.pdf#page=7). The primary PDF was independently inspected: the source MAX 3SAT-5 input has exactly three distinct variables per clause and exactly five clause occurrences per variable, with literals signed arbitrarily. For some absolute constant delta>0, distinguishing the satisfiable formulas from those with at least delta fraction unsatisfied under every assignment is NP-hard. We invoke only this standard cited PCP consequence, not Feige's different set-cover quasipolynomial reduction. Fix a sufficiently small positive rational delta satisfying this source theorem, with delta<=1.

A native stock with N material vertices and N row vertices is represented by a genuine cubic bipartite incidence graph; each row contains three distinct physical materials, each physical material is incident to three rows. For final instances require the graph simple, connected, and linear (no incidence C4). Let a true selected word have W selected physical materials, row count histogram q_0,q_1,q_2,q_3, and objective D=q_0+q_2 (number of even actual original rows), legal W<=N/3. In a native cubic graph

    q_0+q_1+q_2+q_3=N,
    3W=q_1+2q_2+3q_3,
    legal W<=N/3 implies q_0>=q_2+2q_3.

In particular legal D=0 implies q_0=q_2=q_3=0, so every actual row contains exactly one selected material. A true legal packing (all rows count zero/one) has D=N-3W uncovered rows.

We construct a randomized polynomial-size reduction to the following FIXED promise: YES has legal D=0; NO has every legal word D>=gamma N for an absolute constant gamma>0 given below; the produced graph is genuinely connected, simple, and has incidence girth at least c log_2 N for any chosen fixed rational 0<c<1. This means Berge girth >=(c/2)log_2 N. In particular one may fix c=1/10. We allow a polynomial-time abort outcome handled by accepting the source for the perfect-completeness complexity bridge. On YES, any nonabort output is truly YES; on NO, with probability at least 3/4 the output is a true promised NO. Finite cutoffs can be met by fixed-size source padding as below.

We impose no full GF2/real kernel preservation or rank upper bound. A solver that only handles a low-rank or rank-safe-chart subclass not proven on these outputs does not suffice for the conditional NP consequences.

## 2. Deterministic actual positive exact-one cubic base: independently audited root compiler

Let source formula have m clauses and n_v=3m/5 variables, all exactly five occurrences. To ensure source incidence connected, take one actual representative variable from each of its connected components and add ordinary OR clauses

    (p_i or p_(i+1) or z_i)

along a chain between consecutive components, each z_i a fresh distinct variable. Every added clause can be satisfied regardless of old values by setting its new z_i one. No old original clause is changed. An old representative gains at most two added occurrences (total<=7); fresh variables occur once. All clauses still have three distinct variables, since consecutive reps were in distinct components and z_i is fresh. There are k<=n_v source components, so new clause count m'<=m+n_v<=2m. In a source NO the original m clauses still incur at least delta m false, independent of all added clauses. In a source YES the connected formula extends to satisfy all. These connectors are only for connectedness; original degree-five soundness charge below uses original clauses, not the added ones.

### 2.1 Partial inventory with proper distinct actual labels

For every literal occurrence i of a parent variable, introduce fresh paired positive exact-one material labels v_i,w_i. A parent with d occurrences cyclically orders them i=1,...,d. Add two exact-one rows per occurrence:

    (v_i,w_i,z_i),
    (v_i,w_(i+1),z'_i),

where z_i,z'_i are fresh zero-to-be-forced labels and i+1 cyclic. Even d=1 is allowed for a fresh connector variable: the two rows then have the same v,w pair but different actual fresh zero labels, so distinct proper three-material rows. Multiple pairs shared across rows are not forbidden at the BASE stage; every row has distinct three entries, so actual bipartite incidence is simple.

For each of these two zero labels z independently create fresh private p,r,s,t and put three rows

    (p,r,z), (p,r,s), (z,s,t).

If all three rows are exact, the first two give z=s, the third gives 2z+t=1; hence z=s=0,t=1,p+r=1. Both choices of p+r=1 extend. The externally used z has actual total degree three (two gadget incidences plus its one other row); p,r,s have degree two and t degree one. No numerical or semantic dummy is omitted from the physical inventory.

For every literal occurrence i introduce two distinct fresh labels s_i (selector) and t_i (slack), add row

    (s_i, neg_i, t_i),

where neg_i=w_i for an originally positive literal and neg_i=v_i for an originally negative literal. Introduce one further row (s_i,s_j,s_k) for each actual original-or-connector clause with those three occurrences. Its exact-one constraint chooses a true witness literal: if an occurrence complement neg_i correctly denotes literal falsity, implication row s_i+neg_i+t_i=1 forbids selecting a false literal, and permits every unselected literal with the appropriate Boolean slack.

Each actual material degree is <=3. v_i occurs in its complement row and its forward cycle row; w_i in its complement row and predecessor cycle row, plus exactly one of v_i,w_i has its literal-complement occurrence in a selector implication row. The private zero gadget degrees were given above; selector s_i degree2 and slack t_i degree1. The rows are proper distinct triples because labels for gadgets/occurrences are fresh; repeated pairs do not produce repeated triples. The two dummy label families z_i and z'_i are distinct, and the private s,t here are not the clause-selector s_i,t_i.

Per 3m' occurrences there are 2 occurrence-pair labels, two forced-zero gadgets each with 5 labels including its zero, and 2 selector/slack labels, hence exactly 14 labels per occurrence and V=42m' actual partial materials. There are 2 complement/cycle rows, 6 zero gadget rows, and 1 selector implication row per occurrence, plus one selector row per clause: exactly R=28m' rows. Total degrees are 3R; total deficits to degree three are sum_x (3-degree(x))=3V-3R=42m'. These counts include all actual private labels and rows.

### 2.2 True cubic completion

Take THREE disjoint actual copies of this entire partial inventory, simultaneously preserving every old row. For each original partial material x of degree d_x<=3 and each of its k_x=3-d_x missing degree slots, introduce TWO fresh distinct actual labels a,b private to that slot and add three rows

    (x_1,a,b), (x_2,a,b), (x_3,a,b),

where x_j is the respective copy of x. This adds one incidence to each actual copy x_j; a and b each acquire degree three. Distinct slots use distinct a,b. Every new row contains three distinct actual materials, different copy x_j distinguishes the three rows in each slot, and private auxiliaries distinguish across slots. All old rows are left unchanged; no new row equals an old row. Thus the final base is a simple bipartite actual cubic inventory, with

    material count N0=3V+2(42m')=210m',
    row count      =3R+3(42m')=210m',
    N0<=420m.

The base may contain physical 4-cycles, e.g. the repeated private pair a,b across three different rows. This is deliberate and harmless to the subsequent independent-edge lift; we do not claim base pair-linearity.

Connectivity: the complement and cyclic equality rows connect all actual occurrence pairs of a given parent. Its forced-zero gadgets attach at those rows, and each implication connects that parent's occurrence to the corresponding clause selector, whose own row connects the three occurrences. The source connectors ensure this partial incidence graph is connected; all private slack labels attach to a row. At least one positive deficit slot exists since sum deficits=42m'>0. Its three completion rows connect the three connected copies via a,b; every other completion slot attaches its own auxiliaries. Thus the actual cubic base is connected.

### 2.3 Perfect completeness and positive soundness

If the source is YES, extend its assignment through source connectors. In each partial copy set every v_i to its parent bit, w_i its complement, all forced z,z' zero and p=1,r=0,s=0,t=1 in their private gadgets. All complement and cyclic equality rows are exact. In each satisfying clause choose one true literal's selector one and others zero, and choose the corresponding Boolean slack 1-s_i-neg_i. All implication and selector rows are exact. Use the SAME satisfying partial assignment in all three copies. Every completion slot for x can be extended by a=1-x,b=0; all three completion rows exact. Thus the cubic base has an actual exact cover, of weight N0/3 by cubic counting.

Conversely take any actual Boolean word on the completed native base (legal weight is not needed yet). Restrict it to one of the three partial copies. Call a parent bad if any complement, cyclic equality or private forced-zero-gadget row owned by its occurrences fails exact-one. Each such row is owned by exactly one parent; number of bad parents <= number of these failed rows. For a good parent all its zeros vanish, all occurrence complements are correct, and v_i=1-w_(i+1)=v_(i+1) around its true cycle, so all v_i agree. Decode this as source bit, and assign arbitrary bits to bad parents. Every unsatisfied ORIGINAL source clause either touches a bad parent or has only good parents and owns a failed selector/implication row. Indeed if all its good-parent literals are false and the selector row chooses one selector, that selector and its occurrence neg_i are both one, violating the actual implication row. Each original parent occurs in exactly five ORIGINAL clauses (added connector occurrences do not affect this count); a fresh connector parent touches no original clause. Clause-owned selector/implication rows have unique clauses. Therefore source unsatisfied-original count is at most 5 B_parent+B_clause <=5B_partial, where B_partial counts all physical failed rows in the copy. In source NO every decoded assignment fails at least delta m original clauses, so EACH partial copy has B_partial>=delta m/5. Since the triples of old physical rows remain disjoint and unmodified in completion, the completed word has B=q_0+q_2+q_3>=3delta m/5.

For legal weight, q_3<=q_0/2 yields B<=3D/2. Consequently

    D >= 2delta m/5 >= (delta/1050) N0.

Define epsilon_0=delta/1050>0. This is an actual, fixed, positive legal parity-defect gap in a connected simple cubic base, with linear blowup. It is weaker than some previously archived compiler constants but sufficient, and no protected Latin module or altered-row rank condition is needed.

## 3. Independent iid random lift: positive legal gap via actual packing type count

The remainder applies to any connected simple cubic base G0 with n=N0 vertices on each shore and NO legal optimum >=epsilon n for some fixed 0<epsilon<=1. Take epsilon=epsilon_0 for the compiler above. Make L sheets: for every original base incidence edge (row r, material i) choose an independent uniform random permutation between its L material-sheet vertices and L row-sheet vertices. This is a real graph covering: each base edge type contributes a perfect matching between its two fibres. Every lifted row has exactly one neighbor from each of its three distinct base-material types, every lifted material three distinct row neighbors. The lift is simple cubic, but may have short cycles or multiple connected components. N=nL. Repeating any base exact cover constantly across every fiber gives an exact lifted cover for EVERY permutation choice.

### 3.1 Legal near word implies actual near packing

For any lifted legal Boolean word of defect D=q0+q2, remove selected materials greedily from physical rows with more than one selected, until no collision. Number of variable removals <= q2+2q3 (initial excess incidences), since removing a true material never increases other row counts. Cubic identity gives the final packing's uncovered rows

    h=N-3W_pack <= q0+2(q2+2q3) <=3q0 <=3D,

using legal q0>=q2+2q3. This is a true packing of physical materials. Thus if any legal word has D<=eta N, there is a packing with h<=3eta N. It suffices to show such packings exponentially unlikely on a NO base.

### 3.2 Count actual fibers and per-row disjoint type

Fix integer material-fiber selected sizes t_i in [0,L], and write B_i=binom(L,t_i). There are exactly product_i B_i physical bit words of this type. For base row r containing i,j,k, the selected incidence images are independent uniform subsets of its L row-sheet indices of those three sizes, by independent edge permutations. A packing requires them pairwise disjoint. Put s_r=L-t_i-t_j-t_k; if negative, probability is zero. Otherwise let

    M_r = multinomial(L; t_i,t_j,t_k,s_r).

Its packing probability is M_r/(B_i B_j B_k). Distinct base rows' incidence permutation sets are disjoint, so independence across rows is exact. Each chosen base material occurs in three rows. For a fixed type the expected number of actual lifted packings equals

    product_i B_i * product_r M_r/(product_{i in r} B_i)
       = product_r [ M_r/(product_{i in r} B_i^(2/3)) ].

(Here rewriting uses product_r product_{i in r} B_i^(2/3)=product_i B_i^2 exactly.) For a packing of this type, uncovered physical rows equal sum_r s_r=N-3sum_i t_i. Retain only types with sum s_r<=3eta N.

For any pair of distinct entries i,j in row r, the number of disjoint choices of their subsets is

    B_i * binom(L-t_i,t_j)
       <= B_i B_j exp(-t_i t_j/L),

because binom(L-t_i,t_j)/binom(L,t_j) is a product of t_j factors (1-t_i/(L-a)), each <=exp(-t_i/L). If the requested pair is infeasible the count is zero, otherwise this is the direct product. Once chosen, the third subset has t_k+s_r available positions and the number of completions is binom(t_k+s_r,t_k)=binom(t_k+s_r,s_r)<=binom(L,s_r). Thus for each pair,

    M_r <= B_i B_j exp(-t_i t_j/L) binom(L,s_r).

Multiply the three pair inequalities and take cube roots, obtaining

    M_r/(product B_i^(2/3))
       <= binom(L,s_r) exp[-(t_i t_j+t_i t_k+t_j t_k)/(3L)].    (3)

This is a count of genuine physical subset choices, not a bound on independent unconstrained row histograms.

### 3.3 Base NO supplies the exponential penalty

For a type with all row sums <=L, choose the majority base material i iff t_i>L/2 (strict; ties unchosen). Any original base row has at most one such majority material, so the rounded base word is a genuine legal packing. Base NO implies it leaves at least epsilon n original base rows uncovered. On every such row all three t values are <=L/2. Their sum is L-s_r. Thus

    t_i t_j+t_i t_k+t_j t_k >= L^2/4 - L s_r/2.                (4)

If s_r>L/2 the right side is negative, trivial. Otherwise minimize pair sum for a fixed total subject to each entry <=L/2 by concentrating on extremes; equivalently maximize sum squares. Moving mass from a smaller to a larger interior entry increases sum squares, so a minimizer may be taken (L/2,L/2-s_r,0) in some order, giving (4), even with integer counts by allowing the continuous relaxation. Summing over the at least epsilon n uncovered base rows, and using nonnegative pair products on all other rows,

    sum_r sum_pairs t_i t_j >= epsilon n L^2/4 - (L/2) sum_r s_r.

Combining (3) gives expected packings of this type at most

    product_r binom(L,s_r)
      * exp[-epsilon N/12 + (sum_r s_r)/6]
    <= exp[N(H(3eta)+eta/2-epsilon/12)].

For the last inequality, product of binomial coefficients <=binom(N,sum s_r) by counting subsets in disjoint row fibers, and binom(N,a)<=exp(N H(a/N)) with natural-log binary entropy H, monotone for a/N<=1/2. There are at most (L+1)^n types, so by nonnegative-count Markov/union bound the probability of even ONE packing with h<=3eta N is at most

    exp[N( ln(L+1)/L + H(3eta)+eta/2 - epsilon/12 )].         (5)

For explicit small constants take eta=epsilon^2/10000. For epsilon in (0,1] one has H(u)<=u ln(e/u) and

    H(3eta)/epsilon <= (3/10000)
       [ epsilon ln(e*10000/3)+2epsilon ln(1/epsilon)]
       <= (3/10000)(10+2).

Also eta/(2epsilon)<=1/20000. Their sum <1/48. For sufficiently large L depending only on fixed epsilon, ln(L+1)/L<=epsilon/48. Hence (5) <=exp(-epsilon N/24). Thus on a NO base, with probability tending to one the raw iid lift has legal defect >eta N. This is a fixed positive gap, not a vanishing inverse-polynomial gap or a rank argument.

## 4. Logarithmic physical girth and connectedness via actual bounded same-type switches

Let 0<c<1 be the chosen rational incidence-girth coefficient and let K be a fixed integer > (1+c)/(1-c). Take L=(n+1)^K and target integer girth g0=ceil(c log_2 N). Computing this integer to a safe exact bound is possible by integer power comparisons for fixed rational c. For sufficiently large n, L>=2g0 and g0>=6. It follows that

    n 2^g0 g0 / L = o(1),
    2^g0/L = o(1).

Indeed 2^g0=O((nL)^c) and the first follows from 1+c+cK-K<0. This large sheet number is still a fixed polynomial in the source size.

### 4.1 Expected number of genuine short cycles

For each integer ell<g0, project a physical simple cycle in the initial random lift to a closed nonbacktracking walk of length ell in the base. Walks need not be simple in the base; the physical lift cycle is simple. The number of candidate base nonbacktracking walks of length ell from all base vertices is at most 2n*3*2^(ell-1)=3n 2^ell. From a specified starting sheet, expose the actual lifted walk edges successively. On the event it forms a simple cycle, the first ell-1 steps visit distinct physical vertices, and the endpoint of the last step in its specific base matching is not yet exposed as an input in that matching: the just-traversed incoming edge has a different base type, and earlier traversals cannot previously have used the last physical vertex in that matching without revisiting it. Conditional on such a prefix, the remaining matching value is uniform among at least L-ell+1 unmatched target sheets. The probability of closing to the specified starting sheet is therefore <=1/(L-ell+1)<=2/L (and zero if the prescribed target has already been used). Prefixes with a repeated physical vertex cannot represent the target simple cycle.

Multiply by L starting sheets and the base-walk count. Overcounting each actual cycle multiple times only weakens the upper bound. Summing ell<g0 gives expected number C0 of physical cycles of length <g0 at most 6n 2^g0. By Markov, except with probability at most 1/8, C0 <=48n 2^g0. Enumerating all short cycles by depth-limited DFS in a cubic graph is polynomial since g0=O(log N), even with duplicate path encodings subsequently removed. Abort if this verified cap fails.

### 4.2 Short-cycle surgery

While a physical simple cycle of length <g0 remains, choose one actual edge e=(u,v) on it (material u, row v). Select a second actual edge e'=(u',v') of the SAME base incidence type in the current graph, with both endpoints at distance >g0 from both u and v, and with e' on no currently short cycle. There are L edges of each base type. A radius-g0 ball in a cubic graph has at most 3*2^g0 vertices, so at most 6*2^g0 candidate type edges are excluded by nearness to u,v (each vertex has at most one incidence of that base type). At most g0 C0 candidate type edges lie on a currently short cycle, provided the short-cycle number never grows. The verified cap and choice of L make the sum of exclusions strictly less than L for sufficiently large n. Thus a reserve edge exists and is found by polynomial enumeration. Abort on failure, which cannot happen for sufficiently large n under the cap and the invariant below.

Remove e,e' and add crossed edges (u,v'),(u',v). Because same base type, this preserves the genuine perfect matching of that type and all other base matchings, so remains a simple genuine covering. It preserves every constant-fiber exact cover. It changes at most TWO original physical row entries (rows v,v'), hence the actual even-row defect of ANY fixed physical word changes by at most two, and weight is unchanged.

No new physical simple short cycle is created. A new cycle must use at least one crossed edge. If it uses only one, its remaining old path connects endpoints separated by >g0 in the old graph. If it uses both crossed edges, remove them from the cycle. The remaining two old paths pair either u with u' and v with v' (far endpoints), or u with v and u' with v'. In the latter case the old replacement path from u' to v' avoiding e' has length at least g0-1 because e' lay on no old short cycle: a shorter simple replacement path plus e' would be an old short cycle. Thus in either case the new cycle cannot have length <g0. The target old short cycle containing e was destroyed. By induction the short-cycle count decreases by at least one per step, so at most C0 switches and the cap remains valid. This proves actual incidence girth >=g0, not merely no short cycles in a projected skeleton. The total absolute defect change for any given legal word is <=2C0=o(N).

### 4.3 Actual connectedness

The current lift may have several connected components. Each component covers the entire connected base: the projection's image is nonempty and closed under traversal of every incident base edge type by the local covering property, hence surjective; in particular each component contains an edge of every base type. A connected cubic bipartite graph has no bridge: for a component separated by deleting a bridge, degree sums on the two shores give 3(|left|-|right|)=+/-1 because precisely one original edge exits, impossible. This applies to each current connected cubic component.

Choose a common base edge type and one actual edge e,e' in each of two different components. Remove both and cross as above. Neither removed edge was a bridge, so the two old components remain internally connected and the two cross edges merge them into one. Other components are unchanged. Any new cycle using cross edges must use both, and each internal replacement path avoiding its removed edge has length >=g0-1 by the current girth. A new cycle has length >=2g0. Thus actual girth and the covering structure preserve; the same constant-fiber exact cover extension holds; D changes by at most two per actual switch. Each original component contains a cycle (minimum degree three), and with girth >=g0 has at least g0 physical vertices, so there are at most 2N/g0 components. At most 2N/g0 merges suffice. Total further defect change <=4N/g0=o(N). Final graph is genuinely connected, simple cubic, and pair-linear since g0>=6 excludes C4 (any two rows sharing two materials create one). Every row is a true distinct three-material set; duplicated row supports would also create C4.

### 4.4 Final promise constants and size

On a YES base every successful raw lift and every same-type repair/merge retains the exact constant-fiber word. On a NO base, combine the high-probability event from (5) that EVERY legal initial word has D>eta N with the verified short-cycle cap. For any given physical final legal word the same word on the initial inventory had D>eta N; legality of weight is identical, and the accumulated defect change bound is uniform over all words because at most two physical row predicates change per switch. For large n,

    2C0/N + 4/g0 <= eta/2,

so the final NO has every legal word D>eta N/2. In particular choose the fixed promised gamma=eta/4>0. This is independent of source size, including the growing physical girth. The cap failure probability <=1/8 and the entropy count failure <=exp(-epsilon N/24), <=1/16 for sufficiently large n. The output is N=n(n+1)^K, polynomial size (actual incidence lists use O(N log N) bits); choosing, checking, and repairing all short cycles via degree-three bounded-depth enumeration, and merging components, take polynomial time with these fixed parameters.

Uniform random permutations can be generated in bounded polynomial time using Fisher-Yates steps with rejection for exact uniform choices; cap the number of attempts per step at O(log(nL)), abort if exceeded. There are O(nL) steps, each attempt has failure probability at most 1/2, so choose the constant cap to make total generation abort <=1/16. Coupling with ideal independent uniforms shows a NO good-output probability at least 1-1/8-1/16-1/16=3/4 for all sufficiently large n. The YES property is independent of permutation success; abort can be handled by accepting the source. To avoid small-size asymptotic thresholds, repeat the given source formula a fixed sufficiently large number of disjoint copies before the source connectors (preserves exact-five occurrence within each copy and the same original gap fraction), or solve finitely bounded source sizes directly. The constant depends only on epsilon and chosen c, never on the input as it grows. There is no hidden superpolynomial blowup from choosing a growing girth.

## 5. Exact conditional complexity implication, and what is not established

Compose Feige's deterministic polynomial gap-source NP reduction with Section 2 and Sections 3–4, using epsilon=epsilon_0=delta/1050 and eta=epsilon_0^2/10000, and promised final gamma=eta/4. This is a randomized polynomial-time construction/abort procedure with absolute positive gap and actual logarithmic physical girth. Constant-fiber perfect completeness is exact. No arbitrary rank-preserving lift theorem is invoked (that would be a separate condition).

If a deterministic B2 promise solver ran in polynomial time on all such final YES and NO instances, the composed algorithm would decide any NP language in coRP: on source YES, every nonabort output is a promised YES and abort itself is accepted, hence never reject; on source NO, with probability >=3/4 a promised NO is produced and rejected by the solver. If solver runtime is promised only on valid inputs, use its claimed bound as a timeout and accept on timeout for the perfect-completeness branch. Ordinary randomized repetitions amplify the rejection probability. Thus conditionally NP subset coRP, hence NP subset BPP and (since coRP subset coNP) NP=coNP. No such solver has been established in these notes.

If instead the deterministic promise solver ran in N^{O(log N)} time, the same composition has one-sided randomized n_input^{O(log n_input)} time since N is a fixed polynomial in source and original input size. This implies the corresponding BPTIME quasi-polynomial inclusion only CONDITIONALLY, not polynomial BPP or coRP. A bounded-error randomized solver can be amplified on promised inputs to small constant error, then composed with the good-output probability and repeated to yield bounded-error randomized time of the corresponding scale; it does not automatically give one-sided coRP. A constructive near algorithm that guarantees a verified legal word with D below gamma N on every promised YES can be used as a solver by direct actual verification, but a mere larger fixed constant bound or conditional certificates on a subset of native inputs do not suffice. The particular gamma from the elementary compiler is small but universal positive; no numerical PCP gap beyond existence of delta is assumed.

The prior Page master explicitly reports independently audited #1611 promise reduction, #2006 pooled gap, #2028 connectedness, #2030 source compiler and separate #1675/#1676 rank-safe lifting. Page inspection confirmed their stated scopes, but their ZIP bodies were inaccessible through the present Library surface (Page attachment metadata visible, binary ZIP not materialized), so this independent proof is not a validation of every old exact constant or reserve rank claim. It supplies a complete alternative bridge and confirms which assumptions are essential. Rank-safe lift estimates can be helpful for particular structural solvers, but combining them with fixed gap requires their own verified simultaneous proof. No ETH and no unproved complexity separation is used. The unresolved frontier remains acquiring an arbitrary-small fixed-gap near solver for the actual raw native output, not establishing that a conditional algorithm on a separately restricted subclass would already give NP inclusion.
