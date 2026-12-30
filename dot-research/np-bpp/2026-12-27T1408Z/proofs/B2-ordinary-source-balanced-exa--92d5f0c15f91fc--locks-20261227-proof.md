# Actual balanced exact5 majority-source YES with a linear defect and a linear energy barrier to every bounded-root local repair

2026-12-27. Genuine original proper signed OR3 SOURCE before any native compiler. A strict growing mechanism-specific impossibility: an exact-five source with every variable having exactly TWO positive and THREE negative occurrences, allzero therefore the true majority-literal assignment, linear initial error, and a linear-size energetic barrier to any source improvement by bounded-support moves. In particular ANY nonincreasing objective block-update bank with sublinear root support can be trapped, even permitting arbitrarily many auxiliary/neutral moves and no restriction on computational work inside each block. This is NOT a lower bound for unrestricted SAT/near algorithms or a claim about high SOURCE girth. The source has an easy global exact word. Credit prior B4 known-incumbent expander gate idea (unbalanced/nonmajority setting), actual majority obligation counting work, standard random permutation small-set vertex expansion. New point is the balanced majority-preserving incoming-merge and exact-five force/completion construction, and its true linear intermediary cost barrier. No ETH/NP implication. Parent-approved independent audit requested.

## 1. Elementary simultaneous small-set outgoing VERTEX expansion

Fix r a large multiple of three, root labels R of size r. Independently sample three uniform permutations pi_1,pi_2,pi_3 of R. Make actual labeled directed arcs from u to pi_l(u), for l=1,2,3. This is a directed 3-in/3-out multigraph; loops/parallel labels are fine for the abstract graph. Each incoming arc is assigned its own label l at its target. In the physical source below directed arcs will connect genuinely distinct root and private merge variables, so no physical repeated-variable clause follows from a loop or parallel abstract arc.

For T subset R write N^+(T) for union of its three images, and D(T)=N^+(T) minus T. We prove with probability 1-o(1) that
                |D(T)| > 5|T|/4 for every 0<|T|<=alpha r,
                         alpha=2^(-20).                                  (1)
Fix t=|T|, u=floor(5t/4), t<=alpha r. If |D(T)|<=u, there is a set U disjoint from T of size u with all three permutation images of T contained in T union U (t+u<=r). For each fixed T,U, each uniform image is a uniform t-subset of R, independent across the three permutations. Union bound gives
 P_t <= binom(r,t) binom(r-t,u)
                     [binom(t+u,t)/binom(r,t)]^3
      <= binom(t+u,t)^3 binom(r,u) / binom(r,t)^2
      <= [2^(27/4) e^(5/4) (t/r)^(3/4)]^t.
The last inequality uses binom(t+u,t)<=2^(t+u)<=2^((9/4)t), binom(r,t)>=(r/t)^t, and binom(r,u)<=(e r/u)^u<=(e r/t)^((5/4)t), since t<=u<=5t/4. Thus the base for t<=alpha r is <2^9 alpha^(3/4)=2^(-6). Split at sqrt(r): for all t<=sqrt(r) base is <=2^9 r^(-3/8)=o(1), sum geometric; for larger t<=alpha r use base<1/64 and sum geometric tail=o(1). With probability 1-o(1) no bad t or T occurs. Excluding |D(T)|<=floor(5t/4) proves strict (1), including integer rounding. Existence for all sufficiently large multiples r, not a claim one can verify all subsets in polynomial time.

Optionally the underlying directed multigraph is weakly connected with probability 1-o(1): a proper union of weak components S can be chosen 1<=|S|<=r/2, invariant under all three permutations. For t fixed this probability union bound is binom(r,t)^(-2), summing <=r/(r²)=o(1) because binom(r,t)>=r for 1<=t<=r/2. Physical source connectivity below does NOT need this event, due to actual completion-row links. No promise of high actual girth; indeed the force gadgets deliberately have short cycles/repeated unsigned scopes.

## 2. Actual majority-paid roots, three-input private merges and force gadgets

Create one Boolean variable R_v for each v in R. Partition actual root IDs into disjoint triples and make one allpositive proper OR3 row per triple. There are r/3 such PAID rows initially false at allzero. Each root has exactly one positive occurrence there.

For every target v introduce two new actual private merge variables M_{v,1},M_{v,2}. Let its three distinct LABELED incoming predecessor arcs originate at roots u_1,u_2,u_3 (these root IDs may coincide if permutations collide). Create five literal implications, each with its own true variable pad p_e and proper OR3 row (NOT a OR b OR p_e):
   R_{u_1}->M_{v,1}, R_{u_2}->M_{v,1},
   M_{v,1}->M_{v,2}, R_{u_3}->M_{v,2}, M_{v,2}->R_v.
Every arrow's endpoints are distinct actual variables even if some predecessor IDs repeat. Physical implication rows are distinct because every arrow gets its OWN p_e. There are 5r such rows and pad IDs, indexed i=0,...,5r-1 in a fixed deterministic order. Every implication row belongs to the target v's actual owner group. The root R_v has three outgoing negative occurrences (one per original labeled directed arc), and one incoming positive (from its own M_{v,2}). Each merge variable has two incoming positive occurrences and one outgoing negative. Pad p_i occurs once positive here.

For each p_i make a private force gadget with three fresh distinct variables A_i,B_i,C_i, five actual proper signed rows:
 (NOT p_i OR A_i OR B_i),
 (NOT p_i OR A_i OR NOT B_i),
 (NOT p_i OR NOT A_i OR B_i),
 (NOT A_i OR NOT B_i OR C_i),
 (NOT A_i OR NOT B_i OR NOT C_i).
All private A/B/C variables distinct between pads. If p_i=0 then A_i=B_i=C_i=0 makes all five true. If p_i=1, the first three, if all true, force A_i=B_i=1; then the final two cannot both be true, regardless of C_i. Hence ANY p_i=1 costs at least one true false physical force row, and cost exactly1 is possible (take A_i=B_i=1, either C_i). This robust penalty is not an imposed hidden pin. Distinct force rows by signed scopes; first three share one unsigned support, last two another, so no physical linearity/high-girth claim.

For each actual implication arrow a->b, the union of its own implication row and its own five force rows costs at least 1 whenever a=1,b=0: if p_i=0 implication false; if p_i=1 a force row false. Distinct arrows' force and implication OWNER ROW sets are disjoint. This remains true for arbitrary assignments of all their auxiliaries and arbitrary subsequent completion rows. At allzero all implication/force rows true. When all roots and merges are 1 and all p,A,B,C0, all implication/force rows again true.

## 3. Explicit balanced EXACT5 completion with no further variables

We fill all occurrence deficits with new actual proper rows, satisfied in BOTH the allzero baseline and the all-root/all-merge-one exact target. The completion uses existing private C_i variable slots, not an assumed free forced-zero padding. List the 2r distinct merge variables M_j in any fixed order j=0,...,2r-1.

Type A: for i=0,...,5r-1 add
                 (p_i OR C_i OR NOT C_{i+1 mod 5r}).
Each row proper (distinct p and consecutive distinct C indices), distinct by p_i, true at baseline and target with C=0. This uses one additional positive p_i slot, one positive C_i slot, one negative slot of each C (from previous row).

Type B: for j=0,...,2r-1 add
                 (NOT M_j OR NOT M_{j+1 mod 2r} OR NOT C_j).
Each proper and distinct by C_j, uses TWO actual negative slots of every merge M around the cyclic pairs, and one remaining negative slot of C_j for j<2r. Satisfied at baseline and target because C_j=0 there, even when both merges=1.

Type C: partition the remaining 3r distinct C_i with 2r<=i<5r into triples, add one allnegative proper row per triple (r rows). Each uses the remaining negative slot of these C, true at both words.

All original source rows are physical signed clauses, distinct: different implication rows have private different p; force rows use their own A/B/p or A/B/C and distinct shown sign combinations; fillers A contain p and two C, fillers B two M and one C, fillers C only C, bad rows only R. These types cannot collide; within type B the C owner labels unique, type C disjoint. No repeated variable in any clause, even abstract D loops. Occurrence and sign verification EXACT:
 - root R: outgoing 3 negative, incoming 1 positive, paid row 1 positive => 2+/3-;
 - merge M: incoming 2 positive, outgoing 1 negative, type B two negative => 2+/3-;
 - pad p: implication 1 positive, three force negatives, type A one positive => 2+/3-;
 - A: first three force rows two positive/one negative, final two negative => 2+/3-; B same;
 - C: last two force rows one positive/one negative, type A one positive/one negative, type B or C one negative => 2+/3-.
Thus EVERY variable occurs exactly five times, sign-balanced 2/3; allzero is the actual majority-literal assignment of the whole source, not a chosen nonmajority seed. No variable has hidden occurrences outside the inventory.

Physical counts:
                        n = r+2r+4*(5r) = 23r,
                        m = r/3+5r+25r+5r+2r+r = 115r/3.
Check 5n=3m. The actual incidence is connected: type A cyclic rows connect the entire C sequence and every pad p to it; force rows attach A/B, and each root/merge touches an implication pad via an actual clause. This holds independently of abstract D connectivity. Allzero has precisely the r/3 paid rows false and every other actual row true. Set all R/M=1 and all p,A,B,C=0; paid triples now true, all implication heads true, force gadgets satisfied, fillers A/B/C true via negative C. This is a genuine exact original source witness. There is no approximate target or source NO claim; baseline defect fraction is D0/m=(r/3)/(115r/3)=1/115.

## 4. Exact physical response and true linear source-repair barrier

Let x be ANY actual source assignment, not necessarily close to either displayed word. T={v:R_v=1} its PAID ROOT flip set relative to allzero. The number h(T) of paid triples hit by T is exactly the number of repaired initially bad rows; h(T)<=|T|, and remaining such defect is D0-h(T), D0=r/3.

For each v in D(T)=N^+(T) minus T there exists an actual selected predecessor root u in T with a directed labeled arc u->v. Follow that arc's REAL path inside v's private incoming-merge network, from R_u=1 through M_{v,1},M_{v,2} or just M_{v,2} to R_v=0. This true sequence of actual variables must include a 1->0 transition. Its own implication/force owner group therefore costs at least one by Section 2, regardless of all pad/helper/merge choices. For DISTINCT target v these owner sets are disjoint: incoming predecessor arrows and the two merge-outgoing arrows were created specifically for their target v, and all pad force rows are private per actual arrow. Do not count path length, repeated predecessor arcs, or multiple v paths as extra units; choose only one justified unit per external target. All these rows are disjoint from the paid triples. All completion rows have nonnegative defect count and cannot offset the lower bound. Thus for every actual word
               F(x) >= D0 - h(T) + |D(T)|
                     >= D0 - |T| + |D(T)|.                               (2)

In fact the first inequality is EXACT MINIMUM response over all non-root variables for fixed T. Set M_{v,1} to OR of the first two actual incoming root bits, M_{v,2} to OR of that bit and the third root. All first four implication arrows of this target then satisfied with pads0; final arrow may fail precisely when R_v=0 and some predecessor selected, exactly v in D(T). Set all pads/force helpers C/A/B=0, their force rows true; all completion rows true independent of merge bits by their negative C literals. This yields exactly one failed implication per external target, and precisely the remaining paid triples. Therefore
             min_{all non-root actual values} F = D0-h(T)+|D(T)|.           (3)
This also shows the family is easy globally (all R1 has h=D0,D(T)=empty). It is an exact physical weighted-response count, not a hardness claim from a surrogate expansion statistic.

On the high-probability event (1), (2) yields
        F(x) > D0+|T|/4  for every 0<|T|<=alpha r,     F>=D0 if T=empty.    (4)
This bound is over ALL auxiliary values, so arbitrary many neutral private changes cannot circumvent it.

### Nonincreasing bounded-block algorithms and even small paid excursions

Start from actual majority baseline allzero, F=D0. Consider ANY sequence of actual source words with each move changing at most alpha r distinct paid ROOT bits (other auxiliary bits may be changed arbitrarily!) and F nonincreasing. Until T first becomes nonempty, defect>=D0 and thus exactly D0. A first nonempty T would have |T|<=alpha r and by (4) F>D0, impossible. Hence T remains empty forever, defect cannot improve. In particular any nonincreasing update block with total physical support o(n), or with max root touch <=alpha r=(alpha/23)n, is trapped. This includes uniform minimum-heatbath with any candidate bank of such blocks; no positive-margin objective-path contraction certificate to stationary actual optima can hold on this input/bank, because it would imply expected cost goes to OPT=0 whereas this actual start cannot improve. No assumption of single-bit moves or absence of neutral private moves. Pure private word changes may be neutral, but they cannot move the core through the energy barrier.

Stronger even for NONMONOTONE moves: suppose each change touches at most alpha r/2 paid roots, and a sequence from T=empty reaches ANY word with F<D0 (not necessarily exact). By (4) the final T has |T|>alpha r. Let the first intermediate state with |T|>alpha r/2 occur. The previous one has <=alpha r/2, so this state has alpha r/2<|T|<=alpha r, even for arbitrary add/remove choices (one move changes at most that many ROOT bits). Using (4) its actual defect is strictly larger than
                             D0 + alpha r/8.
This is a linear energy barrier Omega(n) in actual original false-row count. Thus bounded-support searches that allow only o(n) intermediate defect overhead above this incumbent also cannot find any strict gain along their actual path. This does NOT constrain algorithms that jump to globally many roots, solve nonlocal linear/matching/other structure, change representations without traversing physical words, or simply find the displayed easy SAT target. No universal difficulty or runtime lower bound. It is stronger than disconnected optimum phases alone: the trapped incumbent has true LINEAR excess cost, whereas exact target exists. Sign balance and genuine majority baseline hold, but high source girth does not (private force scopes repeat); no contradiction to prior high-source-girth majority marking/repair results.

## 5. Independent finite physical replay (parent audit, no new run here)

Parent independently materialized the complete actual source with r=30, Python Random(seed=20261227), first triple-permutation sample (random.sample of the r actual roots per permutation). Actual n=690,m=1150, all proper distinct signed rows, every variable exactly 2+/3-, connected inventory; majority allzero true defect10, all R/M=1 with all private p,A,B,C0 true exact. The independent finite sample passes small-set outward-neighbor expansion for every nonempty |T|<=3. Parent separately minimized each actual five-row force gadget (p=0 cost0,p=1 cost1) and four possible merge assignments per target, verifying the response for all 4,525 nonempty actual root sets of size<=3 with minimum strict extra physical lower 1. Replay file independent-balanced-majority-expansion-barrier.py (root-staged 2026-12-27T1408Z evidence controls); output "r 30 actual n 690 rows 1150 trial 1 tested target-root sets 4525 minimum strict extra physical lower 1". This is a finite construction/degree/response audit only; the asymptotic 5/4-expansion and alpha threshold are the separate union-bound proof, not inferred from finite data. No seed retuning or further raw sweep.

Independent mathematical audit requested. No arbitrary algorithm impossibility, no ETH, no high-source-girth claim; native compiler/lift on this source may allow different physical nonlocal repairs and is not claimed to preserve this specific original-source local-update path barrier without further proof.
