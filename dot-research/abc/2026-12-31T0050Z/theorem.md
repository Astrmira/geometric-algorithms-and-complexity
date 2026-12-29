# C4: quartic complete-trace ratio palette is optimal, even in arbitrarily narrow near-circle ranges

This is a finite-stock geometric sharpness theorem, not a lower bound on point-hitting epsilon-nets or on two-metric covers.

For a finite stock P of n distinct points in the plane, write a co-axial ellipse as
    E(r,h,v,W) = { (x,y): r(x-h)^2+(y-v)^2 < W }, r>0, W>0.
Its shape coefficient is r, and for r≤1 its aspect ratio is g=1/sqrt(r). Its strict trace is E intersect P. A complete ratio palette is a finite set S of shape coefficients such that every trace in the prescribed shape range is realized by some ellipse with coefficient in S. No requirement of common center or radius. Closed traces on a finite stock give the same possibilities by a tiny increase of W. Arbitrarily narrow aspect intervals below are [1,1+w].

**Theorem.** For every n, the worst-case complete-trace palette size is Theta(n^4). The lower bound holds for a stock entirely on the positive rectangular hyperbola xy=1, all traces already realizable with aspect in [1,1+w] for arbitrary w>0, and even if the representing palette itself is permitted unrestricted positive r. If only traces of size at least eta*n must be represented, for any fixed 0<eta<1 the same lower order Omega_eta(n^4) holds. Coordinates need only B=O(log n + log(2+1/w)) bits (choose an appropriate dyadic width). For this physical carrier, the complete trace count is exactly 1+binom(n+1,2)+binom(n+1,4).

## 1. Shape necessity on the hyperbola

Put (x,y)=(x,1/x), x>0. Multiply the expanded ellipse inequality by x^2 to obtain
    Q(x)=r x^4 + C x^3 + E x^2 + D x + 1 < 0,
where C=-2rh, D=-2v, E=r h^2+v^2-W.
Four strictly changing signs across four disjoint positive gaps require one distinct real root in each gap by IVT. Since degree is four, there are no further roots or multiplicities. Their product is exactly 1/r. Conversely, given four positive ordered roots u_1<...<u_4, set r=1/(u_1...u_4) and Q=r product_j(x-u_j). The coefficients determine h=-C/(2r), v=-D/2, W=r h^2+v^2-E. If a negative interval contains a stock point, its physical residual proves W>0. This is an actual ellipse, not merely a lifted sign pattern.

For any two distinct negative blocks, four roots can be placed in the gaps at their ends, including a positive exterior root just below the first point or just above the last for endpoint blocks. For a single nonempty block, choose positive roots l,u enclosing precisely that block, plus negative roots -1,-1/(lu); then r=1 and Q has constant 1. Empty trace is possible at any r. Thus any union of at most two consecutive nonempty blocks is realizable. Conversely Q(0)=1 and positive leading coefficient force at most two positive negative-sign components (multiplicity-two zeros can split a strict trace only at the cost of two further root multiplicities, so total count still at most two). With ordered stock, trace count is 1+binom(n+1,2)+binom(n+1,4).

## 2. Sidon four-sums at polynomial bit complexity

Take n=2m and integer M=8m^4+1. For 1<=j<=m define
    L_j = j + M j^2 + M^2 j^3 + M^3 j^4.
All unordered sums of four distinct labels L_j are distinct: the four base-M digits are sums of powers one through four; each is <M, hence no carry. Newton identities determine the elementary symmetric functions of the four indices, hence their multiset.

Assume 0<w<=1 (larger intervals contain this one). Choose a dyadic replacement w' in (0,w] within a factor 2 of w; below denote it by w. Put
    epsilon = w/(10^6 L_m^2), tau=epsilon/1000,
    X_j = 1+epsilon L_j.
In cluster j place the two stock points with hyperbola abscissae X_j-tau and X_j+tau. The clusters are disjoint and strictly ordered.

For any a<b<c<d choose the trace of negative blocks between the inner gaps of clusters a,b and c,d. That is, include the right member of a through the left member of b and likewise for c,d. All four sign changes lie at distinct internal gaps. The number of points in the trace is exactly k=2[(b-a)+(d-c)]. Every ellipse realizing it must have
   1/r in I_{abcd} = ( product_{j=a,b,c,d}(X_j-tau),
                        product_{j=a,b,c,d}(X_j+tau) ).
The witness with roots X_a,X_b,X_c,X_d lies strictly within the gaps.

These product intervals are pairwise disjoint. Indeed the center product equals
    product X_j = 1+epsilon sum L_j + e, 0<=e<=11 epsilon^2 L_m^2
because all four increments are <=1. Distinct centers differ by at least epsilon-22epsilon^2 L_m^2 > 0.999epsilon. All factors are in (1,2), and the distance of either interval endpoint from its center is at most 4*2^3*tau=32tau. Since 64tau<0.999epsilon, the intervals do not overlap. Therefore one coefficient can represent at most one of these binom(m,4) traces.

All four-root witnesses, including all arbitrary two-block traces (choose midpoints in the appropriate stock gaps and exterior abscissae just beyond stock endpoints), use roots in [1,1+2epsilon L_m]. Their aspect equals sqrt(product roots) <= (1+2epsilon L_m)^2 < 1+w. Single-block witnesses use r=1. Thus literally every possible trace on the stock already appears in the narrow target aspect range, not merely the mandatory subcollection. L_m=O(m^16), so numerators and denominators of all stock x,y values have bit length O(log m+log(2+1/w)), even though the mandatory windows are distinct. Odd n is handled by an extra stock point just to the right of the original n-1 points without changing any mandatory four internal sign gaps.

## 3. Heavy trace lower bound and shallow exact counts

For fixed eta in (0,1) let delta=(1-eta)/20. Choose a in the first delta*m indices, b in [(1/2-2delta)m,(1/2-delta)m], c in [(1/2+delta)m,(1/2+2delta)m], d in the final delta*m. For sufficiently large m all four windows have Omega_delta(m) choices. Omitted total index length is at most 6delta*m+O(1), hence the trace size is greater than eta*n for large m. Its mandatory coefficient window is distinct from all other quadruples. There are Omega_eta(m^4) such heavy trace windows.

For exact even size k=2h, 2<=h<=m-2, the mandatory subcollection has exactly
    (h-1)*binom(m-h,2)
windows. This follows by choosing positive b-a and d-c summing to h (h-1 choices) and distributing the remaining m-h index budget among a>=1,c-b>=1 and the tail m-d>=0. For a general ordered hyperbola stock, the exact number of traces of size k is (n-k+1)+(k-1)*binom(n-k+1,2) by the one-/two-block description. No claim is made here for a matching exact odd-depth lower bound.

## 4. Matching upper bound for arbitrary planar stock

The previously proved exact ratio-chamber lemma (c4-axis-parallel-exact-ratio-chambers-finite-bit-separation-theorem.md) gives the O(n^4) upper bound for arbitrary fixed planar P. The affine lifted vectors are (x,y,1,r x^2+y^2); add the fixed coordinate unit vector to record the required positive last coefficient of the strict separating functional. Four-stock minors are affine functions of r; minors involving the fixed unit vector are constant. On an open ratio chamber between their O(n^4) real positive roots, strict feasibility of every labeled sign pattern is unchanged by the circuit criterion. Stock-collinear degeneracy has directly constant one-interval trace possibilities, also covered by the lower-dimensional argument. At a critical ratio any actual strict trace persists to either neighboring open chamber by continuity. Hence one representative ratio per nonempty open chamber suffices for an interval of allowed ratios (an endpoint singleton is trivial). For an arbitrary prescribed subset of ratios, add at most one representative for each occupied open chamber and each occupied critical singleton; still O(n^4). This preserves Boolean traces, not the original ellipse parameters.

The full result shows unavoidable quartic discrete sampling for preserving *all* (even all heavy) traces. It does not imply high epsilon-net complexity: on this carrier every range is a union of at most two intervals, so ordinary strong point-hitting nets are O(1/eta), regardless of ratio palette size.

## 5. Independent exact physical replays

The accompanying Fraction-only replay constructs m=5,8,12,16 clusters at widths 1/8 and 1/65536. It checks distinct four-sums, pairwise disjoint mandatory open product windows, physical complete-square ellipses, full-stock strict signs for each mandatory trace and random one-/two-block traces, and explicit coordinate bit sizes. All witnesses remain in the prescribed aspect interval. The replay is direct and does not implement any search or assume a geometric oracle.
