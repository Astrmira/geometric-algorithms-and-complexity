# Weighted high-cost path bound from a cost-dependent actual cap profile

Let P be any actual planar GP stock, any legal D,E,F,t table, all costs t_i≥T≥1. For every integer r≥T, let B(r) be an upper bound on the maximal actual cap-edge length in the threshold subset {points of cost≤r}; these bounds may grow with r, and empty subsets cause no difficulty. Use the ordinary Erdős–Szekeres cup-cap theorem (edges form: no cup of 2r+1 edges and no cap of B(r)+1 edges gives at most binom(2r+B(r),B(r)) points). No full ES or ETV conjecture is assumed.

## Criterion

Assume
    sum_{r≥T} binom(2r+B(r),B(r)) 2^{-r-1} < 1.
Then the entire heterogeneous table satisfies the weighted bound sum_i 2^{-t_i}≤D+1.

Proof: Greedily partition by true x order, closing a full block when its weight first reaches one. Every complete block has weight at least one and strictly less than 1+2^{-T}<2; remainder has weight<1. For any complete block and threshold r, its local cap rank among cost≤r points is ≤B(r) by restriction. If every threshold subset had size ≤binom(2r+B(r),B(r)), summation by parts would bound that block's weight by the displayed sum <1, contradiction. Thus some threshold subset has more points and by ordinary cup-cap contains a cup of at least 2r+1 edges.

If q≥1 complete blocks, for the first one choose only the right endpoint of its cup as first listed vertex in path_dual. Its incoming cup bonus ≥2r+1 minus its own cost≤r yields ≥r+1≥T+1. In each later full block list both endpoints of its selected cup. Their H−1 is at least its actual cup edge length≥2r+1 (cap rank at least one); subtracting both endpoint costs≤2r leaves ≥1. The pair connecting consecutive blocks adds H−1≥1 and no extra cost. Final cap bonus nonnegative. Hence D+1≥T+1+2(q−1)+1=2q+T≥2q+1. The total weight is <2q+1 from q full blocks and remainder, proving the claim. If no full block, weight<1≤D+1 immediately. The geometric paths are assembled on truly disjoint consecutive x intervals, not on interleaved threshold classes.

## Explicit global and point-dependent profiles

If actual global cap-edge rank≤B for integer B≥1, it suffices that T≥16B. Indeed for r≥16B,
    binom(2r+B,B)≤(e(2r+B)/B)^B≤(3er/B)^B≤2^{r/2}.
For x=r/B≥16 the last inequality is log₂(3ex)≤x/2: true at 16 because 48e<256 and maintained since derivative 1/(x ln 2)<1/2. Therefore the criterion sum is ≤2^{-T/2}/(2(1−2^{-1/2}))<1. B=0 means at most one original point, trivial. This gives a genuine high-cost theorem for arbitrary bounded actual caps and heterogeneous costs, every D. For B=2 the much sharper t≥5 result in es-no4cap-high-cost-weighted uses Baek and stays stronger.

More generally the same estimate holds whenever B(r)≤r/16 for r≥T and T≥2 (indeed the geometric tail bound at T=2 is 1/[4(1−2^{-1/2})]<1; when B(r)=0 the binomial is one directly). A sufficient per-point condition is actual outgoing cap rank v_i≤t_i/16 for every point, since any cap of a restricted threshold starts at some point in it and is no longer than that point's original v_i. This does not require one constant global cap bound. Reflection interchanges initial cup and final cap, giving the related result with incoming cup profile. It does not imply a bound on arbitrary t/geometry where such profile condition fails.
