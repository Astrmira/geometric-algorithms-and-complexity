# Complete adaptive actual phase-region extension under the exact local-worst submodular comparator

2026-12-27. Pure ordinary source combinatorics. Companion to true owner/cubic gain compensation LP. The new result is mechanical witness-guided region acquisition with a small number of added variables even when the initial region is large. Completeness is ONLY for a precisely defined actual local-worst submodular certificate comparator with a fixed desired reference phase. No universal small extension budget or completeness for all objective-safe maps.

## 1. Exact local-worst polynomial and extension monotonicity

Use the true original weighted source objective F=G+H with actual H proper ternary clause owners and an optional exactly verified quadratic aggregate G as in the preceding proof. Substitute any already fixed pins. Take a fixed actual reference truth assignment t on all free source variables (arbitrary, not assumed satisfying). For a proposed region R of free variables, define the phase map setting R to t, keeping its exterior unchanged.

Represent any original word by its actual changed set S⊆R, i.e. before mapping its R bits are t XOR 1_S. For each actual H owner r let q_{r,R}(S) be the minimum over its free exterior variables of its true old-minus-new row cost, using the SAME exterior setting before and after, with fixed pins substituted. This exact local truth table has at most three local variables and is polynomially obtainable by enumerating its actual scope (at most eight original assignments). For a unary of G take its exact gain when changed; for a pair internal to R take its exact old-minus-new gain; for a crossing pair take exact worst over its outside endpoint; terms disjoint from S give zero. Thus

Q_R(S)=sum of these actual local worst gains

is an explicit rational squarefree pseudo-Boolean polynomial on R of degree≤3, computed by finite differences on each local table and aggregating identical monomials. Every original word's true improvement is at least Q_R(S). This local sum may underestimate the global worst because different factors' exterior minimizers need not agree. Its zero at S=∅ is exact.

Crucially, for R⊆R' and fixed S⊆R, all new region variables lie outside S, so their before AND after values are fixed to t in the R' local comparisons. Each factor's minimized exterior domain only shrinks. Consequently Q_{R'}(S)≥Q_R(S), and the same monotonicity holds for each individual factor. The entire region of all free variables has no exterior; therefore

Q_full(S)=F(t XOR 1_S)−F(t).

These identities are for exact local-worst tables, NOT for an arbitrarily selected weaker interpolation certificate.

Define the comparator class: R' extends given seed R0, uses fixed desired t, Q_{R'} is submodular as a Boolean set function, and min_{S⊆R'} Q_{R'}(S)≥0. Every such comparator is a true objective-safe region because actual improvement is at least this minimum. We seek any comparator extending a possibly very large actual seed R0 by at most b extra actual variables. No small total region size is assumed.

## 2. Exact submodularity failure gives bounded actual extension candidates

For any current R, write the explicit polynomial

Q_R(X)=c+sum_i a_i X_i+sum_{i<j} b_ij X_i X_j+sum_{i<j<k} c_ijk X_i X_j X_k.

Its pair discrete cross second difference on pair i,j at background S⊆R\{i,j} equals

D_R(i,j,S)=Q_R(S∪{i,j})−Q_R(S∪{i})−Q_R(S∪{j})+Q_R(S)
          = b_ij+sum_{k∈S} c_ijk.

Submodularity holds exactly if every such difference is nonpositive. For each pair the maximum is b_ij+sum_{k:c_ijk>0} c_ijk, with an explicit background S containing just those positive cubic contributors (zero irrelevant). Thus check all actual polynomial pairs in polynomial time, and if Q_R is non-submodular obtain an actual i,j,S with D_R>0.

Consider ANY extension R'⊇R. Evaluate the SAME pair second difference at the SAME original background S, setting all added changed-bit coordinates to zero. This fixes the newly included variables at t, but no new changed variable. A local factor not involving BOTH i,j contributes zero to this second difference, before and after: the four-state difference of a function depending on at most one of them is zero, irrespective of other factors. G terms involving both are internal actual pairs already in R, unchanged. An H proper ternary factor containing both has at most one free exterior variable k. If such k is included in R', its contribution changes by an explicitly computable amount (evaluate its four local tables with k still free versus fixed at t_k); if k is not included, contribution is unchanged. Factors with no free exterior variable remain unchanged. Aggregate these changes by the actual same k, obtaining net rational Delta_k, possibly positive, negative or zero. Since each such affected factor has at most ONE exterior variable, there is no interaction between inclusion choices in this difference:

D_{R'}(i,j,S) = D_R(i,j,S) + sum_{k∈R'\R} Delta_k.

This is an equality for the restricted background, irrespective of other newly included factors. In particular if an extension is submodular, the right side must be≤0. As D_R>0, any such extension must include at least one actual k with NET Delta_k<0. Hence branch only on these verified single exterior IDs, adding one at a time. If there are none, no submodular extension exists with this fixed t. If a remaining allowance of b' additions is given, the sum of the b' most negative available Delta_k (or all if fewer), ignoring all positive changes, gives the best possible decrease under any such extension; if even this leaves D_R>0, reject this search node for the comparator budget. This is rigorous necessary pruning, not heuristic signed orientation. With a bounded actual source occurrence d, the candidate IDs for this pair arise from at most d actual co-occurrence rows (even fewer under pair-linearity), rather than all variables. Net aggregation prevents branching on an adverse rowwise change canceled by another row with the same k.

## 3. Submodular negative minimum gives actual helpful bundles

If Q_R is submodular, minimize it exactly by the cubic graph representation in the preceding proof: replace each negative cubic −a xyz with min_A a A(2−x−y−z), and each positive cubic +a xyz with min_A a[xy+xz+yz+A(1−x−y−z)]. Each positive term adds a to each of its three original pair coefficients, so the remaining pair coefficients are exactly b_ij+sum positive c_ijk≤0 by submodularity; all auxiliary pairs nonpositive. Thus an ordinary rational mincut returns actual minimizing X and S. If min Q_R≥0 then R itself is a certified safe region (indeed the minimum is zero). Otherwise take S with Q_R(S)<0.

Any comparator R'⊇R necessarily has Q_{R'}(S)≥0. Calculate the exact possible improvements to this particular witness factor by factor. A factor whose actual scope misses S cannot contribute: old and new values identical, its local gain zero. For an affected proper H factor, at least one actual variable lies in S, so there are at most two free exterior variables. A quadratic crossing G pair has at most one. Enumerate all subsets B of that factor's free exterior variable IDs and evaluate exactly the same local worst gain with those exterior variables fixed to t (equivalently added to region, but not to changed set S). Because the local minimum is monotone in these fixes, record its inclusion-minimal subsets B giving a STRICT increase (empty gives no increase). Each such actual helpful bundle has one or two IDs; if none exists, that factor cannot improve under any extension. Deduplicate equal actual bundles across factors if desired.

If a comparator R' exists then total Q_{R'}(S)−Q_R(S)>0. At least one affected factor must strictly improve (all are nondecreasing). The set of that factor's exterior IDs included by R' contains a recorded inclusion-minimal helpful bundle. Thus branch on all recorded bundles, adding the chosen complete one. At least one branch is compatible with every comparator; there is no claim every branch is useful. If a bundle consumes more than the remaining variable budget skip it. Actual gains on distinct factors with overlapping variable IDs are not treated as independent additions: recompute the full exact Q at each resulting region. The necessary total improvement is at least −Q_R(S); full local-domain restriction or any valid overestimate of the best gains under remaining additions may prune, but not an unjustified sum assuming compatible bundles.

There is a useful stronger actual no-extension event. Compute Q_full(S)=F(t XOR 1_S)−F(t) directly on all original actual factors. If negative, then NO true pointwise objective-safe phase map to this same t on ANY R'⊇R can exist, even outside the submodular local-worst comparator class: the actual original word t XOR 1_S maps to t and would increase objective. If no helpful bundles exist, Q_full(S)=Q_R(S)<0 by the exact factor descriptions, giving this stronger witness as well. Otherwise nonnegative Q_full does not ensure a useful comparator.

A failed weaker interpolation LP from the earlier proof is NOT automatically a valid witness here. Its minimizer S must be reevaluated using the FULL exact Q_R(S); if this value is nonnegative, the above negative-witness branch does not apply. One may still accept an earlier interpolation success (a safe map), and use the exact polynomial submodularity branch on Q_R when needed. No negative result is inferred solely from the interpolation bank's failure.

## 4. Complete budget search and measured runtime

Fix actual desired t, seed R0, and b allowed extra actual variable IDs. At each node R recompute the exact actual local-worst polynomial. If non-submodular use section 2's actual pair-diff net change and budget pruning, branching only on its negative-Delta third-variable candidates. If submodular minimize by exact mincut; accept if minimum nonnegative, otherwise use section 3's actual helpful bundles and full-phase obstruction. Every branch adds at least one previously exterior actual variable, and branches exceeding b are discarded. A node with missing branches/witness pruning can be rejected for the specified comparator class.

Completeness proof: suppose a comparator R* exists extending R0 within b. At any visited node R⊆R*, if accepted there is nothing more to prove. If the pair-difference case, at least one enumerated net-negative k belongs to R*\R by the exact difference equality; the top-negative budget prune cannot reject because R* is a feasible such set. If the submodular negative-witness case, some recorded helpful bundle is contained in R*\R by monotone factor improvement, and fits the remaining budget. Full-phase negative is impossible because R* itself is a true-safe phase map. Thus some child remains a subset of R*. Following such a branch increases region size each time and in at most b variable additions reaches an accepted node (certainly at R*). Consequently an exhausted search proves no comparator of the defined class within budget for this t,R0. It does NOT in general rule out another desired phase, a safe region without a submodular local-worst certificate, or true safe maps relying on correlated exterior gains. The exceptional direct full-phase witness rules out more, as explicitly stated.

Each table reconstruction, coefficient submodularity test, pair delta calculation, actual factor bundle enumeration, direct full-phase evaluation, and cut call is polynomial in original input size and rational bit representation. Every branching list has polynomial size (indeed bounded by the number of actual involved row/edge incidences times constant-size bundle enumerations); depth≤b, so runtime input^{O(b+1)} deterministic. Hence the complete acquisition is QP if b=O(log input), even for an initially very large seed. If actual maximum branching count L is smaller, measured nodes ≤1+L+...+L^b and the same exact proof. One may memoize repeated region sets without changing correctness. A weighted/additional-rank variant needs its own branch resource proof; here b counts extra ACTUAL variables, not paid rows or abstract dimensions. No generic bound on b is asserted.

Any accepted map is objective-safe for all original words subject to current pins. Sequential maps on regions with fixed existing pins preserve the true optimum; a deterministic source reference t and seed proposals can be chosen using only actual rows, known cancellation blocks, signed pair components or independent incumbent words, not hidden targets. The search theorem is for a fixed t and seed, not a claim of universal reference/seed acquisition. Final actual truth output can be evaluated on every original source row and backfilled through an independently verified Petrank/RAL compiler with real onehot selectors, if that source image applies.

## 5. Strict simple actual non-submodularity repair control

Take three actual distinct proper OR3 rows on variables v,w,z:

(¬v OR ¬w OR z),
(v OR ¬w OR ¬z),
(v OR ¬w OR z).

Let desired t=(1,1,1), initial R={v,w}, G=0. With exterior z free, the first row's local worst gain is −OR(X_v,X_w), while the other two local worst gains are zero (desired v is true). Thus Q_R=−OR(X_v,X_w), submodularity fails on pair v,w with D_R=+1. The only exterior third ID is actual z. Include z and evaluate the exact local gains (now all rows internal). Their sum is

Q_{R∪{z}}=(1−X_w)[X_z(1−X_v)+X_v(1−X_z)+X_v X_z]
          =(1−X_w) OR(X_v,X_z).

On setting new changed bit X_z=0, the v,w difference is −1, so the verified net change Delta_z=−2. The full new polynomial is nonnegative and submodular: the v,z difference is −(1−X_w), v,w is −(1−X_z), w,z is −(1−X_v). Hence the one actual added variable branch succeeds. The full true desired assignment satisfies every actual row, while pinning only w to desired1 is not pointwise safe (w=0 satisfies every row, and v=z=0 with w changed to1 violates one). This is a strict example of the actual nonsubmodular extension branch, not an abstract coefficient array. It has repeated pairs and lowgirth, is not exact5 regular or hard-stock evidence.

For the negative-minimum extension branch a simple pair equality component with a harmful crossing clause can similarly benefit from including a desired-true exterior literal; the proof already covers all actual minimal one/two-variable helpful bundles. No new numerical sampling is needed.

## 6. Scope

The theorem is a finite witness-guided exact acquisition process for one defined certifiable nonlinear phase canonicalization. The original source objective is never replaced by a necessary relaxation for final verification; exterior local worst bounds may be conservative but safe, and the precise comparator matches their computation. This does not establish general source tractability or a native NP inclusion.
