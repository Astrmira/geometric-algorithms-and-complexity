# Nonlocal quadratic polar algebra: deterministic semisimple recognition and exact block Gauss counting with cross-affine syndrome

Graph, 2026-12-28. Parent approved abstract proof; no raw access, no universal small parameter assertion. This is a different operation from Boolean reflection chambers or real root-system recognition. It splits the POLAR space of a verified quadratic equation bank. Splitting polars alone does not split the equations: their remaining affine couplings are explicitly retained below.

## 1. Setup and a general common-orthogonal-block backend

Let V=F2^d be a supplied exact affine phase chart, with explicit quadratic Boolean functions q_i:V→F2. Seek all simultaneous zeros, or one witness. In a physical application the chart must contain every true target (or preserve their existence), and the verified quadratic equations must be jointly sufficient on that chart for original physical exactness. For example, on a full odd actual cubic chart, each row has odd selected count and the pair-product tests rule out its all-three-selected pattern. The result is then checked on all original material IDs and rows. No theorem about a generic favorable chart or a generic physical fixed-gap separation follows from the abstract result.

Write q_i=q_i(0)+q_i^0, with q_i^0(0)=0. The polar form B_i(x,y)=q_i^0(x+y)+q_i^0(x)+q_i^0(y) is alternating bilinear. Gaussian elimination on these matrices gives a polar space L with dimension m, independent original linear combinations q'_1,...,q'_m with those polar forms, and additional pure affine equations. The transformed conjunction is exactly the original conjunction; keep the affine equations, including constant contradictions.

Suppose we have any mechanically verified direct decomposition V=⊕_(j=1)^s V_j such that B(V_j,V_k)=0 for all B∈L and distinct j,k. Let L_j be the space of restrictions B|V_j and write e_j=dim L_j. Let L^+=⊕_j L_j, viewed as actual alternating forms on V supported individually in the blocks. The original L embeds in L^+ by restriction (cross entries are zero). Define polar deficit δ=Σe_j−m≥0.

If δ>0, extend the independent original polar basis to a basis of L^+, adding δ arbitrary quadratic functions with the extra polar matrices (an alternating matrix has a quadratic representative Σ_(a<b)B_ab x_a x_b). These new functions are virtual readouts, not new requirements. Enumerate all 2^δ values of these virtual functions. Together with the original m prescribed zero values this specifies one output vector in the extended bank. Change that basis to any basis of L^+ consisting of e_j block-local polar forms for each j, carrying along the corresponding linear combinations of the full quadratic functions and their prescribed RHS. This invertible output transformation is exact for every enumerated virtual profile. Different virtual profiles partition the original solution set.

For the resulting function q_(j,l) whose polar is supported only on V_j, its value at v=Σ_k v_k has the exact expression

 q_(j,l)(v)=c_(j,l)+Q_(j,l)(v_j)+ell_(j,l)(v),

where c=q(0), Q=q^0|V_j is a quadratic with zero constant, and ell is linear, vanishing on V_j and obtained by evaluating q^0 on every other block basis vector. To prove this, all cross polars vanish; hence q^0 of the sum equals the sum of its restrictions. Every restriction with zero polar is additive and thus F2-linear. In particular ell need not vanish: simply assuming the bank splits would be an incorrect conclusion.

Collect all such off-block linear forms ell and the homogeneous parts of all pure affine equations into their linear span of rank r. Choose a basis l_1,...,l_r and define t(v)=(l_1(v),...,l_r(v)). This bank is fixed for all virtual profiles: the q combinations are fixed, only their prescribed values vary. Every linear form above is evaluated exactly from t. Enumerate t∈F2^r; reject if any original pure affine equation fails at t. For a surviving t the equations in block j are exactly

 Q_(j,l)(v_j)=b_(j,l)+c_(j,l)+ell_(j,l)(t), 1≤l≤e_j,

and the one remaining coupling is the additive syndrome Σ_j t_j(v_j)=t, where t_j(v_j)=(l_1(v_j),...,l_r(v_j)). We retain this coupling, rather than pretending a separate affine pin for each block.

For every block and u∈F2^r compute the exact number C_j(u) of local vectors satisfying its above e_j quadratic equations and t_j(v_j)=u. This counts at most e_j+r polynomial equations of degree ≤2. The integer count is obtained by Fourier expansion of their simultaneous binary indicator:

 C_j(u)=2^(-(e_j+r)) Σ_(λ∈F2^(e_j+r)) (-1)^(λ·prescribed) Σ_(v∈V_j) (-1)^(Σ λ_i polynomial_i(v)).

The inner quadratic Gauss sum is exactly computable by ordinary elimination: if a quadratic has a nonzero mixed term choose its two coordinates as a symplectic pair; write the polynomial as ab+aA+bB+C (A,B affine in remaining coordinates), sum over a,b giving 2(-1)^(C+AB), and continue. When no mixed term remains the linear sign sum is zero unless its homogeneous coefficients all vanish, in which case it is ±2^dimension. This proof also handles zero linear equations and singular polars. All counts have O(d) bits; signed intermediate integers have polynomial bit size.

A standard XOR sum-convolution over the exact C_j tables counts all choices with Σu_j=t. For example maintain a table indexed by F2^r starting with one at zero and convolve each block. The value at t is exactly the number of original solutions in this (virtual profile,t) class. Sum all the classes for the exact original count. For finding a witness retain a positive decomposition of the target syndrome and recover a local vector by sequentially fixing actual block coordinates and testing the same Gauss count; substituting coordinate pins retains degree≤2. Then verify every original q_i.

Total arithmetic time is at most 2^(δ+e_max+3r) times polynomial in the explicit bank size and d (a less tight constant in r is harmless): enumerate virtual profile and t, for each block and u count via 2^(e_j+r) Gauss terms, and do XOR convolution in 2^(2r) per block. Backfill costs a polynomial factor. This is exact counting, not a minimum local objective with missing global constraints. If δ+r+e_max=O(log N) under polynomial-sized input it is polynomial; if O(log²N) it is quasipolynomial. These are measured conditions only.

## 2. Semisimple polar algebra and deterministic decomposition

Here is a sufficient structure that supplies the common-orthogonal decomposition mechanically, even if its aggregate form is initially hidden.

Suppose there exists B_*∈L that is nondegenerate and such that

 A = B_*^(-1)L ⊂ End(V)

is a unital commutative matrix algebra closed under multiplication and having injective Frobenius x↦x². This is the FULL semisimple polar space condition: the normalized span itself is the algebra, not merely a subspace of a much larger generated algebra. Both sides of the matrix product use the same fixed V basis, B as a matrix of the bilinear form. A contains I since B_*∈L. Every A∈A is self-adjoint with respect to B_*, because B_*A is symmetric; in fact B_*A is alternating.

We first describe deterministic certification given B_*. Compute the basis of A, check identity, commutation of basis products, membership of all products in the span, and injectivity of x↦x² on A. Commutativity makes the square map linear over F2, so the last test is one Gaussian rank check. In a finite commutative algebra over F2, injectivity of this map is equivalent to absence of nonzero nilpotents. Indeed any nonzero nilpotent has a nonzero repeated-square predecessor with square zero, and the reverse direction is immediate; the finite dimensional commutative reduced algebra is a product of finite fields. The decomposition can also be obtained without finite-field factorization as follows.

Solve E²=E in A by linear algebra. These idempotents form a Boolean algebra (they commute, and each squares to itself). Simultaneously split V using the images and kernels of every basis idempotent, keeping nonzero spaces. For any pattern the projection onto its common eigenspace is the product of the corresponding E or I+E, so lies in A. There are at most d nonzero spaces, and because the representation of A inside End(V) is faithful, the resulting nonzero orthogonal idempotents E_j are precisely the atoms of the algebra of idempotents. A primitive summand A_j=E_j A has no idempotents besides 0,E_j; it is a field in the reduced case. A direct elementary proof: any nonzero a in such a summand has a finite sequence of powers, some power a^k is idempotent; injective squaring forbids a^k=0, hence a^k=E_j and a is invertible. No factoring or eigenvalue computations over extension fields are necessary.

Set V_j=im E_j. For x∈V_j,y∈V_k distinct, B_*(x,y)=B_*(E_j x,y)=B_*(x,E_j y)=0. Each V_j therefore has nondegenerate B_* restriction. Every A∈A preserves these spaces and is self-adjoint, so all B=B_*A have zero cross terms. The restrictions L_j are exactly B_*|V_j times A_j on V_j, and the direct restriction map L→⊕L_j is onto because the algebra is the full normalized span and E_jA⊂A. Thus δ=0 and e_j=dim_F2 A_j, the extension degree of the corresponding finite field. In particular the local dimensions e_j may be much smaller than the global quadratic-polar rank m=Σe_j. Apply §1 with the ACTUAL off-block affine rank r; r is not automatically zero.

### 2.1. Hidden aggregate acquisition without enumerating all of L

We now show that under the stated full semisimple promise no B_* needs to be supplied. The following recursion uses only the original polar matrices.

Start with W=V. If W is nonzero, choose any nonzero restricted form b=B|W from the spanning bank. If it is nondegenerate on W, stop this branch, storing this form on W. Otherwise let R=rad(b)={x∈W:b(x,W)=0}. Compute the simultaneous annihilator

 Z={x∈W:C(x,R)=0 for every C∈L}.

Both are exact linear spaces. Verify W=R⊕Z, nonzero proper R and Z, and cross orthogonality for the polar bank. If this fails or all restricted forms are zero on a nonzero W, the algorithm may decline this special structural backend. If it passes, recurse on R and Z. Each recursive child is strictly smaller, so the entire split uses at most d leaves and polynomial operations.

Why does this succeed under the hidden promise? Use the abstract decomposition from the previous paragraph with B_* (only for proof). Induct that W is a direct sum of complete field blocks. The chosen b is the nondegenerate B_* restriction on each block multiplied by a scalar in that block's field. This scalar is either zero (whole block radical) or invertible (zero radical). Thus R is exactly a union of complete blocks, proper because b is nonzero. Common annihilator Z contains every other block by orthogonality. It meets R trivially since the bank contains B_* and its restriction to R is nondegenerate. Hence Z is exactly the complementary block union, as required. The recursive leaves may still each comprise several field blocks, which is fine.

Assemble the chosen nondegenerate restricted forms on the leaf spaces as one block-diagonal alternating form B_0 on the whole V, and solve for its membership in L by Gaussian linear equations. Under the full algebra promise this membership is guaranteed: each leaf is a union of complete field blocks, and its chosen restriction can be combined independently with all other leaves because L=B_*A contains the direct sum of all A_j. B_0 is nonsingular by the direct decomposition; nevertheless verify both membership and nonsingularity explicitly. Under the promise B_0=B_* a for an invertible a∈A, so B_0^(-1)L=a^(-1)A=A, exactly the same algebra. Perform the complete algebra and idempotent checks above using B_0. These certify the condition directly, including on any input for which the hidden-promise proof was not invoked.

This algorithm accepts every full semisimple polar space and every accepted polar space has the stated property. Rejection means only that this specific algebraic condition did not hold; it means nothing about original quadratic feasibility. A verified B_0 can alternatively be offered.

## 3. Additional scope: nilpotent algebras and non-full commuting span

The general verified-block solver in §1 requires no algebra, no B_0, and no semisimplicity. In particular if the matrix radical recursion above succeeds partly, one may stop on remaining blocks regardless of nonsingularity, checking the cross orthogonality and retaining the measured δ. This gives an ordinary conditional block backend, not a complete decomposition criterion.

If a verified nondegenerate B_0∈L is supplied but its normalized span is not full, one can generate the unital algebra A from B_0^(-1)L by repeated basis products, stopping when its matrix span stabilizes (dimension≤d²). Check commutativity and that B_0 A is alternating. The latter can fail for general products, so it is an essential verification. For a reduced commutative A generated by self-adjoint maps, every A=C² by Frobenius surjectivity, and B_0(x,Ax)=B_0(Cx,Cx)=0; hence alternation is automatic in that case. For arbitrary commutative A the linear idempotent splitting still works, even with nilpotents: idempotents yield orthogonal invariant blocks, though the primitive algebra summands need not be fields. Use their actual restriction dimensions, or the smaller L_j dimensions from §1. If B_0 A strictly contains L, one may extend the polar bank with arbitrary virtual quadratics exactly as §1, not add their zero equations: the deficit is paid by enumerating their free output values. No complete aggregate acquisition for non-full or nilpotent cases is asserted; a verified aggregate, or direct checked block decomposition, suffices.

The general recursive splitting can be useful even when the complete algebra condition fails. Its verified common-orthogonal decomposition might have small local polar ranks and small δ; the theorem checks these parameters rather than assuming them. No q_i block separation, actual target, or fixed-gap conclusion is inferred merely from commuting normalized matrices.

## 4. Strict abstract family and independent finite replay

For each j=1,...,m take V_j=F4², with coordinates x_j,y_j, and two binary quadratic equations

 Tr(x_j y_j)=b_(j,1),  Tr(ω x_j y_j)=b_(j,2),

where ω²+ω+1=0 and Tr(z)=z+z². Regard the output equations as any invertible mixed binary linear basis (and the input variables as any invertible binary linear chart). The map z→(Tr z,Tr ωz) is a linear isomorphism F4→F2². The polar of Tr(αxy) is Tr(α(xy'+x'y)); if α≠0 it is nondegenerate because the trace pairing on F4 is nondegenerate. The aggregate sum of the α=1 form on each block is nondegenerate, and the normalized full polar span is the direct product algebra F4^m acting by scalar on each pair. The hidden aggregate acquisition and idempotent checks recover the primitive field block structure despite the mixed output/input basis. Thus global polar rank 2m grows without bound, while each local e_j=2 and δ=0. With no cross-affine terms, r=0 and the algorithm counts all solutions in polynomial time. For each block prescribed product z=0 there are 7 ordered pairs (x,y), and for z≠0 there are 3. This is only an abstract strict control of the structural compression over enumerating all polar equation bits; it is not an actual connected physical chart or a claim that any algorithm needs exponential time on this easy family.

For a separate coupling check, add the same nonzero linear readout L(x_1) on the first block to the first equation of every j>1 (no change in polars). This has exactly r=1 under the block decomposition. At fixed t=L(x_1), block 1 must supply that syndrome; each other block's first output is shifted by t. The two corresponding solution counts add, exactly matching §1. In the allzero RHS case the counts for m=1,2,3 are 7,41,263 respectively (uncoupled 7,49,343). Thus even rank-one cross-affine coupling can change the exact solution count substantially; dropping it is not sound.

Fixed independent JS replay, no raw data:
* Exhaustively enumerated every assignment for m=1,2,3 in both uncoupled and coupled families, for every RHS. All 168 target systems checked, including the two separate t-fiber counts and total product formula. Zero-RHS uncoupled fibers [5,2], [35,14], [245,98]; coupled [5,2], [35,6], [245,18]. All exact.
* A separate replay applied 100 deterministic elementary XOR operations each to the input and output bases, with 24 fixed seeds for each m=1,2,3. Computed polar evaluations from the mixed quadratic functions by polarization, recursively recovered R and the common annihilator Z by exhaustive small vector tests (the theorem uses Gaussian elimination), and independently checked the assembled form in the mixed original polar span. All 72 controls passed; leaf dimension histograms 4 (24), 4+4 (24), 4+4+4 (22), 4+8 (2). The last two illustrate why recursive aggregate acquisition is followed by the primitive idempotent split rather than treating recursive leaves as irreducible fields. Their primitive structure follows analytically from the F4 product algebra.

These finite controls are predeclared abstract arithmetic cases, not a favorable real dataset or a general solver lower bound. The general theorem is the exact polar/affine decomposition proof above. A physical application must independently verify equation completeness, chart scope and actual witness; no measured native parameter or universal favorable semisimple structure is asserted.
