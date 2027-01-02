# Shifted-cut pair-palette Hall surplus

This packet strengthens the previously proved one-stock clipped pressure reduction to an eligibility-preserving injection of *all* internal B color buckets after reserving A colors. It does not by itself establish the low-color bound for arbitrary A.

## 1. Setting

Use the same three injective coordinate orders, ordinary roles, critical banks E_r, and vertical Shift(A,B;h) as in the exact clipped-pressure packet. In role 0, all A a-coordinates precede B, all A c-coordinates exceed B, and B d-coordinates occupy one gap of A. This works in the abstract rank model; actual score-plane realization is not necessary.

A compatible opposite pair g=(C,D)∈E_1, h'=(E,A')∈E_2 with D<=E is called a color bucket. Its ordinary0-chain eligibility rectangle is {a>=A', c<=C}. We count distinct arc pairs even if their two eligibility thresholds coincide. Define the local A and B palettes from their own genuine banks, and the global palette from the true full joined banks. All A-input role1 arcs and A-output role2 arcs in the global bank agree literally with the local A banks. Indeed filtering at a threshold c in A or a in A excludes B, so every relevant cumulative rank and mixed difference is unchanged. Thus all A-A color buckets are genuinely present and have unchanged eligibility on A; they also contain all B roots in their rectangles.

Let S be any nonempty set of local B color buckets. Its Hall region U is the union over (a_s,c_s) of their two eligibility thresholds of the principal sets
  {(a',c'): a'<=a_s, c'>=c_s}.
A global bucket in U has an eligibility rectangle containing that of at least one selected B bucket. We prove that the global number of compatible pairs in U exceeds the local B number in U by at least Q(A,h), the gap-interface pressure defined previously. This is stronger than separate bounds on individual principal rectangles: we control the whole union.

## 2. Clip decomposition and exact loss bound inside B

Put p=H_1(A_low) and q=H_2(A_high). For a G arc with input C in B and output D in the B d-range, the true combined rank restricted to B input thresholds and B d cutoffs is max(p,H_1^B(C,D)). The contribution of the fixed A-input bank in this range is exactly p. Hence the subbank of **B-input and B-d-output** arcs has cumulative rank (H_1^B−p)_+. Similarly the subbank of **B-output and B-d-input** H arcs is the positive mixed-difference bank of (H_2^B−q)_+. No B-input G arc can have d output below the B range: the cumulative rank there depends only on A roots and does not change with a B input threshold. No B-output H arc can have d input above the B range, by the dual argument. This also follows from the exact rank formulas of the previous packet.

Write alpha=min_s c_s and beta=max_s a_s. Let u=H_1^B(alpha,+infinity), v=H_2^B(−infinity,beta). These are the numbers of local supply arcs in the two projections of U, both positive. After clipping, the corresponding sizes are u'=(u−p)_+, v'=(v−q)_+.

Let N be the local B compatible-pair count in U; let N' use both clipped B internal banks instead. First keep the local G bank and clip H at q. Fix an allowed G arc g=(C,D). The property (A',C)∈U is either empty or simply A'<=beta_g, where beta_g=max{a_s:c_s<=C}. Compatibility additionally asks E>=D. Thus its eligible H set is a single actual cumulative rectangle in the H bank. Clipping reduces its count by min(q,H_2^B(D,beta_g)), which is at most min(q,v). Summing over the u relevant G arcs, the loss is at most u min(q,v).

Now keep the clipped H bank, and clip G at p. For a fixed clipped H arc h'=(E,A'), membership (A',C)∈U is either empty or C>=alpha_h with alpha_h=min{c_s:A'<=a_s}, and compatibility is D<=E. This again is one principal cumulative rectangle, now in G. Clipping loses at most min(p,u) arcs per H. There are v' relevant clipped H arcs. Therefore
  N−N' <= u min(q,v) + v' min(p,u) = uv−u'v'.
This is valid even when clipping re-pairs surviving endpoints; no assumption of a set-theoretic subset of the old arc pairs is made. It is precisely the principal-rectangle identity after fixing the other arc and works for an arbitrary union U.

## 3. All other pair contributions depend only on u,v

Every compatible global color not of the internal B-B kind counted by N' belongs to one of the following disjoint classes.

1. Both G input and H output in A. This is the entire genuine local A palette, always in U by extreme a/c separation.
2. G input in A, H output in B. Membership in U is exactly A'<=beta, because G input C exceeds every local B sink threshold. If the H d input is within B, it is compatible with precisely the p A-G arcs with d output below B. Their number is p v'. (A-G arcs with output above the gap cannot be compatible with a B d input.) If the H d input is below B, its compatibility with the fixed A-G bank is determined solely by its d input. At any cut t below B, the count of B-output H arcs selected by A'<=beta and E>=t is
   max(H_A(t),v+H_L(t))−H_A(t).
   Hence the distribution of these low inputs, after subtracting the v' B-range arcs, depends only on v and A. Its weighted compatibility count with A-G arcs is independent of the staircase.
3. G input in B, H output in A. Completely dually U is C>=alpha, each B-range G arc is compatible with q fixed A-H arcs above the gap, giving q u', and the number/distribution of above-gap G outputs is determined for high t by
   max(G_A(t),u+G_R(t))−G_A(t),
   after subtracting the u' B-range arcs. It depends only on u and A.
4. Both G input and H output in B but at least one of their d endpoints outside B's range. The only possible outside endpoints are high for G and low for H. Such a pair is never compatible; its D>E, since the other endpoint can only be in B or on the opposite outside side.

Let R_{u,v}(A,h) denote the sum of the counts of classes 1–3. It is independent of the internal form of B, beyond the two relevant supply heights. The global count in U is thus exactly R_{u,v}+N'.

By the explicit full u×v tile B_0 construction in the preceding clipped-pressure packet, when U selects the whole tile and all local B pairs are compatible, both clipped internal banks retain only d endpoint values from the original respective endpoint sets. To justify this endpoint claim, each clipped cumulative rank is obtained by applying t→(t−p)_+ or t→(t−q)_+ to a monotone rank table. Any constant row/column of the old rank table remains constant; a non-endpoint cannot become a new endpoint. All surviving original d-output values of G are <= every surviving original d-input value of H, since full original tile compatibility held. Hence N=uv, N'=u'v', and
   R_{u,v}+u'v'−uv = Q_{u,v}(A,h)
by the exact outside-tile formula in that packet. The same cross contributions R_{u,v} apply to our arbitrary Hall region by the preceding enumeration. Thus
  #global compatible color buckets in U − #local B compatible buckets in U
    = R_{u,v}+N'−N
    >= R_{u,v}+u'v'−uv
    = Q_{u,v}(A,h) >= Q(A,h).

This proves the desired Hall surplus for every nonempty S, with exact thresholds and all gap boundary equalities included. The proof uses only rank orders, not absence of a coherent rainbow.

## 4. Eligibility-preserving global injection and coloring consequence

Reserve any collection of at most Q(A,h) distinct local A color buckets (their associated global A-A buckets are the same). For every nonempty S of B color buckets, the surviving eligible global neighbors are all global colors in U(S) minus the reserved colors. By §3, their count is at least the number of local B colors in U(S), which is at least |S| because every selected bucket lies in its own region. Hall's marriage theorem gives an injection from **all** local B color buckets into remaining global color buckets, each mapped bucket containing its original B eligibility rectangle. Empty S is trivial. The injection preserves the eligibility of every B root assigned to any color.

Consequently if A admits an ordinary0-chain integral cover using b<=Q(A,h) of its actual color buckets and B admits an ordinary0-chain integral cover (using any number of its own actual buckets), then their shifted join admits a genuine integral cover: keep A chains in the reserved A-A colors, map B colors by this injection, and put the old B ordinary chains in the mapped rectangles. All assigned chains are valid in the full stock and each resulting color is distinct across A and B. Number of used colors is at most b+b_B (in fact exactly that if all old used labels are occupied). This gives the stronger combinatorial glue promised by the previous count inequality, not merely a bound on the total K. In the actual no-coherent class the compatible K rectangles also coincide with the corresponding J-support interpretation only at the count level previously proved; we use the K rectangles here, not a blanket claim that every K-eligible root is J-eligible.

The sufficient hypothesis b<=Q(A,h) for all A,gaps is still not proved.

## 5. Fractional composition with exactly the same usage budget

A fractional chain cover assigns in each actual color bucket a subprobability distribution on nonempty eligible ordinary0 chains. Its bucket occupancy t_b is the total mass (<=1), and each root's sum of masses over chains containing it is >=1. The total expected used buckets is the sum of the occupancies. Suppose A has such a cover with total occupancy <=Q(A,h), and B has any fractional chain cover in its own palette. Keep the A distributions in their unchanged A-A global buckets. Give each remaining global bucket capacity 1−t_b (set t_b=0 outside A-A colors). In the bipartite graph above, require one unit from every local B color and these real capacities at global colors. For any nonempty B subset S, total capacity of its global neighbors is their cardinality minus the occupancies in that neighborhood, at least their cardinality minus Q(A,h), hence >=|S| by §3. By the capacitated real max-flow/min-cut Hall theorem, a nonnegative transportation plan λ_{b,c} exists, with row sums 1 for local B colors and column sums <=1−t_c globally. Each positive entry uses an eligibility containment edge.

Transport the entire local B chain distribution of bucket b to each global bucket c scaled by λ_{b,c}. Each individual chain remains eligible at c. The total additional occupancy at c is <= sum_b λ_{b,c} <=1−t_c; all B root covering masses are exactly preserved because each transportation row sums to 1. A coverage stays unchanged. The total expected used buckets is exactly the sum of the original A and B expected used buckets. This establishes a valid fractional integral-or-fractional composition theorem without any rounding claim. Establishing that all A have a fractional cover of expected usage <=Q(A,h) would close the shifted recursive route; it is open.
