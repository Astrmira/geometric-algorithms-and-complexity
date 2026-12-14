# C1: all off-table balls on the full tangent-line label sample

Let P be **the data sites** of [note 49 §§2–4](../../../notes/49_congruent_balls_tangent_to_a_line.md), all even/even eligible blocks, all Q=2^d columns, d≥2, K≥1 arbitrary. It has N=(d+3)Q/4 labels. Query by **every** bounded open Euclidean ball in three dimensions, not only by the prescribed Q² unit balls or by balls tangent to the line. Then there are absolute constants C,c such that

    τ_k(P) ≤ C N/k       for all k ≥ c(d+1).

We also give a direct Ω(N/k) bound throughout the requested polynomial band. In particular this sample is not a witness for the common-sample full logarithm at any polynomially large k. This upper bound is for the complete, equally weighted sites, not arbitrary deletions, mixtures or free C1. It differs from the [digit-cylinder result](../../../notes/120_all_balls_on_digit_samples.md) and from restrictions on the **query centers**: note 49's data occupy many different transverse radii.

## 1. Coordinates and simple costs

Undo the common similarity by which note 49 makes the query balls unit. Put

    h_i=1/(K8^i), Λ=1/h_d, b=4096Λ², R=Λ b^d, θ_i=b^i/16.
    A_u=Σ_{j=0}^{d−1} u_j b^j,   where u_j are bits from the least significant end.
    m_i=1−h_i²/4.

At an interior level 1≤i≤d−1 the sites are a full Cartesian product:

    (x, θ_i² v_w/(2R)),   x=A_u+θ_i m_i,
    u multiple of 2^(i+1),   w multiple of 2^(d−i+1),   0≤u,w<Q.

Here v_w=(cos ψ_w,sin ψ_w), where ψ_w sums 2 arctan h_j for each one bit at position j counted from the most significant end starting at one. Thus the angular set Y_i consists of all words of length i−1 padded by zeros. There are 2^(d−i−1) columns and 2^(i−1) angles. Each level has Q/4 labels. The two endpoint levels and the first and last 100 angular ranks on every interior level have O(Q) labels altogether (sum 200·2^(d−i−1)). Call them special. By the ordinary VC net bound for balls all traces with ≥k/4 special hits can be pierced at cost O((Q/k)log(2N))=O(N/k). The special labels remain available for use in all other nets.

We use two product observations.

* On a full product of two ordered sets, any contiguous rank rectangle containing ≥s entries can be hit at cost O(product size/s). Pad to powers of two on both axes. Any rank rectangle contains an aligned dyadic subrectangle of at least 1/16 its size, by taking dyadic subintervals. On the padded 2^a by 2^b array, choose the 2^t cells obtained by taking a t-bit word padded by zeros for the first coordinate and its t-bit reversal padded by zeros for the second, using only the first a,b bits respectively (truncate if necessary). This hits every dyadic prefix box whose two prefix lengths sum to ≤t. Choose t=ceil(log₂(16·2^(a+b)/s)), using the entire array if t≥a+b. Discard padded cells.
* In a binary digit set with complete prefixes and first-difference distances between c₀ρ_j and C₀ρ_j at bit j, where ρ_j shrink by factors ≥8, any interval of length Ar has count at most O_A(1) times the count within distance r of **any** one sample point, for A fixed. Indeed all words in the first interval agree on every initial bit with c₀ρ_j>Ar, while the second set contains all strings agreeing on the initial bits with C₀ρ_j>r. Their prefix lengths differ by O_A(1) after clipping to the available bits. This applies to columns (ordered by high bit first, with separation between 0.99 b^j and 1.01 b^j at differing place j) and to angles (between h_j and 3h_j at first differing bit j by the geometric tail). It also applies to circular intervals on the short angular arc, by splitting around the cut.

**Single-layer nets.** On one interior layer a ball has a test of the form F(x)+G(ψ)<T, subtracting the individual minima so that both functions are nonnegative on the product. Here F is squared distance from a fixed horizontal coordinate minus its minimum; G is a nonnegative multiple of cos D−cos distance on the angular circle, D the minimum circular distance to a fixed direction. In each coordinate the set at threshold T>0 has at most a constant multiple of the count at T/2.

For F let D be the nearest distance and Δ the increment solving 2DΔ+Δ²=T. The outer set lies in at most two intervals of length Δ; the inner one contains all points within Δ/4 of one nearest point. For G ignore a constant multiplier and the trivial constant case. Let Δ≤π−D be the corresponding maximum distance increment (cap at π−D if the threshold is larger). For 0≤v≤π−D,

    cos D−cos(D+v)=2 sin(D+v/2) sin(v/2) ≍ v (min(D,π−D)+v).

Indeed sin z is comparable to min(z,π−z) on [0,π], and v≤π−D. Hence at a sufficiently small fixed fraction of Δ the increase is strictly less than half threshold. The same two-interval argument applies. The product at half thresholds lies inside the query and carries a constant fraction of its layer hits. Each factor splits into O(1) intervals. By the first observation, **all** balls with ≥s hits on some one layer can be hit at cost O(N/s), by taking such nets on every layer. Write M for the maximum number of hits of the ball under consideration on a single interior level.

## 2. Horizontal decomposition

Take any ball with center (c,z), z a transverse two-vector, and arbitrary radius. For any real anchor a, the power test for inclusion is exactly

    C + 2E(x−a) − (x−a)² + θ_i² λ·v_w − θ_i⁴/(4R²) > 0,             (1)
    E=c−a,   C=radius²−||z||²−E²,   λ=z/R,    L=||λ||.

Throughout, θ_i²/(4R²)≤h_d²/1024. Use the following fixed number of groups, independent of how many digits there are.

If c is in the horizontal leaf span [A_0,A_{Q−1}], choose consecutive leaves enclosing it, including equality, and let J be the highest place of their differing bits. Their shared prefix above J defines two complete child subtrees; their adjacent endpoints are a_L,a_R. For i<J and u inside one of the two children, use its endpoint as anchor. For i<J and u outside the shared prefix use a_L; then the highest differing bit j from its anchor is >J. For i>J use a_L for every u. Charge all of level i=J to M (endpoint levels already set aside). In these last two uses |E|≤2b^J. If c is outside the entire leaf span use the closest endpoint as sole anchor on every level, with no J exception.

Within each group distinguish two situations, comparing u to its anchor word.

* **Near:** agreement above bit i. There is at most one eligible column, since bits 0,…,i of u are zero. Write x−a=θ_i f_i. With q=1 or −15 according to whether the anchor bit i is zero or one we have |f_i−q|≤h_i² (the low tail costs at most 16/(b−1)). We may split by q.
* **Far:** the highest differing bit j satisfies j≥i+1. Its eligible range is either i+1,…,J−1 in a child, max(i+1,J+1),…,d−1 for the exterior/coarse group, or i+1,…,d−1 in the outside-span case. The number of columns of a given such j is 2^(j−i−1). Put W_j=b^(2j)+|E|b^j. Then

       W_j/2 ≤ (x−a)²−2E(x−a)+θ_i⁴/(4R²) ≤ 4W_j.                 (2)

  Indeed |x−a| lies between 0.99 b^j and 1.01 b^j. In the anchored child or outside-span case it points away from c relative to a. In the exterior/coarse group |E|≤2b^(j−1). These imply (2) directly. There is also a cheap **inner prefix**: take every eligible column agreeing with the anchor at and above j. This gives 2^(j−i−1) columns whether or not they are in the same group. For them |x−a|≤2b^(j−1), and the expression in (2) is at most 10 W_j/b. This inner prefix can use the entire sample, not only the part being charged.

## 3. Near columns cost O(M+d)

Divide (1) by θ_i². The two terms C/θ_i² and 2E f_i/θ_i have magnitudes with ratio within fixed factors of |C/E|/θ_i when both nonzero. Hence there are O(1) levels with magnitudes within a factor four of each other. Ignore zero terms in these comparisons. Charge such levels to O(M). Do likewise when either nonzero magnitude is between (1+L)h_d² and 1000(1+L). Each magnitude passes through this range on only O(1) levels by the radix b=4096/h_d² and 1/2≤|f_i|≤16.

On remaining levels where either magnitude is large, the larger dominates all other terms, so the entire angular column is in or out. Whole included columns sum to at most 2M by geometric growth. With both terms small, membership is given by the fixed angular test λ·v_w>q² up to error at most 40(1+L)h_i². If L<1/4 no hits are possible here, since i≥1, |f_i|≥1−h_i² and the first two terms are tiny. Otherwise after dividing by L, an ambiguity band of cosine width O(h_i²) consists of O(1) angular intervals of length O(h_i) even at cosine extrema, so contains O(1) positions by digit separation. Thus the level count differs by O(1) from the fixed interval count on Y_i (or a fixed union of two intervals). For a fixed interval I, every later Y_l has at least 2^(l−i)(|Y_i∩I|−2) points in I by complete descendants, losing at most the two endpoint prefixes. Sum backward from the last occupied comparison level to obtain O(M+d). The same argument works for a fixed union of two intervals. Missing columns can just be omitted in this summation.

## 4. Far columns: only one plateau requires a shared net

Put Z_i=C/θ_i². When L>0 there are O(1) levels with

    L h_d/100 ≤ |Z_i| ≤ 2L,

by the radix, costing O(M). If L=0 and C=0, (2) gives no hits.

**Constant-dominant case |Z_i|>2L.** Only C>0 can contribute. All hit shells satisfy W_j≤3C. Let j₀ be the largest allowed shell with W_j≤3C, if any. In each of the fixed groups the upper bound for j is fixed; the lower bound is max(i+1, a fixed lower limit). Consequently j₀ is fixed on the interval of levels where it exists, also imposing Z_i>2L. The total number of far hits on each such level is at most twice the size of the inner prefix at j₀ times |Y_i|, by geometric summation of shell sizes. By (1) and (2)'s inner-prefix estimate that entire product lies strictly in the query, because 10 W_{j₀}/b<C/2. Thus over this interval of levels there is an included rectangle on a global product: one coordinate is level i, the other the position among Q/4 sites of its level in horizontal-column order (angle as tie-break). The same high prefix at and above j₀ gives the same rank interval at every such level, since each horizontal prefix has all its continuations and angular multiplicities compensate. The rectangle carries at least half the hits being charged, even if its sites came from other groups. All such portions with ≥s hits are therefore pierced by O(N/s) labels using §1.

**Angular-dominant case |Z_i|<L h_d/100.** Necessarily L>0. Write g(ψ)=λ·v(ψ)/L and A=max g on the full continuous angular span [0,ψ_max] of the d-bit words. On any level with a nonspecial far hit, that hit has g>−h_d/100. If A≥1/2 then g≥A/3 on the whole span by length ≤2/7. If A<1/2, the same length bound and the hit ensure |g|≤4/5 throughout and |g'|≥1/2. The function is monotone and the hit is at least 100 angular spacings from each end, each spacing ≥h_i. Hence A≥40 h_i and that hit has positive g unless it is within the tiny band −h_d/100<g≤0. A band of that width admits at most one angle. In particular, with n_i the count on Y_i where g>0, there are at most n_i+1 potentially hitting angles. There are at least c₁(n_i+1) angles with g≥A/3 for some absolute c₁>0: the positive region has length ≤2A, while a length A/3 from the maximizing end has g≥A/3. The nearest Y_i point to that end is within 3h_i (omitted digit tail), so use the centered digit count from §1 at radius A/6. Also n_i≥ 99 by monotonicity and the nonspecial hit.

For these active levels take j_i the largest allowed shell with W_j≤4θ_i² L A. Every nonspecial hit lies in such a shell by (2). The associated inner prefix and all g≥A/3 angles are in the query by (1), since 40/b+ h_d/(100A)<1/3. Thus both the upper bound for nonspecial hits and a lower bound up to constants for actual total layer hits are given by

    2^(j_i−i−1) n_i.

If j_i equals the fixed upper shell index on many levels, this expression can be constant over those levels, since the column count decreases. These saturated levels must be treated separately, as below.

For nonsaturated active levels i<l, j_l≥j_i+(l−i). Indeed W_{j+1}≤b²W_j while θ_{i+1}²=b²θ_i². The lower shell limit increases by at most one per level; clipping the candidate to the common upper shell limit would force saturation at l. Hence 2^(j_i−i−1) is nondecreasing there. The fixed positive-angle count n_i increases at least geometrically up to constants by the complete-prefix estimate of §3, since n_i≥99 at the levels being summed. Summing backward from the last nonsaturated active level gives O(M).

For saturated active levels let i₀ and i₁ be their first and last, and j_* the saturation index. Every intermediate level still has that shell allowed and W_{j_*}≤4θ_i²LA. All its inner-prefix columns and angles with g≥A/3 lie inside the ball, whether or not classified active. At i₀ these angles include at least a constant fraction of n_{i₀}, and at least four positions by the endpoint check below. Choose a contiguous run, discard its final angle to guard its descendant tail, and choose an aligned dyadic subrun of comparable size. Its common angular prefix, of length at most i₀−1, works on every later level: all descendants precede the discarded next angle. The fixed horizontal prefix at and above j_* works on all these levels too. For l≥i₀ we have n_l≤2^(l−i₀)(n_{i₀}+4), by at most two boundary prefixes of each angular interval. Thus the product of the two prefixes and the level interval [i₀,i₁] lies in the ball and has at least a constant fraction of the total nonspecial hits being charged on the saturated levels.

Here is the promised endpoint check. In the monotone case with a nonspecial hit the 100 positions toward the maximizing end include points differing at bit i₀−7 or earlier (a prefix of length i₀−7 has just 64 continuations in Y_{i₀}). Consequently A≥h_{i₀−7}/2−h_d/100. The four points nearest the maximizing endpoint are within 3h_{i₀−2} of that endpoint, so all are within A/3. If A≥1/2 the entire angular list qualifies and a nonspecial hit requires more than 200 positions. This establishes the claimed uniform subrun size. All of these counts use the complete product, including special sites as possible selected labels.

## 5. Shared prefix boxes and conclusion

Use the level coordinate and the two binary words indexing an eligible column and angle. Their lengths at level i are d−i−1 and i−1 respectively. All boxes consisting of a contiguous level interval and two prescribed initial words fitting at **every** level in that interval admit nets O(N/s) at size s. In fact, with l=ceil(log₂(d−1)), pad the list of levels to 2^l and assign l-bit addresses. Every such interval contains an aligned dyadic subinterval of at least a quarter its length. A resulting box prescribing a,b₁,b₂ bits has size

    N' 2^(−a−b₁−b₂),    N'=2^l Q/4 = O(N).

For t=ceil(log₂(4N'/s))≥0 take all 2^t binary polynomials of degree <t (the singleton zero polynomial at t=0). Read three words: coefficients at zero, coefficients in reverse order padded to degree t−1 **before** reversing, and coefficients of the polynomial expanded at one, each extended by zeros. Use the first word to choose a level and truncate the others to its two required lengths. Ignore padded levels. Every prescription with sum of lengths ≤t occurs: the kernel of the three prefix maps consists of polynomials divisible by X^a(X+1)^b₂ of degree <t−b₁. Its dimension t−a−b₁−b₂ gives surjectivity over the binary field. Thus the projected sample hits every requested subbox (if s>N' nothing is needed). The rank rectangles of §4's constant-dominant case are already covered by the simpler two-axis observation.

Combining the fixed number of groups, nonspecial hits are bounded by O(d+M) plus a constant times the maximum size of an included shared box of either type. For k≥c(d+1) with sufficiently large absolute c, a k-heavy ball therefore has at least k/4 special hits, or Ω(k) hits in one layer, or an included box of size Ω(k). The three stated nets have total cost O(N/k). A closed ball can be slightly enlarged on the finite data. This proves the upper bound without a finite query roster, a bound on the query radii or a dependence on K.

**Tightness on the requested band.** For N^(1/3)≤k≤N^(2/3), retain for this lower-bound argument only levels 1≤i≤floor(d/4). They contain Ω(N) labels as d grows. Transverse norms are <1/1000 and each column has ≤2^(d/4)≤k labels. Distinct column abscissas across these levels differ by more than one: their radix coefficients are zero or one except at a column's own place i, where the digit m_i/16 lies in [3/64,1/16]. At the highest differing place the gap is ≥3/64 and the lower-digit tail costs at most 1/(b−1), with place index ≥1. In horizontal order group whole columns greedily into packets of k to <2k labels, discarding the last undersized remainder. A ball centered on the horizontal axis at the packet's midspan with radius half its span plus 1/4 contains the packet. These balls are mutually disjoint by the gaps, so even using all labels to hit them requires Ω(N/k) points. Thus throughout that band the full chart has exactly linear order.

The common-sample restriction is essential. Note 49 can obtain full-log hardness at a chosen large threshold by replicating each label near its site. Here only its actual unreplicated full digit sample is asserted to have the linear upper bound.
