# 254. An explicit nested short-bit digital sequence on the 3D saddle gives the optimal shell/slab strong-net profile at every threshold, deterministically

## Theorem and scope
There is one explicit infinite sequence of distinct rational physical points on the saddle p=(X,Y,XY) in R³ such that for every prefix N>=2, its strong-net minimum for ordinary Euclidean slabs and for actual concentric spherical shells obeys, simultaneously for every integer 1<=k<=N,

         tau_k = Theta(min{N,(N/k)(1+ln(N/k))}).         (1)

All data coordinates of the first N points have O(log(2N)) bits. The finite shell witnesses used for these lower bounds also have rational centers and radii with O(log(2N)) bits and polynomial relative clearance; they may share a common middle radius across all scales of that prefix. This is an explicit nested deterministic version of the all-threshold shell/slab lower, stronger in constructivity and nesting than the probabilistic rounding consequence of packet250. It includes k=Theta(log N), whereas the full even-depth Cartesian finite stock of packet249 only proves the sharp order throughout polynomial windows and not this entire smaller-threshold transition.

The point sequence is a two-axis digital sequence from Pascal binomial matrices over the two-symbol field. We prove the needed prefix-uniformity directly; it is the standard consecutive-binomial evaluation determinant underlying digital nets/ordered orthogonal arrays, not a claim to invent digital sequences. The new use is its compatibility with the annular product slab/shell and equal-parity path lower.

No single ordinary 3D ball theorem is asserted. The points do **not** constitute a full Cartesian product at a fixed finite prefix. As a consequence the cross-point transfer obstruction of packet252 does not directly apply to these finite stocks, making this a possible genuinely different physical stock for further single-ball transfer attempts.

## 1. Explicit nested addresses and exact prefix counts

For each nonnegative integer s, let eps_0,eps_1,... be its binary digits from least significant upwards (all but finitely many zero). Define binary digits

        eta_j = sum_(k>=j) binom(k,j) eps_k  (mod 2).

Each sum is finite. Take the following real addresses by reading these digit sequences in base eight, from index zero as first fractional digit:

        X_s=sum_(k>=0) eps_k 8^(-k-1),
        Y_s=sum_(j>=0) eta_j 8^(-j-1).

These finite sums are rational and lie in the same compact base-eight Cantor support used in 250. Set p_s=(X_s,Y_s,X_sY_s). The sequence is physically distinct because X_s uniquely determines all binary digits of s. For s<N, its digits above floor(log2 N) vanish, as do the corresponding eta digits, hence data coordinates and their products have O(log(2N)) bits. This sequence is defined once and does not change old points when N grows.

We need the exact digital prefix property: among any block of 2^n consecutive integer indices starting at a multiple of 2^n, for any pair of address prefix lengths i,j with i+j<=n, every specified binary prefix pair appears exactly 2^(n-i-j) times.

First assume i+j=n. Across the aligned block the lower n bits eps_0,...,eps_(n-1) vary freely and all higher bits are fixed. Fixing the first i digits of X specifies eps_0,...,eps_(i-1). Fixing the first j digits of Y gives a system over the two-symbol field in the remaining j unknowns eps_i,...,eps_(n-1). Its coefficient matrix, with row l=0,...,j-1 and column k=i,...,i+j-1, is binom(k,l), reduced modulo two. All contributions from already fixed low bits and fixed high bits are on the equation right side.

The integer determinant of this matrix is one. Indeed the functions k -> binom(k,l) are degree-l polynomials with leading coefficient 1/l!. Their evaluation determinant on the consecutive integers i,...,i+j-1 is the Vandermonde determinant divided by the product of the l!, and the consecutive-integer Vandermonde product equals the same product of factorials. The equality is over the rationals for its derivation but its resulting integer determinant is one, so the reduction modulo two is invertible. The empty edge case j=0 is the identity prefix count and i=0 works with the triangular binomial matrix. Therefore exactly one s realizes each specified prefix pair with i+j=n. When i+j<n, extend one of the specified prefixes by the remaining n-i-j arbitrary bits, applying the just-proved exact property to count their disjoint completions. This proves the asserted aligned-block prefix property.

In particular for any first prefix length N, let n=floor(log2 N). If i+j=L<=n, the first 2^n points form one whole lower aligned block contained in P_N, while P_N is contained in the first 2^(n+1) points. Therefore each specified prefix-pair cylinder of total length L contains between
           2^(n-L) > N/(2*2^L)
and
           2^(n+1-L) <= 2N/2^L
actual labels of P_N. These deterministic counts need no independence or uniform convergence argument. Alternatively, for isolated N=2^n a simpler stock given by X reading the n digits of s and Y reading them in reverse order has the same exact prefix-pair property (the first i and last j bits are disjoint when i+j<=n), but that isolated construction is not a fixed nested sequence.

## 2. Actual annular product bands and path switching

Fix a prefix P_N with n=floor(log2 N)>=2, and any L in 2,...,n. Let Q=2^L, d=L-1 and u=8^(-L). Use the finite bank of Q by Q query cells x,y whose binary address digits occupy the first L positions, followed by zeros. As in 249/250, the actual signed product band on the saddle is

                 u/2 < (X-x)(Y-y) < 2u.                (2)

Its affine functional is (-y,-x,1) dot p+xy, so it is a genuine Euclidean slab. The base-eight first-difference digit gap gives the exact equivalence of a hit with both coordinate first-difference positions i,j satisfying i+j=L and their signs agreeing. This uses the full strict inequalities: the matching positive product lies between (36/49)u and (64/49)u, other exponent magnitudes outside the band, and zero/opposite signs excluded.

At a valid internal layer i=1,...,L-1, each data label generates at most one query-block blocker: match its prefixes of lengths i and L-i, except flip the last bit in both prefixes. It generates this block only if the corresponding two last bits agree, precisely the same-sign condition in (2). Thus possible blockers occupy the 00 or 11 positions (equal parity) in the 2-by-2 groups of that layer. Conversely, each equal-parity block of virtual query cells has as its exact matching data set one specified data-prefix cylinder of total depth L, by reversing those two last bits. Every actual query in that block includes precisely these labels at this first-difference split.

By section 1 every such data-prefix set contains at least N/(2Q) actual prefix labels. For a fixed query cell these sets are disjoint over its matching internal splits, because first-difference positions are unique even with finite binary tails. No Cartesian product stock assumption is needed for these facts. Only the data-prefix counts, not global product independence, matter.

Suppose a finite actual selected set S has size less than Q/8. As in 249, at each internal layer mark dirty a 2-by-2 group containing a possible blocker from S; there are at most d|S| dirty groups. Mark both unequal-parity blocks in each dirty group, both equal-parity blocks in a clean group, and at each endpoint layer one block in each adjacent pair. Every transition fixes the common x-prefix and shortened y-prefix and pairs the unique marked input with the unique marked output. The Q/2 resulting paths partition all marked blocks, each giving an actual full grid query cell. Every path query avoids S because all its possible selected blockers were placed in unmarked dirty equal-parity positions.

The total number of clean eligible marked blocks over all paths is at least dQ/2-2d|S|>dQ/4. Each contributes at least N/(2Q) true sample labels, disjoint at different splits of the same query. The sum of actual hit counts over all Q/2 path queries therefore exceeds dN/8, and some avoiding query has more than dN/(4Q) actual hits. All queries, stock labels, and signs were specified before choosing S.

Consequently the explicit nested prefix stock satisfies

     tau_(k_L) >= Q/8,     k_L=ceil(N(L-1)/(4*2^L))       (3)

at every allowed L. This lower is fully deterministic.

## 3. Every threshold, including the critical plateau

The thresholds in (3) are nonincreasing for L>=2, since their raw consecutive ratio equals L/(2(L-1))<=1. They also satisfy k_L<=2 k_(L+1) for consecutive allowed levels (before rounding the inverse ratio is at most two, and taking ceilings preserves that comparison).

At the last scale L=n, one has N/2<2^n<=N. Thus k_n is on the order of log N and tau_(k_n)>=2^n/8>N/16. For every lower k, monotonicity keeps this Omega(N) lower. If k>k_2=ceil(N/16), N/k<16 and a constant lower one point suffices for (1). Otherwise above k_n take the largest allowed L with k<=k_L. Then k>k_(L+1), so k_L<2k. From (3) and k_L>=N(L-1)/(4Q) it follows that
              tau_k>=Q/8 >= (N/k)(L-1)/64.
Also N/k<=8Q/(L-1), so ln(N/k) is O(1+L-1). This proves the full (1) lower with an absolute constant in every intermediate regime. Finitely bounded smaller N (n<2) can be included by decreasing the universal constant. The standard finite-VC strong-net upper for slabs/shells and the trivial N upper give the matching order.

This is stronger than merely having O(log N)-bit coordinate stocks that individually realize one critical threshold. The same explicit old data points remain in place at every larger prefix, and each prefix has a full optimal simultaneous threshold profile.

## 4. Actual concentric shells, uniformly in the query scales of each prefix

Exactly as in packet250 section 2, for a query (x,y) let nu=(-y,-x,1)/||(-y,-x,1)|| and a=(xy-(5/4)u)/||(-y,-x,1)||. The signed distance d_p=nu dot p+a to the middle plane of (2) has |d_p|<3u/5 for every matching support point and |d_p|>u for every nonmatching one. The direction norm lies in [1,21/20] and the base-eight product gaps give these uniform bounds.

For the prefix range of scales 2<=L<=n choose the same middle radius R0=4096*8^n, and exact center c=(R0-a)nu. The normal/perpendicular distance decomposition gives
    0 <= |p-c|-(R0-d_p) <=1/(R0-2) < u/100,
uniformly on the entire compact saddle address support. Approximate each center by a rational vector within 8^(-n)/100, using a sufficiently fine common dyadic grid of magnitude O(8^n). Then the actual shell with this center and rational shared-per-scale radii
               R0 - 3u/4, R0 + 3u/4
has exactly the same strict signs as (2). There is radial margin greater than u/10 at both classification boundaries, hence relative radius margin at least an absolute constant times 8^(-2n)>=N^(-6), and all query coordinate and radius bits are O(n)=O(log N). The data points themselves already have their exact rational digit coordinates, so no rounding of data or almost-sure assertion is needed in this packet.

For each finite prefix, witnesses are a fixed bank specified independently of a selected set; the middle radius can be recomputed for a larger prefix without affecting older physical data points. All full threshold lower bounds in (3) and (1) thus hold with actual congruent shells within each scale, or with the physical slabs directly. They are not assertions about a single boundary of either concentric ball.

## 5. Why this is a different high-overlap stock

The previous Cartesian product lower in 249 and iid law lower in 250 used a full product for their data ancestry (even though an iid finite sample itself almost surely has no exact product cross-points). Here the finite prefix is deliberately a sparse deterministic digital relation: its two coordinate projections have correlated digit sequences but every split-prefix cylinder required by the path lower has an exact or uniformly bounded count. A false proof of an ordinary-ball lower would still result from replacing either of the two boundaries of (2) by itself. However the cross-point argument of 252 cannot automatically be used on this finite non-product stock, because the necessary crossed coordinate pairs can be missing. This offers a different, explicit test architecture for further ordinary-ball constructions, while the only proved geometric realization here remains the positive product slabs and genuine spherical shells.

The digital-prefix determinant is a standard construction ingredient of ordered orthogonal arrays/Faure-type digital nets. For background see primary works on ordered codes and the NRT metric (Barg and Purkayastha, *Bounds on ordered codes and orthogonal arrays*, https://ppurka.github.io/files/BargPurkayastha_BoundsOnOrderedCodesAndOrthogonalArrays2007.pdf) and the survey/construction context in Castoldi et al., *Ordered Covering Arrays and Upper Bounds on Covering Codes in NRT spaces*, https://arxiv.org/abs/2208.01410. Our prefix count and its use in the actual sphere-shell strong-net lower are proved directly here, without attributing this range theorem to those coding references.

## Exact control
The native replay verifies the integer determinant-one consecutive Pascal submatrices, all prefix counts in many aligned blocks and arbitrary first prefixes, the deterministic weighted path partition on the actual digital points, and true annular-product signs and rational-center ordinary concentric shell squared-distance signs. It also verifies the full threshold interpolation. Finite tests support the explicit arithmetic construction; the uniform lower and its geometric realization are established above.
