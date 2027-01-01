# C6/C2 bridge: finite-contact analytic parameter-jet dimension bound

Let W be a finite-dimensional independent real-analytic univariate function space on a connected interval I. Let Θ⊂R^p be a nonempty open parameter domain, and let r_1(θ),…,r_q(θ)∈I be analytic, distinct at each θ. Suppose for every θ∈Θ there exists a nonzero f∈W vanishing to order at least s≥1 at every r_j(θ). Let v_j=∇_θ r_j(θ₀) at a suitably chosen generic parameter θ₀ in a smaller open patch. For k=0,…,s let R_k be the rank of the evaluation matrix of all degree-k homogeneous monomials in p variables at v_1,…,v_q (the order-zero rank is 1). Then

dim W ≥ Σ_(k=0..s) R_k.

More precisely, one may take θ₀ in any nonempty open patch on which the indicated velocity ranks have fixed lower bounds; the conclusion then holds with those lower bounds. This is the finite multi-contact counterpart of the open-hyperplane parameter-jet lemma T12100. Neither uniform contact multiplicity nor a preassigned analytic choice of witness is assumed.

## Proof

Fix a basis of W. Evaluate it and its first s−1 ordinary derivatives at all q moving roots. These are finitely many analytic rows of a matrix of linear homogeneous constraints on coefficient vectors. Existence of nonzero witnesses means their rank is at most dim W−1. At a parameter attaining maximum rank choose a nonsingular minor, valid on a smaller open neighborhood. Fix free coordinates to those of a nonzero kernel vector at the chosen parameter, including some nonzero free coordinate. Solve the selected rows by that minor. As the full rank remains maximal and selected rows span the row space, every constraint is satisfied. This gives a nonzero analytic coefficient section f(θ)∈W on an open neighborhood. The same procedure can start in any initial nonempty open subpatch.

For each root j, let h_j≥s be the minimum attained vanishing order of f(θ,t) at t=r_j(θ) on that neighborhood. It is finite because each fixed f(θ) is nonzero analytic. The h_j-th derivative evaluated at the root is an analytic scalar function of θ, not identically zero. Its nonvanishing set is open and dense in a smaller connected parameter neighborhood. Intersect these q sets to choose one parameter θ₀ and smaller neighborhood where all q contact orders equal their individual minima h_j. All lower contact derivatives were identically zero by the minimum definition. Locally near the j-th moving root we thus have the analytic factorization

f(θ,t)=(t−r_j(θ))^(h_j) g_j(θ,t), with g_j(θ₀,r_j(θ₀))≠0.

This follows by Taylor expansion in t−r_j(θ); it is valid on a common nearby parameter patch, separately near each distinct root.

All parameter derivatives D^α_θ f at θ₀ belong to W since the coefficient vector is analytic. If |α|=k≤s≤h_j, their leading expansion at the j-th root is

D^α_θ f(θ₀,t)=(-1)^k (h_j)_k v_j^α (t−r_j(θ₀))^(h_j−k) g_j(θ₀,t) + a multiple of (t−r_j(θ₀))^(h_j−k+1).

Here (h)_k is the falling factorial. The unique terms reducing the contact exponent by exactly k differentiate the factor k times, each time with a first derivative of r_j. Any derivative falling on g_j or a higher derivative of r_j loses at least one such reduction. This formula holds even when a velocity monomial vanishes. Derivatives of lower parameter order have higher vanishing order at that root.

For each k select R_k multiindices of order k whose degree-k velocity columns are linearly independent. At k=0 select f itself. We claim all the selected functions are independent in W. In any linear relation, consider the largest parameter order k still having nonzero coefficients. For each j evaluate the ordinary t derivative of order h_j−k at t=r_j(θ₀). All lower parameter orders vanish in this test. The leading expansion above produces a nonzero row scalar (depending on j,k) times the velocity monomials. The independent selected columns force all coefficients of order k to be zero. Descending inductively removes all orders, a contradiction. This proves the bound.

## Application: equally spaced finite roots, no collapsing step required

For r_j(a,b)=a+j b, j=0,…,q−1, b≠0 and (a,b) in an arbitrary open patch, velocities are (1,j), so R_k=min(k+1,q) by the Vandermonde rank. If the contacts are at least double (s=2), then

dim W ≥ 1 + min(2,q) + min(3,q).

For q≥3 this is six. For q=2 it gives five; for q=1 it gives three. More generally the total for multiplicity s is (s+1)(s+2)/2 if q≥s+1, and q(s+1)−q(q−1)/2 otherwise.

The same ranks hold for nonlinear analytic reparametrization r_j(a,b)=T(a+j b) on a patch with T' nonzero at all the contacts: each velocity is T'(a+j b)(1,j), whose order-k monomial row is rescaled by a nonzero factor. Thus a nonconstant regular rank-one source chart of a feature surface supports the same conclusion along any transverse source line, without requiring b→0.

The q≥3 double-contact six-dimensional lower bound holds on any open (a,b)-patch, even one bounded away from b=0. We do not claim attainability in dimension six. For q=3, a polynomial of degree six with all three double roots naturally lives in seven dimensions. It may be possible to strengthen the general bound using additional structure; we do not assert six is optimal for the univariate q≥3 problem. The independent high-contact collision proof in c6-hj-analytic-dictionary-dimension establishes the stronger 2q+1 lower when arbitrarily small steps are included, and seven is attained for q=3 by the full degree-six polynomial system. For q=2, the full degree-four system attains five.

This lemma is independent of nonnegativity: exact multiplicities suffice. Nonnegative analytic zeros in an interior interval supply the required double multiplicity. It explains the common jet mechanism with T12100 while explicitly retaining the finite source contact set.
