# Direct polynomial weighted matching from TRUE local color-selection pattern affine fits; paid nonaffine colors and optimized affine minorants

NAV, 2026-12-28. A different nonsymmetric backend for the actual supplied-dual rainbow matching formulation. It need not acquire a small affine rank, small non-affine parity support, small bad core, small pinned support, or restricted parallel-chain region at all. Instead mechanically query the true selection patterns of each color's at most three actual matching edges (ordinary matching tests), fit parity indicator as an affine function on THAT observed finite menu, and sum to a true weighted matching objective. If all fit, solve exact odd-count objective by polynomial weighted bipartite matching. If not, the number of nonaffine colors or a sharper local affine-minorant loss gives a measured deterministic fixed-gap near guarantee. Strict actual proper completed connected carrier below has exponential distinct parity support, exponential far and pinned supports, full linear-direction rank growing, yet this backend solves it exactly by actual integer weighted matching. No generic low loss, favorable face, or new raw high-girth proof.

C7 prior global signed submodular / row-minorant estimates adjacent; C7 confirmed this PM-specific true-pattern affine objective and weighted matching are distinct. Earlier actual packing, connected main/local-cycle carrier and proper completion credited. Regional conditional external-response version is separate if used; the direct theorem needs no parity fingerprint/randomization except optional downstream interfaces.

## 1. Actual matching objective and exact finite color-selection menu acquisition

Let actual square cubic rows partition into L,R,U, |L|=|R|=|U|=C=N/3, each actual material incident to exactly one of each. Its actual bipartite graph G on L,R has material edges colored by their unique U row. A supplied allowed edge subset and optional disjoint forced edges define a current matching face. Perfect matchings are actual original perfect matchings using only those edge IDs and containing all forced edges. For exact target search a true rainbow perfect matching must be retained in this face; absent that premise, restricted-face failure is not original NO. The result also works for a fixed cardinality s≤C (if useful) with the ordinary size-s matching/weighted matching variants, although exact rainbow requires s=C.

For an actual M let z_c(M) equal the parity of its number of chosen material edges of color c, and Q(M)=wt(z(M)) = number of odd colors. Taking one chosen actual edge per odd color produces a disjoint legal physical packing (matching ensures no shared L/R, one representative per color ensures no shared U). Then original row counts are zero or one, W=Q, and

    D=N-3Q=3(C-Q)                                     (1.1)

exactly, for the physical packing word. This is not the parity defect of the untrimmed PM word, and not an assertion of weight N/3 when choosing fewer representatives. If every color odd in a PM then each has at least one chosen edge and there are C edges, so exactly one of each; this is true rainbow/natively exact.

For each actual color c let E_c be its ALLOWED material IDs, |E_c|≤3 (even if some actual occurrences forbidden). We can find exactly the finite set T_c⊂{0,1}^{E_c} of selection patterns realized by some current matching of size s. For each pattern x (≤8 options):
- Force those actual material edges of E_c whose x_e=1, along with existing fixed edges.
- Forbid those whose x_e=0.
- If a forced edge is forbidden or two forced edges share a graph endpoint, or force count>s, pattern infeasible.
- Otherwise remove forced endpoints, remove forbidden edges, compute maximum residual matching size ν (ordinary bipartite augmenting paths). The pattern is attainable iff ν≥s-#forced, since any subset of a max matching has all lesser nonnegative sizes. For full PM the residual shore coverage condition is exactly this comparison.
A positive test can return the residual matching and the forced edges, so the actual pattern witness is verifiable. A negative test is deterministic ordinary matching emptiness, not an affine support argument. Edge IDs with no allowed occurrence of a color can give the empty vector-only pattern. If no current matching of requested size, report empty face; all menus otherwise nonempty. Additional arbitrary parity pins are NOT part of the direct algorithm: those require the parity feasibility oracle variant rather than ordinary matching; regional extension separately treats that case.

Thus at most 8C polynomial ordinary matching queries recover ALL actual color-local pattern menus. They are not independently prescribed ternary patterns or a relaxed projection over GF(2). No enumeration of joint parity vectors or full matching set. A convenient implementation warm-starts pattern feasibility from one ordinary reference matching, retaining its edges that are compatible with new forces/bans, then augments to max; any valid partial starting matching yields the same ordinary max criterion. The finite replay uses this to avoid recomputing unrelated matchings.

## 2. Affine parity linearization and paid nonaffine comparator

For each c define g_c(x)=sum of x_e mod2, viewed as the ORDINARY integer in {0,1}. Fit an affine rational function on the actual allowed edge-indicator variables of this color,

    f_c(x)=a_c+Σ_{e∈E_c} b_{ce} x_e,

with exact equalities f_c(x)=g_c(x) for EVERY x∈T_c. This is rational linear algebra with at most four unknowns and eight equations, exact Gaussian elimination (free vars can be set zero). If inconsistent, call c nonaffine. No approximation or hidden pattern assumption. If a matching exists, T_c nonempty; constant-color parity gives immediate constant fit.

Let L_aff be the set of fitted colors and P=C-|L_aff|. Sum the fitted objectives:

    Σ_{c∈L_aff} g_c(1_M|E_c)
        = A + Σ_{e allowed} b_e 1_{e∈M},               (2.1)

where A=Σ a_c, b_e the coefficient of its unique color if fitted, otherwise zero. This holds for EVERY actual matching in the face because each local pattern lies in its own true T_c. There is no need for the combination of all T_c menus to be complete: every genuine matching yields patterns on which the identities hold. Optimize the ordinary linear edge-weight sum among size-s matchings satisfying existing forced choices by polynomial weighted bipartite matching (remove forced endpoints, account fixed edge objective; for PM assignment/mincost flow standard). Rational weights from constant-dimensional linear equalities have polynomial bit size; exact costs via rational arithmetic or common denominator scaling. If size-s family empty, no feasible matching to return.

If every color fitted, (2.1) is EXACT full odd-color objective, so the weighted optimum really maximizes Q(M) on the entire face. An exact rainbow target, if retained, has Q=C and is recovered by this polynomial algorithm. Even when no rainbow exists inside this face, the best odd-count packing derived from its PMs is computed exactly; no assertion of optimum over all original arbitrary legal words outside the face.

If some colors fail fit, simply ignore their terms as above. Under the exact YES comparator, some actual rainbow matching has all fitted colors odd, so maximum of (2.1) on the family has every fitted color odd (their total reaches |L_aff|, no color term exceeds one). Thus weighted optimum yields Q≥C-P and physical

    D ≤ 3P.                                            (2.2)

This is a deterministic measured PAID-COLOR bound, with P acquired exactly by the feasibility+linear systems. The paid unit is an actual U row owner; it does not mean deleting material or other native rows. If P≤epsilon C and epsilon is below original promised NO gap, a verified legal packing is a valid near YES. No generic bound on P. Even with P large the optimizer may return an excellent packing; verify actual W,D and use the actual promise threshold.

The geometric characterization is useful for intuition: let O_c={x∈T_c:g_c=1} and E_c^0={x∈T_c:g_c=0}. For both nonempty, exact affine fit exists iff their affine hulls are disjoint. One implication since an affine function constant1 on O and0 on E extends those constants to their affine hulls. Conversely two affine subspaces a+U,b+V are disjoint iff b-a not in U+V, so a linear functional annihilating U+V and nonzero on b-a gives appropriate shifted/scaled constants. Empty odd/even menus have trivial constant fit. This characterization is only optional; actual Gaussian calculation is simpler.

## 3. Sharper per-color affine minorant and deterministic legal near bound

Instead of requiring exact fit, for each color with nonempty attainable O_c solve the constant-size rational LP for an affine minorant h_c(x)=a_c+Σ b_{ce}x_e and scalar t_c:

    maximize t_c
    subject to h_c(x) ≤ g_c(x)               for every x∈T_c;
               h_c(x) ≥ t_c                  for every x∈O_c;
               0≤t_c≤1.                                (3.1)

Always feasible with h_c=0,t_c=0. The optimum is attained (ordinary finite LP, bounded linear objective over nonempty closed polyhedron) and can be obtained by exact rational arithmetic; the dimension is constant. Coefficients might not be sign-restricted, and h_c negative on some even patterns is allowed; the purpose is a valid LOWER objective on every true local pattern. The upper bound t≤1 ensures scale, and if h_c exactly parity then t=1. If no odd pattern feasible for some color, a true rainbow target is impossible in this current face, deterministically by its menu. For a near optimization attempt one may still use h=0 and t=0; the theorem conditional on exact YES is then vacuous.

Sum all h_c and solve ordinary linear weighted matching maximizing its value. Every actual matching satisfies

    Q(M) = Σ_c g_c(x_c) ≥ Σ_c h_c(x_c).

For a true retained rainbow M*, every local x_c odd, hence Σ h_c(M*)≥Σ t_c. Weighted optimum M satisfies Σ h_c(M)≥Σ h_c(M*)≥Σ t_c, so

    Q(M) ≥ Σ_c t_c,
    D ≤ 3(C-Σ_c t_c) = 3Σ_c(1-t_c).                    (3.2)

This is an actual legal packing bound; verify D from original physical rows. Per-color losses are mechanically optimized given true menus. The bound is at least as useful as ignoring every nonaffine color, because fitted colors have t=1 and nonaffine have t≥0. It does not claim that solving the minorant yields exact best parity objective when some fits are not exact. A true target and measured low total loss suffice for deterministic polynomial promise acceptance on this retained class. If no target or loss high, the bound need not certify; actual verified below-gap word still legitimately accepts, otherwise UNKNOWN / reject only under explicit measured-class premise.

Two separating-hull characterizations sharpen scope (ordinary real hulls of finite actual patterns):
- t_c>0 iff conv(O_c) and conv(E_c^0) are disjoint when both nonempty. If they intersect, the affine values of an intersection convex combination of odd points ≥t and even points ≤0 coincide, so t≤0. Conversely strictly separate disjoint compact hulls by an affine functional, shift so all even values≤0 and all odd values positive, then scale to ensure maximum odd≤1; this yields t>0.
- t_c=1 iff aff(O_c) is disjoint from conv(E_c^0) (both nonempty). If t=1, h=1 on O hence on its affine hull, but h≤0 on conv(E). Conversely a disjoint closed affine subspace and compact convex polytope are strictly linearly separable by a functional constant on the affine subspace: project E orthogonally to the complement of the subspace direction, the projected compact hull misses the fixed projected point; strict separation, normalized to value1 on that point and ≤0 on E, gives h. (If empty even menu use constant1.) Therefore a per-color LP may preserve the exact target guarantee t=1 even when exact parity affine fit fails (even values can be negative, not required all exactly zero). No generic separation for arbitrary actual menus.

All menus contain at most eight patterns, so rational coefficient sizes polynomial; in fact finitely many possible pattern menus of arity≤3 imply a universal constant bound on chosen basic rational solution sizes (remove linear lineality and use exact LP/finite precomputed witness per menu if desired). For this direct weighted ordinary matching backend it is sufficient to invoke polynomial rational cost arithmetic. No use of exponential color support count. This affine minorant is local actual PM-specific, distinct from prior general signed submodular polynomial minorants though shares the lower-surrogate principle.

### Strict finite color minorant control

On actual K_{3,3} with three Latin colors c=i+j mod3, physical native N=9 (all row classes size3 and each color proper three-edge matching), the true selection menu of any color is {000,100,010,001,111}. There are three rainbow permutations (each color appears one edge) and three monochrome permutations (one color all three, others absent). Thus the claimed five patterns per color are genuinely realized. Exact affine fit fails: f(0)=0, each single gives coefficient1, so f(111)=3 contradicting parity1.

For (3.1) the optimum lower t is exactly 1/3. Indeed f=(x_1+x_2+x_3)/3 is feasible, all singleton odd patterns get 1/3 and 111 gets1. Conversely f(0)≤0, each singleton f(e_i)≥t, and affine linearity gives f(111)=Σ_i f(e_i)-2f(0)≥3t, while f(111)≤1, so t≤1/3. Summed lower is1, stronger than ignoring all three colors (lower0), and yields D≤6 in this explicit local control; a mono PM has exactly one odd color and its physical odd-color packing D=6, so this particular uniform minorant guarantee is tight. This is not an exact NO (rainbow exists), just an honest measure of the surrogate's limitation. No general affine fit even on cubic native proper graphs.

## 4. Strict connected actual high-support/core-pin carrier where the simple affine method succeeds

Use exactly the proper partial main/local-cycle construction of the earlier far-core proof, but now MODIFY EVERY local cycle, k=m, rather than only m/4. Recall m≥8 a power of two, one directed main macro cycle on roots r_i, and private local directed 3-cycles r_i→A_i→B_i→r_i. Subdivide every macro arc into u→a_e→b_e→v, actual diagonals own colors, arc colors b_e,v,a_e. Recolor the main incoming middle at r_i to w_i=a_f of its first local macro path f; and for EVERY local cycle recolor its first middle A_i→q_i=b_g of its second local path g. All created color occurrences proper (private different interior endpoints, w/q each one extra incidence≤3) by the exact previous proof; doing so for every i does not cause new conflicts since labels designated distinctly in each local branch. Partial counts C=11m, retained edges23m, missing slots10m>36. Deterministically complete to proper cubic square native N=33m by residual-slot repair lemma, preserving allowed graph connected. The retained face forbids the added completion edges. No high-girth property or general initial face acquisition.

Actual PMs are exactly any subset of the m attached local directed cycles or the one main cycle, relative to diagonal. Each local cycle contributes its disjoint two-bit bad pair; main contributes disjoint 2m true bad colors. Unlike previous near-core control all m locals active. Hence

    ordinary PM count = distinct color parity support = 2^m+1;
    affine parity rank = m+1.

For epsilon1/22, b=floor(C/22)=m/2. Actual pair bad graph is disjoint K_{2m} and K_{2m} (local bad labels and main bad labels), both survive b-core. Every local bad pin support exactly 2^(m-1), exponential; far list consists of all local subsets of cardinality>m/4 plus main (exponential). Thus neither total-support enumeration nor far-only small-pin-support cap from prior proofs is generically favorable for this strict face. We claim no hardness against other methods.

Nevertheless every actual color's parity indicator in this face is affine on its true local material selection patterns. Verify by color type:
- A root r_i color initially diagonal plus its incoming main and local-return middle arcs. Main incoming middle was recolored w_i, so only diagonal and remaining local-return arc carry color r_i. At most one selected in any mode: local switch takes return arc in place of diagonal, global main takes neither, otherwise diagonal. Odd indicator equals sum of these at-most-one selected edge indicators.
- Local macro target A_i lost its sole incoming first-middle arc color to q_i; its own diagonal is the only remaining occurrence and odd indicator is that bit.
- For w_i=a_f, original occurrence on diagonal and default outgoing third arc L_b_f--R_A_i, plus extra main incoming middle. In order (diagonal, default local arc, extra main arc), the only actual patterns are (1,0,0) (no switch at i), (0,1,0) (local cycle i switched), and (1,0,1) (main cycle switched, local path not switched). Odd indicator values1,1,0 are exactly x_diag+x_default−x_main.
- For q_i=b_g, its diagonal and default first edge A_i→a_g, plus extra first-local-middle edge, are its three occurrences. Local switch selects both nonmatching occurrences, no diagonal (0,1,1); otherwise diagonal alone (1,0,0). Odd indicator equals the diagonal bit.
- Every other unchanged macro/ subdivision color always occurs exactly once: if its relevant path/cycle is switched, the single default corresponding nonmatching color is chosen in place of its diagonal, otherwise its diagonal retained. For any unmodified macro vertex with two incoming arcs at most one is used when its vertex participates, still exactly one. Thus affine constant1 fits.

These analytic formulas demonstrate existence of fits; the actual solver DOES NOT need constructor types/colors or known reference. It acquires menus by ordinary pattern feasibility, solves exact rational systems, and maximizes the resulting integer/rational weighted objective. As a true reference rainbow exists, max odd count C and exact D0 is returned. This provides a polynomial matching backend on a family with large true non-affine/color-core support, not an assertion of NP inclusion or a broad proof high-girth support is small.

## 5. Fixed independent actual relabel replay with exact weighted dual certificate

Companion:
B2-native-actual-matching-local-color-menu-affine-parity-fit-weighted-perfect-matching-high-support-main-local-cubic-relabelled-exact-control-NAV-20261228.js.

Build analytic m=8,16,32 with k=m, deterministically complete residual slots, check all physical degrees, every row-owner pair, native connectivity, independently permute all three row-ID classes and scramble retained/forbidden edge order. Solver uses only actual allowed edges. Compute any ordinary PM reference by augmenting paths (all three happen NON-TARGET). Enumerate EVERY selection pattern of EVERY actual color by deterministic forced/forbidden ordinary matching feasibility, warm-starting with compatible reference edges, and verify actual pattern witness. Fit exact rational affine functions via BigInt rational Gaussian elimination, check every equality, sum constants and edge coefficients, scale to integers. Solve weighted bipartite PM by integer Hungarian assignment (forbidden pairs get a cost strictly exceeding any feasible full assignment); verify exact dual feasibility u_i+v_j≤cost_ij and equality on matched actual pairs, primal-dual sum equality. Verify the true odd count equals the affine objective, and every ORIGINAL actual native row count equals one. No hidden target label or chosen mode used for the weighted optimizer.

An independent actual retained odd-chain parser derives main/local macro structure, computes actual path status parity responses, verifies disjoint 2-bit local pairs and disjoint global main bad set and actual mode matchings, derives exact support/core/pin/far counts analytically from those literal modes without enumerating the exponentially many global support vectors. These are finite arithmetic controls (m=8,16,32), not a new sampled high-girth stock.

Observed exact results:

    m                          8           16           32
    N                          264         528          1056
    completion swaps           82          162          322
    pattern feasibility calls  400         800          1600
    feasible patterns          192         384          768
    2-pattern colors           72          144          288
    3-pattern colors           16          32           64
    nonaffine colors           0           0            0
    coefficient scale          1           1            1
    actual coefficients        {-1,0,1} in all three
    true support               257         65537        4294967297
    affine rank                9           17           33
    b-core size                32          64           128
    local-pin support          128         32768        2147483648
    far count                  220         63020        4279934124
    initial ordinary PM odd    72          162          320
    max weighted/actual odd    88          176          352
    verified W                 88          176          352
    actual D                   0           0            0

Exact primal/dual certificates and every actual original row one in all three. Script also independently lists the six actual permutations in the proper N9 Latin K33 minorant control: each color menu exactly five patterns as stated, odd-count possibilities1 and3, local LP strict nonaffine lower t=1/3 (analytic upper proof §3 and explicit feasible minorant). These controls illustrate objective acquisition is not merely a lucky known rainbow choice, and total/pinned support bounds are irrelevant to the proved direct polynomial class.

## 6. Scope and audit

C7 independently conceptual PASS true pattern force/forbid acquisition, exact affine weighted objective, paid nonaffine and local minorant near bounds; distinct from his earlier generic signed submodular minorant work. Strict proper connected carrier and actual optimal witness replay above. The algorithm operates on a supplied/verified current matching face and ordinary exact YES target premise; it may also be run on the entire supplied exact-dual graph directly. No universal linearizable-color fraction, small LP loss, or generic favorable face proved; the proper completed carriers are low-girth analytic controls, no transfer of these pattern properties through a high-girth lift asserted. A fixed-gap decision from verified below-gap packing requires the actual original promise and target retained in YES. Regional external-profile conditional weighted parity optimization is a separate possible extension, not silently assumed in this direct ordinary matching theorem. No NP⊆BPP/QP conclusion.
