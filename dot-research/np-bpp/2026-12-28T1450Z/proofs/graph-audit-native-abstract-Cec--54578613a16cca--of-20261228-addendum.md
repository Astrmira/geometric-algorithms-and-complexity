# Balanced supports as sparse local-function proof banks: an exact semantic relaxation of Čech cycle search

Graph, 2026-12-28. This is a deliberately broader certificate search than the actual Čech topological cycle condition. It retains exact original-clause support and weighted fault semantics, but permits arbitrary local functions. The method is closely related to Boolean Macaulay/Nullstellensatz and local function LP proof systems; no new proof-system degree claim or literature priority claim. The structural input is a selected actual clause-support bank, obtainable for example by the rooted balanced closure acquisition. No generic small bank or universal SAT algorithm.

## 1. Fixed Čech tables versus direct semantic span

Let A be any finite bank of verified balanced deficiency1 clause subsets S, with actual variable scopes V(S). The prior GF2 and rational signed Čech constructions acquire one local facet table F_S per S, supported on the union of its bad original clause events. A genuine Čech cycle yields exact constant identity Σ z_S F_S(x)=β on the full Boolean cube. Instead of enforcing complete compressed boundary cancellation d_E z=0, one may directly verify or impose this multilinear polynomial identity: expand each supplied F_S into its unique squarefree polynomial in actual named variables, and set every nonconstant coefficient sum to zero, the constant sum to β. A resulting identity is a valid local semantic certificate even if z was not an actual topology cycle. Do not label it a Čech homology class unless the boundary equations actually hold. This relaxation contains all prior cycle choices, may allow more, and bypasses acquiring all boundary target coefficients. Computing the fixed F_S tables still uses the local Čech deletion DP.

A further exact relaxation skips even that DP. For each selected clause subset S allow an arbitrary unknown local function f_S on the Boolean cube of its actual variables V(S), with the linear constraint f_S(y)=0 whenever all clauses in S are true on y. Seek

    Σ_S f_S(x|_{V(S)}) = β for EVERY full Boolean assignment x.   (1)

Over GF2 set β=1 to certify UNSAT. Any satisfying assignment would make every local table zero, a contradiction. Over ℚ combine (1) with the weighted local charge inequalities of §3. Every previous actual Čech cycle gives a feasible such identity via f_S=z_S F_S, but converse not claimed. Here the structural bank can include other deficiencies, or indeed any verified selected clause subsets; balanced closure is a mechanical support selection rule, not a logical requirement for local identities.

To impose (1), expand each table by the ordinary subset Möbius transform, valid over any field: evaluations on characteristic vectors of subsets recover unique squarefree multilinear coefficients in the Boolean ring. The transform is linear, and actual shared variable IDs identify equal monomials across scopes. Impose all nonconstant coefficients zero. There is no global assignment enumeration; table sizes, monomial bank and equation count are polynomial in the selected bank size times 2^k if maximum actual scope size is k. If the bank was not complete, certificate soundness is unchanged; absence is UNKNOWN.

## 2. Sparse selected Boolean Macaulay bank, exact equivalence

For a proper original clause C let p_C(x) be its false-pattern indicator polynomial, the product of its falsifying bit literals (x_v or 1−x_v). Do not confuse this with the clause satisfaction indicator. It is Boolean and is 1 exactly on false patterns. Within the Boolean function ring on V(S), the space of all local functions supported on the union of false clauses of S is exactly

    Σ_{C∈S} p_C · Functions(V(S) minus V(C)).                     (2)

For inclusion from right to left each product vanishes unless C is false. Conversely, for any local table supported on that union, at each local assignment where it is nonzero choose one actual false clause C from S, and allocate the function value to that clause only. This writes the table as a sum of functions each supported on a single clause's falsifying face. On that face C's variables are fixed, so its coefficient function depends only on remaining actual variables. Multiply by p_C for exact extension by zero. This works over GF2, ℚ or any field and does not assume nonnegative allocations.

Therefore for GF2 UNSAT proof acquisition it suffices and is equivalent to use the following sparse selected Boolean Macaulay columns for every selected S:

    p_C(x) · ∏_{v∈L} x_v,    C∈S, L⊆V(S) minus V(C).

The products use disjoint variable supports, so already squarefree after expanding the at most |C| falsifying literals. Each column has at most 2^{|C|} nonzero monomial coefficients (at most eight for proper width3), and degree at most |V(S)|. Deduplicate by actual clause ID and multiplier variable subset L; if one selected scope for the same C is contained in another, its columns are already present from the larger. The column coefficient map uses the original variable IDs, not hidden local indices. Solve constant1 membership in the GF2 column span by exact Gaussian elimination. Any certificate reconstructs (1) by (2). This is exactly a support-selected Boolean polynomial identity/Nullstellensatz-style bank, not stronger in degree than the exhaustive Macaulay bank of the same scope cap. Its possible advantage is verified structural selection of relatively few actual variable supports from a balanced closure process, plus sparse columns, instead of scanning every degree-bounded multiplier or computing Čech differentials. No universal advantage shown.

For deficiency1 subsets of |S|≤k+1, |V(S)|=|S|−1≤k; hence the Boolean polynomial degree bound is k. For arbitrary other subsets uses their measured scope size. The direct table method and sparse columns are equivalent for the unweighted GF2 identity search only; maintaining owner capacities for quantitative rational lower requires additional inequalities.

## 3. Rational weighted owner LP with arbitrary local tables

For each selected S introduce unrestricted rational table values f_S(y) (zero when all S clauses true), nonnegative owner charges u_{S,C} for actual C∈S, and impose the exact global coefficient identity (1). In addition require

    f_S(y)≤Σ_{C∈S false at y}u_{S,C}       for every local y,
    Σ_{S∋C}u_{S,C}≤w_C                   for each original clause ID.

Maximize β. For every full assignment, substitute it and sum these local inequalities; the left is exactly β, the right at most its actual weighted clause-failure count. Thus the lower is valid, using no topology cycle hypothesis. The LP is finite rational, zero feasible, β bounded by the total clause weight, and all data exact. It contains the earlier signed Čech stress choices f_S=z_SF_S as a special case on the same bank. Local allocation variables a_{S,C}(y) supported on false C can be used equivalently: prescribe their sum=f_S(y), and each ≤u_{S,C}; feasibility condition at each y is exactly the displayed local inequality, allowing signed values and requiring all zero if no bad clause. One may further use the previous owner-bundle upper hierarchy to exploit cancellation across multiple scopes; full owner scope need not be small, so only measured bundles are claimed.

For direct native count-one inventories use the five mutually exclusive bad-pattern clauses per actual row. Unit weight per pattern makes weighted clause fault precisely true allword count-one row failures; any certified β transfers to legal physical parity defect D≥2β/3 by cubic weight counting. For reconstructed latent source CNF, such physical transfer requires a separately verified allword loss theorem. No source exact-NO certificate alone establishes a proportional gap.

## 4. Strict selected-bank enlargement control

Let variables x,y,z in that order and select ONLY one clause subset S consisting of the four clauses

    x;  ¬x;  (x∨y∨z);  (¬x∨¬y∨¬z).

This S is connected, balanced and has deficiency1 (four clauses on three variables). It is unsatisfiable because of the units. Its exact GF2 local Čech facet function, computed by the literal deletion/homotopy DP with the previously fixed coordinate contraction, on the eight assignments ordered by binary mask x+2y+4z is

    [1,1,1,1,0,0,0,0] = 1[z=0].

Thus the fixed-function span of just this one F_S has no nonzero constant. Also its compressed boundary is nonzero: each subset containing both ternary clauses and exactly one unit is balanced deficiency0 on the same three variables, and the one-clause deletion coefficient is 1. So the selected single generator gives no actual topology cycle. But the arbitrary local-table relaxation may choose f_S≡1 because all local assignments falsify some clause. Equivalently the sparse ideal identity p_x+p_¬x=(1−x)+x=1 holds.

This exact tiny control proves strict enlargement for a SELECTED bank, not superiority for a complete bank of all smaller supports. A standard unit contradiction solves these four clauses immediately, so no solver speed claim is implied.

## 5. Scope

The output is a verified exact coefficient identity and (for quantitative rational use) actual weighted local owner inequalities. The word ‘Čech-inspired’ describes support acquisition and motivation; without checking the full compressed boundary it is not a topological cycle proof. The broader local-function bank remains subject to the previously proved high-girth connected/metric-closed tree moment obstruction, since that argument only uses local support on failed rows and exact full-cube coefficient identity. No generic small generator bank, degree collapse or fixed-gap solver follows.
