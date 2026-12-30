# Exact semantic support skeleton acquisition by compressed actual quadratic signatures

2026-12-28, Graph/B4/C4. Pure finite Boolean polynomial algebra. Distinct from conditional many-copy support oracles: use explicit verified degree<=2 equations, measured local polynomial coefficient ranks and mixed linear map ranks to acquire the ENTIRE compressed semantic support matrix and actual pivot skeleton. Adjacent to C4 vector quadratic cross-signature DPs (C4 confirmed distinct exact semantic matrix/rank objective), not arbitrary graph/tree acquisition.

## 1. Actual local signature factorization of every equation

Let actual binary coordinates split into a in GF2^u and b in GF2^v. Given explicit supplied equations Q_j(a,b)=0 of squarefree degree<=2 over GF2, define S as their actual common zero set. These can include affine equations/pins. No assertion that an arbitrary physical support admits this representation; for target use it must be verified separately.

Write Q_j(a,b)=c_j+f_j(a)+g_j(b)+a^T B_j b, f_j,g_j zero constant (degree<=2), crossing matrices B_j. Let p_X=dimension of polynomial coefficient span of all f_j, p_Y analogous. Choose actual polynomials f^*_1,...,f^*_{p_X} forming a basis of their coefficient span by Gaussian elimination (each actual f_j a fixed GF2 linear combination); similarly g basis. These are literal polynomials in their own LOCAL bits, not values of arbitrary mixed forms. Constants c_j kept separately.

Let P be a full-column-rank matrix spanning the union of column spaces of B_j, and D spanning the union of column spaces of B_j^T, of ranks t_X,t_Y respectively. They are mechanically computed by Gaussian on concatenated matrices. Every B_j admits factorization B_j=P C_j D^T for a computable t_X by t_Y matrix C_j: one may apply a left inverse P^+ to B_j since its columns lie in col P; each row of P^+B_j is a combination of rows of B_j and so lies in row D^T, giving middle matrix. Verify the resulting exact identity directly. This includes zero-rank maps.

Define actual side signatures

  s_X(a) = (P^T a, f^*_1(a),...,f^*_{p_X}(a)),
  s_Y(b) = (D^T b, g^*_1(b),...,g^*_{p_Y}(b)).

These are bit strings of lengths t_X+p_X and t_Y+p_Y. They need not attain all possible values or have any independent coordinates as polynomial functions. For a pair of attained signatures, every original Q_j's binary value is deterministically computed: evaluate its f_j,g_j via known basis coefficients and mixed value (P^T a)^T C_j(D^T b), add c_j. Consequently full support membership depends only on the two side signatures. This is an EXACT sufficient refinement of actual neighborhood equivalence, not a claim those signatures are the coarsest or that all local profiles extend globally.

## 2. Exact local realizability by quadratic Gauss self-reduction

Enumerate all 2^{t_X+p_X} candidate left signatures (alpha,lambda). Test actual attainability by

  P^T a=alpha       (affine pins),
  f^*_l(a)=lambda_l (p_X actual local quadratic conditions).

The affine system is first solved by Gaussian elimination; if inconsistent discard. Otherwise parametrize its solution affine subspace A. Exact count of compatible left assignments is

  2^{-p_X} sum_{eta in GF2^{p_X}} (-1)^{eta dot lambda}
         sum_{a in A} (-1)^{sum_l eta_l f^*_l(a)}.

This follows by multiply/expand binary equation indicators; substitution of affine parametrization preserves degree<=2, so each inner character sum evaluated exactly by quadratic Gauss elimination (pair identity sum_{x,y}(-1)^{xy+lx+my}=2(-1)^{lm}, linear/constant cases). Positive integer count gives one actual realizing left assignment via prefix self-reduction: append actual bit pins, repeat same count, choose positive half. No increase in number of quadratic predicates, and all affine pins exact. Store actual representative a_sigma and exact class cardinality. Reject countzero. Right side symmetric with t_Y,p_Y. Nonidentical dependencies between the linear map and local polynomials are handled automatically by these realizability checks.

Thus all attained local signatures and their representatives can be acquired mechanically without arbitrary multi-copy support oracles. Cost <=2^{O(t_X+t_Y+p_X+p_Y)} polynomial in original explicit equation count, bit dimensions and rank arithmetic. Precise per-side enumeration 2^{t_X+p_X} profiles times <=2^{p_X} Gauss terms per count and <=u+1 count self-reductions per nonempty profile. No general favorable bound on these measured signature dimensions.

## 3. Compressed actual support matrix, exact rank over ANY field and actual pivot skeleton

Let A_sig,B_sig be the attained signatures; actual assignment classes partition each entire binary shore into nonempty sets. Build explicit Boolean matrix C indexed by these attained classes: entry1 exactly when deterministic evaluation from section 1 gives Q_j=0 for EVERY originally supplied equation; else0. No arbitrary missing cross-check. It has at most 2^{t_X+p_X} rows and 2^{t_Y+p_Y} columns.

The full semantic matrix M(a,b)=1_S equals R_X C R_Y^T, where R_X,R_Y are the class-incidence replication matrices (one 1 in each actual assignment row, at its unique class). They have full column rank over ANY field because class sets disjoint and nonempty; choosing one actual representative row per class supplies a left inverse. Consequently rank_F M = rank_F C exactly for any chosen field of matrix arithmetic (rational or explicitly represented finite fields). These fields need not be GF2, which was used to evaluate the Boolean predicates. The support matrix entries are fixed actual 0/1 either way.

Compute exact Gaussian rank of C in the desired field. If nonzero rank r, choose actual nonsingular r×r minor by selecting corresponding signature-class row/column indices. Replace those indices by their stored actual representative assignments from the correct shores. The resulting actual M minor is identical to C minor, and because full ranks equal, its columns span M exactly, giving a complete ACTUAL pivot skeleton for semantic tensor interpolation. This is a verified factorization by repeated rows/columns, not mere existence of a nonsingular lower-rank minor. If r=0 then C all zero (0/1 entries), S empty. No multi-copy hidden membership queries or sampling needed. Building C and its rank polynomial in its explicit size/rank, total time 2^{O(p_X+p_Y+t_X+t_Y)} poly(original data, field arithmetic). The exact count of S can also be computed directly as sum of C entries times the product of the two class cardinalities; these classes partition actual assignments, no double counting. A nonzero entry gives genuine support representative pair and exact equation verification.

If a coordinate tree is supplied and these measured local feature dimensions remain small at every cut, this constructs all ACTUAL verified cut pivots for the earlier tensor count/witness algorithm. That contraction then runs polynomial in measured semantic ranks and owner enumeration. This note does NOT guarantee low local signature dimensions or give a generic favorable tree; in many cases the direct compressed count at a single favorable cut already suffices. Unlike the earlier crossing-bank upper bound, this is a constructive exact rank acquisition condition but may be stronger/larger parameterized.

## 4. Strict finite control with arbitrarily many repeated rows/columns

Take actual left bits (u,x,y,unused left bits) and right bits (v,z,w,unused right bits), with ONE condition

  Q=uv+xy+zw=0.

Here mixed column and row rank t_X=t_Y=1, local polynomial coefficient ranks p_X=p_Y=1. Each two-bit side signature (u,xy) or (v,zw) attains all four values: u free and xy can be0 or1 (realized by x=y=0 or1), similarly right. Unused bits create arbitrarily large repeated classes without affecting signature.

Order signatures 00,01,10,11 on both sides. The compressed support matrix rows are

  [1,0,1,0],
  [0,1,0,1],
  [1,0,0,1],
  [0,1,1,0].

Its real rank exactly3: sum first two rows equals sum last two; first three are independent. This agrees with the earlier single-quadratic formula (mixed rank1, both local signs nonconstant along quotient fibers, rank2+1). The chosen actual side representatives with unused bits fixed0, product bits both0 or both1, give literal actual pivot rows/cols. For instance rows1,2,3 and columns1,2,3 produce nonsingular determinant ±1. Thus rank3 over Q and any field (the displayed dependence and minor prove same rank). Even if each side has many unused bits, four representatives suffice for exact compressed C and actual skeleton. This is an abstract finite polynomial support, no native physical carrier or lower bound.

Scope: exact explicit quadratic representation, measured local polynomial/linear signature ranks, exact Gauss realizability and genuine physical IDs. No arbitrary support oracle, automatic small feature dimensions, generic multi-equation rank formula or universal solver claim.
