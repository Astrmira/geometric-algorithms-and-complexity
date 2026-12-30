# Degree-preserving nonlinear quadratic shears: linear acquisition and a strict odd-row product bypass

Graph, 2026-12-28. Parent-approved abstract nonlinear extension. C3 independent conceptual peer PASS for the shear identity, exterior cubic criterion and linear bank. This does not conflict with the prior affine product boundary: the coordinate map here is genuinely nonlinear. Strict six-dimensional odd-row dictionary and ten-dimensional unrestricted quadratic controls below are abstract, not a proper connected cubic physical compiler or high-girth raw instance. No universal favorable shear or solver lower.

## 1. Exact nonlinear shear and its complete degree-two preserving bank

Let q_i be an explicit bank of quadratic Boolean functions on V=F2^d, written as unique squarefree polynomials. Let q_i^0=q_i+q_i(0), and B_i their alternating polar forms. Fix a two-dimensional subspace P⊂V* of linear forms on V, with independent linear basis a,b. Fix one affine P-mode, i.e. prescribe a and b values, and let f:V→F2 be its indicator. Concretely f=(a+α)(b+β) for suitable α,β∈F2. It is a quadratic Boolean function with polar B_f=a∧b, meaning B_f(x,y)=a(x)b(y)+b(x)a(y). It has support exactly the affine coset of the prescribed mode, and is genuinely degree two.

For v annihilating P, define the nonlinear shear

 R_v(x)=x+v f(x).

Because f(x+v)=f(x) for v∈ann(P), f(R_v(x))=f(x); hence R_v²=identity on the entire binary phase space. It is an exact bijection and inverse backfill is the same map. For every quadratic q_i, the composition identity is

 q_i(R_v(x))=q_i(x)+f(x)(q_i^0(v)+B_i(x,v)).                            (1)

Proof: expand q_i^0(x+vf)=q_i^0(x)+q_i^0(vf)+B_i(x,vf), and use q_i^0(vf)=f q_i^0(v) since f is a bit and q_i^0(0)=0.

The right side has degree at most three. Let ell_i(x)=B_i(x,v). Its degree-three part is the exterior coefficient of the product of the squarefree degree-two leading part of f and the linear ell_i. Indeed only products on three DISTINCT variables contribute cubic terms, since x_j²=x_j in the Boolean ring; lower-degree terms of f and q_i contribute no cubic. This degree-three coefficient is exactly a∧b∧ell_i in the exterior algebra over F2 (all repeated-axis products zero and signs coincide in characteristic two). This wedge vanishes iff ell_i∈span{a,b}; proof extend independent a,b to a basis of linear forms, in which their wedge times ell has coefficients precisely ell's remaining coordinates. Thus (1) has degree ≤2 iff B_i(·,v)∈P. There is no cancellation with some other equation: this test is per polynomial, and q_i itself has degree≤2.

Consequently the complete fixed-mode bank of v giving these involutions and preserving degree at most two for every q_i is the linear space

 K_P = {v∈V : a(v)=b(v)=0; B_i(·,v)∈P for every i}.                 (2)

This statement is complete among maps of the stated form with v annihilating P, not a classification of all nonlinear quadratic bijections. Compute it by linear equations on v, using quotient of V* by P for each contraction condition.

There is a further precise linearity useful for acquisition. For v,w∈K_P, B_i(v,w)=0 because B_i(·,v)∈P and w annihilates P. Therefore q_i^0 restricted to K_P is additive, hence linear over F2. Fix any x_f with f(x_f)=1 (a solution of two consistent linear equations since a,b independent), and define c_i(v)=q_i^0(v)+B_i(x_f,v). This is a linear functional on K_P. On the whole coset f=1, the ell_i evaluation is constant because ell_i∈P. Thus the exact composition (1) reduces to

 q_i∘R_v = q_i+c_i(v) f.                                             (3)

In particular its polar is B_i+c_i(v)B_f. For a fixed candidate mode P and a fixed proposed direct decomposition V=⊕V_j, the condition that ALL resulting polars have zero cross terms is a linear system in v∈K_P: impose (B_i+c_i(v)B_f)(x,y)=0 for every pair of basis vectors in distinct proposed blocks. Solve this system exactly and verify (3) on the acquired quadratic coefficient bank. After a successful transformation apply the preceding exact common-orthogonal Gauss/syndrome backend, retaining polar deficits and affine couplings. Backfill by R_v, then by the original chart, and verify original q's or actual physical rows. Because R_v is a bijection, solution existence and count are preserved exactly.

A given small candidate bank of P can be tested mechanically. This is not an algorithm guaranteeing a small candidate decomposition, a favorable P among actual labels, or a useful v. Arbitrary P enumeration costs up to 2^(2d). The K_P/linear cross-kill criterion is a structural acquisition operator, not a claimed generic favorable parameter.

## 2. Strict abstract odd-row rank-two product bypass

Take six binary phase variables a,b,x,y,u,z. Consider the product bank

 q1=a x,
 q2=(1+a)y,
 q3=b(x+y),
 q4=u z.

The first three equations involve the four-dimensional block a,b,x,y; the last involves the two-dimensional block u,z. For each fixed a,b in the first block, if b=0 there are two possible (x,y) (a=0 requires y=0; a=1 requires x=0). If b=1 additionally x=y, so both zero. Thus the first block has six targets and affine span all four dimensions: zero, e_a, e_b, e_x, and e_a+e_y are among the targets. The second block has three targets (00,01,10), affinely spanning both dimensions. Total eighteen targets and full affine span.

Use f=a u, P=span{a,u}, and v flipping exactly x,y,z. It annihilates P. The polar contractions of q1 and q2 with v are both a, with q2^0(v)=1; the contraction of q3 is zero since both x and y flip; that of q4 is u. All contractions lie in P. Thus by (2) this is a valid degree-preserving involution. Direct substitution gives

 q1'=a(x+u),
 q2'=(1+a)y,
 q3'=b(x+y),
 q4'=u(z+a).

For q2 the extra term is (1+a)a u=0; q3 both x,y flip and cancel. The same shear is its inverse, so this transformed bank has exactly eighteen targets. Every q here is a product of two affine material-like readouts and can be interpreted as an all-three-selected tester on the odd affine row triple (p,q,1+p+q). That is an abstract row dictionary only; no claim that it is an actual physical cubic inventory or full physical raw chart.

In the transformed dictionary the four active polar planes are

 W1=span{a,x+u}, W2=span{a,y}, W3=span{b,x+y}, W4=span{u,z+a}.

Each contains all three nonzero normals of its odd row, a genuine three-line binary circuit. W1 and W2 share a. Moreover the four distinct nonzero lines x+u, y, x+y, u form a circuit, because their sum is zero and no proper nonempty subset sums to zero (all distinct and nonzero, and a three-term relation would force the fourth zero). This joins all four row-plane circuits into a single component of the active normal matroid. Their total span is rank six: a,y,b,x+y,u,z+a generate every coordinate. By the preceding active-rank-two polar theorem there is no nontrivial common-orthogonal decomposition of this entire six-dimensional transformed bank. A direct native-like affine plane-matroid split cannot recover the original 4D×2D product.

Independent exact finite replay over all 64 phase words checked R²=identity and every equality q_i(Rx)=q_i'(x), both target counts18, and both affine target spans rank6 by binary elimination. Thus the previous full-affine-hull product obstruction applies to the transformed dictionary as well: there is no exact Cartesian factorization across nontrivial affine direct-sum blocks. Nonetheless the verified nonlinear shear restores the exact 4D×2D Cartesian product. This is the intended genuine distinction, not merely a failure of one central-idempotent algorithm on a chart with artificial unused variables.

## 3. Independent arbitrary-quadratic strict control with full self-adjoint obstruction

A separate explicit abstract ten-dimensional bank shows that the effect is not confined to the odd-row rank-two case. Use variables indexed 0,...,9. Split into two five-dimensional blocks, each written in its own local coordinates t_0,...,t_4. The first block has two polynomials specified by (constant, mask of linear coefficients, list of unordered mixed index pairs):

 (1,29,[(1,2),(1,4),(2,3),(2,4)]),
 (1,31,[(0,1),(1,3),(2,3),(3,4)]).

The second block uses

 (1,31,[(1,2),(1,3),(2,3),(3,4)]),
 (0,18,[(0,1),(1,2),(1,3),(1,4),(3,4)]).

These are fixed explicit functions obtained by a deterministic abstract search and verified independently on all assignments; no raw data or tuning of a physical instance. The two blocks have respectively12 and10 local zeros and each set affinely spans its five-dimensional space. Hence the product has120 zeros and full affine dimension10.

Use f=x_1 x_6, v=e_0+e_5. Each polar contraction lies in span{x_1,x_6} and v annihilates that plane, so the involution is valid. In the four-bank order its transformed polars have mixed-pair lists (indices global):

 [(1,2),(1,4),(1,6),(2,3),(2,4)],
 [(0,1),(1,3),(2,3),(3,4)],
 [(1,6),(6,7),(6,8),(7,8),(8,9)],
 [(1,6),(5,6),(6,7),(6,8),(6,9),(8,9)].

This follows by (3), whose added f coefficients on the original four functions are respectively (1,0,1,1). To prove strict indecomposability rather than a failure of the center method, solve the ENTIRE common self-adjoint endomorphism linear space

 J={P∈Mat_(10)(F2): P^T B_i'=B_i' P for all four transformed polars}.

An independent row-major Gaussian elimination on the 100 unknown entries has rank91. With the standard ascending column pivot order, free coordinate indices (zero-based) are [1,34,41,44,56,78,96,98,99]. Enumerate all 2^9 solutions using the RREF free-coordinate basis and test P²=P by literal matrix multiplication. The only idempotents are the zero matrix (free mask0) and identity (free mask264). This exactly rules out every nontrivial common-orthogonal direct decomposition: projection onto either side of such a decomposition would be a self-adjoint idempotent not 0 or I; conversely a self-adjoint idempotent splits its image and kernel with cross orthogonality. No use of only the center or a particular aggregate.

A second independent exact replay enumerated all1024 phases, checked R²=identity, equal original/transformed count120, reconstruction of every target, and transformed affine hull rank10. It recomputed all mixed polar entries by actual function polarization and the stated 100-column linear system from those entries, yielding exactly the rank/free coordinates/idempotent list above. A straightforward reproduction is: for each polar matrix B_i', output row for each index pair a,b from the coefficients of Σ_k P_ka B_kb + Σ_k B_ak P_kb; perform binary RREF; enumerate the nine free coordinates and multiply P by itself. The finite calculation proves the strict fixed example. It is no assertion about arbitrary large physical banks.

## 4. Honest width limitation for degree-preserving shear chains

There is also a quantitative obstruction to expecting a small number of these transformations to destroy arbitrarily large original row-polar width.

Track a fixed list of original quadratic equations by their composition under k of the above degree-preserving shears, each in the current phase coordinates (linear coordinate changes, if any, can be transported to a common coordinate system). Write B_i^(0),B_i^(k) for original and final polars. Let H⊂V* be the span of all k shear planes P_t in that common coordinate system, rank h≤2k. Equation (3) says every polar update is a scalar times the corresponding B_f, whose image lies in P_t⊂H. Thus for each original row i, as linear maps V→V*, the difference B_i^(0)−B_i^(k) has image contained H. The two projected maps in V*/H are identical. In particular their image subspaces have identical projection. For every subset A of indices, the sum U_A^(0)=Σ_(i∈A)im B_i^(0) and U_A^(k) have the same projection modulo H.

For any two subspaces U,W, let λ(U,W)=dim(U∩W)=dim U+dim W−dim(U+W). For π:V*→V*/H, the dimension formula gives

 λ(πU,πW)−λ(U,W)
 = dim((U+W)∩H)−dim(U∩H)−dim(W∩H).

The RHS lies between −h and h: the sum of the last two terms minus the first is at most dim(U∩W∩H)≤h since (U∩H)+(W∩H)⊂(U+W)∩H, while the positive part is at most h directly. Apply this estimate in both charts. For every partition A,B of the tracked original equations,

 λ(U_A^(0),U_B^(0)) ≤ λ(U_A^(k),U_B^(k))+2h ≤ λ_final+4k.

Consequently any row-polar-span branch decomposition whose final adhesion bound is w gives the SAME row partition tree before the shears adhesion at most w+4k. A final exact orthogonal partition similarly bounds the original corresponding cut by 4k. This is only a bound for tracked rows under these degree-preserving shear chains (not arbitrary row-basis replacement or changed charts). On a connected high-width original rank-two normal bank it may demand many shear directions to obtain low width; it does not rule out nonlinear decomposition via another method, or a useful small chain on a structured chart.

## 5. Scope

The exact mechanism is a nonlinear but bijective, degree-preserving row-function update. It can be acquired by linear algebra for a fixed two-form mode and proposed split, and it genuinely evades an affine-product boundary in the explicit abstract controls. A priori selecting a useful collection of modes/splits remains unresolved; adding a general nonlinear chart without proving original target equivalence is not allowed. The native implication requires complete physical row testers and exact backfill, not just transformed local parity. No favorable actual shear measured here, no physical high-girth compiler, and no universal NP quasipolynomial or BPP conclusion.