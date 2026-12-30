# Certificate-carrying robust cross-field saturation on actual Boolean rows: profile-dependent load LP, physical owner packing, and strict actual 36-row control

NAV, 2026-12-27. Ordinary native/source exact-one mathematics. Complement to C7's independently frozen joint real/GF(2)/GF(3)/arbitrary finite-field local cube-hull saturation and subsequent integral affine projection theorem. Here the issue is different: every genuinely implied exact relation carries a quantitative certificate valid on **arbitrary physical Boolean words**, including nonodd near words. This can turn symbolic closure into measured robust lower/repair charges. No universal small loads, low rank, general fixed-gap solver, or NP inclusion. All target-safe premises must really be implications on the domain in question.

## 1. Actual owner violation abstraction and safe provenance

Let actual physical rows be R, actual binary variables x (proper cubic rows when invoking native defect/trim identities). Let d_r(x)=1 if physical row r fails its intended exact relation, otherwise0, and Q=sum_r d_r. These are true row owners, not abstract clause/profile multiplicities.

A proved exact relation g, real affine equation, modular congruence, signed pin/equality, or local Boolean predicate, receives a nonnegative certificate load vector L_g indexed by actual rows, and a nonnegative violation function v_g(x). The load guarantee is

`v_g(x) ≤ sum_r L_g(r) d_r(x)`

for EVERY actual binary word in the stated domain. Indicator violation v_g=1[g false] always suffices. For a real primitive integer equality ell(x)=b, one may instead use |ell(x)−b|. For actual initial unit physical exact-one row, its indicator certificate is unit on its physical owner, and absolute count-residual certificate ≤2 times that unit. A modular equation from the row has indicator no larger than the same unit.

One must not confuse a target-safe EXISTENCE restriction with a universally implied physical relation. A chosen canonical exact target class, a guessed pin, a model slice, or a relaxed near chart may omit valid words; it cannot receive an unconditional physical error load merely because at least one exact target survives. If the theorem is conditional on actual branch pins, those assumptions must be truly satisfied in the branch domain; any all-domain lower takes minimum over exhaustive actual branches. Derived physical owner loads refer only to valid implications from original physical rows and already correctly charged implications, or to explicit true domain assumptions.

### Algebraic provenance with exact owner unions

If a derived real equation is an algebraic linear combination of premise equations, any violating word must violate at least one premise. Likewise for GF(p) linear combinations, arbitrary integer combinations viewed modulo a composite modulus, and consequences of valid implications. Thus with indicator premise loads,

`1[g false] ≤ sum_{premises j used} 1[g_j false].`

More simply, attach a finite support S_g of actual owner rows whose exactness forces g. The support of a derived algebraic row is the union of supports of the chosen true premises; its indicator charge is sum_{r∈S_g} d_r. A row owner shared by many proof steps counted only once in this support, not repeated by derivation depth. This works uniformly for real, GF(p), and mixed logical consequences without coefficient magnitude issues. If needed an absolute residual of real g is at most its maximum Boolean-domain magnitude times this indicator bound. Alternatively exact real coefficient propagation gives |g(x)|≤sum_j |lambda_j| |g_j(x)| and corresponding weighted load. The smaller verified certificate can be chosen. Multiple algebraic proofs can be retained as alternatives, without asserting minimum support proof is easy.

## 2. Profile-dependent exact local load LP, stronger than a uniform sum of proofs

For an actual bounded label scope S of k binary variables, acquire necessary projected affine relations over real and/or chosen finite fields or composite moduli, with exact provenance from §1. All true exact words restricted to S satisfy them. Evaluate each relation or predicate j on EVERY actual Boolean profile s∈{0,1}^S, with nonnegative violation v_j(s). Their simultaneous zero set is the local necessary menu. A new relation with violation v_new(s) that vanishes throughout this menu is a genuine logical consequence within established domain. This is the local hull implication used in cross-field saturation.

Suppose projected premises j have valid physical loads L_j(r), possibly several alternative proven loads for the same predicate. Rather than pick one global linear combination for all false profiles, solve exact finite LP in variables lambda_{s,j}≥0 (different per local state) and one common L(r)≥0:

```
for all local profiles s:
  sum_j lambda_{s,j} v_j(s) >= v_new(s)
for every local profile s and actual physical owner r:
  sum_j lambda_{s,j} L_j(r) <= L(r).
```

For a zero target profile choose all lambdas0. For any nonzero target profile at least one premise violation is positive, by validity of the local implication; choosing sufficient multiple of that premise proves LP feasibility (provided actual premise charge exists). If some profile is impossible already from hard domain assumptions, omit it only with verified domain proof. Optimize weighted total row load, maximum row load, or any fixed convex linearizable load objective. All constraints are actual finite rational data. Soundness uses the ONE true profile s of an arbitrary physical word x:
```
v_new(s) ≤ sum_j lambda_{s,j} v_j(s)
         ≤ sum_r [sum_j lambda_{s,j} L_j(r)] d_r(x)
         ≤ sum_r L(r) d_r(x).
```
No averaging over nonexistent pseudo laws and no hidden target. Row loads are shared across all states but route can choose the suitable proof for each hypothetical state. Alternative valid certificates for the same premise are separate options in this LP and may help different profiles.

This is also the exact best route within its continuous nonnegative load abstraction: for fixed proposed L and fixed profile s, minimize L·d over artificial d≥0 s.t. L_j·d≥v_j(s) for all premises. When feasible, its LP dual maximizes sum_j lambda_j v_j(s) subject to sum_j lambda_j L_j≤L. Strong LP duality gives exactly the local routing condition above for that abstraction. The actual physical d lies in a smaller true set (Boolean, incidence constraints), so additional stronger proofs may exist. If the abstract system is infeasible because of zero-load contradiction, it excludes the profile in the claimed domain; handle as a proved impossible profile, not a hidden assumption.

**Strict owner-load example.** On one actual exact-one triple use four simple local necessary predicates: at least one bit true, and at most one true for each of its three distinct pairs. Each violation indicator is bounded by the same physical row owner indicator d_r (support one). Target violation is failure of count-one. A uniform weighted sum of these four indicator certificates valid on all Boolean profiles must weight the all-zero predicate≥1, and each individual pair predicate≥1 from the three exactly-two-true states; resulting summed row load≥4. Profile-dependent LP routes zero-state through its predicate and each other failed state through an actually violated pair predicate, giving L(r)=1 exactly. This shows strict improvement over a fixed nonnegative combination; a direct support-union proof also gives1. It is not a claim of superiority to every proof system.

### Complexity and bounded arithmetic

For k bounded, explicit 2^k profiles and actual finite projected relation bases, LP has polynomially many variables/constraints in 2^k, physical owner count, premise bank size. Real/GF(p) exact elimination yields actual projected relations with recorded algebraic provenance, standard rational/finite-field bit sizes. For indicator certificates one can always take support-union (binary loads) or the profile LP with bounds: if premises are indicator and target indicator, one valid routing picks one violated premise per nonzero profile, with componentwise L(r) at most max_j L_j(r). For more general primitive integer residual violations v_j, every nonzero v_j(s)≥1; target magnitude M=max_s v_new(s) gives feasible lambda≤M and L(r)≤M max_j L_j(r). Thus one may impose those bounds, solve exact LP, and conservatively round resulting loads upward to integer for continued proof propagation (preserving truth). Over T derivation steps log-load magnitude grows at most additive O(sum log(M+1)); primitive bounded-scope equations from actual Boolean hull points have determinant-bounded coefficient sizes. Tighter rational loads can instead be retained with explicit cap/bit-size checks. No indefinite attempt to improve same certificates is needed.

Attach this bookkeeping to a finite rank-increasing real/finite-field local saturation (C7's separate proof): rank-only update of each real or fixed field affine augmented rowspace gives at most (number of fields + real)·(N+1) strict rank additions until closure/inconsistency. For fixed k, scopes N^{O(k)}, exact finite-field/reals and above LP per derivation give polynomial (or conditional quasipolynomial for k=O(log N) given suitable chart) construction for that bounded local closure, not full SAT solver. No generic strict gain or small final loads. For C7's distinct integral all-prime saturation use its separate finite index/termination theorem and the same certificates, not this fixed-field rank argument alone.

## 3. Composite moduli, CRT and integral projection compatibility

A local integer projection can supply proved necessary relations with provenance. Suppose valid exact integer-affine equations A_O x_O + A_S x_S=b, and for projection to S compute Smith/Hermite decomposition of the actual integer A_O. For unimodular U,V with U A_O V diagonal d (plus zero rows), integer extension requires divisibility d_i | [U(b−A_S x_S)]_i for nonzero diagonal and equality0 for remaining rows. This is an exact real/integer or composite-modulus congruence obtained by an actual integer combination of premise equations; any violation implies at least one premise violated (even when x_O unrestricted integer for projection). It therefore receives the same safe support/load proof. The all-prime exact local projection oracle and its closure/termination are independently developed by C7, not redone here.

Similarly if a common integer form of bounded Boolean range has necessary congruences in several coprime moduli, exact CRT intersection can yield a unique real value or a small finite cube menu. If moduli noncoprime, generalized CRT requires compatible congruences; incompatibility is itself a valid local contradiction. Rather than assert a relation simply from unrelated field normals, evaluate actual common Boolean profiles. Any exact equation or field relation valid throughout their intersection is target-safe. Route error via the profile-dependent LP. This remains valid if no single field alone suffices, and no need to identify formal independent field moment variables with actual probabilities.

## 4. Physical quantitative uses: contradiction packing and robust coherent rechart

For each derived required pin/equality/other condition j with actual indicator load L_j, choose theta_j≥0 and impose for each actual row r sum_j theta_j L_j(r)≤1. Then for any arbitrary physical word

`sum_j theta_j 1[relation j violated] ≤ Q.`

A verified constant contradiction has violation identically one, so gives a true finite all-word lower; many contradiction certificates can be packed by exact rational LP over their actual row loads. If disjoint owner supports, each contributes one. A lower from a branch-specific contradiction applies only on its claimed domain; an exhaustive cover of branches takes minimum actual lower. Exact NO by itself can have weak/dense proofs; no fixed-gap lower inferred without measured charge.

For signed actual alias equalities, choose a consistent DSU gauge (verify no contradictory cycles in the specified exact-safe class, or handle contradiction separately). Make actual weighted graph with one physical alias relation per edge; weights from above per-owner budget. A binary word's total unequal-edge cut weight in that gauge is ≤Q. If components have independently certified unnormalized weighted expansion h>0, actual Hamming distance to nearest coherent phase (componentwise majority) is ≤Q/h. This follows from cut volume ≥h min(side sizes), summed disjoint components. For simple unweighted vertex Hamming counts one sufficient certified Laplacian eigen lower is lambda_2>0; Rayleigh on centered cut indicator gives weight ≥lambda_2 |S|(1−|S|/m) ≥(lambda_2/2) min(side sizes). For physical group multiplicities use corresponding verified weighted volume. This is standard Poincare/phase rounding (credit prior C4 phase stress); the new input is cross-field local proof-acquired actual owner charges, not a generic expansion promise. In cubic raw inventory changing E actual material bits can alter Q by at most3E, providing a genuine robust rechart error bound if charge and expansion measured. Exact target-safe aliases may still be expensive if proofs congest; no uniform acquisition asserted.

## 5. Genuine proper connected cubic 36-row physical control, strict boundary-menu synergy and sharp owner loads

Partial physical exact-one inventory with distinct binary labels u,v,w,a,b,c,p,q:
```
triangle owned rows: (u,a,b), (v,b,c), (w,c,a);
equality owned rows: (u,p,q), (v,p,q), (w,p,q).
```

Triangle true exact local menu on boundary (u,v,w) is precisely {100,010,001,111}: exact rows force private a,b,c pairwise at most one selected, giving these four true choices. Sum of its three actual row residual identities for exact rows says s+2(a+b+c)=3, s=u+v+w. GF2 gives s odd, and arbitrary word violating parity must fail a triangle-owned row. Equality exact menu is {000,111}: all three u=v=w=1−p−q, both uniform possible. Sum of three actual rows gives s+3(p+q)=3, GF3 congruence s≡0. Intersection forces boundary111. The mixed modular certificate is valid, but this toy is NOT claimed stronger than full real hull plus other logical closure (the equality gadget already has explicit real equalities). The strict synergy is of the two actual boundary menu constraints and their original physical owner charges; neither separate gadget forces every boundary bit1.

For arbitrary actual binary partial word, let Q_T,Q_E count failed physical rows in these separate owner sets. If s=0, parity invalid => Q_T≥1; if s=1, mod3 invalid=>Q_E≥1; s=2 both invalid; s=3 target satisfied. Thus exact robust physical inequality

`3−s ≤3 Q_T +2 Q_E.`

Coefficients tight in this two-family load form: s0, private a=c=1,b0,p1,q0 gives Q_T1,Q_E0 (triangle counts1,1,2; equality all exact); s1 with u1,v=w0, private c1,a=b0,p1,q0 gives Q_T0,Q_E1. These are actual binary controls, not just altered symbolic weights. Profile-dependent load LP reproduces the same optimum family coefficients. If one only needs each single boundary pin, indicator load≤Q_T+Q_E by parity/mod3 implication.

Complete to genuine proper square cubic physical inventory by three disjoint copies of this partial gadget. Six labels u,v,w,a,b,c per copy have degree2 and need one more incidence, p,q already degree3. For each of the six original label types x, introduce two distinct fresh material labels r_x,s_x and three distinct rows (x_copy1,r_x,s_x),(x_copy2,r_x,s_x),(x_copy3,r_x,s_x). Old degree2 labels now3, new labels degree3; rows proper and distinct, all actual copy groups connected via each slot and original partial gadget connected. There are24 old labels,12 new,18 old rows,18 new rows: N=36 proper square cubic. Exact YES take all three copies boundary111, private a,b,c,p,q0, set new pair (0,0) when x=1 and (1,0) when x=0. All original physical rows countone, W12. Boundary robust inequalities across copies charge only their original separate physical owner rows, so sum all nine boundary false bits ≤3 total Q on full actual inventory. Full cubic completion has short cycles; no highgirth claim or reduction of arbitrary NP.

Separate direct fixed control replay exhaustively verified all256 actual partial Boolean words, both exact boundary menus, unique joint partial exact word, inequality on every actual word, 12 tight coefficient3 states and6 tight coefficient2 states. Full actual36-row degree/proper/connected and exact target checked directly. Partial table compact SHA eaa33dbc4dd01d5c857f7704762d71c341a1cf7bcf9011311155702536a578b2. Frozen actual replay/result `B2-native-actual-cross-field-certificate-carrying-robust-load-36-cubic-control-replay-20261227.py` and `B2-native-actual-cross-field-certificate-carrying-robust-load-36-cubic-control-result-20261227.json`. This is a clean rigorous scope illustration, not generic small load.

## 6. Scope and relationship to previous work

C7 owns full mixed-field and integer lattice feasibility acquisition; this proof supplies quantitative physical-owner certificates alongside any such verified derivation. Standard LP duality and actual Boolean profile enumeration, exact algebraic provenance, nonnegative proof packing and standard spectral rounding are combined. A false near word must be charged against its original physical rows, not its distance to an assumed exact target chart. Huge proof support and congestion, zero aggregate lower, or lack of strongly expanded derived alias graph remain genuine possible stalls. No claim fixedgap or NP solution.
