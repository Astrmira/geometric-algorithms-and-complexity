# Scoped recursive paid nonlinear transfer: nonnegative surplus costs, original owner-support DAG and default backfill

NAV, 2026-12-28. This addresses the explicit remaining payment caveat of the previous small-neighborhood/interface transfer theorem. A single regional transfer can be constructed exactly without global pin-phase branching; its original physical owner rows may be shared with other transfer factors and therefore cannot be independently re-paid by pretending their physical ownership splits. Here we give a conservative exact backfill/accounting scheme for repeated PAID reductions, for a stipulated literal original material-bit chart and ONE legal resource (selected material weight). Nonnegative cost pieces and original-row support unions are essential. The measured structural rank shrink and total paid support remain genuine assumptions; no generic recursion complexity or NP inclusion.

## 1. Base physical model and nonnegative material surplus

Start with a verified target-covering actual binary-label representation of the original proper square cubic physical inventory. Each actual original material bit is either a fixed constant or an actual selected label's binary bit with a verified offset (possibly many actual material IDs have the same label). The exact hard factor tables enforce their disjoint groups of original physical rows' count-one conditions, with actual full scopes and offsets. All original hard rows accounted for (omit only rows verified count one for EVERY literal assignment to their represented label bits and fixed offsets; a row automatic merely on a globally coherent affine phase must still be modeled if arbitrary defaults/relaxed bits can violate it); no private eliminated material variables not covered by this label map are assumed in this base theorem. It extends only if a separate initial macro proof already supplies defaultable disjoint actual material resources and correct original owner/witness semantics; that is not needed here.

True total physical selected weight is a constant for fixed material values plus unary nonnegative integer contributions w_v(b) of each actual label bit b, counting every original physical material ID exactly once. Define

W_0 = fixed selected material count + Σ_v min(w_v(0),w_v(1)),
a_v(b)=w_v(b)−min(w_v(0),w_v(1))≥0.

Thus EVERY actual Boolean label assignment, regardless of global oddness or hard-table feasibility, has exact physical weight

W=W_0+Σ_v a_v(b_v).

For each original label choose one deterministic DEFAULT value achieving a_v=0. Such defaults need not satisfy any hard constraints; their role is in paid submodels. This baseline is independent of the eventual phase or chosen factor witnesses, and is counted only once for the entire physical inventory. If W_0>N/3, no exact physical target exists in this target-covering chart, since every true exact target has W=N/3. Otherwise the physical legal surplus threshold is B_legal=floor(N/3)−W_0≥0.

The base factor model M_0 has these labelID variables and unary surplus costs a_v, and its original hard factor relations of cost ZERO on every permitted tuple. Each original factor f has its known actual row owner support O_f (subset of original physical row IDs), with these supports disjoint at the base. Original factor active means its actual rows enforced. If inactive/paid, those original rows will be eligible to be defective; no cost or global parity extension inferred from ignoring them.

We maintain explicit finite models M_t of binary variables, actual normal dictionaries for target phase coverage, unary nonnegative integer costs with minimum zero, and nonempty hard factor tables carrying one nonnegative integer scalar surplus contribution c_f(x) for each permitted tuple. Some candidate scopes may be empty relations after restriction; they must be rejected if retained or explicitly paid within the stated relaxed model, not silently factored. New virtual phase directions have unary cost identically zero. Original label variables that remain through levels keep their exact original unary costs (no duplicate counting). A factor may have many ORIGINAL physical row owners through a derived support set O_f; different such derived sets can overlap. This is NOT a disjoint owner partition at later levels. We will pay their actual union conservatively and never claim that the atomic table pieces inherit independent origin ownership.

At any model level, for an assignment x and a designated active factor subset A, require that every f∈A has its tuple in the explicit table. Define its active-model surplus

C_t(x,A)=Σ_{v∈V_t} a_v(x_v)+Σ_{f∈A} c_f(x_scope(f)).

Inactive factor terms are omitted; all active costs are nonnegative. At level zero C_0 is exactly original physical surplus for the reconstructed literal label assignment, irrespective of which original hard factors were paid.

## 2. One measured interface reduction with nonnegative conditional cost pieces

Consider a current explicit model M_t. Invoke a verified structural acquisition such as the previous joint neighborhood rank-spreading LP, on its actual conditional interaction witness bank, to select a pin span H⊂current normal ambient space and a set D_t of current factor IDs to pay before reduction. These are current derived factor IDs, not necessarily disjoint original row sets. The required structural certificate is as in the previous interface theorem: after conditioning all actual readout IDs whose normals lie in H, every retained factor f outside D_t has exact product fibers across an acquired partition of the unpinned variables into regions R, with an additive decomposition of its recorded scalar cost on each such fiber. The weighted positive polynomial or exact rectangle criterion verifies this decomposition; mere hard support factorization is insufficient to assume arbitrary costs split. Moreover each region's actual interface plus local mode rank is independently bounded/measured (e.g. original neighborhood rank ≤4b via the previous occurrence-spreading proof). No global phase enumeration needed to build tables.

We first make every additive cost split nonnegative. For one retained factor f and one of its observed pinned profiles p, its permitted remaining tuples are a Cartesian product of region-piece projections. Its known nonnegative scalar cost has exact conditional decomposition

c_f(p,x)=c_0(p)+Σ_{regions R touching f} g_R(p,x_R).

The reference-derived g_R may be signed; do not use them directly for recursive paid accounting. Each projection domain is finite nonempty in this observed fiber. Put m_R(p)=min_{v in that projection} g_R(p,v), and define

γ_R(p,v)=g_R(p,v)−m_R(p)≥0,
γ_0(p)=c_0(p)+Σ_R m_R(p)≥0.

The last inequality is exact because the fiber is a product: simultaneously choosing one minimizer of every piece is an actual allowed full tuple, so γ_0 equals the minimum value of the ORIGINAL nonnegative c_f over that fiber. Then

** c_f(p,x)=γ_0(p)+Σ_R γ_R(p,x_R) **

with every term nonnegative and all hard projection supports unchanged. These are finite exact computations on the stored table/fiber. If f has no unpinned coordinates its cost is simply its nonnegative γ_0 and hard table on pinned variables. If a piece is trivial, zero-cost or carries a constant, the same accounting holds. A useful caution: even a nonnegative additive cost such as 1+x−y on a product of two bits may have a negative reference term −y. If a related table is later paid and defaulted, leaving a negative piece can underestimate physical weight. The minima shift (costs x,1−y and constant zero) prevents that failure.

### Explicit derived factor model M_{t+1}

Keep ALL actual pinned variable IDs, with their same original current unary costs (if they were virtual, zero), and add the virtual interface normal directions needed by each region, min-zero unary cost on new virtual IDs. Use exact original actual pinned readout IDs in the interface keys, not independent bases whose overlapping readouts might disagree. This is the earlier interface theorem: for a region R let U_R be the span of its actual variable normals, add a basis of U_R∩H as needed for local affine extension, and include every actual pinned label in every retained factor scope touching R. Let I_R⊂H be the span of this interface. A measured bound on U_R+I_R enables explicit enumeration of local functional restrictions on that span without branching all of H. It lists each full interface tuple and its feasible local regional assignments, preserving every true target phase restriction. Shared actual pinned IDs are repeated in the regional table readout keys, but are ONE variable in the reduced model.

For each R create a transfer factor T_R on its full interface variable-ID tuple. Enumerate its allowed interface profiles and regional assignments as in the previous theorem. For each retained f touching R require the exact regional projection of the conditioned f fiber at its full actual pinned profile. The local cost of an allowed candidate is the sum of unary a_v of variables v∈R plus all its allocated γ_R pieces from retained factors touching R. Store a minimum cost for each permitted full interface profile and one actual regional label backpointer attaining it. Thus c_{T_R}≥0. This cost is exact for the regional finite search used. Every target-induced region profile remains represented with cost no greater than that target-compatible regional contribution. For a region with no touching retained factors do its true local unary assignment optimization in the same manner; its original owner support may be empty.

For each retained f make one separator-only factor Q_f on ALL its actual pinned coordinate IDs, with domain its observed pinned profiles and nonnegative cost γ_0 of that profile. This explicitly preserves the pinned-fiber-validity test and its constant cost ONCE (whether or not it is zero). If no pinned coords this is a constant factor with one empty profile and a nonnegative cost. If f has no unpinned coordinates Q_f is simply its exact original table and cost. Such a constant/pinned-only piece may sometimes be folded into a designated transfer with identical semantics, but we keep it explicit here to make all payment dependencies unambiguous.

For each predecessor factor f not paid in D_t, record its REPRESENTING factor-ID set at the next level:

Rep(f) = {Q_f} union {T_R : R intersects f's unpinned scope}.

Every regional projection and its γ_R cost is contained in the respective T_R. The γ_0 cost/pinned domain condition is in Q_f. Even if a projection is trivial, including its region transfer in Rep(f) is conservative and means defaults later cannot create an unaccounted original factor violation. These are finite declared dependency IDs, not an implicit reconstruction.

Assign original-row support sets to the derived factors:

O_{Q_f}=O_f,
O_{T_R}=union {O_f : f retained and touching R}.

If no retained factors touch R this is empty. Overlap between different derived supports is deliberately preserved; counts are not falsely independent. The variable and factor normal dictionary of the reduced explicit model lies wholly in H (actual pinned normal readouts plus virtual interface normals within H). Work over an explicit basis of this actual H to express its next-level ambient GF(2) coordinates/offsets. The reduction can be constructed locally without enumerating all global H phase restrictions.

## 3. Exact cap preserving true targets and finite integer costs

Original a_v are counted nonnegative integer material surplus costs. The γ splitting above uses only exact minima of nonnegative integer table costs and additions/differences preserving integer values. The new transfer costs and Q_f constants are also integers. Sums could grow if unconstrained cost tables from several previous levels overlap in their maximum values across different profiles, so do NOT silently assume every arbitrary table entry stays bounded by the original N just because its semantics come from physical weights.

Instead after every transfer enumeration, discard any new allowed tuple whose RECORDED nonnegative cost exceeds N (or the smaller known legal surplus bound B_legal if one wishes). This is a target-safe truncation for the requested legal near/exact construction; recompute the new table's interaction graph on the actual retained support. Empty table after truncation is a contradiction for that retained factor, or it may be explicitly paid by the stated model. It is not reconstructed by guessing a witness. All later table costs thus remain bounded actual integers with O(log(N+2)) bits, and weighted polynomial prime-power coefficients for their additive factorization have polynomial bit size in physical N. During the transfer construction the candidate local sums before comparison have ordinary exact integer size bounded by the number of terms times prior cap, so computation remains polynomial per enumerated assignment.

Why this cap cannot discard a needed true target: the forward coverage argument in Section 5 shows the true target's represented active-model total surplus is nonincreasing through each reduction, and initially ≤B_legal≤N. All cost terms in each model are nonnegative. Each individual target-compatible new table cost is therefore ≤that total≤N. Hence that interface tuple is never removed. We do not claim the cap preserves every infeasible/overweight tuple, nor every higher-energy candidate; only true target and desired legal resource coverage.

## 4. Rigorous one-level arbitrary active-model backfill and cost inequality

This is the recursive paid-accounting core. Suppose at level t+1 we have ANY assignment x' to ALL its explicit variables and an active factor subset A' such that each active derived table is satisfied. It need not be a single global affine phase on H. Inactive factors may have no admitted tuple at x'; their active costs are simply omitted. (A solver can explicitly decide to pay such factors under the stated support budget.)

Reconstruct an assignment x to every current level-t variable:
* inherited actual pinned IDs have their literal values from x' (shared consistently across all regional interface keys);
* if a transfer T_R is ACTIVE in A', its interface tuple is in its table, so retrieve the stored regional assignment on all variables in R;
* if T_R is INACTIVE, assign each variable of R its default minimizing its current unary cost, giving zero total unary surplus for that region. Such defaults need not satisfy hard factors or original affine phase; that is why related owners will be paid;
* newly introduced virtual interface IDs with no original level-t variable are not counted as physical variables at this backfill.

Define the predecessor active factor set

A = { f at level t : f not in D_t AND Rep(f) subset A' }.

Thus ANY missing representing piece (an inactive regional transfer touching it or its inactive pinned-only Q_f) marks the whole predecessor factor inactive. This is intentional conservative propagation, not an assertion that a physical owner has been split independently. All other previously paid factors in D_t remain inactive.

For f∈A, its Q_f is active, so the assembled actual shared pinned profile is observed. Every region touching its remaining scope has active T_R and its stored witness satisfies the corresponding exact projection of this same f fiber. All those projections combine to an original allowed tuple of f by the verified conditional Cartesian support theorem. Hence x satisfies EVERY f∈A. Explicit actual shared pinned IDs in all interface keys guarantee the common values; using local independent bases alone without this common key would not justify the assembly.

Now compare costs. Pinned variables' unary sums are identical across the two levels; new virtual variables have unary zero. Each active T_R's recorded cost equals exactly the stored witness's regional unary costs plus the sum of its associated γ_R pieces. Each inactive T_R's default unary contribution is zero. For any predecessor ACTIVE f∈A, ALL of its representing pieces are active and the assembled original c_f value equals the sum of their recorded γ_R and its γ_0, by exact additive decomposition. Every piece from a predecessor INACTIVE factor that happens to still occur in some active representing transfer or constant table is NONNEGATIVE; dropping such terms when evaluating the predecessor active-model objective cannot increase it. Therefore

** C_t(x,A) ≤ C_{t+1}(x',A'). **

This inequality is the exact reason for the nonnegative cost baseline and γ shift. We need only an upper bound on actual final reconstructed physical weight, not exact equality of all reduced costs when some shared predecessor factor was partially discarded. If every factor remained active, equality along the stored optimal backpointers holds (subject to the stipulated exact local witness costs). We never count an unrepresented private material as weight zero merely because its relation dropped; the original literal label defaults have zero SURPLUS above the already counted physical baseline W_0.

### Original owner support propagation

For any level-t INACTIVE factor f, either it belonged to D_t (explicitly paid at this reduction) or at least one representing factor g∈Rep(f) is inactive at level t+1. By construction O_f⊂O_g in the latter case, whether g is Q_f or a regional T_R's union support. Therefore

union_{f inactive at t} O_f
 ⊂ (union_{f∈D_t} O_f) union (union_{g inactive at t+1} O_g).

This is a literal original-row set inclusion, not a count of overlapping pieces. Thus backfilling recursively to level zero, the union of INACTIVE original factor owners is contained in the union of original support sets of all explicitly paid derived factors at all reductions and any final inactive factors at the top. All active original factors' actual rows are satisfied. An original owner may appear in many derived factors, but final physical paid union counts its actual row ID at most once. Marking a predecessor inactive may pay rows that happen to remain satisfied, safe as a conservative defect bound. Surviving pieces of an inactive predecessor may still impose useful restrictions; those restrictions do not invalidate target coverage because every true original target satisfies them.

At every backfill step actual variable values are assigned once per original ID of that level, and same IDs shared across factor scopes use that one value. Original eliminated material bit labels are eventually reconstructed via their stored witness or default when their region was inactive. Thus no conflict of private witness choices after pay propagation. Any original rows touched by a default region whose conditions may no longer hold are among the inactive predecessor factors and ultimately charged to the recorded original support union.

## 5. Many-level target coverage, legal upper and true-row acceptance

Iterate the verified reductions as in Section 2 while tracking original support sets and all backpointer dependencies. No requirement of a GLOBAL phase extension for arbitrary relaxed reduced assignments: virtual directions and redundant actual readout interface keys ensure target-compatible restrictions are represented, but independent local choices or later defaults may violate unmodeled affine dependencies. We only accept actual original physical row/weight results as below. If the task additionally requires a prescribed virtual phase or global chart restriction beyond actual physical target rows, that constraint needs separate explicit modeling and checking, not this automatic upper guarantee.

**Forward true target coverage.** Start with any true exact original target in the stipulated verified chart, physical surplus W−W_0≤B_legal. Its actual globally consistent phase gives values on all original normal directions. At each reduction, picking C(H) and new virtual interface basis values from this same phase provides a compatible assignment to the remaining dictionary within H. The target's current restrictions to every regional local span are among the actual enumerated candidates; every retained f's represented tuple satisfies its table by the induction, and exact conditional projection semantics preserve it. The stored regional minimum for that interface is no greater than this target-compatible cost allocation. Pinned-only Q_f retains its observed pinned profile and corresponding constant cost. Paying D_t only removes nonnegative original-level terms. Thus the derived target-compatible assignment satisfies every new transfer/constant table with total surplus no greater than its predecessor's represented surplus. This induction uses existence and upper costs, not equality of the stored private witness to the original target. The target-consistent remaining normal phase values are kept even if a stored minimum local witness differs on eliminated variables. By nonnegative costs the individual table values for this assignment never exceed B_legal≤N, justifying the cap in Section 3.

Therefore on a covered true YES every reduced model has a target-phase assignment of cost≤B_legal, and even if additional measured factors are paid it remains a feasible upper comparator. A final exact solver that searches all compatible phases of the final ambient normal dictionary (or a more general adequate explicit-table backend) covers that assignment; absence of any represented legal-cost assignment under such full target coverage can exclude true YES. Unknown/incomplete solve does not prove NO.

**Backfill any final active assignment.** At top model M_T select any assignment satisfying all its designated active explicit factor tables and with actual active-model surplus C_T≤B_legal. Repeat the one-level backfill theorem down to M_0. The costs are nonincreasing backwards,

C_0≤C_1≤...≤C_T,

and the union of inactive base owner rows is contained in the union U of the ORIGINAL support sets of all explicitly paid factors at all reductions plus final inactive factors. Now realize actual physical material bits from the reconstructed original label assignments/offsets. Their true selected weight is exactly W_0+C_0 because base factor costs were zero and original material unary ownership literal. Hence W≤N/3. Every ACTIVE original base factor enforces its actual original count-one rows; only rows of U can violate that retained semantics. Therefore the native complement-parity defect of this physical word is at most |U|. Recheck actual material weight and every original physical row directly; no reliance on global oddness or virtual phase consistency after defaults. If |U|<εN for the stated fixedgap, this is a valid original legal near witness distinguishing that promise from NO on target-covered YES; if |U|=0 all original rows are exact. An arbitrary positive-residual word outside the promise is not an exact solution.

This is a rigorous conservative paid recursion: the actual owner union and weight never get undercounted because of shared regional projected costs or later removed interface tables. It does not compute the minimum possible true native defect, nor assert every unverified reduced assignment represents a globally consistent normal phase.

## 6. Accumulated support inflation, quantitative acquisition and measured shrink complexity

A crucial quantitative caveat: the current derived owners O_f need not be disjoint, and the SUM of their support weights can be MUCH LARGER than the original physical N. Each transfer factor union may replicate an original support into multiple derived factor IDs. At level t define the actual support-bank weight

B_t^{owners}=Σ_{current f} |O_f|.

This is mechanically known from explicit original-row ID sets. In the joint neighborhood LP proof, use weights w_f=|O_f| for the CURRENT whole derived factors. Its structural comparator/LP proof and deterministic partition rounding still apply to these nonnegative prices, but the threshold additive paid bound MUST use B_t^{owners}, NOT the original N: it was derived from Σ_f w_f. With local parameters A_t,h_t,n_t and threshold τ_t, one measured comparator cost P_{*,t} gives current sum-of-support-weights paid bound of the form

(8+4H_{n_t}A_t) P_{*,t} + 4H_{n_t} A_t h_t τ_t B_t^{owners}

for the neighborhood acquisition. Actual original-row union across all levels may be smaller. There is no claim that B_t^{owners}≤N or even constant times N after repeated transfer.

Maintain the union U of original support sets for derived factors explicitly paid so far, using actual IDs. Optionally use residual prices |O_f minus U| at a future acquisition to avoid charging already paid original rows again; zero-price derived factors are simply free structural paid actions if selected, and their original support sets still propagate exactly. Then the true new original owner count is at most the sum of such newly uncovered prices of the selected factors, deduplicated afterwards. Any such price variant must use its ACTUAL current total support-bank weight in the bound. The accumulated final physical gap certificate is the directly verified |U| (including final inactive factors), not a reset of the paid budget at each reduced level. A new successful radius/threshold step does not by itself imply small total physical pay.

**Conditional shrink theorem.** Suppose measured acquisitions at successive levels t return H_t with actual new normal dictionary rank d_{t+1}≤dim H_t≤ρ d_t for some fixed ρ<1 whenever the current ambient rank d_t exceeds a stopping cap O(log²N). Suppose their verified neighborhood bounds b_t are O(log²N), giving interface enumeration ≤2^{O(b_t)}, and their actual accumulated paid original row union remains <ε N (whether verified directly or through valid CURRENT support-bank budgets). These are explicit structural conditions, not an assertion that such acquisitions always exist. For example a sufficiently small actual pin comparator k_t/τ_t relative to d_t and small actual neighborhood rank/paid cost would certify the shrink, but we do not assume a generic such comparator or ignore support-bank inflation when choosing τ_t.

Then the depth before the stopping rank is O(log N) (original d_0≤N or polynomial physical input). Let n_t variables, m_t factors. One transfer step keeps a subset of current variables and introduces at most O(b_t) virtual/interface basis coordinates per region, at most n_t regions. Thus n_{t+1}≤(1+O(b_t)) n_t. It introduces at most one regional transfer per region plus one Q_f per retained preceding factor, so m_{t+1}≤m_t+n_t (up to explicit fixed unary/constant bookkeeping). Each new transfer has ≤2^{O(b_t)} table entries; each separator-only Q_f is a projection of a previous explicit table, no larger in tuple count than that table. Keeping ALL actual pinned readout IDs in a key need not increase number of distinct interface profiles beyond its actual bounded interface rank; the tuple key length is at most the explicit current variable/normal encoding. Every original support set is a list of ≤N row IDs, stored once per derived factor, and every table cost capped at N as above. Backpointers have polynomial size in the level's table/scope encoding. Hence with O(log N) levels and b_t=O(log²N), n_t remains at most N(polylog N)^{O(log N)}, m_t comparable up to depth, and the explicit table/owner-support size of every level is bounded by 2^{O(log²N)} times polynomial original encoding. This is quasipolynomial; no hidden exponential in eliminated region count, since each region's transfer built independently.

The sparse bucket computations, exact rational LP separation/optimization, threshold/rounding, and table constructions at each level are polynomial in its explicit measured bank size times 2^{O(b_t)}. Bit bounds remain controlled by exact integer normal/rank computations, capped integer costs and explicit owner support lists. Summing over logarithmic depth is quasipolynomial. At stopping rank O(log²N), enumerate every full phase restriction of that final actual normal dictionary (the remaining target-compatible phases), checking final active tables and surplus threshold, or use any independently verified exact final model solver. That enumeration is also deterministic quasipolynomial. On true covered YES forward coverage guarantees a compatible cost≤B_legal final assignment, and the backward cost/owner theorem gives a verified original legal physical witness with D≤|U|<εN; on fixedgap NO such original witness is impossible. Absence after complete final phase coverage excludes true YES. This proves the conditional deterministic quasipolynomial fixedgap promise mechanism under the stated MEASURED depth, interface and accumulated original support conditions.

If a step fails to shrink, has too large an interface, or would exceed the actual accumulated owner union budget, the recursive certificate route stops/UNKNOWN or uses a separately verified alternative backend; it does not falsely claim universal shrink or gap closure. In particular repeated support inflation can prevent a useful τ_t or rank reduction, which is a genuine limitation of this comparator.

## 7. Scope and relation to the previous exact transfer theorem

The earlier transfer construction already gave an exact reduced model if every region transfer and associated original factor piece remained active. This addendum explicitly permits later payment of derived factors by retaining a conservative original support dependency DAG and using min-zero original unary defaults plus nonnegative additive cost shares. Later payment may cause an entire predecessor owner relation to be ignored even if some of its other pieces are retained; those remaining nonnegative costs only make the final measured surplus an upper bound, never undercount actual W. Shared original row owner sets are propagated and deduplicated at the final physical verifier. This is not a newly independent owner split, exact weighted optimum under arbitrary selective payment, or arbitrary multi-profile/private-witness compiler. The base literal material-bit chart and single actual selected-weight surplus are part of the proof. No new raw stock, no generic small rank/paid support sequence, and no NP inclusion.