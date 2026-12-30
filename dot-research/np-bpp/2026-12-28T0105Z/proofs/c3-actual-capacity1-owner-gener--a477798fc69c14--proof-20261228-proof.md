# General true capacity1 chart descent: partial-token coverage, affine witness and reference-tight valued tree intersection

2026-12-28. Universal reference-tight *surrogate step* for actual capacity1 owner matching banks, removing earlier exact whole-token class and reward valuation assumptions. For each actual capped loss reward label, any SINGLE-token-contained class (even proper partial incidence) is certainly missing whenever that token unused. Token-union coverage is lower; keep it when exact at original reference. If a reference-earned reward has no unused such token, choose any actual missing class and lower by affine 1−number selected class edges (possibly negative, reference tight). Absorb these affine corrections into original EDGE costs and constants. The resulting unused-token coverage lower can be arbitrary nonlaminar; previous quadratic count + subdominant tree + affine restoration gives a uniform-basis valuation lower tight at reference unused basis. Combine with actual nonmodular weighted assignment valuation on dual transversal bases (mandatory tokens contraction) via exact valued matroid intersection. This optimizes reference-tight upper surrogates, not necessarily global capped H or physical objective, and guarantees physical nonincrease for one step from true-tight cap reference. Strict actual balanced N144/M240 partial-token carrier, full cap1 every pad/filler and core owner, 10 of18 feasible charts/2400 row truth, ref D=H=surrogate3→chosen true D1, explicit H vs surrogate strict overcharges (G can use q token without triggering q literal). No arbitrary capacity2/3 or generic strict progress/NP inclusion.

Credit: prior C3 actual two-sided reference capped loss, general-width quadratic/tree/affine reference-tight reward lower on uniform bases, actual capacity1 whole-token dual transversal valuation. New arbitrary partial/multi-token class localization with affine fallback exact at reference, yielding polynomial matching-valuation MM step on real coupled bank. Standard valued matroid intersection.

## 1. Actual fixed cap owner matching and reward identity

Fix actual proper source, incumbent, selected initially bad row labels X, actual reference chart M0. Actual row owner matching has capacity1 on each varying sign token (signed literal identity; opposite signs distinct), each actual free row exactly one allowed owner edge. Fixed choices remove occupied tokens/rows, forbidden tokens remove, mandatory-used tokens D lower1 retained (original reference feasible with those quotas for true-tight descent). Arbitrary actual capacity1 bipartite row-token incidence, not independent per row. No capacity>1 generalization. Actual cap upper H(M)>=true weighted physical defect D(M), H(M0)=D(M0) from prior two-sided literal disappearance/ownertrue threat intersection. Express
    H(M)=K+sum_{actual varying selected e} c_e−R(J(M)),
    R(J)=sum_j w_j 1[J∩L_j≠∅],
where J(M) full missing flags (class E_f unhit iff no selected actual owner edge from its explicit set), L_j physical cap reward supports, weights nonnegative, K fixed ref-false linear/constant+cap penalty weights as prior. No cost threshold flags needed here because c_e actual linear kept in matching. If supplied threshold reward representation could also use, but simpler existing H. 
Each actual class E_f arbitrary set of allowed owner edges, may span multiple sign tokens, partial incidence, own-row ownerTRUE class etc. Preprocess fixed selected edge hit removes always-hit class from penalty/reward support (such flag never missing); intersect each class with actual remaining allowed edge bank; if class empty, always missing, corresponding reward label earned constant once; empty reward support never earns, retain original K once. Physical rows unchanged. Remaining class sets nonempty, no fixed selected edges. Reduce actual free token ground accordingly. If reference excluded by future quotas, cannot claim reference-tight descent; can choose any feasible reference of current capped objective instead (D/H equality may then fail). 

Prior exact whole-token backend demanded each class ENTIRE token incidence and reward valuation; not needed for following lower surrogate.

## 2. Reference-tight arbitrary class OR reward lower: token coverage or affine matching witness

For each surviving reward label j, weight w_j>=0 and flag support L_j, define actual token subset
    T_j = { free token t : some f∈L_j has nonempty E_f wholly contained in allowed edges incident to t }.
This means all edges of that ONE class touch SAME token, not necessarily class equals entire token incidence. If class spans >1 token it contributes no token proxy. For token t unused in owner matching, every edge incident to t unselected, so such class certainly unhit. Thus for every matching, with unused token set Y,
    1[Y∩T_j ≠∅] <= 1[J(M)∩L_j ≠∅].
If t used outside class, class may remain missing, proxy only sufficient, not equivalence. Remove mandatory-used tokens from T_j (never unused), tokens fixed unavailable may be treated always unused only if genuinely not chosen, already constant classes handled; don't falsely call fixed-used token unused. Token set explicit polynomial. 

Let J0=J(M0), Y0 unused optional tokens of actual reference. Choose deterministic per-label rule:
A. If original reward label UNearned at reference J0∩L_j=∅, use token-coverage proxy (including empty T_j giving constant0). It MUST be zero at reference because if some T_j unused, its associated class would be missing, contradict unearned. Hence exact at M0.
B. If original reward earned AND T_j∩Y0≠∅, use same proxy, value1 exact reference.
C. If original reward earned but T_j∩Y0=∅ (including T_j empty), choose any actual f∈J0∩L_j (exists; deterministic first ID or fewest candidate edges) and use AFFINE lower
    1−sum_{e∈E_f} x_e.
If class unhit, sum0, value1, reward label earned because f missing. If class hit, sum integer>=1, affine value<=0<=actual nonnegative binary reward. Hence valid lower for EVERY matching, exact at reference (chosen f unhit). Negative values when multiple selected class edges legal, no clipping assumed, lower still safe. This is crucial when class spans multiple tokens or a partial class is missing despite its token used via other row. No need all classes have single token support or any unused witness. 
Any constant earned labels already counted appropriately. If reference reward earned with available unused token may alternatively choose affine witness; default preserves nonlinear coverage. Never choose affine witness for UNearned reference unless verified exactly0 (otherwise could lose equality), default caseA safe.

Sum chosen weighted lowers:
    R_low(M)= sum_{j token rule A/B} w_j 1[Y∩T_j≠∅]
              +sum_{j affine rule C} w_j(1−sum_{e∈E_f(j)} x_e)
              +constant,
so R_low<=R(J(M)) pointwise, equality at M0. Absorb affine constants/linear into edge cost:
    H(M)<=U(M)=K' +sum_e c'_e x_e−R_tok(Y),
    U(M0)=H(M0).
Here K' original K minus weights of affine/free constant rewards, c'_e=c_e+sum affine j with e∈E_f(j) w_j, and R_tok arbitrary weighted coverage of actual optional-unused token set by actual T_j (including original singleton thresholds if used). Every original reward label charged once lower, not double earned both via token and affine. Additional costs polynomial rational. 
This is true-reference-tight on ORIGINAL actual matching, regardless partial incidence and complex multi-class supports. It is NOT exact global H except specific controls/verified whole-token subcase. 

## 3. Actual unused-token valued assignment, mandatory contraction

Let U actual available free sign tokens, R physical free rows, m=|R|. Primal transversal matroid M on tokens: matchable into distinct rows. Actual feasible row-saturating matching exists iff rank m; true reference ensures. Mandatory-used D⊆U independent if feasible; restrict used bases to contain D; contraction M/D bases optional used sets. With optional ground U'=U\D, actual unused Y=U\B (D cannot be unused) runs over bases of dual N=(M/D)^*, rank r=|U|−m. Fixed owners already removed this actual bank, tokens used by fixed unavailable, no coupled capacity2/3. Unused zero-incidence loop tokens dual coloops may be retained or simplify constants.

For chosen unused basis Y, mincost actual assignment using all tokens U\Y exactly (m tokens rows m) minimizes new linear c'_e. Define h(Y)=max negative cost = −min_{matching used U\Y} sum c'_e. Polynomial oracle actual mincost. This is a max-VALUATED matroid on N bases: primal used-basis max assignment valuation exchange via alternating path in union of two optimal actual row-saturating matchings, start token of symdiff and end opposite side token, swap colored edges, combined actual weight unchanged, optimality inequality for swapped bases. Restrict both bases containing D (exchange outside D) gives valuation on contraction; take complements gives dual h exchange. Detailed prior proof, independent of linear EDGE costs c'_e (can include negative constants elsewhere, exact signed weights allowed). Nonmodular h generally. 
Thus min U = K'−max_{Y basis N}(h(Y)+R_tok(Y)). R_tok may fail generic valuation; next construct tight LOWER valuation to optimize instead, no approximation requirement on distortion.

## 4. Reference-tight uniform-basis valuation lower to arbitrary token coverage

Reference Y0 actual unused basis of N, fixed r. Prior general-width reward lower applied to R_tok on ALL r-subsets of U' (not only N bases):
 For each support T_j, t=|Y∩T_j|, s=|Y0∩T_j|. If support width<=2 or s=0, use q=t−binom(t,2); if width>2 and s>0 use q=1−(t−s)^2/s². For all integer t≥0 q<=1[t>0], equality at reference s. Can be negative; nonnegative weights, lower valid. Aggregate Q(Y)=sum_i alpha_i y_i−sum_{i<j} c_ij y_i y_j with c_ij>=0, Q<=R_tok, exact at Y0.

On fixed rank r, choose C>=max(1,2max c_ij), metric d_ij=C−c_ij (distinct), d_ii=0. Use prior deterministic anchor Gromov max-min closure (arbitrary actual token anchor, no four-point assumption) to obtain actual weighted tree pseudometric d^o<=d. Pair error δ_ij=d−d^o>=0. By sum pair distances identity, tree surrogate Q_o<=Q, gap sum δ y_i y_j. Restore reference via affine correction
    sum_{i<j, i,j∈Y0} δ_ij (y_i+y_j−1)
(valid lower product, equality at reference; others0). Then
    V_o(Y) <= Q(Y) <= R_tok(Y) on ALL size-r subsets,
    V_o(Y0)=R_tok(Y0) EXACT.
No small δ needed. V_o expressed affine (including constant−C binom r2 and correction) + Σ_actual tree cuts ell_e k_e(r−k_e) with laminar descendant flag sets, nonnegative edge lengths. These are concave count functions on laminar label sets. PRIOR laminar exchange proof applies to ANY pair of equal-rank subsets: for selected i∈A\B, choose smallest common ancestor tree set with count A<=B, find other child with B>A, descend to j∈B\A; exchanges transfer units from larger to smaller count for every affected laminar set, each concave term pair sum nondecreases, unaffected sets constant. Affine terms cancel pair total. Hence V_o a MAX-VALUATED UNIFORM matroid on rank-r sets, even if values negative or nonmonotone. No need original R_tok pass tropical or laminar. Rank0/rank full unique set direct. Empty/no pair rewards metric constant and still valid or use affine exact. 

Now optimize
    max_{Y basis N} [h(Y)+V_o(Y)]
by exact VALUATED MATROID INTERSECTION (identity matching of two copies of optional token ground, one h on dual transversal bases, other V_o on all uniform-rank bases). Primary Murota valued intersection I,II Math SIAM references https://doi.org/10.1137/S0895480195279994 and https://doi.org/10.1137/S0895480195280009 (polynomial oracle primal-dual augmenting, same as earlier). h evaluation actual mincost, V_o explicit tree counts + affine, polynomial GF2 not needed, arbitrary rational weights scaled exact bit size. This is NOT plain weighted MI over tree cells unless h modular; crucial nonmodular assignment valuation requires valued intersection. No need small rank/list or structural optimum. 
For resulting actual matching M_o with unused Y_o and linear cost minimized, define final exact optimized surrogate
    U_o(M)=K'+sum c'_e−V_o(Y).
For every actual matching H(M)<=U(M)<=U_o(M); equality at M0 of BOTH upper steps, so U_o(M0)=H(M0). Even if M0 not mincost for same Y0, optimizer can choose better, not break equality at actual original chart. Thus
    D(M_o) <= H(M_o) <= U_o(M_o) <= U_o(M0)=H(M0)=D(M0).
STRICT surrogate lower cost decrease gives strict H and true D from actual true-tight M0. If tie, actual cap/physical may better, measure; no guaranteed strict. Scan all actual anchors polynomial, each optimal surrogate reference-safe, choose best verified actual chart or original. Optional sharper exact pair error affine on feasible patterns of N previous proof valid but would need keep V uniform valuation proof; arbitrary affine still cancels pair sums even if chosen only valid on N, just ensure lower on actual feasible bases, exchange of V uniform still unaffected. Not needed here. 

For repeated optimization in FIXED H, reselect witness policy A/B/C and Y0 from current actual matching (H fixed), get H nonincrease; actual D only upper initial true reference, may not monotone later because H conservative. Keep best actual D, or accept true strict physical gains and rebuild H with new actual reference; remains capacity1 but actual rules/bank may change, new surrogate always constructible for valid chart, strict not guaranteed. Unit physical weights cap H integer bounded by polynomial in rows/edge charge; accepting only strict decreases fixed cap has polynomial count (actual cap fixed costs ≤mW+W). Arbitrary rational weights no bit-poly strict iterations claim. This is a target-free universal polynomial **one reference-tight step conditional only on actual feasible capacity1 owner bank**, NOT exact global capped optimizer or general source solver. Comparators may need wrong-sign choices beyond capacity1 etc, no guarantee near.

## 5. Fixed ACTUAL partial-token carrier, genuine conservative upper

Extend previous full-cap1 N117 core by one actual good row
    G=(¬h,q,ell),
allowed owner −h (reference) or +q, third physical literal ell not allowed owner. No seed/rule head for +h; if G chooses q, its actual good ownerfalse rule h→q never fires (h unflipped always). Thus +q token may be USED by G without q root flipping. All other core as previous:
 A=(a,p,q), B=(b,p,q) selected bad X={A,B}, all3 allowed, reference a,b.
 copy (¬p,v,f1) fixed +v, (¬q,w,f2) fixed +w.
 pair loss (¬v,¬w,u) fixed −v.
 critical (¬a,r,s), (¬b,t,z) fixed negative owner.
 C=(p,c,d) bad UNSELECTED, fixed +c; conservative reffalse charge1−x_Ap guarantees C true if A owner p, even if Bp also repairs physically.
All distinct private labels except intended sharing. Core17 variables9 rows, add1 dummy to n0=18. p and q each3 positive core occurrence (one negative copy), target3+/2−; every other old/dummy 2+/3−. Pad missing signed occurrences ell with actual fresh pairs (ell,¬F,¬G), qpad=90−27=63;126 fresh roots into42 triples. Same explicit full cap1 pad/filler ownership as previous:
 even fresh triple owners +v',−u',+u',+w' on filler positives UV,VW,U,W; odd −w',+v',+u',+w'. Every positive fresh token once, consumed negative u' even/w' odd whose actual pad mate remains available. Each pad choose first allowed fresh neg not occupied. All owner tokens cap1 globally; no old fixed token conflicts with free +a,+b,+p,+q,−h. Fresh only bodies of fresh rule, no fresh seed, pad ownertrue, so never activates. All pad/filler true; sign counts exact. N144,M=9+63+168=240. 

Reference closure {a,b}, G uses −h true, H/D3 from two critical and C. Actual pair penalty flags E_v={A_p,B_p} (whole +p VARYING incidence), E_w={A_q,B_q} (PARTIAL actual +q incidence: G_q allowed but NOT possible escape because G incumbent-true body h outside ref R, and no h reachable). G reftrue −h literal cannot disappear, its own cap0. Fresh literal empty threats, fixed copy ownerfalse zero, selected bad zero. Ref-false charges linear
    linear=x_Aa+x_Bb+(1−x_Ap)=2x_Aa+x_Aq+x_Bb.
True capped H=linear+1[p AND q FLIPPED], original K1, pair missing reward E_v or E_w. This pair label has single-token proxy support {+p,+q}; both unused at ref ⇒ exact reward there. Proxy upper U=linear+1[p and q USED], may conservative when G consumes +q unused literal. Token coverage R_tok is pair unit (already uniform valuation, quadratic/tree lower exact because only one nonzero pair weight has additive metric / laminar support; can directly recognize laminar rather than surrogate, no general approximation needed here). Actual available free tokens {a,b,p,q,−h}, three varying rows A,B,G rank3, nine of ten distinct 3-token bases reachable, exact valued assignment oracle. Linear edge costs nonmodular (restriction keeping −h used recovers earlier U2,4 valued quartet). 

Independent finite full physical replay one fixed recipe: all144 roots exact balanced signs (p,q3+/2−, others2+/3−), all240 rows proper DISTINCT; all18 owner-choice triples (3×3×2), exact full cap1 admits10, rejects8 collisions; every legal choice tested exact least closure, no fresh activation, all240 original physical rows (2400 total), H>=D and U>=H. Exact table (A/B/G owner choices):
 a,b,−h D3,H3,U3 (ref);
 a,b,q D3,H3,U3;
 a,p,−h D1,H2,U2;
 a,p,q D1,H2,U3 (strict partial proxy overcharge; +q used by G, q not flipped);
 a,q,−h D2,H2,U2;
 p,b,−h D1,H1,U1;
 p,b,q D1,H1,U2 (strict partial proxy overcharge);
 p,q,−h D1,H1,U1;
 q,b,−h D2,H2,U2;
 q,p,−h D1,H2,U2.
True proxy minimum1 attained p,b,−h (and p,q,−h), actual full D1 strict from3. Verified all9 actual used token basis minimum linear edge costs in companion JSON, not average token weights. K1−valued objective optimum exactly1, actual H min happens1 also on this fixture, but theorem only reference-tight upper, no general exact H claim. Important no zero-cost SAT result. 

This strict control uses partial class case B, retained unused-token pair reward; affine fallback caseC proved universally and not falsely claimed empirically used in this control. Previous true-reference linear guarantee on C demonstrates existing affine charges but not new fallback label. No new tuning or discarded fixture.

## 6. Scope

General arbitrary literal/ownertrue class sets handled by token coverage lower or affine witness reference-tight. Actual feasible CAPACITY1 owner assignment, mandatory contraction, genuine weighted dual transversal valuation essential. Exact optimized surrogate, physical D nonincrease only from true-tight reference (and strict if surrogate improves), not universal max cap reward/global exact source assignment. No arbitrary cap2/3 coupling, no general low rank or favorably small error. No NP⊆BPTIME(n^{O(log n)}) / NP⊆BPP proof.
