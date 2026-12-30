# A1 / ANN: sharp robust-winner degree pruning on a true affine query domain

## Result and practical scope

Fix a finite stock of real sites p_i in Euclidean space (ambient dimension unrestricted), and a **true affine d-dimensional query flat**, d≥1 fixed. For each fixed candidate set A define true squared scores f_i(q)=||q−p_i||² and local width W_A(q)=max_(i∈A)f_i−min_(i∈A)f_i. A query has an ε-robust unique winner in A when its first two scores are distinct and the gap is ≥ε W_A(q)>0. More generally a fixed top-h unordered set is ε-robust if |A|>h and the gap between the h-th and (h+1)-st true scores is ≥ε W_A(q)>0, using fixed tie order within the set if needed.

**Theorem.** For each candidate set, there exists a subset of actual labels of size O_d(ε^(-d/2)) containing the true winner at EVERY ε-robust query in the affine flat. This is worst-case sharp Θ_d(ε^(-d/2)). For top-h, a subset of size O_d(h ε^(-d/2)) contains the entire true top-h set at EVERY ε-robust query, also sharp Θ_d(h ε^(-d/2)) in the worst case (truncated by the stock size). The result includes unbounded affine query flats and is independent of original candidate-set cardinality.

For a fixed directed **greedy** graph search, use such a subset at every state's closed neighborhood, keeping the current source label as an explicit stop action if necessary. Every query whose original exact-score path has local width-normalized winner gap ≥ε on each nontrivial visited decision follows EXACTLY the same path in the pruned graph when run with exact scores. This is a principled out-degree reduction for stable queries, not a guarantee for all queries or an unconditional ANN recall claim. In dynamic accepted-beam search, one cannot replace changing frontier/accepted requests by these static per-vertex sets without an additional proof; the top-h statement concerns each fixed candidate set's own robust top-h.

The method is a directional-width coreset (ε-kernel) transfer; the proof below is self-contained and gives a rational exact fixed-dimensional construction rather than claiming the standard convex approximation idea itself is new. It extends the monograph note249's one-parameter polynomial-curve winner pruning to arbitrary affine query dimension with sharp cardinality and top-h, distinguishing its local-width denominator from empirical rank or global score error. It is also separate from the earlier exact query-flat arrangement/output-size algorithms.

## 1. Actual affine score reduction

Write q=q_0+Tz on the query flat, z∈R^d, with T injective but not necessarily orthonormal. Dropping the common ||q||², each squared score is the affine function

    ||p_i||²−2 q_0·p_i−2 z^T T^T p_i.

Thus assign an actual coefficient vector v_i=(-2T^T p_i, ||p_i||²−2q_0·p_i) in R^{d+1}. The true lower score order and width are exactly those of the linear products v_i·(z,1). The coefficient convex hull C determines all extremal products; its affine dimension D≤d+1. If D=0 all coefficient vectors coincide, and there is no positive-width robust boundary until the request contains the whole set (which can simply be retained). Distinct labels with the same coefficient vector remain distinct for top-h accounting.

It suffices to build a subset whose support values approximate C in ALL directions within a given relative width tolerance, a stronger condition than the actual affine query directions. Work in the true affine span of C and transport directions through invertible affine transformations: common translations cancel all differences, and any transformed nonzero direction can be normalized without changing relative support error.

## 2. Self-contained sharp-order directional-width subset

For fixed dimension D≥1 and tolerance δ∈(0,1), we construct a subset S of original labels with

    max over all C of u·x − max over S of u·x ≤ δ W_C(u)

for every u, where W_C(u)=max_C u·x−min_C u·x, and |S|=O_D(δ^(-(D−1)/2)). Applying this to −u also controls the minimum.

### 2a. Fat affine normalization using a maximum-volume simplex

Choose a simplex of maximum absolute full-dimensional volume among D+1 original coefficient vectors, and map its vertices affinely to 0,e_1,...,e_D. For every original point its barycentric coordinates in this simplex have absolute value at most 1: replacing vertex j by that point scales the determinant by the j-th barycentric coordinate, so maximum volume forbids larger absolute value. In particular each of its D ordinary normalized coordinates lies in [−1,1]. The hull contains the standard simplex.

Translate by c=(1/(D+1),...,1/(D+1)). Then every hull coordinate has absolute value <2 and C contains the Euclidean ball of radius r_D=1/((D+1)sqrt(D)) centered at zero: this is the distance from c to the simplex facet sum x_i=1, no larger than its distances to other facets. A nonzero unit direction has width≥2r_D. This normalization uses only rational coordinates if the original coefficients are rational: find any rational affine basis of their span, enumerate simplex determinants, invert the selected rational affine map. No assumption of an uncomputed optimal ellipsoid is needed.

### 2b. External grid and nearest hull projections

Take the boundary of the cube [−3,3]^D. Choose a rational uniform grid on each of its (D−1)-dimensional faces of spacing h with h≤c_D sqrt(δ), where c_D>0 is a suitably small fixed rational. Round each free coordinate independently to nearest grid point. This covers every cube boundary point within distance η≤sqrt(D−1)h/2; choose c_D so η²/2≤2r_D δ. For D=1 simply use its two endpoints. The grid contains O_D(δ^(-(D−1)/2)) points.

For each such external grid point x, let p(x) be its Euclidean nearest point in C. It exists uniquely by compactness and convexity. Express p(x) as a convex combination of at most D+1 original labels (Carathéodory), and include those labels in S. The support maximum over S is at least u·p(x) because it is at least their convex combination. The size bound follows.

Take any unit direction u and its support point p*∈C. The ray p*+t u meets the cube boundary at some t≥1: C has all coordinates of absolute value <2. Call that boundary point x*, and choose a grid x with ||x−x*||≤η. Put e=x−x* and p=p(x). Nearest projection gives ||x−p||²≤||x−p*||². Substitute x=p*+t u+e and expand:

    2t u·(p*−p) ≤ 2η ||p*−p|| − ||p*−p||² ≤ η².

The last bound is completing a square; it explains the square-root grid resolution. Consequently the support deficit is ≤η²/(2t)≤η²/2≤2r_D δ≤δ W_C(u). This proves the desired coreset order, including ties. It is quadratic in the directional-grid error rather than just Lipschitz-linear.

For rational input the nearest projection and its chosen simplex support can also be found with rational arithmetic: enumerate simplex subsets of size≤D+1, project x to their affine spans by solving the Gram systems, retain those with nonnegative barycentric coefficients, and choose the feasible projection of minimum squared distance. A minimal convex representation of the true nearest point uses affinely independent sites with positive coefficients, so its first-order optimality within that relative interior gives exactly the enumerated affine projection. Alternatively certify a proposed projection p globally by (x−p)·(v_i−p)≤0 for all original vertices. This finite fixed-D method is not an optimized production ε-kernel construction; it makes the argument completely reproducible and does not assume floating geometric predicates.

## 3. Robust winner and top-h containment

Build the width subset with δ=ε/2 (assume 0<ε≤1). If a true robust unique minimum were absent, every label of S would have score at least ε W_A above it, contradicting the proved minimum approximation within δ W_A. Thus it must be present. Its exact score is still smaller than every other retained score, so the original winner is recovered exactly. Since D≤d+1, the bound O_D(ε^(-(D−1)/2)) implies O_d(ε^(-d/2)).

For a top-h request, form the union of h successive δ-width subsets, each computed on the labels not already selected by previous rounds (or stop if none remain). If a true ε-robust top-h set has any unselected label at some round, its best remaining member is the remaining stock's minimum. Every outside label is at least ε W_full above this value; the remaining width is ≤W_full, so the minimum approximation within δ W_remaining cannot be achieved by an outside label. At least one remaining member of the actual top-h set is included at that round. After h rounds all top-h labels must have been included. If a remaining stock has width zero in this direction, the positive original boundary gap implies its labels cannot straddle the top-h boundary; a nonempty selected subset still supplies a desired label. If its coefficient affine dimension is zero, select any one label and proceed. The union size is O_d(h ε^(-d/2)), capped at the original cardinality, and no artificial representative label or weighted point is returned.

This proves containment for the unordered top-h set; its internal order can then be recovered by exact comparisons on the retained true labels. There is no claim that individual intra-top-h rank gaps are large.

## 4. Matching lower in actual Euclidean geometry

For t≥2 use actual query centers q_a=a/t for a∈{1,...,t}^d in a bounded cube. For any h≥1 place h distinct sites at each center's small cluster:

    p_(a,j)=q_a + (j/(10 h t)) e_1,   j=1,...,h.

All sites distinct; the actual query centers are not themselves sites. For query q_a, the h nearest sites are precisely its own cluster: their distances are ≤1/(10t), whereas any other center's cluster is at distance ≥1/t−1/(10t)=9/(10t). Thus squared-score boundary gap is at least (0.81−0.01)/t²=0.8/t². The score width at such a query is at most 2d for t≥2 (all sites and queries in the cube with a shift≤1/20 in the first coordinate). Its relative top-h gap is therefore ≥0.4/(d t²). For h=1 this is the unique winner gap as well.

Given sufficiently small ε>0 choose integer t=floor(sqrt(0.4/(d ε)))≥2. All t^d queries have disjoint ε-robust actual top-h labels, so any subset preserving them all must include h t^d=Ω_d(h ε^(-d/2)) labels. For h=1 the same yields the winner lower bound. For a fixed site cardinality, the unavoidable bound of course cannot exceed that cardinality.

Thus both orders are sharp even for actual physical Euclidean squared distances with a d-dimensional genuine query domain, not arbitrary affine-score tables. Strict separation permits tiny generic perturbations, though label uniqueness and strict top-h gap already suffice.

## 5. Consequence for a fixed greedy index

At every current vertex v use the affine coefficient vectors of its closed neighborhood A_v (including v as the stop choice), and retain a δ-width subset plus v itself. This prunes the outgoing adjacency list to O_d(ε^(-d/2)) actual labels independent of original degree, for fixed ε and known query-flat dimension. A query whose full-score reference greedy path has the stated robust width-normalized gap at EVERY nontrivial state takes the same unique winner at its first state in the pruned graph. Induction on the exact path gives identical next vertices and termination. At singleton states no approximation matters, and keeping the stop choice preserves the original mechanism. This is an exact guarantee for that stable query family, not merely a score approximation or global navigation assumption.

If additional low-bit score approximations are used on the pruned list, they must also preserve the selected true winner (e.g. error spread less than the actual retained first gap, or invoke the earlier certified exact fallback). The geometric kernel theorem and that online precision scheduler address different resources: candidate degree and paid score precision. No universal guarantee for nonrobust queries follows; an engineering workflow could log local gaps on held-out queries to evaluate how much of actual search traffic meets the condition and compare reference paths. No real embedding dataset or hardware timing is claimed here.

## 6. Independent exact physical controls

The companion replay constructs rational/actual Euclidean score coefficient stocks, uses exact maximum-volume simplex normalization, projects actual external rational grid points into the coefficient hull (using floating candidates only for discovery, exact rational barycentric and global variational checks for every accepted projection), builds and peels actual label subsets, and directly tests all candidate score inequalities on rational query banks. It also checks actual lower-bound clusters attaining the claimed number of unavoidable robust labels, and fixed greedy paths on a real query line. Finite exact controls verify the geometric inequalities, not only returned rankings; the proof above supplies the all-query and asymptotic guarantees.

### Replay output

Run `node A1-affine-query-robust-width-pruning-replay.js` and compare compact JSON. It performs 23 actual kernel constructions (including peeling and per-vertex lists), 12,418 rational exterior grid points, 203,744 exact rational global projection variational checks, 6,060 simplex projection candidate models, and 15,693 exact assertions. The selected nearest projection supports initially found numerically all pass the exact certificate (no unverified numerical choices; the code includes exact fallback if a candidate fails). It tests the full width approximation at every scanned actual rational query, whether robust or not, and tests all robust top-h containment conditions explicitly.

- One-dimensional affine query flat in a two-dimensional physical stock with 40 labels and ε=1/50: retained 9,24,40 actual labels for h=1,2,3 respectively, across 112 queries per request type, including 7 positive robust queries each. A two-dimensional flat in a three-dimensional physical stock with 16 labels and ε=1/5 retains 14,16,16 for h=1,2,3 across 175 queries per type (1,1,2 robust queries). These deliberately include remote isolated groups to give nonempty robust tests. The counts show both a useful compression case and cases where this safe generic implementation keeps the whole list; no universal fixed-size shrink is claimed.
- Actual greedy path controls on a 12-site directed graph, 68 real one-dimensional queries, include 14 queries whose entire original path meets ε=1/20; every such path remains identical. In these small neighborhood lists the construction retained all labels and all 68 paths happen to match, explicitly NOT a measured degree saving in that graph bank. The standalone 40-label bank demonstrates actual candidate-set pruning.
- 27 genuine lower-bound cluster stocks d=1,2,3; t=2,3,5; h=1,2,4; all disjoint top-h labels and the exact claimed relative margin 2/(5 d t²) are verified at their true external query centers. Finite counts and code parameters appear in the data. No real ANN performance or wall-clock claim follows.
