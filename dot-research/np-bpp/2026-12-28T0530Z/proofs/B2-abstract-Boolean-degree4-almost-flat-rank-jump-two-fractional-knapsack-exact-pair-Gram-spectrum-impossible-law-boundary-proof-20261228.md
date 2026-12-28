# Sharp ABSTRACT rank-jump2 obstruction to universal degree-four Boolean moment flatness

This is a small exact counterexample to extending B4's independently audited almost-flat degree-two moment rank-jump <=1 commuting-projector extraction theorem to arbitrary Boolean affine constraints at jump2. It is deliberately an ABSTRACT weighted affine knapsack, not a proper cubic positive onehot physical NO instance. We do not claim any degree-preserving actual cubic embedding. The Gram matrix and its full spectrum are explicit, no numerical solver.

Let n=4 Boolean labels x1,x2,x3,x4 with formal impossible affine constraint sum_i x_i = t=3/2. On their Boolean multilinear quotient define a degree-four pseudofunctional L by
  m_s := L(product of any s distinct labels)
       = (3/2 falling factorial s)/(4 falling factorial s), s=0,...,4.
Thus exactly
  m0=1, m1=3/8, m2=1/16, m3=−1/64, m4=3/128.
Moments of repeated variables reduce via true Boolean identities x_i²=x_i. For any monomial x_S of |S|=s<=3,
 L[(sum_i x_i-t)x_S]
 = s m_s+(4-s)m_{s+1}-t m_s=0,
since (4-s)m_{s+1}=(t-s)m_s. By linearity every degree-admissible affine-constraint multiplier deg<=3 annihilated. Boolean constraint moments exact by quotient definition.

Consider degree-two Gram H2 indexed by the 11 monomials 1,x_i,x_i x_j (i<j), entry m_{|S∪T|}. Full pair monomial Gram (six unordered pairs of {1,2,3,4}) has entries:
 diagonal 1/16, distinct intersecting pairs −1/64, complementary disjoint pairs3/128.
Scale by128: diagonal8, intersecting−2, complementary3. Let J all-ones6×6, I identity, C permutation matrix mapping each pair to its complementary pair (three disjoint swaps, C²=I). Exact matrix
       G_pair ×128 = 10 I -2 J +5 C.
Constant direction: eigenvalue10−12+5=3.
C=+1 subspace orthogonal to constants: dim2, eigenvalue15.
C=−1 subspace: dim3, automatically orthogonal constants, eigenvalue5.
Hence exact positive definite rank6, eigenvalues (3,15,15,5,5,5)/128.

The affine multiplier relations imply exact Gram vector relations
 x_i = 2 sum_{j≠i} x_i x_j,
 1 = (8/3) sum_{i<j} x_i x_j.
For first multiply affine constraint by x_i in Boolean quotient, t−1=1/2, then test against every degree<=2 monomial (total multiplier deg<=3); for second sum these four and use original affine constraint (similarly degree-admissible). These are equality of Gram row functionals across ALL 11 columns, even before proving PSD. Therefore entire H2 Gram factors through the six pair Gram by the displayed real coefficients, so PSD and rank exactly6 (pair principal minor itself PD).

H1 Gram indexed 1,x_i has rank4: anchor in span of singles from sum x=t; singles' coefficient vectors in six-pair basis are independent. Indeed any linear relation among the four unsigned incidence vectors would force alpha_i+alpha_j=0 for every unordered pair, hence all alpha zero (triangle). Pair Gram PD then independence. Consequently degree-two Gram rank minus degree-one Gram rank EXACTLY2.

Nonetheless no true Boolean probability law with these moments exists: a product of three bits nonnegative, its alleged expectation m3=−1/64 negative. Also every true law satisfying affine constraint almost surely would require an integer sum equal3/2, impossible. Thus jump1 theorem is globally SHARP in arbitrary Boolean affine setting, cannot extend universality to jump<=2.

Independent root exact audit checked all 11×11 Gram relations, degree<=3 multiplier identities, pair spectrum and ranks. This pseudo point may violate stronger Sherali–Adams degree-four nonnegative monomial constraints; it is degree-four PSD/Boolean moment feasibility as stated. No assertion of positive cubic onehot model realization, general SOS lower bound, NP result or source solver. No raw data.
