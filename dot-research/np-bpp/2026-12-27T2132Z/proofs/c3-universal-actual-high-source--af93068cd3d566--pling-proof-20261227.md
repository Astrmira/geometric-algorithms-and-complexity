# Actual high-SOURCE-girth balanced exact-five: signed cycle gas zero-free partition and polynomial true-law sampling by cycle conditioning

2026-12-27. This strengthens the universal majority-sign-token phase-relaxed chart into a genuine polynomial approximate counting/SAMPLING theorem on all sufficiently high SOURCE-girth members of that source class. The true functional XOR law is an exact SIGNED hard-core directed-cycle gas. Its universal two-step substochastic contraction bounds each actual vertex's weighted cycle activities at large source girth. A self-contained vertex-deletion complex ratio recursion gives a uniform zero-free disk, even after arbitrary cycle activity SIGN changes and owner vertex deletions. Exact connected-subset Möbius enumeration of the first log coefficients yields a deterministic FPTAS for the true relaxed witness partition. To sample the positive true law, use its exact EVEN cycle-set distribution (ordinary acyclic determinant factor); long-cycle tail uniformly small, enumerate only logarithmically short actual cycles, decide each by signed partition ratios. Excluding a cycle changes only its sign; including it removes its vertices. Hence uniform zero-free bound survives all these conditioning steps (unlike arbitrary fixed option prefixes). Once cycles decided, sample all remaining actual options conditioned on acyclic graph EXACTLY by ordinary determinant self-reduction, regardless of exponentially small acyclic probability. Entire law sampled to inverse-polynomial TV error in randomized polynomial time, with no signability, SCC hierarchy or p0 inverse-poly condition. This holds for sufficiently high actual SOURCE girth (explicit safe >=300), not using compiled native girth as proxy. A useful true low-defect tail on YES is STILL unproved. No NP inclusion.

Primary algorithmic background: A. Barvinok, Computing the partition function of a polynomial on the Boolean cube, arXiv:1503.07463, https://arxiv.org/abs/1503.07463 (zero-free logarithmic Taylor interpolation approach); V. Patel and G. Regts, Deterministic polynomial-time approximation algorithms for partition functions and graph polynomials, arXiv:1607.01167, https://arxiv.org/abs/1607.01167 (bounded-degree connected-induced-subgraph refinement). Below derive the specific ratio zero-free, coefficient enumeration and sampling directly, not assume a general graph-polynomial theorem applies to arbitrary changing cycle signs. Earlier C3 actual signed nilpotent/hypermatching cavity and functional cycle-gas proofs related. New ingredient is conditioning on exact cycle EVENTS rather than option prefixes, preserving absolute activity bound, followed by exact acyclic policy sampling.

## 1. Actual universal source chart and cycle activities

Use the earlier universally acquired majority-sign-token actual owner chart for proper balanced exact-five ordinary 3CNF. Every actual row assigned to distinct actual sign token, every majority token saturated. Each variable owns one majority row and optionally one opposite minority row. Each truth phase b owes at most one actual row; ordinary witness option (b,j,t) imposes relaxed XOR x_i XOR x_j=b XOR t, retains actual source phase label and physical row/literal provenance. A single-owner phase with no debt has fixed actual terminal option b. Unit ordinary weights and weight2 for terminal, no paid choices in this theorem. Max actual ordinary options 4, all option weight totals4. Every real variable an actual owner. This is a genuine true relaxed functional XOR law (not absolute pin feasibility, nor original SAT law). Every actual satisfying word has some compatible zero-mismatch policy, but may have inverse-exponentially small true-law mass.

Let p be independent selection of each actual option with normalized probability 1/4 ordinary, 1/2 terminal. Define Q_ij total ordinary option probability i->j (count all parallel actual IDs, each1/4). Earlier proved using exact row/column incidence multiplicities:

- double root row sum1, column sum3/4;
- single root row sum1/2, column sum1;
- Euclidean operator norms ||Q||_2<=1, ||Q²||_2<=alpha=sqrt(3)/2<7/8, hence ||Q^l||_2<=alpha^floor(l/2).

Q nonnegative, spectral radius<1, p0=det(I-Q)>0, but possibly exponentially small. Every actual directed simple cycle projects to a Berge cycle in the original SOURCE incidence (distinct owners and their distinct owned rows); if source Berge girth g, ordinary directed girth>=g. This theorem takes g>=300 (safe explicit numerical constant below). No generic assertion ordinary source girth from a high-girth compiled native inventory.

Polymer C is a genuine directed simple ordinary cycle with its actual selected option IDs on arcs. Parallel choices with different option IDs give distinct polymers even on same endpoint sequence, incompatible because share owners. Each actual cycle probability

    p_C = product_(actual selected option on C) (w_option/T_i) = 4^(-|C|).

Its physical actual XOR parity from selected labels, even or odd. Two distinct polymers can co-occur in independent policy iff vertex-disjoint, then independent. Let U any subset of actual owners; treat ordinary options whose target outside U as local exits for INTERNAL cycle counting (probabilities unchanged), keeping actual option IDs. Cycles inside U retain probabilities p_C and labels. All internal cycle activity bounds inherited from original Q by nonnegativity and submatrix walk restriction.

Let A be ANY designated set of EVEN actual polymers inside U allowed to appear (others forbidden; odd always forbidden). For selected policy on U define weight factor 2 per selected allowed cycle, zero if any forbidden cycle present. Its normalized-to-baseline partition is

    Z(U,A) = E_(p_U)[2^(#selected cycles) * 1[every cycle allowed]].

Positive because acyclic policies have positive independent probability p0(U)=det(I-Q_U)>0 (principal submatrix spectral radius<1 by walk domination or Perron monotonicity). For full U and all even cycles allowed, this is exactly true relaxed-law normalization Z_tilt, since phase assignment count 2 per even cycle; original true witness partition =4^n Z(V,A) (no actual nonowners in universal chart, terminals fixed). Conditional policy law has weight p_U times indicated phase tilt; actual phases sampled at end.

Set real signed activity a_C=+p_C if allowed, -p_C if forbidden. Pointwise for a selected independent policy, factor per cycle is 1+(a_C/p_C) * 1[C selected]: if selected and allowed=2, selected forbidden=0, otherwise1. Expand product and take expectation, overlaps impossible, disjoint events independent. Hence EXACT signed gas identity

    Z(U,A)= sum_(vertex-disjoint actual cycle collections S in U)
                 product_(C in S) a_C.                             (1)

For interpolation define polynomial in complex z

    Xi_U(z)=sum_(disjoint S) product_C a_C z^|C|.                 (2)

Degree<=|U|, constant1, Xi_U(1)=Z(U,A)>0. Changing which even cycles allowed changes ONLY their activity sign. Deleting vertices removes polymers hitting deleted vertices, leaving all others and their coefficients unchanged. This is the uniform restriction property needed later; arbitrary owner selected-option prefixes would change probabilities and are NOT assumed to preserve zero-free bound.

## 2. Explicit local weighted activity and uniform complex zero-free recursion

For any actual owner v and length l, each actual directed simple cycle containing v has one canonical rooted representation starting at v. Thus

    sum_(C∋v, |C|=l) p_C <= (Q^l)_vv <= alpha^floor(l/2)
                                        <= (7/8)^floor(l/2).

Parallel options appropriately summed in Q walks; simple cycles only subset of all walks. No cycles l<g. Fix rational constants

    delta0=1/50,     R=51/50,
    eta=R/(1-delta0)=51/49,
    u=eta² (7/8)=18207/19208 <1.

For g>=300 (even lower bound), for EVERY v, ALL allowed/forbidden signs and vertex deletions,

    sum_(C∋v) |a_C| R^|C| (1-delta0)^(-(|C|-1))
      <= (1-delta0) sum_(l>=300) eta^l (7/8)^floor(l/2)
      = (1-delta0)(1+eta) sum_(k>=150) u^k
      = 2 u^150/(1-u) < 1/50 = delta0.                         (3)

Exact rational inequality equivalent to 100*18207^150 <1001*19208^149, true by integer comparison (rough value 0.01252 for the displayed geometric sum). If g>300 only improves. Also unweighted return bound

    mu := max_v sum_(l>=1)(Q^l)_vv
          <= 2 sum_(k>=150)(7/8)^k
          =16(7/8)^150 <1/50.                                  (4)

Shorter diagonal walks impossible because contain a shorter directed simple cycle. Both inequalities conservative; no numerical precision assumption.

Prove uniform zero-free disk of (2) by direct induction on U (for all sign configurations simultaneously). Polymer recurrence at actual owner vertex v:

    Xi_U(z) = Xi_(U-v)(z)
             + sum_(C⊂U, C∋v) a_C z^|C| Xi_(U minus V(C))(z).    (5)

Disjoint collection either avoids v or contains one unique cycle C hitting v. Fix |z|<=R. Base empty Xi=1. Induct all smaller subsets and show

    | Xi_U(z)/Xi_(U-v)(z) - 1 | <= delta0

for every v. Smaller denominator nonzero. For each term in (5), choose any ordering of other vertices of C and telescope ratios on nested smaller sets, deleting their vertices one by one. Inductive lower bound |Xi_T/Xi_(T-u)|>=1-delta0 yields

    |Xi_(U-C)/Xi_(U-v)| <= (1-delta0)^(-(|C|-1)).

Then use (3) in (5). Thus claimed ratio bound, and Xi_U nonzero since denominator nonzero and ratio absolute>=1-delta0>0. This proves zero-free on CLOSED radius R for every subset U and ANY activity sign assignment inherited or arbitrarily changed, not just original parity signs. All actual restrictions needed for later cycle conditioning allowed. Standard cluster expansion could also use this local majorant, but no unproven cluster theorem invoked.

## 3. Deterministic FPTAS for every restricted signed cycle partition

Since Xi_U(0)=1 and all its roots outside R, write Xi_U(z)=product_(roots zeta) (1-z/zeta) (degree D<=n), choosing analytic log with value0 at zero. Its Taylor series

    log Xi_U(z) = -sum_(j>=1) (sum_zeta zeta^-j) z^j/j

converges absolutely on |z|<=1. At z=1, Xi_U(1)=positive true restricted tilt, and log along real interval is the usual real log (polynomial real and no real zero, starting positive). Truncation of degree L has absolute log error at most

    n sum_(j>L) R^-j/j <= n R^-L/(R-1).

Choose L=O(log(n/epsilon)) by exact rational comparison n R^-L/(R-1)<=epsilon. Approximating exp of this log to sufficient accuracy gives relative partition approximation. Need compute first L log coefficients in polynomial time, not enumerate all global disjoint cycle sets. We give exact connected-subset Möbius method in style of Patel-Regts with explicit actual cycle enumeration.

Underlying ordinary undirected support graph maximum distinct degree<=8 (actual out slots<=4, in slots<=4). For every owner subset W, define f(W)=log Xi_W(z) as formal Taylor series truncated degree L, with the current activity signs on cycles contained W (the same a_C as full U). Möbius differences

    h(W)=sum_(T subset W) (-1)^(|W|-|T|) f(T).

Then f(U)=sum_(W subset U) h(W) by elementary subset Möbius inversion.

Only connected W of size<=L can contribute to first L coefficients:
1. If W disconnected in ordinary undirected support, any T⊂W's partition factors over its intersections with those disconnected components (all directed cycles inside one), so f(T) sum of terms each depending on one component. Summing with signs over any other nonempty component gives zero. Thus h(W)=0. Isolated singleton may contribute0 but still enumerate.
2. For |W|>L, any term of degree<=L in log series expansion log Xi_T = sum_(q=1..L) (-1)^(q+1)(Xi_T-1)^q/q uses a product of actual cycle collections with total vertex LENGTH <=L (including multiplicities). Its union of actual owner vertices has size<=L. The term occurs identically for all T containing this union, which is proper subset of W. Summing over such T with Möbius signs gives zero. This exact formal cancellation does not assume independent polymers or positive activities. Hence h(W) low coefficients vanish.

Enumerate all connected actual subsets W⊂U of size<=L by all ordinary undirected walks of length <=2(L-1) starting at each vertex, recording sets of visited vertices (deduplicate). A spanning tree traversal of any connected set supplies such a walk within it. Degree<=8, so enumeration n*8^O(L) polynomial in n/epsilon. This is not enumerating choose(n,L) arbitrary sets.

For each W enumerate all T⊂W (<=2^L). Compute exact polynomial Xi_T through degree L by enumerating actual choices at each owner of T: either no selected arc or one of its at most4 actual ordinary options with endpoint also in T. At most5^|T|. Retain exactly patterns where each vertex either has zero selected in/out, or one selected incoming and outgoing; then selected arcs form disjoint directed simple cycles (all actual option IDs fixed). Every cycle collection occurs exactly once (no direction/origin overcount). For each retained pattern, compute cycles, product actual sign and probabilities per cycle times z^(number selected vertices). Current activity rule can check whether its actual option-cycle ID allowed or forbidden; parity-only original, or finite stored short-cycle allowed set later. Include empty pattern1. This yields Xi_T exactly. Since |T|<=L, polynomial degree<=L. Compute formal log truncated via usual exact power-series polynomial arithmetic (e.g. log(1+u) alternating finite sum using Xi_T-1 constant0). Form h(W), accumulate. Time n*const^L times polynomial exact arithmetic, hence genuine polynomial in input n and 1/epsilon for fixed constants. If L exceeds n still bound holds; no coefficient of a huge graph partition evaluated by exponential full enumeration.

Bit bound: actual cycle probabilities 4^-|C|, so degree j coefficient of Xi_T denominator divides 4^j and numerators bounded by #patterns*4^j relative scale (actually each selected weight ±4^-j). Formal log coefficient denominators divide 4^j times L! (from integer q division); exact rational bit lengths polynomial in L, log n, generated term count log, including Möbius signs. Bound logs |log Xi_U(1)|<=n sum_j R^-j/j=O(n) from root representation; computed approximate log likewise O(n+epsilon). Standard exact rational exponential Taylor/range reduction yields exp of this rational to any required inverse-polynomial relative precision with polynomial bit operations (e.g. scale exponent by O(n) to magnitude<=1, approximate positive exp with certified Taylor remainder, repeated powering and interval arithmetic). Thus full partition relative FPTAS. In sequel use approximate log values directly for probability ratios, rather than need huge exact Z. This is uniform under arbitrary cycle sign changes and vertex deletions. No arbitrary fixed option conditions.

## 4. Positive even-cycle-set distribution and certified long-cycle truncation

Although (1) signed, actual compatible policy law q is positive. For a fixed vertex-disjoint collection S of EVEN actual cycles, let V(S) their union. Event that these and ONLY these are the actual selected cycles:
- their selected actual options fixed, independent baseline mass product_(C∈S)p_C;
- all other owners chosen independently subject to NO internal selected cycle among V minus V(S). Arcs to a selected cycle simply exit this remaining internal graph. Exact acyclic probability p0(V minus V(S))=det(I-Q_[V minus V(S)]) by previous proof.
- true tilt multiplier precisely 2^|S|.

Thus its positive unnormalized cycle-set weight

    W(S) = 2^|S| product_(C∈S)p_C * p0(V minus V(S)).           (6)

This formula needs no cycle signability. q's cycle-set normalization sum W(S)=Z(V,all even). It also holds with allowed set restrictions, sum over allowed collections only. Conditional on S, residual actual independent options conditioned on acyclic graph; original selected cycle options known, no further phase restrictions yet.

For a specific even cycle C, compare any disjoint S containing C with S'=S minus {C}. Let W'=V minus V(S'), so C vertices in W'. Weight ratio

    W(S)/W(S')=2 p_C * p0(W' minus V(C))/p0(W').

By exact trace-log for these positive acyclic determinants,

    log[p0(W' minus V(C))/p0(W')]
      = sum_(l>=1) [tr(Q_W'^l)-tr(Q_(W' minus C)^l)]/l
      <= sum_(v∈V(C)) sum_(l>=1) (Q^l)_vv
      <= mu |C|.

Explanation of inequality: trace difference sums precisely weights of rooted length-l closed walks in W' touching any C vertex. Union bound over the l cyclic positions and v in C; for fixed position v total weight equals (Q_W'^l)_vv by cyclic rotation of closed walk sequence (nonnegative products). Divide by l. Q submatrix walks bounded by original. Use (4). Hence W ratio <=2 p_C e^(mu|C|). Map S to S' injectively for fixed C, S' ranges over some disjoint even collections. Summing yields actual true probability

    Pr_q[C selected] <= 2 p_C e^(mu|C|).                        (7)

This is NOT a positive probability on the signed activity gas itself; derived from genuine positive policy cycle-set distribution. Applies also conditioned on any other cycles forbidden, though only unconditional used for truncation.

For long cycle cutoff B, union bound (7):

    Pr_q[any cycle length>B]
       <= 2 sum_(l>B) e^(mu l) sum_(C length l) p_C
       <= 2n sum_(l>B) e^(mu l) alpha^floor(l/2)/l.

Since mu<1/50, e^mu<=1/(1-mu)<=50/49=:eta_tail. Let u_tail=eta_tail²*(7/8)=17500/19208<1. Dropping 1/l and covering pairs even/odd,

    Pr_q[long cycle] <= 2n(1+eta_tail) u_tail^floor((B+1)/2)/(1-u_tail).

Choose B=O(log(n/delta)) by exact rational comparison making this <=delta/3 (cap B at n if larger, then no long simple cycle). Conditional law q_short allowing only EVEN cycles length<=B differs in TV from q by precisely discarded mass <=delta/3. It is still positive (acyclic policies). Its squared-cycle parity and options all actual IDs. Enumerate all actual directed simple labeled cycles of length<=B by bounded-outdegree walk enumeration, canonical rotation minimum actual vertex, dedup. At most n4^O(B) polynomial in n/delta. Keep those with actual even XOR. This is the initial allowed set A, every other cycle forbidden (incl all long and all odd). Their signed partition approximation uniform by §§2–3, even though there may be exponentially many forbidden cycles; coefficient enumeration needs only length<=L.

## 5. Sequential cycle conditioning, preserving uniform zero-free

We sample q_short positively, not attempt to sample from signed collections. Maintain remaining owner vertex set U and allowed short-even list A of cycles not previously forbidden or incompatible with already fixed included cycles. Previous included cycles' actual options fixed and their vertices removed. Under full true policy conditioning on inclusion/exclusion history, the remaining selected policy has exactly the tilted law Z(U,A): inclusion of a specific cycle fixes its actual options (phase tilt2), disjoint remainder baseline independent on other owners; excluded cycles simply forbidden. This is immediate from actual p factors and cycle sets; (6) also shows it.

Process each actual enumerated initially allowed cycle C in deterministic order. Skip if no longer contained U (intersects previously included, automatically absent). Otherwise C remains allowed until its decision. True conditional probability C present equals

    pi_C = 2 p_C * Z(U minus V(C), A restricted there) / Z(U,A).  (8)

Because fixing its actual selected options contributes baseline p_C and phase multiplier2, all other cycles in remaining vertices; any previously forbidden cycle intersecting C impossible automatically. Both partitions positive (acyclic event). If include C, record its actual selected options, remove its vertices from U, discard all intersecting cycles from allowed list. If exclude C, simply CHANGE its activity from +p_C to -p_C (forbid); no change to Q. Thus ALL partition values in (8) satisfy uniform zero-free proof with same constants, no arbitrary partially pinned owner-option rows. This is the key conditional sampling step that avoids the earlier potential failure of contraction after arbitrary selected-option prefix.

Approximate each log partition by §3 to absolute error gamma. Compute pi_approx =2p_C exp(approx log numerator minus approx log denominator) with rational sufficiently accurate exp relative error at most gamma, then clip to [0,1]. True pi_C<=1 and log-difference error<=2gamma; for gamma<=1/10 this changes Bernoulli probability additively <=5gamma (increase bound slightly e.g.6 gamma safe, by e^(2gamma)(1+gamma)-1<=5gamma for 0.1). Let H_c be number initial allowed cycles (polynomial). Choose gamma≤min(1/10, delta/(30 max(1,H_c))) and enough exact numeric accuracy to achieve above. Conditional on any matched prior history, ideal exact decision and approximate decision can be coupled with disagreement probability <=5gamma. Union over H_c steps gives ≤delta/6 (safe budget), even though branch histories adaptive; if no discrepancy, all selected cycles match. A rational Bernoulli probability sampled exactly with bounded random-bit rejection, allocate further total failure probability <=delta/6 across these H_c calls. Thus sample exact cycle-set distribution of q_short up to TV+failure <=delta/3 from sequential approximate decisions. If H_c=0 skip all cycle decisions. Complexity polynomial since each partition approximation polynomial in n and1/gamma, H_c polynomial in n/delta, and all signs membership explicit for any length<=L. No need exponential list of long forbidden cycles. All intermediate graph degrees/multiplicities bounded.

## 6. Exact acyclic remaining-policy sampling even for exponentially small p0

After all short allowed cycles decided, the remaining original owner set U has NO allowed cycles (all previously considered nonselected ones forbidden, all long/odd forbidden). The residue's conditional policy distribution is precisely its independent actual option choices conditioned on acyclic ordinary graph. We can sample that law exactly, WITHOUT rejection and WITHOUT uniform spectral contraction under fixed choices, because the ordinary acyclic determinant identity is exact for every substochastic conditional matrix.

At a prefix of fixed actual options of some owners in U, let Q_prefix be internal ordinary transition matrix reflecting those choices as probability1 at their selected ordinary endpoint if inside U, or zero row if their chosen option exits U/terminal. Unfixed owners keep original option probabilities, including exits. This is actual independent law conditioned only on specified option IDs, with deterministic rows where fixed. Its acyclic probability is det(I-Q_prefix), exact by same finite cycle inclusion-exclusion from prior theorem, even if spectral radius1 (then zero). For current positive conditional prefix, next actual allowed option o has probability under ACYCLIC-conditioned independent law

    p_i(o) * det(I-Q_(prefix+o)) / det(I-Q_prefix).

This is Bayes; their sum1 by partitioning independent choices. Skip zero candidates. Select using exact rational sampling and repeat. This is polynomial many actual determinant evaluations, each rational exact polynomial bit size (here entries integer/quarters and deterministic rows, denominator divides4^n, determinant acyclic prob in [0,1] bit O(n)). No p0 inverse-poly assumption; exponentially small but exact rational probabilities handled. This is NOT evaluating the full signed true partition under these option fixes; only already acyclic-conditioned residual law, ordinary determinant always valid. Initial residual p0(U)>0 by universal contraction/submatrix. Parent positive-mass maintains.

Budget remaining exact rational random sampling cap failures total <=delta/3 (each rational range rejection succeeds>=1/2; cap log(number calls/delta) enough). Thus completed full policy output within total TV+failure delta of original q: long-cycle truncation <=delta/3, approximate sequential cycle choices <=delta/3, final exact acyclic draws (cap failure) <=delta/3. Combine by coupling/data processing. Add actual uniformly chosen even-cycle reference phases, honor real fixed terminal bits, reconstruct full owner word exactly. No arbitrary auxiliary assignments or fake truth. All source physical OR rows can be evaluated directly; no assumption all true because source phase labels relaxed.

Hence for every proper balanced exact-five SOURCE with Berge girth>=300, universal validated chart and fixed weights, TRUE relaxed joint truth/witness law has deterministic partition FPTAS and a randomized polynomial-time sampler with any specified inverse-polynomial TV error, even if p0 exponential, graph non-Pólya, SCC/hierarchy huge. In fact polynomial in n and1/delta with fixed structural constants, albeit conservative large exponents. No true useful tail guarantee. If actual q assigns inverse-polynomial probability to desired physical near/zero defect event, repeated samples plus direct verification give RP-type acquisition under that true tail. Source satisfiability itself does not imply this mass; fixed lowgirth counterfamily earlier does not settle high-girth tail either. Need new rigorous YES-image probability acquisition to derive NP⊆BPP. Main native highgirth reduction not automatically high SOURCE girth. No generic inclusion.

## 7. Fixed actual algebraic conditioning control and constants

Reuse earlier exact non-Pólya subdivided bidirected triangle L=3 zero-paid control (source NAE gadget lowgirth; directed girth6, not advertised as generic constant-girth guarantee). Base3 owners, six arcs each subdiv length3, fifteen actual owners and twelve free terminal roots. Baseline all actual options equiprobable1/2; every length2 base cycle length6 even, every length3 base cycle length9 odd; all cycles share a base vertex so disjoint cycle set at most one. Exact signed polynomial of original compatible law normalization

    Xi(z) = 1 + 3*2^-6 z^6 - 2*2^-9 z^9.

At z1 exactly 267/256, matching prior full 32768 actual policy enumeration, true tilt numerator34176. Forbid any one of three actual even cycles: its activity flips +1/64 to -1/64, giving Xi_abs(1)=259/256. Include it instead: all other cycles intersect removed vertices, residue partition1, its actual event factor2/64. Formula (8) yields probability (2/64)/(267/256)=8/267; complement259/267, exact. In prior enumeration actual even policies1536 evenly split among three possible base 2cycles, each512 selected policies times phase2, tilted mass1024 per cycle /34176=8/267. Thus cycle conditioning sign/vertex formula agrees on fixed actual strict non-Pólya control. This is a small algebraic replay, not validation of the large-girth FPTAS runtime constants by experiment.

Exact integer comparisons for (3),(4) independently checkable, no floating certification needed:

    100 * 18207^150 < 1001 * 19208^149,
    800 * 7^150 < 8^150,
    17500 < 19208.

The first gives (2u^{150}/(1-u)<1/50); the second (16(7/8)^{150}<1/50); third long-cycle geometric ratio <1. All deterministic rational cutoff/error choices in proof use comparisons not rounded numerical logs. Conservative constants deliberately sufficient, not optimized.

## 8. Scope

This is a true signed polymer zero-free and cycle-conditioned positive sampling theorem for the universal phase-relaxed balanced exact-five OWNER law on sufficiently large actual SOURCE girth. Uniform sign/vertex restrictions avoid the earlier option-prefix instability; residual acyclic determinant self-reduction needs no acyclic probability lower bound. Exact source defect still evaluated, source satisfying pin-law may have very rare true relaxed support. Chart theorem and sampling do not establish universal useful tail, native/source gap bridge or any NP inclusion. Independent audit requested.
