# 249. One logarithmic-bit 3D saddle stock gives full logarithmic strong-net hardness simultaneously throughout every polynomial threshold window, for slabs and spherical shells

## Theorem and scope
For each N>=2 there is one finite stock of N distinct rational physical points in R³, with each coordinate using O(log(2N)) bits, such that ordinary Euclidean slabs, and also genuine spherical shells between two concentric ordinary spheres, have

  tau_k >= c (N/k) (1+min{ln k, ln(N/k)})                 (1)

for all integer 1<=k<=N, with an absolute c>0. The same stock works for all k and for both range families. More strongly, the shell witnesses may have one common middle radius across the entire multi-scale finite family, and common inner/outer radii within each scale. All classified shell signs have radial margins N^(-O(1)); the slab inequalities are strict. In particular, on **any fixed polynomial window** N^alpha<=k<=N^beta with 0<alpha<=beta<1, this single stock gives Omega_(alpha,beta)((N/k) ln(N/k)) throughout the window. The free bounded-VC upper matches the order in that window.

This is the simultaneous-threshold analogue of the ordinary-ball C1 problem for a different actual physical range family, and gives a logarithmic-bit version for shells. A spherical shell is the difference of concentric balls; neither boundary can simply be dropped. The proof does **not** claim the same theorem for single ordinary 3D balls. Unlike the one-scale rectangle data stock in packet248, the present underlying stock is an entire finite Cartesian Cantor product lifted onto a saddle. Its labels participate in many scales; no splitting into disjoint hard banks per threshold is used.

## 1. Exact annular product bands and virtual rectangle blockers

First take N=4^n, n>=2. Let D=2^n and P=8^n. For a binary n-digit integer s, set A_s=[s]_8, its binary digits read in base 8. The physical stock is

   p_(s,t)=(A_s/P, A_t/P, (A_s/P)(A_t/P)),
       0<=s,t<D.

It has N distinct points, all lying on the same saddle z=XY and with norm less than one. All coordinates are rational powers-of-two denominators using O(n) bits.

A query cell (x,y), 0<=x,y<D, and an integer scale L, 2<=L<=2n, define
     T=8^(2n-L), u=T/P²=8^(-L), Q=2^L.
Use the positive product band on actual coordinates

       (u/2) < (X-A_x/P)(Y-A_y/P) < 2u.                 (2)

This is exactly an actual slab on the saddle because the product equals
 (-A_y/P,-A_x/P,1) dot p + A_x A_y/P².

For distinct digit addresses s and x, let i in 1,...,n denote the position from the left of their first different bit. Their base-eight difference has sign s-x and magnitude strictly between (6/7)8^(n-i) and (8/7)8^(n-i): the highest changed digit dominates all smaller positions. The corresponding fact holds for t,y with first difference position j. If either address is equal, the product is zero. Otherwise (2) is **equivalent to both differences having the same sign and i+j=L**. Indeed at that exponent the normalized positive product lies strictly between (36/49)u and (64/49)u, between the chosen boundaries, while smaller exponents have magnitude less than (8/49)u and larger positive ones greater than (288/49)u. Opposite-sign products are nonpositive.

For this scale build a conceptual binary grid of depth L (query indices of length L in each coordinate). If L<=n, a virtual query becomes a physical query by appending n-L zeros on both axes. If L>n, it becomes a physical query by keeping only the first n bits on both axes. Different virtual cells can map to the same physical query in general. However two different marked paths constructed below cannot map to the same physical query: at any valid layer (there is at least one), their block prefixes would then coincide, contradicting path disjointness. The averaging argument also does not require this stronger observation.

At layer i the virtual grid is partitioned into Q aligned blocks with x-prefix length i and y-prefix length L-i, equivalently labeled by prefix integers a in [0,2^i) and b in [0,2^(L-i)). A layer is valid for physical incidence precisely when 1<=i<=n and 1<=L-i<=n. The number of valid layers is

           d_L=min{L-1,2n-L+1}.                         (3)

All valid block prefixes lie within the actual query's n bits. Relative to a physical data point, a query matches at the split i,L-i exactly when its prefixes before the last bit in each block agree, and its two last bits are each opposite to the corresponding point bits. The two mismatches have the same sign precisely when those two query last bits are equal, i.e. the two block indices are both even (00 parity) or both odd (11 parity). Therefore:

* The eligible blocks at every valid layer are exactly its Q/2 equal-parity blocks.
* Each eligible block corresponds to exactly w=N/Q physical data labels: fix the indicated prefixes of the data point but reverse their last bits. All other n-bit digits are arbitrary. Every physical query belonging to that block hits these w data labels at exactly this split.
* Each physical data point generates at most one such equal-parity virtual blocker per valid layer, hence at most d_L blockers in total.
* For any physical query the matching data sets for different valid layers are disjoint, since the first different bit on each axis determines the split uniquely.

This is **not** the ordinary single-scale PT stock of one label per rectangle. Here a point participates in up to d_L virtual rectangle blockers, and each blocker represents w actual labels. The equal-sign condition in (2) is what puts the blockers in the two equal-parity positions of each group, allowing a simultaneous geometric hitting lower.

## 2. Equal-parity switching after selecting arbitrary physical labels

Let S be any selected subset of actual data labels of size less than Q/8. At each valid layer group four adjacent prefix blocks by replacing both final prefix bits by zero (a,b in a 2-by-2 group). Mark a group dirty when either of its two equal-parity blocks is a blocker of at least one selected physical point. Each selected point contributes to at most d_L dirty groups, hence the total number of dirty groups over the valid layers is at most d_L |S|.

Choose the following marked blocks for a path partition:
* At a valid clean group mark its two equal-parity blocks, 00 and 11.
* At a valid dirty group mark its two opposite-parity blocks, 01 and 10.
* At any interior invalid group choose either parity convention arbitrarily (there are no physical blockers there).
* At layer 0 there is just one x-prefix (empty); mark exactly one block in each adjacent pair of y-prefixes. At layer L there is just one y-prefix; mark exactly one in each adjacent pair of x-prefixes.

Every interior group now contains one marked block in each adjacent x-prefix pair when y-prefix is fixed, and one in each adjacent y-prefix pair when x-prefix is fixed. Layers 0 and L have Q/2 marked blocks, as do the interior layers.

For clarity, the path partition follows directly from the prefix switch. At transition i to i+1, fix the current x-prefix a of length i and the new y-prefix b' of length L-i-1. There are two possible input blocks (a,2b') and (a,2b'+1); exactly one marked. There are two possible output blocks (2a,b') and (2a+1,b'); exactly one marked. Connect that marked input to that marked output. These disjoint switches give one successor to every marked block outside the last layer and one predecessor to each outside the first. Thus all marked blocks are partitioned into precisely Q/2 paths. The full y-prefix at a path's start and full x-prefix at its end form an actual virtual query cell belonging to every block along the path; this follows since x-prefixes grow one bit at a time and y-prefixes shrink one bit at a time. This is the two-equal-parity variant of the binary path partition in main note45 section 2, with its marked-node properties verified here for the extra 11 blocks.

Every resulting physical query avoids S. If it hit a selected point, that hit would have a unique valid split and its virtual block would be one of the selected point's equal-parity blockers. Its group is dirty, but the marked path only uses an opposite-parity block of that group, contradiction. This remains true after virtual suffixes are truncated or appended because first-difference positions of a matching pair are <=n and their sum is L.

The total number of marked eligible blocks on the Q/2 paths is at least

        d_L Q/2 - 2 d_L |S| > d_L Q/4.

Every such block contributes w=N/Q true physical hits to its path query, disjoint from hits at other valid splits of the same query. Summing over the Q/2 paths gives some avoiding query with **strictly more than**

                      d_L N/(2Q)                         (4)

actual included labels. The averaging argument counts each path separately, with its exact true hit count from valid blocks; it does not require distinct physical queries. In fact distinct marked paths have distinct physical images because equality would identify their blocks at any valid layer, contradicting disjointness, as noted above.

In particular, for the integer threshold
             k_L=ceil(d_L N/(2Q))
one has the rigorous single-stock lower

                         tau_(k_L) >= Q/8.                (5)

Choosing S of size strictly less than Q/8 and then the switch partition is allowed in a lower-bound proof; the physical stock and all actual slab queries were fixed before S was chosen. The selected set only decides which existing query disproves it.

## 3. Interpolation: no gaps throughout the polynomial window (indeed (1))

The scale thresholds in (5) are nonincreasing with L from 2 to 2n. The raw value a_L=d_L 2^(2n-L-1) either stays the same at the first transition or decreases: the ratio of consecutive d_L is between 1/2 and 2 over the valid interval before the final endpoint. In particular for 2<=L<2n one has a_L<=4 a_(L+1), and therefore k_L<=4 k_(L+1) by taking ceilings. At L=2n we have d_L=1, a_L=1/2, k_L=1.

For 1<=k<=k_2, take the largest L with k<=k_L. If L<2n, then k>k_(L+1) and k_L<4k. If L=2n, k=1 and k_L=1. In both cases (5) gives the explicit estimate
       tau_k >= Q/8 >= d_L N/(64k).                     (6)
Here monotonicity of tau_k in its threshold is used only to pass from k_L to k. The second inequality follows from d_L N/(2Q)<=k_L<=4k.

To see the profile (1), write R=N/k. If L<=n+1 then d_L=L-1 and R<=8Q/d_L by the same inequality, hence log2 R<=d_L+4. Thus d_L>=c0(1+log2 R) for an absolute c0>0. If L>n+1 then d_L=2n-L+1 and k<=k_L=ceil(d_L 2^(d_L-2)), so log2 k<=2d_L+1. Again d_L>=c0(1+log2 k) with a suitable absolute c0. In either case d_L>=c0(1+min{log2 k,log2 R}). For k>k_2, R<8 and the trivial lower one point gives (1) after reducing its absolute constant. This proves (1) for every k on the same N=4^n stock, not merely a subsequence of dyadic thresholds.

A slightly more explicit polynomial-window statement follows immediately: for 0<alpha<=beta<1 and N^alpha<=k<=N^beta, one has both ln k>=alpha ln N and ln R>=(1-beta)ln N. Therefore (1) yields the full R ln R order (with constants depending only on alpha,beta), in particular throughout N^(1/3)<=k<=N^(2/3). Near the extreme threshold k on the order of ln N, (1) may only yield a loglog N factor; no claim of full logarithmic hardness at that extreme is made.

## 4. The actual congruent-shape shell realization at every scale

The exact same physical saddle stock can be used for spherical shells, with no precision blowup. At a query let x'=A_x/P, y'=A_y/P, n'=(-y',-x',1), nu=n'/||n'|| and define

     a=(x'y' - (5/4)u)/||n'||,
     d=nu dot p+a.

This is signed perpendicular distance to the middle plane of the slab (2). We have 0<=x',y'<1/7 so 1<=||n'||<21/20. From the stricter digit-factor estimates in section 1, a matching label has |d|< (5/4-36/49)u < (3/5)u. A nonmatching label with positive product below the band has product less than (8/49)u, hence |d|>((5/4-8/49)/(21/20))u>u. A positive product above the band gives even larger distance; a nonpositive product gives at least (5/4)/(21/20)u>u. Thus the uniform distance thresholds |d|<3u/5 inside and |d|>u outside have strict separation, independent of the query normal.

Use the **same** fixed middle radius R0=4096 P² for every scale and query. The exact center c=(R0-a)nu gives the physical identity

     |p-c|²=(R0-d)² + |p_perp|².

All stocks have norm less than one, |d|<2 and R0-d>0. Consequently
     0<= |p-c|-(R0-d) <=1/(R0-2) < u/100
for every scale L<=2n (u>=1/P²). Choose each center on a common fine dyadic rational grid so its Euclidean displacement from c is <1/(100P²)<=u/100. Such a grid needs O(n) bits: all center magnitudes are O(P²), the grid spacing is Theta(P^(-2)), and dimension is fixed. The total distance error is then <u/50 by reverse triangle inequality.

Take the exact shell with this rational center and inner/outer radii
                  R0 - 3u/4, R0 + 3u/4.               (7)
Both radii are rational with O(n) bits. Their values depend only on scale L, not on the query cell; their common middle radius R0 is unchanged across all scales. The true shell distances satisfy
 matching:   ||p-c_hat|-R0| < (3/5+1/50)u < 3u/4,
 nonmatching:||p-c_hat|-R0| > (1-1/50)u > 3u/4.
All actual radial signs have margins greater than u/10. Since u>=P^-2 and R0=Theta(P²), their relative margins are at least a fixed constant times P^-4=N^-6. This proves that all lower bounds above hold on **one and the same ordinary 3D stock for true spherical shells**, even with short-bit rational centers and radii and controlled clearance. The construction is not a numerical approximation of a single-ball range: the exact distances to both actual concentric sphere boundaries are used. A direct slab realization already follows from the signed product identity.

## 5. Arbitrary N and distinct rational labels

For an arbitrary N choose n with N0=4^n<=N<4N0; handle bounded small N by a fixed constant adjustment. Build the stock of size N0, and replace each original point by either floor(N/N0) or ceil(N/N0) distinct nearby rational points so the total is exactly N. At any scale each original classified sign is strict with a physical margin bounded below by an inverse power of N0, both for the finite slabs and the finite shells simultaneously. Original point separation is also bounded below by an inverse power: the first two coordinates are distinct rational grid pairs of spacing at least 1/P. A new common finer rational grid with spacing N^-C, for sufficiently large fixed C, gives disjoint tiny neighborhoods, up to four distinct perturbations per original, preserving every classified sign with at least half its previous margin. Coordinate bits remain O(log(2N)).

For k<=N0 use an avoiding base witness at threshold k for the projection of any selected physical labels onto their base label indices; a base hit is now at least one actual hit. Thus the new minimum at threshold k is at least the base minimum (independent of uneven copy counts). If k>N0/8, then N/k<32, and the trivial one-point bound suffices for (1) after a constant adjustment. Otherwise k<=N0 and R0'=N0/k>= (N/k)/4. The factor 1+min{ln k,ln R0'} is comparable up to an absolute constant to 1+min{ln k,ln(N/k)} (their differences in logs are at most ln4 and both have the added one). This proves (1) at arbitrary exact finite N.

## 6. Context and significance
Packet248 identified two short-bit single-scale PT constructions for slabs and shells; the present range family uses an **annular positive product band** and a full address product, with a single common stock simultaneously spanning many thresholds. The equal-parity switching proof exploits a multi-incidence dictionary rather than one physical point per dyadic rectangle. Although each selected point may carry d_L blocker labels, the actual heavy threshold also scales with d_L, so this reuse improves the stock-wide scale profile instead of losing the logarithmic factor. This is a constructive high-overlap result with fixed dimension and a polynomial coordinate scale.

A genuinely new single-ball mechanism would have to preserve enough of these positive signed annular bands (or an equivalent high-overlap incidence) under a common physical stock embedding. A slab/shell cannot be replaced by one of its two defining halfspaces/balls: ignoring either boundary introduces the wrong first-difference scales and destroys the avoidance argument. C1/C2 for free ordinary 3D balls therefore remain open. The argument is separate from the low-overlap line incidence obstruction and the fixed analytic map obstruction in earlier packets.

Exact replay checks actual product-band/slab signs and rational congruent shell squared-distance signs, the equal-parity virtual blockers and marked-path partition/averages for arbitrary sampled/deleted selected label sets, including the L>n suffix truncation case, as well as all scale threshold inequalities. No numerical inference is used in the mathematical lower.
