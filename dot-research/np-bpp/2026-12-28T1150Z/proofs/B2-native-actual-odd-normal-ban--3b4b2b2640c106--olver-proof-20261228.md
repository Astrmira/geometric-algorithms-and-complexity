# Mechanical weighted near-graphic core acquisition from actual normal labels

2026-12-28 C7. Complements previous actual odd-chart weighted quadratic density solver: rather than assuming a supplied exception-label set, acquire a verified graphic remaining normal bank by exact restriction recognition and weighted primal-dual obstruction hitting. Standard graphic matroid recognition and bounded-set hitting primal-dual credited; no generic small restriction size, small deleted mass or favorable density. C3 prior graphic-readout representation recognition credited; new use actual residual objective weights and exact restriction certificates.

## 1. Actual objective labels and graphic deletion target

Start verified actual GF2 affine odd chart containing every true exact target, normal label ell and offset a per actual physical material ID. Group equal restricted normal labels, count offsets n0,n1. For objective physical selected weight, their contribution is constant min(n0,n1) plus nonnegative residual weight w_ell=|n0−n1| multiplying parity or its complement, as previous weighted quadratic proof. Zero normals known constants, zero residual weights contribute only constants and can be omitted from objective-bank recognition. Retain all constant contributions and all original physical row constraints via true odd chart; labels omitted from objective recognition are NOT removed materials or row constraints.

Let L be remaining DISTINCT nonzero actual normal labels, weight w_e>0 for each (integer actual residual mass). Goal delete label set F so vector matroid of L\F over GF2 is graphic, minimizing objective residual deleted mass w(F). It is minimum weighted *graphic restriction deletion* of this actual bank, not a generic physical row deletion or exact-feasibility test. If acquired graphic remaining bank, verified graph representation yields invertible basis alignment with all remaining normals support<=2, as prior proof; dropped mass H=w(F) appears only as additive omitted nonnegative objective terms. All physical parity rows still exact under original chart. Weighted density parameter of transformed retained quadratic still separate.

## 2. Exact restriction recognizer and actual inconsistency support certificates

For graphic recognition use standard polynomial binary graphic matroid test, e.g. particularly explicit primary theorem: Jim Geelen and Bert Gerards, 'Characterizing graphic matroids by a system of linear equations', JCTB 103 (2013), 642–646, Theorem 1.1, verified author PDF https://www.math.uwaterloo.ca/~jfgeelen/Publications/graphic.pdf . Earlier C3 uses classical graphic representation construction (Bixby–Wagner graphic realization, Math. Oper. Res. 13 (1988) 99–123, standard-form fundamental circuit matrix). We use these known recognition/construction backends, not a new recognition theorem or an unverified black-box heuristic.

Explicit exact test for any restriction R⊆L: compute actual column basis B, rank r, row-reduce to standard binary representation [I|D] on these same labels after discarding zero-dependent rows. For a∈B let C*_a be support of standard-form row a (the actual fundamental cocircuit including basis a). Introduce GF2 variables beta(a,b) for ordered distinct basis labels. Geelen–Gerards theorem says the represented binary matroid graphic iff this explicit linear system solvable:

* For ordered distinct a,b,c∈B, if C*_b∩C*_c minus C*_a nonempty, impose beta(a,b)+beta(a,c)=0.
* For ordered distinct a,b,c∈B, if triple intersection C*_a∩C*_b∩C*_c nonempty, impose beta(a,b)+beta(a,c)+beta(b,a)+beta(b,c)+beta(c,a)+beta(c,b)=1.

Exact actual set intersection checks trigger equations; record one witnessing ACTUAL column for each. O(r²) variables, O(r³) equations, polynomial Gaussian. No reliance on small excluded minor or contracting actual labels. If solvable, graphic; when final retained bank graphic, use standard graph realization on its fundamental circuit matrix to obtain graph edge labels; verify its binary incidence dependency kernel exactly equals actual retained column dependency kernel. Then actual span isomorphism/basis alignment from previous proof. If graph construction/verification fails, cannot claim acquired graphic representation/backfill; distinguish theorem vs implementation.

If recognition rejects (inconsistent actual binary system), extract explicit linear inconsistency certificate: xor some system rows yields zero coefficient vector and RHS1. Choose at most r(r−1)+1 such rows (basis of augmented-row span, express (0,1)). For each certificate equation keep one actual column that triggered it, plus retain all r basis columns B. Restrict represented normal labels to these kept columns. B remains a basis (independent unchanged; all other columns dependent on original B), standard-form columns preserved, each selected triggering intersection still nonempty. Thus SAME inconsistent GF2 subsystem persists, so this true actual RESTRICTION is nongraphic by same theorem. Size at most

    r + r(r−1)+1 = r²+1

actual labels. This is a useful certificate smaller than whole bank in some regimes, not a constant bound; can store actual label subset, basis/trigger columns and zero-vs-one row proof. Optionally shrink further to inclusion-minimal nongraphic restriction by repeatedly attempting to remove one label whenever exact recognition remains nongraphic; at most polynomial tests. A one-pass scan suffices: once removing e yields graphic, any later further restriction of that graphic set stays graphic, so e remains necessary for the current nongraphic restriction. Either certificate method gives S actually nongraphic as a RESTRICTION, not a forbidden contracted minor with hidden long dependencies.

Crucial hereditary implication: EVERY label deletion set F that makes L\F graphic must meet EVERY nongraphic restriction S⊆L; otherwise S survives as restriction of a graphic matroid, impossible. This is true for the actual explicit label IDs, despite potentially large rank/contraction witnesses in usual excluded-minor theorem. We never branch merely on remaining ground elements of a contracted minor (deleting one earlier contracted element could destroy such a minor without touching those labels).

## 3. Weighted primal-dual acquisition and lower certificate

Maintain current retained R initially L, residual integer weights c_e initially w_e, and removed F initially empty. While R is nongraphic by exact test:
1. Acquire nongraphic RESTRICTION S⊆R via previous certificate and optional minimal shrink. All residual weights positive because zero residual labels immediately removed.
2. Set delta=min_{e∈S} c_e>0. Record dual coefficient lambda_S=delta on this actual nongraphic restriction (repeat same set, if any, sum records).
3. Subtract delta from residual weights of all e∈S. Remove ALL labels whose residual becomes zero, add to F. Retain rest.
Each iteration removes at least one label; at most |L| rounds. All exact integer arithmetic with residual and dual counts bounded by supplied actual weights (sum<=N, bits poly(log N)). Recognition/shrink polynomial calls on explicit binary matrices. At termination current R graphic by exact test; recover verified graph representation as above. Output actual removed mass H=w(F) (objective exception cost), remaining graph bank and all stored certificates.

Dual correctness: for every original label e, sum_{S∋e} lambda_S <= w_e (residual nonnegative; once removed no further incident charge). Every removed e tight at its removal, remains tight. Every feasible true graphic-deletion set F* intersects each actual certified S. Thus

    OPT_del >= Ldual := sum_S lambda_S,
    H = sum_{e∈F} w_e
      = sum_S lambda_S |F∩S|
      <= s_max * Ldual
      <= s_max * OPT_del,

where s_max is maximum cardinality of the ACTUAL restrictions discovered (zero if no obstruction). This is ordinary weighted bounded-set hitting primal-dual proof, now exact mechanically acquired graphic restriction hyperedges. If using witness bound §2, discovered size <=r_current²+1 before shrinking (actual current rank), often smaller. No assumed constant s_max, no false lower from a contracted minor. A positive dual could certify that a prescribed objective graphic deletion budget is impossible, but this is ONLY a limitation of finding graphic core of that mass, not original B2 exact NO. If removed mass larger than desired threshold, algorithm not sufficient even when an alternative smaller solution exists.

Optionally exact parameterized acquisition: with cardinality cap k (and optional actual mass budget), at nongraphic R choose certified actual restriction S; any feasible completion must remove some e∈S. Branch all those labels, update rank/weights, stop when graphic or budget/depth exceeded. Completeness by necessary hit. If measured max obstruction size s_max in explored search, runtime s_max^O(k) poly(input) (or search tree size measured directly). A depth/budget exhausted fully certifies no such graphic-deletion subset under that cap, not original exact infeasibility. Large rank or obstacle size no efficient guarantee.

## 4. Objective alignment and genuine promise scope

Use final verified graph incidence columns gamma for R, same binary dependencies as actual normals. As previous theorem, linear isomorphism on retained actual normal span sending ell_e→gamma_e exists by kernel equality; extend to entire actual normal space and apply inverse dual parameter transformation, all original chart words remain the same set. Each retained graph-represented normal support<=2 in new basis (root per graph component); exceptional labels arbitrary. Recompute actual retained low objective coefficients using original offset counts, retaining all constants and possibly additionally cheap low-support exceptions; H_net<=acquired H. Actual odd physical output/backfill and weighted signed derivative LP/CE density approximation use this chart. The sampled quadratic Frobenius/active-parameter and actual H_net checked independently. A low graphic deletion mass does not imply dense weighted graph or favorable runtime.

If H_net small relative fixed gap epsilon and measured quadratic parameter polylog, prior deterministic weighted quadratic approximation gives true legal near solver on exact-YES vs legal fixedgap promise. This acquisition makes the previously assumed near-graphic exception core mechanical and gives actual certificate of weighted deletion quality, with no arbitrary target recovery from bank alone. No generic small exception or density bound.

## 5. Why small forbidden minors do not bound restriction size

A purely abstract binary normal-bank illustration (NOT claimed actual native inventory) separates restriction witnesses from contraction minors. Start Fano rank3 matroid all 7 nonzero GF2^3 columns v_e; nongraphic since simple graphic rank3 has at most6 edges (even disconnected maximum sum of clique capacities <=binom(4,2)). Deleting any original Fano point leaves six nonzero vectors after basis change missing (1,1,1), exactly rooted K4 incidence columns, graphic.

Series-stretch each v_e into L columns with fresh private normal coordinates u_{e,1},...,u_{e,L−1}, forming chain

    v_e+u_{e,1},  u_{e,1}+u_{e,2}, ..., u_{e,L−2}+u_{e,L−1}, u_{e,L−1}

(length L, L>=2). Actual binary dependency among chain columns must take ALL or NONE for each chain, by each private coordinate appearing precisely in adjacent two columns. Thus dependencies correspond to original Fano cycles with every selected element replaced by its chain. Contract first L−1 independent chain columns per element (they collectively independent via private coordinates), quotient identifies remaining representative with v_e, giving Fano minor; stretched matroid nongraphic. Deleting any single chain segment forces no dependency using ANY other segment of its chain; those remaining segments are coloops (bridges). Other chains' dependencies are exactly series-subdivision of original Fano deletion, graphic by K4 representation with each edge subdivided into L edges and added coloop bridges. Hence stretched normal bank is inclusion-minimal nongraphic RESTRICTION of size7L arbitrarily large, despite fixed Fano forbidden minor. This explains why measured s_max, not minor size, is the relevant branch/approximation condition. No claim this particular abstract bank satisfies native raw cubic row conditions.

No new raw inventory or generic solver, no arbitrary recognition complexity novelty. Exact graphic restriction recognizer/certificates and weighted hitting used for actual objective-bank acquisition only. Independent audit requested.
