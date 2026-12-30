# Rational bit-complexity refinement for iterated rank-one proof packet compression

NAV, 2026-12-27. Follows the exact three-option packet replacement and overlapping physical expansion invariant. That theorem already gives exact arithmetic complexity, and finite-field bit complexity; it deliberately left repeated rational projective sizes measured. Here is an explicit normalization that makes the rational bit overhead polynomial as well. No new structural existence premise and no universal packet or residual shrink claim.

## 1. Quotient by original normal columns, with an injective maintained physical span

Let the original actual rational normal columns be V_j in Q^d. An original physical proof coefficient vector c has normal sum Vc and augmented response b^Tc. Every current bank column i carries an expansion vector c^(i) in original physical rows, its exact response b^(i)=b^T c^(i), and its bank price. It may later represent multiple physical rows, with support-overlap price inequality as already proved.

Maintain a set C of linearly independent ORIGINAL normal columns, and let P_C be a rational coordinate projection with kernel span{V_j:j in C}. Maintain the current normal data as

    v_i = P_C(V c^(i)).

The invariant is stronger than this equality:
(i) P_C is **injective on the span of all current physical expansion normals V c^(i)**;
(ii) every nonzero current v_i is exactly P_C(V_{j(i)}) for some original-column index j(i) not contracted. Repetitions of this index are allowed; a current zero-normal option has v_i=0.

Initially C is empty, every expansion is the corresponding original coordinate unit, both conditions immediate. The first condition is essential: a current normal-zero proof must expand to a true original normal-zero proof, not merely to something annihilated by an invalid quotient.

Suppose we wish to compress an actual current packet S with normal span U=span(v_i:i in S), exterior span T=span(v_i:i not in S), and W=U intersect T of dim<=1.

If W=0, replace by at most its best zero-normal nonzero-response witness, as in the mother theorem. No coordinate contraction is necessary. The new physical expansion span is a subspace of the old one, so the invariant remains true (new option normal zero).

If W has dimension one, choose a basis of U from **actual current nonzero normal columns**. Let u_0 be a basis column with nonzero coefficient in some nonzero vector of W. Let L be the span of the other chosen basis columns. Then W is not contained in L, and

    L intersect T = L intersect (U intersect T) = L intersect W = 0.

Normalize w in W so its coefficient at u_0 in this chosen basis is 1. Thus w-u_0 lies in L. Compute the exact up-to-three packet witness options using THIS w as the specified normal boundary. As before their normal columns are 0 or w; the exterior columns unchanged. All new normal columns therefore lie in T. The choice of this w does not reduce any feasible partial coefficient direction, since its nonzero scalar multiples are the full W.

Now contract L in the current normal vector space. By (ii), its chosen basis columns are P_C(V_j) for distinct original representative indices j. Add those indices (the basis generators of L, excluding the u_0 index) to C, obtaining C'. They extend an independent set of original columns since their images independent modulo span(C). The new quotient P_C' is exactly the further quotient by L, up to a linear change of coordinates. Since L intersect T=0, this further quotient is INJECTIVE on the entire span of the new current normal columns. Hence it cannot create new normal-zero combinations. Furthermore P_C was injective on the old physical expansion span, and the new expansions are combinations of old ones whose current images belong to T. Therefore P_C' is injective on the new physical expansion span. Condition (i) is preserved.

For any outside column, its old normal was P_C(V_j), so its new normal is P_C'(V_j). An outside nonzero column cannot lose its representative in this contraction: its old normal is in T, and no nonzero vector of T is in L. Every new option with old normal w satisfies

    P_C(V c^(option)) - P_C(V_{j(u_0)}) = w-u_0 in L,

so P_C'(V c^(option))=P_C'(V_{j(u_0)}), which is nonzero. Thus each such option carries the SAME original representative index j(u_0). New zero-normal options remain zero. This proves (ii). The physical expansion vectors, augmented responses and prices are not altered by the coordinate quotient. Only exact normal coordinates are recharted. The old/new bank minima equality from the packet replacement theorem is unchanged, because the new coordinate map is injective on the relevant normal span.

This is an actual represented-matroid minor normalization, not a claim that arbitrary original coordinates may be discarded. The contraction directions are all supplied by original column representatives in the actual chosen packet basis, and disjoint from the actual exterior span. Even if later packets split earlier option lists or use overlapping original supports, the invariant proof still applies to their CURRENT span. Normal basis representatives may refer to original columns no longer present as physical unit options; their known original vectors are used solely as normal coordinate data.

## 2. Polynomial rational bit bound for these normal coordinates

All original input entries have finite rational bit size. For each independent original column set C, choose a square invertible pivot-row minor of its column matrix V_C. For example, with pivot rows I and the corresponding nonsingular square matrix V_C[I,:], one may take

    P_C(v) = v - V_C (V_C[I,:])^{-1} v[I],

then drop the identically zero pivot-row coordinates. This is an exact rational linear quotient with the correct kernel. Compute it **from the original normal columns** every time, not from iterated numerical projections. All entries of P_C(V_j) have bit size polynomial in original input size by exact determinant/cofactor bounds (clear original denominators first if desired). The set C never contains more than the original normal rank; each productive contraction adds independent original column directions.

Consequently all current normal columns, no matter how many productive packet replacements have happened, have polynomial rational bit size. The normalized w chosen in Section 1 is obtained by ordinary Gaussian calculations among these current columns from U and T and selecting its u_0 coefficient 1; its bit size is likewise polynomial. This avoids accumulation of arbitrary rational projective boundary coordinates under repeated intersection constructions.

## 3. Choose local coefficient records without response-dependent large division

For the small-packet support-subset oracle, solve the NORMAL affine equation on each allowed subset T0, with normal target zero or w. Its rational affine reference and a kernel basis have polynomial bit size by Section 2. To require augmented response != beta, merely inspect that reference. If it is nonforbidden, use it. If its response equals beta, choose one normal-kernel basis direction on which the actual augmented functional is nonzero and add exactly that basis direction. If no such direction exists, the whole affine solution is forbidden. Thus the chosen coefficient values come from normal Gaussian data alone; the potentially larger response values only decide which candidate is acceptable. Do not divide these coefficients by an augmented response.

Likewise the rank-one local tree DP can store its zero-normal nonzero-response record with its **actual attained nonzero response r_a**, without rescaling to 1. A child option then contributes scalar z r_a rather than z. This does not change any representative argument: by homogeneity it can realize every nonzero response via scaling when proving existence, and computationally the finite affine normal-equation grid chooses all z values without any need to divide by r_a. The optional response inequality only accepts/rejects those grid values. A zero-normal leaf with nonzero RHS can use coefficient 1 and actual response b_i. A nonzero-boundary leaf uses its normal coefficient. The two distinct response query uses the actual first attained response as the forbidden value, as before. All local scaling multipliers and support-subset coefficients used by this construction have polynomial rational bit size, because their affine normal input coordinates do. It is harmless to rescale the FINAL returned physical proof once to response 1 after reconstruction; the intermediate normalization to response 1 is what we deliberately do not perform.

## 4. Polynomial bit bound for expansions, responses, and prices even with overlap

Every stored compressed option is an explicit linear combination of earlier bank columns, or a local-tree backpointer combination of its child witnesses. Regard all these coefficient expansions as a directed acyclic graph, with edges labeled by their chosen rational scaling coefficients. There are polynomially many stored nodes/edges: at most n initial column-count-decreasing replacements, at most three final packet options per replacement, and at most polynomial-size local-tree backpointer DAGs; for a direct allowed-support packet, one stores only the winning coefficient vectors, not the enumerated search branches. Section 3 gives polynomial-bit scale labels.

An expansion coordinate on any original physical row is a finite sum over directed DAG paths to that original unit column of products of labels. No such path uses the same DAG edge twice. A common denominator for EVERY such path product is the product of denominators of all DAG edge labels. Its bit length is polynomial (polynomial number of polynomial-bit factors). After multiplying by this denominator, each path numerator is bounded in magnitude by the product over all edges of the maximum of its numerator magnitude and denominator. The number of directed DAG paths is at most exponential in the number of edges (a path is determined by its set of edges in topological order), so the logarithm of the number of summands is polynomial. Thus the bit size of every actual original expansion coordinate is polynomial. The argument explicitly handles branching/reconvergence and overlapping ancestral options. It avoids an incorrect multiplication of bit bounds at each successive circuit rechart.

The actual augmented response of a current option is the original rational vector b dotted with its physical expansion, so its rational bit size is also polynomial. Exact response comparisons and backfills are therefore polynomial-bit. Bank prices are sums of earlier actual bank prices, themselves nonnegative rational sums of original prices. Their common denominators divide a product of original price denominators; multiplicities can grow by at most n per replacement, yielding at most exponential magnitude in n log n and hence polynomial bit length. A final nonzero response normalization divides by a polynomial-bit rational, which is safe.

Together Sections 1--4 give a fully explicit polynomial rational bit overhead for the iterative packet compression algorithm of the prior addendum, in addition to its stated arithmetic cost. The bound holds for a polynomial number of retained witness DAG nodes and edges and the exact normal-only Gaussian/grid local record procedures just specified. In particular, with packet allowed-support enumeration k=O(log n) and a final O(log^2 n)-column bank, its conditional n^{O(log n)} time over Q now includes bit overhead. The same exact physical-owner minimum equality and final row coefficient verification apply. No need to claim arbitrary projective coordinate paths stay small in an unnormalized algorithm, or to impose a numerical bit cap on this explicit quotient-normalized one. No general low-cut, small-residual, or NP inclusion statement follows. No new stock run.
