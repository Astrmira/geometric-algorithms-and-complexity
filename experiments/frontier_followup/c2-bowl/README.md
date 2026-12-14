# C2: a power-curvature obstruction beyond planar fibres

Take the full product table of depth m with q=2^20 as in [the rotating proof](../c2-rotating/README.md). Leaf cells (s,t) are balls; every horizontal tree node I of height v and vertical prefix J of length v has a data point hit exactly at I × J. For fixed t put
```
 F_s(x)=|x−c_{s,t}|²−R_{s,t}².
```
Write x_K for the point of horizontal block K paired with the matching vertical prefix of t. A singleton x_{ {s} } is the anchor of s.

**Theorem.** Suppose for a fixed positive fraction of t one can order the horizontal labels by arbitrary distinct real numbers a_s, and find μ_t>0, such that for each x_K and all ordered triples a_i<a_j<a_k,
```
 μ_t ≤ ((F_k−F_j)/(a_k−a_j) − (F_j−F_i)/(a_j−a_i))/(a_k−a_i) ≤ B μ_t,
```
where all values are taken at x_K and B=m^C for some fixed C≥0. Then joint rational bit cost b of data coordinates, centres and squared radii is Ω_C(m²/log m). No a_s or μ_t bits are charged. Only rows with a hit in the current fibre are tested. There is no common order, common curvature, regular parameter mesh, planarity, or restriction on the functional degree of the centres. This is not an obstruction to arbitrary sign realizations: curvature is quantitative information, not automatic from interval hit sets.

For example, sampling **any** C² centre curve c(a) with squared radii w(a) suffices if
```
 |c'|² + (c−x_K)·c'' − w''/2 ∈ [μ_t,B μ_t]
```
on its parameter interval for all the indicated rows, by the divided-difference mean value theorem. In unit-speed parameter with constant within-fibre radius, it suffices that arc length is at most the radius and radius times maximum curvature is ≤1/4 (including nonplanar arcs). Indeed |c−x_K|≤2 radii for a row with a hit, so the displayed quantity lies between 1/2 and 3/2.

## Elementary estimates

Suppress t. Write L(I)=max_I a−min_I a and U(I)=μ L(I)². Each K is consecutive since its F is strictly convex in the discrete order and the hit condition is F<0. Thus the sum of U over children is at most the parent's U.

When K has both neighbours outside K inside I (one on either side), the values of F_s(x_K), s∈I, have absolute value ≤2B U(I). Indeed the two boundary secant slopes have opposite weak signs, hence every consecutive slope inside I has magnitude ≤2B μ L(I) by telescoping the triple upper bound. There is a sign crossing in I. This also applies to a singleton K. On any match, at an interior label p of K the lower bound gives
```
 −F_p(x_K) ≥ μ(a_p−min_K a)(max_K a−a_p)
```
by interpolation. Likewise for an anchor x_p and labels p<j<k in the parameter order,
```
 F_k(x_p) ≥ μ(a_k−a_j)(a_k−a_p),
```
since F_j≥0 and F_p<0. Reflection gives the analogous bound.

All U on nonleaf blocks lie in exp(±O(b)). For a lower bound use the strictly negative value at an interior anchor and the first estimate. For the upper bound, one of the two closed half-intervals of the block has at least two labels. Apply the anchor estimate with p,j in that half ordered toward its opposite endpoint k, giving F_k(x_p)≥U/4. The actual nonzero powers have log range O(b), and b=Ω(m) by the number of distinct anchors.

## Selecting scales without knowing a chart

Assume b=o(m²/log m). Put h=⌈A log m⌉ for a sufficiently large fixed A depending on C. In [m/2,9m/10] take disjoint windows of length 10h. Choose a uniform horizontal path I_v and independently a uniform t among the eligible fibres. In each window starting at a, select f,j,l in bands of h consecutive positions starting at a+2h,a+4h,a+6h. Each selected v must have I_v and I_{v−1} with at least four siblings on either side in their respective parents. For a band beginning at a' put u=a'−h+1. Require
```
 D_v=log(U(I_v)/U(I_u))≥h/2,     M_v=log(U(I_v)/min_{K child of I_v} U(K))≤D_v/2.
```
These sites exist in every band with probability 1−o(1). Here are details. The child-sum inequality gives expected U(I_u)/U(I_{a'})≤q^(1−h). For M, scan decreasing heights for each of the O(1+b) possible integer guesses z for floor(log U(I_u)). Try a position if log U(I_v)−z≥h/2 and M_v>(log U(I_v)−z−1)/2. On this predictable trial the minimum child is chosen with probability at least 1/q. For the right guess each success reduces remaining D by at least a fifth of itself when m is large, so at most O(log m) successes occur. The probability of ≥⌊h/10⌋ trials with so few successes for any guess is at most
```
 O(1+b) exp(O(log m)) (1−(1−1/e)/q)^⌊h/10⌋
```
by the conditional negative-exponential moment, padding by successes if trials run out. Every failure of the M criterion under D≥h/2 triggers a trial for the right guess. Likewise the conditional probability that a child lacks the specified siblings is ≤8/q; a positive exponential moment shows that fewer than h/4 such steps fail per band including its two adjacent positions, except with exponentially small probability in h. Take A large and union over bands. Finally keep windows with total log U change o(m) across the entire window, losing o(m/h) windows by telescoping with slowly vanishing tolerance.

Fix a path good for a positive fraction of all t. Record retained windows and chosen positions, and at each chosen v the child order of I_v and dyadic bins of U(I_v), U(I_{v+1}), and min_child U(K). The number of records is at most exp(O((m/h)log m)); A can be large enough to keep a single T of density ≥exp(−0.01m) among all vertical leaves. No bounded-dimensional order description is needed. At v use g_v the lower dyadic endpoint of the child minimum and W_v=16B times the lower endpoint of the U(I_{v+1}) bin. Then
```
 W_v/g_v ≤ exp(o(m)),      g_j/W_f, g_l/W_j ≥ exp(h/4)/(32B) → ∞,
```
since min_child U(K)≥U(I_u) exp(h/4) and the previous site's parent has height ≤u. All estimates hold throughout T.

## Two columns replace an exact low-rank chart

In each retained window choose anchors P,Q from alternating interior children of I_f, at distance ≤diam(anchors in I_f)/4 by subdividing their bounding cube into 8³ boxes. Use one label from every other child before choosing the pair, so an entire child intervenes in every t. Write p,q' for their labels. For each t, the two powers F_p,F_{q'} order P and Q oppositely. Choose their unique convex combination F_mix equal at P and Q, with that common value C_t. Define
```
 N_t(x)=C_t−F_mix(x).
```
The combination may change with t. The elementary bound gives |C_t|≤W_f/8. For every anchor x in I_f, |N_t(x)|≤W_f/4, using the two exterior siblings in I_{f+1} to enclose each singleton. For v=j,l the row x of I_v and an occupied prefix J has
```
 g_v/2 ≤ N_t(x) ≤ W_v      if t∈J,
 N_t(x) ≤ W_f/8            otherwise.
```
Indeed p and q' are in I_{v−1} with entire siblings on both sides inside I_v, so both matched powers are ≤−g_v, and their magnitudes are ≤W_v/8. Crucially **on a miss both powers are nonnegative**, without requiring curvature there.

There is a simultaneous horizontal certificate. The affine H_t=F_p−F_{q'} has
```
 |H_t(P)−H_t(Q)| ≥ 2g_f,
```
by the intervening child and the reflected anchor estimates. At P,Q and all rows from strictly earlier windows on this vertical path, |H_t|≤W_f/4: earlier horizontal blocks lie inside I_f, with exterior neighbours in I_{f+1}, and t must match their vertical prefixes. There is no assumption on the same H_t at later rows.

## A single frozen affine projection

Write O=(P+Q)/2, e the unit chord direction, ℓ=|P−Q|/2, R=max |x−O| on I_f anchors, so ℓ≤R/4. Put r=|x−O| and Z the projection of x−O onto e⊥. Since N_t is a ball power with quadratic coefficient −1 and vanishes at both endpoints,
```
 N_t(x)=2P_t·Z−r²+ℓ²,           P_t∈e⊥.
```
All coefficients and constant-size algebraic expressions have O(b) log range when nonzero: mixing uses one ratio of differences of powers. Use the [rotating proof's typical magnitude count](../c2-rotating/README.md) with κ=.01, W=W_v, g=g_v/2. Its only inputs are the common anchor bound at radius R, the match, miss and chord bounds just established. Thus except for exp(2κm+o(m)) prefixes per tested site,
```
 r > exp(κm) max(R,√W_v).
```
These exceptions have negligible total mass in T since v≥m/2.

Visit retained windows in increasing height. For each vertical path process the j,l rows x as **unscaled** (1,x) vectors in dimension four. Flag a vector outside exp(κm/5) times the absolute convex hull of all previous vectors. At most four flags increase rank; at fixed rank each other flag increases maximum basis volume by a factor ≥exp(κm/5)/4 by basis replacement. Volumes have O(b) log range by rational minors. Thus only O(1+b/m)=o(m/h) windows are flagged per path. At a nonflagged window both vectors belong to exp(2κm/5) times the absolute convex hull of strictly earlier windows, by substituting j if used at l.

Freeze t* deterministically in T per occupied prefix of length j−h. Then t* matches all earlier-window rows of this path; hence the bound on H_{t*} transports to j,l with loss exp(2κm/5). Writing u for its linear part, at both rows
```
 |u·(x−O)|/|u·e| ≤ O(exp(2κm/5) W_f/g_f) |P−Q| = o(r).
```
Project onto u⊥ along e; its restriction D:e⊥→u⊥ is invertible. It follows |DZ|=(1+o(1))r. This D is fixed by the freezing prefix, independent of which later paths pass the volume and radius tests.

## Final comparison

In that prefix write Y=DZ, V_t=D^(−T)P_t. At j,l the row separates its prefix strictly in the V plane, by the N inequalities. On passing paths the support in direction Y/|Y| is comparable to r²/|Y|, hence r. The [normal-arc marks](../c2-rotating/README.md) discard O(1+b) j-prefixes per frozen prefix, so j,l supports are comparable on every remaining passing path: all maximizing points belong to the j-prefix and that contiguous exposed chain crosses no mark. To recall the count, mark endpoints of unions of arcs V_t·n≥λ/2 over |V_t|≥λ for dyadic λ in the required support range. Each constituent arc has length at least 2π/3 so there are O(1) marks per scale. A larger support in [λ,2λ) and a smaller one below λ/2 cannot share a mark-free interval. A mark touches at most two distinct separated prefix chains. If there are ≤2 occupied j-prefixes discard both; otherwise strict separations force a two-dimensional hull.

For each j-prefix discard also the l-prefixes of the two V extremes perpendicular to Y_j (if Y_j=0 the path cannot pass). The V spread along Y_j/|Y_j| inside this j-prefix is ≤W_j/|Y_j|. Comparing an l match against the perpendicular extreme favouring its direction gives
```
 |Y_l|/|Y_j| ≥ g_l/(8W_j) → ∞.
```
This contradicts comparable radii.

For completeness the local exclusions cannot cover all paths. Under the unconditioned uniform vertical law, any prescribed j or l exclusion has conditional probability ≤poly(m) q^(−h) given the prefix h steps earlier; at l the j-prefix is then fixed. All these length-h reveal intervals are disjoint. There are ≥m/(40h) retained windows eventually. Losing at least half to such exclusions costs at most exp(O(m/h))(poly(m) q^(−h))^(m/(80h)), negligible against exp(−0.01m). Consequently some leaf in T retains a window after all three kinds of exclusions, proving the theorem.

This proof uses no numerical search. In particular the opening curvature condition is on actual powers in a scalar ordering, not on a postulated low-rank fit. Near a singular focal point, or on very irregularly weighted queries, its ratio may diverge and unrestricted C2 remains open.
