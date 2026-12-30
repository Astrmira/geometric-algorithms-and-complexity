# Robust proof loads for actual integral lattice-hull saturation with private existential generators

**Scope.** Companion to NAV's certificate-carrying robust cross-field local saturation and C7's all-prime-power integer projection/Hermite-Smith Boolean lattice-hull closure. This handles an important domain issue: arbitrary near physical words may not admit the auxiliary integer witnesses of earlier exact necessary memberships. We do not evaluate fictitious witness residuals on such words. Actual Boolean d_r=1[original physical row r fails], Q=sum d_r. All conclusions only for truly implied memberships, not existence-only restrictions. No general small load or NP solver.

## 1. Predicate-level ownership of private generator blocks

At any finite closure step, stored expanded integer system contains original physical exact equations and earlier necessary local affine lattice memberships
```
M_j(x): x_{I_j}∈ H_j,
H_j=p_j+span_Z{v_{j,l}}.
```
Each membership is represented by equations x_{I_j}−p_j=Σ_l y_{j,l} v_{j,l}, with integer generator coordinates y_{j,l} private to that membership. The same real physical labels may of course occur in many memberships. Assume for each prior membership a proven actual all-word indicator certificate
`1[M_j(x) false] ≤ L_j·d(x)`.
Original physical equality predicate has unit owner charge. Generator equations are only an encoding of membership; their witness coordinates are not physical bits, and need not exist for arbitrary noisy x.

The key fact: for any actual physical assignment satisfying an entire collection of these membership predicates, one can choose a joint integer extension for ALL their private generator equation blocks simultaneously. Indeed each block has its own distinct generator coordinates and its physical x is fixed. This remains true even when physical scopes overlap. Thus an exact algebraic contradiction using selected equations of those blocks is a true implication from the corresponding whole memberships and selected original physical equations. If the initial user-supplied integer system has shared existential variables, one must instead regard that shared-existential extension as one charged predicate (or separately verify joint witness compatibility); do not assume independent witnesses for overlapping auxiliary systems.

## 2. Exact SNF nonmembership certificate for each forbidden local profile

At a chosen physical scope I with a fixed binary profile s, substitute these genuine physical bits into the entire current expanded integer equality system, giving C z=b_s over remaining physical integer coordinates and generator integers. If the integer extension test fails, a standard exact Smith certificate is a row of the unimodular transformation U for UCV diagonal:
* either a rank-zero transformed row with zero coefficient on all free variables and nonzero transformed rhs;
* or a row whose free-variable coefficients are all divisible by its nonzero invariant d_i but transformed rhs is not divisible by |d_i|.

Both prove the actual pinned integer system infeasible. This proof is an explicit integral linear combination of its stored equations. Record the original physical owner rows with nonzero used coefficient and the indices of every private membership equation block with at least one used row. A membership block charged ONCE, not once per used generator equality, and not by guessing values of nonexistent y for an invalid membership.

For ANY physical Boolean x with x_I=s, if all selected original physical equations and all selected membership predicates held at x, choose the private generator witnesses jointly as above. Those selected equality equations would hold, contradicting the exact SNF row certificate. Hence at least one of these selected charged predicates fails on x. Event indicator bound:

```
1[x_I=s] ≤ sum_{actual original owner r in proof} d_r(x)
             + sum_{prior membership j in proof} 1[M_j(x) false]
         ≤ Gamma_s·d(x)
```

for every physical x (if profile not s left 0). Instead of summing loads one may use union of actual proof supports to avoid repeated physical owners. This is a true support implication for each forbidden profile; no statement that all its premises simultaneously fail, no arbitrary choice of generator witnesses when membership false. Alternative SNF proof combinations or equivalent verified integer projection obstructions may give different Gamma_s; each separately valid.

## 3. Transfer to exact local integer hull update with profile routing

Let P_I be the full menu of actual local Boolean bit patterns admitting an integer extension, as in C7's exact common-system projection test. Its integer affine hull H(P_I) contains every admitted pattern and may contain additional cube points. On adding necessary membership M_new(x):x_I∈H(P_I), each Boolean profile s outside H(P_I) is NOT in P_I. Thus its exact failed integer-extension certificate from §2 is available. For any binary x violating the new membership, its one actual profile s is among those forbidden profiles, so the above charge applies. Profiles in the hull need no proof or charge.

A valid physical load is componentwise maximum of one certified Gamma_s per excluded Boolean profile, not sum over mutually exclusive profiles. In binary support form even simpler: take union of chosen actual supports across excluded profiles, each physical row charged at most once. If multiple alternative Gamma_s^a available for a given profile, choose exact nonnegative route weights rho_{s,a}≥0, sum_a rho_{s,a}=1, and a common row load L≥0 with

`sum_a rho_{s,a} Gamma_s^a(r) ≤ L(r) for every excluded profile s and owner r.`

Minimize any fixed weighted/max load objective by rational LP. This is valid because each Gamma_s^a independently proves event indicator≤Gamma_s^a·d, and actual x activates only one profile. Do NOT treat individual premise violations in a failed-extension proof as all simultaneously one; only their disjunction was proved. The more general profile-dependent premise-routing LP on known local actual premises from the main theorem remains valid when those premise violation functions really determined by s. Here whole failed-extension certificate is the route option.

If P_I is empty, every actual Boolean profile has a verified failed-extension certificate. Routing all profiles yields constant 1≤L·d, a genuine actual all-word lower. Multiple such contradiction certificates may be packed under per-physical-row capacities. Finite robust load may be very weak or congested; do not infer fixed positive gap solely from contradiction.

## 4. Complexity and bit lengths

C7's exact integer-affine hull acquisition has a finite menu-loss iteration bound and polynomial-bit Smith/Hermite tests on explicitly accumulated private generator equality system. This certificate protocol adds:
* record one failed SNF transformed-row proof per forbidden actual binary profile (at most2^|I|), with exact actual stored equation provenance;
* union physical supports or combine one scalar load vector per proof, rowwise max between mutually exclusive excluded profiles, optionally solve above finite route LP.

No factorization of Smith invariants, enumeration of primes, or assignment to nonexistent private generators on noisy words. Proof indicators do not need large Smith coefficients as multipliers: any algebraically impossible pinned subset is impossible if all its used premise predicates hold, irrespective of coefficient magnitudes. Binary owner supports remain bounded by physical owner count and union never increases any owner's coefficient above1 for a single certificate. Quantitative nonbinary loads can be conservatively rounded upward or capped as in main robust theorem. For fixed local arity, finite exact certificate-carrying closure polynomial in size of the chosen exact acquisition and its local profiles; quasipolynomial local scope enumeration conditional on C7's stated arity bound. No generic full binary decision or uniform small row loads.

This resolves robust accounting for all-prime projection through private existential generator constraints, without claiming those generators are physical bits or that an arbitrary near word extends to the evolving exact target lattice.
