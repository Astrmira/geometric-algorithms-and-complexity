# 250. Fixed Cantor saddle law: logarithmic strong nets for physical slabs/shells at every mass, and optimal iid empirical profile at every threshold almost surely

## Scope and theorems
Use the single fixed probability law mu on R³ obtained by drawing independent sequences of fair binary bits xi_j, eta_j (j>=1), setting
 X=sum_j xi_j 8^(-j), Y=sum_j eta_j 8^(-j),
 and mapping to the physical point p=(X,Y,XY).

Thus mu is nonatomic and compact, supported on the product Cantor subset of an analytic saddle surface. The two range families considered here are **ordinary Euclidean slabs and ordinary spherical shells** in R³; a shell lies between two concentric ordinary spheres, not inside a single sphere.

1. The strong mass-net profile on this one support satisfies
        tau_mu(epsilon) = Theta((1/epsilon)(1+ln(1/epsilon)))
   for every 0<epsilon<=1, for either range family. Net labels must belong to the support.
2. Take one infinite iid sequence of physical points from this same fixed mu law. Almost surely, for every sufficiently large prefix length N, simultaneously for every integer 1<=k<=N, the actual empirical strong-net profile on that prefix satisfies
       tau_k = Theta(min{N,(N/k)(1+ln(N/k))}).
   This includes the critical threshold k=Theta(ln N) and all intermediate thresholds, not merely polynomial windows or a subsequence of N. The constants are absolute.

The slab and shell upper bounds are the ordinary bounded-VC strong-net upper and the trivial full-stock upper. The new lower is an exact combinatorial incidence plus probabilistic overflow argument. It is stronger than the deterministic finite-product all-polynomial-window result (packet249), especially at the critical k~ln N scale. It does not assert any of these profiles for ordinary single 3D balls. All physical query bands below have strict signs uniform on the support and can be realized as shells with rational centers and radii at O(scale depth) bits.

## 1. Exact actual bands on the infinite support

The base-eight addresses have unique binary expansions; every point of the support has a unique pair of such infinite bit sequences. For scale integer L>=2 put Q=2^L, d=L-1 and u=8^(-L). Take Q by Q virtual query cells represented by their first L binary digits on each axis, followed by zeros to give physical addresses x,y in the Cantor set. The actual slab on the saddle is

              u/2 < (X-x)(Y-y) < 2u.                    (1)

The product is the affine functional (-y,-x,1) dot p+xy. If p's and the query's first different x bit is at position i and first different y bit at j, the signs agree exactly when the two differing query bits coincide. Each unequal-address difference has magnitude strictly between (6/7)8^(-i) and (8/7)8^(-i), or with j on the second axis, while equality of one coordinate yields product zero. Hence (1) holds precisely for i+j=L and equal-sign first mismatches. At this exponent the product lies between (36/49)u and (64/49)u; other positive exponent products lie below (8/49)u or above (288/49)u. Negative or zero products are excluded. These uniform separations are valid on the entire infinite support, including eventual zero/one tails.

Use the depth-L rectangular prefix table with x prefix length i and y prefix length L-i. Exactly the internal layers i=1,...,L-1 are valid. At a valid layer, the equal-parity blocks (their two final prefix bits are either both zero or both one) are precisely the possible blocker cells for a physical point. A data point generates at most one such blocker at each valid layer: when its own corresponding prefix bits are equal, reverse both final bits to obtain its virtual query block, keeping all preceding bits. At that block every query includes this point at the specified first-difference split. Conversely every actual hit belongs to its unique such split and blocker.

Each of the Q/2 equal-parity blocks of a valid layer corresponds to a data-prefix cylinder of mu mass 1/Q, and the two equal-parity blocks in a 2-by-2 group correspond to disjoint data-prefix cylinders of combined mass 2/Q. For a fixed query, the physical data sets from different valid layers are disjoint by unique first-difference split. This is the same exact two-equal-parity blocking geometry as packet249, now without finite address-length truncations.

## 2. Real spherical shells, uniformly in the full support

Let n=(-y,-x,1), nu=n/||n|| and a=(xy-(5/4)u)/||n||. Since 0<=x,y<=1/7, one has 1<=||n||<21/20. The signed distance to the middle plane of (1) is d_p=nu dot p+a. The strict product-factor bounds give
       |d_p| < 3u/5 on all matching labels,
       |d_p| > u on all nonmatching labels.

Take any common middle radius R0>=4096/u for this scale, and exact sphere center c=(R0-a)nu. Every support point has norm less than one and |d_p|<2. The distance identity
       |p-c|²=(R0-d_p)²+|p_perp|²
gives 0<=|p-c|-(R0-d_p)<=1/(R0-2)<u/100. Approximate c on a fine dyadic rational grid with norm error <u/100. Then the actual shell between the two concentric rational radii R0-3u/4 and R0+3u/4 has all the exact same signs as (1), uniformly over the whole infinite support, with radial margin >u/10. For one scale choose the rational R0=4096/u; bit lengths of the query center and both radii are O(L). For any finite collection of scales use instead R0=4096/min(u), and one common sufficiently fine rational center grid, making the middle radius identical across that entire finite family. No common fixed R0 is claimed for the infinitely many scales at once. The inner and outer shell boundaries are both used.

## 3. The fixed measure strong-net lower

For arbitrary finite S in the actual support of size <Q/8, mark a 2-by-2 group dirty whenever either equal-parity blocker in it represents some selected point. There are at most d |S| dirty groups across internal layers. Mark both equal-parity blocks in every clean group and both opposite-parity blocks in every dirty group; at endpoint layers mark one block in each adjacent pair. At internal layers this gives exactly one marked block in every adjacent horizontal pair with fixed vertical prefix and in every adjacent vertical pair with fixed horizontal prefix. Thus the disjoint two-input/two-output prefix switches partition all marked blocks into Q/2 paths, each with one actual virtual grid query. This is precisely the partition proved in packet249 section 2: increasing the x-prefix by one bit while decreasing the y-prefix by one bit pairs the unique marked input with the unique marked output. All path queries avoid S because every selected blocker lies in the unmarked equal-parity class of a dirty group.

There are more than dQ/4 clean marked eligible blocks (the total dQ/2 minus at most 2d|S|). Each contributes 1/Q mass to its path query, disjoint across different internal layers of that same query. Consequently some avoiding query has mass strictly greater than d/(2Q).

It follows that at epsilon_L=(L-1)/(2*2^L) the minimum strong mass net is at least Q/8, on the same fixed law for every L. These thresholds are nonincreasing to zero, with consecutive ratio between 1/2 and 1. For epsilon<=1/8 choose the largest L with epsilon<=epsilon_L; then epsilon>epsilon_(L+1)>=epsilon_L/2 gives Q>=d/(4epsilon). As d=L-1 and 1/epsilon<=4Q/d, this lower has order (1/epsilon)(1+ln(1/epsilon)). For larger epsilon the lower one and bounded R suffice with an absolute constant. Thus the full logarithmic lower holds at every sufficiently small mass and matches the standard upper. The physical support is fixed, not chosen as a function of epsilon.

## 4. Iid occupancy: uniform bounds strong enough even at Q about N

Let P_N denote the prefix of length N of the single iid sequence. Points are almost surely all distinct, simultaneously over all finite prefixes (non-atomicity and a countable union). Fix N>=4, any scale 2<=L<=floor(log2 N), Q=2^L, d=L-1 and w=N/Q>=1. For each internal 2-by-2 group G let W_G be the total number of actual sample labels represented by its two equal-parity blockers (combined, labels distinct within this group). The marginal distribution for every group is Bin(N,2/Q), because its two corresponding data-prefix cylinders are disjoint and have combined mass 2/Q. We do not assume independence of these counts across groups.

Let I=sum_G W_G be the total eligible label incidence across all internal layers. For an individual data point and each layer i=1,...,L-1, eligibility is exactly xi_i=eta_(L-i). These use disjoint bit pairs at different internal layers, so for this fixed L all Nd Bernoulli conditions are independent and fair. Hence I~Bin(Nd,1/2), and Hoeffding gives
             P(I<Nd/3) <= exp(-Nd/18).                  (2)

We need a bound on the mass of dirty groups strong enough when their expected occupancy is only constant. Merely requiring every group to have at least a constant expected occupancy would fail around Q=N. Instead use a global clipped overflow.

With B=ceil(32w), define
                  F=sum_G max(0,W_G-B).
There are dQ/4 groups. For W~Bin(N,p), p=2/Q, the size-biased binomial identity gives
 E[(W-B)_+] <= E[W 1_(W>B)]
             = Np P(Bin(N-1,p)>=B).
The last binomial has mean at most 2w. The elementary bound P(Bin>=B)<=(e*2w/B)^B, when B is at least its mean (and zero if outside its support), is at most (e/16)^(32w)<1/1000 for w>=1. Therefore E[F] <= Nd/2000.

Changing a single sample point removes at most one group incidence and adds at most one group incidence per layer. Since x -> (x-B)_+ is 1-Lipschitz, changing one point changes F by at most 2d. Apply the bounded-differences inequality to its N independent input points. The deviation from its mean to Nd/48 is at least Nd/50 (since 1/48-1/2000>1/50). Thus
             P(F>Nd/48) <= exp(-N/5000).                (3)

In particular both (2) and (3) hold with a uniform exponentially small exceptional probability for all allowed L, including L=floor(log2 N). This step deliberately uses the sum overflow rather than maximum group load; no all-groups relative approximation is being asserted where w is constant.

## 5. Every selected subset simultaneously: weighted path average

On the event I>=Nd/3 and F<=Nd/48, let S be **any** selected actual sample label subset of size less than c0 Q, with c0=1/(96*33). Mark its dirty groups exactly as in section 3. There are at most d|S| of them independently of any occupancy counts. The total sample label incidence of all dirty groups satisfies

       sum_dirty W_G <= B d|S| + F
             < (33w)d c0 Q + Nd/48
             = Nd/96 + Nd/48 = Nd/32.

We used w>=1 to get B<=33w. The total eligible label incidence in clean groups is therefore greater than Nd/3-Nd/32, which exceeds Nd/4. This is a deterministic estimate uniform over every possible S after the two sample statistics have been bounded.

Run the equal-parity marked-path partition from section 3. Every marked path query avoids S. Every clean group's two equal-parity blockers are covered by the path partition, and each contributes its actual sample label count. Counts at different layers of one query are disjoint. Summing gives more than Nd/4 hits across the Q/2 queries, so one avoiding query has more than Nd/(2Q) actual sample hits. Therefore on this same sample event

       tau_(k_L)(P_N) >= c0 Q,
       k_L=ceil(N(L-1)/(2*2^L)),                         (4)

at every allowed L. All hypotheses involve actual physical sample labels and queries, not expected ranges. No independence involving a selected S (which can depend on the entire sample) is used.

## 6. All prefixes and all thresholds, including the critical plateau

For every fixed N the failure probability for any L=2,...,floor(log2 N) is bounded by this number of levels times exp(-N/18)+exp(-N/5000), by (2),(3) and d>=1. The resulting bound is summable over N. Thus the first Borel–Cantelli lemma implies that on almost every single infinite iid sequence, **all sufficiently large prefixes** simultaneously satisfy (4) at all their allowed scales. Coupling of prefixes does not affect this conclusion; no independence between different N or different scales is needed.

Let Lmax=floor(log2 N), Qmax=2^Lmax. At the final scale N/2<Qmax<=N and the threshold k_(Lmax)=ceil(N(Lmax-1)/(2Qmax)) is between (Lmax-1)/2 and Lmax, up to rounding. Hence (4) gives Omega(N) even at a threshold of order ln N. For every k<=k_(Lmax) the same lower persists by monotonicity, verifying the full-selection order at all small thresholds (in particular k=Theta(ln N) at the proved constant and, by the intermediate argument below, every constant multiple of ln N).

For k>k_2=ceil(N/8), R=N/k<8 and one selected point suffices as a lower of the desired order. At any other k above k_(Lmax), choose the largest L<Lmax with k<=k_L. These k_L are nonincreasing (their raw consecutive ratio is (d+1)/(2d)<=1) and k_L<=2k_(L+1). Thus k>k_(L+1), implying k_L<2k. From N d/(2Q)<=k_L it follows that Q>=N d/(4k), and (4) gives
          tau_k >= (c0/4)(N/k) d .
Since R<=4Q/d and d=L-1>=1, log2 R<=d+3, which makes d an absolute-constant lower multiple of 1+ln R. Combining all regimes proves the entire minimum profile in theorem 2. Actual slabs and actual shells have the same traces on the full support at each scale, so the conclusion holds for both families on precisely the same sample prefixes. The standard fixed-VC upper on finite stocks and the trivial upper N match it.

The rational query parameters for the finite prefix witnesses at all scales have O(log N) bits, taking one common R0=4096*8^Lmax as in section 2. For this finite set of scales the uniform shell radial margin on support is Omega(8^-Lmax)=N^-O(1). Although the iid data points themselves need not be rational, every such finite prefix can also be replaced by a distinct rational stock with O(log N) coordinate bits preserving all its classified slab and shell signs: round to a sufficiently fine dyadic positional grid of spacing N^-C relative to the margins, give each point a distinct subgrid offset within its small rounding cell (at most N labels per cell, using a further factor polynomial in N), and preserve distances by the reverse triangle inequality and bounded plane normals. This optional rounding makes a different physical stock but preserves its exact finite range incidences. Thus the iid theorem also gives existence at every sufficiently large exact N of the sharp all-threshold shell/slab lower with logarithmic bits, not only the deterministic polynomial-window construction of packet249. The probabilistic result itself concerns the unrounded, fixed-law sample.

## 7. Scope and relation to original geometry
The signed annular band uses exact first-difference sum, not a halfspace threshold on the sign of a product. Its multi-incidence and overflow structures permit a fixed distribution to maintain a full critical logarithmic penalty with no sparse low-overlap bank. The sample law is a simple explicit Cantor product on one analytic surface, unlike constructions that vary the point stock separately for each threshold. The result is intentionally contrasted with, not transferred to, free ordinary-ball C1/C2. A single ordinary ball does not in general implement a shell or a slab; removing the second boundary allows the wrong first-difference scales and invalidates the path avoidance guarantee. An ordinary-ball positive result would need new genuine physical geometry.

The exact finite control in this packet exercises weighted group counts, clipped overflow and its one-point-change Lipschitz bound, dirty-group charging against arbitrary selected subsets, and exact physical query blocker/trace counts for nonuniform sampled prefixes (not solely the full product of packet249). It also computes exact binomial overflow expectations in representative finite sizes. These finite checks support the algebraic structure; the uniform probability estimates and all-prefix almost-sure limit are proved analytically above, not inferred from random experimental success.
