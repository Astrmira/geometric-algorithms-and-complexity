# Actual profile-specific minimum separating field proof and optimal common physical-load LP

NAV, 2026-12-27. Complement to joint cross-field local affine/integer projection closure, certificate-carrying robust loads, linked residual owner lower DP, and modular proof ensemble optimization. This acquires best direct algebraic proof alternatives for EACH forbidden local Boolean profile without enumerating all candidate target normal vectors. Exact field proof support and robust local load optimization conditional on measured subgroup width/minproof oracle. Also exact weighted absolute real-coefficient proof oracle. No arbitrary noisy word assumed in exact chart; no generic small load, physical fixed gap or NP solver. No new raw run.

## 1. Direct separating profile proof: normalized (0,1) augmented target over a field

Actual physical equations A x=b, proper exact-one native rows (or any verified original linear equations whose residuals charged to true physical owners). Let I a bounded actual material scope and s∈{0,1}^I. Substitute these true bits into actual equations, leaving O coordinates:

`A_O x_O = b'_s := b−A_I s.`

Over a FIELD F (or Q/R), if this pinned affine system is infeasible, linear algebra gives a row coefficient vector u with

`A_O^T u=0,quad (b'_s)^T u≠0.`

Because nonzero field scalar invertible, normalize (b'_s)^T u=1, support unchanged. Conversely such normalized combination certifies that the pinned system has no field extension. This is exactly augmented target (0,1) in the row span of the actual substituted matrix. It automatically chooses a separating local normal ell=A_I^T u; no enumeration of all possible ell on I, no independently fabricated proof row. For a *composite modulus* nonzero rhs need not be a unit, so normalization to1 is NOT valid in general; handle allowed nonzero target residues explicitly with integer proof or measured group oracle, not this field normalization assertion.

For ANY actual physical word x whose profile equals s (including nonodd/illegal words), let actual integer physical residual e=A x−b. Over chosen field, these rows are substituted residuals. Hence

`u^T e=u^T (A_O x_O-b'_s)=-1
eq0.`

At least one actual owner with u_r≠0 must fail physically. Its support proves event indicator 1[x_I=s]≤Σ_{r:u_r≠0} d_r(x) for arbitrary true words. This is profile-specific algebraic implication, not a global true target chart or chosen target-protecting branch assumption. Actual physical rows used once regardless coefficient multiplicity or how many derived relations.

### Exact minimum support oracle for forbidden s

Given nonnegative rational physical row prices y, the minimum-price normalized separating proof over F is

`min Σ_{r:u_r≠0} y_r subject to A_O^T u=0, (b'_s)^T u=1.`

As in previous owner-modular proof DP, each actual row gives cyclic/field-line options coefficient a∈F with signature a(A_{r,O},(b'_s)_r), cost0 if a0, y_r otherwise. Search exact sum target (0,1) in augmented coefficient group. Total group DP or exact subgroup-intersection tree DP on actual row owners, with exact cost/backfill; each leaf nonzero feasible signature corresponds to coefficient by actual field linear equation (no need enumerate entire huge field if measured interface small). Returned proof coefficient vector checked on actual substituted rows. Conditional 2^{O(w)} poly(bit input) for measured interface log group width w; arbitrary field size appears via exact operations and measured states, not brute list of all local normals. For small fixed field one may use separately proved row-feedback tree oracle with actual augmented RHS sum tracking. The earlier field-size-independent NORMAL-only forest oracle is not automatically full oracle after pin substitution because b'_s varies by row; do retain augmented target.

If several finite fields or moduli have proved profile infeasible, they give alternative valid physical support certificates for this SAME profile. Optimize min weighted proof across those alternatives. If a field extension exists, no normalized separating combination there; do not manufacture one. If integer projection infeasible but all selected prime fields feasible, use actual prime-power/composite Smith nonmembership proofs per earlier theorem; this field-normalization method alone may not detect them.

## 2. Real coefficient-charge alternative (exact weighted L1 LP)

For a forbidden profile s with genuinely infeasible rational/real affine extension, normalize the same real combination u. Let B_{r,s} be a true upper bound on |e_r(x)| for binary actual x of that pinned profile; compute from actual row support and fixed bits (universal 2 suffices for positive ternary exact-one). Since e_r=0 on good physical rows,

`1 = |u^T e| ≤ Σ_r |u_r| B_{r,s} d_r(x).`

The resulting real certificate load vector is l_r=B_{r,s}|u_r|. Exact min weighted load in this family is the rational LP min Σ y_r B_{r,s}|u_r| with normalization equations above, using positive/negative slacks. This is not claimed minimum real support (l0 generally harder); it is weighted absolute coefficient certificate. If desired each load coordinate≥1 can be individually capped to1 and still valid for event indicator (if that owner dirty already≥1; otherwise unchanged), but exact min oracle here optimizes the stated uncapped L1 proof family, not that extra capped family. Real support indicator is another valid candidate if explicitly supplied.

Thus direct profile proof options can include modular support proofs and continuous real absolute-load proofs. No arbitrary near word satisfies the impossible pinned equalities; proof evaluates its actual residual instead.

## 3. Optimal common physical row-load LP across forbidden profiles

Let local property have true desired violation v(s)≥0 on each actual Boolean profile, with v(s)>0 only for profiles shown forbidden by some chosen exact affine field projection or other independently certified proof family. For each such s, let L_s be its available normalized indicator-proof load vectors l (modular supports 0/1, or real absolute load, or other supplied valid proof loads). Every l∈L_s obeys

`1[x_I=s] ≤ l·d(x)`

for ANY actual physical binary word in stated domain. Only one actual local profile is realized. Choose per-profile convex mixture of its valid proofs and a SINGLE common physical load vector L dominating the scaled mixture, not sum over mutually exclusive profiles:

```
min Σ_r c_r L_r,   fixed nonnegative rational row-load prices c_r
L≥0
Σ_{l∈L_s} alpha_{s,l}=1, alpha≥0          each v(s)>0
v(s) Σ_l alpha_{s,l} l_r ≤ L_r           every profile s and owner r.
```

If x realizes profile s, its averaged proof still valid and multiplying by v(s) gives v(x_I)≤Σ L_r d_r(x). Zero-violation profiles need no proof. This is exact robust route choice in specified proof families, not generic actual minimum row changes or best nonlinear proof.

For finite modular support families, exact LP dual is

```
max Σ_s eta_s
y_{s,r}≥0, Σ_s y_{s,r}≤c_r             each actual owner r
eta_s ≤ v(s) Σ_r y_{s,r} l_r            EVERY valid proof load l∈L_s.
```

Derive by Lagrange multipliers on per-profile loads and mixture sums: L coefficients c_r−Σ_s y_{s,r} nonnegative, alpha coefficients v(s) y_s·l−eta_s nonnegative. Strong LP duality once each required profile has a proof. For max common load instead of sum add bottleneck variable and normalized owner prices, analogous. Feasibility: choose one valid proof for each profile and max scaled per-row load. Nonnegativity and row price budgets bound dual y; any one known valid proof per profile gives finite explicit eta upper bound. Rational LP bit bounds of finite modular supports given by 0/1 columns and supplied v,c.

**Exact separation without enumerating target normals or supports.** For each profile s, solve minimum price separating proof from §1 among allowed field alternatives, with prices y_{s,r}. If its objective <eta_s/v(s), output actual proof support as violated dual inequality. Otherwise all inequalities for that profile satisfied. One exact oracle per profile/field, at most2^|I| profiles; standard exact rational LP separation yields optimum value and valid primal mixture via standard oracle LP extraction (or solve restricted generated proof columns with exact optimality certificate before claiming a recovered mixture). This is an optimal common-load acquisition in these direct field proof families. If measured subgroup widths large, not a cheap general procedure.

Contrast prior proof ensemble of MANY required predicates simultaneously: there we SUM actual expected proof loads because many predicates may be violated together. Here actual local profiles mutually exclusive, hence per-owner MAX via common L and dual budget across profiles. This is the acquisition analogue of earlier profile-dependent robust routing, not uniform global proof weighting.

### Include real absolute-load family exactly (optional)

For real infeasible profiles the available real load family {B_{r,s}|u_r|} is continuous but convexified through LP. To include it alongside discrete modular supports, assign real mixture mass beta_s≥0 and modular masses alpha with beta_s+Σ alpha=1. Use scaled real vector w_s satisfying A_O^T w_s=0, (b'_s)^T w_s=beta_s, with contribution B_{r,s}|w_{s,r}|; if beta=0 can set w=0. Convex mixtures of normalized real proofs can be replaced by averaged coefficients with no greater absolute load, so this homogenized description preserves optimal value within the absolute-load family. For an actual word of profile s, beta_s≤Σ B|w|d by same exact residual equality. Add this contribution to modular proof loads and multiply v(s). Exact LP with explicit real variables/slacks and exponentially many modular columns. Dual min over real proof alternatives is the exact L1 LP of §2, so same separation framework. Real vector coefficients rational polynomial encoding at basic solutions. No stronger support claim for this family.

If some allegedly forbidden profile has no available proved separating relation, this direct certificate acquisition fails for that profile; do not infer actual feasibility or invalidity of other nonlinear exclusion. C7's integral membership predicates with private generator coordinates need earlier sound predicate-level proof/load routing, not invented direct physical row combinations.

## 4. Actual six-row partial control inside previously verified cubic N36 completion

Use earlier frozen actual cross-field robust control:
triangle rows (u,a,b),(v,b,c),(w,c,a);
equality rows (u,p,q),(v,p,q),(w,p,q).
True boundary s=u+v+w. Each profile s0,1,2 forbidden by at least one field, s3 allowed. From actual substituted rows:
* Boundary000: triangle GF2 equations a+b=b+c=c+a=1, infeasible (sum0=1). Every proper subset of these three equations feasible; unique nonzero binary dependency uses all three. Equality rows for 000 feasible, and triangle rational/GF3 feasible (triangle matrix determinant2, 1/2 allowed), so among these given direct GF2/GF3/real proof alternatives all owner support proofs for 000 must charge the three triangle rows. This is a concrete actual normalized (0,1) row-sum certificate.
* Boundary with exactly one 1: triangle exact local word exists, but equality rows all require same p+q with differing rhs0/1, infeasible over each field/real. Any two equality rows with differing boundary bit give separating proof by subtraction. In particular unique row with bit1 must be among selected equality owners, since the other two equal rows alone feasible, and triangle variables private separate. Real normalized coefficient of that unique rhs0 equality row has abs1 (coefficient sum0 and other two rhs1 sum=1); physical row residual bound B=2 if its boundary1, so the uncapped real charge does not evade that owner. 
* Boundary with two 1s: equality again contradictory (also triangle GF2 parity inconsistent), at least these proofs available. Both groups can supply algebraic alternatives depending prices.

For v(s)=3−s, row-price objective unit sum within these SIX owners and these direct proof families, any common load must give each triangle row load≥3 from profile000 and each equality row≥2 because that row is unique bit1 in some s1 profile; real option no cheaper on required unique row, and modular support alternatives charge it. Thus total≥15. It is attained by L=3 on triangle rows and L=2 on equality rows: choose triangle proof for s0, equality differing-bit pair for s1, and either admissible proof scaled1 for s2. This is exact optimal common load in stated direct six-row proof alternatives, consistent with earlier sharp physical family inequality 3−s≤3Q_T+2Q_E. Not optimum over ALL 36 completion rows, not stronger than every nonlinear proof. Existing direct finite replay checked all256 actual partial assignments and full proper connected cubic completion exact word. No new raw run. This is a concrete profile mixture example with field-dependent cheapest proof families and actual physical support.

## 5. Scope

The field-normalized substitution oracle gives a genuine algebraic separator for each locally forbidden profile, rather than arbitrary prechosen normal. The common-load LP optimizes physical weights in those direct proof families, preserving one owner incidence and actual XOR/modulus identities. Its cost oracle conditional measured width and field encoding, and real absolute coefficient route exact rational LP. Generic global proof support may be exponential in high-girth actual inventory (previous Graph/NAV weighted mandatory tree lower), so optimum can be weak/congested. This does not contradict nonlinear local integer-hull proof loads, which can combine owner predicates differently. No universal low-load acquisition, fixed-gap proof, or NP inclusion claimed.
