# Depth-uniform full fourfold funnel integer gap and raw-N-normalized guard recovery, using signed real row-count telescoping and terminal proof-tree bounds

This strengthens the independently audited sparse seed/fourfold funnel/terminal J1 guard construction and its now-audited seed boundary acquisition plus bounded semantic-role correction. It eliminates the previous exponentially depth-dependent *local proof radius factor* in a normalized guard recovery theorem, and also proves a stronger unpinned INTEGER guard Hamming-to-defect bound uniform in depth. The algorithm is now a single always-feasible actual box residual LP with only observed original external pin penalties, **NO full-funnel unit-proof pins**, no noisy parity consistency requirement, no hidden stage labels or graph inverse. Exact role errors u can be made arbitrarily small relative to actual seed mass k S_0 by the previous proof. Consequently guard Hamming divided by TOTAL RAW physical N can genuinely be made arbitrarily small with a uniform constant. However the same estimate is NOT port-normalized: it costs the actual large factor P_f/S_0 in absolute coordinates. A source gap might be only constant times kL physical defects while N is far larger, so this still does not close arbitrary small port-scale final discrepancy/source fixedgap threshold. Distinction explicit. No full source solver, NP inclusion, or raw stock run.

Mothers: B2-native-actual-sparse-external-seed-fourfold-guard-funnel-terminal-J1-box-LP-recovery-backward-integer-gap-uniform-directed-cut-flow-diluted-raw-role-parser-compatibility-parameter-coupling-boundary-proof-20261228.md; J1 sharpened entropy/finite local true propagation/box LP layer-cake theorem (29,784B, independent Graph/NAV PASS); absorbing boundary relative seed mass theorem (33,722B, Graph/NAV PASS); bounded seed role correction addendum. Exact actual physical counts and same-type repaired good events as earlier.

## 1. Signed actual count identities and depth-uniform BACKWARD guard bound

One primitive: input pad labels I_l of cardinality p_l=4^l S_0 for l=0,...,t, stage-l owner labels O_l cardinality p_l for l<t. Each input pad has two incidences in that stage's actual activation rows (one predecessor/equality incidence outside stage), each owner one activation row and two export rows, each export row contains two child pads of I_{l+1}, each child one predecessor export occurrence. Final input pads I_t plus B original bulk external pads, total P_f=p_t+B. Final J1 bank internal pad count P_f, owner count5P_f/6, row count5P_f/2. These roles are proof-only comparisons, and all type counts remain true after repaired graph switches. True canonical guard bits all pads0, owners1.

For ANY actual real box vector x on full true guard coordinates define nonnegative deviations
  p_i=x_i on pad labels,   o_j=1−x_j on owner labels.
Use A_l=Σ_{i∈I_l} p_i, B_l=Σ_{j∈O_l} o_j, B_ext=Σ_{original bulk}p_i. On each actual guard row the signed real count-one residual is
  r_row = sum_{physical row} x_i−1 = p_i+p_j−o_owner.
Let E_l^a,E_l^e be total ABSOLUTE residual on stage l's actual activation and export rows, and R_l^a,R_l^e their corresponding SIGNED sums. Write E_early=Σ_{l<t}(E_l^a+E_l^e), E_fin actual final-bank absolute residual, E_guard=E_early+E_fin.

Actual incidence count identities:
  R_l^a = 2 A_l − B_l,
  R_l^e = A_{l+1} − 2 B_l,
because every input pad has exactly two activation occurrences, owner one activation and two exports, every new child pad exactly one predecessor export. These are full signed REAL equalities on actual degrees, not approximate Hamming charge. Eliminate B_l to obtain
  A_{l+1}=4 A_l −2 R_l^a+R_l^e.                             (1)
In particular, using |R|≤E and all masses nonnegative,
  A_l ≤ (1/4) A_{l+1}+(1/2)E_l^a+(1/4)E_l^e,
  B_l ≤ 2A_l+E_l^a.
Summing the first inequality over l<t,
  Σ_{l<t} A_l ≤ (A_t−A_0)/3 + (2/3)Σ E_l^a + (1/3)Σ E_l^e
             ≤ A_t/3 + (2/3)Σ E_l^a + (1/3)Σ E_l^e.
Therefore the entire true material L1 deviation in EARLY stage labels (input and owner, not their output labels counted again) satisfies
  Σ_{l<t}(A_l+B_l) ≤ A_t + 3Σ E_l^a + Σ E_l^e
                  ≤ A_t +3E_early.                        (2)
Absolute constants independent of t or σ. This is a stronger true backward charge than the earlier loose induction multiplying constants at every funnel stage.

For an actual BINARY word, each true count-one failed row has |r|≤2, each true nonfailed row r=0. Thus E_early≤2Q_early. The prior final J1 ordinary bank satisfies its independently proved unpinned all-word integer guard Hamming bound H_fin≤C_fin Q_fin, where Q_fin true actual failed row count. That bound has fixed C_fin independent t,σ (final bank J=1, all its actual input labels treated as external-in-that-bank, with other incidence omitted; exact same row sampling/support/repair assumptions). In particular A_t≤H_fin. By (2), total full guard BINARY Hamming H_guard to canonical all-pads0,owners1 satisfies
  H_guard ≤ H_fin+A_t+6Q_early ≤ max(2 C_fin,6) Q_guard.    (3)
This uniform all-word integer gap holds without any pin assumption or observed role input. All row charges are actual physical IDs. No exponential depth deterioration in this integer gap/retraction constant. Combining it with the prior non-guard phase/source/port arguments can improve their parameter constants, but absolute *normalized physical* source gap may still shrink as guard volume increases. We do not claim a depth-uniform full source gap fraction independent of actual density of source rows. This note specifically removes the earlier artificial depth loss in backward integer guard count and establishes a new normalized real recovery bound below.

## 2. A true uniform final J1 REAL conic residual estimate with arbitrary input pad values

The ordinary prior pinned J1 final-bank proof established a small true unresolved INTERNAL pad set T after a fixed R_up parallel true unit proof rounds **when all final-bank input pads are notionally set0**. It is an actual structural fact on the final bank's good typed distribution, not algorithmically inferred from true pins. The proof included:
- all true proof facts consistent with canonical pad0/owner1, and every internal pad outside T has an ordinary finite proof in the actual final guard rows using those input pins;
- |T|≤epsilon D_f/3 and actual postrepair small internal-set expansion |Gamma(U)|≥(3/2)|U| for every U⊂T, where Gamma(U) counts distinct actual neighboring final-bank owners via the true pad-owner incidence paths.
This depends only on final-bank sampling and fixed J=1, not upstream funnel length or actual values assigned to its input pads. Treat propagated I_t as input-in-that-bank for proof even though in full guard it has one additional predecessor export incidence. We now derive a stronger REAL bound from these very same true finite proofs, with no claim the actual candidate has its input pads exactly pinned and no need any provisional proof facts on the observed graph.

Given ANY actual x∈[0,1] on true final bank variables, use p/o/r deviations as in §1. A true unit proof of owner1 in an actual row (based on its two pads proved0) can be read as the exact real upper inequality
    o ≤ p_i+p_j+|r|.
A true proof of pad0 from owner1 on a row gives
    p_i ≤ o+|r|
since the other pad value is nonnegative. The same holds for the second pad. All true proof operations from canonical external0 pins are of these two forms: no true owner0 or true pad1 assertion ever occurs. Start the proof inequality for each actual input pin leaf as “its deviation is p_i”, NOT zero. For every actual resolved internal pad outside T take any one true R_up-round proof, and recursively substitute these inequalities backward through its proof tree. This gives an actual nonnegative linear upper bound on its deviation by input-pad deviations and absolute true final row residuals, with integer multiplicities. A branch may use a premise repeatedly (allowed, accounted). Each internal proof node uses at most two previous proof facts plus one residual leaf. Depth ≤R_up. Thus each tree has at most 3^(R_up+1) leaf occurrences and every input/residual leaf lies in the physical radius 2R_up+2 neighborhood of its actual resolved pad root (one proof step crosses at most two physical incidence edges). This gives uniform **real proof-tree congestion independent of final bank size**: a given actual input pad ID or row residual ID can appear in at most 1+3(2^(2R_up+2)−1) different such root trees by actual max-degree3, with multiplicity at most 3^(R_up+1) in each. Taking their product C_pr is a conservative fixed bound. No need construct these hidden proof trees in the observed solver; their true existence and bounded size suffice for this proof inequality.

Summing the individual true resolved-pad bounds,
  Σ_{resolved internal} p_i ≤ C_pr( P_input+ E_fin ),
where P_input=A_t+B_ext is total real mass on all true final input pads. Hence total outside-T actual pad mass P_out_fin (all actual input pads plus resolved internal pads) obeys
  P_out_fin ≤ (1+C_pr)(P_input+E_fin).                      (4)
This is the important strengthening over the prior observed provisional-pin argument: real error charging from finite true unit deductions, not a requirement to RUN those deductions throughout the funnel or recover their premises exactly. It is valid for arbitrary real values/row residuals and arbitrary error locations.

Apply the prior actual small-set layer-cake proof to the final unresolved T. For any owner j, its deficit o_j≥max_{i∈T touching j} p_i−Σ_{its rows}|r|. Every threshold set U_s={i∈T:p_i≥s} lies in T, so integration of |Gamma(U_s)|≥(3/2)|U_s| gives O_fin=Σ owners o_j≥(3/2)P_T−E_fin. On the other hand true final signed count total uses two final incidences of input pads, three of internals and three of owners:
  3 O_fin ≤ 3(P_T+P_out_fin)+E_fin.
Thus P_T≤2P_out_fin+(8/3)E_fin, and true whole final-bank L1 H_fin^real=P_T+P_out_fin+O_fin obeys, exactly as earlier,
  H_fin^real ≤ 6 P_out_fin +(17/3)E_fin
             ≤ C_f (P_input+E_fin),                       (5)
where C_f=6(1+C_pr)+17/3 suffices. This is a TRUE uniform real conic regression bound for the final J1 on its good events, using arbitrary fractional mass on its input pads, not only exact Boolean zero or observed provisional pins. C_f depends only on the fixed final J1 expansion/proof radius; independent σ,t,P_f, and of observed role/row/pin noise.

## 3. Depth-uniform FORWARD normalized transport

Equation (1) gives upper bound
  A_{l+1} ≤ 4 A_l +2E_l^a+ E_l^e.
Divide by true actual p_{l+1}=4p_l and use p_l≥S_0, obtaining
  A_{l+1}/p_{l+1} ≤ A_l/p_l +(2E_l^a+ E_l^e)/(4p_l).
Summing through entire depth t,
  A_t/p_t ≤ [A_0+(1/2) E_early]/S_0.                     (6)
This is independent of t when expressed as actual normalized final input mass per p_t. Export rows themselves need no inferred orientation to apply identity (proof uses the true physical types); algorithm below operates on observed actual row triples. Combining (2)+(5)+(6) gives for ANY true full guard real box vector:
  H_guard^real
      ≤ A_t+3 E_early + C_f (A_t+B_ext+E_fin)
      ≤ C_2 (p_t/S_0)( A_0+B_ext+E_guard )
      ≤ C_2 (P_f/S_0)( A_0+B_ext+E_guard ),               (7)
for a fixed C_2, e.g. 4+2C_f. Here p_t/S_0≥1 and P_f=p_t+B≥p_t, so included bulk and residual terms are safely dominated. This is an exact **absolute** L1 bound with physical growth factor P_f/S_0. It is not a false uniform absolute bound independent of volume/seed ratio. However true per-primitive guard size is O(P_f), and full raw row/material count per primitive m≥R_fin=(5/2)P_f. Thus normalized by TOTAL RAW size (not by port count), growth ratio cancels:
  H_guard^real/m ≤ (2 C_2/5) (A_0+B_ext+E_guard)/S_0.    (8)
This is the desired depth-independent comparison. For k equal primitives the same holds with total masses/errors dividing by k S_0 and actual N=k m.

## 4. Observed always-feasible guard LP using only original external pins, no deep proof propagation

Take the actual raw observed guard material labels, original external labels and guard row labels from the previous corrected semantic parser (including accurate local seed-role corrections, but no need to know depth labels, guard owner/internal-pad roles, final-bank boundary or true final input IDs). Let u be total actual semantic role/pin/row error count relative true hidden labels, including missing required predictions and spurious observed roles. We can either union explicit predicted seed ext pins from the local parser or use corrected external subtype labels; any resulting incorrect true/spurious external status is included in u. Prior corrected semantic theorem gives u/(k S_0) as small fixed positive constant as desired by actual parameter choices. False equalities and false guard rows need not be consistent.

The new algorithm simply solves rational box LP:
  minimize
    Σ_{checked actual guard rows r} |Σ_{i∈r} x_i−1|
      + Σ_{predicted original external pins p} x_p,
  with 0≤x_i≤1 on ALL predicted guard material labels.
Checked rows are precisely predicted guard rows whose three actual labels are predicted guard; always use their FULL actual triple. Predicted external labels subset predicted guard (if inconsistent treat status by fixed choice and charge as error in u). Unlike previous noisy UP+LP, DO NOT add ANY full-funnel propagated/provisional pins. This LP is always feasible, exact polynomial-size rational optimization. It needs no full-depth role traversal whatsoever; only observed actual chart and ext labels. Return thresholded bits at 1/2 for predicted guard materials, others assigned by other semantic roles/default as usual. Compare missing true guard labels by their actually assigned arbitrary bits, extending real x accordingly. Their value lies in box and cost charge below covers them.

True hidden canonical guard word restricted to predicted guard label set (false-positive guard materials arbitrary0) gives objective ≤3u: every checked genuine true guard row exact, each spurious checked row costs ≤2, each erroneous predicted ext pin ≤1. Hence actual LP optimum ≤3u. No seed/final input phase known to solver.

On actual true guard, omitted checked rows due wrong row type or adjacent incorrect/missing true material at most4u by cubic actual degree. Each omitted actual row's true box sum residual ≤2. Thus true total E_guard≤11u (over all true primitive guards). True ORIGINAL external mass A_0+B_ext summed over primitives is ≤4u, since all correctly included pins are counted in objective, and each actual true original external missing pin status costs at most1 and is charged to u. This includes genuine seed labels missed by the local parser (their actual status erroneous), and arbitrary true guard labels excluded from LP due role errors. No depth factor in these actual objective/residual comparisons.

Apply (7)-(8) per true primitive, same numerical P_f,S_0 for all. Total true guard fractional deviation ≤C_2 (P_f/S_0)·15u. Each wrong thresholded true bit differs from canonical by at least1/2, so the guard Hamming error in actual final physical candidate satisfies
  H_guard^binary ≤ 30 C_2 (P_f/S_0) u,
  H_guard^binary/N ≤ 12 C_2 u/(k S_0).                   (9)
C_2 fixed from TRUE final J1 proof depth only, not full funnel t. This is a polynomial robust guard-recovery algorithm on actual supplied noisy chart, with a **uniform depth-independent normalized bound** even under arbitrary noisy GF2 inconsistency and false pins. It also handles observed role errors anywhere along funnel, no independent/adversarial noise restriction. Exact roles u=0 implies zero deviation, as expected.

Now compose with the previous corrected semantic-role theorem: for any desired positive raw-normalized guard error tolerance choose target u/(k S_0) accordingly with (9)'s uniform constant; that theorem's parameter order (bounded seed chain and flag correction, seed σ, boundary sphere T, large fixed t and polynomial L) can indeed meet it, because (9) introduces no new t-dependent factor in this normalized comparison. Thus the previously unresolved depth-dependent proof radius is genuinely eliminated in the **raw N-normalized** guard recovery statement. This is stronger than choosing η and then silently assuming C_funnel(t)η small. A complement boundary path/source alignment algorithm can use the actual returned guard bits; any source-to-near raw total defect estimate must still include its own non-guard errors and actual source assignment, then verify all physical row counts and actual legality. No source solving is done here.

## 5. Honest port-scale limitation and strict reason uniform absolute estimate is false in general

Equation (9) has an actual absolute growth factor P_f/S_0, even though raw-normalized coefficient is uniform. The port/source scale is kL, not N. Thus
  H_guard^binary/(kL) ≤30 C_2 (P_f/L) [u/(k S_0)].
P_f/L can grow with the very parameter choice needed to make the original ext bulk sparse and raw boundary error small. A source fixedgap proof (even with new depth-uniform integer guard constant) typically yields absolute defect threshold on the order of kL, i.e. normalized fraction O(kL/N) shrinking as guard volume grows. Arbitrarily small raw-N-normalized guard Hamming does NOT yet prove an output below that own-instance gap, or arbitrary small port-normalized Hamming. Additional actual absolute error transport, volume-independent source gap, or a verified parameter budget is required. In particular no automatic combination of u/(kS_0)→0 with P_f/L→∞.

The growth dependence of unrestricted true real L1 estimate cannot be universally removed just by finding a better norm proof. On the actual true FULL guard, assign every pad real x=z and every owner real x=1−2z for any fixed 0<z≤1/2. All actual guard row sums exactly1, so E_guard=0. Original external pad mass z·P_* is of order L, but true full guard L1 deviation = z·(#all guard pads)+2z·(#all guard owners), order z P_f, arbitrarily larger as depth grows. This is a legitimate real box vector on the isolated guard (not a globally exact Boolean or arbitrary physical target), illustrating why one cannot assert uniform absolute real L1 from ext mass+row residual. When z very small it rounds to exact canonical, so this example does NOT itself exclude a stronger *Boolean rounding-specific* absolute theorem; it only rules out the naive depth-uniform full real norm certificate. At z≥1/3 it also rounds far while ext mass is fixed positive fraction of original external count, not small relative seed mass as σ→0. This limitation is stated narrowly.

We have two rigorous simplifications: true unpinned integer guard gap uniform in depth (3), and actual no-propagation LP recovery with depth-independent normalized error (9), both on actual constructed good sparse funnels. Remaining raw port-scale coupling and arbitrary recovered source backend remain open. No generic solver/NP claim; no raw stock run.
