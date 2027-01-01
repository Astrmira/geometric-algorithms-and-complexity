# C6 — equality rigidity, geometric flip loci and Boolean partition of saturated nonfaces

This note strengthens the preceding deletion-cavity/nonface-persistence theorem. Keep its hypotheses: P=conv(V) a d-dimensional polytope of N>=d+3 vertices in affine general position, d>=2. A nonface A of r labels, 2<=r<=d, has a set R(A) of single-deletion repair vertices, of size at most q=d-r+1. Call A saturated when |R(A)|=q. The sharp lower probability for retention as a nonface is (k)_(d+1)/(N)_(d+1) on a uniform k-subset, d+2<=k<=N.

## 1. Equality iff saturation, and complete geometric criterion

For d+2<=k<N, equality in the persistence estimate is equivalent to A being saturated. In that case define K=A union R(A); this is an affine basis of d+1 labels. Let lambda_z(w) be the unique affine barycentric coordinate of w at z in this basis. Then the condition is exactly
lambda_z(w)<0 for every z in R(A) and every w outside K.

Proof. If the first deletion is taken conditional on retaining A, its repair probability is |R(A)|/(N-r), strictly smaller than q/(N-r) if A is not saturated. Each later conditional survival lower bound in the original proof is strictly positive for k>=d+2. Thus the final persistence estimate is strictly stronger if A is unsaturated.

If A is saturated, every positive projected circuit contains all q repair anchors R(A). At least one circuit exists. The projected R(A) form a linear basis of the q-dimensional quotient. For any outside label w, the same complete-fan replacement argument applied to an existing circuit shows either w already completes it or w can replace some one circuit member. Since each repair anchor belongs to every circuit, only the nonanchor member can be omitted. Therefore R(A) union {w} is a positive circuit for every w outside K. Project the barycentric expansion of w in K along aff(A): the projected vectors for A are zero, so x_w=sum_(z in R(A)) lambda_z(w)x_z. This representation gives a positive circuit with all q anchors iff all its coefficients are strictly negative.

Conversely, fix any disjoint A,R forming a basis K with |A|=r and |R|=q, and suppose all outside labels have these strictly negative coordinates at R. Each outside label forms a positive circuit with R in the quotient by aff(A), proving A nonface. Any positive circuit must include at least one outside label, since the q anchors are independent. Every coordinate of every such projected outside vector is strictly negative in the R basis; to obtain zero by a positive sum, all q positive basis vectors must be present. Hence the only positive circuits are precisely R union {w} for w outside K. There are at least two outside labels (N>=d+3), so their intersection is exactly R. Saturation follows. A survives nonface on a retained subset containing A iff it retains all R and at least one outside label. Since k>=d+2, retaining K automatically retains an outside label. This is precisely the event K subset S, giving equality simultaneously at every permitted k. The trivial k=N survival probability 1 does not characterize saturation.

## 2. Repair anchors really form a face; minimal nonface case has an actual bistellar locus

For any saturated A, the affine functional sum_(z in R) lambda_z equals 1 on R, zero on A, and is strictly negative on every outside label. Hence its maximum is attained exactly on R, an actual simplex face of P.

Suppose moreover A is a minimal nonface, i.e. every proper nonempty subset of A is a face. This always holds for a missing pair of vertices. We claim lambda_a(w)>0 for all a in A and w outside K. General position ensures that no lambda_z(w) is zero. The positive coordinates of w's barycentric expansion are all at members of A because all coordinates at R are negative, and at least one is positive since their sum is 1. Let A' be the set of positive-coordinate labels. Rearranging the affine relation w=sum_z lambda_z(w) z and dividing by the sum of positive coefficients shows that conv(A') intersects the convex hull of all negative-coordinate labels together with w (disjoint ground-label sets). A' cannot be a face, since a strict exposing functional vanishing on A' is strictly positive on the other convex hull. Minimality forces A'=A.

It follows that lambda_a >= 0 on the entire stock and equals zero precisely on K minus {a}. Thus each of the r sets K minus {a}, a in A, is an actual facet. These exactly give the join R * boundary(A) locally. To see they exhaust all facets containing R, take the link of R in the simplicial boundary of P. It is a sphere of dimension r-2; the r presented link facets are the boundary of the (r-1)-simplex on A, already a closed full-dimensional sphere. Each of their ridges already has both incident facets among the presented ones; connectedness of the link's facet-adjacency graph forbids any further facet. When r=2 the link is a zero-sphere containing exactly two points, giving the same conclusion directly. Thus link(R)=boundary(A).

In dimension 4 a saturated missing edge A={a,b} has exactly three uniquely determined repair anchors R, an actual triangular ridge, with incident facets R union {a} and R union {b}. Every other point lies in the same strict affine basis chamber (two positive coefficients at a,b and three negative at R). Consequently saturation implies an actual geometric instance of a combinatorial bistellar replacement locus (replace R * boundary(A) by boundary(R) * A in the abstract sphere). We do not claim that the replacement is convex-polytopal or can be reached by a small coordinate perturbation; the mere combinatorial link property is not asserted sufficient for saturation. R represents this particular missing edge uniquely because the two incident facets determine the two opposite labels.

## 3. Complete Boolean partition, not merely a counting inequality

For every affine basis K of d+1 labels define
D(K)={z in K : lambda_z(w)<0 for every w outside K}.
Every outside label has at least two positive coordinates: if there were only one, rearranging its affine relation would make that positive-coordinate vertex a convex combination of other vertices and w, contradicting convex extremality. Thus |D(K)|<=d-1.

For every such K with nonempty D(K), its saturated nonfaces are exactly
A=K minus R, for nonempty R subset D(K).
Every A displayed is a nonface with repair anchors exactly R by Sec.1, r=d+1-|R|>=2. Conversely any saturated nonface produces its unique K=A union R(A) and falls in this list. The lists for different bases K are disjoint since R(A) is unique. Thus the saturated nonfaces form a disjoint union of Boolean intervals
{ A: K minus D(K) subseteq A proper subset K },
one interval per basis with nonempty D(K). There are no hidden general-position tie conventions; all barycentric coefficients are nonzero.

In particular a saturated r-set A remains saturated after adjoining any proper subset of its repair-anchor set R(A). The new repair anchors are exactly the remaining anchors. This establishes a canonical family of higher-dimensional saturation flags. If s_r denotes the count of saturated nonfaces of size r, then
s_r = sum_K binom(|D(K)|, d+1-r), for 2<=r<=d.
One consequence is s_r >= binom(d-1,r-2)s_2, since every saturated missing edge corresponds to a different K with |D(K)|=d-1 and all of its induced higher nonfaces remain saturated. In dimension 4 each saturated missing edge forces three distinct saturated missing triples and three distinct saturated missing four-sets, disjoint across different base banks K. The lower element K minus D(K) need not be a minimal nonface globally; the actual link theorem applies only when it is.

These conclusions characterize equality and topology of the earlier deletion charge, not the unrestricted facet independence of C6.

## 4. Independent integer replay

check.js repeats the previous exact support-lattice, quotient-circuit and retention controls, then adds direct affine barycentric sign checks using two orientation signs against each opposite basis facet. It verifies that every saturated A has the negative chamber, its anchors form an actual face, and in the minimal case the actual full facet-star equals R * boundary(A). Independently enumerate every affine basis K and its D(K), generate its complete Boolean interval and compare the union bijectively with the original saturated-nonface enumeration, checking no duplicate bank. The 43 convex integral stocks in dimensions 2..6 yield 1984 saturated nonfaces, 848 nonempty basis intervals, 183 saturated minimal nonfaces, 33543 negative-chamber tests, 525 full-star facet checks, and all 1984 Boolean assignments match.
