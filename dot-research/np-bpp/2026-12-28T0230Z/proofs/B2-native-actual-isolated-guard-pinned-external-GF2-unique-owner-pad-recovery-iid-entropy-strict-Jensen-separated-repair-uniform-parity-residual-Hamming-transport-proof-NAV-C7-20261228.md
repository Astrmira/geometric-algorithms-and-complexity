# True isolated guard chart: unique pinned GF2 word and uniform robust parity-residual owner/pad recovery

NAV, 2026-12-28. Separate optional nonlinear/raw parser aid for the dense-port primitive-region construction. The guard reservoir originally has a unique intended Boolean exact-one assignment (all pads0, owners1), previously proved using integer onehot errors. Here prove stronger uniqueness of the GF2 guard equations AFTER pinning actual external pads to zero, even though actual guard owner/internal-pad roles are not supplied to the linear solver. Uniform actual Hamming distance to its canonical guard word is O(guard PARITY residual + external-pin errors) on ALL binary guard words after separated repair. New ingredients: small-support expansion >3/5 only for selected INTERNAL degree3 pads, exact parity row-type entropy with strict Jensen caused by external pinning, and actual component charging for dirty parity words. Thus exact true isolated guard row/port chart permits polynomial Gaussian owner/pad recovery; a candidate on approximate data with measured small missed/altered rows and pin errors has provably small true guard error. NO claim of a generic noisy linear-system optimizer or automatic consistency of approximate raw chart. No global physical backfill theorem or NP inclusion. No raw run.

Mothers: C7 alternative RAL guard reservoir/entropy and separated repair; B2-native-actual-highgirth-dense-port-three-mode-coherent-region-separated-robust-guard-subdivided-expander-uniform-Boolean-retraction-nonlinear-triple-charge-majority-nonaffine-weight-proof-NAV-C7-20261228.md (37,320B independently PASS). Earlier uniform integer guard activation bound required good touched owner have 3 selected pad incidences; here homogeneous PARITY owner0 can have even two selected per row, so must use STRONGER internal-pad-only small-support expansion and different entropy. This is not a reinterpretation of the old integer gap.

## 1. Actual isolated guard equations and proof-only hidden canonical assignment

Use the actual guard-only chart of one primitive region. P_e=45L external pads, each two guard incidences (one other equality incidence outside guard), P_i=J P_e internal pads, each three guard incidences; P=P_e+P_i. D=2P_e+3P_i guard pad stub count, R_g=D/2 actual guard rows (two distinct pad slots and one owner slot after repair), U=D/6 owner labels, degree3 guard. In original random inventory guard pad halfedges uniformly matched to D row pad slots, owner halfedges independently matched; type counts retained after repair. All material/row names are actual. As before J fixed positive sufficiently large for original primitive onehot robustness (this GF2 argument only uses J>=1).

The true guard Boolean word x* has all external/internal pads0 and all owners1, satisfies every actual guard row sum exactly1, hence also odd parity. Consider the actual linear system over F2 on guard material labels

    A_g x = 1,     x_p=0 for every actual external pad p,        (1)

where A_g is true isolated physical guard incidence and 1 one per actual guard row. The algorithm, when supplied the TRUE isolated row/material lists and external-pad IDs, need NOT know which other labels are owner vs internal pad, nor x*. We prove (1) uniquely solvable with x=x* on the good distributional event.

For ANY binary guard candidate x, let z=x XOR x* be its homogeneous difference bits. True parity defect D_g(x)=#actual guard rows whose count parity is even equals number with odd homogeneous difference sum (A_g z)_r=1. External pin errors equal #actual ext pads with z_p=1 since true ext0. First assume z_ext=0 exactly; selected pad differences occur only at internal pads, all guard degree3. Let their total selected pad halfedge count h=3a where a selected internal pads. Owner z is arbitrary homogeneous bit. A good homogeneous parity row has sum of its two selected pad indicators equal mod2 to owner z.

## 2. Original uniform small-support expansion for INTERNAL pads only

Construct original actual auxiliary pad-owner graph H (one edge per actual guard pad slot, joining pad to owner of that row as physical two-edge path). Condition on owner grouping; owner degree6, internal pad degree3, external pad2. We prove for a fixed sufficiently small rational epsilon>0, with polynomially high probability

    |Gamma_H(T)| > (3/5) h_T
    for EVERY nonempty INTERNAL-pad subset T with h_T=3|T|<=epsilon D.  (2)

This is stronger than the previous .4 expansion for mixed-degree selected sets; external pins zero vital.

For fixed positive h divisible3, |T|=a=h/3. If b=|candidate owner set|<=3h/5, probability all h chosen pad halfedges matched within that owner set's 6b slots is at most (6b/D)^h <=(18h/(5D))^h by sampling without replacement. For epsilon small, 3h/5<=U=D/6. Label subset choices bounded by

    binom(P_i,h/3) <= (eD/h)^(h/3)   (P_i<=D/3),
    binom(U,b) <= (eU/(3h/5))^(3h/5)

using (eN/t)^t monotone increasing for t<=N (b=0 impossible). Multiply probability and counts to get

    [C (h/D)^(1/15)]^h,

because 1/3+3/5=14/15. C absolute (e<3 and 18/5 fixed), independent of J, with at most h+1 possible integer b's. Choose epsilon so all assumed inequalities hold and C epsilon^(1/15)<=1/2. For h<=sqrt D, factor<=C D^(-1/30) and sum polynomially small; for larger h<=epsilon D sum exponentially small. This gives simultaneous event (2) on ALL internal subsets. No assumption on actual selected owner bits. We can intersect prior local good expansion/girth/guard events by union bound. Exact numerical choice epsilon not needed for algorithm; a sufficiently small fixed rational exists by displayed expression.

## 3. Original all-word LARGE pinned homogeneous parity gap by strict Jensen

We prove for fixed epsilon of (2) and fixed J>=1: with probability 1-exp[-Omega(L)] (constants depending on J,epsilon), EVERY homogeneous binary guard word z with external pads0 and total selected internal pad halfedges h>=epsilon D has at least tau R_g bad homogeneous parity rows for some fixed tau>0. This is an iid profile count on actual material/stub IDs, not an average over a given word or a ranklight guess.

Let beta=P_e/P=1/(J+1)>0 and d=D/P=3-beta. Selected internal pad fraction x∈[0,1] gives selected pad halfedge fraction

    alpha=h/D=3(1-beta)x/d.

Let q be fraction of owner difference bits z_u=1; owner count U=D/6 and qR_g physical rows have that owner bit, because each owner incident exactly3 rows. Denote by T(a,b,c) the actual empirical joint distribution of the two ORDERED pad-slot indicators a,b and owner indicator c across R_g rows. Consistent profile satisfies owner marginal q, average pad marginal (p_1+p_2)/2=alpha, and homogeneous parity defect kappa=Pr[a+b+c odd]. No assumption individual pad-position marginals equal.

For a fixed internal-pad/owner assignment with these counts, selected pad slots uniform among binom(D,alpha D) possibilities, independent actual matching conditional on owner grouping. Given that owner bit assignment, count of ordered pad-slot strings realizing the row profile is exactly product over c of multinomial counts within the rows of that owner bit, hence <=exp[R_g(H(T)-h_b(q))]. Here H(T) joint natural-log entropy, h_b binary entropy. Number internal-pad assignments with fraction x <=exp[P_i h_b(x)], owner assignments <=exp[U h_b(q)], and binomial denominator >=exp[D h_b(alpha)]/(D+1). Therefore expected count of words of that entire profile bounded by polynomial prefactor times exp[P E], with

    E=(1-beta)h_b(x)+(d/6)h_b(q)
               +(d/2)(H(T)-h_b(q))-d h_b(alpha)
     =(1-beta)h_b(x)+(d/2) H(T)-(d/3)h_b(q)-d h_b(alpha).

All counts true actual label choices and guard slots; external pad choices none (pinned0). Number possible profiles polynomial in D (8 row cell counts plus pad/owner counts). The following symmetrization is important: let Tbar be average of T and T with its two pad positions exchanged. Owner marginal q unchanged, BOTH pad marginals exactly alpha, parity error kappa unchanged, and H(Tbar)>=H(T) by concavity. This is only an entropy upper bound, not replacing actual sampled table by an assumed symmetric empirical law.

For any three-bit law, parity error bit and any two bits determine the third, so

    J=(2/3) sum of one-bit entropies - joint entropy
      =(1/3) sum pair mutual informations
             -(1/3) sum H(third bit | other two)
      >= -h_b(kappa).

Applies with even parity expected as here, error if overall sum odd; same identity as earlier generic integer-gap entropy. For Tbar this gives

    H(T) <= H(Tbar) <= (2/3)(2 h_b(alpha)+h_b(q)) + h_b(kappa).

Substitute into E:

    E <= (1-beta) h_b(x) - (d/3) h_b(alpha)
                          +(d/2) h_b(kappa).                   (3)

Since d/3=(1-beta)+2beta/3 and alpha=(1-beta)/(d/3) · x + (2beta/3)/(d/3) ·0, strict binary entropy concavity gives

    (d/3)h_b(alpha) - (1-beta)h_b(x) >0   whenever x>0.

Both mixture weights strictly positive for fixed J>=1, beta>0, and x≠0. This also holds x=1 (mixture interior). It is precisely the external-pad ZERO PINS giving the entropy loss; without pins the mixture may have equal pad fractions and equality, and GF2 uniqueness would not follow. When alpha>=epsilon, feasible x lies in compact subset away from zero, so gap Δ_0=min[(d/3)h_b(alpha)-(1-beta)h_b(x)] over those x strictly positive (if no such x the event trivially impossible). Choose tau∈(0,1/2) small fixed so (d/2)h_b(tau)<=Δ_0/2. Then every profile with alpha>=epsilon and kappa<=tau has E<=-Δ_0/2 by (3) and h increasing below1/2. Union over polynomially many profiles and Markov yields exp[-Omega(P)]=exp[-Omega(L)] bound for any offending word. No source row dependence or assumed row independence after repairs, only actual iid initial stub law with fixed word.

## 4. Actual postrepair uniform pinned parity robustness

Use the already proved separated local repair (same incidence types, final true girth g→∞, at most C_0=o(L) switches, distinct repair blocks final distance >4R+10, with fixed R>=600 or larger other proofs require). No new repair operations. Outer global port switches of primitive gluing are NOT guard incidences and do not affect any guard chart rows. Work on the simultaneous original (2) and §3 large-support events plus the actual separated repair event. They all hold with high probability, and with polynomial-tail local failures across a growing family can union using sufficiently large L polynomial.

Take ANY final homogeneous word z with ext pads pinned0. Let h total selected internal pad guard halfedges, Q_par number bad true homogeneous parity guard rows. If h>=epsilon D, §3 says original same material word has >=tau R_g failed parity rows. At most2C_0=o(R_g) actual guard rows changed, so final Q_par>=tau R_g/2 for large L. As h<=D=2R_g,

    h <= (4/tau) Q_par.

If h=0 direct. Otherwise 0<h<epsilon D. Form actual final auxiliary graph H' on selected internal pad labels and all their incident owners, retaining every chosen pad-edge actual guard path. Split its connected components, one subset T with h_T=3a selected pad halfedges, a internal selected labels, o neighboring owners, r distinct actual touched guard rows. The physical connected selected subgraph has exactly a+o+r vertices and h_T+r edges (selected pad-row incidences plus one row-owner incidence per touched row). It contains <=(7/3) h_T <=(5/2)h_T vertices. This counts a touched row with two selected pads once as row vertex and once as owner edge.

If a touched owner has ALL its three actual homogeneous parity rows good, then:
- owner z=1: every row has odd selected pad count, so exactly1 per row, total3;
- owner z=0: every row has even selected pad count (0 or2); touched implies total >=2.
Thus every good touched owner consumes at least TWO selected pad incidences, unlike previous integer-word owner property which used3. Assign all failed actual parity guard rows with owner in this component to this component, count Q_T. Owners disjoint across selected components, sum_T Q_T<=Q_par, each touched bad owner pays at least one assigned failed row. Therefore

    o=|Gamma_H'(T)| <= h_T/2+Q_T.                               (4)

Apply original internal-only expansion (2) to same label subset T since typed degrees unchanged h_T<=epsilon D. Count b blocks changing actual auxiliary adjacency from a chosen pad T (only guard pad-slot or owner-slot swaps; can restrict to blocks truly affecting an adjacency). Every such block changes at most four auxiliary pad-owner incidences, hence |Gamma_H(T)|-|Gamma_H'(T)|<=4b. Each counted block has a selected pad representative in FINAL physical selected component within distance<=2 of that block: for pad-slot switch pad is a block endpoint, for owner-slot switch selected pad on changed row unchanged adjacent to that row. Distinct repair blocks far in original/final graph, so other blocks cannot change that unaffected incidence. Representatives from distinct blocks final distance >4R+6. For b>=2, connected selected physical subgraph lets each rep follow a simple path to another, its radius-R prefix has R+1 distinct component vertices, disjoint across reps. Thus b(R+1)<= (5/2)h_T, and with R>=600 one has4b<=10h_T/(R+1)<h_T/20. For b=1 and h_T>=80, 4b<=h_T/20. For b=0 loss zero. These cases yield

    o > (3/5-1/20)h_T=11h_T/20,

so by (4), Q_T>h_T/20.

For remaining b=1 with h_T<80, actual selected physical component has <200 vertices, hence a TREE for sufficiently large final girth g>200. Edge-vertex count h_T+r=a+o+r-1 implies o=h_T-a+1=(2/3)h_T+1 because all selected pads INTERNAL and degree3. Then (4) gives Q_T>=h_T/6+1. This tiny dirty-component case avoids any false assumption selected homogeneous parity word has a cycle; it handles arbitrary bad rows.

Sum disjoint actual components in the small-support case. Thus globally for any pinned external-zero homogeneous z

    h <= C_h Q_par,    C_h=max(20,4/tau).                         (5)

Moreover number of owner difference bits1 is <=h/3+Q_par: each owner1 with all parity rows good consumes3 selected incidences, bad owners charged distinct actual failed rows. Selected internal pad labels a=h/3. Hence

    ||z||_0 <=(2/3)h+Q_par <= C_lin Q_par,
    C_lin=1+(2/3) C_h.                                           (6)

All constants fixed positive independent L (depend on J through tau). This is uniform true Hamming response for pinned GF2 chart: homogeneous coordinate errors cannot be hidden in a large exact even-parity difference on the actual guard subgraph. Proof uses mixed row-owner structures and selection components, not arbitrary full native matrix. No direct spectral smallest singular value or ranklight premise.

## 5. Unique exact pinned GF2 recovery and arbitrary external pin violations

Taking zero residual in (6) gives z=0: actual homogeneous guard equations with all true external pad labels pinned0 have trivial GF2 kernel. Since canonical word x* always satisfies odd guard equations, (1) has exactly ONE solution. Therefore given the TRUE isolated physical guard rows and true external pad IDs, simply Gaussian solve the actual GF2 matrix with those pins. It recovers actual bits of x* (internal pads0, owners1) even if the solver was not supplied internal-pad/owner label roles. Check all guard parity equations and, after solving, verify actual guard integer counts exactly1; on the proved event yes. This is a true local linear acquisition of that otherwise nonlinear guard purity, no source truth assumptions. All-zero homogeneous chart and rank uniqueness verified mathematically on the distributional good event, and uniqueness itself can be measured by actual Gaussian on supplied true subgraph. No assertion that same rank property holds WITHOUT external pins or arbitrary raw row groups.

For ANY guard word x without exact pins, let t=#actual external pad bits1. Flip these TO zero; each external pad has exactly2 actual guard incidences, so parity residual of resulting word <=D_g(x)+2t. Apply (6) to its homogeneous difference from x*, and add at most t Hamming changes. Thus the uniform actual guard inequality

    dist_H(x,x*) <= C_lin D_g(x) + (1+2 C_lin) t.                (7)

This all-word robust residual theorem uses actual parity defect, not integer defect; it is a genuine stronger linear-encoding robustness property. It holds even when x is part of an arbitrary global raw word and equality/source rows elsewhere fail, since only true guard subgraph/actual external material values counted. Does not automatically extend to fractional or real kernel directions. It helps score guard solutions if one can obtain a small-residual candidate.

## 6. Careful applicability to approximate semantic type acquisition (conditional)

The previous RAW approximate semantic classification can recover many true guard row/material/external-pad roles, but with adversarial small owner errors. It is tempting to solve the predicted guard matrix with predicted external pins exactly. THIS MAY BE INCONSISTENT because even one false external pin might fix a true owner to0 or a spurious row equation might conflict. We make no claim of polynomial noisy Max-XOR solver or automatic consistency of that predicted subsystem.

However (7) gives a precise error transfer for any candidate one can obtain. Suppose some actual checked parity-row set (built from predicted structure) is used to construct a binary candidate on the actual physical labels involved, extending missing true guard labels arbitrarily when analyzing. Let q_pred residual among checked ACTUAL rows; let m_row count TRUE guard owner rows not checked accurately (missing or altered physical incidence lists). Then true guard residual at most q_pred+m_row (spurious checked rows nonnegative charge, harmless). Suppose further q_pin among actual proposed pin IDs not zero, and m_pin #true external pad IDs not correctly included among checked pins. Then true external pad errors <=q_pin+m_pin. All counts on distinct physical IDs; if a predicted row uses an altered/omitted coordinate list, explicitly pay that actual row in m_row rather than treating it as checked. Applying (7),

    true guard Hamming error
       <= C_lin(q_pred+m_row)
          +(1+2C_lin)(q_pin+m_pin).

This is a conditional near backfill certificate with actual physical owners, applicable regardless of candidate generative method. In particular if the approximate predicted linear system HAPPENS to be consistent, exact Gaussian solution (even underdetermined) with arbitrarily filled missing labels has q_pred=q_pin=0, hence close to true guard word when true missing/mismeasured sets small. If observed system inconsistent, report UNKNOWN or seek a separate verified repair; no automatic acquisition inferred. Approximate raw classifier gives small global owner/type disagreement on its constructed family, but exact solvability of those noisy predicates not guaranteed here. Full native Boolean source chart reconstruction/backfill still requires actual mode and shared incidence handling and source solution. No general B2 parser, noisy linear optimization result, or NP inclusion.

## 7. Summary and proof scope

Independent uniform originally typed guard random reservoir; external pad labels distinguished by actual local role; small internal selected support expansion >.6 h by degree3 rather than mixed .4; large pinned parity entropy via strict Jensen at zero external fraction; separated repair plus actual selected-component tree counting gives ALL-word parity residual transport. Exact GF2 uniqueness on the TRUE isolated guard+external-pin chart and actual Gaussian owner/pad role recovery. Constants fixed (may depend on J and epsilon), polynomial-tail/exponential original probabilistic events as stated, union via prior typed construction with sufficiently large L. No new numerical stock run, no unsupported ranklight e=0 claim for full physical matrix.
