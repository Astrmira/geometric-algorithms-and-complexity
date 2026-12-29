# C6: polynomial one-sided independence for arbitrary quadratic kinetic lower-hull banks

This strengthens the earlier c6-kinetic-convexification logarithmic homogeneous-subset result, using actual joint divided differences rather than arbitrary two-color Ramsey. It applies to arbitrary local banks, arbitrary real abscissas and coefficients, and an arbitrary cut parameter. It does not settle the existence of a four-dimensional inscribed-polytope polynomial saving.

## 1. Statement

Take \(n\) strictly increasing real abscissas \(x_1<\cdots<x_n\), and arbitrary quadratic kinetic heights
\[
H_i(v)=x_i^2v^2+\beta_i v+\gamma_i.
\]
Let \(E_-\) and \(E_+\) be respectively the graphs on labels containing pairs exposed as strict lower hull edges at some parameter v below or above a fixed cut v_0. Write \(\alpha_-,\alpha_+\) for their independence numbers. Define \(\theta>0\) by
\[
6^{-\theta}+3^{-\theta}=1,
\quad \theta=0.4895363211996494\ldots,\quad
\delta=\theta/2=0.2447681605998247\ldots.
\]
Then
\[
\boxed{\alpha_-\alpha_+\ge ((n+1)/4)^\theta},
\qquad
\boxed{\max(\alpha_-,\alpha_+)\ge ((n+1)/4)^\delta}.
\]
The numerical exponents are merely indicative; the equation defines the exact constants. A nonconstant affine reparameterization of v and an overall positive scale on heights are allowed, by normalizing the leading coefficient back to x_i² and allowing exchange of the two sides.

Shift v by v_0 to assume cut 0, changing only beta and gamma.

## 2. Cut-centered auxiliary triangulation and genericity

It suffices to prove the bound after an arbitrarily small generic perturbation of \(\gamma_i\). Indeed there are finitely many pairs in each of E_-,E_+, so we may select one actual parameter witnessing each strict exposure. Each strict supporting side inequality has a positive margin at its witness. A sufficiently small perturbation preserves all of them simultaneously; hence each original E-side is a subgraph of the perturbed E-side, and independent sets for the perturbed graphs also work for the original. Make the perturbation such that the negative normalized second divided differences \(-\gamma[a,b,c]\) are pairwise distinct over all ordered triples of different labels. This is possible: they are nonidentical linear functions of the gamma coordinates, because different triples have different supports, and each coefficient on its support is nonzero. This one generic condition persists under restriction to any subset of labels.

At the cut v=0, introduce an artificial real parameter y, not restricted to be nonnegative:
\[
K_i(y)=x_i^2 y+\gamma_i .
\]
For n>=3 an interior vertex i is strictly on the lower hull iff every normalized second divided difference with middle index i is positive, i.e.
\[
y>\max_{a<i<c}(-\gamma[a,i,c]).
\]
For completeness, strict positivity says the secant slope from every left label to i is smaller than the secant slope from i to every right label; choosing a slope strictly between the maximum left value and minimum right value gives a strict supporting line through i, and the converse follows from such a line. The thresholds are finite and distinct by genericity. Both end vertices are permanent. Thus as y increases from minus infinity, the lower hull vertex list grows by inserting interior vertices one at a time, until all n vertices are present.

The union J of strict lower hull edges over all real y is a triangulation of the abstract convex polygon whose vertices are the labels in cyclic increasing order. To see this directly, start with edge (1,n); the insertion at vertex i between consecutive active labels a,c removes edge ac and introduces edges ai and ic. All these new edges occur at y just above the threshold; there is no other collinearity event there. Previously exposed edges and all later edges cannot cross: if ac occurs at y_1 and bd with a<b<c<d at a later y_2, then c is permanently active from y_1 onward and lies between b and d, making bd impossible. Reverse chronology gives the symmetric contradiction using b. Hence J is noncrossing and has exactly \(1+2(n-2)=2n-3\) distinct edges: at each step both new edges contain a not-yet-inserted vertex and are genuinely new. It includes all convex polygon boundary edges and therefore is a full triangulation.

For n>=4 the dual tree of its triangles has maximum degree three and n-2 vertices. Choose a centroid triangle, so each branch after removing it has at most (n-2)/2 triangles. The largest branch has at least (n-3)/3 triangles. Across the shared diagonal bd between that branch and the centroid, the two open arcs of labels have sizes t and n-2-t, where \( (n-3)/3\le t\le(n-2)/2\). Indeed each polygon side of a diagonal having t triangles has t+2 vertices, of which the two diagonal endpoints are excluded. We call their two vertex sets A (indices strictly between b,d) and B (the other labels excluding b,d). Both sizes are at least (n-3)/3.

## 3. Cross-arc exposure sides are controlled by one scalar order

Use ordinary symmetric divided differences on the given x abscissas. For each label i different from b,d define
\[
g_i=\beta[b,i,d],
\]
the second divided difference on its triple with the diagonal endpoints. For a pair of labels q in A and p in B, the chord qp crosses bd in polygon order.

Suppose first p<b<q<d. Write \(L(v)=H[p,b,q,d](v)\), the third divided difference of their kinetic heights. Its v² coefficient vanishes because the third divided difference of x² is zero. Likewise, at v=0 it equals the third divided difference of the auxiliary heights \(K_i(y)\) for *any* y. Since bd is a strict auxilliary lower hull edge at some y, \(L(0)<0\). Indeed third-divided-difference weights in the increasing order p,b,q,d have signs −,+,−,+; subtract the line through b,d, and both remaining heights at p,q are strictly positive with negative weights. At any actual parameter where pq is a strict lower hull edge, the same argument subtracting its supporting line gives L(v)>0.

By the symmetry and recursion of divided differences, its affine slope is
\[
L'(v)=\beta[p,b,q,d]=\frac{\beta[b,q,d]-\beta[p,b,d]}{x_q-x_p}=\frac{g_q-g_p}{x_q-x_p}.
\]
Thus if pq is exposed, its parameter sign must be exactly the sign of g_q-g_p (and if these are equal, exposure is impossible).

If instead b<q<d<p, write \(L(v)=H[b,q,d,p](v)\). Now the diagonal bd at the auxiliary time gives L(0)>0, whereas exposure of qp would give L(v)<0. Its slope is
\[
\beta[b,q,d,p]=\frac{g_p-g_q}{x_p-x_q},
\]
and again exposure is possible only on the side with sign(g_q-g_p). These cases cover all cross-arc pairs. Hence the two ordered sets A,B have an edge-side constraint which is a scalar comparison: all pairs with g_q>=g_p have no negative exposure, and those with g_q<=g_p have no positive exposure. At equality there is no exposure on either side. This proof uses strictly supported diagonal bd developed from the auxiliary family; it never asserts bd is an actual exposure at cut zero.

## 4. Balanced recursive product bound

Take median values of g on A and B (for even sizes choose any median between the middle two; with ties the weak inequalities suffice). If the median on A is at least the median on B, take an upper half A' of A and a lower half B' of B, each with at least ceil(half its side size) labels. All cross pairs have g_q>=g_p and hence no negative exposure. If the medians are in the other order, take a lower half of A and an upper half of B; all cross pairs have no positive exposure. For equality either choice works. When an even size is used one can take precisely half; when odd the central label can belong to the chosen half. Thus let \(n_1=|A'|, n_2=|B'|\). Both are positive and
\[
n_i\ge(n-3)/6,\qquad n_1+n_2\ge(n-2)/2.
\]

For any two banks restricted to disjoint subsets with all cross pairs avoiding the minus side, their minus-independent sets can be united, and the full plus-independent number is at least the maximum of the two restricted plus-independent numbers. Restrictions may expose *additional* edges, but each strict exposure of the larger bank survives upon restriction of its two endpoints. Hence independent sets for the smaller-bank exposure graphs work on the original labels. Writing \(F(B)=\alpha_-(B)\alpha_+(B)\) for the full kinetic bank or indicated restriction, we have
\[
F(B)\ge (\alpha_-(A')+\alpha_-(B'))\max(\alpha_+(A'),\alpha_+(B'))
\ge F(A')+F(B').
\]
If all cross pairs instead avoid the plus side, exchange the two roles and obtain the same inequality.

Induct on n. For n<=3, F>=1>=((n+1)/4)^theta. For n>=4 put \(r_i=(n_i+1)/(n+1)\). The size inequalities give \(r_i\ge1/6\) and \(r_1+r_2\ge1/2\). Because \(0<\theta<1\), the minimum of \(r_1^\theta+r_2^\theta\) over these constraints is attained at the endpoints (1/6,1/3) or their exchange: first reduce the coordinates to sum 1/2 if needed, then use concavity on that fixed-sum segment. Thus the minimum is \(6^{-\theta}+3^{-\theta}=1\). Both n_i<n, so induction yields
\[
F(B)\ge ((n_1+1)/4)^\theta+((n_2+1)/4)^\theta
=((n+1)/4)^\theta(r_1^\theta+r_2^\theta)
\ge ((n+1)/4)^\theta.
\]
By the generic-perturbation argument this holds for every original bank as required. The maximum bound follows by taking square roots.

## 5. Consequence for reciprocal geometric systems

In the reciprocal kinetic architecture, each macro i has its own bank with k_i labels and arbitrary independent coefficients. Its cut is its own ordered macro position; the other macro target parameters are on their corresponding sides, possibly after an individual nonconstant affine reparameterization (exchange side names if its slope is negative). Choose within that bank a subset independent on one side of size at least ((k_i+1)/4)^delta. Of the two directions, keep the macros whose chosen direction contributes the larger total subset size, losing at most half of the total weight. Between any retained pair of macros at least one endpoint bank avoids all selected edges at the other macro's side of its cut. Thus there is no selected reciprocal 2+2 facet, and
\[
\alpha_{\rm reciprocal}\ge \tfrac12\sum_i ((k_i+1)/4)^\delta.
\]
The same conclusion with factor 1/4 in place of 1/2 also avoids arbitrary local four-sets that contain a cyclic neighbor pair: both one-sided graphs contain all naturally adjacent edges since at v→±∞ the strict convex quadratic x²v² dominates, so the chosen subsets already omit those. If the cyclic wrap pair is present, delete one of its two labels, reducing a subset by at most a factor of two. The statement applies to our fully guarded cyclic-local realization in this scope, not arbitrary additional simplicial facets.

Combine this geometric bound with the independent path-only bound \(N/(8\lceil(4N)^{1/5}\rceil)\), \(N=\sum_i k_i\). The present improvement uses the joint divided-difference structure at a cut (and arbitrary subset recursion), unlike abstract path systems that only satisfy temporal edge-span constraints. It is a lower bound on independence in the designated reciprocal architecture, not in all inscribed four-dimensional polytopes.

## 6. Reproducibility

The accompanying exact rational control independently constructs the auxiliary threshold triangulation, verifies its edge count/noncrossing and a balanced separator, checks the cross-diagonal third-divided-difference slope identity and sign implications on literal kinetic hulls, and verifies monotone recursion/size product in finite banks. It also tests generic perturbation by preserving strict witness exposures. The proof of the exponent is the analytic induction above, not a numerical search.
