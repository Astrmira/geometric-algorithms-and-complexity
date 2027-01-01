# High-cost gaps with forced zero-cost separators on actual no-4-cap stocks

We retain the weighted path-dual notation. Assume actual planar GP and no 4-cap, all considered high-cost points have arbitrary costs t_p≥5, and specified separator endpoints are not charged within a local score. This obtains a new local path bound and a consequent mixed-cost branch. It does not solve the general low/high mixture. Input Baek as in es-no4cap-high-cost-weighted.

## 1. Exact forced two-endpoint gap bound

Fix original endpoints h<j with only high points in their strict interval. Define d to be the maximum, over increasing sequences starting h, ending j, with any subset of interior points listed, of
    sum over consecutive listed pairs (H−1) − sum of listed interior costs.
Endpoints themselves cost zero in this local definition; no endpoint u,v bonuses. Then
    d ≥ 1 + sum of weights 2^{−t_p} of ALL interior points.

If no interior point, d=1 directly. Otherwise H_hj≥3 (a triple), so d≥2. For each interior p denote a_p=U_hp≥1, b_p=U_pj≥1. These pairs are distinct, via the following actual no4cap inequality. For p<q choose a maximal cup from h to p and one from q to j, with last and first edges respectively r→p and q→s (r may equal h, s may equal j). If r→p has smaller slope than p→q, the first cup extends, giving a_q≥a_p+1. Otherwise r→p has strictly larger slope by GP. The first edge q→s must then have slope greater than p→q, since the opposite would form the forbidden three-edge cap r,p,q,s. Thus p→q prepends to the second cup and b_p≥b_q+1. In all cases either a_q>a_p or b_p>b_q, proving the injection in positive integer pairs.

Listing just p between h,j gives d≥H_hp+H_pj−2−t_p≥a_p+b_p−t_p. With t_p≥5 and distinct pairs, the total interior weight W is bounded by
    sum_{a,b≥1} 2^{−max(5,a+b−d)}
      = [ (d+4)(d+5)/2 + d+6 ]/32
      = (d²+11d+32)/64.
Indeed for s=a+b≤d+5 there are s−1 pairs and cost floor5; the tail for s≥d+6 has total (d+6)/32. This is ≤d−1 precisely when d²−53d+96≤0, which holds for every integer 2≤d≤51 (check endpoints; convex quadratic). Thus W≤d−1 in that range.

For d≥52 use high-only greedy blocks of weight threshold 9/2 and polygon size 2r+6 from es-directional-short-cost-clones Section 5. For each complete block some r≥5 contains at least binom(2r+5,2)+2 points of cost≤r, forcing a convex (2r+6)-gon. Including both extrema yields net H−1 minus costs ≥5. Concatenate q completed blocks with connectors from h, through the blocks, to j: q+1 connectors, each H−1≥1. Hence d≥6q+1 (for q=0 use direct). Total W< (145/32)q+9/2. For q≥4 this is ≤6q≤d−1 (since (47/32)q≥9/2). For q≤3 it is <18.1<d−1. This proves the full forced-endpoint high gap lemma. Neither endpoint is required to be t0 for the local geometric inequality, although applications below charge it appropriately elsewhere.

## 2. Exact left-tail bound with one forced right endpoint

Fix j, with only high points strictly left of j. Let d_L be the maximum score of a sequence ending j in this prefix stock, with initial incoming cup rank included, all listed high costs subtracted, no charge on j and no final cap bonus. Then d_L≥W_left.

If nonempty, d_L≥u_j≥1 by choosing j alone. For each high p use a_p=u_p≥0 (computed in this prefix stock) and b_p=U_pj≥1. The same pair inequality holds: if a_p=0, the edge p→q gives a_q≥1; else use a maximal incoming cup to p and argue exactly as Section 1. Hence distinct pairs in a≥0,b≥1. Listing p,j gives d_L≥a_p+b_p−t_p. The same count, now multiplicity s for total s≥1, yields
    W_left≤sum_{a≥0,b≥1}2^{−max(5,a+b−d_L)}
          =(d_L²+13d_L+44)/64≤d_L for integers 1≤d_L≤50.
The final inequality is d_L²−51d_L+44≤0 on that interval. Empty tail has W=0≤d_L.

For d_L≥51 again split by 9/2; if there is a full block, list only the first block polygon's right endpoint (incoming cup≥2r+4, endpoint cost≤r, net≥9), then both extremes per subsequent block (net six including connector), and finally j (connector≥1, no cost). Thus d_L≥6q+4 for q≥1, exceeding W_left<(145/32)q+9/2. If q=0, W_left<9/2<d_L. This proves the exact left-tail lemma.

## 3. Mixed-cost weighted consequence with zero-cost separators

Suppose all costs belong to {0}∪[5,∞), and there is at least one zero-cost vertex, with the last such vertex equal to the actual rightmost point of the stock. (If there is no zero, the high-only theorem already handles the entire table.) List all k zero-cost vertices in x order, and insert chosen high paths into each strict gap by Section 1. Before the first zero use the left-tail path by Section 2. Each local pair score corresponds to the same original geometry or a restriction (which can only decrease ranks), connector costs are paid exactly once, and all separator costs are zero. Final v is nonnegative. The original path-dual score is at least
    W_left + sum_{k−1 gaps}(1+W_gap) = (k−1)+W_high.
Thus D+1≥k+W_high = total weight. This is an unconditional mixed-cost subclass, arbitrary D, using actual no4cap geometry.

The right tail after the last zero is not handled by these lemmas; outgoing cap rank in the final path-dual term is not outgoing cup and cannot simply be interchanged. No all-{0,high} statement without the endpoint condition is asserted here.
