# Protected-prime exact kernel repetition upgrades to all prime powers and localized Smith factors

Pure finite-dimensional/integral linear algebra addendum to the simultaneous finite-field cyclic lift. C4 confirms its q=5 proof does not include this p-primary transfer; credit the earlier exact protected-prime rank theorem. No unprotected-prime or global integral-solvability claim is made in this addendum.

## 1. Actual cover and direct averaging decomposition

Let A be a square integer incidence matrix with actual row/material IDs. Let A_L be a degree-L typed cyclic cover, so every actual base incidence is replaced by a permutation of its L sheet coordinates. Assume a protected prime p does not divide L, and over GF(p) the entire kernel of A_L is exactly the repeated base kernel. This is the measured condition supplied by the preceding rank-preserving cyclic cover. The proof below also works for any typed permutation cover with this exact kernel premise, not only cyclic voltage covers.

Work first over R=Z_(p), the localization of integers with denominators prime to p, and also over R_a=Z/p^a for a>=1. In either ring L is a unit. On an L-coordinate fiber the averaging map

P(f)= (L^(−1) sum_i f_i) · 1

is an idempotent. Its image is the constant fiber line, and kernel is the zero-sum submodule. They form a direct sum, since the average of a constant is itself and L unit. The zero-sum module is free of rank L−1 with explicit basis e_i−e_L, i=1,...,L−1. The constant basis 1 together with this zero-sum basis is an invertible change of basis over either ring (determinant ±L, a unit), with no need to enlarge the coefficient field or use a p-adic limit.

Apply these decompositions separately to every material fiber (domain) and row fiber (codomain). Every incidence permutation preserves both constants and the coordinate sum. Therefore A_L maps the total repeated-constant submodule into the repeated-constant submodule, and the total zero-sum submodule into the zero-sum submodule. In these actual bases the matrix becomes block diagonal:

A_L ~ diag(A,B),

where A is the original base matrix because each constant input fiber gives that same constant contribution along its incidence, and B is the square restriction to the zero-sum complement, of size n(L−1) for a base with n rows/materials. This is an actual invertible basis equivalence over R and over every R_a. The matrix B can be represented with integral coefficients in the explicit zero-sum domain/codomain bases (no stronger condition needed).

## 2. Unit determinant from protected-prime kernel repetition

Reduce the decomposition modulo p. The original exact repeated-kernel hypothesis says no nonzero kernel vector can lie in the zero-sum complement: any kernel element is repeated, and repeated intersect zero-sum only in zero because L is nonzero mod p. Hence B mod p is injective, and being square it is invertible. Therefore det(B) is a p-unit. Adjugate inversion makes B invertible over Z_(p) and over every Z/p^a, a>=1.

Consequently over either of these rings the actual lifted matrix is equivalent to diag(A,I_{n(L−1)}). In particular:

* kernel of A_L modulo p^a is exactly the repeated lift of kernel of A modulo p^a, for EVERY a>=1;
* the same exact repeated statement holds for the localized homogeneous kernel over Z_(p);
* cokernel modules over either ring are isomorphic to the corresponding base cokernel, since the zero-sum block is a unit isomorphism.

This is much stronger than dimension equality modulo p. It controls higher prime-power divisibility and does not assume that rank over GF(p) equals rank over the reals.

## 3. Affine RHS and p-primary Smith consequences

For any right side b on the base rows, its repeated lift is in the constant submodule. Over R or R_a the zero-sum equation reads Bz=0 and forces z=0. Hence all solutions to the lifted affine equation for that repeated RHS are EXACT repeated base solutions, and solvability is equivalent. In particular this applies to the actual all-ones RHS over every protected prime power.

More generally an arbitrary raw RHS decomposes uniquely into its repeated fiber average plus zero-sum part. The zero-sum affine equation always has one unique solution by B invertibility; the only feasibility condition is the base affine equation for the fiber-average RHS. This is a local-ring claim, not an assertion of global integer existence from one local test.

For Smith normal form, equivalence over the PID Z_(p) identifies all nonunit p-power elementary divisors of A_L exactly with those of A; the extra n(L−1) block factors are units. Free cokernel rank is also unchanged over this ring. Equivalently the protected p-primary torsion subgroup of the integral cokernel is preserved, and the number of zero Smith factors agrees: localization removes all torsion of order prime to p and retains each p^e elementary divisor, and the direct sum above has only the base localized module. One can alternatively read these multiplicities from the unchanged kernel cardinalities over every p^a (and rational rank). This gives all-order local arithmetic preservation, not merely first-field parity and ternary rank.

All these statements apply separately for every protected characteristic in the simultaneous lift, and compose across stages because exact kernel repetition and p-unit deck widths compose. They do not assert anything about modular kernels, torsion or affine local feasibility at unprotected primes that divide the width or have an unprotected Fourier block. In particular local checks alone are not a general global-integer solvability criterion. No fixedgap or arbitrary solver claim is made.
