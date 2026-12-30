# Actual truncated incidence-tree coefficient proof lower: exact min-weight additive message oracle with bounded sparse-boundary exceptional categories

NAV, 2026-12-27. Strengthens earlier weighted mandatory-subtree cancellation support lower. Here keep **actual coefficient values** in the ring/additive group on the truncated original incidence tree, not merely nonzero support. For fixed sparse target boundary, exact symbolic message categories suffice over reals/rationals or finite groups Z/m, including large composite m. Complexity exponential in boundary size k, not numerical modulus. Lower bound on DIRECT original-linear proof support only. No arbitrary nonlinear proof-union bound, no physical solution claim, no NP inclusion. No new stock experiment.

## 1. Actual proof restriction to a true incidence-tree ball

Actual physical row coefficients are all1 on incident materials (ordinary positive exact-one proper cubic rows). For direct original-linear derivation with coefficients a_r in additive group G (R, Q, additive finite field or Z/m), target material normal ell, the selected proof equations are

`Σ_{r incident v} a_r = ell_v`

at every material v. Its weighted support is Σ_r y_r 1[a_r≠0], y_r≥0 actual owner prices. Target nonzero boundary S={v:ell_v≠0}, size k. We ignore proof RHS in this local restriction (extra RHS constraint could only increase global cost), so any lower remains valid. Scope fixed target coefficient normal, not arbitrary nonlinear derived predicates.

Root at an actual material v and take edge radius2L−1 with L≤floor(g/2) in actual incidence graph of girth≥2g. Actual ball is tree because non-tree edge with BFS paths would give cycle length≤2R+1<2g. It ends at row vertices. Every included material vertex lies at even distance≤2L−2 and ALL its incident actual rows are inside ball. Impose its COMPLETE actual sum-of-coefficients equation with true target value ell_v. Each included actual physical row is one coefficient variable a_r; outside material equations deliberately NOT enforced. Thus restricting any genuine global proof gives a feasible assignment to this actual finite local tree, with local support price no larger than total proof price. Its exact minimum is a valid (possibly stronger) lower. This is not assuming truncated assignments extend to original global equations.

One may also root at an actual selected center row r, radius2h<g, ending at rows, and require its own coefficient nonzero. The same local coefficient lower applies to any global proof using that center. For k≤3 non-single-row direct proofs under Graph's previously established support theorem, choose min over eligible centers not touching boundary (some such actual selected center must exist when g>3k). Multiple boundary roots with verified row-disjoint actual balls may sum their coefficient lower bounds: no owner double count. If ball overlaps, do not sum unless joint actual forest constraint ownership verified.

## 2. Exact additive min-sum message representation

Use bipartite factor tree rooted at material (or row). A row node carries one coefficient a, shared across all its incident material constraints, with unary cost y_r if a≠0, else0. Material node imposes additive target sum on its actual incident row nodes. Edges in tree are actual incidences, no invented readouts.

A message is a function on coefficient a∈G with a finite exceptional set E, an exactly known value for each a∈E, and one default value for all a∉E. Values nonnegative costs or +infinity (infeasible); the default category may be empty if E=G (finite groups). We show such messages exact under every tree operation with E size≤3^k. Keep exceptional values even if equal to default; this only overrefines categories and never changes correctness.

Row-to-parent-material message F_r(a) is

`y_r 1[a≠0] + Σ_{child materials u} M_u(a),`

where M_u is child message conditional on the same actual row coefficient. Exceptional set union of all child special sets and {0}. At leaf row F(0)=0, F(a≠0)=y_r. Exact, because conditional on a the child subtrees have disjoint actual owner sets.

Material-to-parent-row message M_v(a) requires sum of child row coefficients = ell_v−a. If no child rows, value0 when a=ell_v else∞, exceptional set {ell_v}. If one child, M_v(a)=F(ell_v−a), exceptional set ell_v−E_F. With two child rows (material degree≤3), let F_1,F_2 and compute exact min-plus additive convolution

`H(s)=min_{b+c=s} [F_1(b)+F_2(c)],  M_v(a)=H(ell_v−a).`

At root material possibly three child rows; apply convolution successively then evaluate at actual ell_root. Subtrees combined are disjoint. At root row, use y_r 1[a≠0] plus all child M_v and minimize over allowed a (nonzero if center required). Infinite infeasible options ignored. This is exact min-sum on tree, provided convolution computed exactly including generic coefficient categories.

## 3. Exact convolution with exceptional sums and generic feasibility

Let exceptional sets E_1,E_2 finite with their values and respective default costs. Put E_H={e_1+e_2:e_i∈E_i}, actual sums in G. For s in E_H, test all feasible category pairs:
* both special: each pair b∈E_1,c∈E_2 with b+c=s, known exact costs;
* first special b, second generic: feasible iff s−b notin E_2, cost first special + second default;
* second special symmetric;
* both generic: exists b∉E_1 with s−b∉E_2 iff b outside E_1∪(s−E_2).

For real or rational infinite group, this last union finite, hence generic-generic always feasible (choose an actual coefficient outside finite excluded sets; rational achievable for Q). For ANY finite group G its exact feasibility is |G| > |E_1∪(s−E_2)|. Intersection cardinality tested by exact additive equality of actual group elements. No assumption primality, lack of zero divisors, or large modulus: applies to cyclic Z/m composite because addition and translation are bijective. If group small or E_i covers it, same finite test detects empty category. A category with cost∞ is unusable regardless coefficient feasibility.

For any s OUTSIDE E_H, no both-special pair feasible. Every first special b has s−b generic and vice versa by definition. The two excluded sets in generic-generic are disjoint, so union cardinality is |E_1|+|E_2|, independent of the particular s outside E_H. Thus all category feasibility and costs independent of s there. H is constant on G\E_H, with exact default obtained by min over these categories. If outside category empty omit it. Consequently ONE default value suffices for true convolution. No enormous modulus enumeration or infinite search. Material message exception set ell_v−E_H.

At every minimum retain an actual coefficient-category choice. For reconstructing one local witness when needed, special choices explicit; for generic-generic at a specific s choose b avoiding finite union (in finite Z/m at most |union|+1 distinct candidates if feasible, in Q/R choose sufficiently many actual distinct integers/rationals), set c=s−b, and recover children at those coefficients. This yields true local coefficient assignment (only truncated equations), not full global proof.

## 4. Explicit 3^k exceptional-set bound and complexity

For each subtree, let S_sub be actual nonzero target coefficients ell_v at its material vertices, k_sub their count, not repeated across disjoint subtrees. Claim every exceptional value is signed sum of a subset of these coefficients:

`Σ_{v∈S_sub} sigma_v ell_v,  sigma_v∈{-1,0,1}.`

Leaf row special0 (empty sum). Row union of child special sets and0 clearly preserves property because each child subset of disjoint subtree. A material node with children shifts by its own true ell_v and negates child sum; each child exceptional sum uses disjoint target coefficients, their addition and negation retain coefficients in {-1,0,1}; its own coefficient appears at most once, and if ell_v=0 adds nothing. Single/no child similarly. Root successive convolutions combine disjoint target sets. Hence every exceptional set ≤3^{k_sub}, in particular ≤3^k throughout, over R/Q or finite groups even when sums coincide modulo m. This proof uses exact +1 physical incidence coefficients, not arbitrary nonunit coefficients.

All operations enumerate at most exponential-in-k category sums and tests; a direct naive convolution over ≤3^k sets and ≤9^k pair sums still 3^{O(k)}. Number tree nodes ≤actual ball size. Numeric arithmetic on input target coefficients exact: finite modular sums polynomial bit length in modulus; real proof case with rational target coefficients uses rational sums polynomial bit length (we do not claim arbitrary oracle-real bit algorithm). Prices rational; support costs sums/min so polynomial bit arithmetic. Therefore exact minimum weighted support on actual truncated ball costs 2^{O(k)} poly(actual ball/bit input), independent of numerical modulus size or infinite coefficient domain. For small k uniform depth g/2 can be large but actual true ball still at most inventory size. No enumeration of full global proof coefficient vectors.

## 5. Parametric physical row-price LP, stronger weighted lower

For fixed actual target coefficients and ball, exceptional category sets and coefficient feasibility transitions determined by actual tree equations, independent of nonnegative row prices. Each message value min of finitely many feasible category costs. Encode linear upper potentials for each feasible category: row cost y_r indicator plus sum child potentials; each material convolution output category variable ≤ each feasible pair category cost (generic-state feasibility as proved above). Single-child shifts/pins deterministic. Remove impossible categories with Boolean feasibility DP before numeric LP, never assign finite value to impossible. Root lower variable ≤ all feasible root coefficient/category choices (or exact material root target value). For fixed y, induction shows every feasible potential at most exact message optimum, while actual finite optima satisfy all inequalities. Thus exact normalized row-price maximization for proof ensemble as in previous weighted mandatory tree theorem, but using these stronger coefficient-aware local lower functions. LP size 2^{O(k)} poly actual chosen balls per target. One can bound all feasible support costs≤1 when y simplex (actual owner subsets); no artificial infinity arithmetic. Disjoint root balls only summed if actual owner disjoint.

For any global direct proof, restricted coefficients feasible and local price≤global support price. Exact local optimum is at least cancellation-only mandatory subtree lower, since any feasible local proof assignment with nonzero target at root must contain requisite selected subtree by same unit cancellation. It may be strictly stronger because boundary target VALUES, not merely nonzero support, enforced at interior materials. Uniform or optimized row-price lower gives robust proof-ensemble congestion lower, not a physical word discrepancy lower unless separately used with valid proof loads. No whole proof-width assumptions needed for this local lower.

## 6. Strict actual structural example of coefficient value necessity

In any actual proper incidence graph of Berge girth g≥4 containing adjacent distinct physical rows r1=(a,b,c), r2=(b,d,e) that share exactly material b, consider actual derived target normal ell=A_{r1}+A_{r2} over R/Q or GF3. (Linearity/girth ensures a,c,d,e distinct.) Target coefficients are a,c,d,e:1 and b:2 nonzero. True direct proof exists with these two actual rows. Root at a and use depth L=2 (radius3 actual tree, both b and all its incident rows included, r2 at distance3). Unit owner prices.

Cancellation-only mandatory DP can choose r1, stop at its two boundary children b,c, cost1. But ANY locally coefficient-consistent assignment with only one nonzero row must choose a row incident a with coefficient1 to satisfy target at a. If it is r1, contributes1 at interior material b instead of required2; if another row incident a, it cannot touch b as that would share pair a,b with r1 contrary to girth, contributes0 at b instead of2. Thus one-row local coefficient assignment impossible. Two-row assignment r1+r2 is feasible on all imposed actual material equations, so exact local lower=2. Genuine actual structural strict improvement, k=5, no new random stock or fixedgap claim. Mod2 target would instead have b coefficient0, different boundary, so this particular strict example is intentionally real/GF3 (or composite m where2 distinct from0,1). It does not contradict Graph's separate k≤3 homogeneous Moore theorem.

## 7. Scope and limitations

Coefficient-ball oracle is a stronger direct original-linear support lower, not full proof feasibility (outer material equations and global RHS omitted). Real/composite cases use additive group with incidence coefficient actual1, generic-category test exact for finite groups and infinite Q/R. If physical coefficients not units or target support unbounded, stated complexity/growth does not automatically extend. It cannot lower bound arbitrary nonlinear cross-field proof unions/cube-hull membership inference, where cancellation of selected original rows not applicable. Measured branch or proof ensemble width may remain large; no universal NP or fixedgap conclusion. No new raw stock run.
