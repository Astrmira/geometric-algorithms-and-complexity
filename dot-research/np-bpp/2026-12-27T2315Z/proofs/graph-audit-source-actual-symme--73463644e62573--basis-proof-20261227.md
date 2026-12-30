# Rank-two alternating coefficient directions: extension-rounding beyond intersecting-edge support

## 1. A broader actual direction condition

Use the actual verified symmetric affine dominance-bank parameter chart of the preceding extension-field rank theorem:

    A(lambda)=A_0 + sum_j lambda_j B_j,

with A_0 symmetric diagonal one, all B_j symmetric diagonal zero (alternating in characteristic two), and every genuine binary parameter assignment corresponding to a verified actual local dominant function bank. Include all other coefficient coordinates of the chart (intercepts, external input coefficients) even though they do not affect the internal symmetric rank. The preceding result assumed each B_j's edge support had matching number at most one.

Replace that support assumption by the strictly broader condition

    rank_F2 B_j <= 2    for every free direction j.

This is checked exactly by ordinary binary Gaussian elimination on each actual direction. Star or triangle edge supports have rank at most two, but rank-two alternating matrices can have support with large matching cardinality. For instance if u,v are the indicator vectors of two disjoint nonempty sets, B=u v^T+v u^T has rank two and support the complete bipartite graph between those sets, whose matching number can be arbitrarily large. This is an algebraic form example only, not an arbitrary actual physical dominance carrier assertion.

## 2. Formal determinant proof and deterministic rounding unchanged

Work over any characteristic-two field extension. For a principal index subset J, consider its determinant polynomial as a polynomial in ONE coordinate lambda_j with all other coordinates formal coefficients in their fraction field (or specialized extension values). In any column-multilinear expansion, a term of degree t in lambda_j comes from choosing t columns of B_j[J,J] and all other columns from the remaining matrix. If t>rank B_j[J,J], those t columns of B_j are linearly dependent, making that determinant term zero over every extension. Consequently the determinant degree in lambda_j is at most rank B_j[J,J]≤rank B_j≤2. This argument is valid also when the remaining matrix is symbolic or singular.

Separately, because the full A and every principal restriction are symmetric in characteristic two, the long-cycle-reversal involution cancellation leaves only matching terms with off-diagonal squared factors and diagonal ones. Thus every monomial in the determinant has EVEN exponent in EACH parameter lambda_j. Combining the rank-based degree≤2 with the even-power property gives

    det A(lambda)[J,J] is multiaffine in Y_j=lambda_j².

All arguments are formal polynomial identities and persist upon any exact specialization of other parameters, including extension-valued coordinates during later rounding. The total degree in original lambda is at most |J| by the usual determinant expansion (or matching product). Thus every part of the earlier extension rank theorem applies unchanged:
- nonzero principal determinant over extension is nonzero somewhere on the binary cube, by multilinear uniqueness in the Y variables;
- symmetric full-rank principal minors characterize rank over each field, so generic extension rank equals maximum actual binary rank;
- sample uniform independent parameters in a verified GF(2^s) with q>2|S|, repeat O(log(1/epsilon)) to attain maximum rank with probability at least 1−epsilon by polynomial zero count;
- keep a nonsingular actual principal index set of the sampled matrix, and round every coordinate deterministically to 0 or1 preserving this minor, since its current determinant is P_0+lambda_j² P_1 and nonzero (both endpoints cannot be zero).

This yields a true Boolean parameter and verified actual rank. Extension-valued coefficients never enter physical dominant updates. All original local dominance tables and symmetry requirements are preserved because the rounded word lies in the exact true affine coefficient chart. Only optimality is probabilistic; every output function bank is valid for the actual physical lit-only principal-pivot canonicalization. No generic small nullity or cheap table acquisition is claimed.

## 3. Mechanically acquiring directions with a supplied factor subspace

Every nonzero rank-two alternating B over F2 has a decomposition B=u v^T+v u^T for independent binary vectors u,v. One direct proof: choose indices i,j with B_ij=1. Columns a_i,a_j are independent because on those two rows they form the invertible off-diagonal two-by-two matrix. Every column a_k has the unique expansion a_k=B_jk a_i+B_ik a_j by matching its coordinates on rows i,j. Symmetry therefore gives B=a_i a_j^T+a_j a_i^T. Rank zero is the zero matrix.

Let L denote the full true allowed coefficient direction space, parameterized by its original injective free binary coordinate chart. The internal matrix part is a known linear map h↦B(h) into alternating matrices; the remaining function coefficients, including intercept changes, are kept.

Suppose a supplied or otherwise verified candidate vector subspace U⊆F2^d has dimension q. Enumerate each u∈U. For this FIXED u, the equation

    B(h)=u v^T+v u^T

is a finite LINEAR homogeneous system in unknown original free direction h and unknown factor v. Solve exactly and project its full solution space onto h; every resulting true direction has internal matrix rank at most two. Include u=0, which gives all zero-internal-matrix directions, including free intercepts. Take a basis list of h for each u. Select independent ORIGINAL list vectors greedily from their union, retaining their actual individual rank-two property rather than row-reduced combinations. Their span is precisely the span of all available coefficient directions with a decomposable representation having one factor in U, and contains every zero-matrix direction. Each chosen vector is a legitimate coordinate direction of the original full admissible coefficient space. Its rank may be verified directly.

Extend these independent vectors to a basis of the complete allowed affine coefficient-direction chart; if b complement vectors are needed, enumerate their 2^b binary choices. For each fixed complement value, the remaining chosen basis parameters satisfy the rank-two condition, so apply §2 to obtain maximum rank in that fiber with certified actual Boolean output and high-probability optimality. Taking best observed matrix across fibers attains global optimum with probability≥1−epsilon if the fiber containing a maximizing bank is solved at that confidence. Total acquisition time is 2^q poly(actual size) for the factor enumeration and 2^b poly(actual size,log(1/epsilon)) for the extension rank search, after previous actual table acquisition. Thus measured q,b logarithmic are sufficient for polynomial randomized acquisition.

This does not assert a general rank-two direction basis recognizer: the factor subspace U is supplied or independently acquired, and may miss useful available directions. If U is the full F2^d the enumeration is exponential but complete for rank≤2 direction span. The rank-two property itself, the exact parameter chart, and complement dimensions are always verified. No promised favorable q,b on real native inventory, arbitrary symbolic physical carrier, fixed-gap solver or NP inclusion. No raw stock rerun.
