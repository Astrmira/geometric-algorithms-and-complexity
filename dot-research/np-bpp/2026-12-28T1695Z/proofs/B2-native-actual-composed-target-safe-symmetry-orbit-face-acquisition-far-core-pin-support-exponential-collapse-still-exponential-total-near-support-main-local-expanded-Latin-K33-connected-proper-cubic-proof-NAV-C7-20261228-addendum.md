# Composed actual target-compatible face acquisition: symmetry restriction collapses per-core-pin far support while total near support remains exponential

NAV addendum, 2026-12-28. The preceding results gave (separately) mechanical exact target-covering matching face acquisition by actual color stabilizer/orbit forcing, and a far-only near solver conditional on small true parity support in each surviving bad-core pin fiber. This strict composed native family proves that the first mechanism can produce the second premise from a family where its initial core-pin support is exponential, even when the total support after the target-compatible restriction remains exponential. The objective-preserving mandatory-orbit stage alone is not enough in this example; the later exact target-only restriction is essential and correctly scoped to exact YES vs legal gap NO. Supplied/verified initial allowed matching face, no generic favorable initial face, no high-girth transfer, no new raw stock.

Mother locators (both already proved):
- B2-native-actual-restricted-colored-matching-face-bounded-degree-isomorphism-mandatory-edge-orbit-force-odd-color-objective-spectrum-preservation-rainbow-target-stabilizer-orbit-branch-strict-expanded-Latin-K33-cubic-completion-proof-NAV-C3-C7-20261228.md.
- B2-native-actual-restricted-rainbow-matching-far-only-nonaffine-parity-support-b-core-link-peeling-one-bad-pin-bucket-purity-acquisition-deterministic-linear-separation-hash-fixedgap-legal-near-strict-main-local-cycle-cubic-carrier-proof-NAV-B4-C4-C3-20261228.md.
The deterministic physical proper completion is also in the older actual sparse-fan matching support proof, §5c.

## 1. Composed analytic actual proper cubic inventory

Take m a multiple of 16 (the fixed replay uses 16,32,64), k=m/16, q=m/8. Form the previous main/local-cycle allowed graph with m hubs and k active local responses (the proof works with arbitrary 0≤k≤m; the standalone strict control chose k=m/4). Its directed macro structure is a main cycle r_1→...→r_m→r_1 and, at each r_i, a private attached directed 3-cycle r_i→A_i→B_i→r_i. Every simple directed cycle is the main or one local cycle, disjoint-cycle packings either main alone OR any subset of local cycles. Subdivide each of the 4m macro arcs into path u→a_e→b_e→v, reference diagonals of own vertex colors, default nonmatching colors b_e,v,a_e, neutral macro response e_u+e_v. Modify every main incoming middle color r_i to the spare local subdivision color w_i=a_f from r_i→A_i, and first k local incoming middle colors A_i to distinct spare q_i=b_g from A_i→B_i, precisely as proved in standalone. All these color edits are proper: private added color incidences disjoint from default occurrence and own diagonal, no endpoint pair clash, degree≤3. Per standalone, the main response is one disjoint 2m-coordinate pair set, and the local responses k mutually disjoint pairs disjoint from main. All reference color parities one. This partial allowed component has C_main=11m vertices per shore/color nodes and 23m retained material edges. Ordinary matching count 2^m+1, distinct parity support 2^k+1, affine rank k+1.

Add q independent symmetric expanded Latin K_{3,3} components from the first mother. Each macro edge with Latin color i+j mod3 is an actual length-five path carrying colors p_e,q_e,macro,p_e,q_e, with fresh private colors. As proved, selected path mode uses positions1,3,5, unselected uses positions2,4; both private colors appear exactly once in either mode. Per gadget 21 vertices per shore/color labels, 45 retained material triples, all proper with degree≤3. It has six ordinary perfect matchings and four distinct parity vectors: all private18 labels odd, original three macro color parities either 111 (three rainbow permutations) or one of three units (one monochrome matching each). Its affine parity rank 2 and its actual odd-count spectrum {19,21}. Retained color sets of all components are disjoint. This matters: parity supports form an actual Cartesian product (equivalently bitwise XOR on disjoint coordinate sets), ordinary matching counts multiply and support ranks add.

Reserve q **forbidden** connector edges, NEVER used in the allowed matching face. From a subdivision L_a_e of a main macro path to first gadget's private R_a of a designated macro path, color b_e of that main path: its default nonmatching occurrence is L_u R_a_e, its other occurrence is its own diagonal, and its remaining slot is free (main modifications only change middle v-colors, whose replacements are local private labels). Color b_e is not incident to L_a_e; destination belongs to other component. Each endpoint has degree two before this connector. Then link the q gadgets by the previous chain connectors L_b→next R_a of private color p_e of the source path (not incident to L_b, degree-two color and endpoints). These connectors consume distinct free slots, preserve all actual row-owner pair uniqueness, and connect the main and every gadget in actual full graph. The initial allowed-edge face excludes their IDs. Count

    C = 11m+21q = 109m/8,
    N = 3C = 327m/8,
    retained edge count = 23m+45q,
    partial count including connectors = 23m+46q,
    missing slots per row class = 10m+17q >36.

Apply the deterministic proper slot completion lemma: form arbitrary residual triples, repair offending repeated pairs only within new triples by swapping a coordinate with a new donor avoiding at most 36 bounded-degree conflicts, strictly decreasing repeated-pair potential. The older retained and connector materials are untouched. The completed actual inventory is square cubic proper, with three actual exact dual row colors L,R,U and full incidence connectivity. Forbidden completion edges do not affect the literal selected matching/packing objective. No favorable symmetry of the completed graph including forbidden edges is assumed; the current allowed incidence graph permits the actions below. The initial supplied face really contains the diagonal rainbow of the main component and a rainbow matching in every expanded gadget, so has a native exact target.

Fix threshold epsilon=1/22 and b=floor(C/22). With m≥16 multiple16, b≥m/2 (indeed C/22=109m/176≈0.6193m). For any actual matching of this allowed family let bad colors be zero parities relative a=1_C. Choosing one actual edge per odd color gives a legal original packing W=C-|B|, D=3|B| as established in the mothers. Thus nonfar threshold |B|≤b yields D≤N/22. Later the actual produced bound is even smaller.

## 2. Initial far-core and per-pin support obstruction

Let V_local denote the 2k possible bad local labels, V_main the 2m possible bad main labels, V_gadgets the 3q possible bad macro color labels of all expanded K33 gadgets. All sets disjoint.

The actual bad-support compatibility graph on these possible bad colors is EXACTLY the join of K_{3q} on V_gadgets with the disjoint union K_{2k} on V_local and K_{2m} on V_main:
- Any local response subset is an allowed matching choice, all local pairs cooccur as desired; main mode has all 2m bad main labels and no local bad label. No main/local pair cooccurs.
- In a K33 gadget, any specified two of its three macro colors are the two bad colors of the monochrome matching in the remaining color, so its active macro labels are a clique. Across gadgets parity choices independent, so all gadget labels mutually compatible.
- Every gadget choice is independent of the main/local component, so every gadget bad label can cooccur with any possible label of that component.
No other color ever bad.

Every local label has degree 2k-1+3q = m/2-1 < b. The b-core rule (delete current degree<b) peels all 2k local labels. The remaining main and gadget active labels form a complete graph on 2m+3q vertices, all degree above b, so precisely the core. All local-mode matching parities have at most 2k+2q=3m/8<b bad labels, whereas main-mode parities always have at least 2m>b bad labels. Hence the exact set of FAR parities consists of the single main response multiplied by all 4^q gadget support choices.

The true product counts in the initial face are

    ordinary perfect matchings = (2^m+1) 6^q;
    distinct parity support = (2^k+1) 4^q;
    affine parity rank = (k+1)+2q;
    core size = 2m+3q;
    far support size = 4^q.

Crucially, a pin requiring a main-core color c bad forces the main mode of the main/local component, but imposes NO condition on the independent gadgets. Therefore EVERY such pin has true support size 4^q, exponential in m. A pin requiring a particular gadget macro color c bad is met by exactly 2 of its four local parity vectors (the two distinct monochrome colors other than c). Other factors unrestricted, so its support size is exactly

    2 · 4^(q-1) · (2^k+1).

All core-pin support counts truly exponential as m grows. The far-only algorithm with a small cap cannot finish these full distinct support lists at this initial stage. This is an explicit conditional-method boundary, not a hardness claim: later target-compatible face acquisition changes the family. No metric or affine-hull overrelaxation was used in the counts.

## 3. Mechanical two-stage symmetry face acquisition

The supplied allowed incidence graph has connected components; the expanded K33 gadgets can be mechanically recognized by their actual degree-three L/R roots (three per shore) and tracing the nine degree-two internal chains of length five. Their allowed U color degrees distinguish the three macro colors of degree three from private degree-two colors. This is merely a convenient actual recognition certificate for this strict family, not a requirement for the general orbit rule; a marked bounded-valence GI test can acquire the verified relevant orbit on any actual component. Automorphisms within a component extend identity outside; all current forced IDs/forbidden edges treated as in the mother's verified group procedure. The fact that the full completed inventory is connected through forbidden edges cannot obstruct this allowed-graph symmetry.

### 3a. Objective-preserving mandatory-orbit stage

In each expanded K33 component, choose a genuine degree-three U color/material and find its edge orbit under the verified allowed component automorphisms. As in mother §4b, the Latin translations (i,j)→(i+a,j+b) extend along actual paths, permute colors/private labels and act transitively on all nine midpoint edges, which form one orbit. Every component perfect matching uses three of these midpoints, so that orbit is mandatory (also verified by ordinary max matching after deleting the orbit in the actual graph). Force one arbitrary orbit representative. All objective counts of the old fixed-size matching family are preserved, because any matching meets the orbit and can be mapped to include that representative; full color parity count permuted and outside choices untouched. In particular any exact target remains representable, but specific parity vectors can change.

Each K33 component now has exactly two completions: rainbow and one monochrome permutation, with objective values still 21 and 19. Its parity support size and ordinary matching count are both two, rank 1, and active bad labels are the two macro colors other than that monochrome color. The main/local component is unchanged. Thus

    ordinary PM = (2^m+1) 2^q;
    distinct support = (2^k+1) 2^q;
    rank = (k+1)+q;
    core size = 2m+2q;
    far support = 2^q;
    main-core bad pin support = 2^q;
    gadget-core bad pin support = 2^(q-1) (2^k+1).

The compatibility graph now has gadget clique2q joined to the same local/global components, all local degrees 2k-1+2q<b, hence stated core. All local-mode parity bad counts are still ≤2k+2q<b and all main-mode far.

This stage strictly preserves the entire set of attainable global odd-count objectives (by the symmetry proof, or directly each gadget still offers {19,21}), but the far-support/core-pin burden remains exponential. We do not pretend the mandatory orbit stage alone proves a small-support condition.

### 3b. Exact target-only sibling-erase stage

For each forced midpoint, take its actual macro color c. An exact rainbow target has exactly one edge of that color. Delete the other two same-color actual middle edges (in the CURRENT allowed component), keeping the chosen one forced. This is target-safe because any true exact target of the earlier face can first be mapped by the allowed symmetry to contain the chosen representative; in its image no sibling of that color is selected. Equivalently direct fixed-color stabilizer transitivity on the three middle edges gives the same one-orbit exact branch. The retained monochrome completion uses both siblings, so is excluded; the retained rainbow completion remains unique. The action is NOT general preservation of the near/odd-count spectrum when an exact target does not exist. This is appropriate for the exact YES vs legal fixed-gap NO problem: preserve a true exact target if present; verify any returned actual below-gap near word. Restricting a NO input cannot invent an original physically valid such word.

After this mechanical choice in every K33 gadget, they each have one allowed matching, all their colors odd. No target labels were supplied to make the representative choices. Their fixed material selections can either be kept as forced offsets in the parity query or their now-unique actual parity response merged into the current graph. The main/local component remains unchanged. Thus

    ordinary PM = 2^m+1;
    distinct support = 2^k+1 (still exponential!);
    affine rank = k+1 (still linear in actual N);
    core size = 2m;
    far support = 1;
    EVERY surviving core-pin support = 1.

Indeed the only remaining possible bad labels lie in disjoint local clique size2k≤b, peeled, and main clique size2m, retained. All nonfar modes are the 2^k local parity subcube, and only the main response is far. Unlike a generic support-size shortcut, the acquisition reduces precisely the PER-CORE-PIN support premise required by the far-only algorithm, while leaving exponential total near support and exponentially many actual PMs. This combined use of verified symmetry target-covering choice and measured far-purity acquisition is the point of the strict construction.

## 4. Actual near backend after acquisition

Run the preceding far-only b-core algorithm on the final restricted family. Each core-pin support singleton is confirmed by q=0 hash-bucket purity: one actual bad-color pinned matching witness, then ask every other actual color for opposite parity under same pin; on the amplified correct-query event all are impossible, so list consists of its one main parity. Union/dedup gives the one true far difference d_main nonzero. Deterministic conditional-expectation hash finds one binary row u with u·d_main=1, or simply choose any nonzero actual coordinate of that verified singleton. Query target u·z=u·1; the retained true rainbow is feasible, and all matching witnesses surviving that hash are local modes with all gadget colors good. Thus regardless which surviving witness is returned

    |B(M)| ≤ 2k=m/8,
    W=C-|B(M)|,  D=3|B(M)| ≤ 6k=3m/8=N/109 < N/22.

All actual row counts of its odd-color packing are 0 or 1. Some modes attain this upper bound, so we can validate the worst possible returned parity instead of an easy known exact target. The physical near witness predicate is valid for the original completed inventory even though matching choices were restricted (selected actual material edges only); all forbidden completion labels are zero. At no point does a restriction-based NO claim establish global fixed-gap NO without a separately verified promise transfer. The only general guarantee is conditional on original YES exact target retained by the given initial face and subsequent target-safe actions. No generic initial favorable face acquisition or low per-core-pin support proved.

## 5. Independent relabelled actual finite replay

Companion:
B2-native-actual-composed-symmetry-far-core-pin-support-main-local-K33-target-safe-exact-control-NAV-20261228.js.

Fixed analytic controls m=16,32,64, q=2,4,8, k=1,2,4. Construct partial allowed components and actual forbidden connectivity chain, deterministically complete residual degrees/pair properness, verify full native connectivity, then independently permute each actual row class ID and scramble retained versus forbidden material ordering. The independent parser sees only retained actual graph IDs, detects connected components, discovers degree-three hubs and traces actual degree-two chains. For the main component it checks odd chain lengths1/5/17 and the single main permutation cycle vs local two options, computes exact path parity menus; for each K33 gadget checks nine length-five chains and all 3!×3! root permutations' actual color-consistent maps, confirming midpoint orbit/stabilizer and ordinary matching infeasibility after deleting the whole orbit. Force arbitrary actual orbit reps (no target labels), check local objective spectra pre/post, then perform target-only actual sibling forbids and verify unique target local completion.

The parser verifies disjoint actual retained color sets across components. It computes exact global support/ordinary counts by products, actual affine ranks by GF(2) local parity differences, bad compatibility graph via actual local parity cooccurrence and complete joins across independent different components, global bad-count HISTOGRAM by convolution of local distinct support counts, and exact per-pin support counts as local support multiplicity times other component support products. It never enumerates the huge initial or intermediate global Cartesian matching/ support product. After exact target-compatible face restriction, enumerate the remaining small finite control's actual distinct main support and fixed gadget offsets, compute actual final b-core, replay the q=0 core-pin purity logic against this independently exact support, build far list and deterministic CE hash. These finite purity queries use the exact derived support as oracle, not a rerun of the generic randomized parity determinant backend (proved in the mothers). Verify ALL surviving parities nonfar, choose the worst surviving parity, reconstruct actual matching and disjoint packing, check every original physical row. Thus exact target is not smuggled as the returned word.

Exact recorded values:

    m                 16           32                  64
    N                 654          1308                2616
    completion swaps  76           126                 226
    b                 9            19                  39

    Initial support   48           1280                1114112
    Initial rank      6            11                  21
    Initial core      38           76                  152
    Main pin support  16           256                 65536
    Gadget pin supp.  24           640                 557056
    Initial far list  16           256                 65536

    Mandatory support 12           80                  4352
    Mandatory rank    4            7                   13
    Mandatory core    36           72                  144
    Main pin support  4            16                  256
    Gadget pin supp.  6            40                  2176
    Mandatory far     4            16                  256

    Target-safe supp. 3            5                   17
    Target-safe rank  2            3                   5
    Final core        32           64                  128
    Every pin support 1            1                   1
    Final far count   1            1                   1
    q0 pin queries    7008         27968               111744
    Hash rows         1            1                   1
    Survivors         2            4                   16
    Worst W           216          432                 864
    Worst D           6            12                  24

Before ordinary matching counts are 2,359,332; 5,566,277,616,912; and 30,983,446,494,107,742,248,739,072. After exact target-compatible gadget restriction they remain 65,537; 4,294,967,297; and 18,446,744,073,709,551,617. Thus asymptotically the remaining total ordinary counts and distinct local parity support remain exponential even after the key per-core-pin collapse. Worst verified D=N/109, all actual rows 0/1, positive legal weight W≤N/3. These are fixed analytic arithmetic controls, not sampled raw loggirth data.

The composition relies on previously separately audited target-safe orbit and far-only core arguments (C7/B4/C4 peers on mother results), explicit independent component product, and exact replay. No general guarantee of acquiring such a favorable face, of symmetry on arbitrary high-girth input, of small far-core pin supports after safe reductions, or of universal NP⊆BPP/QP is asserted.
