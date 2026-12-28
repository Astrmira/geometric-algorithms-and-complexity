# Actual rank-one response coefficients: easy 2SAT, same-difference hard groups, and rare-mode legal near witnesses

C3/Graph/B4, 2026-12-28. Pure actual-row structural algorithm, no data. Builds on the symbolic response coefficient saturation, the fixed-function row linearization, and the new graded-projective overlapping quadratic annihilator theorem. Main point: a measured small response coefficient projection gives an explicit local classification of the residual ternary constraints. Hard rows share a single response-difference function and are active only on its support. Measured mode selection, including quadratic Gauss counts for rare product guards, can pay active physical rows instead of the total hard bank. Ordinary 2SAT, previous B4/C4 quadratic joint-profile counting and conditional-expectation tools, and prior actual legal parity trim credited.

## 1. Coefficient-side exact propagation on actual rows

Fix an actual proper square cubic incidence matrix A, with N materials and N distinct three-material rows, and a nonempty full binary affine template evaluation cube H. Parameterize H by d independent coordinate bits η. The prescribed template readouts are fixed affine Boolean functions there. We seek a universal exact response in the measured feature class of all degree≤r squarefree Boolean functions on H, meaning material response functions f_i(η) which make every actual integer-one row exact for every η and fix the prescribed template functions. For fixed degree r, formal coefficient arrays have polynomial dimension O(N d^r) (use the explicit monomial encoding dimension when d or r is small). No generic existence of such a response is claimed.

Begin with the unknown coefficient vectors for all material functions. Fix the template readouts. Impose for EVERY actual row (i,j,k) the parity function identity

    f_i+f_j+f_k=1

over GF(2), a linear system on coefficients. This guarantees that a candidate full response word at every mode is an actual odd word, though not necessarily integer-one. On the full raw all-one odd chart, material IDs with equal actual homogeneous normal have identical bits in every odd word (same all-one offset). Thus these parity identities alone entail equality of their response functions. One may explicitly merge exactly these verified equal-bit material classes, or keep distinct physical variables with the linear equalities. A zero-normal material is likewise a fixed one in that raw chart. Do NOT merge complementary readouts as if equal, or infer aliases from a supposed source grouping; signed offsets in arbitrary restricted charts need separate consistency checks. Every physical row/material occurrence remains in the tests/counts even when equal-bit variables merge.

Maintain this affine coefficient solution space L, using Gaussian elimination. For a row with a fixed material function f (projection coefficient rank zero), integer-one on every mode is precisely the parity equation f+g+h=1 and the two product identities fg=fh=0, as proved in the previous row-anchor theorem. Since f is fixed, the product equations are linear in the unknown coefficients of its partners. Impose them, solving again. This may make more response projections rank zero.

A broader exact linearization is useful before any fixed function appears. Express the current affine coefficient space by independent Boolean scalar parameters y_l, so two materials in a row have functions

    f_i(η)=a_i(η)+sum_l y_l b_(i,l)(η),
    f_j(η)=a_j(η)+sum_l y_l b_(j,l)(η),

with measured fixed degree≤r coefficient functions in η. Applying the Boolean reduction y_l²=y_l, the coefficient of y_l y_k for l<k in f_i f_j is the template function

    b_(i,l)b_(j,k) + b_(i,k)b_(j,l).

If all these functions are identically zero on H (exact squarefree coefficient test through degree 2r), the product is affine linear in the current y parameters. Its remaining coefficients are explicit (the linear coefficient for y_l includes b_(i,l)b_(j,l) from the square reduction). Then impose f_i f_j=0 as exact affine linear equations on y, by equating all its η coefficients to zero. This eliminates all overlapping-selection events for that actual pair. It includes the fixed-anchor linearization and also some cases of coupled variable coefficient functions. If the displayed quadratic terms do not vanish, this particular linear test is not invoked or treated as a guessed relaxation.

Repeat such verified tests for all actual row pairs to a fixed point, or stop earlier for the subsequent measured catalogue step. Every true universal response in the chosen degree class survives: it satisfies the initial parity/template equations and every actual pair product identity, so inductively it remains in every restricted affine space. An inconsistent system rules out such a universal response in this measured class, not arbitrary individual target modes. Each strict affine restriction reduces dimension. With fixed r the monomial products, Gaussian operations and at most the coefficient dimension number of strict drops make this a polynomial finite algebraic propagation (large but polynomial). There is no generic bound on the residual projection ranks. The method concerns response FUNCTION coefficients, not imposing an affine subspace on all original physical targets.

## 2. Complete two-map local catalogues and exact row classification

For each remaining material/equal-bit class project L to its function coefficient vector. If projection rank is zero the function is fixed. If rank one, choose both affine coefficient points and write the candidates as

    f_i(η) = f_i^0(η) + t_i d_i(η),

where t_i is a CONSTANT selector bit and d_i is a nonzero degree≤r Boolean function on H. Distinct coefficient vectors give distinct functions on the full cube. These are acquired maps, not arbitrarily guessed: any true response in the tested class belongs to this catalogue at every such material. If a full exact solver is attempted below, require all projections at most one. For the near variant, pay every actual row incident to any class with higher projection rank (union of physical owner IDs, not number of classes) and give those classes arbitrary Boolean response functions, respecting template constants if present. Only the retained rows now considered have measured local catalogues.

Independently choosing maps may fail the original global affine coefficient constraints. This causes no hidden consistency flaw in the EXACT actual-row synthesis: if the selected maps make every actual row integer-one at every mode and fix the template, they form a true response in the original degree class, and hence by the invariant belonged to L. Actual odd/global phase consistency follows from those row identities. There is no need to impose artificial extra selector XOR equations from the intermediate L projection. In the PAID case they need not be in L after dropping constraints, but verified physical retained-row and legal output tests remain valid. Additional unrelated target restrictions on an arbitrary non-raw chart would require separate verification.

For each retained row enumerate its at most eight selector assignments, using the actual occurrence identities (if a raw equal-bit class repeats within a row its selector is the SAME bit). A candidate tuple is allowed iff it is exact-one at EVERY η∈H. This is checked by Boolean coefficient identities: the three functions sum to 1 over GF(2) and their three pairwise products are zero. Degree≤2r coefficient tests suffice on the full cube without enumerating its modes.

A row with at most two distinct unknown selectors has an arbitrary binary/unary finite relation and is exactly 2CNF-definable by forbidding every disallowed assignment. A template/fixed-only row is checked directly. An empty allowed relation means the retained response bank is infeasible (unless the row is explicitly paid).

For a row with three distinct rank-one selectors, let its three nonzero difference functions be d_1,d_2,d_3. The parity identity for the selected functions is one affine equation in their function space,

    t_1 d_1 + t_2 d_2 + t_3 d_3
       = 1+f_1^0+f_2^0+f_3^0.

If the span of the three difference functions has rank at least two, the possible selector solutions form an affine set of dimension at most one. Hence the true exact row relation has at most TWO allowed tuples after the pointwise pair-product tests. This is 2CNF-definable in the same way as the preceding affine-anchor theorem: singleton fixes all bits; two tuples fix common coordinates and tie the differing coordinates by equality/complement of one distinguished differing bit. The empty case is recognized. No extra affine consistency is presumed without actual tests.

The only remaining case of span rank one has

    d_1=d_2=d_3=d≠0

as Boolean functions (over GF(2) all nonzero scalars are one). On any mode where d=1, the exact row requires selectors t to belong to the translate

    E + (f_1^0(η),f_2^0(η),f_3^0(η)),
    E={100,010,001}.

Thus the universal allowed relation has size at most three. Modes where d=0 do not constrain selectors; either their base tuple is already integer-one or the universal relation is empty. For nonempty relation of size at most two, again use 2CNF.

Call a row **hard** only in the precise remaining case: three distinct selectors, identical nonzero difference function d, and its UNIVERSALLY allowed set has size exactly three. Then the intersection of the above three-element translated sets over all d=1 modes must equal every individual set. The translation stabilizer of E is trivial: any nonzero binary translation pairs off all points of a translation-invariant subset, which cannot have odd size three. Hence the base triple is constant across the entire support {η:d(η)=1}. The hard selector relation is therefore precisely a single signed exact-one menu E+b with a fixed triple b. For a given material class in several hard rows with the same d, its base function value on this same support is unique, so its sign is consistent across those rows. Gauge each corresponding selector by this base bit if desired.

This proves a structural decomposition of the exact measured bank:

* ordinary 2SAT factors for all easy rows;
* genuine signed exact-one ternary rows only WITHIN groups of material classes with the SAME response-difference function d, with consistent material signs within each hard group.

They retain the actual proper physical row occurrences (or fewer distinct selector classes already treated as easy). If equal-bit material IDs were merged, a selector class may have many physical incidences even though each physical material is cubic; no subcubic quotient-degree claim. There may be 2SAT couplings between groups, so group decomposition alone is not a generic solver. A measured small width, small residual hard set, or another separately verified backend may solve the exact hard problem. We do not claim arbitrary signed exact-one becomes 2SAT merely from rank-one map projections.

## 3. Active hard-row mass, actual legal defect, and mode search

Let P be the paid set of actual rows not processed by the two-map test (e.g. those incident to a higher-rank projection); count |P| with physical multiplicity once each. Solve the conjunction of EASY 2SAT factors, deliberately dropping the hard row factors for this relaxed synthesis. A true universal response in the chosen degree class, if one exists, supplies a feasible easy selector assignment via the acquired maps. Infeasibility of the easy subsystem precludes such a response under the stated measured setup; feasibility alone need not supply a universal solution.

A hard row with difference d is automatically exact on EVERY mode where d(η)=0, for ANY selector assignment: all three bits there equal their fixed base functions, and the nonempty verified universal relation implies this base row was exact on each such mode. Therefore one need not pay the entire hard bank at a selected mode. Group the hard actual row IDs by their identical function d, with weight w_d equal to the actual number of such rows. At any mode η, after any satisfying choice of easy selectors, the number of rows which may fail is at most

    B(η) = |P| + sum_d w_d * d(η).                    (2)

The hard rows of inactive groups d=0 remain exact regardless of how their unresolved ternary selector constraints were handled. Active groups may also satisfy some rows; (2) is a rigorous upper bound, not an equality assertion.

Choose a mode minimizing the measured active mass (by full enumeration if d=O(log N) or O(log² N), or the quadratic/profile/expectation methods below). Reconstruct the Boolean word and directly check every physical row. For its potentially failing rows let n_j be the number with selected count j, j=0,1,2,3. All other rows have count one. Its raw parity defect is D_0=n_0+n_2 and, by actual cubic degree counting,

    3W−N = −n_0+n_2+2 n_3.

Assume N divisible by three, as in the native target promise. If W≤N/3 this word is legal and D_0≤B(η). Otherwise delete any W−N/3 selected physical materials, toggling at most three row parities per deletion. The resulting legal actual word has

    D <= D_0 + 3(W−N/3)
       = 2(n_2+n_3) <= 2 B(η).

This is the established parity degree-count/trim bound for actual paid rows, now with a MODE-DEPENDENT hard charge. All retained identities, physical weight and final parity defects are verified; arbitrary legal deleting may change template bits but the goal here is a legal near word on the original physical promise, not preservation of a universal response after trim. A witnessed 2B(η)<δN excludes a promised fixed-gap NO whose every legal word has D≥δN. No other infeasibility inference follows from failing this near test.

In particular if P is empty and all hard difference functions share a zero evaluation, an easy 2SAT solution at that mode is a genuine exact word, without solving ANY of the hard ternary groups. This is useful even if the sought whole universal response does not exist; the mode's true physical word is checked independently. A simple abstract local pattern with one template bit a illustrates the classification: f_1=1+a+t_1 a, f_2=t_2 a, f_3=t_3 a. The universal relation on t is the full three onehot tuples (active at a=1), while at a=0 the row is (1,0,0) for every selector. It is a genuine hard row but free on its inactive mode.

There is an important method boundary: if the template cube is a singleton (or all unknown maps are constant), each material response projection is already at most rank one as a scalar function, so arbitrary unresolved actual exact-one rows can remain with common nonzero constant difference d=1. They are active at every mode and the classification does not solve them. Thus rank-one response coefficients in isolation do not give a generic easy or negligible-hard-mass theorem.

## 4. Exact quadratic activation profiles and measured nonlinear control functions

When the hard-group difference functions themselves have degree≤2, acquire an actual GF(2) basis b_1,...,b_k of their function span by coefficient Gaussian elimination. Each difference is an explicitly known linear functional of the profile b(η)=(b_1(η),...,b_k(η)). The earlier B4/C4 joint quadratic profile backend gives exact counts of template modes with every profile y∈GF(2)^k, even when d is large:

    count(y) = 2^(−k) sum_(λ∈GF(2)^k) (-1)^(λ·y)
                   sum_(η∈GF(2)^d) (-1)^(sum_j λ_j b_j(η)).

This is binary character orthogonality. Each inner sum is a quadratic Gauss sum computed exactly by Gaussian symplectic normal form: after absorbing paired linear terms, a nonzero radical linear term yields zero, otherwise the sum is a sign times 2^(d−r) for polar half-rank r. All profile counts are exact integers by Walsh inversion, with O(d+k) bit lengths for counts and sums; compute all inner sums and fast Walsh transform in 2^k polynomial work. Enumerate feasible profiles (positive counts), evaluate the actual weighted active mass, and choose its minimum. Obtain a real mode with that profile by successively fixing template coordinate bits, recomputing the chosen profile's Gauss count on the restricted affine cube and retaining a branch with positive count. This is exact self-reduction, at most d such factor-two decisions with 2^k polynomial work each. When k=O(log N) and d is polynomially encoded this is deterministic polynomial; k=O(log² N) gives quasipolynomial. No generic small generator rank.

More broadly the difference functions may be nonlinear (degree four or higher) but each may be a VERIFIED Boolean function of a common bank of k actual quadratic generators. If d(η)=F_d(b(η)) is certified as an identity (e.g. explicit small polynomial composition from acquired anchor functions with squarefree coefficient equality), use the same feasible quadratic profile counts, evaluating the known F_d at each candidate profile. This does not assume the F_d are affine and does not infer functional dependence from coincidental few evaluations. Verification/evaluation cost of the supplied function expressions must itself be measured. One may use a captured subset of groups with such a representation, paying the total physical weight of the unrepresented groups. Exact profile optimization is then on the captured activation objective only. Prior quadratic profile counting/weighted energy methods are credited; the new use is the structural hard-group same-difference charge (2).

## 5. Rare product guards from overlapping high-rank anchors, and per-group Gauss conditional expectation

The projective-pencil low-degree common annihilator theorem gives a structural source of rare activation functions without a small GLOBAL quadratic generator span. Let the degree cap be s=2b. Suppose a response coefficient class is constrained by b fixed acquired quadratic anchor functions f_1,...,f_b via actual exact rows: when any anchor is one its material bit must be zero. If two candidate responses obey these constraints, their difference d is annihilated by every f_j. Suppose the joint many-operator uniform pencil hypothesis has been verified for these quadratic top forms, namely every nonzero combination over the algebraic closure has polar half-rank>s (use the separate Graph/C3 many-operator induction extending the univariate P¹ pair lemma). Then the exact common degree≤s annihilator is

    [product_j (1+f_j)] P_(s−2b)
        = span { D },      D=product_j (1+f_j).

Consequently a nonzero response-difference function coming from these verified constraints is precisely the actual guard D. In particular a hard group sharing this difference is active only when all b anchor functions vanish, not on arbitrary half of modes. Even one verified representation of that shared d suffices to charge the whole group by its support. Hard rows may include mixed offset+d catalogue materials; it is NOT assumed that every member of the group separately has all these anchor rows.

This has a quantitative exact support estimate. Suppose every nonzero binary linear combination of the b anchors has polar half-rank at least R (the full pencil premise above in particular gives R>s). The quadratic Gauss magnitude bound gives |E[(-1)^(sum λ_j f_j)]|≤2^(−R) for every λ≠0, including the balanced/zero cases. Hence

    Pr[D=1] = Pr[f_1=...=f_b=0]
            = 2^(−b) sum_(λ∈GF(2)^b) E[(-1)^(sum λ_j f_j)]
            <= 2^(−b) + (1−2^(−b)) 2^(−R).         (3)

This is an actual Boolean mode probability under the uniform affine template cube. The full pencil rank is used to ACQUIRE the product form via its annihilator theorem; once the product form is independently verified, the weaker measured binary-combination rank suffices for (3).

For MANY such hard groups their respective local quadratic anchor families need not have low joint span. If each group's difference is a verified product of b_d quadratic complement literals (or a verified Boolean function of a measured small LOCAL quadratic bank), compute its conditional activation probability under partial template coordinate assignments by the same exact per-bank quadratic profile Gauss sums. Fix η coordinate bits one at a time, choosing the branch whose sum of all physically weighted conditional group probabilities is no larger than the current one (the unconditional probability is their average). This is an exact deterministic conditional-expectation procedure, using only the local banks; it finds a mode of total represented hard mass at most

    sum_represented_groups w_d * [2^(−b_d)+(1−2^(−b_d))2^(−R_d)]

when those measured product rank bounds hold. Other supported local Boolean predicates can instead use their exact initial means. Unrepresented groups may simply be paid their full weights. Work is polynomial in the number of groups, actual template dimension and 2^max b_d (or the largest measured local quadratic profile rank); no global quadratic span cap is needed for this mean-bound method. This is the usual Gauss conditional-expectation backend, credited to prior B4/C4 work, but the rare-group support certificate comes from the new annihilator/difference structure. If the resulting paid+active bound in (2) is below δN/2, the physical legal trim gives a true near witness.

Careful actual application: in a raw cubic inventory a single physical material occurs in only three rows, so one cannot assert arbitrary many distinct one-anchor constraints around one physical ID. But an actual raw equal-bit normal class may contain many material IDs whose response functions are IDENTICAL by the full odd-phase equations. Collect fixed anchor incidences across that verified class, using all actual row ownership and multiplicity, to obtain a b-guard certificate for its common response coefficient function. The measured grouping/anchor identities, their polynomial degrees or fixed response status, and the required pencil rank/disjoint-support or other certificate must all actually be checked. No claim that such many-anchor classes exist on arbitrary high-girth inputs, or that a fixed logical compiler suppresses all private modes without its separately verified recourse. For constant b large enough relative to a chosen fixed gap, (3) can be small; physical alias occurrence is one possible reason for such b, not a general guarantee.

### Stronger pure-guard special case: exact 2SAT for the entire nonlinear response

If a class's response ITSELF is forced zero on those anchor supports (rather than only a difference), the same common annihilator theorem at s=2b gives its complete catalogue contained in {0,D}. When D is identically zero the response is fixed zero. Otherwise high-rank anchors are nonconstant and at least one has a nonempty 1-set, so D cannot be the constant one; every genuinely rank-one pure-guard catalogue has nonzero NONCONSTANT direction. Suppose all remaining unfixed material classes have such verified pure-guard catalogues (b may be obtained across the actual equal-bit incidences; template/otherwise acquired fixed maps remain fixed). Then one has an exact nonlinear analogue of the earlier affine anchor 2SAT theorem, now for degree s:

* Rows with at most two unknown selector classes give 2SAT.
* With three distinct pure-guard selectors the parity function is t_1 D_1+t_2 D_2+t_3 D_3=1. If rank of their guard-function span is one, all D_i agree in the same nonconstant function, so its span cannot contain 1 and the row is infeasible. Otherwise parity permits at most two triples and the exact universal tests give 2SAT.

Thus the whole actual-row universal synthesis is ordinary 2SAT with acquired nonlinear maps under this measured covering condition, not an arbitrary residual ternary CSP. The anchor sets can be searched within the actual known fixed-function neighbors/classes at a measured constant b (b=2 has the polynomial full pencil rank tester). The many-anchor projective certificate for larger sets must be separately supplied or verified; no generic efficient arbitrary-many uniform pencil rank search is assumed. A successful 2SAT solution is a true degree-s response, and completeness holds for true responses satisfying the actual measured fixed anchors/degree scope. This pure-guard condition is stronger than the mixed rare-hard-group theorem: a hard row cannot have all three maps pure multipliers of the same nonconstant difference guard. In the mixed case other materials may have offset+d catalogues and genuinely hard rows sharing the rare d, hence (2)–(3) remain useful.

No statement of a generic bounded projection rank, many fixed anchors, common difference zero mode, small local/global quadratic generator rank, or small actual paid mass follows. These are exact and conditional near constructive methods on the measured response geometry, not an unrestricted NP⊆QP/BPP proof.
