# Addendum: exact within-block distance-four double-double support, and a finite <1/2 rational instance

This strengthens proof.md by showing that doubled macros inside the same compressed block must also stay within four consecutive local positions. The earlier bound D<=K can be sharpened to D<=4. Consequently the same binary refinement has
\[
\alpha(Q)\le m-b(r-2)+4.
\]
For example r=4, b=4, K=32, m=128, N=256 gives \(\alpha(Q)\le124<128=N/2\) on a finite rational instance. The asymptotic limiting fraction remains 7/16 within this construction.

We keep exactly the same macro vertices, tangent directions, and order of scales: first fix the finite block centers, r,b,K, and all C_i=±10; then choose the local angular compression epsilon sufficiently small; after it is fixed choose the actual binary split eta sufficiently small. All required facets will be genuine strict supporting tetrahedra.

## 1. Exact local quartic coordinate for a same-block pair

Fix two local indices i<j in one compressed block, d=j-i>=4. In the exact local parameter coordinate
\[
z=\tan((t-t_0)/2)=\epsilon x/2
\]
the macro labels in this block occur at x=0,1,...,K−1. Every real trigonometric polynomial of degree at most two can be expressed in the form
\[
F_\epsilon(t)=\frac{\sum_{\ell=0}^4 A_\ell z^\ell}{(1+z^2)^2}.
\]
This follows from the half-angle formulas for cos,sin and their second harmonics; both spaces have dimension five, and the representation is injective. Conversely every such quartic numerator is of the required degree. Normalize the top coefficient to \(A_4=1\) by seeking
\[
A_\ell=(\epsilon/2)^{4-\ell} a_\ell,\quad \ell=0,1,2,3,\qquad
P_\epsilon(x)=x^4+\sum_{\ell=0}^3 a_\ell x^\ell .
\]
Then \(F_\epsilon(t)=(\epsilon^4/16)\,P_\epsilon(x)/(1+z^2)^2\). Write
\(F_\epsilon(t)=h_\epsilon-n_\epsilon\cdot u(t)\), a unique affine-functional representation on the macro curve. The constant trig coefficient (independent of center rotation) is exactly
\[
h_\epsilon=3(A_0+A_4)/8+A_2/8,
\]
since \(1/(1+z^2)^2\), \(z^4/(1+z^2)^2\) have constant Fourier coefficient 3/8, the quadratic numerator has 1/8, and both odd numerators have zero.

Seek a plane tying macro vertices i and j and perpendicular to their designated split directions \(v_i(\epsilon),v_j(\epsilon)\). These conditions are four affine-linear equations in the four unknown a_ell:
\[
P_\epsilon(i)=P_\epsilon(j)=0,\qquad
F_\epsilon'(t_k)+\frac{\epsilon^3 C_k}{6K_0}
                     \bigl(-F_\epsilon''(t_k)+K_0h_\epsilon\bigr)=0
\quad (k=i,j).
\]
The last equations are exactly n_epsilon dot v_k=0, by the definition of w_2 and because k is a contact.

On the value-zero subspace, put \(D_k=1+(\epsilon k/2)^2\). Exact differentiation of the half-angle expression with \(dx/dt=(1+z^2)/\epsilon\) gives at that root
\[
F_\epsilon'(t_k)=\frac{\epsilon^3}{16D_k}P_\epsilon'(k),\qquad
F_\epsilon''(t_k)=\frac{\epsilon^2}{16}P_\epsilon''(k)
 -\frac{3\epsilon^3 z_k}{16 D_k}P_\epsilon'(k).
\]
One may therefore replace the derivative equations by these expressions jointly with the two value equations; the system is unchanged on their solution set. Multiplying the last two equations by \(16/\epsilon^3\), its coefficients extend continuously to epsilon=0. The limiting system is the monic-quartic Hermite interpolation problem
\[
P(i)=P(j)=0,\qquad P'(i)=-C_i,\quad P'(j)=-C_j.
\]
It is uniquely solvable: the difference of two solutions would be a cubic of double zeros at two distinct indices, hence zero. Thus the 4-by-4 coefficient matrix is nonsingular at zero, and for all sufficiently small epsilon there is a unique solution with bounded coefficients continuously converging to the Hermite solution. In particular the chosen normalization A_4=1 is legitimate, h_epsilon→3/8, and the exact tangent equations hold (this is not just leading-order matching).

Further, the four homogeneous affine-functional contact/tangency equations have total rank four in the five numerator coefficients: the submatrix on the four unknowns with A_4 fixed is invertible. Therefore the contact chord and the two tangent vectors v_i,v_j have rank three in R^4; their common normal line is exactly the desired supporting normal line, not a higher dimensional degeneracy.

## 2. Positivity of the limiting Hermite polynomial at all other local indices

Write x=i+z_0, so the tied index j corresponds to z_0=d (here z_0 is an integer local-coordinate difference, not the half-angle variable z). The solution is
\[
P(i+z_0)= z_0(z_0-d)\left[z_0(z_0-d)+
       \frac{C_i(d-z_0)-C_j z_0}{d^2}\right].
\]
It is monic, has both required zero values, and differentiating at z_0=0,d gives -C_i,-C_j, respectively. It is positive at every other integer z_0, as follows.

For 1<=z_0<=d−1, the first factor is negative of magnitude at least d−1, while the absolute perturbation in brackets is at most \(10/d\). Since d>=4, \(d(d-1)\ge12>10\), so the bracket remains negative and the product is positive.

For z_0 outside [0,d] write its distance to the nearer endpoint as the positive integer w. The first factor is \(w(d+w)>0\), and the absolute perturbation is at most \(10(d+2w)/d^2\). The inequality
\[
d^2w(d+w)/(d+2w)>10
\]
holds for every d>=4,w>=1: the ratio \(w(d+w)/(d+2w)\) is strictly increasing in w>0 (differentiate, numerator \(d^2+2dw+2w^2>0\)), so its minimum over w>=1 is \((d+1)/(d+2)\ge5/6\); multiplying by \(d^2\ge16\) gives at least 40/3>10. Thus the bracket remains positive. This proves strict positivity at every other local integer.

Since \(P_\epsilon\to P\) coefficientwise, the actual \(F_\epsilon\) has positive gap at every other macro vertex in its same block for all sufficiently small epsilon. At macro vertices in any other compressed block the affine trig polynomial converges to \(\sin^4((t-t_0)/2)\), which is strictly positive at their distinct block centers. Therefore n_epsilon is a strictly supporting normal tying exactly the old macro pair i,j, perpendicular to both designated tangent directions, with their rank-three condition as proved above.

After fixing epsilon, apply the same actual split eta sufficiency argument as for cross-block pairs in proof.md. The four clone points are affine independent for small eta, their normals converge to the strictly supporting normal just constructed, and all other macro gaps stay strict. This gives genuine tetrahedral facets of type 2+2 for **every same-block pair whose local index distance is at least four**. All choices and inequalities hold simultaneously as the sets are finite. The construction remains rational.

## 3. Sharper global count

Every two macros from different blocks have a designated 2+2 facet by the earlier proof. Now any two macros in the same block of index distance >=4 also have one. Thus doubled clusters of an independent subset are all in one block and their pairwise index distances are at most three, so there are at most four of them globally. The local empty-cluster argument of proof.md is unchanged and gives at least b(r−2) empty clusters. Hence \(\alpha\le m-b(r-2)+4\).

For r=4 and b=4, K=32, take the four block centers at the quarter-turn orbit of t=0, with epsilon,eta rational small enough. The macro vertices span R^4: even any two distinct offset quarter-turn orbits have independent second harmonic directions when their small angle difference is not a multiple of pi/2. The equal-weight sum is zero by the quarter-turn symmetry; hence zero is inside. The resulting 256-point rational inscribed hull can be made simplicial by preserving strict specified facets with a further arbitrarily small generic rational perturbation on the sphere. Since m=128 and at least8 macro clusters are empty whereas at most4 are doubled, \(\alpha\le124\).

The replay constructs this exact finite instance with specified rational epsilon,eta and checks *all* requisite within-block lifts and required 2+2 facets by literal rational supporting line/hyperplane tests. It additionally checks limiting Hermite positivity and the exact finite transformed system. As before this finite <1/2 result is a property of binary substitution, not an improvement over the known unrestricted four-dimensional sublinear-fraction construction.

