# Exact second-seam optimization on a verified fixed-first-seam switch family

Pure finite-dimensional GF3 addendum to the C4–NAV two-stage nilpotent seam and first-seam row-orientation theorem. Gives a measured small residual-corank search over a specified family of sign switches, not arbitrary orientation optimization.

## 1. Actual switch family with EXACT fixed first seam

Use the actual canonical distinct-shift cyclic3 row orientation model. Let A be the base matrix, C(ε),E(ε) the actual first and second nilpotent coefficient matrices, and L(ε)=π C(ε)|K, K=ker A, π the quotient onto coker A. Equivalently L is represented by the earlier actual left/right kernel coordinates. Fix an initial orientation ε0.

Choose any specified disjoint nonempty groups of actual row IDs. Each group may independently either keep all its initial signs or flip all its signs. Let x_j∈{0,1} be the binary choice for group j, with m groups. Rows not in any group remain fixed. The two possible actual C,E rows for each orientation are known, so

C(x)=C0+sum_j x_j ΔC_j,
E(x)=E0+sum_j x_j ΔE_j

over GF3, where the increments are precisely the row differences for that switch. Disjoint groups ensure each row's orientation depends on at most one bit. Verify for every group that

π ΔC_j|K=0.

This is an exact first-seam INVARIANCE, not merely a rank check. Then L(x)=L0 for all allowed switches, and its kernel Z0=ker L0 and quotient H0=coker A/im L0 are fixed vector spaces of dimension t=d−rank L0, where d=dim K. One may for example choose individual rows with zero first-seam rank-one contribution, or larger cancelling groups; no favorable large family is assumed. If the initial L0 already has maximum first rank, the entire switch family preserves that maximum.

## 2. Fixed linear section makes the second obstruction quadratic

Choose a linear right inverse S:im A→domain(A) of A on its image, optionally extend S linearly to the full row space by any complement values. For every allowed x and z∈Z0, π C(x)z=L0 z=0, so C(x)z is in im A and y0(x,z)=−S C(x)z solves the middle seam equation. The actual second obstruction of the prior seam formula is therefore

M(x)z = [ π(E(x)−C(x) S C(x)) z ] in H0.

It is independent of the section choice as usual, since changing y0 by a vector of K changes the top obstruction by an element of im L0. Both its input Z0 and output H0 are fixed and can be given exact basis coordinates.

As functions of the binary switch bits, the entries of this t-by-t matrix are degree at most two over GF3: E is affine, C S C a product of two affine matrices. On x_j∈{0,1}, replace all square powers x_j² by x_j; this is exact Boolean-function reduction in characteristic three as well as characteristic two because each variable takes precisely zero or one. Disjoint switches and fixed L are essential to this formula's constant domain and quotient; merely fixed rank would not justify it.

## 3. Exact low-support minor search in measured residual corank

If some switch assignment has rank M(x)>=s, take one actual nonzero s-by-s minor at that assignment. Its determinant as a polynomial in the switch bits has degree at most 2s (products of s quadratic entries). Reduction modulo each Boolean relation x_j²=x_j cannot increase degree and yields a unique multilinear polynomial for this function on {0,1}^m over GF3. It is nonzero, as witnessed by the given assignment.

A nonzero multilinear Boolean polynomial of degree<=D over any field has some nonzero value at an input of Hamming support<=D. Proof: pick any nonzero coefficient indexed by a monomial set T of size<=D. Multilinear coefficient is the finite Möbius sum of evaluations at the indicator vectors of subsets S⊂T, with signs (−1)^(|T|−|S|); if all those evaluations vanished, this coefficient would be zero. Thus at least one such input is a witness. This does not depend on working in characteristic two, and it applies after exact squarefree reduction in GF3.

Consequently enumerate all switch assignments of weight at most 2t, for each computing actual C,E and exact rank of the second obstruction M. Take the best. For an assignment attaining the true maximum s<=t, the preceding witness has weight<=2s<=2t and achieves at least that rank in the same fixed-domain switch family. The enumeration therefore attains the EXACT maximal second rank obtainable in the supplied family. It also minimizes actual lifted characteristic-three nullity within that family via the exact formula 3d−2rank L0−rank M. The cost is

sum_{j<=min(m,2t)} binom(m,j) poly(actual input) = m^{O(t)} poly(actual input),

with t=0 trivial and no large symbolic polynomial construction required to run it. In particular if t=O(log N), this is conditional deterministic quasipolynomial on a measured family. If m is small one can of course enumerate all switches.

No claim that a globally second-optimal orientation lies in any chosen first-rank-stable switch family. Nor is there any assertion that a large independent cancelling family always exists, that maximizing a smaller family certifies global optimum, that primitive GF4 ranks are preserved, or that arbitrary fixed-rank-but-changing-L orientations have this fixed-section polynomial form. All physical cover shape/connectedness/other field properties remain independently checked. No fixedgap or generic solver implication.
