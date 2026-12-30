# Exact quadratic semantic rank for a supplied union of two affine subspaces

Pure finite-dimensional GF(2) theorem complementary to B4's general semantic zero-support monomial hull. It concerns an explicitly supplied/verified support of the form A∪B, not learning an unknown support or a generic chart. The result computes both the complete degree-two vanishing space after affine saturation and the minimum nonlinear equation rank needed to characterize the support. Standard finite fields and linear subspace coordinates are the only additional ingredients.

## 1. Affine hull first: notation and rank meaning

Let A,B be nonempty affine subspaces of a finite binary vector space. Impose their affine hull H=aff(A∪B) by all its linear equations and choose affine coordinates on H. All subsequent polynomial identities and degrees refer to these coordinates. Affine substitutions preserve degree≤2. Since A∪B affine-spans H, there is no nonzero affine-linear polynomial on H vanishing on the whole union. Thus for any family of valid degree-at-most-two equations on H, the dimension of its polynomial coefficient span equals the rank of its homogeneous quadratic coefficient rows: any combination with zero quadratic part would be affine-linear and identically zero. This is the measured nonlinear output rank relevant after affine saturation. Dependent equations can be removed without changing their zero set.

Write U,V for the direction spaces of A,B, W=U∩V, a=dim U−dim W, b=dim V−dim W. Choose independent coordinates w on W and complements of dimensions a,b. We distinguish intersecting and disjoint affine sets.

## 2. Intersecting affine spaces

If A∩B is nonempty, choose a common affine origin. Then H has coordinates (w,x,y) with dimensions dim W,a,b, where

A={y=0},   B={x=0}.

If a=0 or b=0, the smaller subspace is contained in the larger and the union is all of H, requiring no nonlinear equations. Otherwise any degree-two polynomial vanishing on A and B has only cross terms x_i y_j: restriction to y=0 kills every coefficient involving solely w,x and the constant, while restriction to x=0 kills every coefficient involving solely w,y. Conversely all cross bilinear forms vanish there. Hence the complete semantic quadratic equation space has basis x_i y_j for all i,j and dimension ab. This full bank certainly defines the union.

The minimum possible independent quadratic equation count/rank for exact definition is, however,

k_min=max(a,b)  (when a,b>0).

Lower bound: take any defining family and replace it by a basis of its equation space, of cardinality k. Fix any nonzero x. In variables y the k equations are homogeneous linear, because the only possible terms are cross bilinear. As no y≠0 is allowed for that fixed x, this linear map has trivial kernel, so k>=b. Fixing nonzero y similarly gives k>=a. The common w coordinates do not affect this argument.

Upper bound: let k=max(a,b), choose binary linear injections i_x:GF(2)^a→GF(2^k) and i_y:GF(2)^b→GF(2^k). Require the k coordinate equations of

i_x(x) · i_y(y) = 0

in the finite field GF(2^k). Each coordinate is a true Boolean bilinear polynomial with known required value zero. The field has no zero divisors, so all equations hold iff x=0 or y=0, exactly A∪B. A standard irreducible polynomial of degree k gives an explicit field representation; the theorem needs finite-field existence/construction and makes no generic efficient field-search claim. Their quadratic coefficients have rank exactly k: the larger input injection is surjective, and fixing a nonzero other input gives a bijection on the field, so no nonzero linear combination of the k output coordinates is identically zero. Thus the lower bound is attained.

## 3. Disjoint affine spaces

If A,B are disjoint, choose origins a0∈A,b0∈B. Disjointness is equivalent to b0−a0 not in U+V. Hence the affine hull has coordinates (w,x,y,t), where t is one independent separator bit and

A={t=0,y=0},   B={t=1,x=0}.

The complete degree-two vanishing space on the union has basis

t x_i,   (1+t)y_j,   x_i y_j,

over all i,j, with dimension a+b+ab. To verify exhaustion, restrict an arbitrary squarefree quadratic first to t=0,y=0: all terms involving w,x alone, including constant and linear coefficients, vanish. Restrict next to t=1,x=0: this eliminates the pure y quadratic terms, w-y cross terms, t and t-w terms, and forces the y-linear coefficient to equal the t-y coefficient. Pure w, x terms already vanished. The only surviving possibilities are the three displayed kinds. Each displayed kind indeed vanishes on both spaces. Independence follows from their distinct quadratic monomials (t x_i, t y_j, x_i y_j). Again no separate affine-linear identities on H are possible.

If a=b=0, the two parallel affine cosets with common W form all of H (binary separator bit arbitrary), so k_min=0. In all other cases,

k_min=max(a,b).

For the lower bound, on t=0, w=0, x=0, all valid quadratic equations reduce to homogeneous linear forms in y from the displayed basis. Every y≠0 must be excluded, so the k independent equations must give an injective map on GF(2)^b; k>=b. On t=1, w=0, y=0 the same argument in x gives k>=a. These arguments remain valid when one of the dimensions is zero.

For the upper bound choose binary linear injections I_x:GF(2)^a→GF(2)^k and I_y:GF(2)^b→GF(2)^k, where k=max(a,b), and impose the k coordinates of

t I_x(x)+(1+t)I_y(y)=0.

For t=0 this is I_y(y)=0, equivalently y=0; for t=1 it is I_x(x)=0, equivalently x=0. Thus exactly the given union is obtained. Each equation is quadratic, supported among the valid basis types already derived. Since one of the injections is surjective when k>0, the leading t-times-input coefficient rows have full rank k, so this attains the desired nonlinear rank.

## 4. Scope and exact distinctions

The assertions are made after enforcing the affine hull, which is a necessary linear system for this supplied support. Without that step the equation count can include arbitrary necessary affine equations outside H, and the reported nonlinear rank refers specifically to the affine-reduced chart. The common direction W is allowed to be large; it does not enter k_min. The full vanishing equation span may have dimension ab or a+b+ab even though the minimum rank needed for exact characterization is only max(a,b). This gives a strict compressible class within B4's general theorem, rather than an assertion that its full learned bank is minimum.

The supports A,B must be given or independently verified to have union exactly the relevant zero-risk set. No claim of acquiring such a decomposition for an arbitrary row-risk function, arbitrary positive support bank, or physical instance. The result is pure Boolean algebra, not a general solver or complexity implication.
