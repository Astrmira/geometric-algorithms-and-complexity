# One-sided semantic rank skeleton by exact Gram counts and affine context differences

2026-12-28, Graph/B4/C4. Pure explicit quadratic Boolean support. Extends the two-sided signature compression certificate: enumerate only one side's measured signatures and use a verified local completion COUNT backend on the other side under affine pins. Distinct from arbitrary multi-copy support oracles and from requiring small right feature ranks. Rational/real rank via PSD Gram, not finite-field rank from Gram.

## 1. Measured left contexts, no right signature enumeration

Let S be the common binary zero set of supplied explicit squarefree GF2 polynomials Q_l(a,b) of degree<=2, with actual disjoint coordinate shores a and b. Use the previous exact signature construction on the LEFT side only. That is, collect a basis of local nonconstant polynomial coefficient span of f_l(a), and linear quotient alpha=P^T a from concatenated crossing column spans B_l. Every two left assignments with the same signature give identical f_l values and identical crossing coefficient on b, hence EXACTLY the same entire support row b↦1_S(a,b). No assumption on right signature dimensions.

Enumerate all attained left signatures using exact local quadratic Gauss counts with affine alpha pins and prefix self-reduction. Store their actual representatives a_i and exact class sizes n_i, i=1,...,m. Here m<=2^{p_X+t_X}, measured; all left assignments covered, possibly some empty support rows. Define matrix C(i,b)=1_S(a_i,b) on these m actual representative rows and ALL right assignments b. The full semantic flattening M repeats C's rows according to classes, so rank_Q M=rank_Q C and actual left pivots may be selected from these representatives. There is no right class enumeration.

Assume a VERIFIED local backend with the following exact COUNT capability: for any chosen left representative a_i and any system L of additional AFFINE equations in the right bits b over GF2, compute

  Count(i,L)=|{b: Q_l(a_i,b)=0 for all l, L(b) holds}|.

This assumption includes arbitrary affine pins and consistency of actual local equations. It is not guaranteed by a local feasibility-only solver or a counting solver only without added affine restrictions. Its computational cost is measured separately; no generic high-dimensional right quadratic count claim.

## 2. Gram entries need only one context plus affine difference constraints

Even if fixed-context equations Q_l(a_i,b)=0 are nonlinear in b, their quadratic terms in b are the same for EVERY context a_i. In fact

  Q_l(a_i,b)+Q_l(a_j,b)
   = f_l(a_i)+f_l(a_j) + (a_i+a_j)^T B_l b,

an actual affine polynomial in b (constant c_l and all right pure terms cancel). For b to satisfy both contexts simultaneously, it is necessary and sufficient that it satisfy context i and all affine difference equations above equal zero. This uses exact Boolean polynomial identities, not a rank approximation.

For a prefix-restricted complement range V' (any actual b bit pins, or more generally an affine system L), compute the ordinary integer Gram matrix of row functions restricted to V',

  G_{ij}(V')=sum_{b in V'} C(i,b) C(j,b)

by ONE backend call with context i, given L, and the affine equations Q_l(a_i,b)+Q_l(a_j,b)=0 for every l. This is not an arbitrary two-copy quadratic oracle; the two contexts differ only on fixed left values, so additional requirements are literally affine in b. All actual original local equations retained. With no restrictions the matrix G=C C^T is positive semidefinite over R.

Hence rank_Q G=rank_Q C. Proof for a rational vector x: x^T G x=||C^T x||_2^2, zero iff C^T x=0, so ker G=ker C^T (equivalently over real). This relies on real positivity, not valid for Gram rank over finite fields. Compute exact rank r of G and select r independent original row indices I: a row-function set is independent iff its principal Gram submatrix nonsingular, or use rank basis of G columns; both give the same dependencies via the kernel identity. These are actual left representative assignments a_i. If r=0 then all C entries zero, true support empty.

No count of right signatures was required. Ordinary support count can already be computed as sum_i n_i Count(i,empty), since left classes partition all actual a and each class has identical right neighborhood. Purpose of the next step is acquiring actual right pivots for a verified semantic cut skeleton, usable by tensor interpolation across a supplied coordinate tree.

## 3. Actual right pivot self-reduction via restricted squared Gram norms

Restrict C to its independent r rows I. Its columns indexed by actual right assignments span Q^r. Begin with no selected right pivots. At any stage with k<r current independent actual column vectors, choose any nonzero rational coefficient vector c in their orthogonal annihilator (ordinary linear equations c^T selected columns=0). Since the r row functions are linearly independent, the signed function

  F_c(b)=sum_{i in I} c_i C(i,b)

is NOT identically zero. For any prefix restriction V' its exact squared norm is

  sum_{b in V'} F_c(b)^2 = c^T G_I(V') c,

where G_I is the restricted Gram of these actual contexts, computable by the one-context affine-difference count backend above. This is nonnegative rational and zero iff no nonzero entry in the restricted range. Thus prefix self-reduction (split by one actual right bit pin, evaluate one half, choose a positive half) finds a concrete actual b with F_c(b)≠0. Its column is outside the span of current selected columns, since c annihilates that span. Append and repeat. After r selections, the actual columns restricted to I form an invertible r×r minor W of full C and M. Rank equality already proved by Gram and left replication, so this is a COMPLETE verified semantic real skeleton; no arbitrary many-copy squared residual oracle is needed.

Complexity: initial attained left signature enumeration as previous theorem; m² local COUNT calls for full Gram; then at most r pivot steps, each at most |Y| prefix tests using <=r² local COUNT calls, exact rank/matrix arithmetic polynomial in input size, m,r and count bit size. All counts <=2^{|Y|}, so Gram integer entries O(n) bits; rational nullspace coefficients c via standard exact Gaussian have polynomial bit size in r and input vector bits, and quadratic norm arithmetic exact. Thus if measured left signature dimension is small and the explicitly verified local backend efficient even under affine difference/prefix pins, exact skeleton acquisition is efficient without bounded right polynomial signature rank. If right local count expensive despite one-side smallness, this theorem supplies no favorable runtime.

## 4. Strict one-sided control and characteristic caveat

Let left one bit a, right bits b_0,b_1,...,b_m, m>=1. Supply m equations b_i+a b_0=0 for 1<=i<=m. Left polynomial rank p_X=0, mixed linear quotient t_X=1, giving exactly two actual left contexts. Right local polynomial coefficient rank p_Y=m grows unboundedly, so the previous symmetric signature enumeration may be exponential in m. In either fixed left context, EVERY right equation is affine, so arbitrary additional affine constraints count by ordinary Gaussian elimination.

For a=0 the right neighborhood is exactly {(0,0,...,0),(1,0,...,0)}; for a=1 it is {(0,0,...,0),(1,1,...,1)}. Actual intersection size1, each row size2. Hence rational Gram [[2,1],[1,2]] determinant3, rank2. The two nonshared actual right words give an identity 2×2 pivot minor of C. Count full support4 (two distinct left contexts, two completions each), and rational skeleton ranks exactly2. This is a growing abstract family with high right local signature rank but an elementary verified affine local count backend, not an actual physical stock or hardness example.

The SAME Gram over GF3 is singular (det3=0), whereas the original C still has identity minor rank2 over GF3. This explicitly demonstrates why PSD Gram rank inference is valid over Q/real only, not in general finite characteristic. The previous finite-field class-discrepancy and explicit two-sided signature methods are separate.

Exact use requires S be the true support of the supplied explicit polynomial equations in the desired scope. No arbitrary local count oracle, automatic favorable left signature dimension or general solver conclusion.
