# GF2 mismatch affine hull inside the actual copy-discrepancy face

2026-12-28 C7. Cross-field strengthening of actual real discrepancy affine-hull/minimal-face coordinate-reattachment and paid coordinate-span closure. Uses an exact one-bit parity oracle on the true retained incidence states. Binary mismatch zero is equivalent to signed discrepancy zero, while its affine rank can be much smaller. Strict analytic actual positive parity4 phase carrier below. No generic small rank or full-saturation claim.

## 1. Actual binary mismatch and exact conditional parity oracle

Keep verified original owner factors, necessary class literal representation, true complete exact-one local menus and actual private witnesses, actual retained factor-incidence width w, deleted incidence set E' of size m. As before a feasible relaxed state z has global shared bit b_c and local copy beta_e at e=(B,c)∈E'. Its REAL signed discrepancy d_e=b_c−beta_e∈{-1,0,1}. Define binary mismatch

    p_e = b_c xor beta_e = d_e mod2∈GF2.

Actual agreement at every deleted edge iff p=0 iff d=0, precisely original exact backfill. This is not the same as treating an approximate real mean zero as actual agreement.

Optionally apply previous exact real convex-origin margin/support-face reduction: if origin outside true conv(D), exact NO. Otherwise have rational mu* with mu*·d>=0 on every old feasible state and exact minimum0, retaining attainable real face states Z_F with mu*·d=0. All genuine exact targets remain. If no convex restriction desired, use mu*=0 and the whole retained relaxation instead. In either case the permitted state set is nonempty (else exact NO).

For any actual binary query a∈GF2^m, compute whether parity a·p(z)=q (q∈{0,1}) is achievable in Z_F, and return an attaining state when yes. Key XOR separation:

    a·p = xor_shared c [ (xor_{e=(B,c) deleted} a_e) b_c ]
            xor xor_B [ xor_{e=(B,c) deleted} a_e beta_e ].           (1)

Use ordinary retained incidence-state DP with ONE extra accumulated parity bit of these terms from already forgotten vertices. Shared class forget contributes its global term; factor forget contributes local copied term. Join XORs child parity bits (disjoint forgotten sets). Factor state either full explicit menu pattern or partial commutative aggregate product. In latter case, deleted-copy fold stores for each (deleted contribution product, parity of queried local terms) minimum attained local real supporting objective −sum mu*_e beta_e and a backpointer. Adding each deleted bit updates product and XOR parity and takes min cost, correct by additive future objective. At factor forget combine with retained partial product, require actual acceptance, add factor term and local parity; shared term contributes its supporting real cost. At root for desired total parity q, minimize exact mu*·d among feasible such states. If no state or minimum>0, no state of that parity in Z_F; if minimum=0, actual returned witness belongs to Z_F. No negative minimum possible. Without real face mu*=0, ordinary parity feasibility.

Every parity-conditioned DP cost and transition exact; supporting costs rational polynomial-bit from prior face acquisition. Extra parity flag at most factor2 in active root resource/deleted fold, constant-factor join blowup. Runtime K^O(w+1) poly(input,witness cost), for previous complete explicit/finite aggregate state bound K. No general high-rank weighted deleted-code parity oracle assumed. Conditional query is genuinely on attainable face, not mod2 of fractional or real-hull points.

## 2. Exact GF2 affine hull acquisition, cross-field rank bound

Get some actual attainable face state and mismatch p0. Maintain S⊆GF2^m spanned by collected actual differences p(z)+p0. For basis a of annihilator S^perp, query parity opposite to a·p0 with (1), constrained to the actual face. If achievable, actual witness difference outside S, append. Repeat until every annihilator basis direction has only a·p0 attainable. Then all actual p lie in p0+S, and collected actual differences give reverse affine hull inclusion. At most m dimension increases, O(m^2) exact parity queries and Gaussian steps. This computes actual binary affine hull, not guessed local parity equations.

If 0∉p0+S, exact NO: any exact target gives p=0 and lies in every permitted face. This can occur despite real origin convex membership (abstract d={−1,1} gives p=1 constant). If origin in affine hull, all attainable p lie in linear S. Let k2=dim S measured. When real face V=aff(D_F) has also been acquired as earlier, k2<=dim V ALWAYS on the same true state set: form integer difference matrix all attainable d−d0 (conceptually; not enumerate), reducing mod2 gives rows p+p0. Any independent mod2 minor has odd determinant, hence is nonzero over Q. Thus binary rank never exceeds real affine direction rank, and may strictly drop due to sign changes. No bound on either rank generally.

Choose k2 actual deleted coordinates J such that projection S→GF2^J injective (independent coordinate restriction rows by Gaussian). Reattach just J original consistency edges. Extend decomposition adding ONLY selected Boolean class endpoints to all bags; factor vertices per bag unchanged. Recompute exact retained DP minimizing mu*·d as before. Empty or positive optimum => exact NO (exact target would survive with d=0). Minimum0 gives old actual face state with selected p_J=0, hence p=0 by injection, d=0 and true original exact word via actual private witnesses. Without face just use feasibility. Runtime acquisition O(m^2) original DP calls, final 2^O(number distinct added Boolean endpoints) K^O(w+1) poly(input); in particular 2^O(k2) factor. Fixed w, polynomial K and measured k2=O(log N) gives deterministic polynomial exact solver. No generic small k2 or cap failure NO.

## 3. Partial binary closure, combined real/binary payment, legal face objective

For ANY selected coordinate set J actual reattached, let Cl_2(J) be coordinates e whose restriction on S lies in the GF2 span of selected coordinate restrictions (includes identically zero ones). Every actual face state agreeing on J must p_e=0 for all Cl_2(J). Real closure Cl_R(J) from prior affine face V similarly forces d_e=0. Since actual p_e=0 iff d_e=0, when BOTH hulls acquired can iterate

    J_0=J,   J_{t+1}=Cl_R(J_t) union Cl_2(J_t)

up to stabilization (contains J_t and at most m strict additions). These are IMPLIED zero coordinates, not physically reattached edges. Induction gives actual d_e=p_e=0 on entire closure of any feasible new face state. Either closure alone also works. No implication across fields assumed beyond actual binary disagreement equivalence.

With previous actual owner weights w_e, residual payment is sum of w_e outside chosen measured closure. Optimize on genuinely reattached J-edge graph lexicographic (mu*·d, Delta), where Delta is previous signed selected-incidence discrepancy =3W_actual−N exactly for hard complete local exact-one menus and true owner/fractional copy accounting. Empty, positive first, or positive second after first zero is exact NO, because any original exact target maps to d=0 with both0. Otherwise actual returned state on face, already legal by Delta<=0, and Qactual (hence Dactual) at most residual owner payment since all implied zero incidences agree. This is stronger measured gap-facing partial reattachment, not arbitrary rank/cost guarantee.

For heavy owner subset H choose a GF2 basis of its coordinate restriction span on S, or real basis on V, reattach only those actual coordinates; compute both closures. Previous grouped endpoint rank-cover acquisition also works over GF2 by submodularity of span rank (standard greedy scope as previous). Fixed measured residual payment <epsilon N and small selected endpoint count give prior exact-YES vs fixedgap promise solver. Outside promise only verified legal near word unless p=0. No generic favorable rank/payment.

## 4. Strict actual parity-four phase carrier

First construct proper positive exact-one module for parity

    d = a xor b xor c,

external Boolean labels a,b,c,d distinct. Shared forced-zero F from standard three proper rows (F,G,P),(F,H,P),(G,H,P), forcing F=G=H=0,P=1. Every force label otherwise fresh except common F. The following module's private labels fresh, and F can be treated as already verified constant0 in exact targets.

Use eight selector bits h_sigma indexed by the eight valid parity patterns sigma=(a,b,c,d). For each external label r∈{a,b,c,d}, make a fresh complement r' and row (r,r',F), so r'=1−r. Enforce sums of selectors on the following five GROUPS of four patterns:
   a=1 output a;
   a=0 output a';
   b=1 output b;
   c=1 output c;
   d=1 output d.

For each group split its four distinct selector labels into two pairs. Make fresh pair-sum u,v and fresh complements u',v'. Add five rows

    (h_sigma1,h_sigma2,u'), (u,u',F),
    (h_sigma3,h_sigma4,v'), (v,v',F),
    (u,v,r'),

where r is the group's output, and its complement r' already defined (for output a', its complement a). These exact-one rows imply u=h_sigma1+h_sigma2, v=h_sigma3+h_sigma4, r=u+v. Each row proper and distinct, with fresh pair labels per group even if selector pairs recur. Four external complement rows + five groups times five rows =29 logical rows per module, all positive. Enforcing two a-groups gives sum of all eight h=a+a'=1. Thus chosen unique selector determines all four external bits by the specified sums, and they satisfy exactly the parity-four relation. Conversely any valid external parity pattern sets its selector1, all others0, all pair sums and complements determined, satisfying every actual row. Unique logical private extension. All labels occur and all module owner rows connected (common F connects the complement rows, external and selector-sum rows attached). This is an exact complete eight-pattern boundary menu, not merely a GF2 projection of arbitrary parity words.

Use m>=1 pairs of such modules:
* central factor C_i external (a0,a1,y_i,x_i) enforcing x_i=a0 xor a1 xor y_i;
* leaf factor L_i external (b0,b1,y_i,x_i) enforcing x_i=b0 xor b1 xor y_i.

a0,a1 shared across all central factors, b0,b1 shared across all leaf factors; each pair shares its particular y_i,x_i. Every module's private labels separately fresh. All modules share forced-zero F (represented constant) and separate one force gadget owner block. Logical actual rows total M=58m+3, proper distinct (separate private selectors/complements); actual incidence connected via F and module links. Apply established 21-times positive occurrence-cloud compiler, N=21M proper connected square cubic. Use selected verified within-cloud aliases and forced F constant; assign every original payload owner to its module/force factor, all private logical cloud rows to own factor, shared label cloud internal rows allotted once to an incident factor. Those cloud rows extend any aggregate phase with fresh local split features; exact local boundary menus and actual private physical backfill remain exactly the logical eight-pattern menus. Actual original ownership disjoint and complete. No raw stock, no hidden type acquisition.

Outer factor-incidence graph has bounded width: use one bag containing {a0,a1,b0,b1,C_i,L_i,y_i,x_i} for each i and connect these bags in a tree, phase label subtrees connected, every actual incidence edge covered. Width at most7 independent of m; isolated force group if F treated constant can attach a singleton bag. Delete only edge (L_i,x_i) for each i. Retained width no larger; explicit menu size8.

For any relaxed state write A=a0 xor a1, B=b0 xor b1. Global x_i=A xor y_i, local copied x_i=B xor y_i; y_i retained. If A=B then every signed discrepancy zero; if A≠B, all d_i∈{−1,1}, and independently attain either sign by varying each y_i (choose A=1,B=0, y_i=0 gives +1, y_i=1 gives −1). Every choice extends all actual local module menus simultaneously. Therefore

    D = {0} union {−1,1}^m.

Its real convex hull is the full cube [-1,1]^m, origin strictly interior, minimal face full, real affine rank m. But actual binary mismatch menu is exactly {0, allones}, GF2 affine rank ONE for any m. Reattaching any single x_i incidence forces agreement at all others by actual binary rank, giving exact physical backfill. This is a strict unbounded real rank to rank1 improvement even after real minimal-face reduction. Easy structured YES calibration, not a lower bound on other algorithms.

## 5. Alias scope check for the strict carrier

True exact shared assignments are parameterized by independent bits a0,a1,b0,y_1,...,y_m, set b1=a0 xor a1 xor b0 and x_i=a0 xor a1 xor y_i. All these named shared coordinates have distinct nonzero GF2 normals on the independent phases, so no boundary forced bit or signed pair alias between distinct labels. Furthermore their sign characters are distinct nonconstant characters on full phase cube; orthogonality of these characters plus constant implies no real affine equation among these original named boundary coordinates holds on all true exact targets. There ARE the stated genuine GF2 parity equations, not pair aliases.

Can select selector pair grouping to avoid accidentally introducing a private pair-sum label representing a phase-parity output shared by distant modules: on a=0/1 or b=1 groups pair by fixed c and varying the other phase bit; on c=1 or d=1 groups pair by fixed a and varying b. For each pair subset, simultaneous flip (a,b) holding c,d fixed either exits its group or changes the fixed a/b pair choice, so changes membership for some valid state. Likewise flip (c,d) holding a,b fixed either exits group or changes fixed c choice, so changes membership for some valid state. Individual selector bits have these same two non-invariances. Thus each such private sum/selector (and complement) genuinely depends on individual phase orientation and local y, not merely their common phase parity. All valid local patterns occur among actual original true assignments above. Flipping both central phase bits while holding leaf phases and y fixed preserves true global parity relation and all leaf boundary bits; varying y_i changes no other i boundaries. These variations rule out true signed aliases of such private module features across different modules (except named external-complement aliases to their already shared external variables, which are harmless if identified). This is a useful logical carrier check, not a complete full physical affine saturation analysis. We deliberately keep the verified cloud aliases and forced F as chosen representation; no claim that the strongest simultaneous real/GF2 saturation yields identical quotient/factorization.

No arbitrary small GF2 mismatch rank, no arbitrary factor acquisition, no NP claim. Independent audit requested.
