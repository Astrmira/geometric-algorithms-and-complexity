# Simultaneous maximum rank of a signed first seam and its fixed RHS augmentation; exact corank-one second seam

Pure finite-dimensional GF(3) algebra on the actual distinct-shift row-orientation model of C4–NAV. Credit their first-seam common-independent-row MI and leading-sign diagonal proof, and prior nilpotent two-stage seam formula. The new result jointly maximizes a seam matrix and its augmentation by any fixed columns, in the SAME field and signs. This is useful for the actual second seam when the maximum first seam has residual corank one. No cross-field GF4 or general second-seam optimization claim.

## 1. Actual rank-one signed bank and two generic maximal ranks

Write the actual first seam matrix as

L(ε)=sum_i ε_i u_i^T d_i,    ε_i∈{+1,−1}⊂GF3,

where u_i,d_i are the actual left and cyclic-right-difference row vectors supplied by the previous theorem. Let k be maximum common independent cardinality of the two actual row vector matroids. As proved earlier, this is the exact maximum rank of L, attainable by choosing signs via a leading diagonal minor. We now also fix ANY d-by-q matrix B over GF3 (fixed auxiliary RHS columns, not orientation variables) and define augmented matrix

G(ε)=[L(ε) | B].

For the augmented rank-one representation, give each actual row item i the left vector u_i^T and right row (d_i,0_q), coefficient ε_i; and give extra item j for each fixed column b_j of B the left vector b_j and right unit row e_(d+j), coefficient identically one. Let K be maximum common independent cardinality in these two augmented vector matroids. For any orientation rank G<=K by Cauchy–Binet, and rank L<=k. These bounds also hold for arbitrary scalar coefficients in any extension field, because independence or dependence of actual base-field vectors is unchanged by field extension.

First verify individual augmented attainability by the same diagonal idea, allowing any common independent set of size K with m actual rows and t extra items (m+t=K). Choose K left coordinate rows J such that the columns of selected u_i and b_j restricted to J form invertible U0. The selected actual right d_i are independent (their right vectors have zero extra coords), so choose m original coordinate columns T with their D0 invertible. Select also the t actual extra column positions J_B of the chosen extra items. On these row/column positions the augmented minor, after left multiplication by U0^{-1} and right multiplication by block diag(D0^{-1},I_t), has shape

[ B0+diag(ε_I)   0
       *         I_t ].

Indeed selected fixed B columns are exactly the final standard unit columns under the left transform, and each selected actual item contributes its sign on a top-left diagonal after the right transform. Actual rows outside the chosen I contribute only to the first m columns; fix their signs arbitrarily. Choose ε_I successively as in the earlier theorem so each leading top-left minor is nonzero (two signs, at most one bad at each step). This attains augmented rank K over GF3. Cases m=0 or t=0 have the obvious empty-block interpretation.

## 2. Joint attainment of BOTH individual maxima

We show there always exists an augmented common independent set of cardinality K containing exactly k actual row IDs, even if an arbitrary maximum augmented set might contain fewer.

Introduce independent scalar indeterminates x_i in place of ε_i, keeping fixed extra coefficients one. The ordinary maximum proof for L and the preceding augmented proof imply existence of a nonzero k-minor polynomial f(x) of L(x) and nonzero K-minor polynomial g(x) of G(x): each such minor is nonzero at some actual finite-field sign assignment. Their product is nonzero in the polynomial ring (integral domain). Over the infinite algebraic closure of GF3 there is therefore some assignment of the indeterminates to field elements for which both polynomials are nonzero. This is only an existence argument; no extension-field evaluation or polynomial identity-testing algorithm is needed. By the common-independence upper bounds, both ranks at that point equal k,K.

At such a point choose k independent original columns of L and extend them by K−k of the fixed columns of B to a basis of the augmented column span. Choose K coordinate rows giving a nonzero square minor on those columns. Apply Cauchy–Binet to its augmented rank-one representation. Any nonzero term MUST use exactly those K−k chosen extra items: each chosen extra column has only its own unit right vector nonzero, while an extra item corresponding to an unchosen extra column has all-zero restricted right vector and cannot occur. Thus its other k items are original actual row IDs. Because the determinant is nonzero at least one term has both left/right restricted determinants nonzero, which proves a common independent set with K total items and exactly k actual items, using the original base-field vector data. (The scalar coefficients in the existence evaluation may be arbitrary in the extension; nonzero term still forces the same vector independence.)

Acquire such a set deterministically by weighted linear matroid intersection on the augmented bank, lexicographically maximizing total common independent cardinality and then the number of original actual items. For example assign each item weight M, plus one for each actual item, with integer M larger than the entire ground set size. The lexicographic priority is then exact. The proven feasible common set has total K and k actual; no common set can exceed K or contain more than k actual, so this lex optimization returns one of the desired size.

Use the transformed block leading-sign construction of §1 on this particular common set, with m=k and t=K−k. It constructs signs over ORIGINAL GF3 making the augmented minor nonsingular, hence rank G=K. Moreover the original matrix's rank is at least K−t=k (adding the t selected fixed columns increases rank by at most t), and cannot exceed k. Thus BOTH individual global maxima are attained for the same actual row orientations. The result uses rank-one coefficients and fixed augmentation in the same field; it is not an inference about maximizing two different field matrices or arbitrary independent polynomial matrices.

## 3. Exact minimum characteristic-three nullity when k=d−1

Return to the actual distinct-shift cyclic three-sheet cover on a nonempty proper cubic base A, now d=dim ker_GF3 A. Since A·1=0, d>=1. The previous nilpotent seam formula is

d_lift=3d−2r−s,

where r=rank L, and M:ker L→coker(A)/im L is the second obstruction, s=rank M. Here L's matrix is U^T C V with the actual left-kernel evaluation identification of coker(A). Distinct shifts imply C·1=0 and E·1=1 over GF3. Thus the allones base vector belongs to ker L in actual right-kernel coordinates for every orientation, and the second obstruction evaluated at that direction is exactly [π(1)] (take the middle-equation section value zero since C1=0). Under the U^T cokernel representation, this is the class of fixed b=U^T·1 modulo im L.

Suppose the measured maximum first-seam rank is k=d−1 (the greatest possible, since the allones direction is always killed). For ANY first-max orientation, ker L is exactly the one-dimensional span of the nonzero allones direction. Therefore

s = rank([L,b])−rank(L),

which is zero or one, with no unmeasured additional second-seam columns. This equality uses only the actual allones vector and the verified second-obstruction definition, not an arbitrary choice of section.

Apply §§1–2 with the single fixed column B=b. The maximum augmented rank is K=k or k+1. The constructed orientation attains r=k and that K simultaneously, hence realizes s=K−k, the greatest possible second rank among first-max orientations. In this single-column case one can skip weighted lex optimization: if K=k+1 an augmented max set must have exactly k actual items and one extra; if K=k, any first-max orientation already attains augmented rank k.

This yields the GLOBAL minimum characteristic-three lift nullity among all distinct-shift row orientations in this measured corank-one case. Indeed the chosen first-max orientation has excess over base d of 2(d−k)−s=2−s, namely one if K=k+1, two otherwise. Any orientation with r<k has second rank s'<=d−r and therefore excess >=d−r>=2. Thus no smaller excess than the computed 1/2 is possible. Row cyclic offsets are gauge permutations as proved previously, so considering canonical orientation signs covers all distinct-shift assignments for rank.

If the base affine mod3 Ax=1 is consistent then b=0, so K=k and s=0; exact minimum excess two, as earlier theorem already implied. If base affine inconsistent b≠0, augmentation may or may not achieve gain one; the above actual MI test decides which of excess one or two is optimal. No assertion that every inconsistent base attains one. The degenerate d=1,k=0 case is included: L cannot have positive rank, and fixed b is either zero or nonzero, giving excess two or one directly.

## 4. Scope

The corank-one hypothesis k=d−1 is measured by the original common-independent-row maximum. For smaller k, ker L has additional directions and their second-obstruction values depend on actual orientation and section; the fixed-column augmentation does not optimize those moving columns. No general second-seam optimum is proved. Likewise no simultaneous GF4 primitive rank, real rank, or cover connectivity guarantee follows from this same-field theorem; those remain independently verified conditions. The actual distinct-shift sheet0 exact target property persists, but no fixedgap preservation or complexity-class inclusion is implied.
