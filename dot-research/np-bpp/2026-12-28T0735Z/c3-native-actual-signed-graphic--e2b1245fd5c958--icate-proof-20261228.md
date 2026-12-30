# Complement-pair metric LP and deterministic MinUncut rounding: actual signed graphic odd-weight baseline gap certificate

2026-12-28, C3. Pure math addendum to actual graphic/cographic signed-normal odd-weight engine and paid elimination; credit STANDARD MinUncut/metric-decomposition relaxation and B4 exact deterministic harmonic column-partition proof (complement pairing specialized here). No novelty claim for general MinUncut approximation. New integration: on verified actual GRAPHIC active odd-weight energy with arbitrary signs and exact full raw backfill, polynomial rational LP gives exact NO under target baseline mismatch, or true deterministic near legal word with explicit 8H_v factor in preferred-sign error; works even when graph nonplanar and no signed gauge, and does not require small factor rank/treewidth. Measured baseline slack and logarithmic loss remain real restrictions: no universal gap algorithm. No new raw control/run.

## 1. Actual signed graphic chart and preferred-sign baseline

Suppose actual earlier verified binary normal/active-response engine reduces EXACT full odd min weight to

       W*=K0 + min_y Σ_(edges uv) κ_uv |y_u−y_v|,

and each potential state backfills a true actual raw odd word of EXACT this weight (e.g. actual independent private response minima retained, no weighted approximation here). Could use direct graphic homogeneous odd chart or active graphic support after exact elimination, all true rank checks. Distinguish graph vertices v_g from physical N. Nonzero pair coefficients actual rational/integer signs, parallel pairs can aggregate (if equal cut form) or keep; self-pair constant0. No assumption balanced, planar, or cographic. If active chart only a restricted odd subspace, lower/negative inference requires separate exact YES-preservation and promise scope as prior; full exact NO only when includes ALL legal odd targets.

Define σ_e=0 if κ_e>0 (prefer same), 1 if κ_e<0 (prefer cut), cost w_e=|κ_e|≥0. Let C_baseline=K0+sum_{κ_e<0} κ_e. Then true odd weight for every backfilled potential word is

       W(y)=C_baseline+E(y),
       E(y)=Σ_e w_e 1[(y_u XOR y_v)≠σ_e].

This is usual weighted signed disagreement / MinUncut (not minimum ordinary cut), objective nonnegative preferred mismatch. General graph can be hard; below measured approximation. Exact legal target W=N/3 for physical N divisible3. Put η0=N/3−C_baseline (actual constant may be rational; true odd values discrete nevertheless). If η0<0, exact NO immediately by E≥0 (full legal target scope). If η0≥0, target requires E*=η0 at YES, and any true odd W≥N/3 by selected incidence and odd row counts, so E*≥η0 for exact full chart of real odd words. The size of η0 is CRITICAL: near rounding wants preferred-error baseline itself small relative physical N, not merely true optimum odd excess small. No assumption arbitrary YES yields small η0.

## 2. True complement-double metric LP

Let graph have v_g≥1 vertices (empty graph trivial constant). Form doubled labels (v,b), b∈{0,1}, with involution overline(v,b)=(v,1−b). For every original edge uv preferred parity σ_e, its desired joined state pairs are x=(u,0),y=(v,σ_e), and their complements (same constraint). An actual potential assignment determines anti-complement binary label l(v,b)=y_v XOR b. Desired edge mismatch equals label inequality l(x)≠l(y).

Use explicit rational LP with semimetric ρ on all 2v_g labels:
    ρ_xx=0, ρ_xy=ρ_yx∈[0,1],
    triangle inequality for all triples,
    ρ(x,overline x)=1 for every x,
    ρ(overline x,overline y)=ρ(x,y) for all x,y.
Minimize Λ=Σ_e w_e ρ((u,0),(v,σ_e)).
Every actual potential assignment yields feasible 0/1 metric of its label classes, with objective E(y), since anti-complement labels differ and complement simultaneous flips preserve equality. LP always feasible (any potential), exact rational bit polynomial many constraints. Thus optimum Λ*≤E*. This standard MinUncut-type relaxation may be weak; no generic approximation to small η0. We use this particular relaxation because complement-paired metric rounding is simple and deterministic.

## 3. Complement paired harmonic ball partition

First randomized analysis, then exact finite derandomization. Choose R uniformly from interval [1/8,1/4], length1/8. Independently permute uniformly all v_g unordered complement pairs {c,overline c} as potential centers (orientation within each pair arbitrary fixed). Starting no assigned labels, process every pair in this order, even if its center labels already assigned as vertices. Assign all previously unassigned labels in ball of c (ρ≤R) to a new block C and all remaining unassigned labels in ball of overline c to its complementary block overline C. Because antipodal distance1 and 2R≤1/2, these two balls disjoint (triangle contradiction otherwise); unassigned set closed under complement by induction, so the two assigned sets are exact complements, disjoint, empty together if skip. Clusters never enlarged later. Every label eventually assigned by its own center pair. Thus a full partition of doubled labels into distinct complement block pairs; no label and its complement in same block.

Give each block-pair any opposite binary labels 0,1 (arbitrary orientation). Define y_v as block label of (v,0), then by complement property l(v,b)=y_v XOR b exactly. If two desired edge state endpoints lie in SAME block of partition, their labels equal, edge satisfied. If distinct blocks, may fail but violation indicator always ≤1. Thus for ANY orientations (or minimizing them optionally), E(y) bounded by weighted cut of desired state endpoints in this doubled-label partition. We need expected partition separation, actual labels then deterministic.

Fix one desired edge state pair x,y with h=ρ_xy. If h≥1/2, trivial Pr(separated)≤1≤2h≤8H_v h (H_v harmonic). Suppose h<1/2. For any center pair, x and y cannot simultaneously lie covered in OPPOSITE balls at radius≤1/4: otherwise 1=ρ(c,overline c)≤ρ(c,x)+ρ(x,y)+ρ(y,overline c)≤2R+h<1, contradiction. Therefore if FIRST pair covering either endpoint covers both, they are together in one block. If it covers exactly one, permanently separated (later blocks never enlarge its block). Define for each center pair P:
    d_P(x)=min_{c∈P} ρ(c,x);
    a_P=min(d_P(x),d_P(y)), b_P=max(...).
Distance to a set is h-Lipschitz by triangle inequalities both ways, so b_P−a_P≤h. At fixed radius R, S_R={P:a_P≤R} nonempty (own center pair). The first in uniformly random perm among these uniformly distributed regardless of other assigned labels, because every center pair processed. Thus for h<1/2,

       Pr(separated | R)=Σ_P 1[a_P≤R<b_P]/|S_R|.

Sort pairs by increasing a_P, break ties fixed; for rank i, whenever its numerator indicator nonzero denominator≥i. Its active radius interval length≤h. Average over radius interval length1/8, summing gives

       Pr(separated)≤8 H_(v_g) h.

Includes h=0 (same distance profile, always together); h≥1/2 already trivial. Therefore total exact weighted expectation of partition desired-edge cut ≤8 H_(v_g) Λ for a feasible metric, and actual assigned potential error also ≤that after rounding. No assumption about distribution of original signed edge signs.

## 4. Deterministic exact rounding, including opposite-ball cases for large distances

Coverage sets of doubled labels by all centers are constant on every positive-length open interval between consecutive actual rational distance values inside [1/8,1/4], plus endpoints. Choose rational midpoint of each such interval (endpoint ties measure zero). At fixed R compute ordinary expected separation for EVERY desired edge exactly, not merely the small h bound: among all center pairs that cover at least one endpoint, count those which fail to cover both in the SAME member ball (cover exactly one, or cover both in opposite balls). Uniform first covering pair ⇒ exact probability count ratio. This formula valid identically also for h≥1/2. Weighted average over radius intervals equals random-radius expected cut. Choose midpoint with minimal exact expected weighted cut (at most previous bound). Polynomially many intervals, exact rational comparisons.

Derandomize pair order by conditional expectation just as B4 harmonic partition:
- Given prefix and actual assigned clusters, both endpoints assigned ⇒ status known; exactly one assigned ⇒ irrevocably separated.
- If neither assigned, no prefix pair covered either (since all pairs are processed and no label stays unassigned if covered). Among remaining pairs first covering either still uniformly random. Count ratio above restricted to remaining pairs, including opposite-ball separated case. Nonempty because each endpoint's own pair remaining (if processed would assign it).
For each candidate next pair simulate its mirrored assignment and compute exact weighted expectation under remaining random order. Choose min; average over possible next pair equals current expectation, so nonincrease. Continue until full deterministic partition cut ≤initial fixed-radius expectation. All calculations polynomial in explicit graph/metric size, rational bit lengths, exact counts ≤v_g. Choose ANY opposite labels to complement blocks, obtain deterministic actual y with

       E(y) ≤ 8 H_(v_g) Λ*. 

No random failure/exponential exact permutation enumeration. This is elementary standard type of logarithmic MinUncut LP/metric rounding, specialized complement pairing so one binary state per actual vertex guaranteed.

## 5. Actual physical fixedgap integration without small factor rank, explicit baseline obstruction

Compute exact rational LP; if Λ*>η0 (or η0<0), no actual odd W=N/3 in this verified complete legal target chart, exact YES excluded. This is exact LP lower certificate, not inference from large rounded error. If Λ*≤η0, deterministic rounding returns actual potential word and full true odd physical backfill; verify every original row odd and actual W. Bound

       W_out−N/3 ≤ 8 H_(v_g) Λ*−η0.

The left side nonnegative for a true actual odd word. If a purported computed negative impossible under verified premises, check chart/weight rather than assume below target. Legal trim exactly W_out−N/3 actual selected bits to legal weight (N divisible3), true parity defect increases by at most3 per bit; actual D<=3(W_out−N/3) after verification. Thus measured bound

       D_final ≤ 3(8 H_(v_g) Λ*−η0)                 (1)

(with max0 if writing a nonnegative display bound) whenever true output as above. If actual promised NO gap αN, measured (1) strict below it guarantees YES by verified legal witness. On true YES, Λ*≤η0, so sufficient measured family condition 3(8H_v−1)η0<αN (in particular η0=o(N/log v_g)), no factor-rank or treewidth requirement. Actual output may be much better than bound; if D<αN verify and accept. If LP not excluding YES and rounded word not near enough, UNKNOWN for this route, not NO. On promise-image where some other valid lower/YES-preserving projection used, keep that exact scope.

This is a genuine nonplanar/non-gauge graphic support backend but the BASELINE slack η0 is not generally small. E.g. direct full raw graphic normal chart all coefficients negative has preference baseline0 and target η0=N/3, so (1) useless generically (ordinary MaxCut frustration). Exact-one YES only says E*=η0, not η0 near0. Also logarithmic factor can be expensive. Both are actual mathematical obstructions to turning this into universal B2 gap algorithm, and no arbitrary graph MinUncut PTAS claimed. Prior exact planar/cographic/dominance, or certified favorable decomposition, stronger when available. This limited integration is the new deliverable, no additional hand carrier or raw run.
