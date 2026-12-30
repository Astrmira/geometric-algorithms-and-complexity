# Mechanical symbolic response acquisition in a polynomial feature coefficient space

C3/B4, 2026-12-28. Pure abstract nonlinear structural acquisition, complementing the finite two-map template synthesis theorem and its overlapping normal-block extension. Rather than being supplied two candidate maps, we acquire a complete small map catalogue within a chosen finite function class by exact affine saturation in the space of RESPONSE FUNCTION COEFFICIENTS. This is distinct from ordinary affine hull closure on phase assignments, from restricting all true targets to an affine chart, and from a supplied map bank. Standard affine hull refinement and the earlier B4/C4 finite-syndrome 2SAT algorithm are credited. No instance data, no generic parameter guarantee.

## 1. Feature space and exact global normal consistency

Use a verified actual phase normal space V with subspaces V_i spanning it, possibly overlapping. For a genuine phase b∈V*, local state is b|V_i. Suppose the actual objective on the whole verified chart has a verified nonnegative unary/binary block table factorization Q=sum_f F_f, with zero relations R_f. As before finite local tables can be checked against the actual weighted signed-character objective, and zero of all factors is equivalent to actual Q=0. The abstract purely combinatorial version just uses explicit finite 0/1 tables.

Choose template block subset B, U_B=sum_(i∈B)V_i. Set H to the finite genuine phase evaluations of U_B satisfying selected actual zero factors scoped entirely on the template. Every global target restricts to H. Empty H certifies infeasibility under the verified target-covering premise; otherwise fix H throughout this construction. A universal exact response is one global phase b_η∈V* for every η∈H, extending η and making Q=0. The theorem concerns the additional requirement that these phases vary across η in a chosen finite function class.

Choose an explicit binary feature space F⊂GF(2)^H of functions on the FINITE set H. For instance, using fixed d_B=dim U_B coordinates, take the restrictions of all squarefree monomials of degree at most r, or any other specified functions. Evaluate the features on H and retain an independent function basis φ_1,...,φ_q by exact Gaussian elimination. Thus coefficient representations in this function basis are unique and its profile vectors φ(η)=(φ_1(η),...,φ_q(η)) span GF(2)^q. For full degree r≥d_B (or direct point indicators of H), F is all functions on H: every binary function on H extends arbitrarily to the full template cube, whose squarefree monomials span all functions. There is no assertion of a favorable low degree on arbitrary charts.

Parameterize unknown responses by a linear coefficient map

    C: V -> GF(2)^q,
    b_η(v) = C(v) dot φ(η).

This is linear in v for every η, so GLOBAL normal consistency is exact by construction. Choose a verified basis of V and use its d=dim V images as the dq scalar unknown coefficients.

Why is this the complete representation of the chosen response class even for overlapping blocks? If each evaluation function m_i(η)(v_i) on a block belongs to F and the output maps actually descend to a global functional for every η, their unique feature coefficients must satisfy every normal dependency: for any tuple (v_i) with sum_i v_i=0, the sum function is zero on H, so its coefficient vector is zero. Thus these coefficients themselves descend from the formal direct sum ⊕V_i to V. Conversely a linear coefficient map C gives genuine global functionals at all modes, and the block responses automatically lie in F. This is precisely the earlier kernel-glue condition enforced coefficientwise; choosing C directly avoids imposing repeated redundant pair consistency constraints. No hidden dependency is ignored.

Enforce b_η|U_B=η for every η. For each basis vector of U_B the coordinate projection function η↦η(v) must belong to F; solve its unique feature coefficients from its evaluations. If a needed function is not representable, no universal response in this measured feature class is possible. Otherwise pin these actual coefficient images of the template basis, a finite affine system on C. Its solution space L_0 is a binary affine subspace; it already guarantees genuine global phases and template identity on all H. A response requiring other feature functions is outside the search class, not disproved globally.

## 2. Iterated exact local image-hull saturation in coefficient space

Maintain the current affine coefficient solution space L⊂L_0. For each template mode η and each local factor f, evaluate the affine linear map

    E_(f,η)(C) = (b_η|V_i : i in scope(f)).

This map is linear in the unknown coefficient array, with φ(η) a fixed explicitly computed binary vector. Its image P_(f,η)=E_(f,η)(L) is an affine subspace of the local finite state coordinates. Compute its basis and offset by exact Gaussian elimination. Every point in P arises from a genuine globally glued phase at that mode, by §1.

Compute the exact admissible finite menu

    M_(f,η) = P_(f,η) ∩ R_f.

One can enumerate the affine image or the explicit local relation table, testing membership and the actual zero condition. If empty, no universal zero response in the current coefficient class can exist. Otherwise compute the GF(2) affine hull of the actual menu, and impose on C the pullback

    E_(f,η)(C) ∈ aff M_(f,η).

This is a linear/affine constraint on the coefficient array. Intersect it with L by Gaussian elimination. If it cuts L strictly, its dimension drops at least one. Repeat the mode/factor sweep to a fixed point, stopping if any empty image/menu or inconsistent affine system is found.

**Invariant and completeness of the relaxation as an acquisition step.** Every true universal exact response in the chosen feature space belongs to L_0. If its coefficients belong to the current L, then its tuple at the tested η,f belongs to P and satisfies the actual zero factor; it is in M, hence in its affine hull. It survives the next affine pullback. Induction proves that no true response in this class is lost, even though the computed space may contain non-solutions. Any rejection is of the universal response class, not automatically an exact NO for the original instance. If L stabilizes nonempty, a true response is not guaranteed. At most dq strict reductions occur; any pass which makes a change does at least one, and a complete pass with none establishes the measured fixed point. Even a non-fixed-point intermediate L may be used in the exact candidate test below since the invariant already holds.

The procedure operates on **function coefficients shared across all template modes**, rather than on the ordinary affine hull of target phase vectors. Thus constraints from different η can reduce the same polynomial feature coefficient. In particular the original true target affine hull may be the entire normal phase space while the family of universal response coefficients is tiny or unique. This distinction is essential.

All work is exact and polynomial in the explicit feature and local-menu representation sizes, |H|, the number of factors, d, q and the number of affine constraints (at most dq dimension drops times polynomial sweep work). If local factors are represented succinctly, the admissible image enumeration must be subjected to its measured rank/table size; we do not assume arbitrary high-dimensional local menus have efficient intersection oracles. The calculation can use both high-rank derived virtual features and ordinary low-degree monomials, as long as their finite evaluations and independence are verified. No optimization of an unknown feature degree is implied.

## 3. Mechanical complete local response catalogue and exact backend

From the resulting nonempty affine coefficient space L, compute its projection onto the response coefficients for each block V_i. Concretely restrict C to a basis of V_i, obtaining r_i q coefficient entries for r_i=dim V_i. Its affine image L_i has measured dimension a_i. By independence of the feature functions, different coefficient arrays are genuinely different block functions on H; no misleading formal monomial aliases remain.

Every true universal response in the chosen feature class uses on block i a map in exactly this affine catalogue L_i. If every a_i≤1, the catalogue contains one or two maps, and they are acquired by a basis and its affine offset; no response candidate pair is given in advance. If each a_i is modest instead, enumerate all 2^{a_i} maps and apply the earlier finite-catalogue compression by universal unary/pair compatibility and hidden linear contribution signatures. If every resulting class count is ≤2, that compression also retains existence exactly by its replacement proof.

Although each projected map arises from some coefficient array in L, choosing arbitrary maps independently can create an inconsistent tuple. There are two equivalent exact checks.

* Apply the earlier overlapping normal symbolic two-map theorem: test actual unary/pair zero factors and pairwise normal overlap on **every** η, and complete global glue by hidden normal-kernel selector equations. Every successful selection gives a global coefficient map in the chosen F by §1. Moreover it lies in every refinement L by the invariant, since it is a genuine universal response (in the correct feature class). So there is no need to assume the independent projection product equals L.
* Alternatively explicitly enforce membership in L of the selected block coefficient tuple. Because the blocks span V, the map C↦(C|V_i) is injective linear; compute the affine image of L in their formal coefficient product and its affine defining equations. The chosen projected map at a block is its affine offset plus selector bit times one difference vector, so those equations become exact affine XOR constraints on selectors. Check the same true local zero factors by 2SAT. A successful candidate tuple then reconstructs C∈L directly by Gaussian solving and is a verified universal response. This approach may have a larger or smaller effective XOR rank than the kernel-only test; the two are equivalent for exact local factor satisfaction. The kernel-only formulation may avoid redundant equations derived from later local hull refinements.

In either formulation, the selector 2SAT clauses are the ordinary universal two-map tests. The affine selector equations are explicit and row reducible. The earlier B4/C4 minimal SCC generator bounded-syndrome algorithm, including the semantic affine hull prefilter described in the companion overlap proof, is exact in time n^{O(k)} polynomial, with k the actual remaining rank after known SCC/fixed-selector reductions, n the number of selectors. Weight-one and weight-two affine selector relations may first be imposed as exact unary/equality/disequality 2SAT clauses whenever their consistency is verified. In general a large remaining affine rank is not assumed easy.

This is a **complete decision of existence of a universal response in the measured feature class** in the stated small-projection/small-selector-rank regime: a true response survives saturation and is represented in every local catalogue, so cannot be missed by the exact candidate solver; a successful solver returns a true globally glued universal response. A false synthesis is not returned as true. Under full all-functions feature space this is complete for every possible universal response to H itself, subject to the remaining measured catalogue/selector parameter hypotheses. It tests every mode collectively, not merely one preferred template mode.

If H contains all necessary template modes and a universal response is found, choose any η∈H and produce a true global exact phase; verify actual physical rows and weight in the established chart/backfill. If the universal-response search is infeasible, some mode may be impossible while another extends; the unpinned instance need not be NO. One may separately choose a specific η (singleton H) and apply the exact theorem to that mode. Only if all possible target-containing modes are covered and ruled out by complete tests does this yield exact NO for the original chart. This limitation is reflected by the explicit C6 all-mode extension hardness boundary; small template rank alone is not a guarantee.

For d_B=O(log N), q≤|H|≤2^{d_B} is polynomial and measured local ranks/tables may make the saturation polynomial even in the full function space. With a_i≤1 or polynomial-size catalogues compressed to two signatures, k=O(log N) gives deterministic n^{O(log N)} time under the measured conditions. Constant k gives polynomial. For d_B=O(log² N) the finite feature/mode work is already quasipolynomial; k=O(log N) remains within that bound when other encoding costs are polynomial/quasipolynomial. No universal cap on these quantities or general containment is proved.

## 4. Strict complete nonlinear acquisition despite full true phase affine hull

Use the purely abstract monomial response example, now with no given symbolic response maps. The template consists of k freely variable bits a_1,...,a_k, k≥2. H is the full GF(2)^k, and the feature basis is all 2^k squarefree monomials including constant. For every subset J⊂{1,...,k} of cardinality at least two, introduce an independent scalar output normal coordinate y_J. There is one binary zero relation on the template block and this scalar block:

    y_J = product_(j in J) a_j.

All formal phase coordinates are independent before these actual nonlinear target relations. The full dimension is d=2^k−1. The true target phase vectors have full affine hull in GF(2)^d, because their coordinate functions are exactly the nonempty squarefree monomials on the k bits. Together with 1 these functions are linearly independent: evaluation on characteristic subsets S gives sums of coefficients over J⊂S; induction by |S| sets all coefficients zero in any identically-zero combination. In particular ordinary necessary-only affine contraction of the full phase chart is trivial. No universal affine response retaining all template modes can satisfy the equations, since any degree≥2 output monomial is not an affine function on the cube.

Now apply §1 with a full monomial feature basis. The coefficient map is unconstrained on the independent output normals other than future factor tests; it fixes the template projections exactly. For each η and the factor defining y_J, the template part of the local affine tuple is already fixed to η. Its permitted menu on the output bit is the SINGLE value product_(j∈J)η_j. The exact image-hull step enforces

    C(y_J) dot φ(η) = product_(j∈J)η_j.

This is a linear coefficient equation for each mode, even though the desired response function is nonlinear in the template bits. The feature profiles across all H span GF(2)^{2^k}; thus all equations together determine the unique coefficient vector of precisely that monomial. The solution coefficient space is nonempty, and after processing all factors/modes each output's projection dimension is zero. The algorithm has synthesized the entire actual nonlinear map, with no candidate function supplied: the all-mode response is recovered in the measured rank-log template feature class.

The explicit local relation table over a template and one output bit has 2^{k+1}=O(d) states; the number of factors and the global coefficient count dq are polynomial in d. All feature evaluations and finite checks therefore take deterministic polynomial time in the stated encoding. The same algorithm with the affine-only feature class correctly finds there is no such universal affine response on H (for any |J|≥2 its evaluation equations are inconsistent), without claiming infeasibility of the original target problem. With nonlinear functions it succeeds automatically.

This is a strict abstract control of coefficient-level acquisition versus full ordinary phase affine hull. It is not a new native physical compiler for arbitrary monomial output graphs; no raw, fixed-gap, or generic structural guarantee is inferred. The preceding actual proper-three-color template parser remains a separate analytic positive family with explicit two-map candidates. The present theorem provides a systematic route to acquiring complete response maps in a verified feature class when local conditional information and global glue reduce the measured coefficient projections sufficiently.

## 5. Scope

The construction requires a verified normal space, an actual nonnegative block factorization, template modes H, and explicit or efficiently evaluable feature functions/local menus. It maintains necessary affine constraints on *universal response functions*, not necessary restrictions on all individual target phase assignments. It may shrink local response coefficients sharply while true target affine span is large; equally it may fail to shrink them or find no response in the chosen feature class. This exact conditional method neither asserts a generic small polynomial degree, a generic small template, nor the general quasipolynomial or polynomial NP inclusion sought by the campaign.
