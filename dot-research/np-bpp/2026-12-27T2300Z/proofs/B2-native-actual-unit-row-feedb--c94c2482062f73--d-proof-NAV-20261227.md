# Actual unit-row feedback forest: exact ALL-PRIME integer profile exclusion support via determinant-bounded torsion and composite coefficient DP

NAV, 2026-12-27. A constructive integer certificate bridge combining C7's exact all-prime integral affine projection/Hermite-Smith membership with NAV's actual row-feedback proof oracle. On a measured row-feedback structural class, compute EXACT minimum physical owner weight of a row subset whose integer affine system has no extension of a fixed local Boolean profile, with genuine modular contradiction witness; no assumption only GF2/GF3 suffices, no factoring of Smith invariants needed. This supplies an all-prime direct proof oracle to robust profile load acquisition. Scope original actual physical row bank or properly verified analogous bounded-unit-row system, not automatically arbitrary expanded existential generator membership blocks. No generic small feedback number, no physical SAT solver, no new stock search.

## 1. Actual determinant bound from row-feedback modulator

Consider actual row system A x=b, each row at most d nonzero entries, each ±1 (native d=3, all+1,b_r=1). Fix actual Boolean profile s on physical scope I and substitute; remaining matrix C=A_O, rhs b'=b−A_I s. Physical row owner IDs and weights preserved. Any row subset of this system inherits all original coefficient incidence restrictions.

Assume measured actual row feedback set D of w row vertices such that deleting those rows from original allowed-bank bipartite incidence graph leaves forest. Deleting columns or more rows after profile substitution preserves this property. All determinants of square submatrices of forest incidence coefficient matrix have absolute value≤1: determinant terms are perfect matchings in the corresponding bipartite support graph, and a forest has at most one perfect matching (two distinct ones would have symmetric-difference alternating cycle). With ±1 coefficients, if a term exists its absolute value1. This applies also to rectangular matrix minors, empty determinant1.

Take any square minor of C, including any actual row subset. It uses at most w removed/modulator rows. Sequential Laplace expand along those rows; each has at most d nonzero ±1 entries in the minor, so at most d^w terms, each residual forest minor absolute≤1. Thus uniform bound

`|every square minor of C| ≤ D0:=d^w.`

For augmented [C,b'], let B=max(1,max_r |b'_r|) (native fixed profile B≤2). A minor not using rhs already bound D0. If it includes the rhs column, expand first along that column: at most n+1 terms if n is number of original physical variables, coefficients ≤B, remaining C minors bound D0. Therefore

`|every square minor of [C,b']| ≤ K:=(n+1) B D0,`

uniform over every actual row subset and any pinned profile (use common native B=2 if desired). No generic determinant claim outside measured feedback forest; no arbitrary real coefficient cancellation assumed. Matrices after variable pins may have rows with no remaining variables; determinant arguments and later DP naturally permit them.

## 2. Finite complete modulus bank detects integer infeasibility of EVERY subset

Choose one prime p>K and p≤2K (Bertrand's postulate, K≥2 here; handle tiny empty matrices directly). Determine by deterministic primality tests scanning this explicit interval; even brute trial division gives time polynomial in numerical K and log p, within stated parameter complexity. No factoring of Smith invariants. Use modulus bank {2,3,...,D0} (empty if D0=1) plus this single p. Every modulus contributes only actual direct modular contradiction proofs. We claim this is complete for detecting integer infeasibility of ANY subset S of the actual rows after local profile substitution.

**Rationally infeasible subsystem.** Let r=rank_Q C_S, then augmented rank [C_S,b'_S] higher (exactly r+1 for one rhs column). Because p>K exceeds absolute value of every nonzero minor of both matrices, each nonzero minor remains nonzero modulo p and exact zeros stay zero. Thus rational ranks of both preserved modulo this one common p, for ALL row subsets. Subsystem infeasible over F_p. Linear algebra supplies row combination u with u^T C_S=0, u^T b'_S≠0 mod p (may normalize to1 because field). This is true direct modular contradiction with support contained in S.

**Rationally feasible but integrally infeasible.** Smith normal form U C_S V has r nonzero integer diagonal invariants d_i, U,V unimodular. Rational feasibility gives zero transformed rhs in trailing rows. Integer infeasibility implies some d_i>1 does not divide corresponding transformed rhs, taking sign absolute. The product of nonzero Smith invariants equals gcd of nonzero rank minors, hence ≤D0 by §1 (each individual d_i ≤D0). Take modulus m=d_i, which belongs to tested bank. The ith row u of U has u^T C_S V all zero modulo d_i; V invertible over this composite modulus, so u^T C_S=0 mod m, but u^T b'_S nonzero mod m. Genuine contradiction support contained in S. No need to factor d_i, no need normalize nonunit rhs residue. Equally could pick suitable prime-power divisor, but enumerate all small moduli for simplicity.

Any such modular contradiction implies no integer extension of that support subsystem, since integral solution reduces modulo m. Thus complete two-way detection at subset level, not a false inference from separately assembled field relaxations. It is specific to this measured minor bound; in arbitrary integer systems all-prime-power SNF still exact but small complete modulus bank need not exist.

## 3. Exact equality of minimum physical support objectives

For nonnegative rational actual owner prices y_r, define

`OPT_Z = min {Σ_{r∈S} y_r : actual pinned subsystem C_S z=b'_S has no integer solution}.`

If every subsystem feasible, +infinity (in particular if full system feasible). Let OPT_mod be min over our finite complete modulus bank of the cheapest coefficient vector u over Z/m satisfying

`Σ_r u_r C_r = 0,quad Σ_r u_r b'_r ≠0   (mod m),`

charging y_r once when u_r nonzero. A genuine proof coefficient vector defines actual support subsystem and shows integer infeasibility, hence its cost≥OPT_Z. Conversely any integer-infeasible subsystem attaining OPT_Z has a modular contradiction in this bank by §2 with support contained in it; that cost≤OPT_Z. Thus EXACT equality including infinite case. Nonnegative prices needed for subset comparison. No proof supports inferred from mere absence of physical Boolean word: these are integer extension contradictions of physical row subcollections. They are a stronger condition than Boolean infeasibility for a subset, and may not exist even when overall physical Boolean exact target impossible.

For actual Boolean profile x_I=s, any such proof means every actual word of profile violates at least one row in its support; keep actual owner IDs. This is exactly the all-prime direct profile exclusion proof family whose min-weight oracle the previous common physical-load LP could use. True integer-SNF-derived local hull membership certificates using added private generator blocks are separate: this theorem optimizes owner costs on the present actual unit-row bank. If extending to grouped nonphysical memberships, need explicit owner accounting and determinant/feedback assumptions for their encoding; not asserted automatically.

## 4. Exact composite-modulus coefficient forest DP including transformed RHS

For EACH tested modulus m (not necessarily prime), solve the preceding minimization by exact finite additive tree DP. This differs from large-field symbolic normal-only parameter oracle: here numerical m bounded by measured parameters, so enumerate modulator coefficients to fully track augmented residual. No division/inversion or normalization of nonzero composite rhs.

Enumerate the m^w choices of actual removed physical row coefficients theta_r∈Z/m. Add their actual support price (once per nonzero coefficient) and their actual rhs contribution t_D=Σ_{r∈D} theta_r b'_r mod m. Remaining physical incidence forest as verified. Each material equation requires sum of remaining incident row coefficients equal negative of already assigned modulator contributions on that material (since target normal zero; use actual ±1 signs where present). Isolated material requires this effective residue zero.

Root each tree component (row or material). Every remaining row variable a∈Z/m shared across its actual incident material equations; unary support cost y_r if a≠0, zero otherwise. At a row vertex message to parent material stores conditional coefficient a and cumulative augmented rhs residue t in its owned subtree (including its own a b'_r). Combine child material messages with same row coefficient a, add their cumulative residues plus own contribution, sum their min costs plus own support price. At material message to parent row with its fixed parent coeff a, enumerate child row coefficients (at most2 for nonroot material of actual degree≤3), enforce actual additive material equation (with coefficient signs), combine their cumulative rhs residues additively and minimize sum actual row costs. At root material at most3 child coefficients; at root row choose its coefficient; no omitted material equation. Isolated row with no remaining material incidences is valid coefficient variable affecting only its augmented rhs contribution/support cost; DP leaf handles. Each tree component delivers exact min cost per cumulative rhs residue. Combine component residue profiles by standard cyclic group convolution and add t_D. Require final total rhs residue any NONZERO value, not necessarily1.

Inductive exactness: conditional on parent coefficient, child subtrees are actual disjoint row-variable sets, their only shared material equation handled at merge; augmented residue fully summarizes additive rhs contribution. Every genuine coefficient vector maps to a feasible tree choice, conversely every stored candidate yields complete coefficient vector satisfying all remaining physical material constraints and exact augmented residue. Added removed rows already accounted. Recover actual coefficient proof with predecessor pointers, combine original physical owner list, and verify its full modular normal zero and nonzero rhs directly. This is a real algebraic proof, not a hypothetical actual word nor relaxed signature error representation.

Finite state cost polynomial in m and actual forest size (constant degree; naive polynomial m loops suffice) with exact rational prices. Total per modulus m^w·poly(m,n,input bits). This works over Z/m including composite zero divisors because operations only addition and exact modular equality; no symbolic composite-ring parameter-arrangement assumption. For ±1 physical coefficients signs adjust material relation without changing bound; higher row degree d constant changes exponent polynomial degree accordingly.

## 5. Complexity and robust proof acquisition consequence

For native B≤2,d=3, max tested modulus ≤2(n+1)B 3^w, number≤3^w+1. Runtime including large-prime search and all composite coefficient forest DPs bounded by

    (n B d^w)^{O(w+1)} poly(original input bit length),

with fixed d and actual degree bounds. For native w=O(log n) this is deterministic n^{O(log n)} time, w constant polynomial. General B large numeric may yield pseudopolynomial dependence; scope B bounded/polynomial as actual Boolean profile RHS. w measured/verified from original allowed-bank graph; full connected square cubic incidence feedback row number at least(N+1)/2 by cyclomatic count, so no universal small w or general NP inclusion. One can find a proposed row-only modulator by exhaustive actual subsets of size≤w, N^{O(w)}, within these conditional bounds, or use known exact feedback set algorithm. Restricting proof bank can raise optimum; then returned proof remains valid but restricted optimum not lower over all original possible proofs.

In particular C7's integral local projection forbids a Boolean profile exactly when physical stored integer system has no extension. For original actual row subsystem under above structure, the minimum support direct all-prime exclusion certificate is now an exact price oracle. Feed to previous profile-specific common robust owner-load LP: each forbidden profile has valid modular proof alternatives, weight by actual row prices, exact min support separation, choose simultaneous optimal physical load across profiles. No need to compromise by selecting GF2/GF3 only, or enumerate huge unknown Smith invariant. If prior closure uses new private integer membership equations, robust load routing must charge those predicates as proved in separate addendum; the present owner-price oracle is exact on actual unit-row bank and not automatically exact over arbitrary expanded shared auxiliary systems.

No specific prime-square physical witness claimed here. C7 independently owns integral local lattice-hull acquisition and its finite termination. This new bridge gives exact minimum OWNER support for integrally impossible physical profile via parameter-bounded complete finite modulus bank and genuine forest coefficient proof, with robust all-word implications on that profile. No general solver or fixed-gap lower.
