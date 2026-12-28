# Actual native mixed A/B: exact legal parity optimum equals twice collision-free request deficiency

2026-12-28. Strong simplification of earlier dirty block and full resource matching work. On verified actual A/B physical BASE ownership, exact arbitrary legal binary optimum is D*=2(t−s)=2(N0/3−Wpack), attained at W=N0/3, where s is prior maximum collision-free request packing. This is not a result for arbitrary native input, not arbitrary highgirth lift nonrepeated words. No counting identity implied; pointwise resource dominance loses multiplicities. Existing request-packing conditional algorithms immediately solve true legal base, superseding several more complicated dirty-block enumerations on this class. All local masks verified, same existing two N45 controls only.

## 1 Actual charts and objective

Verified chart: t A six-material/four-local-row owners, t B nine-material/eight-local-row owners, Bgood or Bforced. Three labeled shared ports each, actual bipartite ownership Γ (parallel allowed by actual labels), every shared row one A port (two labels) and one B port (one label). Every port belongs exactly one actual shared row, every material belongs to one owner. N0=15t. Physical local incidence arrays (label indices zero-based):
A local graph edges [(0,2),(0,2),(0,3),(1,2),(1,3),(1,3)], actual local rows are four endpoint stars; colors [0,0,1,2,1,2], active colors [0,1,2], no private color.
B local graph edges [(0,4),(0,5),(0,5),(1,3),(1,4),(1,5),(2,3),(2,3),(2,4)], six endpoint-star local rows plus two private color rows.
Bg colors [0,0,1,0,2,2,3,4,2], active [1,3,4], private [0,2].
Bf colors [0,0,1,1,2,3,0,4,1], active [2,3,4], private [0,1]. For Bf active local port0 is uniquely preferred.
For any local material mask x, l∈[0,7] port parity vector, w=|x|, d actual number of locally even rows. This applies to every physical mask, even non-packing and overfull. Global D sum of local d and even shared rows. Legal W≤N0/3=5t. A physical clean word (local true one-hot) has A w2 and l∈{3,5,6}; B w3 and l singleton, any for Bg, only1 for Bf. Actual clean witnesses in table below. In addition Bf local l6,w3,d1 exists and uses nondesignated pair. Earlier packing theorem defines a request option per B: empty; singleton any port for Bg or preferred port for Bf; pair exactly two nondesignated ports for Bf. Nonempty request options are collision-free if no A receives more than one chosen request incidence and each option itself uses distinct A resources. Optimize s=#B choosing nonempty. If Bf pair both ports target same A, not valid as nonempty pair for packing; proof below handles this by incidence cap. Prior theorem actual maximum physical packing Wpack=4t+s; separate true count≤1 objective established earlier (not assumed from parity). We prove exact D*=2(t−s).

## 2 Exact pointwise local resource dominance and complete finite witness table

Define local profile (l,w,d). Profile (l',w',d') dominates it when w'≤w and d'+Hamming(l,l')≤d. Replacing actual mask with literal witness of dominating profile cannot increase global W or D for ANY fixed neighboring actual material states: each changed port parity changes parity defect of exactly its own shared row by at most1. Thus apply sequentially to every owner, neighboring states may change later without affecting argument. Equal l,w,d profiles keep one actual physical witness. There is no assumption about rowwise exactness, and objective preserved/possibly improved only, not full set of word counts or exact weight equality. To choose nondominated profiles mechanically use the tie order (w' < w or d' < d or lex (l',w',d') < (l,w,d)) along with weak inequalities. All replacements terminate; alternatively direct exhaustive dominance witnesses from each physical mask to a nondominated state suffice. Triangle inequality makes dominance transitive. Every optimal legal word therefore has a replacement optimum wholly in nondominated table. Any nonoptimal legal word also can be replaced without increasing D.

Exhaustive actual local enumeration of all 64+512+512 binary masks gives distinct (l,w,d) profiles counts 30,132,128 (A,Bg,Bf). Exact survivor table (l,w,d, actual bitmask x, round-loss allowance L_v) follows. x uses actual local material ordering above. Loss definition next section. Each removed mask has an explicit one-step replacement in replay, and all 8 possible external parity vectors checked for every mask. Clean witnesses are literally true local one-hot (not just d0).

A:
    (0,0,4,0,2)
    (0,4,0,60,2)
    (1,1,2,1,1)
    (2,1,2,4,1)
    (3,2,0,17,0)
    (4,1,2,8,1)
    (5,2,0,33,0)
    (6,2,0,12,0)
Bg:
    (0,0,8,0,0)
    (0,1,5,1,0)
    (0,2,2,18,0)
    (1,3,0,268,0)
    (2,3,0,82,0)
    (4,3,0,146,0)
    (7,5,0,460,2)
Bf:
    (0,0,8,0,0)
    (0,1,5,1,0)
    (0,2,2,9,0)
    (1,3,0,84,0)
    (2,5,0,103,1)
    (4,5,0,460,1)
    (6,3,1,161,1)
    (7,9,0,511,2)

This Pareto simplification alone is exact positive algorithmic preprocessing. It also removes all Bg dirty single-profile first-order non-tangent port states3,5,6 of earlier signature note; A problematic singleton ports remain only weight1,d2; Bf problematic port6 at weight3,d1 remains. But no need perturbative matchgate machinery for the stronger exact theorem.

## 3 Lower bound by two-level incidence rounding with resource charge

For each A local profile let its desired incidence set be all ports of parity ZERO (complement of its l). For each B profile its request incidence set all ports of parity ONE. These sets are physical shared row IDs, not just neighboring owner IDs; parallel endpoints distinguished. Let n_v be desired or request count (A=3−popcount(l), B=popcount(l)); let M be number of mutual incidences (both A desires and B requests on that row). A shared even physical row iff its actual A parity equals B parity, iff desire differs from request. Thus exactly
    D = Σ_v d_v + Σ_v n_v − 2M.
Define c_v=(d_v+n_v−1)/2. There are 2t owners, so
    D/2 = t + Σ_v c_v − M.                         (1)
Set clean nominal weights w_v^0=2 for A,3 for B. Sum=5t. For each actual survivor profile local allowance L_v from table satisfies
    L_v ≤ c_v + (w_v−w_v^0)/2.                     (2)
Integer doubled check is 2 L_v ≤ d_v+n_v−1+w_v−w_v^0. Explicit:
A l0,w0 has c=3, drift−2, allowance2; l0,w4 c=1, drift+2 allowance2; singleton w1 c=1.5, drift−1 allowance1; clean pairs c=0 allowance0.
Bg/Bf l0 weight0,1,2 respectively c=3.5,2,.5 with drifts −3,−2,−1, nonnegative net charge ≥0 allowance0. Valid clean singleton c0 drift0 allowance0. Bg l7,w5 c1 drift2 allowance2. Bf invalid nonpreferred singleton2/4,w5 c0 drift2 allowance1. Bf l6,w3 c1 drift0 allowance1. Bf l7,w9 c1 drift6 allowance2. This is the exact whole table; no expectation, no sign cancellation assumption.

Given any legal survivor word, begin with its M mutual physical incidences. First level cap each A at one mutual incidence, arbitrary deterministic choice. A ND desires count≥1, so delete no more than n_A−1 = L_A (l0 lose≤2, singleton lose≤1, pair0). This guarantees every surviving mutual edge uses distinct A, including two parallel incidence edges from the same B to one A cannot both survive.

Second level, per B independently choose one allowed nonempty packing option if possible among its surviving mutual incidences; otherwise choose empty. Measure loss from number of its surviving edges to reward 1 for nonempty chosen B (NOT number of edges; a full chosen pair uses two edges but reward1).
- Empty request l0 has no edges/loss0.
- Valid singleton: if survives choose it, else empty; loss0.
- Bg triple: choose any one survivor if nonempty; loss≤2.
- Bf invalid singleton2 or4: discard, loss≤1.
- Bf nondesignated pair6: if both survive choose full pair (A cap ensures two distinct A resources), loss1; if one survives discard, loss1; if none zero.
- Bf triple7: prefer its designated singleton if survives; otherwise if both nondesignated survive choose full pair, else empty. Any m≤3 surviving edges loses ≤2: m3 reward1; m2 either one preferred or full pair; m1 nondesignated loss1; m0 zero.
These are exactly L_B allowances in table, after ANY prior A deletions. The chosen options are actual subset of surviving mutual edges, hence no new collision and valid request packing. Its score S ≥ M−Σ_v L_v (first-level losses count edges, second-level counts edge-to-owner reward, sum exact difference). Therefore s ≥ S ≥ M−Σ_v L_v.

Since actual legal word W≤5t, Σ_v(w_v−w_v^0)≤0, so (2) yields Σ L_v ≤ Σ c_v. This is where global weight cap used; individual losses can exceed local c but positive resource drift offsets only by net legal deficit. Applying (1),
    s ≥ M−Σ c_v = t−D/2,   i.e. D≥2(t−s).          (3)
For a general legal physical word dominated local replacements can only decrease D, so same (3) holds for ORIGINAL word. Thus all-word legal lower, not just restricted parity chart or clean class. Also mechanically transform any legal word into a request packing score≥t−D/2. If D odd, score integer gives ceil(t−D/2); no parity issue. No assumption optimal packing provided for lower.

## 4 Attaining upper by actual full nominal weights

Take optimal disjoint request packing, s nonempty B owners, p full pair choices among them. Assign each selected singleton B its actual clean mask for its port; each selected pair Bf its actual x=161 local mask l6,w3,d1. All unselected B choose any actual clean singleton (preferred for Bf; arbitrary for Bg); these may request already used A and need NOT form a collision-free packing. All B now weight3. Each A chooses clean weight2 mask with desired omitted port toward any incident request if there is at least one, otherwise arbitrary. Every chosen request of original packing reaches a DISTINCT A, so number C of A receiving one or more requests in final assignment ≥s+p. Total requests in final assignment t+p; each A has one desire, all mutual on exactly C A. Local D only p from dirty Bf pair (all other masks clean). Hence true shared defects 2t+p−2C, total D=2t+2p−2C ≤2(t−s). Actual W=5t exactly, legal, literal physical material mask per owner available. Combined with (3) equality. Thus
    min_{all legal physical base words} D = 2(t−s) = 2(N0/3−Wpack).
The second equality uses prior exact packing theorem Wpack=4t+s. Q and D different; equality stated only D. Can return real word directly from true request optimum. Full weight attained, even optimal D. Exact-only YES iff s=t (also singleton k0 by counting A resources). No general shortcut to arbitrary weighted row costs where Hamming dominance and loss accounting may change.

## 5 Algorithmic scope and simplification

Prior singleton matching s0=t−k and exact request algorithms transfer exactly. Bound s≤t−ceil(k/2), s≥s0 gives 2ceil(k/2)≤D*≤2k. Allclean baseline now unconditional factor2 for exact base optimal legal D (when k0 both zero). Previous N^{O(k)} enumeration of ≤k Bf pairs and ordinary singleton matching computes exact D*; QP for measured k=O(log N0). Prior allforced deterministic FPT/contracted mixed measured-degree localization for request packing (not full dirty individual masks) transfers unchanged: conditional (k,Δ) with earlier explicit component bounds; allforced deterministic FPT. The separate full dirty mixed patch randomized theorem remains true but unnecessary for this objective on these exact types. General request packing still may be difficult; no universal k or degree guarantee, no generic polynomial/NP inclusion. Earlier resource matchgate impossibility concerns full local response representations, not this global exact legal simplification; no contradiction.

Actual raw fine deck accepted cover: repeated base witness legal W_raw=N/3,D_raw=L D*, exact optimum among repeated base words only. Arbitrary lifted legal optimum possibly smaller; separate constructed-family uniform IID entropy comparison is needed. No stronger raw global exactness or arbitrary B2 claim. Even without exact request solver, any collision-free packing score s' gives upper D≤2(t−s') by §4; independent verification of row/material counts. Thus a genuine structural positive and objective-specific reduction.

## 6 Fixed physical verification

Portable replay imports frozen local chart and existing two N45 raw base arrays. All1088 masks each checked at all8 external parity contexts (8704 pointwise inequalities); all direct nondominated replacement actual bitmask witnesses saved. Exact doubled allowance check across 8+7+8 survivors. Both previous packing s=2 fixed controls. Exhaustive feasible legal product of survivor states: mixed Bf,Bf,Bg 143,956, allforced 140,826; on each profile verify deterministic two-level incidence rounding score≤independently enumerated s and ≥t−D/2, no collision, identity (1). Result exact D2 both. Literal upper from previous packing modes [6,1,0] produces W15 in both, mixed word18428136309538, allforced5783752590114; all45 physical row counts checked, each exactly one count0 and one count2, all others1. Mixed upper is distinct from previous allclean optimum, same D; allforced baseline D4 improved. No new generation or retuning, initial replay coding error in converting default clean port index to mask corrected (now 1<<port), not change of model/seed.
