# Cup-splice path theorem: actual no4cap, every cost ≥3, all D (heterogeneous weighted)

This is a new strengthened high-cost weighted slice on actual no4cap, not the unrestricted ES conjecture or a general coefficient theorem. The primary proof uses only ordinary Erdős–Szekeres cup-cap and a finite exact integer arithmetic table plus the elementary known D=0,1 cases. It improves the earlier all-cost≥5 result and its directional-clone consequences. We also include an entirely arithmetic-free block argument for all costs≥4 using Baek (as an independent route).

## 1. Actual no4cap splice

Let C_1,…,C_q be cups of positive edge lengths m_i with disjoint increasing x intervals, each vertex of C_i having cost≤r_i. Write α_i for the last edge slope of C_i, β_{i+1} for the first edge slope of C_{i+1}, σ_i for the edge from the last point R_i of C_i to the first L_{i+1} of C_{i+1}. Because P has no 4-cap, α_i>σ_i>β_{i+1} is impossible: the last two points of C_i and first two points of C_{i+1} would form that cap. GP excludes equality at shared endpoints. Thus the concatenated chain of all cup vertices plus connectors has at most one slope descent at each connector, located at R_i or L_{i+1}, never both.

Form listed path J from all descent vertices and the very last R_q. Between successive listed vertices the concatenated chain has increasing slopes and is a true cup, so H−1 is at least its edge count; the initial incoming cup u covers the prefix before the first listed vertex. The final outgoing cap rank v is nonnegative, and is at least one if any actual stock vertex comes later than R_q. There are sum_i m_i +q−1 total chain edges. The only listed costs are R_q and at most one of {R_i,L_{i+1}} at each connector, hence
    total cost ≤ r_q + sum_{i<q} max(r_i,r_{i+1}).
This proves
    D(t)+1 ≥ sum_i m_i +q − r_q −sum_{i<q} max(r_i,r_{i+1}) + v_{R_q}.
If all r_i=r and m_i≥r+g_i−1, with g_i≥1, this implies
    D(t)+1 ≥ sum_i g_i + v_{R_q}.
In particular one unit of extra gain is available by leaving any later point unused.

## 2. Exact threshold count with optimized same-r blocks

Let K=D+1 for the original legal table, so D≥D(t). For integer threshold r≥3, restrict to S_r points of cost≤r, whose cardinality is N_r. Let
    m(r,g)=binom(r+g,2)+1,
    M_r(K)=min over positive g_1+…+g_q=K of sum_i m(r,g_i).
The ordinary cup-cap theorem for actual no4cap forces a cup of at least r+g−1 edges in any m(r,g) points (otherwise max cup≤r+g−2, max cap≤2, giving binom(r+g,2) as largest size).

If N_r≥M_r(K)+1, take the first M_r(K) threshold points and partition in x order into consecutive blocks of the optimizing sizes, leaving one later threshold vertex unused. In each block select the promised cup, all t≤r. The resulting splice has final outgoing cap rank≥1, so D(t)+1≥K+1, impossible. Thus exactly N_r≤M_r(K).

For min t≥3, finite summation by parts gives total weight
    W=sum_{r≥3} N_r 2^{−r−1}
       ≤ sum_{r≥3} M_r(K)2^{−r−1}.
We bound this last series by K as follows.

For K≥50 choose all g≤r by taking ceil(K/r) blocks, at most one smaller than r. Thus
    M_r(K) ≤ ceil(K/r)m(r,r) ≤ (K/r+1)(2r²−r+1).
Since r≥3, m(r,r)/r=2r−1+1/r≤2r−2/3. The geometric tail from r=3 has mass 1/8, r mean4, r² mean18. Hence sum m(r,r)/r·2^{-r−1}≤11/12, and sum m(r,r)·2^{-r−1}=33/8. Consequently W≤11K/12+33/8≤K for integer K≥50.

For 3≤K≤49, the finite exact dynamic programming certificate computes M_r(K) for r=3,…,63:
    M_r(0)=0,
    M_r(k)=min_{1≤g≤k}(M_r(k−g)+m(r,g)).
For tail r≥64 bound by single block M_r(K)≤binom(r+K,2)+1. This tail has mass2^{-64}, mean r=65, second moment r²=4227, so its numerator under common denominator 2^64 is exactly [4227+(2K−1)·65+K(K−1)]/2+1. The resulting integer upper numerator is ≤K·2^64 for every K=3,…,49, with smallest normalized slack 1/8 at K=3; the complete rows and native recomputation accompany the proof. K=1,2 correspond to D=0,1, known elementarily from ordinary cup-cap transfer (or the main existing small-D coefficient theorem).

Therefore every actual no4cap legal table with all t_i≥3, arbitrarily heterogeneous and all D, satisfies W≤D+1. This leaves mixtures involving any t=0,1,2 beyond earlier separate results. The proof never assumes equal costs.

## 3. Independent analytic min-cost ≥4 route (no finite DP)

For completeness the preceding same-r proof can be complemented by an elementary-in-K greedy approach, using known Baek ETV (no4cap implies a convex k-gon once binom(k−1,2)+2 points) and our established D2 actual no4cap theorem.

Let T=4, allow heterogeneous costs≥T. For a complete block at threshold r≥T having at least binom(2r+c−1,2)+2 points of cost≤r, Baek gives a convex (2r+c)-gon, whose lower cup length is at least 2r+c−2. For such q consecutive blocks, cost bound in Section 1 saves at least r_1+sum min adjacent r≥Tq against 2sum r_i. Thus D+1≥(T+c−1)q (no final bonus needed).

The cumulative mass without any such threshold is bounded by
    L(c)=sum_{r≥4}[binom(2r+c−1,2)+1]2^{−r−1}=(c²+17c+82)/32.
If total W≤4, D≥3 trivial, D≤2 already proved. If 4<W≤16 take K=ceil W (5,…,16), c=K−3. Then L(c)=(K²+11K+40)/32≤K−1<W (quadratic K²−21K+72≤0 throughout), so one threshold cup-block exists and D+1≥T+c−1=K≥W.

For W>16 fix c=3; L=71/16, greedy consecutive blocks at mass 285/64>L, with each completed mass<289/64 because individual weight≤1/16. Remainder <285/64. Each completed block yields a threshold cup as above. Number q≥3, since q≤2 would give W<(2·289+285)/64<16. Then D+1≥6q, while W<(289q+285)/64≤6q exactly for q≥3. This proves the full min-cost≥4 branch without finite DP.

## Native certificate

verify.js recomputes the finite K=3,…,49 dyadic inequalities exactly (denominator 2^64), and independently tests actual cup-splice constructions on integer no4cap stocks up to 131 points: it computes cups by exact integer orientation / DP, forms descent-vertex lists, checks actual rank-based path score and D, and GP. The 47 exact rows exhibit smallest margin 1/8. Replay node verify.js and compare verified.json. No claim is made here about arbitrary small-cost mixtures or unrestricted ES.
