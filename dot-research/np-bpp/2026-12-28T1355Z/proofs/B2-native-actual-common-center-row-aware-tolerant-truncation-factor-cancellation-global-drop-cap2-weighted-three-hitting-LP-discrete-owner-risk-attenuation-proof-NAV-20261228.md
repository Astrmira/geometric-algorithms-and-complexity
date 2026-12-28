# Row-aware common-center truncation and globally consistent factor-drop cap acquisition

2026-12-28 NAV. Refines prior weighted tolerant cap2 truncation: use actual sum-one row cancellations and INTEGER row residual risk, plus common global factor omission with deterministic weighted 3-hitting approximation. True real surrogate, not odd chart. Strict fixed-depth attenuation family where aggregate range charge stays positive but only two logical row risks. No general small budget or raw.

## 1. Common-center row-aware mixed omission

Use prior verified full real affine exact-row chart and partial panel/shared/residual factor basis/actual local menus:
`B2-native-actual-weighted-two-factor-tolerant-midpoint-truncation-exact-local-interface-physical-slot-L1-rounding-legal-gap-cap-acquisition-attenuation-loggirth-proof-NAV-20261228.md`.
Every surviving actual material expression x_i=p_i+Σ_F g_iF, each factor contribution a linear function of basis-coordinate deviations confined to that factor. Actual factor feasible ranges from local panel state lists/singleton actual bit states; global correlations enforced by augmented actual menus as prior.

For each factor F choose a COMMON rational reference coordinate vector zbar_F, e.g. convex combination of its actual feasible coordinate states (projection to private factor, shared/residual singleton average in their coordinates). For every material's projection use center c_iF=g_iF(zbar_F). Because original surviving actual row r is an IDENTITY in the full independent affine basis,

    Σ_{i∈r} p_i=1,    Σ_{i∈r} g_iF(z)=0 identically for EVERY factor F,

with actual material slot multiplicity, hence also Σ_{i∈r} c_iF=0. This is real affine identity, not expected-only or valid just on target. We use it for cancellation.

For each material choose retained factors T_i as before (at most2 nonconstant two-state for binary tolerance backend, other verified tractable conditions optional). For omitted contributions replace by common center, surrogate x̃_i=p_i+Σ_ret g_iF+Σ_omit c_iF. Define per-omitted radius r_iF=max over its ACTUAL feasible factor states |g_iF-c_iF|, and ε_i=sum omitted r_iF. Then |x_i-x̃_i|<=ε_i on every compatible actual local state selection. True target ⇒ necessary dist(x̃_i,{0,1})<=ε_i, encode tolerant exact truth table for <=2 retained factors. Actual local augmented interface menus preserve all correlations. Covered material can be left unchanged (retain all; original local states ensure Boolean), or if some contribution omitted its TRUE local feasible state already ensures x_i binary and surrogate within ε_i, so no extra tolerance constraint needed for covered readout; its changed value/radius MUST still be accounted. Fully paid labels have no tolerance premise, pay original physical owners as prior.

Given satisfying retained/menu states, assemble FULL actual basis bits, true complete real-affine chart x, compute x̃. For every nonpaid material choose Boolean bit NEAREST TO SURROGATE x̃_i (not nearest original x_i), so |hat x_i-x̃_i|<=ε_i. Consequently |hat x_i-x_i|<=2ε_i (prior weighted upper still holds). For fully paid labels round arbitrary. Actual canonical private reverse backfill makes every removed owner exact.

For each surviving ORIGINAL physical row r not in fully paid owner union P, compute each factor's OMITTED PARTIAL SUM using original physical slots:

    h_rF(z) = Σ_{slots i∈r with F omitted} g_iF(z),
    ρ_rF = max on actual feasible F states |h_rF(z)-h_rF(zbar_F)|.
    β_r = Σ_{slots i∈r} ε_i + Σ_F ρ_rF.

These h partial sums can combine multiple projected logical readouts, repeated equality class slots counted literally. Compute exact range by evaluating sum on SAME factor state, not summing independent maxima. Since x has true exact affine rows,

    Σ_{i∈r} x̃_i -1 = Σ_F [h_rF(zbar_F)-h_rF(z_F)].

Hence resulting Boolean row residual

    |count_r-1| ≤ Σ_{slots} |hat x_i-x̃_i| + Σ_F ρ_rF ≤ β_r.

If all nonzero contributions of F in row are omitted, h_rF equals full zero homogeneous factor sum, ρ_rF=0 exactly (center sum also zero); if none omitted same. If partial omitted contributions cancel strongly, range small. Always ρ_rF<=Σ corresponding r_iF, so old 2Σ ε bound still valid; common centers may yield larger per-readout radii than independent midpoints, measure actual resulting budget rather than assume dominance.

Crucial integer count: if β_r<1 STRICTLY, row must be exactly1; β_r=1 not sufficient. Define risk owner count Q=#{actual original surviving row IDs outside P with β_r>=1}. Then U≤|P|+Q, all canonical removed physical owners exact. Real physical row count/alias slot multiplicity verified. Legal trim as prior (original q_j, D0=q0+q2, 3W-N=q2+2q3-q0; overweight delete at most W−N/3 actual bits) gives true D≤2(|P|+Q). Can take min with prior weighted bound. If P+Q=0 exact physical word already legal; no obligation to lie in chart after rounding. Necessity of tolerant/menu constraints means infeasible exact branches exclude true exact target, not just near. If 2(|P|+Q)<epsilon N, verified fixedgap promise decision on measured class. No generic small risk assumption.

Common centers can be chosen by polynomial exact LP on explicit actual factor menus for given omission pattern. Variables convex weights θ_s≥0,sum1 for each F, zbar_F=Σ θ_s z_s. For each omitted projection and row partial sum, add radius variable ≥ +/- its linear deviation at every finite actual F state. Minimize any nonnegative weighted sum of these radii, e.g. total Σ_r β_r over nonpaid owner slots and/or weighted Σ_i ω_i ε_i. Centers linear in θ, all rational. This optimizes a proved aggregate bound for fixed omission pattern, NOT the integer number of rows crossing threshold1 or arbitrary jointly optimal omission. Simple actual mean/one feasible center also valid. No independence of chosen centers with shared variables needed for bound, because actual candidate local states obey their original menus and center values only surrogate.

## 2. Global-consistent factor omission: exact full real surrogate and half weighted loss

Special case omit each chosen factor GLOBALLY from every material expression (including covered materials), with one common coordinate reference zbar_F for that factor. Others retained globally. Then surrogate x̃ is itself a point of complete true REAL affine chart: in the full independent actual basis replace precisely dropped factor coordinates by their real references, leave all retained actual basis states unchanged. Never claim it is binary or globally odd. Every surviving original row now sums exactly1 already on x̃; all ρ_rF=0. Covered local material true x_i binary by its ACTUAL panel menu; after dropping factors its surrogate may change, but dist(x̃_i,{0,1})<=ε_i automatically by measured range. Include ALL these covered readout radii in budget and risk, not presume covered remain exact before rounding. Retained uncovered tolerant readouts checked by actual state logic as prior; fully paid labels unconstrained.

Candidate original basis state witnesses still satisfy exact local panel menus on ORIGINAL factor states (including shared bits even if globally dropped, private witnesses and residual basis bits). True target induces such states and tolerance because center replacements within measured radii. Reference coordinate combinations need not be globally compatible with original local Boolean menus; surrogate is real affine, so independent basis allows them. Therefore retained infeasibility exactNO under safe chart as before.

Round nearest SURROGATE for every nonpaid label, error<=ε_i. Real surrogate row sum1 =>

    U≤|P| + #{nonpaid actual surviving rows r : Σ_slots ε_i >=1}
     ≤ |P| + B,
    B=Σ_i ω_i ε_i

with ω genuine surviving physical material/class occurrence slots (may omit paid-owner row occurrences for tighter bound). All private removed rows canonically exact after rounding. Consequently D_legal≤2|P|+2B, HALF previous 4B generic individually truncated weighted bound; even stronger count-risk form. No generic small B. True complete real surrogate may be extended through previously removed private pair owner rows by real assignment (a=0,b=1-z̃) and actual equality expansion, so every physical row sums1 in real values and total actual physical REAL weight=N/3 by cubic count. After Boolean backfill, removed owners still exact. Thus signed error identity

    3(W_binary−N/3)=Σ_{surv slots i} (hat x_i-x̃_i)

on actual physical owner occurrences. If P empty, define Bplus=Σω max(error,0), Bminus=Σω max(-error,0); then actual q2+2q3<=Bplus and q0<=Bminus since row residual sums and positive/negative parts. If overweight/equal, trim bound D≤2q2+2q3≤2Bplus; underweight D0=q0+q2≤Bminus+Bplus<=B. These true post-output signed improvements don't claim arbitrary independent line weights preserve chart; here exact real surrogate weight identity is justified. With paid labels use P bound or actual errors, not count unbounded paid as tolerance.

## 3. Mechanical GLOBAL cap2 factor drop acquisition by weighted 3-hitting LP

Fix common reference for each factor and a chosen fully paid material set P (possibly empty). Every remaining uncovered material intended for cap2 tolerant backend may retain at most two nonconstant projection factors and each kept domain must have size<=2. Covered original panel states can be retained as local actual menus without this cap, but any dropped factor changes their readouts and its radius is charged.

If an uncovered nonpaid readout has a factor with >2 distinct nonconstant values, mark that factor MANDATORY DROP globally for this backend (could instead branch or pay readout in another method). Remove these from optional factor lists. For remaining eligible factors, each uncovered readout yields all unordered triples of its nonconstant factor IDs. A global drop set hitting every such triple is EXACTLY the condition that each uncovered readout has <=2 retained nonconstant eligible factors. Duplicate triples harmless. Number polynomial in explicit readout and factor list, no hidden selection. Constant factors need no cap. Per factor fixed nonnegative cost

    W_F = Σ_{nonpaid material classes i} ω_i r_iF

(weight include covered labels, actual original surviving slot counts; r_iF from chosen center). Then total global budget B=sum_{dropped F} W_F exactly. Forced drops contribute fixed cost. Optimize remaining weighted 3-hyperedge hitting via standard rational LP minimize Σ W_F z_F, 0<=z<=1, Σ_{F in each triple} z_F>=1. Round every z_F>=1/3 to dropped: every triple hit, optional cost≤3 optimum LP≤3 minimum optional integral cost; forced cost unchanged, so B≤3 best integral global-consistent drop cost under same fixed centers, paid set, cap/eligibility. This is not approximation to mixed per-readout truncation or optimum over centers/panel choice; zero weights/ties harmless. Polynomial exact LP, explicit valid cap.

Then solve actual augmented panel/menu + tolerant binary clauses on retained readout factors as before. Projected menus still independently tested or branched; no guarantee majority closure follows from drop LP. True original target always induces allowed original local states and necessary tolerance under this selected drop set. Surrogate globally complete real chart so section2 risk/weight bounds apply. For fixedgap promise if 2|P|+2B<epsilon N, exact retained solve gives promise decision; if budget fails, method may still output verified good near via smaller measured row risk. Sufficient in terms of unknown best cap drop cost B*: 2|P|+6B*<epsilon N. No generic small B*, no hidden cap oracle.

## 4. Strict fixed-depth row-risk advantage on actual attenuation family

Use EXACT SAME previous positive attenuation source with full real/GF2 rank equality and actual highgirth transfer, but hold depth t>=2 FIXED and let number m of identical high readout definitions grow independently. All formulas as prior:
a,b,c axes, v=a+b, p_i=q_i=c/3^i, s_i=2c/3^i, u_j=a+b+c/3^t, true complements. Source rows12+5t+2m labels, R=8+5t+2m; actual N=21RL, payload owner multiplicity3L, canonical private restores exact. Complete real chart after necessary force pin, no extra singleton pins (not needed for valid tolerance, which preserves true targets). Choose actual basis a,b,c (can enumerate independent triples in rank3 actual reduced chart). Global-consistent drop entire c factor with reference ar c=1/2, retain a,b. Then all a,b,v,force readouts exact as chosen; c/comp radius1/2; p_i,q_i and bar p_i radius 1/(2·3^i); s_i and bars_i radius1/3^i; high u_j and bar u_j radius1/(2·3^t). Every true target satisfies tolerant clauses. At a=b0 choose original c state arbitrarily (dropped) with its original basis bit valid, all surrogate constraints satisfied. Complete REAL surrogate has c=.5, p1=1/6,s1=1/3 etc, v0,u=p_t, complement exact relations, ALL original real rows sum1.

Inspect TRUE logical row slot radius sums (times actual owner copies, not multiplying per-row threshold by global copies). ONLY two logical rows have Σ ε>=1: c complement (c,barc,f) sum1, and first stage final (s1,p1,barc) sum1/3+1/6+1/2=1. All others strictly below1:
- p/q complement pair radius sums 3^{-i}<=1/3;
- stage sum (p_i,q_i,bar s_i) radius sum2·3^{-i}<=2/3;
- s complement radius2·3^{-i}<=2/3;
- later final (s_i,p_i,bar p_{i-1}) sum3/3^i<=1/3 for i>=2;
- high definition v,p_t,bar u and high complement u,bar u each radius3^{-t}<1;
- a/b complements,v rows, force zero.
Hence row-aware risk Q<=6L actual physical payload rows (two logical scopes, three copies, L sheets), all cloud private owner rows exact restored. D_legal<=12L by general theorem, normalized <=12/(21R)→0 as m grows for FIXED t. In contrast aggregate weighted global B leading term6mL/3^t (u/bar incidence3m slots + extra p_t input m slots, times 3L and half-range, all other contributions O_t(L)); hence 2B/N→2/(7·3^t)>0 fixed. Full high-owner pay ratio P/N→1/7 fixed. For fixed desired gap smaller than aggregate positive bound, discrete row-risk still tends0. This is strict improvement of measured guarantee, not only asymptotic depth tuning, no false universal.

Concrete genuine nonexact admissible nearest-surrogate output: a=b0, ties rounded down. c=barc=.5 both round0; p_i,q_i and s_i all round0 (s1=1/3), all their complements round1; high u→0,bar u→1; a,b,v and force exact. Only two specified logical rows now count0: c complement, stage1 final. All other logical rows count1 (including stage1 sum p1,q1,bars1). Physical after canonical cloud backfill q0=6L, no q2/q3, W=N/3−2L legal,D=6L, well within bound. A complementary tie choice could instead give exact word, not claiming optimizer nonexact. Under prior nonconsistent c1 actual-word rounding stage1 sum was defective; real surrogate cancellation improves local guarantees.

Fixed exact rational logical replay in parent attenuation proof and direct formula above ensure all row identities, no actual raw compiler/lift. This is benign structural parameter/error method improvement only, no NP/BPP inclusion.
