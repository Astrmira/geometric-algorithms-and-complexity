# Any positive-definite unit-trace covariance has a nondegenerate spherical simplex realization

For any real symmetric positive-definite d-by-d matrix C with trace C=1, there are d+1 unit vectors z_j in R^d, affinely independent, and strictly positive weights lambda_j summing to one, with
    sum lambda_j z_j=0,
    sum lambda_j z_j z_j^T=C.
Moreover if mu is the least eigenvalue of C, each lambda_j>=mu/(1+mu).

Proof: Consider the real symmetric trace-zero (d+1)-by-(d+1) matrix diag(C,-1). Any real symmetric trace-zero matrix admits an orthonormal basis in which all diagonal entries vanish: if nonzero it has positive and negative directions, so by continuity there is a unit vector with zero quadratic value; restrict to its orthogonal complement, where the trace remains zero, and induct. (If the form is zero, any vector suffices.) Write these orthonormal column vectors as (x_j,y_j), x_j in R^d. Zero quadratic value means x_j^T C x_j=y_j². The y_j cannot vanish, because C is positive definite and the column is unit. Set
    lambda_j=y_j²,
    z_j=C^(1/2)x_j/y_j.
Then z_j is unit, sum lambda_j=1, and the weighted mean is C^(1/2) sum y_j x_j=0 by row orthogonality. Covariance is C^(1/2)(sum x_j x_j^T)C^(1/2)=C. If sum a_j z_j=0 and sum a_j=0, then the vector with entries a_j/y_j lies in the one-dimensional kernel of the matrix of x_j columns, hence is proportional to the last-row vector y. So a_j is proportional to y_j², and sum a_j=0 forces all a_j=0. Affine independence follows. Finally lambda_j=x_j^T C x_j>=mu(1-lambda_j), proving the uniform weight bound.

For any SPD quadratic form Q, conjugating by Q^(-1/2) gives a simplex on its unit boundary with prescribed SPD covariance Sigma satisfying tr(Q Sigma)=1 and weighted mean zero. The center is a strict convex combination of its vertices and the minimal Q-enclosing radius is exactly one.

A useful sensitivity consequence for a single such simplex P_i: in a nearby SPD metric Q+E, solve the d linear equal-power equations for a center c(E) through all d+1 vertices. Because the edge differences are independent, c(E)=O(||E||). Using the original positive zero-mean weights, the common squared radius is exactly 1+tr(E Sigma)+c(E)^T(Q+E)c(E). The covariance lower bound and this enclosing center give
    R_{Q+E}(P_i)^2=1+tr(E Sigma)+O(||E||²).
Uniform constants are available over compact positive-definite covariance families with a uniform positive least eigenvalue: the weighted column realization and affine difference rank above yield a uniform conditioning bound (or compactness of all such weighted nondegenerate spherical simplexes, with positive lower weight and covariance least eigenvalue).

This isolates why a naive full-parameter sparse palette lower via arbitrary covariance gradients does not automatically work: different simplex groups usually have different first-order center adjustments c_i(E), so a collection of groups individually fitting a metric need not fit under one common translation. The rigorous rank-one-pair lower avoids this issue by centered simultaneous fits. No asserted lower for the full Grassmann parameter exponent is made here.

