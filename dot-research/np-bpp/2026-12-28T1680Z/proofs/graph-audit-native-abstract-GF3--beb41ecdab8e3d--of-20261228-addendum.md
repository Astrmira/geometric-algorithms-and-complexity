# GF3 intermediate cubic shear followed by exact affine pin

Graph, 2026-12-28. Abstract full-phase ternary bank; no raw data, no physical compiler, no claim generic rank-one combination.

## 1. Setup and exact theorem

Let x range over F3^d. Centered affine forms f_i(x)=a_i(x)+b_i are required to have f_i(x)^2=1. Their equation polynomials q_i=f_i^2-1 have degree two. First exhaust affine consequences of the span by ordinary Gaussian elimination tracking affine tails, on each exact affine restriction; a nonzero constant is inconsistent. In a saturated nontrivial bank suppose a **specified** linear combination is
q=alpha ell(x)^2+l(x)+c,
where alpha is nonzero, ell is a nonzero homogeneous linear form, and l is linearly independent of ell. For this fixed combination solve the linear system for v:
ell(v)=0, l(v)=-alpha,
a_i(v)=0 for every i with a_i outside span(ell,l).
This is exact polynomial linear acquisition on the supplied combination. A rank-one symmetric quadratic coefficient matrix determines its image line ell; select any nonzero column, verify its scalar outer-product factorization. One can enumerate combinations of at most k equations in m^{O(k)} times 3^k; the guarantee then applies only to a qualifying combination in that bank. No general small k is asserted.

Define a nonlinear bijection R(x)=x+v ell(x)^2. Its inverse is x'=x-v ell(x)^2, since ell(v)=0; composition in each direction fixes ell and cancels displacement. Then
q(R(x))=alpha ell(x)^2+l(x)+l(v)ell(x)^2+c=l(x)+c.
Thus the exact target set is obtained by imposing the nonconstant affine pin l(x)=-c in the transformed chart, then all transformed equations individually. Every original target maps bijectively to a target on this pin, and conversely inverse backfill.

For each individual form f_i(R)=f_i+d_i ell^2 where d_i=a_i(v). In the reduced F3 function ring, ell^3=ell and ell^4=ell^2 pointwise. Therefore
q_i(R)=q_i+2d_i f_i ell^2+d_i^2 ell^2.
The degree is at most three before the pin. On l=-c, each moved f_i is affine in ell alone by the linear acquisition rule. The only possible cubic term becomes a scalar ell^3 and reduces to linear. Unmoved forms retain quadratic degree. Conversely if d_i nonzero and a_i outside span(ell,l), choose independent coordinates ell and a_i restricted to the pin. In the canonical reduced polynomial ring this cross term has nonzero coefficient on a_i ell^2; all other displayed summands have degree at most two. Hence the rule is necessary as well as sufficient for every individual transformed square equation to return to quadratic degree on the pin in this specific shear construction. Degree is invariant under affine changes (substitution cannot raise, and inverse substitution gives the reverse inequality), using canonical exponents 0,1,2.

## 2. Return to centered affine-square language

Although f_i(R) itself can be quadratic after pinning, its square only takes 0 or 1 everywhere. The earlier Graph/C3 full-F3-domain Boolean degree-two classification states a nonconstant such polynomial is g^2 or 1-g^2 for an affine nonconstant g. This classification can also be seen directly: diagonalize its homogeneous quadratic matrix; rank>=2 yields all three field values by two independent square sumsets (each has two of three values), and radical linear part nonzero also surjects. Rank1 complete square yields the two possible binary images, and rank0 nonconstant affine surjects. Constants are checked directly. Thus replace f_i(R)^2=1 by either g^2=1 or g=0; in the latter case impose affine pin. This is exact equality of solution sets on the full pinned chart, not equality of original readouts. Recover the normalized form from its rank-one matrix and center. The bank returns to the same quadratic affine-square language. Iteration is exact with recorded inverse bijections and affine embeddings. Each accepted cubic intermediate pin reduces phase dimension by at least one; no generic existence or small final rank.

This mechanism evades the earlier degree-two tester-preserving bijection matroid rigidity only because individual testers temporarily exceed degree two before imposing the nonlinearly acquired affine constraint. It does not contradict full-bank tester localization or width monotonicity: the chart shrinks and equations may be replaced by exact equivalent forms only after restriction.

## 3. Strict small control and products

Forms on x,y in F3:
f1=x+y, f2=x-y, f3=y+1.
The three homogeneous quadratic forms have independent coefficient vectors in x²,xy,y² (det nonzero in F3), so no ordinary affine consequence is exposed by initial polar cancellation. Their equation sum is -x²-y+1. Thus ell=x, alpha=-1, l=-y, c=1. Choose v=-e_y, satisfying ell(v)=0,l(v)=1=-alpha. All moved normals lie in span(x,y). R(x,y)=(x,y-x²), inverse adds x². Equation sum becomes 1-y; pin y=1. On pin the inverse readout is y_old=1-x². All three x∈F3 satisfy every original equation: targets (0,1),(1,0),(2,0). These have full affine hull in dimension2 (noncollinear); no nonconstant affine equation held on all original true points. On the pinned chart, all square tests are identically1. Strict reduction 2→1 with no target loss.

All 9 original phases and all 9 transformed phases checked exactly. In the product of m=1,2,3,4 independent copies, each centered three-test bank has disjoint polar support, hence no affine consequence by initial cancellation, and full true affine hull (product of full-affine sets). Apply the corresponding valid local cubic pin once per block; the entire remaining bank is constant, rank2m→m, inverse y_i=1-x_i². Exhaustive original phase counts 9,81,729,6561, exact target counts 3,9,27,81, all inverses checked. Product controls only; no physical construction and no claim polynomially finding arbitrary rank-one combinations. A full connected nonlinear gain beyond these finite controls remains unproved.

## 4. Scope
A fixed rank-one combination and successful linear witness suffice; failure of this test is not NO. Full-domain affine-square quadratics are needed, not arbitrary restricted Boolean cubes. The nonlinear map is not claimed affine, and no intermediate degree bound on more general multidirection maps or arbitrary chain is inferred. Iterative reduction is at most d strict pins plus ordinary affine closure. No generic quasipolynomial NP algorithm follows.

Replay: [{"m":1,"total":9,"count":3,"countAfter":3,"dimAfter":1},{"m":2,"total":81,"count":9,"countAfter":9,"dimAfter":2},{"m":3,"total":729,"count":27,"countAfter":27,"dimAfter":3},{"m":4,"total":6561,"count":81,"countAfter":81,"dimAfter":4}]

Independent conceptual review: B4 PASS (specific shear, necessity of outside-span condition, exact return, strict example). The return can alternatively be obtained without general classification: moved testers become univariate in ell, hence their allowed set is empty, singleton, two-element or full; unmoved tests remain affine-square. This directly yields exact replacement.
