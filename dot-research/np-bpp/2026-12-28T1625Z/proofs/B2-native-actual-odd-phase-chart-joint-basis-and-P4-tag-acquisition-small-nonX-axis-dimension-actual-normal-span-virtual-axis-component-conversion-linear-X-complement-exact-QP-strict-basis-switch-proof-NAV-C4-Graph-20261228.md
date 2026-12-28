# B2 native actual odd phase chart: joint basis and P4 tag acquisition by small non-X dimension, actual-line span compression of virtual guard axes, and exact linear complement synthesis

**Main result.** A conditional deterministic quasipolynomial (in a measured small parameter) **phase basis AND common operation-tag acquisition** theorem, directly addressing the missing coordinate-chart structure, not merely the fact that each native odd row has syndrome rank at most two. After exact unary-rank saturation, suppose there exists some arbitrary invertible phase-coordinate basis, possibly with virtual basis normals not among actual material labels, in which all actual row factors admit a single global mixed P4 preserving tuple using at most k **non-X axes** (AND, OR, or majority instead of parity). We mechanically find such a favorable chart if it exists, in N^{O(k)} 2^{O(k²)} poly(N) time, with exact complement synthesis and global tag consistency. At k=O(log N) this has the target n^{O(log n)} form on this comparator class. It gives a true exact native solver after successful acquisition via the prior implicit-factor mixed backend. There is no assertion such a comparator exists for every native highgirth YES or NO instance. Failure to acquire a comparator is UNKNOWN, not exact NO.

Novelty: unlike a supplied basis, independently hitting every local plane, or a supplied low-rank subgroup, we prove that even **virtual** non-X axes may be reduced to a subspace spanned by actual material normals; then joint choose its basis, solve a single binary linear projection for a compatible all-X complement, and enforce simultaneous actual guard/majority tags. The actual complete phase chart remains the solver domain. No arbitrary per-row basis changes or independent owner labels. No raw stock run. C4's independently frozen rank-one/two single forbidden affine event exact P4 classification and global ordinary 2SAT tag backend are the local mathematical inputs; in particular credit
`c4-nav-native-actual-implicit-GF2-rank-one-two-single-forbidden-affine-event-exact-mixed-P4-tag-coloop-guard-parity-classification-global-ordinary-2SAT-acquisition-proof-20261228.md`
and its implicit-factor exact semantic backend
`c4-nav-native-actual-implicit-low-rank-affine-allowed-syndrome-table-mixed-idempotent-tag-zero-fiber-small-support-closure-compression-Gaussian-guard-least-projection-majority-XOR-exact-semantic-backend-proof-20261228.md`.
This proof does not duplicate those local classifications or claim a generic small hidden-coordinate quotient.

## 1. Native exact target and mechanically obtained odd affine chart

Let the actual square positive cubic inventory have N material bits x_i and N original exact-one row owners, each incident to three distinct actual materials and each material incident to three rows. Exact target x satisfies every actual count=1. In particular every row has XOR parity one, so solve the actual GF(2) system Ax=1 by exact Gaussian elimination. If inconsistent there is no exact target. Otherwise express all material bits on an actual affine phase chart

    x_i = b_i + ell_i(z),   z in GF(2)^d,

where the phase domain is unrestricted and ell_i is a homogeneous linear functional. All exact targets occur here; the phase chart may contain other odd words. Let V=(GF(2)^d)^* denote the d-dimensional space of phase normals. The full material normals span V since the parametrization is injective. The affine offsets b_i and normal coordinates are known exactly.

For each actual row r, parity one makes its count either 1 or 3. Its only forbidden local event is that all three material bits equal one. Let W_r be the linear span of its three normal readouts. Their sum equals zero (the affine row identity's homogeneous part), so dim W_r<=2. A zero-rank row is constant: if count3 no exact target; otherwise remove it as already satisfied. A rank-one row has an actual condition on one phase linear functional; its forbidden count3 event is either empty (row always satisfied) or one of the two values. In the latter case an exact target is forced to the opposite value. Add that necessary affine pin, recompute the phase chart and repeat until none remains. This uses exact actual identities and is target-safe; each nontrivial pin lowers d or gives infeasibility, so polynomially many iterations. These are not arbitrary canonical pins.

At the final open stage every still constrained actual row has rank two. Its three homogeneous normals are distinct nonzero vectors summing to zero, hence are exactly the three nonzero lines of W_r. All three are actual material normal labels. The forbidden count3 event is one affine syndrome on W_r; equivalently there is a unique linear evaluation

    chi_r : W_r -> GF(2)

describing the forbidden phase values on its span. Compute it by requiring each original bit's normal readout to have value 1+b_i (GF2), consistent with odd parity. Since W_r rank2 and z ranges over all d independent phase bits, the forbidden syndrome is genuinely attainable in this odd chart, not an impossible event silently imposed.

Write Lset for the set of distinct nonzero normal vectors occurring as one of these actual rank2 row labels. In particular EVERY nonzero vector of every W_r is in Lset. This fact is important to the actual-line spanning proof below. All original row owners and affine pins are retained for independent exact verification.

An arbitrary alternative phase coordinate basis B of V is an ordered collection of d independent linear forms, yielding new Boolean phase coordinates t_j=B_j(z). No change of the actual affine solution set is made. In these coordinates each rank2 row condition is a literal rank2 single-forbidden-syndrome Boolean factor. Its coordinate support is the set of basis positions with a nonzero column in its two-equation syndrome matrix.

## 2. Local P4 classification needed for the joint basis theorem

P4={A,O,M,X} denotes AND, OR, majority and binary parity of three inputs. A coordinate tuple p is a preserving tuple of a row factor if its coordinatewise operation maps three allowed phase words to another allowed word. The global target is to have ONE common p on the basis coordinates preserving all actual row factors.

Use C4's exact classification for a rank2 single forbidden affine event over GF(2), in the following specific form.

* If its coordinate support size is two, its forbidden event fixes those two bits. It is a binary clause relation. The tag restriction is exactly sum of signed capacities<=2, where strong A at forbidden bit1 or O at forbidden bit0 has capacity0, M has1, and X or opposite guard has2. In particular two X tags cannot preserve such a row; one X with a non-X tag is allowed only if the other is its strong guard.
* If its support size is at least three and it admits a full active P4 preserving tuple, its syndrome columns have exactly one coloop coordinate g and the remaining nonzero columns are parallel. The coloop must be a **strong guard** A/O at its forbidden value chi_r(g). Algebraically the row plane is span(g,r'), where here g denotes the actual basis vector/linear form in W_r (unit coordinate) and r' is the other independent form after eliminating the g coefficient, supported on the remaining parallel-column basis positions. Conditional on the guard's forbidden bit, the allowed relation on those remaining positions is one binary parity equation. If there are at least three of them, every tag on that residual parity support must be X. If there are exactly two, their tags must be equal or dual according to the allowed parity; dual swaps A/O and fixes M/X, so in particular if one is X the other is X, and if one non-X the other is non-X. The all-guard support-three case is included: the coloop must still be the strong guard and the residual pair tags obey the parity rule.
* The required local relations on active P4 tags can be encoded as ordinary 2SAT using two bits per tag (A=00,O=11,M=01,X=10), equality/dual tag constraints, unary strong guards or X, and the binary clause capacity condition. C4 proved this full local classification and verified it exhaustively on the indicated small syndrome controls. A row with an inadmissible coordinate support has no P4 preserving tuple.

These conditions yield two structural observations we will use repeatedly. A support-two row's two basis axes themselves lie in W_r, and the support>=3 coloop basis axis also lies in W_r. Conversely a coloop coordinate is precisely the unit linear form in the row's span. A rank2 plane requiring a preserving active tuple always contains at least one non-X **basis line** (either its strong guard, or at least one axis of its binary clause support). Not merely some element of the span of all non-X axes: an actual basis axis must occur.

The local classification gives exact 2SAT once the phase basis is supplied. It does not by itself acquire a common suitable basis, which is the missing step addressed below.

## 3. Key actual-line lemma: span of virtual non-X axes can be generated by actual normals

Assume there exists a comparator phase basis B and a common preserving P4 tag tuple on it, with at most k non-X axes, i.e. tagged A,O,M rather than X. The basis may initially consist of arbitrary virtual linear forms in V. Call a non-X basis vector **used** if its own line belongs to any actual rank2 row plane W_r. Such a line is automatically in Lset, by §1. Other non-X axes are called unused, even if their coordinates occur in many row syndrome coefficient supports.

We first examine any occurrence of an unused non-X axis in the support of a row. If the row has support two, every involved basis axis is a line of W_r, contradiction to unused. If the row has larger support, its coloop is a line of W_r (and a strong guard), so the unused axis is not the coloop. If it were on a residual parity involving at least three axes, local classification forces X, contradicting non-X. Hence it can occur only in the **two-axis residual parity pair** of a support-three row whose coloop is a used strong guard. The partner of that residual pair is non-X, since their tags must be equal or dual. This includes both M/M and guard/guard allowed types; X is selfdual and never paired with a non-X tag in a preserving residual pair.

Build a graph on the comparator's non-X basis axes. Join h,k whenever they form such a residual parity pair of an actual support-three row (multiple edges harmless). For each edge, the form h+k is exactly the residual parity linear form, in W_r. In GF(2) it is a nonzero actual row-plane line, hence in Lset. Although h,k themselves can be virtual, their sum is an actual material normal line.

A component with NO used vertex can have all its tags changed simultaneously to X. This preserves every actual factor:
* none of its vertices appears as a binary-clause axis or a coloop, since those are used;
* every occurrence is in one of the residual pairs just described, and its other non-X partner is connected by the corresponding actual edge, hence in the SAME component;
* changing both paired tags to X preserves either parity equation (equality or disequality), since parity is selfdual and preserves both affine fibers under three inputs;
* the strong guard coloop is used and therefore cannot be changed in a rootless component; its sign/value condition is unchanged;
* other row coordinates are unchanged.
Axes absent from all row supports cause no issue; an isolated unused one may likewise be changed to X. Thus the still preserving comparator has no more than k non-X axes, and every remaining component has a used vertex.

Let H be the span of the remaining non-X comparator basis vectors, dimension k'<=k. For each component choose one used root g and a spanning tree of its residual-pair edges. The root g is an actual line in Lset. Each tree edge vector h+k is in Lset too. These root and tree-edge vectors span every basis axis of the component: recover the axis at a vertex by summing its actual root and the edge vectors along the tree path. There are exactly as many supplied vectors as original axes for that component, and they are independent because they span that many independent original basis axes (or prove by leaf elimination). Different components involve disjoint original basis subsets, so their combined vectors form an independent generating set of H.

We have proved:

    If an arbitrary virtual-basis preserving P4 tuple with <=k non-X
    axes exists, then one exists whose non-X span H has dimension <=k
    and is generated by <=k actual independent normal lines in Lset. (1)

The non-X AXES themselves need not all be actual normals, and we do **not** impose that stronger false assumption. It is enough that their SPAN has an actual generating basis. The tag changes were conversion of complete rootless components to X, not local retagging of an arbitrary used guard or its partner. This is the essential acquisition step.

## 4. Given H and its ordered non-X basis, exactly synthesize a compatible all-X complement

Enumerate a subspace H of dimension j<=k generated by actual normal lines, and an ordered basis B_H=(g_1,...,g_j) of H. These g_i may be any virtual vectors in H. We seek a preserving full phase basis extending exactly these axes with all other axes tagged X, and all g_i tagged non-X (A/O/M). The all-X complement subspace U is not supplied.

Classify every actual rank2 row plane W according to whether W is contained in H.

### 4.1 External row planes W not contained in H

For a preserving basis of the specified form, an external row necessarily has

    W intersect H = span{g_i} for ONE g_i in B_H,          (2)

and the tag on that g_i is the strong guard determined by chi_W(g_i). To see necessity:
* If the support is two, and both basis axes belong to H, then W contained H, excluded. If neither belongs to H both tags X, inadmissible. Hence exactly one belongs to H, must be a strong guard (binary clause capacity with the X axis), and its line is the intersection.
* If support at least three, the unique coloop g must be a strong guard, hence belongs to B_H. Remove its coefficient from the other row normal r'. Because W external, r' has at least one axis outside H, carrying X. If the residual parity size>=3, all its tags are X. If size=2, the other tag must be equal or dual to X, hence X. Thus the entire residual parity form lies in the span U of the X complement axes. Consequently W=span(g,r') with r'∈U nonzero and its intersection with H is exactly the guard basis line.
These cases exhaust external planes; there cannot be an admissible external plane whose H intersection is zero or a line in H not itself one of B_H.

We can test (2) by exact GF(2) intersection. If false reject this H/B_H candidate. If true choose either independent h∈W outside that line.

Instead of choosing U by enumerating phase coordinates, seek the linear projection pi:V→H with pi|_H=id, whose kernel will be the complement. In B_H output coordinates this is a j by d binary matrix. Impose

    pi(g_l)=the l-th coordinate unit vector, for all g_l in B_H;
    pi(W) subset span(g_i) for every external W with line g_i. (3)

For the latter it suffices to require all output components except i of pi(h) be zero on the chosen other independent h. These are ordinary binary linear equations in the unknown jd entries. The first condition already fixes pi(g_i)=g_i. Necessity of (3) follows from the preceding comparator split W=span(g,r') with r' in the comparator's X-space kernel.

Conversely if (3) is feasible, choose ANY basis of U=ker pi, a complementary subspace of dimension d-j because pi restricts to the identity on H. For every external W, define

    r' = h + pi(h),

where pi(h) is either 0 or g_i. Then r' is nonzero in U and span(g_i,r')=W. In the resulting full phase basis B_H plus ANY U basis, the forbidden event is one specified value on the actual guard-axis coordinate g_i and a specified residual parity on U coordinates only. Tag g_i by the strong guard: output at its forbidden value happens only when all three input values at that coordinate have that forbidden value. Conditional on it, all three allowed input residual parity values are the opposite of the forbidden value. Tagging every U basis coordinate X makes the output residual parity the XOR of these three equal allowed parity values, which is that same allowed value. Thus the forbidden event cannot be created. This works even if the residual U form has support one (then the row is binary); it does not require sparsifying the chosen U basis further. The strong guard sign requirement is an exact unary constraint on g_i from chi_W(g_i) and is independent of the solution chosen for pi. Any change to the remaining syndrome offset due to pi(h) has no effect on the selfdual X parity argument.

We have shown exact external-row necessity and sufficiency of the intersection/linear projection conditions plus the stated guard tag signs for the desired non-X-subspace form, not just a sufficient weak cover.

### 4.2 Internal row planes W contained in H

Such a row depends ONLY on the known coordinates in B_H; all U axes have zero columns for this row regardless of pi. Express its two independent normals on B_H by exact coordinate expansion and determine its forbidden syndrome using the actual chi_W. Use the exact C4 rank2 local P4 tag classification / ordinary 2SAT encoding from §2. Require every g_l non-X (the two-bit code X=10 is excluded by one 2CNF clause). If a local internal row has no P4-preserving tuple in this basis it rejects the candidate. Conjoin all these actual internal tag constraints with the external rows' unary strong guard sign requirements.

The linear feasibility system (3) and the finite global guard/majority tag 2SAT have independent unknowns: the internal rows depend only on B_H, and external rows place no further tag restrictions on complement axes beyond X or dependence on the particular linear pi solution. Solve both exactly. If both succeed, take the computed kernel basis and global non-X tag solution: by §§4.1–4.2 this is a preserving full phase basis and common global P4 tuple for **every actual retained row**. If a comparator with H/B_H exists, its natural coordinate projection and actual non-X tags satisfy both systems, so neither exact solve can reject that candidate. This proves the desired joint construction.

Note particularly that simple independent line hitting is not sufficient: rows can hit basis axes but impose incompatible tags, or require a complement splitting several external planes simultaneously. Both are tested here.

## 5. Deterministic acquisition and true exact native solution

For each j<=min(k,d), enumerate all independent j-element sets of actual material normals from Lset, and take their spans H (deduplicate or tolerate repetition). There are at most |Lset|^{O(k)} choices. Enumerate every ordered basis B_H of H from its nonzero vectors by exact independence; there are at most (2^j)^j <= 2^{k²}. For each candidate perform §4, polynomial work in the actual row inventory and chart dimension. Return any successful full actual phase basis and global tag tuple.

By (1), an arbitrary comparator with <=k non-X axes can first be converted on rootless components, after which its remaining H is generated by actual independent lines and its precise non-X basis B_H occurs in this enumeration. Its natural projection and tags satisfy §4, so the search succeeds. Conversely success explicitly constructs and verifies a comparator. Thus acquisition is exact for the measured existence of some basis with <=k non-X P4 tags (or fewer after conversion), in time

    |Lset|^{O(k)} 2^{O(k²)} poly(N,d)
       <= N^{O(k)} 2^{O(k²)} poly(N).

At k=O(log N) this is N^{O(log N)}. At constant k it is polynomial. This is a parameterized XP/QP acquisition statement, not an FPT-in-k claim independent of N, and not an assertion such k is always polylogarithmic.

Once acquired, solve the exact phase CSP on its full d independent Boolean coordinates with the verified global P4 tags. Every still-active original row is a rank2 implicit affine forbidden event in these same coordinates. Use C4's actual mixed semantic backend: exact Gaussian syndrome support tests under coordinate pins; oriented least guard projection and canonical guard transfer; majority/affine residual product and exact support/equality Gaussian/2SAT solving. This is polynomial for the supplied implicit row-factor bank even though some rows have a long residual parity support, and every operation tag premise has now been mechanically verified. No arbitrary missing global phase constraints remain, since the coordinate basis is invertible and the complete affine odd chart is the solver domain.

If this exact semantic solver reports infeasibility, the original exact-one problem is infeasible: the initial odd chart and all unary-rank pins were necessary and target-covering, the basis is an invertible change of variables, and every original nontrivial row condition was retained. If it returns a phase word, evaluate EVERY actual material x_i and independently check all its original exact-one rows. It is automatically an exact legal word of weight N/3 by degree-three counting (an exact target forces N divisible by three). Conversely if no suitable basis is found in the structural search at proposed parameter k, report failure of that comparator bound / UNKNOWN, **never** actual NO unless an independent exact infeasibility argument already occurred in the unary saturation. The result is not a fixedgap lower certificate; for a known YES-vs-fixedgap-NO promise it is an exact conditional decision method.

## 6. Strict finite basis-change control: plane hitting alone is not enough

Take three phase coordinates e0,e1,e2 with binary integer assignment convention bit0=e0, bit1=e1, bit2=e2. Consider two actual rank2 syndrome factors:

    R1 = all 8 assignments except {0,3};
         W1=span(e2, e0+e1), forbidden e2=0, e0+e1=0.
    R2 = all 8 assignments except {1,4};
         W2=span(e1, e0+e2), forbidden e1=0, e0+e2=1.

These are certified literal rank2 single forbidden affine events. The standard basis (e0,e1,e2) hits both row planes (e2 and e1), and each row is individually P4-admissible. But their common tag constraint is inconsistent: R1 forces strong guard O on e2 and permits opposite residual parity e0+e1=1, so its two residual tags are dual; R2 forces O on e1 and permits residual parity e0+e2=0, so its two residual tags must be equal. Together e0 would simultaneously have to be A (dual of O at e1) and O (equal to O at e2). The fixed companion replay `B2-native-actual-phase-basis-joint-nonX-strict-three-phase-basis-switch-exact-replay-NAV-20261228.js` independently checks that the exact full local tag tables are

    T4(R1) = {OAO, AOO, MMO, XXO},
    T4(R2) = {AOA, OOO, MOM, XOX},

with coordinates e0,e1,e2, disjoint sets. The companion fixed 64-tag truth-table replay verifies them independently. Their common allowed phase words are exactly {2,5,6,7}; relative to base 2 the differences 7,4,5 form a GF(2) basis, so this intersection has **full affine hull rank three**. The success below is not simply forcing a hidden linear phase equation.

Choose H=span(e1,e2), basis (e1,e2). The external projection requirements give pi(e0)=e1+e2 (with pi identity on H): W1's projection must lie in span e2 and W2's in span e1. Its kernel is the actual 1-dimensional complement spanned by q=e0+e1+e2. On full basis (e1,e2,q), both W1,W2 are binary planes, their respective strong guard axes are e2,e1 with forbidden value zero, and residual q is tagged X. Thus the common tuple (O,O,X) preserves both. The exact replay verifies this coordinate change and both actual allowed tables. This strictly separates basis-line hitting from joint basis/tag acquisition, and demonstrates the linear complement projection can repair a fixed-basis failure without an affine-hull rank reduction.

It also has a simple complete positive logical exact-one realization. Introduce actual logical labels

    g'=1+e2, a=1+e0+e1, q'=1+q,
    h'=1+e1, b=e0+e2, q=e0+e1+e2.

Take logical exact-one rows (g',a,q') and (h',b,q). Their allowed bits are precisely R1,R2 for the indicated phases (the eight cases checked by the replay). Add the complement row (q,q',F) and the standard three-row force motif (P,F,G),(P,F,H),(P,G,H). On the actual odd chart of this logical source, the force motif gives P=1 and F=G=H equal to one phase bit; its rank-one exact constraints force that bit zero by §1. The complement row now gives q'=1+q. The first two rows' odd affine equations determine a=1+e0+e1 and b=e0+e2 from the three freely chosen phase coordinates e1,e2,q (equivalently e0,e1,e2). Thus after the exact unary saturation the three-dimensional logical chart and its two nontrivial rank-two row factors are precisely as stated. Example phase word 2 gives a true exact target.

All six logical exact-one rows are positive, with the displayed force motif. The preceding generic verified positive occurrence-cloud compiler (21× per logical row) may be used for its known complete semantic witness backfill to a proper actual cubic inventory (N=126 for this logical source). This note claims only that prior **semantic compiler/backfill** transfer, not that we independently ran the compiler or verified a raw lifted normal chart identical to the logical chart. The strict basis-change comparison is exact on the explicitly derived logical quotient chart; no raw highgirth construction or fixedgap transfer is silently asserted.

## 7. Measured parameter boundary and limits of the exact complement theorem

The parameter cannot be inferred small merely because local rows have rank two or the period chart has many solutions. A simple actual packing bound follows from §2: every rank-two row plane in a P4-compatible basis must contain at least one non-X basis line, which necessarily is an actual material normal. Consequently, for any nonnegative row-plane weights mu_r with

    sum_{r : ell in W_r} mu_r <= 1   for every actual line ell,

one has k >= sum_r mu_r for every comparator, even with virtual basis axes. Charge each row to one of its non-X basis lines. Each such line carries total weight <=1. This is a directly checkable LP obstruction for this parameter route, not an algorithm hardness theorem. Pairwise nonzero-disjoint rank2 planes give the elementary integer packing lower bound. If one deletes some measured paid rows, the same inequality applies to the remaining row bank only.

For example consider a connected complete logical source consisting of t independent exact-one triples (a_i,b_i,c_i), a complement row (a_i,bar a_i,F) for each triple, and the same shared three-row force motif. After rank-one saturation F=0, each complement label is 1+a_i and every original triple contributes two free independent phase normal directions. The active rank2 planes are a direct sum of t mutually nonzero-disjoint planes and d=2t. The source is true YES (choose a_i=1, b_i=c_i=0) and connected through the shared F. Any P4-compatible basis has at least t non-X axes by the plane packing bound. It attains t by choosing any two line axes in each plane and using one strong guard and one X at the forbidden bits. Its prior verified positive occurrence-cloud compiler gives semantic backfill for the connected logical bank (2t+3 logical rows, N=21(2t+3) under that compiler); again no claim of fresh raw odd chart computation here. This is an honest easy-YES parameter limitation, not a generic complexity consequence.

Also the projection solve in §4 is an **exact feasibility** solve, not an automatic optimizer of deleted plane weight. At the level of an implicit phase-factor bank, the fixed-H paid projection objective already can express arbitrary affine equation satisfaction: take H=span(g1,g2), additional independent axes u_l, and an affine equation A_i·y=b_i with nonzero row A_i. Define h_i=sum_l A_il u_l+b_i g2 and W_i=span(g1,h_i); h_i is outside H. Choose compatible forbidden signs forcing g1 strong, and fix tag A on g1,g2. When retaining W_i the projection condition requires the second output coefficient alpha2(h_i)=0, with alpha2(g2)=1 and alpha2(g1)=0. Thus it is exactly A_i·(alpha2(u_l))=b_i. The other projection component can be chosen independently. If needed add a row span(g2,u_0) on a fresh complement direction, with compatible strong sign, to realize g2 as an actual line and one more automatically satisfiable alpha1(u_0)=0 condition. The minimum count of such paid external factors equals the minimum unsatisfied affine binary equation count on this displayed abstract phase-factor subproblem. This is an exact representation identity; it is not a hardness reduction for arbitrary proper cubic raw instances, and it does not criticize the polynomial feasibility solve when no payment is allowed. It explains why dropping some linear projection equations to optimize owner payment needs additional structure rather than silently treating it as another linear feasibility problem.

No generic small non-X dimension, favorable basis, or robust small paid projection theorem follows. The value here is acquiring a joint common coordinate basis, actual normal-derived non-X span, exact X complement, and simultaneous tag compatibility under a measured comparator, with conditional exact QP complexity.

**Peer checks.** Graph independently verified unused non-X occurrence classification, component conversion (both parity pair tags changed together, used guard untouched), actual line span via root/tree sums, external projection necessity and sufficiency, arbitrary kernel basis with all X, and conditional search scope. The strict basis-switch finite replay checks both actual factor tag sets, empty common tag in the standard basis, full affine hull of their intersection, OOX after basis change, and the eight logical phase assignments. C4's prior exact local row classification and semantic backend are explicitly credited. No raw sample or new lifted stock.
