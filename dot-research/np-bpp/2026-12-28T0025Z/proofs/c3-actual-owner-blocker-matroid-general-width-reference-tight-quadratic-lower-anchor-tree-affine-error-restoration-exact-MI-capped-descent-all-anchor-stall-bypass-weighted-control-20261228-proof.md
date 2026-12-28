# Reference-tight general-width owner reward surrogate: quadratic count lower, subdominant tree and affine error restoration

2026-12-28. New actual nonenumerative descent backend under verified missing-threat blocker matroid, no laminar/tropical/small-error condition on reward families and no width2 restriction. For any reference basis of actual missing flags, each weighted OR-of-flags reward has explicit concave quadratic count LOWER exactly touching reference count; aggregate negative pair terms become constant-complement metric. For arbitrary such metric, anchor max-min subdominant tree underestimates quadratic objective; restore EXACT reference by a valid affine pair-loss lower correction (stronger exact two-bit pattern interpolation where available). Result is tree-cut concave laminar count plus affine, exactly optimizable by previous one-cell ordinary matroid intersection. Thus actual capped reference reward monotone nondecrease, strict if surrogate gains, physical candidate verified; one step from true-tight chart upper cert gives true defect nonincrease. Genuine strict actual weighted N300/M500 control: all seven uncorrected anchors max reward4/4/7/7/7/7/7 < reference8 (no certified improvement), affine restoration gives max8/8/10/10/10/10/10, actual weighted D4→2, unweighted D2→2. All32 allowed chart words/16,000 row truth checks, proper distinct exact balanced, no retune or hidden word. No generic global/strict progress or physical optimum.

Credit: preceding actual capped owner-threat + Galois blocker matroid, exact pair-weight tree metric and arbitrary anchored subdominant approximation, laminar cell matroid rounding; standard MM (minorize and maximize), pair Boolean affine lower and weighted matroid intersection. New reference-tight quadratic/metric/tree minorizer with loss restored, nonlaminar high-order reward descent, strict all-anchor bound stall bypass. No generic quadratic optimization claim.

## 1. Actual fixed chart/context and basis reference

Fix actual incumbent, selected bad labels X, independent allowed row owner edges (<=3 per group, actual sign cap3 automatic for balanced exact-five; no coupling quotas), actual reference owner chart M0. Prior two-sided capped H>=true weighted physical defect D, H(M0)=D(M0). Exact missing flag construction incl fixed linear owner cost thresholds:
    H* = min_owner H = K−max_{T feasible} R(T),
    R(T)=sum_j w_j 1[T∩L_j nonempty], w_j>=0,
actual finite flag ground F, actual reward supports L_j (physical penalty classes, singleton thresholds; any finite width, in capped physical source <=4). Simultaneous flags feasible iff every actual owner group has a surviving edge, explicit minimal blockers size<=3. Here assume actual circuit elimination verified so independence matroid M, rank r. R monotone so max over bases. Actual chart choices induce FULL missing flag set J(M) feasible, H(M)=K−R(J(M)). Any actual feasible T backfills owner chart via surviving edge per physical row, which may have more missing flags, so R increases. In particular if T is a BASIS (maximal independent), its backfilled chart has full missing set exactly T: additional flags would be a larger feasible set, impossible. Hence exact H=K−R(T) for every such backfill, not just inequality. Physical least closure and original rows separately checked.

Acquire reference basis T0 by greedily extending actual full missing set J(M0), polynomial matroid oracle. Monotone R implies R(T0)>=R(J(M0)) and H(backfill T0)<=D(M0). If extension strict, already true upper strict gain relative M0. No target labels. For fixed-bank repeated descent can start at ANY basis T0. Capped H fixed during the following optimization, do not silently update threat classes mid-step. r0, q, degenerate rank direct trivial where needed.

## 2. Separable concave quadratic LOWER to arbitrary reward, exact at reference counts

For reward label j with actual subset L_j and reference count s=|L_j∩T0|, define integer-count lower function q_j(t), t=|L_j∩T|:
- if |L_j|<=2, use q_j(t)=t−binom(t,2), which EXACTLY equals 1[t>=1] for t=0,1,2.
- if larger and s=0, same q_j(t)=t−binom(t,2). At t0 value0, t1/2 value1, t>=3 nonincreasing with value<=1 (can be negative). Hence globally <= binary hit reward and exact at s=0.
- if larger and s>0, use
      q_j(t)=1−(t−s)^2/s²
            =(2/s−1/s²)t − (2/s²)binom(t,2).
  At t0 (count0) value0, at every t>=1 at most1, equality at t=s. May negative away from reference, harmless for LOWER. Coefficients nonnegative on linear count and nonnegative on subtracted pair term (s positive integer).
This is on INTEGER counts, no interpolation assumption yet. For arbitrary label width, all rational polynomial bit size (s<=|F|). Empty reward labels constant0 omit.

Aggregate
    Q(T)=sum_j w_j q_j(|L_j∩T|)
        =sum_i alpha_i x_i−sum_{i<k} c_ik x_i x_k,
with alpha_i=sum of actual linear coeff weights across labels containing i, c_ik=sum of their actual nonnegative pair coeff weights for both i,k. Exact expansion because binom count2=sum unordered distinct pair products. Thus Q(T)<=R(T) for EVERY flag subset, Q(T0)=R(T0). Pair coefficient signs crucial nonnegative c. Q not necessarily globally nonnegative/monotone, optimize only bases justified by ORIGINAL R monotonicity. Calculation O(total label size²) rational (input polynomial, actual width<=4). No assumption all labels independent or disjoint.

## 3. Arbitrary metric/tree lower and reference-tight correction

On bases size r,
    Q(T)=sum_{i∈T} alpha_i − C binom(r,2)+sum_{unordered i,j⊆T} d_ij,
    d_ii=0,d_ij=C−c_ij for distinct, C>=max(1,2 max c).
Exact identity fixed rank. d a true metric because C/2<=d_ij<=C and symmetry, triangle as earlier. For any actual anchor o, construct max-min Gromov similarity closure gbar with h_i=d(o,i), g_ij=(h_i+h_j−d_ij)/2, resulting subdominant actual weighted tree pseudometric d^o_ij=h_i+h_j−2gbar_ij<=d_ij, exact anchor distances. Prior proven algorithm, polynomial, no four-point condition. Verify distances and leaf IDs. Let
    Q_o(T)=sum alpha_i x_i−C binom(r,2)+sum_{i<j} d^o_ij x_i x_j,
    delta_ij=d_ij−d^o_ij>=0.
Then exact Q−Q_o=sum_{i<j}delta_ij x_i x_j. This can be LARGE on T0, so vanilla tree underestimator need not certify any gain even if its max much below current R.

Define affine restoration
    A_o,T0(x)=sum_{i<j, i,j∈T0} delta_ij (x_i+x_j−1).
For Boolean variables product x_i x_j>=x_i+x_j−1 (four patterns); all other pairs lower0<=product. Nonnegative deltas, so A<=Q−Q_o for EVERY basis, equality at T0 (pairs in T0 both1, others product0). Therefore
    L_o,T0(T)=Q_o(T)+A_o,T0(T) <= Q(T) <= R(T) for EVERY actual basis,
    L_o,T0(T0)=Q(T0)=R(T0) EXACT.
No approximate error or small distortion bound needed for reference equality. Correction may be negative away from T0; no issue reward lower. Polynomial O(q²). Constant −sum_{ref pairs}delta retained exactly. 

Optional sharper affine correction mechanically on actual blocker BASE domain: for each pair i,j enumerate four bit patterns, test feasibility among rank-r bases by requiring included set P independent (contract P), delete excluded set Z, check rank r−|P| in remaining contraction. Exact greedy rank. If at most three corners feasible, product x_i x_j interpolates exactly by affine function on those corners (any 3 distinct square vertices affinely independent; size1/2 choose any rational solution). Replacing corresponding lower term by this affine product only increases LOWER on all feasible bases and remains tight at T0. Covers loops/parallels/coloops/cocircuit coverage without hidden assumptions. If all four corners feasible use above lower plane (0 when not both reference selected, x_i+x_j−1 when both). This optional strengthening does not require general two-root projected chart consistency beyond matroid feasibility. No joint pair independent claim.

## 4. Exact surrogate optimization and honest monotonicity

Root actual weighted tree for d^o, each descendant cut leaf set U_e actual flag subset, length ell_e>=0, laminar cuts. For size-r T, unordered selected-pair distance sum equals sum_e ell_e k_e(r−k_e), k_e=|T∩U_e|. Thus L_o,T0 = affine coefficients and constant (incl restoration and linear alpha) + sum of concave integer count functions on a LAMINAR family, regardless ORIGINAL reward sets or metric. Use preceding exact backend:
- interpolate each phi_e(k)=ell_e k(r−k) between ALL integer knots, concave PWL; arbitrary signed affine term allowed.
- solve exact rational max LP over blocker base polytope (rank separation via SFM) and epigraph/hypograph linear inequalities y_e<=each extended segment line, y_e>=0 safe on count range. Negative affine correction doesn't alter feasibility/integrality proof. No extra arbitrary objective cap.
- choose ONE count cell [floor(k_e*),ceil(k_e*)] for each actual descendant set at LP optimum, auxiliary laminar tree and singleton/root bounds; at integer use equality. Laminar cell specific integer bounds plus total r is exact matroid base polytope (previous symmetric exchange and integral tree-flow proof). On cell objective affine. Weighted ordinary matroid intersection with M yields integral common basis attaining ≥fractional optimum, hence equality; exact count knots recover true L. No enumeration of all possible cells or general nonconvex minimization.
Runtime polynomial rational input size per anchor, actual flag/blocker verification as prior. Try each of q actual anchors (or fixed predeclared subset); each feasible and exact. No approximate metric error threshold required. 

Obtain basis T1 maximizing L for selected anchor, T0 feasible ⇒
    R(T1)>=L(T1)>=L(T0)=R(T0).
Thus FIXED capped H nonincrease when backfill through actual independent owner choices. If surrogate optimum strictly above R(T0), strict cap decrease; tie may still improve exact R, directly check. Choose best actual measured R among all anchors, include T0. Can iterate with same fixed R, new reference basis per step, accepting only strict R gains. If original physical row weights unit then all reference-false linear edge costs integer, threshold gaps integer, other rewards integer, R integer bounded by total reward weight O(m W)=O(m²) (one selected edge/group, at most linear W cost per edge by prior proofs). Hence polynomial number of STRICT fixed-bank reward increases, but termination only local stall of predeclared surrogate optimization. Arbitrary rational weights no bit-polynomial count of strict iterations claimed. Saturating global exact optimum not established by this MM process.

Physical distinction: original M0 true-reference-tight H(M0)=D(M0), and T0 extension H<=D(M0); one successful strict capped step relative to this T0 gives actual D_new<D(M0). Fixed-bank successive reward increase lowers H and always preserves D<=D(original M0), but actual D need not be monotone between later steps if old cap overestimated different charts. Keep best verified physical word. For actual monotone strict defect descent, rereference AFTER verified strict actual gain (rebuild threats/costs/flags, recheck blocker matroid; not guaranteed to continue), at most m STRICT unweighted defect improvements (weighted int range W), each accepted actual decrease verified. No general strict step or small useful initial H. Positive H optimum/stall not source NO. 

## 5. Strict ACTUAL weighted ALL-anchor conservative stall bypass (fixed recipe checked once)

Five bad physical rows A_i=(a_i,p_i,q_i), i=1..5, allzero incumbent, X all five actual bad IDs. Allowed owners only a_i or p_i, reference a_i; third q_i literal physically present but not allowed owner in this restricted bank. Five actual unary copy rows (¬p_i,v_i,f_i), fixed owner +v_i. Two good pair-loss rows
    (¬v1,¬v3,u13), (¬v2,¬v3,u23), each weight3,
fixed first negative owner. Two single-threat rows
    (¬v4,u4,w4), (¬v5,u5,w5), each weight1,
fixed negative owner. Two initially good critical rows
    (¬a4,r4,s4), (¬a5,r5,s5), each weight2,
fixed negative owner. Every other row weight1. All private names distinct, all physical rows proper. Core 35 vars (a,p,q,v,f each5, pair private2, singleton private4, critical private4),16 rows. No old sign count >2 positive or3 negative; add one dummy to n0=36. For each missing occurrence to 2+/3− append (ell,¬F,¬G) with two globally fresh labels, fixed −F owner; qpad=5*36−3*16=132 rows,264 fresh. Group fresh labels into88 triples (U,V,W), four OR3 with positive supports {U,V},{V,W},{U},{W}, negatives others, fix first negative as owner. Thus N=300,M=16+132+352=500, all balanced exact5. Fresh allzero always because no rule/seed head, pad/filler always physical true. No majority lower; sign cap3 actual by occurrences. 

Reference closure {a1,...,a5}, weighted D4 (two critical rows false), unweighted D2. Actual allowed choices bits b_i=1 for p_i. Only rules p_i→v_i, so all physical chart outcomes exact:
    H=D_weighted=4−b4−b5+3(b1 b3 + b2 b3).
The single-threat rows pay b4+b5, critical pay2(1−b4)+2(1−b5). Unweighted D=2+b1b3+b2b3. Capped threat classes E_i={A_i,p_i} for v_i; pair penalties AND E1/E3, E2/E3, singleton E4/E5. Critical false linear owner token usage valid tight charges2 x_Ai,a_i for i4,5, thresholds F4={A4,a4},F5={A5,a5}. Ground order E1,E2,E3,E4,E5,F4,F5; only minimal blocker circuits {E4,F4},{E5,F5}. E1,E2,E3 free coloops; rank5 ground7, four bases (bitmasks 31,55,79,103, every basis has all first3 E). Reference full missing set exactly basis31; no extension improvement. Reward pair supports {E1,E3},{E2,E3} weights3, singleton E4,E5 weights1, singleton F4,F5 weights2; K=12, exact R basis values [8,9,9,10]. Nonlaminar pair rewards, exact quadratic q for all supports<=2. True cap min2, ref4. 

Choose C=6 (2max c), anchor tree surrogate as preceding max-min closure. Full deterministic ALL seven anchors (q7, no tuning):
- anchors E1 or E2: delta losses only unordered pairs E3−each of four neutral flags E4,E5,F4,F5, each3. Every basis selects E3 and exactly two neutrals; loss6. Uncorrected tree max R_o=4<reference R8. Ref correction from pairs E3-E4 and E3-E5 restores6 at ref, decreases 3 per replacement; corrected values [8,6,6,4], max8 (ties baseline, no strict).
- anchors E3,E4,E5,F4,F5: delta only pair E1,E2 weight3. Both endpoints coloops, every basis loss3. Uncorrected values [5,6,6,7], max7<reference8. Affine restoration of this reference pair is CONSTANT3 (x_E1=x_E2=1), so corrected values exact R [8,9,9,10], max10 strict. 
Thus even scanning ALL anchors, prior conservative subdominant-tree reward certificate has max7<current8, cannot certify any descent from true reference; this does NOT say reevaluating a vanilla tree optimizer might not improve actual (here some do). New tight restoration provides strict certified gain: max10 versus ref8, choose basis103={E1,E2,E3,F4,F5}, backfill A4/A5 p, first three a. Physical closure {a1,a2,a3,p4,p5,v4,v5}, both critical rows repaired, both singleton rows false, weighted D2 (from4), unweighted D2 unchanged. No SAT or unweighted improvement. Exact cap optimum in THIS measured restricted bank (all actual choice chart table confirms), not global raw optimum.

Independent finite verification one run of fixed recipe: all300 exact 2+/3− root counts, all500 rows proper AND distinct; all32 allowed complete owner charts evaluated by exact least closure, all16,000 original row truth checks, actual chosen sign cap<=3. Weighted D equals above exact cap every chart; unweighted D above checked. Reference mask0 weighted4/D2, best masks24–28 (little-endian b choices) weighted2/D2, chosen certificate mask24. All 7 anchors ×4 actual bases, exact delta and affine correction values independently computed. Companion JSON complete chart choices/flips/bad row IDs/weighted-unweighted cap table and all-anchor matrices/tables. No retuning. This carrier is pair-only for the strict anchor-correction control; general-width q proof above separate, not claimed empirical high-order necessity.

## 6. Scope

One reference-tight reward surrogate is universal over a **verified actual blocker matroid base domain** of missing flags, for arbitrary actual finite reward support widths; no laminar/tropical/small tree error assumptions. But blocker matroid acquisition and reference true-tight capped H assumptions essential, independent owner caps only. Optimizes affine-restored under-reward exactly, not necessarily max true R globally. Strict fixed-bank R improvement conditional, actual true defect decreases when starting from tight upper or explicitly verified. All-anchor conservative stall bypass actual weighted control only; unweighted source not solved. No promise useful margin/number of re-references or universal exact SAT, no NP⊆BPTIME(n^{O(log n)}) / NP⊆BPP proof.
