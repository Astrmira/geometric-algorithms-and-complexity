# Rank-k orthogonal projector completion with two full cross anchors and a partial third

Pure finite-dimensional real/rational matrix theorem, developed alongside NAV's three-anchor-block completion. The third block need not span rank k: a measured rational Krylov condition is sufficient and indeed gives an exact uniqueness criterion for compatible data. No generic favorable cross rank, uniqueness, or arbitrary-input solver claim.

## 1. Exact factorization and finite-dimensional completion problem

Let P be a symmetric real orthogonal projector (P²=P) of rank k>0. Partition its indices into three disjoint blocks A,B,C, covering the matrix (C may be empty). Suppose all three off-diagonal blocks are specified, and P_AB has rank k. Thus the hidden range restricted to each of A,B has full column rank k. We seek all rank-k orthogonal projectors with these same cross blocks.

Choose an exact rank factorization P_AB=X Y^T with X and Y full column rank k (rational Gaussian factorization when entries rational). Solve the known blocks

P_AC = X Z^T,          P_BC = Y W,

for Z (a |C|-by-k matrix) and W (k-by-|C|). These are unique if they exist, and existence checked by exact multiplication; any actual completion must give them. For C empty they have no columns/rows.

Every rank-k projector has a factor U U^T with U^T U=I_k. Since P_AB rank k, any such factor's A,B subblocks are full rank. Standard full-rank factorization uniqueness gives an invertible G with

U_A=XG,    U_B=Y G^(−T),    U_C=Z G^(−T).

The third equality follows from the measured AC block and full rank X. Setting H=G G^T, an SPD k-by-k matrix, the BC block is Y H^(−1) Z^T, so its condition is exactly

H W=Z^T.                                                 (1)

Define the measured positive definite matrices

A0=X^T X,        B0=Y^T Y+Z^T Z.

They are SPD because X,Y have full column rank. The orthonormal column identity U^T U=I becomes, after multiplying by G,G^T,

H A0 H+B0=H.                                            (2)

Conversely any real symmetric SPD H satisfying (1),(2) defines a unique valid completion:

P_AA=X H X^T,
P_BB=Y H^(−1)Y^T,
P_CC=Z H^(−1)Z^T,

with the measured cross blocks and their transposes. To verify, take a real square root factor G of H and use the above U; Eq (2) gives U^T U=I, Eq (1) reproduces BC, and other cross blocks automatic. Then P=UU^T is a rank-k orthogonal projector. Alternatively the formulas directly give a rational projector if H is rational, verified via matrix multiplication. H is unique for a given full P because full rank X determines H from P_AA by a left inverse. Thus existence and uniqueness exactly reduce to (1),(2).

## 2. Exact real structure of compatible completions

For classification (not required for the rational acquisition algorithm below), set

F=A0^(1/2) H A0^(1/2),
S=A0^(1/2) B0 A0^(1/2) (SPD).

Then (2) becomes F²−F+S=0. Hence symmetric F commutes with symmetric S and preserves every eigenspace of S. On an eigenspace E_σ with eigenvalue σ>0, the possible eigenvalues of F solve λ²−λ+σ=0. Thus compatibility requires σ<=1/4 for all σ; if σ=1/4 then F=(1/2)I on E_σ. For σ<1/4, put μ=√(1/4−σ)>0. All possible symmetric block solutions have exact form

F|E_σ = (1/2)I+μ J_σ,

where J_σ is a self-adjoint involution (J_σ²=I). Both possible eigenvalues are positive since 0<σ<=1/4, so SPD is automatic for such choices.

Transform the linear data (1) to F W'=Z' where W'=A0^(−1/2)W and Z'=A0^(1/2)Z^T. Let W'_σ,Z'_σ denote their projections onto E_σ. On σ<1/4 this requires

J_σ W'_σ = Y_σ := (Z'_σ−(1/2)W'_σ)/μ.

Hence J is known on the span of the columns of W'_σ and, by J²=I, also on the span of columns of Y_σ. Let K_σ=span(W'_σ,Y_σ), equivalently span(W'_σ,Z'_σ). For compatible data this is a J-invariant space and the action there is exactly fixed: it swaps each corresponding column of W' and Y. Its orthogonal complement in E_σ is invariant since J self-adjoint, and admits an arbitrary self-adjoint involution, independently of all other eigenspaces. This describes ALL completions: no other constraints couple these eigenspaces, and the construction in §1 converts each H back to a distinct projector.

If checking compatibility by exact spectral data, verify on critical σ=1/4 that Z'_σ=(1/2)W'_σ; on noncritical σ verify the prescribed swap map on K_σ is well-defined (all linear relations preserved), self-adjoint and involutive. It may then be extended, for example by +I on the perpendicular complement. These exact finite-dimensional conditions suffice as well as being necessary. No generic numerical spectral recovery is asserted: the classification is real algebra, with exact algebraic decompositions if actually supplied. For compatible data, uniqueness holds iff K_σ=E_σ for every σ<1/4. If any such complement is nonzero, choosing +I versus −I there gives genuinely different full projectors of the same total rank k and identical measured cross blocks.

## 3. Exact rational Krylov uniqueness criterion and acquisition

Avoid square roots entirely for the uniqueness test and recovery. Set

T=A0 H,      S0=A0 B0,      V0=A0 Z^T.

Equations (1),(2) are

T W=V0,      T²−T+S0=0.

In particular T commutes with S0 and T V0=T² W=V0−S0 W. Therefore on the measured rational Krylov span

K0=span{ S0^j W columns, S0^j V0 columns : 0<=j<k },

the action of T is fixed, with explicitly known images

T S0^j W=S0^j V0,
T S0^j V0=S0^j(V0−S0 W).

The power cutoff k−1 suffices by Cayley–Hamilton. This is a rational linear system in entries of T; all powers have polynomial bit lengths for these finite k operations in the rational input encoding (common denominators can be tracked, or represent each product with increasing power of a fixed denominator).

Also set E_crit=ker(S0−(1/4)I). On this space T=(1/2)I for every compatible projector: T is similar via A0^(1/2) to the symmetric F of §2, and S0 is similarly S. Thus add basis vectors of E_crit with prescribed images one half themselves.

The exact uniqueness criterion for compatible data is

                      K0 + E_crit = R^k.                 (3)

Proof: conjugate by A0^(−1/2) to the symmetric metric of §2. Then S0 becomes S, W becomes W', and V0 becomes Z'. Since S is symmetric, each eigenspace projection is a real polynomial in S of degree at most the number of distinct eigenvalues minus one (Lagrange interpolation on eigenvalues). Consequently the conjugated Krylov span decomposes exactly into the direct sum of span(W'_σ,Z'_σ) on each eigenspace, by including all powers up to k−1. On σ<1/4 this is exactly K_σ above. The critical eigenspace is filled by E_crit regardless of its Krylov span. Thus (3) is equivalent to the real uniqueness criterion proved in §2.

When all given cross blocks are rational, rank test (3), critical kernel and known images are entirely rational and mechanically computed. If full span holds, solve the consistent linear image equations for T by exact Gaussian elimination, set H=A0^(−1)T, and verify H rational symmetric SPD, (1),(2), then recover and verify the full rational matrix P²=P, symmetry, rank k, and measured cross blocks. If these checks fail the candidate is not accepted; for actual compatible input they pass by proof. This produces exact unique recovery with polynomial rational arithmetic on this measured condition, even if the partial third block C has rank much smaller than k. If K0 is deficient but adding E_crit completes it, recovery still works. If (3) fails on known compatible data, the spectral proof gives genuine nonuniqueness rather than only a failed reconstruction heuristic.

## 4. Strict finite rational controls

Two-block ambiguity, even with full rank cross: k=1, A,B each one index, C empty, specified P_AB=2/5. The two rational matrices

[[1/5,2/5],[2/5,4/5]] and [[4/5,2/5],[2/5,1/5]]

are distinct rank-one symmetric projectors (direct squaring), both full cross rank one. Thus two-way spanning alone is insufficient. In this example critical eigenspace absent and K0=0, as predicted. By contrast a single singular value 1/2 forces the unique equal-diagonal completion.

Strict partial-third uniqueness at k=2: choose the actual factor X=diag(3/5,5/13). Let r1=4/5,r2=12/13, and apply the rational orthogonal Householder matrix I_3−(2/3)11^T to the lower three-by-two matrix with top two diagonal entries r1,r2 and last row zero. Its first two rows are

Y=[[r1/3,−2r2/3], [−2r1/3,r2/3]],

and its last row is Z=[−2r1/3,−2r2/3]. Then Y full rank (det=−r1r2/3), Z rank one, and U=[X;Y;Z] has exact orthonormal columns since the lower block column Gram is diag(r1²,r2²) and X^T X complementary. Thus P=UU^T is an explicit rational rank-two projector with both first two blocks spanning but third block only rank one. Supply just its three cross blocks, use the factorization X,Y, and W=Z^T (actual H=I). Then

A0=diag(9/25,25/169), B0=I−A0,
S0=diag(144/625,3600/28561),

with distinct eigenvalues. Both entries of W are nonzero, so W and S0 W are linearly independent, already K0 full rank two. The rational algorithm recovers H=I and the exact projector uniquely. This is a strict measured relaxation of requiring the third block itself span all k dimensions, without hidden parameter guesses. It is an analytic abstract matrix control, not a new physical or sampled stock.

## 5. Scope

This result concerns rank-k orthogonal projector completion from exact measured cross blocks and an actual full-rank cross pair. It does not assert such a pair always exists in an arbitrary partially observed matrix, that arbitrary noisy measurements preserve the criterion, or a generic efficient determination of a hidden partition. It yields a conditional exact rational uniqueness/recovery theorem and a rigorously classified ambiguity, not a general complexity or unrelated application claim.
