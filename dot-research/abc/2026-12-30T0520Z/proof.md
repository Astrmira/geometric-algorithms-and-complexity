# C6: complete facet substitution by arbitrarily small vertex clusters is impossible

This is a general-dimensional local obstruction to a naive multiplicative construction for facet independence. In dimension four it covers inscribed macro-polytopes and inscribed refined points, but the proof needs neither inscribability nor analytic perturbation.

## 1. Statement

Fix a full-dimensional simplicial d-polytope Q, d>=2, with its original vertices \(u_1,\ldots,u_m\). For each i take a finite nonempty cluster \(C_i\) of distinct points within distance epsilon of \(u_i\); take epsilon small enough that the clusters are disjoint. Let \(Q_\epsilon=\mathrm{conv}\bigcup_i C_i\). For an original facet F of Q (with exactly d vertices), say a refined facet is a *cross-F facet* if it includes at least one point from each cluster corresponding to those d vertices. It may include other points as well; no simplicity or genericity of the refinement is assumed.

For every original vertex u_i, call a cluster point universally represented if for each original facet F incident to u_i there is some cross-F refined facet containing that point (a different refined facet may be used for each F and each point).

**Theorem.** There is an epsilon_0>0 depending only on Q such that for 0<epsilon<epsilon_0, every cluster has at most one universally represented point. In particular if a cluster contains two distinct points, the desired complete vertex-substitution incidence (all local choices represented across every old incident facet) cannot hold. The result allows the internal cluster diameter to shrink arbitrarily faster than epsilon and allows arbitrarily many cluster points; the threshold is independent of their number and separation.

## 2. Uniform convergence of the normal of a cross-facet

For each old facet F choose its outward unit normal n_F, oriented so n_F dot x is maximized on F. Its d macro vertices are affinely independent. Suppose G is a cross-F refined facet with outward unit normal n, and choose one contact \(z_j\in C_j\) for each old macro vertex \(u_j\in F\). For any distinguished one u_0 among them,
\[
n\cdot(z_j-z_0)=0,\qquad
|n\cdot(u_j-u_0)|\le 2\epsilon.
\]
The d−1 row vectors \(u_j-u_0\) are independent and have common orthogonal line spanned by n_F. Inverting their restriction to the orthogonal complement of n_F gives
\[
\|n-(n\cdot n_F)n_F\|\le C_F\epsilon
\]
with C_F depending only on the old facet. Since n is unit, for small epsilon it is O_F(epsilon) close to either n_F or -n_F. Only the first orientation is possible: some other original vertex is strictly off F with smaller n_F projection, since Q is full-dimensional; choose any point of its nonempty cluster. If n is sufficiently close to -n_F, this other point has strictly larger n-projection than z_0 by the preserved strictly positive old gap, contradicting support of G. Thus
\[
\|n-n_F\|\le C'_F\epsilon
\]
for all cross-F refined facets simultaneously and all sufficiently small epsilon. All constants depend only on Q, not on clusters.

This argument also works for a nonsimplicial original facet if the definition of cross-F requires contact in each of any fixed d affinely independent original-vertex clusters of F, and enough other macro vertices still supply the orientation gap. The stated simplicial case suffices for the substitution question.

## 3. Exclusion of two universally represented points

Fix an original vertex u_i. Suppose two distinct local points a,b in its cluster were universally represented. For each original incident facet F choose one cross-F facet containing a and another containing b, with outward unit normals n_a,n_b. Because both are supporting hyperplanes of the same refined hull (the points a,b need not otherwise be extreme), their respective inequalities give
\[
n_a\cdot(a-b)\ge0,\qquad n_b\cdot(a-b)\le0.
\]
By the uniform normal estimates of section 2 it follows that
\[
|n_F\cdot(a-b)|\le C'_F\epsilon\|a-b\|.
\]
The normals of original facets incident to a vertex of a full-dimensional polytope span all of R^d. For example, if they had a common nonzero orthogonal direction, sufficiently small displacements of the vertex in both directions along it would satisfy the incident facet inequalities with equality and all finitely many other facet inequalities strictly by their pre-existing slack. These two points would be in Q with their midpoint the original vertex, contradicting extremality.

Choose d linearly independent such incident normals and put them as rows of an invertible matrix M_i. From the last display, with a constant C_i depending only on these normals and the old supporting estimates,
\[
\|a-b\|\le \|M_i^{-1}\|\,\|M_i(a-b)\|
        \le C_i\epsilon\|a-b\|.
\]
For epsilon so small that C_i epsilon<1 this is impossible for two distinct points. Taking the minimum threshold over the finitely many original vertices proves the theorem. Notice that the factor ||a-b|| is essential: the proof does not need any cluster separation comparable to epsilon, and does not fail for micro-points with arbitrarily high-order coincident expansions.

## 4. Scope

A simple imagined recursive amplification would replace each old vertex by a tiny local high-transversal bank and require every old tetrahedral facet to be represented by all choices of one local label from each of its four clusters. The theorem rules out this complete incidence property even in a completely arbitrary close refinement of a fixed macro-polytope, without requiring tangent-scale assumptions. It also rules out the weaker property that each local label appears individually in some cross-facet for each old incident facet. It does not rule out using many but not all local labels in each facet, using additional within-cluster or mixed facets, or allowing the macro-polytope itself to change with epsilon so conditioning constants deteriorate. It makes no claim that every refinement has a large independent set.

The accompanying exact replay constructs a rational inscribed 4-simplex, replaces one vertex by two close rational sphere points in various directions, lists every full supporting facet from literal determinant signs, and checks the exclusion on original incident facets and the normal-projection estimate. Its finite examples illustrate the theorem; the proof is the norm inequality above.

