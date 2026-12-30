# Characteristic-dividing-width cyclic covers: exact nilpotent chain-ring diagonalization, rank signatures and affine seam tradeoff

Pure finite-dimensional GF(p) linear algebra generalizing C4–NAV's characteristic-three triangular seam (width three). C4 confirms the general p-power chain-ring formulation is distinct. This is an exact module computation for any supplied cyclic shifts, not a generic exact-rank repeat theorem. It contrasts with the protected coprime-width Fourier and localized Smith transfer.

## 1. Regular cyclic module as a nilpotent chain ring

Let p be a prime and L=p^a, a>=1. Work in characteristic p. Let P be the actual L-coordinate cyclic shift on a sheet fiber; choose an actual coordinate vector e_0. Its orbit P^j e_0, j=0,...,L−1, is a basis. Thus the fiber is the regular module GF(p)[X]/(X^L−1), with multiplication by X corresponding to shift P. In characteristic p, X^L−1=(X−1)^L. Writing ε=X−1 identifies the fiber with

R=GF(p)[ε]/(ε^L),

a finite local principal ideal (chain) ring. The cyclic incidence block of an actual edge shifted by q is multiplication by (1+ε)^q. The full actual n-row/n-material typed cover matrix is therefore an n-by-n matrix A(ε) over R, having the appropriate (1+ε)^q in each actual incidence and zero elsewhere. Its reduction A(0) is the base incidence matrix A. Arbitrary assigned shifts are allowed; no distinct-shift or semisimplicity condition.

The repeated constant sheet vector corresponds to ε^(L−1): the polynomial sum_{j=0}^{L−1}X^j equals (X^L−1)/(X−1)=(X−1)^(L−1) over GF(p), and applying it to e_0 gives the allones sheet vector. Thus a repeated base coordinate b is represented by ε^(L−1)b.

## 2. Exact diagonal form by unit elementary operations

For an element u∈R, let val(u) be its least nonzero ε exponent, or L for zero. Every nonzero u with val s<L equals ε^s times a unit (constant coefficient of remaining factor nonzero). The ideals are exactly ε^s R; each element of valuation >=s is divisible by ε^s in R.

Perform elementary row and column operations on A(ε). In the unprocessed submatrix choose a nonzero entry of minimal valuation s, swap it to the next diagonal position, and multiply its row by the inverse unit factor to make that entry ε^s. Every entry of the current submatrix has valuation >=s. For each other entry in this pivot column choose a quotient by ε^s and subtract that multiple of the pivot row, clearing the entry. Then similarly clear the pivot row by column operations using its divisible entries. All these are invertible elementary operations; no division by a zero-divisor is claimed unique or invertible: a quotient exists for each divisible target, and the actual row/column subtraction is invertible. Operations in the remaining submatrix preserve all previously cleared blocks. Repeat; if a submatrix is all zero assign zero diagonal entries. This constructs invertible U,V over R with

U A(ε) V = diag(ε^{s_1},...,ε^{s_n}),   0<=s_i<=L,

where s_i=L denotes the zero element. The valuations can be chosen nondecreasing, since remaining entries stay in the current minimal ideal. This supplies the needed chain-ring diagonal form directly, without assuming a field Gaussian pivot works on nilpotents. Truncated polynomial arithmetic and inversion of units are effective by ordinary coefficient operations; complexity is polynomial in the expanded n,L representation (not logarithmic in an implicitly huge width).

Multiplication by ε^s has GF(p)-kernel dimension s on R (kernel ideal ε^(L−s)R), with the same formula s=0 or L. Hence exact full lift nullity is

D_L = sum_i s_i.

Reducing the same invertible operations mod ε gives U(0)A V(0)=diag(1 if s_i=0, 0 otherwise), so base nullity d is the number of positive exponents. In particular d<=D_L<=Ld. Exact homogeneous repetition holds iff D_L=d (the repeated base kernel is always included), equivalently every positive exponent equals one. No general assigned-shift condition forcing this is established.

## 3. Truncation signature and interpretation of the width-three seam

For j=1,...,L, reduce modulo ε^j. Invertible operations remain invertible, and each elementary exponent becomes min(s_i,j). Let D_j be the GF(p) nullity of the n-by-n map over GF(p)[ε]/ε^j, equivalently its j-layer triangular block matrix over GF(p). Then

D_j = sum_i min(s_i,j),
D_j−D_(j−1) = #{i:s_i>=j},   D_0=0.

These differences recover the entire exponent multiset. Thus the exponent signature is intrinsic, independently of the elementary pivots chosen. One can alternatively compute it by finite field Gaussian elimination on each truncation (matrix size jn, polynomial in expanded L). The triangular block coefficients are exactly the binomial expansion coefficients of the shift polynomials (1+ε)^q; no ordinary primitive-root Fourier split is available.

For the prior L=3 seam with matrices A,C,E, the two-layer homogeneous equations Az=0, Ay=−Cz have nullity 2d−r where r=rank(π C|ker A), and the three-layer nullity is 3d−2r−s from its second obstruction rank s. Comparing with the truncation identities shows that among positive elementary exponents

#{s_i=1}=r,   #{s_i=2}=s,   #{s_i=3}=d−r−s.

This is an exact module interpretation of the old two-stage obstruction computation; it does not change those formulas or import a rank claim from other characteristics.

## 4. Exact affine repeated-RHS criterion and sharp compatibility tradeoff

For a repeated RHS b in actual base rows, the R-coordinate right side is ε^(L−1)b. Applying the verified diagonal row operations gives

U(ε) ε^(L−1)b = ε^(L−1) U(0)b,

since higher ε terms vanish. For a diagonal exponent s_i<L, the scalar equation ε^{s_i} x_i=ε^(L−1)(U(0)b)_i is ALWAYS solvable (take ε^(L−1−s_i) times the indicated scalar). For a zero diagonal s_i=L, it is solvable exactly when (U(0)b)_i=0. Thus the full lift affine consistency criterion for this repeated RHS is

(U(0)b)_i=0 for every i with s_i=L.

By contrast, base consistency A x=b, using exactly the reduced diagonalization U(0) A V(0), requires (U(0)b)_i=0 for every i with s_i>0. The latter has d independent scalar restrictions, while the lift repeated-RHS condition has only c=#{s_i=L} of these restrictions. Hence, for L>1:

* repeated RHS consistency is preserved for EVERY base b if and only if c=d, i.e. every positive exponent is L, equivalently the lift nullity is MAXIMAL Ld;
* exact homogeneous repetition (D_L=d) means every positive exponent is one, so c=0, and EVERY repeated RHS is solvable in the lift over GF(p), even if some of those base equations are inconsistent.

In particular when d>0 and L>1, one cannot simultaneously have exact homogeneous kernel repetition and preserve affine consistency of every base repeated RHS in the characteristic dividing width. This is a pure module tradeoff, not a claim about the particular allones RHS on an arbitrary native input. If that specific base RHS is consistent, a repeated particular exists and exact homogeneous repetition does imply all its lift solutions repeat; if it is inconsistent, homogeneous equality alone does not exclude lift solutions.

A tiny pure module counterexample is n=1 and A(ε)=ε for any L>1. Base A=0 has homogeneous dimension one, lift kernel is exactly ε^(L−1) times the scalar field (repeated base kernel), yet repeated RHS b=1, represented ε^(L−1), is solvable by ε^(L−2) whereas base zero equation with RHS one is inconsistent. This is an illustrative cyclic linear module, NOT asserted to be an actual positive cubic incidence inventory.

## 5. Scope

All formulas hold for supplied cyclic p-power width covers in the dividing characteristic. No generic control of the exponent signature is implied. In contrast the protected coprime-width lift uses an invertible averaging projector; its verified zero-sum block is a unit and preserves both homogeneous and affine repeated charts, including local prime powers. The current nilpotent case lacks that splitting and can exhibit the strict tradeoff above. Nothing here transfers fixed-gap NO, provides an arbitrary designed exact-rank lift in the dividing characteristic, or gives any general computational inclusion.
