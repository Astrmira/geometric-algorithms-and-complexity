# A5: integrate a non-tensor two-parameter horizontal family for three labels in dimension six

## Main theorem

Let r≥2 groups each consist of three unit directions in R^6. Fix 0<a<1. There exist c_a>0 and a full comparison realization with

    b_{g,i}·b_{g,j} ≤ a−c_a/r                (i≠j),
    b_{g,i}·b_{h,j} ≥ a+c_a/r                (g≠h, all i,j).

Thus the maximum actual common angular margin γ_max(r) for full groups of size 3 in dimension 6 is at least Ω_a(r^(−1)), improving the prior one-dimensional tensor lower r^(−2) in this dimension. The general normal pair-coordinate upper γ_max(r)=O_a(r^(−2/3)) from A5-full-multipartite-pair-margin is not matched. The exact uniform dimension m+ceil(m/2)=5 for this group size remains unchanged. The improvement here is one dimension above that minimum.

The construction integrates explicit rational compatible first jets using the flat tautological connection of a graph in the Grassmannian. It uses the classical local Cauchy–Kowalevski theorem for analytic first-order PDE. It is an existence proof for a fixed analytic chart with a strictly positive (not explicitly evaluated here) local radius. Finite exact physical controls use the chart's independently verified second-order truncation, not a numerical PDE solution. The theorem does not claim a computable optimal constant or a closed finite-margin exponent.

## 1. Actual base and prescribed derivatives

It is convenient to use R^3⊕R^3 with the fixed positive inner product

    <(u,v),(u',v')> = u^T G u' + v·v',
    G=(1−a) I_3+a J_3.

This is linearly isometric to ordinary R^6 by (u,v)→(G^(1/2)u,v). At the common initial group, the three actual sites are the columns of (I_3;0). All within-group offdiagonal products are a.

Choose the two matrices below; columns are indexed by the three labels:

    A = [[1,−16,−2],[0,0,−1],[0,46,−1]],
    B = [[0,0,−1],[1,−1,−1],[0,4,−19/46]].

They specify derivatives in the normal three-space with respect to the first and second parameters. A is invertible (det A=46). Put S=A^T B, which is symmetric, explicitly

    S=[[0,0,−1],[0,184,−3],[−1,−3,157/46]].

For a parameter tangent v=(v_1,v_2) define F_i v=(A v_1+B v_2)_i, meaning column i of the matrix v_1 A+v_2 B. Direct rational products give

    −F_1^T F_2=[[16,0],[0,1]],
    −F_1^T F_3=[[2,1],[1,1]],
    −F_2^T F_3=[[14,3],[3,15/23]].

All symmetric positive definite by positive first leading minors and determinants 16,1,3/23 respectively. These are the compatible jets in A5-full-multipartite-smooth-jet-obstruction, but the present proof establishes an actual local analytic family realizing them.

## 2. Integrate a graph with flat tautological connection

Let X(x,y) be a 3×3 matrix and let the three-plane W(x,y) be represented by the columns of the 6×3 matrix W=(I;X) in the metric above. Its induced Gram is M=W^* W=G+X^T X, where * is the adjoint for the fixed ambient metric. Its induced connection matrix in this (not orthonormal) frame is

    Ω_i=M^(-1) X^T X_i,  i∈{x,y}.

This is because W^* W_i=X^T X_i. Equivalently W Ω_i is the orthogonal projection of W_i onto its plane; W_i−WΩ_i is normal.

Define X by the analytic first-order system

    X_y=(I+X G^(-1) X^T)(X_x^T)^(-1) S,
    X(x,0)=x A.

The initial X_x=A is invertible. The right-hand side is a real analytic function of X and X_x on the neighborhood det X_x≠0. Classical Cauchy–Kowalevski, for an analytic first-order system solved for the y derivative with analytic initial data on y=0, gives a unique real analytic solution in an open neighborhood of (0,0). Here the nine entries of X are the unknowns, X_x is the sole tangential derivative, and the stated determinant condition supplies the required analytic right-hand side. Shrink the neighborhood to preserve the determinant condition. At the origin X=0, X_x=A, X_y=(A^T)^(-1) S=B.

Let C=I+X G^(-1) X^T, a positive definite 3×3 matrix. The Woodbury identity gives

    I−X M^(-1) X^T = C^(-1).

Our PDE forces X_x^T C^(-1) X_y=S, and thus this matrix is symmetric everywhere.

For clarity, the full curvature identity in these coordinates is

    M (∂_x Ω_y−∂_y Ω_x+[Ω_x,Ω_y])
      = X_x^T C^(-1) X_y−X_y^T C^(-1) X_x.

It follows by differentiating M Ω_i=W^*W_i=X^TX_i and using M_i=W_i^*W+W^*W_i. In detail, after subtracting mixed derivatives of W, the right side before normal projection is W_x^*W_y−W_y^*W_x; remaining terms are −W_x^*W Ω_y+W_y^*W Ω_x. Combining gives W_x^*(I−W M^(-1)W^*)W_y minus the transpose, whose lower-block metric is exactly I−X M^(-1)X^T. This proves the displayed identity independently of any choice of orthonormal frame.

Consequently this connection has zero curvature. On a small open rectangle centered at the origin there is an actual real analytic parallel frame P solving

    P_x=−Ω_x P,   P_y=−Ω_y P,   P(0,0)=I.

One can obtain it by first solving the analytic ODE P_x=−Ω_x P along y=0 and then solving P_y=−Ω_y P from that initial curve. Standard analytic dependence on ODE parameters gives analyticity; for existence of the desired C² family smooth dependence suffices. To verify the other equation, set E=P_x+Ω_x P. Differentiation and zero curvature yield E_y=−Ω_y E with E(x,0)=0, so E=0 by linear ODE uniqueness. Invertibility follows from the same linear ODE along coordinate lines, or from the Gram identity below.

Write the new actual three-column stock as D=WP=(P;X P), with labels d_i. Then

    D^* D = P^T M P = G,
    D^* D_x = D^* D_y = 0.

For the first equality, differentiate P^T M P in each variable. The connection metric identity M_i=Ω_i^T M+MΩ_i cancels all three terms; the value at the origin is G. For the second identity substitute P_i=−Ω_i P in D^*D_i=P^T(X^T X_i P+M P_i). Thus the family is exactly horizontal and each group has actual unit sites with within dot a. At the origin Ω_i=0, hence P_i=0, so its two derivatives are exactly the prescribed normal matrices A,B.

## 3. Actual quadratic cross gap

For i≠j define h_ij(z,w)=<d_i(z),d_j(w)>. On the diagonal h_ij(z,z)=a, and horizontal motion implies ∂_w h_ij(z,w)|_(w=z)=0. By differentiating the identity <d_i(z),∂_t d_j(z)>=0 with respect to another coordinate, the Hessian in w at the diagonal has entries

    [∂²_w h_ij(z,z)]_(s,t)
        = −<∂_s d_i(z),∂_t d_j(z)>.

At the origin this is exactly −F_i^T F_j, positive definite for each of the six ordered distinct-label comparisons by §1. Because d_i are analytic, the actual Hessian at general (z,w) depends continuously on both. There exist a closed square Q around the origin contained in the chart and a constant κ>0, such that every one of these Hessians has quadratic lower bound 2κ I on Q×Q. Integrate Taylor's formula in w along the straight segment in Q from z to w to obtain

    <d_i(z),d_j(w)> ≥ a + κ ||z−w||²    for i≠j, z,w∈Q.

No approximate curvature claim suffices for this argument: it uses the exact horizontal connection just proved and the strict Hessian at the initial true stock. The bound holds for both ordered labels and all pairs in Q. Shrink Q further if needed so the same-label cross products are all ≥a+(1−a)/2, by continuity at the common initial stock where they equal one.

## 4. Perturb to the full finite strict table

In the fixed small square Q of side ℓ>0, a grid with k=ceil(sqrt(r)) sites along each coordinate gives k²≥r distinct parameters, with separation at least ℓ/k (using any interior grid convention). Choose any r. Then every distinct-label cross excess is at least κℓ²/k²≥c0/r for c0>0 since r≥2 implies k²≤4r.

We must also make all distinct within-group dots strictly less than a. This is a change to actual sites, not a relabeling. Let s=1+2a and choose a scalar t>0 small. In each group D(z), set

    ̃d_i(z)=d_i(z)−t Σ_j d_j(z),
    δ=s(2t−3t²).
    b_i(z)=̃d_i(z)/sqrt(1−δ).

By the exact original Gram G, all new norms before normalization have square 1−δ, and all within offdiagonal products have value a−δ. Thus normalized within dots are

    (a−δ)/(1−δ) = a − (1−a)δ/(1−δ).

For 0<t≤1/(20s), δ∈[s t,2s t] and δ≤1/10. The within deficit is at least (1−a)s t. The norm of the unnormalized perturbation is t sqrt(3s)≤3t, and normalization changes a vector by absolute norm |1−sqrt(1−δ)|≤δ≤2s t≤6t. Thus each unit site changes by at most 9t and any pair dot by at most 18t. Pick t=c1/r where c1>0 is fixed sufficiently small that t≤1/(20s), 18t≤c0/(2r), and 18t≤(1−a)/4. Every cross comparison keeps a positive excess at least min(c0/(2r),(1−a)/4), and every within comparison has deficit at least (1−a)s c1/r. Taking the minimum of these fixed positive coefficients proves the common margin Ω_a(r^−1). It also ensures distinct sites: any coincident labels contradict the within/cross strict signs to another label, and same-group coincidence directly contradicts their dot<a. This is an actual realization in dimension six after applying the fixed linear isometry of the metric space to Euclidean R^6.

For any fixed equal-radius hyperbolic threshold a∈(1/2,1) the same directional stock realizes the corresponding comparison table; multiplying its unit directions by the common inverted radius gives the actual sites. The margin stated here is angular dot margin, not a geodesic perturbation radius.

## 5. Independent exact replay

Run `node A5-three-label-two-parameter-horizontal-margin-replay.js`. It does not solve an analytic PDE numerically. It independently checks the prescribed matrix products and graph projection/curvature identity at rational nonzero graph states (with the PDE velocity imposed there). It also builds explicit finite **actual** stocks using the second-order Taylor model of the chart:

    X_0=xA+yB,
    P_2=I−(1/2)G^(-1) X_0^T X_0,
    D_0=(P_2;X_0P_2).

Indeed the analytic equation implies X_{xx}=X_{xy}=X_{yy}=0 at the origin (differentiate the PDE using X=0, initial X_{xx}=0, X_{xy}=0); P's first derivative vanishes and its second-order term is this one by the horizontal differential equations. These facts need only be used for interpreting the controls, not the proof above. In every finite bank we construct D_0 exactly with rational entries, apply the explicit within-group common-sum transformation and normalize each actual site. A dot comparison is certified by squaring rational inner products against the actual product of the two squared norms, after checking signs; no floating-point thresholds. The exact finite controls do not prove the fixed analytic chart radius or its asymptotic Ω(r^−1) claim; that comes from §§2–4. They independently demonstrate that the first jets and within-perturbation are consistent with genuine full physical tables.

The proof relies only on standard local existence of analytic PDE/ODE, explicit flat-connection calculation, and ordinary quadratic Taylor/packing geometry; no unresolved integration conjecture is assumed.

Replay output: 16 actual physical banks (four exact thresholds a=1/4,1/2,3/4,99/100 and grids k=2,3,5,8), 1,224 actual sites, 86,112 complete normalized actual comparisons (1,224 within, 84,888 across including 28,296 same-label cross), 24 off-origin rational graph states with 72 exact curvature/projection controls, and 87,461 total assertions. Each common-margin control is exact; maximum tested coordinate bit length is recorded in the data file.
