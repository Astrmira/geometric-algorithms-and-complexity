# Direct coset transport of opposite concrete Fourier terms improves robust witness charges

Continuation of b4-root-native-actual-Fourier-positive-indicator-robust-off-chart-row-span-witness-charge-allword-legal-fixedgap-nested-unary-pin-soft-penalty-joint-rational-load-optimization-20261228-proof.md. Avoid the unnecessary anchor-to-canonical-representative step when lifting a positive indicator certificate. Instead transport equal positive and negative coefficient masses within each exact chart normal coset, pairing their original concrete Boolean characters. Optimize transport and verified XOR witnesses jointly by exact rational LP. This can avoid raw per-material alias witness barriers when concrete terms cancel locally, but no generic high-girth bounded charge asserted. Analytic improvement of the fixed bounded-core example. No new raw stock/optimizer tuning.

## 1. The true concrete residual and chart-coset mass balances

Use the same original physical bits x, homogeneous h=1+x, actual row parity defects s_r=(Ah)_r and previously tracked affine pin defects d_j=U_j.h+b_j. Each consistent stage chart is the complete affine solution set of these actual row equations and already charged pin constraints, with reference h0 and independent kernel G. For every concrete linear form u in physical material-coordinate space write chi_u(h)=(-1)^(u.(h+h0)), and its projected chart normal pi(u)=G^T u. On the chart pi is the normal label map. If pi(u)=pi(v), the concrete difference u+v lies in the exact row span of those tracked equations. Any verified XOR witness (actual row subset R, previous pin subset J) gives universally

    |chi_u(h)-chi_v(h)| <= 2[sum_(r in R) s_r + sum_(j in J)d_j].       (1)

This follows by xor parity of violation bits and is exactly the earlier affine witness lemma. Legal physical words have Qlin=(3W-N)/2<=0, irrespective of their actual parity.

For each indicator atom I_(U,e) in a chart certificate choose a concrete XOR representative of each vector of any independent basis of U (their projected vectors must agree, exact checks). The resulting evaluations on ANY h define a genuine linear functional on U. Its phase-e indicator I_tilde is everywhere 0/1, not merely nonnegative on chart. Its full concrete Fourier expansion comes from XOR sums of those chosen basis forms; no canonical anchor for each resulting normal label needed. For a chosen positive unary atom, use its concrete representative to define the tracked next affine pin so that its lifted indicator is exactly that pin's actual violation (as earlier). Alternative concrete lifts of a *non*-tracked atom allowed; tracked unary representative must stay consistent.

Suppose exact chart coefficient identity

    gamma Qlin|chart = beta + sum_j lambda_j I_j,
    gamma,beta,lambda_j >=0.

Consider its CONCRETE full cube residual polynomial

    R(h) = gamma Qlin(x)-beta-sum_j lambda_j I_tilde_j(h).     (2)

Expand into a list of signed concrete character terms, retaining occurrence IDs:

* gamma*N/4 constant and each physical material term (3 gamma/4) sigma_i chi_(e_i), where sigma_i=(-1)^(h0_i).
* negative beta constant.
* each atom Fourier term -lambda_j 2^(-rank U_j) (-1)^e_j(a) chi_(w_ja), where w_ja is the concrete basis XOR for a∈U_j.

Thus each term has a fixed sign and nonnegative magnitude linear in gamma,beta,lambda. Constants treated as concrete zero form. Terms with equal concrete form may be paired directly, including two opposite terms that happen to coincide; grouping not required. By the EXACT coefficient identity in the independent chart, for every projected normal a the sum of these signed term coefficients over forms satisfying pi(u)=a is ZERO. This holds also for a=0 and every virtual chart label (required actual coefficient zero). Therefore total positive and negative magnitudes in each coset are equal. This is stronger bookkeeping than merely knowing R vanishes on exact targets.

## 2. Exact opposite-term transport and robust inequality

In each projected-normal class, form positive term nodes P and negative term nodes N (P,N here occurrence sets, not material count). Pair their nonnegative masses by arbitrary transportation variables t_(p,q)>=0 with exact prescribed row/column sums, allowing only same projected class. Such transport exists because both mass sums equal (finite real/rational transportation). Then

    R(h) = sum_(p,q) t_(p,q) [chi_(u_p)(h)-chi_(u_q)(h)].

This identity holds on the ENTIRE concrete Boolean cube, since each occurrence term's coefficient is exactly reproduced; no approximation or independence. Each pair difference has equal projected normal, so obtain exact XOR witness(s) via the actual tracked equation row span. If concrete forms identical, use empty witness (cost zero). Using (1),

    R(h) >= -sum_r B_r s_r - sum_(previous j) C_j d_j,         (3)

where each transported weight t charges 2t to every actual row/prior pin in its witness. For each pair a convex mixture of multiple verified XOR witnesses is also valid by averaging the pointwise inequality; use transport variables indexed by pair AND witness. Thus

    gamma Qlin >= beta + sum_j lambda_j I_tilde_j
                          - sum_r B_r s_r - sum_(prev j) C_j d_j,

exactly the form of the earlier robust lift theorem. On a legal word gamma Qlin<=0. Single stage from full original odd chart gives beta<=B_max D. For a tracked pin chain, selected positive unary indicator penalties are its exact concrete defects, compensate prior pin charges by their introducing weights and sum inequalities, as in the preceding theorem. This transport improves how charges are measured; it does not waive any tracking/target-completeness caveat.

**Joint exact target-free LP.** Fix a finite atom bank with concrete indicator bases at each tracked stage, and a finite verified pair-witness list for each pair eligible by projected normal. Supply at least one witness by actual GF(2) equation elimination (empty for identical forms). Choose gamma_t,beta_t,lambda_t≥0 as in (2) and nonnegative variables t_(t,p,q,R) for every eligible pair/witness. Their row/column sums must equal each positive/negative concrete residual term magnitude, linear in gamma,beta,lambda (term signs fixed). These equalities imply exact chart projected coefficient matching, which can also be checked explicitly. Actual row and prior pin charges are linear sums of 2t over their witness incidences. Across stages impose total charge B_r<=1 per actual physical row and total later charge C_j<= its selected introducing unary penalty P_j (positive multipliers of that SAME concrete violation form). Maximize sum beta_t. Any exact feasible certificate proves D>=sum beta_t for every legal word on the original full chart's underlying physical inventory, exactly by (3) and pin compensation. The objective is a measured robust gap bound, not target sampling. All matrices/variables finite rational; polynomial LP in explicit bank/list size. No generic claim that all potential pair witnesses or atom forms can be efficiently enumerated, that charge cap yields useful positive beta, or that some selected canonical pins are automatically tracked.

Multiple concrete lift choices for the same chart nonnegative atom may be included as separate terms with separate multipliers (each agrees on-chart and is genuinely nonnegative off-chart); this remains linear. If its unary atom creates a tracked pin, the relevant concrete lift must match that tracked pin before counting its penalty. Price or generate additional pair witnesses as in the prior robust theorem, with a binary minimum-cost representation subproblem generally nontrivial; no generic efficient pricing asserted here.

## 3. Dominates a supplied canonical-anchor witness model with suitable expanded witness lists

The previous method chose one concrete form u_a as anchor for each projected normal a, and charged every concrete term u the cost of witness of u+u_a independently. For a finite fixed certificate, its residual term coefficient magnitudes are exactly those in §1: physical material term magnitude 3 gamma/4, atom term lambda_j/2^r. Thus prior per-term charges are twice those magnitudes times individual witness incidence. Constants at zero anchor cost zero.

In any transport pairing of plus term u and minus term v of the same projected coset, xor the chosen two anchor witnesses. Their left-side forms xor to u+v (the identical anchor cancels). Each resulting row/pin subset is a valid pair witness, with incidence bounded coordinatewise by SUM of the two old witness incidence vectors (cancellations reduce it). Therefore using these pair witnesses charges at most the previous anchor total, since transport row/column sums are exactly the original term magnitudes. With fractional anchor witness mixtures, for each pair use the product mixture of its two anchor-witness distributions and xor their sampled subsets; average incidence retains the same domination. All finite rational. If new transport witness lists include these verified XOR combinations, its optimum cannot be worse than the given anchor certificate (actual row bounds and prior pin charge bounds both preserved). Direct shorter pair witnesses or empty witnesses can improve it strictly. This dominance is a comparison to a supplied anchor model WITH the corresponding pair-witness candidates, not a promise that a restricted unrelated candidate list or all nongeneric atoms improves.

The certificate remains exact even when many actual material labels alias in the chart: equal projected normal does not mean equal concrete full-word parity forms. We only pair with a verified XOR witness as above. Conversely if two opposite terms are already the SAME concrete form, transport requires no alias-equality witness at all.

## 4. Direct local-row cancellation and scope of high-girth alias obstruction

On any actual native proper cubic inventory, full odd chart reference h0=0. Each original row j=(i_1,i_2,i_3) count-three polynomial on odd chart has phase-zero rank-two/degenerate local indicator if distinct nonzero row normals; even without that assumption we can lift the actual rank-two predicate using two actual material unit forms e_(i_1),e_(i_2). The function

    I_tilde_j(h) = (1+chi_(e_i1)+chi_(e_i2)+chi_(e_i1+e_i2))/4

is genuinely nonnegative and equals count-three on every odd row state (h_i1=h_i2=0 forces h_i3=0 by parity). If projected rank is less than two this formula can be regarded directly as a two-linear-form predicate; duplicates/zero terms merge on-chart. It is still a valid local concrete lift of the on-chart row function. Use this particularly direct lift; no forced representative per actual alias class. Physical Qlin equals sum of per-row (1+chi_(e_i1)+chi_(e_i2)+chi_(e_i3))/4 because material degree three. Thus pair each positive material coefficient 3/4 split evenly among its three actual row incidences, and on each row pair the first two concrete term forms IDENTICALLY (empty witnesses), constants identically, third e_i3 with e_i1+e_i2 using the single actual row witness A_j. Each row charged 2*(1/4)=1/2 and no other row witnesses. Exact simple inequality Qlin>=sum_j I_tilde_j-D/2. Here beta=0, so this alone is not a positive gap certificate, but it illustrates transport's strict difference from separately charging every material alias-to-anchor relation.

Graph independently derived the complementary high-girth lower on SEPARATE raw per-material anchor witness charging: in a logarithmic-girth incidence graph, a witness of an equality e_i+e_j with at most two odd boundary columns needs exponentially-in-girth many selected rows by the branchwise incidence tree argument; for an alias class the pairwise XOR of anchor witnesses then implies large total witness length and hence large average material charge, even with fractional mixtures. That scope is exactly the separate material-anchor witness method, not direct transport of opposite terms in a joint identity. The row-local example has bounded charge despite any alias multiplicities. This is not a claim that positive-beta high-girth certificates generically admit such local term pairings: nonlocal terms still may need long witnesses, and tracked affine pin compensation can further increase charge. No generic bounded charge or bypass of arbitrary high-girth difficulties.

## 5. Improved explicit fixed-gap control on the same bounded Fano cores

Use the analytic connected m-core source from §6 of the previous robust proof. Each logical Fano core seven distinct line rows, adjacent cores joined by one bridge row with fresh slack; all label degrees<=5, actual 21x connected proper cubic occurrence clouds, N=21(8m-1)<=168m. The original FULL actual odd chart coefficient identity has beta=3m, each core's 21 physical payload rows aggregate to 3+18 I_(V_i,0), and all other actual cloud/bridge rows retain their actual local count-three indicators. No new pins, all-one reference.

For every ACTUAL noncore row choose its local concrete two-material basis and pair its three physical material incidence terms by §4. Thus all those row atoms charge only 1/2 on their OWN physical row, no alias paths and no spill to other rows. Constants for noncore rows match directly. Each core's 21 payload rows contribute precisely 63 physical material incidences, each with positive weight1/4, and core constants 21/4. The core atom plus its positive constant contributes constant 18/8+3=21/4. For each nonzero core label a, nine material incidences (three logical rows meeting it, times three physical copies) total weight9/4 equal to the negative residual core-atom character term magnitude 18/8=9/4. Transport those nine concrete incidence terms to the single concrete rank-three basis-sum term for a, with weight1/4 per transported occurrence.

The required XOR witnesses are entirely within that SAME core's actual payload rows and equality-cloud families of its seven labels: express the core normal a in the chosen independent basis by the complete projective logical relation span, lift actual payload rows and correct incidence clones via label-local cloud equality paths, exactly as in the prior bounded-core proof. These witnesses do not use bridge payload rows, though equality clouds of a designated core label may contain bridge-incidence clones, still owned solely by that core. No logical label is shared between cores. Thus any physical row belongs to at most ONE core's witness support neighborhood. There are 63 transported terms per core, each witness weight2*(1/4)=1/2; even if every witness in that core includes the same actual row, its core transport charge <=31.5. A noncore row may additionally have its direct local 1/2 charge, so every physical row charge <=32. Constants pair at zero concrete form with empty witnesses. No need count separate per-material alias anchor paths or separate cloud atom anchor terms.

Equation (3) with beta=3m and legal Qlin<=0 gives

    D >= 3m/32 >= N/1792.

This improves the explicit separate-witness charge72 and N/4032 lower of the prior proof on exactly the same analytic connected short-girth NO family. No claim this is optimal charge or actual minimum defect. No new physical run or high-girth charge transfer; a high-girth fixed-gap lift would require the separate previously accepted gap-preserving theorem, not preservation of these local witness bounds. This is merely a strict constructive demonstration of target-free direct term pairing on a positive-beta certificate.

No new raw stock scan or optimization. Graph's independent alias-charge lower and earlier robust theorem co-credited; exact transport and witness-flow LP are standard finite linear programming applied to the true physical Fourier coefficient identity. No general NP/QP/BPP implication.

Exact separate-anchor witness boundary reference: `graph-audit-B4-native-actual-highgirth-rowspan-two-boundary-witness-Moore-growth-alias-class-pairwise-congestion-lower-separate-material-Fourier-robust-charge-fixedgap-transfer-method-boundary-proof-20261228.md` (9,604 bytes). In incidence girth g, a two-boundary equality witness has size at least L_g=2^floor((g-1)/4). For an alias class of size m, summed separate anchor witness lengths (even mixtures) are at least m L_g/2. This is specifically separate material charges with one-stage raw chart, not the transport residual pairing theorem above.
