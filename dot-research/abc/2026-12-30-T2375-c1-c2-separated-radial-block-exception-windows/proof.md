# C1/C2: radial block gaps give only constantly many exceptional blocks per ball

This extends the main monograph's lacunary single-label radial theorem (12-radial.tex, Theorem radial) to arbitrary, internally unconstrained radial blocks. It gives an explicit all-scale concentration alternative for genuinely separated radial clusters, including moving direction-window nets and the monograph's expensive-trace setting. Its scale-separation threshold depends on the actual finite ray library, so it is not a bit-free normalization theorem for arbitrary stocks.

## 1. Model

Translate a fixed anchor o to zero. Remove o if stock and select it to hit its queries separately (the cost at any nonvacuous threshold is at most one). Write every other stock point as p_i=r_i d_i with r_i=||p_i||_infty>0 and ||d_i||_infty=1. Then D_i=||d_i||_2² lies in [1,d] in ambient R^d. Partition the radial order into consecutive nonempty blocks, ties staying together. Each block's interior may have arbitrarily many sites, direction differences and radial precision. Only successive block gaps are assumed large:

  min radius of next block / max radius of previous block > B_*.

Let T>2 exceed the sum of absolute coefficients of every representation of a library row d_i in an independent sublist of library rows whose span contains it. Such T exists for the finite direction library. Take B_*> 8(d+1)T. This is the same finite-ray dependence constant as in the original single-lacunary theorem. No restriction on ratios *within* one block is imposed.

For any ball with center c and radius R around this translated origin, put h=2c, C=||c||²-R², H_i=h·d_i. Its actual open membership test is

  H_i > g_i := r_i D_i + C/r_i.

Closed conventions replace > by >=.

## 2. At most d magnitude bands and monotone inter-block envelopes

For fixed h, partition the nonzero |H_i| into magnitude groups greedily: choose the largest remaining magnitude b, group all remaining magnitudes >=b/T, then repeat. Each group lies in a positive interval of ratio at most T, and the group spans are ordered and disjoint. There are at most d groups. Indeed the first direction row chosen in a group cannot lie in the span of the later first chosen rows: otherwise an independent sublist expansion has coefficient absolute sum <T, while every later magnitude is <b/T, contradicting that this row's magnitude is b. Thus all selected representative rows are independent.

If C>=0, g_i is positive and between m_i=max(r_i,C/r_i) and (d+1)m_i. Split radial order at r=sqrt C; m is monotone on each side. Except possibly the one block whose radial interval straddles this turning radius, each block is entirely in one monotone piece. Let its **envelope interval** be [min m, (d+1)max m] over its actual radial extrema (it contains every actual g_i of the block). Across different successive blocks on one monotone side, the envelope intervals are ordered, disjoint, and separated by a multiplicative gap exceeding T because radial ratios exceed B_*.

If C=-Q<0, split into a negative piece r²<=Q/(2d) and a positive piece r²>=2Q. On the former,

  -g_i∈[Q/(2r_i),Q/r_i],

and on the latter

  g_i∈[r_i/2,d r_i].

Their magnitude envelopes likewise separate by factors >T across successive blocks within either piece. The intermediate radius interval has ratio 2 sqrt d <B_*, so at most one block can meet its interior or straddle past it (if two disjoint block envelopes both met that interval their radial gap would be too small). Mark this block exceptional. It may be absent. Boundary equalities can be included in the side pieces with the stated weak bounds.

The important point is that the magnitude envelopes separate **between** blocks regardless of how much g fluctuates or how large the ratio is **within** a block.

## 3. Bounded exceptional blocks and window pieces

On either monotone sign piece, a magnitude-group span of H can intersect the envelope of at most one block, because the span has ratio <=T and neighboring envelopes are separated by a factor >T. Mark all such blocks exceptional. This also marks a block that jumps across an entire span internally without any g_i landing in that group, because its full envelope then intersects the span. Including the turning/intermediate block, there are at most 2d+1 exceptional blocks.

In every remaining block the comparison of H_i to g_i has constant threshold behavior on its whole envelope: there is no nonzero H magnitude inside that envelope span. Consecutive nonexceptional blocks in one monotone piece that lie between the same consecutive magnitude-group spans can be joined into a run, on which comparing H_i to g_i is equivalent to comparing H_i to any fixed signed threshold taken from one of those envelopes. For positive g only positive H can matter; for negative g nonnegative H are automatically accepted and the negative magnitudes are compared in the reverse direction. The same conclusions hold under weak closed inequalities because the retained envelopes are disjoint from all nonzero magnitude spans and never cross zero. Each side has at most d exceptional blocks and at most d cuts where a magnitude span sits between successive blocks, so at most 2d+1 nonexception runs. All together there are at most 4d+2 such runs, and each run is a consecutive block interval tested by one fixed direction halfspace h·d_i>theta (or the appropriate weak test).

Thus the exact actual ball trace is the union of:
- unrestricted hit portions in at most 2d+1 exceptional radial blocks, and
- at most 4d+2 ordered block-interval direction tests, each a true subset of its hit set and never including a point from a discarded exceptional block.

This is an exact decomposition of the nonexception part. It is not an assertion of one point per radial index or of uniform direction conditioning within blocks.

## 4. Linear-loglog easy part in R³ and all-scale alternative

In R³ use six fixed direction charts by the coordinate attaining the infinity norm and its sign, assigning ties by any fixed rule. In each chart a coordinate of d_i is constantly +1 or -1, so a fixed direction halfspace is an ordinary halfplane on the other two direction coordinates. A consecutive radial-block interval restricts to a contiguous index interval in the ordered list of that chart; ties inside blocks do not cause any loss because the interval endpoints are between blocks. Each nonexception run therefore splits into at most six ordered halfplane windows. There are at most 14x6=84 such windows in dimension three.

The main monograph's moving-halfplane-window net theorem gives O((n/k) log log(4n/k)) strong marks for an arbitrary ordered planar list. Apply it on the six chart lists. If a true ball of total trace size >=k has at least alpha k nonexception hits for some fixed 0<alpha<=1, one of its <=84 windows contains at least alpha k/84 hits. A window net at this absolute threshold hits that actual subset of the ball. Total cost is

  O( (N/(alpha k)) log log(4N/(alpha k)) )

with the trivial cap N if the threshold is small. Repeated projected direction coordinates cause no issue (use an arbitrarily small generic perturbation preserving all finite strict halfplane traces, or the list theorem directly; closed halfplane traces on a finite list admit strict representatives). The same weighted result holds for total W, absolute threshold r, by approximating weights with rational multiplicities and applying the ordered-list theorem; repeat labels consecutively and map chosen copies back to their actual site. The quotient W/r, not the multiplicity denominator, governs the bound.

Call these queries easy with respect to the given radial-block partition. On a polynomial window [N^a,N^b] the integrated easy cost from the preceding estimate is O((N/alpha) ln N ln ln(2N/alpha)). If an actual sample hypothetically pays the full logarithm across that window and alpha is a fixed positive constant, then as in the earlier retained-piece argument, after removing all easy traces the remaining family still pays full order at all but o(ln N) of the window's logarithmic weight. Every remaining query must have more than (1-alpha) of its requisite hit mass in its <=7 exceptional radial blocks (in dimension three), so in particular some exceptional block contains Omega(k) hits. This is a concentration alternative, not a solution of those block families.

There is also a direct global upper from any known per-block bound: any heavy query either has >=k/2 hits outside exceptions and is covered by the common window nets, or one of its <=7 exceptional blocks contains >=k/14 hits. Union block-restricted ball nets at this reduced threshold covers the latter. Thus

  tau_k(P) <= O((N/k) log log(4N/k)) + Σ_blocks tau_{ceil(k/14)}(P_block),

ignoring blocks too small for the threshold and including the fixed anchor if needed. This inequality applies to all actual ball queries on the full stock, even if marks within an exceptional block have arbitrary geometry.

For example if every block has subpolynomial size N^{o(1)}, the ordinary pointwise VC net bound on the blocks, and summation on a polynomial window, show their contribution to the normalized integral is o(ln²N) (indeed at high enough polynomial thresholds it vanishes). The easy window term also gives o(ln²N). Thus such a separated radial-block stock cannot pay the full logarithm throughout a polynomial window. Larger blocks with arbitrary geometry remain genuine subproblems.

## 5. Scope and verification

The separation requirement B_*>8(d+1)T uses the actual finite ray library; T can be arbitrarily large for near-dependent rays even if there are few apparent direction categories. Consequently arbitrary precision does not guarantee that there exist conveniently small annular blocks satisfying this gap condition. This theorem is not an unconditional grouping or C2 lower-bound obstruction for free stocks. It describes the exact behavior once such gaps are available and isolates the exceptional whole blocks that can still carry complexity. The companion replay checks actual rational ball powers, arbitrary radial ratios inside blocks, both signs of C with exceptional turning blocks, exact greedy H-groups and the reconstructed run classifications.
