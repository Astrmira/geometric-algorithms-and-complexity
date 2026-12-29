# C5 follow-up: block-threshold cap counts and omission leading coefficients

This is a consequence of the separately proved deletion-dual h-polynomial identity and 2-simplicial k-set-polytope lower bound; all hypotheses and geometric scope are inherited from that proof. It adds a simultaneous-threshold tradeoff and fixed threshold constants. It does not establish sharpness, exact H(16,3), or nested optimal nets.

## 1. Block bound by telescoping

Write s_k for the number of strict signed affine caps of size k in a convex-position affine-GP n-point stock in R^4. Denote missing pairs by A and their dual h/g-vectors as in the main proof; R is the number of missing pairs. For any integers 4<=L<=K with n>=2K+4, put M=K-L+1 and Q=K(K-1)/2-(L-1)(L-2)/2.

For every k in this block the exact plane formula and Kalai 2-simplicial inequality give

    3s_k <= F_{k-1}+3F_{k-2}+F_{k-3}+10.

On substituting the plane coefficient formula, summing, and multiplying by two,

    6 sum_{k=L}^K s_k
      <= 10Q binom(n,2) - n sum_{k=L}^K(5k^2-5k+2) + 20M
         + 2 sum_A C_A(L,K),

where the exact signed boundary term for a missing pair is

    C_A(L,K) = g_{A,L-4}+3g_{A,L-3}+g_{A,L-2}
               -g_{A,K-3}-3g_{A,K-2}-g_{A,K-1}.

This formula is valid even for L=K (overlapping index ranges cancel algebraically); it follows by summing the per-k contribution
-g_{k-1}-2g_{k-2}+2g_{k-3}+g_{k-4}. All g indices lie in [0,floor((n-6)/2)], so the three last terms have nonpositive contribution. The first three terms obey the g-theorem/three-variable bounds. In particular

    C_A(L,K) <= binom(L-2,2)+3binom(L-1,2)+binom(L,2)
               = (5L^2-15L+12)/2.

Consequently the exact parameterized inequality is

    sum_{k=L}^K s_k
      <= [5Q/3] binom(n,2) - (n/6) sum_{k=L}^K(5k^2-5k+2) + 10M/3
         + [(5L^2-15L+12)/6]R.                              (A)

For additional strength when the number u of essential single deletions of a pair is known, replace its first-three-terms upper bound by
B(L-4)+3B(L-3)+B(L-2), where B(j)=binom((4-u)+j-2,j) for j>=1 and B(0)=1. R<=binom(n,2)-4n+10 gives an explicit uniform bound. For the block starting at L=4:

    sum_{k=4}^K s_k <= [5K(K-1)/12+1/6] n^2 + O_K(n).       (B)

Indeed Q=K(K-1)/2-3 and the correction coefficient per missing pair is 16/3. This is a quadratic-in-K leading coefficient, versus cubic if one simply adds the single-k upper bounds. In fact (A), dropping its negative n term, is O(K^2 n^2) uniformly for 4<=L<=K<=(n-4)/2. For example all caps of sizes 1 through K have O(K^2 n^2) count; if K>=8, take L=floor(K/2) to deduce average cap count O(K n^2) among thresholds L,...,K. At least half of these thresholds satisfy s_k<=twice that average bound by the counting/Markov inequality. This does not assert such a bound at each specified threshold.

## 2. Fixed-threshold omission coefficients

For each integer k>=5, the preceding single-threshold cap count from the main deletion-dual proof is

    s_k <= a_k n^2 + O_k(n),   a_k = k(3k-1)/12.             (C)

To translate to the ball transversal complement, choose the hypergraph of exact k traces of the family of all Euclidean balls on a stock of n distinct points. Every heavy ball (at least k labels) contains an exact k ball trace: make all original included points strict by infinitesimal outward radius change, perturb center slightly to avoid all pair-distance ties, preserving membership at original radius up to an adjustment, and shrink to between the kth and (k+1)th nearest distances (or above kth if all points included). The subtrace stays within original membership. Hence a set containing no full hyperedge is a safe omission, and its complement hits every heavy ball. Its independence number alpha_k is the maximum safe omission. For other permitted families, an exact-size shrink property is sufficient; for restricted ball/ellipse families, the safe omission furnished for the ordinary full family is also safe for its subfamilies. Distinct sites and positive definite ellipse forms are understood; for all freely oriented ellipses in the plane, the standard lift has five coordinates and is not inferred from an R^4 bound. We use only the four-dimensional convex lifts of the monograph.

The geometric perturbation argument of the main proof bounds the physical exact-k trace count by (C), even in the presence of geometric degeneracies of lifted sites. For closed balls, only traces made strict by expansion are counted, preserving all finite excluded labels. The lifting of 3D ball points to (x,y,z,x^2+y^2+z^2) is strictly convex and exposes every site.

For clarity the probabilistic omission estimate is proved rather than treated as black box. Let r=k-1, let d_v be the degree of a vertex in any k-uniform hypergraph, and assign independent uniform [0,1] priorities. Select v iff it is not the unique highest-priority label in any incident edge; no entire edge is selected. Conditional on priority t for v, each incident-edge survival event has probability 1-t^r. These events are all coordinatewise increasing functions of the independent priorities of other vertices (at least one other priority exceeds t); the Harris positive-association inequality gives a lower bound (1-t^r)^{d_v} on their intersection probability. Sum and integrate, and use convexity in d at each t to obtain

    alpha_k >= n integral_0^1 (1-t^r)^{(k s_k/n)} dt
            = n Gamma(1+1/r) Gamma(1 + k s_k/n)
                      / Gamma(1+1/r + k s_k/n).

This includes isolated vertices. Use the upper bound on s_k and monotonicity of the integral, followed by the classical ratio asymptotic of Gamma, to conclude for the extremal physical omission n-H(n,k), where H is the maximum over stocks of the minimum strong-transversal cardinality in the monograph notation

    liminf_{n->infty} (n-H(n,k))/n^{(k-2)/(k-1)}
       >= Gamma(1+1/(k-1)) / [k^2(3k-1)/12]^{1/(k-1)}.     (D)

This is valid for each FIXED k>=5. Earlier stronger coefficients at k=3,4 are sqrt(pi/14) and Gamma(4/3)/12^{1/3}, respectively, and are not replaced by (D). Compared with previous generic 2(k+2)^2 cap coefficient, the improved same-method constant factor is [24(k+2)^2/(k(3k-1))]^{1/(k-1)}, e.g. ((98)/(35/6))^{1/4} at k=5. We do not assert this method is optimal; different independent-set arguments yield other possible bounds.

## 3. Joint tradeoff for omissions across a threshold block

For the same sequence of stocks define h_k(n)=alpha_k/n^{(k-2)/(k-1)} and let h_k be a finite positive subsequential limit simultaneously for every k in a fixed block 4<=L<=K. Such values cannot be arbitrarily small all at once. From the integral lower bound, rearranging asymptotically gives

    liminf s_k/n^2 >= Gamma(1+1/(k-1))^{k-1}/(k h_k^{k-1}).

To justify rearrangement, if s_k/n^2 has a subsequence tending to zero, then the degree average is either bounded (which yields alpha_k proportional to n) or grows sublinearly in n; the integral/Gamma asymptotic in either case implies h_k(n)->infinity on a further subsequence. This contradicts finite h_k. Every subsequential finite lower limit for s_k/n^2 is therefore positive; the stated inequality follows by the asymptotic on a subsequence attaining the lower limit. For physical families use their actual exact trace counts; for a block, a common perturbation preserving every trace in the finite union of size classes gives the same geometric upper bound.

Applying (A) and R<=binom(n,2)-4n+10, with all thresholds fixed while n grows, gives the joint inequality

    sum_{k=L}^K Gamma(1+1/(k-1))^{k-1}/(k h_k^{k-1})
       <= 5Q/6 + (5L^2-15L+12)/12.                          (E)

We can take an infinite h_k as a zero term, by dropping that nonnegative cap count term from the lower sum. This is a constraint on the possible simultaneously small normalized maximum omissions for the same stock. It is not a theorem about a single omitted subset attaining every threshold bound or a nested-transversal guarantee. Stronger special k=3 and k=4 joint estimates already proved separately still apply.

## 4. Exact controls

All 17 independent stocks of the main h-polynomial replay are reused; the direct counts and per-pair g-vectors are loaded from that replay, not simulated. For every admissible block L..K, exact integer arithmetic checks (i) per-pair telescoping equality, (ii) the codimension-specific and uniform boundary bounds, (iii) equality of summed plane coefficients after multiplying by six, and (iv) the cap inequalities. In total 74 blocks and 3,381 missing-pair boundary identities all pass. New n=20 physical stock: the L=4,K=8 cap total is 3,264, the actual-plane RHS of the inequality multiplied by six is 31,532, the codimension-specific RHS is 33,636, and the uniform RHS (A) is 34,312. These are counts of signed relaxed caps; physical ball counts are bounded above. The finite checks use actual stocks, not artificially fabricated h-vectors.