# Sharp interval-sum ratios in partially ranked positive gap cones

This is an exact order-cone extremal theorem, useful for original C4 eight-site contrast lower certificates. It does **not** by itself assert a new global metric-contrast value.

## The order-ideal ratio theorem

Let a finite poset P constrain positive real gap magnitudes g_i>0 by g_i≥g_j whenever i≼j (earlier means no smaller). Let nonnegative weights a_i,b_i be fixed with a not identically zero. For an order ideal H, write A(H)=Σ_{i∈H}a_i, B(H)=Σ_{i∈H}b_i. Then
  sup_(positive g respecting P) (Σ b_i g_i)/(Σ a_i g_i)
   = max_(nonempty order ideals H with A(H)>0) B(H)/A(H),
unless an ideal has A(H)=0<B(H), in which case the supremum is +infinity. Empty or zero/zero ideals impose no restriction. The finite formula is sharp, not a heuristic.

For every t>0 the upper level set H_t={i:g_i≥t} is an order ideal. Layer-cake gives Σ a_i g_i=∫ A(H_t)dt and likewise for B. If no zero-denominator positive-numerator ideal exists, the pointwise comparison B(H_t)≤M A(H_t) yields the stated upper bound M. Conversely for any ideal H, the strictly positive two-level gap vector g=1 on H and epsilon on its complement respects the partial order. As epsilon->0 its ratio tends to B(H)/A(H) if the latter is finite, or diverges if A(H)=0<B(H). If comparisons are required strict, a strictly ordered infinitesimal perturbation of each level, after choosing any linear extension of the poset, preserves the supremum. No actual metric witness or independently chosen interval magnitude is assumed.

For a total descending gap ranking, the ideals are precisely initial prefixes and the ratio formula is an elementary exact count of rank-prefix occupancy. For a descending ranked prefix p=(p_1,...,p_r) and otherwise unranked gaps, the only allowed threshold ideal types are the known prefixes or the full known prefix with an arbitrary unranked subset. Enumerate those at most r+2^(n-r)-1 nonempty sets. More general posets can use weighted closure/max-flow for a candidate finite bound, since checking B(H)-M A(H)≤0 for every ideal is the maximum-weight ideal problem. The present finite C4 replay uses the direct small enumeration.

## Sharp geometric log-gap inequalities

An actual x/y projection gap between two ordered sites is the sum of positive adjacent coordinate gaps over its contiguous index interval. Take a,b to be the two interval indicator vectors. The exact supremum M is a rational count ratio, obtained solely from the actual partial ranking of the adjacent magnitudes. If finite, every such actual geometry obeys
  log gap(B) - log gap(A) <= log M .
Use a certified rational upper of log M by the atanh series (or negative lower of the reciprocal when M<1). No variable-domain bound or bounded aspect ratio is needed. These all-pair rows are stronger than the earlier nested interval bound gap(I)≤(1+|I\J|) gap(J) when J contains the known largest gap of I. That bound remains correct but is only a subset of the order-cone constraints. They are individually sharp within the specified positive adjacent-gap cone; no assertion that all sharp bounds are simultaneously realized by full complete-K8 stocks is made.

The method creates finite branch cover options for any real gap ranking: select one of the remaining indices as the next largest (ties allowed). The resulting child partial rankings cover all parent gap stocks. The theorem gives a sharp family of true log rows in each child, independently of any floating optimizer. In the C4 application x and y can separately be divided by their largest adjacent gap, preserving the orientation signs, actual positive-wall ratios up to common axis scaling, and hence metric contrast. The row theorem itself needs no such normalization.

## Exact controls

The checker uses the three archived strict rational C4 stocks from T2300 plus the new actual class0/order63 rational stock of strict contrast below 67. It tests all seven nonempty prefixes of each true adjacent gap ranking in both axes and every ordered pair of distinct contiguous intervals. There are 42,336 actual prefix/interval comparisons. Every finite exact count bound contains the real ratio; a rational two-level witness for a maximizing ideal is independently checked and the limit ratio is exactly the count bound. Every unbounded case has an explicit ideal with no mass in the denominator interval but positive numerator mass. Total 23,061 finite sharp witness controls and 19,275 unbounded ideal witnesses. This validates the order-cone arithmetic on actual coordinate gaps, not just abstract random ranks.

The standalone checker uses exactly positive rational arithmetic and the finite integer rank/interval enumeration. Run:
    python3 -B check.py stocks.json
The new order-gap ratio mechanism is independent of the earlier log-minor geometric framework and can be used in subsequent exact G36/G37 branch coverage. No such higher global threshold is asserted by this packet.
