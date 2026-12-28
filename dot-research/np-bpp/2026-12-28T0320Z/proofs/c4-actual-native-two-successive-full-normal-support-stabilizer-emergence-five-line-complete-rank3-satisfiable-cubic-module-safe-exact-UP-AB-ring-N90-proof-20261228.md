# Two successive nontrivial full-normal-support stabilizers emerge after actual safe exact-one unit pins: proper cubic AB-ring + satisfiable five-line rank3 modules, fixed N90 replay

Frozen 2026-12-28, C4. Companion to c4-actual-native-adaptive-full-normal-support-stabilizer-verified-affine-rechart-polynomial-global-branch-budget-amortization-corollary-20261228.md (5,614B) and prior full-support signed phase/AB-ring chart. This is a strict **actual** connected proper cubic growing YES family with two nontrivial full stabilizer phases appearing sequentially after mechanically verified affine exact-one pins. First support stabilizer E1=span h, its full quotient initially trivial stabilizer, then actual A positive rows force a set of nuisance axes; on that restricted chart enlarged new stabilizer E2=span g appears at growing tangent dimension, and BOTH its phase values have actual exact solutions. A third trivial last-bit stabilizer can occur during final pins. No claim faster than complete unit propagation; indeed complete UP may also solve this family. This demonstrates the adaptive amortization theorem is meaningful beyond a single initial phase, not universal structure or NP inclusion. Pins are necessary for exact-one targets only, not used to optimize unconstrained odd-word objective. No highgirth/fixed-gap claim, no hidden source labels in replay.

## 1. Proper native satisfiable five-line module, complete homogeneous chart

Construct one actual N15 square cubic block. Actual material labels:
* one h;
* x_0,x_1,x_2 and x'_0,x'_1,x'_2;
* y_0,y_1; y'_0,y'_1; g_0,g_1; g'_0,g'_1.

Indices k=0,1,2 modulo3, sequences s=(0,0,1), t=(0,1,0). Actual row triples, in this fixed group order H,A,B,C,D:

    H_k=(h,x_k,x'_k)
    A_k=(x_k,y_(s_k),g_(s_k))
    B_k=(x'_(k+1),y'_(s_k),g_(1−s_k))
    C_k=(x_k,y'_(1−s_k),g'_(t_k))
    D_k=(x'_k,y_(1−s_k),g'_(1−t_k)).

All physical rows distinct proper triples. h occurs once per H row (3 degree); each x_k in H,A,C and each x'_k in H,B,D (B cyclic permutation). y pair receives s in A and 1−s in D: each label three occurrences. y' pair s in B and 1−s in C; g pair s in A and 1−s in B; g' pair t in C and 1−t in D. Thus every material degree3. Physical connectivity even if selected color incidences in H_0,A_0,A_2 removed: H rows connect each x_k to x'_k, A connects x0,x1 to y0 and x2 to y1; D connects x'0,x'1 to y1 and x'2 to y0, hence all x/x'/y connected via row vertices. B attaches both y' labels to x' group. C also links x to y'. Every color material h,g,g' retains ≥1 local row under those exclusions. All rows retain ≥2 local incidences. This elementary property used in graft proof.

For homogeneous actual kernel, each H gives x'_k=x_k+h. Equations A0,A1 give x0=x1 (same y0,g0). Equations B0,B1 have same y'0,g1 and use x'_1,x'_2, so x1=x2. Let common value x. Then C0,C1 use same y'1 but g'0,g'1, forcing g'0=g'1. C0,C2 use same g'0 but y'1,y'0, forcing y'0=y'1. B rows now force g0=g1. A rows then force y0=y1. Denote common g,y,y',g'. From A,B,C:

    y=x+g,    y'=x+h+g,    g'=h+g.

D automatically follows. All three h,g,x arbitrary; these named values satisfy all actual rows exactly over GF2. Thus actual material homogeneous readouts exactly seven distinct nonzero forms of span(h,g,x), dim3 rank12. Their multiplicities follow actual copy counts (h1; x,x+h each3; g,g+h,x+g,x+g+h each2). In physical odd chart y_phys=1⊕homogeneous value, if homogeneous h=0 and x=1, all original actual rows exactly-one for EITHER homogeneous g value. Indeed h physical1 and both x type/x+h type physical0 satisfy H; in all other rows the x/x+h occurrence physical0 while the g/g+h and x+g/x+g+h pair have opposite physical values. Conversely with h=0, exact H forces x=1, nothing further constrains g. This is satisfiable non-Fano module despite full rank3 nonzero normal support. A Fano plane would force one unsatisfied zero-plane; here only five of its seven plane types present and the two kernels for g choices omitted. No exact target supplied to solver.

### 1.1 Three jointly redundant actual rows for h/g graft

Use material IDs zero-based: h=0, x_k=1+k, x'_k=4+k, y=7..8,y'=9..10,g=11..12,g'=13..14. Actual rows in group order:

    0:[0,1,4]     1:[0,2,5]     2:[0,3,6]
    3:[1,7,11]    4:[2,7,11]    5:[3,8,12]
    6:[5,9,12]    7:[6,9,12]    8:[4,10,11]
    9:[1,10,13]  10:[2,10,14]  11:[3,9,13]
   12:[4,8,14]   13:[5,8,13]   14:[6,7,14].

Three explicitly redundant original row coordinates H0=0, A0=3, A2=5 even when all three removed: original actual incidence row XORs on supports

    {5,6,11,13},
    {0,1,9,10,12,13},
    {0,1,3,6,7,8,10,14}

are zero by direct pair cancellation of listed labels. First forces old residual of row5 zero from untouched rows; second forces old residual row0 zero from untouched; third forces old residual row3 zero using row0 already forced zero. Thus keeping the other twelve homogeneous row equations suffices to restore all original fifteen. This is exact row dependency, not ranksafe assumption.

Use row0,h material0 as h swap slot; use row3,g0 material11 and row5,g1 material12 as two distinct g swap slots. Their original normals are h,g,g from complete local chart. Each selected row and selected material incidence distinct. When some not used at chain ends, redundancy remains valid. Each color material retains local incidences, and local connectivity discussed above valid even if all three exchanged slots removed.

## 2. Actual AB parallel-ring base and exact graft of shared h,g

Use same A/B native physical construction as prior signed support branch note §4.1: actual Γ interaction cubic bipartite multigraph with t≥3 A/B pairs, two parallel active color edge IDs p_i,q_i between A_i and B_i and connector c_i from A_i to B_(i+1 mod t). All A use active slot0 connector c_i, slots1/2 internal p_i,q_i. ALL B are B-forced here with designated slot0 the actual connector c_(i−1), slots1/2 internal p_i,q_i. This differs from previous nonzero-branch Fano carrier where forced B designated internal. All true physical rows/degree proper from checked actual A/B block formulas; distinct parallel interaction color IDs use distinct physical shared row/material labels. Physical connected, N_AB=15t.

Complete local homogeneous solution gives all connector readouts identical h, each internal active pair p_i,q_i=p_i+h, A private u_i,u_i+h, B-forced no private and real zero normal present. Thus exact AB homogeneous rank d_AB=2t+1, independent axes h,p_i,u_i, full support {0,h} plus pairs for all p_i,u_i. Actual A positive row0 containing a2 readout h is redundant with other three A positives (XOR four row incidences zero) in EACH A block. All B-forced exact rows require physical p_i,q_i both0 via actual duplicate-zero rows {0,p_i,p_i},{0,q_i,q_i}; hence physical h must1 (homogeneous h0). With h0, exact A private triples force u_i physical0. Choosing homogeneous p_i=u_i=1, h=0 satisfies every actual AB row. If h=1 homogeneous, p_i and q_i actual opposite, so B-forced duplicate-zero actual row constraints contradict exact solution. All of this is physical exact necessity, not a pin for odd minimum.

Take m≥2 five-line blocks from §1 with t≥m. Attach each block i to a distinct A module using one incidence swap: A row0,a2 (homogeneous h) with block i row0,h_i material. Then for chain i=0..m−2, swap its block row5,g1 material with next block row3,g0 material. Each actual affected row changes one incidence label; all swap slots distinct, all materials degree preserved. All affected A rows original homogeneous residual forced zero by other three positive rows. All affected five-line rows old residual forced zero by their jointly redundant row equations from §1.1. Thus modified row equations impose exactly h_i=h_AB and g_i=g_(i+1) while retaining all original local charts. Conversely any common h,g with independent local x_i and AB p_i,u_i satisfies all old and modified homogeneous rows. This is full exact actual kernel:

    d = 2t+1 + m +1 = 2t+m+2.

h,g, p_i,u_i, x_i mutually independent. Each module now has full seven nonzero readout forms of span(h,g,x_i). Actual swapped readouts equal in every odd word by proved constraints, hence true physical row counts coincide with corresponding old local row counts on odd words. No reliance on invented branch labels.

Final physical N=15t+15m proper square cubic connected: each modified row retains two original local material IDs and gains one from another block, so cannot repeat a different block row with ≥2 own original local IDs; within five-line block row pair of its two non-swapped labels distinct (H_x,x' unique; A_x,y unique; A0 vs A2 different x and y; all other rows unchanged have local only). A chosen modified row gains distinct external h_i, others unchanged. Degree preserved via exact swaps, no duplicated material in a row. Local five-line connectivity retained by §1 (all removed incidences used color materials), local A remains connected through its other positive endpoint graph, shared color rows retained. Cross swaps attach every block to AB ring, extra g chain ties phases. Thus genuine connected proper native inventory; short cycles possible, no highgirth claim.

## 3. Strict sequential stabilizer emergence and exact target phases

Actual full homogeneous support on this physical connected inventory is

    S = {0,h,g,h+g}
        ∪ ⋃_(w = p_i,u_i) {w,w+h}
        ∪ ⋃_(j=1..m) {x_j,x_j+h,x_j+g,x_j+h+g}.        (1)

All axes independent as above. Translation h preserves it. Project by span(h), support becomes

    S1 = {0,g} ∪ {p_i,u_i: all i} ∪ ⋃_j {x_j,x_j+g}.  (2)

Its translation stabilizer is trivial: since zero present any preserving shift nonzero must be one of these labels. If shift g, it sends an unpaired AB axis w to w+g outside support. If shift an AB axis, it sends another distinct AB axis to their two-axis sum outside. If an x_j or x_j+g, it sends any AB axis to mixed absent label. Hence initial full E1 precisely span(h), rank1.

Branch on homogeneous h bit by actual support stabilizer (isolating h coset element in raw Gaussian basis, not known types). h=1 phase has no exact target by B-forced duplicate rows; actual safe UP can detect contradiction. h=0 phase initially live, physical h and all zero-normal labels1. Its actual A positive rows are exactly projected {constant1,u_i,u_i} or {constant1,p_i,p_i}; after h swap h_i physical identical. Therefore true local exact-one constraint forces actual equal readout u_i=0 and p_i=0 (physical bits), i.e. corresponding homogeneous evaluations1. This is a mechanically checkable affine pin from actual row data and current chart. Scan actual row IDs in natural order, with all A rows listed before B/shared/attached blocks; whenever a local exact row permits only one value for a nonconstant bit, impose that real affine pin, recompute support/stabilizer, restart natural-ID scan. No knowledge of p/u semantic names needed. Before these 2t pins, remaining support as (2) with some AB singleton axes removed. As long as any singleton survives, stabilizer trivial: if ≥2 by preceding proof, if exactly one, support size odd (even {0,g}+all pairs plus one), no nonzero binary translation can preserve odd-cardinality set. Thus raw rule does not branch on any new nontrivial stabilizer until ALL AB axes pinned, and A rows suffice to do that before later block rows.

After these genuine safe restrictions, homogeneous tangent of h0 phase retains independent g,x_i, dim=m+1. Actual full support (restricted normals; affine offsets tracked separately) is now

    S2 = {0,g} ∪ ⋃_j {x_j,x_j+g}.                      (3)

It is preserved by translation g. Quotient by g gives {0,x_1,...,x_m}, independent axes with zero, trivial stabilizer for m≥2 (shift one axis sends another to two-axis sum; if singleton not, m≥2 assumption). Thus **new full E2=span(g)** emerges after actual safe pins, at unbounded tangent dimension m+1. Both g phases have exact solutions: fix homogeneous x_i=1 for every block, independently choose g=0 or1, h=0, AB p_i=u_i=1. Full original physical exact row counts follow §1 and AB exact proof, and all swapped readouts equal. These are exactly two exact whole words because h forced0, AB axes pinned, H rows in every block force x_i1, then g free. Neither g choice can be excluded as impossible. Thus two nontrivial support-stabilizer phases genuinely occur with new legal target options, not due unverified branching.

Subsequent local pins can set x_i=1 (actual H row with h physical1 and x/x+h equal). If rule recomputes stabilizer after each pin, leaving one unpinned x gives support {0,x}, full rank1 stabilizer and one final two-way branch, only x=1 exact. This is trivial terminal phase, not the main E2 nontrivial mechanism. Even complete UP without branching might eventually derive all these pins and solve both g choices (no advantage claimed). The strict feature is new large-dimensional support-stabilizer emergence after genuine necessary affine restrictions and an observable natural row scan.

All pin soundness here is for exact original row count1, not for all odd words. No claim these restrictions preserve global odd optimum. If solving exact decision, every actual target belongs to exactly one phase and obeys the pins; leaf contradiction means no target in that branch. This is exactly semantics allowed by adaptive amortization theorem.

## 4. Fixed actual N90 replay (one predeclared stock, no tuning)

Standalone exact pure JS replay:
c4-actual-native-two-nontrivial-stabilizer-emergence-AB-ring-five-line-N90-safe-unit-rechart-fixed-replay-20261228.js (5,662B).

Fixed t=m=3, all Bforced designated actual connector h. Physical swaps in zero-based tuples (row,material,row,material):
    [0,2,45,45],[4,8,60,60],[8,14,75,75],
    [50,57,63,71],[65,72,78,86].

Actual raw incidence rebuilt: N90, distinct proper row triples and degree3 all materials, connected90 rows; Gaussian rank79, homogeneous dim11. Verify entire actual five-line aliases/sums/h,g equalities from computed raw homogeneous normals. Raw homogeneous support28, initial full stabilizer size2, actual raw mask0x600. Replay has no source roles in branching or pin scan; it computes exact tangent of all accumulated real affine pins, current offsets, all actual material normals and full stabilizer. It chooses a material with current normal equal to stabilizer nonzero element (zero coset exists in these controls), branches that actual tangent parity; where stabilizer trivial it scans actual rows in natural IDs, computes every achievable local physical triple in current affine chart (rank≤3) using exact tangent projected patterns, keeps true count1, derives a nonconstant actual bit pin iff common to all exact patterns, restarts. If no local exact pattern, contradiction. If tangent dimension0, check whole actual word exact. This is fixed exact-only UP rule, no optimizer retuning.

Measured trajectory:
* root support28/d11/Esize2, branch0 and1.
* first h0 branch support14/d10/E trivial. Natural pins (row,material,actual bit0) [0,0,0],[1,4,0],[4,6,0],[5,10,0],[8,12,0],[9,16,0]. After each, support counts13,12,11,10,9,8, dims9,8,7,6,5,4; first five stabilizer trivial, last size2. New branch raw mask0x8 relative current tangent, material56 representative. This is genuine second E at support8/rank4 (m+1).
* its two children each support4/d3/E trivial. Both pin [45,46,0] and [60,61,0], support3→2, dim2→1, then stabilizer size2 on last unpinned module. Third (trivial singleton) phase each has one exact and one conflict row75. Two verified exact full words W30, physical g bit respectively1 and0.
* first h1 branch support14/d10, after pin [12,18,0] support13/d9, actual conflict row14.
* Total four genuine branch nodes, five terminal leaves (two exact, three contradictions), max depth3. Initial expected two principal phase nodes; actual natural scan also branched final singleton separately in each g phase, recorded faithfully (no behavior changed). This is within ≤28 leaves global support budget. 
* Independently enumerate every 2^11=2048 actual original odd words, all actual 184,320 row checks, exactly two original exact words, equal to returned two words. All physical rank/readout and full original row checks pass.

No other stock or candidate selection; finite replay demonstrates exact mathematical structure, not performance on arbitrary large highgirth inventory. Full analytical growing proof covers arbitrary t≥m≥2 with t≥3 as above; no generic acceptance or advantage over complete UP. The nontrivial E2 exists at growing m+1 rank and both of its phases contain actual exact target, unlike simply branching a constant or a known forced phase. Standard row parity, Gaussian and safe unit logic credited. Novelty is exact proper cubic five-line complete chart and graft allowing successive actual full-support stabilizers after safe rechart.
