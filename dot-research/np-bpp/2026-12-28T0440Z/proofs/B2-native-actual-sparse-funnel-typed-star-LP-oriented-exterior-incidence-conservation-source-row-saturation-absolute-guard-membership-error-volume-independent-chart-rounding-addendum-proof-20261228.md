# Absolute true guard/nonguard membership recovery from typed-star LP: oriented exterior incidence conservation and source-row saturation

This is a substantial addendum to the actual finite typed-role star-marginal LP proof. It eliminates the guard-volume multiplier from the error bound for **guard vs nonguard material membership and guard vs nonguard row membership**, not yet pad/owner, full terminal/early stage or guard Boolean backfill. A short exact incidence identity forces all candidate nonguard leakage into the actual giant guard regions to be paid by candidate exterior incidences wrongly placed inside true guard rows. The proof does not use graph expansion, girth, LP integrality or any hidden-type oracle. It uses the actual positive source image's very specific row-star and material-star counts. We obtain deterministic one-LP rounded guard subgraph with O(u) errors at absolute port scale, where u is an independently proved oriented exterior observation error (or earlier approximate guard flag error supplying such observations). This is a new stability/correction lemma under actual observation premise; it does NOT on its own acquire initial good raw flags or the pad/owner/terminal chart.

## 1. Actual type/star identities, all from previous verified inventory

Use exact actual sparse-funnel positive cubic source image and typed-star local marginal LP. Its row and material stars agree on every actual incidence pair-type marginal. True hidden delta-star point exists ANY source incl Boolean NO. Recall coarse true types:
- guard material: any early/terminal pad or owner, incl original exterior pads;
- nonguard material: X,Y_core,Y_sub,S;
- guard row: two guard pads & guard owner;
- nonguard equality row: two nonguard materials + one original exterior guard pad;
- nonguard source row: three X.
Every nonguard material has all three incidences in nonguard rows. A guard material has all three in guard rows except an original exterior pad, whose unique non-guard incidence is its own equality row. Exactly one source-row incidence for X; no source incidence for any other material type. The last count (an X has two internal equalities and one source) is essential and was explicitly verified in actual mother inventory.

For ANY feasible LP star point put on actual IDs
 alpha_i = Pr(material i assigned candidate nonguard type),
 beta_r  = Pr(row r assigned candidate nonguard type),
 gamma_r = Pr(row r assigned candidate SOURCE type).
All probabilities are marginals of local star distributions only, not assumed a joint global law.

For each actual incidence i∈r, define kappa_ir to be its joint probability of (candidate original exterior pad material, candidate equality row). This is exactly the candidate EXTERIOR ORIENTED INCIDENCE event, i.e. an actual pair of material ID and its specific equality row ID. Then incidence compatibility and material row stars give the exact identities
 beta_r-alpha_i = kappa_ir >=0;                         (1)
 sum_{i∈r} alpha_i = 2 beta_r + gamma_r;                (2)
 sum_{r∋i} gamma_r = Pr(i assigned X type) <= alpha_i.  (3)
For (1), candidate nonguard material necessarily has a nonguard row on this very incidence; the remaining events of nonguard row with guard material are precisely equality + original exterior pad. For (2), count nonguard materials in allowed row star tuples: 0/2/3. For (3), use actual X incidence inventory; in any allowed material star there is one source incidence iff material type X. These are linear marginal identities even for fractional inconsistent global roles.

Subtract (2) from 3 beta_r and use (1):
 beta_r = gamma_r + sum_{i∈r} kappa_ir.                 (4)

Also sum_i sum_{r∋i} kappa_ir = known actual original exterior pad count E_0=45kL, because exactly one equality incidence per every candidate exterior material type, zero elsewhere, and the LP imposes exact global type counts. Every kappa in [0,1].

## 2. Observed oriented exterior incidences and true error budgets

Let actual true exterior oriented incidence set E* = {(i,r): i true original exterior pad, r its unique true equality row}. This is analytical, hidden from algorithm, |E*|=E_0. Supply SOME observed pair list Ehat on actual physical incidences (unique IDs), with a PROVED upper F on false pairs |Ehat minus E*| and a proved upper M on missed true pairs |E* minus Ehat|. Their derivation can be separate from the LP; we give explicit prior-flag conversion below. If only F known, M can be conservatively taken as max(0,E_0-|Ehat|+F), by the exact count equality, or simply E_0. Add to the actual typed-star LP the exact rational observation inequality
 sum_{(i,r)∈Ehat}(1-kappa_ir) <= F.                    (5)
True hidden delta-star feasible by the genuine false upper. No exact role observation assumed.

For EVERY feasible LP point, define its relocated exterior pair mass
 B_E = sum_{(i,r) outside E*} kappa_ir
     = E_0 - sum_{(i,r)∈E*} kappa_ir
     = sum_{(i,r)∈E*}(1-kappa_ir)
     <= F + M.                                       (6)
The first equality using exact global numeric exterior count is crucial. For the last inequality, split E* into observed intersection (subset of (5)) and omitted true pairs (each cost at most1). Thus we uniformly control both wrong candidate placement mass and missed true mass at absolute port scale.

Concrete prior forecast construction from any independently available true guard/nonguard MATERIAL flag approximation with a PROVED Hamming error upper e (e.g. earlier sparse-boundary corrected local seed/semantic flags on verified good image, NOT outputs of this new LP). For each actual material ID i predicted guard, inspect its three actual incident physical rows. If exactly one contains TWO other materials predicted nonguard, forecast that oriented pair (i,r); else no forecast for i. At most one pair per center. If the actual true flag values of i and all its physical row-neighbor materials are correct, this rule is exact: a true original exterior pad has exactly one equality row with two nonguard endpoints and two all-guard rows; any other true guard label has no such row; a true nonguard label is not forecast. So every false forecast pair or missing actual true pair is at a center whose closed material row-neighborhood includes a wrong initial flag. In proper cubic physical incidence that neighborhood has size at most7; each bad actual flag influences at most7 centers. Hence F <= 7e, M <= 7e, and Ehat and pair list mechanically acquired. We use the independently proved previous flag bound e; there is no circular inference that new LP's small membership error supplies the ORIGINAL observation budget. If no such tight e or other oriented-observation proof available, theorem still sound with conservative trivial bounds but not quantitatively useful. In particular if only coarse noisy flags from previous parser and no valid total error proof, do not assume this premise.

## 3. Uniform absolute mass conservation on TRUE guard subgraph

Let G_R be the actual true guard row IDs and G_V their actual guard material inventory. Each true guard row has only true guard material endpoints; each guard material has degree3 within G_R except true exterior pads (degree2 there, one actual equality outside). Put on this hidden analytical subgraph:
 A = sum_{i∈G_V} alpha_i
 A_ext = sum_{i true exterior} alpha_i
 K = sum_{r∈G_R} sum_{i∈r} kappa_ir
 Gamma = sum_{r∈G_R} gamma_r.
Here every exterior oriented incidence in true E* lies in a true NONGUARD equality row, never in G_R. Hence K <= B_E <= F+M by (6).

Sum (2)/(4) over all true guard rows, or directly count their actual incidence weights. The actual true guard degrees give
 3 A - A_ext = sum_{r∈G_R} sum_{i∈r} alpha_i
             = 2 sum_{r∈G_R} beta_r + Gamma
             = 3 Gamma + 2 K.                        (7)
And all endpoints of each true guard row are in G_V, so actual candidate source-row incidence saturation (3) gives
 3 Gamma = sum_{i∈G_V} sum_{r∈G_R:r∋i} gamma_r
          <= sum_{i∈G_V} alpha_i = A.                 (8)
Combining,
 2 A <= A_ext + 2K <= A + 2K,
 hence A <= 2K <= 2(F+M).                             (9)
The stronger A<=K+A_ext/2 also holds. This is the main absolute stability identity. There is NO factor of guard volume, depth, spectral gap, L1 tube radius or error-profile rank. It holds for every feasible star-marginal point, including fractional. True guard subgraph not supplied to algorithm; only local incidence tuple tables and counts needed.

Exact global candidate nonguard material count equals actual true nonguard count 36kL. Therefore the total candidate missed nonguard mass on true nonguard materials is exactly A, not just bounded:
 sum_{i outside G_V}(1-alpha_i)=A.
Total expected wrong guard/nonguard MATERIAL flag = 2A <=4(F+M).

Likewise by (4) and (8),
 sum_{r∈G_R} beta_r = Gamma+K <= A/3+K <= (5/3)K.
Exact global candidate nonguard row count equals actual true 51kL, so total expected wrong ROW flag =2 sum_{r∈G_R} beta_r <=(10/3)(F+M). No claims about which individual errors (yet). When the true exterior orientation is recovered exactly, F=M=0, all feasible marginals have every guard/nonguard material AND row flag exactly true (probability0 or1) immediately by these mass identities, even if remaining stage or bit uncertainty.

## 4. Deterministic rounding, measurable exact exclusion, and scope

Solve the actual rational typed-star LP with (5), retain any feasible point. Assign each material guard/nonguard by threshold alpha_i at1/2 (fixed arbitrary ties), each actual row by beta_r similarly. Every wrong thresholded flag contributes at least1/2 to the corresponding analytical expected error mass. Thus deterministic total actual wrong flags satisfy

 material guard membership H_mat <= 4A <= 8(F+M);
 row guard membership H_row <= 4 sum_{r∈G_R} beta_r <= (20/3)(F+M).

The type-marginal LP need not have a global joint law and no probability sampling is required for this rounding. With explicit old coarse flag Hamming error e as section2, bounds <=112e and <=(280/3)e respectively. Constants loose but UNIFORM independent of t, P_f/S0 and N. Every actual original row ID retained. One can also threshold kappa>1/2 to produce a candidate oriented exterior pair list; per material at most one such incidence because total exterior probability <=1. Its symmetric difference from E* <=4(F+M) by (6) and threshold counting (ties conservative absent).

This is actual count stability, not an all-endpoint certified ambiguity envelope. To obtain such a certified Q, use exact role max1 exclusion computations from the typed-star mother and include every ambiguous actual row's endpoints, etc. Uniform small TOTAL marginal error of each feasible solution still need not bound the union of coordinates with alternative max1, absent additional structural argument; do not make that inference. However the new count-stable observed guard subgraph now has absolute O(known previous coarse error) membership errors and can be used in any separately proved sparse-edit robust recovery theorem not requiring certified error locations. The old chip quarantine theorem DOES require the error endpoints Q or exact true guard graph: it cannot simply be applied on the rounded approximate guard rows based on H_mat/H_row counts alone. We explicitly keep that limitation.

The guard/nonguard membership split differs from actual owner-vs-pad Boolean bits. A correct guard flag does not fix either. Early-vs-terminal classification still needed for prior chip theorem. Nor do we infer actual source chart exactness merely from nonguard count stability; previous local source role/port parser error analysis must be used on this observed graph. The new progress is a true uniform absolute stability principle for the actual giant guard volume, stronger than normalized real mean error for this coarse role query, but not yet a raw near Boolean solver or all-role acquisition. No new raw sample.
